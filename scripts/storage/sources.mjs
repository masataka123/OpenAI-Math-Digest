import {createHash} from 'node:crypto';
import {execFile} from 'node:child_process';
import {lstat,realpath,mkdir,readFile,open} from 'node:fs/promises';
import {promisify} from 'node:util';
import path from 'node:path';
import {parseCatalogues} from '../comics/catalog-index.mjs';
import {assertWorkspace} from './workspace.mjs';

const exec=promisify(execFile);
const digest=(alg,bytes)=>createHash(alg).update(bytes).digest('hex');
const blob=bytes=>digest('sha1',Buffer.concat([Buffer.from('blob '+bytes.length+'\0'),bytes]));
const valid=value=>/^[0-9a-f]{40}$/.test(value);
const limit=64*1024*1024;
async function stat(file){try{return await lstat(file);}catch(e){if(e.code!=='ENOENT')throw e;}}
async function checked(file){
 const s=await lstat(file);
 if(!s.isFile()||s.size>limit||await realpath(file)!==file)throw Error('Unexpected source file: '+file);
 return readFile(file);
}
async function request(url,fetcher,cap){
 const response=await fetcher(url,{redirect:'error',signal:AbortSignal.timeout(45000)});
 if(!response.ok||Number(response.headers.get('content-length'))>cap)throw Error('Unable to retrieve a bounded source: '+url);
 const chunks=[];let length=0;
 for await(const chunk of response.body){
  length+=chunk.length;
  if(length>cap)throw Error('Oversize source response.');
  chunks.push(chunk);
 }
 return Buffer.concat(chunks);
}

// No Git, cache or network writes when planning. A pinned CONTENTS.md controls
// the selection. Both editions use one content-addressed PDF per Git blob.
export async function selectedSources(root,{source,catalog,paper,manifest,fetch=false,fetcher=globalThis.fetch}){
 root=await realpath(root);
 let selection;
 if(manifest!==undefined){
  if(source!==undefined||catalog!==undefined||paper!==undefined||!/^coordination\/comics\/runs\/[a-zA-Z0-9][a-zA-Z0-9._-]*\/manifest\.json$/.test(manifest))throw Error('Specify a single comic run manifest.');
  selection=JSON.parse(await checked(path.join(root,manifest)));
  source=selection.sourceDirectory??'coordination/comics/source';
  catalog=selection.catalogs.map(c=>c.catalogId).join(',');
  if(new Set(catalog.split(',')).size!==selection.catalogs.length)throw Error('Duplicate selection.');
 }
 if(!/^coordination\/comics\/source(?:\/[A-Za-z0-9_-]+)?$/.test(source??'')||!/^\d{3}(,\d{3})*$/.test(catalog??'')||
    (paper!==undefined&&(!/^[1-9]\d*$/.test(paper)||catalog.includes(','))))throw Error('Specify --source coordination/comics/source[/VERSION] --catalog NNN[,NNN] [--paper N] [--fetch].');
 const folder=path.join(root,source),provenance=JSON.parse(await checked(path.join(folder,'PROVENANCE.json')));
 const commit=provenance.sourceCommit;
 if(!valid(commit)||selection&&selection.sourceCommit!==commit)throw Error('Missing fixed source commit.');
 const contents=[];
 for(const name of ['overview.tex','CONTENTS.md']){
  const data=await checked(path.join(folder,name));
  if(blob(data)!==provenance.files?.[name])throw Error('Official source changed: '+name);
  contents.push(data.toString());
 }
 const index=parseCatalogues(...contents),wanted=new Map();
 for(const id of new Set(catalog.split(','))){
  const entry=index.find(c=>c.id===id);
  if(!entry||paper&&!entry.manuscripts[Number(paper)-1])throw Error('Unknown catalogue or paper: '+id);
  const selected=selection?.catalogs.find(c=>c.catalogId===id)?.targetSourcePaths;
  if(selection&&(!Array.isArray(selected)||!selected.length||selected.some(p=>!entry.manuscripts.some(m=>m.path===p))))throw Error('Check manuscript selection: '+id);
  for(const item of paper?[entry.manuscripts[Number(paper)-1]]:entry.manuscripts){
   const name=item.path;
   if(selected&&!selected.includes(name))continue;
   if(!/^preprints\/.+\.pdf$/i.test(name)||name.split('/').some(p=>!p||p==='.'||p==='..'||/[\\?#%\x00-\x1f]/.test(p)))throw Error('Invalid official PDF path.');
   wanted.set(name,item.title);
  }
 }
 const result={commit,requested:wanted.size,downloadedBytes:0,files:[]};
 if(!fetch){result.files=[...wanted].map(([file,title])=>({file,title}));return result;}
 if(wanted.size>40)throw Error('Select at most 40 manuscripts per download.');
 const ws=await assertWorkspace(root,{operation:'source retrieval'});
 if(!ws.registered||ws.primaryTemporary||ws.temporary&&!ws.linked)throw Error('Use a persistent registered workspace.');
 const primary=ws.primary,cache=path.join(primary,'.digest-private','sources');
 const git=async args=>(await exec('git',['--no-optional-locks',...args],{cwd:primary,maxBuffer:16*1024*1024})).stdout;
 await git(['check-ignore','--quiet','--no-index','--','.digest-private/sources/']);
 if(await git(['ls-files','--','.digest-private']))throw Error('Private cache is tracked.');
 for(const folder of [path.dirname(cache),cache]){
  if(!await stat(folder))await mkdir(folder,{mode:0o700});
  const info=await lstat(folder);
  if(!info.isDirectory()||await realpath(folder)!==folder||(info.mode&0o777)!==0o700||(process.getuid&&info.uid!==process.getuid()))throw Error('Unsafe source directory.');
 }
 const local=new Map();
 for(const row of (await git(['ls-files','--stage','-z','--','*.pdf'])).split('\0')){
  const match=/^100\d{3} ([a-f0-9]{40}) 0\t(.+)$/.exec(row);
  if(match)local.set(match[1],path.join(primary,match[2]));
 }
 const directories=new Map();
 for(const [file,title] of wanted){
  const encoded=file.split('/').map(encodeURIComponent).join('/'),directory=encoded.slice(0,encoded.lastIndexOf('/'));
  if(!directories.has(directory)){
   const info=await request('https://api.github.com/repos/openai/math/contents/'+directory+'?ref='+commit,fetcher,2*1024*1024);
   directories.set(directory,JSON.parse(info));
  }
  const item=directories.get(directory).find(row=>row.path===file&&row.type==='file');
  if(!item||!valid(item.sha)||!Number.isSafeInteger(item.size)||item.size<1||item.size>limit)throw Error('Missing or oversize publication: '+file);
  const target=path.join(cache,item.sha+'.pdf'),localFile=local.get(item.sha);
  let output=target,from='cache',bytes;
  if(await stat(target))bytes=await checked(target);
  else if(localFile&&await stat(localFile)){
   const existing=await checked(localFile);
   if(blob(existing)===item.sha){bytes=existing;output=localFile;from='tracked';}
  }
  if(!bytes){
   if(result.downloadedBytes+item.size>256*1024*1024)throw Error('Source request exceeds 256 MiB. Select fewer papers.');
   bytes=await request('https://raw.githubusercontent.com/openai/math/'+commit+'/'+encoded,fetcher,item.size);
   from='download';result.downloadedBytes+=bytes.length;
  }
  if(bytes.length!==item.size||blob(bytes)!==item.sha||!bytes.subarray(0,1024).includes('%PDF-'))throw Error('PDF differs from the fixed official blob: '+file);
  if(from==='download'){
   if(await realpath(cache)!==cache)throw Error('Source directory changed.');
   const handle=await open(target,'wx',0o600);
   try{await handle.writeFile(bytes);await handle.sync();}finally{await handle.close();}
   if(blob(await checked(target))!==item.sha)throw Error('Stored PDF verification failed.');
  }
  result.files.push({file,title,from,output,bytes:item.size,sha256:digest('sha256',bytes),gitBlob:item.sha});
 }
 return result;
}

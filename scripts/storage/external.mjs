import {execFile} from 'node:child_process';
import {constants} from 'node:fs';
import {lstat,open,readdir,realpath} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import path from 'node:path';
import {promisify} from 'node:util';
import {sensitivePath} from './preserve.mjs';

const exec=promisify(execFile);
const nameMatch=name=>/^(?:iwai[-._].*comics|omd[-._](?:\d|.*comics)|(?:openai[-._])?math[-._]digest|digest[-._].*(?:comics|storage|publish)|comics[-._](?:publish|digest))/i.test(name);
const inside=(root,file)=>file===root||file.startsWith(root+path.sep);
const generated=file=>file.split('/').some(part=>['.git','node_modules','.venv','venv','__pycache__','.astro','dist','.storage-owner.json'].includes(part)||/^(?:webkit-|ffmpeg-)/.test(part));
async function stat(file){try{return await lstat(file);}catch(e){if(e.code==='ENOENT')return null;throw e;}}
async function git(cwd,...args){return (await exec('git',['--no-optional-locks','-c','core.fsmonitor=false','-c','core.hooksPath=/dev/null',...args],{cwd,timeout:10000,maxBuffer:32*1024*1024})).stdout;}
function repositoryKey(url){
 const scp=url.trim().match(/^(?:[^@\s]+@)?([^/:\s]+):([^\s]+)$/);
 try{const parsed=new URL(url.trim());return (parsed.hostname+'/'+parsed.pathname.replace(/^\//,'')).replace(/\.git\/?$/,'').toLowerCase();}
 catch{return scp?(scp[1]+'/'+scp[2]).replace(/\.git\/?$/,'').toLowerCase():null;}
}
async function packageIdentity(root){
 const file=path.join(root,'package.json'),s=await stat(file);
 if(!s?.isFile()||s.isSymbolicLink()||s.size>65536)return false;
 const h=await open(file,constants.O_RDONLY|constants.O_NOFOLLOW);
 try{return JSON.parse(await h.readFile('utf8')).name==='openai-math-digest';}catch{return false;}finally{await h.close();}
}
async function projectEvidence(folder,expected){
 let unrelated=false;
 for(const sub of ['', 'site','repo','OpenAI-Math-Digest']){
  const root=path.join(folder,sub),s=await stat(root);
  if(!s?.isDirectory()||s.isSymbolicLink())continue;
  const marker=await stat(path.join(root,'.git'));
  if(marker?.isSymbolicLink())continue;
  if(marker){
   try{
    if(path.resolve((await git(root,'rev-parse','--show-toplevel')).trim())!==root)continue;
    const origin=repositoryKey(await git(root,'config','--get','remote.origin.url'));
    if(origin&&expected.has(origin))return {root,evidence:'repository-origin'};
    if(origin){unrelated=true;continue;}
   }catch{/* A package alone cannot adopt an unreadable Git checkout. */continue;}
  }
  if(await packageIdentity(root))return {root,evidence:'package-name'};
 }
 return unrelated?{unrelated:true}:null;
}
async function inspect(folder,evidence,{maxEntries,maxFiles,maxFileBytes}){
 const result={directory:folder,status:'confirmed',evidence:evidence.evidence,repository:evidence.root,bytes:0,measurement:'logical-file-bytes',fileCount:0,complete:true,git:null,unmanagedFiles:0,unmanagedBytes:0,preservationCandidates:[],candidateOverflow:0,sensitiveFiles:0,linkedEntries:0,excludedRepositories:0,warnings:[]};
 let tracked=null;
 if(await stat(path.join(evidence.root,'.git'))){
  try{
   tracked=new Set((await git(evidence.root,'ls-files','-z','--cached')).split('\0').filter(Boolean));
   let head=null;try{head=(await git(evidence.root,'rev-parse','--verify','HEAD')).trim();}catch{}
   const changes=(await git(evidence.root,'status','--porcelain=v1','-z','--untracked-files=no')).split('\0').filter(Boolean);
   result.git={head,trackedFiles:tracked.size,trackedChanges:changes.filter(item=>/^[ MADRCUT?!]{2} /.test(item)).length};
  }catch{result.warnings.push('Git metadata could not be fully read; preserve candidates require manual confirmation.');}
 }
 let visited=0;
 async function walk(directory,prefix=''){
  const before=await stat(directory);if(!before?.isDirectory()||before.isSymbolicLink()){result.complete=false;return;}
  if(directory!==folder&&directory!==evidence.root&&await stat(path.join(directory,'.git'))){result.excludedRepositories++;return;}
  for(const entry of (await readdir(directory,{withFileTypes:true})).sort((a,b)=>a.name.localeCompare(b.name))){
   if(++visited>maxEntries){result.complete=false;return;}
   const absolute=path.join(directory,entry.name),relative=prefix+entry.name,s=await stat(absolute);
   if(!s){result.complete=false;continue;}
   if(s.isSymbolicLink()){result.linkedEntries++;continue;}
   if(s.isDirectory()){await walk(absolute,relative+'/');if(!result.complete&&visited>maxEntries)return;continue;}
   if(!s.isFile()){result.linkedEntries++;continue;}
   result.bytes+=s.size;result.fileCount++;
   if(generated(relative))continue;
   const repoRelative=path.relative(evidence.root,absolute).split(path.sep).join('/');
   if(tracked&&inside(evidence.root,absolute)&&tracked.has(repoRelative))continue;
   result.unmanagedFiles++;result.unmanagedBytes+=s.size;
   if(sensitivePath(relative)){result.sensitiveFiles++;continue;}
   if(s.nlink!==1){result.linkedEntries++;continue;}
   if(s.size>maxFileBytes)continue;
   if(result.preservationCandidates.length<maxFiles)result.preservationCandidates.push({path:relative,bytes:s.size,gitStatus:tracked?'untracked-or-ignored':'unconfirmed'});
   else result.candidateOverflow++;
  }
  const after=await stat(directory);
  if(!after||before.dev!==after.dev||before.ino!==after.ino||before.mtimeMs!==after.mtimeMs||before.ctimeMs!==after.ctimeMs)result.complete=false;
 }
 await walk(folder);
 if(!result.complete)result.warnings.push('This is a partial or changing metadata snapshot; the byte count is not a final total.');
 return result;
}

/** Read-only, bounded discovery. A name-only match is reported without descent.
 * roots defaults to known temporary parents; testRoots explicitly adds isolated
 * fixture parents. Contents, raw remote URLs and secret-file paths are omitted.
 */
export async function scanExternal({projectRoot,roots=['/private/tmp',tmpdir()],testRoots=[],quick=false,maxEntries=300000,maxFiles=500,maxFileBytes=8*1024*1024}={}){
 if(typeof projectRoot!=='string'||!path.isAbsolute(projectRoot))throw Error('An absolute projectRoot is required.');
 if(!Array.isArray(roots)||!Array.isArray(testRoots)||typeof quick!=='boolean')throw Error('Expected scan-parent arrays and a boolean quick switch.');
 for(const limit of [maxEntries,maxFiles,maxFileBytes])if(!Number.isSafeInteger(limit)||limit<1)throw Error('Positive bounded scan limits are required.');
 if(maxEntries>1000000||maxFiles>5000||maxFileBytes>32*1024*1024)throw Error('External scan limits are too large.');
 const project=await realpath(projectRoot),result={roots:[],candidates:[],skipped:[],warnings:[]};
 const expected=new Set(['github.com/masataka123/openai-math-digest']);
 try{const key=repositoryKey(await git(project,'config','--get','remote.origin.url'));if(key)expected.add(key);}catch{}
 const seen=new Set();
 for(const parent of [...roots,...testRoots]){
  if(typeof parent!=='string'||!path.isAbsolute(parent))throw Error('Temporary scan parents must be absolute paths.');
  const s=await stat(parent);if(!s){result.warnings.push('A requested temporary scan parent is missing.');continue;}
  if(!s.isDirectory()||s.isSymbolicLink()){result.skipped.push({directory:parent,reason:'linked-or-not-directory'});continue;}
  const canonical=await realpath(parent);if(seen.has(canonical))continue;seen.add(canonical);result.roots.push(canonical);
  for(const entry of (await readdir(canonical,{withFileTypes:true})).sort((a,b)=>a.name.localeCompare(b.name))){
   if(!nameMatch(entry.name))continue;
   const folder=path.join(canonical,entry.name);
   if(entry.isSymbolicLink()){result.skipped.push({directory:folder,reason:'symbolic-link'});continue;}
   if(!entry.isDirectory()||inside(project,folder)||inside(folder,project))continue;
   const evidence=await projectEvidence(folder,expected);
   if(evidence?.unrelated){result.skipped.push({directory:folder,reason:'different-repository'});continue;}
   if(!evidence){result.candidates.push({directory:folder,status:'name-only',bytes:null,complete:false,preservationCandidates:[]});continue;}
   if(quick){result.candidates.push({directory:folder,status:'confirmed',evidence:evidence.evidence,repository:evidence.root,bytes:null,complete:false,preservationCandidates:[],quick:true});continue;}
   try{result.candidates.push(await inspect(folder,evidence,{maxEntries,maxFiles,maxFileBytes}));}
   catch{result.candidates.push({directory:folder,status:'unreadable',bytes:null,complete:false,preservationCandidates:[],warnings:['Inspection stopped; this directory was retained.']});}
  }
 }
 return result;
}

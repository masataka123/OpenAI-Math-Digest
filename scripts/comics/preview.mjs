import {createHash} from 'node:crypto';
import {readFile,realpath} from 'node:fs/promises';
import path from 'node:path';
import {hash,readJSON,exists,command,runtime,git,relative,withLock} from './common.mjs';
import {comicStorageArgs,readComicStorage,comicStorageSummary} from './storage.mjs';
import {beginRun,assertEmptyRun,sealRun,readRun,finishRun} from '../storage/managed.mjs';
import {persistCompletion,readCompletion} from '../storage/completion.mjs';

function previewArgs(root,directory){
 const args=comicStorageArgs(root,directory);
 return {...args,id:'preview-'+args.id};
}
function pages(manifest){
 return manifest.catalogs.flatMap(({catalogId,pages})=>pages.map((p,i)=>{
  if(!/^[0-9]{3}$/.test(catalogId)||!/^[a-f0-9]{64}$/.test(p.sha256))throw Error('Invalid preview source');
  return {catalogId,page:i+1,sha256:p.sha256,reuse:Boolean(p.reuse),name:catalogId+'-'+String(i+1).padStart(3,'0')+'.jpg'};
 }));
}
function binding(root,directory,manifest){
 // The editorial text can still change between plan and prepare.
 return {purpose:'comic-preview-v1',run:relative(root,directory),lang:manifest.lang??'ja',pages:pages(manifest)};
}
async function original(root,manifest,p,file){
 const folder='assets/comics/catalog-'+p.catalogId+(manifest.lang==='en'?'-en':'')+'/original';
 if(!file||path.dirname(file)!==folder||!/^Catalog_[\w-]+\.png$/i.test(path.basename(file)))throw Error('Missing registered original for '+p.name);
 const full=path.join(root,file);
 if(await realpath(full)!==full)throw Error('Linked original for '+p.name);
 const bytes=await readFile(full);
 if(hash(bytes)!==p.sha256)throw Error('Original changed for '+p.name);
 return createHash('sha1').update('blob '+bytes.length+'\0').update(bytes).digest('hex');
}
function imagePath(report,p){
 return report.steps?.images?.result?.find(row=>row.catalogId===p.catalogId&&row.page===p.page)?.images?.[0]?.path;
}

async function createPreviews(root,file,dist){
 const {python}=await runtime(root);
 const {output}=await command(python,['scripts/comics/intake.py','preview','--manifest',file,'--output',dist],{root});
 return JSON.parse(output);
}

export async function previewComics(root,directory,generate=createPreviews){
 return withLock(root,async()=>{
  const file=path.join(directory,'manifest.json'),manifest=await readJSON(file);
  const reportFile=path.join(directory,'report.json'),report=await exists(reportFile)?await readJSON(reportFile):null;
  const metadata=binding(root,directory,manifest),images=[],pending=[];
  for(const p of metadata.pages){
   if(report||p.reuse){
    const input=manifest.catalogs.find(c=>c.catalogId===p.catalogId).pages[p.page-1].input;
    const file=report?imagePath(report,p):relative(root,input.file);
    await original(root,manifest,p,file);
    images.push({catalogId:p.catalogId,page:p.page,original:file});
   }else pending.push(p);
  }
  if(!pending.length)return {images,generated:0};
  const args=previewArgs(root,directory),record=await beginRun(args);
  const fresh=!record.sealedAt;
  if(['published','cleaned'].includes(record.status))throw Error('This preview run is closed.');
  let expectedFiles;
  if(fresh){
   await assertEmptyRun(args);
   expectedFiles=await generate(root,file,record.dist);
   if(expectedFiles.length!==pending.length||pending.some((p,i)=>expectedFiles[i].path!==p.name||expectedFiles[i].source!==p.sha256))
    throw Error('Unexpected previews. Preserve this run.');
  }
  const sealed=await sealRun({...args,metadata,expectedFiles});
  await persistCompletion({...args,record:sealed});
  for(const p of pending)images.push({catalogId:p.catalogId,page:p.page,preview:sealed.dist+'/'+p.name});
  images.sort((a,b)=>a.catalogId.localeCompare(b.catalogId)||a.page-b.page);
  return {images,generated:fresh?pending.length:0,storage:comicStorageSummary(sealed)};
 });
}

export async function previewStatus(root,directory){
 const args=previewArgs(root,directory);
 try{
  const value=comicStorageSummary(await readRun(args));
  if(value?.status==='cleaned'){
   const receipt=await readCompletion(args);
   if(receipt?.status!=='cleaned'||receipt.phases?.cleaned?.commit!==value.commit)return {...value,status:'receipt-pending'};
  }
  return value;
 }
 catch{return {id:args.id,status:'invalid'};}
}

// Called after the publication proof and record push, including cleanup-only retries.
// The original must still match both the reviewed image and the actual published tree.
export async function finishPreviews(root,directory,report,gitCommand=args=>git(root,args)){
 const args=previewArgs(root,directory),record=await readRun(args);
 if(!record){
  if(report.previewId)throw Error('Preview registration is missing.');
  return;
 }
 const build=await readComicStorage(root,directory,report);
 const commit=report.release?.commit;
 if(report.status!=='published'||!report.release?.verifiedAt||report.release.workflow?.conclusion!=='success'||build?.status!=='cleaned'||build.commit!==commit)
  throw Error('Verified release and completed build cleanup required. Previews retained.');
 const raw=await readFile(path.join(directory,'manifest.json')),manifest=JSON.parse(raw);
 const metadata=binding(root,directory,manifest);
 if((report.previewId&&report.previewId!==record.id)||hash(raw)!==report.manifestHash||JSON.stringify(metadata)!==JSON.stringify(record.metadata))
  throw Error('Reviewed image set changed. Previews retained.');
 if(record.status!=='cleaned'){
  const blobs=new Map();
  for(const p of metadata.pages){
   const file=imagePath(report,p);
   blobs.set(file,await original(root,manifest,p,file));
  }
  const tree=await gitCommand(['ls-tree','-z',commit,'--',...blobs.keys()]);
  const files=new Set(tree.split('\0'));
  for(const [file,sha] of blobs)if(!files.has('100644 blob '+sha+'\t'+file))throw Error('Published original missing. Previews retained.');
 }
 const cleaned=await finishRun({...args,commit});
 await persistCompletion({...args,record:cleaned});
 return cleaned;
}

import {open,lstat,mkdir,readdir,rename,unlink,rmdir,realpath} from 'node:fs/promises';
import {constants} from 'node:fs';
import path from 'node:path';
import {createHash,createHmac,randomBytes,randomUUID,timingSafeEqual} from 'node:crypto';
import {hostname} from 'node:os';

const VERSION=1,STATUSES=new Set(['building','prepared','failed','published','cleaned']);
const now=()=>new Date().toISOString();
const relative=file=>file.split(path.sep).join('/');
const identity=stat=>({dev:String(stat.dev),ino:String(stat.ino)});
const sameIdentity=(a,b)=>a?.dev===String(b?.dev)&&a?.ino===String(b?.ino);
const json=value=>JSON.stringify(value);
function refuse(message,code='UNSAFE_STORAGE'){const error=Error(message);error.code=code;throw error;}
async function stat(file){try{return await lstat(file,{bigint:true});}catch(error){if(error.code==='ENOENT')return null;throw error;}}
async function plain(file,{directory=false,optional=false}={}){
 const value=await stat(file);
 if(!value){if(optional)return null;refuse('Missing managed path: '+file);}
 if(value.isSymbolicLink()||(directory?!value.isDirectory():!value.isFile())||(!directory&&value.nlink!==1n))refuse('Expected a safe '+(directory?'directory':'regular file')+': '+file);
 return value;
}
async function directoryChain(file,{create=false}={}){
 let current=path.parse(file).root;
 for(const part of file.slice(current.length).split(path.sep).filter(Boolean)){
  current=path.join(current,part);
  if(create&&!await stat(current)){try{await mkdir(current);}catch(error){if(error.code!=='EEXIST')throw error;}}
  if(!await plain(current,{directory:true,optional:true}))return false;
 }
 return true;
}
async function context({root,kind,id}={},create=false){
 if(typeof root!=='string'||!root||!['catalog','comics'].includes(kind)||typeof id!=='string'||!/^[A-Za-z0-9][A-Za-z0-9._-]{0,127}$/.test(id))refuse('Expected root, kind catalog|comics and a safe run id.');
 root=path.resolve(root);
 if(!await directoryChain(root)||await realpath(root)!==root)refuse('Workspace root is missing or contains a symbolic link: '+root);
 const dist=relative(path.join('tmp','runs',kind,id,'dist')),run=path.dirname(path.join(root,dist));
 if(!await directoryChain(run,{create}))return null;
 return {root,kind,id,dist,run,output:path.join(root,dist),record:path.join(run,'storage.json'),owner:path.join(run,'.storage-owner.json'),lock:path.join(run,'.storage.lock')};
}
async function safeRead(file){
 const before=await plain(file,{optional:true});if(!before)return null;
 const handle=await open(file,constants.O_RDONLY|constants.O_NOFOLLOW);
 try{const opened=await handle.stat({bigint:true});if(!sameIdentity(identity(before),opened))refuse('File changed while opening: '+file);const raw=await handle.readFile('utf8');const after=await plain(file);if(!sameIdentity(identity(opened),after)||opened.size!==after.size||opened.mtimeNs!==after.mtimeNs||opened.ctimeNs!==after.ctimeNs)refuse('File changed while reading: '+file);return {raw,stat:after};}finally{await handle.close();}
}
async function readJSON(file){const result=await safeRead(file);if(!result)return null;try{return {...result,value:JSON.parse(result.raw)};}catch{refuse('Invalid managed JSON: '+file);}}
async function assertContext(c,record){
 if(!await directoryChain(c.run))refuse('Managed parent disappeared: '+c.run);
 if(record){
  if(!sameIdentity(record.identities.root,await plain(c.root,{directory:true}))||!sameIdentity(record.identities.run,await plain(c.run,{directory:true})))refuse('Managed root or run directory was replaced.');
 }
}
function signature(value,key){return createHmac('sha256',key).update(json(value)).digest('hex');}
function unsigned(record){const {integrity,...value}=record;return value;}
function validSignature(record,key){
 if(typeof record.integrity!=='string'||!/^[a-f0-9]{64}$/.test(record.integrity))return false;
 return timingSafeEqual(Buffer.from(record.integrity,'hex'),Buffer.from(signature(unsigned(record),key),'hex'));
}
function validEntry(entry){return entry&&typeof entry.path==='string'&&entry.path.length>0&&!entry.path.includes('\\')&&!entry.path.includes('\0')&&!entry.path.startsWith('/')&&entry.path.split('/').every(p=>p&&p!=='.'&&p!=='..')&&['file','directory'].includes(entry.type)&&typeof entry.dev==='string'&&typeof entry.ino==='string'&&(entry.type!=='file'||(Number.isSafeInteger(entry.bytes)&&entry.bytes>=0&&/^[a-f0-9]{64}$/.test(entry.sha256)&&typeof entry.mtimeNs==='string'&&typeof entry.ctimeNs==='string'));}
async function load(c,{optional=false}={}){
 await assertContext(c);
 const stored=await readJSON(c.record);
 if(!stored){if(optional)return null;refuse('Run is not registered; output is retained: '+c.dist,'UNREGISTERED_RUN');}
 const ownership=await readJSON(c.owner),r=stored.value,o=ownership?.value;
 if(!o||r.version!==VERSION||r.kind!==c.kind||r.id!==c.id||r.dist!==c.dist||o.root!==c.root||o.kind!==c.kind||o.id!==c.id||o.dist!==c.dist||r.token!==o.token||!sameIdentity(r.identities?.owner,ownership.stat)||!/^[a-f0-9]{64}$/.test(o.key??'')||!validSignature(r,o.key)||!STATUSES.has(r.status)||!Array.isArray(r.entries)||r.entries.some(e=>!validEntry(e))||new Set(r.entries.map(e=>e.path)).size!==r.entries.length)refuse('Managed record or ownership was changed; output is retained: '+c.record);
 await assertContext(c,r);
 if(!sameIdentity(r.identities.root,o.identities?.root)||!sameIdentity(r.identities.run,o.identities?.run)||!sameIdentity(r.identities.dist,o.identities?.dist))refuse('Managed ownership does not match its registration.');
 return {record:r,key:o.key,raw:stored.raw};
}
async function atomic(c,file,value,{expected}={}){
 await assertContext(c,value.identities?value:null);
 if(expected!==undefined&&((await safeRead(file))?.raw??null)!==expected)refuse('Managed metadata changed before saving: '+file);
 const temp=path.join(c.run,'.storage-write-'+randomUUID());
 const handle=await open(temp,constants.O_WRONLY|constants.O_CREAT|constants.O_EXCL|constants.O_NOFOLLOW,0o600);
 try{await handle.writeFile(json(value)+'\n');await handle.sync();}finally{await handle.close();}
 try{
  await assertContext(c,value.identities?value:null);
  if(expected!==undefined&&((await safeRead(file))?.raw??null)!==expected)refuse('Managed metadata changed before replacing: '+file);
  await rename(temp,file);
  const parent=await open(c.run,constants.O_RDONLY|constants.O_DIRECTORY|constants.O_NOFOLLOW);
  try{await parent.sync();}finally{await parent.close();}
 }catch(error){await unlink(temp).catch(()=>{});throw error;}
}
async function save(c,loaded,record){
 record.updatedAt=now();record.integrity=signature(unsigned(record),loaded.key);
 await atomic(c,c.record,record,{expected:loaded.raw});
 loaded.raw=json(record)+'\n';loaded.record=record;return record;
}
async function measure(root){try{return await (await import('./usage.mjs')).measureUsage(root);}catch(error){return {projectBytes:null,tmpBytes:null,freeBytes:null,warnings:['Storage measurement unavailable: '+error.message]};}}
async function lock(c,work){
 await assertContext(c);
 const owner={pid:process.pid,hostname:hostname(),token:randomUUID(),startedAt:now()},raw=json(owner)+'\n';let handle;
 for(let attempt=0;attempt<2;attempt++){
  try{handle=await open(c.lock,constants.O_WRONLY|constants.O_CREAT|constants.O_EXCL|constants.O_NOFOLLOW,0o600);break;}catch(error){
   if(error.code!=='EEXIST')throw error;
   const old=await readJSON(c.lock);if(!old||old.value.hostname!==hostname()||!Number.isSafeInteger(old.value.pid)||old.value.pid<1)refuse('Unknown storage lock; inspect without deleting it: '+c.lock,'STORAGE_LOCKED');
   try{process.kill(old.value.pid,0);refuse('Another '+(c.operation??'storage operation')+' is running (pid '+old.value.pid+').','STORAGE_LOCKED');}catch(check){if(check.code!=='ESRCH')throw check;}
   await assertContext(c);const current=await safeRead(c.lock);if(!current||current.raw!==old.raw||!sameIdentity(identity(old.stat),current.stat))refuse('Storage lock changed.','STORAGE_LOCKED');
   await unlink(c.lock);
  }
 }
 if(!handle)refuse('Cannot acquire storage lock.','STORAGE_LOCKED');
 let lockIdentity;
 try{await handle.writeFile(raw);await handle.sync();lockIdentity=identity(await handle.stat({bigint:true}));await handle.close();handle=null;return await work();}
 finally{if(handle)await handle.close();const current=await safeRead(c.lock);if(current?.raw===raw&&sameIdentity(lockIdentity,current.stat)){await assertContext(c);await unlink(c.lock);}}
}
// Keep the original lock names to block older publishers. Never recursively
// remove legacy lock directories or an unknown owner's files.
export async function withPublisherLock(root,kind,work){
 const operation=kind==='catalog'?'catalogue release':kind==='comics'?'comic pipeline':null;
 if(!operation)refuse('Unknown publisher.');
 root=path.resolve(root);
 if(!await directoryChain(root)||await realpath(root)!==root)refuse('Unsafe publisher root.');
 const run=path.join(root,'tmp');
 await directoryChain(run,{create:true});
 return lock({run,operation,lock:path.join(run,kind==='comics'?'comics-pipeline.lock':'catalog-release.lock')},work);
}
async function outputIdentity(c,record,{optional=false}={}){
 await assertContext(c,record);
 const output=await plain(c.output,{directory:true,optional});
 if(output&&!sameIdentity(record.identities.dist,output))refuse('Managed dist was replaced; output is retained: '+c.dist);
 return output;
}
async function fileEntry(c,file,name){
 await directoryChain(path.dirname(file));const before=await plain(file);
 const handle=await open(file,constants.O_RDONLY|constants.O_NOFOLLOW);
 try{
  const opened=await handle.stat({bigint:true});if(!sameIdentity(identity(before),opened)||opened.nlink!==1n)refuse('Managed file changed while opening: '+name);
  const hash=createHash('sha256');for await(const chunk of handle.createReadStream({autoClose:false}))hash.update(chunk);
  const after=await plain(file),finished=await handle.stat({bigint:true});
  if(!sameIdentity(identity(opened),after)||opened.size!==finished.size||opened.mtimeNs!==finished.mtimeNs||opened.ctimeNs!==finished.ctimeNs||finished.mtimeNs!==after.mtimeNs||finished.ctimeNs!==after.ctimeNs)refuse('Managed file changed while hashing: '+name);
  const bytes=Number(opened.size);if(!Number.isSafeInteger(bytes))refuse('Managed file is too large to measure safely: '+name);
  return {path:name,type:'file',...identity(opened),bytes,sha256:hash.digest('hex'),mtimeNs:String(opened.mtimeNs),ctimeNs:String(opened.ctimeNs)};
 }finally{await handle.close();}
}
async function snapshot(c,record,{optional=false,verified}={}){
 // Between publication and cleanup the same lock is held. Reuse the hash only
 // for a file with unchanged identity, size and timestamps. The final removal
 // pass still hashes its contents and checks the path immediately before unlink.
 const known=new Map(verified?.map(e=>[e.path,e]));
 if(!await outputIdentity(c,record,{optional}))return null;
 const entries=[];
 async function walk(dir,prefix=''){
  await directoryChain(dir);const before=await plain(dir,{directory:true});
  for(const name of (await readdir(dir)).sort()){
   if(name.includes('\\'))refuse('Nonportable filename in managed output: '+name);
   const file=path.join(dir,name),rel=prefix+name,info=await stat(file);
   if(!info)refuse('Managed output changed during inspection: '+rel);
   if(info.isDirectory()&&!info.isSymbolicLink()){entries.push({path:rel,type:'directory',...identity(info)});await walk(file,rel+'/');}
   else if(info.isFile()&&info.nlink===1n){
    const prior=known.get(rel);
    if(prior?.type==='file'&&sameIdentity(prior,info)&&prior.bytes===Number(info.size)&&prior.mtimeNs===String(info.mtimeNs)&&prior.ctimeNs===String(info.ctimeNs))entries.push(prior);
    else entries.push(await fileEntry(c,file,rel));
   }
   else refuse('Links and special files are not managed: '+rel);
  }
  const after=await plain(dir,{directory:true});if(!sameIdentity(identity(before),after)||before.mtimeNs!==after.mtimeNs||before.ctimeNs!==after.ctimeNs)refuse('Managed directory changed during inspection: '+dir);
 }
 await walk(c.output);await outputIdentity(c,record);
 return entries.sort((a,b)=>a.path.localeCompare(b.path));
}
function exactEntries(expected,current,{missing=false}={}){
 const known=new Map(expected.map(e=>[e.path,e]));
 for(const entry of current??[]){if(json(known.get(entry.path))!==json(entry))refuse('Output was added, replaced or changed; nothing further is removed: '+entry.path);known.delete(entry.path);}
 if(!missing&&known.size)refuse('Recorded output is missing: '+known.keys().next().value);
}

/** Register only a new dist. Existing registered runs are returned without altering output. */
export async function beginRun(args){
 const c=await context(args,true);
 return lock(c,async()=>{
  const existing=await load(c,{optional:true});if(existing)return existing.record;
  if(await stat(c.output)||await stat(c.owner))refuse('Unregistered dist or owner already exists; retain it and use a new run id: '+c.dist,'UNREGISTERED_OUTPUT');
  const before=await measure(c.root);await assertContext(c);await mkdir(c.output);
  const identities={root:identity(await plain(c.root,{directory:true})),run:identity(await plain(c.run,{directory:true})),dist:identity(await plain(c.output,{directory:true}))};
  const owner={version:VERSION,kind:c.kind,id:c.id,dist:c.dist,root:c.root,token:randomUUID(),key:randomBytes(32).toString('hex'),identities};
  const handle=await open(c.owner,constants.O_WRONLY|constants.O_CREAT|constants.O_EXCL|constants.O_NOFOLLOW,0o600);
  try{identities.owner=identity(await handle.stat({bigint:true}));await handle.writeFile(json(owner)+'\n');await handle.sync();}finally{await handle.close();}
  const createdAt=now(),record={version:VERSION,kind:c.kind,id:c.id,status:'building',dist:c.dist,bytes:null,commit:null,token:owner.token,identities,entries:[],createdAt,updatedAt:createdAt,before};
  record.integrity=signature(record,owner.key);await atomic(c,c.record,record,{expected:null});return record;
 });
}
export async function readRun(args){const c=await context(args);if(!c)return null;return (await load(c,{optional:true}))?.record??null;}
export async function assertEmptyRun(args){
 const c=await context(args);if(!c)refuse('Run is not registered.','UNREGISTERED_RUN');
 return lock(c,async()=>{const {record:r}=await load(c);if(r.sealedAt||!['building','failed'].includes(r.status))refuse('Use a new run before building over prepared output.');await outputIdentity(c,r);if((await readdir(c.output)).length)refuse('Managed output is not empty; retain it and use a new run.');return r;});
}
function metadataValue(args){
 if(!Object.hasOwn(args,'metadata'))return undefined;
 let encoded;try{encoded=json(args.metadata);}catch{refuse('Run metadata must be JSON serializable.');}
 if(encoded===undefined)refuse('Run metadata must be JSON serializable.');return JSON.parse(encoded);
}
export async function sealRun(args){
 const c=await context(args);if(!c)refuse('Run is not registered.','UNREGISTERED_RUN');
 return lock(c,async()=>{
  const loaded=await load(c),r=loaded.record,metadata=metadataValue(args);
  if(r.sealedAt&&metadata!==undefined&&json(r.metadata)!==json(metadata))refuse('Sealed run metadata cannot be changed.');
  if(['published','cleaned'].includes(r.status))return r;
  const entries=await snapshot(c,r);
  // Generated previews declare their own inventory. Never adopt an extra
  // file that appeared in the directory while the generator was running.
  if(args.expectedFiles){
   const expected=new Map(args.expectedFiles.map(f=>[f.path,f.sha256]));
   if(!expected.size||entries.length!==expected.size||expected.size!==args.expectedFiles.length||
    entries.some(e=>e.type!=='file'||expected.get(e.path)!==e.sha256))
    refuse('Generated inventory differs; retain all files for review.');
  }
  if(r.sealedAt){exactEntries(r.entries,entries);if(r.status==='prepared')return r;}
  else{r.entries=entries;r.bytes=entries.filter(e=>e.type==='file').reduce((sum,e)=>sum+e.bytes,0);if(!Number.isSafeInteger(r.bytes))refuse('Managed output is too large to measure safely.');r.sealedAt=now();if(metadata!==undefined)r.metadata=metadata;}
  r.status='prepared';r.prepared=await measure(c.root);delete r.failure;return save(c,loaded,r);
 });
}
export async function failRun(args){
 const c=await context(args);if(!c)refuse('Run is not registered.','UNREGISTERED_RUN');
 return lock(c,async()=>{const loaded=await load(c),r=loaded.record;if(['published','cleaned'].includes(r.status))return r;r.status='failed';r.failure={at:now(),message:String(args.error?.message??args.error??args.reason??'Preparation failed.')};return save(c,loaded,r);});
}
async function cleanup(c,loaded,verified){
 const r=loaded.record;
 if(!['published','cleaned'].includes(r.status)||!r.commit||!r.publishedAt||!r.sealedAt)refuse('Only a publication-confirmed sealed run may be cleaned.','UNPUBLISHED_RUN');
 try{
  const current=await snapshot(c,r,{optional:true,verified});
  if(r.status==='cleaned'&&!current&&!r.cleanup?.blocked)return r;
  if(r.status==='cleaned'&&current)refuse('Output reappeared after cleanup; it is retained.');
  if(!current){if(!r.cleanup?.startedAt&&r.status!=='cleaned')refuse('Managed dist disappeared before cleanup.');}
  else{
   exactEntries(r.entries,current,{missing:Boolean(r.cleanup?.startedAt)});
   if(!r.cleanup?.startedAt){r.cleanup={startedAt:now()};await save(c,loaded,r);}
   const ordered=[...current].sort((a,b)=>b.path.split('/').length-a.path.split('/').length||b.path.localeCompare(a.path));
   for(const entry of ordered){
    await outputIdentity(c,r);const file=path.join(c.output,...entry.path.split('/'));await directoryChain(path.dirname(file));
    const actual=await stat(file);if(!actual)continue;
    if(entry.type==='file'){const verified=await fileEntry(c,file,entry.path);if(json(entry)!==json(verified))refuse('Managed file changed before removal: '+entry.path);await outputIdentity(c,r);await directoryChain(path.dirname(file));const final=await plain(file);if(!sameIdentity(entry,final)||String(final.size)!==String(entry.bytes)||String(final.mtimeNs)!==entry.mtimeNs||String(final.ctimeNs)!==entry.ctimeNs)refuse('Managed file changed before removal: '+entry.path);await unlink(file);}
    else{if(!sameIdentity(entry,await plain(file,{directory:true})))refuse('Managed directory was replaced before removal: '+entry.path);await rmdir(file);}
   }
   await outputIdentity(c,r);await rmdir(c.output);
  }
  r.status='cleaned';r.cleanup={...r.cleanup,finishedAt:now()};delete r.cleanup.blocked;r.after=await measure(c.root);return await save(c,loaded,r);
 }catch(error){r.cleanup={...r.cleanup,blocked:{at:now(),message:error.message}};await save(c,loaded,r);throw error;}
}
/** Call only after the caller has verified the published commit and deployed artifacts. */
export async function finishRun(args){
 if(typeof args?.commit!=='string'||!/^[a-f0-9]{40}$/i.test(args.commit))refuse('A full publication commit SHA is required.');
 const c=await context(args);if(!c)refuse('Run is not registered.','UNREGISTERED_RUN');
 return lock(c,async()=>{
  const loaded=await load(c),r=loaded.record,commit=args.commit.toLowerCase();
  let verified;
  if(r.commit&&r.commit!==commit)refuse('Run was published with a different commit.');
  if(!['published','cleaned'].includes(r.status)){
   if(!r.sealedAt||r.status!=='prepared')refuse('Prepare and seal the run before publication confirmation.');
   verified=await snapshot(c,r);exactEntries(r.entries,verified);r.status='published';r.commit=commit;r.publishedAt=now();await save(c,loaded,r);
  }
  return cleanup(c,loaded,verified);
 });
}
export async function cleanRun(args){const c=await context(args);if(!c)refuse('Run is not registered.','UNREGISTERED_RUN');return lock(c,async()=>cleanup(c,await load(c)));}

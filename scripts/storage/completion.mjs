import {execFile} from 'node:child_process';
import {promisify} from 'node:util';
import {open,lstat,mkdir,rename,unlink,realpath} from 'node:fs/promises';
import {constants} from 'node:fs';
import {randomUUID} from 'node:crypto';
import path from 'node:path';
import {tmpdir,hostname} from 'node:os';

const exec=promisify(execFile),validId=value=>typeof value==='string'&&/^[A-Za-z0-9][A-Za-z0-9._-]{0,127}$/.test(value);
const phases=new Set(['started','building','prepared','failed','published','cleaned','retained']);
const statuses=new Set(['building','preparing','prepared','failed','published','cleaned','retained-stage2','unmanaged-retained','automated-checks-passed','verification-failed','unknown']);
const inside=(root,file)=>file===root||file.startsWith(root+path.sep);
const now=()=>new Date().toISOString();
const timestamp=value=>typeof value==='string'&&!Number.isNaN(Date.parse(value))&&new Date(value).toISOString()===value;
const relativePath=value=>typeof value==='string'&&value.length>0&&!path.isAbsolute(value)&&!value.includes('\\')&&!value.includes('\0')&&value.split('/').every(part=>part&&part!=='.'&&part!=='..');

export function growthWarnings(before,after,{thresholdBytes=1_000_000_000}={}){
 const warnings=[];
 for(const [key,label] of [['projectBytes','作業場所全体'],['tmpBytes','tmp']]){
  if(Number.isFinite(before?.[key])&&Number.isFinite(after?.[key])){
   const growth=after[key]-before[key];
   if(growth>=thresholdBytes)warnings.push(`${label}が開始前から${(growth/1_000_000_000).toFixed(2)} GB増えています。storage:report と storage:audit で保存対象と管理外出力を確認してください。`);
  }
 }
 return warnings;
}
function usage(value){
 if(!value)return undefined;
 return {...Object.fromEntries(['projectBytes','tmpBytes','freeBytes'].map(key=>[key,Number.isFinite(value[key])&&value[key]>=0?value[key]:null])),...(Number.isSafeInteger(value.externalCount)&&value.externalCount>=0?{externalCount:value.externalCount}:{})};
}
function summary(record){
 const value={status:statuses.has(record.status)?record.status:'unknown'};
 for(const key of ['bytes'])if(Number.isSafeInteger(record[key])&&record[key]>=0)value[key]=record[key];
 if(/^[a-f0-9]{40}$/i.test(record.commit??''))value.commit=record.commit;
 if(relativePath(record.dist))value.dist=record.dist;
 for(const key of ['before','prepared','after'])if(record[key])value[key]=usage(record[key]);
 for(const key of ['createdAt','updatedAt','sealedAt','publishedAt'])if(timestamp(record[key]))value[key]=record[key];
 if(record.cleanup)value.cleanup={startedAt:timestamp(record.cleanup.startedAt)?record.cleanup.startedAt:null,finishedAt:timestamp(record.cleanup.finishedAt)?record.cleanup.finishedAt:null,blocked:Boolean(record.cleanup.blocked)};
 value.warnings=[...growthWarnings(record.before,record.prepared),...growthWarnings(record.before,record.after)];
 return value;
}
async function stat(file){try{return await lstat(file);}catch(error){if(error.code==='ENOENT')return null;throw error;}}
async function plainChain(file,{create=false}={}){
 let current=path.parse(file).root;
 for(const part of file.slice(current.length).split(path.sep).filter(Boolean)){
  current=path.join(current,part);
  if(create&&!await stat(current)){try{await mkdir(current,{mode:0o700});}catch(error){if(error.code!=='EEXIST')throw error;}}
  const info=await stat(current);
  if(!info||!info.isDirectory()||info.isSymbolicLink())throw Error('Private storage path must contain only real directories: '+current);
 }
}
async function privateChain(anchor,file){
 let current=anchor;
 for(const part of ['',...path.relative(anchor,file).split(path.sep).filter(Boolean)]){
  if(part)current=path.join(current,part);
  const info=await stat(current);if(!info)continue;
  if(!info.isDirectory()||info.isSymbolicLink()||info.mode%0o1000!==0o700||(process.getuid&&info.uid!==process.getuid()))throw Error('Private storage directories must be owned by the current user with mode 0700: '+current);
 }
}
async function git(root,args){return (await exec('git',args,{cwd:root,maxBuffer:1024*1024})).stdout.trim();}
async function context({root,kind,id,privateRoot}={},create=false){
 if(!root||!['catalog','comics','catalog-preparation'].includes(kind)||!validId(id))throw Error('Expected a workspace, storage kind and safe completion ID.');
 root=path.resolve(root);await plainChain(root);
 let primary,hasGit=true;
 try{const common=path.resolve(root,await git(root,['rev-parse','--git-common-dir']));if(path.basename(common)!=='.git')throw Error('Unsupported Git common directory.');primary=path.dirname(common);}
 catch(error){if(!/not a git repository/i.test(error.stderr??''))throw error;primary=root;hasGit=false;}
 const destination=path.resolve(privateRoot??process.env.DIGEST_STORAGE_HOME??path.join(primary,'.digest-private/storage'));
 // A Git-less root is a synthetic fixture. Real runs must retain their records
 // outside system temporary storage, including explicitly allowed recovery runs.
 const temporaryRoots=[await realpath(tmpdir()),'/tmp','/private/tmp','/var/tmp','/private/var/tmp'];
 if(create&&hasGit&&temporaryRoots.some(folder=>inside(folder,destination)))throw Error('Completion records require a persistent private destination outside system temporary storage.');
 if(inside(path.join(primary,'tmp'),destination)||inside(path.join(root,'tmp'),destination))throw Error('Completion records must be outside working tmp directories.');
 let privateAnchor=path.join(primary,'.digest-private');
 if(hasGit&&create){
  // Only the normal repository\'s ignored private area is a default destination.
  // Explicit destinations must also belong to an ignored private area.
  let destinationRepo=primary;
  if(!inside(primary,destination)){
   let existing=path.dirname(destination);while(!await stat(existing))existing=path.dirname(existing);
   destinationRepo=await git(existing,['rev-parse','--show-toplevel']);
  }
  if(!inside(path.join(destinationRepo,'.digest-private'),destination))throw Error('Use the repository\'s ignored .digest-private area for completion records.');
  privateAnchor=path.join(destinationRepo,'.digest-private');
  try{await git(destinationRepo,['check-ignore','--quiet','--no-index','--',path.relative(destinationRepo,destination)]);}catch{throw Error('Ignore /.digest-private/ before saving private completion records.');}
  if(await git(destinationRepo,['ls-files','-z','--',path.relative(destinationRepo,destination)]))throw Error('Private completion destination contains tracked files; preserve it and remove it from Git before use.');
 }
 if(create)await plainChain(destination,{create:true});
 else {let existing=destination;while(!await stat(existing))existing=path.dirname(existing);await plainChain(existing);}
 const directory=path.join(destination,kind),file=path.join(directory,id+'.json');
 if(create)await plainChain(directory,{create:true});
 if(inside(privateAnchor,directory))await privateChain(privateAnchor,directory);
 return {root,kind,id,destination,directory,file};
}
async function read(c){
 const info=await stat(c.file);if(!info)return null;
 if(!info.isFile()||info.isSymbolicLink()||info.nlink!==1||info.size>1024*1024||(process.getuid&&info.uid!==process.getuid())||info.mode%0o1000!==0o600)throw Error('Unsafe completion record; preserve it and inspect the private storage path.');
 const handle=await open(c.file,constants.O_RDONLY|constants.O_NOFOLLOW);
 try{
  const opened=await handle.stat();if(opened.dev!==info.dev||opened.ino!==info.ino||opened.size>1024*1024)throw Error('Completion record changed while opening.');
  const value=JSON.parse(await handle.readFile('utf8'));
  const only=(object,keys)=>object&&typeof object==='object'&&!Array.isArray(object)&&Object.keys(object).every(key=>keys.includes(key));
  const phaseKeys=['observedAt','status','bytes','commit','dist','before','prepared','after','createdAt','updatedAt','sealedAt','publishedAt','cleanup','warnings'];
  if(!only(value,['schemaVersion','kind','id','createdAt','updatedAt','phase','status','phases'])||value.schemaVersion!==1||value.kind!==c.kind||value.id!==c.id||!timestamp(value.createdAt)||!timestamp(value.updatedAt)||!only(value.phases,[...phases])||!phases.has(value.phase)||value.phases[value.phase]?.status!==value.status||Object.values(value.phases).some(entry=>{
   if(!only(entry,phaseKeys)||!statuses.has(entry.status))return true;
   if(!timestamp(entry.observedAt)||Object.keys(entry).filter(key=>['createdAt','updatedAt','sealedAt','publishedAt'].includes(key)).some(key=>!timestamp(entry[key])))return true;
   if(Object.hasOwn(entry,'bytes')&&(!Number.isSafeInteger(entry.bytes)||entry.bytes<0)||Object.hasOwn(entry,'commit')&&!/^[a-f0-9]{40}$/i.test(typeof entry.commit==='string'?entry.commit:'')||Object.hasOwn(entry,'dist')&&!relativePath(entry.dist))return true;
   for(const key of ['before','prepared','after'])if(entry[key]&&(!only(entry[key],['projectBytes','tmpBytes','freeBytes','externalCount'])||Object.values(entry[key]).some(n=>n!==null&&(!Number.isFinite(n)||n<0))||Object.hasOwn(entry[key],'externalCount')&&(!Number.isSafeInteger(entry[key].externalCount)||entry[key].externalCount<0)))return true;
   if(Object.hasOwn(entry,'cleanup')&&(!only(entry.cleanup,['startedAt','finishedAt','blocked'])||typeof entry.cleanup.blocked!=='boolean'||['startedAt','finishedAt'].some(key=>entry.cleanup[key]!==null&&!timestamp(entry.cleanup[key]))))return true;
   return JSON.stringify(entry.warnings)!==JSON.stringify([...growthWarnings(entry.before,entry.prepared),...growthWarnings(entry.before,entry.after)]);
  }))throw Error('Invalid completion record; retain it for inspection.');
  return value;
 }finally{await handle.close();}
}
export async function readCompletion(args){return read(await context(args));}
async function lock(c,work){
 const file=path.join(c.directory,'.'+c.id+'.lock'),owner={pid:process.pid,hostname:hostname(),token:randomUUID()},raw=JSON.stringify(owner)+'\n';
 async function current(){
  const info=await stat(file);if(!info)return null;
  if(!info.isFile()||info.isSymbolicLink()||info.nlink!==1||info.size>16384||(process.getuid&&info.uid!==process.getuid()))throw Error('Unsafe private completion lock; preserve it for inspection.');
  const opened=await open(file,constants.O_RDONLY|constants.O_NOFOLLOW);
  try{const infoOpened=await opened.stat();if(infoOpened.ino!==info.ino||infoOpened.dev!==info.dev)throw Error('Private completion lock changed.');return {raw:await opened.readFile('utf8'),info};}finally{await opened.close();}
 }
 let handle;
 for(let attempt=0;attempt<2;attempt++){
  try{handle=await open(file,constants.O_WRONLY|constants.O_CREAT|constants.O_EXCL|constants.O_NOFOLLOW,0o600);break;}
  catch(error){
   if(error.code!=='EEXIST')throw error;
   const previous=await current();let old;try{old=JSON.parse(previous?.raw);}catch{throw Error('Unknown private completion lock; preserve it for inspection.');}
   if(old.hostname!==hostname()||!Number.isSafeInteger(old.pid)||old.pid<1)throw Error('Unknown private completion lock; preserve it for inspection.');
   try{process.kill(old.pid,0);throw Error('Another private completion operation is running.');}catch(check){if(check.code!=='ESRCH')throw check;}
   await plainChain(c.directory);const latest=await current();
   if(!latest||latest.raw!==previous.raw||latest.info.dev!==previous.info.dev||latest.info.ino!==previous.info.ino)throw Error('Private completion lock changed.');
   await unlink(file);
  }
 }
 if(!handle)throw Error('Could not acquire private completion lock.');
 let identity;
 try{await handle.writeFile(raw);await handle.sync();identity=await handle.stat();await handle.close();handle=null;return await work();}
 finally{if(handle)await handle.close();const latest=await current();if(latest?.raw===raw&&latest.info.dev===identity?.dev&&latest.info.ino===identity?.ino){await plainChain(c.directory);await unlink(file);}}
}
/** Small private evidence only. Never store ownership keys, runtime paths or raw logs. */
export async function persistCompletion(args){
 const {record}=args,phase=args.phase??record?.status;
 if(!record||!phases.has(phase))throw Error('Expected a completion record and known phase.');
 const c=await context(args,true);
 return lock(c,async()=>{
 const previous=await read(c),observedAt=now(),snapshot={observedAt,...summary(record)};
 const value={schemaVersion:1,kind:c.kind,id:c.id,createdAt:previous?.createdAt??observedAt,updatedAt:observedAt,phase,status:snapshot.status,phases:{...previous?.phases,[phase]:snapshot}};
 const temp=path.join(c.directory,'.completion-'+randomUUID()+'.tmp');
 const handle=await open(temp,constants.O_WRONLY|constants.O_CREAT|constants.O_EXCL|constants.O_NOFOLLOW,0o600);
 try{await handle.writeFile(JSON.stringify(value,null,2)+'\n');await handle.sync();}finally{await handle.close();}
 try{
  await plainChain(c.directory);const current=await read(c);
  if(JSON.stringify(current)!==JSON.stringify(previous))throw Error('Completion record changed before saving; retry without overwriting concurrent evidence.');
  await rename(temp,c.file);
  const folder=await open(c.directory,constants.O_RDONLY|constants.O_DIRECTORY|constants.O_NOFOLLOW);try{await folder.sync();}finally{await folder.close();}
 }catch(error){await unlink(temp).catch(()=>{});throw error;}
 return {file:c.file,phase,status:value.status,warnings:snapshot.warnings};
 });
}

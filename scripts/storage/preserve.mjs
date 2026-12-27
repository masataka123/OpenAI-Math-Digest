import {createHash} from 'node:crypto';
import {constants} from 'node:fs';
import {lstat,mkdir,open,realpath} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {execFile} from 'node:child_process';
import {promisify} from 'node:util';
import path from 'node:path';

const exec=promisify(execFile);
const MiB=1024*1024,MAX_FILE=32*MiB,MAX_TOTAL=128*MiB;
const digest=bytes=>createHash('sha256').update(bytes).digest('hex');
const inside=(root,file)=>file===root||file.startsWith(root+path.sep);
const same=(a,b)=>a.dev===b.dev&&a.ino===b.ino&&a.size===b.size&&a.mtimeNs===b.mtimeNs&&a.ctimeNs===b.ctimeNs;
function refuse(message){const error=Error(message);error.code='UNSAFE_PRESERVATION';throw error;}
async function stat(file){try{return await lstat(file,{bigint:true});}catch(e){if(e.code==='ENOENT')return null;throw e;}}

// Shared with the read-only external audit. Never expose contents of these files.
export function sensitivePath(file){
 return file.split(/[\\/]/).some(part=>/^(?:\.env(?:\..*)?|\.npmrc|\.netrc|\.git-credentials|\.aws|\.ssh|id_(?:rsa|dsa|ecdsa|ed25519)(?:\.pub)?|credentials(?:\.[^.]*)?|secrets?(?:\.[^.]*)?)$/i.test(part)||/\.(?:pem|key|p12|pfx)$/i.test(part));
}
function sensitiveContent(bytes){
 const text=bytes.toString('utf8');
 return /-----BEGIN (?:[A-Z ]+ )?PRIVATE KEY-----|\b(?:gh[pousr]_[A-Za-z0-9]{20,}|github_pat_[A-Za-z0-9_]{20,}|sk-(?:proj-)?[A-Za-z0-9_-]{20,}|xox[baprs]-[A-Za-z0-9-]{15,}|AKIA[A-Z0-9]{16})\b/.test(text)||
  /["']?(?:api[_-]?key|access[_-]?token|client[_-]?secret|password)["']?\s*[=:]\s*["']([A-Za-z0-9_+\/.=-]{16,})["']/i.test(text)||
  /(?:api[_-]?key|access[_-]?token|client[_-]?secret|password)\s*[=:]\s*(?!process\.env|os\.environ)[A-Za-z0-9_+\/.=-]{16,}(?=\s|$)/i.test(text)||
  /Authorization\s*:\s*Bearer\s+[A-Za-z0-9._~+\/-]{16,}/i.test(text);
}
function relativeFile(file){
 if(typeof file!=='string'||!file||file.includes('\0')||file.includes('\\')||path.isAbsolute(file)||file.split('/').some(part=>!part||part==='.'||part==='..'))refuse('Select explicit portable relative file paths.');
 if(file.split('/').some(part=>['.git','node_modules','.venv','venv','__pycache__','.storage-owner.json'].includes(part)||/^(?:webkit-|ffmpeg-)/.test(part))||sensitivePath(file))refuse('The selected list includes a forbidden or sensitive path.');
 return file;
}
async function chain(file,{create=false}={}){
 let current=path.parse(file).root;
 for(const part of file.slice(current.length).split(path.sep).filter(Boolean)){
  current=path.join(current,part);let s=await stat(current);
  if(!s&&create){await mkdir(current,{mode:0o700});s=await stat(current);}
  if(!s)return false;
  if(!s.isDirectory()||s.isSymbolicLink())refuse('A directory is missing, linked or unsafe.');
 }
 return true;
}
async function safeBytes(file,maxFileBytes){
 if(!await chain(path.dirname(file)))refuse('A source parent is missing.');
 const before=await stat(file);
 if(!before||!before.isFile()||before.isSymbolicLink()||before.nlink!==1n)refuse('Only unlinked regular source files can be preserved.');
 if(before.size>BigInt(maxFileBytes))refuse('A selected file exceeds the small-file preservation limit.');
 const handle=await open(file,constants.O_RDONLY|constants.O_NOFOLLOW);
 try{
  const opened=await handle.stat({bigint:true});if(!same(before,opened))refuse('A selected file changed while opening.');
  const chunks=[];let length=0;
  for await(const chunk of handle.createReadStream({autoClose:false,highWaterMark:65536})){
   length+=chunk.length;if(length>maxFileBytes)refuse('A selected file grew beyond the small-file preservation limit.');chunks.push(chunk);
  }
  const bytes=Buffer.concat(chunks,length),finished=await handle.stat({bigint:true}),after=await stat(file);
  if(bytes.length>maxFileBytes||!after||!same(opened,finished)||!same(finished,after))refuse('A selected file changed during inspection.');
  if(sensitiveContent(bytes))refuse('Potential secret material was detected; no selected contents are reported.');
  return {bytes,stat:after};
 }finally{await handle.close();}
}
async function nearest(file){let current=file;while(!await stat(current)){const parent=path.dirname(current);if(parent===current)refuse('No existing destination parent.');current=parent;}return current;}
async function destinationSafety(destinationRoot,{allowTemporaryDestination=false}={}){
 if(typeof destinationRoot!=='string'||!path.isAbsolute(destinationRoot)||destinationRoot.includes('\0'))refuse('An absolute permanent private destination is required.');
 const destination=path.resolve(destinationRoot),ancestor=await nearest(destination);
 if(destination.split(path.sep).includes('.git'))refuse('Private preservation must not be inside Git metadata.');
 await chain(ancestor);
 if(await realpath(ancestor)!==ancestor)refuse('Destination ancestors must not contain symbolic links.');
 if(!allowTemporaryDestination){
  for(const folder of ['/private/tmp','/tmp','/private/var/tmp','/var/tmp',tmpdir()]){
   const actual=await realpath(folder).catch(()=>path.resolve(folder));
   if(inside(actual,destination))refuse('Preservation requires a permanent destination outside temporary storage.');
  }
  if(destination.split(path.sep).includes('tmp'))refuse('The private destination must not be inside a project tmp directory.');
 }
 let gitRoot;
 try{
  const flags=(await exec('git',['--no-optional-locks','-c','core.fsmonitor=false','-c','core.hooksPath=/dev/null','rev-parse','--is-inside-git-dir','--is-bare-repository'],{cwd:ancestor,timeout:5000,maxBuffer:65536})).stdout.trim().split('\n');
  if(flags.includes('true'))refuse('Private preservation must not be inside Git metadata or a bare repository.');
 }catch(e){if(e.code==='UNSAFE_PRESERVATION')throw e;if(e.code!==128)refuse('Cannot establish the destination Git metadata status.');}
 try{gitRoot=(await exec('git',['--no-optional-locks','-c','core.fsmonitor=false','rev-parse','--show-toplevel'],{cwd:ancestor,timeout:5000,maxBuffer:65536})).stdout.trim();}
 catch(e){if(e.code!==128)refuse('Cannot establish the destination Git status.');}
 if(gitRoot){
  const relative=path.relative(gitRoot,destination).split(path.sep).join('/');
  try{
   await exec('git',['--no-optional-locks','check-ignore','--no-index','-q','--',relative],{cwd:gitRoot,timeout:5000,maxBuffer:65536});
   const tracked=(await exec('git',['--no-optional-locks','ls-files','-z','--',relative],{cwd:gitRoot,timeout:5000,maxBuffer:65536})).stdout;
   if(tracked)refuse('The private destination includes Git-tracked files.');
  }catch(e){if(e.code==='UNSAFE_PRESERVATION')throw e;refuse('A destination inside Git must be explicitly ignored and entirely untracked.');}
 }
 const existing=await stat(destination);
 if(existing&&((existing.mode&0o077n)!==0n||(typeof process.getuid==='function'&&existing.uid!==BigInt(process.getuid()))))refuse('An existing private destination must be owned by this user with mode 0700.');
 return destination;
}
async function writeExclusive(file,bytes){
 await chain(path.dirname(file));
 const handle=await open(file,constants.O_WRONLY|constants.O_CREAT|constants.O_EXCL|constants.O_NOFOLLOW,0o600);
 try{await handle.writeFile(bytes);await handle.sync();}finally{await handle.close();}
}

/** Preserve only explicitly listed small files. Dry-run is the default.
 * destinationRoot is permanent, private and outside Git or explicitly ignored;
 * no files are removed on failure, and existing collections are never replaced.
 * allowTemporaryDestination exists solely for synthetic, isolated tests.
 */
export async function preserveFiles({sourceRoot,files,destinationRoot,collectionId,dryRun=true,maxFileBytes=8*MiB,maxTotalBytes=64*MiB,allowTemporaryDestination=false}={}){
 if(typeof sourceRoot!=='string'||!path.isAbsolute(sourceRoot)||!await chain(sourceRoot)||await realpath(sourceRoot)!==path.resolve(sourceRoot))refuse('An absolute, unlinked source directory is required.');
 sourceRoot=path.resolve(sourceRoot);
 if(typeof collectionId!=='string'||!/^[A-Za-z0-9][A-Za-z0-9._-]{0,127}$/.test(collectionId))refuse('A safe collection ID is required.');
 if(!Array.isArray(files)||!files.length||files.length>2000)refuse('Select between 1 and 2000 explicit files.');
 if(!Number.isSafeInteger(maxFileBytes)||maxFileBytes<1||maxFileBytes>MAX_FILE||!Number.isSafeInteger(maxTotalBytes)||maxTotalBytes<1||maxTotalBytes>MAX_TOTAL)refuse('Small-file limits must not exceed 32 MiB per file and 128 MiB total.');
 if(typeof dryRun!=='boolean'||typeof allowTemporaryDestination!=='boolean')refuse('Preservation switches must be booleans.');
 const selected=files.map(relativeFile).sort();if(new Set(selected).size!==selected.length)refuse('The selected list contains duplicate paths.');
 const destination=await destinationSafety(destinationRoot,{allowTemporaryDestination});
 if(inside(destination,sourceRoot))refuse('The private destination must not contain the source directory.');
 const collection=path.join(destination,collectionId);
 if(await stat(collection))refuse('This collection already exists; use a new ID.');
 const data=[],entries=[];let totalBytes=0;
 // Inspect every source before creating a destination. Memory is bounded above.
 for(const file of selected){
  const absolute=path.join(sourceRoot,file);if(inside(destination,absolute))refuse('A selection points into the preservation destination.');
  const result=await safeBytes(absolute,maxFileBytes);totalBytes+=result.bytes.length;
  if(totalBytes>maxTotalBytes)refuse('The selected files exceed the total small-file preservation limit.');
  data.push({file,...result});entries.push({path:file,bytes:result.bytes.length,sha256:digest(result.bytes)});
 }
 const manifest={version:1,kind:'explicit-file-preservation',collectionId,sourceRoot,createdAt:new Date().toISOString(),status:dryRun?'dry-run':'preserved',files:entries,totalBytes};
 const manifestPath=path.join(collection,'manifest.json');
 if(dryRun)return {...manifest,destination:collection,manifestPath};
 await destinationSafety(destination,{allowTemporaryDestination});
 await chain(destination,{create:true});
 // mkdir is exclusive: concurrent attempts cannot adopt an existing folder.
 await mkdir(collection,{mode:0o700});
 await writeExclusive(path.join(collection,'plan.json'),JSON.stringify({...manifest,status:'incomplete'},null,2)+'\n');
 for(const {file,bytes,stat:before} of data){
  const source=path.join(sourceRoot,file);await chain(path.dirname(source));
  const current=await stat(source);if(!current||!same(before,current))refuse('A source changed before copying; the incomplete collection is retained.');
  const target=path.join(collection,'files',file);await chain(path.dirname(target),{create:true});
  await writeExclusive(target,bytes);
  const copied=await safeBytes(target,maxFileBytes);
  if(digest(copied.bytes)!==digest(bytes))refuse('Copied bytes failed SHA-256 verification; the incomplete collection is retained.');
 }
 await writeExclusive(manifestPath,JSON.stringify(manifest,null,2)+'\n');
 return {...manifest,destination:collection,manifestPath};
}

// Local preparation only. npm test and Pages always run the whole suite.
import {execFile} from 'node:child_process';
import {createHash,randomUUID} from 'node:crypto';
import {lstat,mkdir,readFile,readdir,realpath,rename,writeFile} from 'node:fs/promises';
import {hostname,release} from 'node:os';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {promisify} from 'node:util';

const exec=promisify(execFile);
const workspace='scripts/storage-workspace.test.mjs';
const digest=value=>createHash('sha256').update(value).digest('hex');
const settings={timeout:15000,maxBuffer:1024*1024};

export async function workspaceKey(root,env=process.env){
 const git=async args=>(await exec('git',args,{...settings,cwd:root,env,encoding:'buffer'})).stdout;
 const variables=Object.keys(env).filter(k=>k!=='DIGEST_FULL_TESTS'&&/^(GIT_|NODE_|DIGEST_|LC_|LANG$|HOME$|PATH$|TMPDIR$|TEMP$|TMP$|XDG_CONFIG_HOME$)/.test(k)).sort().map(k=>[k,env[k]]);
 // Keep configuration values and paths local. Only the digest is stored.
 const inputs=[1,root,hostname(),release(),process.platform,process.arch,process.execPath,process.versions,
  process.getuid?.(),variables,digest(await git(['--version','--build-options'])),
  digest(await git(['config','--null','--show-origin','--list']))];
 async function add(file){
  const full=path.join(root,file),s=await lstat(full);
  if(s.isDirectory()){
   for(const child of (await readdir(full)).sort())await add(file+'/'+child);
  }else if(s.isFile())inputs.push([file,digest(await readFile(full))]);
  else throw Error('Uncertain workspace test inputs');
 }
 for(const file of ['scripts/storage',workspace,'scripts/preparation-tests.mjs','package.json','package-lock.json','node_modules/.package-lock.json'])await add(file);
 return digest(JSON.stringify(inputs));
}

function passed(tap){
 const count=Number(tap.match(/^# tests (\d+)$/m)?.[1]);
 return count>0 && Number(tap.match(/^# pass (\d+)$/m)?.[1])===count &&
  ['fail','cancelled','skipped','todo'].every(k=>tap.includes('\n# '+k+' 0\n'));
}

async function cachePath(root){
 const folder=path.join(root,'tmp');
 await mkdir(folder,{recursive:true});
 if(await realpath(folder)!==folder)throw Error('Linked cache folder');
 const file=path.join(folder,'preparation-workspace-tests.json');
 const info=await lstat(file).catch(e=>{if(e.code!=='ENOENT')throw e;});
 if(info&&(!info.isFile()||info.nlink!==1||info.size>1024*1024||(info.mode&0o077)||process.getuid&&info.uid!==process.getuid()))throw Error('Unexpected cache path');
 return file;
}

function valid(proof,key){
 return proof?.status==='passed'&&proof.key===key&&Number.isFinite(Date.parse(proof.checkedAt))&&
  typeof proof.tap==='string'&&passed(proof.tap)&&proof.sha256===digest(JSON.stringify([key,proof.checkedAt,proof.tap]));
}

async function run(files,root){
 try{
  const {stdout,stderr}=await exec(process.execPath,['--test','--test-reporter=tap',...files],{cwd:root,maxBuffer:16*1024*1024});
  process.stdout.write(stdout);process.stderr.write(stderr);
  return stdout;
 }catch(error){
  process.stdout.write(error.stdout??'');process.stderr.write(error.stderr??'');throw Error('Preparation tests failed');
 }
}

export async function preparationTests({root=process.cwd(),env=process.env,execute=run,keyFor=workspaceKey}={}){
 const files=(await readdir(path.join(root,'scripts'))).filter(f=>f.endsWith('.test.mjs')).sort().map(f=>'scripts/'+f);
 const ordinary=files.filter(f=>f!==workspace);
 if(!files.includes(workspace)||!ordinary.length)throw Error('Missing required preparation suites');
 const ci=Boolean(env.CI||env.GITHUB_ACTIONS);
 const key=ci?null:await keyFor(root,env).catch(()=>null);
 const file=key?await cachePath(root).catch(()=>null):null;
 const previous=file&&env.DIGEST_FULL_TESTS!=='1'?await readFile(file,'utf8').then(JSON.parse).catch(()=>null):null;
 const reused=valid(previous,key);
 // A failed forced recheck must not leave a previous pass eligible.
 async function save(value){
  if(!file||file!==await cachePath(root))throw Error('No safe cache');
  const temp=file+'.'+randomUUID();
  await writeFile(temp,JSON.stringify(value)+'\n',{flag:'wx',mode:0o600});
  await rename(temp,file);
 }
 let recording=Boolean(file&&!reused);
 if(recording)try{await save({status:'running'});}catch{recording=false;}
 const outcomes=await Promise.allSettled([Promise.resolve().then(()=>execute(ordinary,root)),reused?previous.tap:Promise.resolve().then(()=>execute([workspace],root))]);
 for(const result of outcomes)if(result.status==='rejected')throw result.reason;
 const tap=outcomes[1].value;
 if(!passed(tap))throw Error('Incomplete workspace tests');
 if((reused||recording)&&key!==await keyFor(root,env).catch(()=>null))throw Error('Workspace test inputs changed during preparation. Retry.');
 const checkedAt=reused?previous.checkedAt:new Date().toISOString();
 if(recording)try{await save({status:'passed',key,checkedAt,tap,sha256:digest(JSON.stringify([key,checkedAt,tap]))});}
 catch{recording=false;}
 return {workspaceTests:reused?'reused':'ran',checkedAt,cacheAvailable:reused||recording};
}

if(process.argv[1]&&path.resolve(process.argv[1])===fileURLToPath(import.meta.url)){
 preparationTests().then(result=>console.log('Digest tests '+JSON.stringify(result))).catch(error=>{console.error(error.message);process.exitCode=1;});
}

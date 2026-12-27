import {execFile} from 'node:child_process';
import {realpath} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import path from 'node:path';
import {promisify} from 'node:util';

const exec=promisify(execFile);
const defaultTemporaryRoots=[tmpdir(),'/tmp','/private/tmp','/var/tmp','/private/var/tmp','/var/folders','/private/var/folders'];
const inside=(root,file)=>file===root||file.startsWith(root+path.sep);
const enabled=value=>value==='true'||value==='1';

async function canonical(file){return realpath(path.resolve(file)).catch(()=>path.resolve(file));}

/** Read-only guard: a linked checkout can reuse a persistent primary repository. */
export async function inspectWorkspace(root,{operation='large-output operation',allowTemporary=false,env=process.env,tempRoots=defaultTemporaryRoots}={}){
 if(typeof root!=='string'||!root||typeof allowTemporary!=='boolean'||!Array.isArray(tempRoots))throw Error('Expected a workspace root and explicit workspace options.');
 root=await realpath(path.resolve(root));
 const temporaryRoots=await Promise.all(tempRoots.map(canonical));
 const temporary=temporaryRoots.some(base=>inside(base,root));
 let primary=null,registered=false,linked=false,gitReason;
 try{
  const top=await exec('git',['--no-optional-locks','rev-parse','--show-toplevel'],{cwd:root,timeout:10000,maxBuffer:1024*1024});
  if(await canonical(top.stdout.trimEnd())!==root)throw Error('Workspace is not a checkout root.');
  const {stdout}=await exec('git',['--no-optional-locks','-c','core.quotepath=false','worktree','list','--porcelain'],{cwd:root,timeout:10000,maxBuffer:1024*1024,env:{...process.env,GIT_TERMINAL_PROMPT:'0'}});
  const entries=stdout.split('\n').filter(line=>line.startsWith('worktree ')).map(line=>line.slice(9));
  const paths=await Promise.all(entries.map(canonical));
  primary=paths[0]??null;registered=paths.includes(root);linked=registered&&root!==primary;
 }catch{gitReason='No registered Git checkout could be confirmed.';}
 const primaryTemporary=primary!==null&&temporaryRoots.some(base=>inside(base,primary));
 const persistentLinked=linked&&!primaryTemporary;
 const blocked=primaryTemporary||temporary&&!persistentLinked;
 const ci=enabled(env.CI)||enabled(env.GITHUB_ACTIONS);
 const bypass=blocked?(allowTemporary?'explicit-recovery':ci?'ci':null):null;
 const classification=blocked?(!temporary&&primaryTemporary?'temporary-primary':primary?'temporary-clone':'temporary-directory'):persistentLinked?'registered-worktree':primary?'primary-worktree':'not-a-checkout';
 const allowed=!blocked||Boolean(bypass);
 const reason=blocked?(bypass==='explicit-recovery'?'Temporary workspace explicitly allowed for recovery; retain its inputs and records.':bypass==='ci'?'Temporary workspace allowed for this CI execution.':'Use the existing registered publisher worktree in the persistent repository before creating large outputs.'):gitReason??'Persistent repository or registered worktree confirmed.';
 return {root,primary,registered,linked,temporary,primaryTemporary,classification,allowed,bypass,operation,reason,warnings:blocked?[reason]:gitReason?[gitReason]:[]};
}

export async function assertWorkspace(root,options={}){
 const result=await inspectWorkspace(root,options);
 if(!result.allowed){
  const error=Error(`${result.operation} refused in temporary workspace ${result.root}. ${result.reason} Existing work can be resumed only with an explicit temporary-workspace allowance.`);
  error.code='TEMPORARY_WORKSPACE';error.workspace=result;throw error;
 }
 return result;
}

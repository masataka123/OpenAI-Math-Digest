import {execFile} from 'node:child_process';
import {lstat, mkdir, realpath} from 'node:fs/promises';
import {promisify} from 'node:util';
import path from 'node:path';

const exec=promisify(execFile);
async function git(cwd,...args){
 const {stdout}=await exec('git',['--no-optional-locks',...args],{cwd,maxBuffer:16*1024*1024});
 return stdout.trimEnd();
}
async function info(p){
 try{return await lstat(p);}catch(e){if(e.code!=='ENOENT')throw e;}
}

// Derive one fixed destination from the primary worktree, even from a linked
// checkout. No checkout, reset, automatic pull or deletion in an existing tree.
export async function publisher(root,{kind,create=false}){
 if(!['catalog','comics'].includes(kind))throw Error('Specify --kind catalog or comics.');
 const branch=kind==='catalog'?'codex/catalog-publish':'codex/comics-fast-publish';
 const list=async()=> (await git(root,'-c','core.quotepath=false','worktree','list','--porcelain')).split('\n').filter(line=>line.startsWith('worktree ')).map(line=>line.slice(9));
 const registered=await list();
 const main=await realpath(registered[0]);
 const tmp=path.join(main,'tmp'),folder=path.join(tmp,kind+'-publisher');
 const parent=await info(tmp);
 if(parent&&!parent.isDirectory())throw Error('Unsafe tmp directory');
 const entry=await info(folder);
 if(entry&&(!entry.isDirectory()||!registered.includes(folder)))throw Error('Destination is not a registered worktree: '+folder);
 const upstream=await git(root,'rev-parse','--verify','refs/remotes/origin/main^{commit}');
 let created=false;
 if(!entry){
  if(registered.includes(folder))throw Error('Missing registered worktree. Inspect git worktree list.');
  if(!create)return {folder,branch,status:'absent',upstream};
  if(!parent)await mkdir(tmp);
  if(await realpath(tmp)!==tmp)throw Error('Unsafe tmp directory');
  await git(main,'worktree','add','-b',branch,folder,upstream);
  created=true;
 }
 if(!(await list()).includes(folder)||await realpath(folder)!==folder||
    await git(folder,'rev-parse','--show-toplevel')!==folder||
    await git(folder,'branch','--show-current')!==branch)throw Error('Unexpected publisher checkout: '+folder);
 const head=await git(folder,'rev-parse','HEAD');
 const dirty=Boolean(await git(folder,'status','--porcelain','--untracked-files=normal'));
 return {folder,branch,head,upstream,created,status:dirty?'dirty':head===upstream?'ready':'different-head'};
}

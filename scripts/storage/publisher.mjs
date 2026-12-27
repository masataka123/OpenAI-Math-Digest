import {execFile} from 'node:child_process';
import {lstat,mkdir,readdir,readFile,realpath} from 'node:fs/promises';
import {promisify} from 'node:util';
import path from 'node:path';
import {readRun,withPublisherLock} from './managed.mjs';
import {assertWorkspace} from './workspace.mjs';

const exec=promisify(execFile);
async function defaultGit(cwd,args){
 const {stdout}=await exec('git',['--no-optional-locks',...args],{cwd,timeout:120000,maxBuffer:16*1024*1024,env:{...process.env,GIT_TERMINAL_PROMPT:'0'}});
 return stdout.trimEnd();
}
async function info(file){try{return await lstat(file);}catch(error){if(error.code!=='ENOENT')throw error;return null;}}
function worktrees(text){return text.split(/\n\n+/).filter(Boolean).map(block=>{
 const lines=block.split('\n');return {folder:lines.find(line=>line.startsWith('worktree '))?.slice(9),branch:lines.find(line=>line.startsWith('branch '))?.slice(7),locked:lines.some(line=>line==='locked'||line.startsWith('locked ')),prunable:lines.some(line=>line==='prunable'||line.startsWith('prunable '))};
}).filter(entry=>entry.folder);}

// A read-only benchmark can finish without a publication. Never infer this
// from "ready" alone: require the matching successful public check and dry run.
async function verifiedReplay(folder,report){
 if(report.status!=='ready'||report.release||!Array.isArray(report.changedCatalogIds)||report.changedCatalogIds.length||!report.siteFingerprint||!report.manifestHash)return false;
 async function evidence(name){
  const file=path.join(folder,name),entry=await info(file);
  if(!entry?.isFile()||entry.size>4194304)return null;
  return JSON.parse(await readFile(file,'utf8'));
 }
 const dry=(await evidence('benchmark.json'))?.noPublication;
 if(dry?.dryRun!==true||dry.willCommit!==false)return false;
 const check=await evidence('public-checks.json');
 return check?.siteFingerprint===report.siteFingerprint&&check.manifestHash===report.manifestHash&&
  Number.isSafeInteger(check.checks)&&check.checks>0&&check.passed===check.checks&&check.results?.length===check.checks;
}

async function unfinished(root,{skipLock}={}){
 const found=[];
 for(const [kind,name] of [['catalog','catalog-release.lock'],['comics','comics-pipeline.lock']]){
  if(kind!==skipLock&&await info(path.join(root,'tmp',name)))found.push({path:'tmp/'+name,reason:'Publisher lock exists; its owner must be checked.'});
 }
 for(const kind of ['catalog','comics']){
  const base=path.join(root,'tmp/runs',kind),entry=await info(base);if(!entry)continue;
  if(!entry.isDirectory()||entry.isSymbolicLink()){found.push({path:'tmp/runs/'+kind,reason:'Unsafe run directory.'});continue;}
  for(const run of await readdir(base,{withFileTypes:true})){
   const relative='tmp/runs/'+kind+'/'+run.name;
   if(!run.isDirectory()){found.push({path:relative,reason:'Unknown managed run entry.'});continue;}
   try{const record=await readRun({root,kind,id:run.name});if(!record||record.status!=='cleaned')found.push({path:relative,status:record?.status??'unregistered',reason:'Run has not completed publication and cleanup.'});}
   catch{found.push({path:relative,reason:'Managed run cannot be verified; retain it.'});}
  }
 }
 // Older comic runs predate managed storage and can use nested run names.
 // Bound the read-only traversal; an incomplete scan never authorizes an update.
 async function records(baseRelative,kind){
  const base=path.join(root,baseRelative),entry=await info(base);if(!entry)return;
  if(!entry.isDirectory()||entry.isSymbolicLink()){found.push({path:baseRelative,reason:'Unsafe preparation record directory.'});return;}
  let inspected=0,exhausted=false;
  async function walk(relative,depth){
   if(exhausted)return;
   if(depth>16){found.push({path:relative,reason:'Record nesting exceeds the safe scan limit.'});return;}
   const entries=await readdir(path.join(root,relative),{withFileTypes:true});inspected+=entries.length;
   if(inspected>20000){found.push({path:baseRelative,reason:'Record scan limit reached; inspect existing work before updating.'});exhausted=true;return;}
   const reportFile=entries.find(entry=>entry.name==='report.json'),manifest=entries.some(entry=>entry.name==='manifest.json');
   if(reportFile){
    if(!reportFile.isFile())found.push({path:relative+'/report.json',reason:'Unsafe report path.'});
    else try{
     const report=JSON.parse(await readFile(path.join(root,relative,'report.json'),'utf8'));
     const complete=kind==='comics'?(report.status==='published'||await verifiedReplay(path.join(root,relative),report)):report.status==='automated-checks-passed';
     if(!complete)found.push({path:relative,status:report.status??'unknown',reason:kind==='comics'?'Comic run is unfinished.':'Catalogue preparation is unfinished.'});
    }catch{found.push({path:relative,reason:'Preparation record is unreadable; retain it.'});}
   }else if(kind==='comics'&&manifest||kind==='catalog'&&depth===2)found.push({path:relative,reason:'Preparation has no readable completion record.'});
   for(const entry of entries){
    if(entry.isSymbolicLink())found.push({path:relative+'/'+entry.name,reason:'Linked preparation path requires inspection.'});
    else if(entry.isDirectory())await walk(relative+'/'+entry.name,depth+1);
   }
  }
  await walk(baseRelative,0);
 }
 await records('coordination/comics/runs','comics');
 await records('tmp/catalog-preparation','catalog');
 return found;
}

// Existing worktrees and branches are retained. Only explicit fetch/ffOnly
// options can update refs/the dedicated checkout; the authoring tree is untouched.
export async function publisher(root,{kind,create=false,fetch=false,ffOnly=false,confirmIdle=false,gitCommand=defaultGit,workspaceOptions={}}={}){
 if(!['catalog','comics'].includes(kind))throw Error('Specify --kind catalog or comics.');
 if([create,fetch,ffOnly,confirmIdle].some(value=>typeof value!=='boolean'))throw Error('Publisher actions must be explicit boolean options.');
 if(create&&ffOnly)throw Error('Use --create or --ff-only separately.');
 if(ffOnly&&!confirmIdle)throw Error('Fast-forward requires explicit confirmation that no work is in progress.');
 const git=(cwd,...args)=>gitCommand(cwd,args),branch=kind==='catalog'?'codex/catalog-publish':'codex/comics-fast-publish';
 const list=async()=>worktrees(await git(root,'-c','core.quotepath=false','worktree','list','--porcelain'));
 let registered=await list();
 if(!registered.length)throw Error('No registered primary worktree.');
 const main=await realpath(registered[0].folder),tmp=path.join(main,'tmp'),fallback=path.join(tmp,kind+'-publisher');
 const matches=registered.filter(entry=>entry.branch==='refs/heads/'+branch);
 if(matches.length>1)throw Error('More than one registered publisher branch checkout.');
 let selected=matches[0],folder=selected?.folder??fallback;
 if(selected&&folder!==fallback){
  const reason='The dedicated publisher branch is registered at '+folder+'; the required location is '+fallback+'. Preserve that checkout and inspect its ownership before any change.';
  if(create||fetch||ffOnly)throw Error(reason);
  return {folder,expectedFolder:fallback,branch,main,status:'unexpected-location',remoteVerification:'not-checked',reason,created:false,fetched:false,updated:false};
 }
 const parent=await info(tmp);if(parent&&(!parent.isDirectory()||parent.isSymbolicLink()))throw Error('Unsafe tmp directory');
 const entry=await info(folder);
 if(entry&&(!entry.isDirectory()||entry.isSymbolicLink()||!registered.some(tree=>tree.folder===folder)))throw Error('Destination is not a registered worktree: '+folder);
 if(selected&&(selected.locked||selected.prunable))throw Error('Publisher worktree is locked or prunable; inspect it without changing it.');
 const primaryDirty=Boolean(await git(main,'status','--porcelain','--untracked-files=all'));
 let upstream;try{upstream=await git(root,'rev-parse','--verify','refs/remotes/origin/main^{commit}');}catch{}
 let remoteVerification='not-configured',remoteHead=null,reason='origin is not configured; only the local origin/main reference was compared.';
 const hasOrigin=(await git(root,'remote')).split('\n').includes('origin');
 // The no-origin path keeps local-only fixtures and legacy inspection usable.
 // A real publisher connected to origin must have a persistent primary root.
 if(hasOrigin&&(create||fetch||ffOnly))await assertWorkspace(main,{...workspaceOptions,operation:'Publisher '+(create?'creation':fetch?'fetch':'fast-forward')});
 const checkRemote=async()=>{
  if(!hasOrigin)return;
  try{
   const lines=(await git(root,'ls-remote','--exit-code','origin','refs/heads/main')).split('\n');
   if(lines.length!==1||!/^([a-f0-9]{40}|[a-f0-9]{64})\trefs\/heads\/main$/.test(lines[0]))throw Error('Unexpected remote reference.');
   remoteHead=lines[0].split('\t')[0];remoteVerification=upstream===remoteHead?'verified':'stale';
   reason=remoteVerification==='verified'?undefined:'The fetched origin/main differs from the remote main. Use an explicit fetch before updating the publisher.';
  }catch{remoteVerification='unavailable';remoteHead=null;reason='Remote main could not be verified. No checkout update is allowed; check connectivity and retry.';}
 };
 await checkRemote();
 let fetched=false,created=false,updated=false;
 if(fetch){
  if(!hasOrigin||remoteVerification==='unavailable')throw Error(reason);
  const expectedRemote=remoteHead;
  // An empty refmap disables opportunistic tracking-ref updates. Fetch objects
  // first, then reject a rewritten remote history before advancing origin/main.
  await git(main,'-c','maintenance.auto=false','-c','fetch.writeCommitGraph=false','fetch','--no-tags','--no-recurse-submodules','--no-write-fetch-head','--no-auto-maintenance','--refmap=','origin','refs/heads/main');
  fetched=true;await git(root,'rev-parse','--verify',expectedRemote+'^{commit}');await checkRemote();
  if(remoteVerification==='unavailable'||remoteHead!==expectedRemote)throw Error('Remote main changed while fetching; retry inspection.');
  let current;try{current=await git(root,'rev-parse','--verify','refs/remotes/origin/main^{commit}');}catch{}
  if(current!==upstream)throw Error('origin/main changed while fetching; no tracking reference was overwritten. Retry inspection.');
  if(upstream&&upstream!==remoteHead)try{await git(root,'merge-base','--is-ancestor',upstream,remoteHead);}catch{throw Error('Remote main is not a fast-forward of origin/main. Inspect the rewritten history; the tracking reference and worktree were retained.');}
  if(upstream!==remoteHead)await git(main,'update-ref','-m','storage publisher: fetch origin/main','refs/remotes/origin/main',remoteHead,upstream??'');
  upstream=remoteHead;await checkRemote();
  if(remoteVerification!=='verified')throw Error(reason??'Remote main changed while fetching; retry inspection.');
 }
 if(!entry){
  if(registered.some(tree=>tree.folder===folder))throw Error('Missing registered worktree. Inspect git worktree list.');
  if(!create)return {folder,branch,main,status:'absent',upstream,primaryDirty,remoteVerification,remoteHead,reason,fetched,created,updated};
  if(!upstream||hasOrigin&&remoteVerification!=='verified')throw Error(reason??'Fetch origin/main explicitly before creating a publisher.');
  if(!parent)await mkdir(tmp);
  if(await realpath(tmp)!==tmp)throw Error('Unsafe tmp directory');
  let branchExists=false;try{await git(main,'rev-parse','--verify','refs/heads/'+branch);branchExists=true;}catch{}
  await git(main,'worktree','add',...(branchExists?[folder,branch]:['-b',branch,folder,upstream]));created=true;
 }
 const validate=async()=>{
  registered=await list();selected=registered.find(tree=>tree.folder===folder);
  if(!selected||selected.locked||selected.prunable||selected.branch!=='refs/heads/'+branch||await realpath(folder)!==folder||await git(folder,'rev-parse','--show-toplevel')!==folder||await git(folder,'branch','--show-current')!==branch)throw Error('Unexpected publisher checkout: '+folder);
  const common=await git(folder,'rev-parse','--git-common-dir'),primaryCommon=await git(main,'rev-parse','--git-common-dir');
  if(await realpath(path.resolve(folder,common))!==await realpath(path.resolve(main,primaryCommon)))throw Error('Publisher no longer shares the registered repository.');
 };
 const operationState=async({skipLock}={})=>{
  await validate();const head=await git(folder,'rev-parse','HEAD'),dirty=Boolean(await git(folder,'status','--porcelain','--untracked-files=all')),activeWork=await unfinished(folder,{skipLock});
  for(const name of ['index.lock','MERGE_HEAD','CHERRY_PICK_HEAD','REVERT_HEAD','rebase-merge','rebase-apply','BISECT_LOG']){
   const file=await git(folder,'rev-parse','--git-path',name);if(await info(path.resolve(folder,file)))activeWork.push({path:name,reason:'Git operation or lock is present.'});
  }
  let canFastForward=false;if(!dirty&&!activeWork.length&&remoteVerification==='verified'&&upstream&&head!==upstream)try{await git(folder,'merge-base','--is-ancestor',head,upstream);canFastForward=true;}catch{}
  return {head,dirty,activeWork,canFastForward};
 };
 let state=await operationState();
 if(ffOnly){
  if(!hasOrigin||remoteVerification!=='verified')throw Error(reason??'Verify remote main before fast-forwarding.');
  await withPublisherLock(folder,kind,async()=>{
   state=await operationState({skipLock:kind});
   if(state.dirty||state.activeWork.length)throw Error('Publisher has edits, an unfinished run or a lock. Preserve it and resume that work.');
   if(await git(root,'rev-parse','--verify','refs/remotes/origin/main^{commit}')!==upstream)throw Error('origin/main changed during inspection; retry.');
   await checkRemote();if(remoteVerification!=='verified')throw Error(reason);
   if(state.head===upstream)return;
   if(!state.canFastForward)throw Error('Publisher is ahead of or diverged from origin/main. Inspect its commits; no reset or merge was performed.');
   await git(folder,'merge','--ff-only','--no-edit','--no-overwrite-ignore',upstream);updated=true;
  });
  state=await operationState();
 }
 const status=state.dirty?'dirty':state.activeWork.length?'busy':hasOrigin&&remoteVerification!=='verified'?(remoteVerification==='stale'?'stale-upstream':'remote-unchecked'):state.head===upstream?'ready':'different-head';
 return {folder,branch,main,...state,upstream,primaryDirty,remoteVerification,remoteHead,reason,fetched,created,updated,status};
}

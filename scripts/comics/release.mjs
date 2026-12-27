import {verifyPages} from '../storage/pages.mjs';
import {readFile,realpath} from 'node:fs/promises';
import path from 'node:path';
import {hash,readJSON,writeJSON,inside,relative,git,withLock,exists} from './common.mjs';
import {assertReady,comicDirectory,isComicSupportFile,runDirectory,saveReport} from './pipeline.mjs';
import {readComicStorage,failComicStorage,finishComicStorage,persistComicCompletion} from './storage.mjs';
import {finishPreviews} from './preview.mjs';
import {publicationNote} from './handoff.mjs';

const recordSubject='Record comics publication verification [skip ci]';

// Only the registered publisher worktree may publish from its dedicated branch.
export async function publicationTarget(root,gitCommand){
 const branch=await gitCommand(['branch','--show-current']);
 if(branch==='main')return {ref:'main',dedicated:false};
 if(branch!=='codex/comics-fast-publish')throw Error('Publish from main or the registered comics publisher worktree.');
 const top=await gitCommand(['rev-parse','--show-toplevel']),common=await gitCommand(['rev-parse','--git-common-dir']);
 const expected=path.resolve(root,common,'..','tmp/comics-publisher');
 if(await realpath(root)!==expected||await realpath(top)!==expected)throw Error('The comics publisher branch is allowed only in tmp/comics-publisher.');
 const worktrees=await gitCommand(['worktree','list','--porcelain']);
 const registered=worktrees.split(/\n\n+/).some(block=>{
  const lines=block.split('\n');
  return lines.includes('worktree '+expected)&&lines.includes('branch refs/heads/codex/comics-fast-publish');
 });
 if(!registered)throw Error('The comics publisher worktree is not registered.');
 return {ref:'HEAD:refs/heads/main',dedicated:true};
}

async function assertDedicatedHistory(gitCommand,report,runPath,{records=false}={}){
 const commit=report.release?.commit;
 if(!/^[a-f0-9]{40}$/.test(commit??''))throw Error('Missing publication commit for the comics publisher.');
 const head=await gitCommand(['rev-parse','HEAD']),remote=(await gitCommand(['ls-remote','origin','refs/heads/main'])).split(/\s+/)[0];
 if(!records){
  if(head!==commit||![report.release.baseCommit,commit].includes(remote))throw Error('Publisher HEAD or remote main changed; preserve this run and inspect the commits.');
  return;
 }
 if(head!==commit){
  await gitCommand(['merge-base','--is-ancestor',commit,'HEAD']);
  const subjects=(await gitCommand(['log','--format=%s',commit+'..HEAD'])).split('\n').filter(Boolean);
  const files=(await gitCommand(['log','--format=','--name-only',commit+'..HEAD'])).split('\n').filter(Boolean);
  if(!subjects.length||subjects.some(s=>s!==recordSubject)||!files.length||files.some(f=>!f.startsWith(runPath+'/')))throw Error('Publisher HEAD contains commits outside this run publication records.');
 }
 if(remote!==commit&&remote!==head){
  await gitCommand(['merge-base','--is-ancestor',commit,remote]);
  await gitCommand(['merge-base','--is-ancestor',remote,'HEAD']);
 }
}

async function publishedReceipt(directory,report){
 if(report.status!=='published'||!report.release?.verifiedAt||!/^[a-f0-9]{40}$/.test(report.release.commit??'')||report.release.workflow?.conclusion!=='success')throw Error('Published receipt is inconsistent');
 const receipt=path.join(directory,'publication-receipt.json');
 const proof=await readJSON(await exists(receipt)?receipt:path.join(directory,'public-checks.json'));
 if(proof.siteFingerprint!==report.siteFingerprint||proof.manifestHash!==report.manifestHash||!Number.isInteger(proof.checks)||proof.checks<1||proof.checks!==proof.passed||proof.results?.length!==proof.checks||proof.results.some(r=>!r.ok))throw Error('Published receipt is inconsistent');
 return proof;
}

export function repository(remote){
 const match=remote.match(/^(?:https:\/\/github\.com\/|git@github\.com:)([\w.-]+\/[\w.-]+?)(?:\.git)?$/);
 if(!match)throw Error('Expected a GitHub origin remote');return match[1];
}
export async function http(url,options={}){
 const result=await fetch(url,{...options,signal:AbortSignal.timeout(45000),headers:{'Cache-Control':'no-cache',...(process.env.GITHUB_TOKEN&&url.startsWith('https://api.github.com/')?{Authorization:'Bearer '+process.env.GITHUB_TOKEN}:{}),...options.headers}});
 if(!result.ok)throw Error(`HTTP ${result.status}: ${url}`);return result;
}
export async function verifyWorkflow(repo,commit,fetcher=http){
 return verifyPages(repo,commit,fetcher);
}
async function pool(items,work,limit=4){let next=0;const results=[];await Promise.all(Array.from({length:Math.min(limit,items.length)},async()=>{while(next<items.length){const i=next++;results[i]=await work(items[i]);}}));return results;}
export async function verifyPublic(root,{run,base='https://masataka123.github.io/OpenAI-Math-Digest/',fetcher=http,retry}){
 const directory=runDirectory(root,run),report=await readJSON(path.join(directory,'report.json'));if(!report.htmlHashes)throw Error('Prepare this run first');
 const dist=inside(root,report.dist),tasks=Object.entries(report.htmlHashes).map(([route,sha256])=>({kind:'html',route,sha256}));
 const seen=new Set();for(const target of report.routes.filter(r=>r.kind==='catalog'))for(const page of target.pages){
  for(const file of [page.png,page.webp].filter(Boolean)){
   if(seen.has(file))continue;seen.add(file);
   let asset=report.publicAssets?.[file];
   if(report.publicAssets&&(!asset||!/^[a-f0-9]{64}$/.test(asset.sha256??'')||!Number.isSafeInteger(asset.bytes)||asset.bytes<1))throw Error('Missing or invalid public image receipt: '+file);
   if(!asset){const data=await readFile(inside(dist,file));asset={sha256:hash(data),bytes:data.length};}
   tasks.push({kind:file===page.png&&page.webp?'png-head':'image',route:file,...asset});
  }
 }
 const started=performance.now();const check=async task=>{try{const response=await fetcher(new URL(task.route,base).href,{method:task.kind==='png-head'?'HEAD':'GET'});
  if(task.kind==='png-head'){if(Number(response.headers.get('content-length'))!==task.bytes)throw Error('PNG size differs');}
  else if(hash(Buffer.from(await response.arrayBuffer()))!==task.sha256)throw Error('Published content differs');return {...task,ok:true};
 }catch(error){return {...task,ok:false,error:error.message};}};
 const results=await pool(tasks,check);
 // Pages can expose a mix of versions during propagation. Only retry
 // failed URLs in this invocation, never accept a mismatch as success.
 if(retry)for(const delay of [3000,8000]){
  const failed=tasks.map((_,i)=>i).filter(i=>!results[i].ok);
  if(!failed.length)break;
  await retry(delay);
  await pool(failed,async i=>{results[i]=await check(tasks[i]);});
 }
 const proof={base,recordedAt:new Date().toISOString(),siteFingerprint:report.siteFingerprint,manifestHash:report.manifestHash,durationMs:Math.round(performance.now()-started),checks:results.length,passed:results.filter(r=>r.ok).length,results};await writeJSON(path.join(directory,'public-checks.json'),proof);
 if(proof.passed!==proof.checks)throw Error('Public verification failed; inspect public-checks.json.');return proof;
}

export async function verify(root,options){
 const directory=runDirectory(root,options.run),report=await readJSON(path.join(directory,'report.json'));
 await readComicStorage(root,directory,report);
 let workflow;
 if(report.status==='published'&&report.release?.verifiedAt){
  const receipt=await publishedReceipt(directory,report);
  if(!await exists(path.join(directory,'publication-receipt.json')))await writeJSON(path.join(directory,'publication-receipt.json'),receipt);
  const gitCommand=options.gitCommand??(args=>git(root,args));
  const repo=repository(report.release.repository?'https://github.com/'+report.release.repository:await gitCommand(['remote','get-url','origin']));
  workflow=await verifyWorkflow(repo,report.release.commit,options.fetcher);
 }
 else await assertReady(root,directory);
 const proof=await verifyPublic(root,options);
 if(workflow){proof.workflow=workflow;await writeJSON(path.join(directory,'public-checks.json'),proof);}
 if(report.status==='published')await persistComicCompletion(root,directory,report);
 return proof;
}

export function allowedBatchPath(file,ids,run,managedFiles=[],lang){
 return ['src/data/comics.json','src/data/comic-catalogs.json'].includes(file)||file.startsWith(run+'/')||(managedFiles.includes(file)&&ids.some(id=>['assets/comics/','public/images/comics/','coordination/comics/'].some(prefix=>file.startsWith(prefix+comicDirectory(id,lang)+'/'))));
}
export function assertRegistryScope(before,after,ids,key){
 for(const entry of before)if(!ids.includes(entry[key])&&JSON.stringify(entry)!==JSON.stringify(after.find(e=>e[key]===entry[key])))throw Error('Unrelated registry edits would be published: '+entry[key]);
 for(const entry of after)if(!ids.includes(entry[key])&&!before.some(e=>e[key]===entry[key]))throw Error('Unrelated new registry entry: '+entry[key]);
}
export async function publish(root,{run,authorized=false,dryRun=false,waitMs=900000,fetcher=http,sleep=ms=>new Promise(r=>setTimeout(r,ms)),gitCommand=args=>git(root,args),ready=assertReady}){
 // A manifest or an attached document cannot grant publication authorization.
 if(!authorized)throw Error('Publication needs the current user instruction; then pass --authorized explicitly.');
 return withLock(root,async()=>{
  const directory=runDirectory(root,run),saved=await readJSON(path.join(directory,'report.json')),runPath=relative(root,directory);
  const report=saved.status==='published'&&saved.release?.verifiedAt?saved:await ready(root,directory);
  const manifest=await readJSON(path.join(directory,'manifest.json'));
  const invocationClock=performance.now();
  try{
  await readComicStorage(root,directory,report);
  let target;
  async function finishStorage(){
   await finishComicStorage(root,directory,report);
   // The immutable public receipt must not be rewritten on a preview problem.
   try{await finishPreviews(root,directory,report,gitCommand);}
   catch(error){console.warn('確認画像の整理記録は要再確認です。'+error.message);}
  }
  async function finishRecords(){
   if(target.dedicated)await assertDedicatedHistory(gitCommand,report,runPath,{records:true});
   report.error=null;report.next=publicationNote(report);await saveReport(directory,report);
   const staged=(await gitCommand(['diff','--cached','--name-only'])).split('\n').filter(Boolean);if(staged.some(f=>!f.startsWith(runPath+'/')))throw Error('Unexpected staged changes before recording publication.');
   await gitCommand(['add','--',runPath]);const records=(await gitCommand(['diff','--cached','--name-only'])).split('\n').filter(Boolean);
   if(records.length)await gitCommand(['commit','-m',recordSubject]);await gitCommand(['push','origin',target.ref]);
  }
  if(report.status==='published'&&report.release?.verifiedAt){
   const receipt=await publishedReceipt(directory,report);
   const storage=await readComicStorage(root,directory,report);
   if(dryRun)return {dryRun:true,resume:storage?.status==='cleaned'?'already complete':'record-only push',commit:report.release.commit};
   if(storage?.status==='cleaned'){await finishStorage();return report;}
   if(!await exists(path.join(directory,'publication-receipt.json')))await writeJSON(path.join(directory,'publication-receipt.json'),receipt);
   target=await publicationTarget(root,gitCommand);
   const repo=repository(report.release.repository?'https://github.com/'+report.release.repository:await gitCommand(['remote','get-url','origin']));
   report.release.workflow=await verifyWorkflow(repo,report.release.commit,fetcher);
   const proof=await verifyPublic(root,{run,fetcher,retry:sleep});report.release.lastVerifiedAt=proof.recordedAt;
   await finishRecords();await finishStorage();return report;
  }
  target=await publicationTarget(root,gitCommand);
  const staged=(await gitCommand(['diff','--cached','--name-only'])).split('\n').filter(Boolean);
  if(staged.length&&(!report.release?.stagingFiles||staged.some(f=>!report.release.stagingFiles.includes(f))))throw Error('Existing staged changes must be preserved; resolve them before publishing this batch.');
  for(const file of ['src/data/comics.json','src/data/comic-catalogs.json']){
   const committed=JSON.parse(await gitCommand(['show','HEAD:'+file])),working=await readJSON(path.join(root,file));assertRegistryScope(Array.isArray(committed)?committed:committed.catalogs,Array.isArray(working)?working:working.catalogs,report.catalogIds,file.endsWith('/comics.json')?'catalogId':'id');
   if(manifest.lang==='en'){
    const japanese=items=>Array.isArray(items)?items.map(({english,...item})=>item):items;
    if(JSON.stringify(japanese(committed))!==JSON.stringify(japanese(working)))throw Error('English publication cannot change Japanese comic records or bibliography');
   }
  }
  const repo=repository(await gitCommand(['remote','get-url','origin']));
  const changed=(await gitCommand(['status','--porcelain','--untracked-files=all'])).split('\n').filter(Boolean).map(line=>line.slice(3));
  const support=new Set(manifest.lang==='en'?(manifest.siteFiles??[]).filter(isComicSupportFile):[]);
  const allowed=file=>allowedBatchPath(file,report.catalogIds,runPath,report.managedFiles,manifest.lang)||support.has(file);
  const files=changed.filter(allowed);
  const outside=changed.filter(file=>!allowed(file));
  if(dryRun)return {dryRun:true,repository:repo,files,untouchedChangeCount:outside.length,willCommit:files.some(file=>!file.startsWith(runPath+'/'))};
  report.release??={};report.release.repository=repo;await saveReport(directory,report);
  if(!report.release.commit){
   const remoteHead=(await gitCommand(['ls-remote','origin','refs/heads/main'])).split(/\s+/)[0];
   const head=await gitCommand(['rev-parse','HEAD']);
   if(remoteHead!==head)throw Error('Local HEAD differs from remote main. Review other commits before publishing this batch.');
   if(!files.some(file=>!file.startsWith(runPath+'/')))throw Error('This run has no new comic changes; use verify instead of republishing.');
   report.release.baseCommit=head;report.release.stagingFiles=files;await saveReport(directory,report);
   await gitCommand(['add','--',...files]);const actual=(await gitCommand(['diff','--cached','--name-only'])).split('\n').filter(Boolean);if(actual.some(file=>!allowed(file)))throw Error('Unexpected staged changes; publication stopped.');
   await gitCommand(['commit','-m','Publish comics '+report.catalogIds.join(', ')]);report.release.commit=await gitCommand(['rev-parse','HEAD']);await saveReport(directory,report);
  }
  if(!report.release.pushed){if(target.dedicated)await assertDedicatedHistory(gitCommand,report,runPath);await gitCommand(['-c','http.version=HTTP/1.1','-c','http.postBuffer=524288000','push','origin',target.ref]);report.release.pushed=true;await saveReport(directory,report);}
  const deadline=Date.now()+waitMs;let delay=15000,last='';
  while(report.release.workflow?.conclusion!=='success'&&Date.now()<deadline){
   const response=await fetcher(`https://api.github.com/repos/${repo}/actions/runs?head_sha=${report.release.commit}&per_page=5`);const data=await response.json();const runs=(data.workflow_runs??[]).filter(r=>r.head_sha===report.release.commit&&r.event==='push'&&r.head_branch==='main'&&r.path==='.github/workflows/pages.yml');
   const current=runs.find(r=>r.name==='Build and deploy OpenAI Math Digest');
   if(current){report.release.workflow={id:current.id,url:current.html_url,status:current.status,conclusion:current.conclusion};await saveReport(directory,report);
    const status=current.status+'/'+current.conclusion;if(status!==last){console.log('GitHub: '+status);last=status;}
    if(current.status==='completed'){if(current.conclusion!=='success')throw Error('GitHub publication failed: '+current.html_url);break;}}
   await sleep(delay);delay=Math.min(30000,Math.round(delay*1.5));
  }
  if(report.release.workflow?.conclusion!=='success')throw Error('Publication is still pending; resume publish with this same run.');
  report.release.workflow=await verifyWorkflow(repo,report.release.commit,fetcher);
  const proof=await verifyPublic(root,{run,fetcher,retry:sleep});await writeJSON(path.join(directory,'publication-receipt.json'),proof);report.release.verifiedAt=proof.recordedAt;report.release.checks=proof.checks;report.release.lastInvocationMs=Math.round(performance.now()-invocationClock);report.status='published';report.error=null;report.next=publicationNote(report);await saveReport(directory,report);
  await writeJSON(path.join(directory,'deployment.json'),report.release);
  // One small record-only commit; it never triggers a second site deployment.
  await finishRecords();await finishStorage();return report;
  }catch(error){
   if(!dryRun){report.status=report.release?.verifiedAt?'published':'publication-failed';report.error=error.message;report.next='同じrunで publish --authorized を再実行。完了済みのcommit・pushは再利用する。';try{await failComicStorage(root,directory,report);}catch(storageError){report.storageError=storageError.message;}await saveReport(directory,report);}
   throw error;
  }
 });
}

import {readFile,writeFile,mkdir,rename,readdir} from 'node:fs/promises';
import {createHash,randomUUID} from 'node:crypto';
import {execFile,spawn} from 'node:child_process';
import {promisify} from 'node:util';
import path from 'node:path';
import {pathToFileURL} from 'node:url';
import {verifyPages} from './storage/pages.mjs';
import {withPublisherLock,beginRun,assertEmptyRun,sealRun,failRun,finishRun,cleanRun,readRun} from './storage/managed.mjs';
import {persistCompletion,readCompletion,growthWarnings} from './storage/completion.mjs';
import {assertWorkspace} from './storage/workspace.mjs';

const exec=promisify(execFile),hash=data=>createHash('sha256').update(data).digest('hex');
const validId=id=>typeof id==='string'&&/^[A-Za-z0-9][A-Za-z0-9._-]{0,127}$/.test(id);
const runArgs=(root,id)=>({root,kind:'catalog',id});
const directory=(root,id)=>{if(!validId(id))throw Error('Invalid --run ID.');return path.join(root,'tmp/runs/catalog',id);};
const readJSON=async file=>JSON.parse(await readFile(file,'utf8'));
async function writeJSON(file,value){await mkdir(path.dirname(file),{recursive:true});const temp=file+'.'+randomUUID()+'.tmp';await writeFile(temp,JSON.stringify(value,null,2)+'\n');await rename(temp,file);}
async function defaultGit(root,args){return (await exec('git',args,{cwd:root,maxBuffer:4*1024*1024})).stdout.trim();}

export function parseReleaseArgs(args){
 const [command,...rest]=args,options={command};
 if(!['prepare','verify','status','clean'].includes(command))throw Error('Use prepare --catalog NNN [--run ID], or verify|status|clean --run ID.');
 for(let i=0;i<rest.length;i++){
  const key=rest[i],value=rest[i+1];
  if(key==='--catalog'&&command==='prepare'&&!options.catalog&&/^\d{3}$/.test(value??''))options.catalog=rest[++i];
  else if(key==='--run'&&!options.id&&validId(value))options.id=rest[++i];
  else if(key==='--allow-temporary'&&!options.allowTemporary)options.allowTemporary=true;
  else throw Error('Unknown or incomplete argument: '+key);
 }
 if(command==='prepare'&&!options.catalog)throw Error('prepare requires --catalog NNN.');
 if(command!=='prepare'&&!options.id)throw Error(command+' requires --run ID.');
 return options;
}
export async function cleanHead(root,gitCommand=args=>defaultGit(root,args)){
 const commit=await gitCommand(['rev-parse','HEAD']);
 if(!/^[a-f0-9]{40}$/.test(commit))throw Error('Expected a 40-character HEAD commit.');
 if(await gitCommand(['status','--porcelain=v1','--untracked-files=all']))throw Error('Use a clean checkout for release verification. Preserve changes in the authoring checkout.');
 return commit;
}
const withReleaseLock=(root,work)=>withPublisherLock(root,'catalog',work);
async function runNode(root,logDirectory,name,args){
 const logFile=path.join(logDirectory,name+'.log');let output='';
 const code=await new Promise((resolve,reject)=>{
  const child=spawn(process.execPath,args,{cwd:root,env:process.env,stdio:['ignore','pipe','pipe']});
  const capture=chunk=>{output+=chunk.toString();process.stdout.write(chunk);};
  child.stdout.on('data',capture);child.stderr.on('data',capture);child.on('error',reject);child.on('close',code=>resolve(code??1));
 });
 await writeFile(logFile,output);if(code!==0)throw Error(`${name} failed; inspect ${logFile}`);return {code};
}
function publicBase(value){
 const url=new URL(value);if(!['https:','http:'].includes(url.protocol)||url.username||url.password||url.search||url.hash)throw Error('Invalid public site base.');
 if(!url.pathname.endsWith('/'))url.pathname+='/';return url;
}
// Check the exact catalogue pages and their direct local assets. All shared Astro
// bundles are included so CSS/JS dependencies are covered without HTML recursion.
export async function collectReleaseTargets(dist,{catalog,base}){
 const url=publicBase(base),files=new Set();
 for(const lang of ['ja','en']){
  files.add(`${lang}/catalog/${catalog.id}/index.html`);
  for(const id of catalog.paperIds)files.add(`${lang}/papers/${id}/index.html`);
  files.add(`pdf/catalog-${catalog.id}-${lang}.pdf`);
 }
 for(const file of [...files].filter(file=>file.endsWith('.html'))){
  const html=await readFile(path.join(dist,file),'utf8');
  for(const [,literal] of html.matchAll(/(?:href|src)=["']([^"']+)["']/g)){
   const target=new URL(literal.replaceAll('&amp;','&'),new URL(file.replace(/index\.html$/,''),url));
   if(target.origin!==url.origin||!target.pathname.startsWith(url.pathname))continue;
   const name=decodeURIComponent(target.pathname.slice(url.pathname.length));
   if(name.endsWith('/')||name.endsWith('.html')||!path.posix.extname(name))continue;
   if(name.includes('\\')||name.split('/').some(part=>part==='..'||part==='.'))throw Error('Invalid resource path: '+name);
   files.add(name);
  }
 }
 async function bundles(folder){
  let entries;try{entries=await readdir(path.join(dist,folder),{withFileTypes:true});}catch(error){if(error.code==='ENOENT')return;throw error;}
  for(const item of entries){const file=folder+'/'+item.name;if(item.isDirectory())await bundles(file);else files.add(file);}
 }
 await bundles('_astro');const targets=[];
 for(const file of [...files].sort()){const data=await readFile(path.join(dist,file));targets.push({file,sha256:hash(data),bytes:data.length});}
 return targets;
}
async function checkPDFs(root,dist,catalog){
 const editions=await readJSON(path.join(root,'src/data/pdf-editions.json'));
 for(const lang of ['ja','en']){
  const edition=editions[catalog]?.[lang];if(!/^[a-f0-9]{64}$/.test(edition?.sha256??''))throw Error(`Missing PDF edition hash: ${catalog}/${lang}`);
  const file=`pdf/catalog-${catalog}-${lang}.pdf`;
  if(hash(await readFile(path.join(dist,file)))!==edition.sha256)throw Error('PDF differs from its committed edition: '+file);
 }
}
export async function prepareRelease({root=process.cwd(),catalog,id,base,gitCommand=args=>defaultGit(root,args),run,checkLinks}){
 return withReleaseLock(root,async()=>{
  const commit=await cleanHead(root,gitCommand);
  id??=`${catalog.id}-${commit.slice(0,12)}-${new Date().toISOString().replaceAll(':','-')}-${randomUUID().slice(0,8)}`;
  const args=runArgs(root,id),folder=directory(root,id),reportFile=path.join(folder,'release.json');
  if(await readRun(args))throw Error('This release ID is already registered; inspect it or prepare a new --run ID.');
  const storage=await beginRun(args),dist=path.join(root,storage.dist);
  const report={schemaVersion:1,id,catalog:catalog.id,commit,base:publicBase(base).href,dist:storage.dist,status:'preparing',startedAt:new Date().toISOString(),steps:[],
   review:'PDF content, mathematical review and visual approval remain in the stage-2 records. This command checks the committed edition hashes.'};
  await writeJSON(reportFile,report);
  const execute=run??((name,argv)=>runNode(root,folder,name,argv));
  async function step(name,work){const start=performance.now();await work();report.steps.push({name,seconds:Number(((performance.now()-start)/1000).toFixed(2))});await writeJSON(reportFile,report);}
  try{
   await persistCompletion({...args,record:storage,phase:'started'});
   await step('build',async()=>{await assertEmptyRun(args);const result=await execute('build',['node_modules/astro/astro.js','build','--outDir',storage.dist]);if(result?.code&&result.code!==0)throw Error('Release build failed.');});
   await step('pdf-hashes',()=>checkPDFs(root,dist,catalog.id));
   await step('links',async()=>{
    const inspect=checkLinks??(await import('./check-links.mjs')).checkLinks;
    const result=await inspect({root:dist,base:new URL(report.base).pathname});report.links=result;
    if(result.errors.length)throw Error('Release link check failed: '+result.errors.slice(0,10).join('\n'));
   });
   report.targets=await collectReleaseTargets(dist,{catalog,base:report.base});
   if(await cleanHead(root,gitCommand)!==commit)throw Error('HEAD changed during release preparation.');
   report.manifest={schemaVersion:1,id,catalog:catalog.id,commit,base:report.base,dist:storage.dist,targets:report.targets};
   const sealed=await sealRun({...args,metadata:{commit,releaseSha256:hash(JSON.stringify(report.manifest))}});report.bytes=sealed.bytes;report.status='prepared';report.finishedAt=new Date().toISOString();
   report.storage={status:sealed.status,before:sealed.before,prepared:sealed.prepared,bytes:sealed.bytes,warnings:growthWarnings(sealed.before,sealed.prepared)};
   await persistCompletion({...args,record:sealed});
   await writeJSON(reportFile,report);return report;
  }catch(error){report.status='failed';report.error=error.message;report.finishedAt=new Date().toISOString();await writeJSON(reportFile,report);const failed=await failRun({...args,error:error.message});try{await persistCompletion({...args,record:failed});}catch(storageError){error.message+=' Private completion record: '+storageError.message;}throw error;}
 });
}

export function githubRepository(remote){
 const match=remote.match(/^(?:https:\/\/github\.com\/|git@github\.com:)([\w.-]+\/[\w.-]+?)(?:\.git)?$/);
 if(!match)throw Error('Expected a GitHub origin remote.');return match[1];
}
export async function releaseHttp(url){
 const headers={'Cache-Control':'no-cache'};
 if(url.startsWith('https://api.github.com/')){
  headers.Accept='application/vnd.github+json';
  if(process.env.GITHUB_TOKEN)headers.Authorization='Bearer '+process.env.GITHUB_TOKEN;
 }
 const result=await fetch(url,{headers,signal:AbortSignal.timeout(45000)});
 if(!result.ok)throw Error(`HTTP ${result.status}: ${url}`);return result;
}
export async function verifyWorkflow({repository,commit,fetcher=releaseHttp}){
 return verifyPages(repository,commit,fetcher);
}
export async function verifyRelease({root=process.cwd(),id,fetcher=releaseHttp,gitCommand=args=>defaultGit(root,args)}){
 return withReleaseLock(root,async()=>{
  const args=runArgs(root,id),folder=directory(root,id),reportFile=path.join(folder,'release.json');
  const storage=await readRun(args);if(!storage)throw Error('Unknown release run.');
  const report=await readJSON(reportFile);
  const manifest=report.manifest;
  if(!manifest||storage.metadata?.commit!==manifest.commit||storage.metadata?.releaseSha256!==hash(JSON.stringify(manifest))||['id','catalog','commit','base','dist','targets'].some(key=>JSON.stringify(report[key])!==JSON.stringify(manifest[key])))throw Error('Release manifest differs from its sealed storage record.');
  if(!['prepared','published','cleaned'].includes(storage.status))throw Error('This managed run is not prepared for publication verification.');
  if(!['prepared','verified'].includes(report.status)||!report.targets?.length)throw Error('Prepare this release successfully before verification.');
  if(report.id!==id||report.dist!==storage.dist)throw Error('Release and managed-storage records differ.');
  if(await cleanHead(root,gitCommand)!==report.commit)throw Error('HEAD differs from the commit prepared for this run. Use its original clean checkout.');
  await persistCompletion({...args,record:storage});
  const repository=githubRepository(await gitCommand(['remote','get-url','origin']));
  // Recheck GitHub and the live site on every invocation, even after dist cleanup.
  const actions=await verifyWorkflow({repository,commit:report.commit,fetcher});
  const checks=[];
  for(const target of report.targets){
   const result={file:target.file,sha256:target.sha256,ok:false};
   try{const response=await fetcher(new URL(target.file,report.base).href);const data=Buffer.from(await response.arrayBuffer());if(hash(data)!==target.sha256)throw Error('Published content differs.');result.ok=true;}
   catch(error){result.error=error.message;}
   checks.push(result);
  }
  const proof={commit:report.commit,actions,base:report.base,checkedAt:new Date().toISOString(),checks:checks.length,passed:checks.filter(check=>check.ok).length,results:checks};
  await writeJSON(path.join(folder,'public-checks.json'),proof);
  if(proof.passed!==proof.checks)throw Error('Public verification failed; keep the run and inspect public-checks.json, then retry verify.');
  if(await cleanHead(root,gitCommand)!==report.commit)throw Error('HEAD changed during public verification.');
  report.status='verified';report.public=proof;await writeJSON(reportFile,report);
  let finished;
  try{finished=await finishRun({...args,commit:report.commit});}
  catch(error){try{await persistCompletion({...args,record:await readRun(args)});}catch(storageError){error.message+=' Private completion record: '+storageError.message;}throw error;}
  const completion=await persistCompletion({...args,record:finished});
  return {report,storage:finished,completion};
 });
}
export async function releaseCLI(args=process.argv.slice(2)){
 const options=parseReleaseArgs(args),root=process.cwd();let result;
 if(options.command!=='status'){const workspace=await assertWorkspace(root,{operation:'catalog release '+options.command,allowTemporary:options.allowTemporary});for(const warning of workspace.warnings)console.error('容量管理: '+warning);}
 if(options.command==='prepare'){
  const {catalogs}=await import('../src/data/site.mjs'),catalog=catalogs.find(c=>c.id===options.catalog);if(!catalog)throw Error('Unknown catalogue: '+options.catalog);
  const {default:config}=await import('../astro.config.mjs');
  result=await prepareRelease({root,catalog,id:options.id,base:config.site.replace(/\/$/,'')+config.base.replace(/\/$/,'')+'/'});
  console.log(`Prepared ${result.id} at ${result.commit}. Keep the stage-2 human review records.\nAfter the separately authorized push and Pages deployment: npm run catalog:release -- verify --run ${result.id}`);
 }else if(options.command==='verify')result=await verifyRelease({root,id:options.id});
 else if(options.command==='clean')result=await withReleaseLock(root,async()=>{const args=runArgs(root,options.id),record=await cleanRun(args);await persistCompletion({...args,record});return record;});
 else result=await readRun(runArgs(root,options.id));
 const stored=options.command==='prepare'?await readRun(runArgs(root,result.id)):result?.storage??result;
 const completion=stored?await readCompletion(runArgs(root,stored.id)):undefined;
 console.log(JSON.stringify({command:options.command,id:stored?.id??options.id,status:stored?.status??'not-found',commit:stored?.commit??result?.commit,bytes:stored?.bytes,
  before:stored?.before,prepared:stored?.prepared,after:stored?.after,warnings:[...growthWarnings(stored?.before,stored?.prepared),...growthWarnings(stored?.before,stored?.after)],completion,checks:result?.report?.public?.checks,record:stored?path.join(directory(root,stored.id),'release.json'):undefined},null,2));return result;
}
if(process.argv[1]&&import.meta.url===pathToFileURL(path.resolve(process.argv[1])).href){try{await releaseCLI();}catch(error){console.error(error.message);process.exitCode=1;}}

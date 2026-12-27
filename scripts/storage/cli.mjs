import {inspectWorkspace} from './workspace.mjs';
import {growthWarnings,persistCompletion,readCompletion} from './completion.mjs';
import {scanExternal} from './external.mjs';
import {preserveFiles} from './preserve.mjs';
import {selectedSources} from './sources.mjs';
import {lstat,readdir} from 'node:fs/promises';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {measureUsage} from './usage.mjs';
import {audit} from './audit.mjs';
import {publisher} from './publisher.mjs';
import {readRun,cleanRun} from './managed.mjs';

const kinds=['catalog','comics'];
const week=7*24*60*60*1000;

async function directory(p){
 try{return (await lstat(p)).isDirectory();}catch(e){if(e.code==='ENOENT')return false;throw e;}
}

export async function storageReport(root){
 const usage=await measureUsage(root),runs=[];
 const parent=path.join(root,'tmp'),base=path.join(parent,'runs');
 if(!await directory(parent)||!await directory(base))return {usage,runs};
 for(const kind of kinds){
  const folder=path.join(base,kind);
  if(!await directory(folder))continue;
  for(const entry of await readdir(folder,{withFileTypes:true})){
   if(!entry.isDirectory())continue;
   const id=entry.name;
   try {
    const record=await readRun({root,kind,id});
    if(!record){runs.push({kind,id,status:'unregistered'});continue;}
    const {status,updatedAt,bytes,commit,before,prepared,after}=record;
    const warning=status==='published'?'公開済み。整理結果を確認してください。':
     status!=='cleaned'&&Date.now()-Date.parse(updatedAt)>week?'7日以上更新なし。再開予定を確認してください。':undefined;
    const deltaBytes=Number.isFinite(before?.projectBytes)&&Number.isFinite(after?.projectBytes)?after.projectBytes-before.projectBytes:null;
    const growth={prepared:growthWarnings(before,prepared),after:growthWarnings(before,after)};
    runs.push({kind,id,status,updatedAt,bytes,commit,warning,before,prepared,after,deltaBytes,growth});
   }catch(e){runs.push({kind,id,status:'invalid',warning:e.message});}
  }
 }
 return {usage,runs};
}

function options(args,{values=[],flags=[],many=[]}={}){
 const result={};
 for(let i=0;i<args.length;i++){
  const arg=args[i];
  if(!arg.startsWith('--'))throw Error('Unexpected argument: '+arg);
  const name=arg.slice(2),key=name.replace(/-([a-z])/g,(_,c)=>c.toUpperCase());
  if(!many.includes(name)&&Object.hasOwn(result,key))throw Error('Repeated argument: '+arg);
  if(flags.includes(name)){result[key]=true;continue;}
  if(!(values.includes(name)||many.includes(name))||!args[i+1]||args[i+1].startsWith('--'))throw Error('Unknown or incomplete argument: '+arg);
  const value=args[++i];
  if(many.includes(name))(result[key]??=[]).push(value);else result[key]=value;
 }
 return result;
}

export async function execute(root,argv){
 const [cmd,...args]=argv;
 if(cmd==='report'&&!args.length)return storageReport(root);
 if(cmd==='audit'&&!args.length)return audit(root);
 if(cmd==='external'&&!args.length)return scanExternal({projectRoot:root});
 if(cmd==='sources'){
  const parsed=options(args,{values:['manifest','catalog','source','paper'],flags:['fetch']});
  return selectedSources(root,parsed);
 }
 if(cmd==='preserve'){
  const {id,from,file,apply}=options(args,{values:['id','from'],many:['file'],flags:['apply']});
  const ws=await inspectWorkspace(root);
  if(!ws.primary||!ws.registered||ws.primaryTemporary)throw Error('Preservation needs a persistent project worktree.');
  const destinationRoot=path.join(ws.primary,'.digest-private','collections');
  return preserveFiles({sourceRoot:from,files:file,destinationRoot,collectionId:id,dryRun:!apply});
 }
 if(cmd==='publisher'){
  const p=options(args,{values:['kind'],flags:['create','fetch','ff-only','confirm-idle']});
  if(p.confirmIdle&&!p.ffOnly)throw Error('--confirm-idle is only for --ff-only.');
  return publisher(root,p);
 }
 if(cmd==='receipt'){
  const {kind,run:id,from,save}=options(args,{values:['kind','run','from'],flags:['save']});
  if(!save){
   if(from)throw Error('Use --from only with --save.');
   const result=await readCompletion({root,kind,id});
   if(!result)throw Error('No private completion record for this run.');
   return result;
  }
  if(!kinds.includes(kind)||from&&!path.isAbsolute(from))throw Error('Expected a release kind and an absolute source root.');
  const record=await readRun({root:from??root,kind,id});
  if(record?.status!=='cleaned')throw Error('Only a completed, verified cleanup can be imported.');
  const previous=await readCompletion({root,kind,id});
  if(previous?.phases?.cleaned){
   const prior=previous.phases.cleaned;
   if(prior.commit!==record.commit||prior.createdAt!==record.createdAt)throw Error('Completion ID belongs to a different run.');
   return previous;
  }
  if(previous&&from)throw Error('A local record already exists. Inspect it before importing.');
  return persistCompletion({root,kind,id,record});
 }
 if(cmd==='clean'&&args.length===4&&args[0]==='--kind'&&kinds.includes(args[1])&&args[2]==='--run'){
  const task={root,kind:args[1],id:args[3]};
  const record=await readRun(task);
  if(!['published','cleaned'].includes(record?.status))throw Error('Only a verified publication can be cleaned.');
  await persistCompletion({...task,record});
  const result=await cleanRun(task);
  const {kind,id,status,commit,bytes,after}=result;
  const receipt=await persistCompletion({...task,record:result});
  return {kind,id,status,commit,bytes,after,receipt};
 }
 throw Error('Use report, audit, external, sources, preserve, publisher, receipt or clean. See production/STORAGE.md.');
}

if(process.argv[1]&&path.resolve(process.argv[1])===fileURLToPath(import.meta.url)){
 try {
  const root=fileURLToPath(new URL('../../',import.meta.url));
  if(path.resolve(root)!==process.cwd())throw Error('Run this command in the project root.');
  const result=await execute(process.cwd(),process.argv.slice(2));
  console.log(JSON.stringify(result,null,2));
 }catch(error){console.error(error.message);process.exitCode=1;}
}

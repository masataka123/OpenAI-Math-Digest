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
    runs.push({kind,id,status,updatedAt,bytes,commit,warning,before,prepared,after,deltaBytes});
   }catch(e){runs.push({kind,id,status:'invalid',warning:e.message});}
  }
 }
 return {usage,runs};
}

export async function execute(root,argv){
 const [cmd,...args]=argv;
 if(cmd==='report'&&!args.length)return storageReport(root);
 if(cmd==='audit'&&!args.length)return audit(root);
 if(cmd==='publisher'&&args[0]==='--kind'&&kinds.includes(args[1])&&
    (args.length===2||args.length===3&&args[2]==='--create')){
  return publisher(root,{kind:args[1],create:args.length===3});
 }
 if(cmd==='clean'&&args.length===4&&args[0]==='--kind'&&kinds.includes(args[1])&&args[2]==='--run'){
  const options={root,kind:args[1],id:args[3]};
  const record=await readRun(options);
  if(!['published','cleaned'].includes(record?.status))throw Error('Only a verified publication can be cleaned.');
  const {kind,id,status,commit,bytes,after}=await cleanRun(options);
  return {kind,id,status,commit,bytes,after};
 }
 throw Error('Use report | audit | publisher --kind catalog|comics [--create] | clean --kind catalog|comics --run ID');
}

if(process.argv[1]&&path.resolve(process.argv[1])===fileURLToPath(import.meta.url)){
 try {
  const root=fileURLToPath(new URL('../../',import.meta.url));
  if(path.resolve(root)!==process.cwd())throw Error('Run this command in the project root.');
  const result=await execute(process.cwd(),process.argv.slice(2));
  console.log(JSON.stringify(result,null,2));
 }catch(error){console.error(error.message);process.exitCode=1;}
}

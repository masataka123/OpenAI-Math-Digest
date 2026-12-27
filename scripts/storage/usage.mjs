import {execFile} from 'node:child_process';
import {lstat,statfs} from 'node:fs/promises';
import {promisify} from 'node:util';

import path from 'node:path';
import {scanExternal} from './external.mjs';

const exec=promisify(execFile);
const GB=1_000_000_000;
export const formatBytes=n=>Number.isFinite(n)?(n/GB).toFixed(2)+' GB':'未計測';

export function warningsFor({tmpBytes,freeBytes}){
 const warnings=[];
 if(tmpBytes>=10*GB)warnings.push('tmp が10 GB以上あります。storage:audit で内訳を確認してください。');
 if(freeBytes!=null&&freeBytes<10*GB)warnings.push('ディスクの空きが10 GB未満です。新しい作業用コピーの作成を控えてください。');
 return warnings;
}

// One pass over metadata. Don't follow symlinks or read file contents here.
export async function measureUsage(root){
 const usage={projectBytes:null,tmpBytes:null,freeBytes:null,warnings:[]};
 try {
  const {bavail,bsize}=await statfs(root);
  usage.freeBytes=bavail*bsize;
 }catch{usage.warnings.push('ディスクの空き容量を取得できませんでした。');}
 try {
  const {stdout}=await exec('du',['-k','-d','1','.'],{cwd:root,timeout:60000,maxBuffer:4*1024*1024});
  const project=stdout.match(/^(\d+)\s+\.$/m);
  if(!project)throw Error('du');
  usage.projectBytes=Number(project[1])*1024;
  usage.tmpBytes=Number(stdout.match(/^(\d+)\s+\.\/tmp$/m)?.[1]??0)*1024;
 }catch{usage.warnings.push('作業場所の使用量を取得できませんでした。');}
 // Keep public reports free of machine-specific paths. A full inventory is
 // available locally only on explicit request via storage:external.
 if(await lstat(path.join(root,'.git')).catch(()=>null)){
  try{
   const scan=await scanExternal({projectRoot:path.resolve(root),quick:true});
   usage.externalCount=scan.candidates.filter(c=>c.status==='confirmed').length;
   if(usage.externalCount)usage.warnings.push('一時領域にこのプロジェクトの作業場所が'+usage.externalCount+'件あります。storage:external で確認し、管理外の資料を保全してください。');
  }catch{usage.warnings.push('外部の一時領域を確認できませんでした。storage:external で再確認してください。');}
 }
 usage.warnings.push(...warningsFor(usage));
 return usage;
}

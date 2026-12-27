import {hash,relative} from './common.mjs';
import {beginRun,assertEmptyRun,sealRun,failRun,finishRun,readRun} from '../storage/managed.mjs';
import {persistCompletion,growthWarnings,readCompletion} from '../storage/completion.mjs';
import {measureUsage} from '../storage/usage.mjs';

// The public run directory may be nested or have a repeated basename.
// A path-derived identifier keeps its private build separate from every run.
export function comicStorageArgs(root,directory){
 return {root,kind:'comics',id:hash(relative(root,directory)).slice(0,32)};
}

function metadata(root,directory,report){
 return {run:relative(root,directory),manifestHash:report.manifestHash??null,siteFingerprint:report.siteFingerprint??null,
  outputHash:report.steps?.build?.result?.outputHash??null,
  verificationHash:hash(JSON.stringify([report.htmlHashes??{},report.publicAssets??{},report.routes??[]]))};
}

export function comicStorageSummary(record){
 if(!record)return undefined;
 const {kind,id,status,dist,bytes,commit,before,prepared,after}=record;
 return {kind,id,status,dist,bytes,...(commit?{commit}:{}),before,prepared,after,warnings:[...growthWarnings(before,prepared),...growthWarnings(before,after)]};
}

export async function readComicStorage(root,directory,report){
 const record=await readRun(comicStorageArgs(root,directory));
 if(record&&report?.dist&&record.dist!==report.dist)throw Error('Managed comic build does not match this run.');
 if(record?.sealedAt&&report&&JSON.stringify(record.metadata)!==JSON.stringify(metadata(root,directory,report)))throw Error('Managed comic build evidence does not match this run.');
 return record;
}

export async function beginComicStorage(root,directory,report,{existing=false}={}){
 const record=await readComicStorage(root,directory,report);
 if(record){await persistCompletion({...comicStorageArgs(root,directory),record,phase:record.status==='building'?'started':record.status});return record;}
 // Never adopt an old build merely because this version of the tool sees it.
 if(existing)return null;
 const started=await beginRun(comicStorageArgs(root,directory));
 await persistCompletion({...comicStorageArgs(root,directory),record:started,phase:'started'});return started;
}

export async function sealComicStorage(root,directory,report){
 if(!await readComicStorage(root,directory,report))return null;
 const record=await sealRun({...comicStorageArgs(root,directory),metadata:metadata(root,directory,report)});
 await persistCompletion({...comicStorageArgs(root,directory),record});return record;
}

export async function assertEmptyComicStorage(root,directory,report){
 if(!await readComicStorage(root,directory,report))throw Error('An unregistered build cannot be replaced. Preserve it and prepare a new run.');
 return assertEmptyRun(comicStorageArgs(root,directory));
}

export async function failComicStorage(root,directory,report){
 const record=await readComicStorage(root,directory,report);
 if(!record||!['building','prepared','failed'].includes(record.status))return record;
 const failed=await failRun(comicStorageArgs(root,directory));
 await persistCompletion({...comicStorageArgs(root,directory),record:failed});return failed;
}

export async function finishComicStorage(root,directory,report){
 const record=await readComicStorage(root,directory,report);
 if(!record){await persistCompletion({...comicStorageArgs(root,directory),phase:'retained',record:{status:'unmanaged-retained',commit:report.release.commit,after:await measureUsage(root)}});return null;}
 if(record.status==='failed')await sealComicStorage(root,directory,report);
 // Persist the sealed observation before deletion. The committed comic report
 // remains its prepared snapshot; this private receipt records final cleanup.
 await persistCompletion({...comicStorageArgs(root,directory),record:await readComicStorage(root,directory,report)});
 let finished;
 try{finished=await finishRun({...comicStorageArgs(root,directory),commit:report.release.commit});}
 catch(error){try{await persistCompletion({...comicStorageArgs(root,directory),record:await readComicStorage(root,directory,report)});}catch(storageError){error.message+=' Private completion record: '+storageError.message;}throw error;}
 await persistCompletion({...comicStorageArgs(root,directory),record:finished});return finished;
}

export async function readComicCompletion(root,directory){return readCompletion(comicStorageArgs(root,directory));}

export async function persistComicCompletion(root,directory,report){
 const record=await readComicStorage(root,directory,report);
 if(record)return persistCompletion({...comicStorageArgs(root,directory),record,phase:record.status==='building'?'started':record.status});
 if(report.status==='published')return persistCompletion({...comicStorageArgs(root,directory),phase:'retained',record:{status:'unmanaged-retained',commit:report.release.commit,after:await measureUsage(root)}});
 return null;
}

import {createHash} from 'node:crypto';
import {createReadStream} from 'node:fs';
import {lstat,readdir} from 'node:fs/promises';
import path from 'node:path';

async function stat(p){
 try{return await lstat(p);}catch(e){if(e.code!=='ENOENT')throw e;}
}

// Read-only and opt-in. Hash only repeated sizes, with no deletions even if
// two files are byte-identical. Skip dependencies, symlinks and linked repos.
export async function audit(root){
 const candidates=new Map(),totals=new Map(),skipped=[];
 async function visit(relative,temporary){
  const absolute=path.join(root,relative),s=await stat(absolute);
  if(!s||s.isSymbolicLink())return;
  const parts=relative.split(path.sep),name=parts.at(-1);
  if(s.isDirectory()){
   if(['.git','node_modules','.venv','venv','__pycache__'].includes(name))return;
   if(temporary&&(['comics-publisher','catalog-publisher'].includes(name)||await stat(path.join(absolute,'.git')))){
    skipped.push(relative);return;
   }
   const children=await readdir(absolute,{withFileTypes:true});
   for(const child of children)if(!child.isSymbolicLink())await visit(path.join(relative,child.name),temporary);
  }else if(s.isFile()&&name!=='.DS_Store'){
   if(temporary)totals.set(parts[1],(totals.get(parts[1])??0)+s.size);
   if(!s.size||s.nlink!==1)return;
   if(!temporary&&!candidates.has(s.size))return;
   if(!candidates.has(s.size))candidates.set(s.size,[]);
   candidates.get(s.size).push({relative,temporary});
  }
 }
 await visit('tmp',true);
 if(candidates.size)for(const p of ['public','assets','drafts','coordination','dist'])await visit(p,false);
 let duplicateBytes=0,duplicateFiles=0;
 const examples=[];
 for(const [size,files] of candidates){
  if(files.length<2)continue;
  const seen=new Map();
  for(const {relative,temporary} of files.sort((a,b)=>Number(a.temporary)-Number(b.temporary))){
   const h=createHash('sha256');
   for await(const chunk of createReadStream(path.join(root,relative)))h.update(chunk);
   const digest=h.digest('hex');
   if(!seen.has(digest)){seen.set(digest,relative);continue;}
   if(!temporary)continue;
   duplicateBytes+=size;duplicateFiles++;
   if(examples.length<10||size>examples.at(-1).bytes){
    examples.push({file:relative,match:seen.get(digest),bytes:size});
    examples.sort((a,b)=>b.bytes-a.bytes);examples.length=Math.min(10,examples.length);
   }
  }
 }
 return {duplicateFiles,duplicateBytes,examples,skipped,largest:[...totals].sort((a,b)=>b[1]-a[1]).slice(0,15).map(([name,bytes])=>({directory:'tmp/'+name,bytes}))};
}

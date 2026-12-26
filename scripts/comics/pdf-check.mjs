import {mkdtemp,symlink,rm,readFile,lstat} from 'node:fs/promises';
import path from 'node:path';
import {pathToFileURL} from 'node:url';
import {command,hash,readJSON,writeJSON,atomic} from './common.mjs';
import {comicInput,pdfKey} from './ci-pdf-key.mjs';

// Account for both committed dependencies and local edits. A failed Git
// lookup, an unusual path or an unreadable input disables reuse.
export async function localPdfKey(root,dist){
 const gitRaw=async args=>(await command('git',args,{root})).output;
 const tree=await gitRaw(['ls-tree','-r','-z','HEAD']);
 const edits=await gitRaw(['diff','--no-renames','--name-only','-z','HEAD']);
 const other=await gitRaw(['ls-files','--others','--exclude-standard','-z']);
 if((tree+edits+other).includes('\uFFFD'))throw Error('Unsupported path');
 const changes=[];
 for(const file of [...new Set((edits+other).split('\0').filter(Boolean))].sort()){
  if(comicInput(file))continue;
  const full=path.join(root,file);
  if(!(await lstat(full)).isFile())throw Error('Unexpected input type');
  changes.push([file,hash(await readFile(full))]);
 }
 const {catalogs}=await import(pathToFileURL(path.join(root,'src/data/site.mjs')).href);
 const key=pdfKey({tree,catalogs,root,dist});
 return hash(JSON.stringify([key,changes]));
}

export async function checkPdfs(root,dist,node,log){
 const file=path.join(root,'tmp/comics-cache/pdf-check.json');
 const key=await localPdfKey(root,dist).catch(()=>null);
 if(key){
  const cached=await readJSON(file).catch(()=>null);
  if(cached?.key===key&&cached.status==='passed'&&cached.output&&hash(cached.output)===cached.sha256){
   await atomic(log,'Identical PDF inputs, checked '+cached.checkedAt+'\n'+cached.output);
   return {log:'pdf.log',cacheHit:true,key,checkedAt:cached.checkedAt};
  }
 }
 // The PDF generator hashes its own source and resolves dist/ relative to
 // cwd. Isolate its working directory without changing the normal site's dist.
 const work=await mkdtemp(path.join(root,'tmp/comics-pdf-'));
 try{
  for(const dir of ['public','scripts','src','node_modules','dist'])
   await symlink(dir==='dist'?dist:path.join(root,dir),path.join(work,dir),'dir');
  const {output}=await command(node,[path.join(root,'scripts/build-catalog-pdf.mjs'),'--check'],{root:work,log});
  const checkedAt=new Date().toISOString();
  if(key&&key===await localPdfKey(root,dist).catch(()=>null))
   await writeJSON(file,{key,status:'passed',checkedAt,output,sha256:hash(output)});
  return {log:'pdf.log',cacheHit:false,key,checkedAt};
 }finally{await rm(work,{recursive:true,force:true});}
}

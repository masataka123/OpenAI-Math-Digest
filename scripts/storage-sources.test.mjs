import test from 'node:test';
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {createHash} from 'node:crypto';
import {mkdir,mkdtemp,readFile,realpath,rm,stat,writeFile} from 'node:fs/promises';
import path from 'node:path';
import {execute} from './storage/cli.mjs';
import {selectedSources} from './storage/sources.mjs';

const blob=b=>createHash('sha1').update('blob '+b.length+'\0').update(b).digest('hex');
const source='coordination/comics/source/20261221',manifest='coordination/comics/runs/selected/manifest.json';
const first='preprints/A/one.pdf',second='preprints/A/two.pdf',commit='a'.repeat(40);
async function fixture(t){
 const parent=path.resolve('tmp');await mkdir(parent,{recursive:true});
 const root=await realpath(await mkdtemp(path.join(parent,'source-check-')));
 t.after(()=>rm(root,{recursive:true,force:true}));
 const put=async(file,bytes)=>{const target=path.join(root,file);await mkdir(path.dirname(target),{recursive:true});await writeFile(target,bytes);};
 const git=(...args)=>execFileSync('git',['-C',root,...args],{stdio:'pipe'});
 git('init','-b','main');
 await put('.gitignore','/.digest-private/\n');
 const files={'overview.tex':Buffer.from('\\resultentry{021}{Study}{X}{Y}'),'CONTENTS.md':Buffer.from('**021. Test**\n&emsp;[One]('+first+')\n&emsp;[Two]('+second+')\n')};
 for(const [name,b] of Object.entries(files))await put(source+'/'+name,b);
 await put(source+'/PROVENANCE.json',JSON.stringify({sourceCommit:commit,files:Object.fromEntries(Object.entries(files).map(([k,v])=>[k,blob(v)]))}));
 const choice={sourceCommit:commit,sourceDirectory:source,catalogs:[{catalogId:'021',targetSourcePaths:[second]}]};
 await put(manifest,JSON.stringify(choice));
 const pdf=Buffer.from('%PDF-1.5\nExample\n'),urls=[];
 const fetcher=async url=>{
  urls.push(url);
  if(url==='https://api.github.com/repos/openai/math/contents/preprints/A?ref='+commit)return Response.json([{type:'file',path:second,sha:blob(pdf),size:pdf.length}]);
  assert.equal(url,'https://raw.githubusercontent.com/openai/math/'+commit+'/'+second);
  return new Response(pdf);
 };
 return {root,fetcher,urls,pdf,put,git,choice};
}
test('select only the pinned manifest papers without network or output',async t=>{
 const {root,put,choice}=await fixture(t);
 const args=['sources','--source',source,'--catalog','021'];
 assert.equal((await execute(root,args)).requested,2);
 const planned=await execute(root,['sources','--manifest',manifest]);
 assert.deepEqual(planned.files,[{file:second,title:'Two'}]);
 assert.deepEqual((await execute(root,[...args,'--paper','2'])).files,planned.files);
 await assert.rejects(stat(path.join(root,'.digest-private')),{code:'ENOENT'});
 for(const extra of [['--paper','9'],['--paper','0'],['--catalog','021'],['--manifest',manifest],['--force']])await assert.rejects(execute(root,[...args,...extra]));
 choice.catalogs[0].targetSourcePaths=['preprints/outside.pdf'];
 await put(manifest,JSON.stringify(choice));
 await assert.rejects(execute(root,['sources','--manifest',manifest]),/selection/);
 await put(source+'/CONTENTS.md','unverified');
 await assert.rejects(execute(root,args),/source changed/);
});
test('fetch PDF once across selections and retain a corrupt cache for inspection',async t=>{
 const {root,urls,fetcher,pdf}=await fixture(t);
 const options={manifest,fetch:true,fetcher};
 const result=await selectedSources(root,options);
 assert.equal(result.downloadedBytes,pdf.length);
 const [item]=result.files;
 assert.equal(item.from,'download');assert.deepEqual(await readFile(item.output),pdf);
 const cached=await selectedSources(root,{source,catalog:'021',paper:'2',fetch:true,fetcher});
 assert.equal(cached.downloadedBytes,0);assert.equal(cached.files[0].from,'cache');
 assert.equal(urls.filter(u=>u.includes('raw.githubusercontent')).length,1);
 await writeFile(item.output,'retain');
 await assert.rejects(selectedSources(root,options),/differs/);
 assert.equal(await readFile(item.output,'utf8'),'retain');
});
test('reuse verified local PDF and refuse mismatched download before storing',async t=>{
 const {root,fetcher,pdf,put,git,urls}=await fixture(t);
 await put('published.pdf',pdf);git('add','published.pdf');
 const options={manifest,fetch:true,fetcher};
 const result=await selectedSources(root,options);
 assert.equal(result.files[0].from,'tracked');assert.equal(urls.length,1);
 await put('published.pdf','unsaved changes');
 await assert.rejects(selectedSources(root,{...options,fetcher:url=>url.includes('raw.githubusercontent')?new Response('bad'):fetcher(url)}),/differs/);
 assert.equal(await readFile(path.join(root,'published.pdf'),'utf8'),'unsaved changes');
 await assert.rejects(stat(path.join(root,'.digest-private/sources',blob(pdf)+'.pdf')),{code:'ENOENT'});
});
test('receipt CLI rejects an unverified or ambiguous import',async t=>{
 const {root}=await fixture(t);
 const args=['receipt','--kind','comics','--run','one'];
 for(const tail of [[],['--save'],['--save','--from','../'],['--from',root],['--save','--save']])await assert.rejects(execute(root,[...args,...tail]));
});

import test from 'node:test';
import assert from 'node:assert/strict';
import {mkdtemp,mkdir,writeFile,readFile,rm,realpath} from 'node:fs/promises';
import path from 'node:path';
import os from 'node:os';
import {createHash} from 'node:crypto';
import {fileURLToPath} from 'node:url';
import {parseCatalogues,catalogIndex} from './comics/catalog-index.mjs';
import {fromHtml} from 'hast-util-from-html';
import {registration,validateManifest,runDirectory,checkComicCredits} from './comics/pipeline.mjs';
import {parseArgs} from './comics/run.mjs';
import {authorNotes,currentStatus,publicationNote} from './comics/handoff.mjs';
import {previewComics,previewStatus,finishPreviews} from './comics/preview.mjs';
import {withLock,writeJSON,hash,readJSON,directoryHash,command,exists} from './comics/common.mjs';
import {publish,verify,verifyPublic,verifyWorkflow,assertRegistryScope,repository,publicationTarget} from './comics/release.mjs';
import {beginComicStorage,finishComicStorage,assertEmptyComicStorage,sealComicStorage,readComicStorage,comicStorageArgs,comicStorageSummary,readComicCompletion} from './comics/storage.mjs';

const source='a'.repeat(40),manuscript={title:'Paper',path:'preprints/Paper/paper.pdf'};
const index={sourceCommit:source,catalogs:[{id:'071',title:{en:'Circle domains'},manuscripts:[manuscript]}]};
const manifest={version:1,sourceCommit:source,catalogs:[{catalogId:'071',edition:'v1',title:{ja:'円領域',en:'Circle domains'},scope:'Provided image scope',targetSourcePaths:[manuscript.path],pages:[{reading:{audience:'graduate',fileDate:'2026-10-25'},input:{file:'/provided/Catalog_071.png'},sha256:'b'.repeat(64),width:2,height:3}]}]};
const images=[{catalogId:'071',page:1,images:[{path:'assets/comics/catalog-071/original/Catalog_071.png',sha256:'b'.repeat(64)},{path:'public/images/comics/catalog-071/v1/page-001.png',dimensions:[2,3]},{path:'public/images/comics/catalog-071/v1/page-001.webp',dimensions:[2,3]}]}];
async function temporary(t){const root=await realpath(await mkdtemp(path.join(os.tmpdir(),'comic-pipeline-')));t.after(()=>rm(root,{recursive:true,force:true}));return root;}

test('subprocess reads preserve Japanese characters split across byte chunks',async()=>{
 for(const stream of ['stdout','stderr']){
  const result=await command(process.execPath,['-e',`const b=Buffer.from('岩井の補足');process.${stream}.write(b.subarray(0,1));setTimeout(()=>process.${stream}.write(b.subarray(1)),30);`]);
  assert.equal(result.output,'岩井の補足');
 }
});

test('official source cache checks blob hashes before reusing an index',async t=>{
 const root=await temporary(t),dir=path.join(root,'coordination/comics/source');await mkdir(dir,{recursive:true});
 const tex='\\resultentry{071}{Koebe\'s circle domains}{Claim}{Links}',contents='**071. Circle domains**\n&emsp;[Paper](preprints/Paper/paper.pdf)\n';
 const files={};for(const [name,text] of [['overview.tex',tex],['CONTENTS.md',contents]]){await writeFile(path.join(dir,name),text);files[name]=createHash('sha1').update(`blob ${Buffer.byteLength(text)}\0`).update(text).digest('hex');}
 await writeJSON(path.join(dir,'PROVENANCE.json'),{sourceCommit:source,files});assert.equal((await catalogIndex(root)).cacheReused,false);assert.equal((await catalogIndex(root)).cacheReused,true);
 await writeFile(path.join(dir,'overview.tex'),tex+' modified');await assert.rejects(catalogIndex(root),/Official source changed/);
});

test('registration is idempotent and retains approved author text exactly',()=>{
 validateManifest(manifest,index);const first=registration([],{sourceCommit:source,catalogs:[]},manifest,index,images);first.entries[0].supplement={status:'approved',author:'岩井雅崇',text:'本人の文章。  \n\n引用文を保持。',receivedOn:'2026-10-24'};
 const next=registration(first.entries,first.metadata,manifest,index,images);assert.deepEqual(next.changed,[]);assert.deepEqual(next.entries,first.entries);assert.deepEqual(next.metadata,first.metadata);
});

test('new catalogue source editions never replace the registry base edition',()=>{
 const newer='c'.repeat(40),newIndex={...index,sourceCommit:newer,sourceDate:'2026-10-26',catalogs:[{...index.catalogs[0],subject:{name:'Real and complex analysis',ids:['071'],page:9,sourceCommit:newer,sourceDate:'2026-10-26'}}]};
 const base={sourceCommit:source,catalogs:[{id:'034',title:{ja:'既存',en:'Existing'},manuscripts:[]}]};
 const result=registration([],base,{...manifest,sourceCommit:newer},newIndex,images);assert.equal(result.metadata.sourceCommit,source);assert.deepEqual(result.metadata.catalogs[0],base.catalogs[0]);assert.equal(result.metadata.catalogs[1].sourceCommit,newer);assert.equal(result.metadata.catalogs[1].subject.page,9);
});
test('registration can resume if the previous registry write preceded the bibliography write',()=>{
 const first=registration([],{sourceCommit:source,catalogs:[]},manifest,index,images);
 const resumed=registration(first.entries,{sourceCommit:source,catalogs:[]},manifest,index,images);
 assert.deepEqual(resumed.entries,first.entries);assert.deepEqual(resumed.metadata,first.metadata);
});
test('explicitly supplied author notes update existing images idempotently',()=>{
 const first=registration([],{sourceCommit:source,catalogs:[]},manifest,index,images);const input=structuredClone(manifest);input.catalogs[0].supplement={status:'approved',author:'岩井雅崇',text:'本人から受領した補足。',receivedOn:'2026-10-25'};
 validateManifest(input,index);const next=registration(first.entries,first.metadata,input,index,images);assert.deepEqual(next.changed,['071']);assert.deepEqual(next.entries[0].pages,first.entries[0].pages);assert.equal(next.entries[0].supplement.text,input.catalogs[0].supplement.text);assert.deepEqual(registration(next.entries,next.metadata,input,index,images).changed,[]);
 input.catalogs[0].supplement.status='awaiting-author';assert.throws(()=>validateManifest(input,index),/Invalid author-provided/);
});

test('changed image editions preserve supplements and require a new version',()=>{
 const first=registration([],{sourceCommit:source,catalogs:[]},manifest,index,images);const input=structuredClone(images);input[0].images[0].sha256='c'.repeat(64);assert.throws(()=>registration(first.entries,first.metadata,manifest,index,input),/new edition/);
 const nextManifest=structuredClone(manifest);nextManifest.catalogs[0].edition='v2';for(const image of input[0].images)image.path=image.path.replace('/v1/','/v2/');
 const next=registration(first.entries,first.metadata,nextManifest,index,input);assert.equal(next.entries[0].original.sha256,'c'.repeat(64));assert.deepEqual(next.entries[0].supplement,first.entries[0].supplement);assert.equal(first.entries[0].original.sha256,'b'.repeat(64));
});

test('a new first image preserves the old published image as second and keeps author notes',()=>{
 const first=registration([],{sourceCommit:source,catalogs:[]},manifest,index,images),old=first.entries[0];old.supplement={status:'approved',author:'岩井雅崇',text:'元の補足をそのまま保持。',receivedOn:'2026-10-24'};
 const input=structuredClone(manifest);input.catalogs[0].edition='v2';input.catalogs[0].pages[0].label='作り直し版';input.catalogs[0].pages.push({...structuredClone(input.catalogs[0].pages[0]),label:'これまでの掲載版',reuse:structuredClone(old.pages[0])});
 const newImages=structuredClone(images);newImages[0].images[0].sha256='c'.repeat(64);for(const asset of newImages[0].images)asset.path=asset.path.replace('/v1/','/v2/');newImages.push({...structuredClone(images[0]),page:2,publishedAssetsReused:true});
 const next=registration(first.entries,first.metadata,input,index,newImages);assert.deepEqual(next.entries[0].pages.map(p=>p.png),['images/comics/catalog-071/v2/page-001.png',old.pages[0].png]);assert.deepEqual(next.entries[0].supplement,old.supplement);assert.equal(next.entries[0].originalPages[1].sha256,old.original.sha256);assert.deepEqual(registration(next.entries,next.metadata,input,index,newImages).changed,[]);
 assert.equal(parseArgs(['plan','--run','test','--input','images.zip','--prepend']).options.prepend,true);
});

test('unconfirmed scopes, invalid sources and duplicate catalogues stop before registration',()=>{
 const clone=structuredClone(manifest);clone.catalogs[0].scope=null;assert.throws(()=>validateManifest(clone,index),/scope/);
 clone.catalogs[0].scope='visible scope';clone.catalogs[0].targetSourcePaths=['preprints/other.pdf'];assert.throws(()=>validateManifest(clone,index),/Unknown target/);
 assert.throws(()=>validateManifest({...manifest,catalogs:[...manifest.catalogs,...manifest.catalogs]},index),/duplicate/);
 assert.throws(()=>runDirectory('/workspace','../../other'),/outside workspace/);
});

test('publication options cannot be smuggled through plan and outside registry edits are refused',()=>{
 assert.throws(()=>parseArgs(['plan','--run','batch','--authorized']),/Publication flags/);
 assert.equal(repository('git@github.com:owner/repo.git'),'owner/repo');
 assert.equal(parseArgs(['prepare','--run','recovery','--allow-temporary']).options.allowTemporary,true);
 assert.throws(()=>assertRegistryScope([{catalogId:'034',text:'old'}],[{catalogId:'034',text:'changed'}],['071'],'catalogId'),/Unrelated registry edits/);
});

test('a concurrent run cannot acquire the same workspace lock',async t=>{
 const root=await temporary(t);await withLock(root,async()=>{await assert.rejects(withLock(root,async()=>{}),/Another comic pipeline/);});
 await withLock(root,async()=>{});
});

test('build fingerprints detect corrupted files even at the same path',async t=>{
 const root=await temporary(t);await writeFile(path.join(root,'index.html'),'checked');const before=await directoryHash(root);await writeFile(path.join(root,'index.html'),'changed');assert.notEqual(await directoryHash(root),before);
});

async function releaseFixture(t,{managed=false,dedicated=false,asset=false}={}){
 const repositoryRoot=await temporary(t),root=dedicated?path.join(repositoryRoot,'tmp/comics-publisher'):repositoryRoot;
 await mkdir(root,{recursive:true});
 const run='coordination/comics/runs/test',directory=path.join(root,run),storage=managed?await beginComicStorage(root,directory,{}):null,dist=storage?.dist??'tmp/dist';await mkdir(path.join(root,dist,'comics'),{recursive:true});await mkdir(path.join(root,'src/data'),{recursive:true});
 await writeJSON(path.join(root,'src/data/comics.json'),[{catalogId:'071'}]);await writeJSON(path.join(root,'src/data/comic-catalogs.json'),{catalogs:[]});await writeFile(path.join(root,dist,'comics/index.html'),'checked page');
 const report={run,catalogIds:['071'],steps:{tests:{status:'passed'}},siteFingerprint:'current',manifestHash:'manifest',dist,htmlHashes:{'comics/':hash('checked page')},routes:[{route:'comics/',kind:'home'}],status:'ready'};
 if(asset){await writeFile(path.join(root,dist,'comic.png'),'image bytes');report.routes.push({route:'comics/catalog/071/',kind:'catalog',pages:[{png:'comic.png'}]});report.publicAssets={'comic.png':{sha256:hash('image bytes'),bytes:11}};}
 await writeJSON(path.join(directory,'report.json'),report);
 if(managed){report.storage=comicStorageSummary(await sealComicStorage(root,directory,report));await writeJSON(path.join(directory,'report.json'),report);}
 await writeJSON(path.join(directory,'manifest.json'),manifest);
 const calls=[],state={staged:[],commits:0,head:'a'.repeat(40),remote:'a'.repeat(40),branch:dedicated?'codex/comics-fast-publish':'main',registered:true,failPush:false,pushFailed:false,failRecordPush:false,recordPushFailed:false};
 const gitCommand=async args=>{calls.push(args);const key=args.join(' ');
  if(key==='branch --show-current')return state.branch;if(key==='diff --cached --name-only')return state.staged.join('\n');
  if(key==='rev-parse --show-toplevel')return root;
  if(key==='rev-parse --git-common-dir')return path.join(repositoryRoot,'.git');
  if(key==='worktree list --porcelain')return state.registered?'worktree '+root+'\nHEAD '+state.head+'\nbranch refs/heads/'+state.branch+'\n':'';
  if(args[0]==='show')return args[1].endsWith('/comics.json')?'[]':'{"catalogs":[]}';
  if(key==='remote get-url origin')return 'https://github.com/owner/repo.git';
  if(args[0]==='status')return ' M src/data/comics.json\n?? '+run+'/report.json';
  if(args[0]==='add'){state.staged=args[2]===run?[run+'/report.json']:args.slice(2);return '';}
  if(args[0]==='commit'){state.commits++;state.head=(args.at(-1).startsWith('Publish comics')?'c':'d').repeat(40);state.staged=[];return '';}
  if(key==='rev-parse HEAD')return state.head;
  if(key==='ls-remote origin refs/heads/main')return state.remote+'\trefs/heads/main';
  if(args[0]==='merge-base')return '';
  if(args[0]==='log')return args.includes('--format=%s')?(state.unrelatedRecord?'Unrelated edit':'Record comics publication verification [skip ci]'):run+'/report.json';
  if(args.includes('push')){
   if(managed)assert.equal(await exists(path.join(root,dist)),true,'build retained until record push finishes');
   if(state.failPush&&!state.pushFailed){state.pushFailed=true;throw Error('temporary connection failure');}
   if(args[0]==='push'&&state.failRecordPush&&!state.recordPushFailed){state.recordPushFailed=true;throw Error('record push connection failure');}
   state.remote=state.head;return '';
  }
  throw Error('Unexpected git operation: '+key);
 };
 const fetcher=async url=>url.startsWith('https://api.github.com/')?Response.json(url.includes('/jobs?')?{jobs:['build','deploy'].map(name=>({name,status:'completed',conclusion:'success'}))}:{workflow_runs:[{id:1,head_sha:'c'.repeat(40),head_branch:'main',path:'.github/workflows/pages.yml',event:'push',name:'Build and deploy OpenAI Math Digest',status:'completed',conclusion:'success',html_url:'https://github.com/owner/repo/actions/runs/1'}]}):new Response(url.endsWith('comic.png')?'image bytes':'checked page');
 return {root,run,directory,report,state,calls,gitCommand,fetcher,ready:async()=>readJSON(path.join(directory,'report.json'))};
}

test('no publication authorization means no git or network actions',async t=>{
 const f=await releaseFixture(t);await assert.rejects(publish(f.root,{...f,authorized:false}),/current user instruction/);assert.equal(f.calls.length,0);
});

test('publication dry run neither stages nor commits nor pushes',async t=>{
 const f=await releaseFixture(t),result=await publish(f.root,{...f,authorized:true,dryRun:true});assert.equal(result.dryRun,true);assert.ok(result.files.includes('src/data/comics.json'));assert.ok(!f.calls.some(args=>['add','commit','push'].includes(args[0])));
});

test('publication resumes after a failed push without duplicating the content commit',async t=>{
 const f=await releaseFixture(t);f.state.failPush=true;await assert.rejects(publish(f.root,{...f,authorized:true}),/connection failure/);assert.equal(f.state.commits,1);
 const result=await publish(f.root,{...f,authorized:true});assert.equal(result.status,'published');assert.equal(f.state.commits,2);assert.equal((await readJSON(path.join(f.directory,'public-checks.json'))).passed,1);
 await publish(f.root,{...f,authorized:true,dryRun:true});assert.equal(f.state.commits,2);
});

test('an existing unregistered run stays unregistered and keeps its build after publication',async t=>{
 const f=await releaseFixture(t);
 assert.equal(await beginComicStorage(f.root,f.directory,f.report,{existing:true}),null);
 await assert.rejects(assertEmptyComicStorage(f.root,f.directory,f.report),/unregistered build/);
 await publish(f.root,{...f,authorized:true});
 assert.equal(await readComicStorage(f.root,f.directory,f.report),null);
 assert.equal(await readFile(path.join(f.root,f.report.dist,'comics/index.html'),'utf8'),'checked page');
});

test('an interrupted nonempty build is retained instead of being emptied on retry',async t=>{
 const root=await temporary(t),directory=path.join(root,'coordination/comics/runs/interrupted'),report={};
 const record=await beginComicStorage(root,directory,report);report.dist=record.dist;
 await assertEmptyComicStorage(root,directory,report);
 await writeFile(path.join(root,record.dist,'partial.html'),'partial user-visible evidence');
 await assert.rejects(assertEmptyComicStorage(root,directory,report),/not empty/);
 assert.equal(await readFile(path.join(root,record.dist,'partial.html'),'utf8'),'partial user-visible evidence');
});

test('only the new managed build is removed after publication verification and record push',async t=>{
 const f=await releaseFixture(t,{managed:true,asset:true}),other=path.join(f.root,'tmp/unrelated');
 await mkdir(other,{recursive:true});await writeFile(path.join(other,'keep'),'retained');
 await publish(f.root,{...f,authorized:true});
 const storage=await readComicStorage(f.root,f.directory,f.report);
 assert.equal(storage.status,'cleaned');assert.ok(storage.bytes>0);
 assert.equal(await exists(path.join(f.root,f.report.dist)),false);
 assert.equal(await readFile(path.join(other,'keep'),'utf8'),'retained');
 assert.ok(await exists(path.join(f.root,path.dirname(storage.dist),'.storage-owner.json')));
 assert.ok(await exists(path.join(f.directory,'public-checks.json')));
 const receipt=await readComicCompletion(f.root,f.directory);assert.equal(receipt.phase,'cleaned');assert.equal(receipt.phases.prepared.status,'prepared');assert.equal(receipt.phases.cleaned.status,'cleaned');
 assert.equal((await readJSON(path.join(f.directory,'report.json'))).storage.status,'prepared','committed publication report remains its prepared observation');
 assert.equal(f.state.commits,2,'final storage receipt never introduces a third push');
 assert.equal((await verify(f.root,{run:f.run,fetcher:f.fetcher})).passed,2);
 const count=f.calls.length;
 await publish(f.root,{...f,authorized:true,ready:async()=>{throw Error('must not rebuild');}});
 assert.equal(f.calls.length,count,'a completed run does not publish or record twice');
 assert.equal((await readComicCompletion(f.root,f.directory)).status,'cleaned','a completed run can re-save private cleanup evidence without a new Git write');
});

test('the comics production entry point refuses temporary output before intake or build',async t=>{
 const root=await temporary(t),script=fileURLToPath(new URL('./comics/run.mjs',import.meta.url));
 await assert.rejects(command(process.execPath,[script,'plan','--run','guarded'],{root,env:{CI:'',GITHUB_ACTIONS:''}}),/refused in temporary workspace/);
 assert.equal(await exists(path.join(root,'coordination')),false);assert.equal(await exists(path.join(root,'tmp')),false);
});

test('status prints current managed usage and leaves legacy runs without a storage section',async t=>{
 const script=fileURLToPath(new URL('./comics/run.mjs',import.meta.url));
 const f=await releaseFixture(t,{managed:true});
 await publish(f.root,{...f,authorized:true});
 const status=JSON.parse((await command(process.execPath,[script,'status','--run',f.run],{root:f.root})).output);
 assert.equal(status.storage.id,comicStorageArgs(f.root,f.directory).id);
 assert.equal(status.cleanup,'cleaned');assert.match(status.next,/公開・整理完了/);
 const handoff=await readFile(path.join(f.directory,'HANDOFF.md'),'utf8');assert.match(handoff,/run.mjs status/);assert.doesNotMatch(handoff,/run.mjs prepare/);
 assert.equal(status.storage.status,'cleaned');assert.ok(status.storage.bytes>0);
 for(const key of ['before','prepared','after'])assert.ok(status.storage[key]);
 const legacy=await releaseFixture(t);
 assert.equal(Object.hasOwn(JSON.parse((await command(process.execPath,[script,'status','--run',legacy.run],{root:legacy.root})).output),'storage'),false);
});

test('note coverage follows the inspected routes, including retained notes, missing data and English editions',()=>{
 const routes=['071','072'].map(catalogId=>({kind:'catalog',catalogId,supplement:{status:'approved',text:'既存の補足'}}));
 const report={status:'published',routes,catalogIds:['071','072'],release:{verifiedAt:'verified',commit:'a'.repeat(40),workflow:{conclusion:'success'}}};
 assert.equal(authorNotes(report).status,'all');
 assert.match(publicationNote(report),/2\/2件/);
 assert.doesNotMatch(publicationNote(report),/提供・公開指示/);
 assert.equal(currentStatus(report).cleanup,'check');
 const storage={status:'cleaned',commit:report.release.commit},receipt={status:'cleaned',phases:{cleaned:storage}};
 assert.equal(currentStatus(report,storage,receipt).cleanup,'cleaned');
 assert.equal(currentStatus({...report,previewId:'expected'},storage,receipt).cleanup,'check');
 assert.equal(currentStatus(report,storage,receipt,{status:'prepared'}).cleanup,'check');
 assert.equal(currentStatus(report,storage,{...receipt,phases:{}}).cleanup,'check');
 assert.equal(currentStatus(report,{...storage,commit:'other'},receipt).cleanup,'check');
 routes[1].supplement={status:'awaiting-author',text:null};
 assert.equal(authorNotes(report).status,'partial');
 assert.deepEqual(authorNotes(report).pending,['072']);
 routes[0].supplement=routes[1].supplement;
 assert.equal(authorNotes(report).status,'none');
 for(const row of routes){row.lang='en';row.supplement={status:'omitted',text:null};}
 assert.equal(authorNotes(report).status,'omitted');
 routes.pop();assert.equal(authorNotes(report).status,'unknown');
});

async function previewFixture(t){
 const root=await temporary(t),run='coordination/comics/runs/preview',directory=path.join(root,run);
 const input=structuredClone(manifest),file=images[0].images[0].path,bytes=Buffer.from('reviewed original');
 input.catalogs[0].pages[0].sha256=hash(bytes);
 await writeJSON(path.join(directory,'manifest.json'),input);
 const generate=async(root,manifest,dist)=>{
  await writeFile(path.join(root,dist,'071-001.jpg'),'thumbnail',{flag:'wx'});
  return [{path:'071-001.jpg',sha256:hash('thumbnail'),source:hash(bytes)}];
 };
 const options=[root,directory,generate];
 const first=await previewComics(...options),thumbnail=path.join(root,first.images[0].preview);
 assert.equal(first.generated,1);assert.equal((await previewComics(...options)).generated,0);
 const report={run,status:'published',catalogIds:['071'],manifestHash:hash(await readFile(path.join(directory,'manifest.json'))),
  steps:{images:{result:images}},release:{commit:'c'.repeat(40),verifiedAt:'checked',workflow:{conclusion:'success'}}};
 const build=await beginComicStorage(root,directory,report);
 report.dist=build.dist;
 await writeFile(path.join(root,build.dist,'page'),'rendered');
 await sealComicStorage(root,directory,report);
 const blob=createHash('sha1').update('blob '+bytes.length+'\0').update(bytes).digest('hex');
 const tree=async()=> '100644 blob '+blob+'\t'+file+'\0';
 const args=[root,directory,report,tree];
 await mkdir(path.dirname(path.join(root,file)),{recursive:true});
 await writeFile(path.join(root,file),bytes);
 await assert.rejects(finishPreviews(...args),/completed build/);
 assert.equal(await exists(thumbnail),true);
 await finishComicStorage(root,directory,report);
 return {root,directory,report,thumbnail,args,bytes,original:path.join(root,file)};
}

test('never adopts other material while registering generated previews',async t=>{
 const root=await temporary(t),directory=path.join(root,'coordination/comics/runs/preview');
 await writeJSON(path.join(directory,'manifest.json'),manifest);
 let note;
 await assert.rejects(previewComics(root,directory,async(root,file,dist)=>{
  note=path.join(root,dist,'review.md');
  await writeFile(note,'original notes');
  await writeFile(path.join(root,dist,'071-001.jpg'),'thumbnail');
  return [{path:'071-001.jpg',source:manifest.catalogs[0].pages[0].sha256,sha256:hash('thumbnail')}];
 }),/inventory differs/);
 assert.equal((await previewStatus(root,directory)).status,'building');
 assert.equal(await readFile(note,'utf8'),'original notes');
});

test('previews require preserved matching originals in the published tree, and never copy them on replay',async t=>{
 const f=await previewFixture(t);
 await assert.rejects(finishPreviews(f.root,f.directory,f.report,async()=>''),/Published original missing/);
 await writeFile(f.original,'changed');
 await assert.rejects(finishPreviews(...f.args),/Original changed/);
 await writeFile(f.original,f.bytes);
 assert.equal(await exists(f.thumbnail),true);
 await finishPreviews(...f.args);await finishPreviews(...f.args);
 assert.equal((await previewStatus(f.root,f.directory)).status,'cleaned');
 assert.equal(await exists(f.thumbnail),false);
 assert.deepEqual(await readFile(f.original),f.bytes);
 await writeJSON(path.join(f.directory,'report.json'),f.report);
 const preview=await previewComics(f.root,f.directory);
 assert.equal(preview.generated,0);assert.equal(preview.images[0].original,images[0].images[0].path);
});

test('changed previews, unrelated files and mismatched edition evidence are retained',async t=>{
 const f=await previewFixture(t);
 const note=path.join(path.dirname(f.thumbnail),'notes.txt');
 await writeFile(note,'unique review');
 await assert.rejects(finishPreviews(...f.args),/added, replaced or changed/);
 assert.equal(await readFile(note,'utf8'),'unique review');
 assert.equal(await exists(f.thumbnail),true);
 const g=await previewFixture(t);
 await writeFile(g.thumbnail,'edited');
 await assert.rejects(finishPreviews(...g.args),/added, replaced or changed/);
 assert.equal(await readFile(g.thumbnail,'utf8'),'edited');
 g.report.manifestHash='changed';
 await assert.rejects(finishPreviews(...g.args),/evidence does not match/);
});

test('failed record pushes retain the build and resume without a second content publication',async t=>{
 const f=await releaseFixture(t,{managed:true});f.state.failRecordPush=true;
 await assert.rejects(publish(f.root,{...f,authorized:true}),/record push connection/);
 assert.equal(await exists(path.join(f.root,f.report.dist)),true);
 assert.equal((await readComicStorage(f.root,f.directory,f.report)).status,'failed');
 await publish(f.root,{...f,authorized:true,ready:async()=>{throw Error('record-only retry needs no build check');}});
 assert.equal((await readComicStorage(f.root,f.directory,f.report)).status,'cleaned');
 assert.equal(f.calls.filter(args=>args[0]==='commit'&&args.at(-1).startsWith('Publish comics')).length,1);
});

test('record-only retries recheck deployment and live content before deleting output',async t=>{
 const f=await releaseFixture(t,{managed:true});f.state.failRecordPush=true;
 await assert.rejects(publish(f.root,{...f,authorized:true}),/record push connection/);
 const commits=f.state.commits;
 await assert.rejects(publish(f.root,{...f,authorized:true,sleep:async()=>{},fetcher:async(url,options)=>url.startsWith('https://api.github.com/')?f.fetcher(url,options):new Response('changed live page')}),/verification failed/);
 assert.equal(f.state.commits,commits);assert.equal(await exists(path.join(f.root,f.report.dist)),true);
 await publish(f.root,{...f,authorized:true});
 assert.equal((await readComicStorage(f.root,f.directory,f.report)).status,'cleaned');
});

test('workflow checks reject other branches, pull requests and skipped deployment jobs',async t=>{
 const f=await releaseFixture(t);
 for(const change of [{head_branch:'other'},{event:'pull_request'},{path:'.github/workflows/other.yml'},{head_sha:'e'.repeat(40)}]){
  await assert.rejects(verifyWorkflow('owner/repo','c'.repeat(40),async(url,options)=>{
   const data=await(await f.fetcher(url,options)).json();
   return Response.json(data.workflow_runs?{workflow_runs:data.workflow_runs.map(r=>({...r,...change}))}:data);
  }),/no successful Pages workflow/);
 }
 await assert.rejects(verifyWorkflow('owner/repo','c'.repeat(40),async(url,options)=>url.includes('/jobs?')?Response.json({jobs:[{name:'build',status:'completed',conclusion:'success'}]}):f.fetcher(url,options)),/successful build and deploy/);
});

test('a publication failure keeps its managed output for inspection',async t=>{
 const f=await releaseFixture(t,{managed:true});f.state.failPush=true;
 await assert.rejects(publish(f.root,{...f,authorized:true}),/connection failure/);
 assert.equal(await exists(path.join(f.root,f.report.dist)),true);
 assert.equal((await readComicStorage(f.root,f.directory,f.report)).status,'failed');
});

test('late user output changes block cleanup and preserve all files',async t=>{
 const f=await releaseFixture(t,{managed:true});
 await assert.rejects(publish(f.root,{...f,authorized:true,fetcher:async(url,options)=>{
  if(!url.startsWith('https://api.github.com/'))await writeFile(path.join(f.root,f.report.dist,'user-note.txt'),'user work');
  return f.fetcher(url,options);
 }}),/added, replaced or changed/);
 assert.equal(await readFile(path.join(f.root,f.report.dist,'user-note.txt'),'utf8'),'user work');
 assert.equal(await readFile(path.join(f.root,f.report.dist,'comics/index.html'),'utf8'),'checked page');
});

test('a mismatched managed build target is refused before staging or sending',async t=>{
 const f=await releaseFixture(t,{managed:true});
 f.report.dist='tmp/wrong-target';await writeJSON(path.join(f.directory,'report.json'),f.report);
 await assert.rejects(publish(f.root,{...f,authorized:true}),/does not match/);
 assert.equal(f.calls.length,0);
 assert.equal(await exists(path.join(f.root,'tmp/runs/comics',comicStorageArgs(f.root,f.directory).id,'dist')),true);
});

test('only the registered dedicated publisher can send HEAD to remote main',async t=>{
 const f=await releaseFixture(t,{dedicated:true});
 await publish(f.root,{...f,authorized:true});
 assert.deepEqual(f.calls.filter(args=>args.includes('push')).map(args=>args.at(-1)),['HEAD:refs/heads/main','HEAD:refs/heads/main']);
 const other=await releaseFixture(t);other.state.branch='codex/comics-fast-publish';
 await assert.rejects(publicationTarget(other.root,other.gitCommand),/only in tmp\/comics-publisher/);
 const unregistered=await releaseFixture(t,{dedicated:true});unregistered.state.registered=false;
 await assert.rejects(publish(unregistered.root,{...unregistered,authorized:true}),/not registered/);
 assert.ok(!unregistered.calls.some(args=>['add','commit','push'].includes(args[0])));
});

test('publisher retries reject changed remote heads and unrelated record commits',async t=>{
 const f=await releaseFixture(t,{dedicated:true});f.state.failPush=true;
 await assert.rejects(publish(f.root,{...f,authorized:true}),/connection failure/);
 f.state.remote='e'.repeat(40);
 await assert.rejects(publish(f.root,{...f,authorized:true}),/remote main changed/);
 assert.equal(f.state.commits,1);
 const records=await releaseFixture(t,{dedicated:true});records.state.failRecordPush=true;
 await assert.rejects(publish(records.root,{...records,authorized:true}),/record push connection/);
 records.state.unrelatedRecord=true;
 await assert.rejects(publish(records.root,{...records,authorized:true}),/outside this run/);
 assert.equal(records.state.commits,2);
});

test('public content mismatches fail and leave a failed verification record',async t=>{
 const f=await releaseFixture(t);await assert.rejects(verifyPublic(f.root,{run:f.run,fetcher:async()=>new Response('stale page')}),/verification failed/);const proof=await readJSON(path.join(f.directory,'public-checks.json'));assert.equal(proof.passed,0);
});

test('family anchors delimit December manuscript lists',()=>{
 const tex=String.raw`\resultentry{244}{Logic}
\resultentry{382}{Arithmetic}`;
 const raw='**244. Logic**\n&emsp;[Logic](preprints/logic/paper.pdf)\n<a name="family-382"></a>**382. Arithmetic**\n&emsp;[Arithmetic](preprints/arithmetic/paper.pdf)\n';
 assert.deepEqual(parseCatalogues(tex,raw).map(c=>c.manuscripts.map(p=>p.title)),[['Logic'],['Arithmetic']]);
});

test('new comics require valid per-image dates, audience and a usable model or estimate',()=>{
 for(const reading of [undefined,{}, {audience:'general'}, {audience:'graduate',createdOn:'2026-02-30'},
   {audience:'invalid',fileDate:'2026-10-25'}, {audience:'general',createdOn:'2026-11-12',model:' '}]) {
  const input=structuredClone(manifest);
  input.catalogs[0].pages[0].reading=reading;
  assert.throws(()=>registration([],{sourceCommit:source,catalogs:[]},input,index,images),/071 \/ page 1 reading/);
 }
});

test('credit checks detect missing or incorrect details in the generated caption',()=>{
 const pages=[{png:'sample.png',reading:{audience:'general',fileDate:'2026-12-17'}}];
 const html='<figure class="comic-page" data-audience="general"><figcaption><span class="comic-credit"><time datetime="2026-12-17">制作日（推定） 2026年12月17日</time><span>GPT-6.3 Astra（推定）</span></span></figcaption></figure>';
 const inspect=source=>checkComicCredits(fromHtml(source),pages,'ja');
 inspect(html);
 for(const token of ['comic-credit','2026-12-17','制作日（推定）','GPT-6.3 Astra','general']){
  assert.throws(()=>inspect(html.replace(token,'')),/incorrect comic credit/);
 }
});

test('image replacement updates the review hash and record in the first registration',()=>{
 const first=registration([],{sourceCommit:source,catalogs:[]},manifest,index,images);
 const replacement=structuredClone(images),plan=structuredClone(manifest);
 plan.catalogs[0].edition='v2';
 replacement[0].images[0].sha256=plan.catalogs[0].pages[0].sha256='e'.repeat(64);
 for(const file of replacement[0].images)file.path=file.path.replace('/v1/','/v2/');
 const result=registration(first.entries,first.metadata,plan,index,replacement,'runs/example/HANDOFF.md');
 assert.equal(result.entries[0].review.imageSha256,'e'.repeat(64));
 assert.equal(result.entries[0].review.record,'runs/example/HANDOFF.md');
 assert.deepEqual(registration(result.entries,result.metadata,plan,index,replacement).changed,[]);
});

test('during propagation only mismatched URLs are fetched again',async t=>{
 const f=await releaseFixture(t),counts=new Map();
 f.report.htmlHashes['comics/catalog/071/']=hash('new');
 await writeJSON(path.join(f.directory,'report.json'),f.report);
 const proof=await verifyPublic(f.root,{run:f.run,retry:async()=>{},fetcher:async url=>{
  const n=(counts.get(url)??0)+1;counts.set(url,n);
  return new Response(url.endsWith('071/')?(n===1?'stale':'new'):'checked page');
 }});
 assert.equal(proof.passed,2);
 assert.deepEqual([...counts.values()],[1,2]);
});

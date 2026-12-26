import test from 'node:test';
import assert from 'node:assert/strict';
import {mkdtemp,mkdir,writeFile,readFile,readdir,rm,symlink,link,rename,lstat,realpath,unlink} from 'node:fs/promises';
import path from 'node:path';
import {tmpdir,hostname} from 'node:os';
import fs from 'node:fs';
import {syncBuiltinESMExports} from 'node:module';
import {withPublisherLock,beginRun,assertEmptyRun,sealRun,failRun,finishRun,cleanRun,readRun} from './storage/managed.mjs';

const commit='a'.repeat(40);
async function fixture(work){
 // Every deletion in this suite is confined to a fresh synthetic temporary root.
 const root=await realpath(await mkdtemp(path.join(tmpdir(),'digest-managed-test-'))),args={root,kind:'catalog',id:'test-run'};
 try{await work(args,path.join(root,'tmp/runs/catalog/test-run'));}finally{await rm(root,{recursive:true,force:true});}
}
async function generated(args){const r=await beginRun(args),dist=path.join(args.root,r.dist);await mkdir(path.join(dist,'nested'));await writeFile(path.join(dist,'nested/page.html'),'generated page');await writeFile(path.join(dist,'asset.txt'),'asset');return {dist,record:await sealRun(args)};}
async function absent(file){await assert.rejects(lstat(file),{code:'ENOENT'});}

test('registers, seals, retains failures and cleans only after an explicit publication commit',async()=>fixture(async(args,run)=>{
 assert.equal(await readRun(args),null);
 const {dist,record}=await generated(args);
 assert.equal(record.status,'prepared');assert.equal(record.bytes,19);assert.equal(record.dist,'tmp/runs/catalog/test-run/dist');
 assert.ok(record.before);assert.ok(record.prepared);assert.doesNotThrow(()=>JSON.stringify(record));
 await assert.rejects(cleanRun(args),/publication-confirmed/);
 await assert.rejects(finishRun({...args,commit:'abc'}),/full publication commit/);
 assert.equal((await failRun({...args,error:Error('review failed')})).status,'failed');
 assert.equal(await readFile(path.join(dist,'asset.txt'),'utf8'),'asset');
 await assert.rejects(finishRun({...args,commit}),/seal/);
 assert.equal((await sealRun(args)).status,'prepared');
 await writeFile(path.join(run,'review.md'),'keep this evidence');
 const done=await finishRun({...args,commit});assert.equal(done.status,'cleaned');assert.equal(done.commit,commit);assert.ok(done.after);
 await absent(dist);assert.equal(await readFile(path.join(run,'review.md'),'utf8'),'keep this evidence');
 assert.equal((await finishRun({...args,commit})).status,'cleaned');assert.deepEqual(await cleanRun(args),done);
 await assert.rejects(finishRun({...args,commit:'b'.repeat(40)}),/different commit/);
}));

test('begin and seal are idempotent without clearing a failed or prepared run',async()=>fixture(async(args)=>{
 const r=await beginRun(args),dist=path.join(args.root,r.dist);await writeFile(path.join(dist,'partial.txt'),'partial');
 await failRun({...args,reason:'interrupted'});assert.equal((await beginRun(args)).status,'failed');
 assert.equal(await readFile(path.join(dist,'partial.txt'),'utf8'),'partial');
 const sealed=await sealRun(args);assert.deepEqual(await sealRun(args),sealed);
 await writeFile(path.join(dist,'partial.txt'),'changed');
 await assert.rejects(sealRun(args),/changed/);await assert.rejects(finishRun({...args,commit}),/changed/);
 assert.equal(await readFile(path.join(dist,'partial.txt'),'utf8'),'changed');
}));

test('unregistered outputs, unsafe ids, missing registration and unsealed publication are retained',async()=>fixture(async(args,run)=>{
 for(const id of ['../test','/absolute','.','..','a/b','a\\b','x'.repeat(129),'_hidden'])await assert.rejects(beginRun({...args,id}),/safe run id/);
 await mkdir(path.join(run,'dist'),{recursive:true});await writeFile(path.join(run,'dist/manual.txt'),'manual');
 await assert.rejects(beginRun(args),/Unregistered/);await assert.rejects(cleanRun(args),/not registered/);assert.equal(await readRun(args),null);
 assert.equal(await readFile(path.join(run,'dist/manual.txt'),'utf8'),'manual');
 const fresh={...args,id:'fresh'};await beginRun(fresh);await assert.rejects(finishRun({...fresh,commit}),/seal/);
}));

test('symlink parents, symlink output and hardlinked files are never registered or removed',async()=>fixture(async(args,run)=>{
 const outside=path.join(args.root,'other');await mkdir(outside);await writeFile(path.join(outside,'manual.txt'),'outside');
 await mkdir(path.dirname(run),{recursive:true});await symlink(outside,run);
 await assert.rejects(beginRun(args),/directory/);await unlink(run);
 const record=await beginRun(args),dist=path.join(args.root,record.dist);
 await symlink(path.join(outside,'manual.txt'),path.join(dist,'link.txt'));
 await assert.rejects(sealRun(args),/Links and special/);await unlink(path.join(dist,'link.txt'));
 await link(path.join(outside,'manual.txt'),path.join(dist,'hard.txt'));
 await assert.rejects(sealRun(args),/Links and special/);
 assert.equal(await readFile(path.join(outside,'manual.txt'),'utf8'),'outside');
}));

test('changed output, appended work and a substituted dist are retained in their entirety',async()=>{
 for(const mutation of ['changed','appended','substituted'])await fixture(async(args)=>{
  const {dist}=await generated(args);
  if(mutation==='changed')await writeFile(path.join(dist,'asset.txt'),'modified');
  if(mutation==='appended')await writeFile(path.join(dist,'manual.txt'),'other work');
  if(mutation==='substituted'){await rename(dist,dist+'-original');await mkdir(dist);await writeFile(path.join(dist,'asset.txt'),'asset');}
  await assert.rejects(finishRun({...args,commit}),/changed|replaced/);
  assert.ok((await readdir(dist)).length);assert.equal((await readRun(args)).status,'prepared');
 });
});

test('manifest edits, forged publication states and records swapped between runs are rejected',async()=>fixture(async(args,run)=>{
 await generated(args);const file=path.join(run,'storage.json'),original=await readFile(file,'utf8');
 for(const mutate of [r=>r.dist='../other',r=>r.entries[0].path='../manual',r=>r.status='published',r=>r.bytes=0]){
  const r=JSON.parse(original);mutate(r);await writeFile(file,JSON.stringify(r));
  await assert.rejects(readRun(args),/record or ownership/);await assert.rejects(cleanRun(args),/record or ownership/);
 }
 await writeFile(file,original);
 const other={...args,id:'other'};await generated(other);await writeFile(file,await readFile(path.join(args.root,'tmp/runs/catalog/other/storage.json')));
 await assert.rejects(finishRun({...args,commit}),/record or ownership/);
 assert.equal(await readFile(path.join(run,'dist/asset.txt'),'utf8'),'asset');
}));

test('active or unknown locks block operations and a dead local lock is recovered',async()=>fixture(async(args,run)=>{
 await beginRun(args);const file=path.join(run,'.storage.lock');
 await writeFile(file,JSON.stringify({pid:process.pid,hostname:hostname()}));
 await assert.rejects(sealRun(args),/Another storage operation/);await unlink(file);
 await writeFile(file,'broken');await assert.rejects(sealRun(args),/Invalid managed JSON/);await unlink(file);
 // No process can have this pid on the supported POSIX platforms.
 await writeFile(file,JSON.stringify({pid:2147483647,hostname:hostname()}));
 assert.equal((await sealRun(args)).status,'prepared');await absent(file);
}));

test('interrupted cleanup persists publication and resumes without deleting later additions',async()=>fixture(async(args)=>{
 const {dist}=await generated(args),asset=path.join(dist,'asset.txt'),original=fs.promises.unlink;
 fs.promises.unlink=async file=>{if(file===asset){const error=Error('simulated interruption');error.code='EIO';throw error;}return original(file);};
 syncBuiltinESMExports();
 try{await assert.rejects(finishRun({...args,commit}),/simulated interruption/);}
 finally{fs.promises.unlink=original;syncBuiltinESMExports();}
 const record=await readRun(args);assert.equal(record.status,'published');assert.ok(record.cleanup.startedAt);assert.ok(record.cleanup.blocked);
 await absent(path.join(dist,'nested/page.html')); // Cleanup had already removed one sealed file.
 await writeFile(path.join(dist,'manual.txt'),'keep');await assert.rejects(cleanRun(args),/added|changed/);assert.equal(await readFile(path.join(dist,'manual.txt'),'utf8'),'keep');
 await unlink(path.join(dist,'manual.txt'));
 assert.equal((await cleanRun(args)).status,'cleaned');await absent(dist);
}));


test('build preflight requires the original empty output and sealed metadata is immutable',async()=>fixture(async(args)=>{
 const r=await beginRun(args),dist=path.join(args.root,r.dist);
 assert.equal((await assertEmptyRun(args)).status,'building');
 await writeFile(path.join(dist,'unprotected.txt'),'do not empty');
 await assert.rejects(assertEmptyRun(args),/not empty/);
 await failRun(args);await assert.rejects(assertEmptyRun(args),/not empty/);
 const metadata={commit,releaseSha256:'b'.repeat(64)};
 assert.deepEqual((await sealRun({...args,metadata})).metadata,metadata);
 await assert.rejects(assertEmptyRun(args),/new run/);
 await assert.rejects(sealRun({...args,metadata:{commit:'different'}}),/metadata cannot be changed/);
 await failRun(args);await assert.rejects(finishRun({...args,commit}),/seal/);
 assert.deepEqual((await sealRun({...args,metadata})).metadata,metadata);
 assert.equal((await finishRun({...args,commit})).status,'cleaned');
}));

test('publishers share lock safety, recover dead processes and preserve legacy directories',async()=>fixture(async({root})=>{
 const tmp=path.join(root,'tmp'),outside=path.join(root,'elsewhere');
 await mkdir(outside);await symlink(outside,tmp);
 await assert.rejects(withPublisherLock(root,'catalog',async()=>{}),/directory/);
 assert.deepEqual(await readdir(outside),[]);await unlink(tmp);await mkdir(tmp);
 for(const kind of ['catalog','comics']){
  const file=path.join(tmp,kind==='catalog'?'catalog-release.lock':'comics-pipeline.lock');
  await writeFile(file,JSON.stringify({pid:2147483647,hostname:hostname()}));
  await withPublisherLock(root,kind,async()=>{
   await assert.rejects(withPublisherLock(root,kind,async()=>{}),/Another/);
  });
  await absent(file);
  await mkdir(file);await writeFile(path.join(file,'keep.txt'),'retain');
  await assert.rejects(withPublisherLock(root,kind,async()=>{}),/regular file/);
  assert.equal(await readFile(path.join(file,'keep.txt'),'utf8'),'retain');
 }
}));

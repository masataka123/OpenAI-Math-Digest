import test from 'node:test';
import assert from 'node:assert/strict';
import {mkdtemp,realpath,mkdir,readFile,writeFile,rm,lstat,symlink,link,chmod} from 'node:fs/promises';
import path from 'node:path';
import {tmpdir,hostname} from 'node:os';
import {persistCompletion,readCompletion,growthWarnings} from './storage/completion.mjs';

async function fixture(t){const root=await realpath(await mkdtemp(path.join(tmpdir(),'digest-completion-')));t.after(()=>rm(root,{recursive:true,force:true}));return {root,kind:'comics',id:'synthetic-run'};}
const usage=(projectBytes,tmpBytes)=>({projectBytes,tmpBytes,freeBytes:50e9,warnings:[]});

test('growth warns at one GB for the project and tmp, while decreases and unknown sizes stay silent',()=>{
 assert.equal(growthWarnings(usage(1e9,0),usage(2e9,1e9)).length,2);
 assert.deepEqual(growthWarnings(usage(1e9,0),usage(2e9-1,1e9-1)),[]);
 assert.deepEqual(growthWarnings(usage(2e9,1e9),usage(1e9,0)),[]);
 assert.deepEqual(growthWarnings({},usage(2e9,1e9)),[]);
});

test('private final receipt retains prepared and cleaned observations without copying ownership or runtime secrets',async t=>{
 const args=await fixture(t),before=usage(1e9,0),prepared=usage(2e9,1e9),after=usage(1e9,0);
 await persistCompletion({...args,phase:'started',record:{status:'building',before,token:'owner-secret',metadata:{secret:'must-not-copy'}}});
 await persistCompletion({...args,record:{status:'prepared',bytes:1e9,before,prepared,dist:'tmp/runs/comics/synthetic-run/dist',runtime:{node:'/private/runtime'}}});
 const final=await persistCompletion({...args,record:{status:'cleaned',bytes:1e9,commit:'a'.repeat(40),before,prepared,after}});
 assert.equal(final.file,path.join(args.root,'.digest-private/storage/comics/synthetic-run.json'));
 const receipt=await readCompletion(args);assert.equal(receipt.status,'cleaned');
 assert.equal(receipt.phases.prepared.status,'prepared');assert.equal(receipt.phases.cleaned.status,'cleaned');
 assert.deepEqual(receipt.phases.cleaned.after,{projectBytes:1e9,tmpBytes:0,freeBytes:50e9});
 const raw=await readFile(final.file,'utf8');assert.doesNotMatch(raw,/owner-secret|must-not-copy|private\/runtime|token|metadata|runtime/);
 assert.equal((await lstat(final.file)).mode&0o777,0o600);assert.equal((await lstat(path.dirname(final.file))).mode&0o777,0o700);
 await persistCompletion({...args,record:{status:'cleaned',before,prepared,after}});
 assert.equal((await readCompletion(args)).phases.prepared.status,'prepared');
});

test('an interrupted run keeps its started receipt; a failed run never acquires a cleaned phase',async t=>{
 const args=await fixture(t);
 await persistCompletion({...args,phase:'started',record:{status:'building',before:usage(1,0)}});
 assert.equal((await readCompletion(args)).phase,'started');
 await persistCompletion({...args,record:{status:'failed',before:usage(1,0)}});
 const receipt=await readCompletion(args);assert.ok(receipt.phases.started);assert.ok(receipt.phases.failed);assert.equal(receipt.phases.cleaned,undefined);
});

test('working tmp paths, linked destinations and linked existing records are refused without modifying user data',async t=>{
 const args=await fixture(t);
 await assert.rejects(persistCompletion({...args,privateRoot:path.join(args.root,'tmp/private'),record:{status:'prepared'}}),/outside working tmp/);
 const target=path.join(args.root,'target');await mkdir(target);await symlink(target,path.join(args.root,'.digest-private'));
 await assert.rejects(persistCompletion({...args,record:{status:'prepared'}}),/real directories/);
 await rm(path.join(args.root,'.digest-private'));const result=await persistCompletion({...args,record:{status:'prepared'}});
 const original=await readFile(result.file,'utf8'),other=path.join(args.root,'other.json');await link(result.file,other);
 await assert.rejects(persistCompletion({...args,record:{status:'cleaned'}}),/Unsafe completion record/);
 assert.equal(await readFile(other,'utf8'),original);
});

test('live or unknown completion locks are preserved; a confirmed exited same-host lock can be recovered',async t=>{
 const args=await fixture(t);await persistCompletion({...args,record:{status:'prepared'}});
 const lock=path.join(args.root,'.digest-private/storage/comics/.synthetic-run.lock');
 await writeFile(lock,JSON.stringify({pid:process.pid,hostname:hostname()}));
 await assert.rejects(persistCompletion({...args,record:{status:'cleaned'}}),/operation is running/);
 await writeFile(lock,JSON.stringify({pid:process.pid,hostname:'other-host'}));
 await assert.rejects(persistCompletion({...args,record:{status:'cleaned'}}),/Unknown private completion lock/);
 await writeFile(lock,JSON.stringify({pid:2147483647,hostname:hostname()}));
 await persistCompletion({...args,record:{status:'cleaned'}});assert.equal((await readCompletion(args)).status,'cleaned');
});

test('public directory permissions and unexpected old receipt fields are refused without replacing evidence',async t=>{
 const args=await fixture(t),privateDirectory=path.join(args.root,'.digest-private');await mkdir(privateDirectory,{mode:0o755});
 await assert.rejects(persistCompletion({...args,record:{status:'prepared'}}),/mode 0700/);
 await chmod(privateDirectory,0o700);const result=await persistCompletion({...args,record:{status:'prepared'}});
 const original=JSON.parse(await readFile(result.file,'utf8'));
 for(const edit of [value=>{value.phases.prepared.owner={secret:'unexpected'};},value=>{value.phases.prepared.commit={token:'unexpected'};},value=>{value.phases.prepared.cleanup={startedAt:{token:'unexpected'},finishedAt:null,blocked:false};}]){
  const altered=structuredClone(original);edit(altered);await writeFile(result.file,JSON.stringify(altered));
  await assert.rejects(persistCompletion({...args,record:{status:'cleaned'}}),/Invalid completion record/);assert.match(await readFile(result.file,'utf8'),/unexpected/);
 }
});

test('oversized completion records are kept and rejected before parsing',async t=>{
 const args=await fixture(t),result=await persistCompletion({...args,record:{status:'prepared'}});
 await writeFile(result.file,' '.repeat(1024*1024+1));await assert.rejects(readCompletion(args),/Unsafe completion record/);assert.equal((await lstat(result.file)).size,1024*1024+1);
});

test('external temporary-copy counts are optional and survive the private summary',async t=>{
 const args=await fixture(t);await persistCompletion({...args,record:{status:'prepared',before:{...usage(1,0),externalCount:3},prepared:usage(2,1)}});
 const result=await readCompletion(args);assert.equal(result.phases.prepared.before.externalCount,3);assert.equal(Object.hasOwn(result.phases.prepared.prepared,'externalCount'),false);
});

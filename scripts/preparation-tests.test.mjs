import test from 'node:test';
import assert from 'node:assert/strict';
import {mkdir,mkdtemp,readFile,rm,symlink,writeFile} from 'node:fs/promises';
import path from 'node:path';
import {preparationTests,workspaceKey} from './preparation-tests.mjs';

const workspace='scripts/storage-workspace.test.mjs';
const passed='# tests 9\n# pass 9\n# fail 0\n# cancelled 0\n# skipped 0\n# todo 0\n';
async function fixture(t){
 const base=path.resolve('tmp');
 await mkdir(base,{recursive:true});
 const root=await mkdtemp(path.join(base,'prepare-tests-'));
 t.after(()=>rm(root,{recursive:true,force:true}));
 await mkdir(path.join(root,'scripts'));
 for(const file of [workspace,'scripts/ordinary.test.mjs'])await writeFile(path.join(root,file),'');
 const calls=[];
 const options={root,env:{},keyFor:async()=>'a',execute:async files=>{calls.push(...files);return passed;}};
 return {calls,root,options,run:overrides=>preparationTests({...options,...overrides}),cache:path.join(root,'tmp/preparation-workspace-tests.json')};
}

test('only workspace tests reuse a matching, successful, intact local record',async t=>{
 const {calls,run,cache}=await fixture(t);
 assert.equal((await run()).workspaceTests,'ran');
 assert.equal((await run()).workspaceTests,'reused');
 assert.deepEqual(calls,['scripts/ordinary.test.mjs',workspace,'scripts/ordinary.test.mjs']);
 for(const env of [{CI:'1'},{GITHUB_ACTIONS:'true'},{DIGEST_FULL_TESTS:'1'}])assert.equal((await run({env})).workspaceTests,'ran');
 const good=JSON.parse(await readFile(cache));
 for(const bad of ['{',JSON.stringify({...good,key:'forged'}),JSON.stringify({...good,tap:'modified'})]){
  await writeFile(cache,bad);
  assert.equal((await run()).workspaceTests,'ran');
 }
 assert.equal((await run({keyFor:async()=>'b'})).workspaceTests,'ran');
 assert.equal((await run({keyFor:async()=>{throw Error('unknown');}})).workspaceTests,'ran');
});

test('failed or partial tests cannot count as a success and changed inputs stop preparation',async t=>{
 const {run}=await fixture(t);
 await run();
 await assert.rejects(run({env:{DIGEST_FULL_TESTS:'1'},execute:async()=>{throw Error('failure');}}),/failure/);
 await assert.rejects(run({execute:async()=>passed.replace('skipped 0','skipped 1')}),/Incomplete/);
 assert.equal((await run()).workspaceTests,'ran');
 await assert.rejects(run({execute:async()=>{throw Error('ordinary failure');}}),/ordinary failure/);
 let round=0;
 await assert.rejects(run({keyFor:async()=>round++?'b':'a'}),/changed/);
});

test('linked cache paths never authorize reuse or get overwritten',async t=>{
 const {root,cache,run}=await fixture(t);
 const file=path.join(root,'notes');
 await writeFile(file,'preserve');
 await mkdir(path.dirname(cache));
 await symlink(file,cache);
 assert.equal((await run()).cacheAvailable,false);
 assert.equal(await readFile(file,'utf8'),'preserve');
});

test('storage sources, dependency manifests and runtime all participate in test identity',async t=>{
 const {root}=await fixture(t);
 await mkdir(path.join(root,'scripts/storage'));
 await mkdir(path.join(root,'node_modules'));
 const inputs=['scripts/storage/publisher.mjs','package-lock.json','node_modules/.package-lock.json','package.json',workspace,'scripts/preparation-tests.mjs'];
 for(const file of inputs)await writeFile(path.join(root,file),'before');
 let last=await workspaceKey(root);
 for(const file of inputs){
  await writeFile(path.join(root,file),'after');
  const next=await workspaceKey(root);
  assert.notEqual(next,last);last=next;
 }
 assert.notEqual(await workspaceKey(root,{...process.env,LANG:'changed'}),last);
});

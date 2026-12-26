import test from 'node:test';
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {mkdir,mkdtemp,readFile,realpath,rm,symlink,writeFile} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import path from 'node:path';
import {execute} from './storage/cli.mjs';
import {beginRun,finishRun,sealRun} from './storage/managed.mjs';
import {measureUsage,warningsFor} from './storage/usage.mjs';

async function fixture(t){
 const dir=await realpath(await mkdtemp(path.join(tmpdir(),'digest-storage-cli-')));
 t.after(()=>rm(dir,{recursive:true,force:true}));
 return dir;
}
async function put(root,name,text='content'){
 const file=path.join(root,name);
 await mkdir(path.dirname(file),{recursive:true});await writeFile(file,text);return file;
}
test('report measures both totals and warns on space pressure, without creating runs',async t=>{
 const root=await fixture(t);
 await put(root,'tmp/work/a','x'.repeat(16000));
 const {usage,runs}=await execute(root,['report']);
 assert.deepEqual(runs,[]);assert.ok(usage.tmpBytes>0&&usage.projectBytes>=usage.tmpBytes);
 assert.ok(usage.freeBytes>=0);
 assert.equal(warningsFor({tmpBytes:15e9,freeBytes:2e9}).length,2);
 assert.ok((await measureUsage(path.join(root,'missing'))).warnings.length);
});
test('audit finds byte-equal copies, skips linked worktrees and never removes files',async t=>{
 const root=await fixture(t);
 await put(root,'public/pic');const original=await put(root,'tmp/old/public/pic');
 await put(root,'tmp/old/other','CONTENT');
 await put(root,'tmp/comics-publisher/public/pic');await put(root,'tmp/linked/.git');
 await put(root,'tmp/linked/pic');await symlink(path.join(root,'public'),path.join(root,'tmp/alias'));
 const result=await execute(root,['audit']);
 assert.equal(result.duplicateFiles,1);assert.equal(result.duplicateBytes,7);
 assert.equal(result.examples[0].file,'tmp/old/public/pic');
 assert.equal(await readFile(original,'utf8'),'content');
});
test('CLI reports runs and only retries verified cleanup with an explicit ID',async t=>{
 const root=await fixture(t),args={root,id:'release.123',kind:'catalog'};
 const {dist}=await beginRun(args);
 const file=await put(root,dist+'/index.html');
 await sealRun(args);
 const clean=['clean','--kind','catalog','--run',args.id];
 for(const cmd of [clean,['clean'],[...clean,'--force'],[...clean.slice(0,-1),'../x']])
  await assert.rejects(execute(root,cmd));
 assert.equal((await execute(root,['report'])).runs[0].status,'prepared');
 assert.equal(await readFile(file,'utf8'),'content');
 await finishRun({...args,commit:'1'.repeat(40)});
 assert.equal((await execute(root,clean)).status,'cleaned');
 const report=await execute(root,['report']);
 assert.equal(report.runs[0].status,'cleaned');
 assert.ok(!JSON.stringify(report).includes('token'));
});
test('reusable publisher is opt-in, never resets work or follows an unregistered path',async t=>{
 const root=await fixture(t),git=(...args)=>execFileSync('git',['-C',root,...args],{stdio:'pipe'});
 git('init','-b','main');
 await put(root,'README.md');await put(root,'.gitignore','tmp/\n');git('add','README.md','.gitignore');
 git('-c','user.name=fixture','-c','user.email=test@example.invalid','-c','commit.gpgsign=false','commit','-m','fixture');
 git('update-ref','refs/remotes/origin/main','HEAD');
 const cmd=['publisher','--kind','catalog'];
 assert.equal((await execute(root,cmd)).status,'absent');
 const made=await execute(root,[...cmd,'--create']);
 assert.equal(made.status,'ready');assert.ok(made.created);
 const reused=await execute(made.folder,[...cmd,'--create']);
 assert.equal(reused.folder,made.folder);assert.equal(reused.created,false);
 await put(made.folder,'README.md','unsaved');
 assert.equal((await execute(root,[...cmd,'--create'])).status,'dirty');
 assert.equal(await readFile(path.join(made.folder,'README.md'),'utf8'),'unsaved');
 await symlink(made.folder,path.join(root,'tmp/comics-publisher'));
 await assert.rejects(execute(root,['publisher','--kind','comics','--create']),/registered worktree/);
});

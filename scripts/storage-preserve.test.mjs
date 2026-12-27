import test from 'node:test';
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {createHash} from 'node:crypto';
import {chmod,link,lstat,mkdir,mkdtemp,readFile,readdir,realpath,rm,symlink,writeFile} from 'node:fs/promises';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {preserveFiles} from './storage/preserve.mjs';
import {scanExternal} from './storage/external.mjs';

async function fixture(t){const parent=fileURLToPath(new URL('../tmp/storage-preserve-tests/',import.meta.url));await mkdir(parent,{recursive:true});const dir=await realpath(await mkdtemp(path.join(parent,'fixture-')));t.after(()=>rm(dir,{recursive:true,force:true}));return dir;}
async function put(root,file,text='local record'){const p=path.join(root,file);await mkdir(path.dirname(p),{recursive:true});await writeFile(p,text);return p;}
function git(root,...args){return execFileSync('git',['-C',root,...args],{stdio:'pipe'}).toString();}
async function repo(root,{origin='https://github.com/masataka123/OpenAI-Math-Digest.git'}={}){
 await mkdir(root,{recursive:true});git(root,'init','-b','main');
 await put(root,'package.json',JSON.stringify({name:'openai-math-digest'}));await put(root,'.gitignore','tmp/\nscripts/local/\n/.digest-private/\n');
 git(root,'add','package.json','.gitignore');
 git(root,'-c','user.name=fixture','-c','user.email=fixture@example.invalid','-c','commit.gpgsign=false','commit','-m','fixture');
 if(origin)git(root,'remote','add','origin',origin);
}
async function options(t){const base=await fixture(t),sourceRoot=path.join(base,'source');await mkdir(sourceRoot);return {base,sourceRoot,destinationRoot:path.join(base,'private'),collectionId:'preserved.001',allowTemporaryDestination:true};}

test('preservation defaults to planning and copies only selected bytes with private modes and a verified ledger',async t=>{
 const args=await options(t);await put(args.sourceRoot,'input/note.md');await put(args.sourceRoot,'not-selected.txt','must stay private');
 const planned=await preserveFiles({...args,files:['input/note.md']});
 assert.equal(planned.status,'dry-run');assert.equal(planned.files.length,1);assert.equal(planned.totalBytes,12);
 await assert.rejects(lstat(args.destinationRoot),{code:'ENOENT'});
 const result=await preserveFiles({...args,files:['input/note.md'],dryRun:false});
 assert.equal(result.status,'preserved');const copy=path.join(result.destination,'files/input/note.md');
 assert.equal(await readFile(copy,'utf8'),'local record');
 assert.equal(result.files[0].sha256,createHash('sha256').update(await readFile(copy)).digest('hex'));
 assert.deepEqual(JSON.parse(await readFile(result.manifestPath,'utf8')).files,result.files);
 assert.equal(Number((await lstat(args.destinationRoot)).mode)&0o777,0o700);
 assert.equal(Number((await lstat(copy)).mode)&0o777,0o600);
 assert.deepEqual(await readdir(path.join(result.destination,'files')),['input']);
 await assert.rejects(preserveFiles({...args,files:['input/note.md'],dryRun:false}),/already exists/);
 assert.equal(await readFile(path.join(args.sourceRoot,'not-selected.txt'),'utf8'),'must stay private');
});

test('preservation rejects path escapes, links, secrets and oversized selections before writing',async t=>{
 const args=await options(t);await put(args.sourceRoot,'safe.txt','record');
 await put(args.sourceRoot,'large.txt','x'.repeat(64));await put(args.sourceRoot,'.env','secret');
 await put(args.sourceRoot,'api.txt','api_key="thisIsASecretValue123456789"');
 await put(args.sourceRoot,'credentials-in-record.json',JSON.stringify({password:'thisIsASecretValue123456789'}));
 await put(args.sourceRoot,'plain.log','api_key=thisIsASecretValue123456789\n');
 await put(args.sourceRoot,'request.log','Authorization: Bearer thisIsASecretValue123456789\n');
 await symlink(path.join(args.sourceRoot,'safe.txt'),path.join(args.sourceRoot,'alias.txt'));
 await link(path.join(args.sourceRoot,'large.txt'),path.join(args.sourceRoot,'hard.txt'));
 await mkdir(path.join(args.base,'outside'));await put(args.base,'outside/file.txt');
 await symlink(path.join(args.base,'outside'),path.join(args.sourceRoot,'linked'));
 for(const files of [['../outside/file.txt'],['/etc/hosts'],['a/../safe.txt'],['safe.txt','safe.txt'],['alias.txt'],['linked/file.txt'],['hard.txt'],['.env'],['api.txt'],['credentials-in-record.json'],['plain.log'],['request.log'],['.git/config'],['.storage-owner.json'],['browser/webkit-build/x']]){
  await assert.rejects(preserveFiles({...args,files,dryRun:false}));
 }
 await assert.rejects(preserveFiles({...args,files:['safe.txt'],maxFileBytes:2,dryRun:false}),/limit/);
 await assert.rejects(preserveFiles({...args,files:['safe.txt'],maxTotalBytes:2,dryRun:false}),/limit/);
 await assert.rejects(lstat(args.destinationRoot),{code:'ENOENT'});
 assert.equal(await readFile(path.join(args.sourceRoot,'safe.txt'),'utf8'),'record');
});

test('destinations must be permanent and private, and Git destinations must be ignored and untracked',async t=>{
 const args=await options(t);await put(args.sourceRoot,'note.md');
 await assert.rejects(preserveFiles({...args,files:['note.md'],allowTemporaryDestination:false}),/temporary|tmp/);
 await mkdir(args.destinationRoot,{mode:0o755});await chmod(args.destinationRoot,0o755);
 await assert.rejects(preserveFiles({...args,files:['note.md']}),/0700/);
 await rm(args.destinationRoot,{recursive:true});await symlink(args.sourceRoot,args.destinationRoot);
 await assert.rejects(preserveFiles({...args,files:['note.md']}),/unsafe|symbolic/);
 await rm(args.destinationRoot);const root=path.join(args.base,'project');await repo(root);
 await assert.rejects(preserveFiles({...args,destinationRoot:path.join(root,'.git/private'),files:['note.md']}),/Git metadata/);
 const bare=path.join(args.base,'bare.git');await mkdir(bare);git(bare,'init','--bare');
 await assert.rejects(preserveFiles({...args,destinationRoot:path.join(bare,'private'),files:['note.md']}),/bare repository/);
 await assert.rejects(preserveFiles({...args,destinationRoot:path.join(root,'public-records'),files:['note.md']}),/ignored/);
 const target=path.join(root,'.digest-private','storage');
 const result=await preserveFiles({...args,destinationRoot:target,files:['note.md'],dryRun:false});
 assert.equal(result.status,'preserved');assert.equal(git(root,'status','--porcelain'), '');
 await put(root,'.digest-private/tracked.txt');git(root,'add','-f','.digest-private/tracked.txt');
 await assert.rejects(preserveFiles({...args,destinationRoot:path.join(root,'.digest-private'),collectionId:'next',files:['note.md']}),/tracked|0700/);
});

test('external discovery confirms nested site repos, includes ignored inputs and excludes unrelated projects, secrets and links',async t=>{
 const base=await fixture(t),projectRoot=path.join(base,'primary'),parent=path.join(base,'external');await repo(projectRoot);await mkdir(parent);
 const candidate=path.join(parent,'iwai-9comics.fixture'),site=path.join(candidate,'site');await repo(site);
 await put(candidate,'proof.log','verification');await put(site,'scripts/local/tool.mjs','script');await put(site,'tmp/input.txt','input');
 for(const file of ['node_modules/pkg/index.js','dist/index.html','browser/webkit-build/x','ffmpeg-build/x','.storage-owner.json'])await put(site,file,'excluded');
 await put(candidate,'.env','SECRET NEVER RETURNED');await put(site,'package.json',JSON.stringify({name:'openai-math-digest',changed:true}));
 const foreign=path.join(parent,'math-digest-foreign');await repo(foreign,{origin:'https://github.com/another/project.git'});
 await put(parent,'unrelated/data','must not inspect');await put(parent,'math-digest-name-only/deep/file','must not list');
 await symlink(candidate,path.join(parent,'iwai-comics-link'));
 const before=git(site,'status','--porcelain'),result=await scanExternal({projectRoot,roots:[],testRoots:[parent]});
 assert.equal(result.candidates.length,2);const found=result.candidates.find(x=>x.status==='confirmed');
 assert.equal(found.repository,site);assert.equal(found.git.trackedChanges,1);assert.ok(found.bytes>20);assert.equal(found.complete,true);
 assert.deepEqual(found.preservationCandidates.map(x=>x.path),['proof.log','site/scripts/local/tool.mjs','site/tmp/input.txt']);
 assert.equal(found.sensitiveFiles,1);assert.equal(result.candidates.find(x=>x.status==='name-only').bytes,null);
 assert.ok(result.skipped.some(x=>x.reason==='different-repository'));assert.ok(result.skipped.some(x=>x.reason==='symbolic-link'));
 assert.ok(!JSON.stringify(result).includes('SECRET NEVER RETURNED'));assert.ok(!JSON.stringify(result).includes('.env'));
 assert.equal(git(site,'status','--porcelain'),before);assert.equal(await readFile(path.join(candidate,'proof.log'),'utf8'),'verification');
 const nestedForeign=path.join(candidate,'different-project');await repo(nestedForeign,{origin:'https://github.com/another/project.git'});await put(nestedForeign,'private-note','must not list');
 const nested=await scanExternal({projectRoot,roots:[],testRoots:[parent]});
 assert.equal(nested.candidates.find(x=>x.status==='confirmed').excludedRepositories,1);
 assert.ok(!JSON.stringify(nested).includes('private-note'));
 await rm(path.join(site,'.gitignore'));await symlink(path.join(site,'package.json'),path.join(site,'.gitignore'));
 const typeChanged=await scanExternal({projectRoot,roots:[],testRoots:[parent]});
 assert.equal(typeChanged.candidates.find(x=>x.status==='confirmed').git.trackedChanges,2);
});

test('quick discovery supports old omd names without listing files; full discovery marks bounded scans as partial',async t=>{
 const base=await fixture(t),projectRoot=path.join(base,'primary'),parent=path.join(base,'external');await repo(projectRoot);await mkdir(parent);
 const copy=path.join(parent,'omd-075-374.fixture');await put(copy,'site/package.json',JSON.stringify({name:'openai-math-digest'}));await put(copy,'a','input');
 const quick=await scanExternal({projectRoot,roots:[],testRoots:[parent],quick:true});
 assert.equal(quick.candidates[0].status,'confirmed');assert.equal(quick.candidates[0].bytes,null);assert.deepEqual(quick.candidates[0].preservationCandidates,[]);assert.equal(quick.candidates[0].git,undefined);
 const result=await scanExternal({projectRoot,roots:[],testRoots:[parent],maxEntries:1});
 assert.equal(result.candidates[0].complete,false);assert.ok(result.candidates[0].warnings.length);
});

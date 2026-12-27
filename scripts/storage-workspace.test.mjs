import test from 'node:test';
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {mkdir,mkdtemp,readFile,realpath,rm,symlink,writeFile} from 'node:fs/promises';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {publisher} from './storage/publisher.mjs';
import {assertWorkspace,inspectWorkspace} from './storage/workspace.mjs';
import {beginRun,finishRun,sealRun} from './storage/managed.mjs';

const fixtureBase=fileURLToPath(new URL('../tmp/',import.meta.url));
const git=(cwd,...args)=>execFileSync('git',['--no-optional-locks','-C',cwd,...args],{encoding:'utf8',stdio:'pipe'}).trimEnd();
async function put(root,file,text='content'){const absolute=path.join(root,file);await mkdir(path.dirname(absolute),{recursive:true});await writeFile(absolute,text);return absolute;}
async function fixture(t,{remote=true}={}){
 await mkdir(fixtureBase,{recursive:true});
 const directory=await realpath(await mkdtemp(path.join(fixtureBase,'storage-workspace-test-')));
 t.after(()=>rm(directory,{recursive:true,force:true}));
 const root=path.join(directory,'primary');await mkdir(root);git(root,'init','-b','main');
 git(root,'config','user.name','fixture');git(root,'config','user.email','fixture@example.invalid');git(root,'config','commit.gpgsign','false');
 await put(root,'README.md');await put(root,'.gitignore','tmp/\n');git(root,'add','README.md','.gitignore');git(root,'commit','-m','initial');
 const first=git(root,'rev-parse','HEAD'),origin=path.join(directory,'origin.git');
 if(remote){await mkdir(origin);git(origin,'init','--bare','--initial-branch=main');git(origin,'fetch','--no-tags',root,'refs/heads/main:refs/heads/main');git(root,'remote','add','origin',origin);}
 git(root,'update-ref','refs/remotes/origin/main','HEAD');
 const advance=async()=>{await put(root,'README.md','remote update');git(root,'add','README.md');git(root,'commit','-m','advance main');git(origin,'fetch','--no-tags',root,'refs/heads/main:refs/heads/main');return git(root,'rev-parse','HEAD');};
 return {directory,root,origin,first,advance};
}

test('temporary clone guard is read-only, supports explicit recovery and CI, and identifies registered reuse',async t=>{
 const {directory,root}=await fixture(t,{remote:false}),options={env:{},tempRoots:[directory]};
 const before=git(root,'status','--porcelain');
 const refused=await inspectWorkspace(root,options);assert.equal(refused.allowed,false);assert.equal(refused.classification,'temporary-clone');
 await assert.rejects(assertWorkspace(root,{...options,operation:'comic preparation'}),error=>error.code==='TEMPORARY_WORKSPACE'&&error.workspace.root===root);
 const recovery=await assertWorkspace(root,{...options,allowTemporary:true});assert.equal(recovery.bypass,'explicit-recovery');assert.ok(recovery.warnings.length);
 assert.equal((await assertWorkspace(root,{...options,env:{CI:'true'}})).bypass,'ci');
 assert.equal((await inspectWorkspace(root,{...options,env:{CI:'false'}})).allowed,false);
 const transient=path.join(directory,'transient');await mkdir(transient);const linked=path.join(transient,'registered');git(root,'worktree','add','-b','test-linked',linked,'HEAD');
 const reuse=await assertWorkspace(linked,{env:{},tempRoots:[transient]});assert.equal(reuse.classification,'registered-worktree');assert.equal(reuse.primary,root);
 const temporaryPrimary=await inspectWorkspace(linked,{env:{},tempRoots:[root]});assert.equal(temporaryPrimary.allowed,false);assert.equal(temporaryPrimary.classification,'temporary-primary');
 const alias=path.join(directory,'alias');await symlink(root,alias);assert.equal((await inspectWorkspace(alias,options)).allowed,false);
 const noGit=path.join(directory,'plain');await mkdir(noGit);assert.equal((await inspectWorkspace(noGit,{env:{},tempRoots:[]})).classification,'not-a-checkout');
 assert.equal((await inspectWorkspace(noGit,options)).allowed,false);
 assert.equal(git(root,'status','--porcelain'),before);
});

test('publisher detects stale remote without changing refs, fetches only explicitly, and safely fast-forwards with a dirty primary',async t=>{
 const {root,first,advance}=await fixture(t);
 const made=await publisher(root,{kind:'comics',create:true});assert.equal(made.status,'ready');assert.equal(made.remoteVerification,'verified');
 const latest=await advance();await put(root,'README.md','ongoing author edits');
 const stale=await publisher(root,{kind:'comics'});assert.equal(stale.status,'stale-upstream');assert.equal(stale.primaryDirty,true);assert.equal(stale.remoteHead,latest);
 assert.equal(git(root,'rev-parse','refs/remotes/origin/main'),first);assert.equal(git(made.folder,'rev-parse','HEAD'),first);
 await assert.rejects(publisher(root,{kind:'comics',ffOnly:true,confirmIdle:true}),/explicit fetch/);
 await assert.rejects(publisher(root,{kind:'comics',ffOnly:true}),/confirmation/);
 const fetched=await publisher(root,{kind:'comics',fetch:true});assert.equal(fetched.status,'different-head');assert.equal(fetched.canFastForward,true);assert.equal(fetched.fetched,true);
 assert.equal(git(made.folder,'rev-parse','HEAD'),first);
 const updated=await publisher(root,{kind:'comics',ffOnly:true,confirmIdle:true});assert.equal(updated.status,'ready');assert.equal(updated.updated,true);assert.equal(updated.head,latest);
 assert.equal(await readFile(path.join(root,'README.md'),'utf8'),'ongoing author edits');
 const repeated=await publisher(made.folder,{kind:'comics',fetch:true,ffOnly:true,confirmIdle:true});assert.equal(repeated.updated,false);assert.equal(repeated.folder,made.folder);assert.equal(repeated.status,'ready');
});

test('publisher preserves edits, unfinished managed runs and legacy records, and rejects divergence',async t=>{
 const {root,first,advance}=await fixture(t),made=await publisher(root,{kind:'catalog',create:true});await advance();await publisher(root,{kind:'catalog',fetch:true});
 await put(made.folder,'README.md','publisher edit');assert.equal((await publisher(root,{kind:'catalog'})).status,'dirty');
 await assert.rejects(publisher(root,{kind:'catalog',ffOnly:true,confirmIdle:true}),/edits|unfinished/);assert.equal(await readFile(path.join(made.folder,'README.md'),'utf8'),'publisher edit');
 await put(made.folder,'README.md','content');
 const args={root:made.folder,kind:'catalog',id:'unfinished'},storage=await beginRun(args);await put(made.folder,storage.dist+'/index.html');
 assert.equal((await publisher(root,{kind:'catalog'})).status,'busy');await assert.rejects(publisher(root,{kind:'catalog',ffOnly:true,confirmIdle:true}),/unfinished/);
 await sealRun(args);await finishRun({...args,commit:first});
 const preparation='tmp/catalog-preparation/033/interrupted/report.json';await put(made.folder,preparation,JSON.stringify({status:'failed'}));
 assert.equal((await publisher(root,{kind:'catalog'})).status,'busy');await assert.rejects(publisher(root,{kind:'catalog',ffOnly:true,confirmIdle:true}),/unfinished/);
 await put(made.folder,preparation,JSON.stringify({status:'automated-checks-passed'}));
 const legacy='coordination/comics/runs/nested/old/report.json';await put(made.folder,legacy,JSON.stringify({status:'failed'}));
 git(made.folder,'add',legacy);git(made.folder,'commit','-m','retain old run');
 assert.equal((await publisher(root,{kind:'catalog'})).activeWork[0].status,'failed');await assert.rejects(publisher(root,{kind:'catalog',ffOnly:true,confirmIdle:true}),/unfinished/);
 await put(made.folder,legacy,JSON.stringify({status:'published'}));git(made.folder,'add',legacy);git(made.folder,'commit','-m','published record');
 await assert.rejects(publisher(root,{kind:'catalog',ffOnly:true,confirmIdle:true}),/ahead of or diverged/);assert.notEqual(git(made.folder,'rev-parse','HEAD'),first);
});

test('publisher identifies a dedicated branch at a nonstandard location, rejects foreign destinations and never labels unverified origin ready',async t=>{
 const {root,origin}=await fixture(t),alternate=path.join(root,'tmp/existing-comics');
 git(root,'worktree','add','-b','codex/comics-fast-publish',alternate,'HEAD');
 const located=await publisher(root,{kind:'comics'});assert.equal(located.folder,alternate);assert.equal(located.status,'unexpected-location');assert.equal(located.expectedFolder,path.join(root,'tmp/comics-publisher'));
 for(const action of [{create:true},{fetch:true},{ffOnly:true,confirmIdle:true}])await assert.rejects(publisher(root,{kind:'comics',...action}),/required location/);
 await symlink(alternate,path.join(root,'tmp/catalog-publisher'));await assert.rejects(publisher(root,{kind:'catalog',create:true}),/registered worktree/);
 git(root,'worktree','move',alternate,path.join(root,'tmp/comics-publisher'));
 git(root,'remote','set-url','origin',origin+'-missing');const unchecked=await publisher(root,{kind:'comics'});assert.equal(unchecked.status,'remote-unchecked');assert.equal(unchecked.remoteVerification,'unavailable');assert.ok(unchecked.reason);
 await assert.rejects(publisher(root,{kind:'comics',fetch:true}),/could not be verified/);
 await assert.rejects(publisher(root,{kind:'comics',ffOnly:true,confirmIdle:true}),/could not be verified/);
});

test('missing origin preserves legacy local create compatibility but does not allow ff-only',async t=>{
 const {root}=await fixture(t,{remote:false});
 assert.equal((await publisher(root,{kind:'catalog'})).status,'absent');const made=await publisher(root,{kind:'catalog',create:true});assert.equal(made.status,'ready');assert.equal(made.remoteVerification,'not-configured');assert.ok(made.reason);
 await assert.rejects(publisher(root,{kind:'catalog',ffOnly:true,confirmIdle:true}),/not configured/);
 await assert.rejects(publisher(root,{kind:'catalog',create:true,ffOnly:true,confirmIdle:true}),/separately/);
});

test('publisher refuses creating or fetching in an independent temporary clone before changing refs',async t=>{
 const {directory,root,first,advance}=await fixture(t),workspaceOptions={tempRoots:[directory],env:{}};
 for(const options of [{create:true},{fetch:true}])await assert.rejects(publisher(root,{kind:'comics',workspaceOptions,...options}),error=>error.code==='TEMPORARY_WORKSPACE');
 assert.equal((await publisher(root,{kind:'comics'})).status,'absent');
 const made=await publisher(root,{kind:'comics',create:true});await advance();
 await assert.rejects(publisher(root,{kind:'comics',fetch:true,workspaceOptions}),error=>error.code==='TEMPORARY_WORKSPACE');
 assert.equal(git(root,'rev-parse','refs/remotes/origin/main'),first);assert.equal(git(made.folder,'rev-parse','HEAD'),first);
});

test('explicit fetch refuses rewritten remote history without replacing origin/main or publisher files',async t=>{
 const {root,origin,first,advance}=await fixture(t),made=await publisher(root,{kind:'comics',create:true});
 const latest=await advance();await publisher(root,{kind:'comics',fetch:true});
 // This changes only a tiny synthetic bare origin, never a real remote.
 git(origin,'update-ref','refs/heads/main',first,latest);
 await assert.rejects(publisher(root,{kind:'comics',fetch:true}),/not a fast-forward/);
 assert.equal(git(root,'rev-parse','refs/remotes/origin/main'),latest);assert.equal(git(made.folder,'rev-parse','HEAD'),first);assert.equal(await readFile(path.join(made.folder,'README.md'),'utf8'),'content');
});

test('ff-only preserves ignored local input when remote begins tracking the same path',async t=>{
 const {root,origin,first}=await fixture(t),made=await publisher(root,{kind:'comics',create:true});
 await put(made.folder,'tmp/pending.txt','unpublished local input');
 await put(root,'tmp/pending.txt','incoming tracked file');git(root,'add','-f','tmp/pending.txt');git(root,'commit','-m','track a formerly ignored path');git(origin,'fetch','--no-tags',root,'refs/heads/main:refs/heads/main');
 await publisher(root,{kind:'comics',fetch:true});
 await assert.rejects(publisher(root,{kind:'comics',ffOnly:true,confirmIdle:true}),/overwritten/);
 assert.equal(git(made.folder,'rev-parse','HEAD'),first);assert.equal(await readFile(path.join(made.folder,'tmp/pending.txt'),'utf8'),'unpublished local input');
});

test('only a completed read-only benchmark is exempt from unfinished comic work',async t=>{
 const {root}=await fixture(t,{remote:false}),kind='comics';
 const {folder}=await publisher(root,{kind,create:true});
 const dir='coordination/comics/runs/readonly/';
 const scope={manifestHash:'same-manifest',siteFingerprint:'same-site'};
 await put(folder,dir+'report.json',JSON.stringify({...scope,status:'ready',changedCatalogIds:[]}));
 await put(folder,dir+'benchmark.json',JSON.stringify({noPublication:{dryRun:true,willCommit:false}}));
 const check={...scope,checks:1,passed:1,results:[{}]};
 await put(folder,dir+'public-checks.json',JSON.stringify({...check,manifestHash:'another'}));
 assert.equal((await publisher(root,{kind})).activeWork[0].status,'ready');
 await put(folder,dir+'public-checks.json',JSON.stringify(check));
 assert.deepEqual((await publisher(root,{kind})).activeWork,[]);
 await put(folder,dir+'report.json',JSON.stringify({...scope,status:'ready',changedCatalogIds:['021']}));
 assert.equal((await publisher(root,{kind})).activeWork[0].status,'ready');
});

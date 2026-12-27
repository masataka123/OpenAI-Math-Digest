import test from 'node:test';
import assert from 'node:assert/strict';
import {mkdtemp,mkdir,readFile,writeFile,rm,realpath,access} from 'node:fs/promises';
import {createHash} from 'node:crypto';
import path from 'node:path';
import {tmpdir} from 'node:os';
import {parseReleaseArgs,cleanHead,prepareRelease,verifyRelease,verifyWorkflow,githubRepository} from './catalog-release.mjs';
import {readRun} from './storage/managed.mjs';
import {readCompletion} from './storage/completion.mjs';
import {command} from './comics/common.mjs';
import {fileURLToPath} from 'node:url';
const commit='a'.repeat(40),otherCommit='b'.repeat(40),base='https://example.github.io/OpenAI-Math-Digest/';
const catalog={id:'357',paperIds:['example-paper']};
const sha=data=>createHash('sha256').update(data).digest('hex');
const exists=async file=>{try{await access(file);return true;}catch{return false;}};
async function put(root,file,data){const target=path.join(root,file);await mkdir(path.dirname(target),{recursive:true});await writeFile(target,data);}
const goodWorkflow=()=>({id:12,name:'Build and deploy OpenAI Math Digest',path:'.github/workflows/pages.yml',head_sha:commit,event:'push',head_branch:'main',status:'completed',conclusion:'success',html_url:'https://github.com/example/repo/actions/runs/12'});
const goodJobs=()=>['build','deploy'].map(name=>({name,status:'completed',conclusion:'success'}));
async function fixture(work){
 const root=await realpath(await mkdtemp(path.join(tmpdir(),'digest-catalog-release-'))),files=new Map();
 const html='<main><a href="/OpenAI-Math-Digest/diagrams/sample.svg">diagram</a><script src="/OpenAI-Math-Digest/_astro/main.js"></script><a href="/OpenAI-Math-Digest/ja/catalog/999/">other</a></main>';
 for(const lang of ['ja','en']){
  files.set(`${lang}/catalog/357/index.html`,html);files.set(`${lang}/papers/example-paper/index.html`,html);files.set(`pdf/catalog-357-${lang}.pdf`,Buffer.from('PDF '+lang));
 }
 files.set('diagrams/sample.svg','<svg/>');files.set('_astro/main.js','console.log("built")');files.set('_astro/fonts/font.woff2','font');
 await put(root,'src/data/pdf-editions.json',JSON.stringify({'357':{ja:{sha256:sha(files.get('pdf/catalog-357-ja.pdf'))},en:{sha256:sha(files.get('pdf/catalog-357-en.pdf'))}}}));
 await put(root,'dist/retained.txt','shared build');await put(root,'tmp/runs/catalog/unrelated/dist/retained.txt','other run');
 const gitCommand=async args=>args[0]==='rev-parse'?commit:args[0]==='status'?'':args[0]==='remote'?'https://github.com/example/repo.git':assert.fail('Unexpected Git command');
 const run=async(name,args)=>{assert.equal(name,'build');const dist=args[args.indexOf('--outDir')+1];for(const [file,data] of files)await put(root,path.join(dist,file),data);return {code:0};};
 const checkLinks=async options=>{assert.match(options.root,/tmp\/runs\/catalog\/release-one\/dist$/);return {errors:[],checked:10,pages:4};};
 const prepare=options=>prepareRelease({root,catalog,id:'release-one',base,gitCommand,run,checkLinks,...options});
 const requests=[];
 const fetcher=async url=>{
  requests.push(url);if(url.includes('/actions/runs?'))return Response.json({workflow_runs:[goodWorkflow()]});
  if(url.includes('/actions/runs/12/jobs?'))return Response.json({jobs:goodJobs()});
  const file=new URL(url).pathname.slice('/OpenAI-Math-Digest/'.length);if(!files.has(file))throw Error('Unexpected public URL '+url);return new Response(files.get(file));
 };
 try{await work({root,files,gitCommand,run,prepare,fetcher,requests});}finally{await rm(root,{recursive:true,force:true});}
}
test('release arguments require explicit catalogue/run IDs and reject paths',()=>{
 assert.deepEqual(parseReleaseArgs(['prepare','--catalog','357']),{command:'prepare',catalog:'357'});
 assert.deepEqual(parseReleaseArgs(['verify','--run','release-one']),{command:'verify',id:'release-one'});
 assert.equal(parseReleaseArgs(['verify','--run','release-one','--allow-temporary']).allowTemporary,true);
 for(const args of [[],['prepare'],['prepare','--catalog','35'],['verify'],['verify','--run','../other'],['verify','--run','x','--catalog','357'],['prepare','--catalog','357','--catalog','356']])assert.throws(()=>parseReleaseArgs(args));
 assert.equal(githubRepository('git@github.com:example/repo.git'),'example/repo');assert.throws(()=>githubRepository('https://example.test/repo'));
});
test('dirty worktrees or non-full HEAD are refused before output registration',async()=>{
 await assert.rejects(cleanHead('/unused',async args=>args[0]==='rev-parse'?commit:' M src/data/site.mjs'),/clean checkout/);
 await assert.rejects(cleanHead('/unused',async()=>commit.slice(0,7)),/40-character/);
 await fixture(async({prepare,root})=>{
  await assert.rejects(prepare({gitCommand:async args=>args[0]==='rev-parse'?commit:'?? draft.md'}),/clean checkout/);
  assert.equal(await readRun({root,kind:'catalog',id:'release-one'}),null);
 });
});
test('preparation isolates output and preserves shared dist and unrelated runs',async()=>fixture(async({prepare,root})=>{
 const report=await prepare();assert.equal(report.commit,commit);assert.equal(report.status,'prepared');
 assert.equal(report.dist,'tmp/runs/catalog/release-one/dist');assert.ok(report.bytes>0);
 assert.ok(report.targets.some(target=>target.file==='_astro/fonts/font.woff2'));assert.ok(!report.targets.some(target=>target.file.includes('999')));
 const stored=await readRun({root,kind:'catalog',id:'release-one'});assert.equal(stored.status,'prepared');
 assert.equal(stored.metadata.commit,commit);assert.equal(stored.metadata.releaseSha256,sha(JSON.stringify(report.manifest)));
 assert.equal(await readFile(path.join(root,'dist/retained.txt'),'utf8'),'shared build');
 assert.equal(await readFile(path.join(root,'tmp/runs/catalog/unrelated/dist/retained.txt'),'utf8'),'other run');
 await assert.rejects(prepare(),/already registered/);
}));
test('failed build keeps partial output and diagnostics',async()=>fixture(async({prepare,root})=>{
 await assert.rejects(prepare({run:async(name,args)=>{await put(root,path.join(args.at(-1),'partial.txt'),'partial');throw Error('Build broke');}}),/Build broke/);
 const storage=await readRun({root,kind:'catalog',id:'release-one'});assert.equal(storage.status,'failed');
 assert.equal(await readFile(path.join(root,storage.dist,'partial.txt'),'utf8'),'partial');
 const report=JSON.parse(await readFile(path.join(root,'tmp/runs/catalog/release-one/release.json'),'utf8'));assert.equal(report.status,'failed');
 await assert.rejects(prepare(),/already registered/);
}));
test('public mismatch keeps output; same run retry removes only verified generated files',async()=>fixture(async({prepare,root,gitCommand,fetcher})=>{
 const report=await prepare();
 await assert.rejects(verifyRelease({root,id:report.id,gitCommand,fetcher:async url=>url.includes('api.github.com')?fetcher(url):new Response('wrong version')}),/Public verification failed/);
 assert.equal((await readRun({root,kind:'catalog',id:report.id})).status,'prepared');assert.equal(await exists(path.join(root,report.dist)),true);
 const result=await verifyRelease({root,id:report.id,gitCommand,fetcher});
 assert.equal(result.storage.status,'cleaned');assert.equal(result.storage.commit,commit);assert.equal(await exists(path.join(root,report.dist)),false);
 assert.equal(await readFile(path.join(root,'dist/retained.txt'),'utf8'),'shared build');
 assert.equal(await readFile(path.join(root,'tmp/runs/catalog/unrelated/dist/retained.txt'),'utf8'),'other run');
 assert.equal(await exists(path.join(root,'tmp/runs/catalog/release-one/public-checks.json')),true);
 const completion=await readCompletion({root,kind:'catalog',id:report.id});assert.equal(completion.phase,'cleaned');assert.equal(completion.phases.prepared.status,'prepared');assert.equal(completion.phases.cleaned.commit,commit);
 assert.equal(JSON.parse(await readFile(path.join(root,'tmp/runs/catalog/release-one/release.json'),'utf8')).storage.status,'prepared');
}));
test('the catalogue release entry point refuses temporary preparation before output registration',async()=>fixture(async({root})=>{
 const script=fileURLToPath(new URL('./catalog-release.mjs',import.meta.url));
 await assert.rejects(command(process.execPath,[script,'prepare','--catalog','357'],{root,env:{CI:'',GITHUB_ACTIONS:''}}),/refused in temporary workspace/);
 assert.equal(await readRun({root,kind:'catalog',id:'release-one'}),null);
}));
test('published flags are insufficient: cleaned runs recheck Actions and live site',async()=>fixture(async({prepare,root,gitCommand,fetcher,requests})=>{
 const report=await prepare();await verifyRelease({root,id:report.id,gitCommand,fetcher});const count=requests.length;
 await assert.rejects(verifyRelease({root,id:report.id,gitCommand,fetcher:async url=>url.includes('/actions/runs?')?Response.json({workflow_runs:[]}):fetcher(url)}),/no successful Pages workflow/);
 await verifyRelease({root,id:report.id,gitCommand,fetcher});
 assert.ok(requests.length>count+report.targets.length);assert.equal((await readRun({root,kind:'catalog',id:report.id})).status,'cleaned');
}));
test('verification rejects a changed HEAD or manifest before contacting the site',async()=>fixture(async({prepare,root,gitCommand,fetcher,requests})=>{
 const report=await prepare();
 await assert.rejects(verifyRelease({root,id:report.id,gitCommand:async args=>args[0]==='rev-parse'?otherCommit:gitCommand(args),fetcher}),/HEAD differs/);
 assert.equal(requests.length,0);report.base='https://wrong.example/';report.manifest.base=report.base;
 await put(root,'tmp/runs/catalog/release-one/release.json',JSON.stringify(report));
 await assert.rejects(verifyRelease({root,id:report.id,gitCommand,fetcher}),/sealed storage record/);assert.equal(requests.length,0);assert.equal(await exists(path.join(root,report.dist)),true);
}));
test('Actions proof requires exact SHA, push/main, selected workflow and successful jobs',async()=>{
 for(const change of [{head_sha:otherCommit},{event:'pull_request'},{head_branch:'other'},{path:'.github/workflows/other.yml'},{name:'Other workflow'},{status:'in_progress',conclusion:null},{conclusion:'failure'}]){
  await assert.rejects(verifyWorkflow({repository:'example/repo',commit,fetcher:async()=>Response.json({workflow_runs:[{...goodWorkflow(),...change}]})}),/no successful Pages workflow/);
 }
 await assert.rejects(verifyWorkflow({repository:'example/repo',commit,fetcher:async url=>url.includes('/jobs?')?Response.json({jobs:[goodJobs()[0]]}):Response.json({workflow_runs:[goodWorkflow()]})}),/successful build and deploy jobs/);
});

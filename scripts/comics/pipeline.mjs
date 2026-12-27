import {readFile,readdir} from 'node:fs/promises';
import path from 'node:path';
import {pathToFileURL} from 'node:url';
import {fromHtml} from 'hast-util-from-html';
import {comicCredit} from '../../src/data/comic-reading.mjs';
import {checkLinks} from '../check-links.mjs';
import {checkPdfs} from './pdf-check.mjs';
import {planEdition,lastEdition} from './editions.mjs';
import {catalogIndex} from './catalog-index.mjs';
import {hash,readJSON,writeJSON,exists,atomic,inside,relative,runtime,command,git,withLock,fingerprint,directoryHash} from './common.mjs';
import {beginComicStorage,assertEmptyComicStorage,sealComicStorage,failComicStorage,comicStorageSummary} from './storage.mjs';
import {formatBytes} from '../storage/usage.mjs';
import {authorNotes} from './handoff.mjs';
import {previewStatus} from './preview.mjs';

export function runDirectory(root,name){
 if(!name)throw Error('Specify --run NAME (or the saved run directory).');
 return inside(root,name.includes('/')||path.isAbsolute(name)?name:'coordination/comics/runs/'+name);
}
export function comicDirectory(id,lang){
 return `catalog-${id}${lang==='en'?'-en':''}`;
}

// The first English release can carry the reviewed comics templates and tooling.
export function isComicSupportFile(file){
 return /^(src\/(components\/Comics?(?:Home|Field|Page|Viewer)\.astro|layouts\/ComicsLayout\.astro|styles\/comics\.css|data\/comics\.mjs|pages\/comics\/(?:en\/)?(?:index\.astro|\[\.\.\.index\]\.astro|(?:fields|catalog)\/\[id\]\.astro))|scripts\/(?:comics-pipeline\.test\.mjs|comics\/(?:intake\.py|test_intake\.py|pipeline\.mjs|run\.mjs|release\.mjs|browser-review\.mjs|README\.md)))$/.test(file);
}

export function validateManifest(manifest,index,bibliography){
 if(manifest.version!==1||manifest.sourceCommit!==index.sourceCommit)throw Error('Manifest/source version mismatch');
 if(!['ja','en'].includes(manifest.lang??'ja'))throw Error('Unknown comics language');
 if(manifest.siteFiles&&(manifest.lang!=='en'||!Array.isArray(manifest.siteFiles)||manifest.siteFiles.some(file=>!isComicSupportFile(file))))throw Error('Invalid comics template or tooling path');
 if(!manifest.catalogs?.length)throw Error('Empty manifest');const ids=new Set();
 for(const entry of manifest.catalogs){
  const cat=index.catalogs.find(c=>c.id===entry.catalogId);if(!cat||ids.has(entry.catalogId))throw Error('Unknown/duplicate catalogue: '+entry.catalogId);ids.add(entry.catalogId);
  if(!entry.title?.ja?.trim()||!entry.title?.en?.trim()||entry.title.en.includes('\\'))throw Error('Confirm Japanese/English title: '+entry.catalogId);
  if(!entry.scope?.trim()||!entry.targetSourcePaths?.length)throw Error('Record the visible scope and target manuscripts: '+entry.catalogId);
  const sourceCatalog=manifest.lang==='en'?bibliography?.catalogs.find(c=>c.id===entry.catalogId):cat;
  if(!sourceCatalog||entry.targetSourcePaths.some(p=>!sourceCatalog.manuscripts.some(m=>m.path===p)))throw Error('Unknown target manuscript: '+entry.catalogId);
  if(!/^v[1-9]\d*$/.test(entry.edition??'v1'))throw Error('Invalid image edition');
  if(!entry.pages?.length||entry.pages.some(p=>!p.input?.file||!/^([a-f0-9]{64})$/.test(p.sha256)||!(p.width>0&&p.height>0)))throw Error('Invalid input pages: '+entry.catalogId);
  if(entry.supplement&&(manifest.lang==='en'||entry.supplement.status!=='approved'||!entry.supplement.author?.trim()||!entry.supplement.text?.trim()||!/^\d{4}-\d{2}-\d{2}$/.test(entry.supplement.receivedOn??'')))throw Error('Invalid author-provided supplement: '+entry.catalogId);
 }
}
export async function plan(root,{run,inputs=[],catalogs=[],edition,prepend=false,source,lang='ja'}){
 const directory=runDirectory(root,run);if(await exists(path.join(directory,'manifest.json')))throw Error('Run already exists; resume it instead of replacing its manifest.');
 // Match the verified edition used by the site's field navigation.
 if(!source&&await exists(path.join(root,'src/data/catalog-subjects.json'))){
  const {sourceCommit}=await readJSON(path.join(root,'src/data/catalog-subjects.json'));
  for(const date of (await readdir(path.join(root,'coordination/comics/source'))).filter(f=>/^\d{8}$/.test(f)).sort().reverse()){
   const dir='coordination/comics/source/'+date,file=path.join(root,dir,'PROVENANCE.json');
   if(await exists(file)&&(await readJSON(file)).sourceCommit===sourceCommit){source=dir;break;}
  }
 }
 const env=await runtime(root),index=await catalogIndex(root,source),entries=await readJSON(path.join(root,'src/data/comics.json')),metadata=await readJSON(path.join(root,'src/data/comic-catalogs.json'));
 if(metadata.sourceCommit!==index.sourceCommit&&!source)throw Error('Comic metadata uses a different source commit');
 let inventory=[];
 if(lang==='en'&&(prepend||!inputs.length||catalogs.length))throw Error('An English batch requires supplied English images');
 if(prepend&&(!inputs.length||catalogs.length))throw Error('--prepend requires supplied images for existing comics');
 if(inputs.length){await command(env.python,['scripts/comics/intake.py','inventory','--lang',lang,'--output',path.join(directory,'intake.json'),...(prepend?['--renumber']:[]),...inputs.flatMap(p=>['--input',path.resolve(p)])],{root});inventory=await readJSON(path.join(directory,'intake.json'));}
 if(catalogs.length){if(inputs.length)throw Error('Use inputs or existing catalogue numbers, not both.');for(const n of catalogs){const e=entries.find(e=>e.catalogId===n);if(!e)throw Error('No registered comic: '+n);for(const [i,p] of e.pages.entries()){
   // Existing IMAGE_BUILD records preserve the source for every selected page.
   const first=i===0?e.original:e.originalPages?.[i];if(!first)throw Error('Missing original-page record for '+n+'/'+(i+1));
   inventory.push({catalogId:n,page:i+1,label:p.label,reading:p.reading,input:{file:path.join(root,first.path)},sha256:first.sha256,width:p.width,height:p.height});
  }}}
 if(!inventory.length)throw Error('Supply --input PNG/DIRECTORY/ZIP or --catalogs NNN,NNN');
 const normal=await import(pathToFileURL(path.join(root,'src/data/site.mjs')).href);
 const manifest={version:1,createdAt:new Date().toISOString(),sourceCommit:index.sourceCommit,...(lang==='en'?{lang}:{}),...(source?{sourceDirectory:relative(root,inside(root,source))}:{}),catalogs:[]};
 for(const n of [...new Set(inventory.map(e=>e.catalogId))].sort()){
  const cat=index.catalogs.find(e=>e.id===n);if(!cat)throw Error('Unknown official number: '+n);
  const old=entries.find(e=>e.catalogId===n),known=metadata.catalogs.find(e=>e.id===n),normalCat=normal.catalogs.find(c=>c.id===n);
  if(lang==='en'&&(!old||!known))throw Error('Register the existing bibliography and Japanese comic first: '+n);
  const current=lang==='en'?old.english:old;
  const incoming=inventory.filter(e=>e.catalogId===n).sort((a,b)=>a.page-b.page);
  const planned=planEdition(root,current,incoming,{lang,edition,prepend});
  const field=normal.fields.find(f=>f.officialIds.includes(n));
  if(!field||cat.subject&&cat.subject.name!==field.title.en)throw Error('Official field and site navigation disagree: '+n);
  manifest.catalogs.push({catalogId:n,...planned,field:{name:field.title.ja,official:field.title.en,page:cat.subject?.page??field.page},
   title:known?.title??{ja:normalCat?.title.ja??null,en:cat.titleNeedsReview?null:cat.title.en},targetSourcePaths:old?.targetSourcePaths??(cat.manuscripts.length===1?[cat.manuscripts[0].path]:[])});
 }
 await writeJSON(path.join(directory,'manifest.json'),manifest);await writeJSON(path.join(directory,'runtime.json'),env);
 await atomic(path.join(directory,'HANDOFF.md'),`# 漫画掲載の受付\n\n対象: ${manifest.catalogs.map(e=>e.catalogId).join('・')}\n\n画像の確認には npm run comics:preview -- --run ${JSON.stringify(relative(root,directory))} を使い、原本を複製しません。\n\nmanifest.json の題名・対象論文・scopeと各画像の reading（対象読者、日付の根拠、制作モデルまたは推定区分）を確認し、準備を実行してください。補足文は自動生成しません。\n\n再開: ${env.node} scripts/comics/run.mjs prepare --run ${JSON.stringify(relative(root,directory))}\n`);
 return {directory,manifest,indexCacheReused:index.cacheReused};
}

export function registration(oldEntries,oldMetadata,manifest,index,images,reviewRecord='coordination/comics/README.md'){
 const entries=structuredClone(oldEntries),metadata=structuredClone(oldMetadata),changed=[];
 const english=manifest.lang==='en';
 for(const entry of manifest.catalogs){
  const existing=entries.find(e=>e.catalogId===entry.catalogId),official=index.catalogs.find(e=>e.id===entry.catalogId),edition=entry.edition??'v1';
  const known=metadata.catalogs.find(c=>c.id===entry.catalogId);if(known&&JSON.stringify(known.title)!==JSON.stringify(entry.title))throw Error('Existing title differs; make a separate explicit metadata edit.');
  if(english&&(!existing||!known||JSON.stringify(existing.targetSourcePaths)!==JSON.stringify(entry.targetSourcePaths)))throw Error('English comics must use the existing target manuscripts: '+entry.catalogId);
  if(!known)metadata.catalogs.push({id:entry.catalogId,title:entry.title,manuscripts:official.manuscripts,...(index.sourceCommit!==metadata.sourceCommit?{sourceCommit:index.sourceCommit,sourceDate:index.sourceDate,...(official.subject?{subject:structuredClone(official.subject)}:{})}:{})});
  const current=english?existing.english:existing;
  const pages=entry.pages.map((p,i)=>{const row=images.find(r=>r.catalogId===entry.catalogId&&r.page===i+1);if(!row)throw Error('Missing image result');const png=row.images.find(a=>a.path.endsWith('.png')&&a.path.startsWith('public/')),webp=row.images.find(a=>a.path.endsWith('.webp'));if(!png||png.dimensions[0]!==p.width||png.dimensions[1]!==p.height)throw Error('Input image dimensions changed');
   if(p.reuse&&!current?.pages.some(old=>old.png===p.reuse.png&&old.webp===p.reuse.webp))throw Error('Reused image is not a registered page');
   const alt=english?`${p.label?p.label+' edition of ':''}Catalog ${entry.catalogId}: ${entry.title.en}, an English comic.`:`カタログ${entry.catalogId}「${entry.title.ja}」を紹介する日本語の漫画`;
   // A changed label or a re-import must not redate a retained original.
   const before=current?.pages.find(old=>old.png===png.path.slice(7));
   const reading=before?.reading??p.reading;
   try { comicCredit(reading,manifest.lang??'ja'); }
   catch(error) { throw Error(entry.catalogId+' / page '+(i+1)+' reading: '+error.message); }
   return {id:`page-${String(i+1).padStart(3,'0')}`,width:p.width,height:p.height,...(webp?{webp:webp.path.slice(7)}:{}),png:png.path.slice(7),...(p.label?{label:p.label}:{}),alt:p.reuse?.alt??(current?.pages[i]?.label===p.label?current?.pages[i]?.alt:null)??alt,reading};});
  const originals=images.filter(r=>r.catalogId===entry.catalogId).sort((a,b)=>a.page-b.page).map(r=>({path:r.images[0].path,sha256:r.images[0].sha256}));
  if(english){
   const previousOriginals=current?.originalPages??(current?[current.original]:[]);
   const sameImages=JSON.stringify(previousOriginals)===JSON.stringify(originals)&&
    JSON.stringify(current?.pages.map(p=>[p.png,p.webp]))===JSON.stringify(pages.map(p=>[p.png,p.webp]));
   const previous=lastEdition(current);
   if(current&&!sameImages&&Number(edition.slice(1))<=previous)throw Error('Changed English images need a new edition: '+entry.catalogId);
   const variant={
    status:'published',scope:entry.scope,
    verificationNote:current?.verificationNote??'This AI-generated comic introduces claims made in the manuscripts. Consult the original papers for the precise statements and proofs.',
    original:originals[0],...(originals.length>1?{originalPages:originals}:{}),pages,
   };
   if(JSON.stringify(current)!==JSON.stringify(variant)){existing.english=variant;changed.push(entry.catalogId);}
   continue;
  }
  if(existing){
   if(existing.original.sha256===originals[0].sha256&&JSON.stringify(existing.pages)===JSON.stringify(pages)){
    if(existing.scope!==entry.scope||JSON.stringify(existing.targetSourcePaths)!==JSON.stringify(entry.targetSourcePaths))throw Error('Existing scope differs; edit it explicitly outside an image-only replay.');
    if(entry.supplement&&JSON.stringify(existing.supplement)!==JSON.stringify(entry.supplement)){existing.supplement=structuredClone(entry.supplement);existing.updatedOn=entry.supplement.receivedOn;changed.push(entry.catalogId);}
    continue;
   }
   const previous=lastEdition(existing);if(Number(edition.slice(1))<=previous)throw Error('Changed images need a new edition; existing images are never overwritten.');
   existing.review={status:'publication-checks-only',record:reviewRecord,imageSha256:originals[0].sha256,requestedModel:'gpt-6.1-sol',requestedReasoningEffort:'xhigh'};
   Object.assign(existing,{original:originals[0],originalPages:originals,pages,scope:entry.scope,targetSourcePaths:entry.targetSourcePaths,updatedOn:entry.supplement?.receivedOn??new Date().toISOString().slice(0,10),...(entry.supplement?{supplement:structuredClone(entry.supplement)}:{})});changed.push(entry.catalogId);
  }else{
   entries.push({id:'catalog-'+entry.catalogId,catalogId:entry.catalogId,status:'published',imageLanguage:'ja',updatedOn:entry.supplement?.receivedOn??new Date().toISOString().slice(0,10),targetSourcePaths:entry.targetSourcePaths,scope:entry.scope,verificationNote:'原稿の主張を紹介するAI生成の漫画です。証明全体の独立検証は行っていません。正確な仮定・結論・出典は原論文でご確認ください。',original:originals[0],...(originals.length>1?{originalPages:originals}:{}),pages,supplement:entry.supplement?structuredClone(entry.supplement):{status:'awaiting-author',author:'岩井雅崇',text:null,receivedOn:null},review:{status:'publication-checks-only',record:reviewRecord,imageSha256:originals[0].sha256,requestedModel:'gpt-6.1-sol',requestedReasoningEffort:'xhigh'},scopeRecord:{basis:'supplied-image-topic-reading',status:'topics-recorded-not-proof-verified',sourceCommit:index.sourceCommit}});changed.push(entry.catalogId);
  }
 }
 return {entries,metadata,changed};
}

function nodes(n,p){return [...(p(n)?[n]:[]),...(n.children??[]).flatMap(c=>nodes(c,p))];}
// Verify the rendered caption, including the marker for estimated values.
export function checkComicCredits(tree,pages,lang){
 const figures=nodes(tree,n=>n.tagName==='figure'&&n.properties.className?.includes('comic-page'));
 if(figures.length!==pages.length)throw Error('Comic figure count differs');
 const textOf=node=>nodes(node,n=>n.type==='text').map(n=>n.value).join('').trim();
 for(const [i,figure] of figures.entries()){
  const {reading}=pages[i];
  const {date,dateText,modelText}=comicCredit(reading,lang);
  const caption=figure.children.find(n=>n.tagName==='figcaption');
  const credit=caption&&nodes(caption,n=>n.properties?.className?.includes('comic-credit'))[0];
  const time=credit?.children.find(n=>n.tagName==='time');
  const model=credit?.children.find(n=>n.tagName==='span');
  if(figure.properties.dataAudience!==reading.audience || time?.properties.dateTime!==date ||
    textOf(time)!==dateText || !model || textOf(model)!==modelText)
   throw Error('Missing or incorrect comic credit: '+pages[i].png);
 }
}

export async function inspectBuilt(root,directory,dist){
 const manifest=await readJSON(path.join(directory,'manifest.json'));
 const site=await import(pathToFileURL(path.join(root,'src/data/comics.mjs')).href+'?run='+Date.now());
 const english=manifest.lang==='en';
 const home=english?'comics/en/':'comics/';
 const comics=english?site.englishComicsForBuild:site.comics;
 const activeFields=english?site.activeEnglishComicFields:site.activeComicFields;
 const language=english?{lang:'en'}:{};
 const targets=comics.filter(e=>manifest.catalogs.some(c=>c.catalogId===e.catalogId));
 if(targets.length!==manifest.catalogs.length)throw Error('Missing catalog in the built edition');
 if(english)targets.sort((a,b)=>a.catalogId.localeCompare(b.catalogId));
 const fields=activeFields.filter(f=>f.comics.some(c=>targets.some(t=>t.catalogId===c.catalogId)));
 const routes=[
  ...(english?[{route:'comics/',kind:'entry',link:home}]:[]),
  {route:home,kind:'home',count:comics.length,fields:activeFields.length,...language},
  ...fields.map(f=>({route:`${home}fields/${f.id}/`,kind:'field',ids:f.comics.map(c=>c.catalogId),...language})),
  ...targets.map(e=>({route:`${home}catalog/${e.catalogId}/`,kind:'catalog',catalogId:e.catalogId,pages:e.pages,supplement:e.supplement,targetUrls:e.targetPapers.map(p=>p.sourceUrl),...language})),
 ];
 const htmlHashes={},publicAssets={},checks=[];
 for(const route of routes){const file=inside(dist,route.route+'index.html'),raw=await readFile(file,'utf8'),tree=fromHtml(raw);htmlHashes[route.route]=hash(raw);const links=nodes(tree,n=>n.type==='element'&&n.tagName==='a').map(n=>n.properties.href);const issues=[];
  if(route.kind==='catalog'){
   checkComicCredits(tree,route.pages,route.lang??'ja');
   if(route.targetUrls.some(url=>!links.includes(url)))issues.push('Missing target source');
   const text=nodes(tree,n=>n.type==='text').map(n=>n.value).join('');
   if(route.supplement.status==='approved'){for(const p of route.supplement.text?.split('\n\n')??[])if(!text.includes(p))issues.push('Author text differs');}
   else if(english){if(raw.includes('id="iwai-notes"'))issues.push('Unexpected author supplement');}
   else if(!raw.includes('comic-pending'))issues.push('Missing author-pending status');
   for(const page of route.pages)for(const asset of [page.png,page.webp].filter(Boolean)){
    if(!await exists(inside(dist,asset)))issues.push('Missing image: '+asset);
    else if(!publicAssets[asset]){const data=await readFile(inside(dist,asset));publicAssets[asset]={sha256:hash(data),bytes:data.length};}
   }
  }else if(route.kind==='home'){
   for(const id of ['about-comics-heading','comic-credits-heading']){
    if(!nodes(tree,n=>n.tagName==='h2'&&n.properties.id===id).length)issues.push('Missing h2: '+id);
   }
  }else if(route.kind==='field'){const actual=nodes(tree,n=>n.type==='element'&&n.properties.dataComicCatalog).map(n=>n.properties.dataComicCatalog);if(JSON.stringify(actual)!==JSON.stringify(route.ids))issues.push('Field order differs');}
  else if(route.kind==='entry'&&!links.includes('/OpenAI-Math-Digest/'+route.link))issues.push('Missing English comics entry');
  if(issues.length)throw Error(route.route+': '+issues.join(', '));checks.push({route:route.route,ok:true});
 }
 return {routes,htmlHashes,publicAssets,checks};
}

async function saveReport(directory,report){
 report.updatedAt=new Date().toISOString();await writeJSON(path.join(directory,'report.json'),report);
 const steps=Object.entries(report.steps??{}).map(([name,s])=>`| ${name} | ${s.reused?'reused':s.result?.cacheHit?'cached':s.status} | ${s.durationMs??0} ms |`).join('\n');
 const storage=report.storage,usageRow=(label,value)=>`| ${label} | ${formatBytes(value?.projectBytes)} | ${formatBytes(value?.tmpBytes)} | ${formatBytes(value?.freeBytes)} |`;
 const capacity=storage?`\n## 容量の準備時記録\n\n| 計測時点 | 作業場所全体 | tmp | ディスク空き |\n|---|---:|---:|---:|\n${usageRow('開始前',storage.before)}\n${usageRow('生成後',storage.prepared)}\n\n${(storage.warnings??[]).map(w=>'- '+w+'\n').join('')}\nこのreport.storageは公開記録に含める準備時の値です。整理後の最終値は通常リポジトリの非公開領域 .digest-private/storage/comics/${storage.id}.json に別保存し、statusで表示します。未公開・中断・管理外の出力と検査記録は保持します。\n`:'';
 const command=report.status==='published'||report.release?.commit?'status':
  report.status==='awaiting-review'?'serve':report.status==='ready'?'status':'prepare';
 const testMode=report.steps?.tests?.result?.workspaceTests;
 const detail=testMode?'Git作業場所のテストは'+(testMode==='reused'?'前回の合格記録を再利用しました。':'今回実行しました。')+'その他のテストは今回実行しました。\n\n':'';
 const notes=report.routes&&['ready','awaiting-review'].includes(report.status)?authorNotes(report).message+'\n\n':'';
 await atomic(path.join(directory,'HANDOFF.md'),`# 漫画掲載の実行記録\n\n状態: ${report.status}\n\n対象: ${report.catalogIds.join('・')}\n\n| 工程 | 状態 | 実行時間 |\n|---|---|---|\n${steps}\n\n実測は各機械処理の時間です。対象範囲の判断・目視・AIの操作間隔は含みません。\n${detail}${notes}${capacity}\n次: ${report.next??'report.json を確認'}\n\n${command==='status'?'状態確認':'再開'}: ${report.runtime?.node??'node'} scripts/comics/run.mjs ${command} --run ${JSON.stringify(report.run)}\n\n${report.error?'失敗: '+report.error+'\n':''}`);
}
export async function prepare(root,{run}){return withLock(root,async()=>{
 const invocationStarted=new Date().toISOString(),invocationClock=performance.now();
 const directory=runDirectory(root,run),manifestFile=path.join(directory,'manifest.json'),manifest=await readJSON(manifestFile),index=await catalogIndex(root,manifest.sourceDirectory);
 const bibliography=await readJSON(path.join(root,'src/data/comic-catalogs.json'));
 validateManifest(manifest,index,bibliography);
 const existing=await exists(path.join(directory,'report.json'));
 const report=existing?await readJSON(path.join(directory,'report.json')):{version:1,createdAt:new Date().toISOString(),run:relative(root,directory),catalogIds:manifest.catalogs.map(e=>e.catalogId),steps:{}};
 if(report.release?.commit)throw Error('This run already has a publication commit; resume publish or use verify. Use a new run for new changes.');
 const env=await runtime(root),signature=hash(await readFile(manifestFile));
 if(report.manifestHash&&report.manifestHash!==signature)throw Error('Manifest changed after preparation. Use a new run to preserve its previous evidence.');
 const preview=await previewStatus(root,directory);
 if(preview?.status==='prepared')report.previewId=preview.id;
 const storage=await beginComicStorage(root,directory,report,{existing});
 if(storage&&['published','cleaned'].includes(storage.status))throw Error('This managed run is already published. Use a new run for new changes.');
 if(storage){report.dist=storage.dist;report.storage=comicStorageSummary(storage);}
 Object.assign(report,{manifestHash:signature,sourceFingerprint:index.sourceFingerprint,runtime:env,status:'preparing',error:null});
 // Serialize report writes while independent checks run in parallel. Drain
 // all active jobs before releasing the workspace lock on failure.
 let pending=Promise.resolve();
 const flush=()=>pending=pending.then(()=>saveReport(directory,report));
 async function together(jobs){
  const results=await Promise.allSettled(jobs);
  const failure=results.find(r=>r.status==='rejected');
  if(failure)throw failure.reason;
 }
 async function step(name,key,work,artifacts=[],always=false){const previous=report.steps[name];if(!always&&previous?.status==='passed'&&previous.key===key&&(await Promise.all(artifacts.map(exists))).every(Boolean)){previous.reused=true;return previous.result;}
  const start=performance.now();report.steps[name]={status:'running',key,startedAt:new Date().toISOString()};await flush();
  try{const result=await work();report.steps[name]={...report.steps[name],status:'passed',durationMs:Math.round(performance.now()-start),result,reused:false};await flush();return result;}catch(error){report.steps[name]={...report.steps[name],status:'failed',durationMs:Math.round(performance.now()-start),error:error.message};throw error;}}
 try{
  const currentEntries=await readJSON(path.join(root,'src/data/comics.json')),currentMeta=await readJSON(path.join(root,'src/data/comic-catalogs.json'));
  if(currentMeta.sourceCommit!==index.sourceCommit&&!manifest.sourceDirectory)throw Error('Registry/source commit mismatch');
  report.changedCatalogIds=[...new Set([...(report.changedCatalogIds??[]),...(report.steps.registration?.result?.changed??[])])];
  const owned=file=>['src/data/comics.json','src/data/comic-catalogs.json'].includes(file)||manifest.catalogs.some(c=>file.startsWith(`public/images/comics/${comicDirectory(c.catalogId,manifest.lang)}/`));
  const protectedBefore=await fingerprint(root,{exclude:owned});
  if(!await exists(path.join(directory,'baseline.json')))await writeJSON(path.join(directory,'baseline.json'),{entries:currentEntries,metadata:currentMeta,head:await git(root,['rev-parse','HEAD'])});
  const imagesFile=path.join(directory,'images.json');
  // Decode and verify selected images each invocation; verified outputs are never re-encoded.
  const images=await step('images',signature+':'+Date.now(),async()=>{await command(env.python,['scripts/comics/intake.py','prepare','--root',root,'--manifest',manifestFile,'--output',imagesFile],{root,log:path.join(directory,'images.log')});return await readJSON(imagesFile);});
  await step('registration',signature+':'+hash(JSON.stringify([currentEntries,currentMeta])),async()=>{
   const editorial=path.join(directory,'EDITORIAL.md');
   const result=registration(currentEntries,currentMeta,manifest,index,images,relative(root,await exists(editorial)?editorial:path.join(directory,'HANDOFF.md')));
   if(result.changed.length||JSON.stringify(currentMeta)!==JSON.stringify(result.metadata)){const comicsFile=path.join(root,'src/data/comics.json'),metadataFile=path.join(root,'src/data/comic-catalogs.json');const raw=await readFile(comicsFile,'utf8');if(hash(JSON.stringify(await readJSON(comicsFile)))!==hash(JSON.stringify(currentEntries))||hash(JSON.stringify(await readJSON(metadataFile)))!==hash(JSON.stringify(currentMeta)))throw Error('Concurrent registry change');
    // Appends retain the exact bytes of every pre-existing author paragraph.
    if(result.entries.length>currentEntries.length&&result.changed.every(id=>!currentEntries.some(e=>e.catalogId===id))){const addition=JSON.stringify(result.entries.slice(currentEntries.length),null,2);await atomic(comicsFile,raw.trimEnd().slice(0,-1).trimEnd()+(currentEntries.length?',':'')+addition.slice(1)+'\n');}
    else if(result.changed.length)await writeJSON(comicsFile,result.entries);
    if(JSON.stringify(currentMeta)!==JSON.stringify(result.metadata))await writeJSON(metadataFile,result.metadata);
   }return {changed:result.changed};
  });
  const signatureSite=await fingerprint(root),dist=storage?inside(root,storage.dist):path.join(root,'tmp/comics-pipeline',path.basename(directory),'dist');
  if(!storage&&report.dist&&report.dist!==relative(root,dist))throw Error('Unregistered build path differs. Preserve it and prepare a new run.');
  if(storage&&report.steps.build?.result?.outputHash){
   if(report.steps.build.key!==signatureSite)throw Error('Managed build inputs changed. Use a new run to preserve the previous build.');
   if(!await exists(dist)||await directoryHash(dist)!==report.steps.build.result.outputHash)throw Error('Managed build changed or is missing. Preserve this run and use a new run.');
  }
  report.siteFingerprint=signatureSite;report.dist=relative(root,dist);
  await together([
   step('tests',signatureSite,async()=>{
    const {output}=await command(env.node,['scripts/preparation-tests.mjs'],{root,log:path.join(directory,'tests.log')});
    const summary=JSON.parse(output.trimEnd().split('\n').at(-1).replace(/^Digest tests /,''));
    return {log:'tests.log',...summary};
   },[],true),
   step('image-tests',signatureSite,async()=>{await command(env.python,['-m','unittest','discover','-s','scripts/comics','-p','test_*.py'],{root,log:path.join(directory,'image-tests.log')});return {log:'image-tests.log'};},[path.join(directory,'image-tests.log')],true),
   step('citations',signatureSite,async()=>{await command(env.node,['scripts/sync-citations.mjs','--check'],{root,log:path.join(directory,'citations.log')});return {log:'citations.log'};},[path.join(directory,'citations.log')],true),
  ]);
  const buildKey=signatureSite;
  if(!storage&&report.steps.build?.result?.outputHash&&await exists(dist)&&await directoryHash(dist)!==report.steps.build.result.outputHash)throw Error('Unregistered build changed. Preserve it and prepare a new run.');
  await step('build',buildKey,async()=>{await assertEmptyComicStorage(root,directory,report);await command(env.node,['node_modules/astro/astro.js','build','--outDir',dist],{root,log:path.join(directory,'build.log')});return {dist:report.dist,outputHash:await directoryHash(dist)};},[path.join(dist,'comics/index.html')]);
  const outputKey=signatureSite+':'+report.steps.build.result.outputHash;
  await together([
   step('links',outputKey,async()=>{const result=await checkLinks({root:dist});await writeJSON(path.join(directory,'links.json'),result);if(result.errors.length)throw Error(result.errors.slice(0,5).join('\n'));return {pages:result.pages,checked:result.checked};},[path.join(directory,'links.json')],true),
   step('pdf',outputKey+':'+invocationStarted,()=>checkPdfs(root,dist,env.node,path.join(directory,'pdf.log')),[path.join(directory,'pdf.log')])
  ]);
  const built=await inspectBuilt(root,directory,dist);Object.assign(report,built);
  report.fields=built.routes.filter(r=>r.kind==='field').map(r=>({route:r.route,ids:r.ids.filter(id=>report.catalogIds.includes(id))}));
  report.imageCounts={total:images.length,reused:images.filter(img=>img.publishedAssetsReused).length};
  report.pdfCacheHit=report.steps.pdf.result.cacheHit===true;
  const baseline=await readJSON(path.join(directory,'baseline.json')),nowEntries=await readJSON(path.join(root,'src/data/comics.json')),nowMeta=await readJSON(path.join(root,'src/data/comic-catalogs.json'));
  report.changedCatalogIds=[...new Set([...(report.changedCatalogIds??[]),...report.steps.registration.result.changed])];
  const changed=report.changedCatalogIds;
  report.managedFiles=[...new Set(images.flatMap(r=>r.images.map(i=>i.path)))];
  for(const entry of manifest.catalogs)for(let i=0;i<entry.pages.length;i++){
   if(entry.pages[i].reuse)continue;
   const edition=entry.edition??'v1',name=i===0&&edition==='v1'?'IMAGE_BUILD.json':`IMAGE_BUILD-${edition}-page-${String(i+1).padStart(3,'0')}.json`;
   report.managedFiles.push(`coordination/comics/${comicDirectory(entry.catalogId,manifest.lang)}/${name}`);
  }
  if(manifest.lang==='en'){
   const japanese=items=>items.map(({english,...item})=>item);
   if(JSON.stringify(japanese(baseline.entries))!==JSON.stringify(japanese(nowEntries)))throw Error('Japanese comic registry changed during English preparation');
  }
  if(baseline.entries.some(e=>!changed.includes(e.catalogId)&&JSON.stringify(e)!==JSON.stringify(nowEntries.find(n=>n.catalogId===e.catalogId))))throw Error('Unrelated comic/author supplement changed');
  if(baseline.metadata.catalogs.some(c=>JSON.stringify(c)!==JSON.stringify(nowMeta.catalogs.find(n=>n.id===c.id))))throw Error('Existing bibliography changed');
  const finalSite=await fingerprint(root,{exclude:owned,includeFull:true});
  if(finalSite.selected!==protectedBefore)throw Error('Unrelated site files changed during preparation.');
  report.protection={unrelatedSiteFilesUnchanged:true,unrelatedComicsUnchanged:true,existingBibliographyUnchanged:true};
  if(finalSite.full!==signatureSite)throw Error('Site changed while being checked; resume for current inputs.');
  const reviewFile=path.join(directory,'review.json');let reviewed=false;if(await exists(reviewFile)){const review=await readJSON(reviewFile);reviewed=review.outputHash===report.steps.build.result.outputHash&&review.siteFingerprint===signatureSite&&review.manifestHash===signature&&review.status==='passed'&&review.manualReview?.approved===true;}
  if(storage)report.storage=comicStorageSummary(await sealComicStorage(root,directory,report));
  report.status=reviewed?'ready':'awaiting-review';report.next=reviewed?'公開指示があれば publish --authorized。既存版の確認だけなら verify。':'serveで表示し、browser-review.mjsの共通検査と目視を実施。';report.lastInvocation={startedAt:invocationStarted,finishedAt:new Date().toISOString(),durationMs:Math.round(performance.now()-invocationClock),reusedStages:Object.entries(report.steps).filter(([,s])=>s.reused).map(([n])=>n)};await saveReport(directory,report);return report;
 }catch(error){report.status='failed';report.error=error.message;report.next='原因を修正し、同じ run で prepare を再実行。入力・生成物が変わった場合は新しいrunを使う。';if(storage)try{report.storage=comicStorageSummary(await failComicStorage(root,directory,report));}catch(storageError){report.storageError=storageError.message;}await saveReport(directory,report);throw error;}
});}

export async function assertReady(root,directory){
 const report=await readJSON(path.join(directory,'report.json')),review=await readJSON(path.join(directory,'review.json'));
 if(report.sourceFingerprint){const manifest=await readJSON(path.join(directory,'manifest.json')),index=await catalogIndex(root,manifest.sourceDirectory);if(index.sourceFingerprint!==report.sourceFingerprint||index.sourceCommit!==manifest.sourceCommit)throw Error('Official source changed after checks');}
 if(report.siteFingerprint!==await fingerprint(root)||report.manifestHash!==hash(await readFile(path.join(directory,'manifest.json'))))throw Error('Inputs changed after checks; prepare/review again.');
 if(Object.values(report.steps).some(s=>s.status!=='passed'))throw Error('Preparation has incomplete checks');
 if(review.outputHash!==report.steps.build.result.outputHash||review.status!=='passed'||review.siteFingerprint!==report.siteFingerprint||review.manifestHash!==report.manifestHash||review.manualReview?.approved!==true)throw Error('Current browser checks and explicit visual review are required');
 for(const [route,expected] of Object.entries(report.htmlHashes))if(hash(await readFile(inside(path.join(root,report.dist),route+'index.html')))!==expected)throw Error('Built HTML changed after review');
 return report;
}
export {saveReport};

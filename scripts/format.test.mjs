import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {catalogs,papers} from '../src/data/site.mjs';
import {renderCatalogInventory,validateInventory} from '../src/lib/catalog-inventory.mjs';
import {renderDraft} from '../src/lib/render-draft.mjs';
import {findCitationRegistries} from './sync-citations.mjs';
import {loadCitations,citationMarkdown} from './lib/citations.mjs';
import {validateGuide} from './lib/article-guides.mjs';
const registry=loadCitations('drafts/catalog-063/citations.json'),guide=registry.articleGuides['generalized-mukai'];
const article=fs.readFileSync('drafts/catalog-063/generalized-mukai/article.ja.md','utf8');

test('a lettered theorem or appendix number must match its source in the main results',()=>{
 for(const number of ['A','H.1']){
  const copy=structuredClone(registry);
  const loc=copy.citations[guide.mainResults[0]].locations[0];
  loc.result=loc.result.replace('Theorem 1.1',`Theorem ${number}`);
  const draft=article.replaceAll('Theorem 1.1',`Theorem ${number}`);
  assert.doesNotThrow(()=>validateGuide(copy,guide,draft));
  assert.throws(()=>validateGuide(copy,guide,draft.replace(`### Theorem ${number}`,'### Theorem Z')),/Main-result inventory/);
 }
});

test('new and revised catalogues have official inventories and bilingual guides for every owned article',async()=>{
 for(const catalog of catalogs.filter(c=>c.id!=='034')){
  const data=JSON.parse(fs.readFileSync(`drafts/catalog-${catalog.id}/overview/presentation.json`));
  validateInventory(catalog,papers,data);
  for(const lang of ['ja','en']){
   const overview=fs.readFileSync(`drafts/catalog-${catalog.id}/overview/article.${lang}.md`,'utf8');
   assert.equal(overview.split('CATALOGINVENTORYTOKEN').length,2);
   const table=renderCatalogInventory(catalog,papers,data,lang,'/test/');
   assert.equal((table.match(/<tr id="paper-/g)||[]).length,catalog.paperIds.length);
   assert.equal((table.match(/scope="col"/g)||[]).length,4);
  }
  const registries=findCitationRegistries(catalog.id).map(file=>({file,registry:loadCitations(file)}));
  for(const p of papers.filter(p=>p.catalogId===catalog.id))for(const lang of ['ja','en']){
   const filename=path.resolve(`drafts/catalog-${catalog.id}/${p.id}/article.${lang}.md`);
   const owner=registries.find(({file,registry})=>registry.markdownFiles.some(f=>path.resolve(path.dirname(file),f)===filename));
   assert.ok(owner,`Missing registry: ${p.id}`);
   const relative=path.relative(path.dirname(owner.file),path.dirname(filename))||'.';
   const guide=owner.registry.articleGuides?.[relative];assert.ok(guide,`Missing article guide: ${p.id}`);
   const source=fs.readFileSync(filename,'utf8');validateGuide(owner.registry,guide,source);
   const {html}=await renderDraft(source,{lang,paperId:p.id,catalogId:catalog.id,base:'/',diagramSource:()=>'<svg/>'});
   const references=html.match(/<section id="diagram-sources"[\s\S]*?<\/section>/)?.[0];
   assert.ok(references);assert.ok(!/\$\$(?:KM|PA|MM|MMC|TZ|CA|DE|BCDD|ERR|OC)\$\$/.test(html),'Citation keys must not become display math');assert.equal((references.match(/<li>/g)||[]).length,guide.externalSources.length);
   assert.ok(html.indexOf('id="diagram-sources"')<html.indexOf('<figure'));
   assert.equal((html.match(/(?:証明対象|Proof target)：/g)||[]).length,guide.proofTargets.length);
   for(const anchor of Object.values(guide.statements))assert.ok(html.includes(`id="${anchor}"`),`Missing statement anchor: ${anchor}`);
   for(const coverage of guide.conclusionCoverage)assert.ok(html.includes(`id="${coverage.anchor}"`),`Missing conclusion explanation: ${coverage.anchor}`);
   const sources=html.slice(html.indexOf('<section id="sources"'));
   assert.ok(sources.includes('<ul>'));assert.ok((sources.match(/<li>/g)||[]).length>=guide.readingList.length);
  }
 }
});
test('missing roles, reference lists, reading purposes and proof targets are rejected',()=>{
 const bad=structuredClone(registry);delete bad.sources.KM.guideRole.en;
 assert.throws(()=>validateGuide(bad,guide,article),/source role/);
 assert.throws(()=>validateGuide(registry,{...guide,externalSources:guide.externalSources.filter(s=>s!=='KM')},article),/Undefined external/);
 assert.throws(()=>validateGuide(registry,guide,article.replace('<!-- reference-guide -->','')),/reference-guide/);
 assert.throws(()=>validateGuide(registry,guide,article.replace('## 3. Proposition 3.1','## 3. A method')),/Proof heading/);
 const badGuide=structuredClone(guide);delete badGuide.readingList[0].purpose.ja;
 assert.throws(()=>validateGuide(registry,badGuide,article),/reading purpose/);
});
test('one-paper inventory retains all columns and rejects incomplete rows or wrong official order',()=>{
 const catalog=catalogs.find(c=>c.id==='063'),data=JSON.parse(fs.readFileSync('drafts/catalog-063/overview/presentation.json'));
 const missing=structuredClone(data);delete missing.rows[0].role.ja;
 assert.throws(()=>validateInventory(catalog,papers,missing),/role/);
 assert.throws(()=>validateInventory(catalog,papers,{...data,rows:[]}),/official paper order/);
 assert.match(renderCatalogInventory(catalog,papers,data,'ja','/'),/原論文（GitHub）/);
});
test('internal references are unprefixed; external references carry defined keys and readable names',()=>{
 assert.ok(!citationMarkdown(registry,'main-result','ja').includes('Generalized Mukai'));
 assert.match(citationMarkdown(registry,'chain-bound','ja'),/Mukai chain bound.*BCDD/);
});

test('main-theorem proofs and the statements of proof targets cannot be omitted',()=>{
 const noMain=structuredClone(guide);noMain.mainResults=[];
 assert.throws(()=>validateGuide(registry,noMain,article),/main results/);
 const noStatement=article.replace('<!-- statement:proposition-5-3 -->','');
 assert.throws(()=>validateGuide(registry,guide,noStatement),/Statement must precede/);
 const noCoverage=structuredClone(guide);noCoverage.conclusionCoverage=[];
 assert.throws(()=>validateGuide(registry,noCoverage,article),/conclusion coverage/);
 const omitted=structuredClone(guide);omitted.mainResults=['independence'];
 assert.throws(()=>validateGuide(registry,omitted,article),/Main-result inventory/);
});

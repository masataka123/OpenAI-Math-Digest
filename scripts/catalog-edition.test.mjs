import test from 'node:test';
import assert from 'node:assert/strict';
import edition from '../src/data/catalog-subjects.json' with {type:'json'};
import {fields,officialOverview,overviewEdition} from '../src/data/site.mjs';
import {comicFields,englishComicFields,comicsForBuild,englishComicsForBuild} from '../src/data/comics.mjs';

test('all field lists use the same verified catalogue independently of published comics',()=>{
 assert.equal(officialOverview,`https://github.com/openai/math/blob/${edition.sourceCommit}/overview.pdf`);
 for(const lang of ['ja','en']){
  const date=new Date(edition.sourceDate).toLocaleDateString(lang,{dateStyle:'long',timeZone:'UTC'});
  assert.ok(overviewEdition[lang].includes(date));
 }
 assert.equal(fields.length,17);
 const ids=fields.flatMap(field=>field.officialIds);
 assert.deepEqual([...ids].sort(),Object.keys(edition.entryPages).sort());
 for(const page of Object.values(edition.entryPages))assert.ok(Number.isInteger(page)&&page>0);
 assert.equal(new Set(ids).size,ids.length);
 for(const field of fields) {
  for(const id of field.catalogIds)assert.ok(field.officialIds.includes(id),field.id+' / '+id);
 }
 for(const [list,visible] of [[comicFields,comicsForBuild],[englishComicFields,englishComicsForBuild]]){
  assert.deepEqual(list.map(({comics,...field})=>field),fields);
  assert.deepEqual(list.flatMap(field=>field.comics.map(c=>c.catalogId)).sort(),visible.map(c=>c.catalogId).sort());
 }
});

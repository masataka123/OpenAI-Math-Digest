import test from 'node:test';
import assert from 'node:assert/strict';
import {comicsForBuild, englishComicsForBuild} from '../src/data/comics.mjs';
import {comicCredit, comicPools, pickComic} from '../src/data/comic-reading.mjs';

test('each image carries a dated credit in its own language and joins the right pool', () => {
 for (const [lang,comics] of [['ja',comicsForBuild],['en',englishComicsForBuild]]) {
  const pools=comicPools(comics);
  for(const {catalogId,pages} of comics) for(const {reading,label} of pages){
   const credit=comicCredit(reading,lang);
   assert.ok(credit.dateText && credit.modelText);
   if(/^(一般向け|導入版|General audience)/.test(label))assert.equal(reading.audience,'general');
   if(/^(専門向け|院生向け|詳細版|Specialist)/.test(label))assert.equal(reading.audience,'graduate');
   assert.deepEqual(pools[reading.audience].filter(([id])=>id===catalogId),
     [[catalogId,1+pages.findIndex(p=>p.reading.audience===reading.audience)]]);
  }
 }
 const ja=comicPools(comicsForBuild);
 assert.deepEqual(ja.graduate.filter(([id])=>id==='382'),[['382',2]]);
 assert.ok(!comicPools(englishComicsForBuild).graduate.some(([id])=>id==='382') ||
   englishComicsForBuild.some(c=>c.catalogId==='382'));
});

test('model transitions respect explicit data and date provenance', () => {
 for (const [fileDate,version] of [['2026-11-16','6.1 Sol'],['2026-11-17','6.2 Sol'],['2026-12-10','6.2 Sol'],['2026-12-11','6.3 Astra']]) {
  const item=comicCredit({audience:'general',fileDate},'ja');
  assert.equal(item.modelText,'GPT-'+version+'（推定）');
  assert.match(item.dateText,/推定/);
 }
 const item=comicCredit({audience:'graduate',publishedOn:'2026-11-27',model:'GPT-6.1 Sol'},'en');
 assert.equal(item.dateText,'First published November 27, 2026');
 assert.equal(item.modelText,'GPT-6.1 Sol');
});

test('prefer unopened comics, skip current and prevent immediate repeats across cycles',()=>{
 const pool=[['001',1],['002',2],['003',1]];
 assert.deepEqual(pickComic(pool,['002'],'001'),['003',1]);
 assert.deepEqual(pickComic(pool,['001','002','003'],'001'),['002',2]);
 assert.deepEqual(pickComic(pool,[],undefined,()=>0),['001',1]);
 assert.deepEqual(pickComic(pool,[],undefined,()=>0.999),['003',1]);
});

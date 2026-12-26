import test from 'node:test';
import assert from 'node:assert/strict';
import {pdfKey} from './comics/ci-pdf-key.mjs';

const catalogs=[{id:'001',paperIds:['sample']}];
const blob=(name,mode='100644')=>mode+' blob '+'a'.repeat(40)+'\t'+name+'\0';
const tree=blob('src/data/site.mjs');
const key=(extra='',read=file=>file)=>pdfKey({tree:tree+extra,catalogs,read});

test('a normal comic release preserves the PDF key, unknown inputs invalidate it',()=>{
  const expected=key();
  for (const file of [
    'src/data/comics.json','src/data/comic-catalogs.json',
    'assets/comics/catalog-001/original/Catalog_001-v2.png',
    'public/images/comics/catalog-001-en/v2/page-001.webp',
    'coordination/comics/catalog-001/IMAGE_BUILD-v2-page-001.json',
    'coordination/comics/runs/ja-20261226-folio-10/screens/comics-375.jpg',
  ]) assert.equal(key(blob(file)),expected,file);
  for (const file of [
    'package-lock.json','src/data/comics.mjs','scripts/build-catalog-pdf.mjs',
    'coordination/catalog-001/inventory.json','public/pdf/catalog-001-en.pdf',
    'drafts/catalog-001/sample/article.ja.md','coordination/comics/runs/test/check.mjs',
    'public/images/comics/catalog-001/v1/page-001.webp\nother',
  ]) assert.notEqual(key(blob(file)),expected,file);
  assert.notEqual(key(blob('src/data/comics.json','120000')),expected);
  assert.throws(()=>pdfKey({tree:'partial',catalogs}),/Incomplete/);
});

test('PDF checks require all rendered chapters and PDF bytes in both languages',()=>{
  const expected=key();
  for (const file of [
    'node_modules/playwright-core/package.json','src/data/pdf-editions.json',
    ...['ja','en'].flatMap(lang=>[
      'public/pdf/catalog-001-'+lang+'.pdf',
      'dist/'+lang+'/catalog/001/index.html','dist/'+lang+'/papers/sample/index.html',
    ]),
  ]) {
    assert.notEqual(key('',path=>path===file?'changed':path),expected,file);
    assert.throws(()=>key('',path=>{if (path===file) throw Error('missing');return path;}),/missing/);
  }
});

test('separate preview directories use one key for identical rendered content',()=>{
  const dist='tmp/preview/dist';
  const paths=[];
  const read=file=>{paths.push(file);return file.replace(dist+'/','dist/');};
  assert.equal(pdfKey({tree,catalogs,dist,read}),key());
  assert.ok(paths.includes(dist+'/ja/papers/sample/index.html'));
  assert.ok(paths.includes('public/pdf/catalog-001-ja.pdf'));
});

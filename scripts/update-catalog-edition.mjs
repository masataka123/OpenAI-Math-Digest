// Run from the repository root with a verified snapshot directory as the argument.
// Example: node scripts/update-catalog-edition.mjs coordination/comics/source/20261215
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {createHash} from 'node:crypto';
import {readFile} from 'node:fs/promises';
import path from 'node:path';
import {catalogIndex} from './comics/catalog-index.mjs';
import {readJSON,writeJSON} from './comics/common.mjs';

const dir=process.argv[2];
if(!dir) throw Error('Pass the verified catalogue snapshot directory.');
const output='src/data/catalog-subjects.json';
const previous=await readJSON(output);
const {sourceCommit,sourceDate,catalogs}=await catalogIndex(process.cwd(),dir);
const provenance=await readJSON(path.join(dir,'PROVENANCE.json'));
const pdf=path.join(dir,'overview.pdf');
const data=await readFile(pdf);
assert.equal(createHash('sha1').update('blob '+data.length+'\0').update(data).digest('hex'),provenance.overviewPdfBlob);
const pages=execFileSync('pdftotext',['-layout',pdf,'-'],{encoding:'utf8'}).split('\f');
const date=new Date(sourceDate).toLocaleDateString('en-US',{dateStyle:'long',timeZone:'UTC'});
assert.ok(pages[0].includes(date),'Check the date on the PDF cover');
const subjects=[...new Map(catalogs.map(({subject:{name,ids,page}})=>[name,{name,ids,page}])).values()];
// The website pairs headings with translations in this order.
assert.deepEqual(subjects.map(s=>s.name),previous.subjects.map(s=>s.name),'Review translations after a heading change');
const toc=pages[0].trim().split('\n').map(s=>s.trim().replace(/\s+/g,' '));
for(const {name,page} of subjects)assert.ok(toc.includes(name+' '+page),'Check contents page for '+name);
const entries=pages.flatMap((text,i)=>[...text.matchAll(/^\s*(\d{3})\. /gm)].map(m=>[m[1],i+1]));
assert.deepEqual(entries.map(([id])=>id),subjects.flatMap(s=>s.ids),'PDF and TeX numbering disagree');
assert.equal(entries.length,catalogs.length);
const entryPages=Object.fromEntries(entries);
await writeJSON(output,{sourceCommit,sourceDate,entryPages,subjects});
console.log(sourceDate,subjects.length+' subjects, '+entries.length+' entries');

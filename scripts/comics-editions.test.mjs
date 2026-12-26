import test from 'node:test';
import assert from 'node:assert/strict';
import {planEdition} from './comics/editions.mjs';
import {waitForImage} from './comics/browser-review.mjs';

const old={
 scope:'一般向けでは、導入。専門向けでは、詳細。',
 pages:['general','graduate'].map((audience,i)=>({
  label:['一般向け','院生向け'][i],png:'images/comics/catalog-379/v'+(i+1)+'/page-00'+(i+1)+'.png',
  width:50,height:60,reading:{audience,createdOn:'2026-11-01',model:'Confirmed model'},
 })),
 originalPages:['a','b'].map(sha256=>({sha256,path:'assets/comics/catalog-379/original/'+sha256+'.png'})),
};
const page=(audience,sha256)=>({catalogId:'379',audience,sha256,input:{file:'/input/379.png'},fileDate:'2026-12-26',width:50,height:60});

test('folders select the right audience, order and next version across both pages',()=>{
 const out=planEdition('/',old,[page('graduate','c'),page('general','d')]);
 assert.equal(out.edition,'v3');
 assert.deepEqual(out.pages.map(p=>p.label),['一般向け','院生向け']);
 assert.equal(out.scope,'一般向けでは、導入。院生向けでは、詳細。');
 assert.equal(out.pages[0].reading.fileDate,'2026-12-26');
 assert.throws(()=>planEdition('/',old,[page('graduate','d')],{edition:'v2'}),/new edition/);
});

test('one replacement keeps the other file and exact credit, repeated ZIP does not increment',()=>{
 const out=planEdition('/',old,[page('graduate','c')]);
 assert.deepEqual(out.pages[0].reading,old.pages[0].reading);
 assert.equal(out.pages[0].reuse.png,old.pages[0].png);
 assert.equal(out.pages[1].sha256,'c');
 const repeated=planEdition('/',old,[page('general','a'),page('graduate','b')]);
 assert.equal(repeated.edition,'v2');
 assert.ok(repeated.pages.every(p=>p.reuse));
 assert.throws(()=>planEdition('/',old,[page(undefined,'c')]),/Incomplete/);
 assert.throws(()=>planEdition('/',old,[page('general','b')]),/Conflicting/);
});

test('single folder pages keep the explicit audience in both languages',()=>{
 for(const lang of ['ja','en'])for(const audience of ['general','graduate']){
  const out=planEdition('/',undefined,[page(audience,'c')],{lang});
  assert.equal(out.edition,'v1');
  assert.equal(out.pages[0].label,undefined);
  assert.equal(out.pages[0].reading.audience,audience);
 }
});

test('image readiness detects broken images without waiting for unrelated network traffic',async()=>{
 let checks=0;
 const tab={playwright:{evaluate:async(fn,arg)=>({src:'one',ready:++checks>1,width:arg.viewer?10:0})}};
 await waitForImage(tab,1,true);
 assert.equal(checks,2);
 await assert.rejects(waitForImage(tab,1),/Broken comic image/);
});

import path from 'node:path';

export function lastEdition(current) {
 return Math.max(0,...(current?.pages??[]).map(p=>Number(p.png.match(/\/v(\d+)\//)?.[1]??1)));
}

// Treat an audience folder as a replacement of that audience only. Never
// discard the other edition, or guess which part of a series it replaces.
export function planEdition(root,current,incoming,{lang='ja',edition,prepend=false}={}) {
 const id=incoming[0].catalogId;
 const originals=current?.originalPages??(current?[current.original]:[]);
 const old=current?.pages??[];
 const retained=i=>{
  const source=originals[i],page=old[i];
  if(!source?.path||!page?.reading)throw Error('Missing original or credit: '+id);
  return {input:{file:path.join(root,source.path)},sha256:source.sha256,width:page.width,height:page.height,
   ...(page.label?{label:page.label}:{}),reading:structuredClone(page.reading),reuse:structuredClone(page)};
 };
 const folders=incoming.some(p=>p.audience);
 const pages=incoming.map(({input,sha256,width,height,label,reading,fileDate,audience},i)=>{
  const match=originals.findIndex((o,j)=>o.sha256===sha256&&(!audience||old[j].reading.audience===audience));
  if(match>=0&&!prepend){
   const kept=retained(match);
   if(label)kept.label=label;
   return kept;
  }
  if(originals.some(o=>o.sha256===sha256))throw Error('Conflicting audience or duplicate original: '+id);
  const fallback=label?(/^(一般向け|General audience)/.test(label)?'general':'graduate'):
    old.length===incoming.length?old[i].reading.audience:'graduate';
  return {input,sha256,width,height,...(label?{label}:{}),
   reading:reading??{audience:audience??fallback,...(fileDate?{fileDate}:{registeredOn:new Date().toLocaleDateString('sv-SE',{timeZone:'Asia/Tokyo'})})}};
 });
 if(prepend){
  if(old.length!==1||pages.length!==1||incoming[0].audience==='graduate')throw Error('--prepend requires one new general image and one existing page');
  pages[0].label='作り直し版';pages[0].reading.audience='general';
  pages.push({...retained(0),label:'これまでの掲載版'});
 }else if(folders){
  if(new Set(old.map(p=>p.reading.audience)).size!==old.length)throw Error('Ambiguous multi-part edition: '+id);
  for(const [i,page] of old.entries())if(!pages.some(p=>p.reading.audience===page.reading.audience))pages.push(retained(i));
  if(pages.length===2){
   pages.sort((a,b)=>a.reading.audience.localeCompare(b.reading.audience));
   pages[0].label=lang==='en'?'General audience':'一般向け';
   pages[1].label=lang==='en'?'Graduate students':'院生向け';
  }
 }else if(pages.length<old.length)throw Error('Incomplete replacement: supply all pages or use audience folders for '+id);
 const changed=pages.length!==old.length||pages.some((p,i)=>!p.reuse||p.reuse.png!==old[i].png||p.label!==old[i].label);
 const previous=lastEdition(current);
 if(changed&&edition&&Number(edition.slice(1))<=previous)throw Error('Changed images need a new edition: '+id);
 const scope=folders&&pages.length===2&&lang==='ja'?current?.scope?.replaceAll('専門向けでは','院生向けでは'):current?.scope;
 return {edition:edition??'v'+(changed?previous+1:previous),scope:scope??null,pages};
}

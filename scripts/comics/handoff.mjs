// Use the pages inspected in the build. A replacement manifest need not
// repeat a supplement retained from the previously published edition.
export function authorNotes(report){
 const rows=report.routes?.filter(r=>r.kind==='catalog')??[],ids=report.catalogIds??[];
 if(!ids.length||rows.length!==ids.length||ids.some(id=>rows.filter(r=>r.catalogId===id).length!==1))
  return {status:'unknown',message:'補足の掲載状況は未確認です。'};
 if(rows.every(r=>r.lang==='en'&&r.supplement?.status==='omitted'))
  return {status:'omitted',message:'英語版は補足欄の対象外です。'};
 const approved=[],pending=[];
 for(const {catalogId,lang,supplement:s} of rows){
  if(lang!=='en'&&s?.status==='approved'&&typeof s.text==='string'&&s.text.trim())approved.push(catalogId);
  else if(lang!=='en'&&s?.status==='awaiting-author'&&s.text===null)pending.push(catalogId);
  else return {status:'unknown',message:'補足の掲載状況は要再確認です。'};
 }
 const status=!pending.length?'all':!approved.length?'none':'partial';
 const message=({all:'全件に補足あり',none:'全件とも補足未提供',partial:'一部に補足あり'})[status]+
  '（'+approved.length+'/'+ids.length+'件）。'+(pending.length?'未提供の番号は'+pending.join('・')+'です。':'');
 return {status,approved,pending,message};
}

export function publicationNote(report){
 return '公開確認済み。'+authorNotes(report).message+' 整理結果は comics:status で確認してください。';
}

export function currentStatus(report,storage,completion,previews){
 const notes=authorNotes(report);
 if(report.status!=='published')return {notes,next:report.next};
 const commit=report.release?.commit;
 const published=Boolean(commit&&report.release.verifiedAt&&report.release.workflow?.conclusion==='success');
 const completed=published&&!report.error&&storage?.status==='cleaned'&&storage.commit===commit&&
  completion?.status==='cleaned'&&completion.phases?.cleaned?.commit===commit&&
  (!report.previewId||previews?.id===report.previewId)&&
  (!previews||previews.status==='cleaned'&&previews.commit===commit);
 const state=!published?'公開記録は要再確認です。':completed?'公開・整理完了。':
  !storage&&completion?.status==='unmanaged-retained'?'公開確認済み。管理外の出力は保持しました。':
  '公開確認済み。整理状況と保存記録は要再確認です。';
 return {notes,cleanup:completed?'cleaned':!storage&&completion?.status==='unmanaged-retained'?'retained':'check',
  next:state+notes.message+(report.error?' '+report.next:'')};
}

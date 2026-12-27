import {readFile,writeFile,mkdir} from 'node:fs/promises';
import {execFile} from 'node:child_process';
import {promisify} from 'node:util';
import path from 'node:path';
import {formatBytes} from './storage/usage.mjs';

const exec=promisify(execFile);
export async function gitSnapshot(root){
 try{
  const git=async(...args)=>(await exec('git',args,{cwd:root,maxBuffer:4*1024*1024})).stdout.trim();
  const [commit,branch,status]=await Promise.all([git('rev-parse','HEAD'),git('rev-parse','--abbrev-ref','HEAD'),git('status','--porcelain=v1','--untracked-files=normal')]);
  return {commit,branch,dirty:status.length>0,status};
 }catch(error){return {unavailable:error.message};}
}
export async function ensureReviewNotes(root,catalog){
 const file=path.join(root,'coordination',`catalog-${catalog}`,'PREPARATION_REVIEW.md');
 await mkdir(path.dirname(file),{recursive:true});
 try{
  await writeFile(file,`# カタログ${catalog}：担当者の確認記録\n\n共通処理はこのファイルを初回だけ作成し、追記・上書きしません。\n各実行フォルダのREVIEW_ENTRY.mdをひな形として、担当者が確認結果を追記してください。\n機械の数値・ハッシュ・工程表はHANDOFF/reportを参照し、重複転記しません。\n過去の確認を新版へ自動承継せず、同一版の記録を参照するときは同一性と元の確認範囲を明記してください。\n担当モデルはproduction/MODEL_ROLES.md、実際の指定はMODEL_PROVENANCE.jsonを参照します。\n`,{flag:'wx'});
 }catch(error){if(error.code!=='EEXIST')throw error;}
 return file;
}
export async function collectPreparationArtifacts(root,directory,catalog){
 const result={pdfs:[],browser:null,warnings:[]};
 try{
  const editions=JSON.parse(await readFile(path.join(root,'src/data/pdf-editions.json'),'utf8'));
  for(const lang of ['ja','en']){
   const edition=editions[catalog]?.[lang];
   if(edition)result.pdfs.push({lang,file:path.join(root,'public/pdf',`catalog-${catalog}-${lang}.pdf`),pages:edition.pages,sha256:edition.sha256});
  }
 }catch(error){result.warnings.push('PDF版情報を取得できません: '+error.message);}
 try{
  const browser=JSON.parse(await readFile(path.join(directory,'browser/report.json'),'utf8'));
  result.browser={status:browser.status,total:browser.results.length,passed:browser.results.filter(r=>r.status==='pass').length};
 }catch(error){if(error.code!=='ENOENT')result.warnings.push('画面記録を取得できません: '+error.message);}
 return result;
}
const cell=value=>String(value??'未取得').replaceAll('|','\\|').replaceAll('\n',' ');
const link=(label,file)=>`[${label}](<${file}>)`;
const names={citations:'引用',tests:'テスト',build:'ビルド','pdf-status':'PDF照合','pdf-environment':'PDF環境','pdf-generation':'PDF生成','build-pdf':'PDF生成後のビルド','pdf-final':'PDF再照合',links:'内部リンク',browser:'画面検査'};
export function renderReviewEntry(state,directory){
 const record=file=>link(file,path.join(directory,file));
 return `## 確認回：${path.basename(directory)}\n\n`+
 `- 機械処理：${state.status==='automated-checks-passed'?'成功（目視・内容確認は未記入）':'未完了／失敗（公開準備完了にしない）'}\n`+
 `- 対象版・工程結果・時間・再開方法：${record('HANDOFF.md')} / ${record('report.json')}（HTML/PDFハッシュとログは原記録を参照し、転記不要）\n`+
 `- 確認日時・実担当・モデル指定の記録先：未記入（本部の指定はSol 6.1 / xhigh。実際の指定はMODEL_PROVENANCE.jsonを参照）\n`+
 `- 数学的内容・日英：未記入（第1段階のAstra執筆・別担当点検の記録先と、確認した原稿版を参照）\n`+
 `- 画面・指定見本の目視：未記入（対象ページ・幅・結果。${record('browser/index.html')}）\n`+
 `- 日英PDF紙面の目視：未記入（対象版・ページ・結果）\n`+
 `- 同一版の確認記録を参照する場合：未記入（参照先・ファイル同一性・元の確認範囲。新版へ自動適用しない）\n`+
 `- 残る未確認事項・担当・次の操作：未記入\n`+
 `- 本部の準備・目視・記録時間：未記入（概数一行。自動処理時間と区別）\n`+
 `- 第2段階の判定・根拠：未記入（自動承認しない）\n\n`+
 `この欄を確認結果とともにPREPARATION_REVIEW.mdへ追記してください。数式・仮定・結論・適用関係の修正はAstra / highへ返します。公開指示と反映結果は公開記録を参照します。\n`;
}
export function renderHandoff(state,directory){
 const status={running:'実行中／中断した可能性あり（完了ではありません）',failed:'機械処理失敗', 'automated-checks-passed':'機械検査成功（目視・内容確認と公開判定は別）'}[state.status]??state.status;
 const git=g=>g?.unavailable?'取得できません':g?`${cell(g.branch)} / ${cell(g.commit)} / 未コミット変更：${g.dirty?'あり':'なし'}`:'未取得';
 const stepRows=state.steps.map(s=>`| ${names[s.name]??s.name} | ${s.exitCode===0?'成功':s.name==='pdf-status'&&state.pdf==='generated'?'更新が必要 → 再生成済み':'失敗'} | ${s.seconds} | ${link('ログ',s.name+'.log')} |`).join('\n');
 const pdfChecked=state.steps.some(s=>['pdf-status','pdf-final'].includes(s.name)&&s.exitCode===0)&&['generated','reused'].includes(state.pdf);
 const pdfs=state.artifacts?.pdfs??[];
 const browser=state.artifacts?.browser;
 const runtime=state.runtime;
 const usage=state.storageUsage;
 const usageRow=(label,value)=>`| ${label} | ${formatBytes(value?.projectBytes)} | ${formatBytes(value?.tmpBytes)} | ${formatBytes(value?.freeBytes)} |`;
 return `# カタログ${state.catalog}：第2段階の機械処理引継ぎ\n\n`+
 `- 状態：${status}\n- 実行ID：${path.basename(directory)}\n- 作業場所：${state.workspace??'未取得'}\n- 開始：${state.startedAt}\n- 終了：${state.finishedAt??'未終了'}\n- 総所要時間：${state.totalSeconds??'未確定'} 秒（このコマンドの実行時間。読解・執筆時間は含まない）\n- 開始時Git：${git(state.gitStart)}\n- 終了時Git：${git(state.gitEnd)}\n\n`+
 `Git情報だけでは未コミット成果物の同一性を保証しません。画面記録のHTMLハッシュとPDFハッシュを参照し、検査後に変更した対象は再検査してください。\n\n`+
 (runtime?`## 実行環境\n\n- Node：${cell(runtime.node)} (${cell(runtime.nodeVersion)})\n- Pythonの選択値：${cell(runtime.python)}\n- Chromeの選択値：${cell(runtime.browser)}\n- 設定ファイル：${link('tmp/pdf-runtime.json',runtime.settingsFile)}（存在する場合のみ読み込む）\n\n実行時の選択値です。Python・Chromeの起動成功は該当工程のログを参照してください。次回はこの環境と下記コマンドを確認し、変更やエラーがある場合だけ再調査します。\n\n`:'')+
 `## 容量と公開用の作業場所\n\nこの第2段階は作業場所の共通distを再利用します。今回のHANDOFF・ログ・画像一覧は残し、共通distや過去の成果物を自動削除しません。\n\n`+
 `| 計測時点 | 作業場所全体 | tmp | ディスク空き |\n|---|---:|---:|---:|\n${usageRow('開始前',usage?.before)}\n${usageRow('終了後',usage?.after)}\n\n`+
 [...new Set([...(usage?.before?.warnings??[]),...(usage?.after?.warnings??[]),...(usage?.warnings??[])])].map(w=>'- 容量：'+cell(w)+'\n').join('')+
 (state.storageCompletion?`\n終了時の非公開容量記録：${state.storageCompletion.file?link('保存済み（共通distと検査記録は保持）',state.storageCompletion.file):cell(state.storageCompletion.error??state.storageCompletion.status)}。この第2段階は整理済みとは記録しません。\n`:'')+
 `\n第3段階では、同じ公開用チェックアウトを再利用します。\`npm run storage:publisher -- --kind catalog\`で案内されるきれいな作業場所を使い、公開対象コミットのHEADで\`npm run catalog:release -- prepare --catalog ${state.catalog}\`を実行してください。run ID、HEAD、対象の日英ページ・PDF・資産のハッシュを記録し、出力は\`tmp/runs/catalog/<run>/dist\`へ限定します。第2段階のPDF内容・画面の目視確認を置き換える工程ではありません。\n\n公開指示に基づくpushは別工程です。対象版のPages反映後に、同じHEADとrun IDで\`npm run catalog:release -- verify --run <run>\`を実行します。対象コミットのGitHub Actionsのbuild/deploy成功と実サイトのハッシュ一致を取得できた場合だけ、そのrunに登録したdistを削除します。失敗時は出力と記録を残すので、原因を確認して同じverifyを再実行してください。毎回のgit archive展開や、公開時のサイト全体コピーは不要です。\n\n`+
 `## 工程結果\n\n| 工程 | 結果 | 秒 | 証拠 |\n|---|---|---:|---|\n${stepRows}\n\n`+
 (state.workspaceTests?'Git作業場所のテストは'+(state.workspaceTests==='reused'?'前回の合格記録を再利用しました。':'今回実行しました。')+'その他のテストは今回実行しました。\n\n':'')+
 `未掲載の工程は未実施です。${state.activeStep?`実行中または停止工程：${state.activeStep}。`:''}${state.failedStep?`失敗工程：${state.failedStep}。`:''}\n${state.error?'\nエラー：'+cell(state.error)+'\n':''}\n`+
 `## 成果物と検査記録\n\n- ${link('全体記録（JSON）','report.json')}\n- PDF処理：${({generated:'再生成',reused:'再利用','not-checked':'未照合','regeneration-required':'再生成が必要'})[state.pdf]??state.pdf}\n- 以下は版情報の値です。今回のPDF照合：${pdfChecked?'成功':'未完了'}。紙面の目視確認は含みません。\n`+
 (pdfs.length?pdfs.map(p=>`- ${link(p.lang+' PDF',p.file)}：${p.pages??'未取得'}ページ / SHA-256：${p.sha256??'未取得'}`).join('\n'):'- PDF版情報：未取得')+'\n'+
 (browser?`- 画面検査：${browser.status}、${browser.passed}/${browser.total}条件成功。${link('画像一覧','browser/index.html')} / ${link('詳細・HTMLハッシュ','browser/report.json')}\n`:'- 画面検査記録：未取得（実行中または未実施）\n')+
 (state.artifacts?.warnings??[]).map(w=>'- 記録上の注意：'+cell(w)+'\n').join('')+
 `\n## 担当者の確認・残作業\n\n- ${state.finishedAt?link('追記用のひな形','REVIEW_ENTRY.md')+'を使い、':''}${link('担当者の確認記録',state.reviewNotes??'PREPARATION_REVIEW.md')}へ目視結果・判断・残作業を追記してください。数値・ハッシュ・工程表の転記は不要です。過去のチェックを新版へ自動承継しません。同一版の記録を参照する場合は同一性と確認範囲を明記します。\n- 数学的内容と日英照合：第1段階のAstra執筆・別担当点検の記録を参照。ここでは判定しません。\n- 担当モデル：production/MODEL_ROLES.mdの指定とMODEL_PROVENANCE.jsonの実際の指定を照合。本コマンドはモデル設定を取得・変更しません。\n- 画面・指定見本の目視比較、日英PDF紙面：担当者が対象版と結果を記録。\n- 公開・反映確認：このコマンドでは実施しません。現在のユーザー指示とRELEASE_CHECKLISTに従ってください。\n\n`+
 `## 次の操作\n\n${state.status==='failed'?'失敗工程のログを確認して原因を修正し、下記コマンドを再実行してください。':state.status==='running'?'実行中なら完了を待ち、中断している場合はログを確認して再実行してください。':'画像一覧とPDFを確認し、担当者の記録を追記して第2段階の結果・未確認事項を報告してください。標準運用では報告して停止します。'}\n\n再検査コマンド：\n\n\`\`\`sh\n${state.resumeCommand}\n\`\`\`\n\n再実行は新しい記録フォルダを作成します。このHANDOFF.mdと担当者の追記は上書きしません。\n長期保存や別チェックアウトへの引継ぎでは、この実行フォルダを必要な証拠と一緒に保存し、移動後のパスを担当者記録へ追記してください。\n`;
}

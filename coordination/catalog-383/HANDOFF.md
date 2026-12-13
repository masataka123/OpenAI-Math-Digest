# カタログ383　公開と引継ぎ

**2026-12-13 公開確認済み。** [日本語版](https://masataka123.github.io/OpenAI-Math-Digest/ja/catalog/383/) ・ [英語版](https://masataka123.github.io/OpenAI-Math-Digest/en/catalog/383/) ・ [公開結果](RELEASE_CHECKLIST.md#公開確認) ・ [版と検査範囲](STAGE3_COMPLETION.json)。

## 第3段階の再開

2026-12-13 JST。「第3段階を再開して」の指示を受け、[担当5名](MODEL_PROVENANCE.json)で公開前検査を再開した。release383 が共有作業場の384を残して383の差分だけを分離。[独立ビルドと版照合の記録](PREPARATION_REVIEW.md)を参照。第2段階の対象に加え、[CatalogDraftArticle.astro](../../src/components/CatalogDraftArticle.astro) で01の日英のみ狭幅の行内式を修正した。両冊子は[第2段階の点検版と一致](review/pdf-stage3.md)。[実画面と指定見本の確認](review/browser-stage3.md)を終え、release383 が公開準備完了と判定。以後の公開・反映状況は[公開チェックリスト](RELEASE_CHECKLIST.md)を参照。

公開に使ったのは `/tmp/OMD-383-hq` の `main`。[push 時の記録](../../tmp/383-stage3-release/pushing383.log)を参照。共有作業場は Git の `FETCH_HEAD` に書き込めず、公開直後の HEAD は `8218e06`。384を含む共有ファイルを保持した。共有作業場の `dist/` についても[01の日英を更新](../../tmp/383-stage3-release/local-refresh.json)し、383の案内・3記事は採用版に一致した。次回作業では公開先の履歴・手元の差分を照合し、すでに反映した383のファイルを重複して追加しない。

## 第2段階の引継ぎ（停止時点）

2026-12-13 JST。サイト本部 site383。**組込みと日英冊子の点検済み。実ブラウザ検査待ちのため、公開準備の判定は保留。** 公開のための commit・push、Actions・公開先の確認は未実施。

- 作業場所は `/Users/iwai/Desktop/GitHub/OpenAI-Math-Digest` の `main`。開始時の HEAD は `8218e06fe5c1539b01022c7b38e28cc8fecda0cc`。今回の作業は未コミット。
- [第1段階の内容引継ぎ](SITE_HQ_HANDOFF.md)・[各原稿と点検担当](README.md)・[担当の起動記録](MODEL_PROVENANCE.json)・[公開チェックリスト](RELEASE_CHECKLIST.md)。3篇と案内の数学的な確認範囲は第1段階を参照。外部入力の証明全体や Lean・Comparator の再実行は含まない。
- [各実行の結果と判定](PREPARATION_REVIEW.md)。自動記録は作業場の `tmp/catalog-preparation/383/<実行ID>/` にある。別の作業場へ引き継ぐ場合は Git 管理外の実行記録と対応する画像を別途保存する。

### 第2段階の残作業

[日本語冊子](../../public/pdf/catalog-383-ja.pdf)・[英語冊子](../../public/pdf/catalog-383-en.pdf) は共通照合に合格。図中の引用領域は初回の Chrome 起動失敗後に [dvisvgm の座標から測定](review/pdf-geometry/README.md)し、[日英の紙面・リンク](review/pdf-stage2.md)を確認した。[2回目の実行](../../tmp/catalog-preparation/383/2026-12-13T01-58-05.148Z-13418/HANDOFF.md) ではローカル待受が拒否され、[画像一覧](../../tmp/catalog-preparation/383/2026-12-13T01-58-05.148Z-13418/browser/index.html)に画面はない。ローカルファイルもアプリ内ブラウザで開けず、日英の表示・操作の確認が残る。

次に、Chrome を起動し、ローカルの検査サーバーと MathJax 配信先に接続できる環境で共通処理を再実行する。第2段階で日英PC・375pxの案内と全記事、034の表、Schnell の主張・証明対象・原典案内、033 Orbifold Iitaka の図前の文献と出典行を実画面で比較する。[静的な補足比較](review/screen-supplement.md)で確認できなかった375pxの表と01・02の Theorem A の長い式は、各枠内で右端までスクロールでき、ページ全体の横はみ出しがないことを確かめる。固定ヘッダー、図の拡大・全体表示と引用、日英切替とアンカー保持も確認する。新しい実行の自動引継ぎ・画像一覧と対象版を照合して確認記録に追記し、サイト本部が再判定する。

### 対象差分と再開手順

1. 基点・ブランチと最新の Git 状態を確認する。383の対象は `drafts/catalog-383/`、`coordination/catalog-383/`、`public/diagrams/catalog-383/`、`public/pdf/catalog-383-{ja,en}.pdf`、`src/data/site.mjs` と `src/data/pdf-editions.json` の383に対応する箇所。原典キャッシュ `coordination/catalog-383/source/`、`tmp/`、他カタログや別件の未追跡ファイルを含めない。
2. 同じ作業場で別件の384も登録された。特に `site.mjs` の数論掲載一覧は同じ行に両番号が入り、台帳の import・論文登録・カタログ登録も隣接する。公開時の基点に合わせて383だけを切り分け、384の作業を保持する。PDF版情報も383と384が隣接している。383の項目にある両言語の `svgMeasurement` を含め、既存分を保持する。384の共通処理後、383のHTML・図・冊子・版情報の一致を再確認した。共有作業場の表示と切り分け後の表示に差があれば、掲載数と導線を含めて影響範囲を再検査する。
3. [受領版](review/receipt.json) と内容点検記録、図の生成記録・公開コピー、冊子の版情報と実ファイル、画面記録の対象版を照合する。再検査には `npm run catalog:prepare -- --catalog 383` を使う。Node・npm の起動方法は [第1段階の再開手順](SITE_HQ_HANDOFF.md)、実行環境は各回の自動引継ぎと `tmp/pdf-runtime.json` を参照する。変更のない確認済みの図・冊子は再利用する。標準の Chrome 計測で作り直す場合に限り、上のコマンドに `--regenerate-pdf` を追加し、再生成した紙面とリンクを再点検する。
4. 公開準備が完了し、公開指示を受けた後に、第3段階で383の対象だけを commit・push する。GitHub Actions の build・deploy と、公開サイトの日英トップ・数論分野・383案内・3記事・図・冊子への反映、言語切替・原典へのリンクを確認する。公開した URL・commit・Actions・確認結果を記録する。

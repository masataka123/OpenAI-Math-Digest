# カタログ384：担当者の確認記録

共通処理はこのファイルを初回だけ作成し、追記・上書きしません。
各実行フォルダのREVIEW_ENTRY.mdをひな形として、担当者が確認結果を追記してください。
機械の数値・ハッシュ・工程表はHANDOFF/reportを参照し、重複転記しません。
過去の確認を新版へ自動承継せず、同一版の記録を参照するときは同一性と元の確認範囲を明記してください。
担当モデルはproduction/MODEL_ROLES.md、実際の指定はMODEL_PROVENANCE.jsonを参照します。

## 384限定の担当指定と受領版

2026年12月13日 JST。サイト本部 site、図と画面構造 screen、静的見本 layout、紙面 paper_ja と paper_en、リンク links、親セッションが実行管理と統合。全6担当に `gpt-6.3-astra` / `high` を個別に指定して起動した。親の実行設定の読取は失敗し、各担当についても起動受理以上の実行値は独立に照会できなかった。[指定と確認根拠](MODEL_PROVENANCE.json)を参照。共通の制作セットは変更していない。

[第1段階の受領版](SITE_HQ_HANDOFF.md) の [原稿・原典記録](review/receipt.json) と [図の生成記録](../../drafts/catalog-384/dedekind-erh/diagrams/citation-build.json) を照合。数学の本文、仮定、図と引用を変更していない。第1段階の確認範囲と未確認事項を維持する。以下の機械ログは同じ作業先のGit対象外。

## 確認回　2026-12-13T01-54-16.104Z-85046

- 10時54分 JST、site。[HANDOFF](../../tmp/catalog-preparation/384/2026-12-13T01-54-16.104Z-85046/HANDOFF.md)・[report](../../tmp/catalog-preparation/384/2026-12-13T01-54-16.104Z-85046/report.json)。初期PATHでnpmが見つからず、共通スクリプトをNodeから直接実行。引用、テスト、ビルドが通った。冊子未作成のため環境診断に進みChromeが起動できず停止。画面・紙面の判定なし。

## 確認回　2026-12-13T01-55-50.288Z-98942

- 10時55分 JST、site。[HANDOFF](../../tmp/catalog-preparation/384/2026-12-13T01-55-50.288Z-98942/HANDOFF.md)・[report](../../tmp/catalog-preparation/384/2026-12-13T01-55-50.288Z-98942/report.json)。既存のnpmで `npm run catalog:prepare -- --catalog 384`。再びPDF環境診断でChromeがSIGABRT。通常の組版用HTMLまで出力。ブラウザ画像なし、公開判定保留。
- 本部は383でも使用した一時的なSVG測定処理を再利用。共通の `scripts/pdf/render-linked.py` とWeasyPrintで組版した。Chromeの境界測定に代えて、dvisvgmがリンクごとに付けた白い背景矩形に各祖先の座標変換を適用した。下線と字形の原点が範囲に収まることを確認。382の既存Chrome測定と[同一入力で比較](../../tmp/catalog-preparation/384/2026-12-13T01-55-50.288Z-98942/geometry/reference.log)した。384の初回組版用HTMLは共通出力とバイト一致。測定法・実行ファイルと座標のハッシュは各版の `svgMeasurement`、実行物は同フォルダの `geometry/`。共通の組版・検査スクリプトを書き換えていない。実ブラウザ測定の成功とは扱わない。

## 確認回　2026-12-13T02-00-57.745Z-31178

- 11時00分 JST、本部と上記各担当。[HANDOFF](../../tmp/catalog-preparation/384/2026-12-13T02-00-57.745Z-31178/HANDOFF.md)・[report](../../tmp/catalog-preparation/384/2026-12-13T02-00-57.745Z-31178/report.json)・[画像一覧](../../tmp/catalog-preparation/384/2026-12-13T02-00-57.745Z-31178/browser/index.html)。初版冊子を照合・再利用。内部リンクまで成功。画面検査はループバック待受拒否で画像なし。
- [登録と導線](review/site.md)、[全SVGの目視とHTML比較](review/screen.md)、[日英1280px・375pxの静的見本](review/layout.md)、[日英のリンク・引用矩形の照合](review/links.md)を受領。図中の注釈は全件、216dpiの紙面上の引用文字と範囲を比較。画面上の操作は保留。
- [日本語全頁](review/paper-ja.md)・[英語全頁](review/paper-en.md)と全図を目視。主張、長い数式、出典、改頁、確認範囲に欠落や重なりを認めなかった。日本語表紙の「リーマ／ン予想」、英語表紙の「functions」だけの最終行を修正対象とした。初版は採用せず、384の表紙用 `titlePhrases` で改行を指定した。

## 確認回　2026-12-13T02-07-39.475Z-58580

- 11時07分 JST、本部。[最終HANDOFF](../../tmp/catalog-preparation/384/2026-12-13T02-07-39.475Z-58580/HANDOFF.md)・[report](../../tmp/catalog-preparation/384/2026-12-13T02-07-39.475Z-58580/report.json)・[画像一覧](../../tmp/catalog-preparation/384/2026-12-13T02-07-39.475Z-58580/browser/index.html)。表紙修正版を再ビルドし、引用・テスト・ビルド・冊子照合・内部リンクが成功。日英とも版情報、作業用、public、distの各冊子が一致。
- 表紙を再度画像で確認した。日本語は「拡張リーマン予想」、英語は「for Dedekind zeta functions」が各1行。初版と[版別に比較](review/cover-comparison.json)し、表紙の題以外の組版HTML、2頁目以降の全紙面の110dpi描画、全頁のリンク注釈・図の位置が一致した。この範囲に限り上記の初版の目視・引用位置の点検を採用した。最終PDFの目次と図中リンクも[再点検](../../tmp/catalog-preparation/384/2026-12-13T02-07-39.475Z-58580/final-pdf-links.log)。英語のしおりは案内・記事に同一タイトルが表示される。紙面目次の表示と移動先は別。外部サイトの稼働調査はしていない。
- [最終導線検査](../../tmp/catalog-preparation/384/2026-12-13T02-07-39.475Z-58580/site-static.log)と[同一性の確認](../../tmp/catalog-preparation/384/2026-12-13T02-07-39.475Z-58580/supplement.log)。日英各4経路のHTMLと静的見本のCSSは前回と同一。034の表、Schnell、033 Orbifold Iitaka、051の命題5.2、063の命題3.1、034 Log Abundanceと日英の主張欄、出典行、図、直後の説明をHTML構造で比較した。実画面比較は未了。
- [画面検査の記録](../../tmp/catalog-preparation/384/2026-12-13T02-07-39.475Z-58580/browser/report.json) は `listen EPERM: operation not permitted 127.0.0.1`。対象画面の撮影前に停止。内蔵ブラウザもローカルファイルのURLを許可しなかった。実画面での1280px・375pxの表示、拡大・言語切替・横スクロール・見本比較は未確認。特に `#papers`、`#proof-overview-step-1`、`#proof-15` に注意する。
- 作業時間は10時52分からの約20分（本部の準備、紙面の照合、引継ぎを含み自動処理・各担当と並行）。**判定は公開準備保留**。次はサイト本部が [再開手順](HANDOFF.md) に従い画面検査と目視記録を完了する。第3段階は未着手。

## 2026年12月13日　公開再開時の実画面検査

384の公開用作業ツリーで `npm run catalog:prepare -- --catalog 384` を実行。最終回は `2026-12-13T05-26-06.124Z-40761`。Chrome Headless Shell とサイト指定の MathJax を使用。84テスト、引用111カタログ400ファイル、569ページ、内部リンク・資産387,972件を確認した。別途全冊子の check:pdf も合格。[公開対象の独立照合](review/release.md)に記載した同一ハッシュの日本語75ページ、英語78ページを再利用し、第2段階の紙面点検を適用した。

- 当初は日英とも375px幅で Theorem 5.5 の第4段階の不等式が本文の幅を超過した。384の記事だけに行内SVGと読み上げ用MathMLの幅指定を追加した。数式と読み上げ用データは維持。320、360、375px幅で日英とも文書幅が画面幅と一致した。
- 1280pxと375pxで日英の案内と記事を検査。各記事の数式1,731個、図19点、図中リンク108件を対象に、表示、拡大、全体表示、言語切替とアンカーを確認。表と長い別行数式は枠内でスクロールできる。日英トップ、数論、案内、記事と見本を含む追加28件も表示上のエラーなし。
- 見本との画面比較では034の4列表、033 Orbifold Iitakaの図前文献一覧、034 Schnellの証明対象と読書案内を確認した。051・063の中間命題、034 Log Abundanceの証明図と比較し、384の主張・原典から図、直後の段階別説明への順序と余白を確認した。日英のスマートフォン画面でも図と説明が重ならず、拡大画面から全体表示に戻れる。
- 一時証拠は `tmp/384-release/site/tmp/catalog-preparation/384/2026-12-13T05-26-06.124Z-40761/browser/` と `tmp/384-release/visual/`。原稿・図の数学的照合範囲は第1段階から変更なし。

### 383公開後の統合確認

基準を `1025360c` に更新した。383の登録、版情報、同記事用の狭幅指定を維持し、384だけを追加。テスト84件、引用115カタログ416ファイル、ビルド577ページ、内部リンク・資産410,232件、全冊子の版照合に合格した。384の日英案内・記事のHTML計4件は前項の実画面検査時とSHA-256が一致。[公開検査](STAGE3_COMPLETION.json)ではこの統合版を使った。

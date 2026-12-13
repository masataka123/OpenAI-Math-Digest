# 384　公開作業の引継ぎ

2026年12月13日 JST。第3段階の再開指示を受領し、[公開対象の照合](review/release.md)と[実画面の再検査](PREPARATION_REVIEW.md)を完了。並行中の383を作業先に残し、384の登録だけを分離した。記事の狭幅時の数式表示を修正。日英の原稿・図・冊子は第2段階と同一。LeanとComparatorは再実行していない。

## 公開完了

先に公開された383を保持し、[384の公開コミット](https://github.com/masataka123/OpenAI-Math-Digest/commit/946c6ec159a096ae0b733db50b9d95e539bb06f4)を main に反映。[GitHub Actions](https://github.com/masataka123/OpenAI-Math-Digest/actions/runs/49072317830) の build と deploy はともに成功した。[公開検査の記録](STAGE3_COMPLETION.json)を参照。

- [日本語案内](https://masataka123.github.io/OpenAI-Math-Digest/ja/catalog/384/)・[日本語記事](https://masataka123.github.io/OpenAI-Math-Digest/ja/papers/dedekind-erh/)・[日本語PDF](https://masataka123.github.io/OpenAI-Math-Digest/pdf/catalog-384-ja.pdf)
- [English guide](https://masataka123.github.io/OpenAI-Math-Digest/en/catalog/384/)・[English article](https://masataka123.github.io/OpenAI-Math-Digest/en/papers/dedekind-erh/)・[English PDF](https://masataka123.github.io/OpenAI-Math-Digest/pdf/catalog-384-en.pdf)

日英トップ、数論、案内、記事の8ページは公開前のHTMLにバイト単位で一致。日英PDF、SVG 38点、TeX 38点の計78ファイルはSHA-256が一致した。PCと375px幅で案内から記事への遷移、日英切替、図の拡大・全体表示・引用先の維持も確認した。外部サイトの全リンク先の可用性や原稿全行の独立検証は対象外。

## 第2段階終了時の記録（以下は再開前）

2026年12月13日 JST。**日英サイトと冊子は組込み済み。実ブラウザ検査を残し、公開判定を保留。** 公開指示はまだない。commit・push・Actions・公開サイト確認は実施していない。

作業先は `/Users/iwai/Desktop/GitHub/OpenAI-Math-Digest`、開始時は main、`8218e06fe5c1539b01022c7b38e28cc8fecda0cc`。第1段階の版、原典とLeanの照合範囲、執筆者以外の点検は [SITE_HQ_HANDOFF.md](SITE_HQ_HANDOFF.md) を参照。今回もLeanやComparatorは実行していない。今回の384限定の起動指定と取得できた情報は [MODEL_PROVENANCE.json](MODEL_PROVENANCE.json) に記録した。

## 受領物と今回の変更

- 公式 Number theory の既存登録と分野固有の参照版を維持。[サイト登録](../../src/data/site.mjs) で384の単論文と案内を追加。記事IDは `dedekind-erh`。日英ともトップの数論、分野、案内、記事を接続した。案内は冊子入口、1行4列の公式順表、読書案内、原典・確認範囲を収録。詳細な全体図は記事側。
- [統合記事](../../drafts/catalog-384/dedekind-erh/) と [案内](../../drafts/catalog-384/overview/) は第1段階と同一。[公開用図](../../public/diagrams/catalog-384/dedekind-erh/) は日英各19組。自己完結TeXとSVGをハッシュ照合して配置。再コンパイルなし。
- [日本語冊子](../../public/pdf/catalog-384-ja.pdf) は75頁、[英語冊子](../../public/pdf/catalog-384-en.pdf) は78頁。各2章。表紙の改行を調整した版を [版情報](../../src/data/pdf-editions.json) と合わせて配置した。
- [担当者の判定](PREPARATION_REVIEW.md)・[チェックリスト](RELEASE_CHECKLIST.md)・[最終実行](../../tmp/catalog-preparation/384/2026-12-13T02-07-39.475Z-58580/HANDOFF.md)・[機械記録](../../tmp/catalog-preparation/384/2026-12-13T02-07-39.475Z-58580/report.json)。日時別のログと画像は作業先のGit対象外。一式を移す場合は `tmp/catalog-preparation/384/`、`tmp/384-*/`、`tmp/pdfs/catalog-384-*` も保存する。

## 再開する工程

Chromeを起動でき、127.0.0.1への一時待受とMathJax CDNへの接続が使える環境で実行する。この作業セッションではChromeがSIGABRT、共通の画面検査用サーバーがlisten EPERMとなった。生成済み図・冊子を再利用する。共通の作業先で複数のカタログを同時にビルドしない。

```sh
cd /Users/iwai/Desktop/GitHub/OpenAI-Math-Digest
export PATH="$HOME/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/bin:$PWD/tmp/382-tools:/Library/TeX/texbin:$PATH"
npm run catalog:prepare -- --catalog 384
```

このMacで使ったnpmは382で展開済みの10.9.4。通常のnpmが使える環境ではPATH追加は不要。実行したNodeのパスは機械記録にもある。今回使用した代替の測定法と検査範囲は [PREPARATION_REVIEW.md](PREPARATION_REVIEW.md) を参照。冊子入力・PDFのハッシュが一致する限り再生成指定は不要。

1. 新しい実行のHANDOFF・report・browser/index.htmlを確認。日英の案内と記事を1280px／375pxで確認。特に公式表と長い式の横スクロール、図の拡大と引用、固定ヘッダー、言語切替とアンカー保持を検査。[静的見本で絞った箇所](review/layout.md) も参照する。
2. 034一覧、Schnell、033 Orbifold Iitakaとの実画面比較に加え、051の命題5.2、063の命題3.1、034 Log Abundanceの長い証明節と比較する。対象のHTML・CSS・図・冊子の同一性を照合し、変更箇所だけ再点検。結果を確認回ごとに追記し、第2段階の結果を報告して停止する。
3. 第3段階は別途の公開指示後。383が同じ作業先で並行制作され、`src/data/site.mjs` と `src/data/pdf-editions.json` に双方の差分がある。最新HEADとステージ内容を確認し、384の登録・版情報だけを選ぶ。383の未公開の登録や原稿を混ぜず、同一行や隣接する登録を壊さない。対象は上記2ファイルの384部分、`drafts/catalog-384/`、`coordination/catalog-384/`、公開用図と冊子2本。作業用原典・分割原稿・一時記録は送信しない。公開後はActionsと日英のページ・PDF・図・リンクを確認する。

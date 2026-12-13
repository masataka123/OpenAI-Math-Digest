# 384 第3段階　公開対象の独立照合

2026年12月13日。担当は release、起動指定は gpt-6.3-astra / high。点検時の基準は main の `8218e06fe5c1539b01022c7b38e28cc8fecda0cc`。共有作業先では383と384が並行している。以下は384のローカル入稿物を点検した結果。Git の書込み、再生成、実画面とデプロイの確認は本点検の対象外。

## 判定

原稿・図・冊子は受領記録および最終版に一致。公開候補に初回表紙版の冊子や旧図はなかった。384を単独で取り出すには、共通ファイル2件を以下のとおり分ける必要がある。

| 対象 | 点検時の件数 | 収録内容 |
| --- | ---: | --- |
| `drafts/catalog-384/` | 112 | 日英の統合原稿・案内・出典・引用・図一式。図用の共通TeX、TikZ、生成元とマニフェストを含む |
| `coordination/catalog-384/` | 31 | .gitignore、台帳、確認範囲、引継ぎ、点検記録。後続の公開記録を別途加えてよい |
| `public/diagrams/catalog-384/dedekind-erh/` | 76 | 19図 × 日英 × SVG・自己完結TeX |
| `public/pdf/catalog-384-{ja,en}.pdf` | 2 | 表紙改訂後の冊子 |
| `src/data/site.mjs` | 1 | inventory384、presentation384 の import、数論の末尾384、papers と catalogs の384定義。383を含めない |
| `src/data/pdf-editions.json` | 1 | 元の版情報を保持し、384のキーだけ追加 |

専用221件と共通2件の計223件が点検時の候補。見込件数は新しい記録の追加と基準コミットの更新で変わる。除外するのは383の未公開差分、他カタログの変更、`coordination/catalog-384/source/`、`parts/`、`review/*.png`、`tmp/`、`dist/`、作業用データ。カタログ固有の .gitignore とルートの .gitignore を適用した Git 一覧には原典・分割稿・作業画像は含まれず、原稿や公開図に383へのカタログ参照はなかった。

## 共通ファイルの切り分け

383と384の登録ブロックを取り除くと site.mjs が基準コミットのバイト列に戻り、両カタログ以外の版情報は基準コミットと同一。基準コミットに384だけを載せた場合の SHA-256 をメモリ上で計算した。383が先に上流で公開された場合は、その登録を維持して新しい基準との差分を点検する。

- site.mjs は `384e9fcf56dab9b0d4eb60dd02f57a37f2069efc95098769a29aeacdf5216e71`
- pdf-editions.json は `ae8dcb31353cae123a8c7a6ac5b04ace196d23b6d9a3ddfbf70c034b0d77b0d8`

## 受領版の確認

- inventory.json の原典ファイル7点の SHA-256、4点の Git blob ID をローカル読解用コピーと照合。原論文の SHA-256 は受領記録にも一致。
- review/receipt.json 記載の12件と citation-build.json 本体、その全99入力・出力を再計算。受領記録にある19種類の図名から日英の公開用76件を復元し、過不足なし。原稿側、public、点検時の dist の全76件で SHA-256 が一致。
- 版情報は第2段階の geometry/edition.json と一致。各言語のリンクは108件で、測定用ソース・ドライバ・座標ファイルの SHA-256 が一致。表紙調整前の tmp/384-hq/first の冊子は review/cover-comparison.json の original に一致し、今回の public、dist、tmp/pdfs の冊子は同記録の final に一致。pdfinfo でページ数を確認した。
- `node scripts/build-catalog-pdf.mjs --check --catalog 384` で、点検時の生成済みHTMLを用いた contentHash と冊子ハッシュが日英とも current。公開用の分離後ビルドの確認は本部が担当。

| 言語 | ページ | バイト | 採用版 SHA-256 |
| --- | ---: | ---: | --- |
| ja | 75 | 5419859 | `56de4e3cb2155586164c6f20e2bb0293b8291ae85755df376a61956e2aa4ae6b` |
| en | 78 | 4524480 | `e149f651ec9dd7be77332d7290b8de343882f33a6c85c87025da848d08cad3ba` |

照合用の一時コードは作業用の tmp/384-release/audit-check.py。点検時と同じ作業先に383、384双方の未公開登録と第2段階の保存物がある状態を前提にしている。

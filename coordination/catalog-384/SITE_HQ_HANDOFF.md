# カタログ384　第1段階からの引継ぎ

2026年12月13日 JST。制作セット1.4。作業先は `/Users/iwai/Desktop/GitHub/OpenAI-Math-Digest`。開始時は main、`8218e06fe5c1539b01022c7b38e28cc8fecda0cc`。今回は第1段階で停止する。第2段階は再開指示、第3段階は公開指示を待つ。サイト登録、日英冊子、公開用コピー、commit、push、Actions、実サイト確認は行っていない。既存の別カタログの差分が多数ある。対象は今回の `drafts/catalog-384/` と `coordination/catalog-384/` に限定し、原典の作業用コピーを送信しない。

## 参照版と担当

- [台帳](inventory.json)の1篇。公式番号384、内部ID `dedekind-erh`、OpenAI, *The extended Riemann hypothesis for Dedekind zeta functions*。Number theory。公式 main の確認時点は `0a7d702ba75db81ba09de7600adeefcd637588c1`。タイトル頁は無日付。配布パスの日付2026年12月11日を版の識別に使った。全145頁、本文頁とPDF位置は一致。台帳に固定URL、Git blob、SHA-256を記録。
- [分担](WORKERS.md)・[モデル指定](MODEL_PROVENANCE.json)。384限定で全制作担当を gpt-6.3-astra / high に統一する依頼。制作本部 hq と各担当は全員個別に明示指定。起動受理と実行値の独立確認は別。親セッションの設定取得は失敗したため、希望値で埋めず、制作本部も明示起動した。後続の本部・サイト担当にも同じ指定を使う。共通制作指示書は変更していない。
- 原典の共有先は本フォルダの `source/`。同コミットの382から一覧・overviewを共有し、384のPDF・Lean資料は公式GitHubから取得した。再開時の同一性照合は `python3 coordination/catalog-384/inventory.py`。追加で読んだLeanファイルは [LEAN_SCOPE.json](LEAN_SCOPE.json) のURLとハッシュに従う。
- 既存記事の再利用なし。新規IDで旧アンカーなし。[制作時刻・再生成](../../drafts/catalog-384/dedekind-erh/status.md)と[受領記録](review/receipt.json)を参照。分割原稿は作業用で、以後は統合版の記事・引用台帳・図を編集対象とする。

## 統合版と内容点検

| 担当 | 受領した範囲 | 別担当の照合 |
|---|---|---|
| [hq](review/author-hq.md) | 主張、全体の分岐と合流、曲線と有理数体の模型、案内 | [a](review/a.md) |
| [a](review/author-a.md) | §3、正規閉包、素数和の過剰と§20.8の帰結 | [e](review/e.md) |
| [b](review/author-b.md) | §§4–8、同じ汎関数の選択、有限読み取り・圧力 | [c](review/c.md) |
| [c](review/author-c.md) | §§9–12、タグ、有限化、算術的上界、系12.3 | [d](review/d.md) |
| [d](review/author-d.md) | §§13–20、低位・高位の桁、反射、合成と下界 | [b](review/b.md) |
| [e](review/author-e.md) | 003・379・382との関係、Leanの照合 | [hq](review/hq.md) |

[日本語記事](../../drafts/catalog-384/dedekind-erh/article.ja.md)・[英語記事](../../drafts/catalog-384/dedekind-erh/article.en.md)は同じ [原典記録](../../drafts/catalog-384/dedekind-erh/sources.json) と [引用台帳](../../drafts/catalog-384/dedekind-erh/citations.json) を使う。主結果2件と中間結果17件の主張、証明対象、全体図と各節の図、結論ごとの説明先、原典読書案内を収録。主定理と有理数体への特殊化は `proof-overview-step-3`、系の Hecke・Dirichlet と Artin は `proof-18-step-1` と `proof-18-step-2`。後者は臨界線上の極を排除しない。外部入力表の各リンクは使用段階を指す。

[日本語案内](../../drafts/catalog-384/overview/article.ja.md)・[英語案内](../../drafts/catalog-384/overview/article.en.md)・[公式順表](../../drafts/catalog-384/overview/presentation.json)・[関連原稿との接続](../../drafts/catalog-384/overview/connections.json)・[構成判断](../../drafts/catalog-384/overview/status.md)。単論文のため分類・選択UI・論文間の総括図は省略。証明の分岐は記事側に集約。003の7/8版は比較。382のアデール比較定理は直接入力。外積と対称代数の比較は背景。この区別を維持する。

## 確認の限界

1. 主な定理の仮定、評価の向き、帰着と使用箇所を調べた。各等式、全定数の一様性、極限交換、桁の回路の全場合を独立再検証していない。Appendix A の短区間の結果は主定理後の応用で、独立した証明解説の対象外。
2. 外部入力は選択した記述と適用を照合した。外部定理の証明全体は対象外。ウェブで閲覧した外部文献のうちローカルのバイナリがないものはSHA-256未取得。LOは再組版を参照し、原出版ページは未照合。未掲載の接続は未判定。
3. 公式の説明と比較用の五宣言、解答モジュールの該当箇所を区別した。紙面での零点の持上げと形式化での極の検出、紙面の極限上界と形式化で足りる有界性に注意。Lean・Comparatorは再実行していない。全145頁の形式検証を主張しない。

## 再開後に行うこと

1. [チェックリスト](RELEASE_CHECKLIST.md)とGitの状態を確認。Number theory の001–031、382–384は `src/data/catalog-subjects.json` に登録済み。分野固有の sourceCommit と他分野の版を変えず、384と1篇を既存ルートに登録する。GitHub閲覧用の固定版URLを使う。公式 overview.tex は76・144行、overview.pdf は分野が2頁、384が5頁。
2. `CatalogMarkdownOverview.astro` で `overviewSectionIds: ['papers','guide','sources']`。冒頭に日英PDF入口を設け、独立した `CATALOGINVENTORYTOKEN` を共通4列表に置換する。案内のリンク先は記事の同一アンカーを保つ。
3. [図の生成記録](../../drafts/catalog-384/dedekind-erh/diagrams/citation-build.json)と照合する。各言語の19組の自己完結TeX・SVGを `public/diagrams/catalog-384/dedekind-erh/` に同一内容で配置。定義専用の citations.*.tex は除く。同一版を再生成しない。
4. サイト本部が `npm run catalog:prepare -- --catalog 384`。このシェルでは npm が見つからず、Node 24.24.0 は `/Users/iwai/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/bin` を PATH の先頭に置いた。再開時も npm がなければ制作セットどおり `node scripts/prepare-catalog.mjs --catalog 384` が同じ処理。PDF環境は `tmp/pdf-runtime.json`。
5. 実行ごとの HANDOFF.md と画像一覧を開き、共通テスト、引用と公開コピー、日英の画面、言語切替、PC・375px、全図・図中リンク、数式、冊子2章の紙面・改頁・リンクを確認。長い主張欄、幅の広い式、外部文献の誌面とPDF位置に注意。034の表・Schnell・Log Abundance、033 Orbifold Iitaka、改訂063・051との実画面比較を残す。REVIEW_ENTRY.md を基に PREPARATION_REVIEW.md へ今回の版、担当、目視結果、残作業を追記し、第2段階で停止する。
6. 公開指示後に限り対象差分のcommit・push、Actionsと日英ページ・冊子・図・各リンクの反映を確認する。

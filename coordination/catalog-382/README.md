# 382　Arithmetic tensor geometry, periods and transcendence

**2026-12-13 公開確認済み。** [日本語版](https://masataka123.github.io/OpenAI-Math-Digest/ja/catalog/382/) ・ [英語版](https://masataka123.github.io/OpenAI-Math-Digest/en/catalog/382/) ・ [反映記録](STAGE3_COMPLETION.json)。以下は各段階の作業時点の記録。

第1段階。2026年12月13日 JST、既存の main で開始。基点は 5773f3de4af986d37deb163b81206df1b2068db2。共有作業場には開始以前から他カタログの未追跡ファイルがある。対象を限定して取り扱う。

[日本語の案内](../../drafts/catalog-382/overview/article.ja.md) ・ [English guide](../../drafts/catalog-382/overview/article.en.md) ・ [公式順表のデータ](../../drafts/catalog-382/overview/presentation.json) ・ [論文間の接続](../../drafts/catalog-382/overview/connections.json) ・ [第1段階の引継ぎ](SITE_HQ_HANDOFF.md)

## 出典と分担

- [台帳](inventory.json) は公式 CONTENTS.md の順序、overview.tex 第76・140行、overview.pdf p. 5、各原稿表紙を照合したもの。公式分野は Number theory（001–031、382–384）。サイトの分野データに382がないので第2段階で当該番号を追加する。
- [担当指示](WORKERS.md) と [起動記録](MODEL_PROVENANCE.json) を参照。制作セット1.4のうち機種と推論設定は今回の依頼を優先した。担当の共通作業は日英記事、TeX/SVG、原典と引用の記録。ひとりの担当内では原則として表の左から順に制作し、別担当の点検を引き受ける。

| 担当 | 執筆順 | 独立内容点検 | 分担理由 |
|---|---|---|---|
| hq | 01、案内、接続 | 受領と形式確認 | 104頁の共通入力、原典台帳、論文間の適用条件、Lean の範囲を集約 |
| a | 02、05 | 03、04、06 | 最長の02（218頁）と21頁の群の比較。Hodge 旗を測る側と比較を使う側を担当 |
| b | 08、07 | 02、05、案内、01 | 163頁と83頁。指数の収束円板、対数、Kummer 移動、素数の役割を区別 |
| c | 03、04、06 | 08、07 | 125頁の周期軌道と21頁・18頁の応用で、異なる入力を区別 |

原典は source/ 内の 01.pdf から 08.pdf と同名の抽出テキストを共用した。外部文献は source/external/。ローカル原典を再配布しない。照合には台帳の downloadUrl と sha256 を用いる。タイトルと表紙の日付を配布ディレクトリの日付と区別した。原典の位置は紙面とPDFの通し頁を照合。既存記事との重複は台帳とサイトデータを検索した。

## 受領先

- 01　Arithmetic tensor geometry　[日](../../drafts/catalog-382/arithmetic-tensor-geometry/article.ja.md)・[英](../../drafts/catalog-382/arithmetic-tensor-geometry/article.en.md)・[読解記録](../../drafts/catalog-382/arithmetic-tensor-geometry/sources.json)・[時間と確認範囲](../../drafts/catalog-382/arithmetic-tensor-geometry/status.md)
- 02　Adelic comparison for tensors and Hodge filtrations　[日](../../drafts/catalog-382/adelic-comparison/article.ja.md)・[英](../../drafts/catalog-382/adelic-comparison/article.en.md)・[読解記録](../../drafts/catalog-382/adelic-comparison/sources.json)・[時間と確認範囲](../../drafts/catalog-382/adelic-comparison/status.md)
- 03　Monodromy and algebraic relations among periods　[日](../../drafts/catalog-382/monodromy-periods/article.ja.md)・[英](../../drafts/catalog-382/monodromy-periods/article.en.md)・[読解記録](../../drafts/catalog-382/monodromy-periods/sources.json)・[時間と確認範囲](../../drafts/catalog-382/monodromy-periods/status.md)
- 04　Schanuel’s conjecture　[日](../../drafts/catalog-382/complex-schanuel/article.ja.md)・[英](../../drafts/catalog-382/complex-schanuel/article.en.md)・[読解記録](../../drafts/catalog-382/complex-schanuel/sources.json)・[時間と確認範囲](../../drafts/catalog-382/complex-schanuel/status.md)
- 05　The Mumford–Tate conjecture for abelian varieties　[日](../../drafts/catalog-382/mumford-tate-abelian/article.ja.md)・[英](../../drafts/catalog-382/mumford-tate-abelian/article.en.md)・[読解記録](../../drafts/catalog-382/mumford-tate-abelian/sources.json)・[時間と確認範囲](../../drafts/catalog-382/mumford-tate-abelian/status.md)
- 06　Algebraic independence of odd zeta values　[日](../../drafts/catalog-382/odd-zeta-values/article.ja.md)・[英](../../drafts/catalog-382/odd-zeta-values/article.en.md)・[読解記録](../../drafts/catalog-382/odd-zeta-values/sources.json)・[時間と確認範囲](../../drafts/catalog-382/odd-zeta-values/status.md)
- 07　The conjectures of Leopoldt and Gross–Kuz’min　[日](../../drafts/catalog-382/leopoldt-gross-kuzmin/article.ja.md)・[英](../../drafts/catalog-382/leopoldt-gross-kuzmin/article.en.md)・[読解記録](../../drafts/catalog-382/leopoldt-gross-kuzmin/sources.json)・[時間と確認範囲](../../drafts/catalog-382/leopoldt-gross-kuzmin/status.md)
- 08　The p-adic Schanuel conjecture　[日](../../drafts/catalog-382/padic-schanuel/article.ja.md)・[英](../../drafts/catalog-382/padic-schanuel/article.en.md)・[読解記録](../../drafts/catalog-382/padic-schanuel/sources.json)・[時間と確認範囲](../../drafts/catalog-382/padic-schanuel/status.md)

[日英案内の作業記録](../../drafts/catalog-382/overview/status.md) に総括図と表の採否を記載。[公式の比較用命題](LEAN_SCOPE.json) はリンク先のファイル、行範囲、blob、宣言名を固定した。Lean本体の再検証はしていない。レビュー記録は review/、再開手順は [SITE_HQ_HANDOFF.md](SITE_HQ_HANDOFF.md)。

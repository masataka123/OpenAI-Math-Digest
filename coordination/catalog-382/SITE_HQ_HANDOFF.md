# カタログ382のサイト組込み引継ぎ

**2026-12-13 公開確認済み。** [日本語版](https://masataka123.github.io/OpenAI-Math-Digest/ja/catalog/382/) ・ [英語版](https://masataka123.github.io/OpenAI-Math-Digest/en/catalog/382/) ・ [反映記録](STAGE3_COMPLETION.json)。以下は各段階の作業時点の記録。

2026-12-13 JST　制作セット1.4　カタログ本部 hq

## 作業場所と依頼範囲

- 作業先は `/Users/iwai/Desktop/GitHub/OpenAI-Math-Digest`。作業開始時の main は `5773f3de4af986d37deb163b81206df1b2068db2`。第1段階の差分は未コミット。開始時から別件の未追跡ファイルがあるので、対象を限定する。
- 今回は第1段階まで。第2段階には再開指示、第3段階には別途公開指示が必要。日英ともサイト未登録、冊子未生成。公開URL・公開commit・Actions・公開反映は未確認。公開用の差分作成や送信は行っていない。
- 機種指定は382固有。全担当 gpt-6.3-astra / high で続行する。[担当記録](MODEL_PROVENANCE.json) は本部の設定と、各別担当の明示指定の受理を区別する。起動結果が実行設定を別に返していない欄は null。制作指示書への変更はない。
- 未登録の8本を新規作成。従来記事からの流用や旧アンカーなし。原稿と記録は `drafts/catalog-382/`、`coordination/catalog-382/`。英字を冠する定理の主張・証明対象の照合に対応するため、`scripts/lib/article-guides.mjs` と `scripts/format.test.mjs` も対象。番号 A、B、A.1、H.1 を原典どおりに残す。共通の生成コマンドは同じ。

## 受領物と判定

- [台帳](inventory.json) の公式順。Arithmetic tensor geometry, periods and transcendence ／ 数論的テンソル幾何、周期と超越性、Number theory、multi。openai/math の固定版は `0a7d702ba75db81ba09de7600adeefcd637588c1`。全8本753頁。表紙日は07が2026-12-08、他は12-09、配布パスは12-11。台帳にID、URL、原稿版、頁数、SHA-256を記録。共有原典はローカルの source/。原典を再配布しない。
- [日英記事と個別記録](README.md) から各 article、sources、status へ進む。初稿は各60分以内。全記事の citations.json に主張と結論の説明先を記録。各 diagrams/ に TikZ、日英の自己完結TeXとSVG、render.py、citation-build.json がある。記事35図と案内2図を各言語で用意。
- [日本語案内](../../drafts/catalog-382/overview/article.ja.md)・[英語案内](../../drafts/catalog-382/overview/article.en.md)・[冒頭の公式順表](../../drafts/catalog-382/overview/presentation.json)・[接続の根拠](../../drafts/catalog-382/overview/connections.json)・[図の構成理由](../../drafts/catalog-382/overview/status.md)を一組として扱う。
- 01からの分岐と08での合流、03から04・05・06への異なる出力を2組の図に分けた。直接適用23件と別の帰結1件を表で詳述。04の手法を08で用いる関係、08の結果が07の対数の場合を含む関係も別に記録。後者を07の証明への入力にしない。未掲載の組は未判定。独立した分類カードや選択UIを追加しない。

| 記事 | 執筆 | 原典との独立照合 | 重点 |
|---|---|---|---|
| 01 | hq | [b](review/01.md) | 比較の係数、境界流束、二誤差、恒等テンソルの復元 |
| 02・05 | a | [b](review/b.md) | 比較と同時選択、群の一致と周期への帰結 |
| 03・04・06 | c | [a](review/a.md) | 平均消滅次数と軌道、複素指数の帰着、周期点での評価と基底 |
| 07・08 | b | [c](review/c.md) | 対数の独立性、階数、局所次元、接触と補間 |
| 案内 | hq | [b](review/overview.md) | 供給結果・仮定・使用頁、図と表、形式化の範囲 |

本部の受領検査は [receipt.json](review/receipt.json) を参照。原稿の読み出しとローカルの表示処理で、引用同期、原典と生成物のハッシュ、日英の主張・説明先、MathJax、図の原典リンク、記事間の参照先を確認した。034の冒頭表とSchnellの主張から説明への順序、033 Orbifold Iitakaの図前の文献一覧と矢印、改訂063・051の独立した命題の主張欄と主結果全体への接続を構成上の見本とした。実サイトの画面比較とPDF紙面の判定は第2段階に残る。

## 照合範囲

各原稿の証明本文、主要な入力の記述と適用箇所を照合した。外部定理の全証明、全ての補助仮定や計算を独立に検証したとの扱いはしない。記事末尾・sources.json・別担当の記録を併読する。

- 01の配線費用、02の局所解析・収束半径、03の旗の全構成や極限の一様性、04の基礎となる比較定理と実指数体の完全性の証明は全体検証の範囲外。
- 05の境界解析と降下、06の実現の高次整合性、07の近似定数・階数損失、08の全ての極限操作と輸送にも同じ留保がある。06のQuillenはWeibelの記述、08のBoschは2008年講義録で照合し、各原論文または2014年版との照合は保留。
- [公式のLean資料](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/lean/docs/382.md) と [比較対象の宣言](LEAN_SCOPE.json) を区別した。17ファイル24範囲の定理文を確認。公式が挙げる形式化と、一般のテンソル・Hodge比較・モノドロミー、Mumford–Tate予想、実指数体の決定可能性、Grossの先頭項、局所次元などの対象外を案内に明記。LeanやComparatorの再実行はしていない。

## 再開指示を受けた後の手順

1. [チェックリスト](RELEASE_CHECKLIST.md)、Git状態、台帳と受領記録を確認。公式 overview.tex 第76・140行と overview.pdf p. 5 による Number theory の範囲は001–031、382–384。現行の `src/data/catalog-subjects.json` に382がない。出典版と対象範囲を揃え、382と8本のIDを `src/data/site.mjs` などの共通ルートに登録する。未制作の他番号を掲載済みとしない。
2. 案内の `CATALOGINVENTORYTOKEN` に公式順の共通表を挿入し、タイトルと原典へのリンクを分ける。日英PDF入口を冒頭に設ける。節IDは `overviewSectionIds: ['papers','diagram-sources','comparison','orbits','schanuel','connections','sources']`。案内のリンクは記事の主張欄・証明段階に向かう。記事内の英字番号とリンクを維持する。
3. 各 `diagrams/citation-build.json` と原本を比較。同一版の図は再コンパイルせず、自己完結の `*.ja.tex`、`*.en.tex` と対応SVGを `public/diagrams/catalog-382/<paperId または overview>/` へ同一内容で配置する。定義専用の citations.*.tex を除く。変更がある組だけ各 status.md の手順で再生成する。
4. サイト本部が `npm run catalog:prepare -- --catalog 382` を実行する。今回のシェルには npm が見つからず、共通テストには `/Users/iwai/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/bin` を PATH の先頭にした。ChatGPT同梱NodeではRollupの署名検査に失敗する。再開時に npm を確認し、必要なら同じエントリ `node scripts/prepare-catalog.mjs --catalog 382` を使う。PDF環境は `tmp/pdf-runtime.json`、図は XeLaTeX、xeCJK、Harano Aji、dvisvgm。
5. この実行の HANDOFF.md・report.json・ログと画像一覧を開く。公開コピー込みの引用検査、日英PC・375px、数式、図中リンク・拡大、言語切替、原典・記事間のリンク、日英冊子の表紙・目次・案内と8記事・改頁・リンクを確認する。034・033・改訂063・051と実画面で比較。REVIEW_ENTRY.md を基に PREPARATION_REVIEW.md へ今回の版・実担当・目視結果・留保・判定を追記する。
6. 第2段階の報告で再度停止。第3段階はユーザーの公開指示後に対象差分だけをcommit・pushし、Actionsと公開サイトの日英記事・図・PDF・リンクを確認する。

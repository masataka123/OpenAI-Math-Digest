# 384　dedekind-erh　制作セット1.4

**第1段階・内容編集済み。** 2026年12月13日 JST。全員共通の初稿開始10:22、上限11:22、内容点検・統合の終了10:43:38（21分38秒）。原稿・日英図・案内・独立点検を同じ時間枠で進行した。

- [担当とモデル指定](../../../coordination/catalog-384/MODEL_PROVENANCE.json) と [分担](../../../coordination/catalog-384/WORKERS.md) を参照。制作本部 hq、執筆 hq・a–e、各範囲を別の担当が点検した。各担当の照合範囲と修正は [引継ぎの対応表](../../../coordination/catalog-384/SITE_HQ_HANDOFF.md) から参照できる。
- [日](article.ja.md)・[英](article.en.md)の単一記事、[出典](sources.json)、[共通引用](citations.json)、[生成物の照合記録](diagrams/citation-build.json)。原典の表紙は無日付、配布日2026年12月11日。Theorem 1.1 と Corollary 1.2 は p.1。各主張と証明箇所は共通引用台帳、定理・節別の照合記録は各担当の記録による。
- 構成は034 Schnell、図と引用案内は033 Orbifold Iitaka、全体の証明から各主張欄への順は改訂063と051、段階ごとの長い説明は034 Log Abundanceを参照した。原稿の著者の主張と編集側の照合は記事末尾で区別した。
- [第1段階の検査](../../../coordination/catalog-384/review/receipt.json) は日英の主張欄・証明対象・結論の説明先、共通表、引用の一致、数式、図の出典URLとハッシュを対象とした。全図を両言語で画像化し、余白・矢印・ラベルを確認した。TeXの用紙幅をSVGの外枠にも使い、左右余白を揃えた。
- 独立再検証の範囲外は各補助評価、定数・極限の全一様性、各桁の構成の全場合、Appendix A の詳説、外部定理の証明。Lean・Comparatorは再実行していない。冊子PDF、サイトと実画面の検査、公開は未実施。

## 引用と図の再生成

リポジトリ直下で Node を PATH に置き、Python 3、XeLaTeX、xeCJK、Harano Aji、TikZ、dvisvgm を使用する。本文だけの更新では図の再生成は不要。生成入力・出力が一致する組はスキップする。

```sh
node scripts/sync-citations.mjs --catalog 384
node scripts/sync-citations.mjs --catalog 384 --check --text-only
python3 drafts/catalog-384/dedekind-erh/diagrams/render.py
```

第2段階では配置後に共通処理を実行する。変更後の紙面と画面は新たに検査する。

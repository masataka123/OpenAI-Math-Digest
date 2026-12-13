# デデキントゼータ関数の拡張リーマン予想

**The extended Riemann hypothesis for Dedekind zeta functions**

開臨界帯で臨界線を外れる零点から素数和の過剰を取り出し、テンソルに整数値を記録するときの増分を評価する。原稿はこの方法で、通常のリーマン予想を含むすべての数体での主張を導く。

## 収録論文

CATALOGINVENTORYTOKEN

## 証明への入口

[証明の全体図](../dedekind-erh/article.ja.md#proof-overview)では、素数和の過剰を使う算術的上界と、独立な桁から得る幾何学的下界が、同じテンソル族に適用される箇所を示す。[有限体上の曲線との比較](../dedekind-erh/article.ja.md#proof-overview-step-4)からは、多重度を高めても補助関数の非消滅に相当する条件が必要な理由をたどれる。

## 原典・確認範囲

公式分野は **Number theory（数論、001–031、382–384）**。公式一覧と原稿は OpenAI のリポジトリの同一版（commit `0a7d702ba75db81ba09de7600adeefcd637588c1`）に固定した。原稿は全145頁で、表紙に日付の記載がないため、配布パスの2026年12月11日を版の識別に用いる。

<!-- cite:catalog -->[OpenAI Research Catalog · Number theory, Catalogue 384 · p. 5](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/overview.pdf)<!-- /cite -->

主定理・系の記述と、二つの評価を結び付ける証明箇所を照合した。[記事末尾の確認範囲](../dedekind-erh/article.ja.md#sources)では、外部入力の照合と Lean の公開資料を区別する。すべての証明の独立検証や Lean の再実行は行っていない。

<!-- cite:claims -->[Theorem 1.1, Corollary 1.2 · p. 1](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:conclusion -->[§5.4 · pp. 36–37; §20.8 · p. 142](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite -->

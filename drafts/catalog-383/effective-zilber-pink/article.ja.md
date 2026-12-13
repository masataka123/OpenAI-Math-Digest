# Effective Zilber–Pink for mixed Shimura varieties

**共通の切断で次数を足し、周期の芽で最適性を判定する**

個々の次数を抑えても、最適部分多様体が何個あるかは分からない。原稿はまず、複素係数を含む族の一つのファイバーに現れる最適部分多様体を、直積上の同じ切断で同時に捉える。次に、代数的数上の固定した問題で周期比較を使い、Chow 形式の候補が有限個に絞れることを示す。

## 1. 主要結果

$S$ は Pink の意味の複素混合志村多様体とする。純粋な場合を含み、中心や重みの定義体に追加条件を課さない。特殊部分多様体には部分データの連結成分の像とその Hecke 移動を許す。既約構成可能集合 $Z$ の閉包を含む最小の特殊部分多様体を特殊閉包 $S_Z$ とし、特殊次元と欠損を

$$
a(Z)=\dim S_Z,\qquad \delta(Z)=a(Z)-\dim Z
$$

と書く。局所閉集合 $Y$ の相対閉な既約部分多様体 $Z$ が**最適**であるとは、$Z\subsetneq W\subseteq Y$ を満たすすべての相対閉な既約 $W$ に対して $\delta(Z)<\delta(W)$ が成り立つことをいう。その全体 $\mathcal O(Y)$ は $Y$ の各成分を含む。点や、別の最適部分多様体に真に含まれるものも数える。

<!-- cite:intro -->[§1 · pp. 1–2](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Effective-Zilber-Pink-for-mixed-Shimura-varieties-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:pin-data -->[&#91;Pin90, Definition 2.1, 誌面 pp. 29–30 / PDF pp. 30–31&#93;](https://people.math.ethz.ch/~pink/ftp/phd/PinkDissertation.pdf#page=30)<!-- /cite --> <!-- cite:pin-conj -->[&#91;Pin05, Conjectures 1.1–1.3, p. 1&#93;](https://people.math.ethz.ch/~pink/ftp/AOMMML.pdf#page=1)<!-- /cite --> <!-- cite:hp -->[&#91;HP16, Definition 2.5, Lemma 2.7, pp. 6–7&#93;](https://arxiv.org/pdf/1409.0771#page=6)<!-- /cite -->

### Theorem 1.1 — 全最適部分多様体の次数和

$S$ と射影空間への局所閉埋込みを固定する。ある再帰関数 $F_S$ が存在し、次数が $d$ 以下の任意の既約局所閉複素部分多様体 $Y\subseteq S$ について、射影閉包の次数を用いて

$$
\sigma(Y):=\sum_{Z\in\mathcal O(Y)}\deg Z\le F_S(d).
$$

特に $Y$ の係数の高さや定義体は引数に入らない。$Y$ が Hodge 一般、すなわち $S_Y$ が連結成分ならば、余次元が $\dim Y$ を超える特殊部分多様体上の点は、次数が $F_S(d)$ 以下の $Y$ の真の相対閉部分集合に含まれる。

<!-- cite:bound -->[Theorem 1.1 · p. 1](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Effective-Zilber-Pink-for-mixed-Shimura-varieties-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:pink -->[§4.2 · pp. 14–15](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Effective-Zilber-Pink-for-mixed-Shimura-varieties-December-11-2026/paper.pdf)<!-- /cite -->

### Theorem 1.2 — 欠損と特殊閉包を伴う列挙

合同レベルの連結な混合志村多様体 $S$ と、その標準模型上の $\overline{\mathbb Q}$ 上定義された局所閉射影埋込みを固定する。数体係数の多項式方程式の有限ブール結合で局所閉集合 $X\subseteq S$ を与える。$X$ は可約でもよい。すべての複素最適部分多様体 $Z$ を、$\delta(Z)$ と $S_Z$ とともに列挙できる。出力する多様体は $\overline{\mathbb Q}$ 上で与えられる。

<!-- cite:listing -->[Theorem 1.2 · p. 2](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Effective-Zilber-Pink-for-mixed-Shimura-varieties-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:listproof -->[Proposition 17.1 · pp. 151–154](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Effective-Zilber-Pink-for-mixed-Shimura-varieties-December-11-2026/paper.pdf)<!-- /cite -->

## 図の矢印に付した引用

<!-- reference-guide -->
略号のない定理・補題・節・式番号は本原稿 [Effective Zilber–Pink for mixed Shimura varieties](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Effective-Zilber-Pink-for-mixed-Shimura-varieties-December-11-2026/paper.pdf) を指します。外部入力には次の略号を使います。

- [Pin90](https://people.math.ethz.ch/~pink/ftp/phd/PinkDissertation.pdf) Richard Pink — *Arithmetical Compactification of Mixed Shimura Varieties*：混合志村データの範囲。1990, ETH Zürich PDF。
- [Pin05](https://people.math.ethz.ch/~pink/ftp/AOMMML.pdf) Richard Pink — *A Common Generalization of the Conjectures of André-Oort, Manin-Mumford, and Mordell-Lang*：特殊閉包と三つの予想の定式化。2005-04-17。
- [HP16](https://arxiv.org/pdf/1409.0771) P. Habegger and J. Pila — *O-minimality and certain atypical intersections*：最適性と非典型交叉の関係。arXiv:1409.0771v1 (2014)。
- [OpenAI26d](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Adelic-comparison-for-tensors-and-Hodge-filtrations-December-11-2026/paper.pdf) OpenAI — *Adelic comparison for tensors and Hodge filtrations*：テンソルの局所比較と次元項の回収。2026-12-09。
- [Iko15](https://arxiv.org/pdf/1310.8424) Hideaki Ikoma — *On the concavity of the arithmetic volumes*：擬有効性を判定する数論的交点。arXiv:1310.8424v3 (2014)。
- [OpenAI26e](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Monodromy-and-algebraic-relations-among-periods-December-11-2026/paper.pdf) OpenAI — *Monodromy and algebraic relations among periods*：一般ファイバーが有限な被覆上での高さの同時近似。2026-12-09。

各引用に結果番号とページを付します。誌面番号とPDF内の位置が異なる場合は両方を示します。GitHubの閲覧リンクではページ位置への自動移動を前提としません。
<!-- /reference-guide -->

## 2. Theorem 1.1 の証明 — 複素係数の族から有限個の Chow 形式へ

<!-- proof-target:1 -->証明対象：[Theorem 1.1 · p. 1](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Effective-Zilber-Pink-for-mixed-Shimura-varieties-December-11-2026/paper.pdf)<!-- /proof-target -->

**証明の道筋。** [Theorem 3.1](#theorem-3-1) で次数ごとに一つの代数的数上の問題を作る。[Proposition 8.1](#proposition-8-1) は [Theorem 7.6](#theorem-7-6) の有限精度の比較を使い、被覆上の各最適部分多様体の次数と Chow 点の算術量を抑える。ここで初めて個数が抑えられ、射影と埋込みの変更で元の次数和に戻れる。

![複素入力を一つの直積に移し、被覆上で数えて次数和を戻す](diagrams/bound.ja.svg)

### 1. 係数を変数にしてから被覆を取る

連結成分の代数的数上の埋込み $\iota$ で考える。次数 $d$ に応じた直積 $S^r$ に閉集合 $X_d$ を作ると、[共通切断の議論](#proof-2) により $\sigma(Y)\le\sigma(X_d)$ となる。滑らかな有限レベル被覆 $p:\widetilde S\to S$ を取り、$(p^r)^{-1}X_d$ を下の座標も含むグラフに埋め込む。有限性で次元が保たれ、共通の持ち上げで特殊閉包が対応する。各最適部分多様体は上の最適部分多様体の像であり、Segre 射影で次数は増えない。

<!-- cite:family -->[Theorem 3.1 · pp. 10–11](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Effective-Zilber-Pink-for-mixed-Shimura-varieties-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:level -->[Lemma 2.5 · p. 9](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Effective-Zilber-Pink-for-mixed-Shimura-varieties-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:transfer -->[Corollary 4.2, (4.3) · p. 14](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Effective-Zilber-Pink-for-mixed-Shimura-varieties-December-11-2026/paper.pdf)<!-- /cite -->

### 2. 三つの上界で候補の総数を抑える

代数的数上の入力 $X$ では、$Z\in\mathcal O(X)$ は $X\cap S_Z$ の成分である。より大きい成分では特殊次元が増えず、欠損が下がるからである。特殊部分多様体が $\overline{\mathbb Q}$ 上定義されるので $Z$ もそうなる。これが被覆上で Proposition 8.1 を全複素解に使える理由である。

$\mathbb P^N$ 内で次数、正規化 Chow 座標の絶対次数、絶対対数高さの上界を順に $M,Q,H$ とする。各座標の原始最小多項式の係数は $A=2^{Q+2QH}$ 以下で、根の候補は高々 $J=Q^2(2A+1)^{Q+1}$ 個である。係数位置は $L=\binom{N+M}{N}^{N+1}$ 個以下で、次元・次数を選び、最後に各次数を掛ければ

$$
\sigma(X)\le (N+1)M^2(1+J)^L.
$$

<!-- cite:closure -->[Lemmas 2.2–2.3 · pp. 7–8](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Effective-Zilber-Pink-for-mixed-Shimura-varieties-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:individual -->[Proposition 8.1 · p. 35](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Effective-Zilber-Pink-for-mixed-Shimura-varieties-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:count -->[Lemma 4.1, (4.1) · p. 13](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Effective-Zilber-Pink-for-mixed-Shimura-varieties-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:transfer -->[Corollary 4.2, (4.3) · p. 14](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Effective-Zilber-Pink-for-mixed-Shimura-varieties-December-11-2026/paper.pdf)<!-- /cite -->

### 3. 固定データを明示し、埋込みを戻す

計算には被覆上の標準周期の正しい有限記録と代数的な被覆写像を固定する。純粋商の随伴表現に、冪零度が高々二のユニポテント根基を捉えるファイバー内の道の相対コホモロジーを加える。得られた系の引き戻しの直和を取れば、$r$ が変わっても同じ記録を使える。任意の方程式から志村構造を認識する手続きは与えていない。

別の固定複素埋込み $\iota'$ へはグラフの次数と Bézout から両方向の次数比較定数 $c,c'$ をとり、$F_{\iota'}(d)=cF_\iota(c'd)$ とする。複素係数の等号判定は不要で、埋込みを動かす一様計算には比較データが要る。零次元成分での定数を $1$ とし、有限個の成分で最大を取る。

<!-- cite:data -->[§6.3 · pp. 20–21](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Effective-Zilber-Pink-for-mixed-Shimura-varieties-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:exist -->[Proposition 6.8 · pp. 21–25](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Effective-Zilber-Pink-for-mixed-Shimura-varieties-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:assembly -->[Theorem 1.1 (proof) · p. 38](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Effective-Zilber-Pink-for-mixed-Shimura-varieties-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:changes -->[§5 · p. 15](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Effective-Zilber-Pink-for-mixed-Shimura-varieties-December-11-2026/paper.pdf)<!-- /cite -->

### 4. 欠損の閾値から Pink の定式化へ

$A=S_Y$ または周囲の連結成分とする。特殊な $T\subseteq A$ との交叉成分 $Z$ が $\dim Z>\dim Y+\dim T-\dim A$ を満たせば $\delta(Z)<\dim A-\dim Y$ である。逆にこの欠損条件で極大なものは $T=S_Z$ として交叉成分になる。$A=S_Y$ ならこれらは真の最適部分多様体のうち包含で極大なもので、$a(x)<\delta(Y)$ なる点を覆う。Hodge 一般の場合にはこれが Theorem 1.1 に付記した非稠密性を与える。さらに $a(x)\le j$ なる点集合の閉包の各成分にはその集合が稠密なので、同じ議論により各成分の欠損は $j$ 以下である。

<!-- cite:pink -->[§4.2 · pp. 14–15](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Effective-Zilber-Pink-for-mixed-Shimura-varieties-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:pin-conj -->[&#91;Pin05, Conjectures 1.1–1.3, p. 1&#93;](https://people.math.ethz.ch/~pink/ftp/AOMMML.pdf#page=1)<!-- /cite --> <!-- cite:hp -->[&#91;HP16, Definition 2.5, Lemma 2.7, pp. 6–7&#93;](https://arxiv.org/pdf/1409.0771#page=6)<!-- /cite -->

## 3. Theorem 3.1 の証明 — 一つの切断で全候補を捉える

<!-- proof-target:2 -->証明対象：[Theorem 3.1 · pp. 10–11](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Effective-Zilber-Pink-for-mixed-Shimura-varieties-December-11-2026/paper.pdf)<!-- /proof-target -->

<!-- statement:theorem-3-1 -->
### Theorem 3.1 — 代数的数上の一つの閉集合への帰着

連結な混合志村多様体 $S$ の標準模型に $\overline{\mathbb Q}$ 上の局所閉埋込み $S\hookrightarrow\mathbb P^n$ を固定する。整数 $d\ge1$ に対し、埋め込まれた $S$ の方程式だけから整数 $r$ と $\overline{\mathbb Q}$ 上の可約でもよい閉部分多様体 $X_d\subseteq S^r$ を構成できる。直積データの特殊部分多様体と Segre 次数で測ると、$\deg Y\le d$ の任意の既約局所閉 $Y\subseteq S_{\mathbb C}$ について $\sigma(Y)\le \sigma(X_d)$ である。

<!-- cite:family -->[Theorem 3.1 · pp. 10–11](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Effective-Zilber-Pink-for-mixed-Shimura-varieties-December-11-2026/paper.pdf)<!-- /cite -->
<!-- /statement -->

![同じ係数でファイバーを反復し、欠損の増加で共通切断を強制する](diagrams/section.ja.svg)

### 1. 係数も特殊閉包を持つ空間に置く

$\dim S>0$ とする。$h=\binom{n+d}{n}$ と置く。射影閉包の外の点は、その点と閉包を分離する超曲面への線形射影を使って次数 $d$ の式で分離できる。したがって次数 $d$ の斉次式 $h$ 本で足りる。Noether 正規化で $S$ 内の曲線からの有限全射 $f:C\to\mathbb A^1$ を取り、$t=h^2$ 個の係数を $B=C^t$ の各成分での $f$ の値とする。得られる族 $X\subseteq B\times S$ のあるファイバー $X_b$ が $Y$ の $S$ 内の閉包になる。相対閉な最適部分多様体を閉包に移しても最適性と次数は保たれる。

<!-- cite:open -->[§3.1, (3.2) · p. 11](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Effective-Zilber-Pink-for-mixed-Shimura-varieties-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:universal -->[§3.3 · pp. 12–13](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Effective-Zilber-Pink-for-mixed-Shimura-varieties-December-11-2026/paper.pdf)<!-- /cite -->

### 2. 切断に現れない成分を順に選ぶ

$R_i=X^{\times_B i}$、$R_0=B$、$m=t+1$ とする。$\mathcal O(R_m)$ が無限なら求める上界との比較は自明なので有限とする。各 $T\in\mathcal O(R_m)$ に対して最初の $i$ 点と係数への射影の $R_i$ 内の閉包を $T_i$ とする。$\mathcal O(X_b)$ の有限部分集合を取り、直前までの組 $b_{i-1}$ を固定する。どの $T_i(b_{i-1})$ の成分でもない $Z_i$ がそのリストにあれば、$Z_i$ 上の非常に一般の点を加える。反復も許して全選択に対し、各組の特殊次元が対応する積の特殊次元と等しくなるよう点を選べる。

<!-- cite:slice -->[Lemma 3.2 · pp. 11–12](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Effective-Zilber-Pink-for-mixed-Shimura-varieties-December-11-2026/paper.pdf)<!-- /cite -->

### 3. パラメータで失える次元を超える

$m$ 回続けば $P=\{b\}\times\prod_i Z_i$ を含み、$\delta(T)\le\delta(P)$ なる最大次元の $T$ を取ると、これは最適である。各切断には $Z_i$ を真に含む成分 $W_i$ がある。$Z_i$ の最適性で $\delta(W_i)\ge\delta(Z_i)+1$ となる。因子間の特殊関係があっても、射影 $\pi$ による差 $a(D)-a(\pi D)$ は包含に関して単調である。同じ持ち上げで射影の Lie 核の負の第一指数部分を比較できるためである。

最後の因子を忘れる射影と、その因子だけを残す射影に順に適用する。$\Delta_i(D)=a(D_i)-a(D_{i-1})$ と書けば

$$
\begin{aligned}
\Delta_i(T)-\Delta_i(P)&\ge a(W_i)-a(Z_i)\\
&\ge 1+\dim T_i-\dim T_{i-1}-\dim Z_i.
\end{aligned}
$$

総和は $\delta(T)-\delta(P)\ge m-\dim T_0\ge1$ を与え矛盾する。よって途中で同じ切断に全候補が現れる。射影と線形切断により各 $T$ の寄与は $\deg T$ 以下である。任意の有限部分集合でこの上界を得るので $\sigma(X_b)\le\sigma(R_m)$。$r=t+m$、$X_d=\overline{R_m}^{\,S^r}$ とすればよい。$\dim S=0$ なら $r=1$、$X_d=S$ とする。

<!-- cite:projection -->[Lemma 2.4, (2.1) · pp. 8–9](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Effective-Zilber-Pink-for-mixed-Shimura-varieties-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:increment -->[(3.4)–(3.5) · p. 12](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Effective-Zilber-Pink-for-mixed-Shimura-varieties-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:universal -->[§3.3 · pp. 12–13](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Effective-Zilber-Pink-for-mixed-Shimura-varieties-December-11-2026/paper.pdf)<!-- /cite -->

## 4. Proposition 8.1 の証明 — 周期の近似関係が与える拡大を排除する

<!-- proof-target:3 -->証明対象：[Proposition 8.1 · p. 35](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Effective-Zilber-Pink-for-mixed-Shimura-varieties-December-11-2026/paper.pdf)<!-- /proof-target -->

<!-- statement:proposition-8-1 -->
### Proposition 8.1 — 個々の Chow 点の上界

レベル構造を備えた正しい有限表示と、$\overline{\mathbb Q}$ 上の局所閉入力 $X$ を与える。$\overline{\mathbb Q}$ 上定義された各最適部分多様体について、次数、正規化 Chow 座標が生成する体の絶対次数、Chow 点の対数射影高さを抑える整数を計算できる。証明探索の各実現では、一般の Hodge 旗軌道の次元 $d_A$ を用いて $d_A-\dim A$ により欠損を測る。標準変分とその直積上の直和では $d_A=a(A)$ である。

<!-- cite:individual -->[Proposition 8.1 · p. 35](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Effective-Zilber-Pink-for-mixed-Shimura-varieties-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:flag -->[Proposition 2.6 · pp. 9–10](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Effective-Zilber-Pink-for-mixed-Shimura-varieties-December-11-2026/paper.pdf)<!-- /cite -->
<!-- /statement -->

![近似関係から作った拡大の欠損を接方向の補正によって抑える](diagrams/individual.ja.svg)

### 1. 点と接方向の双方を選ぶ

最適な $Z$ の三量と $2$ を抑える最小の整数を $B$ とし、固定標識で一般 Hodge テンソルを検出する各空間に整ベクトルの有理基底を取る。その成分を一斉に抑える最小の整数 $H\ge2$ と合わせ、$u=\max(B,H)$ が無限大と仮定する。$H$ 自体が大きくても成分の対数高さは $\log u$ 以下なので、[有限精度の比較](#proof-4) で使える低複雑度の方程式を与える。

$Z$ の局所パラメータ表示で、$Z$ 上恒等的に消えない低複雑度の底の式には下界を確保する。さらに周期グラフ $p(z)=(x(z),c(x(z)))$ 上で、無視できるほど小さいフレーム多項式の値に対し、その $z$ 微分も同じ意味で小さい点を選ぶ。前者は零点を避ける格子点選択、後者は微分だけが大きい例外集合の体積評価と可算飽和性を使う。

<!-- cite:detector -->[Lemmas 6.1–6.2 · pp. 17–18](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Effective-Zilber-Pink-for-mixed-Shimura-varieties-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:sample -->[Lemmas 8.2–8.3 · pp. 35–36](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Effective-Zilber-Pink-for-mixed-Shimura-varieties-December-11-2026/paper.pdf)<!-- /cite -->

### 2. 旗の二つの速度を比較する

$p$ の剰余の低複雑度軌跡を $T$、底の対応する軌跡から $X$ 内の相対閉包を取ったものを $Y$ とする。第一の選択で $Z\subseteq Y$。$\pi(x',\sigma)=(x',\sigma^{-1}F_{\rm dR}(x'))$ と置く。$Z$ の一般群の次元 $d_Z$ の旗軌道の有限個の閉包に旗が入る条件は、検出テンソルから低複雑度の式で書ける。これは $p$ で成り立つので $T$ 上でも成り立つ。

グラフ上の gap をもつ代表 $q$ で、第二の選択と可逆小行列式の逆数の制御により、$\dim Z$ 本の微分を $T_qT$ 内の水平ベクトルに補正できる。底への射影は独立なままである。動くフレームと平坦フレームでの旗の速度差は、Theorem 7.6(ii) により階数 $d_Y$ をもち、この補正した方向で消える。したがって

$$
d_Y+\dim Z\le\operatorname{rank}(d\pi|_{T_qT})
\le\dim\pi(T)\le\dim Y+d_Z.
$$

すなわち $\delta(Y)\le\delta(Z)$ なので最適性が $Y=Z$ を強制する。

<!-- cite:comparison -->[Theorem 7.6 · pp. 33–34](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Effective-Zilber-Pink-for-mixed-Shimura-varieties-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:dimension -->[§8.2 · pp. 37–38](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Effective-Zilber-Pink-for-mixed-Shimura-varieties-December-11-2026/paper.pdf)<!-- /cite -->

### 3. 標準上界を計算可能性に変える

$Y=Z$ の低複雑度の式から $B\le u^{o(1)}$ を得る。同じ $Z$ に元の標識で Theorem 7.6(i) を適用し、分母を払えば $H\le u^{o(1)}$。これは $u$ の選び方と矛盾する。各実現の各最適解で標準整数の上界が得られた。固定した有限理論から、全実現・全対象について $B\le n$ を示す具体的な整数 $n$ 付きの証明を探索する。停止しなければ、条件の単調性とコンパクト性により、すべての標準整数を超える同一の反例をもつ可算飽和モデルが存在してしまう。この停止論証は実行時間の評価を与えない。

<!-- cite:search -->[Lemma 7.1, (7.1) · p. 27](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Effective-Zilber-Pink-for-mixed-Shimura-varieties-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:dimension -->[§8.2 · pp. 37–38](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Effective-Zilber-Pink-for-mixed-Shimura-varieties-December-11-2026/paper.pdf)<!-- /cite -->

## 5. Theorem 7.6 の証明 — 共役点での比較と平均消滅次数

<!-- proof-target:4 -->証明対象：[Theorem 7.6 · pp. 33–34](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Effective-Zilber-Pink-for-mixed-Shimura-varieties-December-11-2026/paper.pdf)<!-- /proof-target -->

<!-- statement:theorem-7-6 -->
### Theorem 7.6 — 有限精度での比較

Definition 6.7 の path-geometric 系を固定する。これは稠密開集合上の有限エタール被覆後、指定された重み零の係数系をもつ相対次元 $r$ の滑らかなアフィン族の $r$ 次コホモロジーの Tate 捻りの有限直和の部分商として、Betti・de Rham・$2$ 進の三実現で整合的に表示できる系である。レベルを取り、Tate 直和因子を加え、§6.2 の扇形で標識を固定する。以下は通常の可算飽和拡大と、§7.3 の固定データを備えた証明探索用の可算飽和モデルの双方で成り立つ。

無限大の尺度 $u$ で、記述長・多項式次数・共通係数体の絶対次数・対数高さがすべて $u^{o(1)}$ 以下なら低複雑度と呼ぶ。標準の $g\ge0$ に対し、$z$ が $\log^+|z|\le u^{g+o(1)}$ を満たせば moderate、零または逆数が moderate でなければ negligible とする。後者を法とする剰余を取り、低複雑度の多項式の値が negligible なら必ず零となる代表を gap をもつ代表と呼ぶ。その代表を含む最小の低複雑度の閉軌跡が剰余の軌跡である。moderate の条件は逆行列と境界の局所方程式の逆数を含む座標に課し、補助座標の個数は標準有限とする。代表を移す際は少し広い扇形内で標識を接続する。

1. 低複雑度の既約 $X$ の任意の滑らかな点で標識を取る。固定された直和・テンソル積・正負の Tate 捻りによる構成で、一般 Hodge ベクトルには分子・分母が $u^{o(1)}$ 以下の有理基底がある。分子・分母が $u^{O(1)}$ 以下の一般 Hodge ベクトルの比較像は、滑らかな部分に沿って接続すると低複雑度の稠密開集合上の低複雑度の有理切断になる。一般 Mumford–Tate 群 $M_X$ とその上での比較トーサー $cM_X$ も低複雑度で記述できる。
2. 周期グラフ上の moderate な組 $p=(x,c(x),w)$ を取り、$p,x$ の剰余の軌跡をそれぞれ $Y,X$ とする。$w$ は補助座標である。$\Phi=c(x)^{-1}\sigma$、$\Omega=\Phi^{-1}d\Phi$ とおく。$p$ の剰余の gap をもつ任意の代表 $q$ で $\Phi|_Y$ は局所的に $M_X$ への沈め込みであり、$\Omega_q(T_qY)=\operatorname{Lie}(M_X)_{\mathbb C}$。グラフ上にも gap をもつ代表が存在する。

<!-- cite:pg -->[Definitions 6.4–6.5, 6.7 · pp. 19–20](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Effective-Zilber-Pink-for-mixed-Shimura-varieties-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:regimes -->[§§7.1–7.3 · pp. 26–29](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Effective-Zilber-Pink-for-mixed-Shimura-varieties-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:low -->[§§7.4–7.5 · pp. 29–33](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Effective-Zilber-Pink-for-mixed-Shimura-varieties-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:comparison -->[Theorem 7.6 · pp. 33–34](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Effective-Zilber-Pink-for-mixed-Shimura-varieties-December-11-2026/paper.pdf)<!-- /cite -->
<!-- /statement -->

![複数の埋込みで測定値を揃え、短いテンソルと比較写像の全階数を得る](diagrams/comparison.ja.svg)

### 1. テンソルの局所評価を全場所で平均する

§§10–13 では横断的な旗を生成し、フィルトレーションの指数を有限群上の測定値に反映させる。Theorem 11.4 は、数体の複素埋込みを指定した有限個の集合のそれぞれから一つずつ選び、あらかじめ指定した測定値を一致させる。異なる呼出しの高さと付帯費用の和を、最小集合の質量 $\delta$ と尺度 $k$ に対し $\delta k^\alpha$ 以下に保つことが条件の一つである。

その体積評価で、数体上の非零係数テンソルに $P_v\le H+\lambda\log F_v$ を使う。無限素点で作用素ノルムから Frobenius ノルムへ移る次元損失を抑えるため、極大係数の左右の指定脚を逆向きに動かす。両側の総次元が等しいので bridge 不等式で主要な次元項を加重平均に回収できる。比較の差とノルム評価の余りの和が非負なので、全体で平均した後に指定された集合へ制限できる。

<!-- cite:generate -->[Theorem 10.11 · p. 61](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Effective-Zilber-Pink-for-mixed-Shimura-varieties-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:measure -->[Proposition 11.2 · pp. 75–76](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Effective-Zilber-Pink-for-mixed-Shimura-varieties-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:available -->[Theorem 11.4, (11.6) · p. 77](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Effective-Zilber-Pink-for-mixed-Shimura-varieties-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:volume -->[Proposition 13.6 · pp. 123–126](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Effective-Zilber-Pink-for-mixed-Shimura-varieties-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:adelic -->[&#91;OpenAI26d, Theorem A.1(3), p. 6&#93;](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Adelic-comparison-for-tensors-and-Hodge-filtrations-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:upper -->[(13.16) · p. 124](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Effective-Zilber-Pink-for-mixed-Shimura-varieties-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:bridge -->[&#91;OpenAI26d, Proposition A.12, p. 26&#93;](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Adelic-comparison-for-tensors-and-Hodge-filtrations-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:bridgeuse -->[(13.17) · p. 125](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Effective-Zilber-Pink-for-mixed-Shimura-varieties-December-11-2026/paper.pdf)<!-- /cite -->

### 2. 一つの閉点の共役を複数の枝に配る

正次元の場合、小さい多重円板への集中を妨げる小切断を Lemma 14.2 で排除する。得られた非擬有効な算術因子に Ikoma の判定を使い、双有理模型上で負の交点数を実現する豊富な算術因子を得る。被覆へ引き戻すと豊富性が失われ得るので、支配的で一般ファイバーが有限な射による引き戻しにも適用できる高さの同時近似を使う。こうして同じ閉点で射影の高さを抑えつつ各指定枝に十分な共役を確保し、測定に必要な質量条件を満たす。

<!-- cite:ikoma -->[&#91;Iko15, Theorem 6.4(1)(iii), p. 29&#93;](https://arxiv.org/pdf/1310.8424#page=29)<!-- /cite --> <!-- cite:height -->[&#91;OpenAI26e, Lemma 2.5, p. 11&#93;](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Monodromy-and-algebraic-relations-among-periods-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:arithmetic -->[§14.1, (14.4) · pp. 129–131](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Effective-Zilber-Pink-for-mixed-Shimura-varieties-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:packets -->[Lemma 14.1 · pp. 128–131](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Effective-Zilber-Pink-for-mixed-Shimura-varieties-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:returns -->[Corollary 14.3 · pp. 131–132](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Effective-Zilber-Pink-for-mixed-Shimura-varieties-December-11-2026/paper.pdf)<!-- /cite -->

### 3. 短い基底と比較切断を得る

$2$ 進数論軌道の張る空間と格子指数の評価、数論像の Zariski 閉包と一般群の比較を用いる。単位元での評価の移動を消す方程式から群の低次数の関係式を取り、固定ベクトルの方程式を解けば (i) の短い基底が得られる。

低複雑度の点で比較像の一座標 $z$ が低複雑度でなければ、尺度を調整し $y\mapsto y^2$ の $z^2$ 上の二つの枝を使える。$(v,1)$ の張る直線が補助超平面に入るのは $+z$ 側だけなので、両側の測定値に正の差が生じ、移送と矛盾する。こうして得た初期値から、水平切断のグラフの次数を抑え、有限ジェットで補間する。検出テンソルの像を指定した方程式が比較トーサーを切り出す。

<!-- cite:orbit -->[Proposition 15.1 · p. 134](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Effective-Zilber-Pink-for-mixed-Shimura-varieties-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:group -->[Theorem 15.3 · pp. 136–138](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Effective-Zilber-Pink-for-mixed-Shimura-varieties-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:short -->[Proposition 15.4 · pp. 138–139](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Effective-Zilber-Pink-for-mixed-Shimura-varieties-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:sheets -->[Theorem 15.5 · pp. 139–140](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Effective-Zilber-Pink-for-mixed-Shimura-varieties-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:section -->[Proposition 15.6 · pp. 140–141](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Effective-Zilber-Pink-for-mixed-Shimura-varieties-December-11-2026/paper.pdf)<!-- /cite -->

### 4. 階数不足が強制する大きな消滅次数を排除する

$h=\dim M_X$ とし、群上の次数 $d_0$ 以下の多項式の空間を $Q$、$q_0=\dim Q$ とする。$\Phi$ の階数が $h$ 未満なら、$\Phi(\cdot)^{-1}\Phi(b)$ に沿う $n$ 次までの消滅条件は低次元の像の芽上で測れる。消滅次数を $n$ で打ち切ったフィルトレーションの平均 $\mu$ は

$$
\mu\ge n-\frac{\binom{n+h-1}{h}}{q_0},
\qquad q_0\ge\binom{d_0+h}{h}.
$$

一方、単位元での評価は正の段を消し、数論的移動は双対を張る。動く芽のジェットを固定した有限種類の系で実現し、移動した各行を別の埋込みで元の評価に移す。各行の上界から $\mu\le 4Cd_0/\lambda$ を得る。ここで $\lambda>0$ は測定の有効な長さの下界で、$C,\lambda$ は $d_0,n$ に依存しない。$A>4C/\lambda$ を固定し $n=Ad_0$ とすると下界の減算項は有界で矛盾する。よって階数は最大である。(i) から像が局所的に群内に入るので、沈め込みを使って $\Phi=1$ まで無視できる変位で戻せる。これが (ii) のグラフ上の代表である。

<!-- cite:jet -->[Lemma 16.1, (16.2) · p. 143](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Effective-Zilber-Pink-for-mixed-Shimura-varieties-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:mean -->[§16.3, (16.3)–(16.7) · pp. 143–145](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Effective-Zilber-Pink-for-mixed-Shimura-varieties-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:jetcalc -->[§§16.4–16.6 · pp. 145–151](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Effective-Zilber-Pink-for-mixed-Shimura-varieties-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:lift -->[Lemma 7.7, (7.4) · p. 34](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Effective-Zilber-Pink-for-mixed-Shimura-varieties-December-11-2026/paper.pdf)<!-- /cite -->

## 6. Theorem 1.2 の証明 — 芽上の Hodge 条件で候補を選別する

<!-- proof-target:5 -->証明対象：[Theorem 1.2 · p. 2](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Effective-Zilber-Pink-for-mixed-Shimura-varieties-December-11-2026/paper.pdf)<!-- /proof-target -->

滑らかなレベル被覆上で $X$ の逆像を考える。有限記録には代数的な接続、Betti 標識、生成系の微分形式と双対サイクル、実現の定義体の次数上界等が入る。記録の整合性は入力の前提であり、周期値の無限表は使わない。

<!-- cite:data -->[§6.3 · pp. 20–21](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Effective-Zilber-Pink-for-mixed-Shimura-varieties-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:exist -->[Proposition 6.8 · pp. 21–25](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Effective-Zilber-Pink-for-mixed-Shimura-varieties-December-11-2026/paper.pdf)<!-- /cite -->

![Chow 候補について周期の零判定と芽の検査を行い、最適解と特殊閉包を降ろす](diagrams/listing.ja.svg)

### 1. 分離評価で周期の零判定を有限化する

Proposition 8.1 と Lemma 4.1 で得た各係数配列から超平面の入射条件で閉集合を作り、入力と交わらせ、既約成分に分けて重複を除く。偽の Chow 形式が混じっていても、真の最適解は必ず残る。候補 $A$ 上の滑らかな代数的点 $x$ で、Lemma 17.2 は一般 Hodge ベクトルの基底の大きさを抑え、各 $\overline{\mathbb Q}$ 係数多項式 $P$ に対して

$$
P(c(x))=0\quad\text{or}\quad |P(c(x))|\ge 2^{-n}
$$

となる $n$ を計算する。非零値が任意の標準精度より小さい反例では $u=-\log|P(c(x))|$、$g=0$ と置く。Theorem 7.6(ii) のグラフ代表は代数的な底 $x$ と枝が固定されているため元の点に一致し、gap が値を零にしてしまう。Lemma 7.1 の探索で得た $n$ に対し、平行移動と積分で誤差 $2^{-n-2}$ 未満の近似を計算すれば判定できる。

<!-- cite:count -->[Lemma 4.1, (4.1) · p. 13](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Effective-Zilber-Pink-for-mixed-Shimura-varieties-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:list -->[§17.4 · pp. 153–154](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Effective-Zilber-Pink-for-mixed-Shimura-varieties-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:separate -->[Lemma 17.2 · pp. 151–152](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Effective-Zilber-Pink-for-mixed-Shimura-varieties-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:numeric -->[§17.2 · pp. 152–153](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Effective-Zilber-Pink-for-mixed-Shimura-varieties-December-11-2026/paper.pdf)<!-- /cite -->

### 2. 一点に余分な Hodge テンソルがある場合を除く

$a(x)$ は $a(A)$ より小さくなり得る。検出に必要な有限個の構成 $\rho$ で、大きさの上界内の有理ベクトル $v\in W_0$ について $\rho(\sigma)v\in F^0_{\rm dR}$ が水平な芽上で持続するか調べる。条件のイデアル $I_0$ を水平微分 $D_i$ で

$$
I_{j+1}=I_j+\sum_i(D_i f:f\in I_j)
$$

と拡大する。Noether 性で安定し、Gröbner 基底で停止を検出できる。安定したイデアルの生成元を $(x,c(x))$ で検査すれば全微分の消滅が分かる。残ったベクトルの共通安定化群が一般群 $M_A$ である。その Lie 代数の旗への作用の階数を $x$ で計算し、$a(A)$ と $\delta(A)$ を得る。

<!-- cite:detector -->[Lemmas 6.1–6.2 · pp. 17–18](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Effective-Zilber-Pink-for-mixed-Shimura-varieties-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:separate -->[Lemma 17.2 · pp. 151–152](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Effective-Zilber-Pink-for-mixed-Shimura-varieties-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:germ -->[§17.3 · p. 153](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Effective-Zilber-Pink-for-mixed-Shimura-varieties-December-11-2026/paper.pdf)<!-- /cite -->

### 3. 有限リストの中だけで最適性を判定する

$A\subsetneq B$ かつ $\delta(B)\le\delta(A)$ なる候補 $B$ があれば $A$ を捨てる。こうした拡大が複素数上で一つでも存在すれば、その中で最大次元のものは最適であり、既に候補にある。ゆえに可約入力でも候補間の比較で十分である。空集合では空リストを返す。

<!-- cite:list -->[§17.4 · pp. 153–154](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Effective-Zilber-Pink-for-mixed-Shimura-varieties-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:hp -->[&#91;HP16, Definition 2.5, Lemma 2.7, pp. 6–7&#93;](https://arxiv.org/pdf/1409.0771#page=6)<!-- /cite -->

### 4. 特殊閉包を求めて重複なく降ろす

残った $A$ を含む $\overline{\mathbb Q}$ 上の閉既約 $Y$ を列挙し、$\dim Y=a(Y)=a(A)$ で停止する。第一の等号から $Y$ は特殊であり、第二の等号から $Y=S_A$ である。$S_A$ 自身が代数的数上にあるので停止する。有限レベル写像は欠損を保ち特殊閉包を特殊閉包に写す。下で像の重複を除き、各射影閉包の被約 Chow 方程式と対応する局所閉な周囲の集合で出力する。

<!-- cite:list -->[§17.4 · pp. 153–154](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Effective-Zilber-Pink-for-mixed-Shimura-varieties-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:level -->[Lemma 2.5 · p. 9](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Effective-Zilber-Pink-for-mixed-Shimura-varieties-December-11-2026/paper.pdf)<!-- /cite -->

## 7. どの論文が、どの段階を担うか

| 供給元と結果 | 利用箇所 | 使用内容・必要な仮定 | 確認範囲 |
|---|---|---|---|
| <!-- cite:hp -->[&#91;HP16, Definition 2.5, Lemma 2.7, pp. 6–7&#93;](https://arxiv.org/pdf/1409.0771#page=6)<!-- /cite --> | [最適性の判定](#proof-5-step-3) <!-- cite:list -->[§17.4 · pp. 153–154](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Effective-Zilber-Pink-for-mixed-Shimura-varieties-December-11-2026/paper.pdf)<!-- /cite --> | 欠損を増やさずに最適なものまで拡大する。 | arXiv 版の定義と Lemma 2.7 の証明、本稿での最大次元の選択 |
| <!-- cite:adelic -->[&#91;OpenAI26d, Theorem A.1(3), p. 6&#93;](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Adelic-comparison-for-tensors-and-Hodge-filtrations-December-11-2026/paper.pdf)<!-- /cite --> | [局所上界](#proof-4-step-1) <!-- cite:upper -->[(13.16) · p. 124](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Effective-Zilber-Pink-for-mixed-Shimura-varieties-December-11-2026/paper.pdf)<!-- /cite --> | 数体上の非零係数テンソルに局所比較を適用する。 | 不等式とノルムの選択 |
| <!-- cite:bridge -->[&#91;OpenAI26d, Proposition A.12, p. 26&#93;](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Adelic-comparison-for-tensors-and-Hodge-filtrations-December-11-2026/paper.pdf)<!-- /cite --> | [加重平均](#proof-4-step-1) <!-- cite:bridgeuse -->[(13.17) · p. 125](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Effective-Zilber-Pink-for-mixed-Shimura-varieties-December-11-2026/paper.pdf)<!-- /cite --> | 左右の指定脚を各々総次元 $d_0^p$ に揃え、移動で失った量を差し引く。 | 脚の選択と平均を取る順序 |
| <!-- cite:ikoma -->[&#91;Iko15, Theorem 6.4(1)(iii), p. 29&#93;](https://arxiv.org/pdf/1310.8424#page=29)<!-- /cite --> | [枝の質量](#proof-4-step-2) <!-- cite:arithmetic -->[§14.1, (14.4) · pp. 129–131](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Effective-Zilber-Pink-for-mixed-Shimura-varieties-December-11-2026/paper.pdf)<!-- /cite --> | 正規射影算術多様体で非擬有効性を負の交点へ移す。 | 判定条件と適用 |
| <!-- cite:height -->[&#91;OpenAI26e, Lemma 2.5, p. 11&#93;](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Monodromy-and-algebraic-relations-among-periods-December-11-2026/paper.pdf)<!-- /cite --> | [同時近似](#proof-4-step-2) <!-- cite:arithmetic -->[§14.1, (14.4) · pp. 129–131](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Effective-Zilber-Pink-for-mixed-Shimura-varieties-December-11-2026/paper.pdf)<!-- /cite --> | 一般ファイバーが滑らかで正次元の整射影平坦模型上で、引き戻した偏極を許す。 | 有限個の検査と閉点を選ぶ開集合 |

**従来の結果との関係。** 原稿の比較では、純粋な場合の弱最適部分多様体の構成可能族では各成員の次数が抑えられても、族自体には無限個の成員があり得る。閉入力の欠損零の最適解は極大特殊部分多様体である。ここでは全欠損を通じた次数和を扱う。アーベル多様体や Siegel 三次元多様体の曲線に関する先行原稿は §1.1 での比較である。今回確認した証明箇所では、カタログ383の他の二論文からの直接入力は見いだしていない。

<!-- cite:history -->[§1.1 · pp. 2–3](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Effective-Zilber-Pink-for-mixed-Shimura-varieties-December-11-2026/paper.pdf)<!-- /cite -->

## 8. 原典を読む入口と確認範囲

<!-- reading-list -->
- [§4.2 · pp. 14–15](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Effective-Zilber-Pink-for-mixed-Shimura-varieties-December-11-2026/paper.pdf) — 欠損の閾値から非稠密性と極大非典型成分を読む。
- [Lemma 3.2 · pp. 11–12](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Effective-Zilber-Pink-for-mixed-Shimura-varieties-December-11-2026/paper.pdf) — 切断を選ぶ前に射影の特殊次元の差を比較する。
- [Proposition 6.8 · pp. 21–25](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Effective-Zilber-Pink-for-mixed-Shimura-varieties-December-11-2026/paper.pdf) — 純粋部分の随伴表現とファイバー内の道が担う役割を分ける。
- [Lemma 7.1, (7.1) · p. 27](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Effective-Zilber-Pink-for-mixed-Shimura-varieties-December-11-2026/paper.pdf) — 標準整数の存在を証明探索の停止に移す。
- [§8.2 · pp. 37–38](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Effective-Zilber-Pink-for-mixed-Shimura-varieties-December-11-2026/paper.pdf) — 接方向の補正から最適性を使うまでを追う。
- [§16.3, (16.3)–(16.7) · pp. 143–145](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Effective-Zilber-Pink-for-mixed-Shimura-varieties-December-11-2026/paper.pdf) — 切断次数に依存しない平均消滅次数の上界を確認する。
- [Proposition 17.1 · pp. 151–154](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Effective-Zilber-Pink-for-mixed-Shimura-varieties-December-11-2026/paper.pdf) — 周期の零判定、芽の検査、候補の選別を区別する。
<!-- /reading-list -->

主要二定理と三つの中間結果の記述、共通切断、次数の計数、接空間の比較、平均消滅次数、列挙の該当箇所を読み、表の外部結果の記述を使用箇所と照合した。§6 の算術的実現、§§10–16 の一様評価の全過程、有限理論への符号化、外部結果の証明全体は独立に検証していない。

[公式 Lean 案内](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/lean/docs/383.md) の比較用宣言は、[固定埋込みでの次数和](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/lean/ComparatorChallenges/EffectiveZilberPink.lean#L996-L1004) と [重複のない列挙](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/lean/ComparatorChallenges/EffectiveZilberPink.lean#L1008-L1019) に対応し、特殊閉包の存在等を含む。ここでの照合は宣言の範囲に限り、Lean の再実行は行っていない。

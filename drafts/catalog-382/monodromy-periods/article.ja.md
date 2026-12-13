# Monodromy and algebraic relations among periods

**消滅次数の平均から周期行列の軌道へ**

周期行列のある行に代数的な線形関係があるとき、どの Galois 移動がその関係を保つかが問題となる。原稿は、同じ関係に任意に高いフィルトレーション指数を与え、有限個の共役点での上界と比較する。行の移動が双対全体を張らない場合には、共通核を除いた商で二つの評価を比べる。

## 1. 主要結果

$U$ は Tate 対象、滑らかな準射影多様体のコホモロジー、滑らかな因子に関する相対コホモロジーから、有限直和・テンソル積・部分商で構成した系とする。部分商を定める写像も含め、Betti 側の有理混合 Hodge 構造、de Rham 側の代数的な水平写像、数論的な $2$ 進局所系の写像が比較同型で対応する表示を要求する。数体上の点では、有理 Betti 基底と代数的 de Rham 基底で $c_U\colon U_{B,\mathbb C}\to U_{\mathrm{dR},\mathbb C}$ を表す。

<!-- cite:setup -->[§§5.3, 8.1 · pp. 33, 42–43](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Monodromy-and-algebraic-relations-among-periods-December-11-2026/paper.pdf)<!-- /cite -->

### Proposition 7.1 — 平均消滅次数

Theorem 5.5 の横断的な降下フィルトレーション $F$ を備えた階数 $r_0$ の系 $U$ をとる。固定数体上の点では $\alpha_0=0$ とし、動く場合は §4.2 の細かいシートと Lemma 4.2 の $\alpha_0$ を用いる。$\alpha_0<\alpha<1$ とし、(5.4) の指数区間を固定する。各 $k$ で次を仮定する。

- 有理部分空間列 $P_0\subset P\subset U_B$ は低い高さをもち、$\mathbb Q_2$ 上で数論像 $\Gamma$ により保たれる。低い高さとは格子基底で基底の分子・分母が $k^{o(1)}$ となることをいう。指定するすべての埋込みで両者は部分混合 Hodge 構造をなし、$Q=P/P_0$ は次元 $q>0$、重みと Hodge 指数の絶対値は整数 $a\ge0$ 以下とする。
- Betti 側に戻した $F$ は距離 $\exp(-\omega(k))$ の摂動を許す。摂動後の旗と部分空間列に同時に適合し、行列と逆行列が $\exp(O(k^\gamma))$、$\gamma<\beta_-$ で抑えられる基底がある。$Q$ 上の誘導旗を $F'_b$ とする。
- 飽和格子から得る商格子 $L_Q$ 上の低い高さの整数行 $e$ が全埋込みで $(F'_b)^1$ を消す。移動 $eg$ が $L_Q^\vee\otimes\mathbb Z_2$ に生成する加群の指数は $s_k\le k^{o(1)}$ とする。

ここで埋込みは、移動から選んだ加群基底 $eg_i$ に対し、深さ $m=\lfloor\epsilon\log_2 k\rfloor$、$0<\epsilon r_0^2<\alpha-\alpha_0$ で元の標識と各 $g_i$ による標識を実現する §7 の各集合を走る。このとき元の集合から点 $b=b_k$ を選んで

$$
\limsup_{k\to\infty}\frac{h(F'_b)}q\le\frac{3-\eta_0}{2\eta_0}a,\qquad
h(F'_b)=\sum_j j\dim\operatorname{gr}^j_{F'_b}Q_{\mathbb C}
$$

とできる。$\eta_0=\eta_0(\beta_+)>0$ は Theorem 5.2 の定数である。比が各集合内で一定なら、その値にも同じ上界が成り立つ。

<!-- cite:mean -->[Proposition 7.1 · pp. 38–39](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Monodromy-and-algebraic-relations-among-periods-December-11-2026/paper.pdf)<!-- /cite -->

### Corollary 7.2 — 固定した直線の判定

数体上の点で上記の表示をもつ $U$ と整数 Betti 行 $e$ をとる。定義体の任意の有限拡大後にも $e$ の Galois 移動が $\mathbb Q_2$ 上で双対を張るとする。$v\in U_{\mathrm{dR}}(\overline{\mathbb Q})$ に対して $e(c_U^{-1}v)=0$ ならば $v=0$ である。

<!-- cite:line -->[Corollary 7.2 · p. 40](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Monodromy-and-algebraic-relations-among-periods-December-11-2026/paper.pdf)<!-- /cite -->

### Theorem 7.3 — 周期の軌道

数体上の点で上記の表示をもつ $U$ に対し、$2$ 進 Galois 像の Zariski 閉包の単位成分は Betti 座標で $\mathbb Q$ 上定義される。この有理群を $G$ とする。任意の $\overline{\mathbb Q}$ 係数多項式 $P$ について

$$
P(c_U^{-1})=0\ \Longrightarrow\ P(gc_U^{-1})=0\quad(g\in G(\mathbb C)).
$$

特に、行列成分が生成する体について $\operatorname{trdeg}_{\mathbb Q}\mathbb Q(c_U)\ge\dim G$ である。

<!-- cite:orbit -->[Theorem 7.3 · p. 41](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Monodromy-and-algebraic-relations-among-periods-December-11-2026/paper.pdf)<!-- /cite -->

## 図の矢印に付した引用

<!-- reference-guide -->
略号のない定理・補題・節・式番号は本原稿 [Monodromy and algebraic relations among periods](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Monodromy-and-algebraic-relations-among-periods-December-11-2026/paper.pdf) を指します。外部入力には次の略号を使います。

- [OpenAI26b](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Adelic-comparison-for-tensors-and-Hodge-filtrations-December-11-2026/paper.pdf) OpenAI — *Adelic comparison for tensors and Hodge filtrations*：分次と部分商、Hodge の標準形、テンソルの局所・大域比較。2026-12-09。
- [Del71](https://www.numdam.org/item/PMIHES_1971__40__5_0.pdf) Pierre Deligne — *Théorie de Hodge II*：混合 Hodge 構造の関手的な分解。Publ. Math. IHÉS 40 (1971), 5–57。
- [Ser72](https://wstein.org/sage_summer/bsd_comp/Serre-properties_galoisiennes_des_points_dordre_fini_des_courbes_elliptiques.pdf) Jean-Pierre Serre — *Propriétés galoisiennes des points d'ordre fini des courbes elliptiques*：非 CM 楕円曲線の各素数での開像性の再掲。Invent. Math. 15 (1972), 259–331。

各引用に結果番号とページを付します。誌面番号とPDF内の位置が異なる場合は両方を示します。GitHubの閲覧リンクではページ位置への自動移動を前提としません。
<!-- /reference-guide -->

## 2. Proposition 7.1 の証明 — 有限精度の移送と一斉比較

<!-- proof-target:1 -->証明対象：[Proposition 7.1 · pp. 38–39](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Monodromy-and-algebraic-relations-among-periods-December-11-2026/paper.pdf)<!-- /proof-target -->

**証明の道筋。** $F$ は de Rham 側で $\nabla F^j\subset F^{j-1}\otimes\Omega^1$ を満たす。原稿はこの旗と Hodge 旗を有限格子上の状態 $X$ に移し、指数和を $\operatorname{size}X$ から読み取る。消滅条件は $e$ にしか課していないので、各行 $eg_i$ をそれぞれ別の埋込みで $e$ に戻す。全行の像の大きさを元の一つの埋込みに移せば、共通核の評価を適用できる。

![各行の移送と平均の上界](diagrams/mean.ja.svg)

### 1. 埋込みの組を選べる条件

埋込みの集合を packet と呼び、その個数を体の次数で割った値を質量とする。最小質量 $\delta$ と点の高さ $h$ に対する条件は

$$
1+h+\log k\le\delta k^\alpha,\qquad
\max\{7/10,(1+\alpha)/2\}<\beta_-<\beta_+<1.
$$

標識の軌道の大きさは $2^{mr_0^2}$ 以下なので、細かいシートで Lemma 4.2 を用いたときの比は $k^{\alpha_0+\epsilon r_0^2}$ 以下となる。固定点では高さが有界である。Theorem 5.5 では、共役点が同じ一般点の持上げに一様に近づくとき、前もって指定した有限個の測定に共通の埋込みを各 packet から選ぶ。有限格子上の操作を移送すると、得られる大きさの正規化極限がすべての packet で一致する。

この比較のため、原稿は横断的な旗を Hodge 旗から直和と部分商、一変数の特殊化、さらに直和と部分商で生成する。特殊化の前後で像の次元が変わり得るため、円周での測定から円板の中心を復元する。テンソル比較により二つの対数体積の測定が集中し、Fourier 係数の区間を使う距離の比較から中心での商の長さを得る。格子の分次を選んだ後でも、残しておいた有理指数の列から例外集合を避ける極限 $\beta_*$ を選べる。

<!-- cite:packets -->[Lemma 4.2 · pp. 23–24](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Monodromy-and-algebraic-relations-among-periods-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:compare -->[Theorem 5.5 · pp. 33–34](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Monodromy-and-algebraic-relations-among-periods-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:gen -->[Theorem 8.8 · p. 56](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Monodromy-and-algebraic-relations-among-periods-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:sp -->[§8.4 · pp. 61–62](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Monodromy-and-algebraic-relations-among-periods-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:disk -->[Theorem 10.1 · pp. 78–79](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Monodromy-and-algebraic-relations-among-periods-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:fourier -->[Proposition 12.3 · p. 107](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Monodromy-and-algebraic-relations-among-periods-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:adelic -->[&#91;OpenAI26b, Theorem A.1, p. 6&#93;](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Adelic-comparison-for-tensors-and-Hodge-filtrations-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:conc -->[Proposition 13.1 · pp. 116–117](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Monodromy-and-algebraic-relations-among-periods-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:recover -->[§14.4 · p. 123](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Monodromy-and-algebraic-relations-among-periods-December-11-2026/paper.pdf)<!-- /cite -->

### 2. 有限精度を超える区間を分ける

状態 $X$ は全区間 $[-R,R]$ で部分商 $Q$ に移す。飽和格子を使うのでこの操作は各深さでの還元と両立する。摂動の誤差は Theorem 5.2 の安定性の範囲内にある。第一の旗に対する基底の評価には $\gamma<\beta_-$、Hodge 旗には部分混合 Hodge 構造を保つ関手的分解を使う。次に高々 $m$ 桁ずつの有界個の区間 $J$ に分次する。各区間での移送は $g_i$ に一致するので、(7.1) により極限で

$$
\operatorname{size}((e_i)_!X_{(0),J})=\operatorname{size}(e_!X_{(i),J}).
$$

添字 $(i)$ は選んだ埋込み、$!$ は状態の順像を表す。

<!-- cite:grading -->[&#91;OpenAI26b, Theorem D.9, §D7, pp. 108–110&#93;](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Adelic-comparison-for-tensors-and-Hodge-filtrations-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:flags -->[Theorem 5.2, (5.3) · p. 30](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Monodromy-and-algebraic-relations-among-periods-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:del -->[&#91;Del71, Lemmas 1.2.8, 1.2.11, (1.2.10.1), 誌面 pp. 11, 13 / PDF pp. 8, 10&#93;](https://www.numdam.org/item/PMIHES_1971__40__5_0.pdf#page=8)<!-- /cite --> <!-- cite:split -->[§5.2b · p. 31](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Monodromy-and-algebraic-relations-among-periods-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:transport -->[(7.1) · p. 39](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Monodromy-and-algebraic-relations-among-periods-December-11-2026/paper.pdf)<!-- /cite -->

### 3. 共通核と片側の消滅を組み合わせる

二つの実成分を合わせた各区間の共通核の位数は Smith 標準形により $s_k^2$ 以下である。その対数は $o(\log k)$ なので (5.1) を使える。移送後は (5.2) で各行の和を全区間の像で抑える。$e$ は正の第一段を消すので、重み $-a$、二つの指数 $0,a$ の一次元の状態に写せる。Hodge 対称性と (5.3) を使うと

$$
\begin{aligned}
2Rq+\eta_{(0)}(2h(F'_b)-\mathrm{wt}(Q))
&=\operatorname{size}X_{(0)}\\
&\le 2Rq+(3-2\eta_0)aq .
\end{aligned}
$$

$\mathrm{wt}(Q)\le aq$、$\eta_{(0)}\ge\eta_0$ より主張の上界を得る。どの選択でも一定量超過する部分列にこの議論を適用すれば矛盾する。比が集合内で一定なら点の選択は不要である。

<!-- cite:loss -->[Lemma 5.1, (5.1)–(5.2) · p. 28](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Monodromy-and-algebraic-relations-among-periods-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:flags -->[Theorem 5.2, (5.3) · p. 30](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Monodromy-and-algebraic-relations-among-periods-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:sum -->[(7.2) · p. 40](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Monodromy-and-algebraic-relations-among-periods-December-11-2026/paper.pdf)<!-- /cite -->

## 3. Corollary 7.2 の証明 — 直線の指数を上げる

<!-- proof-target:2 -->証明対象：[Corollary 7.2 · p. 40](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Monodromy-and-algebraic-relations-among-periods-December-11-2026/paper.pdf)<!-- /proof-target -->

![固定点で消滅する代数的な直線を除く](diagrams/line.ja.svg)

### 1. 旗を固定した後に数論像をとる

$2n>(3-\eta_0)a\dim U/\eta_0$ としてから、旗と比較に必要なデータを定義できる有限拡大をとる。仮定によりこの体上でも行の移動の指数は有限で $k$ によらない。各埋込みで同じ複素ファイバーを使うため、すべての packet で $e$ が同じ直線を消す。$Q=U_B$ として摂動なしに Proposition 7.1 を使うと、指数和 $n$ が上界を超える。

<!-- cite:mean -->[Proposition 7.1 · pp. 38–39](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Monodromy-and-algebraic-relations-among-periods-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:line -->[Corollary 7.2 · p. 40](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Monodromy-and-algebraic-relations-among-periods-December-11-2026/paper.pdf)<!-- /cite -->

## 4. Theorem 7.3 の証明 — 群の降下と商での上下界

<!-- proof-target:3 -->証明対象：[Theorem 7.3 · p. 41](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Monodromy-and-algebraic-relations-among-periods-December-11-2026/paper.pdf)<!-- /proof-target -->

**証明の道筋。** まず双対のテンソル冪を使って群の定義方程式を降下させる。次に各整数行について、共通核を除いた商に直線が残れば上下界が矛盾することを示す。最後に元の系のテンソル冪で多項式を一つの行の評価に移す。

![有理降下、共通核の商、単項式の同時評価](diagrams/orbit.ja.svg)

### 1. 各次数の方程式を降下させる

単位成分の逆像に対応する有限拡大をとる。その後の有限拡大でも連結閉包は変わらない。Theorem 6.1 が使うのは、双対の Tate 捻りの Hodge 指数を非負にして Hodge 旗を比較できる状況である。低い高さの格子ベクトルの軌道が張る $\mathbb Q_2$ 空間には低い高さの有理基底があり、飽和格子内の軌道加群の指数は $k^{o(1)}$ となる。原稿は法 $2^m$ の零化群を $o(m)$ 桁の損失で含む最小次元の有理空間を選ぶ。小さい指標が残ればさらに次元を下げられるため、Lemma 6.2 から安定性を得る。Smith 標準形で零化群を数えると余次元と指数の両方が決まる。

$B$ の全基底ベクトルを別々の直和成分に置いて一つのベクトルとする。その移動は $(g^{-t})^{\otimes j}$ の全成分を並べる。よって軌道の線形包の零化空間から次数 $d$ 以下の消滅多項式がすべて得られる。各 $d$ での有理性を使い、行列式を可逆にして逆転置を戻す。

<!-- cite:basis -->[Theorem 6.1 · pp. 34–35](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Monodromy-and-algebraic-relations-among-periods-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:density -->[Lemma 6.2 · pp. 35–38](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Monodromy-and-algebraic-relations-among-periods-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:hodge -->[&#91;OpenAI26b, Theorem H.1(3), p. 182&#93;](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Adelic-comparison-for-tensors-and-Hodge-filtrations-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:hprofile -->[§§8.4, 9.3 · pp. 62, 73](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Monodromy-and-algebraic-relations-among-periods-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:desc -->[Theorem 7.3, descent · p. 41](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Monodromy-and-algebraic-relations-among-periods-December-11-2026/paper.pdf)<!-- /cite -->

### 2. 共通核には Hodge 条件を課さない

$e(c_U^{-1}v)=0$ とする。$eg$ の共通核 $K$ は $\mathbb Q[G]$ での消滅から有理的であり、数論像の稠密性により $Q=U_B/K$ 上では行の移動が双対を張る。$K$ が部分混合 Hodge 構造かは未知なので、Corollary 7.2 を $Q$ に直接適用できない。商写像 $\pi$ に沿って全区間の状態だけを $X_Q=\pi_!X_U$ と移し、それから分次する。$\bar e\pi=e$ なので元の $U$ 上の消滅が各行の寄与を $2R+3a$ 以下に抑える。

一方、$\ell=\mathbb C c_U^{-1}v$ が商に残ると仮定する。$U_B$ の重みを $a$、第二の旗の指数を $-a$ に集中し、第一の旗では $\ell$ の指数を $n$ に保った補助状態 $Y$ を作る。恒等写像が重みと両旗を保つため $Y_Q\le X_Q$ である。重みの変換はスカラーになり、$K$ に適合する基底で Theorem 5.2(4) を使える。従って

$$
\operatorname{size}Y_Q=2Rq-aq+2\eta n-2(1-\eta)aq.
$$

$n>3aq/\eta_0$ なら上界を超えるので $\ell\subset K_{\mathbb C}$ である。

<!-- cite:flags -->[Theorem 5.2, (5.3) · p. 30](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Monodromy-and-algebraic-relations-among-periods-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:loss -->[Lemma 5.1, (5.1)–(5.2) · p. 28](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Monodromy-and-algebraic-relations-among-periods-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:quot -->[Theorem 7.3, common kernel · pp. 41–42](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Monodromy-and-algebraic-relations-among-periods-December-11-2026/paper.pdf)<!-- /cite -->

### 3. 多項式を線形化する

次数 $j$ の各単項式に $U^{\otimes j}$ を一つずつとり、定数項には単位対象を使う。Betti 行で成分を指定し、de Rham 側の基底テンソルに係数を掛ける。直和での線形関係は同じ $g$ の作用後にも残るので $P(gc_U^{-1})=0$ を得る。すべての $P$ について共通に含まれる軌道は右乗法で $G_{\mathbb C}$ と同型である。逆行列も同じ体を生成するから、代数的包の次元は $\operatorname{trdeg}_{\mathbb Q}\mathbb Q(c_U)$ である。

例えば数体上の幾何学的 CM をもたない楕円曲線では、$2$ 進 Tate 加群での開像性から双対の $H^1$ でも $G=\mathrm{GL}_2$ となる。従って原稿は二つの周期と二つの準周期の代数的独立性を得る。

<!-- cite:poly -->[Theorem 7.3, polynomial relations · p. 42](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Monodromy-and-algebraic-relations-among-periods-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:elliptic -->[§1 · pp. 1–2](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Monodromy-and-algebraic-relations-among-periods-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:ser -->[&#91;Ser72, Introduction, (4), 誌面 pp. 259–260 / PDF pp. 2–3&#93;](https://wstein.org/sage_summer/bsd_comp/Serre-properties_galoisiennes_des_points_dordre_fini_des_courbes_elliptiques.pdf#page=2)<!-- /cite -->

## 5. どの論文が、どの段階を担うか

| 供給元と結果 | 利用箇所 | 使用内容・必要な仮定 | 確認範囲 |
|---|---|---|---|
| <!-- cite:adelic -->[&#91;OpenAI26b, Theorem A.1, p. 6&#93;](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Adelic-comparison-for-tensors-and-Hodge-filtrations-December-11-2026/paper.pdf)<!-- /cite --> | <!-- cite:conc -->[Proposition 13.1 · pp. 116–117](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Monodromy-and-algebraic-relations-among-periods-December-11-2026/paper.pdf)<!-- /cite --> [§2 · 1](#proof-1-step-1) | 含虚数単位のデータ体上で局所評価と積不等式を体積測定に使う。 | 記述・適用 |
| <!-- cite:grading -->[&#91;OpenAI26b, Theorem D.9, §D7, pp. 108–110&#93;](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Adelic-comparison-for-tensors-and-Hodge-filtrations-December-11-2026/paper.pdf)<!-- /cite --> | <!-- cite:loss -->[Lemma 5.1, (5.1)–(5.2) · p. 28](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Monodromy-and-algebraic-relations-among-periods-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:transport -->[(7.1) · p. 39](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Monodromy-and-algebraic-relations-among-periods-December-11-2026/paper.pdf)<!-- /cite --> [§2 · 2](#proof-1-step-2) | 共通の上下限の下で分次し、部分商を入れ替える。 | 記述・適用 |
| <!-- cite:hodge -->[&#91;OpenAI26b, Theorem H.1(3), p. 182&#93;](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Adelic-comparison-for-tensors-and-Hodge-filtrations-December-11-2026/paper.pdf)<!-- /cite --> | <!-- cite:hprofile -->[§§8.4, 9.3 · pp. 62, 73](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Monodromy-and-algebraic-relations-among-periods-December-11-2026/paper.pdf)<!-- /cite --> [§4 · 1](#proof-3-step-1) | 直線的なカスプ弧で (H1) を満たし、標準形を部分商へ移す。 | 記述・適用 |
| <!-- cite:del -->[&#91;Del71, Lemmas 1.2.8, 1.2.11, (1.2.10.1), 誌面 pp. 11, 13 / PDF pp. 8, 10&#93;](https://www.numdam.org/item/PMIHES_1971__40__5_0.pdf#page=8)<!-- /cite --> | <!-- cite:split -->[§5.2b · p. 31](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Monodromy-and-algebraic-relations-among-periods-December-11-2026/paper.pdf)<!-- /cite --> [§2 · 2](#proof-1-step-2) | 部分混合 Hodge 構造の列に適合する基底を選ぶ。 | 記述・適用 |
| <!-- cite:ser -->[&#91;Ser72, Introduction, (4), 誌面 pp. 259–260 / PDF pp. 2–3&#93;](https://wstein.org/sage_summer/bsd_comp/Serre-properties_galoisiennes_des_points_dordre_fini_des_courbes_elliptiques.pdf#page=2)<!-- /cite --> | <!-- cite:elliptic -->[§1 · pp. 1–2](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Monodromy-and-algebraic-relations-among-periods-December-11-2026/paper.pdf)<!-- /cite --> [§4 · 3](#proof-3-step-3) | 非 CM の場合の開像性を素数 2 で用いる。 | 同著者の再掲 |

## 6. 原典を読む入口と確認範囲

<!-- reading-list -->
- [Theorem 5.5 · pp. 33–34](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Monodromy-and-algebraic-relations-among-periods-December-11-2026/paper.pdf) — 横断性と埋込みの量化を確認する。
- [Theorem 6.1 · pp. 34–35](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Monodromy-and-algebraic-relations-among-periods-December-11-2026/paper.pdf) — 有理性と指数の評価を分けて読む。
- [(7.1) · p. 39](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Monodromy-and-algebraic-relations-among-periods-December-11-2026/paper.pdf) — 標識の精度と行の向きを追う。
- [Theorem 7.3, common kernel · pp. 41–42](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Monodromy-and-algebraic-relations-among-periods-December-11-2026/paper.pdf) — 商の順像と補助状態を比べる。
- [§8.4 · pp. 61–62](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Monodromy-and-algebraic-relations-among-periods-December-11-2026/paper.pdf) — 横断的な旗への拡張を追う。
- [§14.4 · p. 123](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Monodromy-and-algebraic-relations-among-periods-December-11-2026/paper.pdf) — 円板中心での長さの復元を読む。
<!-- /reading-list -->

原稿が引用する Serre の著書の IV-11 にある定理は、著者自身が同じ箇所を指示した上記の (4) で照合した。

§§5–7 の主張と証明の要所、§8.4 の帰着、§§10–14 の特殊化の入出力と上記の直接入力を照合した。旗の生成の全構成、カスプでの実現、各極限の一様性、外部結果の全証明は独立に検証していない。[公式 Lean 案内](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/lean/docs/382.md) は周期関係の一般モノドロミー定理を Comparator の対象外としている。

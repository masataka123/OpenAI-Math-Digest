# Arithmetic tensor geometry

**共有する添字の費用を、ノルム誤差と合同誤差の下で評価する**

数体上のテンソルのトレースをとると、指定した埋込みで小さくした誤差と、成分ごとに $2^q$ で割り切れる項が同時に現れる。後者のノルムに上界はない。本稿は平面に配置したテンソルのスペクトル汎関数を使い、この二つの誤差によって共有添字の費用がどこまで下がり得るかを評価する。

## 1. 主要結果

### Theorem 1.1 — 平面上の汎関数と二つの誤差

有限非空集合 $S\subset\mathbb R^2$ の各点に基底を備えた有限次元複素ベクトル空間を置く。制限とは各点で線形写像を施す操作である。$\varnothing\ne I\subseteq S$ に対し $\Delta(I)$ を凸包の周長の半分とし、線分では長さ、点では $0$ とする。$I$ の外には自明な因子を補い、対数は底を $2$ とする。

$$D_I(d)=\sum_{j=1}^d\bigotimes_{x\in I}e_j,\qquad Y=\bigotimes_\nu D_{I_\nu}(d_\nu),\qquad w(Y)=\sum_\nu\Delta(I_\nu)\log d_\nu.$$

平面上の全ての配置に対し、自明な因子の挿入・除去と両立し $H(D_I(d))=\Delta(I)\log d$ を満たす通常のスペクトル汎関数の系 $H$ が存在する。$\Delta(S)>0$ なら $H=\Delta(S)\log\varphi_S$ であり、$\varphi_S$ は非負、非零単純テンソルで $1$、零で $0$、制限で非増加、テンソル積で乗法的、各点でブロックを分けた直和で加法的である。単一点の非零テンソルの値は $H=0$、零テンソルでは常に $H=-\infty$ とする。

これらの系全体での各点ごとの上限を $\mathcal P$ とする。$\mathcal P(Y)=w(Y)$ である。整数 $b\ge0,\ q\ge1$ に対して $Y=Z+G+L$ と書き、各成分が $Z_i\in2^{-b}\mathbb Z,\ G_i\in2^q\mathbb Z$ を満たすとする。$D_Y$ は零を含む全成分数である。

$$\alpha=\log(1+3\|L\|_F/\|Y\|_F),\qquad\beta=\frac b{b+q}.$$

$\alpha+\beta<1$ ならば次が成り立つ。

$$(1-\alpha-\beta)\bigl(\mathcal P(Y)-\mathcal P(Z)\bigr)\le(\alpha+\beta)\operatorname{diam}(S)\log D_Y+\Delta(S)\log 3.\qquad\text{(1.1)}$$

<!-- cite:main -->[Theorem 1.1 · pp. 2–3](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Arithmetic-tensor-geometry-December-11-2026/paper.pdf)<!-- /cite -->

### Corollary 1.2 — テンソル冪の一コピー当たりの下界

$Y$ を固定し、上の条件の下で $Y^{\otimes n}=Z_n+G_n+L_n$ とする。$b_n/q_n\to0$ かつ $\|L_n\|_F/\|Y\|_F^n\to0$ ならば $\liminf_n\mathcal P(Z_n)/n\ge w(Y)$ である。さらに $Z_n$ が二点間の共有添字（wire）の積の制限 $2^{o(n)}$ 個の和なら、少なくとも一つの積の重みは $nw(Y)-o(n)$ 以上である。

<!-- cite:cor -->[Corollary 1.2 · p. 3](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Arithmetic-tensor-geometry-December-11-2026/paper.pdf)<!-- /cite -->

## 図の矢印に付した引用

<!-- reference-guide -->
略号のない定理・補題・節・式番号は本原稿 [Arithmetic tensor geometry](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Arithmetic-tensor-geometry-December-11-2026/paper.pdf) を指します。外部入力には次の略号を使います。

- [OpenAI26i](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Euclidean-geometry-in-the-asymptotic-spectrum-of-tensors-November-24-2026/paper.pdf) OpenAI — *Euclidean geometry in the asymptotic spectrum of tensors*：体の拡大、立方体の補間、対角テンソルの平均幅公式。2026-11-24。

各引用に結果番号とページを付します。誌面番号とPDF内の位置が異なる場合は両方を示します。GitHubの閲覧リンクではページ位置への自動移動を前提としません。
<!-- /reference-guide -->

## 2. Theorem 1.1 — 主定理の証明概略

<!-- proof-target:1 -->証明対象：[Theorem 1.1 · pp. 2–3](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Arithmetic-tensor-geometry-December-11-2026/paper.pdf)<!-- /proof-target -->

**証明の道筋。** まず合同条件を含む比較に関して単調なスペクトル点を使う。次元 $k$ で証明した評価を同じ次元で圧縮した恒等テンソルに適用し、次元 $k+1$ の存在を導く。最後に $k=2$ として通常の複素スペクトル汎関数に戻る。

![平坦空間の次元帰納法から複素平面の評価へ](diagrams/main.ja.svg)

### 1. 既にある次元で圧縮の限界を測る

同じ二点以上の集合上の有理テンソル $X,Y$ を、指定した基底で二進有理成分に表示する。モジュラー比較 $X\preceq_M Y$ では、任意の $\epsilon>0$ と正整数 $c$ に対し、十分大きい $n$ で $Y^{\otimes n}$ の直和 $2^{\epsilon n}$ コピー以下から $X^{\otimes n}$ を近似する。制限写像の成分も二進有理数で、その高さは $O(n)$、二つの誤差は成分ごとに $2^{cn}\mathbb Z$ と $[-2^{-cn},2^{-cn}]$ に入る。この比較で単調なスペクトル点が定める空間に $\mathbb R^k$ が等長に入るとき、その像をモジュラー平坦空間と呼ぶ。

<!-- cite:order -->[Definition 5.1 · pp. 12–13](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Arithmetic-tensor-geometry-December-11-2026/paper.pdf)<!-- /cite -->

直線は存在する。次の次元が存在しないと、単位立方体の頂点間距離を一様に近似することもできない。実際、極限で頂点を実現できれば、測地的完備化の中で座標ごとに補間し、拡大した立方体の極限をとれる。この距離のずれを使って反復したネットワークの配線を短縮する。Theorem 9.1 の圧縮を元の座標対に戻す際、制御プログラム $u$ を選んで $Z(u)=I+F(u)$ を実現する。加速した縮約を $\widehat Z(u)$ とおく。(15.1) によると $Z(u)-\widehat Z(u)=C+G+L$ であり、(15.2) によると $\widehat Z(u)-F(u)$ は二種類の誤差だけからなる。この二つの差を加えると恒等テンソル $I$ が得られるので、$C$ は $I$ を近似する。

<!-- cite:cube -->[Lemma 5.6 and Proposition 5.7 · pp. 15–16](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Arithmetic-tensor-geometry-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:fill -->[&#91;OpenAI26i, §4.4, pp. 22–23&#93;](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Euclidean-geometry-in-the-asymptotic-spectrum-of-tensors-November-24-2026/paper.pdf)<!-- /cite --> <!-- cite:acc -->[Theorem 9.1 · pp. 35–36](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Arithmetic-tensor-geometry-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:recover -->[§15 · pp. 69–74](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Arithmetic-tensor-geometry-December-11-2026/paper.pdf)<!-- /cite -->

$E$ 本の二進 wire の両端を $-e_j,e_j$ に置くと $w(I)=2E$ である。復元で得る近似 $C$ には、ある $d_*>0$ に対して $\mathcal P_k(C)\le 2E-d_*E/2$ が成り立つ。一方、合同精度と絶対精度はともに $4E$ ビット以上で、分母指数 $B$ は $\log(B+1)=o(E)$ を満たす。原点が全線分上にあるので、[次節](#proof-1)の幾何学的余剰は零となる。エントロピー項を保つと次の下界が得られ、矛盾する。

$$\mathcal P_k(C)\ge 2E-O_k\bigl(1+\log(1+B/E)\bigr)=2E-o(E).$$

<!-- cite:rail -->[Corollary 8.5 · p. 33](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Arithmetic-tensor-geometry-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:recover -->[§15 · pp. 69–74](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Arithmetic-tensor-geometry-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:flat -->[Theorem 5.8 · p. 16](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Arithmetic-tensor-geometry-December-11-2026/paper.pdf)<!-- /cite -->

### 2. 平面全体で整合する複素数体上の系をとる

Theorem 5.8 で $k=2$ とする。有限個の整合条件は点集合の和集合上で有理テンソルの同時評価を保つように体を拡大して満たせる。コンパクト性から全平面上の系を得る。Theorem 4.2 は対角の値を正規化された平均幅 $\sqrt{2\pi}\,\mathbb E\max_{v\in I}g\cdot v$（$g$ は標準正規ベクトル）と同定する。平面ではこれが $\Delta(I)$ となる。したがって積 $Y$ の値は系によらない。

<!-- cite:scalar -->[&#91;OpenAI26i, Lemma 2.3, p. 10&#93;](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Euclidean-geometry-in-the-asymptotic-spectrum-of-tensors-November-24-2026/paper.pdf)<!-- /cite --> <!-- cite:ext -->[Proposition 3.1 · p. 8](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Arithmetic-tensor-geometry-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:width -->[&#91;OpenAI26i, Theorem 5.3, p. 25&#93;](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Euclidean-geometry-in-the-asymptotic-spectrum-of-tensors-November-24-2026/paper.pdf)<!-- /cite --> <!-- cite:diag -->[Theorem 4.2 · pp. 10–11](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Arithmetic-tensor-geometry-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:end -->[Proof of Theorem 1.1 · p. 74](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Arithmetic-tensor-geometry-December-11-2026/paper.pdf)<!-- /cite -->

### 3. 誤差の係数を残して平面に特殊化する

[Theorem 8.1](#theorem-8-1) で底を $2$、体を $\mathbb C$ とする。全添字を一点に運ぶ費用から $K_L,K_G\le\operatorname{diam}(S)\log D_Y$ を得る。三項のエントロピーを $\log 3$ で抑えると (1.1) となる。$Z$ の値は系ごとに異なり得るので、ここでは平面全体で定義された系の上限を使う。

<!-- cite:bound -->[Theorem 8.1 · p. 27](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Arithmetic-tensor-geometry-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:grid -->[§8.4, (8.1) · p. 33](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Arithmetic-tensor-geometry-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:end -->[Proof of Theorem 1.1 · p. 74](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Arithmetic-tensor-geometry-December-11-2026/paper.pdf)<!-- /cite -->

## 3. Theorem 8.1 — 二つの打切りと境界の下界

<!-- proof-target:2 -->証明対象：[Theorem 8.1 · p. 27](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Arithmetic-tensor-geometry-December-11-2026/paper.pdf)<!-- /proof-target -->

<!-- statement:theorem-8-1 -->
### Theorem 8.1 — 共有添字のモジュラー近似

モジュラー $k$ 次元平坦空間が存在すると仮定する。有限非空集合 $S\subset\mathbb R^k$ 上で $Y=\bigotimes_\nu D_{P_\nu}(q_\nu)$ とする。各 $P_\nu\subseteq S$ は非空、$q_\nu\ge1$ は整数とし、$\Delta$ に正規化された平均幅を用いる。$\mathcal P_k$ を $\mathbb R$ または $\mathbb C$ 上の通常の系の全平坦空間にわたる上限とする。偶数 $D\ge2$、整数 $B\ge0,Q\ge1$ に対し $Y=Z+L+G$、$Z_i\in D^{-B}\mathbb Z,\ G_i\in D^Q\mathbb Z$ とする。

$w=w(Y)$、$\epsilon=\|L\|_F/\|Y\|_F$、$\alpha=\log(1+3\epsilon)$、$\beta=B/(B+Q)$、$\theta=1-\alpha-\beta>0$ とし、$K_A=\max(0,\mathcal P_k(A)-w)$、$K_0=0$ とおく。$h$ をビット単位のエントロピーとすると、

$$\begin{aligned}
\theta(w-\mathcal P_k(Z))&\le\alpha K_L+\beta K_G+\Delta(S)h(\theta,\alpha,\beta),\\
K_L,K_G&\le\min_{o\in\mathbb R^k}\sum_\nu\log q_\nu\sum_{x\in P_\nu}\|x-o\|-w.
\end{aligned}$$

特に整数テンソル $Z\equiv Y\bmod 2$ なら $\mathcal P_k(Z)\ge w$ である。$G=0$ のときは格子条件を外し、任意の $Z,L$ に対して $\beta=0,\ \alpha<1$ で同じ評価が成り立つ。

<!-- cite:bound -->[Theorem 8.1 · p. 27](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Arithmetic-tensor-geometry-December-11-2026/paper.pdf)<!-- /cite -->
<!-- /statement -->

![境界の入力から全記号を復元し、二種の誤差を順に除く](diagrams/bound.ja.svg)

### 1. 各方向で入力が残りの記号を決めるようにする

Lemma 7.1 は全ての非拡大像で上界を要求する。そこで有限点対に補助 wire を重ねる。どれかの距離が縮めば上界に余裕が生じる。稠密集合上で本数を増やしても上界が破れ続ければ、極限で全平坦空間の等長像ができ、$\mathcal P_k$ の定義に反する。和の項を指定する二進対角にもこの操作を施す。

<!-- cite:probe -->[Lemma 8.2 · p. 27](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Arithmetic-tensor-geometry-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:flux -->[Lemma 7.1 · p. 23](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Arithmetic-tensor-geometry-December-11-2026/paper.pdf)<!-- /cite -->

一辺が $R$ の格子箱の各点に、補助 wire を加えた $Y$ を置く。隣接する添字には $\mathbb Z/q_\nu\mathbb Z$ で和が零という条件を課す。一般の方向 $g$ を固定し、$g\cdot x$ が最大の点から各共有添字を受け取る。和の条件から残る一記号が決まり、格子点を射影の降順に処理できる。境界の入力から全配置への延長は一意となる。内部の寄与を除き方向について積分すると線形項が消え、$\max_{x\in P_\nu}g\cdot x$ の積分だけが残る。従って一単位当たりの境界の下界は補助 wire 込みの重み $w_*$ となる。

<!-- cite:box -->[§8.2 · pp. 27–29](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Arithmetic-tensor-geometry-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:flux -->[Lemma 7.1 · p. 23](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Arithmetic-tensor-geometry-December-11-2026/paper.pdf)<!-- /cite -->

ここで $N$ は境界の規模であり、補助 wire 込みの境界流束は $F_B=Nw_*$ である。Lemma 7.1 は、境界の総ビット数が $O(N)$ で、各方向の入力への台の射影が全単射であるとき、Theorem 6.1 の高精度条件を満たす近似の一様上界 $M$ に対して $M\ge F_B-o(N)$ を与える。境界テンソルの成分は $0,\pm1$ であり、可除項がある場合には微小誤差の分母を払う指数 $h_N$ に $\log_2(2+h_N)=o(N)$ も課す。ここでは $h_N=Bn$ と取れ、$n=RN$ なのでこの条件が成り立つ。各方向の入力を外側の点へコピーすると、そこで台の元を復元できる。符号を消して大きな対角テンソルを取り出す操作は整係数であり、可除性を保つ。ノルム誤差の増幅は $2^{O(N)}$ 以下なので、$2^{-\omega(N)}$ の精度がここで効く。

<!-- cite:flux -->[Lemma 7.1 · p. 23](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Arithmetic-tensor-geometry-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:high -->[Theorem 6.1 · pp. 18–19](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Arithmetic-tensor-geometry-December-11-2026/paper.pdf)<!-- /cite -->

### 2. $Z+G$ を保ったままノルムを評価する

$\ell>\alpha,\ u>\beta,\ \ell+u<1$ をとる。$n$ 個の因子をまず $L$ と $Y-L$ に展開する。各脚の独立な符号付き置換により、入力次元 $d_{\rm in}$ の行列 $V$ について $\mathbb E\widetilde V^*\widetilde V=(\|V\|_F^2/d_{\rm in})I$ となる。入力が $A$ ビットなら、$L$ が $\ell n$ 回を超える項の和の Frobenius ノルムの二乗平均平方根は次の左辺以下である。

$$2^{A/2}\sum_{j>\ell n}\binom nj\epsilon^j(1+\epsilon)^{n-j}\le2^{A/2}\bigl((1+3\epsilon)2^{-\ell}\bigr)^n.$$

$A=O(N),\ n=RN,\ R\to\infty$ なのでこれは $2^{-\omega(N)}$ である。ここで置換を固定し、残った $Y-L=Z+G$ を展開する。$G$ が $un$ 回を超えれば可除指数は $(uQ-(1-u)B)n>0$ 以上である。先に展開すると $G$ のノルムを抑えられない。格子条件を課さない場合は最初の打切りだけを使う。

<!-- cite:cut -->[§8.2 · pp. 29–30](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Arithmetic-tensor-geometry-December-11-2026/paper.pdf)<!-- /cite -->

### 3. 残した項の個数をエントロピーで測る

$d=w-\mathcal P_k(Z)>0$ として評価の破れを仮定する。出現比率 $p=(p_Z,p_L,p_G)$ ごとの上界は、任意に小さい誤差を除き、

$$w_*-p_Zd+p_LK_L+p_GK_G+\Delta(S)h(p).$$

最後の三項の和を $p_Z$ で割った量は $p_L,p_G$ についてそれぞれ非減少である。従って $\ell,u$ を $\alpha,\beta$ に十分近くとれば、全ての残存項で上界が $w_*$ を一定量下回る。境界を固定した細かい網に移し、出現回数の選択に要する $o(N)$ ビットを加えても Lemma 7.1 に矛盾する。一点だけで使う添字は相対二乗誤差が平均以下の切片に固定する。最後に全添字を一点 $o$ に運ぶと $K_L,K_G$ の上界を得る。$D=2,B=0,Q=1,L=0$ が合同だけの場合である。

<!-- cite:ent -->[§8.2 · pp. 30–31](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Arithmetic-tensor-geometry-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:high -->[Theorem 6.1 · pp. 18–19](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Arithmetic-tensor-geometry-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:flux -->[Lemma 7.1 · p. 23](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Arithmetic-tensor-geometry-December-11-2026/paper.pdf)<!-- /cite -->

## 4. Corollary 1.2 — 一コピー当たりの費用

<!-- proof-target:3 -->証明対象：[Corollary 1.2 · p. 3](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Arithmetic-tensor-geometry-December-11-2026/paper.pdf)<!-- /proof-target -->

![二つの誤差を消し、直和の最大項を取り出す](diagrams/cor.ja.svg)

### 1. 誤差と成分数を同時に正規化する

$D_{Y^{\otimes n}}=D_Y^n$ なので、(1.1) を $n$ で割った右辺は $(\alpha_n+\beta_n)\operatorname{diam}(S)\log D_Y+\Delta(S)(\log 3)/n\to0$ となる。左辺の係数は $1$ に収束し、$\mathcal P(Y^{\otimes n})=nw(Y)$ から下極限の評価を得る。

<!-- cite:main -->[Theorem 1.1 · pp. 2–3](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Arithmetic-tensor-geometry-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:cor -->[Corollary 1.2 · p. 3](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Arithmetic-tensor-geometry-December-11-2026/paper.pdf)<!-- /cite -->

### 2. 各点で直和のブロックを足す

$m_n=2^{o(n)}$ 個の wire の積 $W_j$ の制限を足す操作は、直和からの制限である。各 $\varphi_S$ の加法性と単調性を使ってから上限をとると、

$$nw(Y)-o(n)\le\mathcal P(Z_n)\le\max_j w(W_j)+\Delta(S)\log m_n.$$

右端の加算分は $o(n)$ である。例えば一辺 $1$ の正三角形の三頂点で一ビットを共有すると、少なくとも一つの積の重みは $3n/2-o(n)$ 以上となる。

<!-- cite:cor -->[Corollary 1.2 · p. 3](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Arithmetic-tensor-geometry-December-11-2026/paper.pdf)<!-- /cite -->

## 5. 直接入力と後続論文

| 結果 | 適用箇所 | 仮定と役割 |
|---|---|---|
| <!-- cite:scalar -->[&#91;OpenAI26i, Lemma 2.3, p. 10&#93;](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Euclidean-geometry-in-the-asymptotic-spectrum-of-tensors-November-24-2026/paper.pdf)<!-- /cite --> | <!-- cite:ext -->[Proposition 3.1 · p. 8](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Arithmetic-tensor-geometry-December-11-2026/paper.pdf)<!-- /cite --> | 体拡大 $\mathbb Q\subset\mathbb C$ で有理テンソルの同時評価を保つ。 |
| <!-- cite:fill -->[&#91;OpenAI26i, §4.4, pp. 22–23&#93;](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Euclidean-geometry-in-the-asymptotic-spectrum-of-tensors-November-24-2026/paper.pdf)<!-- /cite --> | <!-- cite:cube -->[Lemma 5.6 and Proposition 5.7 · pp. 15–16](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Arithmetic-tensor-geometry-December-11-2026/paper.pdf)<!-- /cite --> | 完備測地的スペクトル空間で立方体の頂点を補間する。 |
| <!-- cite:width -->[&#91;OpenAI26i, Theorem 5.3, p. 25&#93;](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Euclidean-geometry-in-the-asymptotic-spectrum-of-tensors-November-24-2026/paper.pdf)<!-- /cite --> | <!-- cite:diag -->[Theorem 4.2 · pp. 10–11](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Arithmetic-tensor-geometry-December-11-2026/paper.pdf)<!-- /cite --> | 凸領域の相対内部で拡大した極限に全平坦空間が入る。そこで対角の値を計算する。 |

後続のアデール比較では平坦空間の存在に加え、符号の切断階数を積分する公式と、重みを付けた外冪の極限公式を使う。一方、Leopoldt・Gross–Kuz’min の原稿は (1.1) 自体を使う。各適用の仮定と位置はカタログの接続表にまとめた。

<!-- cite:flat -->[Theorem 5.8 · p. 16](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Arithmetic-tensor-geometry-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:app -->[Theorems A.1 and B.1 · pp. 92, 97](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Arithmetic-tensor-geometry-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:main -->[Theorem 1.1 · pp. 2–3](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Arithmetic-tensor-geometry-December-11-2026/paper.pdf)<!-- /cite -->

## 6. 原典を読む入口と確認範囲

<!-- reading-list -->
- [Proof of Theorem 1.1 · p. 74](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Arithmetic-tensor-geometry-December-11-2026/paper.pdf) — 平面の場合に必要な二つの入力を特定する
- [§8.2 · pp. 29–30](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Arithmetic-tensor-geometry-December-11-2026/paper.pdf) — 二つの打切りの順序を確認する
- [Corollary 8.5 · p. 33](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Arithmetic-tensor-geometry-December-11-2026/paper.pdf) — 次元帰納法でエントロピーの精度が必要な理由を読む
- [Theorems 16.4 and 16.7 · pp. 79, 82–83](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Arithmetic-tensor-geometry-December-11-2026/paper.pdf) — トレースが与える可除性と有限素点での補正を比較する
<!-- /reading-list -->

主要結果、二つの打切り、次元帰納法の最後の矛盾、表の外部入力の記述と適用先を照合した。境界下界の証明、圧縮と配線の全費用、§16 の転送定理と付録の証明は独立に検証していない。[公式Lean資料](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/lean/docs/382.md)の Comparator 文には一般のテンソル評価は含まれない。

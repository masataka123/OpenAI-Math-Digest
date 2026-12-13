# The conjectures of Leopoldt and Gross–Kuz’min

**対数の関係をテンソルの補間で制限し、レギュレーターの小行列式を特殊化する**

原稿の出発点は、代数的数の $p$ 進対数の多項式関係を有理一次関係に帰着することである。単数の各埋め込みと $p$ 単数の局所ノルムでは、異なる特殊化が最大階数を検出する。全奇指標に対しては後者の階数が Gross–Stark 公式の行列式の非消滅を与える。

## 1. 主要結果

### Theorem 1.1 — 弱い $p$ 進 Schanuel 予想

任意の素数 $p$ と埋め込み $\iota_p:\overline{\mathbb Q}\hookrightarrow\mathbb C_p$ を固定する。$\log_p p=0$ とし、$L(a)=\log_p\iota_p(a)$ と書く。$\alpha_i\in\overline{\mathbb Q}^{\times}$ に対し $L_i=L(\alpha_i)$ が $\mathbb Q$ 上一次独立ならば $\iota_p(\overline{\mathbb Q})$ 上代数的に独立である。特に $p$ 以外の全ての有理素数の対数は代数的に独立である。任意の組 $L_1,\ldots,L_s$ では同じ係数体上の多項式関係のイデアルは $\sum_i q_iL_i=0$ を満たす $q_i\in\mathbb Q$ に対する $\sum_i q_iX_i$ で生成される。

<!-- cite:weak -->[Theorem 1.1 · p. 1](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-conjectures-of-Leopoldt-and-Gross-Kuzmin-December-11-2026/paper.pdf)<!-- /cite -->

### Theorem 1.2 — 二つのレギュレーター

符号 $(r_1,r_2)$ の任意の数体 $F$ と任意の素数 $p$ に対し、$S_p(F)=\{v:v\mid p\}$ とする。次の写像を $\mathbb Q_p$ 線形に延長する。

$$
\begin{aligned}
\mathcal O_F^\times\otimes_{\mathbb Z}\mathbb Q_p&\longrightarrow\prod_{v\mid p}F_v,
&u&\longmapsto(\log_p u)_{v\mid p},\\
\mathcal O_F[1/p]^\times\otimes_{\mathbb Z}\mathbb Q_p&\longrightarrow\mathbb Q_p^{S_p(F)},
&u&\longmapsto(\log_p N_{F_v/\mathbb Q_p}u)_{v\mid p}.
\end{aligned}
$$

(i) 最初の写像は単射で階数は $r_1+r_2-1$ である。(ii) 第2の写像の像は $\sum_{v\mid p}x_v=0$ で定まる超平面で、階数は $|S_p(F)|-1$ である。

<!-- cite:reg -->[Theorem 1.2 · p. 3](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-conjectures-of-Leopoldt-and-Gross-Kuzmin-December-11-2026/paper.pdf)<!-- /cite -->

### Corollary 1.3 — $p$ 進四指数予想

$x_1,x_2\in\mathbb C_p$ と $y_1,y_2\in\mathbb C_p$ が各組で $\mathbb Q$ 上一次独立であるとする。$|p|_p=p^{-1}$ とし、全ての $i,j$ で $|x_i y_j|_p<p^{-1/(p-1)}$ ならば、四つの $\exp_p(x_i y_j)$ の少なくとも一つは $\mathbb Q$ 上超越的である。

<!-- cite:four -->[Corollary 1.3 · p. 4](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-conjectures-of-Leopoldt-and-Gross-Kuzmin-December-11-2026/paper.pdf)<!-- /cite -->

### Theorem 3.5 — 固定次数での小さな値の排除

Theorem 1.1 の有理独立な組 $L=(L_i)_i$ と整数 $k\ge2$ を固定する。ある $C>0$ が存在し、十分大きい全ての $H$ と全次数 $\le k$、係数の絶対値 $\le H$ の全ての非零整数係数多項式 $A_0$ に対し

$$
-\log_2 |A_0(L)|_p\le 2^{(\log_2 H)^C}.
$$

$r_0\ge1$ を固定し、係数が次数 $\le r_0$ の一つの数体に属し、各係数の絶対乗法的 Weil 高さが $\le H$ の場合も $\iota_p$ を通じて同じ評価を得る。$C$ と非有効な閾値は $r_0$ に依存してよく、体と多項式には一様である。

<!-- cite:measure -->[Theorem 3.5 · p. 19](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-conjectures-of-Leopoldt-and-Gross-Kuzmin-December-11-2026/paper.pdf)<!-- /cite -->

### Corollary 13.4 — Gross の消滅次数

$B_p$ を、$p$ 上の全ての付値（$v_w(p)=1$）が等しい $a\in\overline{\mathbb Q}^{\times}$ の $L(a)$ で $\iota_p(\overline{\mathbb Q})$ 上生成される体とする。全実体 $F$ の絶対 Galois 群の全奇 Artin 表現 $\rho$ に対し、$L_*$ は $p$ 上の Euler 因子を除いた複素関数、$\omega$ は $p$ 進円分指標の有限部分とする。$G_{F_v}$ を分解群とすると

$$
\operatorname{ord}_{s=0} L_p(\rho\otimes\omega,s)
=\operatorname{ord}_{s=0} L_*(\rho,s)
=r:=\sum_{v\mid p}\dim \rho^{G_{F_v}}.
$$

$r>0$ なら $[s^r]L_p(\rho\otimes\omega,s)$ は $B_p$ 上超越的である。

<!-- cite:variation -->[Lemmas 13.1–13.2 · p. 62](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-conjectures-of-Leopoldt-and-Gross-Kuzmin-December-11-2026/paper.pdf)<!-- /cite --> · <!-- cite:order -->[Corollary 13.4 · p. 64](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-conjectures-of-Leopoldt-and-Gross-Kuzmin-December-11-2026/paper.pdf)<!-- /cite -->

### Corollary 14.4 — 強い Leopoldt 予想

有限 Galois 拡大 $E/\mathbb Q$ に対し、$G=\operatorname{Gal}(E/\mathbb Q)$、$U=\mathcal O_E^\times\otimes_{\mathbb Z}\mathbb Q$ とする。$\lambda_1(u)_g=L(g^{-1}u)$ による $U_{\mathbb C_p}$ の像を $\mathcal U\subset\mathbb C_p[G]$ と書く。$\overline{\mathbb Q}$ 上定義された部分空間 $Z\subset\mathbb C_p[G]$ と $U_{\mathbb C_p}$ に同型な任意の左 $G$ 部分加群 $Y\subset\mathbb C_p[G]$ に対し $\dim(\mathcal U\cap Z)\le\dim(Y\cap Z)$ である。特に Calegari–Mazur の強い Leopoldt 予想が全ての $E,p$ で従う。

<!-- cite:strong -->[Corollary 14.4 · p. 69](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-conjectures-of-Leopoldt-and-Gross-Kuzmin-December-11-2026/paper.pdf)<!-- /cite -->

### Theorem 15.1 — 部分体のレギュレーター

同じ $E,G$ で $D$ を $\iota_p$ の定める分解群とし、$W=\mathbb Q[G/D]_0$ を座標和零の空間とする。$A=(\mathcal O_E[1/p]^\times\otimes_{\mathbb Z}\mathbb Q)/\mathbb Q[p]$ から $W$ への写像 $\nu$ は正規化した付値から平均を引く。$\nu$ の有理 $G$ 同変切断 $j$ を一つ固定する。局所ノルムの対数を局所次数で割る写像を $\lambda_D$ とする。$T=\lambda_Dj$ は $\operatorname{End}_G(W_{B_p})$ で $B_p$ 上一般である。

$\rho^D\ne0$ となる非自明な既約 $\overline{\mathbb Q}$ 表現 $\rho$ の同型類をとる。重複度空間 $\operatorname{Hom}_G(\rho,W_{\mathbb C_p})$ での $T$ の行列式 $\Delta_\rho$ は $B_p$ 上代数的に独立であり、各 $H\le G$ に対し

$$
R_H=\det(T|W_{\mathbb Q_p}^H)=\prod_\rho\Delta_\rho^{\dim\rho^H},\qquad h_H=(\dim\rho^H)_\rho.
$$

任意の部分群族で $R_H$ の $B_p$ 上の超越次数は $h_H$ の有理階数であり、関係イデアルは $\sum_H a_Hh_H=\sum_H b_Hh_H$ を満たす非負整数指数の二項式 $Z^a-Z^b$ で生成される。部分体ごとに $\nu|_{A^H}$ の有理線形切断を別々に選ぶ場合も同じ有理階数が超越次数の下界になる。

<!-- cite:center -->[§15.1 · pp. 71–72](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-conjectures-of-Leopoldt-and-Gross-Kuzmin-December-11-2026/paper.pdf)<!-- /cite --> · <!-- cite:sub -->[Theorem 15.1 · p. 72](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-conjectures-of-Leopoldt-and-Gross-Kuzmin-December-11-2026/paper.pdf)<!-- /cite -->

### Corollary 15.3 — Gross の先頭項

Corollary 13.4 の全奇表現を $V$ とし、$F$ を含む Galois CM 体 $E/\mathbb Q$ を選んで $V$ を $J=\operatorname{Gal}(E/F)$ の表現として実現する。$R_p(V)$ を $\operatorname{Hom}_J(V^\vee,W_{\mathbb C_p})$ 上に $T$ が誘導する行列式とする。すると

$$
A(V)=\frac{[s^r]L_*(V,s)}{(-\ln p)^r}\in\overline{\mathbb Q}^{\times},
\qquad a_p(V)=[s^r]L_p(V\otimes\omega,s)=\iota_p(A(V))R_p(V).
$$

$G$ の奇既約表現では $R_p(\rho)=\Delta_{\rho^\vee}$ であり、$\rho^D=0$ ならこの値を $1$ とする。$p$ 上の因子だけを除いた場合、互いに非同型な $G_{\mathbb Q}$ の奇既約表現で全て $r>0$ ならば $a_p(\rho)$ は $B_p$ 上代数的に独立である。

<!-- cite:normal -->[§15.4 · pp. 76–78](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-conjectures-of-Leopoldt-and-Gross-Kuzmin-December-11-2026/paper.pdf)<!-- /cite --> · <!-- cite:lead -->[Corollary 15.3 · p. 77](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-conjectures-of-Leopoldt-and-Gross-Kuzmin-December-11-2026/paper.pdf)<!-- /cite -->

## 図の矢印に付した引用

<!-- reference-guide -->
略号のない定理・補題・節・式番号は本原稿 [The conjectures of Leopoldt and Gross–Kuz’min](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-conjectures-of-Leopoldt-and-Gross-Kuzmin-December-11-2026/paper.pdf) を指します。外部入力には次の略号を使います。

- [OpenAI26a](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Arithmetic-tensor-geometry-December-11-2026/paper.pdf) OpenAI — *Arithmetic tensor geometry*：共有添字の積に対する二誤差評価。2026-12-09。
- [OpenAI26i](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Euclidean-geometry-in-the-asymptotic-spectrum-of-tensors-November-24-2026/paper.pdf) OpenAI — *Euclidean geometry in the asymptotic spectrum of tensors*：平面上の共有添字の値と平均幅。2026-11-24。
- [CD14](https://arxiv.org/pdf/1206.3050v2) Pierre Charollois and Samit Dasgupta — *Integral Eisenstein cocycles on GLn, I: Sczech’s cocycle and p-adic L-functions of totally real fields*：平滑化した関数の消滅次数の下界。arXiv:1206.3050v2。
- [DKV18](https://sites.math.duke.edu/~dasgupta/papers/Gross-Stark.pdf) Samit Dasgupta, Mahesh Kakde and Kevin Ventullo — *On the Gross–Stark Conjecture*：全奇指標の最初の候補係数を負の対数で計算。2018-08-21。

各引用に結果番号とページを付します。誌面番号とPDF内の位置が異なる場合は両方を示します。GitHubの閲覧リンクではページ位置への自動移動を前提としません。
<!-- /reference-guide -->

## 2. Theorem 1.1 の証明 — 微分方向を超平面に移す

<!-- proof-target:1 -->証明対象：[Theorem 1.1 · p. 1](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-conjectures-of-Leopoldt-and-Gross-Kuzmin-December-11-2026/paper.pdf)<!-- /proof-target -->

**証明の道筋。** 代数的な分点で作る行列積が一つの複素埋め込みで二進語を複写する。多項式関係があれば、そのテンソル冪を $p$ 上で、どの複素埋め込みでも反復ブロックで近似できる標本から補間できる。原稿はこの二つの性質を、トレースを介して同一のテンソルの値に関する矛盾に変える。

![対数の関係から反復ブロックを作り、テンソルの値の損失を比較する。](diagrams/logs.ja.svg)

### 1. 指標を分離する部分群を選ぶ

付値の分母を払い $p$ の冪を除いてから共通の冪をとる。対数は $\ell_i=cL_i$、$|\ell_i|_p\le p^{-4}$ となり、新しい引数は乗法的に独立である。関係式の係数の共役を掛け、変数を $c$ で割って分母と内容を除くと、$A(\ell)=0$ を満たす固定した原始整数係数多項式を得る。$k\ge\max(2,\deg A)$ とする。

<!-- cite:scale -->[(3.1) · p. 14](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-conjectures-of-Leopoldt-and-Gross-Kuzmin-December-11-2026/paper.pdf)<!-- /cite --> · <!-- cite:first -->[§3.6 · p. 18](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-conjectures-of-Leopoldt-and-Gross-Kuzmin-December-11-2026/paper.pdf)<!-- /cite -->

この段階で $V=\mathbb Z^{s+2}$、$L=V^{\otimes k}$、$W_0=\operatorname{Sym}^kV_{\mathbb Q}$ とする。$\tau=2\pi i$ とし、$l$ を引数の複素対数の組に末尾の $0$ を加えたもの、$e_*$ を末尾の単位ベクトルとする。$N=m^k$ として指数 $m$ の部分群 $S\subset L/NL$ 上で指標に Taylor 係数を加える。

$$
[f](\lambda,t)=\exp(\tau f(\lambda)/N)\exp(tf(h))\bmod t^m,
\qquad h=(\tau,e_*-l)^{\otimes k}.
$$

$\lambda\in S$、$f\in L^\vee$ である。同じ制限をもつ $m$ 個の指標を節点 $f(h)$ の Vandermonde 行列で分離する。Proposition 3.3 は各十分大きい $M$ に対して $M\le m\le2M$、$p\nmid m$ を選び、逆行列のノルムを制御する。さらに任意のラベルの線形自己同型で得た $S'$ と $0<\dim W<\dim W_0$ の有理部分空間に対し、$W_N$ を整格子の還元として $[L/NL:S'+W_N]\ge D\to\infty$ を保証する。構成が真部分空間で止まれば、多数の共役について圧縮が可能となり、複素素点での障害に反する。

<!-- cite:grid -->[(3.4) · pp. 15–16](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-conjectures-of-Leopoldt-and-Gross-Kuzmin-December-11-2026/paper.pdf)<!-- /cite --> · <!-- cite:basis -->[Proposition 3.3 · p. 17](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-conjectures-of-Leopoldt-and-Gross-Kuzmin-December-11-2026/paper.pdf)<!-- /cite --> · <!-- cite:conjugate -->[Corollary 9.4 · p. 49](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-conjectures-of-Leopoldt-and-Gross-Kuzmin-December-11-2026/paper.pdf)<!-- /cite --> · <!-- cite:stop -->[§§10.2–10.4 · pp. 51–55](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-conjectures-of-Leopoldt-and-Gross-Kuzmin-December-11-2026/paper.pdf)<!-- /cite -->

### 2. どの標本でも同じ超平面に入れる

復元した基底で周波数の巡回移動を Fourier 変換すると、半区間の指示関数を近似する三角多項式で各桁を読める。これを分点体上の行列で実現した積 $T$ は指定埋め込みで複写テンソル $T_{\rm id}$ に近い。有限素点での補間には、$\gamma$ に末尾の $0$ を加え、$L_A((\tau,e_*-\gamma)^{\otimes k})=A(\gamma)$ となる斉次化を使う。原始性から $W_0$ の軌道和基底の一つ $b_0$ で $u=L_A(b_0)$ が $p$ 進単元となる。

$$
(\tau,e_*-\gamma)^{\otimes k}-\frac{A(\gamma)}{u}b_0\in W_{A,\mathbb C},
\qquad W_A=\ker L_A.
$$

$b_0$ は比較写像で固定されるので代数的な側で先に補正できる。$\gamma=\ell$ では補正が消える。各標本では $W_A$ への制限で多数の列が一致し、指数の下界がラベル変更後も成り立つ。Theorem 9.1 がこの重複を反復ブロックによる近似に変える。

<!-- cite:arith -->[Lemma 8.1 · pp. 40–41](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-conjectures-of-Leopoldt-and-Gross-Kuzmin-December-11-2026/paper.pdf)<!-- /cite --> · <!-- cite:correct -->[(11.2) · pp. 56–57](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-conjectures-of-Leopoldt-and-Gross-Kuzmin-December-11-2026/paper.pdf)<!-- /cite --> · <!-- cite:compress -->[Theorem 9.1 · p. 44](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-conjectures-of-Leopoldt-and-Gross-Kuzmin-December-11-2026/paper.pdf)<!-- /cite --> · <!-- cite:samples -->[§§11.3–11.4 · pp. 58–60](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-conjectures-of-Leopoldt-and-Gross-Kuzmin-December-11-2026/paper.pdf)<!-- /cite -->

### 3. 二つの誤差と複写の費用

補間で $T^{\otimes t}$ を有限素点で少数の標本のテンソル冪の線形結合で近似する。トレースの乗数で指定埋め込みを取り出し、係数を持ち上げて丸めると $Y=T_{\rm id}^{\otimes t}=A'+Z+E'$ となる。$A'$ の成分は $2^q$ の整数倍、$Z$ は $2^{-m}$ 刻みで、$E'$ は相対 Frobenius ノルムが小さい。$q=\lceil mD^{a/2}\rceil$ として $m/(m+q)$ とノルム誤差を同時に抑えると、共有添字の積に対する二誤差評価から $tw(T_{\rm id})-P(Z)$ の上界 $O(1)$ を得る。

<!-- cite:two -->[&#91;OpenAI26a, Theorem 1.1, (1.1), pp. 2–3&#93;](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Arithmetic-tensor-geometry-December-11-2026/paper.pdf)<!-- /cite --> · <!-- cite:loss -->[(5.4) and Lemma 5.3 · p. 28](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-conjectures-of-Leopoldt-and-Gross-Kuzmin-December-11-2026/paper.pdf)<!-- /cite --> · <!-- cite:trace -->[§§6.1–6.3 · pp. 29–34](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-conjectures-of-Leopoldt-and-Gross-Kuzmin-December-11-2026/paper.pdf)<!-- /cite -->

一方、反復ブロックでは各段で読む添字を傾きと切片で符号化し、残る添字を両端だけで共有できる。各圧縮模型の値は $w(T_{\rm id})-\gamma/2$ 以下である。ここで $P$ は平面全体で定義された通常の複素スペクトル汎関数の全ての整合的な系にわたる上限である。個々の系に斉次性は仮定しない。正の拡大縮小は系全体を全単射で移すので、上限 $P$ は一次斉次となる。$w$ は共有添字の積の値、$\gamma\asymp U^{-40}$ は §5 の損失幅で、$U$ は格子の大きさとともに発散する。$t=U^{100}$ 乗で生じる損失 $t\gamma/2$ は和と丸めで失う $O(U)$ を引いても発散する。これが有限素点での障害であり、固定した $A$ の零点は排除される。

<!-- cite:geo -->[§5.1 · p. 23](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-conjectures-of-Leopoldt-and-Gross-Kuzmin-December-11-2026/paper.pdf)<!-- /cite --> · <!-- cite:blocks -->[Lemma 5.2 · pp. 26–28](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-conjectures-of-Leopoldt-and-Gross-Kuzmin-December-11-2026/paper.pdf)<!-- /cite --> · <!-- cite:places -->[Propositions 4.2–4.3 · p. 22](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-conjectures-of-Leopoldt-and-Gross-Kuzmin-December-11-2026/paper.pdf)<!-- /cite --> · <!-- cite:obst -->[Proposition 3.4 · p. 18](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-conjectures-of-Leopoldt-and-Gross-Kuzmin-December-11-2026/paper.pdf)<!-- /cite -->

### 4. 一般の組と素数の対数

有理基底を組から選び、残る変数をその有理一次式で消去する。基底に残る多項式は代数的独立性により零多項式となる。さらに $L(a)=0$ はある $m>0,b\in\mathbb Z$ に対する $a^m=p^b$ と同値なので、素因数分解の一意性により $p$ 以外の素数の対数は有理独立である。

<!-- cite:ideal -->[Lemma 2.1 and Proposition 2.2 · p. 10](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-conjectures-of-Leopoldt-and-Gross-Kuzmin-December-11-2026/paper.pdf)<!-- /cite --> · <!-- cite:first -->[§3.6 · p. 18](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-conjectures-of-Leopoldt-and-Gross-Kuzmin-December-11-2026/paper.pdf)<!-- /cite -->

## 3. Theorem 1.2 の証明 — 二つの特殊化

<!-- proof-target:2 -->証明対象：[Theorem 1.2 · p. 3](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-conjectures-of-Leopoldt-and-Gross-Kuzmin-December-11-2026/paper.pdf)<!-- /proof-target -->

![単数には実対数、局所ノルムには中心化した付値を使う。](diagrams/regulators.ja.svg)

### 1. 埋め込みごとの行を残す

$\overline{\mathbb Q}^{\times}$ から標数零の体の加法群に値をとり $p$ で消える準同型 $\chi$ は $\ker L$ で消える。Theorem 1.1 により、対数の間の有理多項式恒等式は $L(a)$ を $\chi(a)$ に置き換えても保たれる。$a$ を含む数体 $K$ と複素埋め込み $j$ をとり、$\chi_\infty(a)=\log|j(a)|-\log|N_{K/\mathbb Q}a|/[K:\mathbb Q]$ とする。単数では第2項が消える。Dirichlet の単数定理により階数 $r_1+r_2-1$ の小行列式が特殊化後に非零なので、元の行列でも非零である。$\mathbb C_p$ への係数拡大で各 $F_v$ は埋め込みごとに分かれ、単射性を得る。

<!-- cite:special -->[Corollary 2.3 · p. 11](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-conjectures-of-Leopoldt-and-Gross-Kuzmin-December-11-2026/paper.pdf)<!-- /cite --> · <!-- cite:unit -->[(2.1) · p. 12](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-conjectures-of-Leopoldt-and-Gross-Kuzmin-December-11-2026/paper.pdf)<!-- /cite -->

### 2. 素点ごとに行を加える

$\chi_p(a)=v_p(\iota_p a)-v_p(N_{K/\mathbb Q}a)/[K:\mathbb Q]$ を使う。$n=[F:\mathbb Q]$、$d=(d_v)_v$、$d_v=[F_v:\mathbb Q_p]$ とし、$f_v$ を剰余次数とする。類群の有限性から $(\pi_w)=\mathfrak p_w^{h_w}$、$h_w>0$ を選ぶ。局所ノルムの対数はその素点を誘導する埋め込みの対数の和なので

$$
(\log_p N_{F_v/\mathbb Q_p}\pi_w)_v
\ \longmapsto\ f_wh_w(e_w-d/n).
$$

$\sum d_v=n$ なのでこれらは座標和零の超平面を張る。元の像は大域ノルムが符号付き $p$ 冪であるためその超平面に入る。小行列式を戻すと等号を得る。素点が一つなら像は初めから零である。

<!-- cite:norm -->[(2.2)–(2.4) · p. 12](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-conjectures-of-Leopoldt-and-Gross-Kuzmin-December-11-2026/paper.pdf)<!-- /cite -->

## 4. Corollary 1.3 の証明 — 二次式の因数分解

<!-- proof-target:3 -->証明対象：[Corollary 1.3 · p. 4](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-conjectures-of-Leopoldt-and-Gross-Kuzmin-December-11-2026/paper.pdf)<!-- /proof-target -->

![階数一の恒等式から一方の組の有理従属を導く。](diagrams/four.ja.svg)

### 1. 一次式の互いに素な二項を使う

全ての指数値が代数的なら、収束条件より対数は $x_iy_j$ に戻る。有理基底を変数に置き換えた一次式を $L_{ij}$ とすると $L_{11}L_{22}=L_{12}L_{21}$ は恒等式となる。$y_1,y_2$ の独立性より $L_{11}$ と $L_{12}$ は互いに素であり、$L_{11}\mid L_{21}$ となる。よって $x_2/x_1\in\mathbb Q$ となり矛盾する。

<!-- cite:weak -->[Theorem 1.1 · p. 1](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-conjectures-of-Leopoldt-and-Gross-Kuzmin-December-11-2026/paper.pdf)<!-- /cite --> · <!-- cite:rankone -->[§12.1 · p. 60](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-conjectures-of-Leopoldt-and-Gross-Kuzmin-December-11-2026/paper.pdf)<!-- /cite -->

## 5. Theorem 3.5 の証明 — 高さに応じた格子

<!-- proof-target:4 -->証明対象：[Theorem 3.5 · p. 19](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-conjectures-of-Leopoldt-and-Gross-Kuzmin-December-11-2026/paper.pdf)<!-- /proof-target -->

![格子の大きさを選び、係数体のノルムで整数係数に戻す。](diagrams/measure.ja.svg)

### 1. 高さを指数の下界より小さくする

$c^k A_0(Z/c)=gA(Z)$ と原始化すると $g,H(A)\le c^kH$ である。Proposition 3.3 の定数で $\vartheta>4/(\epsilon a)$ とし、$M=\lceil 2^{(\log_2 H)^\vartheta}\rceil$ と選べば $\log H=o(\log D)$ となる。Proposition 3.4 より十分大きい $H$ で $|A(\ell)|_p>2^{-M^2}$ となる。$|g|_p\ge1/g$ なので $-\log_2|A_0(L)|_p\le M^2+\log_2(c^kH)$ を得る。

<!-- cite:basis -->[Proposition 3.3 · p. 17](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-conjectures-of-Leopoldt-and-Gross-Kuzmin-December-11-2026/paper.pdf)<!-- /cite --> · <!-- cite:obst -->[Proposition 3.4 · p. 18](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-conjectures-of-Leopoldt-and-Gross-Kuzmin-December-11-2026/paper.pdf)<!-- /cite --> · <!-- cite:quant -->[§3.7 · p. 19](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-conjectures-of-Leopoldt-and-Gross-Kuzmin-December-11-2026/paper.pdf)<!-- /cite -->

### 2. 係数の全共役を掛ける

最小多項式の最高次係数を使い $H^{O(1)}$ 以下の整数で全係数の分母を払う。共役を掛けた整数係数多項式は次数 $\le kr_0$、高さ $H^{O(1)}$ である。$\ell$ での他の因子の絶対値は整性から $1$ 以下なので、積の下界が指定した因子の下界を与える。

<!-- cite:quant -->[§3.7 · p. 19](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-conjectures-of-Leopoldt-and-Gross-Kuzmin-December-11-2026/paper.pdf)<!-- /cite -->

## 6. Corollary 13.4 の証明 — 消滅次数と係数の超越性

<!-- proof-target:5 -->証明対象：[Corollary 13.4 · p. 64](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-conjectures-of-Leopoldt-and-Gross-Kuzmin-December-11-2026/paper.pdf)<!-- /proof-target -->

![奇指標の固有空間で非消滅を示し、奇表現に誘導する。](diagrams/order.ja.svg)

### 1. 指標の場合に行列式を零から分離する

全奇指標 $\chi$ の切り出す巡回 CM 拡大を $H/F$ とする。$L(\chi,0)\ne0$ であり、除いた因子のうち $\chi(v)=1$ のものが各々単純零点を与える。$p$ 進側の次数 $r$ 未満の消滅は $F=\mathbb Q$ では補間から従う。それ以外では導手と $p$ に素な素数ノルムの補助イデアル $\mathfrak c$ による平滑化を用いる。$1-\chi(\mathfrak c)N\mathfrak c\ne0$ なので零点の位数は変わらない。

<!-- cite:smoothed -->[&#91;CD14, Theorem 3, (3), pp. 3–4&#93;](https://arxiv.org/pdf/1206.3050v2#page=3)<!-- /cite --> · <!-- cite:lower -->[§13.3 · p. 64](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-conjectures-of-Leopoldt-and-Gross-Kuzmin-December-11-2026/paper.pdf)<!-- /cite -->

$H$ の $p$ 単数と $p$ 上の素点の置換加群を $\mathbb C_p$ に拡大し、$\chi^{-1}$ 固有空間をそれぞれ $U,X$ とする。整数付値の写像 $o:U\to X$ は同型である。実際、通常の単数には奇成分がなく、付値の余核は係数拡大前に有限である。負の局所ノルム対数 $\lambda:U\to X$ は全射である。複素共役が座標和を保ち $X$ 上で $-1$ で作用するので、$X$ は Theorem 1.2(ii) の像に含まれ、逆像を固有空間に射影できる。従って

$$
[s^r]L_p(\chi\omega,s)
=L(\chi,0)\prod_{v\mid p,\ \chi(v)\ne1}(1-\chi(v))\det(\lambda o^{-1})\ne0.
$$

<!-- cite:reg -->[Theorem 1.2 · p. 3](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-conjectures-of-Leopoldt-and-Gross-Kuzmin-December-11-2026/paper.pdf)<!-- /cite --> · <!-- cite:character -->[&#91;DKV18, Theorem 1, (6), pp. 4–5&#93;](https://sites.math.duke.edu/~dasgupta/papers/Gross-Stark.pdf#page=4)<!-- /cite --> · <!-- cite:gross -->[(13.3) · p. 65](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-conjectures-of-Leopoldt-and-Gross-Kuzmin-December-11-2026/paper.pdf)<!-- /cite -->

### 2. 奇指標の誘導と付値による変形

Brauer 分解を複素共役の負成分に射影すると、全実部分体上の奇指標からの誘導の整数結合になる。負の整数での補間と $-p^j\to0$ によって積の等式は零点近くの有理型関数に移る。Frobenius 相互律で $r$ も誘導と両立する。

$L(a)\mapsto L(a)+t\chi_p(a)$ は Theorem 1.1 より $B_p$ を固定する体の埋め込みを定める。指標の行列は $\lambda o^{-1}-t\operatorname{diag}(f_w)|_X$ に移り、行列式の次数は $r$ となる。負の重複度を含む積でも分子と分母の次数差は $r$ であり、正なら非定数なので元の係数は $B_p$ 上超越的である。

<!-- cite:variation -->[Lemmas 13.1–13.2 · p. 62](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-conjectures-of-Leopoldt-and-Gross-Kuzmin-December-11-2026/paper.pdf)<!-- /cite --> · <!-- cite:twist -->[&#91;DKV18, (3)–(4), pp. 2–3&#93;](https://sites.math.duke.edu/~dasgupta/papers/Gross-Stark.pdf#page=2)<!-- /cite --> · <!-- cite:induce -->[(13.4) · pp. 65–66](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-conjectures-of-Leopoldt-and-Gross-Kuzmin-December-11-2026/paper.pdf)<!-- /cite -->

## 7. Corollary 14.4 の証明 — 商への階数

<!-- proof-target:6 -->証明対象：[Corollary 14.4 · p. 69](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-conjectures-of-Leopoldt-and-Gross-Kuzmin-December-11-2026/paper.pdf)<!-- /proof-target -->

![単数上の対数を一般の同変写像と比較する。](diagrams/strong.ja.svg)

### 1. 交わりを小行列式で測る

単数の有理基底の対数は独立なので $L|_U$ は双対空間で一般である。単位元での評価は $\operatorname{Hom}_G(U,\mathbb Q[G])\simeq U^\vee$ を与え、逆写像により $\lambda_1$ も一般となる。$Z$ で割った後、$Y$ への同型で非零の小行列式は $\lambda_1$ で非零である。定義域の次元から階数を引くと結論を得る。

<!-- cite:equiv -->[Theorem 14.1 · pp. 67–68](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-conjectures-of-Leopoldt-and-Gross-Kuzmin-December-11-2026/paper.pdf)<!-- /cite --> · <!-- cite:intersection -->[§14.3 · pp. 69–70](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-conjectures-of-Leopoldt-and-Gross-Kuzmin-December-11-2026/paper.pdf)<!-- /cite -->

### 2. 局所正規基底に戻す

基底変更は $\mathbb C_p[D]$ の可逆元による右乗法である。右 $D$ 作用で安定な検査部分空間はこの乗法と逆乗法で保たれるので、埋め込み座標でも代数的な定義体を保つ。

<!-- cite:intersection -->[§14.3 · pp. 69–70](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-conjectures-of-Leopoldt-and-Gross-Kuzmin-December-11-2026/paper.pdf)<!-- /cite -->

## 8. Theorem 15.1 の証明 — 重複度空間での分解

<!-- proof-target:7 -->証明対象：[Theorem 15.1 · p. 72](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-conjectures-of-Leopoldt-and-Gross-Kuzmin-December-11-2026/paper.pdf)<!-- /proof-target -->

![中心化した付値の独立性を使い、各部分体の行列式を単項式にする。](diagrams/subfields.ja.svg)

### 1. 一般の同変自己準同型を得る

$W$ の基底 $w_i$ に対し $\nu j(w_i)=w_i$ である。定数ベクトルを法とした付値の独立性から $L(j(w_i))$ は $B_p$ 上代数的に独立である。正則表現への同変写像に直して $D$ 上平均すると、$W$ に自明成分がないので全ての同変自己準同型を得る。この全射で一般性が保たれ、$T=\bigoplus_\rho 1_\rho\otimes X_\rho$ の各ブロックの成分は合わせて代数的に独立となる。別々のブロックの行列式も独立であり、$H$ 不変部分では $X_\rho$ が $\dim\rho^H$ 回現れる。

<!-- cite:variation -->[Lemmas 13.1–13.2 · p. 62](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-conjectures-of-Leopoldt-and-Gross-Kuzmin-December-11-2026/paper.pdf)<!-- /cite --> · <!-- cite:generic -->[Proof of Theorem 15.1 · p. 73](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-conjectures-of-Leopoldt-and-Gross-Kuzmin-December-11-2026/paper.pdf)<!-- /cite -->

### 2. 指数ベクトルの一致を調べる

単項式を指数ベクトルごとにまとめれば関係は同じ指数をもつ二項の差で生成される。独立な指数は独立な単項式を与え、その有理包内の単項式は適当な冪をとるとそれらの商で書ける。切断を別々に変えると単数に由来する $B_p$ 上の行列が加わる。行列式の最高次斉次部分が保たれるので、独立な部分族の関係を仮定して重み付き最高次項をとれば矛盾する。

<!-- cite:generic -->[Proof of Theorem 15.1 · p. 73](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-conjectures-of-Leopoldt-and-Gross-Kuzmin-December-11-2026/paper.pdf)<!-- /cite -->

## 9. Corollary 15.3 の証明 — 符号と剰余次数の相殺

<!-- proof-target:8 -->証明対象：[Corollary 15.3 · p. 77](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-conjectures-of-Leopoldt-and-Gross-Kuzmin-December-11-2026/paper.pdf)<!-- /proof-target -->

![指標で二つの正規化をそろえ、双対表現の行列式に移す。](diagrams/leading.ja.svg)

### 1. 誘導された指標で計算する

Frobenius 相互律により誘導表現の重複度空間は上の $X$ になる。奇成分で切断は付値写像の逆に限られる。整数付値を分岐指数で、正の局所ノルム対数を局所次数で割ると、$\chi(v)=1$ の素点だけが各々一次元で寄与し

$$
R_p(V)=(-1)^r\prod_{v\mid p,\ \chi(v)=1} f_v^{-1}\det(\lambda o^{-1}).
$$

複素側の各消滅因子から $\ln Nv=f_v\ln p$ が出る。$(-\ln p)^r$ で割ると $A(V)$ は非零代数的数で、上式との積で符号と剰余次数が消える。式 (13.3) を適用し、誘導と直和に関する乗法性で一般の場合に移る。

<!-- cite:gross -->[(13.3) · p. 65](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-conjectures-of-Leopoldt-and-Gross-Kuzmin-December-11-2026/paper.pdf)<!-- /cite --> · <!-- cite:cancel -->[Proof of Corollary 15.3 · pp. 77–78](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-conjectures-of-Leopoldt-and-Gross-Kuzmin-December-11-2026/paper.pdf)<!-- /cite -->

### 2. 共通の CM 体で比較する

有限個の奇既約表現は共通の Galois CM 体を通る。双対の重複度空間で行列式は $\Delta_{\rho^\vee}$ となる。$r>0$ なら該当ブロックが存在し、異なる表現の双対も異なるので Theorem 15.1 により先頭係数は独立である。

<!-- cite:sub -->[Theorem 15.1 · p. 72](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-conjectures-of-Leopoldt-and-Gross-Kuzmin-December-11-2026/paper.pdf)<!-- /cite --> · <!-- cite:cancel -->[Proof of Corollary 15.3 · pp. 77–78](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-conjectures-of-Leopoldt-and-Gross-Kuzmin-December-11-2026/paper.pdf)<!-- /cite -->

## 10. どの論文が、どの段階を担うか

| 供給元 | 使用箇所 | 役割と条件 |
|---|---|---|
| <!-- cite:euclidean -->[&#91;OpenAI26i, Theorem 1.1, p. 2&#93;](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Euclidean-geometry-in-the-asymptotic-spectrum-of-tensors-November-24-2026/paper.pdf)<!-- /cite --> · <!-- cite:width -->[&#91;OpenAI26i, Theorem 5.3, p. 25&#93;](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Euclidean-geometry-in-the-asymptotic-spectrum-of-tensors-November-24-2026/paper.pdf)<!-- /cite --> | <!-- cite:geo -->[§5.1 · p. 23](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-conjectures-of-Leopoldt-and-Gross-Kuzmin-December-11-2026/paper.pdf)<!-- /cite --> | 複素テンソルを平面上に置き、共有添字の値を平均幅で測る。 |
| <!-- cite:two -->[&#91;OpenAI26a, Theorem 1.1, (1.1), pp. 2–3&#93;](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Arithmetic-tensor-geometry-December-11-2026/paper.pdf)<!-- /cite --> | <!-- cite:loss -->[(5.4) and Lemma 5.3 · p. 28](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-conjectures-of-Leopoldt-and-Gross-Kuzmin-December-11-2026/paper.pdf)<!-- /cite --> | [トレースと丸め](#proof-1-step-3)の後、分母と合同条件の比および相対誤差を同時に抑える。 |
| <!-- cite:smoothed -->[&#91;CD14, Theorem 3, (3), pp. 3–4&#93;](https://arxiv.org/pdf/1206.3050v2#page=3)<!-- /cite --> | <!-- cite:lower -->[§13.3 · p. 64](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-conjectures-of-Leopoldt-and-Gross-Kuzmin-December-11-2026/paper.pdf)<!-- /cite --> | 全実体の次数が一より大きい場合に平滑化後の下界を使う。 |
| <!-- cite:twist -->[&#91;DKV18, (3)–(4), pp. 2–3&#93;](https://sites.math.duke.edu/~dasgupta/papers/Gross-Stark.pdf#page=2)<!-- /cite --> · <!-- cite:character -->[&#91;DKV18, Theorem 1, (6), pp. 4–5&#93;](https://sites.math.duke.edu/~dasgupta/papers/Gross-Stark.pdf#page=4)<!-- /cite --> | <!-- cite:gross -->[(13.3) · p. 65](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-conjectures-of-Leopoldt-and-Gross-Kuzmin-December-11-2026/paper.pdf)<!-- /cite --> · <!-- cite:induce -->[(13.4) · pp. 65–66](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-conjectures-of-Leopoldt-and-Gross-Kuzmin-December-11-2026/paper.pdf)<!-- /cite --> | 全奇指標に対しひねりを固定し、逆指標成分の負の対数で係数を求める。 |

本稿の Theorem 1.1 は [完全な $p$ 進 Schanuel 予想の証明](../padic-schanuel/article.ja.md#proof-1-step-1)で代数的な指数値の場合に使われる。

## 11. 原典を読む入口と確認範囲

<!-- reading-list -->
- [§3.6 · p. 18](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-conjectures-of-Leopoldt-and-Gross-Kuzmin-December-11-2026/paper.pdf) — 二つの補間評価をどう使うか
- [(5.4) and Lemma 5.3 · p. 28](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-conjectures-of-Leopoldt-and-Gross-Kuzmin-December-11-2026/paper.pdf) — 二種類の誤差を同時に扱う不等式
- [(11.2) · pp. 56–57](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-conjectures-of-Leopoldt-and-Gross-Kuzmin-December-11-2026/paper.pdf) — 小さな値を有理超平面上の方向に変える箇所
- [(2.2)–(2.4) · p. 12](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-conjectures-of-Leopoldt-and-Gross-Kuzmin-December-11-2026/paper.pdf) — 局所次数による中心化
- [(13.3) · p. 65](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-conjectures-of-Leopoldt-and-Gross-Kuzmin-December-11-2026/paper.pdf) — 固有空間とレギュレーターの符号
- [§15.4 · pp. 76–78](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-conjectures-of-Leopoldt-and-Gross-Kuzmin-December-11-2026/paper.pdf) — 先頭係数の正規化と分解群
<!-- /reading-list -->

主張と証明の帰着、二誤差評価の適用、局所ノルムと付値の規約、Gross–Stark 公式の符号を照合した。§§4–11 の全ての近似定数・階数損失の再計算と引用先の証明の検証は行っていない。[公式 Lean 対象一覧](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/lean/docs/382.md) は対数の独立性と関係、整数多項式の評価、四指数、単数と局所ノルムの階数を挙げる。Gross の先頭項公式は対象外である。ここでは Lean を再実行していない。

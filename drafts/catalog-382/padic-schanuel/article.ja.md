# The p-adic Schanuel conjecture

**指数の微分関係を二つの展開点で比較し、グラフの交わりを測る**

原稿は、指数の連鎖律からのずれを測る微分形式の階数を決定する。最小の一次関係があれば、代数的近似点での接触次数と指数グラフ上の補間が同じ核の長さに両立しない評価を与える。

## 1. 主要結果

### Theorem A

$p$ を任意の素数とし、$\mathbb C_p=\widehat{\overline{\mathbb Q}_p}$ で $v_p(p)=1$ とする。$D_p=\{u\in\mathbb C_p:v_p(u)>1/(p-1)\}$ 上で $E(u)=\exp_p(u)$ と書く。任意の $z\in D_p^n$ に対し、$Ez=(E(z_i))_i$、$r(z)=\dim_{\mathbb Q}\langle z_i\rangle_{\mathbb Q}$ とおく。普遍微分 $d$ を用いて $\omega(u)=dE(u)/E(u)-du\in\Omega^1_{\mathbb C_p/\mathbb Q}$ とすると、

$$
\operatorname{trdeg}_{\mathbb Q}\mathbb Q(z,Ez)\ge r(z),
\qquad \dim_{\mathbb C_p}\langle\omega(z_i)\rangle_{\mathbb C_p}=r(z).
$$

<!-- cite:main -->[Theorem A · p. 1](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-p-adic-Schanuel-conjecture-December-11-2026/paper.pdf)<!-- /cite -->

### Proposition 1.1 — 等号と孤立点

$\overline{\mathbb Q}\subset\mathbb C_p$ を固定し、$\Gamma_n\subset\mathbb G_a^n\times\mathbb G_m^n$ を $E$ のグラフとする。$x=(z,Ez)$ の $\overline{\mathbb Q}$ 上の代数的軌跡を $W_x$ とする。$W_x^{\rm an}\cap\Gamma_n$ の $x$ での芽は滑らかで、次元は $\delta(z)=\operatorname{trdeg}_{\mathbb Q}\mathbb Q(z,Ez)-r(z)$ である。Theorem A の不等式で等号が成り立つことと、ある $\overline{\mathbb Q}$ 上の代数多様体と $\Gamma_n$ の交わりで $x$ が孤立することは同値である。

<!-- cite:local -->[Proposition 1.1 · p. 2](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-p-adic-Schanuel-conjecture-December-11-2026/paper.pdf)<!-- /cite -->

### Theorem 1.2 — 最大階数の点の有限性

$\overline{\mathbb Q}$ 上の閉代数多様体 $V\subset\mathbb G_a^n\times\mathbb G_m^n$ を固定し、$D=\dim V$ とする。$V^{\rm an}\cap\Gamma_n$ の点で $r(z)=D$ となるものは有限個で、いずれも単純な孤立交点である。その全座標は $\mathbb Q_p$ の一つの有限拡大に入る。

<!-- cite:finite -->[Theorem 1.2 · p. 3](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-p-adic-Schanuel-conjecture-December-11-2026/paper.pdf)<!-- /cite -->

### Theorem B

同じ $V$ で $c=1/(p-1)$ とする。$V^{\rm an}$ 内で各 $i$ に対し

$$
v_p(Z_i)\ge c,\qquad |Y_i|_p\le1,\qquad Y_i^p=E(pZ_i).
$$

この条件で定まるアフィノイド空間の各既約成分を被約化する。さらに $v_p(Z_i)>c$、$v_p(Y_i-1)>c$ を課して得る空でない部分を片と呼ぶ。これらは $V^{\rm an}\cap\Gamma_n$ の有限被覆をなす。

各片の加法座標を含む最小の有理線形部分空間を $L$ とし、$T_L$ を $m\in L^\perp\cap\mathbb Z^n$ に対する $Y^m=1$ で定める。$r=\dim L$ はその片での $r(z)$ の最大値である。片の $\overline{\mathbb Q}$ 上の Zariski 閉包 $W$ は $V\cap(L\times T_L)$ の既約成分であり、片の解析的次元 $s$ は $s\le r$、$s+r=\dim W\le D$ を満たす。同じ被覆は $\mathbb C_p$ の任意の完備階数一付値拡大でも使える。

<!-- cite:pieces -->[Theorem B · p. 3](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-p-adic-Schanuel-conjecture-December-11-2026/paper.pdf)<!-- /cite -->

## 図の矢印に付した引用

<!-- reference-guide -->
略号のない定理・補題・節・式番号は本原稿 [The p-adic Schanuel conjecture](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-p-adic-Schanuel-conjecture-December-11-2026/paper.pdf) を指します。外部入力には次の略号を使います。

- [OpenAI26a](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Arithmetic-tensor-geometry-December-11-2026/paper.pdf) OpenAI — *Arithmetic tensor geometry*：素数 2 の場合に五進の符号へ Gaussian cut formula を適用。2026-12-09。
- [OpenAI26b](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Adelic-comparison-for-tensors-and-Hodge-filtrations-December-11-2026/paper.pdf) OpenAI — *Adelic comparison for tensors and Hodge filtrations*：テンソルの局所比較、二つの旗の距離と Taylor 展開の輸送。2026-12-09。
- [OpenAI26c](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Monodromy-and-algebraic-relations-among-periods-December-11-2026/paper.pdf) OpenAI — *Monodromy and algebraic relations among periods*：高さの同時近似、Kummer 像の指数評価、極限の旗。2026-12-09。
- [OpenAI26g](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-conjectures-of-Leopoldt-and-Gross-Kuzmin-December-11-2026/paper.pdf) OpenAI — *The conjectures of Leopoldt and Gross–Kuz’min*：代数的な指数値をもつ組で弱い Schanuel 予想を適用。2026-12-08。
- [Bos08](https://www.uni-muenster.de/IVV5WS/WebHop/user/weckerm/heft378.pdf) Siegfried Bosch — *Lectures on Formal and Rigid Geometry*：アフィノイド環の正規化と剰余体。原稿の2014年版に対応する講義録で照合。Münster, April 2008。

各引用に結果番号とページを付します。誌面番号とPDF内の位置が異なる場合は両方を示します。GitHubの閲覧リンクではページ位置への自動移動を前提としません。
<!-- /reference-guide -->

## 2. Theorem A の証明 — 接触次数と補間の両立不能性

<!-- proof-target:1 -->証明対象：[Theorem A · p. 1](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-p-adic-Schanuel-conjecture-December-11-2026/paper.pdf)<!-- /proof-target -->

**証明の道筋。** 指数関数の加法公式から $\omega$ は円板内の有理関係を保つ。したがって有理独立な組で $\omega$ の一次独立性を示せばよい。背理法で最小関係をとり、その軌跡と指数グラフ上の弧で同じ多項式を調べる。

![最小関係から始め、共通の核の長さを二方向から評価する。](diagrams/rank.ja.svg)

### 1. 最小関係から形式的超曲面へ

関係をもつ最小の有理部分空間の基底 $u_1,\ldots,u_n\in D_p$ をとり、$y=Eu$ とする。$\sum c_i\omega(u_i)=0$ を $c_n=1$ と正規化する。最小性より $c_i\in\mathbb Q(u,y)$ は有理独立である。閉形式なので $\sum_{i<n}dc_i\wedge\omega(u_i)=0$ となり、各 $dc_i$ は $\omega(u_j)$ の張る空間に入る。$\mathbb Q(c_1,\ldots,c_n)$ を基礎体とすると $\sum c_i\,dy_i/y_i=d(\sum c_i u_i)$ である。超越的な $y_j$ があれば、トレースを取った後の留数が $c_i$ の非自明な整数関係を与える。よって $y_i$ はすべてこの基礎体上代数的であり、$dy_i,du_i$ も同じ空間に入る。従って $\operatorname{trdeg}_{\mathbb Q}\mathbb Q(u,y)=n-1$ となる。

<!-- cite:minimal -->[Lemmas 2.1–2.2 · pp. 9–10](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-p-adic-Schanuel-conjecture-December-11-2026/paper.pdf)<!-- /cite -->

全ての $y_i$ が $\mathbb Q$ 上代数的ならば、$v_p(y_i-1)=v_p(u_i)>1/(p-1)$ より弱い形を $\log_p y_i=u_i$ に適用でき、超越次数は $n$ となる。そこで $y_1$ を超越的とする。以降は原稿の順に $x=(y,1+u)$、$W$ をその $\mathbb Q$ 上の軌跡とし、変数を $(y,1+z)$ と書く。$\Phi_b=\log(y/y(b))-(z-z(b))$ の微分 $\Omega$ は $x$ で階数 $n-1$ をもつので、$\Phi_x$ は $W$ の形式的な芽を超曲面に同型に写す。独立な $n-1$ 本のグラフ方程式と $W$ の余法線を与える $n+1$ 本の式は単純零点 $x$ をもつ。したがって $x$ は $\mathbb Q_p$ の有限拡大上にある。

<!-- cite:weak -->[&#91;OpenAI26g, Theorem 1.1, p. 1&#93;](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-conjectures-of-Leopoldt-and-Gross-Kuzmin-December-11-2026/paper.pdf)<!-- /cite --> · <!-- cite:locus -->[Proposition 4.1 · pp. 20–21](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-p-adic-Schanuel-conjecture-December-11-2026/paper.pdf)<!-- /cite --> · <!-- cite:descent -->[Lemma 2.4 · pp. 11–12](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-p-adic-Schanuel-conjecture-December-11-2026/paper.pdf)<!-- /cite -->

### 2. Jet の条件数を一段下げる

接超平面 $A_x=\Omega_x(T_xW)$ は法線 $c$ の有理独立性から $A_x\cap\mathbb Q^n=0$ を満たす。$dy_x(\xi)\ne0$ で方向 $\beta=\Omega_x(\xi)$ の直線が像に入れば、これを弧 $X(s)$ に持ち上げる。弧上の閉形式 $dy_i/y_i-dz_i-\beta_i\,ds$ の関係は定数係数の関係で生成される。実際、独立な部分列で展開し、外微分を $\partial_s$ で縮約すると各係数の微分が消える。動く $y_j$ に留数計算を施すと全関係を消す一つの非零整数ベクトルが得られる。$\Omega$ の最大小行列式から作った法線も弧上でこれを消すので、$s=0$ で $A_x$ に非零整数ベクトルが入ってしまう。

<!-- cite:locus -->[Proposition 4.1 · pp. 20–21](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-p-adic-Schanuel-conjecture-December-11-2026/paper.pdf)<!-- /cite --> · <!-- cite:minimal -->[Lemmas 2.1–2.2 · pp. 9–10](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-p-adic-Schanuel-conjecture-December-11-2026/paper.pdf)<!-- /cite -->

点と方向を同時に動かし、直線上での消滅を表す係数条件に Noether 性を使う。すると稠密開集合上の代数的近似点 $b$ と、$\Omega_b(\xi)\in H$、$dy_b(\xi)\ne0$ を満たす $h$ 次元平面 $H$ に対し、接触次数に一様上界がある。したがって

$$
\dim_{\mathbb C}\widehat{\mathcal O}_{W_{\mathbb C},b}/(\mathfrak m_b^R+\Phi_b^*I(H))\le C_0R^{h-1}.
$$

以下の同時実現では、固定した正整数 $a$ について $(y,z)\mapsto(y^a,az)$ としてよい。稠密開集合を縮めると完備局所環が同型となり、変換後の写像は $a\Phi_b$ に引き戻されるので、接触次数の上界は変わらない。$p$ 進側で確かめた接ベクトルの存在は $\Omega_b^{-1}(H)\not\subseteq\ker dy_b$ という代数行列の階数条件であり、任意の複素埋込みで得られる共役点でも成り立つ。

<!-- cite:contact -->[Proposition 4.2 · pp. 21–22](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-p-adic-Schanuel-conjecture-December-11-2026/paper.pdf)<!-- /cite -->

### 3. 二つの展開点で同じ多項式の核を測る

ここでの長さは有限群の位数の対数を正規化して極限をとる量である。$H$ の座標を与える $h$ 個の成分を選ぶ。次数 $\le d<R$ の $h$ 変数多項式 $P$ に対し、$P((\log y-z)_{\rm sel}/(2\pi i))$ の jet を調べる。別に $P((\log y)_{\rm sel}/(2\pi i))$ を単項式で打ち消す条件を課し、$R$ 段を超える係数を除く。残る入力を $J$、さらに $W$ の方程式と $r\in H^\perp\cap\mathbb Z^n$ に対する $y^r-1,r\cdot z$ を法として最初の式を消す入力を $K$ とする。共通点 $b$ では各段の追加条件が上の次元で抑えられる。補助変数だけの核の長さを引くと $|K^\infty|\ge |J^\infty|-wC_0R^h$ を得る。ここで $w=2\eta\ge2\eta_*>0$ は各段の重みである。

<!-- cite:jet -->[§5.2 · pp. 25–27](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-p-adic-Schanuel-conjecture-December-11-2026/paper.pdf)<!-- /cite --> · <!-- cite:real -->[Theorem 5.1 · pp. 27–29](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-p-adic-Schanuel-conjecture-December-11-2026/paper.pdf)<!-- /cite --> · <!-- cite:kernel -->[Proposition 5.5 · p. 31](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-p-adic-Schanuel-conjecture-December-11-2026/paper.pdf)<!-- /cite -->

弧 $X(t)=(y(t),1+z(t))$ は冪級数として $\log y(t)=z(t)$ を満たし、指定した $p$ 進埋め込みで $X(t_*)=x$ となる。複素側の二つの中心は $(b,t_*)$ と $(X(t_0),t_0)$ で、$t_0\ne0$ を $0$ に近づける。まず $X,t$ を独立変数として jet をとり、その後に弧に制限する。弧が $W$ 上にあるとは仮定しない。$G(t_*)=0$、$G(0)\ne0$ となる多項式 $G$ の冪 $G^R$ は共通点の $t_*$ で jet を消すが、弧の原点近くでは可逆である。この差から方程式の像をグラフへの制限の核に移す。$P(0)=0$ ならば弧への制限は消え、定数入力だけで $wR$ の階数がある。各埋め込み $\alpha$ で定数項の像を測ると $|e_!K^\alpha|\le B+2(1-\eta)d-wR$ となる。ここで $e(P)=P(0)$、$B$ は通常のスカラー入力の長さである。

<!-- cite:division -->[Lemmas 5.2–5.3 · pp. 29–30](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-p-adic-Schanuel-conjecture-December-11-2026/paper.pdf)<!-- /cite --> · <!-- cite:constant -->[Proposition 5.6 · pp. 31–32](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-p-adic-Schanuel-conjecture-December-11-2026/paper.pdf)<!-- /cite -->

同時実現には、共役点の分布と Kummer 像を制御し、各評価行に必要な根を指定する。無限素点と有限素点のテンソルの比較から、これらの埋め込みを全ての長さの検査に共通に選ぶ。正定数 $B_0,\eta_*$ は $d,R$ の選択に先立って固定する。$p=2$ では、正規化した Fourier 変換を 2 で整に保つため基数 $5$ を使う。

<!-- cite:sample -->[(6.7) · p. 39](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-p-adic-Schanuel-conjecture-December-11-2026/paper.pdf)<!-- /cite --> · <!-- cite:translate -->[Lemmas 6.3–6.4 · pp. 43–45](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-p-adic-Schanuel-conjecture-December-11-2026/paper.pdf)<!-- /cite --> · <!-- cite:assemble -->[§12.5 · pp. 144–146](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-p-adic-Schanuel-conjecture-December-11-2026/paper.pdf)<!-- /cite --> · <!-- cite:radix -->[Appendix A · pp. 146–147](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-p-adic-Schanuel-conjecture-December-11-2026/paper.pdf)<!-- /cite -->

### 4. 短い桁区間で補間する

$L=2$（$p=2$ では $L=5$）とする。短い桁区間ごとに $P(a_k+L^{s_k}\alpha)$ の像の長さと対応する定数項の像の長さが一致する。$s_k=o(\log k)$ なので、次数順の補間基底で評価行列の行列式の $L$ 進付値は $o(\log k)$ となる。全評価を合わせると正規化した長さを失わない。$q=\binom{d+h}{h}$ 個の行について $|K^\infty|\le\sum_\alpha|e_!K^\alpha|$ を得る。$|J^\infty|=qB+2(1-\eta-B_0)\sum_{|\beta|\le d}|\beta|$ と単項式次数の平均 $hd/(h+1)$ を用いると上下界から

$$
2\eta_*R\le wR\le\frac{2(B_0h+1-\eta)}{h+1}d+\frac{wC_0R^h}{q}.
$$

$d=\lfloor R^{n/(n+1)}\rfloor$ では右辺は $1\le h\le n$ に一様に $O(R^{n/(n+1)})$ であり矛盾する。従って微分形式の階数は $r(z)$ である。これらは $dz_i,dE(z_i)$ の張る空間に属し、その次元は超越次数なので下界も従う。

<!-- cite:interp -->[Lemma 5.7 · pp. 32–33](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-p-adic-Schanuel-conjecture-December-11-2026/paper.pdf)<!-- /cite --> · <!-- cite:end -->[(5.18) · p. 33](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-p-adic-Schanuel-conjecture-December-11-2026/paper.pdf)<!-- /cite -->

## 3. Proposition 1.1 の証明 — 必要な方程式の数

<!-- proof-target:2 -->証明対象：[Proposition 1.1 · p. 2](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-p-adic-Schanuel-conjecture-December-11-2026/paper.pdf)<!-- /proof-target -->

![整数の関係を除いてグラフ方程式の微分をとる。](diagrams/local.ja.svg)

### 1. 整数行列で関係を分離する

$mz=0$ を満たす整数行は飽和格子をなす。その基底を $\mathrm{GL}_n(\mathbb Z)$ の行に延長する。$F_i=Y_i/E(Z_i)$ とおくと、逆行列も整なので、新しい行の $F^m-1$ は $F_i-1$ と同じイデアルを生成する。関係行では $W_x$ 上 $mZ=0$、$Y^m=1$ より式は恒等的に消え、$r(z)$ 本だけが残る。

<!-- cite:germ -->[Proof of Proposition 1.1 · p. 13](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-p-adic-Schanuel-conjecture-December-11-2026/paper.pdf)<!-- /cite -->

### 2. 余接空間で階数を読む

$x$ は $W_x$ の生成点なので滑らかで、余接空間は普遍微分の空間に埋め込まれる。残った式の微分は $\omega(z_i)$ の行変換であり Theorem A より独立である。陰関数定理から次元は $\dim W_x-r(z)$ となる。$x$ を通る $\overline{\mathbb Q}$ 上の任意の多様体は $W_x$ を含むので、孤立性は $\delta(z)=0$ と同値である。

<!-- cite:main -->[Theorem A · p. 1](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-p-adic-Schanuel-conjecture-December-11-2026/paper.pdf)<!-- /cite --> · <!-- cite:germ -->[Proof of Proposition 1.1 · p. 13](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-p-adic-Schanuel-conjecture-December-11-2026/paper.pdf)<!-- /cite -->

## 4. Theorem B の証明 — 解析的な片と代数的成分

<!-- proof-target:3 -->証明対象：[Theorem B · p. 3](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-p-adic-Schanuel-conjecture-December-11-2026/paper.pdf)<!-- /proof-target -->

![閉円板で成分を有限化し、一般点の次元から閉包を決める。](diagrams/cover.ja.svg)

### 1. 閉円板上で被覆を作る

$v_p(Z_i)\ge c$ ならば $E(pZ_i)$ は収束する。内部で $Y_i=\zeta E(Z_i)$、$\zeta^p=1$ となり、非自明な $\zeta$ では $v_p(\zeta-1)=c$ なので狭義不等式で目的の根だけが残る。アフィノイド環は Noether 環なので成分は有限個である。

<!-- cite:disk -->[§3.4, (3.3) · p. 17](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-p-adic-Schanuel-conjecture-December-11-2026/paper.pdf)<!-- /cite --> · <!-- cite:aff -->[&#91;Bos08, §1.4, Propositions 2–3, 誌面 p. 22 / PDF p. 24&#93;](https://www.uni-muenster.de/IVV5WS/WebHop/user/weckerm/heft378.pdf#page=24)<!-- /cite -->

### 2. 閉包が成分全体を占める理由

各被約既約成分上で非零の関数の零点集合は内部をもたない。Baire の定理により、他の成分と $\overline{\mathbb Q}$ 上の余分な多項式関係を同時に避ける点 $x=(a,Ea)$ がとれる。すると $W=W_x$ で、$ma=0$ から $mZ=0$、$Y^m=1$ が $W$ 上で成り立つ。よって $r=r(a)$ は片での最大階数である。$W^{\rm an}\cap\Gamma_n$ の芽は滑らかで、唯一の成分の被約な芽に一致する。従って $s=\dim W-r$ であり、$L$ 上のグラフに含まれるため $s\le r$ となる。

$W$ を含む $V\cap(L\times T_L)$ の既約成分 $Y$ 上でもグラフ方程式は $r$ 本で足りる。従って $s\ge\dim Y-r\ge\dim W-r=s$ となり、$W=Y$ を得る。

<!-- cite:local -->[Proposition 1.1 · p. 2](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-p-adic-Schanuel-conjecture-December-11-2026/paper.pdf)<!-- /cite --> · <!-- cite:generic -->[Proof of Theorem B · pp. 18–19](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-p-adic-Schanuel-conjecture-December-11-2026/paper.pdf)<!-- /cite -->

### 3. 完備拡大後にも同じ片を使う

拡大体の点を通る元の成分で、狭義不等式を少し強めた有理数 $c'>c$ による閉条件を課す。この非零のアフィノイド環には $\mathbb C_p$ 値点があるので、その成分は元のリストにある。有限な正規化写像が次元の上界を、上で選んだ点の滑らかな近傍が下界を保つ。

<!-- cite:generic -->[Proof of Theorem B · pp. 18–19](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-p-adic-Schanuel-conjecture-December-11-2026/paper.pdf)<!-- /cite -->

## 5. Theorem 1.2 の証明 — 最大階数から単純零点へ

<!-- proof-target:4 -->証明対象：[Theorem 1.2 · p. 3](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-p-adic-Schanuel-conjecture-December-11-2026/paper.pdf)<!-- /proof-target -->

![零次元の片を数え、元のグラフ方程式から単純性を得る。](diagrams/finite.ja.svg)

### 1. 片の次元を使う

$r(z)=D$ ならば $D\le r\le r+s\le D$ であり、該当する各片は零次元の整アフィノイドから得られる一点である。片は有限個なので点も有限個である。一般にも $2s\le D$ で、$V$ が既約なら等号は $W=V=L\times T_L$ を強制する。逆にこの積では原点でのグラフの次元が $\dim L=D/2$ となる。

<!-- cite:pieces -->[Theorem B · p. 3](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-p-adic-Schanuel-conjecture-December-11-2026/paper.pdf)<!-- /cite --> · <!-- cite:bound -->[Corollary 3.8 · p. 19](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-p-adic-Schanuel-conjecture-December-11-2026/paper.pdf)<!-- /cite -->

### 2. 元の多様体上で単純性を調べる

$\dim W_x\ge r(z)=D$ より $W_x$ は $V$ の成分で、$x$ は他の成分に属さない。Proposition 1.1 から交わりは滑らかな零次元の芽である。グラフ方程式の微分から余接空間の基底をなす $D$ 本を選び、$V$ の多項式方程式 $2n-D$ 本を加える。Jacobian が可逆なので Lemma 2.4 より座標は $\mathbb Q_p$ 上代数的である。有限個の点について合成体をとればよい。

<!-- cite:simple -->[Proof of Theorem 1.2 · p. 19](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-p-adic-Schanuel-conjecture-December-11-2026/paper.pdf)<!-- /cite --> · <!-- cite:descent -->[Lemma 2.4 · pp. 11–12](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-p-adic-Schanuel-conjecture-December-11-2026/paper.pdf)<!-- /cite -->

## 6. どの論文が、どの段階を担うか

| 供給元 | 使用箇所 | 適用条件と役割 |
|---|---|---|
| <!-- cite:weak -->[&#91;OpenAI26g, Theorem 1.1, p. 1&#93;](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-conjectures-of-Leopoldt-and-Gross-Kuzmin-December-11-2026/paper.pdf)<!-- /cite --> | <!-- cite:locus -->[Proposition 4.1 · pp. 20–21](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-p-adic-Schanuel-conjecture-December-11-2026/paper.pdf)<!-- /cite --> | [指数値の選択](#proof-1-step-1)で $1+D_p$ にある代数的な値の対数に適用する。 |
| <!-- cite:height -->[&#91;OpenAI26c, Lemma 2.5, p. 11&#93;](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Monodromy-and-algebraic-relations-among-periods-December-11-2026/paper.pdf)<!-- /cite --> · <!-- cite:kummer -->[&#91;OpenAI26c, Lemma 3.1, p. 18&#93;](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Monodromy-and-algebraic-relations-among-periods-December-11-2026/paper.pdf)<!-- /cite --> | <!-- cite:sample -->[(6.7) · p. 39](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-p-adic-Schanuel-conjecture-December-11-2026/paper.pdf)<!-- /cite --> · <!-- cite:translate -->[Lemmas 6.3–6.4 · pp. 43–45](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-p-adic-Schanuel-conjecture-December-11-2026/paper.pdf)<!-- /cite --> | 滑らかな一般ファイバーをもつモデルで垂直因子を含む有限個の高さを近似する。被覆の次数と単元の高さを $k^{o(1)}$ に抑え、Kummer 像から評価点の間隔を得る。 |
| <!-- cite:tensor -->[&#91;OpenAI26b, Theorem A.1, p. 6&#93;](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Adelic-comparison-for-tensors-and-Hodge-filtrations-December-11-2026/paper.pdf)<!-- /cite --> · <!-- cite:tpl -->[&#91;OpenAI26b, Theorem B.13, p. 41&#93;](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Adelic-comparison-for-tensors-and-Hodge-filtrations-December-11-2026/paper.pdf)<!-- /cite --> | <!-- cite:adelic -->[§7 · p. 48](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-p-adic-Schanuel-conjecture-December-11-2026/paper.pdf)<!-- /cite --> · <!-- cite:temp -->[Proposition 7.3 · pp. 55–56](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-p-adic-Schanuel-conjecture-December-11-2026/paper.pdf)<!-- /cite --> · <!-- cite:row -->[§8 · p. 83](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-p-adic-Schanuel-conjecture-December-11-2026/paper.pdf)<!-- /cite --> | 数体上のテンソルに局所汎関数を選び、無限素点では極を払って劣調和性を使う。二旗の距離公式には無限素点での再尺度化を施す。 |
| <!-- cite:cusp -->[&#91;OpenAI26c, Theorem 5.4, p. 32&#93;](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Monodromy-and-algebraic-relations-among-periods-December-11-2026/paper.pdf)<!-- /cite --> · <!-- cite:product -->[&#91;OpenAI26b, Theorem E.15, pp. 130–131&#93;](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Adelic-comparison-for-tensors-and-Hodge-filtrations-December-11-2026/paper.pdf)<!-- /cite --> · <!-- cite:transfer -->[&#91;OpenAI26b, Theorem C.29, pp. 95–96&#93;](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Adelic-comparison-for-tensors-and-Hodge-filtrations-December-11-2026/paper.pdf)<!-- /cite --> | <!-- cite:wt -->[§9 · p. 100](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-p-adic-Schanuel-conjecture-December-11-2026/paper.pdf)<!-- /cite --> · <!-- cite:energy -->[Lemma 9.5 · pp. 107–108](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-p-adic-Schanuel-conjecture-December-11-2026/paper.pdf)<!-- /cite --> · <!-- cite:calibrate -->[Proposition 9.6 · pp. 111–113](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-p-adic-Schanuel-conjecture-December-11-2026/paper.pdf)<!-- /cite --> | モノドロミー自明な重み部分商で極限の旗を得る。整数モノドロミーをもつ二つの場の比較でエネルギーを抑え、離れた円板間で主部を Taylor 係数へ移す。 |
| <!-- cite:gauss -->[&#91;OpenAI26a, Theorem A.1, p. 92&#93;](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Arithmetic-tensor-geometry-December-11-2026/paper.pdf)<!-- /cite --> | <!-- cite:radix -->[Appendix A · pp. 146–147](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-p-adic-Schanuel-conjecture-December-11-2026/paper.pdf)<!-- /cite --> | 五進のラベルの対が加法符号をなすため切断階数を使える。対数を自然対数に換算する。 |
| <!-- cite:aff -->[&#91;Bos08, §1.4, Propositions 2–3, 誌面 p. 22 / PDF p. 24&#93;](https://www.uni-muenster.de/IVV5WS/WebHop/user/weckerm/heft378.pdf#page=24)<!-- /cite --> | <!-- cite:disk -->[§3.4, (3.3) · p. 17](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-p-adic-Schanuel-conjecture-December-11-2026/paper.pdf)<!-- /cite --> · <!-- cite:generic -->[Proof of Theorem B · pp. 18–19](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-p-adic-Schanuel-conjecture-December-11-2026/paper.pdf)<!-- /cite --> | 厳密アフィノイドの有限性と剰余体の性質を使う。 |

逆に Theorem A から弱い形を導くには、代数的数の付値を $p$ の冪で除き、共通の冪で $1+D_p$ に移す。$\log_p p=0$ なら各対数は同じ整数倍を受ける。この帰結と [07 の独立な証明](../leopoldt-gross-kuzmin/article.ja.md#theorem-1-1) からの入力を区別する。

<!-- cite:reverse -->[§1.3 · p. 4](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-p-adic-Schanuel-conjecture-December-11-2026/paper.pdf)<!-- /cite -->

## 7. 原典を読む入口と確認範囲

<!-- reading-list -->
- [Lemmas 2.1–2.2 · pp. 9–10](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-p-adic-Schanuel-conjecture-December-11-2026/paper.pdf) — 最小関係の係数と超越次数
- [Proposition 4.2 · pp. 21–22](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-p-adic-Schanuel-conjecture-December-11-2026/paper.pdf) — 直線を排除して jet の次元を一段下げる
- [Theorem 5.1 · pp. 27–29](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-p-adic-Schanuel-conjecture-December-11-2026/paper.pdf) — 二つの展開点で同時に実現する長さの条件
- [(5.18) · p. 33](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-p-adic-Schanuel-conjecture-December-11-2026/paper.pdf) — 変動する次元に一様な矛盾
- [§12.5 · pp. 144–146](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-p-adic-Schanuel-conjecture-December-11-2026/paper.pdf) — すべての評価行を一度に選ぶ手順
- [Proof of Theorem B · pp. 18–19](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-p-adic-Schanuel-conjecture-December-11-2026/paper.pdf) — 解析的次元から代数的成分へ移る箇所
<!-- /reading-list -->

主張、最小関係と接触評価、二つの長さの比較、交わりの次元と有限性を原稿の証明に沿って照合した。§§6–12 と付録の全ての極限操作・算術的輸送の独立検証は行っていない。Bosch は2008年の講義録で該当結果を確認し、2014年版の番号との照合は保留した。[公式の Lean 対象一覧](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/lean/docs/382.md) は Theorem A の下界と符号を反転した微分形式の階数を挙げる。局所次元公式は対象外であり、ここでは Lean を再実行していない。

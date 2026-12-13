# Schanuel’s conjecture

**指数写像の微分と、経路の移動がつくる部分群**

原稿は、$z$ と $e^z$ の間で体の微分が指数関数の連鎖律からどれだけずれるかを調べる。微分の階数が不足する最小の組では、ある接空間の像に有理的な平行移動が入らない。一方、経路のモノドロミーとジェットの評価で部分群を見つけ、留数からそのような平行移動を作る。

## 1. 主要結果

### Theorem 1.1 — 複素 Schanuel 予想

任意の $z=(z_1,\ldots,z_m)\in\mathbb C^m$ について、$\mathrm{rk}_{\mathbb Q}z$ を成分の有理線形包の次元とすると

$$
\operatorname{trdeg}_{\mathbb Q}\mathbb Q(z_1,\ldots,z_m,e^{z_1},\ldots,e^{z_m})\ge\mathrm{rk}_{\mathbb Q}z.
$$

<!-- cite:main -->[Theorem 1.1 · p. 1](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Schanuels-conjecture-December-11-2026/paper.pdf)<!-- /cite -->

### Corollary 1.2 — 五つの定数

$e,\pi,\log\pi,e^\pi,\pi^e$ は $\mathbb Q$ 上代数的独立である。$\log\pi$ は実対数で、$\pi^e=\exp(e\log\pi)$ とする。

<!-- cite:five -->[Corollary 1.2 · p. 2](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Schanuels-conjecture-December-11-2026/paper.pdf)<!-- /cite -->

### Corollary 1.3 — 対数と四指数予想

非零代数的数の対数で $\mathbb Q$ 上線形独立なものは代数的独立である。特に $\pi$ と全素数の実対数は代数的独立である。

$x_1,x_2$ と $y_1,y_2$ を複素数の二組とする。各組が $\mathbb Q$ 上線形独立なら、少なくとも一つの $e^{x_i y_j}$ は超越数である。各組が $\overline{\mathbb Q}$ 上線形独立なら、少なくとも一つの $x_i y_j$ は $1$ と非零代数的数の全対数の $\overline{\mathbb Q}$ 線形包の外にある。

<!-- cite:four -->[Corollary 1.3 · p. 3](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Schanuels-conjecture-December-11-2026/paper.pdf)<!-- /cite -->

### Corollary 1.4 — 実指数体

$(\mathbb R,<,+,\cdot,\exp)$ の一階理論は決定可能である。順序体の公理、定義可能完備性、$\exp'=\exp$、$\exp(0)=1$ がこれを公理化する。定義可能完備性とは、パラメータを許して定義可能な空でない上に有界な集合が上限をもつことである。

<!-- cite:real -->[Corollary 1.4 · pp. 3–4](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Schanuels-conjecture-December-11-2026/paper.pdf)<!-- /cite -->

### Theorem 1.5 — 微分の独立性

普遍微分 $d$ に対し $w(z)=dz-d(e^z)/e^z\in\Omega^1_{\mathbb C/\mathbb Q}$ とする。任意の有限複素数列について

$$
\dim_{\mathbb C}\langle w(z_1),\ldots,w(z_m)\rangle=\mathrm{rk}_{\mathbb Q}z.
$$

同値な形では、任意の加法写像 $f\colon\mathbb C\to\mathbb C$ に対し、ある体の導分 $\delta\colon\mathbb C\to\mathbb C$ が存在し、すべての $z$ について $\delta z-\delta(e^z)/e^z=f(z)$ となる。

<!-- cite:diff -->[Theorem 1.5 · p. 4](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Schanuels-conjecture-December-11-2026/paper.pdf)<!-- /cite -->

## 図の矢印に付した引用

<!-- reference-guide -->
略号のない定理・補題・節・式番号は本原稿 [Schanuel’s conjecture](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Schanuels-conjecture-December-11-2026/paper.pdf) を指します。外部入力には次の略号を使います。

- [OpenAI26c](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Monodromy-and-algebraic-relations-among-periods-December-11-2026/paper.pdf) OpenAI — *Monodromy and algebraic relations among periods*：固定直線の判定、近似、軌道の指数、平均消滅次数。2026-12-09。
- [AGV73](https://www.cmls.polytechnique.fr/perso/laszlo/sga4/SGA4-3/sga43.pdf) M. Artin, A. Grothendieck, J.-L. Verdier (eds.) — *Théorie des topos et cohomologie étale des schémas (SGA 4)*：有限係数での比較。Exposé XVI, M. Artin, electronic reset, header pagination。
- [Del71](https://www.numdam.org/item/PMIHES_1971__40__5_0.pdf) Pierre Deligne — *Théorie de Hodge II*：混合 Hodge 構造の射の厳密性と対数複体。Publ. Math. IHÉS 40 (1971), 5–57。
- [Del74](https://www.numdam.org/item/PMIHES_1974__44__5_0.pdf) Pierre Deligne — *Théorie de Hodge III*：相対コホモロジーの混合 Hodge 構造。Publ. Math. IHÉS 44 (1974), 5–77。
- [BG26](https://arxiv.org/pdf/2603.08365v3) Alessandro Berarducci, Francesco Gallinaro — *On the elementary theory of the real exponential field*：実 Schanuel 予想の下での完全性。arXiv:2603.08365v3 (2026-09-25)。

各引用に結果番号とページを付します。誌面番号とPDF内の位置が異なる場合は両方を示します。GitHubの閲覧リンクではページ位置への自動移動を前提としません。
<!-- /reference-guide -->

## 2. Theorem 1.1 の証明 — 微分の階数への帰着

<!-- proof-target:1 -->証明対象：[Theorem 1.1 · p. 1](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Schanuels-conjecture-December-11-2026/paper.pdf)<!-- /proof-target -->

**証明の道筋。** $w$ は積の微分則により加法的である。原稿は [Theorem 1.5](#proof-2) で、最小反例の端点がすべて代数的な場合を固定直線の判定で除き、超越的な端点があれば [Proposition 2.1](#proof-3) と留数で矛盾を得る。その階数を超越次数と比較する。

![二種類の端点から同じ階数評価へ](diagrams/rank.ja.svg)

### 1. 超越基底で比較する

$K=\mathbb Q(z,e^z)$ とすると $w(z_j)$ は $dK$ の複素線形包に入る。標数零なので $K$ の超越基底の微分がこの空間を張り、基底を $\mathbb C$ の超越基底に延長すれば独立性も従う。従って Theorem 1.5 が与える次元は $\operatorname{trdeg}_{\mathbb Q}K$ 以下である。

さらに $(z,e^z)$ の $\overline{\mathbb Q}$ 上の代数的包で、指数グラフの局所方程式 $Z_j-z_j-\log(Y_j/e^{z_j})=0$ の微分は同じ階数をもつ。整数関係 $uz=0$ から $uZ=0,\ Y^u=1$ となり、中心で消える対数の和も恒等的に消える。従って余分な方程式を除ける。陰関数定理により交わりは滑らかで、次元は $\operatorname{trdeg}_{\mathbb Q}K-\mathrm{rk}_{\mathbb Q}z$ となる。等号は交点が孤立することと同値である。

<!-- cite:diff -->[Theorem 1.5 · p. 4](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Schanuels-conjecture-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:eq -->[§1.1 · pp. 4–5](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Schanuels-conjecture-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:concl -->[§7 · pp. 20–21](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Schanuels-conjecture-December-11-2026/paper.pdf)<!-- /cite -->

## 3. Theorem 1.5 の証明 — 最小性と留数の矛盾

<!-- proof-target:2 -->証明対象：[Theorem 1.5 · p. 4](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Schanuels-conjecture-December-11-2026/paper.pdf)<!-- /proof-target -->

$\theta=2\pi i$ とし、有理線形独立な $\theta,z_1,\ldots,z_s$ で $d\theta,w(z_1),\ldots,w(z_s)$ が従属となる最小の $s$ をとる。$w(\theta)=d\theta$ で、$\theta$ を加えても階数の不足は減らない。$y=e^z$ とする。

![代数的端点を除き、非零の整数平行移動を作る](diagrams/residue.ja.svg)

### 1. 代数的端点では評価の移動が双対を張る

$M=\mathbb G_m\ltimes\mathbb G_a^s$ の積を $(a,b)(a',b')=(aa',b+ab')$ とする。$V_i=H_1(\mathbb G_m,\{1,y_i\};\mathbb Q)$ のループと経路の基底では、比較行列の上段が $(\theta,\ell_i)$、下段が $(0,1)$ となる。$\ell_i$ は経路に沿う対数である。$2^j$ 乗被覆で持ち上げた終点の変化が、経路に加わるループ数を法 $2^j$ で測る。ねじれとなる単項式 $y^\lambda$ に対し $r_\lambda=\lambda\ell/\theta$ とおくと、数論像の閉包は

$$
H=\{(a,b)\in M:\lambda b=r_\lambda(a-1)\text{ whenever }y^\lambda\text{ is torsion},\ \lambda\in\mathbb Z^s\}.
$$

実際、円分指標の核上の平行移動を消す行は、指標を通るコサイクルを与える。これを 1 の冪根で補正すると各深さで単項式の根が基礎体に入る。因子と $S$ 単数で得る有限生成群で可除性を調べると、その行は上の $\lambda$ が張る $2$ 進空間に入る。

全端点が代数的なら、$\ell=z$ としたとき有理独立性から有限拡大後も $H=M$ である。次数 $d$ 以下の多項式空間 $A_d$ に $\rho(g)P(u)=P(g^{-1}u)$ で作用させる。これは相対ホモロジーと別に用意した Tate 直線の双対、境界を揃える核、対称冪で表示できる。単位元での評価 $e_0$ の移動は稠密集合での評価だから双対を張る。固定直線の判定で $e_0\rho(c)^{-1}P=P(\theta,z)=0$ は代数的係数の $P=0$ を強制する。$dy_i=0$ なので微分の従属も起きない。

<!-- cite:path -->[§§3.1–3.2 · pp. 8–9](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Schanuels-conjecture-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:artin -->[&#91;AGV73, XVI, Corollary 1.6, Theorem 4.1(ii), 誌面 pp. 138, 149 / PDF pp. 145, 156&#93;](https://www.cmls.polytechnique.fr/perso/laszlo/sga4/SGA4-3/sga43.pdf#page=145)<!-- /cite --> <!-- cite:kummer -->[Lemma 3.1 · pp. 10–11](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Schanuels-conjecture-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:presentation -->[§3.3 · p. 11](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Schanuels-conjecture-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:system -->[&#91;OpenAI26c, §8.1, pp. 42–43&#93;](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Monodromy-and-algebraic-relations-among-periods-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:line -->[&#91;OpenAI26c, Corollary 7.2, p. 40&#93;](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Monodromy-and-algebraic-relations-among-periods-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:alg -->[Proposition 3.2 · pp. 11–12](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Schanuels-conjecture-December-11-2026/paper.pdf)<!-- /cite -->

### 2. 有理平行移動を除く

今度は $y_1$ が超越的としてよい。$x=(\theta,z,y)$ の $\overline{\mathbb Q}$ 上の代数的包の滑らかなアフィン開集合 $W$ で座標を $(t,z,y)$ とし、$t,y_i,y_i-1$ を可逆にする。$x$ で $z$ に一致する対数を選び、$\theta$ は定数として

$$
\Phi=\left(\frac t\theta,\frac{z-\log y}{\theta}\right),\qquad
\omega=\Phi^{-1}d\Phi=\left(\frac{dt}t,\frac{dz-dy/y}t\right)
$$

とする。接ベクトルは体の導分に延長できるので $A_x=\omega_x(T_xW)$ は真部分空間である。$0\ne m\in\mathbb Q^s$ を消す独立な $s-1$ 本の整数行からなる行列 $L$ をとる。$\theta,Lz$ に最小性を使うと $\mathbb C(0,m)$ を法とする射影は全射である。従って $A_x$ は $(0,m)$ を含まない。

<!-- cite:min -->[§2 · pp. 6–7](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Schanuels-conjecture-December-11-2026/paper.pdf)<!-- /cite -->

### 3. グラフの閉包の全接空間で微分する

Proposition 2.1 の $H$ の局所逆像 $B$ 上で $\Phi$ のグラフをとり、その Zariski 閉包 $G\subset W_{\mathbb C}\times H$ を考える。$u=(a,b)\in H$ とし、$F=(z-\log y)/\theta-b$ とする。グラフでは $F=0$ だが、$G$ 上の $dF$ は有理微分である。最大階数をとるグラフ点の近傍では、グラフ上での全接空間の像が同じ局所像の原点での接空間となる。グラフの各開片が Zariski 稠密なので、この像は最大階数の開集合上で一定の空間 $D$ である。

$y_1$ は $B$ 上で動くため、正規射影モデルに $\operatorname{ord}_E y_1\ne0$ となる素因子 $E$ がある。完全微分の留数は消えるので $\operatorname{Res}_E(-\theta\,dF)=(\operatorname{ord}_E y_i)_i=m$ となる。$D$ の零化空間はこの留数も消し、$m\in D$ を得る。グラフ上で $\operatorname{Lie}H\subset A_p=\omega_p(T_pW)$ かつ

$$
(0,dF)=\operatorname{Ad}(u)(\omega-u^{-1}du),\qquad
\operatorname{Ad}(u)(0,m)=(0,am).
$$

従って $(0,m)\in A_p$ となり、階数一定のまま $p\to x$ として矛盾する。

<!-- cite:sub -->[Proposition 2.1 · p. 7](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Schanuels-conjecture-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:res -->[§2, residues · pp. 7–8](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Schanuels-conjecture-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:concl -->[§7 · pp. 20–21](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Schanuels-conjecture-December-11-2026/paper.pdf)<!-- /cite -->

### 4. 加法写像を実現する

$\mathbb C$ の有理基底の元 $b$ に対し $w(b)$ は複素線形独立である。$w(b)\mapsto f(b)$ を微分空間の線形汎関数に延長し、$d$ と合成すれば所要の導分を得る。逆に有理独立な有限組に任意の値を指定して加法写像に延長できるので、その組の微分の間に非自明な複素線形関係はない。

<!-- cite:diff -->[Theorem 1.5 · p. 4](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Schanuels-conjecture-December-11-2026/paper.pdf)<!-- /cite -->

## 4. Proposition 2.1 の証明 — ジェットの次元と平均消滅次数

<!-- proof-target:3 -->証明対象：[Proposition 2.1 · p. 7](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Schanuels-conjecture-December-11-2026/paper.pdf)<!-- /proof-target -->

<!-- statement:proposition-2-1 -->

### Proposition 2.1 — 局所像に含まれる部分群

$\theta=2\pi i,z_1,\ldots,z_s$ は有理線形独立、$y=e^z$、$y_1$ は超越的とする。上の $W,x,\Phi,\omega$ について、ある代数的部分群 $H\subset M_{\mathbb C}$ と $v\in T_xW$ が存在して $(H,1)\subset\Phi(W,x)$、$\omega_x(v)\in\operatorname{Lie}H$、$dy_1(v)\ne0$ となる。

<!-- cite:sub -->[Proposition 2.1 · p. 7](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Schanuels-conjecture-December-11-2026/paper.pdf)<!-- /cite -->

<!-- /statement -->

![二つの包含と、存在条件の元の点への移行](diagrams/jets.ja.svg)

### 1. 近似をシート上の恒等式にする

$y_1$ を座標に含む細かいシート $S$ と粗いシートで同じ対数を使う。次数 $1$ と $d$ に共通の固定したモデルをとり、$A_d^\vee$ 上の $e_0$ に軌道評価を適用する。軌道の零化空間 $I_d=\{P\in A_d:P|_H=0\}$ に高さ $k^{o(1)}$ の基底をとれる。特に $I_1$ の各基底方程式について

$$
\lambda z-r_\lambda t=\lambda(z-\log y)+r_\lambda(\theta-t)
$$

は $S$ 上ですべての固定 $C>0$ に対し $o(e^{-Ck})$ である。左辺が非零なら絶対値は $e^{-k^\gamma}$ 以上で $\gamma<1$ だから、恒等的に零となる。よって $\Phi(S)\subset H$ である。粗いシートは軌道評価で尺度を増すときの高さを抑える。

<!-- cite:gap -->[&#91;OpenAI26c, Lemmas 4.1–4.2, pp. 22–24&#93;](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Monodromy-and-algebraic-relations-among-periods-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:index -->[&#91;OpenAI26c, Theorem 6.1, pp. 34–35&#93;](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Monodromy-and-algebraic-relations-among-periods-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:return -->[§4.1 · pp. 12–13](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Schanuels-conjecture-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:plane -->[§4.2 · p. 14](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Schanuels-conjecture-December-11-2026/paper.pdf)<!-- /cite -->

### 2. 交わりのジェットを固定した系で測る

$Q_d=A_d/I_d$ の次元は $q=\binom{d+h}{h}$ である。$H$ が変動するので、先に $W$ のエタール座標の次数 $n$ 未満の単項式 $T$ ごとに補助成分をとる。$\sigma=(t,z)$ の枠で

$$
P\circ\Phi_p+\sum_T T(P_T\circ\Phi_p)\in\mathfrak m_p^j
$$

を課す。共変微分が条件の次数を一つ下げ、定数 $P_T$ で任意のジェットが得られるため、固定した横断的な旗となる。そこで $P_T\in I_d$ と制限し、第一成分を $I_d$ で割る。$H$ の線形方程式に掛かる解析関数を Taylor 多項式で置き換え、逆に $Y_p$ 上の局所切断で引き戻すと、誘導旗 $(F'_p)^j$ は交わりの $j$ 次未満のジェットへの写像の核となる。

$(H,1)\not\subset Y_p$ なら、$Y_p$ の方程式を $H$ に制限した非零級数の一つの位数は一様に有界である。実際、係数が生成するイデアルの増大列が停止する。従って生き残るジェットの次元は $C_1 j^{h-1}$ 以下であり、$1\le j\le Ld$ で余次元を足すと図の下界が従う。

<!-- cite:contact -->[Lemma 5.1 · p. 15](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Schanuels-conjecture-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:jet -->[Lemma 5.2, (5.1) · pp. 16–17](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Schanuels-conjecture-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:concl -->[§7 · pp. 20–21](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Schanuels-conjecture-December-11-2026/paper.pdf)<!-- /cite -->

### 3. 算術的上界の仮定を照合する

各一次方程式は比較後に $\theta^{-1}(\lambda b-r_\lambda a)$ になり、型 $(1,1)$ の直線を張る。$I_d$ はこれらと $A_{d-1}$ の積で生成されるので、補助成分を含む部分空間列は部分混合 Hodge 構造である。重みと Hodge 指数の絶対値は $2d$ 以下となる。旗を部分空間列と交わす前に $\rho(c)^{-1}F$ を $\rho(\sigma)^{-1}F$ に替える。$c(x)=\sigma(x)$ より誤差は $o(e^{-Ck})$ であり、小行列式に同じ非零下界を使うと各段の次元はシート上一定で、適合基底と逆行列は $\exp(O(k^\gamma))$ で抑えられる。ここで $\beta_->\max\{\gamma,7/10,(1+\alpha)/2\}$ とする。

$e_0$ は $(F'_p)^1$ を消し、移動の指数は $k^{o(1)}$ である。階数 $r_0$ の標識を $m=\lfloor\epsilon\log_2 k\rfloor$ 桁まで固定すると、$0<\epsilon r_0^2<\alpha-\alpha_0$ により高さと最小質量の比は $(1+h_{\rm pt}+\log k)/\delta\le k^\alpha$ となる。各共役点で $e_0$ に戻る行を同時比較できる。固定した $d,n$ で平均の候補は有限個なので、選んだ点での極限上界は十分後のシート全体で

$$
h(F'_p)/q\le(3-\eta_0)d/\eta_0
$$

を与える。$\eta_0$ は $d,n$ によらない。

<!-- cite:plane -->[§4.2 · p. 14](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Schanuels-conjecture-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:strict -->[&#91;Del71, Theorem 2.3.5(ii)–(iii), 誌面 p. 30 / PDF p. 27&#93;](https://www.numdam.org/item/PMIHES_1971__40__5_0.pdf#page=27)<!-- /cite --> <!-- cite:split -->[&#91;Del71, Lemmas 1.2.8, 1.2.11, 誌面 pp. 11, 13 / PDF pp. 8, 10&#93;](https://www.numdam.org/item/PMIHES_1971__40__5_0.pdf#page=8)<!-- /cite --> <!-- cite:hyp -->[§6.1 · pp. 17–18](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Schanuels-conjecture-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:flags -->[&#91;OpenAI26c, Theorems 5.2, 5.5, pp. 30, 33–34&#93;](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Monodromy-and-algebraic-relations-among-periods-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:mean -->[&#91;OpenAI26c, Proposition 7.1, pp. 38–40&#93;](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Monodromy-and-algebraic-relations-among-periods-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:apply -->[§6.2 · pp. 18–20](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Schanuels-conjecture-December-11-2026/paper.pdf)<!-- /cite -->

### 4. 群の存在を元の点へ移す

まず $L>(3-\eta_0)/\eta_0$ を固定し、次に全 $1\le h\le s+1$ に対して下界が上界を超えるよう $d$ を選び、最後に $k$ を大きくする。従って $(H,1)\subset Y_p$ である。$y_1$ は $S$ の座標なので第一の包含から所要の接ベクトルも得る。有限個の Taylor 係数で包含を判定できるため、群とベクトルの存在条件は $\overline{\mathbb Q}$ 上構成可能である。$p\to x$ と一般性からこの集合は稠密で、空でない開集合を含み、従って $x$ も含む。

<!-- cite:contact -->[Lemma 5.1 · p. 15](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Schanuels-conjecture-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:concl -->[§7 · pp. 20–21](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Schanuels-conjecture-December-11-2026/paper.pdf)<!-- /cite -->

## 5. Corollary 1.2 の証明 — 引数を増やす

<!-- proof-target:4 -->証明対象：[Corollary 1.2 · p. 2](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Schanuels-conjecture-December-11-2026/paper.pdf)<!-- /proof-target -->

![二つ、三つ、五つの引数に順次適用する](diagrams/five.ja.svg)

### 1. 有理階数を順に確保する

最初の組で $e,\pi$ は代数的独立となり、$\log\pi=a/b$ なら $\pi^b=e^a$ となるので矛盾する。従って $1,i\pi,\log\pi$ は有理線形独立であり、Theorem 1.1 から $e,\pi,\log\pi$ は代数的独立である。図の最後の組の実成分は異なる単項式であり、虚部も合わせて有理階数は $5$ となる。引数と指数値が生成する体に $i$ を加えると五定数と $i$ が生成する体に一致する。$i$ は代数的なので五定数の超越次数は $5$ である。

<!-- cite:main -->[Theorem 1.1 · p. 1](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Schanuels-conjecture-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:five -->[Corollary 1.2 · p. 2](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Schanuels-conjecture-December-11-2026/paper.pdf)<!-- /cite -->

## 6. Corollary 1.3 の証明 — 階数一の行列と一次式の素性

<!-- proof-target:5 -->証明対象：[Corollary 1.3 · p. 3](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Schanuels-conjecture-December-11-2026/paper.pdf)<!-- /proof-target -->

![対数の独立性から二つの四指数命題へ](diagrams/four.ja.svg)

### 1. 代数的指数値を除く

$e^{u_i}$ が代数的なら Theorem 1.1 の下界は $u_i$ だけの超越次数にかかる。$i\pi$ と相異なる素数の実対数の有限列は、虚部と素因数分解の一意性により有理線形独立である。第一成分を $i$ で割っても代数的独立性は保たれる。

<!-- cite:main -->[Theorem 1.1 · p. 1](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Schanuels-conjecture-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:four -->[Corollary 1.3 · p. 3](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Schanuels-conjecture-December-11-2026/paper.pdf)<!-- /cite -->

### 2. 二つの係数体を区別する

すべての指数値が代数的と仮定した通常形では $K=\mathbb Q$、すべての積が指定の線形包に入ると仮定した強い形では $K=\overline{\mathbb Q}$ をとる。必要な対数の有理基底上で積を $K$ 係数のアフィン一次式と書くと、代数的独立性により図の恒等式を得る。全成分が定数なら比をとればよい。そうでなければ並べ替えて $L_{11}$ を非定数とすると、$L_{12}$ か $L_{21}$ はその定数倍となり、対応する組の独立性に反する。

<!-- cite:four -->[Corollary 1.3 · p. 3](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Schanuels-conjecture-December-11-2026/paper.pdf)<!-- /cite -->

## 7. Corollary 1.4 の証明 — 完全性から決定手続へ

<!-- proof-target:6 -->証明対象：[Corollary 1.4 · pp. 3–4](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Schanuels-conjecture-December-11-2026/paper.pdf)<!-- /proof-target -->

![実数への制限と証明探索](diagrams/real.ja.svg)

### 1. 定義可能完備性を列挙する

Theorem 1.1 の実数への制限により完全性定理の仮定を満たす。実指数体はこの公理系のモデルなので、完全性からその一階理論を得る。微分条件は $\epsilon$–$\delta$ で書ける。各論理式についてパラメータを全称量化した上限公理を列挙すれば、任意の文とその否定の証明を並行して探せる。完全性と無矛盾性により一方だけが成功する。

<!-- cite:main -->[Theorem 1.1 · p. 1](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Schanuels-conjecture-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:ax -->[&#91;BG26, Definition 4.5, p. 7&#93;](https://arxiv.org/pdf/2603.08365v3#page=7)<!-- /cite --> <!-- cite:complete -->[&#91;BG26, Theorem 14.4, p. 31&#93;](https://arxiv.org/pdf/2603.08365v3#page=31)<!-- /cite --> <!-- cite:real -->[Corollary 1.4 · pp. 3–4](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Schanuels-conjecture-December-11-2026/paper.pdf)<!-- /cite -->

## 8. どの論文が、どの段階を担うか

| 供給元と結果 | 利用箇所 | 使用内容・必要な仮定 | 確認範囲 |
|---|---|---|---|
| <!-- cite:artin -->[&#91;AGV73, XVI, Corollary 1.6, Theorem 4.1(ii), 誌面 pp. 138, 149 / PDF pp. 145, 156&#93;](https://www.cmls.polytechnique.fr/perso/laszlo/sga4/SGA4-3/sga43.pdf#page=145)<!-- /cite --> <!-- cite:log -->[&#91;Del71, (3.2.2), (3.2.5), 誌面 p. 35 / PDF p. 32&#93;](https://www.numdam.org/item/PMIHES_1971__40__5_0.pdf#page=32)<!-- /cite --> <!-- cite:relative -->[&#91;Del74, (6.3.2)–(6.3.3), (8.3.8)–(8.3.9), 誌面 pp. 21, 43 / PDF pp. 18, 40&#93;](https://www.numdam.org/item/PMIHES_1974__44__5_0.pdf#page=18)<!-- /cite --> | <!-- cite:path -->[§§3.1–3.2 · pp. 8–9](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Schanuels-conjecture-December-11-2026/paper.pdf)<!-- /cite --> [§3 · 1](#proof-2-step-1) | 標数零の曲線と端点の有限係数比較、相対複体の対数形式を使う。 | 記述・適用 |
| <!-- cite:system -->[&#91;OpenAI26c, §8.1, pp. 42–43&#93;](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Monodromy-and-algebraic-relations-among-periods-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:line -->[&#91;OpenAI26c, Corollary 7.2, p. 40&#93;](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Monodromy-and-algebraic-relations-among-periods-December-11-2026/paper.pdf)<!-- /cite --> | <!-- cite:alg -->[Proposition 3.2 · pp. 11–12](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Schanuels-conjecture-December-11-2026/paper.pdf)<!-- /cite --> [§3 · 1](#proof-2-step-1) | 有限拡大後も全アフィン群に稠密な移動で評価する。 | 記述・適用 |
| <!-- cite:gap -->[&#91;OpenAI26c, Lemmas 4.1–4.2, pp. 22–24&#93;](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Monodromy-and-algebraic-relations-among-periods-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:index -->[&#91;OpenAI26c, Theorem 6.1, pp. 34–35&#93;](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Monodromy-and-algebraic-relations-among-periods-December-11-2026/paper.pdf)<!-- /cite --> | <!-- cite:return -->[§4.1 · pp. 12–13](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Schanuels-conjecture-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:plane -->[§4.2 · p. 14](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Schanuels-conjecture-December-11-2026/paper.pdf)<!-- /cite --> [§4 · 1](#proof-3-step-1) | 同じ標識で方程式の高さと移動の指数を抑える。 | 記述・適用 |
| <!-- cite:strict -->[&#91;Del71, Theorem 2.3.5(ii)–(iii), 誌面 p. 30 / PDF p. 27&#93;](https://www.numdam.org/item/PMIHES_1971__40__5_0.pdf#page=27)<!-- /cite --> <!-- cite:split -->[&#91;Del71, Lemmas 1.2.8, 1.2.11, 誌面 pp. 11, 13 / PDF pp. 8, 10&#93;](https://www.numdam.org/item/PMIHES_1971__40__5_0.pdf#page=8)<!-- /cite --> | <!-- cite:apply -->[§6.2 · pp. 18–20](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Schanuels-conjecture-December-11-2026/paper.pdf)<!-- /cite --> [§4 · 3](#proof-3-step-3) | 部分混合 Hodge 構造の列に適合する基底を選ぶ。 | 記述・適用 |
| <!-- cite:flags -->[&#91;OpenAI26c, Theorems 5.2, 5.5, pp. 30, 33–34&#93;](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Monodromy-and-algebraic-relations-among-periods-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:mean -->[&#91;OpenAI26c, Proposition 7.1, pp. 38–40&#93;](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Monodromy-and-algebraic-relations-among-periods-December-11-2026/paper.pdf)<!-- /cite --> | <!-- cite:hyp -->[§6.1 · pp. 17–18](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Schanuels-conjecture-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:apply -->[§6.2 · pp. 18–20](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Schanuels-conjecture-December-11-2026/paper.pdf)<!-- /cite --> [§4 · 3](#proof-3-step-3) | 一定な段の次元と $2d$ の上界を用いる。 | 記述・適用 |
| <!-- cite:ax -->[&#91;BG26, Definition 4.5, p. 7&#93;](https://arxiv.org/pdf/2603.08365v3#page=7)<!-- /cite --> <!-- cite:complete -->[&#91;BG26, Theorem 14.4, p. 31&#93;](https://arxiv.org/pdf/2603.08365v3#page=31)<!-- /cite --> | <!-- cite:real -->[Corollary 1.4 · pp. 3–4](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Schanuels-conjecture-December-11-2026/paper.pdf)<!-- /cite --> [§7 · 1](#proof-6-step-1) | 実数列での下界から定義可能完備な公理系の完全性を得る。 | 系への入力 |

## 9. 原典を読む入口と確認範囲

<!-- reading-list -->
- [Theorem 1.5 · p. 4](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Schanuels-conjecture-December-11-2026/paper.pdf) — 階数と導分を結ぶ。
- [§2, residues · pp. 7–8](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Schanuels-conjecture-December-11-2026/paper.pdf) — 留数を元の点へ戻す。
- [§4.2 · p. 14](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Schanuels-conjecture-December-11-2026/paper.pdf) — 最初の包含と Hodge 条件を読む。
- [Lemma 5.2, (5.1) · pp. 16–17](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Schanuels-conjecture-December-11-2026/paper.pdf) — 交わりのジェットを固定した旗から得る。
- [§6.2 · pp. 18–20](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Schanuels-conjecture-December-11-2026/paper.pdf) — 摂動と部分商の順序を確認する。
- [§7 · pp. 20–21](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Schanuels-conjecture-December-11-2026/paper.pdf) — 次数・打切り・近似尺度の順を確認する。
<!-- /reading-list -->

§§1–7 の上記の帰着と直接入力の記述・適用を照合した。留数と像の一定性については本稿内の論証を追った。着想元の論文、基礎となる比較定理や実指数体の完全性の証明全体は未検証である。[公式 Lean 案内](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/lean/docs/382.md) は複素 Schanuel 予想、微分と導分、対数や四指数の結果を掲げる。五定数の一括主張は同一覧からは確認できず、実指数体の決定可能性は対象外と明記されている。Lean の再実行はしていない。

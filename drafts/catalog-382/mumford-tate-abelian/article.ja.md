# The Mumford–Tate conjecture for abelian varieties

**共役軌道の有理性と Hecke 点でのジェット補間から正規性を導く**

原稿は、二進モノドロミー群を Betti 座標で有理数体に降下させ、その導来群の各因子を Mumford–Tate 群が正規化することを示す。この正規性が、二つの群の可換環の一致から群自体の一致を引き出す鍵となる。

## 1. 主要結果

### Theorem 1.1 — アーベル多様体の連結モノドロミー群

数体 $F\subset\mathbb C$ 上の任意のアーベル多様体 $A$ に対し、$W=H_1(A(\mathbb C),\mathbb Q)$ とする。$M=\operatorname{MT}(A)$ は Hodge 射 $h:\operatorname{Res}_{\mathbb C/\mathbb R}\mathbb G_m\to\operatorname{GL}(W)_{\mathbb R}$ が経由する最小の $\mathbb Q$ 代数群である。$W_{\mathbb Q_\ell}$ を有理 Tate 加群と同一視し、Galois 像の Zariski 閉包の単位連結成分を $G_\ell$ とする。任意の素数 $\ell$ に対し、重さのスカラーも含めて次が成り立つ。

$$ G_\ell=M_{\mathbb Q_\ell}\subset\operatorname{GL}(W_{\mathbb Q_\ell}). $$

<!-- cite:abelian -->[Theorem 1.1 · p. 1](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-Mumford-Tate-conjecture-for-abelian-varieties-December-11-2026/paper.pdf)<!-- /cite -->

### Theorem 1.2 — 数体上の 1-モチーフ

数体 $F\subset\mathbb C$ 上の 1-モチーフの任意の有限直和 $P$ をとる。各項は格子から半アーベル多様体への射で、格子への Galois 作用は非自明でもよい。Betti 混合 Hodge 構造の群を $\operatorname{MT}(P)$、有理 $\ell$ 進実現上の代数的 Galois 群の単位連結成分を $G_\ell(P)$ とする。任意の素数 $\ell$ に対し、Betti 座標で次が成り立つ。

$$ G_\ell(P)=\operatorname{MT}(P)_{\mathbb Q_\ell}. $$

<!-- cite:mixed -->[Theorem 1.2 · p. 2](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-Mumford-Tate-conjecture-for-abelian-varieties-December-11-2026/paper.pdf)<!-- /cite -->

### Corollary 6.1 — 有限生成体上の比較

$\mathbb C$ の任意の有限生成部分体上の 1-モチーフの任意の有限直和 $P$ に対しても、全素数 $\ell$ で $G_\ell(P)=\operatorname{MT}(P)_{\mathbb Q_\ell}$ が成り立つ。

<!-- cite:special -->[Corollary 6.1 · pp. 19–20](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-Mumford-Tate-conjecture-for-abelian-varieties-December-11-2026/paper.pdf)<!-- /cite -->

## 図の矢印に付した引用

<!-- reference-guide -->
略号のない定理・補題・節・式番号は本原稿 [The Mumford–Tate conjecture for abelian varieties](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-Mumford-Tate-conjecture-for-abelian-varieties-December-11-2026/paper.pdf) を指します。外部入力には次の略号を使います。

- [OpenAI26c](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Monodromy-and-algebraic-relations-among-periods-December-11-2026/paper.pdf) OpenAI — *Monodromy and algebraic relations among periods*：共役軌道の張る空間の有理性と周期行列の下界。2026-12-09。
- [Del82](https://www.jmilne.org/math/Documents/Deligne82.pdf) P. Deligne (notes by J. S. Milne) — *Hodge cycles on abelian varieties*：絶対 Hodge 類の有限軌道と周期の上界。1982, revision 2018-10-01。
- [Com19](https://content.algebraicgeometry.nl/2019-6/2019-6-028.pdf) Johan Commelin — *The Mumford–Tate conjecture for products of abelian varieties*：連結中心の一致。Algebraic Geometry 6 (2019)。
- [Fal83](https://math.uchicago.edu/~drinfeld/Deligne's_conjecture_Manin_conf/Faltings_argument/Faltings.pdf) Gerd Faltings — *Endlichkeitssätze für abelsche Varietäten über Zahlkörpern*：半単純性、準同型の比較と同種写像による高さの変化。Invent. Math. 73 (1983)。
- [LP95](https://people.math.ethz.ch/~pink/ftp/LP3.pdf) Michael Larsen and Richard Pink — *Abelian varieties, ℓ-adic representations, and ℓ-independence*：一素数での階数の一致から全素数への移行。Math. Ann. 302 (1995), author PDF。
- [Rap](https://archive.birs.ca/files/2013/13w5019/files/Rapinchuk-StrongApproximation.pdf) Andrei S. Rapinchuk — *On strong approximation for algebraic groups*：強近似の仮定を照合するための別出典。BIRS archive, 13w5019, 28 pp.。
- [Paz12](https://www.numdam.org/item/10.24033/bsmf.2623.pdf) Fabien Pazuki — *Theta height and Faltings height*：切断した高さの小さい方による誤差評価。Bull. Soc. Math. France 140 (2012)。
- [CM20](https://arxiv.org/pdf/1508.06426v1) Anna Cadoret and Ben Moonen — *Integral and adelic aspects of the Mumford–Tate conjecture*：局所開性の記述、指数の一様有界性、Hodge 極大の場合のアデール像。arXiv:1508.06426v1。
- [Zyw20](https://arxiv.org/pdf/2009.07441v1) David Zywina — *Determining monodromy groups of abelian varieties*：Serre の共通連結化体。arXiv:2009.07441v1。
- [Jos14](https://arxiv.org/pdf/1107.5259v2) Peter Jossen — *On the Mumford–Tate conjecture for 1-motives*：アーベル部分への帰着、重さ作用素の持ち上げと Kummer 写像。arXiv:1107.5259v2。
- [DM22](https://www.jmilne.org/math/xnotes/tc2022.pdf) Pierre Deligne and James S. Milne — *Tannakian Categories*：次数付き対象の群への全射。1982, revision 2022-02-11。
- [Del74](https://www.numdam.org/item/PMIHES_1974__44__5_0.pdf) Pierre Deligne — *Théorie de Hodge III*：1-モチーフの部分対象、有限レベルでのペアリングと Cartier 双対。Publ. Math. IHÉS 44 (1974)。

各引用に結果番号とページを付します。誌面番号とPDF内の位置が異なる場合は両方を示します。GitHubの閲覧リンクではページ位置への自動移動を前提としません。
<!-- /reference-guide -->

## 2. Theorem 1.1 の証明 — 共役作用から群を復元する

<!-- proof-target:1 -->証明対象：[Theorem 1.1 · p. 1](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-Mumford-Tate-conjecture-for-abelian-varieties-December-11-2026/paper.pdf)<!-- /proof-target -->

**証明の道筋。** $D=G_2$、$M_2=M_{\mathbb Q_2}$ とする。共役作用の張る代数を降下させると、$D$ を復元する有理部分群 $R\subset M$ が得られる。[Proposition 3.1](#proof-2) を $R^{\mathrm{der}}$ の各因子に適用して等式を示す。最後に全周期行列の超越次数を求める。

![二進像の降下、正規性、全素数での比較と周期への帰結](diagrams/abelian.ja.svg)

### 1. 二つの群を共通の表現で比較する

$\dim A=0$ なら両群は自明である。以下、必要な有限拡大を先に行って偏極、全幾何学的自己準同型、$A[4]$ と $i$ を定義し、二進像の閉包を連結にする。有限指数への移行で $D$ は変わらない。冪上の Hodge 類の絶対性と Galois 軌道の有限性から $D\subset M_2$ となる。連結中心の一致は Commelin による。Faltings の半単純性から $D$ は簡約的であり、準同型定理から次の等式を得る。

$$ \operatorname{End}_D(W_{\mathbb Q_2})=\operatorname{End}^0_{\bar F}(A)\otimes\mathbb Q_2=\operatorname{End}_{M_2}(W_{\mathbb Q_2}). $$

最後の等号にはアーベル多様体の有理 Hodge 自己準同型の記述を使う。

<!-- cite:basic -->[(2.1) · pp. 3–4](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-Mumford-Tate-conjecture-for-abelian-varieties-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:absolute -->[&#91;Del82, Theorem 2.11, p. 19&#93;](https://www.jmilne.org/math/Documents/Deligne82.pdf#page=19)<!-- /cite --> <!-- cite:finite -->[&#91;Del82, Proposition 2.9, p. 18&#93;](https://www.jmilne.org/math/Documents/Deligne82.pdf#page=18)<!-- /cite --> <!-- cite:center -->[&#91;Com19, Lemma 4.18, 誌面 p. 658 / PDF p. 9&#93;](https://content.algebraicgeometry.nl/2019-6/2019-6-028.pdf#page=9)<!-- /cite --> <!-- cite:commute -->[&#91;Fal83, Sätze 3–4 and Korollar 1, 誌面 pp. 360–361 / PDF pp. 12–13&#93;](https://math.uchicago.edu/~drinfeld/Deligne's_conjecture_Manin_conf/Faltings_argument/Faltings.pdf#page=12)<!-- /cite -->

### 2. 行列単位を一つの軌道にまとめる

$E=\operatorname{End}(W)$、$r=\dim E$、$U=E^{\oplus r}$ とし、行列単位の組を一つの整ベクトルとして取る。トレース双対性と偏極により $U^\vee(-1)\simeq(H^1(A)^{\otimes2})^{\oplus r}$ で、Hodge 指数は $0$ から $2$ である。滑らかな完全交叉曲線 $C\subset A$（次元一では $A$ 自身）から一点を除いた $V$ を用いると、弱 Lefschetz と一点の Gysin 同型から次の表示を得る。

$$ H^1(A)\hookrightarrow H^1(C)\simeq H^1(V),\qquad H^1(V)^{\otimes2}\hookrightarrow H^2(V\times V). $$

この表示は Betti、de Rham、二進の三実現で両立する。比較に必要な有限拡大を Galois 像 $\Gamma$ を取る前に済ませる。格子を交わりで取り、固定分母の変更を許すと、軌道評価のうち固定整ベクトルの場合を適用できる。組を列として読めば $c_g(a)=gag^{-1}$ の全列が同時に得られる。従って図の $S\subset\operatorname{End}(E)$ は有理で、$c_gc_h=c_{gh}$ から単位的部分代数となる。

<!-- cite:conjugate -->[§2.1 · p. 4](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-Mumford-Tate-conjecture-for-abelian-varieties-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:present -->[&#91;OpenAI26c, Theorem 5.5, p. 34&#93;](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Monodromy-and-algebraic-relations-among-periods-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:denom -->[&#91;OpenAI26c, §8.4, p. 62&#93;](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Monodromy-and-algebraic-relations-among-periods-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:orb -->[&#91;OpenAI26c, Theorem 6.1, p. 35&#93;](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Monodromy-and-algebraic-relations-among-periods-December-11-2026/paper.pdf)<!-- /cite -->

### 3. 可換環の一致を二度使う

稠密性と連結性から $D\subset R_{\mathbb Q_2}$ となる。共役作用の張る空間は $\mathfrak d'=\operatorname{Lie}(D^{\mathrm{der}})$ を保つ。$u\in\operatorname{Lie}(R_{\mathbb Q_2})$ が $\mathfrak d'$ 上に誘導する微分は内部微分なので、ある $v\in\mathfrak d'$ に対して $u-v$ は $\mathfrak d'$ と共通の連結中心を中心化する。従って $D$ と可換であり、(2.1) から $M_2$ とも可換である。よって $u-v\in\operatorname{Lie}Z(M_2)\subset\operatorname{Lie}D$ となり、$R_{\mathbb Q_2}=D$ を得る。

$R^{\mathrm{der}}$ の各概 $\mathbb Q$ 単純因子は偏極の倍率指標の核にあり、二進で $D$ に正規化される。Proposition 3.1 により $\mathfrak d'$ は $\operatorname{Lie}(M_2^{\mathrm{der}})$ のイデアルとなる。補イデアルは $D$ と可換なので再び (2.1) から $M_2$ と可換であり、半単純 Lie 代数の中心は零だから消える。従って $D=M_2$ である。数体上で一つの素数における階数の一致を Larsen–Pink に適用する。

<!-- cite:recover -->[(2.2) and §2.3 · pp. 4–5](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-Mumford-Tate-conjecture-for-abelian-varieties-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:normal -->[Proposition 3.1 · p. 5](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-Mumford-Tate-conjecture-for-abelian-varieties-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:rank -->[&#91;LP95, Theorem 4.3, p. 16&#93;](https://people.math.ethz.ch/~pink/ftp/LP3.pdf#page=16)<!-- /cite -->

### 4. 周期、不変量、整係数の像を求める

$P_A$ を $H^1(A)$ の代数的 de Rham 基底から有理 Betti 基底への全比較行列とする。双対作用の群の次元も $\dim G_2$ である。周期軌道の下界と Deligne の上界を合わせると次を得る。

$$ \dim M=\dim G_2\le\operatorname{trdeg}_{\overline{\mathbb Q}}\overline{\mathbb Q}(P_A)\le\dim M. $$

不変量は余作用と自明な余作用の差の核なので係数拡大と可換である。従って $A$ の任意の冪の潜在的 Tate 類は有理 Hodge 類が $\mathbb Q_\ell$ 上張る空間であり、代数性は別問題である。全素数で連結化する共通有限拡大後、Galois 像は $M(\mathbb Z_\ell)$、すなわち整 Tate 格子の安定化群で開であり、Lie 代数は $\operatorname{Lie}(M)_{\mathbb Q_\ell}$ となる。指数は $\ell$ に関して一様有界で、ほとんどすべての $\ell$ で像は交換子部分群と全スカラー単数を含む。さらに $h$ が $M$ への連結 $\mathbb Q$ 群の非自明な同種写像を通して持ち上がらなければ、アデール像は $M(\mathbb A_f)$ で開である。

<!-- cite:period -->[§6.1 · p. 16](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-Mumford-Tate-conjecture-for-abelian-varieties-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:lower -->[&#91;OpenAI26c, Theorem 7.3, p. 41&#93;](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Monodromy-and-algebraic-relations-among-periods-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:upper -->[&#91;Del82, Corollary 6.4, p. 43&#93;](https://www.jmilne.org/math/Documents/Deligne82.pdf#page=43)<!-- /cite --> <!-- cite:all -->[&#91;Zyw20, Proposition 3.2(i), p. 18&#93;](https://arxiv.org/pdf/2009.07441v1#page=18)<!-- /cite --> <!-- cite:open -->[&#91;CM20, §1.2, p. 3&#93;](https://arxiv.org/pdf/1508.06426v1#page=3)<!-- /cite --> <!-- cite:integral -->[&#91;CM20, Theorem A, p. 1&#93;](https://arxiv.org/pdf/1508.06426v1#page=1)<!-- /cite --> <!-- cite:maximal -->[&#91;CM20, Definitions 2.1 and 2.3, p. 4&#93;](https://arxiv.org/pdf/1508.06426v1#page=4)<!-- /cite -->

## 3. Proposition 3.1 の証明 — 正規化を検出する補間行列式

<!-- proof-target:2 -->証明対象：[Proposition 3.1 · p. 5](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-Mumford-Tate-conjecture-for-abelian-varieties-December-11-2026/paper.pdf)<!-- /proof-target -->

<!-- statement:proposition-3-1 -->

### Proposition 3.1 — 正規化群の判定

数体 $K\subset\mathbb C$ 上のアーベル多様体 $A$ と $W=H_1(A(\mathbb C),\mathbb Q)$ 上の有理偏極 $\psi$ をとる。$M=\operatorname{MT}(A)$、$G_\ell$ は Theorem 1.1 と同じとする。連結概 $\mathbb Q$ 単純半単純群 $H\subset\operatorname{Sp}(W,\psi)$ に対し、ある素数 $\ell$ で $G_\ell$ が $H_{\mathbb Q_\ell}$ を正規化すれば、$M$ は $H$ を正規化する。

<!-- cite:normal -->[Proposition 3.1 · p. 5](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-Mumford-Tate-conjecture-for-abelian-varieties-December-11-2026/paper.pdf)<!-- /cite -->

<!-- /statement -->

まず単連結被覆を $\rho:H'=\operatorname{Res}_{L_0/\mathbb Q}H''\to H$ と書き、絶対概単純群 $H''$ がある $w\mid\ell$ で等方的とする。$N$ は Siegel モジュラー多様体の次元である。

![Hecke 点での独立なジェット条件と共役点での低階数近似の矛盾](diagrams/normal.ja.svg)

### 1. Hodge 円の変化で中心を分ける

主偏極をもつ同種なモデルを取り、$\operatorname{Sp}(W,\psi)$ 内の安定化群がちょうど $H$ となる整テンソル $\tau$ を選ぶ。Siegel 空間の点 $z$ で Hodge 円の無限小作用を $Z_z$ とする。標識点 $x$ の $H(\mathbb R)$ 軌道上で $d\Psi_x=0$ なら $[\operatorname{Lie}H_{\mathbb R},Z_x]\tau=0$ となり、Hodge 円は $H$ を正規化する。重さのスカラーは $H$ を中心化するので、$M$ の最小性から $M$ も $H$ を正規化する。従って正規化が失敗すれば短い弧上で $\Psi$ の値を分離できる。

$H''((L_0)_w)$ が非コンパクトなので、強近似で $w$ 以外の有限素点の条件を保って有理点で近似できる。完全 Lie 代数での交換子補正により、語長を定数倍にして精度 $\epsilon$ を $O(\epsilon^{3/2})$ に改善する。これを繰り返し、核が $\ell^{2k}$ で消える同種写像で $m$ 個の中心を作る。ここで $k=O((\log m)^C)$ である。

<!-- cite:level -->[(3.1) and §3.2 · pp. 6–7](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-Mumford-Tate-conjecture-for-abelian-varieties-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:strong -->[&#91;Rap, Theorem 2.3, p. 12&#93;](https://archive.birs.ca/files/2013/13w5019/files/Rapinchuk-StrongApproximation.pdf#page=12)<!-- /cite --> <!-- cite:word -->[§3.3 · pp. 7–8](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-Mumford-Tate-conjecture-for-abelian-varieties-December-11-2026/paper.pdf)<!-- /cite -->

### 2. 重複度の総和を一様に抑える

レベル $\ell^n$ の標識を $H(\mathbb Q_\ell)$ の格子と基礎レベルを保つ部分群で割った空間を $X_n$ とする。最小コンパクト化の正規化 $X_n^*$ 上で Hodge 線束の固定冪の引き戻しを $L_n$ と書く。$f(z)=\log\|\tau\|_z$ の Levi 形式は $\Psi$ の微分を制御する。境界を切り落とすと、ノルムの小さい $\tau$ の二つの持ち上げは $\ell^n$ を法とする合同から一致する。従ってこの部分で $f$ を一価に扱える。切断関数の Dirichlet 積分を抑え、曲線の正規化 $\nu:\widehat C\to C'\subset X_n^*$ 上で部分積分すると、中心を含むチャート $U_n$ で次を得る。

$$ \int_{\nu^{-1}(U_n)}\Delta f\le Ce^{-cn}\deg_{L_n}C'. $$

$\Psi$ の像で半径 $c/m$ に局所化した対数極を足すと、負の部分の質量は $C(1+m^Ce^{-cn})\deg_{L_n}C'$ 以下である。従って $n=\lceil c_1\log m\rceil$、$c_1$ 十分大で $\sum_{y\in S}\operatorname{mult}_y C'\le C\deg_{L_n}C'$ が全既約射影曲線で成り立つ。中心集合 $S$ の爆発 $b$ と例外因子 $E$ に対し、固定冪に替えると $b^*L_n-2E$ は nef、$b^*L_n-E$ は ample となる。Serre 消滅から次数 $D$ の切断で次数 $D$ 未満の全ジェットを指定でき、非零の評価行列式 $a_D$ を選べる。

<!-- cite:curve -->[Proposition 4.1 · p. 8](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-Mumford-Tate-conjecture-for-abelian-varieties-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:energy -->[(4.2)–(4.3) · pp. 9–11](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-Mumford-Tate-conjecture-for-abelian-varieties-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:jets -->[Corollary 4.2 · p. 11](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-Mumford-Tate-conjecture-for-abelian-varieties-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:det -->[§5.2 · pp. 12–13](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-Mumford-Tate-conjecture-for-abelian-varieties-December-11-2026/paper.pdf)<!-- /cite -->

### 3. 多数の埋め込みで同じ Taylor 多項式を使う

同種写像による Faltings 高さの増分は次数の対数の半分以下である。偶数の固定レベルでの theta 高さとの比較と、境界にも共通零点のない theta 座標から、各中心の射影の高さは $O(k+1)$ となる。有限素点でレベルを持ち上げる半径の追加損失は $\ell$ の上でのみ対数で $O(n)$ である。

<!-- cite:isogeny -->[&#91;Fal83, Lemma 5, 誌面 p. 358 / PDF p. 10&#93;](https://math.uchicago.edu/~drinfeld/Deligne's_conjecture_Manin_conf/Faltings_argument/Faltings.pdf#page=10)<!-- /cite --> <!-- cite:theta -->[&#91;Paz12, Corollary 1.3(2), 誌面 pp. 21–22 / PDF pp. 4–5&#93;](https://www.numdam.org/item/10.24033/bsmf.2623.pdf#page=4)<!-- /cite --> <!-- cite:height -->[(5.1) · p. 12](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-Mumford-Tate-conjecture-for-abelian-varieties-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:local -->[(5.2) · p. 13](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-Mumford-Tate-conjecture-for-abelian-varieties-December-11-2026/paper.pdf)<!-- /cite -->

正規化の仮定により有限拡大後の Galois 元は $b\rho(e)$ と書け、$b$ は $H_{\mathbb Q_\ell}$ を中心化する。同一の $b$ を全共役点の標識から除ける。固定した正の割合の埋め込みで少なくとも半数の点が境界から十分離れる。簡約座標で $\tau$ の整係数が $k+1$ の冪で抑えられ、安定化群が正確に $H$ なので標識の種類も同じ形で抑えられる。従って一つの多重円板に共通標識で $q\ge cm/(k+1)^C$ 点が入る。

各切断を一つの次数 $P$ 未満の多項式で近似する。パラメータと枠を変えても係数空間を経由するので階数は $qd_D/2$ 以下である。行列式の各非零項には少なくとも $qd_D/2$ 本の誤差行が入り、各行で $e^{-cP}$ を稼ぐ。$m,n$ と定義体を固定して $D\to\infty$ とし、$\log|a_D|_v$ を $DR_D$ で割って積公式を使うと図の最終不等式を得る。次に $m\to\infty$ として矛盾する。

<!-- cite:level -->[(3.1) and §3.2 · pp. 6–7](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-Mumford-Tate-conjecture-for-abelian-varieties-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:chart -->[§5.4 · p. 14](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-Mumford-Tate-conjecture-for-abelian-varieties-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:product -->[§5.5 · pp. 14–15](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-Mumford-Tate-conjecture-for-abelian-varieties-December-11-2026/paper.pdf)<!-- /cite -->

### 4. 等方性を外す

$[L_0F_0:\mathbb Q]=[L_0:\mathbb Q][F_0:\mathbb Q]$ を満たす全実数体 $F_0$ を選び、$L_0F_0$ のある $\ell$ 上の素点で $H''$ を分裂させる。$A$ の冪のホモロジー $W\otimes F_0$ にトレース形式を用い、$\operatorname{Res}_{F_0/\mathbb Q}H_{F_0}$ に等方的な場合を適用する。$M$ と $G_\ell$ は対角的に作用するので一因子に戻せばよい。

<!-- cite:isotropic -->[§5.6 · pp. 15–16](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-Mumford-Tate-conjecture-for-abelian-varieties-December-11-2026/paper.pdf)<!-- /cite -->

## 4. Theorem 1.2 の証明 — 重さを下げる核の比較

<!-- proof-target:3 -->証明対象：[Theorem 1.2 · p. 2](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-Mumford-Tate-conjecture-for-abelian-varieties-December-11-2026/paper.pdf)<!-- /proof-target -->

$V$ を $P$ の Betti 実現、$H=\operatorname{MT}(P)$、$D=G_\ell(P)$ とする。以下、比較では $\mathbb Q_\ell$ への係数拡大を省略する。Jossen の帰着を連結群について原稿が証明し直す箇所である。

![重さ作用素の持ち上げと純粋な商による包含の検出](diagrams/mixed.ja.svg)

### 1. 次数付き像と核を分ける

有限拡大でトーラスと格子を分裂させる。$Y=\operatorname{gr}^W_0V$、$T=W_{-2}V$、$B$ を全アーベル部分の積とする。Tannakian 双対性から $H$ の次数付き像は次数付き対象の群である。$B\ne0$ なら Theorem 1.1 と偏極の倍率指標で両像が一致する。$B=0$ なら Tate 成分があるとき円分指標の像は無限で、なければ両像は自明である。$\operatorname{gr}^W_jV$ に $j$ 倍で作用する $E$ をとる。重さの余指標を微分すると図の $L_J\to\mathbf1$ は全射で、核 $U_J$ は重さを下げる Lie 代数部分である。

<!-- cite:tannaka -->[&#91;DM22, Proposition 2.21(a), p. 26&#93;](https://www.jmilne.org/math/xnotes/tc2022.pdf#page=26)<!-- /cite --> <!-- cite:weights -->[&#91;Jos14, §§A.2–A.4, pp. 36–38&#93;](https://arxiv.org/pdf/1107.5259v2#page=36)<!-- /cite --> <!-- cite:lift -->[§6.2 · pp. 16–17](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-Mumford-Tate-conjecture-for-abelian-varieties-December-11-2026/paper.pdf)<!-- /cite -->

### 2. 持ち上げを部分対象から得る

$\pi:V\to Y$、$i:T\to V$ に対し、$\pi s=aI_Y$、$ri=aI_T$ を満たす $s:Y\to V$、$r:V\to T$ をとる。次の写像は次数付き作用が $aE$ の全対を与える。

$$ (a,s,r)\longmapsto(a,s\pi-ir-aI_V) $$

$L_H$ の逆像 $C_H$ は $\mathbf1,V,V^\vee(1)$ のコピーの和の Hodge 部分構造である。Deligne の記述と Cartier 双対により 1-モチーフの部分対象から来る。半アーベル部分の捩れ点の稠密性を使って有限拡大上に降下させれば、$D$ も $L_H$ を保つ。

$(1,e)\in L_H$ をとる。$d\in\operatorname{Lie}D$ に対し同じ次数付き作用の $h\in\operatorname{Lie}H$ を取れば、$d-h$ は重さを下げ、$[e,d-h]\in U_H$ となる。$\operatorname{ad}(e)$ は重さを $j=1,2$ 下げる次数で $-j$ 倍なので可逆である。従って $d-h\in U_H$、連結性から $D\subset H$ を得る。

<!-- cite:hodgesub -->[&#91;Del74, (10.1.3), 誌面 pp. 53–54 / PDF pp. 50–51&#93;](https://www.numdam.org/item/PMIHES_1974__44__5_0.pdf#page=50)<!-- /cite --> <!-- cite:pair -->[&#91;Del74, (10.2.5)–(10.2.6), 誌面 p. 64 / PDF p. 61&#93;](https://www.numdam.org/item/PMIHES_1974__44__5_0.pdf#page=61)<!-- /cite --> <!-- cite:cartier -->[&#91;Del74, (10.2.10), 誌面 p. 66 / PDF p. 63&#93;](https://www.numdam.org/item/PMIHES_1974__44__5_0.pdf#page=63)<!-- /cite --> <!-- cite:lift -->[§6.2 · pp. 16–17](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-Mumford-Tate-conjecture-for-abelian-varieties-December-11-2026/paper.pdf)<!-- /cite -->

### 3. 真の包含を排除する

$L_H/L_D\ne0$ なら、これは $U_H$ の商である。重さを下げる写像の次数付き部分は $\operatorname{Hom}(Y,H_1(B))$、$\operatorname{Hom}(H_1(B),T)$、$\operatorname{Hom}(Y,T)$ からなる。偏極と簡約性により、単純商から図の二つの行き先のいずれかに埋め込める。従って $L_D$ を消す非零の $D$ 同変写像が $L_H$ から得られる。

$C_H$ に引き戻す。$H_1(B)$ への写像はアーベル部分の積に対する比較から得られ、格子への延長条件は対応する Kummer 類の消滅である。$\mathbb Q_\ell(1)$ への写像は Cartier 双対の不変ベクトルであり、格子からの持ち上げも同じ消滅で判定できる。原稿は有限生成部分群についてアーベル商、次いで分裂トーラスで除法を調べ、有理 Kummer 写像の単射性を示す。従って両方で Hodge 写像の線形結合となる。元の写像は $H$ 同変となり、純粋な行き先で $U_H$ は自明に作用するので $[U_H,e]=U_H$ を消す。これは $U_H+L_D=L_H$ に反する。

こうして核と次数付き像が一致し、連結群が一致する。全素数で共通の有限拡大はアーベル部分の連結化体を使って得る。次数付き対象への射影の核は標数零のユニポテント群の部分群なので連結である。

<!-- cite:division -->[&#91;Del74, (10.1.5)–(10.1.6), 誌面 pp. 56–57 / PDF pp. 53–54&#93;](https://www.numdam.org/item/PMIHES_1974__44__5_0.pdf#page=53)<!-- /cite --> <!-- cite:kummer -->[&#91;Jos14, Proposition 6.4, p. 26&#93;](https://arxiv.org/pdf/1107.5259v2#page=26)<!-- /cite --> <!-- cite:pure -->[§6.2 · pp. 18–19](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-Mumford-Tate-conjecture-for-abelian-varieties-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:all -->[&#91;Zyw20, Proposition 3.2(i), p. 18&#93;](https://arxiv.org/pdf/2009.07441v1#page=18)<!-- /cite -->

## 5. Corollary 6.1 の証明 — 近傍の代数点からの特殊化

<!-- proof-target:4 -->証明対象：[Corollary 6.1 · pp. 19–20](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-Mumford-Tate-conjecture-for-abelian-varieties-December-11-2026/paper.pdf)<!-- /proof-target -->

有限生成体 $F\subset\mathbb C$ 上のアーベル多様体 $B$ について逆包含を示す。比較する局所系を一つの近傍で自明化し、近傍内の全代数点を使う。

![代数点の群から一般のファイバーの Hodge 射を回収する](diagrams/special.ja.svg)

### 1. 同じ Betti 座標に移す

絶対 Hodge 類の有限軌道から図の最初の包含を得る。定数体上の滑らかな幾何学的整モデル $S$ を縮めて $B$ をアーベルスキームに延長する。正規性から連結な有限エタール被覆は生成点で連結なので、算術的基本群の像は $F$ の Galois 像に等しい。$F\subset\mathbb C$ に対応する $x$ の単連結近傍で標識を固定すると、各代数点 $b$ の作用は同じ基本群を経由する。数体上の Theorem 1.1 から図の第二の包含が従う。

<!-- cite:finite -->[&#91;Del82, Proposition 2.9, p. 18&#93;](https://www.jmilne.org/math/Documents/Deligne82.pdf#page=18)<!-- /cite --> <!-- cite:absolute -->[&#91;Del82, Theorem 2.11, p. 19&#93;](https://www.jmilne.org/math/Documents/Deligne82.pdf#page=19)<!-- /cite --> <!-- cite:specialproof -->[§6.3 · pp. 19–20](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-Mumford-Tate-conjecture-for-abelian-varieties-December-11-2026/paper.pdf)<!-- /cite -->

### 2. 生成と係数拡大を交換する

連結群 $\operatorname{MT}(B_b)$ の有限積の閉包のうち次元最大のものをとる。幾何学的既約性から各群をさらに掛けても変わらず、これが生成群 $J$ である。積写像の優越性は係数拡大で保たれるので $J_{\mathbb Q_\ell}\subset G_\ell(B)$ を得る。代数点の解析的稠密性と Hodge 射の連続性から $\operatorname{MT}(B)\subset J$ となる。有限拡大にもこの議論を適用し、前節の重さによる帰着で $P$ の結論を得る。

さらに多様体の $H^1(1)$ を実現する 1-モチーフに $[0\to\mathbb G_m]$ を加え、両成分の作用 $(g,t)$ から $t^{-1}g$ を取ると、$H^1$ 上の連結群の一致も従う。

<!-- cite:specialproof -->[§6.3 · pp. 19–20](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-Mumford-Tate-conjecture-for-abelian-varieties-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:jossen -->[&#91;Jos14, Theorem 1 and following paragraph, p. 3&#93;](https://arxiv.org/pdf/1107.5259v2#page=3)<!-- /cite -->

## 6. どの論文が、どの段階を担うか

| 供給元 | 利用箇所 | 用途と確認範囲 |
|---|---|---|
| <!-- cite:orb -->[&#91;OpenAI26c, Theorem 6.1, p. 35&#93;](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Monodromy-and-algebraic-relations-among-periods-December-11-2026/paper.pdf)<!-- /cite --> | <!-- cite:conjugate -->[§2.1 · p. 4](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-Mumford-Tate-conjecture-for-abelian-varieties-December-11-2026/paper.pdf)<!-- /cite --> | 双対の捻りの非負指数、三実現と固定格子を照合。指数上界は使わない。 |
| <!-- cite:lower -->[&#91;OpenAI26c, Theorem 7.3, p. 41&#93;](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Monodromy-and-algebraic-relations-among-periods-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:upper -->[&#91;Del82, Corollary 6.4, p. 43&#93;](https://www.jmilne.org/math/Documents/Deligne82.pdf#page=43)<!-- /cite --> | <!-- cite:period -->[§6.1 · p. 16](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-Mumford-Tate-conjecture-for-abelian-varieties-December-11-2026/paper.pdf)<!-- /cite --> | 全行列と逆行列が同じ体を生成するため、同じ超越次数の上下界になる。 |
| <!-- cite:absolute -->[&#91;Del82, Theorem 2.11, p. 19&#93;](https://www.jmilne.org/math/Documents/Deligne82.pdf#page=19)<!-- /cite --> <!-- cite:finite -->[&#91;Del82, Proposition 2.9, p. 18&#93;](https://www.jmilne.org/math/Documents/Deligne82.pdf#page=18)<!-- /cite --> <!-- cite:center -->[&#91;Com19, Lemma 4.18, 誌面 p. 658 / PDF p. 9&#93;](https://content.algebraicgeometry.nl/2019-6/2019-6-028.pdf#page=9)<!-- /cite --> <!-- cite:commute -->[&#91;Fal83, Sätze 3–4 and Korollar 1, 誌面 pp. 360–361 / PDF pp. 12–13&#93;](https://math.uchicago.edu/~drinfeld/Deligne's_conjecture_Manin_conf/Faltings_argument/Faltings.pdf#page=12)<!-- /cite --> | <!-- cite:basic -->[(2.1) · pp. 3–4](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-Mumford-Tate-conjecture-for-abelian-varieties-December-11-2026/paper.pdf)<!-- /cite --> | 包含、中心、可換環を別々に照合。 |
| <!-- cite:strong -->[&#91;Rap, Theorem 2.3, p. 12&#93;](https://archive.birs.ca/files/2013/13w5019/files/Rapinchuk-StrongApproximation.pdf#page=12)<!-- /cite --> <!-- cite:isogeny -->[&#91;Fal83, Lemma 5, 誌面 p. 358 / PDF p. 10&#93;](https://math.uchicago.edu/~drinfeld/Deligne's_conjecture_Manin_conf/Faltings_argument/Faltings.pdf#page=10)<!-- /cite --> <!-- cite:theta -->[&#91;Paz12, Corollary 1.3(2), 誌面 pp. 21–22 / PDF pp. 4–5&#93;](https://www.numdam.org/item/10.24033/bsmf.2623.pdf#page=4)<!-- /cite --> | <!-- cite:word -->[§3.3 · pp. 7–8](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-Mumford-Tate-conjecture-for-abelian-varieties-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:height -->[(5.1) · p. 12](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-Mumford-Tate-conjecture-for-abelian-varieties-December-11-2026/paper.pdf)<!-- /cite --> | 強近似は単連結・非コンパクト性を別出典で照合。高さは同種写像の次数と主偏極、固定偶数レベルを使う。 |
| <!-- cite:rank -->[&#91;LP95, Theorem 4.3, p. 16&#93;](https://people.math.ethz.ch/~pink/ftp/LP3.pdf#page=16)<!-- /cite --> <!-- cite:integral -->[&#91;CM20, Theorem A, p. 1&#93;](https://arxiv.org/pdf/1508.06426v1#page=1)<!-- /cite --> | <!-- cite:recover -->[(2.2) and §2.3 · pp. 4–5](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-Mumford-Tate-conjecture-for-abelian-varieties-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:period -->[§6.1 · p. 16](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-Mumford-Tate-conjecture-for-abelian-varieties-December-11-2026/paper.pdf)<!-- /cite --> | 一素数から全素数への移行と、連結化後の整係数の帰結を区別した。 |
| <!-- cite:jossen -->[&#91;Jos14, Theorem 1 and following paragraph, p. 3&#93;](https://arxiv.org/pdf/1107.5259v2#page=3)<!-- /cite --> <!-- cite:weights -->[&#91;Jos14, §§A.2–A.4, pp. 36–38&#93;](https://arxiv.org/pdf/1107.5259v2#page=36)<!-- /cite --> <!-- cite:kummer -->[&#91;Jos14, Proposition 6.4, p. 26&#93;](https://arxiv.org/pdf/1107.5259v2#page=26)<!-- /cite --> | <!-- cite:lift -->[§6.2 · pp. 16–17](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-Mumford-Tate-conjecture-for-abelian-varieties-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:pure -->[§6.2 · pp. 18–19](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-Mumford-Tate-conjecture-for-abelian-varieties-December-11-2026/paper.pdf)<!-- /cite --> | 帰着の主張と持ち上げの構成、完備化上の単射性を照合。原稿は必要な二つの写像の場合を直接示す。 |

## 7. 原典を読む入口と確認範囲

<!-- reading-list -->
- [§2.1 · p. 4](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-Mumford-Tate-conjecture-for-abelian-varieties-December-11-2026/paper.pdf) — 同じ Galois 元による行列単位の軌道を追う。
- [(3.1) and §3.2 · pp. 6–7](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-Mumford-Tate-conjecture-for-abelian-varieties-December-11-2026/paper.pdf) — 合同条件と安定化群の役割を分ける。
- [(4.2)–(4.3) · pp. 9–11](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-Mumford-Tate-conjecture-for-abelian-varieties-December-11-2026/paper.pdf) — 重複度を評価する際に指数減衰を使う箇所を読む。
- [§5.5 · pp. 14–15](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-Mumford-Tate-conjecture-for-abelian-varieties-December-11-2026/paper.pdf) — 行列式の誤差行数と二つの極限の順を確認する。
- [§6.1 · p. 16](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-Mumford-Tate-conjecture-for-abelian-varieties-December-11-2026/paper.pdf) — 周期の上下界とアデール像の追加条件を確認する。
- [§6.2 · pp. 18–19](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-Mumford-Tate-conjecture-for-abelian-varieties-December-11-2026/paper.pdf) — 純粋な二つの行き先で Kummer 単射性を使う箇所を読む。
- [§6.3 · pp. 19–20](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-Mumford-Tate-conjecture-for-abelian-varieties-December-11-2026/paper.pdf) — 近傍の代数点の群を生成してから極限をとる。
<!-- /reading-list -->

主張、正規化の判定、二種類の軌道評価の使い分け、重さと特殊化による帰着を原稿で照合した。局所開性と $H^1(1)$ の実現はそれぞれ Cadoret–Moonen と Jossen の記述まで確認した。コンパクト化、境界での全解析評価、部分対象の降下、外部入力の全適用と証明は独立検証していない。[公式の Lean 対象一覧](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/lean/docs/382.md)ではアーベル多様体の Mumford–Tate 予想は Comparator の対象外である。

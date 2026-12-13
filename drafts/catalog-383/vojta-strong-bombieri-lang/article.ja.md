# Vojta’s conjecture and strong Bombieri–Lang

**一つの反例から対数接ベクトルへ、幾何学的例外集合から一つの特殊化点へ**

原稿の二つの例外集合は量化が異なる。高さ不等式ごとに方程式を計算できる $Z$ は、次数上限や誤差を変えると動きうる。対数一般型の対では、部分多様体の対数標準類を一様に下から抑え、拡大体を通じて共通の開集合 $U$ を得る。この $U$ 上で有理点・整切断の有限性を導く。

## 1. 主要結果

### Theorem A — <span id="theorem-a"></span>有効な切断型 Vojta 不等式

数体 $K$ 上の滑らかな固有整多様体 $X$、幾何学的正規交差をもつ被約因子 $D$（空でもよい）、巨大な直線束 $A$ をとる。幾何学的整性は仮定しない。素点の有限集合 $S$ に全無限素点を含め、有限な $S_0\supseteq S$ と $\mathcal O_{K,S_0}$ 上の固有モデル、一般ファイバーでの台が $D$ である閉部分スキーム $\mathcal D$ を固定する。$x\in (X\setminus D)(\overline K)$、$F=K(x)$ に対し

$$ d(F)=\frac{\log|\operatorname{Disc}F|}{[F:\mathbb Q]},\qquad N_S^{(1)}(D,x)=\frac{1}{[F:\mathbb Q]}\sum_{\substack{w\nmid S_0\\ x\bmod w\in\mathcal D}}\log\#\kappa(w). $$

一つの有限素点 $w$ は、複数の枝に接触しても、接触次数が高くても一回だけ数える。高さの有限表示も与える。射影的なら大域生成された二束の生成切断による射影高さの差を使う。一般の固有の場合は整射影多様体からの固有双有理射、両高さの引戻しの表示、同型開集合内で $D$ を避ける非空アフィン開集合と持上げを与える。

整数 $r\ge1$ と有理数 $\varepsilon>0$ を与えると、$D$ を含む真閉 $K$-部分集合 $Z$ と正整数 $C$ を計算でき、$x\notin Z$、$[F:K]\le r$ なら

$$ h_{K_X+D}(x)\le d(F)+N_S^{(1)}(D,x)+\varepsilon h_A(x)+C. $$

$\dim X>0$ なら任意の整数を $C$ として指定できる。その分 $Z$ が変わってよい。幾何学的入力条件の判定や実行時間の上界は含まない。任意の Weil 高さと実数 $\varepsilon>0$ では $C$ を $O(1)$ に替えた帰結がある。

<!-- cite:a -->[Theorem A · p. 2](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Vojtas-conjecture-and-strong-Bombieri-Lang-December-11-2026/paper.pdf)<!-- /cite -->

### Corollary 1.1 — 三点付き直線

$D_3=[0]+[1]+[\infty]$ とし、標準モデルで有限素点を除外しない。整数 $b\ge1$、有理数 $\eta>0$ に対し $C(b,\eta)$ を計算でき、次数が高々 $b$ の $x\in\overline{\mathbb Q}\setminus\{0,1\}$ とそれを含む任意の数体 $E$ について、$E$ で数え正規化すると

$$ h(x)\le (1+\eta)\bigl(N_E^{(1)}(D_3,x)+d(E)\bigr)+C(b,\eta). $$

特に互いに素な正整数 $a_0+b_0=c_0$ に対し $c_0\le C'(\eta)\operatorname{rad}(a_0b_0c_0)^{1+\eta}$ で、乗数を計算できる。

<!-- cite:marks -->[Corollary 1.1 · p. 3](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Vojtas-conjecture-and-strong-Bombieri-Lang-December-11-2026/paper.pdf)<!-- /cite -->

### Theorem B — <span id="theorem-b"></span>幾何学的開集合上の高さ

標数零で $X$ は幾何学的整な射影多様体、$D\subsetneq X$ は閉集合とする。$D$ に含まれない幾何学的部分多様体 $Y$ の射影解消 $f:V\to Y\hookrightarrow X_{\overline K}$ で $\Delta=(f^{-1}D)_{\rm red}$ を単純正規交差因子とする。$K_V+\Delta$ が巨大なとき $Y$ を $D$ に関して対数一般型という。$X_{\overline K}$ 自身がこの条件を満たすと仮定する。$D$ と、条件を満たさない正次元の $Y$ 全てとの合併を $E(X,D)$、その補集合を $U$ と書く。Theorem 14.1 により基礎体に降下する。

ここで $K$ を数体、$\dim X>0$、$H$ を豊富な直線束とする。$U$ と交わる正次元の全 $Y$ と上の全解消にわたり

$$ \tau=\inf_{Y,f}\sup\{t\ge0: K_V+\Delta-t f^*H\ \text{is pseudoeffective}\}. $$

$0<\tau<\infty$ であり、上の $S$、整数 $r\ge1$、実数 $0<c<\tau$ ごとに、$x\in U(\overline K)$、$F=K(x)$、$[F:K]\le r$ なら

$$ c h_H(x)\le d(F)+N_S^{(1)}(D,x)+O_{r,c}(1). $$

<!-- cite:pair -->[§1.3, (1.2) · pp. 3–4](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Vojtas-conjecture-and-strong-Bombieri-Lang-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:b -->[Theorem B · p. 4](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Vojtas-conjecture-and-strong-Bombieri-Lang-December-11-2026/paper.pdf)<!-- /cite -->

### Theorem C — <span id="theorem-c"></span>強い Bombieri–Lang と整点

$K$ を標数零の有限生成体とし、$X/K$ は上の幾何学的整な射影多様体で、真閉集合 $D$ に関して対数一般型とする。任意の有限生成拡大 $K'/K$ ごとに次が成り立つ。

- (i) $D=\varnothing$ なら $U(K')$ は有限である。点がどのモデルに延びるかは問わない。
- (ii) 分数体 $K'$ の有限生成 $\mathbb Z$-代数 $A\subset K'$ と、一般ファイバーの同一視 $\mathcal U_{K'}\simeq(X\setminus D)_{K'}$ を備えた分離有限型 $A$-スキーム $\mathcal U$ を固定する。このとき $\{s\in\mathcal U(A):s_{K'}\in U(K')\}$ は有限である。切断は指定した底全体でとる。

<!-- cite:c -->[Theorem C · p. 4](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Vojtas-conjecture-and-strong-Bombieri-Lang-December-11-2026/paper.pdf)<!-- /cite -->

### Theorem 14.1 — Lang の幾何学的予想と一様な正の係数

代数閉体 $k$（標数零）上の整射影多様体 $X$ が真閉集合 $D$ に関して対数一般型で、$H$ は豊富とする。$E(X,D)$ は真閉集合で、代数閉拡大 $L/k$ に対して $E(X_L,D_L)=E(X,D)_L$ が被約構造で成り立つ。全 $L$ に共通な有理数 $b>0$ がある。滑らかな整射影多様体 $V$ から $X_L$ への射 $f$ が $U_L$ と交わる正次元の像へ生成有限で、被約単純正規交差因子 $S_V$ が $f^{-1}D_L$ の台を含むとき

$$ K_V+S_V-bf^*H_L\ \text{is pseudoeffective}. $$

特にそのような像をもつ滑らかな整射影曲線 $C$ からの非定数射では $b\deg_C f^*H_L\le 2g(C)-2+\# f^{-1}(D_L)$。$D=\varnothing$ の真閉性が Lang の幾何学的予想である。

<!-- cite:geo -->[Theorem 14.1 · p. 82](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Vojtas-conjecture-and-strong-Bombieri-Lang-December-11-2026/paper.pdf)<!-- /cite -->

### Theorem A.1 — <span id="theorem-a-1"></span>整数三つ組の明示上界

付録 A では任意の実数 $\eta>0$ を扱う。$N=1+\lceil1/\eta\rceil$、$\operatorname{tow}_0(t)=t$、$\operatorname{tow}_{j+1}(t)=2^{\operatorname{tow}_j(t)}$ とすると、上の互いに素な正整数三つ組について

$$ c_0\le\max\{\operatorname{tow}_6(10^{15}N),\operatorname{rad}(a_0b_0c_0)^{1+\eta}\}. $$

<!-- cite:explicit -->[Theorem A.1 · p. 96](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Vojtas-conjecture-and-strong-Bombieri-Lang-December-11-2026/paper.pdf)<!-- /cite -->

## 図の矢印に付した引用

<!-- reference-guide -->
略号のない定理・補題・節・式番号は本原稿 [Vojta’s conjecture and strong Bombieri–Lang](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Vojtas-conjecture-and-strong-Bombieri-Lang-December-11-2026/paper.pdf) を指します。外部入力には次の略号を使います。

- [OpenAI26a](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-abc-conjecture-December-11-2026/paper.pdf) OpenAI — *The abc conjecture*：Witt 多項式、テンソル評価、拡大時の数え上げを供給し、逆に本稿の有効評価を使う。2026-12-11。
- [OpenAI26d](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Adelic-comparison-for-tensors-and-Hodge-filtrations-December-11-2026/paper.pdf) OpenAI — *Adelic comparison for tensors and Hodge filtrations*：総虚数体でのテンソル汎関数の積不等式。2026-12-09。
- [OpenAI26g](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Euclidean-geometry-in-the-asymptotic-spectrum-of-tensors-November-24-2026/paper.pdf) OpenAI — *Euclidean geometry in the asymptotic spectrum of tensors*：平面での平均幅の規格化。2026-11-24。
- [GKP16](https://arxiv.org/pdf/1408.4308v2) Daniel Greb, Stefan Kebekus, Thomas Peternell — *Movable curves and semistable sheaves*：可動類についての傾きとテンソル積。arXiv:1408.4308v2 (2015-04-15)。
- [CP19](https://www.numdam.org/item/10.1007/s10240-019-00105-w.pdf) Frédéric Campana, Mihai Păun — *Foliations with positive slopes and birational stability of orbifold cotangent bundles*：葉層の代数的可積分性と対数余接束の商の非負性。Publ. Math. IHÉS 129 (2019), 1–49。
- [ADK13](https://personal.math.ubc.ca/~karu/papers/weaktor.pdf) Dan Abramovich, Jan Denef, Kalle Karu — *Weak toroidalization over non-closed fields*：第一積分の作る写像をトロイダル化する。Manuscripta Math. 142 (2013), 257–271。
- [BDPP13](https://arxiv.org/pdf/math/0405285v1) Sébastien Boucksom, Jean-Pierre Demailly, Mihai Păun, Thomas Peternell — *The pseudo-effective cone of a compact Kähler manifold and varieties of negative Kodaira dimension*：擬有効性を双有理モデル上の交点数で判定する。arXiv:math/0405285v1 (2004-05-14)。
- [CP15](https://aif.centre-mersenne.org/item/10.5802/aif.2945.pdf) Frédéric Campana, Mihai Păun — *Orbifold generic semi-positivity: an application to families of canonically polarized manifolds*：対数余接束のテンソル冪中の巨大な直線束から対数一般型を得る。Ann. Inst. Fourier 65 (2015), 835–861。
- [CHM97](https://doi.org/10.1090/S0894-0347-97-00195-1) Lucia Caporaso, Joe Harris, Barry Mazur — *Uniformity of rational points*：帰結として弱い Lang 予想から曲線の一様性を導く。J. Amer. Math. Soc. 10 (1997), 1–35（誌面番号）。

各引用に結果番号とページを付します。誌面番号とPDF内の位置が異なる場合は両方を示します。GitHubの閲覧リンクではページ位置への自動移動を前提としません。
<!-- /reference-guide -->

## 2. Theorem A の証明 — 一方向の分母と証明探索

<!-- proof-target:1 -->証明対象：[Theorem A · p. 2](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Vojtas-conjecture-and-strong-Bombieri-Lang-December-11-2026/paper.pdf)<!-- /proof-target -->

**証明の道筋。** 探索が止まらないとすると、一つのモデルの一つの点で全標準候補に反例が生じる。[標識付き直線の積の評価](#proof-2) を対数 Jacobian の局所最大の評価に移し、双対格子から短い接ベクトルを得る。その行列式で点の高さを抑え、探索の停止に戻る。以下の $H$ は無限大の高さ尺度で、$o(H)/H$ は無限小である。

![一つの一般点での不等式から例外集合の方程式へ](diagrams/height.ja.svg)

### 1. 組合せ可能な候補と一つの反例

射影的なら $K$ 上の斉次式とその零点集合を避ける幾何学的点を列挙し、$D$ も除外する。一般には指定チャートの式とチャートの補集合を使う。有限個の式の積と定数の最大値は全候補を同時に覆い、整性から除外集合はなお真である。$C$ を指定した場合は式だけを変える。各候補と、その成功を示す再帰的理論での証明を並行して列挙する。成功式の内部で高さを比較し、接触の証人には必要なだけの相異なる許容素点と持上げを要求する。

探索理論は置換公理を $\Sigma_{1000}$ に制限し、独立に示す Theorem 3.1 の計算可能な閾値を含む文を加える。原稿は反映で成功式の健全性を扱う。証明が見つからないなら完全性・コンパクト性と可算飽和拡大により、全ての標準的な真閉集合を避ける共通の内的点 $x$ がある。正次元では有界次数と標準的な高さ上限は有限個の点しか許さないから、射影修正上の持上げの埋込み高さ $H$ は任意の標準整数より大きい。

<!-- cite:search -->[Lemma 2.1, §§2.1–2.3 · pp. 9–12](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Vojtas-conjecture-and-strong-Bombieri-Lang-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:forbid -->[Theorem 3.1 · pp. 16–17](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Vojtas-conjecture-and-strong-Bombieri-Lang-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:cutoff -->[Lemma 5.4 · pp. 34–36](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Vojtas-conjecture-and-strong-Bombieri-Lang-December-11-2026/paper.pdf)<!-- /cite -->

### 2. 対数標準束から一点の余接直線へ

まず内的有理点を考える。座標ごとに分離した対数微分の外積では、零点と極を標識に加えると、分母の積公式と Theorem 2.3 が対数 Jacobian の評価を与える。異なる素点で異なる枠が最大になるため、合同条件と無限素点での近似を同じパラメータで満たすよう座標変換を補間する。新たな素点には補助座標を加え、例えば境界外の層を切る $g$ に対して $dg$ を $d\log g$ に替えると少なくとも $\log p$ を回収できる。高さ $o(H)$ の係数体上で点の閉包の次元が落ちたときは、係数体の超越基底も微分して不足する外積因子を補う。これが (8.5) の非零写像を与え、$\mathbb Q$ 上一般な点に Theorem 8.8 が及ぶ。

<!-- cite:jac -->[§8, (8.1), Lemmas 8.5–8.6 · pp. 52–57](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Vojtas-conjecture-and-strong-Bombieri-Lang-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:rat -->[Proposition 8.7, Theorem 8.8 · pp. 58–59](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Vojtas-conjecture-and-strong-Bombieri-Lang-December-11-2026/paper.pdf)<!-- /cite -->

点での高さを $H$ で割った標準部分は可動曲線類を定める。余接部分層の留数が消える枝を除いてから、対数余接束の Harder–Narasimhan フィルトレーションの傾き非負部分をとる。全階数でなければ、その零化空間を通常の接束で飽和したものは最小傾き正の葉層となる。第一積分の与える支配有理写像をトロイダル化し、標的で Theorem 8.8 を使う。余分な境界への接触は行列式写像の零因子の高さで相殺され、留数が一般に非零の枝だけが残る。

<!-- cite:slope -->[Theorem 9.1, Corollary 9.2 · pp. 60–63](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Vojtas-conjecture-and-strong-Bombieri-Lang-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:hn -->[&#91;GKP16, Corollary 2.27, Theorem 4.2, pp. 8, 12&#93;](https://arxiv.org/pdf/1408.4308v2#page=8)<!-- /cite --> <!-- cite:fol -->[&#91;CP19, Theorem 1.1, p. 2&#93;](https://www.numdam.org/item/10.1007/s10240-019-00105-w.pdf#page=2)<!-- /cite --> <!-- cite:tor -->[&#91;ADK13, Theorem 1.1, 誌面 pp. 257–258 / PDF pp. 1–2&#93;](https://personal.math.ubc.ca/~karu/papers/weaktor.pdf#page=1)<!-- /cite -->

一点で変動する直線 $L$ には、枝ごとの留数が非零でも接触次数付きの和が相殺される。点と直線の閉包で有界次数の留数検査を主因子化し、交差を反復して吹き上げる。最後まで残る交差は初期接触次数が大きい。吹上げ回数、次に次数上限を大きくすると、高次数と交差の誤差が消える。従って最短双対ベクトルの直線では、Euler ベクトルを検出する素数だけの重み $N(y,L)$ により

$$ -\log\lambda_1(\Lambda^\vee)=h_{M_1}(y,L)-N(y,L)+O(1)\le o(H). $$

格子の移送不等式が独立な短い接ベクトルを与える。次数有界の点では共役点の順序を忘れた組の閉包でこれを行い、一つの共役点を選ぶ被覆を通して持ち上げる。境界方程式の根を添加した有限チャート上で対数微分を使うため、共役点が近づいてもノルムの制御が残る。

<!-- cite:line -->[§10.3, Proposition 10.4 · pp. 66–68](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Vojtas-conjecture-and-strong-Bombieri-Lang-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:lift -->[§10.5 · pp. 68–70](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Vojtas-conjecture-and-strong-Bombieri-Lang-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:basis -->[Theorem 10.2 · pp. 64–65](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Vojtas-conjecture-and-strong-Bombieri-Lang-December-11-2026/paper.pdf)<!-- /cite -->

### 3. 交代性が分母の重複を防ぐ

良い $p>r[K:\mathbb Q]$ は $K$ で不分岐とし、$w\mid p$ で $e_w=e(w/p)$ とする。非分岐拡大後 $\pi^{e_w}=p$ とし、$\pi\,d/d\pi$ を $e_w$ で割った対数微分が法 $p$ の方向 $\theta_w$ を定める。短い基底は各埋込みでノルム $\le\exp(o(H))$、有限素点では $p v_i\equiv c_{i,p}\theta_w\bmod p T_w^0$ を満たす。ここで $T_w^0$ は対数接格子で、同じ $c_{i,p}\in\mathbb F_p$ が全 $w\mid p$ で働く。

同じ方向を二度含む項は外積で消える。従って行列式評価の局所損失は、法 $p$ の Euler 評価の像の長さ一つで足りる。接触時は高々 $e_w$、非接触時は通常の微分の像の長さで、良い素点では高々 $e_w-1$ である。different 指数 $a_w\ge e_w-1$ により常に $a_w+\mathbf1_{\rm contact}$ で抑えられる。積公式で重み $\log\#\kappa(w)/[F:\mathbb Q]$ を付けて足すと、判別式の係数は次元にかかわらず一となる。

<!-- cite:basis -->[Theorem 10.2 · pp. 64–65](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Vojtas-conjecture-and-strong-Bombieri-Lang-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:det -->[Lemma 11.1 · p. 72](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Vojtas-conjecture-and-strong-Bombieri-Lang-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:diff -->[Lemma 11.3 · pp. 73–74](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Vojtas-conjecture-and-strong-Bombieri-Lang-December-11-2026/paper.pdf)<!-- /cite -->

### 4. 固有な対に戻して探索を止める

射影修正を解消し、関数体中の定数体を基礎体にとる。一般点の持上げは同じ点体 $F$ をもち、定数体もそこに入る。対数引戻しの行列式の零因子を $V_n$ とすると、修正上の高さは $h_{V_n}+O(1)$ だけ増す。一方、局所長の増分は $\operatorname{ord}_w V_n$ 以下で、総和は同じ高さで抑えられる。従って下でも $h_{K_X+D}\le d(F)+N_S^{(1)}+o(H)$。巨大性から $h_A\ge c_0 H-O(1)$ となる $c_0>0$ があり、任意の標準整数 $C$ で $\varepsilon h_A+C$ が誤差を吸収する。これは共通反例に矛盾する。指定がなければ $C=1$ とできる。零次元では有限個の評価を直接抑えて $Z=\varnothing$ とする。

任意の Weil 高さに移るには、Chow の補題で得た射影修正上で両引戻しを豊富な束の高冪で捻って有限表示を選ぶ。同型開集合では高さの差は $O(1)$ で、巨大性により真閉集合を除くと $h_A$ は下に有界だから、実数 $\varepsilon>0$ より小さい正有理数で得た評価を使える。

<!-- cite:proper -->[Theorem 11.5, (11.4)–(11.6) · pp. 74–76](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Vojtas-conjecture-and-strong-Bombieri-Lang-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:a -->[Theorem A · p. 2](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Vojtas-conjecture-and-strong-Bombieri-Lang-December-11-2026/paper.pdf)<!-- /cite -->

## 3. Theorem 2.3 の証明 — 一つの目標で同時接触を扱う

<!-- proof-target:2 -->証明対象：[Theorem 2.3 · p. 15](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Vojtas-conjecture-and-strong-Bombieri-Lang-December-11-2026/paper.pdf)<!-- /proof-target -->

<!-- statement:theorem-2-3 -->
### Theorem 2.3 — 標識付き直線の積での一括計数

上のモデルで $k,L\subset{}^*\mathbb Q$ を高さがそれぞれ $o(H),O(H)$ の元の体とする。標準整数 $m\ge1$、$d_i\ge2$ と、各直線に相異なる $d_i$ 個の標識 $M_i\subset\mathbb P^1(k)$ を固定する。$y_i\in\mathbb P^1(L)$ のアフィン座標が $k$ 上代数的独立なら、原始座標での還元に対し

$$ \sum_{i=1}^m(d_i-2)h(y_i)\le R+o(H),\qquad R=\sum_{q:\ \exists i,\ y_i\bmod q\in M_i\bmod q}\log q. $$

和は内的有限素数にわたり、同じ $q$ は全因子で合わせて一回だけ数える。

<!-- cite:joint -->[Theorem 2.3 · p. 15](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Vojtas-conjecture-and-strong-Bombieri-Lang-December-11-2026/paper.pdf)<!-- /cite -->
<!-- /statement -->

![合同で補助点を作り、剰余体上で挿入位置を復元する](diagrams/joint.ja.svg)

### 1. 共通因子を一変数に集める

不等式に標準的な正の倍数の $H$ だけの違反があるとする。各因子で絶対値最小の標識形式の値を原始座標の一つに選び、各 $q$ で最大接触次数 $v_i$ をとる。同一因子の他の次数は標識形式間の行列式で抑えられる。重複度込みの和から $R$ を引いたときに残る $\sum_i v_i-1$ は、複数因子への単純接触だけでも正になりうる。次数を丸めて型ごとに束ね、共通因子 $g_\nu$ を一つの Witt 変数 $G$ で表す。高次成分の重みをほぼ一変数分に抑える線形条件を課すと、残りの次数は初項 $G_0$ の冪に入る。これが一回だけの差引きを多項式の整除性に移す。

<!-- cite:gain -->[§§6.1–6.2, (6.2)–(6.3) · pp. 36–38](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Vojtas-conjecture-and-strong-Bombieri-Lang-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:witt -->[Lemmas 6.2–6.3 · pp. 39–43](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Vojtas-conjecture-and-strong-Bombieri-Lang-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:abc-witt -->[&#91;OpenAI26a, Lemma 2.2, p. 11&#93;](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-abc-conjecture-December-11-2026/paper.pdf)<!-- /cite -->

### 2. 唯一の目標で非零性を確保する

選んだ微分が目標で全て消える場合、正の番号の Witt 成分を消去し、Frobenius 冪を除けば次数が $p$ に依存しない基底成分の多項式を微分イデアルから得る。先にその次数以下の単項式の値に合同な短い独立行を移送原理で用意する。十分大きい $p$ について少なくとも一行が係数と非零に対をなし、桁の底の冪で補正項を二分すると、低次数の代表 $F_a$ と大きな因子をもつ $F_b$ が全ラベルの所定のジェット上で一致し、目標で非零になる。

<!-- cite:witt -->[Lemmas 6.2–6.3 · pp. 39–43](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Vojtas-conjecture-and-strong-Bombieri-Lang-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:row -->[Lemma 7.1, (7.1) · pp. 43–44](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Vojtas-conjecture-and-strong-Bombieri-Lang-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:reps -->[Proposition 7.3 · pp. 46–47](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Vojtas-conjecture-and-strong-Bombieri-Lang-December-11-2026/paper.pdf)<!-- /cite -->

Taylor 係数から行の台が交わらない二行列 $S_1,S_2$ を作る。$S_1$ は無限素点で小さく、$S_2$ は大きな公約数をもつ。各補助素数 $\ell$ で合同な補助点を選び、余分な Taylor 係数で精度を上げ、$S_1-S_2$ を法 $\ell^{b_{\rm sim}}$ で再現する小行列 $D_\ell$ を作る。この整数データを固定後、任意に大きい $p\equiv1\bmod4$ で同じ多項式行列 $G$ が目標で $GS_1\equiv I$、全補助点で $GD_\ell\equiv0$ をジェット上で満たす。補助点自体に高さ不等式の違反を課す必要はない。

<!-- cite:sim -->[§§7.5–7.6 · pp. 47–52](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Vojtas-conjecture-and-strong-Bombieri-Lang-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:forbid -->[Theorem 3.1 · pp. 16–17](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Vojtas-conjecture-and-strong-Bombieri-Lang-December-11-2026/paper.pdf)<!-- /cite -->

### 3. テンソル冪の位置を読む費用が上界を超える

Theorem 3.1 はこの両立を禁じる。符号和への偏極と Hermite 補間を用い、Taylor 補正で輸送後にも高精度の合同を保つ。補助ブロックの束 $U_0$ に目標差を加えた $U'_0$ は各 $\ell$ で一地点に作用する写像で近似できる。$\mathbb Q(i)$ 上のアデール比較が各所で異なる近似を合わせ、幾何学的テンソル汎関数 $\mathcal H$ について $m_*(\mathcal H(U'_0)-\mathcal H(U_0))<1$ を与える。各素点で小さい方の行列を選ぶと、テンソル冪の未知の位置に $S_1$ を挿入する費用も所定の範囲で一様に抑えられる。

<!-- cite:taylor -->[Proposition 4.1, Lemma 4.2 · pp. 19–23](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Vojtas-conjecture-and-strong-Bombieri-Lang-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:local -->[Lemma 5.1, (5.8) · pp. 27–29](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Vojtas-conjecture-and-strong-Bombieri-Lang-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:ach -->[&#91;OpenAI26d, Theorem A.1(1)–(3), p. 6&#93;](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Adelic-comparison-for-tensors-and-Hodge-filtrations-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:abc-choose -->[&#91;OpenAI26a, Propositions 9.3–9.4, pp. 44–45&#93;](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-abc-conjecture-December-11-2026/paper.pdf)<!-- /cite -->

一方、分裂素数 $p$ で候補位置を試すと、理想的な出力は正しい位置だけを残す。位置の添字を四地点に共有させた直和は、凸包の周長の半分に位置数の対数を掛けた増分を要求する。実出力との差を二方向の切断階数で抑え、試した位置ごとに一致・不一致にまとめて誤差の項数を二次から一次へ落とす。これで理想出力の上下界が矛盾する。計算可能な閾値を先に定めたので、この禁止命題を無限大の高さでも使える。

<!-- cite:insert -->[Lemmas 5.2–5.3, §5.5 · pp. 30–34](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Vojtas-conjecture-and-strong-Bombieri-Lang-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:abc-convex -->[&#91;OpenAI26a, Proposition 10.1, Corollary 10.3, pp. 46, 49&#93;](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-abc-conjecture-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:width -->[&#91;OpenAI26g, Theorem 5.3, §5, pp. 25, 27&#93;](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Euclidean-geometry-in-the-asymptotic-spectrum-of-tensors-November-24-2026/paper.pdf)<!-- /cite --> <!-- cite:cutoff -->[Lemma 5.4 · pp. 34–36](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Vojtas-conjecture-and-strong-Bombieri-Lang-December-11-2026/paper.pdf)<!-- /cite -->

## 4. Corollary 1.1 の証明 — 三点での特殊化

<!-- proof-target:3 -->証明対象：[Corollary 1.1 · p. 3](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Vojtas-conjecture-and-strong-Bombieri-Lang-December-11-2026/paper.pdf)<!-- /proof-target -->

![例外点と体拡大を処理して整数の根基を得る](diagrams/marks.ja.svg)

### 1. 例外点も定数に含める

$K_{\mathbb P^1}+D_3$ と $A$ の両方に $\mathcal O(1)$ の標準高さを使い、$\varepsilon=\eta/(1+\eta)$ とする。例外集合は真閉なので有限であり、そのアフィン点を消す非零整数多項式を得る。根の高さは係数の絶対値の和の対数以下である。これを含めて定数を増し、$1-\varepsilon$ で割れば、$F=\mathbb Q(x)$ で全点を扱える。

<!-- cite:a -->[Theorem A · p. 2](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Vojtas-conjecture-and-strong-Bombieri-Lang-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:marks -->[Corollary 1.1 · p. 3](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Vojtas-conjecture-and-strong-Bombieri-Lang-December-11-2026/paper.pdf)<!-- /cite -->

### 2. 拡大で失う重みを補う

$E/F$ で接触は全ての $u\mid w$ に残るが、重みは $\sum_{u\mid w}(e_{u/w}-1)\log\#\kappa(u)/[E:\mathbb Q]$ だけ減る。相対 different の指数が $e_{u/w}-1$ 以上なので、全損失は $d(E)-d(F)$ 以下である。よって $E$ の次数を制限する必要はない。

<!-- cite:abc-loss -->[&#91;OpenAI26a, Lemma 14.1, p. 60&#93;](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-abc-conjecture-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:marks -->[Corollary 1.1 · p. 3](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Vojtas-conjecture-and-strong-Bombieri-Lang-December-11-2026/paper.pdf)<!-- /cite -->

### 3. 整数三つ組を読む

$x=a_0/c_0$ の $0,1,\infty$ への還元は順に $a_0,b_0,c_0$ の素因子を検出する。$h(x)=\log c_0$、$d(\mathbb Q)=0$ だから、指数化で乗数を得る。[The abc conjecture](../the-abc-conjecture/article.ja.md) は本稿の Theorem A からこの計算を行い、さらに [付録の明示評価](#proof-7) を使う。

<!-- cite:marks -->[Corollary 1.1 · p. 3](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Vojtas-conjecture-and-strong-Bombieri-Lang-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:abc-effective -->[&#91;OpenAI26a, §13.2, Theorem A, pp. 59–60&#93;](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-abc-conjecture-December-11-2026/paper.pdf)<!-- /cite -->

## 5. Theorem 14.1 の証明 — 部分多様体に共通の正値性

<!-- proof-target:4 -->証明対象：[Theorem 14.1 · p. 82](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Vojtas-conjecture-and-strong-Bombieri-Lang-December-11-2026/paper.pdf)<!-- /proof-target -->

![還元で得た記号から、体を拡大しても変わらない例外集合へ](diagrams/geometry.ja.svg)

### 1. 制限する前に微分する

まず滑らかな単純正規交差対を射影空間に埋め込む。標数 $p$ で境界座標の Witt ベクトルから初項の Teichmüller 代表をくくると、対数ジェットの随伴次数部分に対数余接束の Frobenius 引戻しの対称冪が現れる。旗上の直線商の寄与を平均し、$K_X+D$ の巨大性を使って、エネルギー $\le t=M\lambda$ で $-\lambda H$ の捻りをもつ非零切断を得る。

切断は $V$ 上で恒等的に消えうる。有限射影のノルムはエタールな部分で各シートの積だから、一つのシートでの高指数がノルムにも伝わる。高指数点の基底への射影を次数有界の超曲面に閉じ込めると、像がそのような真の切断に含まれない限り、低い重みの微分が引戻し後も非零になる。極を払っても負の捻りの大きさは $\lambda'\ge\beta t$ と保てる。

<!-- cite:jet -->[Proposition 14.2, (14.3)–(14.4) · pp. 83–85](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Vojtas-conjecture-and-strong-Bombieri-Lang-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:projection -->[Lemma 12.3 · p. 79](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Vojtas-conjecture-and-strong-Bombieri-Lang-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:abc-proj -->[&#91;OpenAI26a, Lemma 3.4, p. 15&#93;](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-abc-conjecture-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:symbol -->[Lemma 14.4, §14.5 · pp. 87–89](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Vojtas-conjecture-and-strong-Bombieri-Lang-December-11-2026/paper.pdf)<!-- /cite -->

### 2. 還元に依存しない類を取り出す

$T=\Omega_V^1(\log S_V)$、$L=f^*H$、$\pi:\mathbb P_V(T^{\oplus m})\to V$ とし、商の規約で $\xi$ を普遍商直線束の類とする。微分の記号から $0<q\le t$ で $q\xi_p-\lambda'\pi_p^*L_p$ が有効となる。$L$ はネフかつ巨大なので、固定した $\xi-\beta\pi^*L$ の擬有効性を、交点数の検査ごとに還元を選んで標数零に戻せる。少し豊富な類を加えた後、巨大な直線束が $T$ のテンソル冪に入るので $K_V+S_V$ も巨大となる。よって任意の可動類 $\gamma$ に対し、最大傾きの加法性と商の行列式の非負性から

$$ \beta L\cdot\gamma\le\mu_{\max,\gamma}(T)\le(K_V+S_V)\cdot\gamma. $$

可動曲線との双対性から必要な擬有効性を得る。

<!-- cite:symbol -->[Lemma 14.4, §14.5 · pp. 87–89](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Vojtas-conjecture-and-strong-Bombieri-Lang-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:dual -->[&#91;BDPP13, Theorems 2.2, 2.4, p. 6&#93;](https://arxiv.org/pdf/math/0405285v1#page=6)<!-- /cite --> <!-- cite:big -->[&#91;CP15, Theorem 4.1, 誌面 p. 854 / PDF p. 21&#93;](https://aif.centre-mersenne.org/item/10.5802/aif.2945.pdf#page=21)<!-- /cite --> <!-- cite:hn -->[&#91;GKP16, Corollary 2.27, Theorem 4.2, pp. 8, 12&#93;](https://arxiv.org/pdf/1408.4308v2#page=8)<!-- /cite --> <!-- cite:quot -->[&#91;CP19, Theorem 1.3(2), p. 3&#93;](https://www.numdam.org/item/10.1007/s10240-019-00105-w.pdf#page=3)<!-- /cite -->

### 3. 超曲面を動かし、残りを次元で降ろす

どの稠密開集合にも任意に小さい係数で反例が残ると仮定し、それらを持ち上げる支配族で相対次元最小のものをとる。評価写像の微分を底の微分で補うと、幾何学的生成点上のファイバーも対数一般型になる。従って底を縮めれば、反例の像は次数に共通上限のある真の超曲面切断に入る。ファイバー内の点とそれを含む超曲面の対のなす族のうち支配的な成分を解消すると、より小さい相対次元の族が得られ、最小性に矛盾する。

こうして得た開集合の補集合の各成分に同じ操作を施し、点・境界内の成分・対数一般型でない成分で停止する。有限個の正係数の最小値が共通の $b$ となる。記録した対数一般型でない成分では拡大後も巨大性を欠く。逆にそれらと $D$ の合併を逃れる正次元の像は、自己の解消で (14.1) を使うと対数一般型になる。従ってこの有限和が全拡大で $E$ と一致する。曲線には被約逆像を標識として次数をとり、正規化上の異なる枝を別々に数える。

<!-- cite:family -->[Proposition 14.5 · pp. 90–91](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Vojtas-conjecture-and-strong-Bombieri-Lang-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:tree -->[§14.7 · pp. 91–92](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Vojtas-conjecture-and-strong-Bombieri-Lang-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:geo -->[Theorem 14.1 · p. 82](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Vojtas-conjecture-and-strong-Bombieri-Lang-December-11-2026/paper.pdf)<!-- /cite -->

## 6. Theorem B の証明 — 同じ傾きで例外部分を降ろす

<!-- proof-target:5 -->証明対象：[Theorem B · p. 4](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Vojtas-conjecture-and-strong-Bombieri-Lang-December-11-2026/paper.pdf)<!-- /proof-target -->

![傾きを先に固定し、除外した各成分に高さ不等式を繰り返す](diagrams/open.ja.svg)

### 1. 誤差の余地を最初に確保する

Theorem 14.1 を全解消に適用して $\tau\ge b>0$。$X$ 自身の一つの解消では、豊富な因子の完全交差曲線と $f^*H$ の交点数が正なので $\tau<\infty$ である。$c<a<\tau$ となる有理数 $a$ を一度選ぶ。$U$ と交わる整 $K$-部分多様体の解消の各幾何学的成分で $K_V+\Delta-\tau f^*H$ は擬有効であり、$(\tau-a)f^*H$ を加えると巨大になる。ある倍数の切断の零因子を避ければ $h_{K_V+\Delta}\ge a h_H-O(1)$ を得る。

<!-- cite:tree -->[§14.7 · pp. 91–92](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Vojtas-conjecture-and-strong-Bombieri-Lang-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:descent -->[§15, (15.1)–(15.2) · pp. 92–93](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Vojtas-conjecture-and-strong-Bombieri-Lang-December-11-2026/paper.pdf)<!-- /cite -->

### 2. 残る成分にも同じ係数を適用する

同型開集合では持上げで点体は変わらず、有限個の素点を除きモデルで逆像の台が一致する。従って判別式は同じで、切断計数の差は $O(1)$。Theorem A の実数誤差版で $A=f^*H$、許容誤差 $a-c$ を使うと、$a h_H$ から $(a-c)h_H$ が差し引かれ、係数 $c$ が残る。除外集合の像、零因子の像、同型開集合の補集合は次元が小さい。$U$ と交わる各成分に繰り返し、零次元の有限個の値を定数に含める。これで $U$ 全体を覆うが、$E$ やこの定数の計算法は得ていない。

<!-- cite:a -->[Theorem A · p. 2](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Vojtas-conjecture-and-strong-Bombieri-Lang-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:descent -->[§15, (15.1)–(15.2) · pp. 92–93](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Vojtas-conjecture-and-strong-Bombieri-Lang-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:b -->[Theorem B · p. 4](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Vojtas-conjecture-and-strong-Bombieri-Lang-December-11-2026/paper.pdf)<!-- /cite -->

## 7. Theorem C の証明 — 一つの閉点で切断を分離する

<!-- proof-target:6 -->証明対象：[Theorem C · p. 4](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Vojtas-conjecture-and-strong-Bombieri-Lang-December-11-2026/paper.pdf)<!-- /proof-target -->

![超越次数を一つ下げ、非稠密性から元の開集合上の有限性へ戻る](diagrams/finite.ja.svg)

### 1. 数体の場合と、非稠密性への帰着

$E$ の基底変換性により $K'$ を改めて $K$ とする。$\Sigma$ を (i) では $X(K)$、(ii) では切断の一般値の集合とする。分離性と底の整性により一般値は切断を決める。数体では必要なら $S$ を拡大して整切断が境界補集合の $\mathcal O_{K,S}$-点となるようにする。両場合で計数は零、$d(K)$ は固定だから、Theorem B と Northcott により $U$ 上有限となる。

超越次数が正のときは、全ての正次元の対象で $\Sigma$ の非稠密性を示せばよい。$\Sigma\cap U(K)$ が無限なら閉包の正次元成分の一つに稠密となる。この成分は有理点の稠密性から幾何学的整で、$U$ と交わるため誘導境界に関して対数一般型である。(ii) ではその境界補集合のモデル内での閉包を使うと切断もそこを経由し、非稠密性に反する。

<!-- cite:base -->[§16.3 · pp. 94–95](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Vojtas-conjecture-and-strong-Bombieri-Lang-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:b -->[Theorem B · p. 4](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Vojtas-conjecture-and-strong-Bombieri-Lang-December-11-2026/paper.pdf)<!-- /cite -->

### 2. 全空間に境界を加える

$K=k(C)$ と書き、滑らかな幾何学的整射影曲線 $C$ の定数体 $k$ の超越次数を一つ下げる。$X$ の射影閉包 $Z\to C$ 上で $D$ の閉包に有限個のファイバーを加えて $B$ とする。解消上では生成点上のファイバーでの巨大性により、対数標準類の倍数から豊富な類を引いても順像の一般階数が正となる。底で十分捻り、一般の被約因子を選ぶと全空間で巨大性を得る。全ての点は固有性により切断 $s:C\to Z$ を与え、共通の開集合 $C^0$ 上で $B$ を避ける。(ii) では $A$ の生成元を正則にし、モデルを (16.1) で同定するため一度だけ縮める。

<!-- cite:total -->[Lemma 16.1 · p. 93](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Vojtas-conjecture-and-strong-Bombieri-Lang-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:special -->[§16.3, (16.1) · pp. 95–96](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Vojtas-conjecture-and-strong-Bombieri-Lang-December-11-2026/paper.pdf)<!-- /cite -->

### 3. 高次数の閉点への評価を単射にする

$E_*=E(Z,B)$ の生成点上のファイバーへの制限を逃れる点に限る。(14.2) と共通の $C^0$ は切断の次数を一様に $M$ 以下にする。$E_*$ の定義式の次数を $a$ 以下とすると、各切断がそこに入る幾何学的点は高々 $aM$ 個で、異なる二切断が一致する点は対角線の小行列式から高々 $2M$ 個である。そこで $[\kappa(t):k]>\max(aM,2M)$ の閉点 $t\in C^0$ をとる。悪い値も一致も全共役点で起きるはずだから、いずれも起きない。

像が空でなければ特殊ファイバーは対数一般型で、$E(Z_t,B_t)\subseteq E_*\cap Z_t$。よって (i) は $\kappa(t)$ 上の帰納法に帰着する。(ii) では $A\to\kappa(t)$ の像に体生成元を加えた環へ全切断を基底変換し、一つのモデルで帰納法を使う。単射により $E_*|_X$ の外で有限、従って非稠密であり、第1段階の成分論法が $U$ 上の両方の有限性を与える。

<!-- cite:eval -->[Lemma 16.2 · p. 94](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Vojtas-conjecture-and-strong-Bombieri-Lang-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:special -->[§16.3, (16.1) · pp. 95–96](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Vojtas-conjecture-and-strong-Bombieri-Lang-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:c -->[Theorem C · p. 4](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Vojtas-conjecture-and-strong-Bombieri-Lang-December-11-2026/paper.pdf)<!-- /cite -->

### 4. 曲線の一様上界には別の定理を使う

正次元の一般型多様体では、真閉集合外の有限性から数体上の非稠密性、すなわち弱い Lang 予想を得る。ここに Caporaso–Harris–Mazur の Theorem 1.1 を適用すると、数体 $K$ と種数 $g\ge2$ を固定した全ての滑らかな射影曲線に共通の上界 $B(K,g)$ が存在する。個々の曲線での有限性だけからこの一様性は出ない。この帰着で上界を計算する手順も得ていない。

<!-- cite:uniform -->[§1.4 · p. 5](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Vojtas-conjecture-and-strong-Bombieri-Lang-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:chm -->[&#91;CHM97, Conjecture A, Theorem 1.1, pp. 2–3&#93;](https://doi.org/10.1090/S0894-0347-97-00195-1)<!-- /cite -->

## 8. Theorem A.1 の証明 — 一つの三つ組に対する有限評価

<!-- proof-target:7 -->証明対象：[Theorem A.1 · p. 96](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Vojtas-conjecture-and-strong-Bombieri-Lang-December-11-2026/paper.pdf)<!-- /proof-target -->

![一つの整数三つ組で計算可能な閾値を具体化する](diagrams/explicit.ja.svg)

### 1. 三方向に課す条件と有限個の関係式

二つの上界をともに超えると仮定し、$H=\log c_0$ とおく。$R=\log\operatorname{rad}(a_0b_0c_0)<(1-1/N)H$ だから、$a_0,b_0,a_0+b_0$ の接触次数をまとめ、座標を同じ整数倍にしても、(A.2) で次数の余裕が残る。三つの座標系で Witt 多項式に課す条件の数は、[The abc conjecture](../the-abc-conjecture/article.ja.md) の (3.2) 直後の評価で各々次元の $1/100$ 未満になる。

<!-- cite:budget -->[Appendix A, (A.1)–(A.2) · pp. 96–97](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Vojtas-conjecture-and-strong-Bombieri-Lang-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:abc-count -->[&#91;OpenAI26a, Lemma 3.2, (3.2), pp. 13–14&#93;](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-abc-conjecture-December-11-2026/paper.pdf)<!-- /cite -->

### 2. 代数的独立性を有限の回避に替える

必要な関係式の次数・係数には先に上限がつく。非零の一つが $(a_0,b_0)$ の張る直線上で恒等的に消えると、その斉次部分に有理根定理を適用して座標の大きさに矛盾する。各式が排除する倍率は高々その次数だから、同時に全てを避ける倍率がある。これで短い行を用意し、二代表の次数差を保って、[単一目標の禁止条件](#proof-2) の各閾値を満たす。塔型上界はこの数値選択を保証する。

区間の個数だけを抑える同カタログの Theorem D からは、最後の違反の位置は得られない。逆に本稿の明示上界を半分の増分で用いると、[The abc conjecture の §13.2](../the-abc-conjecture/article.ja.md#proof-1-step-3) で有理指数に対する最小乗数を有限探索に帰着できる。

<!-- cite:scale -->[Appendix A · pp. 98–99](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Vojtas-conjecture-and-strong-Bombieri-Lang-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:test -->[Appendix A · pp. 99–100](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Vojtas-conjecture-and-strong-Bombieri-Lang-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:forbid -->[Theorem 3.1 · pp. 16–17](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Vojtas-conjecture-and-strong-Bombieri-Lang-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:abc-d -->[&#91;OpenAI26a, Theorem D, p. 3&#93;](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-abc-conjecture-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:abc-effective -->[&#91;OpenAI26a, §13.2, Theorem A, pp. 59–60&#93;](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-abc-conjecture-December-11-2026/paper.pdf)<!-- /cite -->

## 9. どの論文が、どの段階を担うか

| 供給元と結果 | 利用箇所 | 使用内容・必要な仮定 | 確認範囲 |
|---|---|---|---|
| <!-- cite:abc-polar -->[&#91;OpenAI26a, Lemmas 5.1–5.2, pp. 23–24&#93;](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-abc-conjecture-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:abc-packet -->[&#91;OpenAI26a, Lemmas 6.1–6.2, 7.2–7.3, pp. 29–30, 33–34&#93;](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-abc-conjecture-December-11-2026/paper.pdf)<!-- /cite --> | [合同の輸送](#proof-2-step-3) <!-- cite:taylor -->[Proposition 4.1, Lemma 4.2 · pp. 19–23](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Vojtas-conjecture-and-strong-Bombieri-Lang-December-11-2026/paper.pdf)<!-- /cite --> | 符号行列の大きさを二冪とその平方の倍数で選び、偏極した係数を標準形・補間で運ぶ。 | 記述と適用条件 |
| <!-- cite:ach -->[&#91;OpenAI26d, Theorem A.1(1)–(3), p. 6&#93;](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Adelic-comparison-for-tensors-and-Hodge-filtrations-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:abc-adelic -->[&#91;OpenAI26a, Theorem 9.1, p. 42&#93;](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-abc-conjecture-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:width -->[&#91;OpenAI26g, Theorem 5.3, §5, pp. 25, 27&#93;](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Euclidean-geometry-in-the-asymptotic-spectrum-of-tensors-November-24-2026/paper.pdf)<!-- /cite --> | [局所近似](#proof-2-step-3) <!-- cite:local -->[Lemma 5.1, (5.8) · pp. 27–29](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Vojtas-conjecture-and-strong-Bombieri-Lang-December-11-2026/paper.pdf)<!-- /cite --> | 総虚数体で積不等式を使う。平面の平均幅は規格化の参照。 | 入力と規格化 |
| <!-- cite:abc-choose -->[&#91;OpenAI26a, Propositions 9.3–9.4, pp. 44–45&#93;](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-abc-conjecture-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:abc-convex -->[&#91;OpenAI26a, Proposition 10.1, Corollary 10.3, pp. 46, 49&#93;](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-abc-conjecture-December-11-2026/paper.pdf)<!-- /cite --> | [位置の復元](#proof-2-step-3) <!-- cite:insert -->[Lemmas 5.2–5.3, §5.5 · pp. 30–34](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Vojtas-conjecture-and-strong-Bombieri-Lang-December-11-2026/paper.pdf)<!-- /cite --> | 負の重み付き対数和から局所選択を行い、分裂素数で固定した有限リストを近似する。 | 記述と使用箇所 |
| <!-- cite:hn -->[&#91;GKP16, Corollary 2.27, Theorem 4.2, pp. 8, 12&#93;](https://arxiv.org/pdf/1408.4308v2#page=8)<!-- /cite --> <!-- cite:fol -->[&#91;CP19, Theorem 1.1, p. 2&#93;](https://www.numdam.org/item/10.1007/s10240-019-00105-w.pdf#page=2)<!-- /cite --> <!-- cite:tor -->[&#91;ADK13, Theorem 1.1, 誌面 pp. 257–258 / PDF pp. 1–2&#93;](https://personal.math.ubc.ca/~karu/papers/weaktor.pdf#page=1)<!-- /cite --> | [余接直線](#proof-1-step-2) <!-- cite:slope -->[Theorem 9.1, Corollary 9.2 · pp. 60–63](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Vojtas-conjecture-and-strong-Bombieri-Lang-December-11-2026/paper.pdf)<!-- /cite --> | 最小傾き正の葉層の第一積分を取り、指定境界を含めて写像を修正する。 | 仮定と使用箇所 |
| <!-- cite:abc-proj -->[&#91;OpenAI26a, Lemma 3.4, p. 15&#93;](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-abc-conjecture-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:dual -->[&#91;BDPP13, Theorems 2.2, 2.4, p. 6&#93;](https://arxiv.org/pdf/math/0405285v1#page=6)<!-- /cite --> <!-- cite:big -->[&#91;CP15, Theorem 4.1, 誌面 p. 854 / PDF p. 21&#93;](https://aif.centre-mersenne.org/item/10.5802/aif.2945.pdf#page=21)<!-- /cite --> <!-- cite:quot -->[&#91;CP19, Theorem 1.3(2), p. 3&#93;](https://www.numdam.org/item/10.1007/s10240-019-00105-w.pdf#page=3)<!-- /cite --> | [固定した数値類](#proof-4-step-2) <!-- cite:projection -->[Lemma 12.3 · p. 79](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Vojtas-conjecture-and-strong-Bombieri-Lang-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:symbol -->[Lemma 14.4, §14.5 · pp. 87–89](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Vojtas-conjecture-and-strong-Bombieri-Lang-December-11-2026/paper.pdf)<!-- /cite --> | 高指数点の射影を制限し、複素射影モデルで可動類と対数微分を用いる。 | 主要な接続 |
| <!-- cite:abc-alt -->[&#91;OpenAI26a, Theorem 2.1, pp. 9–10&#93;](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-abc-conjecture-December-11-2026/paper.pdf)<!-- /cite --> | <!-- cite:alt -->[Theorem C.1 · pp. 105–106](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Vojtas-conjecture-and-strong-Bombieri-Lang-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:transfer -->[Theorem 12.1, Proposition 13.1 · pp. 77–78, 80](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Vojtas-conjecture-and-strong-Bombieri-Lang-December-11-2026/paper.pdf)<!-- /cite --> | 別経路。複数目標の障害を分裂素数で使い、射影空間に双有理な滑らかな射影多様体の有理点で空境界の評価を得る。§14 は切断構成とジェットの計算を用いる。 | 別経路の入口と結論 |

## 10. 原典を読む入口と確認範囲

<!-- reading-list -->
- [Lemma 2.1, §§2.1–2.3 · pp. 9–12](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Vojtas-conjecture-and-strong-Bombieri-Lang-December-11-2026/paper.pdf) — 探索する式と、ただ一つの反例を得る論理を読む。
- [Theorem 3.1 · pp. 16–17](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Vojtas-conjecture-and-strong-Bombieri-Lang-December-11-2026/paper.pdf) — 補助点の合同を課す素数と多項式を作る素数を区別する。
- [Proposition 7.3 · pp. 46–47](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Vojtas-conjecture-and-strong-Bombieri-Lang-December-11-2026/paper.pdf) — 全微分が消える場合の補正を追う。
- [§10.3, Proposition 10.4 · pp. 66–68](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Vojtas-conjecture-and-strong-Bombieri-Lang-December-11-2026/paper.pdf) — 枝ごとの留数の和が消える素数をどう除くかを見る。
- [Lemma 11.3 · pp. 73–74](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Vojtas-conjecture-and-strong-Bombieri-Lang-December-11-2026/paper.pdf) — 一方向の分母が different と一回の接触に分かれる箇所。
- [Theorem 11.5, (11.4)–(11.6) · pp. 74–76](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Vojtas-conjecture-and-strong-Bombieri-Lang-December-11-2026/paper.pdf) — 修正の前後で行列式の高さと局所長の差を比較する。
- [Lemma 14.4, §14.5 · pp. 87–89](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Vojtas-conjecture-and-strong-Bombieri-Lang-December-11-2026/paper.pdf) — 還元によって次数が変わる記号から固定した数値類へ移る。
- [§14.7 · pp. 91–92](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Vojtas-conjecture-and-strong-Bombieri-Lang-December-11-2026/paper.pdf) — 全ての部分多様体に通用する共通の開集合を作る。
- [§15, (15.1)–(15.2) · pp. 92–93](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Vojtas-conjecture-and-strong-Bombieri-Lang-December-11-2026/paper.pdf) — 除外された成分に再度高さ不等式を使う。
- [§16.3, (16.1) · pp. 95–96](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Vojtas-conjecture-and-strong-Bombieri-Lang-December-11-2026/paper.pdf) — 特殊化で使うモデルと元の開集合を区別する。
- [Appendix A, (A.1)–(A.2) · pp. 96–97](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Vojtas-conjecture-and-strong-Bombieri-Lang-December-11-2026/paper.pdf) — 整数三つ組で抽象的な停止証明を有限評価に置き換える。
<!-- /reading-list -->

**形式化の範囲。** [公式説明](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/lean/docs/383.md) は切断型不等式、有限表示での計算、Lang の幾何学的予想と開集合上の高さ・有限性を挙げる。[有効版の比較用命題](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/lean/ComparatorChallenges/EffectiveVojta.lean#L1023-L1053) は有効な入力で停止する部分再帰関数を用い、正次元での定数指定を分ける。[高さと有限性の比較用命題](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/lean/ComparatorChallenges/TruncatedVojta.lean#L381-L422) での $0<c<\tau$ は仮定であり、この範囲に Theorem 14.1 全体の独立した宣言は見当たらない。各拡大での有限性には、数体と種数だけに依存する曲線の一様上界は含まれない。基礎体を動かす相対版は本稿の固定基礎体での Theorem A と区別する。

**編集上の確認。** 2026年12月11日版で主要な主張と上記の証明箇所、列挙した入力の記述と使用箇所を照合した。CHM97 は誌面テキストで確認した。探索理論内部の形式化、輸送と消去の全定数、Witt 切断の全極評価、付録 B・C の別証明全体、外部定理の証明は独立検証していない。Lean の再実行は行っていない。


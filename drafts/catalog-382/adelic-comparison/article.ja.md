# Adelic comparison for tensors and Hodge filtrations

**テンソルの高さから、有限桁で測る Hodge フィルトレーションの変位へ**

原稿は、数体上のテンソルについて局所評価の不足分を高さで抑える。これを行列級数の係数に適用し、二つの埋め込みで Hodge フィルトレーションの符号化が同じ極限変位をもつようにする。比較の対象は有限レベルで指定した自己同型の作用である。

## 1. 主要結果

### Theorem A.1 — <span id="theorem-a-1"></span>テンソルのアデール比較

$K$ を総虚数体とし、$n_v=[K_v:\mathbb Q_{v_0}]/[K:\mathbb Q]$ とする。$v_0$ は $v$ の下の素点で、絶対値は通常の絶対値の延長とする。テンソル $T$ の各因子は基底付き有限次元空間で、平面 $\mathbb R^2$ の点に置く。同じ点の因子をまとめて一つの線形写像を施す操作を各点で行うのが制限である。係数ノルム $F_v$ は無限素点で Euclid ノルム、有限素点で最大ノルムとする。

直和では、非自明な因子の位置を含む空でない有限集合 $S$ の各点で別々の座標ブロックを使う。標準 Gauss ベクトル $G\in\mathbb R^2$ に対し、次のように定める。

$$ W(S)=\sqrt{2\pi}\,\mathbb E\max_{x\in S}\langle x,G\rangle,\qquad \operatorname{soft}_w(a_j)=w\log\sum_j e^{a_j/w}\ (w>0),\qquad \operatorname{soft}_0=\max. $$

$K$ 上に一つの汎関数 $H$ があり、各 $\lambda>0$ と各 $v$ に対し、$K_v$ 上の汎関数 $P_v$ の空間に平行移動不変な Borel 確率分布が存在する。位相は各点収束とし、以下の個別の性質は台全体で成り立つ。両者は零で $-\infty$、それ以外で有限である。

**(1)** $H$ は非零スカラー倍で不変、配置の正の拡大について一次斉次、テンソル積について加法的である。制限で増加せず、直和の値は $\operatorname{soft}_{W(S)}$ で与えられる。従って距離 $1$ の二点に置いた非零行列では $H(T)=\log\operatorname{rank}T$ となる。

**(2)** $P_v$ も積に加法的で、$P_v(c)=\lambda\log|c|_v$ である。一点で作用素ノルム $1$ 以下の写像を施しても増加しない。直和則は $\operatorname{soft}_{w_v}$ で、$w_v$ は無限素点で $W(S)+\lambda/2$、他で $W(S)$ である。従って $q$ 個の単位の直和の値は $w_v\log q$ となる。$e^{P_v}$ は係数について連続で、無限素点で $P_v$ は多重劣調和である。次元 $q$ の一因子を距離 $l$ 動かすとき、$H,P_v$ の増分はともに $l\log q$ 以下である。

**(3)** 任意の $K$ 上の非零テンソル $T$ に対し、次の和は収束し、二つの不等式が成り立つ。

$$ P_v(T)\le H(T)+\lambda\log F_v(T),\qquad \sum_v n_v\bigl(\mathbb E P_v(T)-H(T)\bigr)\ge0. $$

**(4)** $K$ 線形操作 $L$ に対し、任意の付加因子を許して $L\otimes 1$ による $H$ の増分が一様に $a$ 以下ならば、$P_v$ の増分は一様に $a+\lambda\log\|L\|_v$ 以下である。

<!-- cite:tensor -->[Theorem A.1 · p. 6](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Adelic-comparison-for-tensors-and-Hodge-filtrations-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:notation -->[§A1 · pp. 5–7](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Adelic-comparison-for-tensors-and-Hodge-filtrations-December-11-2026/paper.pdf)<!-- /cite -->

### Theorem H.1 — <span id="theorem-h-1"></span>有限レベルの試験を同時に比較する

$k\to\infty$、$r=\log k$ とし、指定した非主超フィルターに沿って極限をとる。§§H1a–H1c のデータと仮定を用いる。

**変分。** 数体上の固定した滑らかな準射影底の代数点 $b=b_k$ をとり、高さを $h_b$ とする。固定した族の中で、無限遠と互いに交わらない有限切断を除いた双曲的な射影直線上の重さ $0$ の偏極整 Hodge 構造の変分を有限個固定する。型の範囲を固定し、数論的 $\mathbb Z_2$ 局所系と Betti 比較を与える。標準格子をもつ定数 Tate 成分 $(0,0)$ も許す。

各可変成分の滑らかな有限補助切断で、両側の Betti 実現が整 Hodge ベクトルの還元となる整合的な数論的二進切断を仮定する。その幾何学的モノドロミーによる像は有理ファイバーを張るとする。双対を同様に張る整 Hodge 共変ベクトルも仮定するが、こちらには数論的実現を課さない。両側で $b$ は局所的な位相的同一視とこれらのデータを備えた有限個の滑らかなチャートのコンパクト部分にとる。

**弧と試験。** 固定した代数的中心切断に多項式 $\sum_{j\ge1}u_jt^j$ を加え、$|t|=e^{-S}$、$k^{7/10}\le S\le Ck$ とする。中心は穿孔と交わらないか、有限の穿孔で $u_1=1$ を満たす。全弧に共通の $a_v\ge0$ に対し $\log^+|u_j|_v\le ja_v$、両側の埋め込みで $|u_j|\le C_0^j$ とし、$A=\sum_v n_va_v$ とする。

共通の連続した $O(r)$ 桁の二進区間を取り、桁数を $m$、$N=2^m$ とする。各成分の格子を実座標で二組使い、弧に沿うレベル $N$ の Puiseux ファイバーをとる。固定階数の自由な低温の補助成分も許す。試験 $g$ は全体の $\mathbb Z/N\mathbb Z$ 線形自己同型で、惰性群と可換であり、埋め込みとともに移す。試験数は一様有界とする。Betti 座標には回転数の有界な経路と整基底を使う。

**高さ。** 各 $k$ でデータと試験の共通定義体の複素埋め込みに一様確率を入れる。二集合 $\mathrm{Ref},\mathrm{Comp}$ はそれぞれ測度 $\delta=\delta_k>0$ 以上とし、体の拡大では全延長をとる。次を仮定する。

$$ 1+\log k+h_b+A=o(\delta S). \qquad\text{(H1)} $$

各成分の Theorem G.12 の場を桁区間に標準的に制限し、補助成分の低温基準状態とテンソル積をとった状態を $y$ とする。§G10 の信号単位を使う。幅 $T$ の温度区間と $n$ 個の複製に対し、§B の二乗距離を $n(Tk)^2r/2$ で割る。大きさは低温基準状態からの相対的な長さである。各 $k$ で両側から埋め込みを一つずつ選び、それぞれで §B10 の温度データ、§G8 の格子、$t$ の偏角を選んで、以下の (1), (2) を全試験で同時に満たせる。

**(1)** $d(y,gy)^2$ の極限は両側で一致する。

**(2)** 基準側で全成分の双対ラベル $\ell$ を一様にとり、$E$ は補助成分を除く位置 $0$ 以上の桁を読む。$(gE)(\ell)=E(g^t\ell)$ とする。自然対数の Shannon エントロピーを用いると、共通の極限は次の下界を満たす。

$$ \lim d(y,gy)^2\ge 2\lim\frac{H(gE\mid E)}r. \qquad\text{(H2)} $$

**(3)** 両集合の任意の埋め込みと許容される任意の温度データ、格子、桁区間、偏角で、実座標 $d_0$ 本に各 $u_k$ 個の上位桁がある成分の大きさは $\lim d_0u_k\log(2)/r$ である。両基準状態への極限二乗距離は上位桁だけを加熱する階段状の状態のものに等しい。

<!-- cite:setup -->[§§H1a–H1c · pp. 180–182](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Adelic-comparison-for-tensors-and-Hodge-filtrations-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:transport -->[Theorem H.1 · p. 182](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Adelic-comparison-for-tensors-and-Hodge-filtrations-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:units -->[§G10 · p. 177](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Adelic-comparison-for-tensors-and-Hodge-filtrations-December-11-2026/paper.pdf)<!-- /cite -->

## 図の矢印に付した引用

<!-- reference-guide -->
略号のない定理・補題・節・式番号は本原稿 [Adelic comparison for tensors and Hodge filtrations](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Adelic-comparison-for-tensors-and-Hodge-filtrations-December-11-2026/paper.pdf) を指します。外部入力には次の略号を使います。

- [OpenAI26a](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Arithmetic-tensor-geometry-December-11-2026/paper.pdf) OpenAI — *Arithmetic tensor geometry*：有理モジュラー平面、厳密比較、符号の切断公式と外積の評価。2026-12-09。
- [OpenAI26i](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Euclidean-geometry-in-the-asymptotic-spectrum-of-tensors-November-24-2026/paper.pdf) OpenAI — *Euclidean geometry in the asymptotic spectrum of tensors*：スペクトル比較と平坦部分の平均幅公式。2026-11-24。
- [WZ25](https://staff.fnwi.uva.nl/j.zuiddam/papers/convexity.pdf) Avi Wigderson and Jeroen Zuiddam — *Asymptotic spectra: Theory, applications and extensions*：Strassen 前順序の漸近閉包とスペクトルの双対性。2025-08-05。

各引用に結果番号とページを付します。誌面番号とPDF内の位置が異なる場合は両方を示します。GitHubの閲覧リンクではページ位置への自動移動を前提としません。
<!-- /reference-guide -->

## 2. Theorem A.1 の証明 — 全テンソルに共通の分布を選ぶ

<!-- proof-target:1 -->証明対象：[Theorem A.1 · p. 6](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Adelic-comparison-for-tensors-and-Hodge-filtrations-December-11-2026/paper.pdf)<!-- /proof-target -->

**証明の道筋。** 極小な幾何学的汎関数について高さの評価を示す。これから各テンソルに最適な局所評価の積不等式を導き、共有ビットの寄与を保ったまま共通の分布に移る。[次節](#proof-2)でこの不等式を行列に合わせて精密化する。

![幾何学的な高さの障害から局所汎関数の同時選択へ](diagrams/tensor.ja.svg)

### 1. 平面上で極小な評価を固定する

§A2 の比較 $X\preceq Y$ は、$Y$ の冪の少数の直和から $X$ の冪を、二進の高い可除性をもつ誤差と複素絶対値の小さい誤差を許して作る。指定された分割を細分せず、有界な大きさのブロックで写像を作用させる。非零類では自然数の順序を保ち、射影と単位の有限直和による上下界がある。従って Strassen の双対性を適用できる。得られた劣指数個のコピーを、同じ大きさのブロックを束ねて吸収する。

<!-- cite:preorder -->[&#91;WZ25, Definition 2.4, pp. 19–20&#93;](https://staff.fnwi.uva.nl/j.zuiddam/papers/convexity.pdf#page=19)<!-- /cite --> <!-- cite:dual -->[&#91;WZ25, Theorem 3.22, p. 38&#93;](https://staff.fnwi.uva.nl/j.zuiddam/papers/convexity.pdf#page=38)<!-- /cite --> <!-- cite:extend -->[Lemmas A.4–A.5 · pp. 10–12](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Adelic-comparison-for-tensors-and-Hodge-filtrations-December-11-2026/paper.pdf)<!-- /cite -->

有理モジュラー平面の評価を $K$ に延長する。配置を原点に向けて $t$ 倍し、値を $t$ で割ると、凸性から $t\downarrow0$ で減少する。極限は一次斉次で、コンパクト性から極小な $H$ を選べる。スペクトル点の対数をとると積と制限の則が従い、共有ラベルの幅 $W(S)$ が直和則の尺度を決める。

<!-- cite:plane -->[&#91;OpenAI26a, Theorem 5.8, p. 16&#93;](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Arithmetic-tensor-geometry-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:width -->[&#91;OpenAI26a, Theorem 4.2, p. 10&#93;](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Arithmetic-tensor-geometry-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:extend -->[Lemmas A.4–A.5 · pp. 10–12](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Adelic-comparison-for-tensors-and-Hodge-filtrations-December-11-2026/paper.pdf)<!-- /cite -->

### 2. 局所分解に高さの障害を与える

無限素点、二進素点、$T_0\ne0$ が整でない素点を含む有限集合 $\Sigma$ をとる。$\delta>0$ と $\sum_{v\in\Sigma}n_va_v<0$ を固定する。図の分解で全 $v\in\Sigma$ において $\log F_v(E_v)\le ma_v$ とできるならば、共通の $\Sigma$ 単数倍で全誤差を指数的に小さくできる。正方格子に約 $J^2$ 個のコピーを並べる。$Z_v$ が少ない項はノルムが小さく、多い項は $H$ の低下から境界上でより小さいテンソル $Y$ によって再現できる。

写像の高さによる損失を避けるため有限拡大で成分を持ち上げる。各無限素点の一延長で指定値を近似し、他の延長で平均零にして二乗平均を抑える。正規化しないトレースと有限素点での合同条件を合わせると、大きい $m$ でこの分解が続く場合には $H(Y)<H(D)$ に反して境界の目標 $D$ が $D\preceq Y$ を満たす。

<!-- cite:estimate -->[Lemma A.6 · p. 12](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Adelic-comparison-for-tensors-and-Hodge-filtrations-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:strict -->[&#91;OpenAI26a, Proposition 3.1, p. 8&#93;](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Arithmetic-tensor-geometry-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:trace -->[Corollary A.9 and §A6 · pp. 17–20](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Adelic-comparison-for-tensors-and-Hodge-filtrations-December-11-2026/paper.pdf)<!-- /cite -->

$c(T)=H(T)+\lambda\log F_v(T)$ とし、通常の和による分解で $\operatorname{soft}_{W(S)+\lambda}(c(T_i))$ の下限をとる。冪当たりの極限 $p_v(T)$ は劣指数個の項による分解で近似できる。各項に $L$ を施すと増分は $a+\lambda\log\|L\|_v$ 以下である。混合積の指数に関する劣線形関数を微分するとこの評価を保つ加法的汎関数が得られ、指定した冪の方向に近づけると最大値 $p_v(T)$ に達する。

<!-- cite:max -->[Lemma A.10 · pp. 21–22](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Adelic-comparison-for-tensors-and-Hodge-filtrations-December-11-2026/paper.pdf)<!-- /cite -->

### 3. 共有ビットの寄与を保つ

短い分解で $H/m<H(T)-2\delta$ の項をまとめて $Z_v$ とする。残りは $\lambda\log F_v(E_v)/m\le p_v(T)-H(T)+2\delta+o(1)$ を満たす。従って $\sum_v n_v(p_v(T)-H(T))<0$ なら小さい $\delta$ で Lemma A.6 に反する。

共有ビットのコピーを偶パリティ条件でつなぐ。各切断を横切るコピーの数から符号の切断階数を下から抑え、Gauss 平均をとると $H$ は保存される。一方、符号とビット反転を平均すると内部の条件ごとに二乗ノルムが半減する。これで各ビットから $(\lambda/2)\log2$ の利得を得る。有限個の不等式を非負整数で重み付けし、対応する積で最大化して凸分離を使う。コンパクト性で全制約を満たす分布が得られ、共有ラベルでは局所上界が台上で等号となる。直和の冪を出現回数別に分け、多項係数のエントロピーを最適化すると直和則を得る。

<!-- cite:cut -->[&#91;OpenAI26a, Theorem A.1, p. 92&#93;](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Arithmetic-tensor-geometry-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:bits -->[Lemma A.11 · pp. 23–24](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Adelic-comparison-for-tensors-and-Hodge-filtrations-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:select -->[§§A8–A9 · pp. 24–25](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Adelic-comparison-for-tensors-and-Hodge-filtrations-December-11-2026/paper.pdf)<!-- /cite -->

### 4. 完備化と平行移動を扱う

通常の和の評価から指数関数の連続性が従い、$K_v$ に延長できる。座標の抽出で非零点の有限性を、(4) でスカラー、一点の縮小写像、脚の移動に関する則を得る。有限配置から平面全体へコンパクト性で移り、有限個の平行移動の整数冪を大きな箱で平均して不変な分布を選ぶ。無限素点では多項式テンソルの冪を単位根で平均し、冪当たりで極限をとると円板の最大値原理を得る。正則スカラー倍で調和関数との比較に移る。

<!-- cite:select -->[§§A8–A9 · pp. 24–25](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Adelic-comparison-for-tensors-and-Hodge-filtrations-December-11-2026/paper.pdf)<!-- /cite -->

## 3. Proposition A.12 の証明 — 次元の補正

<!-- proof-target:2 -->証明対象：[Proposition A.12 · p. 26](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Adelic-comparison-for-tensors-and-Hodge-filtrations-December-11-2026/paper.pdf)<!-- /proof-target -->

<!-- statement:proposition-a-12 -->

### Proposition A.12 — 左右に分けたテンソルの評価

Theorem A.1 の下で $T\ne0$ の左右にそれぞれ総次元 $d$ の脚を指定する。他の脚を許す。左右の各脚をそれぞれ左、右へ $g>0$ 動かした配置を $T'$ とし、$m=H(T)+2g\log d-H(T')\ge0$、$\Sigma_2=\{v:v\mid2\text{ または }v\mid\infty\}$ とする。このとき次の不等式が成り立つ。

$$ \begin{aligned} &\sum_{v\in\Sigma_2}n_v(\mathbb E P_v(T)-H(T))+\lambda\sum_{v\notin\Sigma_2}n_v\log F_v(T)\\ &\quad\ge\frac{\lambda}{2}\log d-2m-g\log_2 d\,\log\cosh\!\left(\frac{\lambda\log2}{g}\right). \end{aligned} $$

最後に引く量は $(\log2)\lambda^2\log d/(2g)$ 以下である。

<!-- cite:bridge -->[Proposition A.12 · p. 26](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Adelic-comparison-for-tensors-and-Hodge-filtrations-December-11-2026/paper.pdf)<!-- /cite -->

<!-- /statement -->

![中点の符号で失うノルムと二進の補正](diagrams/bridge.ja.svg)

### 1. 対にしたビットの位置を交換する

二冪次元では平行移動した $M$ 個のコピーの左右のビットを距離 $g$ で対にする。各対 $(a,b)$ を残したまま中点の新しい添字 $c$ に対し $(-1)^{c(a+b)}/2$ を掛ける。入力の交換は共有ビットで $a+b\bmod2$ を当てて $c$ について和をとると復元できる。従って出力 $U$ は図の下界を満たす。

<!-- cite:bridge -->[Proposition A.12 · p. 26](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Adelic-comparison-for-tensors-and-Hodge-filtrations-December-11-2026/paper.pdf)<!-- /cite -->

### 2. 二進素点の線形項を消す

無限素点では作用素ノルム $2^{-1/2}$ を (4) に入れる。二進素点では二つの符号行列の Smith 標準形からそれぞれ $-(\lambda/2)\log2$ が現れ、係数 $1/2$ の寄与を相殺する。二組の素点の重みは各 $1$ なので $m$ の損失は二回である。$U$ に積不等式を適用し、$M$ で割って極限をとる。一般次元では冪の各脚を次の二冪まで拡張しても対数次元の誤差は $O(1)$ である。最後に $\log\cosh x\le x^2/2$ を使う。

<!-- cite:bridgeproof -->[§A10 · pp. 26–27](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Adelic-comparison-for-tensors-and-Hodge-filtrations-December-11-2026/paper.pdf)<!-- /cite -->

## 4. Theorem H.1 の証明 — 二つの埋め込みで変位を復元する

<!-- proof-target:3 -->証明対象：[Theorem H.1 · p. 182](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Adelic-comparison-for-tensors-and-Hodge-filtrations-December-11-2026/paper.pdf)<!-- /proof-target -->

**証明の道筋。** まず変分の輸送エネルギーから両基準状態への距離を決める。次に補助作用素 $U$ と既知の桁の読み取りだけを使う実験に変位を帰着する。そこで比較する量は、アデール評価を適用できる行列級数の対数体積である。

![Hodge 格子のエネルギーから共通の極限変位と下界へ](diagrams/transport.ja.svg)

### 1. 二つの旗を有限桁で測る

§B では二つのテンソル表示の相対尺度を動かしたときの正規化対数体積から分布を作り、その二次モーメントを二乗距離とする。二つのフィルトレーションを表す座標では両方向が直交する。§G では楕円曲線の二つの Hodge 直線から格子を作る。有限桁での検出に使う階数二の Lemma G.10 は、先にレベル $4$ のモジュラー曲線で §§H2–H4 の解析的議論を適用して示す。これを用いた Corollary G.11 の有限桁での距離保存を、その証明で仮定する必要はない。

<!-- cite:metric -->[Theorems B.7 and B.13 · pp. 33, 41](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Adelic-comparison-for-tensors-and-Hodge-filtrations-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:grid -->[Theorem G.9 · pp. 172–173](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Adelic-comparison-for-tensors-and-Hodge-filtrations-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:resolve -->[Lemma G.10 and Corollary G.11 · pp. 174–175](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Adelic-comparison-for-tensors-and-Hodge-filtrations-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:order -->[§H5 · pp. 196–197](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Adelic-comparison-for-tensors-and-Hodge-filtrations-December-11-2026/paper.pdf)<!-- /cite -->

各 $V^{i,j}$ の正規直交基底に $W_{ij}$ を割り当てる。偏極による接続の分解 $\nabla=D_H+\theta+\theta^*$ で、$\theta$ は $(i,j)$ から $(i-1,j+1)$ へ移る。ユニタリ位相の平均で異なる成分の交差項が消える。残る各対のエネルギーは $o(r/k)$ であり、水平微分の Schwarz 評価を合わせると図の積分評価を得る。

<!-- cite:field -->[Theorem G.12 · pp. 176–177](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Adelic-comparison-for-tensors-and-Hodge-filtrations-December-11-2026/paper.pdf)<!-- /cite -->

### 2. 任意の埋め込みで両側の長さを使い切る

有限被覆上で主部を有理型切断に延長し、別の円板の Taylor 係数を読む。極の固定上界と指数的な作用素ノルム評価の下で Theorem C.29 が対数体積の増分を一枚当たりのエネルギーで抑える。反復数 $n$、$B\to\infty$、$\lambda=(nB)^{-1/2}$ として、モード数 $D$ を $\lambda D\asymp\eta\sqrt r$ に選ぶ。すると (H6) の誤差係数 $\epsilon'_k$ に対し (H7) の正規化した損失は $O(\epsilon'_k/\eta+\eta)$ であり、$\eta\to0$ を遅くとれば消える。

<!-- cite:mero -->[Theorem C.29 · p. 95](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Adelic-comparison-for-tensors-and-Hodge-filtrations-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:leak -->[Lemma H.9 · pp. 194–195](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Adelic-comparison-for-tensors-and-Hodge-filtrations-December-11-2026/paper.pdf)<!-- /cite -->

補助切断のベクトルと共変ベクトルを経路に沿って戻すと、生成条件から互いに逆向きの最大階数のせん断を作れる。低温と高温の各基準状態で、四辺形の対角線不等式から $d(y,b_m)^2\ge d(x,b_e)^2$ を得る。ここで $x$ は補助側の階段状の読み取り、$b_m,b_e$ は主成分と補助成分の基準状態である。二つの右辺は区間全長に足し上がり、左辺の和はこれを超えない。従って両方で等号となり (3) を得る。穿孔付近では基準状態までの距離をスカラー調和関数で比較し、円環の対数幅 $O(k)$ とエネルギー $o(kr)$ から二乗誤差 $o(k^2r)$ を得る。下位桁が $o(r)$ なら、高温基準状態との順序比較と長さの一致から巨視的順序でそれに等しい。

<!-- cite:swap -->[Lemma H.6 and (H5) · pp. 189–191](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Adelic-comparison-for-tensors-and-Hodge-filtrations-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:angle -->[Proposition H.10 · pp. 197–199](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Adelic-comparison-for-tensors-and-Hodge-filtrations-December-11-2026/paper.pdf)<!-- /cite -->

### 3. 両集合で同じ体積を選ぶ

各集合の一定割合を残し、共通の代数的経路の頂点を選ぶ。基準側の固定点 $t=c$ で短い経路に沿う理想的なせん断を近似する。両側の小円ではエネルギー評価を使う。図の $R_0=Tk\sqrt{r/2}$ は複製数を織り込んだ §H3 の距離を信号単位に換算する除数である。行列 $U(t)^{\pm1}$ の Puiseux 係数の対数ノルムの正部分は $j\ge-m$ で $b_v+a'_v(j+m)$ 以下で、$\sum n_v a'_v=O(1+h_b+\log k+A)$ である。固定した $k$ での定数 $b_v$ は $B$ の極限で消える。

<!-- cite:loop -->[§H6a · p. 199](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Adelic-comparison-for-tensors-and-Hodge-filtrations-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:series -->[Proposition H.12 · p. 201](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Adelic-comparison-for-tensors-and-Hodge-filtrations-December-11-2026/paper.pdf)<!-- /cite -->

行列級数の冪で重み付き係数の最大値を少し離れた位置でとる。Proposition A.12 に $g=\sqrt r$ を代入すると、Frobenius ノルムに由来する次元項を回収できる。位置を無限遠へ送ると最大値の差が消える。小さい円で Fourier 係数を抽出し、劣調和性で所定の円上の平均に戻す。集合の測度で割り信号単位に直した誤差は次のように消える。

$$ O\!\left(\frac1{\delta k}+\frac{1+h_b+\log k+A}{\delta S}\right)=o(1). $$

ここで (H1) と $S=O(k)$ を使った。$B$ の上極限をとった後に二冪の $n$ に関して一様な確率集中が従う。有限個の試験で失敗確率を加え、対角選択する。両側の埋め込みと偏角を先に固定し、成功する $n$ を非有界に残すので、場を構成してから較正に必要な大きい $n$ を選べる。

<!-- cite:bridge -->[Proposition A.12 · p. 26](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Adelic-comparison-for-tensors-and-Hodge-filtrations-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:volume -->[Proposition H.16 · pp. 209–212](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Adelic-comparison-for-tensors-and-Hodge-filtrations-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:selecth -->[§H10 · pp. 212–215](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Adelic-comparison-for-tensors-and-Hodge-filtrations-December-11-2026/paper.pdf)<!-- /cite -->

### 4. 矩形の余分な二乗距離を除く

低温の基準状態で $a=d(x,b_e)$ とする。基準側の理想的なせん断の下界を調和測度で小円に移す。位相に関する集中と裾評価から両側の選択された偏角でも同じ下界を得る。(3) によって四辺形の不等式が等号となる。補助側を二組とり、それぞれの読み取りを $H,J$ 倍に延長して一方の主成分に $g$ を作用させる。$D=d(y,gy)$ とすれば (H5) を二度使って次を得る。

$$ 0\le D_{H,J}-D^2\le\frac{D^2}{J-1}+\frac{J^2a^2+JD^2/(J-1)}{H-1}. $$

$k$ の極限後に $H=J^3$、$J\to\infty$ とすれば、両側に共通な補正済み量 $D_{H,J}$ から (1) が従う。理想的なせん断の整行列の行列式は有界かつ非零で、有限レベルの核の大きさも有界である。従って桁の条件付きエントロピーの損失は $O(1)$ にとどまり、Proposition H.7 の矩形の下界を同じ極限に通して (2) を得る。

<!-- cite:ideal -->[Proposition H.7 · pp. 191–192](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Adelic-comparison-for-tensors-and-Hodge-filtrations-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:annulus -->[Lemma H.14 · pp. 205–206](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Adelic-comparison-for-tensors-and-Hodge-filtrations-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:swap -->[Lemma H.6 and (H5) · pp. 189–191](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Adelic-comparison-for-tensors-and-Hodge-filtrations-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:limit -->[§H10c · pp. 214–215](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Adelic-comparison-for-tensors-and-Hodge-filtrations-December-11-2026/paper.pdf)<!-- /cite -->

## 5. どの論文が、どの段階を担うか

| 供給元 | 使用箇所 | 使用内容と照合範囲 |
|---|---|---|
| <!-- cite:dual -->[&#91;WZ25, Theorem 3.22, p. 38&#93;](https://staff.fnwi.uva.nl/j.zuiddam/papers/convexity.pdf#page=38)<!-- /cite --> | <!-- cite:extend -->[Lemmas A.4–A.5 · pp. 10–12](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Adelic-comparison-for-tensors-and-Hodge-filtrations-December-11-2026/paper.pdf)<!-- /cite --> | 非零テンソル類の前順序に対する漸近比較。前順序の条件と劣指数の余分なコピーを照合した。 |
| <!-- cite:plane -->[&#91;OpenAI26a, Theorem 5.8, p. 16&#93;](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Arithmetic-tensor-geometry-December-11-2026/paper.pdf)<!-- /cite --> | <!-- cite:extend -->[Lemmas A.4–A.5 · pp. 10–12](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Adelic-comparison-for-tensors-and-Hodge-filtrations-December-11-2026/paper.pdf)<!-- /cite --> | 次元 $2$ の有理モジュラー平面を使う。$K$ 上でのブロック条件の保存は本稿の議論である。 |
| <!-- cite:estrict -->[&#91;OpenAI26i, Lemma 2.2, p. 9&#93;](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Euclidean-geometry-in-the-asymptotic-spectrum-of-tensors-November-24-2026/paper.pdf)<!-- /cite --> <!-- cite:ewidth -->[&#91;OpenAI26i, Theorem 5.3, p. 25&#93;](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Euclidean-geometry-in-the-asymptotic-spectrum-of-tensors-November-24-2026/paper.pdf)<!-- /cite --> <!-- cite:cat -->[&#91;OpenAI26a, Theorem 3.4, p. 9&#93;](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Arithmetic-tensor-geometry-December-11-2026/paper.pdf)<!-- /cite --> | <!-- cite:early -->[§A2 · p. 8](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Adelic-comparison-for-tensors-and-Hodge-filtrations-December-11-2026/paper.pdf)<!-- /cite --> | 全スペクトル点での厳密比較、平面の幅、完備測地的拡大の曲率を照合した。 |
| <!-- cite:strict -->[&#91;OpenAI26a, Proposition 3.1, p. 8&#93;](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Arithmetic-tensor-geometry-December-11-2026/paper.pdf)<!-- /cite --> | <!-- cite:trace -->[Corollary A.9 and §A6 · pp. 17–20](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Adelic-comparison-for-tensors-and-Hodge-filtrations-December-11-2026/paper.pdf)<!-- /cite --> | 全境界評価で厳密に小さい積の各冪を、有界個の直和から制限で得る。 |
| <!-- cite:cut -->[&#91;OpenAI26a, Theorem A.1, p. 92&#93;](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Arithmetic-tensor-geometry-December-11-2026/paper.pdf)<!-- /cite --> | <!-- cite:bits -->[Lemma A.11 · pp. 23–24](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Adelic-comparison-for-tensors-and-Hodge-filtrations-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:mask -->[Lemma B.15 · p. 46](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Adelic-comparison-for-tensors-and-Hodge-filtrations-December-11-2026/paper.pdf)<!-- /cite --> | 全平面上の加法符号に適用する。切断階数と対数の底の換算を照合した。 |
| <!-- cite:exterior -->[&#91;OpenAI26a, Theorem B.1, p. 97&#93;](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Arithmetic-tensor-geometry-December-11-2026/paper.pdf)<!-- /cite --> | <!-- cite:wire -->[§B7 · pp. 42–43](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Adelic-comparison-for-tensors-and-Hodge-filtrations-December-11-2026/paper.pdf)<!-- /cite --> | 列が全体を張る場合の外積の評価を、有限長の誤差も含めて照合した。 |

## 6. 原典を読む入口と確認範囲

<!-- reading-list -->
- [Lemma A.6 · p. 12](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Adelic-comparison-for-tensors-and-Hodge-filtrations-December-11-2026/paper.pdf) — 局所分解を同時に禁じる高さの仮定を確認する。
- [Lemma A.11 · pp. 23–24](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Adelic-comparison-for-tensors-and-Hodge-filtrations-December-11-2026/paper.pdf) — 符号の切断階数と符号反転の二乗平均を比較する。
- [§A10 · pp. 26–27](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Adelic-comparison-for-tensors-and-Hodge-filtrations-December-11-2026/paper.pdf) — 無限素点と二進素点での正規化の差を追う。
- [§§H1a–H1c · pp. 180–182](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Adelic-comparison-for-tensors-and-Hodge-filtrations-December-11-2026/paper.pdf) — 生成条件と弧、試験、埋め込み集合の測度を確かめる。
- [Proposition H.10 · pp. 197–199](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Adelic-comparison-for-tensors-and-Hodge-filtrations-December-11-2026/paper.pdf) — 二つの基準状態で下界が等号になる理由を読む。
- [§H10 · pp. 212–215](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Adelic-comparison-for-tensors-and-Hodge-filtrations-December-11-2026/paper.pdf) — 反復数と位相を選ぶ順序を表1で確認する。
<!-- /reading-list -->

両主定理と Proposition A.12 の主張、§A の高さ評価から分布選択への帰着、§§G–H の適用順序と同時選択を原典で照合した。§§A4–A6 の全評価、§§B–G の距離・解析的構成、§H7 の収束半径の証明、全外部文献の適用と証明は独立検証していない。[公式の Lean 対象一覧](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/lean/docs/382.md)では、一般のテンソル評価と Hodge フィルトレーションのアデール比較は Comparator の対象外である。

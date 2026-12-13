# The abc conjecture

**例外区間の個数、最後の例外の高さ、最良の乗数**

原稿は、相異なる素因数の積 $R$ に対し、$\log c$ を $(1+\varepsilon)\log R$ と加法定数で抑える。離れた高さに例外が多数あると仮定する方法は、例外を含む区間の個数を与える。一つの例外から出発する方法では、補助素数での合同を使って高さ自体に上限を与える。数体と曲線については、動く線形因子への接触を各素点で一度だけ数える。

## 1. 主要結果

### Theorem A

**有効な abc 不等式。** $a+b=c$ を満たす互いに素な正整数に対し $R=\operatorname{rad}(abc)=\prod_{p\mid abc}p$ と書く。$\operatorname{tow}_0(t)=t$、$\operatorname{tow}_{j+1}(t)=2^{\operatorname{tow}_j(t)}$ とする。任意の実数 $\varepsilon>0$ に対し、$N_\varepsilon=1+\lceil1/\varepsilon\rceil$ とおくと

$$
T_\varepsilon=\operatorname{tow}_6(10^{15}N_\varepsilon),\qquad
c\le\max\{T_\varepsilon,R^{1+\varepsilon}\}.
$$

従って $c\le K_\varepsilon R^{1+\varepsilon}$ に $K_\varepsilon=T_\varepsilon$ を使える。$\varepsilon$ が正の有理数なら最小の乗数 $K_\varepsilon^{\min}$ が計算できる。

<!-- cite:effective -->[Theorem A · p. 1](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-abc-conjecture-December-11-2026/paper.pdf)<!-- /cite -->

### Theorem B

**動く二元形式。** 整数 $d\ge1,r\ge3$ と実数 $\eta>0$ を固定する。$[K:\mathbb Q]\le d$ の数体、$K$ 上の平方因子のない次数 $r$ の二元形式 $F$、$F(P)\ne0$ となる $P\in\mathbb P^1(K)$ に対し

$$
(r-2-\eta)h(P)\le N_K^{(1)}(F,P)+C_{d,r,\eta}(1+h(F)+\delta_K),\qquad
\delta_K=\frac{\log|\operatorname{Disc}K|}{[K:\mathbb Q]}.
$$

$h$ は無限素点でも最大ノルムを用いる絶対対数射影高さで、$h(F)$ は係数ベクトルの高さである。有限素点 $\mathfrak p$ ごとに係数と座標を別々に原始化し、$\bar F(\bar P)=0$ なら $N_K^{(1)}$ に $\nu_K(\mathfrak p)=\log\mathrm N\mathfrak p/[K:\mathbb Q]$ を一度だけ加える。$F=XY(X+Y)$ から各固定数体での abc が従う。

<!-- cite:moving -->[Theorem B · p. 2](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-abc-conjecture-December-11-2026/paper.pdf)<!-- /cite -->

### Theorem C

**標点付き曲線。** 数体 $K$ 上の滑らかで幾何学的整な曲線 $C\subset\mathbb P^m_K$ は次数 $N$、種数 $g$ で、非零の斉次式 $F_1,\ldots,F_u$ でスキームとして定まるとする。空の式列も許す。$D$ は $C$ 上の Galois 安定な幾何学的点の有限集合とする。任意の $\eta>0$ と $P\in C(K)\setminus D$ に対し

$$
\left(\frac{2g-2+\#D}{N}-\eta\right)h(P)
\le N^{(1)}_{D,K}(P)+O(H+\delta_K),\qquad
H=1+\sum_i h(F_i)+\sum_{Q\in D}h(Q).
$$

標点を分解する有限 Galois 拡大で、$\mathfrak p$ の上の素点において原始座標での $P$ の還元がいずれかの標点の還元と一致すれば、基礎体の重み $\nu_K(\mathfrak p)$ を一度数える。暗黙定数は $\eta$ と $[K:\mathbb Q],m,N,u,\#D,\deg F_i$ の上限だけに依存する。Theorems B, C の誤差定数の有効性は主張されていない。

<!-- cite:curves -->[Theorem C · p. 2](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-abc-conjecture-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:context -->[§1.4 · pp. 3–4](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-abc-conjecture-December-11-2026/paper.pdf)<!-- /cite -->

### Theorem D

**例外のある高さ区間。** $0<\eta<1$ とする。$j\ge0$ を整数とし、Theorem A の三つ組で $c\in I_j=[2^{2^j},2^{2^{j+1}})$ かつ $\log R\le(1-\eta)\log c$ を満たすものがあれば $j$ を例外と呼ぶ。例外の添字の個数は有効に計算可能な絶対定数 $C$ により $\exp(\exp(\exp(C/\eta)))$ 以下であり、$C=10^{12}$ を取れる。

<!-- cite:ranges -->[Theorem D · p. 3](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-abc-conjecture-December-11-2026/paper.pdf)<!-- /cite -->

## 図の矢印に付した引用

<!-- reference-guide -->
略号のない定理・補題・節・式番号は本原稿 [The abc conjecture](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-abc-conjecture-December-11-2026/paper.pdf) を指します。外部入力には次の略号を使います。

- [OpenAI26b](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Vojtas-conjecture-and-strong-Bombieri-Lang-December-11-2026/paper.pdf) OpenAI — *Vojta’s conjecture and strong Bombieri–Lang*：有効な切断型 Vojta 不等式と三標点直線の数値評価。2026-12-11。
- [OpenAI26d](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Adelic-comparison-for-tensors-and-Hodge-filtrations-December-11-2026/paper.pdf) OpenAI — *Adelic comparison for tensors and Hodge filtrations*：完全虚数体上のテンソルの局所・大域比較。2026-12-09。
- [OpenAI26g](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Euclidean-geometry-in-the-asymptotic-spectrum-of-tensors-November-24-2026/paper.pdf) OpenAI — *Euclidean geometry in the asymptotic spectrum of tensors*：添字の配置と共有ラベルの複製の先行手法。2026-11-24。

各引用に結果番号とページを付します。誌面番号とPDF内の位置が異なる場合は両方を示します。GitHubの閲覧リンクではページ位置への自動移動を前提としません。
<!-- /reference-guide -->

## 2. Theorem A の証明 — 一つの和から明示上界へ

<!-- proof-target:1 -->証明対象：[Theorem A · p. 1](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-abc-conjecture-December-11-2026/paper.pdf)<!-- /proof-target -->

**証明の道筋。** §1.4 に挙がる Stewart–Yu の評価は $\log c\ll R^{1/3}(\log R)^3$ である。目標は $\log R$ に対して線形で、さらに係数を任意に $1$ に近づけることにある。[Vojta’s conjecture and strong Bombieri–Lang](../vojta-strong-bombieri-lang/article.ja.md) の一般定理は計算可能な乗数を与え、同稿の Appendix A は明示閾値を与える。後者から最小値の探索範囲を決める。独立の[区間数の証明](#proof-2)と[有限障害](#proof-3)は、[動く形式](#proof-4)と[曲線](#proof-5)にもつながる。

<!-- cite:context -->[§1.4 · pp. 3–4](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-abc-conjecture-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:line -->[§13.2 · p. 59](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-abc-conjecture-December-11-2026/paper.pdf)<!-- /cite -->

![計算可能な乗数と明示閾値を別々に得て、後者から最良値を決める。](diagrams/effective.ja.svg)

### 1. 三標点直線と例外集合の分母

$X=\mathbb P^1_{\mathbb Q}$、$D=[0]+[1]+[\infty]$ とし、$\mathbb P^1_{\mathbb Z}$ の三つの切断を使う。境界は正規交差で除外する有限素点はない。$dt/(t(t-1))$ を使うと $K_X+D$ は $[\infty]$ で表される。これと豊富な $\mathcal O(1)$ に同じ座標切断を指定する。$x=[a:c]$ では両高さとも $\log c$、剰余体は $\mathbb Q$ で判別式項は零である。$0,1,\infty$ への還元はそれぞれ $a,b,c$ の素因数を拾うから切断計数は $\log R$ となる。

有理数 $\varepsilon>0$ に対し次数上限 $1$、許容誤差 $\eta=\varepsilon/(1+\varepsilon)$ を指定すると、計算可能な有限集合 $Z$ の外で $(1-\eta)\log c\le\log R+C$ となる。$Z$ 上で消える非零斉次式を非斉次化し、分母を払った多項式の最高次係数の絶対値を $L$ とする。有理根定理より例外では $c\mid L$ なので $\max\{L,3^{\lceil(1+\varepsilon)C\rceil}\}$ が全体で使える。実数の増分には、これより小さい正の有理数を選んでもよい。

<!-- cite:vojta -->[&#91;OpenAI26b, Theorem A, p. 2&#93;](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Vojtas-conjecture-and-strong-Bombieri-Lang-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:line -->[§13.2 · p. 59](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-abc-conjecture-December-11-2026/paper.pdf)<!-- /cite -->

### 2. 一つの反例を多数の素数で近似する

別稿の数値版は実数 $\varepsilon>0$ で直接使える。$c$ が最大値の両項を超えると仮定すれば、$\log R<(1-1/N_\varepsilon)\log c$ となる。本稿の Lemma 3.2 の末尾の次元評価により、$X,Y,X+Y$ の三方向で消滅条件を課しても各方向の費用は空間の次元の $1/100$ 未満で済む。これが積の重複度を保つ補助多項式を与える。

補助多項式の整除性を Taylor 係数の行列に移すと、第一行列は無限素点で小さく、第二行列は大きな共通因子をもつ。差を補助素数 $\ell$ ごとに $\ell^b$ を法として小さな整数行列で再現する。補助ブロックからなるテンソル $U$ から、目的の差を加えた $U'$ を各素数で高精度に復元できる。素数の重みの和と最小精度の積に比べて $U'$ の高さが小さいため、局所近似補題は幾何学的汎関数の増分を $1/m_*$ 未満に抑える。これが[多数の三つ組での平均](#proof-3-step-2)に代わり、補助点で補助行列を消し、指定点で第一行列から単位行列を復元するジェット条件と合わせて、別稿の Theorem 3.1 に反する。こうして得られる別稿 Theorem A.1 がそのまま $c\le\max\{T_\varepsilon,R^{1+\varepsilon}\}$ である。両項は $1$ 以上なので積も $c$ の上界となる。

<!-- cite:count -->[Lemma 3.2, (3.2) · pp. 13–14](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-abc-conjecture-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:three -->[&#91;OpenAI26b, Appendix A, p. 97&#93;](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Vojtas-conjecture-and-strong-Bombieri-Lang-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:approx -->[&#91;OpenAI26b, Lemma 5.1, pp. 27–28&#93;](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Vojtas-conjecture-and-strong-Bombieri-Lang-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:simulation -->[&#91;OpenAI26b, (5.8), p. 29&#93;](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Vojtas-conjecture-and-strong-Bombieri-Lang-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:one -->[&#91;OpenAI26b, Theorem 3.1, pp. 16–17&#93;](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Vojtas-conjecture-and-strong-Bombieri-Lang-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:helpers -->[&#91;OpenAI26b, Appendix A, pp. 99–100&#93;](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Vojtas-conjecture-and-strong-Bombieri-Lang-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:numerical -->[&#91;OpenAI26b, Theorem A.1, p. 96&#93;](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Vojtas-conjecture-and-strong-Bombieri-Lang-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:line -->[§13.2 · p. 59](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-abc-conjecture-December-11-2026/paper.pdf)<!-- /cite -->

### 3. 最大比を探索する範囲

閾値を超えた比が $1$ 以下というだけでは、$(1,1,2)$ の値 $2^{-\varepsilon}$ を下回らない可能性がある。そこで $B_\varepsilon=\max\{T_{\varepsilon/2},2^{\lceil2+\varepsilon\rceil}\}$ とする。$c>B_\varepsilon$ なら

$$
c\le R^{1+\varepsilon/2},\qquad c/R^{1+\varepsilon}\le c^{-\varepsilon/(2+\varepsilon)}<2^{-\varepsilon}.
$$

従って実数の増分でも最大値は $2\le c\le B_\varepsilon$ で達成される。$\varepsilon=u/v$、$u,v\in\mathbb Z_{>0}$ ならこの範囲を整数演算で定め、各 $c$ に対して $1\le a<c$、$\gcd(a,c)=1$、$b=c-a$ を列挙する。$c^v/R^{u+v}$ を交差積で比較し、その最大値の正の $v$ 乗根を取る。この計算は有限だが探索上界は極めて大きい。

<!-- cite:optimal -->[§13.2 · p. 60](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-abc-conjecture-December-11-2026/paper.pdf)<!-- /cite -->

## 3. Theorem D の証明 — 重複度から例外区間数へ

<!-- proof-target:2 -->証明対象：[Theorem D · p. 3](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-abc-conjecture-December-11-2026/paper.pdf)<!-- /proof-target -->

$H=\log c$ と置き、$a\le b$ としてよい。各場所で違う行列を選んでノルムの対数和を負にしても、個々の行列の積公式とは両立する。そこで複数の高さで三つの行列に同じジェットを与える多項式を作り、[Theorem 2.1](#theorem-2-1) を適用する。

![多数の例外から同時ジェットと局所評価を導き、列の長さを区間数に換える。](diagrams/ranges.ja.svg)

### 1. 三方向で同時に余剰重複度を取り出す

Witt 座標の第 $j$ 成分に次数 $p^j$、もう一つの重み $jp^j$ を与える。後者の総和を制限すると、正の添字の成分が使う次数は二変数それぞれで全次数枠のほぼ半分に集中する。$X=G^e$ の代入で方向次数は $e$ 倍になるが、第二の重みの上限は変わらない。従って高い次数の残りは主に $G_0$ の冪になる。集中から外れる単項式を線形条件で除く費用を四次モーメントで見積もるのが (3.2) である。

この操作を $X,Y,X+Y$ に同時に行う。第二座標が単元で、比の基底成分が相異なる点のうち、有界個を除けば低い重みの微分で指定点における非消滅を確保できる。平行移動で失う次数も引き、$P_p=p^{s-1}$、小さい $\epsilon=\eta/1000$ として、$X=G^eZ'+\Delta$ の重み $\rho TP_p$ までの各係数に $G_0$ の少なくとも $((e-1)/2-2\epsilon e)TP_p$ 次の整除性が残る。

<!-- cite:count -->[Lemma 3.2, (3.2) · pp. 13–14](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-abc-conjecture-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:aux -->[Proposition 3.1 · p. 12](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-abc-conjecture-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:target -->[Lemmas 3.3–3.4, §3.4 · pp. 15–17](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-abc-conjecture-December-11-2026/paper.pdf)<!-- /cite -->

### 2. 各素数での整除性と無限素点での小ささを合わせる

$(A_1,A_2,A_3)=(a,b,c)$ とし、素数の指数を大きな $E$ で割った商と余りから $A_\ell=\prod_{e=1}^E G_{\ell e}^e$ と分ける。$\sum_{\ell,e}\log G_{\ell e}\le\log R+\epsilon H$ である。底 $\lceil e^{H/k}\rceil$ と因子の各桁を入力ベクトルとし、桁数を揃えた部分列を選ぶ。行列の各行は因子の冪と単項式の積の Taylor 係数列である。微分後にも因子の冪が残り、互いに素な三項を別々の素数で使える。有限素点での減少量は $T$ で割ると少なくとも $(\log a+\log b+\log c-\log R)/2-10\epsilon H$ となる。

無限素点では第一方向に次数のほぼ半分が使われるため、第一行列の対数ノルムを $T$ で割ると $(H+\log a)/2+3\epsilon H$ 以下となる。差を取ると $\log a$ が消え、$b\ge c/2$ より $(\log R-H)/2+13\epsilon H+(\log2)/2\le-\eta H/4$ となる。$a=1$ にも同じ計算が通る。

三つの桁多項式の加法関係は各入力点で成立する。第三方向では関係式のずれで展開し、ジェットに寄与しない項を切ると整除性を保てる。基底成分の冪を $P_p$ 個ずつ通常の Taylor 変数に移し、指定点で共通ジェットを逆元で正規化する。係数の対により行列積がそこで単位行列になる。大きい $p\equiv1\bmod4$ の無限部分集合で同じ部分列を選べば、$\mathbb Q(\sqrt{-1})$ 上で有限障害の全条件が揃う。

<!-- cite:digits -->[§§4.2–4.3 · pp. 18–20](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-abc-conjecture-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:jets -->[§§4.5–4.6 · pp. 21–22](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-abc-conjecture-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:pair -->[Lemma 4.2 · pp. 20–21](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-abc-conjecture-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:obstruction -->[Theorem 2.1 · pp. 9–10](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-abc-conjecture-December-11-2026/paper.pdf)<!-- /cite -->

### 3. 添字の剰余類と古典的不等式

Proposition 4.1 は $H_1\ge H_{\min}$、$H_{i+1}\ge\Lambda H_i$ を満たす長さ $M$ の例外列を排除する。$2^{j_0}\log2\ge H_{\min}$、$2^{L-1}\ge\Lambda$ なら、$j\ge j_0$ の各剰余類 $\bmod L$ に入る例外は高々 $M-1$ 個である。原稿の Appendix A では

$$
s=2^{\lceil10^9/\eta\rceil},\quad k=2^{s^{120}},\qquad
H_{\min}=k^2,\quad \max\{\log M,\log\Lambda\}\le k^{10}.
$$

$j_0=L=2k^{10}+1$ とすれば個数は $(2k^{10}+1)M$ 以下となり、三重対数を取れば主張を得る。$\eta=\varepsilon/(1+\varepsilon)$ で例外を含む各区間には有限個の三つ組しかない。従って有限個の比を乗数に吸収できる。これだけで古典的 abc が従うが、最大の例外添字はこの計数からは得られない。

<!-- cite:separation -->[Proposition 4.1 · p. 18](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-abc-conjecture-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:explicit -->[Proposition A.1 · pp. 79–80](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-abc-conjecture-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:interval -->[§13.1 · p. 58](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-abc-conjecture-December-11-2026/paper.pdf)<!-- /cite -->

## 4. Theorem 2.1 の証明 — 場所ごとの選択と指定位置の検出

<!-- proof-target:3 -->証明対象：[Theorem 2.1 · pp. 9–10](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-abc-conjecture-December-11-2026/paper.pdf)<!-- /proof-target -->

<!-- statement:theorem-2-1 -->
### Theorem 2.1 — 有限障害

整数 $s,b_0\ge2,T_0\ge1$ と $C_*\ge1,\rho>0,0<\zeta\le1$ を固定する。十分大きな整数 $k$ ごとに、任意の整数 $F\ge1$ と実数 $A_0\ge1$ に対して $N\in\mathbb Z_{\ge2},H_{\min}>0,\Lambda>1$ があり、次の三条件は両立しない。

1. 完全虚数体 $K$、$1\le f\le F$ と $N$ 個の高さおよび $z_i\in\mathbb Z^f$ があり、$H_1\ge H_{\min},\ H_{i+1}\ge\Lambda H_i,\ \|z_i\|_\infty\le\exp(2H_i/k)$。
2. 十分大きな $T_0$ の倍数 $T$ ごとに、各 $i$ に対し $\mathcal O_K$ 上の $r\times d$ 行列 $S_{i,\ell}$ が $b_0$ 個ある。各々は列階数 $d\ge1$、同じ $i$ で行台は互いに素で、$r/d\le A_0$、固定列で $r$ は $T$ の多項式で抑えられる。最大成分ノルムと正規化局所次数 $n_v=[K_v:\mathbb Q_{v_0}]/[K:\mathbb Q]$ に対し次式を満たす。

$$
\log\max_\ell\|S_{i,\ell}\|_v\le3TH_i\quad(v\mid\infty),\qquad
\sum_v n_v\min_\ell\log\|S_{i,\ell}\|_v\le-\zeta TH_i.
$$

3. これらの行列について任意に大きい素数 $p$ で不分岐な次数一の素点があり、そこでの還元に対し任意の指定点 $i_*$ ごとに、長さ $s$ の Witt ベクトル $f$ 個の成分を変数とする $\mathbb F_p$ 上の $d\times r$ 多項式行列 $G$ がある。第 $j$ 成分の重みは $p^j$、次数は $C_*Tp^{s-1}$ 以下。$z_i$ を $\mathbb Z/p^s\mathbb Z\simeq W_s(\mathbb F_p)$ に写し、Witt 加法で重み $\rho Tp^{s-1}$ まで展開すると

$$
G(S_{i,1}-S_{i,\ell})\equiv0\ \text{at }z_i\quad(\forall i,\ell),\qquad
GS_{i_*,1}\equiv I_d\ \text{at }z_{i_*}.
$$

<!-- cite:obstruction -->[Theorem 2.1 · pp. 9–10](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-abc-conjecture-December-11-2026/paper.pdf)<!-- /cite -->
<!-- /statement -->

![局所的な選択で得た上界と、剰余体での復号に由来する下界を同じテンソルで比較する。](diagrams/obstruction.ja.svg)

### 1. 多項式の条件を線形写像に移す

入力の符号付き和を $n$ 成分に分け、平行移動と可換な分極で次数の集中を防ぐ。ジェットの係数をまとめた空間で、少数の成分が任意に変わっても差行列を消し、指定点では入力を復元できる線形写像を得る。補間で有理移送行列 $R$ を固定すると、十分大きな全ての $p$ で Lemma 7.1 の階数損失の評価が働く。移送とこの空間への切断とのずれを二つに分ける。一つは全ラベルに共通な大きな核をもち、他方は各ラベルでさらに小さな階数をもつ。前者にはラベル数を掛ける損失がない。Proposition 8.3 では $B,n$ を固定しても $h_1=TH_1$ を行列寸法 $r,D$ の対数に対していくらでも大きくできる。

<!-- cite:polar -->[Lemma 5.1 · p. 23](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-abc-conjecture-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:decoder -->[Lemma 6.3 · p. 31](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-abc-conjecture-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:transport -->[Lemma 7.1 · pp. 32–33](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-abc-conjecture-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:linear -->[Definition 8.1 · pp. 37–38](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-abc-conjecture-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:assembly -->[Proposition 8.3 · pp. 39–40](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-abc-conjecture-December-11-2026/paper.pdf)<!-- /cite -->

### 2. 最小の行列を選んでも増分を抑えられる理由

平面に添字を配置したテンソルの幾何学的汎関数を $\mathcal H$ と書く。完全虚数体上のアデール比較は、局所汎関数の期待値と $\mathcal H$ の差の重み付き和を非負にし、各場所の各局所値と $\mathcal H$ の差を (9.1) の $\theta\log F_v$ で上から抑える。Proposition 9.3 はこの二条件をテンソル冪に適用する。各場所で $X=E_v+Y_v$ と有限通りに分け、$E_v$ の対数ノルム和が高さの一定割合だけ負で両項の正部分も制御されれば、$\mathcal H(X)\le\max_v\mathcal H(Y_v)+O(1)$ を得る。

移送を付けた差行列を順に加える。全増分がラベル数によらず抑えられるため、ある追加の前後 $U,U'$ で $m_*(\mathcal H(U')-\mathcal H(U))\le1$ となる。$U^{\otimes m}$ の一因子をそのラベルの第一行列付きテンソルに替え、全位置を一か所で記録したものを $X_m$ とする。第一行列を場所ごとの最小項と差に分ける。無限素点では (2.1) の最大成分ノルムを Euclid ノルム $F_v$ に替える。対数の増分は成分数の対数の半分以下なので、行列寸法の対数に比べて大きな $h_1$ で吸収できる。高さを十分離したので、先行項を $m-1$ 回使う費用を差し引いても指定点の最小項による減少が残る。差の全位置は $(U')^{\otimes m}$ から一つの線形写像で取り出せる。従って $m\le m_*$ では $\mathcal H(X_m)\le m\mathcal H(U)+L_c$ と、位置数に依存しない誤差で済む。

<!-- cite:global -->[&#91;OpenAI26d, Theorem A.1 (1)–(3), p. 6&#93;](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Adelic-comparison-for-tensors-and-Hodge-filtrations-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:adelic -->[Theorem 9.1 · pp. 41–42](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-abc-conjecture-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:choice -->[Proposition 9.3 · p. 44](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-abc-conjecture-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:single -->[Proposition 11.2, (11.5) · pp. 52–53](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-abc-conjecture-December-11-2026/paper.pdf)<!-- /cite -->

### 3. 復号で位置を検出し、直和の増分を得る

Proposition 9.4 は固定した有限個のテンソルの値を剰余体上で $o(1)$ まで近似する。非分岐で持ち上げの差が $p^{-1}$ 以下なので、局所汎関数の係数を十分大きく取ると $p$ の多項式個の成分を足しても誤差は消える。そこで $m=m_*$ とし、別の二点で試す位置を共有する。理想的な復号では指定位置と試す位置が一致する項だけが残る。標識をもう一点に複製して直和にすると、その費用を引いても幅 $w$ と二点間距離 $s_A$ の差 $e=w-s_A>0$ に由来する増分が残る。

少数の誤差は復号で消える。多数なら前述の共通核または小階数を使い、二方向の行列階数から値を抑える。試す位置 $j$ を固定し、指定位置 $k$ が $j$ と異なる全ての語から第 $j$ 因子を除くと、添字を振り直してちょうど $X_{m-1}$ が残る。従って (12.5) で不一致は一項にまとまり、一致した項を加えても $m^2$ 項が $2m$ 項に減る。(12.3)–(12.6) では $e\log m$ に由来する $85enB$ の余裕が、$B$ を大きくしても一成分あたり有界な上界と衝突する。これが Proposition 8.2 の矛盾である。

<!-- cite:residue -->[Proposition 9.4 · pp. 44–45](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-abc-conjecture-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:geometry -->[§10 · pp. 45–49](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-abc-conjecture-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:error -->[Lemma 12.1 · pp. 54–56](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-abc-conjecture-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:test -->[§12.2, (12.3)–(12.6) · pp. 56–57](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-abc-conjecture-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:exclude -->[Proposition 8.2 · p. 38](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-abc-conjecture-December-11-2026/paper.pdf)<!-- /cite -->

## 5. Theorem B の証明 — 動く方向と場所ごとの最小値

<!-- proof-target:4 -->証明対象：[Theorem B · p. 2](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-abc-conjecture-December-11-2026/paper.pdf)<!-- /proof-target -->

固定した $d,r$ に対し一様定数が存在しないと仮定する。必要なら $\eta$ を小さくして $0<\eta<1$ とし、誤差項の係数を無限に大きくした不等式に違反する点を取る。すると $H=h(P)\to\infty$、$h(F)+\delta_K=o(H)$、$N_K^{(1)}(F,P)\le(r-2-\eta)H$ となる。

![動く係数を小さな整数パラメータと単根で表し、同じ有限障害に帰着する。](diagrams/moving.ja.svg)

### 1. 分解体での重複を抑える

分解体 $L$ の相対次数は $r!$ 以下で、根の高さと Lemma 14.2 より $\delta_L=o(H)$。接触条件の付値は分岐指数倍されるので、上の素点すべてで同じ条件が成立する。正規化した重みの総和は分岐の分だけ減り、減少量は相対差積の評価より高々 $\delta_L-\delta_K$ である。分解後も反例列の不等式を保つ。

点を各無限素点で対数ノルム $H+o(H)$、座標の共通イデアルの重み $o(H)$ に整える。異なる線形因子の行列式は非零で高さ $o(H)$ なので、因子値を整元 $A_1,A_2,A_j=A_1+u_jA_2$ に直すと、各対の共通イデアルの重みは $o(H)$ である。素因数の和集合の重みを $R_0$ とすると $R_0\le N_K^{(1)}(F,P)+o(H)$ となる。

<!-- cite:change -->[Lemmas 14.1–14.2 · pp. 60–61](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-abc-conjecture-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:values -->[(14.3)–(14.6) · pp. 62–63](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-abc-conjecture-December-11-2026/paper.pdf)<!-- /cite -->

### 2. 動く係数を整数の自由変数に戻す

小さい代数的データの最小多項式の係数から、部分列の Zariski 閉包の関数体の超越基底 $z$ を選ぶ。残るデータは固定方程式の根 $y_a$ で、最高次係数と判別式の積 $B(z)$ を逆にすると有限エタールになる。$A_1/A_2$ の高さは $H+o(H)$ なので、この比と $z$ だけを変数とする任意の固定した非零多項式は部分列の十分先で消えない。この独立性により、有界次数の例外超曲面を避けるラベルを剰余標数の選択に先立って確保できる。

各単根を一意に持ち上げ、根の選択を通常の Taylor 係数に移す。根の単項式の固定基底を用いるため行列の縦横比は一様に抑えられる。各ラベルでの導関数の積を $D_i$、Taylor 次数を $J_0$ とすると、$D_i^{2J_0}$ で全方向の分母を払える。係数の対を取ると、自由な Witt 変数だけで全方向に共通な積と指定点での単位行列を得る。

<!-- cite:branch -->[Proposition 14.3 · pp. 63–64](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-abc-conjecture-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:labels -->[Lemma 14.4 · p. 65](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-abc-conjecture-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:roots -->[Lemmas 15.1–15.3 · pp. 66–69](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-abc-conjecture-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:eliminate -->[Proposition 15.4 · pp. 69–71](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-abc-conjecture-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:matrices -->[(16.1)–(16.3) · p. 72](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-abc-conjecture-December-11-2026/paper.pdf)<!-- /cite -->

### 3. 係数が二つ減る理由

$x_{jv}=\log|A_j|_v$、$m_v=\min_j x_{jv}$、$L'_j=\sum_{v\mid\infty}n_vx_{jv}$ とする。二つの線形因子は座標を小さい誤差で復元できるため、各無限素点で最小の一項を除く全項が $H+o(H)$ となる。従って $\sum_j L'_j=(r-1)H+\sum_{v\mid\infty}n_vm_v+o(H)$。イデアルの冪分解では、無限素点間のばらつきを最大指数 $E$ の因子に集め、微分後にもその局所的な大きさを使う。

$T$ で割った無限素点での上界から有限素点の減少量を引くと、主要項は

$$
\frac{H+\sum_{v\mid\infty}n_vm_v}{2}
-\frac{\sum_j L'_j-R_0}{2}
=\frac{R_0-(r-2)H}{2}+o(H).
$$

$\epsilon=\eta/(1000r)$、$E\ge4r/\epsilon$ とし、次に桁のパラメータ $k$、最後に初期高さを大きくすれば、誤差込みで $-\eta H/4$ 以下となる。選んだ有限列の体と $\mathbb Q(\sqrt{-1})$ の合成体で局所和は不変である。Theorem 2.1 の列の長さは体に依存しないので、$b_0=r$ で矛盾する。

<!-- cite:values -->[(14.3)–(14.6) · pp. 62–63](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-abc-conjecture-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:balance -->[(16.4)–(16.6) · pp. 73–74](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-abc-conjecture-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:obstruction -->[Theorem 2.1 · pp. 9–10](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-abc-conjecture-December-11-2026/paper.pdf)<!-- /cite -->

### 4. 固定数体の三項の場合

$a,b,c\in K^\times$、$a+b=c$ とする。$F=XY(X+Y)$、$P=[a:b]$ の接触は三つの付値がすべて等しくない素点で起こる。その重みの和を $\mathcal R_K$ とすれば、$h([a:b:c])$ と $h(P)$ の差は高々 $\log2$ である。$\eta=\varepsilon/(1+\varepsilon)$ として $h([a:b:c])\le(1+\varepsilon)\mathcal R_K+O_{K,\varepsilon}(1)$ を得る。原始正整数では左辺は $\log c$、$\mathcal R_{\mathbb Q}=\log R$ となる。

<!-- cite:moving -->[Theorem B · p. 2](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-abc-conjecture-December-11-2026/paper.pdf)<!-- /cite -->

## 6. Theorem C の証明 — 射影で増えた接触を差し引く

<!-- proof-target:5 -->証明対象：[Theorem C · p. 2](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-abc-conjecture-December-11-2026/paper.pdf)<!-- /proof-target -->

ここでは $H$ は Theorem C の方程式と標点の高さの和に $1$ を足した量に戻す。$2g-2+\#D\le0$ なら左辺は非正である。正の場合には、射影の分岐値を動く標点に含めることで次数を一様に抑える。

![分岐と余分な点の計数を分けて対数標準次数を得る。](diagrams/curves.ja.svg)

### 1. 直線の係数と曲線の係数を比較する

共通零点をもたない小さな係数の線形形式で次数 $N$ の射影 $\pi$ を取り、分岐値と $\pi(D)$ の和集合を $B$、その濃度を $r=\#B$、逆像の台を $T$、$U=T\setminus D$ とする。標数零の Riemann–Hurwitz により $\#T=Nr-(2g-2+2N)$。従って $r-2-\#U/N=(2g-2+\#D)/N$ であり $r\ge3$ となる。消去法により $B$ を表す平方因子のない形式と $T$ の各点の高さは $O(H)$ である。射影中心が曲線と交わらないことを表す恒等式から $h(\pi(P))=h(P)+O(H)$ も得る。

<!-- cite:projection -->[§17.1, (17.1) · pp. 74–75](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-abc-conjecture-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:heights -->[Lemma 17.1, (17.2) · pp. 75–76](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-abc-conjecture-December-11-2026/paper.pdf)<!-- /cite -->

### 2. 一つの形式で余分な点すべての接触を抑える

$P\notin T$ とする。$T$ の分解体 $M$ へ移るときの計数の損失は $O(H+\delta_K)$ である。重み $O(H)$ の悪い素点を除き、射影像の接触は $T$ のいずれかの点との接触に由来する。$D$ に由来する分は基礎体の計数以下である。$U$ が空なら残りはない。

$U\ne\varnothing$ なら $k=\lceil b\#U/N\rceil+N$ とし、関数体の冪基底から曲線上で独立な次数 $k$ の単項式を $b\#U$ 個より多く取る。各点で $b$ 次消滅を課しても非零な形式が残り、線形代数で高さは $O_b(H)$ となる。$P$ で零なら消去法で $h(P)=O_b(H)$。零でなければ各接触が少なくとも $b$ の重複度を寄与し、分母の損失を含め積公式を使うと $N_{U,M}^{(1)}(P)\le(k/b)h(P)+O_b(H)$ を得る。

<!-- cite:change -->[Lemmas 14.1–14.2 · pp. 60–61](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-abc-conjecture-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:extra -->[Lemma 17.2 · pp. 77–78](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-abc-conjecture-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:subtract -->[§17.4, (17.5) · p. 78](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-abc-conjecture-December-11-2026/paper.pdf)<!-- /cite -->

### 3. 二つの損失と特殊化

Theorem B で $\eta/2$ を許し、$b=\lceil2(N+1)/\eta\rceil$ とすれば $(N+1)/b\le\eta/2$ である。(17.5) を代入すると $h(P)$ の係数は少なくとも $(2g-2+\#D)/N-\eta$ となる。除いた $P\in U$ は高さ $O(H)$ で、誤差定数の依存性も保たれる。特に $g\ge2,D=\varnothing$ なら小さい $\eta$ を選んで $h(P)\ll H+\delta_K$ を得る。逆に直線で $D=V(F)$ とすれば、有限素点での Gauss の補題と無限素点での Mahler 測度の比較により、計数は一致し $\sum_{Q\in D}h(Q)=h(F)+O_r(1)$ となり、Theorem B を回収する。

<!-- cite:moving -->[Theorem B · p. 2](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-abc-conjecture-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:subtract -->[§17.4, (17.5) · p. 78](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-abc-conjecture-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:converse -->[§17.4 · pp. 78–79](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-abc-conjecture-December-11-2026/paper.pdf)<!-- /cite -->

## 7. どの論文が、どの段階を担うか

| 供給元 | 利用箇所 | 適用条件と役割 | 確認範囲 |
|---|---|---|---|
| <!-- cite:vojta -->[&#91;OpenAI26b, Theorem A, p. 2&#93;](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Vojtas-conjecture-and-strong-Bombieri-Lang-December-11-2026/paper.pdf)<!-- /cite --> | [三標点直線](#proof-1-step-1) <!-- cite:line -->[§13.2 · p. 59](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-abc-conjecture-December-11-2026/paper.pdf)<!-- /cite --> | 次数一、正規交差、豊富な束、有理許容誤差で有限例外と定数を計算する。 | 主張と特殊化を照合。 |
| <!-- cite:numerical -->[&#91;OpenAI26b, Theorem A.1, p. 96&#93;](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Vojtas-conjecture-and-strong-Bombieri-Lang-December-11-2026/paper.pdf)<!-- /cite --> | [明示閾値](#proof-1-step-2) <!-- cite:line -->[§13.2 · p. 59](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-abc-conjecture-December-11-2026/paper.pdf)<!-- /cite --> | 原始正整数の和と実数の増分から最大値の形の上界を得る。 | 主張と三方向の次元評価を照合。 |
| <!-- cite:global -->[&#91;OpenAI26d, Theorem A.1 (1)–(3), p. 6&#93;](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Adelic-comparison-for-tensors-and-Hodge-filtrations-December-11-2026/paper.pdf)<!-- /cite --> | [局所選択](#proof-3-step-2) <!-- cite:adelic -->[Theorem 9.1 · pp. 41–42](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-abc-conjecture-December-11-2026/paper.pdf)<!-- /cite --> | 完全虚数体で同じ大域汎関数を使い、局所選択と剰余体での近似を可能にする。 | (1)–(3) と本稿の定式化を照合。 |
| <!-- cite:convex -->[&#91;OpenAI26g, Lemma 3.2, Proposition 3.3, p. 14&#93;](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Euclidean-geometry-in-the-asymptotic-spectrum-of-tensors-November-24-2026/paper.pdf)<!-- /cite --> <!-- cite:copy -->[&#91;OpenAI26g, Proposition 5.2, p. 23&#93;](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Euclidean-geometry-in-the-asymptotic-spectrum-of-tensors-November-24-2026/paper.pdf)<!-- /cite --> <!-- cite:width -->[&#91;OpenAI26g, Theorem 5.3, pp. 25, 27&#93;](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Euclidean-geometry-in-the-asymptotic-spectrum-of-tensors-November-24-2026/paper.pdf)<!-- /cite --> | [位置の検出](#proof-3-step-3) <!-- cite:geometry -->[§10 · pp. 45–49](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-abc-conjecture-December-11-2026/paper.pdf)<!-- /cite --> | 配置の凸性と複製の先行手法。有限素点にも使える複製評価を本稿で導く。 | 手法の適応と直接入力を区別。 |

逆向きには、別稿の数値評価が本稿の Lemma 3.2 の次元計数を使い、同稿のテンソル比較は Propositions 9.3–9.4 を使う。これらは本稿の Theorem A の結論を前提にしない。

<!-- cite:count -->[Lemma 3.2, (3.2) · pp. 13–14](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-abc-conjecture-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:three -->[&#91;OpenAI26b, Appendix A, p. 97&#93;](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Vojtas-conjecture-and-strong-Bombieri-Lang-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:choice -->[Proposition 9.3 · p. 44](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-abc-conjecture-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:residue -->[Proposition 9.4 · pp. 44–45](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-abc-conjecture-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:reverse -->[&#91;OpenAI26b, §§5.3–5.4, pp. 30–31&#93;](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Vojtas-conjecture-and-strong-Bombieri-Lang-December-11-2026/paper.pdf)<!-- /cite -->

## 8. 原典を読む入口と確認範囲

<!-- reading-list -->
- [§13.2 · p. 59](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-abc-conjecture-December-11-2026/paper.pdf) — 一般の有効定理と三標点直線の明示式を区別する。
- [§13.2 · p. 60](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-abc-conjecture-December-11-2026/paper.pdf) — 最良値の探索で指数を半分にする理由を追う。
- [Lemma 3.2, (3.2) · pp. 13–14](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-abc-conjecture-December-11-2026/paper.pdf) — 三方向に同時消滅を課す余地を確かめる。
- [§§4.2–4.3 · pp. 18–20](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-abc-conjecture-December-11-2026/paper.pdf) — 最小の加数が局所評価の差から消える箇所を読む。
- [Definition 8.1 · pp. 37–38](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-abc-conjecture-December-11-2026/paper.pdf) — ジェットから復号と二種類の誤差へ移る。
- [§12.2, (12.3)–(12.6) · pp. 56–57](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-abc-conjecture-December-11-2026/paper.pdf) — 標識位置の検出による増分と誤差を比較する。
- [§13.1 · p. 58](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-abc-conjecture-December-11-2026/paper.pdf) — 高さの間隔から例外区間数へ戻る。
- [(16.4)–(16.6) · pp. 73–74](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-abc-conjecture-December-11-2026/paper.pdf) — 無限素点ごとの最小値と係数の由来を読む。
- [§17.4, (17.5) · p. 78](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-abc-conjecture-December-11-2026/paper.pdf) — 射影で加わった点の寄与を差し引く。
<!-- /reading-list -->

2026年12月11日版で主張、上記の証明箇所、外部入力の記述と使い方を照合した。分極・補間の構成の全計算、定数の全追跡、外部定理の全証明は独立検証していない。

[公式の Lean 概要](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/lean/docs/383.md) と [整数版の比較用宣言](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/lean/ComparatorChallenges/EffectiveABC.lean#L18-L103) では別の打切り式を使う。有理増分について比を最大化する順序付き三つ組をすべて列挙し、最良値の冪と二進近似を求める原始再帰的な手続きを掲げる。[高次版の宣言](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/lean/ComparatorChallenges/SharpHigherABC.lean#L50-L63) の $n=2,E=F$ は固定数体の三項の場合と重なる。これらの宣言から Theorems B, C の一般形や D の区間数までの形式化を推論していない。Lean の再実行は行っていない。

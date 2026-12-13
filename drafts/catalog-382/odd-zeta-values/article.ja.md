# Algebraic independence of odd zeta values

**経路の比較トーサー上で周期写像の単射性を示す**

Brown の動機的多重ゼータ値の基底を数値に移すには、周期写像が異なる重みの間にも新たな関係を作らないことが必要である。原稿は有限個の語を一つの比較トーサーで扱い、その複素点全体を $2$ 進モノドロミーから得られる軌道と同定する。

## 1. 主要結果

### Theorem 1.1 — 奇数ゼータ値と円周率

$\pi,\zeta(3),\zeta(5),\zeta(7),\ldots$ は $k=\overline{\mathbb Q}$ 上代数的独立である。

<!-- cite:odd -->[Theorem 1.1 · p. 1](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Algebraic-independence-of-odd-zeta-values-December-11-2026/paper.pdf)<!-- /cite -->

### Theorem 1.2 — Hoffman 基底

正整数列 $u=(n_1,\ldots,n_r)$ で $n_r\ge2$ のとき、重みを $w=\sum_i n_i$ とし、

$$
\zeta(u)=\sum_{0<m_1<\cdots<m_r}m_1^{-n_1}\cdots m_r^{-n_r}
$$

とする。空語の重みは $0$、値は $1$ とする。$E=\mathbb Q$ または $k$ について、$(\zeta(u))_{u\in\{2,3\}^*}$ は多重ゼータ値が生成する $E$ 代数の $E$ ベクトル空間としての基底をなす。各重み $w$ の部分族は、その重みの全多重ゼータ値の $E$ 線形包の基底となる。従って数値の代数は重みで次数付けられ、その次元 $d_w$ は $\sum_{w\ge0}d_wt^w=(1-t^2-t^3)^{-1}$ を満たす。

<!-- cite:hoff -->[Theorem 1.2 · p. 1](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Algebraic-independence-of-odd-zeta-values-December-11-2026/paper.pdf)<!-- /cite -->

<!-- cite:dimension -->[(1.1) · p. 2](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Algebraic-independence-of-odd-zeta-values-December-11-2026/paper.pdf)<!-- /cite -->

## 図の矢印に付した引用

<!-- reference-guide -->
略号のない定理・補題・節・式番号は本原稿 [Algebraic independence of odd zeta values](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Algebraic-independence-of-odd-zeta-values-December-11-2026/paper.pdf) を指します。外部入力には次の略号を使います。

- [OpenAI26c](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Monodromy-and-algebraic-relations-among-periods-December-11-2026/paper.pdf) OpenAI — *Monodromy and algebraic relations among periods*：逆比較行列の軌道上での多項式関係。2026-12-09。
- [Br12](https://annals.math.princeton.edu/wp-content/uploads/annals-v175-n2-p10-p.pdf) Francis Brown — *Mixed Tate motives over ℤ*：動機的 Hoffman 基底と shuffle 代数への埋込み。Ann. of Math. 175 (2012), 949–976。
- [Br14](https://arxiv.org/pdf/1407.5165v1) Francis Brown — *Motivic periods and ℙ¹ ∖ {0, 1, ∞}*：動機的周期としての基底と添字の規約。arXiv:1407.5165v1 (2014-07-19)。
- [DG05](https://arxiv.org/pdf/math/0302267v2) Pierre Deligne, Alexander B. Goncharov — *Groupes fondamentaux motiviques de Tate mixte*：接基点の経路、拡大と冪単根基の可換化。arXiv:math/0302267v2 (2003-02-27)。
- [DM22](https://www.jmilne.org/math/xnotes/tc2022.pdf) Pierre Deligne, James S. Milne — *Tannakian Categories*：テンソル圏の表現と比較トーサー。Corrected text (2022-02-11)。
- [CD16](https://arxiv.org/pdf/1305.5361v4) Denis-Charles Cisinski, Frédéric Déglise — *Étale motives*：有限係数の剛性と体上の比較。arXiv:1305.5361v4 (2014-12-05)。
- [AGV73](https://www.cmls.polytechnique.fr/perso/laszlo/sga4/SGA4-3/sga43.pdf) M. Artin, A. Grothendieck, J.-L. Verdier (eds.) — *Théorie des topos et cohomologie étale des schémas (SGA 4)*：有限係数での Betti 比較。Exposé XVI, M. Artin, electronic reset, header pagination。
- [Vo11](https://annals.math.princeton.edu/wp-content/uploads/annals-v174-n1-p11-p.pdf) Vladimir Voevodsky — *On motivic cohomology with ℤ/ℓ-coefficients*：法が素数冪の場合を含む動機的コホモロジーの比較。Ann. of Math. 174 (2011), 401–438。
- [FS02](https://www.numdam.org/item/ASENS_2002_4_35_6_773_0.pdf) Eric M. Friedlander, Andrei Suslin — *The spectral sequence relating algebraic K-theory to motivic cohomology*：動機的コホモロジーから K 群へのスペクトル系列。Ann. Sci. École Norm. Sup. 35 (2002), 773–875。
- [Bor74](https://www.numdam.org/item/ASENS_1974_4_7_2_235_0.pdf) Armand Borel — *Stable real cohomology of arithmetic groups*：整数環の K 群の階数。Ann. Sci. École Norm. Sup. 7 (1974), 235–272。
- [Ay14](https://www.numdam.org/item/ASENS_2014__47_1_1_0.pdf) Joseph Ayoub — *La réalisation étale et les opérations de Grothendieck*：実素点のない数体のコホモロジー次元。Ann. Sci. École Norm. Sup. 47 (2014), 1–145。
- [Wei13](https://sites.math.rutgers.edu/~weibel/Kbook/Kbook.pdf) Charles A. Weibel — *The K-book, an introduction to algebraic K-theory*：Quillen の有限生成・局所化・有限体の計算の照合先。Author’s PDF (2013-08-29)。

各引用に結果番号とページを付します。誌面番号とPDF内の位置が異なる場合は両方を示します。GitHubの閲覧リンクではページ位置への自動移動を前提としません。
<!-- /reference-guide -->

## 2. Theorem 1.1 の証明 — 動機的な独立性を数値に移す

<!-- proof-target:1 -->証明対象：[Theorem 1.1 · p. 1](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Algebraic-independence-of-odd-zeta-values-December-11-2026/paper.pdf)<!-- /proof-target -->

**証明の道筋。** $N\ge1$ とし、$Y=\mathbb P^1\setminus\{0,1,\infty\}$ の接基点間の経路トーサーから

$$
M_N=W_{2N}\mathcal O(\Pi(-1_1,+1_0)),\qquad V_N=M_N\oplus\mathbb Q(1)
$$

をとる。$V_N$ が生成するテンソル圏 $\mathcal C_N$ の Betti 群を $H_N$、Betti から de Rham への比較トーサーを $T_N$、比較点を $P_N$ とする。[Proposition 5.1](#proof-2) が与える評価の単射性を通じて、動機的な関係だけが数値にも残る。

![有限個の動機的周期から奇数値の代数的独立性へ](diagrams/odd.ja.svg)

### 1. 逆比較行列の係数を使う

$\alpha=dt/(1-t)$、$\beta=dt/t$ とし、$\gamma$ は単位区間の経路での Betti 評価とする。長さ $w\le N$ の語は動機的重み $2w$ に入る。比較の向きに注意すると動機的多重ゼータ値 $\zeta^{\mathfrak m}(u)$ は $A\mapsto\langle\gamma,A^{-1}v\rangle$ の引戻しである。左から積分変数を増加させる規約では $\alpha$ を付けると新しい添字が増え、$\beta$ を付けると最後の添字の冪が一つ増える。$n_r\ge2$ が終点での収束を保証する。

<!-- cite:words -->[§2.2, (2.1) · p. 5](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Algebraic-independence-of-odd-zeta-values-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:dgword -->[&#91;DG05, §§5.3, 5.8, Proposition 5.17, 誌面 pp. 51, 54, 60 / PDF pp. 53, 56, 62&#93;](https://arxiv.org/pdf/math/0302267v2#page=53)<!-- /cite --> <!-- cite:bword -->[&#91;Br14, Definitions 2.3, 2.3.1, p. 10&#93;](https://arxiv.org/pdf/1407.5165v1#page=10)<!-- /cite -->

### 2. 関係ごとに重みの上限を選ぶ

Brown の動機的代数を $\mathcal H$ とする。$\mathrm{MT}(\mathbb Z)$ の比較トーサーから $T_N$ への制限は、部分圏が充満で部分対象に閉じているため忠実平坦である。$k\otimes_{\mathbb Q}\mathcal H$ の各元は有限個の添字しか使わない。すべての重みを覆う $N$ を選べば、その元はある $f\in k[T_N]$ の引戻しである。周期が零なら $f(P_N)=0$ なので $f=0$ である。生成元の像から全射性も従い、$E=\mathbb Q,k$ の双方で

$$
\mathrm{per}\colon E\otimes_{\mathbb Q}\mathcal H\xrightarrow{\sim} E[\mathrm{MZV}]
$$

となる。

<!-- cite:flat -->[&#91;DM22, Proposition 2.21, p. 26&#93;](https://www.jmilne.org/math/xnotes/tc2022.pdf#page=26)<!-- /cite --> <!-- cite:eval -->[Proposition 5.1 · p. 13](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Algebraic-independence-of-odd-zeta-values-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:period -->[Corollary 5.2, (5.1) · pp. 13–14](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Algebraic-independence-of-odd-zeta-values-December-11-2026/paper.pdf)<!-- /cite -->

### 3. shuffle 展開の台を分ける

Brown の埋込みで $\zeta^{\mathfrak m}(2)$ は多項式変数 $f_2$ に、$\zeta^{\mathfrak m}(i)$ は奇数 $i\ge3$ に対する文字 $f_i$ に移るよう正規化できる。各文字を $b_i$ 個含む積の展開では、その重複度の全語が係数 $\prod_i b_i!$ で現れる。重複度が違えば台が異なり交わらないので、$k$ 上でも独立である。従って $\zeta(2)$ は奇数値が $k$ 上生成する体上超越的である。$\pi^2=6\zeta(2)$ より $\pi$ もこの体上超越的となる。

<!-- cite:bletters -->[&#91;Br12, (2.15), (2.21)–(2.22), Lemma 3.2, (3.6), 誌面 pp. 955, 957, 959 / PDF pp. 7, 9, 11&#93;](https://annals.math.princeton.edu/wp-content/uploads/annals-v175-n2-p10-p.pdf#page=7)<!-- /cite --> <!-- cite:shuffle -->[§5.2, Theorem 1.1 · p. 14](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Algebraic-independence-of-odd-zeta-values-December-11-2026/paper.pdf)<!-- /cite -->

## 3. Proposition 5.1 の証明 — 比較点の軌道をトーサー全体に広げる

<!-- proof-target:2 -->証明対象：[Proposition 5.1 · p. 13](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Algebraic-independence-of-odd-zeta-values-December-11-2026/paper.pdf)<!-- /proof-target -->

<!-- statement:proposition-5-1 -->

### Proposition 5.1 — 比較点での評価

すべての $N\ge1$ に対し、$f\mapsto f(P_N)$ は $k[T_N]$ から $\mathbb C$ への単射である。

<!-- cite:eval -->[Proposition 5.1 · p. 13](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Algebraic-independence-of-odd-zeta-values-December-11-2026/paper.pdf)<!-- /cite -->

<!-- /statement -->

![接基点の経路を滑らかなアフィン多様体で表示して軌道を求める](diagrams/evaluation.ja.svg)

### 1. 局所モノドロミーと巻き数を分ける

$x=1/2$ から接基点 $y$ への経路に沿って局所モノドロミーを $x$ に引き戻す。完備自由 Lie 代数では生成元の中心化代数はその張る直線であり、この操作で失うのは局所的な巻き数だけである。有限段階では最高次数全体が中心になるので、先に極限でこの記述を得る。$x$ のループは $x$ から $-1$ への経路二本から作れる。残る巻き数は $u=t,1-t$ による比 $du(y)/u(x)=2$ の Kummer トーサー、すなわち $\mathbb G_m$ の $1$ から $2$ への経路で回収する。二つの接基点への経路を合成し、必要な有限個の関数を持ち上げれば、有限個の通常の経路と Tate 直線のテンソル構成の部分商で足りる。

<!-- cite:dgpath -->[&#91;DG05, Theorem 4.4, Lemmas 4.5, 4.9, 誌面 pp. 42–45 / PDF pp. 44–47&#93;](https://arxiv.org/pdf/math/0302267v2#page=44)<!-- /cite --> <!-- cite:ends -->[§3.1 · pp. 6–7](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Algebraic-independence-of-odd-zeta-values-December-11-2026/paper.pdf)<!-- /cite -->

### 2. 交差する境界を通常のコホモロジーに移す

$Y=\mathbb A^1\setminus\Sigma$、$\Sigma=\{0,1\}$ または $\{0\}$ とし、異なる通常の端点 $o,r$ をとる。$j\ge1$ とし、$o,t_1,\ldots,t_j,r$ の隣接差 $f_i$ の零点の和を $D_j\subset Y^j$ とする。$s+1$ 個の等式を除くと交わりは $Y^s$ である。面の交わりの交代複体を $[j]$ だけずらし、同じ $s$ の項を足して正規化 bar 複体へ射影する。退化を取り除いた次数でフィルターを入れると、各次数で最後の頂点を付け加えるホモトピーと帰納法により一つの正規化項だけが残る。この擬同型が長さ $j$ 以下の経路関数を $H^j(Y^j,D_j)$ と同定する。比較は拡大の情報を保つため、全複体をとる前の図式上で行う。

$Z$ を $Y^j$ 上の $b=j+1$ 個の式 $u_iv_i=f_i$ で定める。共通零点で該当する $df_i$ は独立なので $Z$ は滑らかである。$(u_i,v_i)$ を $(1,f_i)$ に置く写像を $e_i$ とし、$\epsilon=\prod_i(1-e_i^*)$ とする。境界の上では $u_iv_i=0$ の因子を縮められるので $\epsilon$ がそのコホモロジーを消す。相対複体はすべての $u_i\ne0$ の開集合へ制限してよい。実際、境界の近くで消える $f_i$ を座標にとり、$f_i$ を零へ縮めると制限の両側の相対直像の茎が消える。残った対は $(Y^j,D_j)\times\mathbb G_m^b$ であり、$\epsilon$ は各因子の $H^1$ だけを残す。

<!-- cite:dgpair -->[&#91;DG05, Proposition 3.4, 誌面 p. 28 / PDF p. 30&#93;](https://arxiv.org/pdf/math/0302267v2#page=30)<!-- /cite --> <!-- cite:compat -->[Lemma 3.1 · p. 7](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Algebraic-independence-of-odd-zeta-values-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:pair -->[Proposition 3.2 · pp. 8–9](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Algebraic-independence-of-odd-zeta-values-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:susp -->[Lemma 3.3 · pp. 9–10](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Algebraic-independence-of-odd-zeta-values-December-11-2026/paper.pdf)<!-- /cite -->

### 3. 逆行列から右作用に戻す

経路対象の行列式は Tate 型なので双対も外冪と Tate 捻りで作れる。部分商には飽和格子を使い、法 $2^a$ でも完全性を保つ。全データの定義体を含む $F_0=\mathbb Q(i)$ の有限拡大をとる。一点上では水平性は自動であり、[Proposition 4.2](#proof-3) によって算術像の閉包の単位成分は $H_{N,\mathbb Q_2}$ である。従って軌道定理の有理群は $\mathbb Q_2$ への係数拡大後の一致から $H_N$ となる。

$T_N$ は同型写像の空間で閉じている。$f(P_N)=0$ なら、十分大きな $m$ に対し逆トーサー上の $(\det A)^m f(A^{-1})$ はある多項式 $F(A)$ の制限である。軌道定理より $F(hP_N^{-1})=0$、従って $f(P_Nh^{-1})=0$ となる。これらの点は右トーサーの複素点を尽くし、標数零で群は滑らかだから $f=0$ である。

<!-- cite:dm -->[&#91;DM22, Theorems 2.11, 3.2, pp. 21, 31&#93;](https://www.jmilne.org/math/xnotes/tc2022.pdf#page=21)<!-- /cite --> <!-- cite:torsor -->[§2.1 · pp. 4–5](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Algebraic-independence-of-odd-zeta-values-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:present -->[§3.4 · p. 10](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Algebraic-independence-of-odd-zeta-values-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:system -->[&#91;OpenAI26c, §§5.3, 8.1, pp. 33, 42–43&#93;](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Monodromy-and-algebraic-relations-among-periods-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:dense -->[Proposition 4.2 · pp. 12–13](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Algebraic-independence-of-odd-zeta-values-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:orbit -->[&#91;OpenAI26c, Theorem 7.3, p. 41&#93;](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Monodromy-and-algebraic-relations-among-periods-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:eval -->[Proposition 5.1 · p. 13](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Algebraic-independence-of-odd-zeta-values-December-11-2026/paper.pdf)<!-- /cite -->

## 4. Proposition 4.2 の証明 — 拡大類から算術像を復元する

<!-- proof-target:3 -->証明対象：[Proposition 4.2 · pp. 12–13](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Algebraic-independence-of-odd-zeta-values-December-11-2026/paper.pdf)<!-- /proof-target -->

<!-- statement:proposition-4-2 -->

### Proposition 4.2 — 有限拡大後の稠密性

$N\ge1$、$F_0=\mathbb Q(i)$ とする。Betti–エタール比較の下、$\omega_B(V_N)\otimes\mathbb Q_2$ 上の $\operatorname{Gal}(k/F_0)$ の像は $H_{N,\mathbb Q_2}$ で Zariski 稠密であり、$F_0$ の任意の有限拡大に制限しても稠密である。

<!-- cite:dense -->[Proposition 4.2 · pp. 12–13](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Algebraic-independence-of-odd-zeta-values-December-11-2026/paper.pdf)<!-- /cite -->

<!-- /statement -->

![Tate 拡大の法 2 の冪での検出から算術像の稠密性へ](diagrams/density.ja.svg)

### 1. 不分岐性を使う対象を限定する

補助経路は $\mathbb Z$ 上不分岐とは限らないが、$V_N$ は $\mathrm{MT}(\mathbb Z)$ に属する。$H_N$ の $\mathbb Q(1)$ への作用は、非零の冪の重みが零でないので $\mathbb G_m$ への全射を与える。核 $U$ は各重み商に自明に作用する連結冪単群である。Levi トーラスで拡大を分裂させ、$1$ の不変な持ち上げを $e$ とすると、$u\mapsto u(e)-e$ が図の同型を与える。$\mathcal C_N$ は充満なので、その拡大類は $\mathrm{MT}(\mathbb Z)$ でも検出できる。従って $U^{\rm ab}$ に現れるのは $n\ge3$ の奇数指標だけである。

<!-- cite:dgword -->[&#91;DG05, §§5.3, 5.8, Proposition 5.17, 誌面 pp. 51, 54, 60 / PDF pp. 53, 56, 62&#93;](https://arxiv.org/pdf/math/0302267v2#page=53)<!-- /cite --> <!-- cite:bext -->[&#91;Br12, §2.5, 誌面 p. 956 / PDF p. 8&#93;](https://annals.math.princeton.edu/wp-content/uploads/annals-v175-n2-p10-p.pdf#page=8)<!-- /cite --> <!-- cite:dgext -->[&#91;DG05, §1.6, (2.16.1), (A.13.1), 誌面 pp. 9, 21, 80 / PDF pp. 11, 23, 82&#93;](https://arxiv.org/pdf/math/0302267v2#page=11)<!-- /cite --> <!-- cite:ext -->[(4.1) · p. 11](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Algebraic-independence-of-odd-zeta-values-December-11-2026/paper.pdf)<!-- /cite -->

### 2. 有限係数の単射から係数体を拡大する

$B_q^j=H^j_{\rm mot}(F_0,\mathbb Z(q))$ とおく。$n\ge2$ に対し、$F_0$ への制限後にノルムをとれば次数倍だから、有理独立な拡大類は分母を払って $B_n^1$ の有理独立な元 $c_i$ で表せる。係数完全列と次数 $1\le n$ の有限係数比較が図の単射を与える。Lemma 3.1 は整係数コサイクルの法 $2^a$ での像をこの単射の像と同定する。従って実現の $\mathbb Q_2$ 線形結合が余境界なら、係数と余境界を与える元の分母を同時に払うと、同じ関係が各 $B_n^1/2^a B_n^1$ で成り立つ。

ここで有限生成性を要する。$E_2^{a,b}=B_{-b}^{a-b}\Rightarrow K_{-a-b}(F_0)$ において、$(1-n,-n)$ に出入りする微分の相手は動機的次数 $2r,2-2r$（$r\ge2$）にある。有理係数では Borel の計算と Adams 分解で次数 $0,1$ しか残らない。$p$ 捩れは一つ前の次数の法 $p$ の群の商であり、ここで必要な $j\ge4$ または $j<0$ について、$j\le q$ なら $j-1\ge3$ または $j-1<0$ なので、有限係数比較と $\operatorname{cd}_p F_0=2$ で消える。$F_0$ に実素点がないため $p=2$ も含む。捻りを超える次数はサイクルの次元から消える。従って $B_n^1$ は $K_{2n-1}(F_0)$ の部分商である。局所化で現れる有限体の正偶数次の $K$ 群は零であり、整数環の有限生成性が使える。よって逆極限は $B_n^1\otimes\mathbb Z_2$ であり、$c_i$ の独立性から実現の関係も自明となる。

<!-- cite:compat -->[Lemma 3.1 · p. 7](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Algebraic-independence-of-odd-zeta-values-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:cocycle -->[Appendix A.4 · p. 17](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Algebraic-independence-of-odd-zeta-values-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:inject -->[Lemma 4.1, (4.2) · pp. 11–12](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Algebraic-independence-of-odd-zeta-values-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:fg -->[§4.2 · p. 12](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Algebraic-independence-of-odd-zeta-values-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:norm -->[&#91;Vo11, Theorems 6.16–6.17, 誌面 pp. 436–437 / PDF pp. 36–37&#93;](https://annals.math.princeton.edu/wp-content/uploads/annals-v174-n1-p11-p.pdf#page=36)<!-- /cite --> <!-- cite:ss -->[&#91;FS02, Theorem 13.6, (13.6.1), 誌面 pp. 834–835 / PDF pp. 62–63&#93;](https://www.numdam.org/item/ASENS_2002_4_35_6_773_0.pdf#page=62)<!-- /cite --> <!-- cite:borel -->[&#91;Bor74, Proposition 12.2, 誌面 p. 271 / PDF p. 38&#93;](https://www.numdam.org/item/ASENS_1974_4_7_2_235_0.pdf#page=38)<!-- /cite --> <!-- cite:cd -->[&#91;Ay14, Remark 3.13, 誌面 p. 29 / PDF p. 30&#93;](https://www.numdam.org/item/ASENS_2014__47_1_1_0.pdf#page=30)<!-- /cite --> <!-- cite:quillen -->[&#91;Wei13, IV, Corollary 1.13, Theorem 6.9, V (6.6), 誌面 pp. 269, 325, 409 / PDF pp. 277, 333, 417&#93;](https://sites.math.rutgers.edu/~weibel/Kbook/Kbook.pdf#page=277)<!-- /cite -->

### 3. 真の閉部分群なら拡大が分裂する

ガロア像の Zariski 閉包 $D$ は円分指標によりトーラスに全射する。$D\cap U_{\mathbb Q_2}$ の可換化への像が真なら、それを消す非零のトーラス同変線形形式がある。対応する拡大は $D$ 上トーラスを経由するため分裂し、前段の単射性に反する。可換化への全射は Lie 代数の降中心列に沿って括弧積をとると $U_{\mathbb Q_2}$ 全体を与える。従って $D=H_{N,\mathbb Q_2}$ であり、連結性により有限指数の部分群でも同じ結論を得る。

<!-- cite:ext -->[(4.1) · p. 11](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Algebraic-independence-of-odd-zeta-values-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:inject -->[Lemma 4.1, (4.2) · pp. 11–12](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Algebraic-independence-of-odd-zeta-values-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:dense -->[Proposition 4.2 · pp. 12–13](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Algebraic-independence-of-odd-zeta-values-December-11-2026/paper.pdf)<!-- /cite -->

## 5. Theorem 1.2 の証明 — 重みごとの基底と次元を求める

<!-- proof-target:4 -->証明対象：[Theorem 1.2 · p. 1](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Algebraic-independence-of-odd-zeta-values-December-11-2026/paper.pdf)<!-- /proof-target -->

![動機的 Hoffman 基底の移送と語の計数](diagrams/hoffman.ja.svg)

### 1. 基底の移送と重み成分の同定

Brown の斉次基底を $E$ に係数拡大し、[周期同型](#proof-1-step-2) を適用する。異なる重みを混ぜた線形関係も動機的代数に戻るため、基底全体の独立性が従う。任意の重み $w$ の多重ゼータ値には同じ重みの動機的持ち上げがある。従って斉次成分の像はその重みの値の線形包に一致し、積は重みを加える。

<!-- cite:brown -->[&#91;Br12, Theorem 1.1, 誌面 p. 950 / PDF p. 2&#93;](https://annals.math.princeton.edu/wp-content/uploads/annals-v175-n2-p10-p.pdf#page=2)<!-- /cite --> <!-- cite:bperiod -->[&#91;Br14, (1.5), Theorem 1.5, pp. 4–5&#93;](https://arxiv.org/pdf/1407.5165v1#page=4)<!-- /cite --> <!-- cite:period -->[Corollary 5.2, (5.1) · pp. 13–14](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Algebraic-independence-of-odd-zeta-values-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:basis -->[§5.2, Theorem 1.2 · p. 14](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Algebraic-independence-of-odd-zeta-values-December-11-2026/paper.pdf)<!-- /cite -->

### 2. 空語と末尾の文字を数える

$d_0=1$、$w<0$ で $d_w=0$ とおく。重み $w>0$ の語から末尾の $2$ または $3$ を除けば $d_w=d_{w-2}+d_{w-3}$ となる。従って $D(t)=\sum_{w\ge0}d_wt^w$ は図の式を満たす。

<!-- cite:dimension -->[(1.1) · p. 2](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Algebraic-independence-of-odd-zeta-values-December-11-2026/paper.pdf)<!-- /cite -->

## 6. どの論文が、どの段階を担うか

| 供給元と結果 | 利用箇所 | 使用内容・必要な仮定 | 確認範囲 |
|---|---|---|---|
| <!-- cite:orbit -->[&#91;OpenAI26c, Theorem 7.3, p. 41&#93;](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Monodromy-and-algebraic-relations-among-periods-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:system -->[&#91;OpenAI26c, §§5.3, 8.1, pp. 33, 42–43&#93;](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Monodromy-and-algebraic-relations-among-periods-December-11-2026/paper.pdf)<!-- /cite --> | <!-- cite:eval -->[Proposition 5.1 · p. 13](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Algebraic-independence-of-odd-zeta-values-December-11-2026/paper.pdf)<!-- /cite --> [§3 · 3](#proof-2-step-3) | 一点上の適合する表示。有限拡大後も閉包の単位成分は所定の群。 | 記述・適用 |
| <!-- cite:dm -->[&#91;DM22, Theorems 2.11, 3.2, pp. 21, 31&#93;](https://www.jmilne.org/math/xnotes/tc2022.pdf#page=21)<!-- /cite --> <!-- cite:flat -->[&#91;DM22, Proposition 2.21, p. 26&#93;](https://www.jmilne.org/math/xnotes/tc2022.pdf#page=26)<!-- /cite --> | <!-- cite:torsor -->[§2.1 · pp. 4–5](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Algebraic-independence-of-odd-zeta-values-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:period -->[Corollary 5.2, (5.1) · pp. 13–14](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Algebraic-independence-of-odd-zeta-values-December-11-2026/paper.pdf)<!-- /cite --> [§2 · 2](#proof-1-step-2) | テンソル生成元への制限、充満で部分対象に閉じた部分圏への制限。 | 記述・適用 |
| <!-- cite:dgword -->[&#91;DG05, §§5.3, 5.8, Proposition 5.17, 誌面 pp. 51, 54, 60 / PDF pp. 53, 56, 62&#93;](https://arxiv.org/pdf/math/0302267v2#page=53)<!-- /cite --> <!-- cite:bword -->[&#91;Br14, Definitions 2.3, 2.3.1, p. 10&#93;](https://arxiv.org/pdf/1407.5165v1#page=10)<!-- /cite --> | <!-- cite:words -->[§2.2, (2.1) · p. 5](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Algebraic-independence-of-odd-zeta-values-December-11-2026/paper.pdf)<!-- /cite --> [§2 · 1](#proof-1-step-1) | 接基点の経路、語と積分方向の規約。 | 記述・適用 |
| <!-- cite:bletters -->[&#91;Br12, (2.15), (2.21)–(2.22), Lemma 3.2, (3.6), 誌面 pp. 955, 957, 959 / PDF pp. 7, 9, 11&#93;](https://annals.math.princeton.edu/wp-content/uploads/annals-v175-n2-p10-p.pdf#page=7)<!-- /cite --> | <!-- cite:shuffle -->[§5.2, Theorem 1.1 · p. 14](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Algebraic-independence-of-odd-zeta-values-December-11-2026/paper.pdf)<!-- /cite --> [§2 · 3](#proof-1-step-3) | 奇数文字の正規化と独立な多項式変数。 | 記述・適用 |
| <!-- cite:brown -->[&#91;Br12, Theorem 1.1, 誌面 p. 950 / PDF p. 2&#93;](https://annals.math.princeton.edu/wp-content/uploads/annals-v175-n2-p10-p.pdf#page=2)<!-- /cite --> <!-- cite:bperiod -->[&#91;Br14, (1.5), Theorem 1.5, pp. 4–5&#93;](https://arxiv.org/pdf/1407.5165v1#page=4)<!-- /cite --> | <!-- cite:basis -->[§5.2, Theorem 1.2 · p. 14](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Algebraic-independence-of-odd-zeta-values-December-11-2026/paper.pdf)<!-- /cite --> [§5 · 1](#proof-4-step-1) | 動機的な斉次基底を両体に移す。 | 記述・適用 |
| <!-- cite:dgpath -->[&#91;DG05, Theorem 4.4, Lemmas 4.5, 4.9, 誌面 pp. 42–45 / PDF pp. 44–47&#93;](https://arxiv.org/pdf/math/0302267v2#page=44)<!-- /cite --> <!-- cite:dgpair -->[&#91;DG05, Proposition 3.4, 誌面 p. 28 / PDF p. 30&#93;](https://arxiv.org/pdf/math/0302267v2#page=30)<!-- /cite --> | <!-- cite:ends -->[§3.1 · pp. 6–7](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Algebraic-independence-of-odd-zeta-values-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:pair -->[Proposition 3.2 · pp. 8–9](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Algebraic-independence-of-odd-zeta-values-December-11-2026/paper.pdf)<!-- /cite --> [§3 · 1](#proof-2-step-1) | 局所モノドロミーによる商と Kummer トーサー、異なる通常の端点の bar 表示。 | 記述・適用 |
| <!-- cite:rigid -->[&#91;CD16, Theorem 4.5.2, §7.1.7, pp. 41, 88&#93;](https://arxiv.org/pdf/1305.5361v4#page=41)<!-- /cite --> <!-- cite:artin -->[&#91;AGV73, XVI, Corollary 1.6, Theorem 4.1(ii), 誌面 pp. 138, 149 / PDF pp. 145, 156&#93;](https://www.cmls.polytechnique.fr/perso/laszlo/sga4/SGA4-3/sga43.pdf#page=145)<!-- /cite --> | <!-- cite:finite -->[Appendix A.1 · pp. 14–15](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Algebraic-independence-of-odd-zeta-values-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:betti -->[Appendix A.3 · pp. 16–17](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Algebraic-independence-of-odd-zeta-values-December-11-2026/paper.pdf)<!-- /cite --> [§3 · 2](#proof-2-step-2) | 標数零で法ごとの剛性と比較。図式の全体化より先に適用。 | 定理の記述・適用。整合性の全証明は保留 |
| <!-- cite:dgext -->[&#91;DG05, §1.6, (2.16.1), (A.13.1), 誌面 pp. 9, 21, 80 / PDF pp. 11, 23, 82&#93;](https://arxiv.org/pdf/math/0302267v2#page=11)<!-- /cite --> <!-- cite:bext -->[&#91;Br12, §2.5, 誌面 p. 956 / PDF p. 8&#93;](https://annals.math.princeton.edu/wp-content/uploads/annals-v175-n2-p10-p.pdf#page=8)<!-- /cite --> | <!-- cite:ext -->[(4.1) · p. 11](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Algebraic-independence-of-odd-zeta-values-December-11-2026/paper.pdf)<!-- /cite --> [§4 · 1](#proof-3-step-1) | 不分岐拡大と冪単根基の可換化、基礎体の拡大。 | 記述・適用 |
| <!-- cite:norm -->[&#91;Vo11, Theorems 6.16–6.17, 誌面 pp. 436–437 / PDF pp. 36–37&#93;](https://annals.math.princeton.edu/wp-content/uploads/annals-v174-n1-p11-p.pdf#page=36)<!-- /cite --> <!-- cite:rigid -->[&#91;CD16, Theorem 4.5.2, §7.1.7, pp. 41, 88&#93;](https://arxiv.org/pdf/1305.5361v4#page=41)<!-- /cite --> | <!-- cite:inject -->[Lemma 4.1, (4.2) · pp. 11–12](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Algebraic-independence-of-odd-zeta-values-December-11-2026/paper.pdf)<!-- /cite --> [§4 · 2](#proof-3-step-2) | 動機的次数が捻り以下で有限係数を比較。 | 記述・適用 |
| <!-- cite:ss -->[&#91;FS02, Theorem 13.6, (13.6.1), 誌面 pp. 834–835 / PDF pp. 62–63&#93;](https://www.numdam.org/item/ASENS_2002_4_35_6_773_0.pdf#page=62)<!-- /cite --> <!-- cite:borel -->[&#91;Bor74, Proposition 12.2, 誌面 p. 271 / PDF p. 38&#93;](https://www.numdam.org/item/ASENS_1974_4_7_2_235_0.pdf#page=38)<!-- /cite --> <!-- cite:cd -->[&#91;Ay14, Remark 3.13, 誌面 p. 29 / PDF p. 30&#93;](https://www.numdam.org/item/ASENS_2014__47_1_1_0.pdf#page=30)<!-- /cite --> | <!-- cite:fg -->[§4.2 · p. 12](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Algebraic-independence-of-odd-zeta-values-December-11-2026/paper.pdf)<!-- /cite --> [§4 · 2](#proof-3-step-2) | 体のスペクトル系列、有理階数と実素点のない数体の捩れの消滅。 | 記述・適用 |
| <!-- cite:quillen -->[&#91;Wei13, IV, Corollary 1.13, Theorem 6.9, V (6.6), 誌面 pp. 269, 325, 409 / PDF pp. 277, 333, 417&#93;](https://sites.math.rutgers.edu/~weibel/Kbook/Kbook.pdf#page=277)<!-- /cite --> | <!-- cite:fg -->[§4.2 · p. 12](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Algebraic-independence-of-odd-zeta-values-December-11-2026/paper.pdf)<!-- /cite --> [§4 · 2](#proof-3-step-2) | 整数環の有限生成、局所化、有限体の正偶数次の消滅。 | Weibel で照合。原論文は未照合 |

## 7. 原典を読む入口と確認範囲

<!-- reading-list -->
- [§2.2, (2.1) · p. 5](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Algebraic-independence-of-odd-zeta-values-December-11-2026/paper.pdf) — 比較の向きと多重ゼータ値の添字を確認する。
- [Proposition 5.1 · p. 13](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Algebraic-independence-of-odd-zeta-values-December-11-2026/paper.pdf) — 軌道定理で埋めるべきトーサーを特定する。
- [Lemma 3.3 · pp. 9–10](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Algebraic-independence-of-odd-zeta-values-December-11-2026/paper.pdf) — 交差する境界の処理と Tate 捻りの符号を追う。
- [Lemma 4.1, (4.2) · pp. 11–12](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Algebraic-independence-of-odd-zeta-values-December-11-2026/paper.pdf) — 有限生成性を必要とする逆極限を確認する。
- [Corollary 5.2, (5.1) · pp. 13–14](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Algebraic-independence-of-odd-zeta-values-December-11-2026/paper.pdf) — 数値への移送と二つの主定理の分岐を読む。
<!-- /reading-list -->

**原稿と照合範囲。** 2026年12月9日付原稿（12月11日配布パス）の §§2–5 と付録 A の比較・拡大の箇所で、経路の表示、ガロア像の稠密性、逆比較行列の軌道、二つの主定理への接続を照合した。§3.4 の一因子の懸垂への言及は比較例であり、複数の境界成分には本稿の Lemma 3.3 を使う。Quillen の結果は Weibel で照合し、原論文との照合は保留した。実現の図式に関する高次の整合性、混合 Hodge 複体での降下、外部定理の証明は独立に検証していない。

**形式化の範囲。** [公式の Lean 対象一覧](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/lean/docs/382.md) は $\pi$ と奇数値の同時代数的独立性、二体上の Hoffman 基底、重み別の主張と次元公式を挙げる。Zagier の次元公式の個別項目は有理数体上である。一般の周期関係のモノドロミー定理は対象外であり、この解説では Lean を再実行していない。

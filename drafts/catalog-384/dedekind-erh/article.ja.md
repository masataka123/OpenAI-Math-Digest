# The extended Riemann hypothesis for Dedekind zeta functions

**素数和の過剰を多重度で増幅し、追加の桁が区別する値を数える**

開臨界帯に臨界線を外れる零点があると、ある Frobenius 共役類の素数の重み付き和が、一定の範囲で区間を伸縮しても主項を上回る。原稿はこの差を増幅し、テンソルに出力の値を書き加える効果を上から抑える。一方、補助素数で独立な桁を選ぶと、同じ出力の寄与に発散する下界が得られる。以下では、原稿がこの矛盾から導く結果と証明の接続を追う。

## 1. 主要結果

### Theorem 1.1 — デデキントゼータ関数の拡張リーマン予想

任意の数体 $K$ に対し、非零整イデアルのノルムを $N\mathfrak a=|\mathcal O_K/\mathfrak a|$ とする。

$$\zeta_K(s)=\sum_{0\ne\mathfrak a\subseteq\mathcal O_K}(N\mathfrak a)^{-s}\qquad(\Re s>1).$$

この関数の有理型接続が $\zeta_K(\rho)=0$、$0<\Re\rho<1$ を満たすならば、$\Re\rho=1/2$ である。特に $K=\mathbb Q$ で通常のリーマン予想を得る。

<!-- cite:hmain -->[Theorem 1.1 · p. 1](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite -->

### Corollary 1.2 — Hecke $L$ 関数の零点と Artin $L$ 関数の零点・極

任意の数体上で、開臨界帯 $0<\Re s<1$ にある有限位数の Hecke 指標の $L$ 関数のすべての零点と、Artin $L$ 関数のすべての零点および極は $\Re s=1/2$ 上にある。Artin $L$ 関数は有限 Galois 拡大の Galois 群の有限次元複素表現に付随するものを考える。臨界線上に極が存在する可能性は残る。

<!-- cite:hcor -->[Corollary 1.2 · p. 1](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite -->

## 図の矢印に付した引用

<!-- reference-guide -->
略号のない定理・補題・節・式番号は本原稿 [The extended Riemann hypothesis for Dedekind zeta functions](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf) を指します。外部入力には次の略号を使います。

- [Bom74](https://www.numdam.org/article/SB_1972-1973__15__234_0.pdf) Enrico Bombieri — *Counting points on curves over finite fields*：比較の背景。曲線上で極位数により非消滅を保ち、Frobenius で高い多重度を得る。Séminaire Bourbaki 1972/73, exposé 430, vol. 15 (1974), pp. 234–241, NUMDAM。
- [Neu](https://www.math.utoronto.ca/~ila/Neukirch_Algebraic_number_theory.pdf) Jürgen Neukirch — *Algebraic Number Theory*：単数格子と類体対応、Hecke 関数の正則性、Brauer 誘導と Artin 関数の分解。Springer, 1999, trans. N. Schappacher。
- [Hoe](https://userpages.cs.umbc.edu/lomonaco/f08/643/hwk643/Hoeffding.pdf) Wassily Hoeffding — *Probability Inequalities for Sums of Bounded Random Variables*：各群で独立な有界確率変数の和の下側偏差。J. Amer. Statist. Assoc. 58 (1963), 13–30。
- [Hes](https://math.mit.edu/~larsh/papers/s03/wittsurvey.pdf) Lars Hesselholt — *Lecture notes on Witt vectors*：Lemma 6.5 で Witt 座標の Frobenius と Verschiebung を使い、巡回群の直積を桁上がりごと扱う。MIT, wittsurvey.pdf (accessed 2026-12-13)。
- [Edm](https://deltadbu.github.io/UCAS_algorithm_course/Lectures/Edmonds1971.pdf) Jack Edmonds — *Matroids and the greedy algorithm*：§7.5.3 で最大重み基底の重みの変化を、各閾値での階数差から計算する。Mathematical Programming 1 (1971), 127–136。
- [LO](https://aareyanmanzoor.github.io/assets/articles/lagarias-odlyzko.pdf) J. C. Lagarias and A. M. Odlyzko — *Effective Versions of the Chebotarev Density Theorem*：Chebotarev の密度定理、巡回群への帰着、Hecke L 関数の零点と対数微分の評価。ページは再組版に従う。1977, TeXromancers edition。
- [BH99](https://webhomes.maths.ed.ac.uk/~v1ranick/papers/bridsonhaefligerx.pdf) Martin R. Bridson and André Haefliger — *Metric Spaces of Non-Positive Curvature*：Lemma 16.4 で距離の第一変分を角度で表し、接空間での三角形の平坦性を得る。Springer, Grundlehren der mathematischen Wissenschaften 319, 1999。
- [Hall35](https://deltadbu.github.io/UCAS_algorithm_course/Lectures/Hall1935.pdf) P. Hall — *On Representatives of Subsets*：Lemma 16.7 で行列対の正則二部グラフから完全マッチングを取る。J. London Math. Soc. 10 (1935), 26–30。
- [OpenAI26QR78](https://github.com/openai/math/blob/1581d4cbdd69a0faf34b2089614fe2a814316a6a/preprints/The-Quasi-Riemann-Hypothesis-September-30-2026/paper.pdf) OpenAI — *The Quasi-Riemann Hypothesis: A Zero-Free Half-Plane Re s > 7/8*：既知の零点排除領域との比較。30 September 2026 (PDF title page)。
- [OpenAI26a](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Arithmetic-tensor-geometry-December-11-2026/paper.pdf) OpenAI — *Arithmetic tensor geometry*：有限アーベル群の符号と外積の計算を、有限読み取りと対称代数の計算と比較する。2026-12-09。
- [OpenAI26b](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Adelic-comparison-for-tensors-and-Hodge-filtrations-December-11-2026/paper.pdf) OpenAI — *Adelic comparison for tensors and Hodge filtrations*：全虚数体上の比較不等式から、全数体に共通の幾何学的汎関数を選ぶ。2026-12-09。
- [OpenAI26i](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Euclidean-geometry-in-the-asymptotic-spectrum-of-tensors-November-24-2026/paper.pdf) OpenAI — *Euclidean geometry in the asymptotic spectrum of tensors*：体の拡大と閉包での評価、厳密比較、スペクトル空間の測地的拡大と平面上の幅。2026-11-24。

各引用に結果番号とページを付します。誌面番号とPDF内の位置が異なる場合は両方を示します。GitHubの閲覧リンクではページ位置への自動移動を前提としません。
<!-- /reference-guide -->

## 2. Theorem 1.1 — 主定理の証明概略

<!-- proof-target:1 -->証明対象：[Theorem 1.1 · p. 1](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /proof-target -->

**証明の道筋。** 同じ剰余をもつ整数でも、値そのものを記録すれば区別できる。原稿はテンソルの添字を平面に配置し、この区別が出力一つ当たりにもたらす余剰 $e(T)$ を測る。零点から導いた素数和の不等式は、許容条件を満たす**すべての族**の余剰を上から抑える。他方、区間の幾何的条件だけで、余剰が無限大に向かう**一つの族**を構成する。

図の $S_C$ は共役類 $C$ に属する素数の重み付き和、$\mathcal H$ は伸縮因子の集合である。$H,J$ はそれぞれ標数 $0$ と剰余体上のテンソル汎関数を表す。まず一般の数体での論理をたどり、次に原稿の §§1–2 が $\mathbb Q$ で説明する構成の動機に戻る。

[素数和の過剰](#proof-1)と[アデール比較](#proof-2)がそろうと、[局所的なタグの評価](#proof-7)から[算術的上界](#proof-10)へ進める。[一桁の構成](#proof-12)から[幾何学的下界](#proof-17)への経路は、素数和の過剰を使わない。最後に [Hecke と Artin への帰結](#proof-18)を扱う。

![一つの共役類での素数和の過剰と区間の幾何から、同一のテンソル族に対する相容れない二つの評価を得る](diagrams/main.ja.svg)

### 1. 反例から、伸縮に耐える素数和の過剰へ

数体 $k$ の反例をその $\mathbb Q$ 上の正規閉包 $K$ に持ち上げ、$d=[K:\mathbb Q]$ とする。一つの共役類 $C$ に限るのは、異なる類の過不足が相殺し得るためである。$K$ で完全分解し、上に単項素イデアル $(\alpha)$ をもつ十分大きい有理素数 $q$ を固定する。$m=q^u\asymp X^{1/2-\delta}$、$0<\delta<10^{-3}$、$\xi=\delta/1000$ とする。$q^{\mathbb Z}$ の乗法作用の基本領域 $L$ を選び、その端を削った $L^\circ$ について

$$S_C(X,s;L^\circ)=\sum_{\substack{p\ \mathrm{unramified}\\sp/X\in L^\circ}}\frac{p-1}{p^2}\log p\,\frac{\mathbf1_C(\operatorname{Frob}_p)}{|C|}\ \ge\ \frac{\log q}{d}+m^{-1+\xi}\qquad(s\in\mathcal H)$$

を得る。同じ $X$ で $s$ ごとに $L$ を選び直せない。テンソルを固定した後、冪を読み取る方向によって必要な伸縮率が変わるからである。多重度 $m$ で数えると、素数和と出力の対数幅の上界の主項はともに $m(\log q)/d$ となり、残る $m^\xi$ は許された誤差 $o(\log m)$ を上回る。

<!-- cite:hclosure -->[Proposition 3.4 · p. 21](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:hregular -->[Definition 3.2 · p. 20](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:hprime -->[Lemma 3.3, (3.4) · p. 20](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:hbudget -->[§§5.2–5.3, (5.2)–(5.5) · pp. 33–36](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite -->

### 2. 上界と下界で同じ量を測る

標数 $0$ の汎関数 $H$ は局所計算のために係数体を拡大しても共通に使えるものを選び、$(\alpha)$ でこれに対応する $\mathbb F_q$ 上の汎関数 $J$ を一つ固定する。テンソル $T$ に低域信号の剰余の複写を加えて $T_{\rm low}$ とし、さらに $n$ 個の出力の正確な値を点 $(1/100,0)$ に複写して $T^+$ とする。$J$ をとる際に還元するのは係数であり、合同な二つの出力値にも、異なる値なら別の基底ベクトルを使う。剰余の複写がもたらし得る増分の上限の和を $\mathcal B_{\rm low}$ とすると、

$$e(T)=\frac{J(T^+)-H(T)-\mathcal B_{\rm low}}n.$$

出力の複写の増分 $J(T^+)-J(T_{\rm low})$ の下界だけでは足りない。ここから還元による損失 $H(T)-J(T)$ と、使い切らなかった分 $\mathcal B_{\rm low}-J(T_{\rm low})+J(T)$ をともに差し引いた量が $ne(T)$ だからである。

<!-- cite:hpair -->[Theorem 4.2 · p. 29](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:hj -->[Lemma 4.3 · p. 30](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:hexcess -->[§5.1, (5.1) · p. 33](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite -->

### 3. 同じ族に二つの評価を適用する

許容条件は出力の大きさ、低域信号の配置と方向別の費用を制限し、どの許された分解でも多重度 $m$ を得るためのテストを課す。両評価に共通するのは §§6–8 の計算である。値を有限集合の元として読み取るときの増分と、冪を次数に応じて重み付けしたときの圧力を、同じ平面上の方向ごとに比較できる。

<!-- cite:hbudget -->[§§5.2–5.3, (5.2)–(5.5) · pp. 33–36](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:htags -->[§2.6 · pp. 13–14](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:hrules -->[§§6–8 · pp. 37–62](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite -->

**算術的上界。** Theorem 10.1 はすべての分解に対するテストから有限の証明書を作る。Theorem 9.2 はそのタグの数を各素点での圧力の節約に換え、Theorem 11.2 は積公式でこれを合算して、冪がどれだけ寄与できるかを抑える。§12.3 で出力の正確な値を標数 $0$ で補間してから剰余体に移ると、素数和の過剰の下で、すべての許容族について $\limsup_{X\to\infty}e(T)\le0$ を得る（Theorem 5.5）。

<!-- cite:hcert -->[Theorem 10.1 · p. 69](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:hlocaltag -->[Theorem 9.2 · p. 63](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:hactivate -->[Theorem 11.2 · p. 76](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:hextract -->[§12.3 · pp. 82–83](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:hupper -->[Theorem 5.5 · p. 36](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite -->

**幾何学的下界。** Theorem 16.1 の反射による下界と Proposition 18.3 の同時読み取りの下界を使い、Theorem 17.1 は方向を選別した積から低位桁の回路と高位桁の種を作る。

<!-- cite:hmirror -->[Theorem 16.1 · p. 98](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:hsaturate -->[Proposition 18.3 · p. 118](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:hseed -->[Theorem 17.1 · pp. 107–108](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite -->

Theorem 20.1 が高位桁を補正して全桁の回路がそろう（Theorem 13.2）。Proposition 14.3 で繰上がりを含めて合成し、桁の位置に応じて精度を調整すると、二つの損失を差し引いても独立な桁の寄与が残る。こうして素数和の不等式を使わずに一つの許容族を得る（Theorem 5.6）。

<!-- cite:hhigh -->[Theorem 20.1 · pp. 129–130](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:hdigit -->[Theorem 13.2 · p. 89](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:hcombine -->[Proposition 14.3 · p. 91](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:hprecision -->[§14.4 · pp. 93–94](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:hlower -->[Theorem 5.6 · p. 36](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite -->

$q$ の下限は区間を決める前に選べる。そこで Lemma 3.3 でその下限を超える $q$ と正則データを取り、$H,J$ を両側で固定する。Theorem 5.6 で構成した族そのものに Theorem 5.5 を適用すると、

$$\frac{\Delta\log q}{100}A-o(A)\le e(T)\le o(1),\qquad A=\lfloor\sqrt{\log m}\rfloor,\qquad \Delta=\frac12\int_2^3\frac{dt}{(1+t^2)^{3/2}}>0.$$

この族に沿って $X\to\infty$ とすると、$q$ を固定したまま $m\to\infty$、$A\to\infty$ となる。左辺は発散し、右辺は $0$ に収束する。これで任意の $k$ の反例が排除される。$\zeta_{\mathbb Q}=\zeta$ なので通常のリーマン予想も含まれる。

<!-- cite:hproof -->[§5.4 · pp. 36–37](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:hfinish -->[§20.8 · p. 142](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite -->

### 4. Stepanov と Bombieri の方法で多重度と非消滅を両立させる仕組み

ここからは構成の動機を説明する。Stepanov の方法は、有理点で高い位数の零点をもつ非零の補助関数を作り、極の総次数で零点を数える。Bombieri は、特殊な超楕円曲線で Stepanov が用いた微分条件を、Frobenius を使う二つの制限写像に置き換えた。この曲線の評価は数体の証明を設計する手掛かりである。

$\mathbb F_Q$ 上の種数 $g$ の滑らかな射影幾何整曲線 $C$ で、$Q=r^2$、$r>(g+1)^2$ とする。有理点 $P_\infty$ があるとき、$L_j=L(jP_\infty)$、$a=r-1$、$b=r+2g$、$U=\{u^r:u\in L_a\}$ とおく。原稿 §2.2 の記号では、$U\otimes L_b$ 上の二つの写像

$$\Psi(w\otimes v)=wv,\qquad \Phi(w\otimes v)=wv^Q$$

は $P_\infty$ 以外の有理点で一致する。Riemann–Roch から $\dim\ker\Psi\ge r-(g+1)^2>0$。一方、極位数の異なる基底をとると、$\Phi$ の像の極位数 $ri+Qj$ は $0\le ri<Q$ により各組を区別し、$\Phi$ は単射である。従って $\ker\Psi$ の非零元の像は

$$0\ne f=\sum_i u_i^rv_i^Q=\left(\sum_i u_iv_i^r\right)^r.$$

この最後の等式にも Frobenius を使う。零点の位数は少なくとも $r$ で、極の総次数は高々 $ar+bQ$。従って $r(\#C(\mathbb F_Q)-1)\le ar+bQ$、すなわち $\#C(\mathbb F_Q)\le Q+(2g+1)r$ を得る。

<!-- cite:hcurve -->[§2.2, (2.2) · pp. 7–8](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:hbom -->[&#91;Bom74, §II, Theorem 1, (6)–(7), 誌面 pp. 236–239 / PDF pp. 4–7&#93;](https://www.numdam.org/article/SB_1972-1973__15__234_0.pdf#page=4)<!-- /cite -->

### 5. 行列式の制約と、補助剰余が隠す一桁

$\mathbb Q$ の模型で、$M\ge2$ とし、$[0,H_0]$ の相異なる整数 $y_0,\dots,y_M$ から Vandermonde 行列式 $V=\det(y_i^j)$ を作る。$D_0=\binom{M+1}{2}$ とする。素数 $p$ ごとに $j=kp+s$、$0\le s<p$ と書き、列 $Y^j$ を $Y^s(Y^p-Y)^k$ で置き換える。モニックな三角変換は $V$ を変えず、その列の全成分を $p^k$ で割り切れるようにする。上界では同じ $V$ を一度だけ評価する。

$$\sum_{p\le M}\frac{\log p}{D_0}\sum_{j=1}^M\left\lfloor\frac jp\right\rfloor\le\frac{\log|V|}{D_0}\le\log H_0.$$

$\log p$ の係数は高々 $1/p$ だから、固定した $q$ と $M\ge qx$ に対し、区間 $(x,qx]$ の寄与は高々 $\log q+o(1)$ である。$H_0=q^m>M$ とした右辺は $m\log q$ になる。$V^m$ に移っても整除の下界と総次数が同時に $m$ 倍になり、正規化後の係数は増えない。必要なのは、大きさをこの範囲に保ちつつ、選んだ素数の局所的な寄与だけを $m$ 倍にする手段である。

<!-- cite:hdet -->[§2.1, (2.1) · p. 7](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:hinterval -->[(1.5)–(1.10) · pp. 3–4](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:hscale -->[§2.3, (2.3)–(2.4) · pp. 8–9](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite -->

同時に、曲線での $f\ne0$ に当たる条件が要る。$y=u+q^m v$、$0\le u<q^m$ とし、$v,b$ を独立な $q$ 進の一桁とする。行を $(u,v,b)$ で、列を $(u,c)$ で添字付けし、各行に対応する列だけを $1$ とする。$c=v$ と $c=v-b\bmod q$ のどちらでも階数は $q^{m+1}$ である。列のラベルに $y$ を加えると、前者の階数は変わらず、後者は $q^{m+2}$ になる。後者では $c$ を固定しても $b$ の選択によりすべての $v$ が残るからである。

<!-- cite:hrank -->[§2.4, (2.5) · pp. 9–11](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite -->

### 6. 二つの素数と、許されるすべての分解

$m$ は $q$ の冪なので $b^m\equiv b\pmod q$。後者の選択 $c=v-b\bmod q$ では、$z=(qb)^m$、$w=y-z$ とおくと $w\bmod q^{m+1}$ が与える情報は $(u,c)$ と同じである。ところが数えたい素数 $p\ne q$ では $q$ は単元であり、$z$ が $m$ 乗であるだけでは必要な多重度は出ない。しかも $(w,z)$ を一つの点に集めれば $y$ をすでに復元でき、複写の寄与を失う。そこで添字を異なる点に置き、各点で別々に線形写像を施す。固定した $q$ は一桁の情報を保ち、変動する $p$ は冪の合同式を通じて評価を改善する。

<!-- cite:hpower -->[(1.12)–(1.14) · p. 5](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:hrank -->[§2.4, (2.5) · pp. 9–11](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite -->

この改善は成分の共通因子だけでは捉えられない。例えば二つの添字を単位距離に置いた行列

$$U=\begin{pmatrix}1&1\\1&1+p\end{pmatrix}\ \longmapsto\ \operatorname{diag}(1,p)$$

は全成分が $p$ 進単元でも、$p$ で可逆な行・列操作で右辺に移る。標数 $0$ の値は $H(U)=\log2$、スカラーの値を $\log|\cdot|_p$ とした有限素点の汎関数では直和則により $\mathcal P(U)=\log(1+p^{-1})$ となる。差は正であり、どの成分も消えなくても二行の合同を検出する。

<!-- cite:hlocal -->[§2.5, (2.6)–(2.7) · pp. 11–12](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite -->

積の多重度を各因子から得るには、次数の分配を制御する必要がある。$F(Z)=1+pZ+Z^2$ なら $[Z^2]F(Z)^2=1+p^2+1$ で、中央の項だけが $p^2$ で割り切れる。二つの因子を別方向に置くと $[Z^2W]F(ZW)F(Z)=p^2$ となる。二つの次数の指定が $1+1$ の分配を強制するからである。テンソルでは双対平面の運動量 $P$ を用い、積に寄与し得る**すべての**分解で各因子の局所的な節約を数える。その単位をタグと呼ぶ。一つのタグは冪の一単位につき $(p-1)\log p/p^2$ の節約に対応し、出力には水平成分 $1$ で $m$ タグを要求する。この条件を満たしながら補助剰余を与えた後にも新たな桁の寄与を残すのが、原稿の Parts IV–VI の課題である。

<!-- cite:htags -->[§2.6 · pp. 13–14](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:hdigits -->[§2.7, (2.9)–(2.14) · pp. 15–17](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:hexample -->[Example 5.2 · p. 35](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite -->

## 3. Lemma 3.3 の証明 — 臨界線外の零点から素数和の過剰へ

<!-- proof-target:2 -->証明対象：[Lemma 3.3 · p. 20](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /proof-target -->

<!-- statement:lemma-3-3 -->
### Lemma 3.3 — 伸縮率を変えても残る素数和の過剰

ある数体で拡張リーマン予想が破れると仮定する。ある有限 Galois 拡大 $K/\mathbb Q$ と $0<\delta<10^{-3}$ に対し、$G=\operatorname{Gal}(K/\mathbb Q)$、$d=|G|$、$a=1/2-\delta$、$\xi=\delta/1000$ と置くと、任意に大きな素数 $q$ を固定して次の正則データをとれる。$q$ は $K$ で完全分解し、その上に主素イデアル $(\alpha)$ がある。ある $h\in G$ を選んで以後固定し、$X\to\infty$ に対し $m=q^u\asymp X^a$、$u\in\mathbb N$ とする。

各尺度で $L^\circ\subset L$ と $\mathcal H$ は $[m^{-\xi},m^\xi]$ 内の帯である。一定の $B$ に対し各帯は高々 $m^B$ 個の閉区間からなり、各区間の長さと間隔は $m^{-B}$ 以上とする。$\mathcal H$ の成分は $\asymp\log m$ 個で、対数座標での長さと間隔はともに $\asymp1$。$L$ は端点の重複を許す $q^{\mathbb Z}$ 倍の基本領域で、$|E|_{\log}=\int_E dv/v$ として

$$|L|_{\log}=\log q,\qquad |L\setminus L^\circ|_{\log}\le m^{-3},\qquad \operatorname{dist}(L^\circ,\mathbb R\setminus L)\ge m^{-B}.$$

十分大きなすべての $X$ とすべての $s\in\mathcal H$ に対し、$d_p=(p-1)/p^2$ として次が成り立つ。外側の和は不分岐な有理素数を走る。

$$\sum_{sp/X\in L^\circ}d_p\log p\!\!\sum_{\substack{v\mid p\\ \operatorname{Frob}_v=h^{-1}}}\frac{[K_v:\mathbb Q_p]}d\ \ge\ \frac{\log q}{d}+m^{-1+\xi}.\qquad\text{(3.4)}$$

実際には反例となる任意の Galois 拡大 $K/\mathbb Q$ と上記の分解・単項条件を満たす任意の $q$ が使え、$u=\lfloor a\log X/\log q\rfloor$ とできる。

<!-- cite:a32 -->[Definition 3.2 · p. 20](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:a33 -->[Lemma 3.3 · p. 20](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite -->
<!-- /statement -->

![正規閉包で保たれる零点を平滑化で分離し、一つの基本領域で全伸縮率の下界を得る](diagrams/prime-excess.ja.svg)

### 1. 正規閉包へ零点を移し、桁の底を固定する

まず有限 Galois 拡大 $K/k$ を考える。開臨界帯の点 $\rho$ で $n_\psi=\operatorname{ord}_\rho L(s,\psi,K/k)$ とし、極の位数を負に数える。$\Theta=\sum_{\psi\in\operatorname{Irr}(\operatorname{Gal}(K/k))}n_\psi\psi$ は一般には仮想指標だが、巡回部分群 $U$ への制限には非負の係数しか現れない。Frobenius 相互律と誘導に関する Artin の公式により、$\chi\in\widehat U$ の係数は $K/K^U$ の一次指標に対応する原始 Hecke 関数の位数だからである。これは帯内で正則で、全係数の和はアーベル分解により $m_K(\rho)=\operatorname{ord}_\rho\zeta_K$ となる。

<!-- cite:a34 -->[Proposition 3.4 · p. 21](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:arec -->[&#91;Neu, VII.10.2–10.4, 誌面 pp. 521–522 / PDF pp. 529–530&#93;](https://www.math.utoronto.ca/~ila/Neukirch_Algebraic_number_theory.pdf#page=529)<!-- /cite --> <!-- cite:aab -->[&#91;Neu, Theorem VII.10.6, 誌面 p. 526 / PDF p. 534&#93;](https://www.math.utoronto.ca/~ila/Neukirch_Algebraic_number_theory.pdf#page=534)<!-- /cite --> <!-- cite:ahol -->[&#91;Neu, Corollary VII.8.6, 誌面 p. 503 / PDF p. 511&#93;](https://www.math.utoronto.ca/~ila/Neukirch_Algebraic_number_theory.pdf#page=511)<!-- /cite --> <!-- cite:afact -->[&#91;Neu, Corollary VII.10.5, 誌面 p. 524 / PDF p. 532&#93;](https://www.math.utoronto.ca/~ila/Neukirch_Algebraic_number_theory.pdf#page=532)<!-- /cite -->

各 $g$ について $U=\langle g\rangle$ とすれば $|\Theta(g)|\le m_K(\rho)$。指標の直交性から $\sum_\psi n_\psi^2\le m_K(\rho)^2$ を得る。反例の数体 $k$ の $\mathbb Q$ 上の正規閉包を $K$ とすると、$K/k$ の自明指標に対応する $\zeta_k$ の零点は $\zeta_K$ にも残る。次に $K$ の Hilbert 類体の正規閉包で完全分解する $q$ を選ぶ。Chebotarev の定理で任意に大きくとれ、類体対応から $K$ でその上の素イデアルは単項になる。

<!-- cite:a34use -->[§3.2 · p. 21](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:alod -->[&#91;LO, (1.1), p. 2&#93;](https://aareyanmanzoor.github.io/assets/articles/lagarias-odlyzko.pdf#page=2)<!-- /cite --> <!-- cite:ahil -->[&#91;Neu, Proposition VI.6.9, 誌面 p. 399 / PDF p. 408&#93;](https://www.math.utoronto.ca/~ila/Neukirch_Algebraic_number_theory.pdf#page=408)<!-- /cite -->

### 2. 局所合同が指定する共役類と留数の符号

ここから $K/\mathbb Q$ に戻る。共役類 $C$ に対し $F_C=\mathbf1_C/|C|$ とし、$h^{-1}\in C$ と選ぶ。$z\in\mathcal O_K$ に対して $h(z)^p\equiv z\pmod v$ を与えるのは算術的 Frobenius が $h^{-1}$ となる場所である。$p$ 上の $d$ 個の写像 $\mathcal O_K\to\overline{\mathbb F}_p$ を数えると、(3.4) の内側の和は $\operatorname{Frob}_p$ を $h^{-1}$ に共役する元の割合 $F_C(\operatorname{Frob}_p)$ に等しい。以下、(3.4) の左辺で $L^\circ$ を $E$ に替えたものを $S_C(X,s;E)$ と書く。

<!-- cite:aweight -->[(3.2)–(3.3) · p. 20](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite -->

$g\in C$、$U=\langle g\rangle$ とし、$L_\chi$ を $K/K^U$ の Artin 関数とする。巡回群の指標を誘導して $F_C$ を展開すると、対応する対数微分の和とその留数は

$$D_C(w)=-\frac1d\sum_{\chi\in\widehat U}\overline{\chi(g)}\,\frac{L_\chi'}{L_\chi}(w),\qquad r_C(\rho)=-\frac1d\sum_{\chi\in\widehat U}\overline{\chi(g)}\,\operatorname{ord}_\rho L_\chi.$$

$D_C(w)$ の Dirichlet 級数で $(\log p)p^{-\nu w}$ の係数を $\lambda_C(p^\nu)$ と書く。不分岐なら $F_C(\operatorname{Frob}_p^\nu)$ であり、分岐素数でも惰性群の不変部分に由来する係数を保つ。$w=1$ の留数は $1/d$ で、Proposition 3.4 から帯内の極は $\zeta_K$ の零点に限られ、$|r_C(\rho)|\le m_K(\rho)/d$。恒等類の留数は $-m_K(\rho)/d$ である。一方、$\sum_C|C|D_C$ は $\Re w>0$ で正則な補正を除き $-\zeta_{\mathbb Q}'/\zeta_{\mathbb Q}$ と一致する。$\zeta_{\mathbb Q}$ は $(0,1)$ に零点をもたないため、実零点では $\sum_C|C|r_C(\rho)=0$ となり、正の留数をもつ類が必ずある。

<!-- cite:ares -->[(3.6)–(3.7) · p. 22](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:alop -->[&#91;LO, (3.3)–(3.6), pp. 10–11&#93;](https://aareyanmanzoor.github.io/assets/articles/lagarias-odlyzko.pdf#page=10)<!-- /cite --> <!-- cite:aloc -->[&#91;LO, Lemma 4.1, p. 16&#93;](https://aareyanmanzoor.github.io/assets/articles/lagarias-odlyzko.pdf#page=16)<!-- /cite -->

### 3. 最右の零点を仮定せずに一つの寄与を分離する

関数等式から $\rho_*=\beta_*+i\gamma_*$ を $\beta_*>1/2$ ととり、$10\delta<\beta_*-1/2$ とする。$T=\log X$、$t=T-\log s$、$b=\log q$ と置き、対数座標の重み $W=\mathbf1_{[0,b]}*\mathcal N(0,cT)$ を使う。$\widehat W(z)=\int_{\mathbb R} W(v)e^{zv}dv$ として $D_C(1+z)\widehat W(z)e^{zt}$ の積分路を $\Re z=1$ から $-3/2$ へ移す。原始 Hecke 関数の零点数と対数微分の評価により、水平辺を零点から離して取れる。この平滑化での明示公式は、$0<c<1/100$、$|t/T-1|<1/100$ のとき

$$\sum_{p,\nu\ge1}\lambda_C(p^\nu)\frac{\log p}{p^\nu}W(\nu\log p-t)=\frac bd+\sum_\rho r_C(\rho)\widehat W(\rho-1)e^{(\rho-1)t}+O_{K,b,c}(e^{-0.9T}).$$

右辺では相異なる零点を一度ずつ数える。位数はすでに留数に含まれる。

<!-- cite:aexplicit -->[(3.8) · pp. 22–23](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:aloh -->[&#91;LO, (5.5)–(5.9), pp. 18–19&#93;](https://aareyanmanzoor.github.io/assets/articles/lagarias-odlyzko.pdf#page=18)<!-- /cite --> <!-- cite:alob -->[&#91;LO, Lemmas 5.4, 5.6, 6.2, pp. 20, 22, 25&#93;](https://aareyanmanzoor.github.io/assets/articles/lagarias-odlyzko.pdf#page=20)<!-- /cite --> <!-- cite:asmooth -->[§3.3 · pp. 23–24](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite -->

$\rho=\beta+i\gamma$ で $r_C(\rho)\ne0$ なら区間の変換は $\beta<1$ により消えない。この項の絶対値は定数倍を除き $e^{Tf_\rho(w)}$ であり、指数は $w=t/T$ として

$$f_\rho(w)=(\beta-1)w+\frac c2\big((1-\beta)^2-\gamma^2\big).$$

$c>0$ を十分小さくして $f_{\rho_*}(1)>-1/2+9\delta$ とし、共役対以外の同率を避ける。$-\gamma^2$ の項により最大値を争う候補は有限個に限られる。$w=1$ の近傍でも同じ零点 $\rho_0$ またはその共役対が他を固定幅だけ上回り、指数は $-1/2+8\delta$ 以上になる。実零点なら前段の正の留数をもつ類を使い、対数座標で $[2j,2j+1]$ を並べる。非実なら恒等類で共役対の和に現れる $\cos(\theta_T-\gamma\log s)$ が $1/2$ 以上となる区間を残す。いずれも $|\log s|\le\min(\xi\log m,\epsilon T)$ に収まる成分を取り、$\epsilon>0$ は上の近傍に合わせて選ぶ。こうして得る $\mathcal H$ では主項を上回る向きが揃う。

<!-- cite:asmooth -->[§3.3 · pp. 23–24](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite -->

ガウス密度を $|v|\le(\xi/3)\log m$ で切って再正規化した後に畳み込む。得られる $W_0$ の台は $|v|\le(\xi/2)\log m$ に収まる。長さ $b$ の区間が平行移動で実直線を敷き詰めるため、畳み込み後も $\sum_{j\in\mathbb Z}W_0(v+jb)=1$ が成り立つ。切断誤差を抑えるため $c$ は $\xi^2a^2/(18c)>3$ も満たすように選んでおく。高次の素数冪の除去と $1/p$ から $d_p$ への変更の誤差はそれぞれ $O(X^{-1/2}m^\xi\log^2 X)$、$O(X^{-1}m^{2\xi}\log X)$。したがって全 $s\in\mathcal H$ で

$$\sum_{p\ {\rm unramified}} d_p\log p\,F_C(\operatorname{Frob}_p)W_0(\log(sp/X))\ge b/d+E_X,\qquad E_X=X^{-1/2+7\delta}.$$

<!-- cite:a35 -->[Lemma 3.5 · p. 23](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:asmooth -->[§3.3 · pp. 23–24](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite -->

### 4. 全伸縮率で同じ代表を使う

$\mathbb R/b\mathbb Z$ を幅 $\asymp m^{-8}$ の小区間に分け、切れ目を独立に少しずらす。切れ目を固定した条件下で、各区間の持ち上げを独立に選ぶ。各候補の選択確率は持ち上げた中点での $W_0$ の値とする。その和集合が $\log L$、両端を $m^{-12}$ ずつ削った和集合が $\log L^\circ$ である。削り幅を倍にした場合も、切れ目に近づく確率は $O(m^{-12}/m^{-8})$ であり、$W_0$ の一様 Lipschitz 性から各点が残る確率は $W_0$ の値と $O(m^{-4})$ しか違わない。$\log p$ を長さ $b/2$ 以下の区間ごとに分けると、寄与し得る $Xm^{-2\xi}\le p\le Xm^{2\xi}$ の各群内で点間距離は少なくとも $(Xm^{2\xi})^{-1}\gg m^{-8}$ で、異なる素数の採否に使う乱数は交わらない。

<!-- cite:acell -->[§3.4 · pp. 24–25](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite -->

各群内で重み $w_p=d_p\log p\,F_C(\operatorname{Frob}_p)$ を掛けた独立な指示変数の和に Hoeffding の不等式を適用する。$\sum_p w_p=O(\log^2 m)$、$\max_p w_p=O(m^{2\xi}\log m/X)$ であり、群の数は $O(\log m)$。$D=m^{-1+\xi}=o(E_X)$ とすると、和全体が期待値を $D$ より大きく下回る確率は $O(\log m)\exp(-c_1X/(m^2\log^5 m))$ 以下である。$X/m^2\asymp X^{2\delta}$ なので $\log\mathcal H$ の多項式個の $m^{-13}$ 網点で同時に $b/d+D$ を確保できる。削り幅を元に戻すと各網点で数えた素数は近傍でも残り、(3.4) が従う。伸縮率間の独立性は使わない。

<!-- cite:acell -->[§3.4 · pp. 24–25](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:ahoe -->[&#91;Hoe, Theorem 2, 誌面 p. 16 / PDF p. 4&#93;](https://userpages.cs.umbc.edu/lomonaco/f08/643/hwk643/Hoeffding.pdf#page=4)<!-- /cite -->

この一様性が零点の判定に効く。Theorem 3.1 では任意の固定 $b>0$ で同じ構成を行い、$E=L^\circ$ と $\mathcal H$ の一成分内の対数長 $\ell>0$ の区間 $I$ を使う。逆に開臨界帯のすべての零点が臨界線上にあれば、$\log s$ を $\log I$ 内の滑らかな確率密度で平均して明示公式を適用できる。$E,I\subset[m^{-\xi},m^\xi]$ なら可測な $E$ に対し

$$\inf_{s\in I}S_C(X,s;E)\le |E|_{\log}\big(1/d+O_{K,\ell}(X^{-1/2}m^\xi)\big).$$

$|E|_{\log}\le b$ では誤差が $o(D)$ となる。単一の $s$ だけを指定すると、対数測度零の集合にもすべての標本点を入れられる。

<!-- cite:a31 -->[Theorem 3.1 · p. 19](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:aconv -->[§3.5 · p. 26](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite -->

### 5. 主項を全埋込みでの高さに合わせる

$(\alpha^j)$ の生成元の絶対ノルムは $q^j$。単数格子で対数を均し、各埋込み $\sigma$ について $|\sigma(\beta_j)|\asymp_K q^{j/d}$ となる生成元 $\beta_j$ を選ぶ。$x/\beta_j$ の整基底座標を丸め、その整数ベクトルに生成元を掛けて $x$ から引けば、剰余類ごとに対数幅 $j(\log q)/d+O_K(1)$ の代表を得る。$j=m$ とすると (3.4) の主項を $m$ 倍したものと先頭項が一致し、過剰 $m^\xi$ は許される $o(\log m)$ の余裕を上回る。この過剰を使うのは算術的上界であり、幾何学的構成には帯の条件だけが要る。

<!-- cite:arep -->[(3.10) · p. 26](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:aunit -->[&#91;Neu, Theorem I.7.3, 誌面 p. 40 / PDF p. 53&#93;](https://www.math.utoronto.ca/~ila/Neukirch_Algebraic_number_theory.pdf#page=53)<!-- /cite --> <!-- cite:abounds -->[§5.4 · pp. 36–37](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite -->

## 4. Theorem 4.2 の証明 — 拡大体を変えても同じテンソルを測る

<!-- proof-target:3 -->証明対象：[Theorem 4.2 · p. 29](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /proof-target -->

<!-- statement:theorem-4-2 -->
### Theorem 4.2 — 全数体に共通なアデール比較

平面上の点にテンソルの脚を配置し、同一点の脚をまとめる。$P=(s,r)$ を双対変数とし、$d\mu$ を単位円上の弧長の半分とする。

$$h_S(P)=\max_{x\in S}x\cdot P,\qquad W(S)=\int h_S\,d\mu.$$

幾何学的汎関数は零で $-\infty$、非零で実数値をとり、テンソル積で加法的、配置に関して同時凸かつ正一次同次で、各点での線形写像によって増加しない。有限集合 $S$ の各点でブロックを分けた直和では、値 $c_j$ を $w=W(S)>0$ なら $w\log\sum_j\exp(c_j/w)$、$w=0$ なら $\max_j c_j$ にまとめる。有限素点の汎関数 $\mathcal P$ には同次性を課さず、局所写像を整係数に限り、$\mathcal P(cT)=\mathcal P(T)+\lambda\log|c|_v$ とする。

<!-- cite:bsetup -->[§§4.1–4.2 · pp. 27–28](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite -->

$\overline{\mathbb Q}$ 上に次を満たす幾何学的汎関数 $H$ が存在する。任意の数体 $F\subset\overline{\mathbb Q}$、$\lambda>0$、有限素点 $v$ に対し、$F$ 上のすべての $T\ne0$ について

$$\mathcal P(T)\le H(T)+\lambda\log F_v(T).\qquad\text{(4.3)}$$

を満たす $(v,\lambda)$ の汎関数が存在する。$F_v(T)$ は係数の最大ノルム、無限素点ではユークリッドノルムとし、$v\mid v_0$ に対し $n_v=[F_v:\mathbb Q_{v_0}]/[F:\mathbb Q]$ とする。こうした汎関数全体での $\mathcal P(T)$ の上限を $B_v(T)$ とおくと、有限素点の和は収束し、

$$0\le\sum_{v\nmid\infty}n_v\bigl(B_v(T)-H(T)\bigr)+\lambda\sum_{v\mid\infty}n_v\log F_v(T).\qquad\text{(4.4)}$$

<!-- cite:b42 -->[Theorem 4.2 · p. 29](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite -->
<!-- /statement -->

![全虚拡大での平均から各数体に共通の比較を導く](diagrams/adelic.ja.svg)

### 1. 有限個の条件を全虚拡大上で満たす

有限個の条件に現れる体と係数を $\mathbb Q(i)$ に添加して全虚数体 $E$ をとる。ここで使うアデール比較は、すべての $\lambda$ に共通の $H_E$ と各完備化での汎関数の分布を与える。平面標準ガウスベクトル $g$ について $\sqrt{2\pi}\,\mathbb E h_S(g)=W(S)$ であり、有限素点では整行列が縮小写像になる。したがって $w\mid v$ から $F$ へ制限できる。$T$ の分母を含む有限な素点集合の各 $v$ で、$w$ にわたる重み $n_w/n_v$ の平均以上の値を選ぶ。集合外の有限項は非正なので捨て、無限項にはノルム上界を使う。

<!-- cite:bach -->[&#91;OpenAI26b, Theorem A.1(1)–(3), p. 6&#93;](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Adelic-comparison-for-tensors-and-Hodge-filtrations-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:bcompare -->[Proof of Theorem 4.2 · pp. 29–30](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite -->

各脚を原点に戻す費用は移動距離と次元の対数の積で抑えられる。各評価値がコンパクトな区間に入り、制約が閉じているので、全条件を同時に満たす $H$ がとれる。各有限和の評価値を上限に替え、素点集合を増やすと、右辺は非負のまま単調減少する。これが (4.4) である。後の §11 で $H$ に関してほぼ最適なテンソルを先に選び、各素点で根を添加できるのはこの量化順序による。

<!-- cite:bcompare -->[Proof of Theorem 4.2 · pp. 29–30](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:bmove -->[(4.1) · p. 28](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite -->

配置の同時凸性には、複数の脚を同じ割合で動かす必要がある。最初の脚と残りの脚の端点を独立に平均すると、交差項 $\Gamma=p_{01}+p_{10}-p_{00}-p_{11}$ の寄与 $\Gamma/4$ が残る。ここで $p_{ij}$ はそれぞれの組での値である。$\Gamma>0$ のとき、最初の脚に外積と縮約の恒等式 $D_jL_i+L_iD_j=\delta_{ij}I$ を使う。テンソル冪に加えた対角の共通費用を引き、隣接する外冪の次元比を調節すると、二項のそれぞれで交差項の一方の上界を極限で $\Gamma/2$ だけ下げられる。この操作で $\Gamma$ の係数を反復して半減する。局所行列の成分は $0,\pm1$ なので有限素点でも使える。

<!-- cite:b44 -->[Lemma 4.4 · pp. 31–32](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite -->

### 2. 分解素点で初期勾配をとる

完全分解する固定素数 $q$ の上の $(\alpha)$ で $\mathcal P$ を一つ選ぶ。非零剰余テンソル $U$ の整持ち上げ $T$ の配置を $a$ 倍した値を $\mathcal P_a(T)$ とすると、$\mathcal P_0(T)=0$ である。異なる持ち上げの差は $a=0$ で負の値をとるので、幅 $aW$ での直和の評価を両方向に使うと、二つの評価値の差は $o(a)$ となる。凸性から初期勾配が存在し、剰余体上の幾何学的汎関数が得られ、$(\alpha)$ で整な $T$ について次を得る。

$$J(U)=\lim_{a\downarrow0}\frac{\mathcal P_a(T)}a,\qquad J(\overline T)\le\mathcal P(T)\le H(T).$$

<!-- cite:b43 -->[Lemma 4.3 · pp. 30–31](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite -->

### 3. 二つの評価で何を数えるか

有限集合 $E$ をラベル集合とし、$T=\sum_{i\in E} e_i\otimes\bigotimes_a e_{f_a(i)}$ の第1脚を原点 $O$ に置く。ラベルの関数を信号と呼び、多面体の各頂点でその添字から復元できれば、そこで保持されているという。$D=(1,0)$ とする。$T^+$ は、$O\in K_i$ で保持される低域信号 $x_i$ の剰余 $x_i\bmod\alpha$ を $V_i=v_iD$、$v_i>0$ に、さらに $n\ge1$ 個の出力 $y$ を $D/100$ に複写する。信号と出力は $\mathcal O_K$ 値で、$J$ の計算で係数を還元しても、異なる出力値の基底ベクトルは区別する。

$$\mathcal B_{\rm low}=(\log q)\sum_i\int(V_i\cdot P-h_{K_i}(P))_+\,d\mu(P),\qquad e(T)=\frac{J(T^+)-H(T)-\mathcal B_{\rm low}}{n}.$$

剰余だけを加えた $T_{\rm low}$ では $J(T_{\rm low})-J(T)\le\mathcal B_{\rm low}$ である。したがって出力の複写による増分から、使い残した剰余の予算と還元時の損失 $H(T)-J(T)$ をともに引いた値が $ne(T)$ となる。

<!-- cite:b41 -->[Definition 4.1 · p. 27](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:b51 -->[§5.1, (5.1) · p. 33](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:b61 -->[Lemma 6.1 · pp. 38–39](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite -->

### 4. 高さと角度を制限し、すべての積の分解を調べる

Definition 3.2 の正則データに対し、各 $x_i$ に対数幅の上界 $h_i\ge0$（全埋込みで $\log|\sigma(x_i)|\le h_i$）と、正の長さの閉区間の有限和 $S_i\subset\mathbb R_{>0}$ を与える。$\bigcup_{a\in\mathbb Z}q^a S_i=\mathbb R_{>0}$、$\int_{S_i}dt/t=\log q$、$\inf S_i\ge s_i>0$ とする。すべての埋込み $\sigma$ と出力に対し一様に、

$$\log|\sigma(y)|\le m(\log q)/d+o(\log m).$$

$$\sum_i\frac{1+h_i}{s_i}\int_{\{s(P)>0,\ 2V_i\cdot P\ge h_{K_i}(P)\}}s(P)\,d\mu(P)\le nm^{2+50\xi}.$$

$n$ 自体に上限はない。低域信号数を $n$ で割った値、$h_i$、$K_i$ の半径と頂点数、$S_i$ の区間数と最大値、$s_i^{\pm1},v_i^{\pm1}$ は固定した $C$ で $\exp((\log m)^C)$ 以下とする。

<!-- cite:bbudget -->[§5.2, (5.2)–(5.3) · pp. 33–34](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite -->

双対平面を全線形形式の値でコンパクト化した $\mathcal M$ 上で、仮想スペクトル代数は、零も許す可換単位的 $k$ 代数 $\mathcal A$ と単位的準同型 $k^E\to\mathcal A$ を備える。各元に閉じた失敗集合 $\operatorname{spec}_1\subseteq\cdots\subseteq\operatorname{spec}_m$ を与え、$\operatorname{spec}_m(x)=\varnothing$ と $x=0$ は同値で、$\operatorname{spec}_m(1)\subseteq\{0\}$ とする。各段のスペクトルは非零スカラー倍で不変で、和のスペクトルは各項のスペクトルの和集合に含まれる。各アフィン切断の両側にスペクトルを制限する線形写像の和が恒等写像となる。$P$ で失敗しない最大のタグを $\tau$ とし、全部失敗なら $0$ とする。積では、両因子の最終スペクトル内の分解 $P=P_1+P_2$ すべてについてタグを足し、その最小値を $m$ で打ち切ったものが下界となる。加法はグラフの閉包で解釈し、$P_1=P_2=0$ だけは和を最大値に替える。分解がなければ全タグを通る。

<!-- cite:bvirt -->[Definition 5.1 · pp. 34–35](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite -->

不分岐素数 $p\ge X/m^{5\xi}$、算術 Frobenius が $h^{-1}$ の素点、その剰余体 $k$、共通の $l\in L^\circ$ を任意にとる。$G=3/4$ とする。元の $T$ が $U$ に保持する $k$ 値関数は $h_U(P)>G$ でタグ $m$ を通り、$h(x_i)$ は $ls(P)\in\operatorname{int}S_i$ かつ $V_i\cdot P>G$ でタグ $1$ を通ると仮定する。これらを満たす**すべて**の仮想スペクトル代数で、すべての出力が $s(P)=1$ 上で $\tau(h(y),P)=m$ を満たすことが試験の要求である。$h$ を還元前に作用させることで $h(x)^p\equiv x$ が使える。以上の条件を十分大きな $X$ で満たす族を許容族と呼ぶ。

<!-- cite:btag -->[Definition 5.3 · pp. 35–36](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:b55 -->[Theorems 5.5–5.6 · p. 36](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite -->

## 5. Theorem 6.3 の証明 — 加法的な分割の基準値を引く

<!-- proof-target:4 -->証明対象：[Theorem 6.3 · p. 40](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /proof-target -->

<!-- statement:theorem-6-3 -->
### Theorem 6.3 — 有限読み取りの正規化増分

中心 $O$ のラベルが各項を区別するテンソルをとる。ラベルに依存する他のテンソル因子を許す。$G$ を有限アーベル群、$x$ を $G$ 値信号とし、非負な正一次同次の区分線形関数 $f$ を $O\in K_i$ なる多面体の支持関数の最小値 $f=\min_i h_{K_i}$ で表す。$x$ の読み取りでは、各項を $\sum_i u_i=x$ となる全分割の和に替え、組全体を $O$ に、各 $u_i$ を $K_i$ の頂点に記録する。

<!-- cite:b62 -->[Definition 6.2 · p. 39](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite -->

$H$ と $J$ のいずれについても、単位テンソル上で零を読み取る基準値 $B$ と、それを増分から引いた正規化増分 $I_x(f)$ は次を満たす。

$$B=(\log|G|)\int\Bigl(\sum_i h_{K_i}-f\Bigr)\,d\mu,\qquad I_x(0)=0,\qquad I_x(f)\ge0.$$

$$I_x(g)-I_x(f)\le(\log|G|)\int(g-f)_+\,d\mu.$$

したがって増分は表示によらず、$f$ について単調非減少である。複数の読み取りの正規化増分は、各プロファイルに掛ける非負の倍率に関して同時凸である。

<!-- cite:b63 -->[Theorem 6.3 · p. 40](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite -->
<!-- /statement -->

![複写の上界から分割の基準値とプロファイルの比較へ](diagrams/sharing.ja.svg)

### 1. 複写の費用から元の共有分を取り戻す

$d$ 通りの値が有限非空集合 $S$ の各点で読めるとき、$U\supseteq S$ へ複写する費用は $(W(U)-W(S))\log d$ 以下である。実際、$N$ コピーの値を $x$ で符号化し、$S$ の一点 $o$ での補間により、$U$ 上の大きな対角の添字 $y$ に $y=u+\lambda x$ を代入する。$S\setminus\{o\}$ では $y-\lambda x$、新しい点では $y/\lambda$ の冪を使い、$\lambda^{-1}=0$ でそれぞれ $u,x$ を復元する。代数閉包への拡大と Zariski 閉包での上界によりこの退化が使える。$S$ 上に残るサイズ $d^N$ の対角を差し引き、$N$ で割って極限をとる。特に凸包内の複写は無料である。

<!-- cite:b61 -->[Lemma 6.1 · pp. 38–39](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:bgeom -->[&#91;OpenAI26i, Lemmas 2.1, 2.3, pp. 9–10&#93;](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Euclidean-geometry-in-the-asymptotic-spectrum-of-tensors-November-24-2026/paper.pdf)<!-- /cite -->

### 2. 零和制約を使って基準値を上下から評価する

既存の分割を新しい分割から成分ごとに引ければ、零和テンソルが因子として分離し、増分は零となる。中心の微小な近傍に信号を複写しておくと、十分小さい倍率ではこの場合に帰着する。配置の凸性から基準値の一次項を引いても凸であり、初めの区間で零なので非負である。近傍を縮めて元の配置に戻す。大小の分割をどちらから加えてもよいので、多面体の拡大に関する単調性も従う。

<!-- cite:b63proof -->[Proof of Theorem 6.3 · pp. 40–41](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite -->

基準値の式の右辺を $C$ とする。共通の多面体を Minkowski 加法で加えると $B-C$ は増えない。この操作で必要な支持関数の最小値を凸にできる。他の分割成分の支持関数の最小値を $g$ とすれば、その共通部分で残りの成分が零和条件から復元できる。よって一成分の支持関数 $h$ を $h'$ に拡大する費用は $\max(h',g)-\max(h,g)$ の積分に $\log|G|$ を掛けた値、すなわち $C$ の増加分以下である。全部を同じ凸包にすれば等号なので逆にたどって $B\ge C$ を得る。上界は最後の成分の符号を変えて独立な値とみなし、他の各多面体を最後の多面体との凸包に拡大する。このとき他の成分は独立な対角となるので、単調性と成分数についての帰納法から $B\le C$ が従う。

<!-- cite:b63proof -->[Proof of Theorem 6.3 · pp. 40–41](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite -->

二つの表示を共通の添字対に複製し、対ごとに凸包をとればプロファイルは $\max(f,g)$ となる。複写費用から基準値の差を引くと、定理の比較式だけが残る。独立な $x$ が $U\ni O$ 上の対角なら、$-x$ を分割に追加するだけで $I_x(f)=(\log|G|)\int(f-h_U)_+\,d\mu$ を得る。

<!-- cite:b63proof -->[Proof of Theorem 6.3 · pp. 40–41](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:b64 -->[Corollary 6.4 · pp. 41–42](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite -->

### 3. 後から別の信号を加えても増分が零となる条件

$J$ では有限巡回 $q$ 群の値について、和はプロファイルの最小値、双加法的な積は下限畳み込み $(f*g)(P)=\inf_{P_1+P_2=P}(f(P_1)+g(P_2))$ 上で既知となる。後者では各成分対の積を多面体の共通部分で作り、$h_A*h_B=h_{A\cap B}$ を使う。同一の値に対する二つの読み取りは最大値に統合できる。独立な値では二つの分割の差が零和となり、その同時増分は最大値での読み取り一回分に等しい。

<!-- cite:b66 -->[Theorem 6.6 · pp. 43–44](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite -->

一般のラベルに移す際は $(\mathbb Z/q^e\mathbb Z)^N\simeq W_e(\mathbb F_{q^N})$ を加群として用いる。Witt 座標で $q$ 倍は $VF$、すなわち各座標の $q$ 乗とシフトである。桁上がりを保ったまま Teichmüller 元による乗法と整数線形形式が可換になるため、補間で追加の増分を独立な場合以下に抑えられる。これが最大値の規則を任意のラベルへ移し、元のコピーと各項の恒等式を保つ拡大での零増分を保証する。

<!-- cite:bhes -->[&#91;Hes, Lemmas 8, 12, pp. 6, 8&#93;](https://math.mit.edu/~larsh/papers/s03/wittsurvey.pdf#page=6)<!-- /cite --> <!-- cite:b65 -->[Lemma 6.5 · pp. 42–43](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:b66 -->[Theorem 6.6 · pp. 43–44](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite -->

## 6. Theorem 7.8 の証明 — 冪の次数を最適化して最大重み基底を得る

<!-- proof-target:5 -->証明対象：[Theorem 7.8 · p. 51](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /proof-target -->

<!-- statement:theorem-7-8 -->
### Theorem 7.8 — 線形モデルの Bose 圧力

行変数 $Y_i$ には係数抽出、タップには信号 $u_j$ の冪を指定する。行とタップの位置・切片をそれぞれ $B_i(P)=x_i\cdot P+\sigma_i$、$A_j(P)=a_j\cdot P+b_j$ と書く。ラベルや付加的重みのない場合、テンソルの成分と得点は

$$[Y^{\mathbf d}]\prod_j u_j^{n_j},\qquad \sum_j b_j n_j-\sum_i\sigma_i d_i.$$

$N$ コピーで各脚の総次数 $\mathbf D$ を固定し、次数の配分を別々の添字に残した有限テンソルをセクターと呼ぶ。マーカー $S$ があれば積をとった後に $[S^k]$ を抜き、得点に $ck$ を加える。$\mathbf b$ を符号込みの得点ベクトルとすると、汎関数 $Q$ の圧力は $\mathbf D,k=O(N)$ の列にわたる次の上限である。

$$R_Q(T)=\sup\limsup_{N\to\infty}\frac{Q(T_{N,\mathbf D,k})+\mathbf b\cdot\mathbf D+ck}{N}.$$

<!-- cite:b71 -->[Definition 7.1 · p. 45](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:b71eq -->[(7.1) · p. 46](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite -->

ここではマーカーを置かず、各 $u_j$ を非零線形形式とし、$Y_i$ の係数が非零なら $b_j<\sigma_i$ とする。座標形式とタップした形式のリストから基底を選び、対応するアフィン関数の和の最大値を $w(P)$ とする。任意の幾何学的汎関数に対し、また係数が整で還元が基底の集合を保つなら Theorem 4.2 の有限素点の汎関数に対しても、下記の測度 $\nu$ により圧力が計算できる。

$$R=\int\Bigl(w(P)-\sum_i B_i(P)\Bigr)\,d\nu(P).\qquad\text{(7.3)}$$

<!-- cite:b78 -->[Theorem 7.8 · p. 51](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite -->
<!-- /statement -->

![一つの共有添字の圧力から線形形式の挿入による基底重みの差へ](diagrams/bose.ja.svg)

### 1. 一つの行とタップが測度を決める

行 $Y$ とそのタップの差を $A(P)=x\cdot P-a$、$a>0$ とする。総次数 $d$ では、弱組成の個数 $\binom{N+d-1}{d}$ を次元とする二点間の対角が生じる。得点 $-ad$ を含めて最適化すると、幾何級数の $N$ 乗の最大項と全和が同じ指数増大率を持つため、

$$F(A)=|x|\log\frac{1}{1-e^{-a/|x|}}=\int A(P)_+\,d\nu(P)\quad(x\ne0),\qquad F((0,-a))=0.$$

正の $a$ で二階微分すれば、単位方向への射影の原点外での密度は $1/(4\sinh^2(y/2))$ となる。標準指数変数 $E$ と独立な平面標準ガウスベクトル $Z$ から $\nu=2\sum_{n\ge1}\operatorname{Law}(\sqrt{2E}Z/n)$ が得られる。原点近傍の質量は無限だが $|P|^2\nu$ は有限であり、射影からその Fourier 変換を復元できる。

<!-- cite:b74 -->[§7.4, (7.2) · pp. 49–50](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite -->

### 2. 全形式を同じだけ平行移動した層を加える

実際の信号 $z$ の代わりに独立変数 $Z$ を使い、既に読める線形結合を残したモデルを作る。追加タップによる圧力増分はこのモデルの方が大きいか等しい。実際、$Z\mapsto Z+z$ の展開で行の次数を増した費用と $z$ のタップの得点は相殺する。旧タップを元の線形形式に戻し、総行次数がその総次数と一致するセクターに限れば、新タップから $Z$ が消える。次数の選び方は多項式個で、セクターの和による損失はコピー当たり消える。

<!-- cite:b72 -->[Lemma 7.2 · p. 46](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:b76 -->[Lemma 7.6 · pp. 48–49](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite -->

$r$ 行の全形式に差 $A$ の層を加える増分は、劣加法性から $rF(A)$ 以下である。次の層の増分も最初の増分以下であり、$k$ 層目だけで $krF(A)$ の対角を得るので、$k\to\infty$ で等号となる。一行なら圧力はタップと行の差の正部の最大値に関して単調かつ劣線形で、各 $A_+$ の加算で正確に $F(A)$ 増える。Hahn–Banach と Riesz 表現による支持汎関数はすべての $A_+$ 上で一致し、測度の一意性から一行の公式を得る。

<!-- cite:b79 -->[Lemma 7.9 · pp. 51–52](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:b710 -->[Lemma 7.10 · pp. 52–53](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite -->

### 3. 線形形式を一つずつ挿入する

重み $C_j(P)$ の旧形式のうち新形式 $u$ を張る部分リスト $I$ について $g(P)=\max_I\min_{j\in I}C_j(P)$ とする。重みの降順に独立な元を加えると、すべての閾値で同時に階数を実現できる。したがって重み $A(P)$ の $u$ が階数を増す範囲は $g(P)<b\le A(P)$ で、基底重みは $(A-g)_+$ 増える。

<!-- cite:bedm -->[&#91;Edm, (17)–(22), 誌面 p. 130 / PDF p. 4&#93;](https://deltadbu.github.io/UCAS_algorithm_course/Lectures/Edmonds1971.pdf#page=4)<!-- /cite --> <!-- cite:bins -->[§7.5.3 · p. 53](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite -->

切片の同点を微小摂動で除き、旧重みの各対の差を切片が負になる向きにとる。その正部の和を挿入前後に加えると、各最小値が凸になり、両辺で同じ圧力増分が相殺する。これで一行の比較が使え、挿入による圧力増分は $\int(A-g)_+\,d\nu$ 以下となる。各タップの位置と切片で、使われた座標形式をすべて追加すると独立な一行系に戻る。積分と圧力の差は非減少で両端が零なので、途中でも零である。有限素点では各セクターに Lemma 4.3 を適用し、還元前後の基底が一致するので両側の積分が一致する。

<!-- cite:bins -->[§7.5.3 · p. 53](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:b78 -->[Theorem 7.8 · p. 51](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:b43 -->[Lemma 4.3 · pp. 30–31](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite -->

## 7. Theorem 7.12 の証明 — 共通の和を両端の電位差で表す

<!-- proof-target:6 -->証明対象：[Theorem 7.12 · p. 54](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /proof-target -->

<!-- statement:theorem-7-12 -->
### Theorem 7.12 — マスクが圧力を増やす範囲

信号 $z$ がプロファイル $g$ で読めるとは、各ラベルで多項式恒等式 $z=\sum_j x_{ij}$ が有限通りあり、各 $x_{ij}$ が凸な区分線形プロファイル $g_{ij}$ を与えるタップで読めて、$g\le\max_i\min_j g_{ij}$ となることをいう。タップのプロファイルはそのアフィン関数の最大値である。

凸な区分線形関数 $f_0,\ldots,f_r$ をとり、$j>0$ では $f_0(0)<f_j(0)$ で $f_j$ は原点近くでアフィンとする。このアフィン部分を位置・切片とする独立な行 $z_j$ を加え、$z_0=z-\sum_{j>0}z_j$ とし、各 $z_j$ に $f_j$ のタップを置く。各最大値を表すのに必要なアフィン片だけを使い、行自身の位置・切片の対ではタップを省く。これがプロファイル $f=\min_j f_j$ のマスクである。

<!-- cite:bread -->[Definition 7.11 and §7.6 · p. 54](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite -->

$f(0)<g(0)$ とする。追加前後の圧力を $R_0,R_1$、$z=0$ としたマスク単独の圧力を $R_d$ とすると、幾何学的汎関数と、信号が整の場合の Theorem 4.2 の有限素点の汎関数について、元の系にマーカーがあっても次が成り立つ。

$$R_0+R_d\le R_1\le R_0+R_d+\int(f-g)_+\,d\nu.$$

<!-- cite:b712 -->[Theorem 7.12 · p. 54](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite -->
<!-- /statement -->

![分割の和を保つグラフと両端を同一視した閉路の階数差を比較する](diagrams/mask.ja.svg)

### 1. マスク単独の寄与を分離する

マスクの行とタップの総次数が等しければ、$z_0$ から $z$ を一度でも選ぶ余地がない。このセクターは元の系と独立な零のマスクとの積になり、その積のすべての非零セクターを含む。マスク側はマーカーを持たないため圧力の加法性から下界が出る。

<!-- cite:b712proof -->[Proof of Theorem 7.12 · pp. 54–55](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:bprod -->[§7.1 · pp. 45–46](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite -->

### 2. 旧分割を保つ線形モデルを選ぶ

各表示を同じ二端点を結ぶ道とし、辺を頂点の電位差とする。各道に沿って和をとると中間の電位が相殺し、共通の差が残る。実際の信号でも部分和が電位を与える。各アフィン部分に対応する平行辺を用意し、切片をわずかに下げて同点を除き、切片和最大の全域木を行に選ぶ。木外の辺の切片は木内の対応する道の各辺より低い。各道の最小重みの最大値 $g_*$ は原点で $f(0)$ を超えるようにできるので、新しい道を加えても Theorem 7.8 の切片条件を保てる。全域木はどの体でも基底であり、Lemma 7.6 によってこのモデルの増分が上界になる。

<!-- cite:b712proof -->[Proof of Theorem 7.12 · pp. 54–55](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:b76 -->[Lemma 7.6 · pp. 48–49](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite -->

### 3. 閾値ごとに階数が一つ増す条件を読む

独立な零のマスクでは新しい道の両端を同一視して閉路とする。閾値 $b$ 以上の辺だけを残すと、新しい道が途中で切れればどちらの系でも同じ階数を加える。道がすべて残り、かつ旧グラフの両端が非連結のときに限り、元の両端を保つ系が一つ余分に階数を得る。その指示関数を積分すると

$$\int_{\mathbb R}\mathbf1_{\{g_*(P)<b\le f(P)\}}\,db=(f(P)-g_*(P))_+.$$

切片の摂動を戻すと $g_*$ の極限は $g$ 以上である。原点近くで被積分関数が一様に零となるので上界を得る。複数のマスクでも、既存の読み取りと追加したプロファイルの最大値を逐次更新すると、正規化増分の上界はその最大値の増加分の積分にまとまる。これが算術側で切片を変え、幾何側で半径を限定する際に共通に使う評価である。

<!-- cite:b78 -->[Theorem 7.8 · p. 51](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:b712proof -->[Proof of Theorem 7.12 · pp. 54–55](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:benv -->[Remark 7.13 · pp. 55–56](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite -->

## 8. Theorem 8.2 の証明 — 一つの殻から有限値のコピーを復元する

<!-- proof-target:7 -->証明対象：[Theorem 8.2 · p. 58](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /proof-target -->

<!-- statement:theorem-8-2 -->
### Theorem 8.2 — プローブの増分と深さ

$\mathbb F_q$ 上の中心ラベル付きテンソル $T$ を固定する。元のラベルの $\mathbb F_q$ 値関数を真の信号と呼ぶ。プローブ $(x,f)$ は真の信号 $x$ を、有界非負で原点近くで零となる区分線形プロファイル $f$ で要求する。$\mathcal L$ をその有限リストとする。$P=a\theta$、$a>0$、$|\theta|=1$ で $d\Lambda=d\mu(\theta)\,da/a^2$ とおく。

深さの下界は非負の区分線形関数で、非有界でも原点で正でもよい。原点を含む多面体へのコピーの支持関数とプローブの要求から、有限回の規則で下界を導く。零信号は任意の深さをもつ。下界を下げること、同一信号で最大値をとることができ、線形結合は最小値、積は下限畳み込み、$h=q^j$（$j\ge0$）乗は $hf(P/h)$ を与える。さらに $\min(f_1,f_2)\le f$ なら、深さ $f$ 以上の $x$ を形式的に $u+(x-u)$ と分け、それぞれに深さ $f_1,f_2$ を与える。

<!-- cite:b81 -->[Definition 8.1 · pp. 57–58](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite -->

順序によらない有限の増分 $C(\mathcal L)$ が存在し、$C(\varnothing)=0$ である。$\mathcal L$ の後に $x$ の深さが $g$ 以上なら

$$0\le C(\mathcal L,(x,f))-C(\mathcal L)\le\int(f-g)_+\,d\Lambda.\qquad\text{(8.1)}$$

各プロファイルに掛ける正の倍率に関して増分は同時凸である。各 $(x_i,f_i)$ に対し同次な有限読み取りのプロファイル $F_i\ge f_i$ があれば、$C(\mathcal L)$ は加法群に関するこれらの読み取りの $J$ での同時正規化増分以下である。さらに $\mathcal L$ の後に真の信号 $x_i$ の深さが $g_i$ 以上で、$T'$ が各 $x_i$ を $V_i$ に複写したものなら、原点外で正の同次区分線形関数 $\rho$ が定める殻 $\mathcal D=\{1\le\rho(P)\le q\}$ について

$$J(T')-J(T)\le C(\mathcal L)+\sum_i\int_{\mathcal D}(V_i\cdot P-g_i(P))_+\,d\Lambda(P).\qquad\text{(8.2)}$$

<!-- cite:b82 -->[Theorem 8.2 · p. 58](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite -->
<!-- /statement -->

![マスクの極限で深さを実現し、一つの殻の不足分を補って有限値を復元する](diagrams/probes.ja.svg)

### 1. 切片の摂動を先に戻す

尺度 $t$ で実際に使う関数は $f(tP)/t$ である。凸な区分線形関数の最小値で $f$ を表し、切片をわずかに下げて原点で厳密な差のあるマスクを得る。元の $J(T)$ と各零マスクの圧力を引き、$t$ を固定して摂動を零にする。二つの近似をどちらの順でも加えられ、(7.3) に基づくマスクの評価で差を抑えられるので、極限 $C_t(\mathcal L)$ は近似に依存しない。

$$\nu_t(E)=t^{-1}\nu(E/t),\qquad \frac{d\nu_t}{d\Lambda}\uparrow1,\qquad C(\mathcal L)=\limsup_{t\to\infty}C_t(\mathcal L).$$

$C_t$ は各 $f$ の $\Lambda$ 積分の和以下であり、各零マスクの圧力は倍率に関して線形なので、有限性と同時凸性を得る。

<!-- cite:b77 -->[Lemma 7.7 · pp. 50–51](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:b821 -->[§8.2.1 · p. 59](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite -->

### 2. 深さの導出を圧力の増分なしで実現する

分割には $f_1,f_2$ の両方の凸関数を集めた補助マスクを使う。既存の読み取りの誤差が $\epsilon$ なら切片を $2\epsilon$ から $3\epsilon$ だけ下げる。マスク全体は既存の読み取りより低く、正規化増分は零である。二群に分けて和をとれば所要の分割となる。各積では同じ点に移せるタップを掛け、切片を足す。有限回の導出後に誤差を零にすれば、マスクの上界から (8.1) が従う。

<!-- cite:b822 -->[§8.2.2 · p. 60](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:b75 -->[Remark 7.5 · p. 48](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:b712 -->[Theorem 7.12 · p. 54](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite -->

優越する有限読み取りを先に加えると、分割がプローブの要求を満たすためマスクの正規化増分は零となる。逆順では各セクターに中心ラベルの全列が残り、有限読み取りの正規化増分が Theorem 6.3 で非負となる。この二通りの比較で有限読み取りによる上界を得る。

<!-- cite:b831 -->[§8.3.1 · p. 61](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:b63 -->[Theorem 6.3 · p. 40](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite -->

### 3. Frobenius で殻を外側へ広げる

真の信号は $x^q=x$ を満たす。分割で導入した不定元にはこの恒等式を使えない。殻上で $g_i(P)\ge V_i\cdot P$ なら、$q^j g_i(P/q^j)$ が外側の各殻を覆う。内側を無視できるように切片を $-A/t$ としたタップを置き、$t$ を固定して外側の打切りを外す。$\nu_t$ の指数減衰で尾部は消える。各点で冪 $0,\ldots,q-1$ を残し Vandermonde 行列を反転すると、有限値の基底ベクトルが復元される。コピー当たりの得点損失 $O(1/t)$ は最後に消える。

<!-- cite:b832 -->[§8.3.2 · pp. 61–62](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:b714 -->[Lemma 7.14 · pp. 56–57](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite -->

足りない場合は、殻で $(V_i\cdot P)_+$ に等しく、その少し外で消えるプローブを追加する。(8.1) で費用を評価して余白を零にすると (8.2) の積分となる。§18 では反射から得たコピーの下界をこの式でプローブへ移す。一方、次の算術的評価では素数が $p$ と動き、Frobenius の合同式が一冪当たりどれだけの整除を与えるかを測る。

<!-- cite:b832 -->[§8.3.2 · pp. 61–62](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:bnext -->[§9.1 · p. 62](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite -->

## 9. Theorem 9.2 の証明 — 合同式を冪ごとの圧力差に変える

<!-- proof-target:8 -->証明対象：[Theorem 9.2 · p. 63](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /proof-target -->

<!-- statement:theorem-9-2 -->
### Theorem 9.2 — タグによる局所圧力の上界

数体 $F_0$ の有限素点 $v\mid p$ で $v_p(p)=1$ とし、$R_v=\{a\in F_0:v_p(a)\ge0\}$ と置く。$\pi^{p-1}=-p$ を満たす $\pi$ が体に属するとする。$1\le m<p$、$c>0$ を固定し、$d_p=(p-1)/p^2$、$\lambda=c/t$、$\beta_p=cd_p\log p$ と置く。マーカーを持たず $H$ 圧力が有限な整係数 Bose 系に、$(O,0)$ にタップを持つ信号 $x$ のマスクを有限個加えて $+$ とする。各マスクはアフィン関数 $A_i$ による $F=\min_{0\le i\le r}A_i$ で、$A_0(0)<0$、$A_0(0)<A_i(0)$ $(i>0)$。$A_i$ に専用の行 $Y_i$ $(i>0)$、$A_0$ に $x-\sum_iY_i$ のタップを置く。

証明書の途中で使う係数もすべて $R_v$ に属するものとする。各マスクについて、出発系で $x$ が $\inf_P(L(P)-F(P))>0$ を満たすタグ $n$ の証明書 $L$ を持つとする。$1\le n\le m$ はマスクごとに選び、その全切片を $n\beta_p$ 下げて $-$ を作る。データ・証明書・$c$ を固定すると、(4.3) を満たす局所汎関数 $\mathcal P$ に一様に次が成り立つ。

$$R_{\mathcal P}(+)\le R_H(-)+O(t^{-1}\log(2+t))\qquad(t\to\infty).$$

<!-- cite:c92 -->[Theorem 9.2 · p. 63](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite -->
<!-- /statement -->

![マーカーの次数が失った得点を数え、位相の係数の付値で相殺する](diagrams/tag-phase.ja.svg)

### 1. マスクの中の信号の冪を数える

マスクのタップの総次数を $d$、各行の総次数を $r_i$ とすると、非零セクターで $x$ の冪は $d-\sum_i r_i$ 個ある。$x$ を $S^nx$ に替えると、全マスクを通じたマーカー次数 $k=\sum_{\rm masks}n(d-\sum_i r_i)$ が定まる。切片は物理単位では $1/t$ 倍なので、失った得点は $k\beta_p/t$。この得点を局所側だけに戻して比較する。

<!-- cite:cexchange -->[§9.2.1 · pp. 64–65](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite -->

$e(Z)=\exp(\pi Z)$ と書く。行とタップを交換し、タップに双対な行 $U$ を用いて $e(S^nxU)$ を重みに移す。係数の差は各脚の可逆対角写像で、その因子 $\pi^j/j!$ の付値は $j$ の $p$ 進数字和を $p-1$ で割ったものに等しい。新タップの切片を少し増やすと圧力の増分は $O(\log(2+t))$ なので、交換前の最適値に近いセクターではコピー当たりの次数が $O(t\log(2+t))$ に収まる。この範囲で対角写像の局所誤差が定理の誤差になる。

<!-- cite:cexchange -->[§9.2.1 · pp. 64–65](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:cbose -->[Theorem 7.8 · p. 51](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:cmask -->[Theorem 7.12 · p. 54](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite -->

### 2. Frobenius と積の規則を位相で実現する

証明書は有限回の規則適用の記録である。検査信号 $\eta$ のタップによる読出しを $G$ とし、$\inf_P(L(P)+G(-P))>n\beta_p$ を保って証明書を逆にたどる。初めは $\eta=U$、$G(P)=-F(-P)+n\beta_p$ である。実際に読める信号の位相は得点を保って除去でき、和では位相を因数分解し、最大値では補助マスクで $\eta$ を分ける。$p$ の倍数は $md_p<1$ から必要な付値を持つ。

<!-- cite:crules -->[Definition 9.1, (9.1) · pp. 62–63](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:ctest -->[§§9.2.2–9.2.3 · pp. 65–66](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite -->

$x^p\equiv z\bmod pR_v$ で $z$ を $M$ 上で読めるとき、$L(P)=M(pP)/p$ はタグ $1$ を与える。$Z=Sx\eta$ として $e(-S^pz\eta^p)$ を挿入すると、積は $e(Z-Z^p)e(S^p(x^p-z)\eta^p)$。後者には $pd_p<1$ を使う。前者を Artin–Hasse 指数 $E_p(\pi Z)$ と次数 $p^j$ $(j\ge2)$ から始まる指数因子に分ける。$E_p$ の積表示は $p$ 進整係数なので $E_p(\pi Z)$ の次数 $j$ の係数の付値は $j/(p-1)$ 以上となる。後続因子の $Z^{rp^j}$ 係数の付値は $r((p^j-1)/(p-1)-j)\ge rp^jd_p$ を下界に持つ。ここで必要なのは拡大後も $pR_v$ による合同である。

<!-- cite:cfrob -->[§9.2.3 · p. 66](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite -->

$x,y$ のタグ $a,b$ の証明書を $L_x,L_y$、タップによる読出しを $K_x,K_y$ とする。$a+b\le m$ で畳込みが有限なら、積のタグ $a+b$ のプロファイルは次の最小値である。ここで $*$ は下限畳込みを表す。

$$\min\{(L_x*K_y)(P),(K_x*L_y)(P),K_x(0)+K_y(P)\}.$$

<!-- cite:crules -->[Definition 9.1, (9.1) · pp. 62–63](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite -->

第三項は $K_x(0)+(K_y*G)(0)>(a+b)\beta_p$ を保証する。そこで $K_x-a\beta_p$ と $K_y*G-b\beta_p$ の切片をわずかに下げて一対の行 $u,v$ を置く。重み $e(-uv)$ で $u\mapsto u-S^ax$、$v\mapsto v-S^by\eta$ と平行移動すると、元の積の位相と交差項が消え、$e(S^axv)$ と $e(S^by\eta u)$ が残る。第一・第二項でこの二つの検査を続けられる。各移動の得点は追加タップで補え、補助系の圧力差は Lemma 9.3 の誤差に収まる。

<!-- cite:cpair -->[§9.3, Lemma 9.3 · pp. 66–68](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite -->

### 3. 付値で得点を相殺し、包絡線を比較する

帰着後の重み $W$ の $S^k$ 係数は各成分で付値が $kd_p$ 以上になる。(4.3) のノルム項は $-\lambda kd_p\log p=-k\beta_p/t$ 以下となり、追加得点を相殺する。一般のマスクでは各信号の変更前後のプロファイルと零の上包絡を $E^+,E^-$ とする。タグ $n$ の証明書 $L_n$ は $E^-$ から $\min\{L_n,E^-+n\beta_p\}$ までの増加を覆う。この部分を切片を微小に下げた補助マスクで近似し、上の比較を適用する。ダミー圧力を引くと、極限で費用として残り得るのはどのタグでも覆えない増加の積分だけである。

<!-- cite:cadelic -->[Theorem 4.2 · p. 29](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:cend -->[Proof of Theorem 9.2 · p. 68](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:cenvelope -->[Corollary 9.4 · pp. 68–69](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite -->

## 10. Theorem 10.1 の証明 — 仮想スペクトル代数から有限個のマスクへ

<!-- proof-target:9 -->証明対象：[Theorem 10.1 · p. 69](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /proof-target -->

<!-- statement:theorem-10-1 -->
### Theorem 10.1 — タグの移送

$\pi$ を添加する前の不分岐素点 $v\mid p$ で、剰余体を $k$ とする。$O$ にラベル $E$ を持つ §9.1 の整係数 Bose 系と $1\le n\le m<p$、整なラベル関数 $z$、コンパクト集合 $D_0\subseteq\mathcal M$、連続関数 $g:D_0\to(0,\infty)$ を固定する。各 $P\in D_0$ について $G=g(P)$ と置く。すべての整なラベル関数 $x$ と出発系のすべてのタグ $j$ の証明書 $L$ に対し、$L(Q)>G$ となる全点 $Q\in\mathcal M$ で $x\bmod p$ がタグ $j$ を通ることを課す。この条件を満たすどの仮想スペクトル代数でも $z\bmod p$ が $P$ でタグ $n$ を通ると仮定する。

任意の $\epsilon>0$ に対し、有限回のマスク追加で $z$ に単一のタグ $n$ の証明書 $L_z$ を与えられる。各マスクのプロファイル $f_i$ とその追加直前の入力の実際の読出し $g_i$ は再尺度化した座標で固定し、次を満たす。

$$f_i(0)<g_i(0),\qquad \limsup_{t\to\infty}\sum_i\int(f_i-g_i)_+\,d\nu_t\le\epsilon,\qquad L_z(P)>g(P)\quad(P\in D_0).$$

<!-- cite:c101 -->[Theorem 10.1 · p. 69](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite -->
<!-- /statement -->

![有限個の切断でタグと位置を同時に追い、極限の反例を作る](diagrams/tag-transfer.ja.svg)

### 1. 失敗集合をセル内に閉じ込める

閾値 $G$ は目標点 $P$ ごとに選び、他の点 $Q$ でも同じ値を使う。$(O,0)$ にタップを持つ整な信号について、どのタグ $j$ の証明書も $G$ を超えない点の集合を $\Sigma_j(x)$ と置く。$\Sigma_j(x)=\varnothing$ ならコンパクト性と最大値の規則で $G$ より大きい定数の証明書があり、片側の積の規則からこの条件はイデアルを定める。$j=m$ のイデアルで割ると、不分岐性により $R_v/pR_v=k$ なので $k$ 代数を得る。

<!-- cite:cgap -->[§10.2 · p. 70](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite -->

有限個の切断 $L_i(P)=u_i\cdot P+b_i$、$b_i\ne0$ に対し、一つのマスクで $x=\sum_\sigma x_\sigma$ と分ける。各成分の非負の読出しは対応する開セル $C_\sigma$ の外で $\max_{D_0}g$ を超える。マスクの正の部分は、固定した $C>\max_{D_0}g$ と大きい $M$ について $\sum_i(C-M|L_i|)_+$ 以下である。各帯は原点を避けるから、射影密度の上界により積分は $O(1/M)$ となる。セルが互いに交わらないため $\Sigma_j(x_\sigma)\subseteq\Sigma_j(x)\cap C_\sigma$ となり、商での分割は線形関係を保つ。

<!-- cite:ccut -->[Lemma 10.2, (10.1) · pp. 70–71](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:cradial -->[Lemma 7.7 · pp. 50–51](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite -->

### 2. タグを数える点と和を実現する点を一致させる

ある $\epsilon$ で結論が偽とする。有限個の式と切断を取り、原点を通る切断は $1/j$ だけずらし、さらに全式を共通の切断で分ける。各段階 $\iota$ で総積分を $\epsilon$ 以下にしても、目標の失敗点 $P_\iota$ が残る。そうでなければ有限部分被覆と最大値で十分である。式と切断を増やし $j$ を大きくする有向集合の全終集合を含む超フィルターで $P_\iota\to P_*$ とする。$G_\iota=g(P_\iota)$ の商の超積で式が表す部分代数を取り、各 $\Sigma_a$ の点の極限をスペクトルとする。切断の変位は消え、初期条件の狭義不等式は近傍でも成立するが、$P_*\in\operatorname{spec}_n(z)$ が残る。

<!-- cite:climit -->[§10.3 · pp. 71–72](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite -->

積 $xy$ がタグ $r$ に失敗する点 $P$ を固定する。各添字での積の失敗点を $Q$ とし、対 $(\iota,Q)$ に対して元の超フィルターの条件と $Q$ が $P$ の指定近傍に入る条件を課す。スペクトルの定義によりこれらは有限交叉性を持つ。超フィルターに延長すれば、$\mathcal M$ に可算性を仮定せず $Q\to P$ を実現できる。各対で積を展開すると、$Q$ で失敗する成分対がある。各成分で失敗集合が空になる最大タグを $a_i$ とし、なければ零とする。イデアル性から $\max(a_1,a_2)<r$。一方のセルが原点を含まなければ、その因子を (9.1) の先頭に置くと第三項も閾値を超えるので、$a_1+a_2\ge r$ は不可能である。

<!-- cite:cproduct -->[§10.4, (10.2) · pp. 72–73](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:crules -->[Definition 9.1, (9.1) · pp. 62–63](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite -->

各成分の $\Sigma_{a_i+1}$ から選ぶ点は通過タグを抑える。別に、二つの読出しの下限畳込みが閾値以下であることから、閉じた加法関係で所定の和を与える点対を得る。二通りの点は各因子で同じセルにあり、極限が異なれば非零の閾値の切断で分離できてしまう。ゆえに同じ極限点対が両条件を満たす。両点が原点のときだけ最大値を使う積規則が従い、仮想スペクトル代数の全条件を満たす反例ができて仮定に反する。

<!-- cite:cproduct -->[§10.4, (10.2) · pp. 72–73](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:cspec -->[Definition 5.1 · pp. 34–35](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite -->

## 11. Theorem 11.2 の証明 — 一つのセクターで全素点の利得を比較する

<!-- proof-target:10 -->証明対象：[Theorem 11.2 · p. 76](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /proof-target -->

<!-- statement:theorem-11-2 -->
### Theorem 11.2 — センサーの活性度不等式

数体 $K$ 上で、中心ラベルを持つ $T$ の $\mathcal O_K$ 値信号 $z$ に既存のセンサーと有限個の新センサーを置く。$h_z\ge0$ は全埋込みでの対数幅の上界とする。センサーは $s=s(P)$ の凸区分線形関数 $f,g$ の最小値 $W=\min(f,g)$ を読む。$f$ の全傾きは正、$g$ は負で、$f(0)<0<g(0)$、$\max W>0$ とし、$g(0)$ を達成するアフィン片は一意とする。そこに行 $Y$ を置き、$f$ の各片で $z+Y$ を、$g$ の残りの片で $Y$ をタップする。

Theorem 4.2 の $H$ で圧力からダミー圧力を引き、新設分の増分の $t\to\infty$ での超極限を $B$ とする。新しいアフィン片 $i$ の切片について同時微分可能な点で $b_i=\partial_iB$ と置く。各 $t$ で得点込みの $H$ の値が圧力から $o_t(1)$ 以内の非零セクターを $N$ コピーで選ぶ。各センサーの総タップ次数と行次数の差、$f$ の総タップ次数をそれぞれ $tN$ で割ったものを $k,D_f$ とし、同一の非主超フィルターでの極限に上線を付す。

有限個の $v\mid p$ $(p>m)$ を選び、新しい各片に $0\le n_i(v)\le m$ 個のタグを割り当てる。正のときは、片の値が所属する節の値と $W\ge0$ に一致する活性集合が空でなく、その固定した閉近傍の $\mathcal M$ での逆像で $W$ を厳密に上回るタグ $n_i(v)$ の証明書を要求する。既存系と積分上界を任意に小さくできる仮想プログラムだけを使う。$n_v$ を正規化局所次数とすると次が成立する。$\bar k=0$ の対数項は零とする。

$$\gamma_i=\sum_vn_v n_i(v)d_p\log p,\qquad
\sum_i b_i\gamma_i\le\sum_{\rm all\ sensors}\left(\bar k h_z+\bar k\log\frac{e\overline{D_f}}{\bar k}\right).$$

<!-- cite:c112 -->[Theorem 11.2 · p. 76](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite -->
<!-- /statement -->

![活性度の配分を局所比較と結び、共通セクターに積公式を適用する](diagrams/activation.ja.svg)

### 1. 一つの行で多数のアフィン片を扱う

一コピーで $0\le a+b-e\le a$ のとき $[Y^e](z+Y)^aY^b=\binom{a}{a+b-e}z^{a+b-e}$ で、範囲外では零になる。従って全コピーで $z$ の指数は $ktN$ となる。二項係数の積は $\binom{tND_f}{tNk}$ 以下で、これが右辺の対数項を生む。成分数の対数は固定データで $O(N\log(2+t))$ だから、最大成分からユークリッドノルムへ移る誤差は $tN$ で割ると消える。$f<0$ かつ $f<g$ が $s\le s_0$ $(s_0>0)$ で成立すれば、$f$ の切片を一斉に上げて $\nu_t\{s>s_0\}\le1/s_0$ を使い、$\overline{D_f}\le1/s_0$ を得る。片の数に依存しないため、細分しても高さの主要項は増えない。

<!-- cite:csensor -->[§11.1 · pp. 73–74](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:csector -->[Lemma 11.1, (11.2) · pp. 74–75](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite -->

包絡線の比較で $B$ は各切片に単調非減少かつ局所 Lipschitz である。一つのセンサーの全切片を $u$ 動かしてもダミー圧力は不変で、同じセクターの得点は $uk$ 増す。超極限を取った後、正負両方向の差商から $\sum_{i\ {\rm on}\ W}b_i=\bar k$ を得る。非活性片の微分は零である。既存の非負の読出し $G_z$ に対し、全切片を $P_W=\sup_P(W(s(P))-G_z(P))_+$ 下げれば正規化増分は零となるため、$0\le B\le\sum_{\rm new}P_W\bar k$ でもある。

<!-- cite:cdiff -->[§11.2.1, (11.4) · p. 75](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite -->

### 2. 切片を下げる前後で最小を与える節が変わる場合

必要な $\pi$ をすべて添加し、各 $v$ の上の素点をすべて取る。重みの和は $n_v$ のままである。各片の切片を $\sigma_i=cn_i(v)d_p\log p$ 下げた後の増分を $B'_v$ とする。$E^+>E^-$ の点で変更前の上包絡を与えるセンサーを選び、その中で変更後に最小となる節を取る。この節で変更前に最大だった片 $A_i$ は $0<E^+=W\le A_i\le E^-+\sigma_i$ を満たす。有限個の片とコンパクトな台を固定して $c$ を小さくすれば、この点は $i$ の活性集合の指定近傍に入り、証明書が減少分を覆う。

<!-- cite:clocal -->[§11.2.2, (11.6) · pp. 75–77](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:cenvelope -->[Corollary 9.4 · pp. 68–69](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite -->

各 $t$ で局所汎関数の上限を取り、次いで超極限を取り、仮想プログラムの許容誤差を零にすると $\overline{\sup_{\mathcal P}(R_{\mathcal P}-R_H)}\le B'_v-B$ を得る。この局所評価のための補助行は、標数零で $c$ に依存せず選んだ共通セクター $A$ に入れない。積公式 (4.4) をこの $A$ に適用し、整性から非正となる選外の有限素点を落とす。両汎関数でセクターの得点が共通なので $(\mathcal P(A)-H(A))/N\le R_{\mathcal P}-R_H+o_t(1)$。定理の右辺を $U_{\rm all}$ と書けば、極限で $0\le\sum_v n_v(B'_v-B)+cU_{\rm all}$ となる。ここで初めて $c$ で割って $c\downarrow0$ とし、(11.5) を得る。

<!-- cite:cadelic -->[Theorem 4.2 · p. 29](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:ccommon -->[Proof of Theorem 11.2 · pp. 76–77](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite -->

### 3. 高さを超えた分を指数減衰に変える

新設の各センサーの全活性片で $\gamma_i\ge h_z+r$ $(r>0)$ とし、既存分の右辺を $U$ で抑える。$k\log(eD_f/k)\le Rk+D_fe^{-R}$ に $R=r/2$ を代入すると、Corollary 11.3 は次を与える。

$$\frac r2\sum_{\rm new}\bar k\le U+e^{-r/2}\sum_{\rm new}\overline{D_f}.$$

<!-- cite:c113 -->[Corollary 11.3, (11.9) · p. 77](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite -->

## 12. Theorem 5.5 の証明 — 素数の過剰から出力の正確な複写へ

<!-- proof-target:11 -->証明対象：[Theorem 5.5 · p. 36](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /proof-target -->

<!-- statement:theorem-5-5 -->
### Theorem 5.5 — 算術的上界

Definition 3.2 の正則データが、すべての拡大率 $s\in\mathcal H$ で素数の過剰 (3.4) を満たすとする。Theorem 4.2 の $H$ と Lemma 4.3 により $(\alpha)$ で付随する $J$ を任意に固定する。高さ・角度・規模の条件と Definition 5.3 のタグ試験を満たす任意の許容族で、低域信号の剰余を $V_i$ に、$n$ 個の出力の正確な値を $D/100$ に複写した $T^+$ について、$X\to\infty$ のとき次が成り立つ。

$$J(T^+)\le H(T)+\mathcal B_{\rm low}+o(n),\qquad e(T)\le o(1).$$

<!-- cite:c55 -->[Theorem 5.5 · p. 36](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite -->
<!-- /statement -->

![低域信号から出力へタグを移し、三段階の読出しを経て正確な基底添字を作る](diagrams/exact-copies.ja.svg)

### 1. 低域信号の費用と無限素点での寄与を別々に抑える

$X,m,n$ と有限データを固定して §11 の極限を取り、その後に $X\to\infty$ での一様評価を使う。低域信号 $x_i$ ごとに、準多項式の上界に現れるどの指数よりも大きい $A_0>1$ を取り、$\eta=\exp(-(\log m)^{A_0})$、$\rho=\eta^3$ とする。$S_i$ の対数距離 $\rho$ の網の各中心 $a$ にテント型のセンサーを置く。

$$W_a(s)=(1+\eta)v_i s-(v_i/\eta)|s-a|.$$

<!-- cite:clow -->[§12.1.1 · pp. 78–79](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite -->

上包絡は $S_i$ の $\rho$ 近傍で $v_i s$ 以上であり、正の部分の台は $O(\eta)$ 近傍に収まる。既存の読出し $h_{K_i}$ を引くと、極座標で $\int_{S_i}ds/s=\log q$ が現れ、正規化圧力の増分は $\mathcal B_{\rm low}+o(n)$ 以下になる。別に、一信号の全テントの切片を一斉に上げると、包絡線の増加を測る領域は $s\ge s_i/2,\ 2v_i s\ge h_{K_i}$ に限られる。(5.3) で $\sum_{\rm low}(1+h_i)\bar k\le2nm^{2+50\xi}$ を得る。(11.7) の $R$ を $\log m$ の十分大きな冪に取って二項係数の残差を吸収すると、(11.5) 右辺の既存分は $U\le nm^{2+60\xi}$ となる。

<!-- cite:c121 -->[Lemma 12.1, (12.1) · p. 79](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:cbudget -->[§5.2, (5.2)–(5.3) · pp. 33–34](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite -->

### 2. 最初の段階だけで素数の過剰を使う

不分岐な $p\ge X/m^{5\xi}$ と Frobenius が $h^{-1}$ の素点で、$p\sigma$ が $L^\circ$ の対数距離 $\rho$ 以内にあるとする。目標の横座標 $\sigma$ で全運動量を割り、$|\log(p\sigma/l)|\le\rho$ となる共通の $l\in L^\circ$ を取る。保持された剰余関数は同じ代表元を選んで持ち上げる。$h(x_i)^p\equiv x_i\bmod pR_v$ より、$ls(P)/\sigma\in S_i$ ならタグ $1$ のプロファイル $\max_a W_a(ps(P))/p$ は $V_i\cdot P$ 以上である。よって元の尺度で閾値を $3\sigma/4$ とすればタグ試験が適用できる。Theorem 10.1 により、この条件を満たす横座標のコンパクト集合の逆像全体で、$w=h(y)$ に $3s(P)/4$ を超えるタグ $m$ の証明書が得られる。

<!-- cite:c122 -->[Lemma 12.2 · pp. 79–80](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:c101 -->[Theorem 10.1 · p. 69](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:ctag -->[Definition 5.3 · pp. 35–36](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite -->

各尺度 $S$ に出力ごとに一つのセンサーを置き、深さ $a$ に対し $W(s)<1.1as$ $(s>0)$、中心の対数半径 $r_1$ の区間では $W(s)>0.8as$ とする。このとき $f<0$ かつ $f<g$ が $s\le S/2$ で成り立つようにする。実際、$x=s/S$ として $S(ax-C|x-1|)$ の二つの節に小さい正の二次項を加え、$[1/2,2]$ の細かい網での接線の最大値に替える。接線の誤差は接点からの距離の二乗に比例するから、各片が最大になる区間を短くできる。狭義不等式を保ったまま切片を微小に動かし、$B$ の同時微分可能点を選ぶ。

<!-- cite:chigh -->[§§12.2.1–12.2.2 · pp. 80–81](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite -->

第1段階では $a=1/2$ とし、$X^{-1}\mathcal H$ の各区間の対数中心に置く。区間の対数長の一様な下限の四分の一より小さい $r_0>0$ を取り、$W\ge0$ の領域は中心から対数半径 $r_0$ 未満に収める。これで互いに交わらない中心区間を $\asymp\log m$ 個確保できる。活性集合を対数直径 $\rho/2$ 未満に細分しておけば、片上の一点 $s$ で拡大率 $Xs$ の (3.4) に寄与する各素数が、その片の活性集合の閉近傍でも使える。従って利得は $m(\log q)/d+m^\xi$ 以上で (5.2) の高さを $r=m^\xi/2$ 以上超える。$m^{-\xi}/X\le S\le m^\xi/X$、$P_W\ll S$、$\overline{D_f}\le2/S$ と (11.9) により、全体の増分は $O(nm^{2+60\xi}/X)+o(n)=o(n)$ となる。

<!-- cite:chigh -->[§§12.2.1–12.2.2 · pp. 80–81](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:cexcess -->[Lemma 3.3, (3.4) · p. 20](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:c113 -->[Corollary 11.3, (11.9) · p. 77](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite -->

### 3. 既に読んだ区間から次の利得を作る

第2・第3段階は順に深さ $1/5,1/16$ とする。前段の互いに交わらない中心区間を $B_0$ 個、その総対数長が $2r_1B_0\gg\log m$ となるよう固定し、$s$ を小さくする。$ps\in L^\circ$ では引き続きタグ $m$ を使う。これと交わらない別の素数集合として、$ps$ が前段の中心区間の半径を半分にした部分に入る完全分解素数を取る。$w^p\equiv w$ と $0.8a_{\rm old}>1.1a$ から、以前の読出し $W_{\rm old}(ps)/p$ でタグ $1$ を得る。両集合とも、固定区間 $ps\in[A,B]$ の重み付き和はタグを掛ける前に $\log(B/A)/d$ に収束する。これは (3.3) と固定体に対する Chebotarev の漸近式を部分和に用いたもので、$m$ と先行区間を固定した後の極限である。

<!-- cite:cprop -->[§12.2.3, (12.2)–(12.3) · p. 81](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:c33 -->[(3.3) · p. 20](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:clo -->[&#91;LO, (1.1), p. 2&#93;](https://aareyanmanzoor.github.io/assets/articles/lagarias-odlyzko.pdf#page=2)<!-- /cite -->

従って利得は $m(\log q)/d-1+\kappa B_0$ 以上となる。$\kappa=r_1/(2d)$、$r=\kappa B_0/2$ とし、既存分 $U$ を固定した後に $S\le ne^{-r/2}/(1+U)$ を選べば、増分は一尺度当たり $O(ne^{-r/2}/r)$ である。第2段階で $\lceil C_0\log m\rceil$ 個の互いに交わらない中心区間を確保すれば、$C_0>12/\kappa$ で第3段階で $e^{-r/2}\le m^{-3}$ となる。完全分解素数 $\ell$ を $m^2\le\log\ell\le2m^2$ に選び、第3段階の $O(m^2)$ 個の中心区間で $\mathbb R_{>0}/\ell^{\mathbb Z}$ を覆う。各代表は $\ell$ の冪で任意に小さくでき、合計増分は $o(n)$ である。

<!-- cite:cprop -->[§12.2.3, (12.2)–(12.3) · p. 81](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:ccover -->[§12.2.4, (12.4) · p. 82](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite -->

### 4. 補間で出力値の基底を作ってから還元する

$V=D/100$ と置く。独立ラベル $z$ を整基底で半径 $e^{C_1m}$ の箱 $Z\subset\mathcal O_K$ に取り、第3段階の各センサーに節 $V\cdot P$ を追加したマスクを $z$ に置く。この補助系の圧力 $C$ は、ダミー分を引いても $C-C_{\rm dum}\ge |V|\log|Z|-o_t(1)$ を満たす。実際、異なる二元の差の絶対ノルムは $\ell$ 未満だから、$\ell$ 上の還元で箱の元は区別される。剰余体 $\mathbb F_\ell$ 上で被覆と Lemma 7.14 により $V$ に複写した後、マスクを消すと独立なラベルの二点間の値が残る。

<!-- cite:cbox -->[§12.3.1, (12.5) · p. 82](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:cfread -->[Lemma 7.14 · pp. 56–57](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite -->

標数零で $B=m^3$ コピーを取り、$w$ の値の種類を $M\le e^{O(m)}$ とする。全コピーでただ一つの補間添字 $c=1,\dots,BM+1$ を $O,V$ とこの出力の第3段階の全センサー位置で共有する。これらは有界な線分に収まる。各コピーで $O,V$ の間に半径を $1+e^{-m}$ 倍した箱 $Z'$ の独立ラベル $z'$ を加える。$C_1$ は常に $z+cw\in Z'$ となるほど大きく取る。$z'-cw=-c(w+Y)+cY+z'$ の三項は三つの節で読める。$O$ で $z'=z+cw$ に制限すると補助系の入力は $z$ に戻る。$V$ 以外の $c$ の添字は全成分が一の線形形式で消す。$V$ で次の最高次係数を抽出し、さらに $M$ 個の値で Vandermonde 変換を施すと、各 $w_j$、従って各 $y_j$ の基底が回復する。

$$[c^{\sum_j e_j}]\prod_{j=1}^B(z_j+cw_j)^{e_j}=\prod_{j=1}^B w_j^{e_j},\qquad 0\le e_j<M.$$

<!-- cite:cinterp -->[§12.3.1 · p. 83](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite -->

変更前後の圧力を $R,R'$ とすると、補助系も回収するので $B(R'+C)\le B(R+|V|\log|Z'|+C_{\rm dum})+O(m)$ となる。共有添字の費用 $O(m)$ を $B$ で割り、箱の拡大分を加えても一出力の増分は $O(m^{-2})$ である。ここで初めて $(\alpha)$ で係数を還元し、異なる出力の基底添字は残す。Lemma 4.3 で $J$ 圧力を抑え、今度は $\mathbb F_q$ 上で各 $S_i$ に Lemma 7.14 を使って低域信号の剰余を複写する。センサーをすべて消しても正規化圧力は増えず、残る $T^+$ に対して (5.6) が従う。

<!-- cite:cfinish -->[§12.3.2 · p. 83](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:creduce -->[Lemma 4.3 · pp. 30–31](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:cfread -->[Lemma 7.14 · pp. 56–57](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:cmask -->[Theorem 7.12 · p. 54](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite -->

## 13. Corollary 12.3 の証明 — タグ試験の閾値まで深さを延ばす

<!-- proof-target:12 -->証明対象：[Corollary 12.3 · p. 84](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /proof-target -->

<!-- statement:corollary-12-3 -->
### Corollary 12.3 — 深さと角度の予算

Theorem 5.5 のタグ試験を保ち、固定した $0<\tau\le1$、$0<\omega<1$ について角度の条件 (5.3) を次の (12.6) に替える。

$$\sum_i\frac{1+h_i}{s_i v_i}\int(\tau V_i\cdot P-h_{K_i}(P))_+\,d\mu(P)=O(nX^{1-\omega}).$$

低域信号の剰余は $V_i$ に保つ。この節では $T^+,e(T)$ を (5.1) の出力位置 $D/100$ を $vD$ に替えて定める。$0<v\le u_*=\tfrac{3}{4}\tau$ なら $J(T^+)\le H(T)+\mathcal B_{\rm low}+o(n)$ が成り立つ。特に (5.3) の係数 $2$ は任意の固定 $\tau'>0$ に替え、予算を定数倍してよい。このとき $\tau=\min(1,\tau')$ と取れる。

<!-- cite:c123 -->[Corollary 12.3 · p. 84](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite -->
<!-- /statement -->

![一つ前の深さの正確な出力を残して、低域側の負担の増加を相殺する](diagrams/full-depth.ja.svg)

### 1. 既に複写した出力を次の段階で読む

Theorem 5.6 と比較するには $D/100$ で十分である。この系では、到達できる深さを調べるために §12.2 の三段階を固定回数 $J_*$ だけ繰り返す。$\epsilon_j=m^{-2j/J_*}$、$u_0=0$、$u_j=u_*-5\epsilon_j$ $(1\le j\le J_*)$ とする。第 $j$ 回では前回の出力を $u_{j-1}D$ に残しておくと、$w$ を $u_{j-1}s_+$ 上で読める。したがって尺度 $S$ のセンサーが新たに必要とする分は $P_W\ll\epsilon_{j-1}S$ で済む。正確な出力を $u_jD$ に複写したら前回の出力脚と今回の高域センサーを捨てる。低域側は全回で共通の中心を使う。

<!-- cite:cpasses -->[§12.4, (12.6) · pp. 84–85](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:cdiff -->[§11.2.1, (11.4) · p. 75](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite -->

低域側のテントを $\theta_j=\tau(1-\epsilon_j)$ 倍し、目標点の横座標 $\sigma$ での閾値を $3\theta_j\sigma/4$ とする。元のタグ試験の保持条件とタグ $1$ 条件はこの閾値でも使える。微小な切片増加後もテントの正の部分は $\tau(1-\epsilon_j/2)v_i s$ 以下だから、増分を測る方向では (12.6) の被積分関数が $\tau\epsilon_jv_i s/2$ 以上になる。これにより $U\ll nX^{1-\omega/2}/\epsilon_j$ となる。

<!-- cite:cpasses -->[§12.4, (12.6) · pp. 84–85](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:cheight -->[Proof of Corollary 12.3 · p. 85](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite -->

### 2. 深さごとの損失を足し、最後に位置を戻す

三段階の深さを順に $u_*-b\epsilon_j$ $(b=2,3,4)$ とし、中心区間の対数半径を $c_1\epsilon_j$ に縮める。各深さを $a$ としたとき、$s>0$ で $W(s)/s<a+\epsilon_j/4$、中心区間で $W(s)/s>a-\epsilon_j/4$ とすれば、上側の閾値 $3\theta_j/4$、三段階の深さ、復元先 $u_j$ の間に狭義の差が残る。第1・第2段階にそれぞれ $\asymp\epsilon_j^{-1}\log m$ 個の中心区間を置き、次の段階に必要な総対数長を保つ。第3段階の被覆には $O(m^2/\epsilon_j)$ 個を使う。前回の読出しで費用に $\epsilon_{j-1}$ が掛かるので、損失は比 $\epsilon_{j-1}/\epsilon_j=m^{2/J_*}$ に抑えられる。第1段階の一出力当たりの増分は $O(m^{2/J_*}X^{-\omega/2})+o(1)$。続く二段階の余剰をそれぞれ $c_2\log m$、$c_3C_0\log m$ 以上とし、先に $2/J_*<\min(c_2/2,\omega/2)$、次に $c_3C_0/2>2+2/J_*$ と選べば、全回で出力側の総増分は $o(n)$ となる。

<!-- cite:cheight -->[Proof of Corollary 12.3 · p. 85](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite -->

低域の包絡線は同じ中心で単調に増え、差の積分が望遠和になる。還元後、$\theta_{J_*}V_i$ から $V_i$ への複写で Lemma 6.1 が与える費用は、元の予算と最後の包絡線に対応する予算の差以下である。出力の残りの移動距離 $5m^{-2}$ には、各脚の次元の対数が $O(m)$ なので (4.1) から $O(n/m)$ しか掛からない。途中の $vD$ への複写は $O$ と $u_*D$ の間にあり無料である。最後に、$\tau=\min(1,\tau')$ なら (12.6) の被積分関数は係数 $\tau'$ の角度領域で $v_i s$ 以下、外では零であり、$m^{2+50\xi}=O(X^{1-\omega})$ となる $\omega>0$ が取れる。

<!-- cite:crestore -->[Proof of Corollary 12.3 · p. 86](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:creveal -->[Lemma 6.1 · pp. 38–39](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:cmove -->[(4.1) · p. 28](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:c123 -->[Corollary 12.3 · p. 84](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite -->

## 14. Theorem 13.2 の証明 — 一つの桁に二つの信号を割り当てる

<!-- proof-target:13 -->証明対象：[Theorem 13.2 · p. 89](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /proof-target -->

<!-- statement:theorem-13-2 -->
### Theorem 13.2 — 桁回路の存在

Definition 3.2 の正則データで $q$ を十分大きく固定し、§5 と同じ $H,J$ を使う。$c=(\log q)/d,\ N=\lfloor m^{1+2\xi}\rfloor$ とし、$s>0$ で傾き $r/s$ がそれぞれ $[2,3],[1.9,3.1]$ に入る扇形を $\Omega,\Omega^+$ と書く。$\Delta=\int_\Omega s\,d\mu$ とおく。

$$m\le j<N,\qquad R=\begin{cases}m^{100}&j<N/2,\\(N-j+\log m)^{20}&j\ge N/2,\end{cases}\qquad \tau=R^{-1/2}.$$

十分大きい $X$、上の各整数 $j$ および $0\le F\le s_+,\ F|_\Omega=s,\ F|_{(\Omega^+)^c}=0$ を満たす任意の読み取りプロファイルに対し、次の回路が一様な評価付きで存在する。中心ラベル付きテンソル $T$ に $n\ge1$ レーンの整数環値の信号 $o,z$ と §5 の低域信号を備える。低域データは準多項式条件を満たし、(5.3) 左辺は $nm^{1+10\xi}$ 以下。$z$ の対数幅は $cj$ に、低位では $m\,\mathrm{polylog}(m)$、高位では $\mathrm{polylog}(R)$ を加えた値以下である。

低域信号の剰余コピーを加えたテンソルを $T_*$ とする。全てのタグ試験で $\Omega^+$ 内の $s=1$ において $h(z)$ がタグ $m$ を通過し、$T_*$ で $z-\beta_j o\bmod\alpha^N$ は Theorem 6.6 の有限回の適用で $F$ 上既知となる。さらに $o\bmod\alpha$ の同時読み取りの正規化増分を $R_o$ と書くと、

$$J(T_*)\ge H(T)+\mathcal B_{\rm low}-O(n/R),\qquad R_o(\tau F)\ge n\big(\tau\Delta\log q-O(1/R)\big).$$

<!-- cite:d131 -->[Definition 13.1 · pp. 88–89](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:d132 -->[Theorem 13.2 · p. 89](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite -->
<!-- /statement -->

![低位桁と高位桁の構成を経て桁の四条件を揃える](diagrams/digit.ja.svg)

### 1. 二つの標数で測る量を分ける

完全分解により $\mathcal O_K/(\alpha^N)\simeq\mathbb Z/q^N\mathbb Z$ であり、$(\beta_j)=(\alpha^j)$ かつ全埋込みで $|\sigma(\beta_j)|\asymp_K q^{j/d}$ と選べる。検査素数では $h$ を施してから還元するので、タグには整数環での等式が必要になる。一方、$J$ の比較では補正項が既知なら和の読み取りで $z$ を $\beta_j o$ に置き換えられる。補正項の既知性はコピーと恒等式を保つ拡大で持続する。剰余の増分下界はその桁自身のテンソル上だけで要求する。

<!-- cite:dbeta -->[(3.10) · p. 26](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:d13a -->[§§13.1–13.2 · pp. 86–88](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:d66 -->[Theorem 6.6 · p. 43](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite -->

### 2. 幅に応じて積の次数を変える

Theorem 17.1 は傾きで項を選別した積により、低位では次数 $m$ で四条件を揃え、高位では次数 $q$ で二つの増分評価と最後の積の角度情報を確保する。後者を高位桁の種と呼ぶ。Theorem 20.1 は種のレーンと $o$ を保ち、整数環で $\beta_j o$ に補正を施す。$j\ge N/2$ なら補正の分母を消すのに十分な $\alpha$ の冪があり、幅の制限内でタグと既知性を両立できる。これで全ての $j$ が尽くされる。

<!-- cite:d171 -->[Theorem 17.1 · p. 107](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:d201 -->[Theorem 20.1 · p. 129](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:d208 -->[§20.8 · p. 142](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite -->

## 15. Theorem 16.1 の証明 — 置換したコピーの増分を反射で測る

<!-- proof-target:14 -->証明対象：[Theorem 16.1 · p. 98](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /proof-target -->

<!-- statement:theorem-16-1 -->
### Theorem 16.1 — 反射による下界

$T\ge1$ とし、平面の有限集合 $O\in K_0\subseteq K_1$ と $O\in S$ をとる。$K_0$ は閉上半平面、$S$ は閉下半平面にあり、$S$ の水平軸上の点が張る区間は $[-T,T]$ と $K_0$ の水平射影を含む。$s>0$ に対し $r\le-s$ では $h_{K_0}=0$、$r\ge-Ts$ では $h_{K_1}=h_{K_0}$ とする。

$K_1$ 上の $Y\in\mathbb F_q^n$ と $S$ 上の全レーン置換 $\pi\in\mathfrak S_n$ を独立な対角ラベルとする。$V=(-1,1)$ に $b=\pi Y$ を追加したときの $J$ の増分を $C_n$ とする。次の正規化した極限が存在し、下から評価できる。

$$\lim_{n\to\infty}\frac{C_n}{n\log q}\ \ge\int_{s>0,\ s<r\le Ts}(r-s)\,d\mu=\frac12\left(\sqrt2-\frac{T+1}{\sqrt{T^2+1}}\right).$$

<!-- cite:d161 -->[Theorem 16.1 · p. 98](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite -->
<!-- /statement -->

![置換制御の費用を除き、二平面を開いて幅を比較する](diagrams/mirror.ja.svg)

### 1. 置換を共有する二平面上で極限をとる

$S$ で貼り合わせた二平面上のテンソル $U$ に対し、$U^{\otimes n}$ の第2面の非共有点を同じ置換で並べ替え、その置換のラベルを $S$ にコピーしながら全置換について和をとる。座標を元の平面に重ねた結果を $T_n(U)$ とする。

$$t_n(U)=J(T_n(U))-W(S)\log(n!),\qquad t(U)=\lim_n t_n(U)/n=\sup_n t_n(U)/n.$$

置換の部分リストを全て左移動して連結すると、ラベル費用を引いた値は減らない。二ブロックを保つ置換をリストに選ぶと $t_n$ はレーン数について超加法的で、原点から各添字を送る費用が線形上界になる。一方、二組の置換を相対置換ごとにまとめると $t$ はテンソル積について劣加法的で、片方が一面上にあれば加法的になる。

<!-- cite:d166 -->[Lemma 16.6 · pp. 103–104](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite -->

### 2. 同じ座標にある二点の距離を決める

$a=(0,1)$ で $S$ 上のラベルに応じて選んだ次元 $d'$ のベクトルを置く。ラベル数、次元 $d'\ge2$ と非零テンソルを与えるベクトル族を動かすと、ラベル費用を除いた値を $\log d'$ で割った上限は $1$ である。実際、厳密なスペクトル比較と凸分離で複数の上下界を同時に満たす測度を作り、元の面での値を固定して Jensen の等号から共通倍率を取り出す。これで $S$ に幅を加えず $a$ までの距離がこの上限以下の点を拡大空間に作れる。

<!-- cite:dg22 -->[&#91;OpenAI26i, Lemma 2.2, p. 9&#93;](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Euclidean-geometry-in-the-asymptotic-spectrum-of-tensors-November-24-2026/paper.pdf)<!-- /cite --> <!-- cite:d163 -->[Lemma 16.3 · p. 101](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:d165 -->[Claim 16.5 · p. 102](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite -->

その点への距離が上半平面内で上向きに減少すれば、短い水平線分を少し上に膨らませたときの幅の増分に対する劣モジュラ性と矛盾する。接空間で比較角と実角の等しい三角形を平坦とみなし、半周長の増分を微分すると、第一変分公式による角度の大小が逆転するためである。この単調性と $\mathrm{CAT}(0)$ の距離二乗の不等式から距離は $1$ 以上となる。

<!-- cite:d164 -->[Lemma 16.4 · pp. 102–103](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:dbhvar -->[&#91;BH99, Corollary II.3.6, 誌面 p. 185 / PDF p. 208&#93;](https://webhomes.maths.ed.ac.uk/~v1ranick/papers/bridsonhaefligerx.pdf#page=208)<!-- /cite --> <!-- cite:dbhflat -->[&#91;BH99, Proposition II.2.9, 誌面 p. 180 / PDF p. 203&#93;](https://webhomes.maths.ed.ac.uk/~v1ranick/papers/bridsonhaefligerx.pdf#page=203)<!-- /cite --> <!-- cite:d162 -->[Lemma 16.2 · p. 100](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite -->

二つの $a$ を結ぶ次元 $D'$ のワイヤ $E_{D'}$ の両端で、この上限に近いベクトル族を独立に実現する。ブロック次元を $L\ge2d'$ とし、各ラベル $c$ について行フルランク行列の対 $A,B$ に $AB^{\mathsf T}=v_c v_c^{\mathsf T}$ を課す。両側で推移的な群作用により正次数の正則二部グラフとなり、辺の計数で Hall 条件を満たす。同じ出現回数をもつラベル列に制限すると、完全マッチングで両端の順序を独立に選べる。列長、ベクトル次元の順に大きくし、近似誤差を零に送ると $t(E_{D'})=2\log D'$ となる。

<!-- cite:d167 -->[Lemma 16.7 · pp. 104–105](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:dhall -->[&#91;Hall35, Theorem 1, 誌面 p. 27 / PDF p. 2&#93;](https://deltadbu.github.io/UCAS_algorithm_course/Lectures/Hall1935.pdf#page=2)<!-- /cite -->

### 3. 反射できない点を幅の差から除く

第1面の $K_1$ と第2面の $V$ に共通の $q$ 次元対角テンソルを $U$ とする。$T_n(U)$ がコピー後のテンソルなので、$\lim_n C_n/(n\log q)=t(U)/\log q-W(K_1)$ である。$U$ への上界 $t(U)$ とワイヤの下界を同時に実現し、各面での値を保ったまま測地的な $\mathrm{CAT}(0)$ 空間へ拡大する。二つの $a$ の距離が $2$ なので、共有区間上の同じ座標 $(x,y)$ の二点間距離から $2y$ を引いた凸関数は非正で内点で零となる。したがって上半帯全体で零であり、距離二乗の凸性から二つの上半帯が一枚の平坦な帯に開く。第2面の $V$ は $V'=(-1,-1)$ に移る。

<!-- cite:dg33 -->[&#91;OpenAI26i, Proposition 3.3, p. 14&#93;](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Euclidean-geometry-in-the-asymptotic-spectrum-of-tensors-November-24-2026/paper.pdf)<!-- /cite --> <!-- cite:dg34 -->[&#91;OpenAI26i, Corollary 3.4, p. 15&#93;](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Euclidean-geometry-in-the-asymptotic-spectrum-of-tensors-November-24-2026/paper.pdf)<!-- /cite --> <!-- cite:dg43 -->[&#91;OpenAI26i, Theorem 4.3, p. 21&#93;](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Euclidean-geometry-in-the-asymptotic-spectrum-of-tensors-November-24-2026/paper.pdf)<!-- /cite --> <!-- cite:d168 -->[Lemma 16.8 · pp. 105–106](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite -->

$K_1$ 全体は帯に入るとは限らない。共有点 $D_*=(T-1,0)$ と幅の増分 $W(Z\mid A)=W(A\cup Z)-W(A)$ を使うと、単調性と劣モジュラ性から

$$\frac{t(U)}{\log q}-W(K_1)\ge W(V\mid K_1)\ge W(D_*\mid K_1)-W(D_*\mid K_0,V).$$

右辺の第1項を元の平面、第2項を開いた帯で計算する。平面の平均幅公式を凸領域に拡張した Lemma 16.2 により、差の被積分関数は $s>0,\ -Ts\le r<-s$ で $-s-r$、他で非負である。$r$ を反転すれば求める積分となる。全配置を固定してから $n\to\infty$ とするので、積分の尾の損失 $1/(2T)$ に任意の正の誤差を加えれば有限のレーン数を選べる。

<!-- cite:dg53 -->[&#91;OpenAI26i, Theorem 5.3, p. 25&#93;](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Euclidean-geometry-in-the-asymptotic-spectrum-of-tensors-November-24-2026/paper.pdf)<!-- /cite --> <!-- cite:d162 -->[Lemma 16.2 · p. 100](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:d16end -->[(16.3) · p. 107](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite -->

## 16. Theorem 17.1 の証明 — 傾きで積を選別し、低位桁を完成する

<!-- proof-target:15 -->証明対象：[Theorem 17.1 · p. 107](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /proof-target -->

<!-- statement:theorem-17-1 -->
### Theorem 17.1 — 選別した冪

十分大きな $q$ を固定した正則データで、十分大きい $X$ と (13.2) を満たす全ての $F$ に対し、$m\le j<N/2$ では Definition 13.1 の桁回路、$N/2\le j<N$ では Definition 15.3 の高位桁の種が、それぞれの一様評価付きで存在する。

種では低域信号を置かず初期値と剰余の下界を満たす。$o$ は $\mathrm{poly}(R)$ 個のパケット $w$ の符号付き和で、各項にレーン置換を許す。各 $w$ は二因子 $x,y$ と正の長さの閉傾き区間 $I_x,I_y,I_w$ をもつ。$o,x,y,w$ の対数幅は $\mathrm{polylog}(R)$、$x,y,w$ の保持多面体のサイズは準多項式で抑えられる。任意の $a_i\in I_i$ に対して

$$a_x<a_w<a_y,\qquad \frac1{2q}\le\frac{a_y-a_w}{a_y-a_x}\le\frac2q,\qquad |I_i|\le\operatorname{dist}(I_x,I_y)/q^2.$$

$M$ を $1000q\le M\le\mathrm{poly}(R)$ で端点の絶対値と間隙の逆数を抑える共通定数とする。両因子の保持多面体は各扇形外で支持関数が $M^{10}\|P\|$ 以上。$1/2\le s\le2$ で、$w$ は指定扇形の内部以外で、$xy-w$ の各分解項はその閉扇形内で、支持関数 $100$ 以上の場所に保持される。さらに置換は $\pm1000D$ で得られ、第一因子は異なるリスト項ごとに一度数えて $\sum_x\int_{\mathrm{sector}(I_x)}s\,d\mu=O(1)$ を満たす。

<!-- cite:d171 -->[Theorem 17.1 · p. 107](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:d153 -->[Definition 15.3 · pp. 97–98](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite -->
<!-- /statement -->

![入力の傾きを分離して水平成分を分配し、タグと読み取りの深さを伝える](diagrams/filtered.ja.svg)

### 1. 整数環で和を保ち、方向を分ける

二分割 $x=x_A+x_B$ の一方を大きな格子箱の自由なラベル、他方を差として作る。箱の辺長を法とする読み取りから増分の下界を、平行移動した箱の合併から上界を得る。保持多面体に加える二組の点を切断線の両側に遠く離すと、二支持関数が同時に大きい弧は短くなる。二分割を繰り返すと、指定開扇形の外で支持関数が大きい整数値の成分（パケット）に分解できる。先に別の読み取りを入れても、各分割の $H,J$ の増分は同じ基準値から所定の誤差内にある。

<!-- cite:d133 -->[§13.3 · p. 88](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:d151 -->[Lemma 15.1 · p. 95](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:d152 -->[Corollary 15.2 · pp. 96–97](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite -->

### 2. 同方向の二因子を避ける

$k=m$ または $q$ とし、$B=R^{C_0}$ を十分大きな固定指数でとる。$Y$ を負の傾きに局在させ、下半平面で与える置換を使い $b=\pi Y=u+a$ を上向きの $u$ と下向きの $a$ に分ける。$v_1=u$ から始め、次数 $i$ では次の恒等式の右辺の積をそれぞれ選別する。

$$uv_{i-1}=\pi\big(Y(\pi^{-1}v_{i-1})\big)-av_{i-1}.$$

両積で負傾斜の次数 $1$ の因子 $x$ と正傾斜の次数 $i-1$ の因子 $y$ を使える。出力の傾きは入力の傾きの水平成分による加重平均である。そこで三つの区間内に $|(a_y-a_w)/(a_y-a_x)-1/i|\le\chi=B^{-12}$ を満たす組がある出力だけ残す。符号と置換を戻し、最終段以外は上向き成分を $v_i$ とする。区間幅を間隙より十分小さくしてあるので、$s\ge B^{-2},\ r/s\in I_w$ で両因子の支持関数がともに $B^4$ 以下となる分解では $|s(P_x)/s-1/i|\le3\chi$ となる。

<!-- cite:d171a -->[§17.1 · pp. 108–109](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:d172 -->[Definition 17.2 · p. 111](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:d181eq -->[(18.1) · p. 114](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite -->

### 3. 低位桁でタグと補正を同時に伝える

低位では独立な $q$ 値ベクトル $A$ を使い $A+\lambda Y$ から始めて係数ごとに分割する。出力を $\sum_{e=0}^k C_e\lambda^e$ とすると、$o=C_k$ である。$j\ge k=m$ を使い、整数環で次の出力をとる。

$$z=\frac{\beta_j}{\alpha^k}\sum_{e=0}^k C_e\alpha^e=\beta_j o+\sum_{e<k}\beta_j\alpha^{e-k}C_e.$$

低域信号 $A+\alpha Y$ の帯を $L/k$、コピー先を $10kD$ とする。$s$ が $1/k$ の近傍なら $l\in L^\circ$ の余裕により (5.4) が使え、剰余から $A$ も分かる。各段で $s/i$ の区間の両端を少しずつ削れば、先の分配誤差を吸収できる。両水平成分が正なのでタグは加算される。次数未満の係数の各項には必ず片方の次数未満の係数が現れ、既知の深さ $1$ が下限畳み込みで保たれる。したがって $s=1$ でタグ $m$ を得るとともに、斉次性から補正は $s_+\ge F$ 上既知となる。

<!-- cite:d173 -->[§17.3.4 · p. 111](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:d181 -->[Lemma 18.1 · pp. 115–116](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:d181low -->[§18.1.3 · p. 116](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite -->

### 4. 増分評価と高位桁への引渡し

分割の増分誤差の総和は一レーン当たり $O(B^{-120})$。低位の $A$ のコピーを分割前に加えれば、独立対角の幅の増分が正確に $\mathcal B_{\rm low}$ を与える。高位では $Y$ のみから始め、最後の $i=q$ の選別で種の角度条件を得る。第一因子は二組の扇形分割にしか由来しないので、その積分和は有界である。各段の対数幅の増加が $O(\log^2 B)$ に収まり、低位の許容幅と高位の種の $\mathrm{polylog}(R)$ をともに満たす。

<!-- cite:d174 -->[§17.4 · pp. 111–113](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:d153 -->[Definition 15.3 · pp. 97–98](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite -->

両範囲で入力保持集合の支持関数は $s>0$ で $W_0\max(0,s+r,-T_0s-r)$、$T_0=B^{120},\ W_0=B^{5000}$ である。第3項を省いた上半平面の集合を $K_0$ とし、制御用の水平区間を $\pm B^{6000}$ まで延ばすと反射評価が適用できる。十分な有限レーン数を選ぶと、分割後も $b$ のコピーによる一レーン当たりの増分は $(\log q)\int_{s>0,r>s}(r-s)\,d\mu-O_q(B^{-120})$ 以上となる。次の Proposition 18.3 がこの下界から $o$ の剰余に必要な評価を導き、両構成を完成する。

<!-- cite:d173in -->[§17.3.1 · p. 110](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:d174 -->[§17.4 · pp. 111–113](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:d183 -->[Proposition 18.3 · p. 118](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite -->

## 17. Proposition 18.3 の証明 — 深さの差分商から同時読み取りの下界へ

<!-- proof-target:16 -->証明対象：[Proposition 18.3 · p. 118](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /proof-target -->

<!-- statement:proposition-18-3 -->
### Proposition 18.3 — 上側の錐での同時飽和

§17 のいずれの構成でも、$o$ の剰余 $\bar o\in\mathbb F_q^n$ に線形部分が独立な $1\le d'\le n$ 個のアフィン形式を施した値を $y_a$ とする。$T_*$ 上でそれらを斉次プロファイル $f_a$ で読み取る際の基準値を引いた同時増分を $J_y(f_1,\ldots,f_{d'})$ とする。ここで $\Gamma_+=\{s>0,r>s\}$ とし、本節に限り $c=B^{-60}$ はプローブの尺度を表す。全ての選択と $\lambda>0$ に一様に次が成り立つ。

$$\frac{J_y(f_1,\ldots,f_{d'})}{n}\ge\frac{\log q}{n}\sum_{a=1}^{d'}\int_{\Gamma_+}\min\{f_a,\lambda s\}\,d\mu-O_q(\lambda B^{-2}+c).$$

<!-- cite:d183 -->[Proposition 18.3 · p. 118](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite -->
<!-- /statement -->

![接線に沿って選別した冪を復元し、共通の積分を消去する](diagrams/saturation.ja.svg)

### 1. 入力の深さを次数に比例させる

$\eta=B^{-2},\ \sigma=B^{-45}$ とおく。区間 $[1,q]$ で $(1-3q\eta)t+\eta t^2$ を幅 $B^{-50}$ 以下の格子上で折れ線補間した関数を $\psi$ とする。各 $Y$ に $c\psi(s)$ を与え、区間外で線形に零に落とすプローブ列を $\mathcal X$ とする。次数 $i$ の主要な各信号の深さは、端を少し削った帯で $ci\psi(s/i)$ 以上となる。積の分解で二因子の次数当たりの水平成分の加重平均が $s/i$ なので、凸性が下限畳み込みに対する下界を与える。

<!-- cite:d181 -->[Lemma 18.1 · pp. 115–116](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:d182a -->[§18.2.1 · pp. 116–117](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite -->

### 2. 接線からの深さの余りをイデアルにする

$\mathbb F_q$ 上で深さを $c$ 単位で測る。格子の一辺を延長した直線に小さな傾斜補正を加え、次数 $i$ で $\ell_i(P)=A_0s+iC_\ell-(\sigma/T_0)(2T_0s+r)$ とする。$\ell_i$ 以上の深さをもつ式の空間を $\mathcal D_i$、さらに $\zeta=B^{-40}$ 以上の余裕がある空間を $\mathcal N_i$ とする。次数と運動量の同時加法性から $\mathcal N_i\mathcal D_j\subseteq\mathcal N_{i+j}$ であり、何度置換しても余裕を使い減らさない。

<!-- cite:d183i -->[§18.3.1 · p. 120](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite -->

各信号を形式的に $z=z^*+z^{\rm rem}$ と分ける。接点 $t_0$ から $|s/i-t_0|\ge B^{-15}$ 離れると、二次式の曲率と分割時の罰則により、選んだ $z^*$ の深さ評価には上の余裕がある。積の深さにこの余裕がない場合は、両因子が同時に浅い分解を選べる。両者が残りの狭い区間に入るため、水平比が許容誤差 $\chi=B^{-12}$ 内にあり、寄与する出力区間は全て選別を通る。逆に残された出力から因子をたどるとずれは $O(k\chi)$ を含むが、余りの深さを大きくした幅 $B^{-3}$ の区間に収まる。したがって捨てた区間を保持多面体で排除し、各積で $\sum_{\rm retained}w^*\equiv x^*y^*$ を得る。

<!-- cite:d183loc -->[Claim 18.4 · p. 121](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:d183mult -->[(18.14) · pp. 122–123](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite -->

置換行列の成分は真の直交冪等元であり、上向き成分の積に下向き成分は寄与しない。このため選別後も $o^*\equiv(u^*)^k$。$k$ は $q$ の冪なので、フロベニウスの加法性と真の信号に対する $u^k=u$ を用いると

$$o-b=\big(o^*-(u^*)^k\big)+o^{\rm rem}-(u^{\rm rem})^k-a.$$

形式変数を含む $(u^*)^k$ は $u^*$ に置き換えられない。余り二項にはそれぞれ $P,P/k$ での深さを使い、$a$ には下向きの支持条件を使う。傾斜補正と必要な増加量の和は $O_q(k\sigma)=o(\zeta)$ である。各格子区間の評価の最大をとると $1+2\eta\le s/k\le q-2\eta,\ 1+2c\le r/s\le T_0$ において $o-b$ の深さは $c(1+\sigma)k\psi(s/k)$ 以上となる。

<!-- cite:d183pow -->[§18.3.4 · p. 123](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:d182 -->[Lemma 18.2 · p. 117](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite -->

### 3. 差を取ってから小さい尺度で割る

$o$ の全レーンを $\lambda\Phi$ で調べる列を $\mathcal O(\lambda)$ と書く。$\Phi$ は上記の領域の内側で $k\psi(s/k)$ に等しく、縁で零に落ちる (18.6) のプロファイルである。次の量を比較する。

$$E(\lambda)=\frac{C(\mathcal X,\mathcal O(\lambda))}{n},\quad D_0=\int_{\Gamma_+}s\,d\mu\int_1^q\psi(t)\frac{dt}{t^2},\quad D_+=(\log q)\int_{\Gamma_+}s\,d\mu.$$

尺度 $c$ では出力のプローブは既に無料で、入力側の負傾斜の錐を反射すると上界に $cD_0$ が現れる。尺度 $c(1+\sigma)$ では Lemma 18.2 により出力の深さが $b$ に移る。殻 $1\le k^{-1}\max\{s,T_0^{-1}\|P\|_\infty\}\le q$ 上でコピーを完成する費用を評価すると、深さ零の主項は (17.4) の反射下界と相殺する。元の深さで節約した $cD_0$ に加え、深さの増分に対応する節約が残る。

$$\begin{aligned}E(c)&\le cD_0+O_q(B^{-120}),\\ E(c(1+\sigma))&\ge cD_0+c\sigma(D_+-O_q(\eta))-O_q(B^{-120}).\end{aligned}$$

<!-- cite:d182b -->[§18.2.2 · pp. 117–118](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:d82 -->[Theorem 8.2 · p. 58](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:d174 -->[§17.4 · pp. 111–113](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite -->

先に $D_0$ を $D_+$ で近似すると、差分商に $O_q(\eta/\sigma)$ が混入する。共通項を消してから $c\sigma=B^{-105}$ で割ることで、割線の傾きは $D_+-O_q(B^{-2})$ 以上となる。凸性で大きい尺度へ延ばし、入力プローブを最後に加えた費用を引くと $C(\mathcal O(\lambda))/n\ge\lambda D_+-O_q(\lambda B^{-2}+c)$。小さい尺度では非負性で足りる。

<!-- cite:d182c -->[§18.2.3 · pp. 118–119](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite -->

### 4. 有限個の読み取りに戻す

$\Gamma_+$ の外で零となり $\Phi$ を上から抑える斉次プロファイル $G\le s_+$ を選び、Theorem 8.2 で全座標の共通読み取り $\lambda G$ に移る。アフィン形式を可逆座標変換に延長し、共有値の一つだけに平行移動を加えれば局所全単射となる。残りの座標に零プロファイルを補い、Theorem 6.3 の変更費用を引くと主張の最小値が現れる。分母は常に元の $n$ である。全座標で $f_a=\tau F,\ \lambda=\tau$ とすれば $\Omega$ 上では最小値が $\tau s$、誤差は $O_q(1/R)$ となる。

<!-- cite:d183proof -->[Proposition 18.3 · pp. 118–119](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:d63 -->[Theorem 6.3 · p. 40](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite -->

## 18. Theorem 20.1 の証明 — 角度による変位で高位桁を補正する

<!-- proof-target:17 -->証明対象：[Theorem 20.1 · p. 129](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /proof-target -->

<!-- statement:theorem-20-1 -->
### Theorem 20.1 — 高位桁の構成

十分大きい $q$ を固定した正則データと十分大きい $X$ に対し、$F$ は (13.2) を満たし、$N/2\le j<N$ とする。Definition 15.3 の任意の高位桁の種から、レーンと信号 $o$ を保ってテンソルを拡大し、Definition 13.1 の桁回路が得られる。具体的に $z=\beta_j o-\mathcal R$ として、各レーンで

$$\max_\sigma|\sigma(\mathcal R)|=o(q^{j/d}).$$

この評価で高位の対数幅を保つ。$F\le s_+$ なので、低域信号の剰余を加えると $\mathcal R\bmod\alpha^N$ は $s_+$ 上、従って $F$ 上既知になる。全てのタグ試験で $h(z)$ が $\Omega^+$ 内の $s=1$ でタグ $m$ を通過する。

<!-- cite:d201 -->[Theorem 20.1 · p. 129](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:d131 -->[Definition 13.1 · pp. 88–89](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite -->
<!-- /statement -->

![ビットの冪等性から多重度を確保する項と差し引く補正項を分ける](diagrams/clock.ja.svg)

### 1. 方向の変化で一回の乗算の寄与を測る

種の各パケット $w$ について、第一因子 $x$ をその扇形に局在させた成分を整数基底で二進展開し、各ビット $b$ を $y$ に掛ける。$a=\max I_x,\ g=\min I_y-a$ とし、$\ell(P)=(r-as)/g$ とおく。乗数の扇形では $-s/q^2\le\ell\le0$、始点の $y$ の扇形では $\ell/s\ge1$、終点の $w$ の扇形では $\ell/s\le1-1/(2q)$。そこで角度ごとに時刻 $t=s/\ell$ を測る。式が不安定な領域では分母を下から抑え、値を切り詰め、十分細かい扇形セルで時刻を標本化する。

<!-- cite:d201a -->[§20.1 · pp. 130–131](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:d202 -->[§20.2 · pp. 131–132](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite -->

ここからは $k=\lceil m(\log m)^3\rceil,\ v_0=1/(100qk)$ とする。$0.9\le s\le1.1$ で目標扇形に到達する長さ $2k$ 以下の経路では、支持条件から全中間点で $0.8\le s,\ell\le1.2$ が成り立つ。時刻の総変位は $1/(3q)$ 以上で、各乗数の水平成分を $s_i$ とすれば各変位は $s_i/2$ から $2s_i$ の間に誤差 $o(v_0)$ で収まる。これで角度の分割だけから水平成分を検査できる。

<!-- cite:d206a -->[§20.6.1 · pp. 137–138](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite -->

### 2. 変位の平均から一つの因子を取り出す

セルの直和に作用する可換な乗算作用素 $M_i$ に対し、$\lambda_i^2=0$ の可換変数を使う。$\prod_i(1+\lambda_i M_i)$ を、各ブロックの変位を次数で割った値の区間別に、大きい区間が左に来る順で因数分解する。変位と次数は経路に沿って加法的なので、積の比は加重平均になる。低次数の寄与を除いた各ブロックの所属区間が一意に定まり、逆因子 $W_I$ も同じ区間に台をもつ。

<!-- cite:d191 -->[§19.2 · pp. 125–126](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite -->

特定の一因子の全ブロックが区間 $I$ より低ければ、その因子を右端に移して低い側の因子に吸収できる。したがってその変数を含む $W_I$ の係数は零となる。高い側も左端で同様である。一般にも一因子を指定し、その片側のブロックを含まない経路表示を選べる。各因子を個別に切断した後には可換性が失われ得るため、この順序が必要となる。

<!-- cite:d192 -->[Lemma 19.2 · pp. 126–127](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite -->

ビット乗算 $M^2=M$ には $P(X)=\sum_{u=k}^{2k-1}\binom{2k-1}u X^u(1-X)^{2k-1-u}$ を使う。$P(M+Y)$ の定数項は $M$、次数 $1,\ldots,k-1$ は零である。$v_0$ 未満の遅い因子を $S$、それ以上の速い因子の逆を $W$ とし、添字を指定した出現回数、$a_i=[X^i]P$ とすれば

$$M=\sum_{n=1}^{2k-1}a_n S_n+\sum_{i=k}^{2k-1} W_i\big(-a_i+(1+(-1)^i)a_i M\big).$$

遅い項の変位は $2kv_0<1/(3q)$ なので目標に届かない。後半には速い因子の出現が少なくとも $k$ 回ある。

<!-- cite:d193 -->[Lemma 19.3 · pp. 127–128](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite -->

### 3. 補正項を整数環で実現する

速い側を $I=[v,2v)$ に二進分割し、検査パラメータ $l$ の範囲も $[d_0,2d_0]$ に分ける。どちらも区間数は $O(\log m)$ なので、最多の出現を含む一つの $I$ で、各検査区間に $2m$ 個ずつ因子を割り当てられる。独立な剰余代表 $A$ を用い、各割当先で次の展開を行う。

$$r_0=\lfloor m^\xi\rfloor,\qquad \gamma=\beta_{r_0},\qquad L_A=\gamma b+A,\qquad b=L_A/\gamma-A/\gamma.$$

$A/\gamma$ が $m$ 個未満の項を残し、それ以上の項を補正として引く。補正項 $e$ の分母をもつ因子数を $d_e$ とすれば $r_0d_e\le2kr_0=o(N)\le j$ が十分大きい $m$ で成り立つ。そこで分子だけを整数環で計算し、終端セルでの和 $R_e$ に整数環の元 $\beta_j/\gamma^{d_e}$ を掛ける。各経路に少なくとも $m$ 個の小さな分子があるので、対数幅では $\frac{m r_0\log q}{d}$ の節約が $k\,\mathrm{polylog}(m)$ の損失を上回る。

局在成分を $x_+=\sum_b c_b b$、同じ種類の項をまとめた整数係数を $C_e$ と書く。(20.3) で各パケットを次のように補正し、元の置換と符号を施して足すと $z$ になる。

$$\beta_j w-\sum_b c_b\sum_{e\in\mathrm{Correction}(b)} C_e\frac{\beta_j}{\gamma^{d_e}}R_e.$$

<!-- cite:d203 -->[§20.3 · pp. 132–133](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:d204 -->[§20.4 · pp. 133–135](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite -->

同一因子の出現数別に計算を共有し、出現数が同じ項だけを加える。低域信号 $L_A$ は同じ第一因子、ビット、二つの区間に対し再利用でき、種の積分和により (5.3) の左辺は $nm^{1+10\xi}$ 以下となる。剰余コピーは $A$ 自身を復元するので独立対角としてちょうど許容量を使い、全分割の増分誤差は $O(n/R)$ に収まる。元の剰余読み取りを拡大の前後で比較すれば、その下界も保たれる。

<!-- cite:d194 -->[Lemma 19.4 · pp. 128–129](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:d202 -->[§20.2 · pp. 131–132](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:d204 -->[§20.4 · pp. 133–135](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite -->

### 4. 検査素数で残した項にタグを付ける

共役して還元すると $\gamma$ は単元となる。点 $P$ で二つの値が一致するとは、差の最終スペクトルが $P$ を含まないことをいう。$0.9\le s\le1.1,\ r/s\in I_w$ では保持条件から $w$ と $xy$ が一致する。さらに $x-x_+$ のスペクトルは半径 $M^{-10}$ の球内にあり、その点を $P$ から引いても傾きは $g/(2q)$ 未満しか動かない。$I_y$ との隔たりを越えず、原点近くにも戻れないので、積則により $xy$ と $x_+y$ も一致する。

<!-- cite:d205 -->[§20.5 · pp. 135–137](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite -->

線形切断の列を $D$、成分和を $\Sigma$ と書くと $\Sigma D=1$ である。乗算 $M_u$ を使った $T_u=DM_u\Sigma$ は $T_uT_v=T_{uv}$ を満たし、ビットの冪等性も保つ。実際の整数分割と線形切断の誤差のスペクトルは原点近傍から始まり、各段で $\ell$ が僅かしか増えず、目標の $\ell>0.7$ に達しない。よって終端では行列計算と整数回路の正規化結果が一致する。

<!-- cite:d205 -->[§20.5 · pp. 135–137](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:d202lem -->[Lemma 20.2 · pp. 136–137](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite -->

残した項では $l$ を含む区間に少なくとも $m$ 個の $L_A/\gamma$ がある。指定した各因子を $s\le v/4$、$v/4\le s\le8v$、$s\ge8v$ に切る。端の成分が一つでもあれば、その位置で Lemma 19.2 と変位評価が両立しない。全て中間なら $s_i=d_0v/8$ として $ls\in(s_i,qs_i)$、剰余コピー先との内積も閾値を超える。各因子が原点以外でタグを一つずつ加えるため、最後のスペクトルから目標が除かれる。補正を引いた後、置換が動かす水平成分は高々 $(3/4)/1000$ なので $s=1$ での結論は保たれる。

<!-- cite:d201eq -->[(20.1) · p. 131](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:d203lem -->[Lemma 20.3 · p. 138](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:d206c -->[§20.6.3 · p. 139](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite -->

### 5. 剰余環では一つの補助ラベルで補正を消す

$\mathcal O_K/(\alpha^N)$ 値の信号を $H_0=10\ell_+$ 上既知の信号で割った加群を使う。乗数は全て $H_0$ 上既知である。$I_x$ の扇形では $\ell\le0$、外では保持多面体の支持関数が $H_0$ 以上だからである。よって $H_0*H_0=H_0$ と積則により各乗数はこの商に作用する。各開セルの外で大きい既知プロファイルをもつ成分の和は商内で直和となる。他の全成分を引くとセル内部でも既知性が決まるからである。次数 $2k$ まで補助分割を用意し、次数ごとに別の直和因子に置けば、乗算後のセル成分が一意に定まる。作用素は可換だが次数が移るため、ここでビットの冪等性は仮定しない。

<!-- cite:d207 -->[§§20.7.1–20.7.2 · pp. 139–141](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite -->

低域の剰余コピーで $A$ が復元されると、その既知プロファイルは全方向で $(mM)^{35}\|P\|$ 以上となる。したがって商での $A$ の乗算で非零のブロックの変位は絶対値が $v_0$ 未満である。各補正にはこの因子が少なくとも一つあり、Lemma 19.2 により窓係数が消える。終端セルで $H_0\ge s_+$、その外で保持条件を使えば $R_e$ は $s_+$ 上既知である。$\beta_j/\gamma^{d_e}$ は整数環で計算してから還元するので、剰余環での除算は生じない。

<!-- cite:d204lem -->[Lemma 20.4 · p. 141](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:d207end -->[§20.7.4 · pp. 141–142](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite -->

## 19. Theorem 5.6 の証明 — 桁を組み合わせて余分な出力だけを残す

<!-- proof-target:18 -->証明対象：[Theorem 5.6 · p. 36](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /proof-target -->

<!-- statement:theorem-5-6 -->
### Theorem 5.6 — 幾何学的構成

Definition 3.2 の正則データで $q$ を十分大きく固定する。Theorem 4.2 の任意の $H$ と Lemma 4.3 で $(\alpha)$ においてこれに対応する任意の $J$ に対し、Definition 5.3 の許容族で次を満たすものが存在する。

$$e(T)\ge\frac{\Delta\log q}{100}A-o(A),\qquad A=\lfloor\sqrt{\log m}\rfloor,\qquad \Delta=\frac12\int_2^3\frac{dt}{(1+t^2)^{3/2}}>0.$$

$q$ の下限は帯の選択前に定められ、素数の過剰条件 (3.4) は用いない。

<!-- cite:d56 -->[Theorem 5.6 · p. 36](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite -->
<!-- /statement -->

![桁の差の共有費用を比較し、繰上がりの二種類の損失を抑える](diagrams/assembly.ja.svg)

### 1. 整数環で差を三つの共有値と繰上がりに分ける

$L_0=m^{10},\ a=L_0(2,-1),\ b=L_0(-3,1)$ として、$K_y=\operatorname{conv}\{O,a,b\}$ に長さ $m,A$ の独立な二つの対角ラベル $Y_0,Y_1$ を保持する。$D,2D-a,2D-b$ へ原点から伸びる三線分を使うと、読み取りプロファイルは

$$F=\min\{s_+,(2s-a\cdot P)_+,(2s-b\cdot P)_+\},\qquad I_F=\int F\,d\mu=\Delta+O(m^{-10}).$$

各桁回路の独立なコピーをとってレーン数を共通の倍数 $n$ に揃える。次の $w$ を $\alpha^N$ を法として共有し、三つの共有値の代表を $U_i$ とする。

$$y=Y_0+\beta_mY_1,\qquad w=y-\sum_{j=m}^{N-1}z_j,\qquad C=\frac{w-\sum_{i=1}^3U_i}{\beta_N}\in\mathcal O_K.$$

$C$ を $D$ にコピーする。$s=1$ で $h_{K_y}>3/4$ なら元のコピーがタグを与える。それ以外では $\Omega^+$ 内にあり、三線分の終点と $D$ の内積は全て $1$ 以上である。よって $w$ の整数環での等式に $h$ を施してから還元し、桁のタグを加味すれば $h(y)$ がタグ $m$ を通過する。$y$ の対数幅は $(m+A)(\log q)/d+O_K(1)$、低域データの費用は $nNm^{1+10\xi}\le nm^{2+12\xi}$ なので許容条件を満たす。

<!-- cite:d141 -->[§14.1 · pp. 89–90](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:d141lem -->[Lemma 14.1 · p. 90](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite -->

### 2. 既知の差を除いてから各桁を読む

$v>0$ とし、最終コピーを $vD$ に移した超過を $e_v(T)$ とする。$H$ の上界では共有の正規化増分に $nNI_F\log q$、整数の繰上がりに $n\log|\mathcal C|$ を計上する。$\mathcal C$ は $C$ の一成分の共通値域である。$J$ の下界ではこの繰上がりのコピーを捨て、最終コピーから $Y_1$ だけを復元する。$\Omega$ 上で $h_{K_y}=0$ なので、独立な $Y_1$ の追加だけで少なくとも $nAv\Delta\log q$ を得る。

<!-- cite:d143 -->[Proposition 14.3 · p. 91](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:d143upper -->[(14.7) · p. 91](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite -->

補正の既知性により、各 $z_j$ を $\beta_j o_j$ に置き換えても読み取りの増分は同じである。最初の $m$ 桁で独立な $Y_0$ を共有し、その後の位置 $j$ では直前までの共有値 $U_i^{(<j)}$ を使う。

$$\sum_{i=1}^3u_{i,j}\equiv C_j-o_j\pmod\alpha,\qquad C_j=\frac{y-\sum_{m\le k<j}\beta_k o_k-\sum_iU_i^{(<j)}}{\beta_j}\bmod\alpha.$$

直前までの合同式が分子の可除性を保証する。必要なのは $(\beta_j)=(\alpha^j)$ であり、隣接する生成元の再帰関係は要らない。この $C_j$ は先の整数の繰上がり $C$ と異なり、新しい桁のテンソル $T_{j*}$ から独立である。レーン内やレーン間の成分の独立性は仮定しない。

<!-- cite:d143reads -->[§14.3 · pp. 91–93](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:d66 -->[Theorem 6.6 · p. 43](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite -->

### 3. 小さい尺度で繰上がりを与え、等倍に戻す

各桁の初期比較と読み取りに一レーン当たりの誤差 $b_j,\varepsilon_j\ge0$ を許し、$0<\tau_j\le1$ とする。すなわち $J(T_{j*})\ge H(T_j)+\mathcal B_j-nb_j$、$\tau_j F$ での $o_j$ の読み取りの増分は $n(\tau_j\Delta\log q-\varepsilon_j)$ 以上とする。先に $C_j$ を同じ尺度で与えると、$C_j-o_j$ と $o_j$ の読み取りは互いに他方を無料にし、後者の増分は独立性から変わらない。零で消える凸関数を等倍へ外挿すると誤差は $\varepsilon_j/\tau_j$、補助読み取りを外す損失は高々 $\tau_j I_F\log q$ となる。

<!-- cite:d142 -->[Lemma 14.2 · p. 91](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:d63 -->[Theorem 6.3 · p. 40](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:d143err -->[(14.2)–(14.3) · p. 90](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite -->

先頭の独立ラベルは少なくとも $nm\Delta\log q$ を与える。共有の基準値は群の位数の対数に線形なので、全桁で足すと一括した場合と一致する。両汎関数の初期ラベルと基準値が相殺され、共有に要する費用の主項も $\Omega$ 上で相殺される。これが Proposition 14.3 の組合せ評価である。

$$e_v(T)\ge vA\Delta\log q-N(I_F-\Delta)\log q-\log|\mathcal C|-\sum_{j=m}^{N-1}\left(b_j+\frac{\varepsilon_j}{\tau_j}+\tau_j I_F\log q\right).$$

<!-- cite:d64 -->[Corollary 6.4 · p. 41](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:d143 -->[Proposition 14.3 · p. 91](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:d143reads -->[§14.3 · pp. 91–93](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite -->

### 4. 三つの精度を使い分けて極限をとる

$L_*=\lceil\exp((\log\log m)^2)\rceil$ とし、始点 $m,\lceil N/2\rceil,N-L_*$ で三つの区間に分ける。各区間の始点 $j_i$ の回路を独立に複製し、$z$ に代数的整数 $\beta_j/\beta_{j_i}$ を乗じる。タグと補正の既知性は保たれ、剰余信号は変わらない。各区間で始点の精度を使うと $b_j,\varepsilon_j=O(1/R)$ で、$\tau_j=R^{-1/2}$ により一桁の損失は $O(\tau_j)$。総和は $O(Nm^{-50}+N^{-9}+L_*^{-9})=o(1)$、扇形外の損失も $N(I_F-\Delta)=o(1)$ である。

<!-- cite:d144 -->[§14.4 · pp. 93–94](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:d132 -->[Theorem 13.2 · p. 89](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite -->

$c=(\log q)/d$ と戻す。$\beta_N$ で割ると第 $j$ 桁の主要な大きさには $e^{-c(N-j)}$ が掛かる。前二区間ではそれぞれ $N/2,\ L_*$ 以上離れ、対数幅の余分な $m\,\mathrm{polylog}(m),\ \mathrm{polylog}(m)$ を吸収できる。最後の区間では余分な幅自体が $O((1+\log\log m)^{C_0})$ で済む。代表の幅と整数格子点数から $\log|\mathcal C|=o(A)$。$v=1/100$ で主張が従う。この同じ族に素数過剰の下で Theorem 5.5 を適用すれば、$A\to\infty$ による発散が上界 $o(1)$ と矛盾する。

<!-- cite:d144 -->[§14.4 · pp. 93–94](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:d208 -->[§20.8 · p. 142](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite -->

## 20. Corollary 1.2 の証明 — アーベル分解と Brauer 誘導

<!-- proof-target:19 -->証明対象：[Corollary 1.2 · p. 1](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /proof-target -->

![Hecke 因子を上の体のゼータ関数に含め、Artin 関数の整数指数の積に戻る](diagrams/hecke-artin.ja.svg)

### 1. 有限位数の Hecke 指標と Dirichlet 指標

数体 $k$ の有限位数 Hecke 指標は、類体対応により有限アーベル拡大 $K/k$ の指標として実現される。$G=\operatorname{Gal}(K/k)$ とし、各 $\chi\in\widehat G$ に原始 Hecke 関数を対応させると、

$$\zeta_K(s)=\prod_{\chi\in\widehat G}L(s,\chi).$$

開臨界帯ではすべての因子が正則なので、ある因子の零点は積の零点となり、Theorem 1.1 から臨界線上にある。有限個の Euler 因子を除くと、加わる因子は $1-\omega(N\mathfrak p)^{-s}$、$|\omega|=1$ の形で、零点は $\Re s=0$ に限られる。$k=\mathbb Q$ では Dirichlet 指標が含まれ、非原始指標についても開臨界帯で同じ結論を得る。

<!-- cite:acor -->[§20.8 · p. 142](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:acf -->[&#91;Neu, Theorem VI.6.1, 誌面 p. 395 / PDF p. 404&#93;](https://www.math.utoronto.ca/~ila/Neukirch_Algebraic_number_theory.pdf#page=404)<!-- /cite --> <!-- cite:afact -->[&#91;Neu, Corollary VII.10.5, 誌面 p. 524 / PDF p. 532&#93;](https://www.math.utoronto.ca/~ila/Neukirch_Algebraic_number_theory.pdf#page=532)<!-- /cite --> <!-- cite:aab -->[&#91;Neu, Theorem VII.10.6, 誌面 p. 526 / PDF p. 534&#93;](https://www.math.utoronto.ca/~ila/Neukirch_Algebraic_number_theory.pdf#page=534)<!-- /cite --> <!-- cite:ahol -->[&#91;Neu, Corollary VII.8.6, 誌面 p. 503 / PDF p. 511&#93;](https://www.math.utoronto.ca/~ila/Neukirch_Algebraic_number_theory.pdf#page=511)<!-- /cite -->

### 2. Artin 関数の極に何が残るか

今度は任意の有限 Galois 拡大 $K/k$ と、その群 $G$ の有限次元複素表現の指標 $\psi$ をとる。Brauer 誘導は、部分群 $U_i$ の一次指標 $\chi_i$ と整数 $n_i$ で $\psi=\sum_i n_i\operatorname{Ind}_{U_i}^G\chi_i$ と表す。Artin の公式により

$$L(s,\psi,K/k)=\prod_i L(s,\chi_i,K/K^{U_i})^{n_i}.$$

各因子は中間体上の有限位数 Hecke 指標に帰着する。負の指数があるので極は生じ得るが、零点も極も開臨界帯内では前段の因子の零点でしか生じない。さらに固定した $K/k$ については、Proposition 3.4 の位数の不等式により $\zeta_K$ だけの結論で十分である。いずれの議論も臨界線上の極を排除せず、Artin 正則性予想の証明にはならない。

<!-- cite:acor -->[§20.8 · p. 142](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:abr -->[&#91;Neu, VII.10.3–10.4, 誌面 p. 522 / PDF p. 530&#93;](https://www.math.utoronto.ca/~ila/Neukirch_Algebraic_number_theory.pdf#page=530)<!-- /cite --> <!-- cite:a34 -->[Proposition 3.4 · p. 21](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:hcor -->[Corollary 1.2 · p. 1](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite -->

## 21. 外部入力と他の原稿との関係

| 参照した結果 | この記事での参照箇所 |
|---|---|
| <!-- cite:hbom -->[&#91;Bom74, §II, Theorem 1, (6)–(7), 誌面 pp. 236–239 / PDF pp. 4–7&#93;](https://www.numdam.org/article/SB_1972-1973__15__234_0.pdf#page=4)<!-- /cite --> | [曲線との比較（背景）](#proof-overview-step-4) |
| <!-- cite:arec -->[&#91;Neu, VII.10.2–10.4, 誌面 pp. 521–522 / PDF pp. 529–530&#93;](https://www.math.utoronto.ca/~ila/Neukirch_Algebraic_number_theory.pdf#page=529)<!-- /cite --> · <!-- cite:aab -->[&#91;Neu, Theorem VII.10.6, 誌面 p. 526 / PDF p. 534&#93;](https://www.math.utoronto.ca/~ila/Neukirch_Algebraic_number_theory.pdf#page=534)<!-- /cite --> · <!-- cite:ahol -->[&#91;Neu, Corollary VII.8.6, 誌面 p. 503 / PDF p. 511&#93;](https://www.math.utoronto.ca/~ila/Neukirch_Algebraic_number_theory.pdf#page=511)<!-- /cite --> · <!-- cite:afact -->[&#91;Neu, Corollary VII.10.5, 誌面 p. 524 / PDF p. 532&#93;](https://www.math.utoronto.ca/~ila/Neukirch_Algebraic_number_theory.pdf#page=532)<!-- /cite --> · <!-- cite:ahil -->[&#91;Neu, Proposition VI.6.9, 誌面 p. 399 / PDF p. 408&#93;](https://www.math.utoronto.ca/~ila/Neukirch_Algebraic_number_theory.pdf#page=408)<!-- /cite --> | [正規閉包へ零点を移し、桁の底を固定する](#proof-1-step-1) |
| <!-- cite:alod -->[&#91;LO, (1.1), p. 2&#93;](https://aareyanmanzoor.github.io/assets/articles/lagarias-odlyzko.pdf#page=2)<!-- /cite --> | [正規閉包へ零点を移し、桁の底を固定する](#proof-1-step-1) |
| <!-- cite:alop -->[&#91;LO, (3.3)–(3.6), pp. 10–11&#93;](https://aareyanmanzoor.github.io/assets/articles/lagarias-odlyzko.pdf#page=10)<!-- /cite --> · <!-- cite:aloc -->[&#91;LO, Lemma 4.1, p. 16&#93;](https://aareyanmanzoor.github.io/assets/articles/lagarias-odlyzko.pdf#page=16)<!-- /cite --> | [局所合同が指定する共役類と留数の符号](#proof-1-step-2) |
| <!-- cite:aloh -->[&#91;LO, (5.5)–(5.9), pp. 18–19&#93;](https://aareyanmanzoor.github.io/assets/articles/lagarias-odlyzko.pdf#page=18)<!-- /cite --> · <!-- cite:alob -->[&#91;LO, Lemmas 5.4, 5.6, 6.2, pp. 20, 22, 25&#93;](https://aareyanmanzoor.github.io/assets/articles/lagarias-odlyzko.pdf#page=20)<!-- /cite --> | [最右の零点を仮定せずに一つの寄与を分離する](#proof-1-step-3) |
| <!-- cite:ahoe -->[&#91;Hoe, Theorem 2, 誌面 p. 16 / PDF p. 4&#93;](https://userpages.cs.umbc.edu/lomonaco/f08/643/hwk643/Hoeffding.pdf#page=4)<!-- /cite --> | [全伸縮率で同じ代表を使う](#proof-1-step-4) |
| <!-- cite:aunit -->[&#91;Neu, Theorem I.7.3, 誌面 p. 40 / PDF p. 53&#93;](https://www.math.utoronto.ca/~ila/Neukirch_Algebraic_number_theory.pdf#page=53)<!-- /cite --> | [主項を全埋込みでの高さに合わせる](#proof-1-step-5) |
| <!-- cite:bach -->[&#91;OpenAI26b, Theorem A.1(1)–(3), p. 6&#93;](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Adelic-comparison-for-tensors-and-Hodge-filtrations-December-11-2026/paper.pdf)<!-- /cite --> | [有限個の条件を全虚拡大上で満たす](#proof-2-step-1) |
| <!-- cite:bgeom -->[&#91;OpenAI26i, Lemmas 2.1, 2.3, pp. 9–10&#93;](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Euclidean-geometry-in-the-asymptotic-spectrum-of-tensors-November-24-2026/paper.pdf)<!-- /cite --> | [Lemma 6.1](#proof-3-step-1) |
| <!-- cite:bhes -->[&#91;Hes, Lemmas 8, 12, pp. 6, 8&#93;](https://math.mit.edu/~larsh/papers/s03/wittsurvey.pdf#page=6)<!-- /cite --> | [Lemma 6.5 → Theorem 6.6](#proof-3-step-3) |
| <!-- cite:bedm -->[&#91;Edm, (17)–(22), 誌面 p. 130 / PDF p. 4&#93;](https://deltadbu.github.io/UCAS_algorithm_course/Lectures/Edmonds1971.pdf#page=4)<!-- /cite --> | [線形形式を一つずつ挿入する](#proof-4-step-3) |
| <!-- cite:clo -->[&#91;LO, (1.1), p. 2&#93;](https://aareyanmanzoor.github.io/assets/articles/lagarias-odlyzko.pdf#page=2)<!-- /cite --> | [既に読んだ区間から次の利得を作る](#proof-10-step-3) |
| <!-- cite:dg22 -->[&#91;OpenAI26i, Lemma 2.2, p. 9&#93;](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Euclidean-geometry-in-the-asymptotic-spectrum-of-tensors-November-24-2026/paper.pdf)<!-- /cite --> | [同じ座標にある二点の距離を決める](#proof-13-step-2) |
| <!-- cite:dbhvar -->[&#91;BH99, Corollary II.3.6, 誌面 p. 185 / PDF p. 208&#93;](https://webhomes.maths.ed.ac.uk/~v1ranick/papers/bridsonhaefligerx.pdf#page=208)<!-- /cite --> · <!-- cite:dbhflat -->[&#91;BH99, Proposition II.2.9, 誌面 p. 180 / PDF p. 203&#93;](https://webhomes.maths.ed.ac.uk/~v1ranick/papers/bridsonhaefligerx.pdf#page=203)<!-- /cite --> | [同じ座標にある二点の距離を決める](#proof-13-step-2) |
| <!-- cite:dhall -->[&#91;Hall35, Theorem 1, 誌面 p. 27 / PDF p. 2&#93;](https://deltadbu.github.io/UCAS_algorithm_course/Lectures/Hall1935.pdf#page=2)<!-- /cite --> | [同じ座標にある二点の距離を決める](#proof-13-step-2) |
| <!-- cite:dg33 -->[&#91;OpenAI26i, Proposition 3.3, p. 14&#93;](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Euclidean-geometry-in-the-asymptotic-spectrum-of-tensors-November-24-2026/paper.pdf)<!-- /cite --> · <!-- cite:dg34 -->[&#91;OpenAI26i, Corollary 3.4, p. 15&#93;](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Euclidean-geometry-in-the-asymptotic-spectrum-of-tensors-November-24-2026/paper.pdf)<!-- /cite --> · <!-- cite:dg43 -->[&#91;OpenAI26i, Theorem 4.3, p. 21&#93;](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Euclidean-geometry-in-the-asymptotic-spectrum-of-tensors-November-24-2026/paper.pdf)<!-- /cite --> · <!-- cite:dg53 -->[&#91;OpenAI26i, Theorem 5.3, p. 25&#93;](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Euclidean-geometry-in-the-asymptotic-spectrum-of-tensors-November-24-2026/paper.pdf)<!-- /cite --> | [反射できない点を幅の差から除く](#proof-13-step-3) |
| <!-- cite:acf -->[&#91;Neu, Theorem VI.6.1, 誌面 p. 395 / PDF p. 404&#93;](https://www.math.utoronto.ca/~ila/Neukirch_Algebraic_number_theory.pdf#page=404)<!-- /cite --> · <!-- cite:afact -->[&#91;Neu, Corollary VII.10.5, 誌面 p. 524 / PDF p. 532&#93;](https://www.math.utoronto.ca/~ila/Neukirch_Algebraic_number_theory.pdf#page=532)<!-- /cite --> · <!-- cite:aab -->[&#91;Neu, Theorem VII.10.6, 誌面 p. 526 / PDF p. 534&#93;](https://www.math.utoronto.ca/~ila/Neukirch_Algebraic_number_theory.pdf#page=534)<!-- /cite --> · <!-- cite:ahol -->[&#91;Neu, Corollary VII.8.6, 誌面 p. 503 / PDF p. 511&#93;](https://www.math.utoronto.ca/~ila/Neukirch_Algebraic_number_theory.pdf#page=511)<!-- /cite --> | [有限位数の Hecke 指標と Dirichlet 指標](#proof-18-step-1) |
| <!-- cite:abr -->[&#91;Neu, VII.10.3–10.4, 誌面 p. 522 / PDF p. 530&#93;](https://www.math.utoronto.ca/~ila/Neukirch_Algebraic_number_theory.pdf#page=530)<!-- /cite --> | [Artin 関数の極に何が残るか](#proof-18-step-2) |

### 003 の零点排除領域と 382 の二つの役割

003 の Theorem 1.1 は、$\mathbb Q(\sqrt{-3})$ 上の有限位数 Hecke $L$ 関数とすべての Dirichlet $L$ 関数について、$\Re s>7/8$ で零点を排除し、主指標の $s=1$ の極を許す。本稿の Corollary 1.2 は、開臨界帯ではこれらの零点を $\Re s=1/2$ に限定し、有限位数 Hecke 指標の基礎体を任意の数体に広げる。§1.1 はこの強化を述べており、§3 の素数和の過剰を導くときに先の零点排除を仮定しない。

<!-- cite:eqrh -->[&#91;OpenAI26QR78, Theorem 1.1, p. 4&#93;](https://github.com/openai/math/blob/1581d4cbdd69a0faf34b2089614fe2a814316a6a/preprints/The-Quasi-Riemann-Hypothesis-September-30-2026/paper.pdf)<!-- /cite --> <!-- cite:eprior -->[§1.1 · p. 1](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:hcor -->[Corollary 1.2 · p. 1](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite -->

382 からの直接入力は、全虚数体 $E$ ごとに幾何学的汎関数 $H_E$ と局所汎関数の分布を与えるアデール比較である。有限個の条件に現れる数体・係数と $\mathbb Q(i)$ を含む $E$ を選べば、この比較を各部分体に制限できる。本稿の Theorem 4.2 はコンパクト性を使い、根を添加しても同じ $H$ で評価できるようにする。

<!-- cite:ecmp -->[&#91;OpenAI26b, Theorem A.1(1)–(3), p. 6&#93;](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Adelic-comparison-for-tensors-and-Hodge-filtrations-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:eadelic -->[Theorem 4.2, (4.3)–(4.4) · pp. 29–30](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite -->

382 のガウス切断公式は、アデール比較の証明ではパリティ検査で幾何学的汎関数の値が保たれることを示す。一方、本稿の §6 では、和が零となる分割とその複写が有限アーベル群の部分群をなすため、切断行列の階数から基準値が係数体によらないことを見通せる。本稿はこの基準値を (6.2) で直接計算する。

<!-- cite:ecut -->[&#91;OpenAI26a, Theorem A.1, p. 92&#93;](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Arithmetic-tensor-geometry-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:eparity -->[&#91;OpenAI26b, Lemma A.11, pp. 23–24&#93;](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Adelic-comparison-for-tensors-and-Hodge-filtrations-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:ebase -->[§6, Theorem 6.3(2), (6.2) · pp. 37, 40–41](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite -->

382 の外積の計算では各列を一つのコピーで高々一度しか使えないのに対し、§7 の対称代数では各変数を任意の非負整数乗で使える。そこで (7.3) では原点近傍で質量が無限の測度を扱い、切片の狭義不等式によりその近傍で被積分関数を零にする。

<!-- cite:ewedge -->[&#91;OpenAI26a, Theorem B.1, p. 97&#93;](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Arithmetic-tensor-geometry-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:ebose -->[§7, Theorem 7.8, (7.3) · pp. 45, 51](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite -->

### Lean の五つの命題と原稿との対応

[公式の形式化範囲](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/lean/docs/384.md)にある比較用の五つの宣言を、指定された解答モジュールと照合した。[Main](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/lean/OAI/NumberTheory/ExtendedRiemannHypothesis/Main.lean#L14-L25) は $\Re s>1$ で $(s-1)\zeta_K(s)$ に一致し、$g(1)\ne0$ を満たす整関数 $g$ の存在と、開臨界帯での零点がすべて臨界線上にあることを示す。[有限比較の結論](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/lean/OAI/NumberTheory/ExtendedRiemannHypothesis/Comparison/CriticalLine.lean#L22-L37) には次の四入力が集まる。

[素数和の過剰](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/lean/OAI/NumberTheory/ExtendedRiemannHypothesis/Primes/Theorem.lean#L47-L129)では、反例の体を正規閉包に埋め込み、その像を固定する元にわたる留数の和から、ある Frobenius 級数が極を持つことを導く。紙面の Proposition 3.4 による正規閉包のゼータ関数への零点の移送を迂回する。[桁に使う素数](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/lean/OAI/NumberTheory/ExtendedRiemannHypothesis/Primes/Digit/Exists.lean#L77-L132)は、ノルムが任意に大きい素数となる単項素イデアルと、その冪の生成元・剰余代表の大きさの制御を供給する。

<!-- cite:eprime -->[Proposition 3.4, (3.5)–(3.7) · pp. 21–22](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:esplit -->[§3.6, (3.10) · p. 26](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite -->

[算術的上界](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/lean/OAI/NumberTheory/ExtendedRiemannHypothesis/Activation/Theorem.lean#L64-L123)は、形式化で調整した条件の下で、素数和の過剰が起こる十分大きな尺度における出力一つ当たりの余剰（gain）を $5$ 以下に抑える。[幾何学的下界](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/lean/OAI/NumberTheory/ExtendedRiemannHypothesis/Comparison/UnboundedGain.lean#L22-L34)は、同じ $H,J$ に対して任意の下界を実現する。有限な上界 $B$ を超える $R$ を選び、両評価が同時に成り立つ尺度で矛盾を得る。紙面の Theorem 5.5 は $\limsup e(T)\le 0$ の形である。

<!-- cite:ecomparison -->[Theorems 5.5–5.6 · pp. 36–37](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite -->

[Dedekind 版](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/lean/ComparatorChallenges/ExtendedRiemannHypothesis.lean#L98-L112)は $\mathbb C\setminus\{1\}$ 上で正則で、$\Re s>1$ で定義級数に一致する任意の $Z$ を対象とする。[解答](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/lean/OAI/NumberTheory/ExtendedRiemannHypothesis/FormalConjectures.lean#L221-L262)は $K$ を $\mathbb C$ 内に移し、イデアルのノルムを保つ対応を使って、解析接続の一意性から $Z(s)=g(s)/(s-1)$ を得る。[通常のリーマン予想](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/lean/ComparatorChallenges/ExtendedRiemannHypothesis.lean#L49-L59)は [有理数体の場合](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/lean/OAI/NumberTheory/ExtendedRiemannHypothesis/Main.lean#L23-L25)から従う。

<!-- cite:hmain -->[Theorem 1.1 · p. 1](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite -->

[有限位数 Hecke 指標](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/lean/ComparatorChallenges/HeckeArtin.lean#L55-L70)と[有限 Galois 群の有限次元複素表現](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/lean/ComparatorChallenges/HeckeArtin.lean#L86-L109)について、[解答](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/lean/OAI/NumberTheory/ExtendedRiemannHypothesis/Main.lean#L27-L45)は任意の有限個の Euler 因子を除いた有理型接続を与える。開臨界帯で臨界線を外れれば両者とも正則かつ非零で、Hecke 側は臨界線上でも正則である。Artin 側では臨界線上の極を排除しない。

<!-- cite:hcor -->[Corollary 1.2 · p. 1](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:hfinish -->[§20.8 · p. 142](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite -->

[原始 Dirichlet 指標](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/lean/ComparatorChallenges/ExtendedRiemannHypothesis.lean#L73-L85)の場合、法 $q>1$ では[円分体の一次元 Artin 表現](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/lean/OAI/NumberTheory/ExtendedRiemannHypothesis/FormalConjectures.lean#L59-L154)に特殊化する。$p\mid q$ の因子を除き、$p\nmid q$ では算術的 Frobenius から分母 $1-\chi(p)p^{-s}$ を得る。[関数等式と非消滅](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/lean/OAI/NumberTheory/ExtendedRiemannHypothesis/FormalConjectures.lean#L156-L208)を使い、$\Re s\ge1$ とその反射領域を除くことで自明でない零点を開臨界帯に帰着し、$q=1$ では通常のリーマン予想を使う。

比較用ファイルの証明欄は `sorry` であり、[三宣言](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/lean/ComparatorChallenges/ExtendedRiemannHypothesis.json)と[二宣言](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/lean/ComparatorChallenges/HeckeArtin.json)の設定がそれぞれ解答モジュールを指定する。ここでの確認は宣言・定義と上記の証明箇所の読解に限る。Lean のビルド、比較器の再実行、全依存モジュールの検査は行っていない。

## 22. 原典を読む入口と確認範囲

<!-- reading-list -->
- [§§2.1–2.4 · pp. 7–11](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf) — 行列式の限界、曲線上の非消滅、独立な一桁と階数の対応を比べる。
- [Table 2.2 · p. 18](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf) — 素数の役割、汎関数、桁の精度と読み取りの記号を引く。
- [§§3.2–3.4 · pp. 21–25](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf) — 巡回部分群への制限から零点の選択と、伸縮に共通の基本領域へ進む。
- [§5.4 · pp. 36–37](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf) — 両評価の量化順序と、素数和の過剰が必要になる側を先に確かめる。
- [§§6–8 · pp. 37–62](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf) — 有限値と冪を結ぶ圧力の計算、プローブからコピーを回復する手順を追う。
- [§§9–12 · pp. 62–86](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf) — タグごとの局所評価、積公式による冪の抑制、標数ゼロでの補間を追う。
- [§§13–14 · pp. 86–94](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf) — 一桁が満たす条件と、繰上がりを含む複数の桁の合成を確認する。
- [Theorem 17.1 · pp. 107–108](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf) — 方向を制限した積から低位桁と高位桁の出発点を得る。
- [Theorem 20.1 · pp. 129–130](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf) — 高位桁で多重度を回復し、剰余の読み取りを保つ補正を確認する。
- [§20.8 · p. 142](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf) — 同一族での矛盾に続き、Hecke と Artin の零点・極の議論を読む。
<!-- /reading-list -->

原稿は OpenAI の全145頁の配布版を参照した。表紙に日付はなく、配布パスの日付は2026年12月11日である。主要な主張と、素数和の過剰から算術的上界に至る帰着、桁の構成から幾何学的下界に至る帰着、同一族での比較、系の証明を、上記の箇所で照合した。曲線上の議論は方法の比較に用いた。

照合は説明した箇所に限る。すべての補助評価や極限の一様性、各桁の回路に対する全場合の検算、外部入力の証明の独立検証は行っていない。Lean については公開された宣言と関連する証明箇所を読み、原稿との対応を調べた。ビルドと比較器の再実行は行っていない。

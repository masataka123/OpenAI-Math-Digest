# The abc conjecture

**Counting exceptional intervals, bounding the last exception and finding the least multiplier**

The manuscript bounds $\log c$ by $(1+\varepsilon)\log R$ plus a constant, where $R$ is the product of the distinct prime factors. Comparing many exceptions at widely separated heights bounds the number of intervals containing them. Starting with just one exception, congruences at auxiliary primes give a bound on its height. Over number fields and on curves, contacts with moving linear factors count just once per prime.

## 1. Main results

### Theorem A

**Effective abc.** For coprime positive integers satisfying $a+b=c$, write $R=\operatorname{rad}(abc)=\prod_{p\mid abc}p$. Set $\operatorname{tow}_0(t)=t$ and $\operatorname{tow}_{j+1}(t)=2^{\operatorname{tow}_j(t)}$. For every real $\varepsilon>0$, put $N_\varepsilon=1+\lceil1/\varepsilon\rceil$. Then

$$
T_\varepsilon=\operatorname{tow}_6(10^{15}N_\varepsilon),\qquad
c\le\max\{T_\varepsilon,R^{1+\varepsilon}\}.
$$

Thus $K_\varepsilon=T_\varepsilon$ works in $c\le K_\varepsilon R^{1+\varepsilon}$. For rational positive $\varepsilon$ the least multiplier $K_\varepsilon^{\min}$ is computable.

<!-- cite:effective -->[Theorem A · p. 1](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-abc-conjecture-December-11-2026/paper.pdf)<!-- /cite -->

### Theorem B

**Moving binary forms.** Fix integers $d\ge1,r\ge3$ and a real $\eta>0$. For every number field with $[K:\mathbb Q]\le d$, every squarefree binary form $F$ of degree $r$ over $K$ and every $P\in\mathbb P^1(K)$ with $F(P)\ne0$,

$$
(r-2-\eta)h(P)\le N_K^{(1)}(F,P)+C_{d,r,\eta}(1+h(F)+\delta_K),\qquad
\delta_K=\frac{\log|\operatorname{Disc}K|}{[K:\mathbb Q]}.
$$

Here $h$ is absolute logarithmic projective height with the maximum norm also at infinity, and $h(F)$ is the height of the coefficient vector. At each finite prime $\mathfrak p$ make the coefficients and coordinates primitive separately. If $\bar F(\bar P)=0$, include $\nu_K(\mathfrak p)=\log\mathrm N\mathfrak p/[K:\mathbb Q]$ once in $N_K^{(1)}$. Taking $F=XY(X+Y)$ gives abc over every fixed number field.

<!-- cite:moving -->[Theorem B · p. 2](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-abc-conjecture-December-11-2026/paper.pdf)<!-- /cite -->

### Theorem C

**Marked curves.** Let $C\subset\mathbb P^m_K$ be a smooth geometrically integral curve of degree $N$ and genus $g$ over a number field $K$, cut out scheme-theoretically by nonzero homogeneous forms $F_1,\ldots,F_u$, allowing an empty list. Let $D$ be a finite Galois-stable set of geometric points on $C$. For every $\eta>0$ and $P\in C(K)\setminus D$,

$$
\left(\frac{2g-2+\#D}{N}-\eta\right)h(P)
\le N^{(1)}_{D,K}(P)+O(H+\delta_K),\qquad
H=1+\sum_i h(F_i)+\sum_{Q\in D}h(Q).
$$

In a finite Galois extension splitting the marks, reduce primitive coordinates at a place over $\mathfrak p$. If the reduction of $P$ agrees with any mark, count the base weight $\nu_K(\mathfrak p)$ once. The implied constant depends only on $\eta$ and upper bounds on $[K:\mathbb Q],m,N,u,\#D,\deg F_i$. The manuscript makes no claim of effectivity for the error constants in Theorems B and C.

<!-- cite:curves -->[Theorem C · p. 2](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-abc-conjecture-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:context -->[§1.4 · pp. 3–4](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-abc-conjecture-December-11-2026/paper.pdf)<!-- /cite -->

### Theorem D

**Exceptional height ranges.** Fix $0<\eta<1$. For an integer $j\ge0$, call $j$ exceptional if a triple as in Theorem A satisfies $c\in I_j=[2^{2^j},2^{2^{j+1}})$ and $\log R\le(1-\eta)\log c$. The number of exceptional indices is at most $\exp(\exp(\exp(C/\eta)))$ for an effectively computable absolute constant $C$. One can take $C=10^{12}$.

<!-- cite:ranges -->[Theorem D · p. 3](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-abc-conjecture-December-11-2026/paper.pdf)<!-- /cite -->

## References on the arrows

<!-- reference-guide -->
Unprefixed theorem, lemma, section and equation numbers refer to [The abc conjecture](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-abc-conjecture-December-11-2026/paper.pdf). External inputs use the following keys.

- [OpenAI26b](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Vojtas-conjecture-and-strong-Bombieri-Lang-December-11-2026/paper.pdf) OpenAI — *Vojta’s conjecture and strong Bombieri–Lang*: Effective truncated Vojta inequality and numerical bound for the three-marked line. 2026-12-11.
- [OpenAI26d](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Adelic-comparison-for-tensors-and-Hodge-filtrations-December-11-2026/paper.pdf) OpenAI — *Adelic comparison for tensors and Hodge filtrations*: Local and global comparison of tensors over a totally imaginary field. 2026-12-09.
- [OpenAI26g](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Euclidean-geometry-in-the-asymptotic-spectrum-of-tensors-November-24-2026/paper.pdf) OpenAI — *Euclidean geometry in the asymptotic spectrum of tensors*: Precedents for moving indices and copying a shared label. 2026-11-24.

Each citation gives the result and pages. When printed pagination differs from the PDF position, both are shown. GitHub previews do not automatically jump to the cited page.
<!-- /reference-guide -->

## 2. Proof of Theorem A — An explicit bound from a single sum

<!-- proof-target:1 -->Proof target：[Theorem A · p. 1](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-abc-conjecture-December-11-2026/paper.pdf)<!-- /proof-target -->

**Proof route.** Section 1.4 recalls the Stewart–Yu estimate $\log c\ll R^{1/3}(\log R)^3$. The aim is a bound linear in $\log R$ with coefficient arbitrarily close to $1$. The general theorem in [Vojta’s conjecture and strong Bombieri–Lang](../vojta-strong-bombieri-lang/article.en.md) gives a computable multiplier. Its Appendix A gives an explicit threshold that bounds the search for the optimum. The independent [interval count](#proof-2) uses a [finite obstruction](#proof-3) that also leads to [moving forms](#proof-4) and [curves](#proof-5).

<!-- cite:context -->[§1.4 · pp. 3–4](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-abc-conjecture-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:line -->[§13.2 · p. 59](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-abc-conjecture-December-11-2026/paper.pdf)<!-- /cite -->

![Separate the computable multiplier from the explicit threshold and use the latter to find the optimum.](diagrams/effective.en.svg)

### 1. The three-marked line and exceptional denominators

Take $X=\mathbb P^1_{\mathbb Q}$ and $D=[0]+[1]+[\infty]$ with their three sections on $\mathbb P^1_{\mathbb Z}$. The boundary has normal crossings and there are no excluded finite primes. Using $dt/(t(t-1))$ identifies $K_X+D$ with $[\infty]$. Give this bundle and the ample $\mathcal O(1)$ the same coordinate sections. At $x=[a:c]$ both heights are $\log c$, the residue field is $\mathbb Q$ and the discriminant term vanishes. Reductions to $0,1,\infty$ detect the primes of $a,b,c$ respectively, so the truncated count is $\log R$.

For rational $\varepsilon>0$ take degree bound $1$ and tolerance $\eta=\varepsilon/(1+\varepsilon)$. Outside a computable finite set $Z$ one gets $(1-\eta)\log c\le\log R+C$. Dehomogenize a nonzero equation vanishing on $Z$, clear denominators and let $L$ be the absolute leading coefficient. The rational root theorem gives $c\mid L$ on the exceptional set, hence $\max\{L,3^{\lceil(1+\varepsilon)C\rceil}\}$ works everywhere. For a real increment one can first choose a smaller positive rational increment.

<!-- cite:vojta -->[&#91;OpenAI26b, Theorem A, p. 2&#93;](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Vojtas-conjecture-and-strong-Bombieri-Lang-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:line -->[§13.2 · p. 59](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-abc-conjecture-December-11-2026/paper.pdf)<!-- /cite -->

### 2. Approximate a single violation at many primes

The numerical version in the companion paper applies directly for real $\varepsilon>0$. If $c$ exceeded both terms in the maximum, then $\log R<(1-1/N_\varepsilon)\log c$. The final dimension estimate of Lemma 3.2 here lets one impose vanishing in the directions $X,Y,X+Y$ at a cost of less than $1/100$ of the dimension per direction. This yields an auxiliary polynomial retaining the multiplicities in the product.

Passing divisibility to matrices of Taylor coefficients gives a first matrix small at infinity and a second with a large common divisor. At each auxiliary prime $\ell$ a small integer matrix reproduces their difference modulo $\ell^b$. The tensor $U$ of auxiliary blocks therefore recovers the tensor $U'$ with the target difference adjoined to high precision at each prime. The height of $U'$ is small compared with the product of the total prime weight and the minimum precision. The local approximation lemma bounds the increase in the geometric functional by less than $1/m_*$. This replaces [averaging over many triples](#proof-3-step-2), and leads to the contradiction in Theorem 3.1 of the companion paper. Here the jets kill each helper matrix at its own point and recover the identity from the first matrix at the prescribed target. The resulting Theorem A.1 in the companion paper gives exactly $c\le\max\{T_\varepsilon,R^{1+\varepsilon}\}$. Both terms are at least $1$, so their product also bounds $c$.

<!-- cite:count -->[Lemma 3.2, (3.2) · pp. 13–14](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-abc-conjecture-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:three -->[&#91;OpenAI26b, Appendix A, p. 97&#93;](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Vojtas-conjecture-and-strong-Bombieri-Lang-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:approx -->[&#91;OpenAI26b, Lemma 5.1, pp. 27–28&#93;](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Vojtas-conjecture-and-strong-Bombieri-Lang-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:simulation -->[&#91;OpenAI26b, (5.8), p. 29&#93;](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Vojtas-conjecture-and-strong-Bombieri-Lang-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:one -->[&#91;OpenAI26b, Theorem 3.1, pp. 16–17&#93;](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Vojtas-conjecture-and-strong-Bombieri-Lang-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:helpers -->[&#91;OpenAI26b, Appendix A, pp. 99–100&#93;](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Vojtas-conjecture-and-strong-Bombieri-Lang-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:numerical -->[&#91;OpenAI26b, Theorem A.1, p. 96&#93;](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Vojtas-conjecture-and-strong-Bombieri-Lang-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:line -->[§13.2 · p. 59](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-abc-conjecture-December-11-2026/paper.pdf)<!-- /cite -->

### 3. Bound the search for the maximum ratio

A bound of $1$ for the ratio beyond the threshold may still exceed the value $2^{-\varepsilon}$ at $(1,1,2)$. Put $B_\varepsilon=\max\{T_{\varepsilon/2},2^{\lceil2+\varepsilon\rceil}\}$. For $c>B_\varepsilon$ one has

$$
c\le R^{1+\varepsilon/2},\qquad c/R^{1+\varepsilon}\le c^{-\varepsilon/(2+\varepsilon)}<2^{-\varepsilon}.
$$

Thus even for a real increment the maximum occurs with $2\le c\le B_\varepsilon$. For $\varepsilon=u/v$, $u,v\in\mathbb Z_{>0}$, compute this range by integer arithmetic. For each $c$ enumerate $1\le a<c$ with $\gcd(a,c)=1$ and set $b=c-a$. Compare $c^v/R^{u+v}$ by cross multiplication and take the positive $v$th root of the largest value. The search is finite but its bound is enormous.

<!-- cite:optimal -->[§13.2 · p. 60](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-abc-conjecture-December-11-2026/paper.pdf)<!-- /cite -->

## 3. Proof of Theorem D — From multiplicities to exceptional intervals

<!-- proof-target:2 -->Proof target：[Theorem D · p. 3](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-abc-conjecture-December-11-2026/paper.pdf)<!-- /proof-target -->

Put $H=\log c$ and assume $a\le b$. A negative sum of log norms obtained by choosing a different matrix at each place is compatible with the product formula for each matrix. The proof links the matrices by a polynomial giving the same jets at many heights, then applies [Theorem 2.1](#theorem-2-1).

![Derive simultaneous jets and local estimates from many exceptions, then convert a bound on list length into an interval count.](diagrams/ranges.en.svg)

### 1. Extract excess multiplicities in three directions at once

Assign degree $p^j$ and a second weight $jp^j$ to Witt slot $j$. With a bound on the sum of the second weights, the positive slots in each of two variables typically consume nearly half the degree budget. Substitution $X=G^e$ multiplies directional degree by $e$ while preserving the second bound. Most of the excess degree must therefore lie in powers of $G_0$. Estimate (3.2) uses fourth moments to bound the number of linear conditions needed to suppress atypical monomials.

Impose the conditions simultaneously in $X,Y,X+Y$. Among points with invertible second coordinate and distinct base slots of the ratios, all but a bounded number admit a derivative of small weight ensuring nonvanishing at the target. Allow for the loss under translation. With $P_p=p^{s-1}$ and $\epsilon=\eta/1000$, each coefficient through weight $\rho TP_p$ in the increment of $X=G^eZ'+\Delta$ retains divisibility by $G_0$ to order at least $((e-1)/2-2\epsilon e)TP_p$.

<!-- cite:count -->[Lemma 3.2, (3.2) · pp. 13–14](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-abc-conjecture-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:aux -->[Proposition 3.1 · p. 12](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-abc-conjecture-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:target -->[Lemmas 3.3–3.4, §3.4 · pp. 15–17](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-abc-conjecture-December-11-2026/paper.pdf)<!-- /cite -->

### 2. Combine finite divisibility with small size at infinity

Write $(A_1,A_2,A_3)=(a,b,c)$. Quotients and remainders of prime exponents upon division by a large $E$ give $A_\ell=\prod_{e=1}^E G_{\ell e}^e$ with $\sum_{\ell,e}\log G_{\ell e}\le\log R+\epsilon H$. Use the base $\lceil e^{H/k}\rceil$ and the digits of the factors as the input vector, passing to a sublist with common digit counts. Rows are Taylor coefficients of products of powers of factors with monomials. Powers survive differentiation, and coprimality lets the three entries contribute at disjoint primes. The finite saving divided by $T$ is at least $(\log a+\log b+\log c-\log R)/2-10\epsilon H$.

At infinity the first direction uses nearly half the degree, bounding the first log norm divided by $T$ by $(H+\log a)/2+3\epsilon H$. Subtraction cancels $\log a$, and $b\ge c/2$ gives $(\log R-H)/2+13\epsilon H+(\log2)/2\le-\eta H/4$. This also works when $a=1$.

The addition relation between the digit polynomials holds at the inputs. In the third direction expand in the discrepancy and discard terms invisible to the jets, preserving divisibility. Transfer base powers in groups of $P_p$ to ordinary Taylor variables and normalize by the inverse of the common jet at the target. Coefficient pairing then makes the matrix product the identity there. Choose the same sublist for infinitely many large $p\equiv1\bmod4$ to obtain all the forbidden data over $\mathbb Q(\sqrt{-1})$.

<!-- cite:digits -->[§§4.2–4.3 · pp. 18–20](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-abc-conjecture-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:jets -->[§§4.5–4.6 · pp. 21–22](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-abc-conjecture-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:pair -->[Lemma 4.2 · pp. 20–21](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-abc-conjecture-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:obstruction -->[Theorem 2.1 · pp. 9–10](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-abc-conjecture-December-11-2026/paper.pdf)<!-- /cite -->

### 3. Residue classes of indices and the classical inequality

Proposition 4.1 excludes a list of $M$ exceptions with $H_1\ge H_{\min}$ and $H_{i+1}\ge\Lambda H_i$. If $2^{j_0}\log2\ge H_{\min}$ and $2^{L-1}\ge\Lambda$, each residue class $\bmod L$ among $j\ge j_0$ contributes at most $M-1$ exceptional indices. Appendix A of this manuscript gives

$$
s=2^{\lceil10^9/\eta\rceil},\quad k=2^{s^{120}},\qquad
H_{\min}=k^2,\quad \max\{\log M,\log\Lambda\}\le k^{10}.
$$

Choose $j_0=L=2k^{10}+1$. The count is at most $(2k^{10}+1)M$, giving the claim on taking three logarithms. For $\eta=\varepsilon/(1+\varepsilon)$ each exceptional interval contains only finitely many triples. Absorbing those finitely many ratios into a multiplier proves classical abc independently. The count gives no bound for the largest exceptional index.

<!-- cite:separation -->[Proposition 4.1 · p. 18](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-abc-conjecture-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:explicit -->[Proposition A.1 · pp. 79–80](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-abc-conjecture-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:interval -->[§13.1 · p. 58](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-abc-conjecture-December-11-2026/paper.pdf)<!-- /cite -->

## 4. Proof of Theorem 2.1 — Local choices and detection of a distinguished position

<!-- proof-target:3 -->Proof target：[Theorem 2.1 · pp. 9–10](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-abc-conjecture-December-11-2026/paper.pdf)<!-- /proof-target -->

<!-- statement:theorem-2-1 -->
### Theorem 2.1 — Finite obstruction

Fix integers $s,b_0\ge2,T_0\ge1$ and constants $C_*\ge1,\rho>0,0<\zeta\le1$. For each sufficiently large integer $k$ and every integer $F\ge1$ and real $A_0\ge1$, there are $N\in\mathbb Z_{\ge2},H_{\min}>0,\Lambda>1$ for which the following three conditions cannot hold simultaneously.

1. There are a totally imaginary field $K$, a dimension $1\le f\le F$, and $N$ heights and vectors $z_i\in\mathbb Z^f$ with $H_1\ge H_{\min},\ H_{i+1}\ge\Lambda H_i,\ \|z_i\|_\infty\le\exp(2H_i/k)$.
2. For each sufficiently large multiple $T$ of $T_0$ there are $b_0$ matrices $S_{i,\ell}$ of size $r\times d$ over $\mathcal O_K$ at each $i$. They have column rank $d\ge1$ and disjoint row supports at fixed $i$, with $r/d\le A_0$ and $r$ polynomially bounded in $T$ for the fixed list. For maximum entry norms and normalized local degrees $n_v=[K_v:\mathbb Q_{v_0}]/[K:\mathbb Q]$, they satisfy

$$
\log\max_\ell\|S_{i,\ell}\|_v\le3TH_i\quad(v\mid\infty),\qquad
\sum_v n_v\min_\ell\log\|S_{i,\ell}\|_v\le-\zeta TH_i.
$$

3. For these matrices and arbitrarily large primes $p$, there is an unramified degree-one place where, after reduction, every target $i_*$ admits a $d\times r$ polynomial matrix $G$ over $\mathbb F_p$ in the slots of $f$ Witt vectors of length $s$. Slot $j$ has weight $p^j$ and the degree is at most $C_*Tp^{s-1}$. Map $z_i$ into $\mathbb Z/p^s\mathbb Z\simeq W_s(\mathbb F_p)$ and expand by Witt addition through weight $\rho Tp^{s-1}$. Then

$$
G(S_{i,1}-S_{i,\ell})\equiv0\ \text{at }z_i\quad(\forall i,\ell),\qquad
GS_{i_*,1}\equiv I_d\ \text{at }z_{i_*}.
$$

<!-- cite:obstruction -->[Theorem 2.1 · pp. 9–10](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-abc-conjecture-December-11-2026/paper.pdf)<!-- /cite -->
<!-- /statement -->

![Compare the upper bound from local choices and the lower bound from residue-field decoding on the same tensor.](diagrams/obstruction.en.svg)

### 1. Pass from polynomial constraints to linear maps

Encode signed sums of the inputs in $n$ channels. Translation-equivariant polarization prevents the degree from concentrating in one channel. On spaces of jet coefficients a linear decoder kills differences and recovers the input at the target even if a small fraction of channels are arbitrary. Fix the rational transport matrix $R$ constructed by interpolation. The rank loss estimate of Lemma 7.1 holds for all sufficiently large $p$. Split the discrepancy between transport and the sections into these spaces into two parts. One has a large common kernel across all labels. The other has even smaller rank at each label. The former costs no factor for the number of labels. Proposition 8.3 assembles these data with $h_1=TH_1$ arbitrarily large relative to the logarithms of matrix dimensions $r,D$ for fixed $B,n$.

<!-- cite:polar -->[Lemma 5.1 · p. 23](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-abc-conjecture-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:decoder -->[Lemma 6.3 · p. 31](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-abc-conjecture-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:transport -->[Lemma 7.1 · pp. 32–33](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-abc-conjecture-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:linear -->[Definition 8.1 · pp. 37–38](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-abc-conjecture-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:assembly -->[Proposition 8.3 · pp. 39–40](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-abc-conjecture-December-11-2026/paper.pdf)<!-- /cite -->

### 2. Why selecting a minimizing matrix keeps the increment small

Write $\mathcal H$ for the geometric functional on tensors with indices placed in the plane. Over a totally imaginary field the adelic comparison makes the weighted sum of the gaps between expected local values and $\mathcal H$ nonnegative and bounds each local value minus $\mathcal H$ above by $\theta\log F_v$ in (9.1). Proposition 9.3 applies these facts to tensor powers. Choose $X=E_v+Y_v$ at each place from finitely many decompositions. If the sum of log norms of $E_v$ is negative by a fixed fraction of the height and both positive parts are controlled, then $\mathcal H(X)\le\max_v\mathcal H(Y_v)+O(1)$.

Adjoin the transported differences one label at a time. The total increase is bounded independently of the number of labels, so the tensors $U,U'$ before and after some addition satisfy $m_*(\mathcal H(U')-\mathcal H(U))\le1$. Replace one factor in $U^{\otimes m}$ by that label’s transported first matrix and record all possible positions at one site to form $X_m$. Split the first matrix into a local minimizer and a difference. At infinity replace the maximum entry norm of (2.1) by the Euclidean norm $F_v$. The increase in log norm is at most half the logarithm of the number of entries, which is absorbed by choosing $h_1$ large relative to the logarithms of the matrix dimensions. Height separation ensures that the local saving at the target outweighs the cost of using earlier terms $m-1$ times. A single map extracts all positions of the difference from $(U')^{\otimes m}$. Thus $\mathcal H(X_m)\le m\mathcal H(U)+L_c$ for $m\le m_*$ with error independent of the number of positions.

<!-- cite:global -->[&#91;OpenAI26d, Theorem A.1 (1)–(3), p. 6&#93;](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Adelic-comparison-for-tensors-and-Hodge-filtrations-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:adelic -->[Theorem 9.1 · pp. 41–42](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-abc-conjecture-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:choice -->[Proposition 9.3 · p. 44](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-abc-conjecture-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:single -->[Proposition 11.2, (11.5) · pp. 52–53](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-abc-conjecture-December-11-2026/paper.pdf)<!-- /cite -->

### 3. Detect the position by decoding and gain a direct sum

Proposition 9.4 approximates the values of a fixed finite list by residue-field values up to $o(1)$. Unramifiedness bounds differences of lifts by $p^{-1}$. A large enough local parameter makes the error vanish even after summing polynomially many entries in $p$. Set $m=m_*$ and share a test position at two further sites. Ideal decoding retains precisely the terms where it matches the distinguished position. Copying the tag to one more site gives a direct sum. Even after paying for the copy, a gain remains because the width $w$ exceeds the distance $s_A$ between the two sites by $e=w-s_A>0$.

Decoding removes sparse errors. For many errors, use either the common kernel or small ranks, then bound the value by matrix ranks in two directions. Fix the test position $j$. Removing factor $j$ from all words with distinguished position $k$ different from $j$ leaves precisely $X_{m-1}$ after relabeling. In (12.5) the mismatches thus form a single term. Including the match reduces $m^2$ contributions to $2m$. Equations (12.3)–(12.6) leave a margin $85enB$ from the gain in $e\log m$. This contradicts an upper bound per channel that stays bounded as $B$ grows, proving Proposition 8.2.

<!-- cite:residue -->[Proposition 9.4 · pp. 44–45](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-abc-conjecture-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:geometry -->[§10 · pp. 45–49](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-abc-conjecture-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:error -->[Lemma 12.1 · pp. 54–56](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-abc-conjecture-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:test -->[§12.2, (12.3)–(12.6) · pp. 56–57](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-abc-conjecture-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:exclude -->[Proposition 8.2 · p. 38](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-abc-conjecture-December-11-2026/paper.pdf)<!-- /cite -->

## 5. Proof of Theorem B — Moving directions and local minima

<!-- proof-target:4 -->Proof target：[Theorem B · p. 2](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-abc-conjecture-December-11-2026/paper.pdf)<!-- /proof-target -->

Suppose there is no uniform constant for fixed $d,r$. Decrease $\eta$ if necessary to have $0<\eta<1$ and take violations for coefficients of the error tending to infinity. Then $H=h(P)\to\infty$, $h(F)+\delta_K=o(H)$ and $N_K^{(1)}(F,P)\le(r-2-\eta)H$.

![Represent the coefficients by small integer parameters and simple roots to reach the same finite obstruction.](diagrams/moving.en.svg)

### 1. Control overlaps in a splitting field

The splitting field $L$ has relative degree at most $r!$, and root heights and Lemma 14.2 give $\delta_L=o(H)$. Valuations in the contact test scale by the ramification index, so the test holds at every prime above a contact. The normalized weights decrease through ramification, with total loss at most $\delta_L-\delta_K$ by the relative different. The sequence still satisfies the required inequalities after splitting.

Scale the point to log norm $H+o(H)$ at each infinite place and common coordinate ideal of weight $o(H)$. The determinants of distinct factors are nonzero of height $o(H)$. After rescaling their values to algebraic integers $A_1,A_2,A_j=A_1+u_jA_2$, each pair has common ideal of weight $o(H)$. Writing $R_0$ for the weight of the union of their prime supports gives $R_0\le N_K^{(1)}(F,P)+o(H)$.

<!-- cite:change -->[Lemmas 14.1–14.2 · pp. 60–61](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-abc-conjecture-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:values -->[(14.3)–(14.6) · pp. 62–63](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-abc-conjecture-December-11-2026/paper.pdf)<!-- /cite -->

### 2. Recover free integer variables for moving coefficients

From the coefficients of minimal polynomials of the small algebraic data choose a transcendence basis $z$ of the function field of the closure of a subsequence. The remaining data are roots $y_a$ of fixed equations, finite étale after inverting the product $B(z)$ of leading coefficients and discriminants. Since $A_1/A_2$ has height $H+o(H)$, each fixed nonzero polynomial in this ratio and $z$ alone is eventually nonvanishing along the subsequence. This independence lets one choose enough labels to avoid exceptional hypersurfaces of bounded degree before selecting the residue characteristic.

Lift each simple root uniquely and transfer the branch choice to ordinary Taylor coefficients. A fixed basis of root monomials keeps the matrix aspect ratio bounded. With $D_i$ the product of derivatives at a label and $J_0$ the Taylor order, $D_i^{2J_0}$ clears all denominators in all directions. Coefficient pairing now gives common products and an identity at the target using only the free Witt variables.

<!-- cite:branch -->[Proposition 14.3 · pp. 63–64](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-abc-conjecture-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:labels -->[Lemma 14.4 · p. 65](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-abc-conjecture-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:roots -->[Lemmas 15.1–15.3 · pp. 66–69](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-abc-conjecture-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:eliminate -->[Proposition 15.4 · pp. 69–71](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-abc-conjecture-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:matrices -->[(16.1)–(16.3) · p. 72](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-abc-conjecture-December-11-2026/paper.pdf)<!-- /cite -->

### 3. The loss of two in the coefficient

Set $x_{jv}=\log|A_j|_v$, $m_v=\min_j x_{jv}$ and $L'_j=\sum_{v\mid\infty}n_vx_{jv}$. Any pair of linear factors recovers the coordinates up to a small error, so all but one minimum at each infinite place equal $H+o(H)$. Thus $\sum_j L'_j=(r-1)H+\sum_{v\mid\infty}n_vm_v+o(H)$. In factoring the ideals into powers, put the archimedean variation into the factor of largest exponent $E$ and retain its actual local size after differentiation.

Subtracting the finite saving from the archimedean bound after division by $T$ gives the leading terms

$$
\frac{H+\sum_{v\mid\infty}n_vm_v}{2}
-\frac{\sum_j L'_j-R_0}{2}
=\frac{R_0-(r-2)H}{2}+o(H).
$$

Take $\epsilon=\eta/(1000r)$ and $E\ge4r/\epsilon$, then enlarge the digit parameter $k$ and finally the initial height. Including the errors gives at most $-\eta H/4$. The local sums are unchanged over the compositum of the fields on the finite list with $\mathbb Q(\sqrt{-1})$. Since the list length in Theorem 2.1 is independent of the field, taking $b_0=r$ gives a contradiction.

<!-- cite:values -->[(14.3)–(14.6) · pp. 62–63](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-abc-conjecture-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:balance -->[(16.4)–(16.6) · pp. 73–74](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-abc-conjecture-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:obstruction -->[Theorem 2.1 · pp. 9–10](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-abc-conjecture-December-11-2026/paper.pdf)<!-- /cite -->

### 4. Three terms over a fixed field

Take $a,b,c\in K^\times$ with $a+b=c$. For $F=XY(X+Y)$ and $P=[a:b]$, contacts occur precisely where the three valuations are not all equal. Write $\mathcal R_K$ for the sum of their weights. Since $h([a:b:c])$ differs from $h(P)$ by at most $\log2$, taking $\eta=\varepsilon/(1+\varepsilon)$ gives $h([a:b:c])\le(1+\varepsilon)\mathcal R_K+O_{K,\varepsilon}(1)$. For primitive positive integers the left side is $\log c$ and $\mathcal R_{\mathbb Q}=\log R$.

<!-- cite:moving -->[Theorem B · p. 2](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-abc-conjecture-December-11-2026/paper.pdf)<!-- /cite -->

## 6. Proof of Theorem C — Subtract the contacts added by projection

<!-- proof-target:5 -->Proof target：[Theorem C · p. 2](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-abc-conjecture-December-11-2026/paper.pdf)<!-- /proof-target -->

Here $H$ again denotes $1$ plus the total height of equations and marks in Theorem C. For $2g-2+\#D\le0$ the left side is nonpositive. In the positive case, allowing the branch values of a projection to move among the marks keeps the degree uniformly bounded.

![Separate ramification from the extra points to recover the log canonical degree.](diagrams/curves.en.svg)

### 1. Compare the coefficients on the line and the curve

Linear forms of small coefficients without a common zero on the curve give a projection $\pi$ of degree $N$. Let $B$ consist of its branch values and $\pi(D)$, with $r=\#B$, let $T$ be the support of its inverse image and set $U=T\setminus D$. Riemann–Hurwitz in characteristic zero gives $\#T=Nr-(2g-2+2N)$. Hence $r-2-\#U/N=(2g-2+\#D)/N$ and $r\ge3$. Elimination bounds the heights of the squarefree form for $B$ and all points of $T$ by $O(H)$. Identities expressing disjointness of the projection center and the curve give $h(\pi(P))=h(P)+O(H)$.

<!-- cite:projection -->[§17.1, (17.1) · pp. 74–75](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-abc-conjecture-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:heights -->[Lemma 17.1, (17.2) · pp. 75–76](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-abc-conjecture-December-11-2026/paper.pdf)<!-- /cite -->

### 2. Control all extra contacts with one form

Suppose $P\notin T$. Passing to a splitting field $M$ for $T$ loses at most $O(H+\delta_K)$ in the count. Outside bad primes of weight $O(H)$, each contact of the image comes from a point of $T$. Contacts with $D$ contribute at most the base-field count. If $U$ is empty there is nothing left.

When $U\ne\varnothing$ put $k=\lceil b\#U/N\rceil+N$. A power basis of the function field gives more than $b\#U$ degree-$k$ monomials independent on the curve. Imposing order $b$ at each point leaves a nonzero form of height $O_b(H)$ by linear algebra. If it vanishes at $P$, elimination gives $h(P)=O_b(H)$. Otherwise each contact contributes multiplicity at least $b$ up to denominator losses. The product formula gives $N_{U,M}^{(1)}(P)\le(k/b)h(P)+O_b(H)$.

<!-- cite:change -->[Lemmas 14.1–14.2 · pp. 60–61](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-abc-conjecture-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:extra -->[Lemma 17.2 · pp. 77–78](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-abc-conjecture-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:subtract -->[§17.4, (17.5) · p. 78](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-abc-conjecture-December-11-2026/paper.pdf)<!-- /cite -->

### 3. The two losses and specializations

Allow $\eta/2$ in Theorem B and take $b=\lceil2(N+1)/\eta\rceil$, giving $(N+1)/b\le\eta/2$. Substitution of (17.5) leaves coefficient at least $(2g-2+\#D)/N-\eta$ on $h(P)$. The omitted points $P\in U$ have height $O(H)$, with the required dependence of the constants. For $g\ge2,D=\varnothing$ take small $\eta$ to get $h(P)\ll H+\delta_K$. Conversely, on the line with $D=V(F)$, Gauss’s lemma at finite places and comparison with Mahler measure at infinity identify the counts and give $\sum_{Q\in D}h(Q)=h(F)+O_r(1)$, recovering Theorem B.

<!-- cite:moving -->[Theorem B · p. 2](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-abc-conjecture-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:subtract -->[§17.4, (17.5) · p. 78](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-abc-conjecture-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:converse -->[§17.4 · pp. 78–79](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-abc-conjecture-December-11-2026/paper.pdf)<!-- /cite -->

## 7. Which papers supply which steps

| Source | Use | Hypotheses and role | Checking scope |
|---|---|---|---|
| <!-- cite:vojta -->[&#91;OpenAI26b, Theorem A, p. 2&#93;](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Vojtas-conjecture-and-strong-Bombieri-Lang-December-11-2026/paper.pdf)<!-- /cite --> | [Three marks](#proof-1-step-1) <!-- cite:line -->[§13.2 · p. 59](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-abc-conjecture-December-11-2026/paper.pdf)<!-- /cite --> | Degree one, normal crossings, an ample bundle and rational tolerance give computable finite exceptions and a constant. | Statement and specialization checked. |
| <!-- cite:numerical -->[&#91;OpenAI26b, Theorem A.1, p. 96&#93;](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Vojtas-conjecture-and-strong-Bombieri-Lang-December-11-2026/paper.pdf)<!-- /cite --> | [Explicit threshold](#proof-1-step-2) <!-- cite:line -->[§13.2 · p. 59](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-abc-conjecture-December-11-2026/paper.pdf)<!-- /cite --> | Primitive positive sums and real increments give the maximum bound. | Statement and dimension count in three directions checked. |
| <!-- cite:global -->[&#91;OpenAI26d, Theorem A.1 (1)–(3), p. 6&#93;](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Adelic-comparison-for-tensors-and-Hodge-filtrations-December-11-2026/paper.pdf)<!-- /cite --> | [Local choices](#proof-3-step-2) <!-- cite:adelic -->[Theorem 9.1 · pp. 41–42](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-abc-conjecture-December-11-2026/paper.pdf)<!-- /cite --> | Over a totally imaginary field the same global functional supports local choice and residue-field approximation. | Parts (1)–(3) checked against the formulation here. |
| <!-- cite:convex -->[&#91;OpenAI26g, Lemma 3.2, Proposition 3.3, p. 14&#93;](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Euclidean-geometry-in-the-asymptotic-spectrum-of-tensors-November-24-2026/paper.pdf)<!-- /cite --> <!-- cite:copy -->[&#91;OpenAI26g, Proposition 5.2, p. 23&#93;](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Euclidean-geometry-in-the-asymptotic-spectrum-of-tensors-November-24-2026/paper.pdf)<!-- /cite --> <!-- cite:width -->[&#91;OpenAI26g, Theorem 5.3, pp. 25, 27&#93;](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Euclidean-geometry-in-the-asymptotic-spectrum-of-tensors-November-24-2026/paper.pdf)<!-- /cite --> | [Position detection](#proof-3-step-3) <!-- cite:geometry -->[§10 · pp. 45–49](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-abc-conjecture-December-11-2026/paper.pdf)<!-- /cite --> | Earlier convexity and copying methods. The manuscript derives a copying estimate valid also at finite places. | Method adaptation distinguished from direct input. |

In the reverse direction the companion paper’s numerical estimate uses the dimension count in Lemma 3.2 here, and its tensor comparison uses Propositions 9.3–9.4. These inputs do not assume the conclusion of Theorem A here.

<!-- cite:count -->[Lemma 3.2, (3.2) · pp. 13–14](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-abc-conjecture-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:three -->[&#91;OpenAI26b, Appendix A, p. 97&#93;](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Vojtas-conjecture-and-strong-Bombieri-Lang-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:choice -->[Proposition 9.3 · p. 44](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-abc-conjecture-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:residue -->[Proposition 9.4 · pp. 44–45](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-abc-conjecture-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:reverse -->[&#91;OpenAI26b, §§5.3–5.4, pp. 30–31&#93;](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Vojtas-conjecture-and-strong-Bombieri-Lang-December-11-2026/paper.pdf)<!-- /cite -->

## 8. Return to the sources

<!-- reading-list -->
- [§13.2 · p. 59](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-abc-conjecture-December-11-2026/paper.pdf) — Distinguish the general algorithm from the explicit estimate on the line.
- [§13.2 · p. 60](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-abc-conjecture-December-11-2026/paper.pdf) — See why the search for the optimum halves the increment.
- [Lemma 3.2, (3.2) · pp. 13–14](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-abc-conjecture-December-11-2026/paper.pdf) — Check the dimension available for simultaneous vanishing in three directions.
- [§§4.2–4.3 · pp. 18–20](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-abc-conjecture-December-11-2026/paper.pdf) — Track cancellation of the smaller summand in the local estimates.
- [Definition 8.1 · pp. 37–38](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-abc-conjecture-December-11-2026/paper.pdf) — Pass from jets to decoding with two error terms.
- [§12.2, (12.3)–(12.6) · pp. 56–57](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-abc-conjecture-December-11-2026/paper.pdf) — Compare the gain from detecting the position with the decoding errors.
- [§13.1 · p. 58](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-abc-conjecture-December-11-2026/paper.pdf) — Convert height separation into an interval count.
- [(16.4)–(16.6) · pp. 73–74](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-abc-conjecture-December-11-2026/paper.pdf) — Track the separate archimedean minima and the resulting coefficient.
- [§17.4, (17.5) · p. 78](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-abc-conjecture-December-11-2026/paper.pdf) — Subtract the contribution of the extra points under projection.
<!-- /reading-list -->

For the 11 December 2026 version we compared the statements, the proof passages above and the formulations and uses of external inputs. We did not independently verify every calculation in polarization and interpolation, the full chain of numerical constants or complete external proofs.

The [official Lean scope](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/lean/docs/383.md) and [integer comparator declarations](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/lean/ComparatorChallenges/EffectiveABC.lean#L18-L103) use a different cutoff formula. For rational increments they describe primitive recursive computation of all maximizing ordered triples, a power of the optimum and its dyadic approximations. The case $n=2,E=F$ of the [higher-dimensional declaration](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/lean/ComparatorChallenges/SharpHigherABC.lean#L50-L63) overlaps with the three-term case over a fixed number field. These declarations do not establish the scope of formalization for the full Theorems B and C or the interval count of D. We did not rerun Lean.

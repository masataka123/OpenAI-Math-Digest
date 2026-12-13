# The extended Riemann hypothesis for Dedekind zeta functions

**Amplifying a prime excess and counting the values distinguished by extra digits**

A zero off the critical line in the open strip forces a weighted prime count in one Frobenius class to exceed its main term over a range of dilations. The manuscript amplifies this surplus to bound the effect of recording exact output values in a tensor. Independent digits at an auxiliary prime give a divergent lower bound for the contribution of the same outputs. We follow the argument that leads from this contradiction to the results below.

## 1. Main results

### Theorem 1.1 — The extended Riemann hypothesis for Dedekind zeta functions

For any number field $K$, write $N\mathfrak a=|\mathcal O_K/\mathfrak a|$ for the norm of a nonzero integral ideal. Put

$$\zeta_K(s)=\sum_{0\ne\mathfrak a\subseteq\mathcal O_K}(N\mathfrak a)^{-s}\qquad(\Re s>1).$$

If the meromorphic continuation satisfies $\zeta_K(\rho)=0$ with $0<\Re\rho<1$, then $\Re\rho=1/2$. In particular $K=\mathbb Q$ gives the classical Riemann hypothesis.

<!-- cite:hmain -->[Theorem 1.1 · p. 1](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite -->

### Corollary 1.2 — Zeros of Hecke $L$-functions and zeros and poles of Artin $L$-functions

Over any number field, all zeros of $L$-functions of finite-order Hecke characters and all zeros and poles of Artin $L$-functions in the open strip $0<\Re s<1$ lie on $\Re s=1/2$. Here the Artin $L$-functions are attached to finite-dimensional complex representations of the Galois groups of finite Galois extensions. Poles on the critical line remain possible.

<!-- cite:hcor -->[Corollary 1.2 · p. 1](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite -->

## References on the arrows

<!-- reference-guide -->
Unprefixed theorem, lemma, section and equation numbers refer to [The extended Riemann hypothesis for Dedekind zeta functions](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf). External inputs use the following keys.

- [Bom74](https://www.numdam.org/article/SB_1972-1973__15__234_0.pdf) Enrico Bombieri — *Counting points on curves over finite fields*: Background for the comparison. Pole orders ensure nonvanishing and Frobenius gives high multiplicity on the curve. Séminaire Bourbaki 1972/73, exposé 430, vol. 15 (1974), pp. 234–241, NUMDAM.
- [Neu](https://www.math.utoronto.ca/~ila/Neukirch_Algebraic_number_theory.pdf) Jürgen Neukirch — *Algebraic Number Theory*: Unit lattice, class field theory, holomorphy of Hecke functions, Brauer induction and Artin factorization. Springer, 1999, trans. N. Schappacher.
- [Hoe](https://userpages.cs.umbc.edu/lomonaco/f08/643/hwk643/Hoeffding.pdf) Wassily Hoeffding — *Probability Inequalities for Sums of Bounded Random Variables*: Lower tails for weighted sums of independent bounded variables within each group. J. Amer. Statist. Assoc. 58 (1963), 13–30.
- [Hes](https://math.mit.edu/~larsh/papers/s03/wittsurvey.pdf) Lars Hesselholt — *Lecture notes on Witt vectors*: Use Frobenius and Verschiebung in Witt coordinates to retain carries in products of cyclic groups in Lemma 6.5. MIT, wittsurvey.pdf (accessed 2026-12-13).
- [Edm](https://deltadbu.github.io/UCAS_algorithm_course/Lectures/Edmonds1971.pdf) Jack Edmonds — *Matroids and the greedy algorithm*: Compute the change in maximum basis weight from ranks at each threshold in §7.5.3. Mathematical Programming 1 (1971), 127–136.
- [LO](https://aareyanmanzoor.github.io/assets/articles/lagarias-odlyzko.pdf) J. C. Lagarias and A. M. Odlyzko — *Effective Versions of the Chebotarev Density Theorem*: Chebotarev density, cyclic reduction and estimates for zeros and logarithmic derivatives of Hecke L-functions. Pages refer to the typeset edition. 1977, TeXromancers edition.
- [BH99](https://webhomes.maths.ed.ac.uk/~v1ranick/papers/bridsonhaefligerx.pdf) Martin R. Bridson and André Haefliger — *Metric Spaces of Non-Positive Curvature*: Express first variation by an angle and identify flat triangles in the tangent limit in Lemma 16.4. Springer, Grundlehren der mathematischen Wissenschaften 319, 1999.
- [Hall35](https://deltadbu.github.io/UCAS_algorithm_course/Lectures/Hall1935.pdf) P. Hall — *On Representatives of Subsets*: Find a perfect matching of the regular bipartite graph of matrix pairs in Lemma 16.7. J. London Math. Soc. 10 (1935), 26–30.
- [OpenAI26QR78](https://github.com/openai/math/blob/1581d4cbdd69a0faf34b2089614fe2a814316a6a/preprints/The-Quasi-Riemann-Hypothesis-September-30-2026/paper.pdf) OpenAI — *The Quasi-Riemann Hypothesis: A Zero-Free Half-Plane Re s > 7/8*: Comparison with the earlier zero-free half-plane. 30 September 2026 (PDF title page).
- [OpenAI26a](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Arithmetic-tensor-geometry-December-11-2026/paper.pdf) OpenAI — *Arithmetic tensor geometry*: Compare the code and exterior-power calculations with finite reads and the symmetric algebra. 2026-12-09.
- [OpenAI26b](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Adelic-comparison-for-tensors-and-Hodge-filtrations-December-11-2026/paper.pdf) OpenAI — *Adelic comparison for tensors and Hodge filtrations*: Use comparison over totally imaginary fields to select a geometric functional common to all number fields. 2026-12-09.
- [OpenAI26i](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Euclidean-geometry-in-the-asymptotic-spectrum-of-tensors-November-24-2026/paper.pdf) OpenAI — *Euclidean geometry in the asymptotic spectrum of tensors*: Bounds under scalar extension and closure, strict comparison, geodesic extension of spectral spaces and widths on a plane. 2026-11-24.

Each citation gives the result and pages. When printed pagination differs from the PDF position, both are shown. GitHub previews do not automatically jump to the cited page.
<!-- /reference-guide -->

## 2. Theorem 1.1 — Proof overview of the main theorem

<!-- proof-target:1 -->Proof target：[Theorem 1.1 · p. 1](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /proof-target -->

**Proof route.** Recording exact values distinguishes integers that have the same residue. The manuscript places tensor indices in the plane and measures the excess $e(T)$ per output that these distinctions yield. A prime sum inequality forced by the zero bounds this excess from above for **every admissible family**. The geometry of the intervals alone gives **one family** whose excess tends to infinity.

In the diagram $S_C$ is a weighted count of primes in a conjugacy class $C$, and $\mathcal H$ is the set of dilations. The tensor functionals $H,J$ are defined in characteristic $0$ and over the residue field, respectively. We first trace the argument for general number fields, then return to the motivation over $\mathbb Q$ in §§1–2 of the manuscript.

The [prime excess](#proof-1) and [adelic comparison](#proof-2) lead via the [local tag estimate](#proof-7) to the [arithmetic upper bound](#proof-10). The route from [one digit](#proof-12) to the [geometric lower bound](#proof-17) is independent of the prime excess. The [Hecke and Artin consequences](#proof-18) come last.

![The prime excess in one class and the geometry of the intervals give incompatible estimates for the same tensor family](diagrams/main.en.svg)

### 1. From a counterexample to a prime excess that persists under dilation

Lift a counterexample over a number field $k$ to its normal closure $K$ over $\mathbb Q$, and put $d=[K:\mathbb Q]$. One isolates a single conjugacy class $C$ because a surplus in one class can cancel a deficit in another. Fix a sufficiently large rational prime $q$ splitting completely in $K$ with a principal prime $(\alpha)$ above it. Take $m=q^u\asymp X^{1/2-\delta}$, $0<\delta<10^{-3}$, $\xi=\delta/1000$. The proof selects a fundamental domain $L$ for multiplication by $q^{\mathbb Z}$ whose trimmed core $L^\circ$ satisfies

$$S_C(X,s;L^\circ)=\sum_{\substack{p\ \mathrm{unramified}\\sp/X\in L^\circ}}\frac{p-1}{p^2}\log p\,\frac{\mathbf1_C(\operatorname{Frob}_p)}{|C|}\ \ge\ \frac{\log q}{d}+m^{-1+\xi}\qquad(s\in\mathcal H)$$

For each $X$, one must use a single $L$ across all $s$. Once the tensor is fixed, reading powers in different directions can require different dilations. At multiplicity $m$ the main term matches the leading term $m(\log q)/d$ in the logarithmic size bound for an output. The remaining $m^\xi$ dominates the permitted error $o(\log m)$.

<!-- cite:hclosure -->[Proposition 3.4 · p. 21](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:hregular -->[Definition 3.2 · p. 20](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:hprime -->[Lemma 3.3, (3.4) · p. 20](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:hbudget -->[§§5.2–5.3, (5.2)–(5.5) · pp. 33–36](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite -->

### 2. Measuring the same quantity on the two sides

Choose a functional in characteristic $0$ $H$ that works across the coefficient field extensions needed for the local calculations. Fix an associated functional $J$ over $\mathbb F_q$ at $(\alpha)$. Append copies of the auxiliary residues to the tensor $T$ to form $T_{\rm low}$, then copy the exact values of the $n$ outputs to $(1/100,0)$ to form $T^+$. In evaluating $J$, reduce the coefficients. Distinct output values retain distinct basis vectors even if they are congruent. Write $\mathcal B_{\rm low}$ for the sum of the upper bounds on the increments allowed for the residue copies. Then

$$e(T)=\frac{J(T^+)-H(T)-\mathcal B_{\rm low}}n.$$

A lower bound on the final increment $J(T^+)-J(T_{\rm low})$ alone is insufficient. To recover $ne(T)$ one must subtract both the loss $H(T)-J(T)$ under reduction and the unused allowance $\mathcal B_{\rm low}-J(T_{\rm low})+J(T)$.

<!-- cite:hpair -->[Theorem 4.2 · p. 29](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:hj -->[Lemma 4.3 · p. 30](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:hexcess -->[§5.1, (5.1) · p. 33](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite -->

### 3. Applying both estimates to one family

Admissibility imposes bounds on output size, placement and directional costs for the low signals, together with a test for multiplicity $m$ under every allowed splitting. Both estimates use §§6–8 to compare two quantities direction by direction in the same plane. One is the increment from reading values in a finite set, the other the pressure of powers weighted by degree.

<!-- cite:hbudget -->[§§5.2–5.3, (5.2)–(5.5) · pp. 33–36](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:htags -->[§2.6 · pp. 13–14](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:hrules -->[§§6–8 · pp. 37–62](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite -->

**Arithmetic upper bound.** Theorem 10.1 turns the test over all splittings into a finite certificate. Theorem 9.2 converts its tag count into a local saving in pressure. Theorem 11.2 combines the savings by the product formula to bound the contribution of powers. Interpolating the exact outputs in characteristic $0$ before passing to the residue field in §12.3 gives $\limsup_{X\to\infty}e(T)\le0$ for every admissible family under the prime excess hypothesis (Theorem 5.5).

<!-- cite:hcert -->[Theorem 10.1 · p. 69](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:hlocaltag -->[Theorem 9.2 · p. 63](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:hactivate -->[Theorem 11.2 · p. 76](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:hextract -->[§12.3 · pp. 82–83](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:hupper -->[Theorem 5.5 · p. 36](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite -->

**Geometric lower bound.** With the mirror bound of Theorem 16.1 and the lower bound for joint reads of Proposition 18.3, Theorem 17.1 constructs low digit circuits and high digit seeds from angularly filtered products.

<!-- cite:hmirror -->[Theorem 16.1 · p. 98](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:hsaturate -->[Proposition 18.3 · p. 118](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:hseed -->[Theorem 17.1 · pp. 107–108](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite -->

Theorem 20.1 corrects the high digits, completing the circuits for all positions (Theorem 13.2). Proposition 14.3 assembles the digits with carries. Adjusting the precision by position lets the contribution of independent digits survive both losses above. This gives one admissible family without using the prime sum inequality (Theorem 5.6).

<!-- cite:hhigh -->[Theorem 20.1 · pp. 129–130](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:hdigit -->[Theorem 13.2 · p. 89](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:hcombine -->[Proposition 14.3 · p. 91](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:hprecision -->[§14.4 · pp. 93–94](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:hlower -->[Theorem 5.6 · p. 36](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite -->

The threshold for $q$ can be chosen before the intervals. Use Lemma 3.3 to obtain regular data with $q$ above that threshold, and fix $H,J$ for both bounds. Applying Theorem 5.5 to the very family constructed by Theorem 5.6 gives

$$\frac{\Delta\log q}{100}A-o(A)\le e(T)\le o(1),\qquad A=\lfloor\sqrt{\log m}\rfloor,\qquad \Delta=\frac12\int_2^3\frac{dt}{(1+t^2)^{3/2}}>0.$$

As $X\to\infty$ along the family, $q$ stays fixed while $m\to\infty$ and $A\to\infty$. The left side diverges and the right side tends to $0$. This rules out a counterexample over any $k$. Since $\zeta_{\mathbb Q}=\zeta$, the classical Riemann hypothesis is included.

<!-- cite:hproof -->[§5.4 · pp. 36–37](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:hfinish -->[§20.8 · p. 142](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite -->

### 4. Multiplicity and nonvanishing in the methods of Stepanov and Bombieri

We now turn to the motivation. Stepanov’s method constructs a nonzero auxiliary function with high orders of vanishing at rational points and counts its zeros by the degree of its poles. Bombieri replaced the derivative conditions used by Stepanov on certain hyperelliptic curves with two restriction maps involving Frobenius. The curve estimate serves as a model for the number field argument.

Consider a smooth projective geometrically integral curve $C$ of genus $g$ over $\mathbb F_Q$, with $Q=r^2$ and $r>(g+1)^2$. Given a rational point $P_\infty$, put $L_j=L(jP_\infty)$, $a=r-1$, $b=r+2g$, $U=\{u^r:u\in L_a\}$. In the notation of §2.2 of the manuscript the two maps on $U\otimes L_b$,

$$\Psi(w\otimes v)=wv,\qquad \Phi(w\otimes v)=wv^Q$$

agree at rational points away from $P_\infty$. Riemann–Roch gives $\dim\ker\Psi\ge r-(g+1)^2>0$. Choose bases with distinct pole orders. The orders $ri+Qj$ of the images under $\Phi$ distinguish the pairs since $0\le ri<Q$, proving injectivity of $\Phi$. Thus the image of a nonzero element of $\ker\Psi$ is

$$0\ne f=\sum_i u_i^rv_i^Q=\left(\sum_i u_iv_i^r\right)^r.$$

The last equality uses Frobenius a second time. Every zero has order at least $r$ and the poles have total degree at most $ar+bQ$. Hence $r(\#C(\mathbb F_Q)-1)\le ar+bQ$, giving $\#C(\mathbb F_Q)\le Q+(2g+1)r$.

<!-- cite:hcurve -->[§2.2, (2.2) · pp. 7–8](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:hbom -->[&#91;Bom74, §II, Theorem 1, (6)–(7), print pp. 236–239 / PDF pp. 4–7&#93;](https://www.numdam.org/article/SB_1972-1973__15__234_0.pdf#page=4)<!-- /cite -->

### 5. The limitation of a determinant and a digit hidden by a residue

In the model over $\mathbb Q$, fix $M\ge2$ and take distinct integers $y_0,\dots,y_M$ in $[0,H_0]$ and the Vandermonde determinant $V=\det(y_i^j)$. Put $D_0=\binom{M+1}{2}$. At each prime $p$, write $j=kp+s$ with $0\le s<p$ and replace the column $Y^j$ by $Y^s(Y^p-Y)^k$. This monic triangular change leaves $V$ unchanged and makes every entry in the column divisible by $p^k$. One upper bound on the same $V$ suffices for all primes.

$$\sum_{p\le M}\frac{\log p}{D_0}\sum_{j=1}^M\left\lfloor\frac jp\right\rfloor\le\frac{\log|V|}{D_0}\le\log H_0.$$

The coefficient of $\log p$ is at most $1/p$. For fixed $q$ and $M\ge qx$ the interval $(x,qx]$ contributes at most $\log q+o(1)$. With $H_0=q^m>M$ the upper bound is $m\log q$. Passing to $V^m$ multiplies the divisibility bound and total degree by $m$ together, leaving the normalized coefficient unchanged. The aim is to multiply the local contributions at the selected primes by $m$ while keeping the same size bound.

<!-- cite:hdet -->[§2.1, (2.1) · p. 7](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:hinterval -->[(1.5)–(1.10) · pp. 3–4](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:hscale -->[§2.3, (2.3)–(2.4) · pp. 8–9](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite -->

One also needs a counterpart of $f\ne0$ on the curve. Write $y=u+q^m v$ with $0\le u<q^m$ and let $v,b$ be independent base-$q$ digits. Index rows by $(u,v,b)$ and columns by $(u,c)$, with a single $1$ in the corresponding column of each row and zeros elsewhere. Both $c=v$ and $c=v-b\bmod q$ give rank $q^{m+1}$. Appending $y$ to the column label leaves the first rank unchanged but raises the second to $q^{m+2}$. In the second case every $v$ is still possible for fixed $c$ by varying $b$.

<!-- cite:hrank -->[§2.4, (2.5) · pp. 9–11](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite -->

### 6. Two primes and the need to control every splitting

Since $m$ is a power of $q$, we have $b^m\equiv b\pmod q$. Put $z=(qb)^m$ and $w=y-z$. Then $w\bmod q^{m+1}$ carries precisely the information in $(u,c)$ for the second choice $c=v-b\bmod q$. But at a prime $p\ne q$ being counted, $q$ is a unit. The fact that $z$ is an $m$th power alone cannot give the required multiplicity. Moreover, grouping $(w,z)$ at one point already determines $y$ and loses the gain from copying it. The tensor places the indices at different points and allows separate linear maps at each point. The fixed $q$ preserves a digit while the varying $p$ improves the estimate via congruences between powers.

<!-- cite:hpower -->[(1.12)–(1.14) · p. 5](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:hrank -->[§2.4, (2.5) · pp. 9–11](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite -->

Common divisors of entries alone cannot detect this improvement. For example, place the two indices of the matrix

$$U=\begin{pmatrix}1&1\\1&1+p\end{pmatrix}\ \longmapsto\ \operatorname{diag}(1,p)$$

one unit apart. All entries are $p$-adic units, yet row and column operations invertible over the local ring give the diagonal matrix on the right. The value in characteristic $0$ is $H(U)=\log2$. With the finite-place functional normalized by $\log|\cdot|_p$ on scalars, the direct-sum rule gives $\mathcal P(U)=\log(1+p^{-1})$. The positive gap detects the congruence of the rows even though no entry vanishes modulo $p$.

<!-- cite:hlocal -->[§2.5, (2.6)–(2.7) · pp. 11–12](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite -->

Extracting multiplicity from the factors of a product requires control over the distribution of degrees. For $F(Z)=1+pZ+Z^2$ we have $[Z^2]F(Z)^2=1+p^2+1$, with divisibility by $p^2$ only in the middle term. Giving the two factors different directions yields $[Z^2W]F(ZW)F(Z)=p^2$. Specifying both degrees forces the split $1+1$. For tensors the corresponding variable is a momentum $P$ in the dual plane. The argument counts the local savings supplied by the factors for **every** possible splitting contributing to the product. The unit of multiplicity is a tag. Each tag corresponds to a saving of $(p-1)\log p/p^2$ per power, and an output must supply $m$ tags at horizontal momentum $1$. Parts IV–VI of the manuscript must meet this requirement while retaining the contribution of fresh digits after the auxiliary residues have been specified.

<!-- cite:htags -->[§2.6 · pp. 13–14](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:hdigits -->[§2.7, (2.9)–(2.14) · pp. 15–17](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:hexample -->[Example 5.2 · p. 35](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite -->

## 3. Proof of Lemma 3.3 — From an off-line zero to a prime excess

<!-- proof-target:2 -->Proof target：[Lemma 3.3 · p. 20](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /proof-target -->

<!-- statement:lemma-3-3 -->
### Lemma 3.3 — A prime excess that persists under dilation

Suppose the extended Riemann hypothesis fails for some number field. There exist a finite Galois extension $K/\mathbb Q$ and $0<\delta<10^{-3}$ with the following property. Write $G=\operatorname{Gal}(K/\mathbb Q)$, $d=|G|$, $a=1/2-\delta$ and $\xi=\delta/1000$. For arbitrarily large fixed primes $q$ one can choose regular data as follows. The prime $q$ splits completely in $K$ with a principal prime $(\alpha)$ above it. One can choose a fixed $h\in G$ and take $m=q^u\asymp X^a$, $u\in\mathbb N$, as $X\to\infty$.

At each scale the bands $L^\circ\subset L$ and $\mathcal H$ lie in $[m^{-\xi},m^\xi]$. For some fixed $B$ each is a union of at most $m^B$ closed intervals with lengths and intervening gaps at least $m^{-B}$. The $\asymp\log m$ components of $\mathcal H$ have logarithmic lengths and gaps $\asymp1$. The set $L$ is a fundamental domain for multiplication by $q^{\mathbb Z}$, allowing overlaps at endpoints. With $|E|_{\log}=\int_E dv/v$ one has

$$|L|_{\log}=\log q,\qquad |L\setminus L^\circ|_{\log}\le m^{-3},\qquad \operatorname{dist}(L^\circ,\mathbb R\setminus L)\ge m^{-B}.$$

For all sufficiently large $X$ and every $s\in\mathcal H$, write $d_p=(p-1)/p^2$. Then, with the outer sum over unramified rational primes,

$$\sum_{sp/X\in L^\circ}d_p\log p\!\!\sum_{\substack{v\mid p\\ \operatorname{Frob}_v=h^{-1}}}\frac{[K_v:\mathbb Q_p]}d\ \ge\ \frac{\log q}{d}+m^{-1+\xi}.\qquad\text{(3.4)}$$

In fact any Galois counterexample $K/\mathbb Q$ and any $q$ satisfying the splitting and principality conditions will do. One may take $u=\lfloor a\log X/\log q\rfloor$.

<!-- cite:a32 -->[Definition 3.2 · p. 20](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:a33 -->[Lemma 3.3 · p. 20](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite -->
<!-- /statement -->

![Isolate a zero retained in the normal closure and obtain a lower bound for all dilations with one fundamental domain](diagrams/prime-excess.en.svg)

### 1. Lift the zero to the normal closure and fix the radix

First consider a finite Galois extension $K/k$. At a point $\rho$ in the open critical strip let $n_\psi=\operatorname{ord}_\rho L(s,\psi,K/k)$, with poles counted negatively. Although $\Theta=\sum_{\psi\in\operatorname{Irr}(\operatorname{Gal}(K/k))}n_\psi\psi$ is a virtual character, its restriction to each cyclic subgroup $U$ has nonnegative coefficients. By Frobenius reciprocity and Artin induction formalism, the coefficient of $\chi\in\widehat U$ is the order of the primitive Hecke function attached to this linear character of $K/K^U$. It is holomorphic in the strip, and by abelian factorization the coefficients sum to $m_K(\rho)=\operatorname{ord}_\rho\zeta_K$.

<!-- cite:a34 -->[Proposition 3.4 · p. 21](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:arec -->[&#91;Neu, VII.10.2–10.4, print pp. 521–522 / PDF pp. 529–530&#93;](https://www.math.utoronto.ca/~ila/Neukirch_Algebraic_number_theory.pdf#page=529)<!-- /cite --> <!-- cite:aab -->[&#91;Neu, Theorem VII.10.6, print p. 526 / PDF p. 534&#93;](https://www.math.utoronto.ca/~ila/Neukirch_Algebraic_number_theory.pdf#page=534)<!-- /cite --> <!-- cite:ahol -->[&#91;Neu, Corollary VII.8.6, print p. 503 / PDF p. 511&#93;](https://www.math.utoronto.ca/~ila/Neukirch_Algebraic_number_theory.pdf#page=511)<!-- /cite --> <!-- cite:afact -->[&#91;Neu, Corollary VII.10.5, print p. 524 / PDF p. 532&#93;](https://www.math.utoronto.ca/~ila/Neukirch_Algebraic_number_theory.pdf#page=532)<!-- /cite -->

Taking $U=\langle g\rangle$ for each $g$ gives $|\Theta(g)|\le m_K(\rho)$. Orthogonality yields $\sum_\psi n_\psi^2\le m_K(\rho)^2$. Take $K$ to be the normal closure over $\mathbb Q$ of a counterexample $k$. Since $\zeta_k$ corresponds to the trivial character of $K/k$, its zero persists in $\zeta_K$. Now choose $q$ splitting completely in the normal closure of the Hilbert class field of $K$. Chebotarev gives arbitrarily large such primes, and reciprocity makes the primes above them in $K$ principal.

<!-- cite:a34use -->[§3.2 · p. 21](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:alod -->[&#91;LO, (1.1), p. 2&#93;](https://aareyanmanzoor.github.io/assets/articles/lagarias-odlyzko.pdf#page=2)<!-- /cite --> <!-- cite:ahil -->[&#91;Neu, Proposition VI.6.9, print p. 399 / PDF p. 408&#93;](https://www.math.utoronto.ca/~ila/Neukirch_Algebraic_number_theory.pdf#page=408)<!-- /cite -->

### 2. Identify the Frobenius class for the local congruence and the sign of its residue

Return to $K/\mathbb Q$. For a conjugacy class $C$ put $F_C=\mathbf1_C/|C|$ and choose $h^{-1}\in C$. Places with arithmetic Frobenius $h^{-1}$ give $h(z)^p\equiv z\pmod v$ for $z\in\mathcal O_K$. Counting the $d$ maps $\mathcal O_K\to\overline{\mathbb F}_p$ over $p$ shows that the inner sum in (3.4) equals the fraction $F_C(\operatorname{Frob}_p)$ of elements conjugating $\operatorname{Frob}_p$ to $h^{-1}$. Write $S_C(X,s;E)$ for the left side of (3.4) with $E$ in place of $L^\circ$.

<!-- cite:aweight -->[(3.2)–(3.3) · p. 20](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite -->

For $g\in C$ put $U=\langle g\rangle$ and let $L_\chi$ be the Artin function for $K/K^U$. Expanding $F_C$ in characters induced from this cyclic group gives the logarithmic derivative sum and its residues

$$D_C(w)=-\frac1d\sum_{\chi\in\widehat U}\overline{\chi(g)}\,\frac{L_\chi'}{L_\chi}(w),\qquad r_C(\rho)=-\frac1d\sum_{\chi\in\widehat U}\overline{\chi(g)}\,\operatorname{ord}_\rho L_\chi.$$

Write $\lambda_C(p^\nu)$ for the coefficient of $(\log p)p^{-\nu w}$ in the Dirichlet series of $D_C(w)$. For unramified primes it equals $F_C(\operatorname{Frob}_p^\nu)$. Keep the coefficients from inertia invariants even at ramified primes. The residue at $w=1$ is $1/d$. By Proposition 3.4 the poles in the strip occur only at zeros of $\zeta_K$, with $|r_C(\rho)|\le m_K(\rho)/d$. The identity class gives $-m_K(\rho)/d$. On the other hand, $\sum_C|C|D_C$ agrees with $-\zeta_{\mathbb Q}'/\zeta_{\mathbb Q}$ up to a holomorphic correction on $\Re w>0$. Since $\zeta_{\mathbb Q}$ has no zeros on $(0,1)$, a real zero gives $\sum_C|C|r_C(\rho)=0$, forcing a positive residue in some class.

<!-- cite:ares -->[(3.6)–(3.7) · p. 22](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:alop -->[&#91;LO, (3.3)–(3.6), pp. 10–11&#93;](https://aareyanmanzoor.github.io/assets/articles/lagarias-odlyzko.pdf#page=10)<!-- /cite --> <!-- cite:aloc -->[&#91;LO, Lemma 4.1, p. 16&#93;](https://aareyanmanzoor.github.io/assets/articles/lagarias-odlyzko.pdf#page=16)<!-- /cite -->

### 3. Isolate a contribution without assuming a rightmost zero

By the functional equation choose $\rho_*=\beta_*+i\gamma_*$ with $\beta_*>1/2$ and take $10\delta<\beta_*-1/2$. Put $T=\log X$, $t=T-\log s$ and $b=\log q$. Use the weight $W=\mathbf1_{[0,b]}*\mathcal N(0,cT)$ on the log scale. With $\widehat W(z)=\int_{\mathbb R} W(v)e^{zv}dv$, shift the contour for $D_C(1+z)\widehat W(z)e^{zt}$ from $\Re z=1$ to $-3/2$. Zero counts and logarithmic derivative estimates for primitive Hecke functions allow horizontal segments away from zeros. With this smoothing, for $0<c<1/100$ and $|t/T-1|<1/100$, the explicit formula gives

$$\sum_{p,\nu\ge1}\lambda_C(p^\nu)\frac{\log p}{p^\nu}W(\nu\log p-t)=\frac bd+\sum_\rho r_C(\rho)\widehat W(\rho-1)e^{(\rho-1)t}+O_{K,b,c}(e^{-0.9T}).$$

On the right each distinct zero occurs once, since the residue already includes multiplicity.

<!-- cite:aexplicit -->[(3.8) · pp. 22–23](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:aloh -->[&#91;LO, (5.5)–(5.9), pp. 18–19&#93;](https://aareyanmanzoor.github.io/assets/articles/lagarias-odlyzko.pdf#page=18)<!-- /cite --> <!-- cite:alob -->[&#91;LO, Lemmas 5.4, 5.6, 6.2, pp. 20, 22, 25&#93;](https://aareyanmanzoor.github.io/assets/articles/lagarias-odlyzko.pdf#page=20)<!-- /cite --> <!-- cite:asmooth -->[§3.3 · pp. 23–24](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite -->

For $\rho=\beta+i\gamma$ with $r_C(\rho)\ne0$, the interval transform is nonzero since $\beta<1$. The contribution of this zero has magnitude equal to a constant times $e^{Tf_\rho(w)}$ with $w=t/T$ and

$$f_\rho(w)=(\beta-1)w+\frac c2\big((1-\beta)^2-\gamma^2\big).$$

Choose $c>0$ small enough that $f_{\rho_*}(1)>-1/2+9\delta$, avoiding ties except between conjugates. The term in $-\gamma^2$ leaves only finitely many contenders. The same zero $\rho_0$ or conjugate pair dominates by a fixed gap in a neighborhood of $w=1$, with rate at least $-1/2+8\delta$. For a real zero use a class with positive residue and intervals $[2j,2j+1]$ in log coordinates. For a nonreal pair take the identity class and retain intervals where the factor $\cos(\theta_T-\gamma\log s)$ in the sum of the pair is at least $1/2$. In both cases keep complete components in $|\log s|\le\min(\xi\log m,\epsilon T)$, choosing $\epsilon>0$ to fit the above neighborhood. This gives a band $\mathcal H$ on which the leading contribution is positive.

<!-- cite:asmooth -->[§3.3 · pp. 23–24](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite -->

Truncate the Gaussian to $|v|\le(\xi/3)\log m$ and renormalize before convolution. The resulting $W_0$ is supported on $|v|\le(\xi/2)\log m$. Since translates of the interval of length $b$ tile the line, convolution preserves the identity $\sum_{j\in\mathbb Z}W_0(v+jb)=1$. Choose $c$ above to satisfy $\xi^2a^2/(18c)>3$ as well, controlling the truncation error. Discarding higher prime powers and replacing $1/p$ by $d_p$ cost $O(X^{-1/2}m^\xi\log^2 X)$ and $O(X^{-1}m^{2\xi}\log X)$, respectively. Thus for every $s\in\mathcal H$,

$$\sum_{p\ {\rm unramified}} d_p\log p\,F_C(\operatorname{Frob}_p)W_0(\log(sp/X))\ge b/d+E_X,\qquad E_X=X^{-1/2+7\delta}.$$

<!-- cite:a35 -->[Lemma 3.5 · p. 23](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:asmooth -->[§3.3 · pp. 23–24](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite -->

### 4. Use the same representatives for all dilations

Divide $\mathbb R/b\mathbb Z$ into cells of size $\asymp m^{-8}$ and perturb the cuts slightly and independently. Choose each lift independently given the cuts, with probabilities given by $W_0$ at the lifted midpoints. The union of the lifts is $\log L$. Trimming $m^{-12}$ from either end of each gives $\log L^\circ$. Even with twice the trim, the chance of lying near a cut is $O(m^{-12}/m^{-8})$. The uniform Lipschitz bound on $W_0$ thus puts each point’s retention probability within $O(m^{-4})$ of its $W_0$ value. Group the primes in intervals of $\log p$ of length at most $b/2$. In the relevant range $Xm^{-2\xi}\le p\le Xm^{2\xi}$, points in each group are separated by at least $(Xm^{2\xi})^{-1}\gg m^{-8}$, so distinct primes depend on disjoint sets of random variables.

<!-- cite:acell -->[§3.4 · pp. 24–25](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite -->

Within each group apply Hoeffding's inequality to the sum of independent indicators weighted by $w_p=d_p\log p\,F_C(\operatorname{Frob}_p)$. We have $\sum_p w_p=O(\log^2 m)$, $\max_p w_p=O(m^{2\xi}\log m/X)$ and $O(\log m)$ groups. With $D=m^{-1+\xi}=o(E_X)$, the probability that the whole sum falls short of its expectation by more than $D$ is at most $O(\log m)\exp(-c_1X/(m^2\log^5 m))$. Since $X/m^2\asymp X^{2\delta}$, one can secure $b/d+D$ simultaneously on a polynomial-size $m^{-13}$-net of $\log\mathcal H$. Reverting to the single trim retains all primes counted at each net point for nearby dilations, proving (3.4). No independence across dilations is needed.

<!-- cite:acell -->[§3.4 · pp. 24–25](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:ahoe -->[&#91;Hoe, Theorem 2, print p. 16 / PDF p. 4&#93;](https://userpages.cs.umbc.edu/lomonaco/f08/643/hwk643/Hoeffding.pdf#page=4)<!-- /cite -->

Uniformity also gives a criterion for an off-line zero. In Theorem 3.1 the same construction works for any fixed $b>0$, using $E=L^\circ$ and an interval $I$ of fixed logarithmic length $\ell>0$ in one component of $\mathcal H$. Conversely, if all strip zeros are on the line, average in $\log s$ against a smooth probability density supported inside $\log I$ and apply the explicit formula. For $E,I\subset[m^{-\xi},m^\xi]$ with $E$ merely measurable this gives

$$\inf_{s\in I}S_C(X,s;E)\le |E|_{\log}\big(1/d+O_{K,\ell}(X^{-1/2}m^\xi)\big).$$

For $|E|_{\log}\le b$ the error is $o(D)$. For a single $s$, even a set of logarithmic measure zero could contain every sample point.

<!-- cite:a31 -->[Theorem 3.1 · p. 19](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:aconv -->[§3.5 · p. 26](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite -->

### 5. Match the main term to the height at every embedding

A generator of $(\alpha^j)$ has absolute norm $q^j$. Balance the logarithms using the unit lattice to choose a generator $\beta_j$ with $|\sigma(\beta_j)|\asymp_K q^{j/d}$ at every embedding $\sigma$. Round the coordinates of $x/\beta_j$ in an integral basis and subtract the resulting multiple of the generator from $x$. This gives representatives of log width $j(\log q)/d+O_K(1)$. At $j=m$ the leading term matches $m$ times the main term of (3.4), while the surplus $m^\xi$ dominates the $o(\log m)$ allowance. The arithmetic bound uses this surplus. The geometric construction only needs the band conditions.

<!-- cite:arep -->[(3.10) · p. 26](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:aunit -->[&#91;Neu, Theorem I.7.3, print p. 40 / PDF p. 53&#93;](https://www.math.utoronto.ca/~ila/Neukirch_Algebraic_number_theory.pdf#page=53)<!-- /cite --> <!-- cite:abounds -->[§5.4 · pp. 36–37](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite -->

## 4. Proof of Theorem 4.2 — Keeping the same tensor through field extensions

<!-- proof-target:3 -->Proof target：[Theorem 4.2 · p. 29](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /proof-target -->

<!-- statement:theorem-4-2 -->
### Theorem 4.2 — Adelic comparison over all number fields

Place the legs of a tensor at points of the plane, grouping legs at the same point. Write $P=(s,r)$ for the dual variable and $d\mu$ for half arc length on the unit circle.

$$h_S(P)=\max_{x\in S}x\cdot P,\qquad W(S)=\int h_S\,d\mu.$$

A geometric functional is $-\infty$ at zero and real elsewhere, additive on tensor products, jointly convex and positively homogeneous of degree one in placements, and nonincreasing under linear maps at each point. For a direct sum with separate blocks at each point of a finite set $S$, it combines values $c_j$ by $w\log\sum_j\exp(c_j/w)$ if $w=W(S)>0$, and by $\max_j c_j$ if $w=0$. For a finite-place functional $\mathcal P$, omit homogeneity, restrict local maps to integral ones and require $\mathcal P(cT)=\mathcal P(T)+\lambda\log|c|_v$.

<!-- cite:bsetup -->[§§4.1–4.2 · pp. 27–28](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite -->

There exists a geometric functional $H$ over $\overline{\mathbb Q}$ with the following property. For every number field $F\subset\overline{\mathbb Q}$, $\lambda>0$ and finite place $v$, there exist functionals at $(v,\lambda)$ satisfying, for all $T\ne0$ over $F$,

$$\mathcal P(T)\le H(T)+\lambda\log F_v(T).\qquad\text{(4.3)}$$

Here $F_v(T)$ denotes the maximum norm of the entries, or their Euclidean norm at infinity, and $n_v=[F_v:\mathbb Q_{v_0}]/[F:\mathbb Q]$ for $v\mid v_0$. With $B_v(T)$ the supremum of $\mathcal P(T)$ over all such functionals, the finite-place sum converges and

$$0\le\sum_{v\nmid\infty}n_v\bigl(B_v(T)-H(T)\bigr)+\lambda\sum_{v\mid\infty}n_v\log F_v(T).\qquad\text{(4.4)}$$

<!-- cite:b42 -->[Theorem 4.2 · p. 29](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite -->
<!-- /statement -->

![From averages over a totally imaginary extension to a common comparison](diagrams/adelic.en.svg)

### 1. Satisfy finitely many constraints over a totally imaginary field

Adjoin the fields and coefficients occurring in a finite list of constraints to $\mathbb Q(i)$ to get a totally imaginary field $E$. The adelic comparison there supplies a common $H_E$ for all $\lambda$ and distributions of functionals at the completions. For a standard planar Gaussian $g$, $\sqrt{2\pi}\,\mathbb E h_S(g)=W(S)$, and integral matrices are contractions at finite places. Thus the functionals at $w\mid v$ restrict to $F$. On any finite set of finite places containing the denominators of $T$, choose at each $v$ a value at least the average over $w$ with weights $n_w/n_v$. Drop the nonpositive finite terms outside the set and use the norm bound at infinity.

<!-- cite:bach -->[&#91;OpenAI26b, Theorem A.1(1)–(3), p. 6&#93;](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Adelic-comparison-for-tensors-and-Hodge-filtrations-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:bcompare -->[Proof of Theorem 4.2 · pp. 29–30](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite -->

The cost of moving a leg back to the origin is at most its displacement times the logarithm of its dimension. Each evaluation lies in a compact interval and all constraints are closed, so a single $H$ works simultaneously. Replace the selected values by suprema in each finite sum. As the set of places grows, the right side decreases and remains nonnegative, giving (4.4). This order of quantifiers allows §11 to select a nearly optimal tensor for $H$ before adjoining roots at different places.

<!-- cite:bcompare -->[Proof of Theorem 4.2 · pp. 29–30](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:bmove -->[(4.1) · p. 28](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite -->

Joint convexity requires moving all legs by the same fraction. Averaging endpoint choices independently for the first leg and the remaining legs leaves a contribution $\Gamma/4$ with $\Gamma=p_{01}+p_{10}-p_{00}-p_{11}$, where $p_{ij}$ are the respective endpoint values. For $\Gamma>0$, use the exterior multiplication and contraction identity $D_jL_i+L_iD_j=\delta_{ij}I$ on the first leg. Subtract the common diagonal cost added to a tensor power and tune the ratio of adjacent exterior dimensions. For each of the two terms this decreases the bound on one crossed entry by $\Gamma/2$ in the limit. Iteration repeatedly halves the coefficient of $\Gamma$. The local matrices have entries $0,\pm1$, so the argument works at finite places as well.

<!-- cite:b44 -->[Lemma 4.4 · pp. 31–32](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite -->

### 2. Take the initial slope at a split place

Choose one $\mathcal P$ at $(\alpha)$ over the fixed completely split prime $q$. For an integral lift $T$ of a nonzero residue tensor $U$, write $\mathcal P_a(T)$ for the value with positions dilated by $a$. Then $\mathcal P_0(T)=0$. The difference of two distinct lifts has negative value at $a=0$, so applying the direct-sum estimate at width $aW$ in both directions gives a difference of values of order $o(a)$. Convexity gives the initial slope, defining a geometric functional on the residue field. For $T$ integral at $(\alpha)$ this gives

$$J(U)=\lim_{a\downarrow0}\frac{\mathcal P_a(T)}a,\qquad J(\overline T)\le\mathcal P(T)\le H(T).$$

<!-- cite:b43 -->[Lemma 4.3 · pp. 30–31](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite -->

### 3. What the two evaluations count

For a finite label set $E$, place the first leg of $T=\sum_{i\in E} e_i\otimes\bigotimes_a e_{f_a(i)}$ at the origin $O$. A signal is a function of the label, held on a polytope if decodable from the indices at each vertex. Put $D=(1,0)$. Form $T^+$ by copying the residue $x_i\bmod\alpha$ of each low signal $x_i$ held on a polytope containing the origin ($O\in K_i$) to $V_i=v_iD$ with $v_i>0$, and each of the $n\ge1$ outputs $y$ to $D/100$. Signals and outputs take values in $\mathcal O_K$. Distinct output values retain distinct basis vectors when the coefficients are reduced for $J$.

$$\mathcal B_{\rm low}=(\log q)\sum_i\int(V_i\cdot P-h_{K_i}(P))_+\,d\mu(P),\qquad e(T)=\frac{J(T^+)-H(T)-\mathcal B_{\rm low}}{n}.$$

For the tensor $T_{\rm low}$ with the residues alone, $J(T_{\rm low})-J(T)\le\mathcal B_{\rm low}$. To get $ne(T)$ from the increment for the output copies one must subtract both the unused residue allowance and the reduction loss $H(T)-J(T)$.

<!-- cite:b41 -->[Definition 4.1 · p. 27](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:b51 -->[§5.1, (5.1) · p. 33](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:b61 -->[Lemma 6.1 · pp. 38–39](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite -->

### 4. Bound heights and angles and test all product splittings

For regular data as in Definition 3.2 give each $x_i$ a log width bound $h_i\ge0$ with $\log|\sigma(x_i)|\le h_i$ at every embedding and a band $S_i\subset\mathbb R_{>0}$ consisting of finitely many closed intervals of positive length. Require $\bigcup_{a\in\mathbb Z}q^a S_i=\mathbb R_{>0}$, $\int_{S_i}dt/t=\log q$ and $\inf S_i\ge s_i>0$. Uniformly over all embeddings $\sigma$ and outputs require

$$\log|\sigma(y)|\le m(\log q)/d+o(\log m).$$

$$\sum_i\frac{1+h_i}{s_i}\int_{\{s(P)>0,\ 2V_i\cdot P\ge h_{K_i}(P)\}}s(P)\,d\mu(P)\le nm^{2+50\xi}.$$

There is no cap on $n$ itself. The number of low signals divided by $n$, the $h_i$, radii and vertex counts of $K_i$, interval counts and maxima of $S_i$, and $s_i^{\pm1},v_i^{\pm1}$ must be bounded by $\exp((\log m)^C)$ for fixed $C$.

<!-- cite:bbudget -->[§5.2, (5.2)–(5.3) · pp. 33–34](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite -->

On the compactification $\mathcal M$ of the dual plane by all linear coordinates, a virtual spectral algebra has a commutative unital $k$-algebra $\mathcal A$, possibly zero, with a unital homomorphism $k^E\to\mathcal A$. It assigns to each element closed failure sets $\operatorname{spec}_1\subseteq\cdots\subseteq\operatorname{spec}_m$, with $\operatorname{spec}_m(x)=\varnothing$ exactly when $x=0$, and $\operatorname{spec}_m(1)\subseteq\{0\}$. At each level the spectrum is invariant under nonzero scalar multiplication and the spectrum of a sum lies in the union of those of the summands. For every affine cut there are linear maps restricting the spectra to the two sides and summing to the identity. Write $\tau$ for the highest tag passed at $P$, or $0$ if none passes. For a product a lower bound is the minimum sum of tags over all splittings $P=P_1+P_2$ in the two last spectra, capped at $m$. Interpret addition by the closure of its graph and replace the sum by a maximum only when $P_1=P_2=0$. If there is no splitting, all tags pass.

<!-- cite:bvirt -->[Definition 5.1 · pp. 34–35](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite -->

Take any unramified prime $p\ge X/m^{5\xi}$, place with arithmetic Frobenius $h^{-1}$, residue field $k$ and common $l\in L^\circ$. Put $G=3/4$. Assume that a $k$-valued function held on $U$ by the original $T$ passes tag $m$ where $h_U(P)>G$, and that $h(x_i)$ passes tag $1$ where $ls(P)\in\operatorname{int}S_i$ and $V_i\cdot P>G$. The test requires $\tau(h(y),P)=m$ at every $s(P)=1$ for every output in **every** virtual spectral algebra satisfying these conditions. Applying $h$ before reduction makes $h(x)^p\equiv x$ available. A family meeting all these requirements for sufficiently large $X$ is admissible.

<!-- cite:btag -->[Definition 5.3 · pp. 35–36](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:b55 -->[Theorems 5.5–5.6 · p. 36](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite -->

## 5. Proof of Theorem 6.3 — Subtracting the cost of sharing zero

<!-- proof-target:4 -->Proof target：[Theorem 6.3 · p. 40](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /proof-target -->

<!-- statement:theorem-6-3 -->
### Theorem 6.3 — Normalized increments for finite reads

Take a tensor whose label at $O$ distinguishes the summands, allowing other tensor factors depending on this label. For a finite abelian group $G$ and a $G$-valued signal $x$, represent a nonnegative homogeneous piecewise linear profile $f$ using polytopes with $O\in K_i$ by $f=\min_i h_{K_i}$. A read of $x$ replaces each term by the sum over all decompositions $\sum_i u_i=x$, recording the whole tuple at $O$ and each $u_i$ at the vertices of $K_i$.

<!-- cite:b62 -->[Definition 6.2 · p. 39](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite -->

For either $H$ or $J$, let $B$ be the value of reading zero over the unit tensor and subtract it from the increase to get the normalized increment $I_x(f)$. Then

$$B=(\log|G|)\int\Bigl(\sum_i h_{K_i}-f\Bigr)\,d\mu,\qquad I_x(0)=0,\qquad I_x(f)\ge0.$$

$$I_x(g)-I_x(f)\le(\log|G|)\int(g-f)_+\,d\mu.$$

Thus the increment is independent of the representation and nondecreasing in $f$. The joint normalized increment of several reads is convex in their nonnegative scale factors taken together.

<!-- cite:b63 -->[Theorem 6.3 · p. 40](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite -->
<!-- /statement -->

![From the copying bound to the baseline and comparison of profiles](diagrams/sharing.en.svg)

### 1. Recover the original shared label when making copies

If a value with $d$ possibilities is available on a finite nonempty $S$, copying it to $U\supseteq S$ costs at most $(W(U)-W(S))\log d$. Encode the values of $N$ copies by $x$. Interpolation at one point $o$ of $S$ substitutes $y=u+\lambda x$ for the index $y$ of a large diagonal on $U$. Use powers of $y-\lambda x$ on $S\setminus\{o\}$ and of $y/\lambda$ at new points, recovering $u,x$ respectively at $\lambda^{-1}=0$. Extension to the algebraic closure and the bound on the Zariski closure allow this degeneration. Subtract the surviving diagonal of size $d^N$ on $S$, divide by $N$ and take the limit. Copies inside the convex hull are therefore free.

<!-- cite:b61 -->[Lemma 6.1 · pp. 38–39](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:bgeom -->[&#91;OpenAI26i, Lemmas 2.1, 2.3, pp. 9–10&#93;](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Euclidean-geometry-in-the-asymptotic-spectrum-of-tensors-November-24-2026/paper.pdf)<!-- /cite -->

### 2. Bound the baseline from both sides using the zero-sum constraint

Subtracting an available decomposition componentwise from the new one separates the zero-sum tensor as a factor, giving zero increment. Copying the signal to a small neighborhood of the center puts us in this case at all sufficiently small scales. Convexity in the positions survives subtraction of the linear baseline, so vanishing on this initial interval gives nonnegativity. Shrink the neighborhood back to the center. Adding two nested reads in either order now gives monotonicity under enlargement.

<!-- cite:b63proof -->[Proof of Theorem 6.3 · pp. 40–41](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite -->

Denote the proposed integral for the baseline by $C$. Adding a common polytope by Minkowski addition cannot increase $B-C$ and can make the required minima of support functions convex. If $g$ is the minimum for all the other shares, the remaining share is recoverable on their intersection by the zero-sum constraint. Enlarging its support function from $h$ to $h'$ thus costs at most the integral of $\max(h',g)-\max(h,g)$ times $\log|G|$, exactly the increase of $C$. Equality holds when all polytopes reach their common convex hull, so working backwards gives $B\ge C$. For the upper bound, regard the negative of the last share as a fresh value and enlarge every other polytope to its convex hull with the last one. The other shares now give independent diagonals, so monotonicity and induction on the number of shares yield $B\le C$.

<!-- cite:b63proof -->[Proof of Theorem 6.3 · pp. 40–41](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite -->

Repeat the two lists on a common set of index pairs and take pairwise convex hulls to obtain profile $\max(f,g)$. Subtracting the change of baseline from the copying bound gives the comparison. For an independent $x$ held as a diagonal on $U\ni O$, appending $-x$ as one more share gives $I_x(f)=(\log|G|)\int(f-h_U)_+\,d\mu$.

<!-- cite:b63proof -->[Proof of Theorem 6.3 · pp. 40–41](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:b64 -->[Corollary 6.4 · pp. 41–42](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite -->

### 3. Certify zero increment even after further extensions

For $J$ and finite cyclic $q$-groups, a sum of known values is known on the minimum of their profiles, and a biadditive product on the infimal convolution $(f*g)(P)=\inf_{P_1+P_2=P}(f(P_1)+g(P_2))$. For the latter, form each product of shares on the intersection and use $h_A*h_B=h_{A\cap B}$. Two reads of the same value can be merged on the maximum. For a fresh value the difference between the two decompositions is a zero-sum constraint, so the joint increment equals that of one read on the maximum.

<!-- cite:b66 -->[Theorem 6.6 · pp. 43–44](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite -->

To pass to arbitrary labels use the module identification $(\mathbb Z/q^e\mathbb Z)^N\simeq W_e(\mathbb F_{q^N})$. Multiplication by $q$ in Witt coordinates is $VF$, a coordinatewise $q$th power followed by a shift. Multiplication by Teichmüller representatives commutes with integer linear forms while preserving carries, so interpolation bounds the additional increment by that for independent labels. This transfers the maximum rule and certifies zero increment through extensions preserving the original copies and termwise identities.

<!-- cite:bhes -->[&#91;Hes, Lemmas 8, 12, pp. 6, 8&#93;](https://math.mit.edu/~larsh/papers/s03/wittsurvey.pdf#page=6)<!-- /cite --> <!-- cite:b65 -->[Lemma 6.5 · pp. 42–43](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:b66 -->[Theorem 6.6 · pp. 43–44](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite -->

## 6. Proof of Theorem 7.8 — From optimizing degrees to maximum-weight bases

<!-- proof-target:5 -->Proof target：[Theorem 7.8 · p. 51](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /proof-target -->

<!-- statement:theorem-7-8 -->
### Theorem 7.8 — Bose pressure of a linear model

A row variable $Y_i$ specifies a coefficient to extract and a tap requests a power of a signal $u_j$. Encode positions and intercepts by $B_i(P)=x_i\cdot P+\sigma_i$ for rows and $A_j(P)=a_j\cdot P+b_j$ for taps. With trivial label and weight the entries and scores are

$$[Y^{\mathbf d}]\prod_j u_j^{n_j},\qquad \sum_j b_j n_j-\sum_i\sigma_i d_i.$$

In $N$ copies, fix degree totals $\mathbf D$ on the legs, retaining each distribution of the degrees as a separate index. This finite tensor is a sector. With a marker $S$, extract $[S^k]$ after multiplication and add $ck$ to the score. For the signed score vector $\mathbf b$ and functional $Q$, the pressure is the following supremum over sequences with $\mathbf D,k=O(N)$.

$$R_Q(T)=\sup\limsup_{N\to\infty}\frac{Q(T_{N,\mathbf D,k})+\mathbf b\cdot\mathbf D+ck}{N}.$$

<!-- cite:b71 -->[Definition 7.1 · p. 45](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:b71eq -->[(7.1) · p. 46](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite -->

Now omit the marker, take all $u_j$ to be nonzero linear forms and require $b_j<\sigma_i$ whenever the coefficient of $Y_i$ is nonzero. Choose bases from the coordinate forms and the tapped forms, and let $w(P)$ be the maximum sum of their affine functions. For any geometric functional, and also for a finite-place functional of Theorem 4.2 when the coefficients are integral and reduction preserves the set of bases, the measure $\nu$ below gives

$$R=\int\Bigl(w(P)-\sum_i B_i(P)\Bigr)\,d\nu(P).\qquad\text{(7.3)}$$

<!-- cite:b78 -->[Theorem 7.8 · p. 51](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite -->
<!-- /statement -->

![From the pressure of a single wire to the basis-weight change at each insertion](diagrams/bose.en.svg)

### 1. A row and a tap determine the measure

Take a row $Y$ and a tap of it, with tap minus row given by $A(P)=x\cdot P-a$, $a>0$. At total degree $d$ the wire dimension is the number $\binom{N+d-1}{d}$ of weak compositions. Optimizing with score $-ad$ uses the fact that the largest term and the sum of the $N$th power of a geometric series have the same exponential rate. Thus

$$F(A)=|x|\log\frac{1}{1-e^{-a/|x|}}=\int A(P)_+\,d\nu(P)\quad(x\ne0),\qquad F((0,-a))=0.$$

Differentiating twice for positive $a$ gives the density $1/(4\sinh^2(y/2))$ off zero in every unit projection. A standard exponential $E$ and an independent standard planar Gaussian $Z$ give $\nu=2\sum_{n\ge1}\operatorname{Law}(\sqrt{2E}Z/n)$. Despite infinite mass near zero, $|P|^2\nu$ is finite and its Fourier transform is recoverable from the projections.

<!-- cite:b74 -->[§7.4, (7.2) · pp. 49–50](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite -->

### 2. Translate a whole layer of forms

Replace the actual signals $z$ by independent variables $Z$ in a model retaining the linear combinations already readable. The model bounds the pressure increment of new taps from above. Indeed in the expansion under $Z\mapsto Z+z$, raising the row degree cancels the tap score for $z$. Restore the old linear taps, then restrict to sectors in which their total degree exhausts the row degree. This removes $Z$ from the new taps. Polynomially many choices of totals cost a vanishing amount per copy in the sum of sectors.

<!-- cite:b72 -->[Lemma 7.2 · p. 46](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:b76 -->[Lemma 7.6 · pp. 48–49](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite -->

For $r$ rows, subadditivity bounds the increment of a layer translated by $A$ by $rF(A)$. Each successive increment is at most the first, while the last of $k$ layers alone supplies wires worth $krF(A)$. Letting $k\to\infty$ gives equality. For one row, pressure is monotone and sublinear in the maximum of the positive tap-minus-row differences. Adding any $A_+$ increases it by exactly $F(A)$. Supporting functionals obtained by Hahn–Banach and Riesz representation agree on all $A_+$, so uniqueness of the measure gives the one-row formula.

<!-- cite:b79 -->[Lemma 7.9 · pp. 51–52](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:b710 -->[Lemma 7.10 · pp. 52–53](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite -->

### 3. Insert one linear form at a time

For old forms of weights $C_j(P)$, put $g(P)=\max_I\min_{j\in I}C_j(P)$ over sublists $I$ spanning the new form $u$. Greedy selection in descending weight order realizes the rank at every threshold simultaneously. Thus $u$ of weight $A(P)$ adds rank exactly at thresholds $g(P)<b\le A(P)$, increasing the basis weight by $(A-g)_+$.

<!-- cite:bedm -->[&#91;Edm, (17)–(22), print p. 130 / PDF p. 4&#93;](https://deltadbu.github.io/UCAS_algorithm_course/Lectures/Edmonds1971.pdf#page=4)<!-- /cite --> <!-- cite:bins -->[§7.5.3 · p. 53](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite -->

Perturb ties away and orient each pairwise difference of old weights to have negative intercept. Adding the sum of their positive parts before and after insertion makes each minimum convex and gives equal pressure changes on both sides. The one-row comparison now bounds the pressure increment by $\int(A-g)_+\,d\nu$. Continue by adding all coordinate forms used by each tap at that tap’s position and intercept. This leaves independent one-row systems. The integral minus pressure is nondecreasing and zero at both ends, hence zero throughout. At a finite place apply Lemma 4.3 sector by sector. Preservation of bases makes the two bounding integrals agree.

<!-- cite:bins -->[§7.5.3 · p. 53](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:b78 -->[Theorem 7.8 · p. 51](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:b43 -->[Lemma 4.3 · pp. 30–31](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite -->

## 7. Proof of Theorem 7.12 — Representing a common sum by a potential difference

<!-- proof-target:6 -->Proof target：[Theorem 7.12 · p. 54](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /proof-target -->

<!-- statement:theorem-7-12 -->
### Theorem 7.12 — Pressure increment of a mask

A read of a signal $z$ on $g$ consists of finitely many polynomial identities $z=\sum_j x_{ij}$ for every label. Each $x_{ij}$ is read by taps on a convex piecewise linear profile $g_{ij}$, the maximum of their affine functions, and $g\le\max_i\min_j g_{ij}$.

Choose convex piecewise linear clauses $f_0,\ldots,f_r$ with $f_0(0)<f_j(0)$ and $f_j$ affine near zero for $j>0$. Add independent rows $z_j$ at those affine pieces, set $z_0=z-\sum_{j>0}z_j$, and tap each $z_j$ on $f_j$. Use only the essential affine pieces of each maximum, omitting the tap at a row’s own position and intercept. This is a mask of profile $f=\min_j f_j$.

<!-- cite:bread -->[Definition 7.11 and §7.6 · p. 54](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite -->

Suppose $f(0)<g(0)$. Write $R_0,R_1$ for pressure before and after adding the mask, and $R_d$ for the pressure of the isolated dummy mask with $z=0$. For a geometric functional, or a finite-place functional of Theorem 4.2 with integral signals, even with a marker in the original system,

$$R_0+R_d\le R_1\le R_0+R_d+\int(f-g)_+\,d\nu.$$

<!-- cite:b712 -->[Theorem 7.12 · p. 54](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite -->
<!-- /statement -->

![Compare the graph of common sums with the cycle obtained by identifying the terminals](diagrams/mask.en.svg)

### 1. Separate the dummy contribution

If total row and tap degrees in the mask agree, no factor of $z_0$ can contribute $z$. These sectors factor into the original system and the independent dummy and include all nonzero sectors of that product. The dummy is unmarked, so additivity of pressure gives the lower bound.

<!-- cite:b712proof -->[Proof of Theorem 7.12 · pp. 54–55](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:bprod -->[§7.1 · pp. 45–46](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite -->

### 2. Build a linear model preserving the old decompositions

Make each expression a path between common terminals, with edges given by potential differences. Each path telescopes to the same difference, and partial sums supply potentials for the actual signals. Use parallel edges for the affine pieces. Lower intercepts slightly to remove ties and choose a spanning tree of maximum intercept sum as the rows. Every off-tree edge has lower intercept than every edge on its tree path. The maximum $g_*$ of the path minima can still exceed $f(0)$ at zero, so the new path preserves the strict intercept condition of Theorem 7.8. Spanning trees are bases over every field, and Lemma 7.6 bounds the actual increment by this model increment.

<!-- cite:b712proof -->[Proof of Theorem 7.12 · pp. 54–55](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:b76 -->[Lemma 7.6 · pp. 48–49](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite -->

### 3. Identify when rank increases by one

In the independent dummy identify the terminals of the new path to form a cycle. Retain edges of weight at least $b$. A broken new path adds the same rank to both systems. Keeping the original terminals adds one extra rank precisely when the new path is complete and the old graph disconnects them. Integration gives

$$\int_{\mathbb R}\mathbf1_{\{g_*(P)<b\le f(P)\}}\,db=(f(P)-g_*(P))_+.$$

As the perturbations vanish, $g_*$ tends to a profile dominating $g$. The integrands vanish uniformly near zero, giving the upper bound. For several masks, update the maximum of the available read and the new profiles at each step. The bounds for normalized increments telescope to the integrated increase of that maximum. This is the common estimate for shifting intercepts in the arithmetic argument and restricting radii in the geometric one.

<!-- cite:b78 -->[Theorem 7.8 · p. 51](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:b712proof -->[Proof of Theorem 7.12 · pp. 54–55](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:benv -->[Remark 7.13 · pp. 55–56](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite -->

## 8. Proof of Theorem 8.2 — Recovering finite copies from one shell

<!-- proof-target:7 -->Proof target：[Theorem 8.2 · p. 58](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /proof-target -->

<!-- statement:theorem-8-2 -->
### Theorem 8.2 — Probe increments and depth

Fix a centered label tensor $T$ over $\mathbb F_q$. A genuine signal is an $\mathbb F_q$-valued function of its label. A probe $(x,f)$ requests a genuine signal $x$ on a bounded nonnegative piecewise linear profile $f$ vanishing near zero. Let $\mathcal L$ be a finite list of probes. For $P=a\theta$, $a>0$, $|\theta|=1$, put $d\Lambda=d\mu(\theta)\,da/a^2$.

Depth bounds are nonnegative piecewise linear functions, possibly unbounded or positive at zero. Derive them in finitely many steps from support functions of polytopes containing zero on which copies are held and from probe requests. The zero signal has every depth. Bounds may be decreased or maximized for the same signal. Linear combinations take the minimum, products the infimal convolution, and powers of order $h=q^j$ with $j\ge0$ give $hf(P/h)$. If $\min(f_1,f_2)\le f$, a signal $x$ of depth at least $f$ can be formally split as $u+(x-u)$ with depths $f_1,f_2$ respectively.

<!-- cite:b81 -->[Definition 8.1 · pp. 57–58](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite -->

There is a finite order-independent increment $C(\mathcal L)$ with $C(\varnothing)=0$. If $x$ has depth at least $g$ after $\mathcal L$, then

$$0\le C(\mathcal L,(x,f))-C(\mathcal L)\le\int(f-g)_+\,d\Lambda.\qquad\text{(8.1)}$$

The increment is jointly convex in positive scale factors multiplying the profiles. If every $(x_i,f_i)$ has a dominating homogeneous finite read profile $F_i\ge f_i$, then $C(\mathcal L)$ is at most the joint normalized increment in $J$ for these additive group reads. Further, suppose the genuine signals $x_i$ have depths at least $g_i$ after $\mathcal L$ and $T'$ copies each $x_i$ to $V_i$. For a homogeneous piecewise linear function $\rho$ positive off zero and its shell $\mathcal D=\{1\le\rho(P)\le q\}$,

$$J(T')-J(T)\le C(\mathcal L)+\sum_i\int_{\mathcal D}(V_i\cdot P-g_i(P))_+\,d\Lambda(P).\qquad\text{(8.2)}$$

<!-- cite:b82 -->[Theorem 8.2 · p. 58](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite -->
<!-- /statement -->

![Realize depth by limiting masks and recover finite values by completing one shell](diagrams/probes.en.svg)

### 1. Remove intercept perturbations first

At scale $t$ the physical profile is $f(tP)/t$. Write $f$ as a minimum of convex piecewise linear functions and perturb intercepts slightly downwards to impose the strict gap at zero. Subtract $J(T)$ and the dummy pressures, then remove the perturbations at fixed $t$. Adding two implementations in either order and using the mask estimate based on (7.3) bounds their difference, making the limit $C_t(\mathcal L)$ independent of the approximations.

$$\nu_t(E)=t^{-1}\nu(E/t),\qquad \frac{d\nu_t}{d\Lambda}\uparrow1,\qquad C(\mathcal L)=\limsup_{t\to\infty}C_t(\mathcal L).$$

The sum of the integrals of the profiles $f$ against $\Lambda$ bounds $C_t$. Each dummy pressure is linear in its own scale, giving finiteness and joint convexity.

<!-- cite:b77 -->[Lemma 7.7 · pp. 50–51](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:b821 -->[§8.2.1 · p. 59](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite -->

### 2. Implement depth derivations at zero normalized cost

For a split use an auxiliary mask collecting the clauses of both $f_1,f_2$. If the existing read has error $\epsilon$, lower intercepts by amounts between $2\epsilon$ and $3\epsilon$. The entire mask lies below the read, giving zero normalized increment. Summing the two groups separately gives the required split. For products multiply taps that can be moved to the same point and add intercepts. Sending the errors to zero after a finite derivation gives (8.1) by the mask bound.

<!-- cite:b822 -->[§8.2.2 · p. 60](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:b75 -->[Remark 7.5 · p. 48](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:b712 -->[Theorem 7.12 · p. 54](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite -->

If dominating finite reads come first, their shares supply the probe requests and the masks add zero normalized cost. In reverse order each sector retains the full central label sequence, so Theorem 6.3 gives a nonnegative normalized increment for the finite reads. Comparing orders yields the upper bound by finite reads.

<!-- cite:b831 -->[§8.3.1 · p. 61](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:b63 -->[Theorem 6.3 · p. 40](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite -->

### 3. Propagate the shell outwards by Frobenius

Genuine signals satisfy $x^q=x$. Indeterminates introduced by splitting need not satisfy this identity. If $g_i(P)\ge V_i\cdot P$ on the shell, then $q^j g_i(P/q^j)$ covers each outward dilate. Use taps of intercept $-A/t$ to ignore the interior and remove the outer cutoff at fixed $t$. The exponential tail of $\nu_t$ makes the error vanish. Retain powers $0,\ldots,q-1$ at each point and invert the Vandermonde matrix to recover the basis vector of each finite value. The score loss of $O(1/t)$ per copy vanishes in the final limit.

<!-- cite:b832 -->[§8.3.2 · pp. 61–62](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:b714 -->[Lemma 7.14 · pp. 56–57](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite -->

For a deficit, add probes equal to $(V_i\cdot P)_+$ on the shell and vanishing outside a slightly larger shell. Estimate their cost by (8.1) and shrink the margin to obtain the integral in (8.2). Section 18 transfers a lower bound for copies from reflection to probes in this way. The arithmetic argument that follows varies the prime $p$ and measures the divisibility per power supplied by a Frobenius congruence.

<!-- cite:b832 -->[§8.3.2 · pp. 61–62](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:bnext -->[§9.1 · p. 62](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite -->

## 9. Proof of Theorem 9.2 — Turning a congruence into a pressure saving per power

<!-- proof-target:8 -->Proof target：[Theorem 9.2 · p. 63](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /proof-target -->

<!-- statement:theorem-9-2 -->
### Theorem 9.2 — The local pressure bound from tags

At a finite place $v\mid p$ of a number field $F_0$, normalize $v_p(p)=1$ and put $R_v=\{a\in F_0:v_p(a)\ge0\}$. Assume the field contains $\pi$ with $\pi^{p-1}=-p$. Fix $1\le m<p$ and $c>0$, and set $d_p=(p-1)/p^2$, $\lambda=c/t$, $\beta_p=cd_p\log p$. Start with a marker-free integral Bose system of finite $H$-pressure. Form $+$ by adding finitely many masks on signals $x$ tapped at $(O,0)$. Each mask has $F=\min_{0\le i\le r}A_i$ for affine functions $A_i$ satisfying $A_0(0)<0$ and $A_0(0)<A_i(0)$ $(i>0)$. It has private rows $Y_i$ at $A_i$ $(i>0)$ and a tap of $x-\sum_iY_i$ at $A_0$.

Require every intermediate coefficient in a certificate to lie in $R_v$. For each mask assume a tag-$n$ certificate $L$ on $x$ in the starting system with $\inf_P(L(P)-F(P))>0$. Choose $1\le n\le m$ separately for each mask and lower all its intercepts by $n\beta_p$ to form $-$. For fixed data, certificates and $c$, the following holds uniformly over local functionals $\mathcal P$ satisfying (4.3).

$$R_{\mathcal P}(+)\le R_H(-)+O(t^{-1}\log(2+t))\qquad(t\to\infty).$$

<!-- cite:c92 -->[Theorem 9.2 · p. 63](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite -->
<!-- /statement -->

![The marker degree counts the lost score and valuations of phase coefficients offset it](diagrams/tag-phase.en.svg)

### 1. Count powers of a signal in its mask

Let $d$ be the total tap degree of a mask and $r_i$ its row totals. In a nonzero sector the exponent of $x$ is $d-\sum_i r_i$. Replacing $x$ by $S^nx$ fixes a marker degree $k=\sum_{\rm masks}n(d-\sum_i r_i)$ across all masks. Physical intercepts carry a factor $1/t$, so the lost score is $k\beta_p/t$. Restore this score on the local side only.

<!-- cite:cexchange -->[§9.2.1 · pp. 64–65](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite -->

Write $e(Z)=\exp(\pi Z)$. Exchange rows and taps, moving $e(S^nxU)$ into the weight with a row $U$ dual to the tap. The coefficients differ by invertible diagonal maps on the legs. Each factor $\pi^j/j!$ has valuation equal to the base-$p$ digit sum of $j$ divided by $p-1$. A slight increase of the new tap intercepts raises pressure by $O(\log(2+t))$, bounding the degrees per copy near the original optimum by $O(t\log(2+t))$. On this range the local cost of the diagonal maps gives the error in the theorem.

<!-- cite:cexchange -->[§9.2.1 · pp. 64–65](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:cbose -->[Theorem 7.8 · p. 51](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:cmask -->[Theorem 7.12 · p. 54](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite -->

### 2. Implement Frobenius and multiplication by phases

A certificate records a finite derivation. Work backwards through it with a test signal $\eta$ read by taps on $G$, maintaining $\inf_P(L(P)+G(-P))>n\beta_p$. Initially $\eta=U$ and $G(P)=-F(-P)+n\beta_p$. An actual read permits removal of its phase while preserving the score comparison. A sum factors the phase, while a maximum splits $\eta$ using an auxiliary mask. Multiples of $p$ have the needed valuation because $md_p<1$.

<!-- cite:crules -->[Definition 9.1, (9.1) · pp. 62–63](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:ctest -->[§§9.2.2–9.2.3 · pp. 65–66](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite -->

If $x^p\equiv z\bmod pR_v$ and $z$ is read on $M$, then $L(P)=M(pP)/p$ gives tag $1$. Set $Z=Sx\eta$ and insert $e(-S^pz\eta^p)$. The product is $e(Z-Z^p)e(S^p(x^p-z)\eta^p)$. Use $pd_p<1$ for the second factor. Split the first into the Artin–Hasse exponential $E_p(\pi Z)$ and exponential factors starting in degrees $p^j$ $(j\ge2)$. The product formula for $E_p$ has $p$-integral coefficients, so the coefficient of degree $j$ in $E_p(\pi Z)$ has valuation at least $j/(p-1)$. In the remaining factors the valuation at $Z^{rp^j}$ is at least $r((p^j-1)/(p-1)-j)\ge rp^jd_p$. The congruence must hold modulo $pR_v$ even after extension.

<!-- cite:cfrob -->[§9.2.3 · p. 66](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite -->

Let $L_x,L_y$ certify tags $a,b$ on $x,y$ and let $K_x,K_y$ be their reads by taps. For $a+b\le m$ and finite infimal convolutions $*$, the following minimum gives a profile at tag $a+b$ on the product.

$$\min\{(L_x*K_y)(P),(K_x*L_y)(P),K_x(0)+K_y(P)\}.$$

<!-- cite:crules -->[Definition 9.1, (9.1) · pp. 62–63](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite -->

The third term ensures $K_x(0)+(K_y*G)(0)>(a+b)\beta_p$. Slightly lower the intercepts of $K_x-a\beta_p$ and $K_y*G-b\beta_p$ to place a pair of rows $u,v$. In the weight $e(-uv)$ translate $u\mapsto u-S^ax$ and $v\mapsto v-S^by\eta$. The cross term cancels the original product phase, leaving $e(S^axv)$ and $e(S^by\eta u)$. The first two entries allow the two tests to continue separately. Extra taps cover the score of each translation and Lemma 9.3 bounds the pressure difference of the auxiliary system.

<!-- cite:cpair -->[§9.3, Lemma 9.3 · pp. 66–68](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite -->

### 3. Offset the score by valuations and compare envelopes

Each entry of the final weight $W$ at $S^k$ has valuation at least $kd_p$. The norm term in (4.3) is at most $-\lambda kd_p\log p=-k\beta_p/t$, cancelling the extra score. For arbitrary masks let $E^+,E^-$ be the upper envelopes of the respective profiles and zero for each signal. A tag-$n$ certificate $L_n$ covers the increase from $E^-$ up to $\min\{L_n,E^-+n\beta_p\}$. Approximate this part by auxiliary masks with slightly lowered intercepts and apply the comparison. After subtracting dummy pressures, only the integral of the increase uncovered by all tags can remain in the limit.

<!-- cite:cadelic -->[Theorem 4.2 · p. 29](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:cend -->[Proof of Theorem 9.2 · p. 68](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:cenvelope -->[Corollary 9.4 · pp. 68–69](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite -->

## 10. Proof of Theorem 10.1 — From virtual spectral algebras to finitely many masks

<!-- proof-target:9 -->Proof target：[Theorem 10.1 · p. 69](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /proof-target -->

<!-- statement:theorem-10-1 -->
### Theorem 10.1 — Transfer of tags

Work at an unramified place $v\mid p$ with residue field $k$ before adjoining $\pi$. Fix an integral Bose system as in §9.1 with labels $E$ at $O$, integers $1\le n\le m<p$, an integral label function $z$, a compact set $D_0\subseteq\mathcal M$ and a continuous $g:D_0\to(0,\infty)$. For each $P\in D_0$ set $G=g(P)$. For every integral label function $x$ and every initial tag-$j$ certificate $L$, require $x\bmod p$ to pass tag $j$ at all $Q\in\mathcal M$ with $L(Q)>G$. Assume that in every virtual spectral algebra meeting these constraints, $z\bmod p$ passes tag $n$ at $P$.

For any $\epsilon>0$ a finite sequence of mask additions gives $z$ a single tag-$n$ certificate $L_z$. Each mask profile $f_i$ and the actual read $g_i$ on its input immediately before addition are fixed in rescaled coordinates and satisfy the following bounds.

$$f_i(0)<g_i(0),\qquad \limsup_{t\to\infty}\sum_i\int(f_i-g_i)_+\,d\nu_t\le\epsilon,\qquad L_z(P)>g(P)\quad(P\in D_0).$$

<!-- cite:c101 -->[Theorem 10.1 · p. 69](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite -->
<!-- /statement -->

![Finite cuts track tags and locations together to produce a limiting counterexample](diagrams/tag-transfer.en.svg)

### 1. Confine failure sets to cells

The threshold $G$ depends on the target $P$ and stays the same at all other points $Q$. For integral signals tapped at $(O,0)$ let $\Sigma_j(x)$ consist of points where no tag-$j$ certificate exceeds $G$. If $\Sigma_j(x)=\varnothing$, compactness and the maximum rule give a constant certificate above $G$. The one-sided product rule then makes this condition an ideal. Quotient by the ideal for $j=m$ to get a $k$-algebra, using $R_v/pR_v=k$ at an unramified place.

<!-- cite:cgap -->[§10.2 · p. 70](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite -->

For finitely many cuts $L_i(P)=u_i\cdot P+b_i$ with $b_i\ne0$, one mask splits $x=\sum_\sigma x_\sigma$. Each piece has a nonnegative read exceeding $\max_{D_0}g$ outside its open cell $C_\sigma$. For fixed $C>\max_{D_0}g$ and large $M$, the mask's positive part is bounded by $\sum_i(C-M|L_i|)_+$. Each strip misses the origin, so the projected density bound gives an integral of order $O(1/M)$. Disjointness yields $\Sigma_j(x_\sigma)\subseteq\Sigma_j(x)\cap C_\sigma$ and preserves linear relations under splitting in the quotient.

<!-- cite:ccut -->[Lemma 10.2, (10.1) · pp. 70–71](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:cradial -->[Lemma 7.7 · pp. 50–51](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite -->

### 2. Match the points that count tags with those that give the sum

Suppose the conclusion fails for some $\epsilon$. Realize finitely many terms and cuts, displacing cuts through the origin by $1/j$, then split all terms again by common cuts. At each stage $\iota$ keep the total integral bound within $\epsilon$. A failure point $P_\iota$ must remain, since otherwise a finite subcover and a maximum would suffice. As the lists and $j$ grow, take $P_\iota\to P_*$ along an ultrafilter containing all tails. In the ultraproduct of the quotients at $G_\iota=g(P_\iota)$ take the subalgebra represented by terms. Its spectra are limits of the failure sets $\Sigma_a$. Displacements vanish and strict initial inequalities persist locally, yet $P_*\in\operatorname{spec}_n(z)$.

<!-- cite:climit -->[§10.3 · pp. 71–72](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite -->

Fix $P$ where $xy$ fails tag $r$. Consider pairs $(\iota,Q)$ with $Q$ a failure point of the product at that index. Impose the original ultrafilter conditions on the indices and require $Q$ to lie in prescribed neighborhoods of $P$. These conditions have the finite intersection property by the definition of the spectrum. Extending them to an ultrafilter realizes $Q\to P$ without a countability assumption on $\mathcal M$. Expanding the product gives a pair of pieces failing at $Q$. Let $a_i$ be the largest tag with empty failure set on each piece, or zero if none. The ideal property gives $\max(a_1,a_2)<r$. If either cell omits the origin, putting that factor first in (9.1) makes the third term exceed the threshold too, ruling out $a_1+a_2\ge r$.

<!-- cite:cproduct -->[§10.4, (10.2) · pp. 72–73](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:crules -->[Definition 9.1, (9.1) · pp. 62–63](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite -->

Points chosen from each piece's $\Sigma_{a_i+1}$ bound the passed tags. Separately, the infimal convolution of the two reads is at most the threshold, giving a pair with the required sum in the closed addition relation. For each factor the two choices lie in the same cell. Distinct limits would be separated by a cut at a nonzero threshold. The same limiting pair therefore meets both requirements. This proves the product rule with maximum only when both points are zero. The resulting counterexample satisfies all axioms of a virtual spectral algebra, contradicting the hypothesis.

<!-- cite:cproduct -->[§10.4, (10.2) · pp. 72–73](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:cspec -->[Definition 5.1 · pp. 34–35](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite -->

## 11. Proof of Theorem 11.2 — Comparing gains at all places on a single sector

<!-- proof-target:10 -->Proof target：[Theorem 11.2 · p. 76](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /proof-target -->

<!-- statement:theorem-11-2 -->
### Theorem 11.2 — The activation inequality for sensors

Over a number field $K$ use previous sensors and finitely many new ones on $\mathcal O_K$-valued signals $z$ of a centered label tensor $T$. Let $h_z\ge0$ bound log width at every embedding. Each sensor reads $W=\min(f,g)$ for convex piecewise linear functions $f,g$ of $s=s(P)$. All slopes of $f$ are positive and those of $g$ negative. Require $f(0)<0<g(0)$, $\max W>0$ and a unique affine piece attaining $g(0)$. Put a row $Y$ there and tap $z+Y$ at the pieces of $f$ and $Y$ at the remaining pieces of $g$.

Use $H$ from Theorem 4.2, subtract dummy pressures and let $B$ be the ultralimit as $t\to\infty$ of the increment from the new sensors. At a point of joint differentiability in the intercepts of the new pieces $i$, set $b_i=\partial_iB$. For each $t$ choose a nonzero sector of $N$ copies with scored $H$-rate within $o_t(1)$ of pressure. For each sensor divide the excess of total tap degree over row degree and the total tap degree on $f$ by $tN$ to get $k,D_f$, respectively. Bars denote limits along the same nonprincipal ultrafilter.

Choose finitely many $v\mid p$ $(p>m)$ and assign each new piece $0\le n_i(v)\le m$ tags. For a positive assignment require a nonempty active set where the piece and its clause both equal $W\ge0$. Require a tag-$n_i(v)$ certificate strictly above $W$ on the inverse image in $\mathcal M$ of a fixed closed neighborhood of that set. Use only the previous system and virtual programs of arbitrarily small integral bound. With normalized local degrees $n_v$, the following holds, taking the logarithmic term to be zero at $\bar k=0$.

$$\gamma_i=\sum_vn_v n_i(v)d_p\log p,\qquad
\sum_i b_i\gamma_i\le\sum_{\rm all\ sensors}\left(\bar k h_z+\bar k\log\frac{e\overline{D_f}}{\bar k}\right).$$

<!-- cite:c112 -->[Theorem 11.2 · p. 76](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite -->
<!-- /statement -->

![Allocate activation to facets, compare local pressures and apply the product formula on a common sector](diagrams/activation.en.svg)

### 1. Use one row for many facets

For $0\le a+b-e\le a$ the coefficient in one copy is $[Y^e](z+Y)^aY^b=\binom{a}{a+b-e}z^{a+b-e}$ and it vanishes outside this range. Thus the total exponent of $z$ is $ktN$. The product of binomial coefficients is bounded by $\binom{tND_f}{tNk}$, giving the logarithmic term on the right. For fixed data the log of the number of entries is $O(N\log(2+t))$, so passing from the largest entry to the Euclidean norm costs a vanishing amount after division by $tN$. If $f<0$ and $f<g$ for $s\le s_0$ $(s_0>0)$, raising all intercepts of $f$ together and using $\nu_t\{s>s_0\}\le1/s_0$ gives $\overline{D_f}\le1/s_0$. This bound is independent of the number of facets, so subdivision preserves the leading height estimate.

<!-- cite:csensor -->[§11.1 · pp. 73–74](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:csector -->[Lemma 11.1, (11.2) · pp. 74–75](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite -->

Envelope comparison makes $B$ nondecreasing in each intercept and locally Lipschitz. Moving all intercepts of one sensor by $u$ preserves dummy pressure and raises the same sector's rate by $uk$. After taking the ultralimit, take both one-sided difference quotients to obtain $\sum_{i\ {\rm on}\ W}b_i=\bar k$. Inactive pieces have zero derivative. Given a previous nonnegative read $G_z$, lowering all intercepts by $P_W=\sup_P(W(s(P))-G_z(P))_+$ makes the normalized increment zero, so $0\le B\le\sum_{\rm new}P_W\bar k$.

<!-- cite:cdiff -->[§11.2.1, (11.4) · p. 75](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite -->

### 2. Allow the minimizing clause to change

Adjoin all required roots $\pi$ and take all places above each $v$, preserving the total weight $n_v$. Let $B'_v$ be the increment after lowering each intercept by $\sigma_i=cn_i(v)d_p\log p$. Where $E^+>E^-$, choose a sensor attaining the original envelope, then its minimizing clause after lowering. The facet $A_i$ maximal in this clause before lowering satisfies $0<E^+=W\le A_i\le E^-+\sigma_i$. For finitely many fixed facets and compact support, sufficiently small $c$ puts this point in the prescribed neighborhood of the active set of $i$. The certificate covers the decrease.

<!-- cite:clocal -->[§11.2.2, (11.6) · pp. 75–77](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:cenvelope -->[Corollary 9.4 · pp. 68–69](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite -->

Take the supremum over local functionals at each $t$, then the ultralimit, then send the virtual program tolerance to zero. This gives $\overline{\sup_{\mathcal P}(R_{\mathcal P}-R_H)}\le B'_v-B$. The auxiliary rows for this local estimate never enter the common sector $A$ chosen in characteristic zero independently of $c$. Apply (4.4) to this $A$ and discard unselected finite places, whose terms are nonpositive by integrality. Since both functionals use the same score, $(\mathcal P(A)-H(A))/N\le R_{\mathcal P}-R_H+o_t(1)$. Writing $U_{\rm all}$ for the right side of the theorem gives $0\le\sum_v n_v(B'_v-B)+cU_{\rm all}$ in the limit. Only now divide by $c$ and let $c\downarrow0$ to get (11.5).

<!-- cite:cadelic -->[Theorem 4.2 · p. 29](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:ccommon -->[Proof of Theorem 11.2 · pp. 76–77](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite -->

### 3. Convert the surplus over height into exponential decay

Suppose $\gamma_i\ge h_z+r$ $(r>0)$ on all active facets of each new sensor, and let $U$ bound the previous sensors' contribution on the right. Taking $R=r/2$ in $k\log(eD_f/k)\le Rk+D_fe^{-R}$ gives the following bound of Corollary 11.3.

$$\frac r2\sum_{\rm new}\bar k\le U+e^{-r/2}\sum_{\rm new}\overline{D_f}.$$

<!-- cite:c113 -->[Corollary 11.3, (11.9) · p. 77](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite -->

## 12. Proof of Theorem 5.5 — From prime excess to exact copies of the outputs

<!-- proof-target:11 -->Proof target：[Theorem 5.5 · p. 36](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /proof-target -->

<!-- statement:theorem-5-5 -->
### Theorem 5.5 — The arithmetic upper bound

Suppose the regular data of Definition 3.2 satisfy the prime excess (3.4) for every dilation $s\in\mathcal H$. Fix any $H$ of Theorem 4.2 and any associated $J$ at $(\alpha)$ from Lemma 4.3. For every admissible family satisfying the height, angular and size bounds and the tag test of Definition 5.3, let $T^+$ append low residues at $V_i$ and exact values of the $n$ outputs at $D/100$. Then as $X\to\infty$,

$$J(T^+)\le H(T)+\mathcal B_{\rm low}+o(n),\qquad e(T)\le o(1).$$

<!-- cite:c55 -->[Theorem 5.5 · p. 36](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite -->
<!-- /statement -->

![Transfer tags from low signals to outputs and use three stages of reads to construct exact basis indices](diagrams/exact-copies.en.svg)

### 1. Separate the pressure cost of low signals from their contribution at infinity

Keep $X,m,n$ and all finite data fixed while taking the limits of §11. Use uniform estimates as $X\to\infty$ only afterwards. For the low signals $x_i$ choose $A_0>1$ larger than all exponents in the quasi-polynomial bounds and set $\eta=\exp(-(\log m)^{A_0})$, $\rho=\eta^3$. At each center $a$ of a net of logarithmic radius $\rho$ in $S_i$, install a tent-shaped sensor.

$$W_a(s)=(1+\eta)v_i s-(v_i/\eta)|s-a|.$$

<!-- cite:clow -->[§12.1.1 · pp. 78–79](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite -->

The envelope reaches $v_i s$ throughout a $\rho$-neighborhood of $S_i$, and its positive part is supported in an $O(\eta)$-neighborhood. Subtracting the existing read $h_{K_i}$ and integrating in polar coordinates gives the factor $\int_{S_i}ds/s=\log q$, bounding the normalized pressure increment by $\mathcal B_{\rm low}+o(n)$. Separately, raise all tent intercepts of a signal together. The envelope can increase above the holding read only where $s\ge s_i/2,\ 2v_i s\ge h_{K_i}$. By (5.3), $\sum_{\rm low}(1+h_i)\bar k\le2nm^{2+50\xi}$. Taking $R$ in (11.7) to be a sufficiently large power of $\log m$ absorbs the binomial remainder and gives $U\le nm^{2+60\xi}$ for the previous sensors in (11.5).

<!-- cite:c121 -->[Lemma 12.1, (12.1) · p. 79](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:cbudget -->[§5.2, (5.2)–(5.3) · pp. 33–34](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite -->

### 2. Use prime excess only in the first stage

Take an unramified $p\ge X/m^{5\xi}$ and a place with Frobenius $h^{-1}$. Suppose $p\sigma$ is within logarithmic distance $\rho$ of $L^\circ$. Divide all momenta by the target abscissa $\sigma$ and choose a common $l\in L^\circ$ with $|\log(p\sigma/l)|\le\rho$. Lift held residue functions by common choices of representatives. Since $h(x_i)^p\equiv x_i\bmod pR_v$, the profile at tag $1$ $\max_a W_a(ps(P))/p$ reaches $V_i\cdot P$ whenever $ls(P)/\sigma\in S_i$. The tag test thus applies at the original threshold $3\sigma/4$. By Theorem 10.1, on the full inverse image of a compact set of eligible abscissae, $w=h(y)$ has a tag-$m$ certificate strictly above $3s(P)/4$.

<!-- cite:c122 -->[Lemma 12.2 · pp. 79–80](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:c101 -->[Theorem 10.1 · p. 69](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:ctag -->[Definition 5.3 · pp. 35–36](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite -->

At each scale $S$ install one sensor per output, of depth $a$ with $W(s)<1.1as$ $(s>0)$ and $W(s)>0.8as$ on a core of log radius $r_1$ about the center. Require $f<0$ and $f<g$ for $s\le S/2$. To arrange this, put $x=s/S$ and add a small positive quadratic term to each of the two clauses of $S(ax-C|x-1|)$. Replace each by the maximum of its tangents on a fine net in $[1/2,2]$. The tangent error is proportional to the squared distance from the contact point, so each facet can be made maximal on only a short interval. Perturb the intercepts slightly to choose a joint differentiability point of $B$ while retaining the strict inequalities.

<!-- cite:chigh -->[§§12.2.1–12.2.2 · pp. 80–81](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite -->

In stage one use $a=1/2$ at the logarithmic center of each interval of $X^{-1}\mathcal H$. Choose $r_0>0$ smaller than one quarter of the uniform lower bound on their log lengths and keep $W\ge0$ confined within log radius $r_0$ of the center. This gives $\asymp\log m$ disjoint cores. Subdivide into active sets of log diameter less than $\rho/2$. For a point $s$ on a facet, each prime counted in (3.4) at dilation $Xs$ then works on a closed neighborhood of its entire active set. The gain is at least $m(\log q)/d+m^\xi$, exceeding the height (5.2) by at least $r=m^\xi/2$. With $m^{-\xi}/X\le S\le m^\xi/X$, $P_W\ll S$ and $\overline{D_f}\le2/S$, (11.9) bounds the total increment by $O(nm^{2+60\xi}/X)+o(n)=o(n)$.

<!-- cite:chigh -->[§§12.2.1–12.2.2 · pp. 80–81](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:cexcess -->[Lemma 3.3, (3.4) · p. 20](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:c113 -->[Corollary 11.3, (11.9) · p. 77](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite -->

### 3. Obtain the next surplus from existing reads

Stages two and three use depths $1/5,1/16$ respectively. Fix $B_0$ disjoint cores of the previous stage with total log length $2r_1B_0\gg\log m$ and decrease $s$. Continue using tag $m$ for $ps\in L^\circ$. A disjoint second set consists of completely split primes with $ps$ in a half-radius core of the previous stage. Since $w^p\equiv w$ and $0.8a_{\rm old}>1.1a$, the earlier read gives tag $1$ on $W_{\rm old}(ps)/p$. For both rules the weighted sum over each fixed interval $ps\in[A,B]$ tends to $\log(B/A)/d$ before multiplication by the tag. This follows by partial summation from (3.3) and the Chebotarev asymptotic for a fixed field. The limit is taken after fixing $m$ and the previous intervals.

<!-- cite:cprop -->[§12.2.3, (12.2)–(12.3) · p. 81](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:c33 -->[(3.3) · p. 20](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:clo -->[&#91;LO, (1.1), p. 2&#93;](https://aareyanmanzoor.github.io/assets/articles/lagarias-odlyzko.pdf#page=2)<!-- /cite -->

The gain is thus at least $m(\log q)/d-1+\kappa B_0$. Put $\kappa=r_1/(2d)$ and $r=\kappa B_0/2$. Fix the previous contribution $U$ before choosing $S\le ne^{-r/2}/(1+U)$, giving an increment of $O(ne^{-r/2}/r)$ per scale. Using $\lceil C_0\log m\rceil$ disjoint cores in stage two with $C_0>12/\kappa$ ensures $e^{-r/2}\le m^{-3}$ in stage three. Choose a completely split prime $\ell$ with $m^2\le\log\ell\le2m^2$ and cover $\mathbb R_{>0}/\ell^{\mathbb Z}$ with $O(m^2)$ third-stage cores. Powers of $\ell$ move each representative to an arbitrarily small scale. The total increment is $o(n)$.

<!-- cite:cprop -->[§12.2.3, (12.2)–(12.3) · p. 81](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:ccover -->[§12.2.4, (12.4) · p. 82](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite -->

### 4. Interpolate output basis vectors before reduction

Put $V=D/100$. Take an independent label $z$ in a box $Z\subset\mathcal O_K$ of radius $e^{C_1m}$ in an integral basis. Give $z$ the third-stage masks with an extra clause $V\cdot P$. The pressure $C$ of this auxiliary system satisfies $C-C_{\rm dum}\ge |V|\log|Z|-o_t(1)$ even after subtracting dummies. A nonzero difference has absolute norm less than $\ell$, so reduction above $\ell$ separates all elements of the box. Over $\mathbb F_\ell$, use the covering and Lemma 7.14 to copy to $V$, then delete the masks to retain the value of an independent label between two points.

<!-- cite:cbox -->[§12.3.1, (12.5) · p. 82](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:cfread -->[Lemma 7.14 · pp. 56–57](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite -->

In characteristic zero take $B=m^3$ copies and let $M\le e^{O(m)}$ count the possible values of $w$. Share one interpolation index $c=1,\dots,BM+1$ across the copies at $O,V$ and all third-stage sensor positions of this output. These lie on a bounded segment. In each copy add an independent label $z'$ between $O,V$ in a box $Z'$ enlarged in radius by a factor $1+e^{-m}$. Take $C_1$ large enough to ensure $z+cw\in Z'$ throughout. The three terms of $z'-cw=-c(w+Y)+cY+z'$ can be read on the three clauses. Restricting to $z'=z+cw$ at $O$ restores the input $z$ of the auxiliary system. Apply the all-ones functional to the index $c$ everywhere except at $V$. At $V$ extract the following top coefficient, then use a second Vandermonde map on the $M$ values to recover the basis indices for each $w_j$ and hence each $y_j$.

$$[c^{\sum_j e_j}]\prod_{j=1}^B(z_j+cw_j)^{e_j}=\prod_{j=1}^B w_j^{e_j},\qquad 0\le e_j<M.$$

<!-- cite:cinterp -->[§12.3.1 · p. 83](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite -->

Writing $R,R'$ for the pressures before and after the copy, recovery of the auxiliary system gives $B(R'+C)\le B(R+|V|\log|Z'|+C_{\rm dum})+O(m)$. After dividing the $O(m)$ cost of the shared index by $B$ and including the box enlargement, the increment per output is $O(m^{-2})$. Only now reduce coefficients at $(\alpha)$, retaining distinct basis indices for distinct outputs. Lemma 4.3 bounds the $J$-pressure. Over $\mathbb F_q$ apply Lemma 7.14 on each $S_i$ to copy the low residues. Removing all sensors cannot raise normalized pressure, leaving $T^+$ and giving (5.6).

<!-- cite:cfinish -->[§12.3.2 · p. 83](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:creduce -->[Lemma 4.3 · pp. 30–31](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:cfread -->[Lemma 7.14 · pp. 56–57](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:cmask -->[Theorem 7.12 · p. 54](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite -->

## 13. Proof of Corollary 12.3 — Reaching the threshold in the tag test

<!-- proof-target:12 -->Proof target：[Corollary 12.3 · p. 84](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /proof-target -->

<!-- statement:corollary-12-3 -->
### Corollary 12.3 — Depth and angular budget

Keep the tag test in Theorem 5.5 and replace the angular bound (5.3) by (12.6) for fixed $0<\tau\le1$ and $0<\omega<1$.

$$\sum_i\frac{1+h_i}{s_i v_i}\int(\tau V_i\cdot P-h_{K_i}(P))_+\,d\mu(P)=O(nX^{1-\omega}).$$

Keep low residue copies at $V_i$. In this section define $T^+,e(T)$ by replacing the output position $D/100$ in (5.1) by $vD$. For $0<v\le u_*=\tfrac{3}{4}\tau$, the bound $J(T^+)\le H(T)+\mathcal B_{\rm low}+o(n)$ still holds. In particular one may replace the factor $2$ in (5.3) by any fixed $\tau'>0$ and allow a constant multiple of the budget, taking $\tau=\min(1,\tau')$.

<!-- cite:c123 -->[Corollary 12.3 · p. 84](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite -->
<!-- /statement -->

![Retain exact outputs at the preceding depth to offset the increased expense of low sensors](diagrams/full-depth.en.svg)

### 1. Reuse exact copies at the preceding depth

The comparison with Theorem 5.6 needs only $D/100$. To investigate attainable depth, this corollary repeats the three stages of §12.2 a fixed $J_*$ times. Set $\epsilon_j=m^{-2j/J_*}$, $u_0=0$ and $u_j=u_*-5\epsilon_j$ $(1\le j\le J_*)$. In pass $j$, retaining the exact outputs at $u_{j-1}D$ gives a read of $w$ on $u_{j-1}s_+$. The additional demand of a sensor at scale $S$ is therefore only $P_W\ll\epsilon_{j-1}S$. After copying the exact outputs to $u_jD$, discard the preceding output legs and the high sensors of this pass. Use the same centers for the low sensors throughout.

<!-- cite:cpasses -->[§12.4, (12.6) · pp. 84–85](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:cdiff -->[§11.2.1, (11.4) · p. 75](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite -->

Scale the low tents by $\theta_j=\tau(1-\epsilon_j)$ and use threshold $3\theta_j\sigma/4$ at target abscissa $\sigma$. The original holding and tag-$1$ conditions still apply at this threshold. Even after a small intercept increase the positive tents stay below $\tau(1-\epsilon_j/2)v_i s$. In the directions contributing to the increment, the integrand of (12.6) is thus at least $\tau\epsilon_jv_i s/2$, giving $U\ll nX^{1-\omega/2}/\epsilon_j$.

<!-- cite:cpasses -->[§12.4, (12.6) · pp. 84–85](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:cheight -->[Proof of Corollary 12.3 · p. 85](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite -->

### 2. Sum the losses and restore the final positions

Use successive depths $u_*-b\epsilon_j$ $(b=2,3,4)$ and shrink the log radius of a core to $c_1\epsilon_j$. At each depth $a$ impose $W(s)/s<a+\epsilon_j/4$ for $s>0$ and $W(s)/s>a-\epsilon_j/4$ on the core. This keeps the upper threshold $3\theta_j/4$, the three stages and the destination $u_j$ strictly separated. Use $\asymp\epsilon_j^{-1}\log m$ cores in each of stages one and two to preserve the total log length needed at the next stage. Stage three uses $O(m^2/\epsilon_j)$ cores for the covering. The previous read contributes a factor $\epsilon_{j-1}$ to the cost, limiting the loss to the ratio $\epsilon_{j-1}/\epsilon_j=m^{2/J_*}$. The first-stage increment per output is $O(m^{2/J_*}X^{-\omega/2})+o(1)$. With surpluses at least $c_2\log m$ and $c_3C_0\log m$ in the next two stages, first choose $2/J_*<\min(c_2/2,\omega/2)$ and then $c_3C_0/2>2+2/J_*$. The total increment for outputs over all passes is $o(n)$.

<!-- cite:cheight -->[Proof of Corollary 12.3 · p. 85](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite -->

The low envelopes increase at the same centers and the integrals of their differences telescope. After reduction, Lemma 6.1 bounds the cost of copying from $\theta_{J_*}V_i$ to $V_i$ by the difference between the original budget and that for the last envelope. The remaining output displacement $5m^{-2}$ costs only $O(n/m)$ by (4.1), since each leg has log dimension $O(m)$. Intermediate copies at $vD$ are free between $O$ and $u_*D$. Finally, for $\tau=\min(1,\tau')$ the integrand in (12.6) is at most $v_i s$ on the angular region for $\tau'$ and zero outside, and one can choose $\omega>0$ with $m^{2+50\xi}=O(X^{1-\omega})$.

<!-- cite:crestore -->[Proof of Corollary 12.3 · p. 86](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:creveal -->[Lemma 6.1 · pp. 38–39](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:cmove -->[(4.1) · p. 28](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:c123 -->[Corollary 12.3 · p. 84](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite -->

## 14. Proof of Theorem 13.2 — Two signals for one digit

<!-- proof-target:13 -->Proof target：[Theorem 13.2 · p. 89](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /proof-target -->

<!-- statement:theorem-13-2 -->
### Theorem 13.2 — Existence of digit circuits

Fix sufficiently large $q$ in the regular data of Definition 3.2 and retain $H,J$ from §5. Put $c=(\log q)/d,\ N=\lfloor m^{1+2\xi}\rfloor$. For $s>0$ take the sectors of slopes $r/s$ in $[2,3],[1.9,3.1]$ respectively and denote them by $\Omega,\Omega^+$. Set $\Delta=\int_\Omega s\,d\mu$.

$$m\le j<N,\qquad R=\begin{cases}m^{100}&j<N/2,\\(N-j+\log m)^{20}&j\ge N/2,\end{cases}\qquad \tau=R^{-1/2}.$$

For all sufficiently large $X$, every such integer $j$ and every read profile with $0\le F\le s_+,\ F|_\Omega=s,\ F|_{(\Omega^+)^c}=0$, the following circuit exists with uniform estimates. A centered label tensor $T$ carries $n\ge1$ lanes of integral signals $o,z$ and the low signals of §5. The low data satisfy the quasi-polynomial bounds and the left side of (5.3) is at most $nm^{1+10\xi}$. The log width of $z$ is bounded by $cj$ plus $m\,\mathrm{polylog}(m)$ for a low digit or $\mathrm{polylog}(R)$ for a high digit.

Let $T_*$ include the low residue copies. In every tag test, in $\Omega^+$ at $s=1$, the signal $h(z)$ passes tag $m$. In $T_*$ the difference $z-\beta_j o\bmod\alpha^N$ is known on $F$ by finitely many applications of Theorem 6.6. For the joint read of $o\bmod\alpha$ write $R_o$ for the normalized increment. Then

$$J(T_*)\ge H(T)+\mathcal B_{\rm low}-O(n/R),\qquad R_o(\tau F)\ge n\big(\tau\Delta\log q-O(1/R)\big).$$

<!-- cite:d131 -->[Definition 13.1 · pp. 88–89](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:d132 -->[Theorem 13.2 · p. 89](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite -->
<!-- /statement -->

![Obtaining all four digit conditions in the low and high ranges](diagrams/digit.en.svg)

### 1. Separate the two characteristics

Complete splitting gives $\mathcal O_K/(\alpha^N)\simeq\mathbb Z/q^N\mathbb Z$. Choose $(\beta_j)=(\alpha^j)$ with $|\sigma(\beta_j)|\asymp_K q^{j/d}$ at every embedding. At a test prime we apply $h$ before reduction, so we need identities in the ring of integers for the tags. For the comparison in $J$, knowledge of the correction lets us replace $z$ by $\beta_j o$ when reading a sum. This knowledge survives extensions preserving the copies and identities. The residue increment bound is required only in the digit's own tensor.

<!-- cite:dbeta -->[(3.10) · p. 26](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:d13a -->[§§13.1–13.2 · pp. 86–88](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:d66 -->[Theorem 6.6 · p. 43](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite -->

### 2. Choose the degree to fit the width

Theorem 17.1 filters products by slope. In the low range degree $m$ supplies all four conditions. In the high range degree $q$ supplies both increment estimates and the angular data of the last product. These data form a high seed. Theorem 20.1 preserves its lanes and $o$ and corrects $\beta_j o$ integrally. For $j\ge N/2$ there are enough powers of $\alpha$ to clear denominators and achieve both multiplicity and free correction within the width bound. This covers every $j$.

<!-- cite:d171 -->[Theorem 17.1 · p. 107](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:d201 -->[Theorem 20.1 · p. 129](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:d208 -->[§20.8 · p. 142](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite -->

## 15. Proof of Theorem 16.1 — Reflection measures the cost of a permuted copy

<!-- proof-target:14 -->Proof target：[Theorem 16.1 · p. 98](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /proof-target -->

<!-- statement:theorem-16-1 -->
### Theorem 16.1 — Mirror bound

For $T\ge1$ take finite planar sets $O\in K_0\subseteq K_1$ and $O\in S$. Let $K_0$ lie in the closed upper half-plane and $S$ in the closed lower half-plane. The interval spanned by points of $S$ on the horizontal axis contains $[-T,T]$ and the horizontal projection of $K_0$. For $s>0$ assume that $r\le-s$ implies $h_{K_0}=0$, and $r\ge-Ts$ implies $h_{K_1}=h_{K_0}$.

On $K_1$ take the label $Y\in\mathbb F_q^n$ and on $S$ the permutation $\pi\in\mathfrak S_n$, independently as diagonals. Upon adding at $V=(-1,1)$ a copy of $b=\pi Y$, the increment in $J$, denoted by $C_n$, has a limit after normalization,

$$\lim_{n\to\infty}\frac{C_n}{n\log q}\ \ge\int_{s>0,\ s<r\le Ts}(r-s)\,d\mu=\frac12\left(\sqrt2-\frac{T+1}{\sqrt{T^2+1}}\right).$$

<!-- cite:d161 -->[Theorem 16.1 · p. 98](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite -->
<!-- /statement -->

![Removing the control cost and unfolding the two planes to compare widths](diagrams/mirror.en.svg)

### 1. Take the limit on two planes sharing a permutation

For a tensor on two planes glued along $S$, denoted by $U$, permute the copies in $U^{\otimes n}$ at every unshared site of the second plane by one common permutation. Sum over permutations, copying their labels to $S$. Place both planes at their original coordinates to obtain $T_n(U)$.

$$t_n(U)=J(T_n(U))-W(S)\log(n!),\qquad t(U)=\lim_n t_n(U)/n=\sup_n t_n(U)/n.$$

Concatenating all left translates of a list of permutations cannot decrease its value net of label cost. A list preserving two blocks thus gives superadditivity of $t_n$ in the lane count. Sending all indices from the origin gives a linear upper bound. Grouping two permutations by their relative permutation makes $t$ subadditive on tensor products, with equality if one factor lies on a single plane.

<!-- cite:d166 -->[Lemma 16.6 · pp. 103–104](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite -->

### 2. Determine the distance between the two copies of one point

At $a=(0,1)$ place a vector selected by a label on $S$, in dimension $d'$. Varying the label count, dimension $d'\ge2$ and vector families giving a nonzero tensor, the supremum of the value net of label cost divided by $\log d'$ equals $1$. Strict spectral comparison and convex separation fit several bounds by a measure. Fixing all values on the original plane forces a common scale by equality in Jensen's inequality. In an extension this gives a point adding no width to $S$ whose distance to $a$ is at most that supremum.

<!-- cite:dg22 -->[&#91;OpenAI26i, Lemma 2.2, p. 9&#93;](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Euclidean-geometry-in-the-asymptotic-spectrum-of-tensors-November-24-2026/paper.pdf)<!-- /cite --> <!-- cite:d163 -->[Lemma 16.3 · p. 101](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:d165 -->[Claim 16.5 · p. 102](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite -->

A decrease in distance along an upward vertical in the upper half-plane would violate submodularity of the width increment from lifting a point just above a short horizontal segment. In the tangent limit the relevant triangles are flat because the comparison and actual angles agree. Differentiating their semiperimeter increments reverses the angle inequality given by first variation. Monotonicity and the squared-distance inequality in $\mathrm{CAT}(0)$ give distance at least $1$.

<!-- cite:d164 -->[Lemma 16.4 · pp. 102–103](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:dbhvar -->[&#91;BH99, Corollary II.3.6, print p. 185 / PDF p. 208&#93;](https://webhomes.maths.ed.ac.uk/~v1ranick/papers/bridsonhaefligerx.pdf#page=208)<!-- /cite --> <!-- cite:dbhflat -->[&#91;BH99, Proposition II.2.9, print p. 180 / PDF p. 203&#93;](https://webhomes.maths.ed.ac.uk/~v1ranick/papers/bridsonhaefligerx.pdf#page=203)<!-- /cite --> <!-- cite:d162 -->[Lemma 16.2 · p. 100](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite -->

Between the two copies of $a$ take a wire of dimension $D'$, denoted by $E_{D'}$. Realize near-optimal vector families independently at both ends. With block dimension $L\ge2d'$, for each label $c$ join full-row-rank matrices $A,B$ when $AB^{\mathsf T}=v_c v_c^{\mathsf T}$. A group action transitive on each side gives a regular bipartite graph of positive degree, so edge counting verifies Hall's condition. For sequences with fixed label counts, a perfect matching permits independent orders at both ends. Send the sequence length and then the vector dimension to infinity, then the approximation error to zero, to obtain $t(E_{D'})=2\log D'$.

<!-- cite:d167 -->[Lemma 16.7 · pp. 104–105](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:dhall -->[&#91;Hall35, Theorem 1, print p. 27 / PDF p. 2&#93;](https://deltadbu.github.io/UCAS_algorithm_course/Lectures/Hall1935.pdf#page=2)<!-- /cite -->

### 3. Remove points outside the reflected strip from the comparison

On $K_1$ in the first plane and $V$ in the second take a common diagonal of dimension $q$, denoted by $U$. Since $T_n(U)$ is the tensor after copying, $\lim_n C_n/(n\log q)=t(U)/\log q-W(K_1)$. Realize the upper bound for $U$, namely $t(U)$, together with the wire lower bound and pass to a geodesic $\mathrm{CAT}(0)$ extension preserving each plane's values. Since the two copies of $a$ have distance $2$, the distance between corresponding points $(x,y)$ above the shared interval minus $2y$ is convex, nonpositive and zero at an interior point. It vanishes throughout the upper strip. Squared-distance convexity then unfolds the two strips into one flat strip. The second copy of $V$ maps to $V'=(-1,-1)$.

<!-- cite:dg33 -->[&#91;OpenAI26i, Proposition 3.3, p. 14&#93;](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Euclidean-geometry-in-the-asymptotic-spectrum-of-tensors-November-24-2026/paper.pdf)<!-- /cite --> <!-- cite:dg34 -->[&#91;OpenAI26i, Corollary 3.4, p. 15&#93;](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Euclidean-geometry-in-the-asymptotic-spectrum-of-tensors-November-24-2026/paper.pdf)<!-- /cite --> <!-- cite:dg43 -->[&#91;OpenAI26i, Theorem 4.3, p. 21&#93;](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Euclidean-geometry-in-the-asymptotic-spectrum-of-tensors-November-24-2026/paper.pdf)<!-- /cite --> <!-- cite:d168 -->[Lemma 16.8 · pp. 105–106](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite -->

The whole of $K_1$ need not fit in the strip. With the shared point $D_*=(T-1,0)$ and width increment $W(Z\mid A)=W(A\cup Z)-W(A)$, monotonicity and submodularity give

$$\frac{t(U)}{\log q}-W(K_1)\ge W(V\mid K_1)\ge W(D_*\mid K_1)-W(D_*\mid K_0,V).$$

Compute the first increment on the original plane and the second in the unfolded strip. Lemma 16.2 extends the planar mean-width formula to convex regions. On the arc $s>0,\ -Ts\le r<-s$ the integrand of the difference equals $-s-r$, and it is nonnegative elsewhere. Reflecting $r$ gives the desired integral. All placements are fixed before $n\to\infty$, so adding any positive tolerance to the tail loss $1/(2T)$ suffices to select finitely many lanes.

<!-- cite:dg53 -->[&#91;OpenAI26i, Theorem 5.3, p. 25&#93;](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Euclidean-geometry-in-the-asymptotic-spectrum-of-tensors-November-24-2026/paper.pdf)<!-- /cite --> <!-- cite:d162 -->[Lemma 16.2 · p. 100](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:d16end -->[(16.3) · p. 107](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite -->

## 16. Proof of Theorem 17.1 — Filtering powers by slope and completing the low digits

<!-- proof-target:15 -->Proof target：[Theorem 17.1 · p. 107](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /proof-target -->

<!-- statement:theorem-17-1 -->
### Theorem 17.1 — Filtered powers

For regular data with sufficiently large fixed $q$, all sufficiently large $X$ and every $F$ satisfying (13.2), the range $m\le j<N/2$ admits full digit circuits as in Definition 13.1, and $N/2\le j<N$ admits high seeds as in Definition 15.3, with the respective uniform bounds.

A seed has no low signals and satisfies the initial and residue bounds. Its signal $o$ is a signed sum of $\mathrm{poly}(R)$ packets $w$, allowing lane permutations on individual terms. Each $w$ has factors $x,y$ and closed slope intervals $I_x,I_y,I_w$ of positive length. The log widths of $o,x,y,w$ are $\mathrm{polylog}(R)$, and the holding polytopes of $x,y,w$ have quasi-polynomial size. For all $a_i\in I_i$,

$$a_x<a_w<a_y,\qquad \frac1{2q}\le\frac{a_y-a_w}{a_y-a_x}\le\frac2q,\qquad |I_i|\le\operatorname{dist}(I_x,I_y)/q^2.$$

A common bound $M$ with $1000q\le M\le\mathrm{poly}(R)$ controls absolute endpoints and the reciprocal gap. Each factor's holding polytope has support at least $M^{10}\|P\|$ off its sector. On $1/2\le s\le2$, the support bound for $w$ outside the open output sector and for each summand in the decomposition of $xy-w$ inside the closed sector is at least $100$. Permutations are available at $\pm1000D$, and counting each first-factor list entry once gives $\sum_x\int_{\mathrm{sector}(I_x)}s\,d\mu=O(1)$.

<!-- cite:d171 -->[Theorem 17.1 · p. 107](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:d153 -->[Definition 15.3 · pp. 97–98](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite -->
<!-- /statement -->

![Separating input slopes to divide horizontal momentum and propagate tags and depth](diagrams/filtered.en.svg)

### 1. Split by direction with exact integral sums

For a split $x=x_A+x_B$ take one summand as a free label in a large lattice box and the other as the difference. Reading modulo the side length bounds the increment below. The union of translated boxes bounds it above. Placing the two sets of added vertices far apart on opposite sides of the cut shortens the arcs where both supports are large. Iteration gives integral summands, called packets, with large support outside assigned open sectors. Even after prior reads, the increments in $H,J$ for each split lie within a prescribed error of one common nominal value.

<!-- cite:d133 -->[§13.3 · p. 88](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:d151 -->[Lemma 15.1 · p. 95](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:d152 -->[Corollary 15.2 · pp. 96–97](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite -->

### 2. Avoid products along a single ray

Take $k=m$ or $q$ and $B=R^{C_0}$ with a sufficiently large fixed exponent. Localize $Y$ at negative slopes. With a permutation available in the lower half-plane, split $b=\pi Y=u+a$ into an upward packet $u$ and a downward packet $a$. Start with $v_1=u$. At degree $i$ filter each product on the right of

$$uv_{i-1}=\pi\big(Y(\pi^{-1}v_{i-1})\big)-av_{i-1}.$$

Both products now admit a negative-slope factor of degree $1$, denoted by $x$, and a positive-slope factor of degree $i-1$, denoted by $y$. Output slope is a weighted mean of the two slopes with horizontal components as weights. Retain an output only if some triple in the bins satisfies $|(a_y-a_w)/(a_y-a_x)-1/i|\le\chi=B^{-12}$. Restore signs and permutations, keeping the upward part as $v_i$ except at the last stage. The mesh is much smaller than the gap. For $s\ge B^{-2},\ r/s\in I_w$ and decompositions where both support values are at most $B^4$, this yields $|s(P_x)/s-1/i|\le3\chi$.

<!-- cite:d171a -->[§17.1 · pp. 108–109](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:d172 -->[Definition 17.2 · p. 111](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:d181eq -->[(18.1) · p. 114](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite -->

### 3. Propagate tags and free correction for low digits

For low digits introduce an independent $q$-ary vector $A$, start from $A+\lambda Y$ and split coefficient by coefficient. Write the output as $\sum_{e=0}^k C_e\lambda^e$ and set $o=C_k$. Since $j\ge k=m$, the integral output can be taken to be

$$z=\frac{\beta_j}{\alpha^k}\sum_{e=0}^k C_e\alpha^e=\beta_j o+\sum_{e<k}\beta_j\alpha^{e-k}C_e.$$

Give the low signal $A+\alpha Y$ the band $L/k$ and destination $10kD$. For $s$ near $1/k$ the buffer at $l\in L^\circ$ allows (5.4), and the residue identifies $A$. Trimming the interval for $s/i$ slightly at each step absorbs the error in the division. Both horizontal components are positive, so tags add. Every term of a subleading coefficient contains a subleading coefficient of a factor. Infimal convolution thus preserves a knowledge bound of $1$. At $s=1$ this gives tag $m$, while homogeneity makes the correction known on $s_+\ge F$.

<!-- cite:d173 -->[§17.3.4 · p. 111](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:d181 -->[Lemma 18.1 · pp. 115–116](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:d181low -->[§18.1.3 · p. 116](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite -->

### 4. Recover the increments and extract high seeds

The total split error per lane is $O(B^{-120})$. In the low range, adding the copies of $A$ before splitting gives the exact width increment $\mathcal B_{\rm low}$ from the independent diagonal. In the high range start with $Y$ alone. The final filter at $i=q$ supplies the seed's angular conditions. Only two fans supply first factors, so their sector integrals have bounded sum. Log width increases by $O(\log^2 B)$ per stage, meeting the low allowance and the high seed bound $\mathrm{polylog}(R)$.

<!-- cite:d174 -->[§17.4 · pp. 111–113](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:d153 -->[Definition 15.3 · pp. 97–98](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite -->

In both ranges the input holding set has support, for $s>0$, equal to $W_0\max(0,s+r,-T_0s-r)$ with $T_0=B^{120},\ W_0=B^{5000}$. Omitting the third term gives the upper half-plane set $K_0$. Extending the horizontal control interval to $\pm B^{6000}$ permits the mirror bound. For sufficiently many finite lanes, even after splitting, the copy of $b$ has increment per lane at least $(\log q)\int_{s>0,r>s}(r-s)\,d\mu-O_q(B^{-120})$. Proposition 18.3 below converts this into the required residue estimate for $o$, completing both constructions.

<!-- cite:d173in -->[§17.3.1 · p. 110](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:d174 -->[§17.4 · pp. 111–113](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:d183 -->[Proposition 18.3 · p. 118](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite -->

## 17. Proof of Proposition 18.3 — From a depth difference quotient to joint reads

<!-- proof-target:16 -->Proof target：[Proposition 18.3 · p. 118](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /proof-target -->

<!-- statement:proposition-18-3 -->
### Proposition 18.3 — Joint saturation in the upper cone

For either construction in §17 take the residue of $o$, denoted by $\bar o\in\mathbb F_q^n$. Apply $1\le d'\le n$ affine forms with independent linear parts and call the values $y_a$. Over $T_*$ read them at homogeneous profiles $f_a$, writing $J_y(f_1,\ldots,f_{d'})$ for the joint increment after subtracting baselines. Put $\Gamma_+=\{s>0,r>s\}$. In this section $c=B^{-60}$ denotes the probe scale. Uniformly in all choices and $\lambda>0$,

$$\frac{J_y(f_1,\ldots,f_{d'})}{n}\ge\frac{\log q}{n}\sum_{a=1}^{d'}\int_{\Gamma_+}\min\{f_a,\lambda s\}\,d\mu-O_q(\lambda B^{-2}+c).$$

<!-- cite:d183 -->[Proposition 18.3 · p. 118](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite -->
<!-- /statement -->

![Recovering the power near a tangent and canceling a common integral](diagrams/saturation.en.svg)

### 1. Scale input depth by degree

Put $\eta=B^{-2},\ \sigma=B^{-45}$. On $[1,q]$ interpolate $(1-3q\eta)t+\eta t^2$ linearly on a mesh of width at most $B^{-50}$ to obtain $\psi$. Give each input $Y$ the profile $c\psi(s)$, tapered linearly to zero outside the interval, and call the list $\mathcal X$. Each main signal of degree $i$ has depth at least $ci\psi(s/i)$ on a slightly trimmed band. The weighted average of the factors' horizontal momenta per degree is $s/i$, so convexity bounds the infimal convolution from below.

<!-- cite:d181 -->[Lemma 18.1 · pp. 115–116](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:d182a -->[§18.2.1 · pp. 116–117](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite -->

### 2. Turn excess depth above a tangent into an ideal

Over $\mathbb F_q$ work in units of $c$. Extend a mesh segment to a line and tilt it slightly, using in degree $i$ the function $\ell_i(P)=A_0s+iC_\ell-(\sigma/T_0)(2T_0s+r)$. For expressions with depth at least $\ell_i$ write $\mathcal D_i$, and for those with an additional margin of $\zeta=B^{-40}$ write $\mathcal N_i$. Additivity in the pair of degree and momentum gives $\mathcal N_i\mathcal D_j\subseteq\mathcal N_{i+j}$, allowing repeated substitutions at the same precision.

<!-- cite:d183i -->[§18.3.1 · p. 120](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite -->

Split each signal formally as $z=z^*+z^{\rm rem}$. At distance from the tangency point $t_0$ given by $|s/i-t_0|\ge B^{-15}$, curvature and the penalty in the split give the selected depth profile of $z^*$ the required margin. If the product profile lacks this margin, choose a decomposition where both factors are shallow. Both lie in the remaining narrow window, giving a horizontal fraction within tolerance $\chi=B^{-12}$, so every contributing output bin survives. Conversely, tracing a retained output back to its operands introduces an error of order $O(k\chi)$, still inside the wider window of width $B^{-3}$ where the remainder is deep. The holding polytopes exclude discarded bins there. This proves $\sum_{\rm retained}w^*\equiv x^*y^*$ for each product.

<!-- cite:d183loc -->[Claim 18.4 · p. 121](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:d183mult -->[(18.14) · pp. 122–123](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite -->

The permutation entries in each row are genuine orthogonal idempotents, and a downward packet cannot contribute to a power of the upward part. Thus $o^*\equiv(u^*)^k$ even after filtering. Since $k$ is a power of $q$, use additivity of Frobenius and the genuine signal identity $u^k=u$ to obtain

$$o-b=\big(o^*-(u^*)^k\big)+o^{\rm rem}-(u^{\rm rem})^k-a.$$

The formal power $(u^*)^k$ cannot be replaced by $u^*$. Bound the two remainder terms using the depths at $P,P/k$ respectively, and $a$ by the down-packet support. The tilt and the requested gain together cost $O_q(k\sigma)=o(\zeta)$. Maximizing the bounds over mesh cells shows that on $1+2\eta\le s/k\le q-2\eta,\ 1+2c\le r/s\le T_0$ the depth of $o-b$ is at least $c(1+\sigma)k\psi(s/k)$.

<!-- cite:d183pow -->[§18.3.4 · p. 123](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:d182 -->[Lemma 18.2 · p. 117](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite -->

### 3. Subtract before dividing by the small step

Probe all lanes of $o$ at $\lambda\Phi$, writing $\mathcal O(\lambda)$ for the list. Use the profile $\Phi$ from (18.6), equal to $k\psi(s/k)$ on the inner region and tapered to zero at the edges. Set

$$E(\lambda)=\frac{C(\mathcal X,\mathcal O(\lambda))}{n},\quad D_0=\int_{\Gamma_+}s\,d\mu\int_1^q\psi(t)\frac{dt}{t^2},\quad D_+=(\log q)\int_{\Gamma_+}s\,d\mu.$$

At $c$ the output probes are already free, and reflecting the negative-slope input cone yields an upper bound with leading term $cD_0$. At $c(1+\sigma)$ Lemma 18.2 transfers the output depth to $b$. In the cost of completing the copy on the shell $1\le k^{-1}\max\{s,T_0^{-1}\|P\|_\infty\}\le q$, the zero-depth leading term cancels the mirror lower bound (17.4). Alongside the original saving $cD_0$ there remains a saving from the increase in depth.

$$\begin{aligned}E(c)&\le cD_0+O_q(B^{-120}),\\ E(c(1+\sigma))&\ge cD_0+c\sigma(D_+-O_q(\eta))-O_q(B^{-120}).\end{aligned}$$

<!-- cite:d182b -->[§18.2.2 · pp. 117–118](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:d82 -->[Theorem 8.2 · p. 58](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:d174 -->[§17.4 · pp. 111–113](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite -->

Replacing $D_0$ by $D_+$ too soon would introduce $O_q(\eta/\sigma)$ into the difference quotient. Cancel the common term before dividing by $c\sigma=B^{-105}$ to obtain a secant slope at least $D_+-O_q(B^{-2})$. Extend by convexity to larger scales and subtract the cost of adding input probes last. This yields $C(\mathcal O(\lambda))/n\ge\lambda D_+-O_q(\lambda B^{-2}+c)$. Nonnegativity suffices at smaller scales.

<!-- cite:d182c -->[§18.2.3 · pp. 118–119](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite -->

### 4. Return to finite reads

Choose a homogeneous profile vanishing outside $\Gamma_+$ that majorizes $\Phi$ and satisfies $G\le s_+$. Theorem 8.2 transfers the bound to the common finite read $\lambda G$. Complete the affine forms to an invertible change of coordinates and translate only one share, giving local bijections. Pad the remaining coordinates with zero profiles and subtract the cost of changing profiles from Theorem 6.3. This gives the asserted minimum, always dividing by the original $n$. Taking $f_a=\tau F,\ \lambda=\tau$ for all coordinates gives on $\Omega$ the minimum $\tau s$ and an error $O_q(1/R)$.

<!-- cite:d183proof -->[Proposition 18.3 · pp. 118–119](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:d63 -->[Theorem 6.3 · p. 40](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite -->

## 18. Proof of Theorem 20.1 — Correcting high digits by angular displacement

<!-- proof-target:17 -->Proof target：[Theorem 20.1 · p. 129](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /proof-target -->

<!-- statement:theorem-20-1 -->
### Theorem 20.1 — Construction of a high digit

For regular data with sufficiently large fixed $q$, take sufficiently large $X$, a profile $F$ satisfying (13.2), and $N/2\le j<N$. Any high seed of Definition 15.3 extends to a full digit circuit as in Definition 13.1 with the same lanes and signal $o$. More precisely, take $z=\beta_j o-\mathcal R$ with the following bound in each lane.

$$\max_\sigma|\sigma(\mathcal R)|=o(q^{j/d}).$$

The correction preserves the high-digit width bound. Since $F\le s_+$, after the low residue copies $\mathcal R\bmod\alpha^N$ is known on $s_+$ and hence on $F$. In every tag test $h(z)$ on $\Omega^+$ at $s=1$ passes tag $m$.

<!-- cite:d201 -->[Theorem 20.1 · p. 129](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:d131 -->[Definition 13.1 · pp. 88–89](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite -->
<!-- /statement -->

![Using bit idempotence to separate terms supplying tags from corrections to subtract](diagrams/clock.en.svg)

### 1. Measure one multiplication by its change in direction

For each seed packet $w$ localize the first factor $x$ to its sector and expand its integral-basis coordinates in binary. Multiply each bit $b$ by the anchor $y$. Set $a=\max I_x,\ g=\min I_y-a$ and $\ell(P)=(r-as)/g$. The multiplier sector has $-s/q^2\le\ell\le0$. In the initial sector of $y$ one has $\ell/s\ge1$, and in the final sector of $w$ one has $\ell/s\le1-1/(2q)$. Measure time by direction using $t=s/\ell$. Bound the denominator below and clip the value where needed, sampling time on a fine grid of angular cells.

<!-- cite:d201a -->[§20.1 · pp. 130–131](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:d202 -->[§20.2 · pp. 131–132](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite -->

Now set $k=\lceil m(\log m)^3\rceil,\ v_0=1/(100qk)$. On paths reaching the output sector at $0.9\le s\le1.1$ in at most $2k$ steps, support constraints imply $0.8\le s,\ell\le1.2$ throughout. Total displacement is at least $1/(3q)$. For a multiplier with horizontal component $s_i$ the step displacement lies between $s_i/2$ and $2s_i$ up to $o(v_0)$. This lets angular cuts test horizontal components.

<!-- cite:d206a -->[§20.6.1 · pp. 137–138](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite -->

### 2. Isolate a single factor using average displacement

For commuting multiplication operators $M_i$ on a direct sum over cells, use central variables with $\lambda_i^2=0$. Factor $\prod_i(1+\lambda_i M_i)$ by intervals of block displacement divided by degree, putting higher intervals on the left. Displacements and degrees add along paths, so the ratio for a product is a weighted mean. After subtracting lower-degree contributions, each block belongs to a unique interval. The inverse factor $W_I$ has the same support constraint.

<!-- cite:d191 -->[§19.2 · pp. 125–126](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite -->

If all blocks of one factor lie below $I$, commute it to the far right and absorb it into the lower factor. The coefficient of $W_I$ involving its variable is then zero. Use the left end for the upper side. More generally, for any one specified slot we can choose a path expression excluding its blocks on one side. The order matters because cutting factors individually may destroy commutation.

<!-- cite:d192 -->[Lemma 19.2 · pp. 126–127](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite -->

For idempotent bit multiplication $M^2=M$ use $P(X)=\sum_{u=k}^{2k-1}\binom{2k-1}u X^u(1-X)^{2k-1-u}$. The constant term of $P(M+Y)$ is $M$ and degrees $1,\ldots,k-1$ vanish. At threshold $v_0$ write the slow factor as $S$ and the inverse fast factor as $W$. With subscripts counting specified slots and $a_i=[X^i]P$ one gets

$$M=\sum_{n=1}^{2k-1}a_n S_n+\sum_{i=k}^{2k-1} W_i\big(-a_i+(1+(-1)^i)a_i M\big).$$

The slow terms have displacement below $2kv_0<1/(3q)$ and cannot reach the target. The second sum has at least $k$ fast slots in each term.

<!-- cite:d193 -->[Lemma 19.3 · pp. 127–128](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite -->

### 3. Realize the correction over the integers

Subdivide the fast range into dyadic windows $I=[v,2v)$ and the range of the test parameter $l$ into intervals $[d_0,2d_0]$. Both counts are $O(\log m)$. In the most populated window $I$ assign $2m$ slots to each test interval. With independent residue representatives $A$ use the expansion

$$r_0=\lfloor m^\xi\rfloor,\qquad \gamma=\beta_{r_0},\qquad L_A=\gamma b+A,\qquad b=L_A/\gamma-A/\gamma.$$

Keep terms with fewer occurrences of $A/\gamma$ than $m$ and subtract the rest as corrections. In a correction $e$ let the number of scaled slots be $d_e$. We have $r_0d_e\le2kr_0=o(N)\le j$ for large $m$. Compute with integral numerators and multiply the sum over end cells $R_e$ by the algebraic integer $\beta_j/\gamma^{d_e}$. Each path has at least $m$ small numerators, so the log-width saving $\frac{m r_0\log q}{d}$ dominates losses of order $k\,\mathrm{polylog}(m)$.

Write the localized component as $x_+=\sum_b c_b b$ and denote by $C_e$ the integer coefficient after grouping like terms. In (20.3) we compute $z$ by applying the original permutations and signs to the following adjusted packets and summing.

$$\beta_j w-\sum_b c_b\sum_{e\in\mathrm{Correction}(b)} C_e\frac{\beta_j}{\gamma^{d_e}}R_e.$$

<!-- cite:d203 -->[§20.3 · pp. 132–133](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:d204 -->[§20.4 · pp. 133–135](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite -->

Reuse computations indexed by multiplicities of repeated letters, combining only terms of equal multidegree. Reuse the low signal $L_A$ for a fixed first factor, bit and pair of intervals. The seed's sector integral bound keeps the left side of (5.3) at most $nm^{1+10\xi}$. The residue copy recovers $A$ itself and costs exactly the allowance for the independent diagonal. Total split error is $O(n/R)$. Comparing the original residue read before and after extension preserves its lower bound.

<!-- cite:d194 -->[Lemma 19.4 · pp. 128–129](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:d202 -->[§20.2 · pp. 131–132](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:d204 -->[§20.4 · pp. 133–135](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite -->

### 4. Supply tags to the retained terms at the test prime

After conjugation and reduction $\gamma$ is a unit. Agreement at $P$ means that the last spectrum of the difference omits $P$. For $0.9\le s\le1.1,\ r/s\in I_w$, the holding condition gives agreement of $w$ and $xy$. The spectrum of $x-x_+$ lies in a ball of radius $M^{-10}$. Subtracting a point in this ball from $P$ changes the slope by less than $g/(2q)$. This can neither bridge the gap to $I_y$ nor bring the difference near the origin. The product rule gives agreement of $xy$ and $x_+y$ too.

<!-- cite:d205 -->[§20.5 · pp. 135–137](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite -->

Let $D$ be the column of linear cuts and $\Sigma$ the sum of components, with $\Sigma D=1$. For multiplication $M_u$ the operators $T_u=DM_u\Sigma$ satisfy $T_uT_v=T_{uv}$ and preserve bit idempotence. Discrepancies between integral splits and linear cuts start spectrally near the origin. Each step increases $\ell$ too little to reach the target $\ell>0.7$. The matrix and normalized integral computations therefore agree at the endpoint.

<!-- cite:d205 -->[§20.5 · pp. 135–137](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:d202lem -->[Lemma 20.2 · pp. 136–137](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite -->

A retained term has, for the interval containing $l$, at least $m$ occurrences of $L_A/\gamma$. Cut each designated factor into $s\le v/4$, $v/4\le s\le8v$ and $s\ge8v$. If a side piece occurs, apply Lemma 19.2 at that slot to contradict the displacement bound. For middle pieces put $s_i=d_0v/8$. Then $ls\in(s_i,qs_i)$ and the residue destination pairing exceeds the threshold. Each of the chosen factors adds a tag away from the origin, excluding the target from the last spectrum. After subtraction the permutation shifts horizontal momentum by at most $(3/4)/1000$, preserving the conclusion at $s=1$.

<!-- cite:d201eq -->[(20.1) · p. 131](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:d203lem -->[Lemma 20.3 · p. 138](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:d206c -->[§20.6.3 · p. 139](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite -->

### 5. Kill a correction with one pad in the residue ring

Take the module of signals valued in $\mathcal O_K/(\alpha^N)$ modulo those known on $H_0=10\ell_+$. Each letter is known on $H_0$ since in the sector of $I_x$ one has $\ell\le0$ and the support function of the holding polytope dominates $H_0$ outside. By $H_0*H_0=H_0$ and the product rule, multiplication by each letter acts on the quotient. Classes confined to cells by large knowledge profiles outside their interiors form a direct sum. Subtracting all other components fixes knowledge inside each cell too. Auxiliary splits through degree $2k$ and separate summands for the levels make cell components after multiplication unique. The operators commute, but the degree shift precludes assuming bit idempotence here.

<!-- cite:d207 -->[§§20.7.1–20.7.2 · pp. 139–141](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite -->

Once a low residue copy identifies $A$, its knowledge profile dominates $(mM)^{35}\|P\|$ in every direction. Every nonzero block of multiplication by $A$ in the quotient therefore has absolute displacement below $v_0$. Each correction has at least one such slot, so Lemma 19.2 kills its window coefficient. In the end cell $H_0\ge s_+$, and outside it confinement suffices. Thus $R_e$ is known on $s_+$. Reduce $\beta_j/\gamma^{d_e}$ only after computing it integrally, avoiding division in the residue ring.

<!-- cite:d204lem -->[Lemma 20.4 · p. 141](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:d207end -->[§20.7.4 · pp. 141–142](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite -->

## 19. Proof of Theorem 5.6 — Assembling the digits to retain the extra output

<!-- proof-target:18 -->Proof target：[Theorem 5.6 · p. 36](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /proof-target -->

<!-- statement:theorem-5-6 -->
### Theorem 5.6 — Geometric construction

Take regular data as in Definition 3.2 with sufficiently large fixed $q$. Given any $H$ of Theorem 4.2 and, at $(\alpha)$, any associated $J$ of Lemma 4.3, there is an admissible family in the sense of Definition 5.3 satisfying

$$e(T)\ge\frac{\Delta\log q}{100}A-o(A),\qquad A=\lfloor\sqrt{\log m}\rfloor,\qquad \Delta=\frac12\int_2^3\frac{dt}{(1+t^2)^{3/2}}>0.$$

The threshold for $q$ can be chosen before the bands. No prime excess hypothesis (3.4) is required.

<!-- cite:d56 -->[Theorem 5.6 · p. 36](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite -->
<!-- /statement -->

![Comparing the cost of sharing a difference and controlling two types of carry](diagrams/assembly.en.svg)

### 1. Share a difference with one integral carry

Put $L_0=m^{10},\ a=L_0(2,-1),\ b=L_0(-3,1)$ and use $K_y=\operatorname{conv}\{O,a,b\}$ to hold two independent diagonal labels of lengths $m,A$, denoted by $Y_0,Y_1$. Take segments from the origin to $D,2D-a,2D-b$. The resulting read profile satisfies

$$F=\min\{s_+,(2s-a\cdot P)_+,(2s-b\cdot P)_+\},\qquad I_F=\int F\,d\mu=\Delta+O(m^{-10}).$$

Take independent copies to equalize lane counts at a common multiple $n$. Share the following difference $w$ modulo $\alpha^N$ and lift the three shares to representatives $U_i$.

$$y=Y_0+\beta_mY_1,\qquad w=y-\sum_{j=m}^{N-1}z_j,\qquad C=\frac{w-\sum_{i=1}^3U_i}{\beta_N}\in\mathcal O_K.$$

Copy $C$ to $D$. At $s=1$, if $h_{K_y}>3/4$ then the original copies give the tags. Otherwise we are in $\Omega^+$ and the three endpoints and $D$ all have pairing at least $1$. Thus the integral identity for $w$ allows application of $h$ before reduction. Together with the digit tags this gives $h(y)$ tag $m$. The log width of $y$ is bounded by $(m+A)(\log q)/d+O_K(1)$ and the low data cost at most $nNm^{1+10\xi}\le nm^{2+12\xi}$, as required for admissibility.

<!-- cite:d141 -->[§14.1 · pp. 89–90](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:d141lem -->[Lemma 14.1 · p. 90](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite -->

### 2. Remove known differences before reading the digits

For $v>0$ move the final copies to $vD$ and denote the excess by $e_v(T)$. In the upper bound for $H$ charge $nNI_F\log q$ for normalized sharing and $n\log|\mathcal C|$ for the integral carry. Here $\mathcal C$ is a common alphabet for one component of $C$. For the lower bound on $J$ discard that carry copy and recover just $Y_1$ from the final copies. On $\Omega$ we have $h_{K_y}=0$, so revealing the independent $Y_1$ contributes at least $nAv\Delta\log q$.

<!-- cite:d143 -->[Proposition 14.3 · p. 91](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:d143upper -->[(14.7) · p. 91](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite -->

Free correction lets each $z_j$ be replaced by $\beta_j o_j$ at unchanged increment. Share the first $m$ digits of the independent $Y_0$. At a later position $j$ use the truncated shares $U_i^{(<j)}$ to impose

$$\sum_{i=1}^3u_{i,j}\equiv C_j-o_j\pmod\alpha,\qquad C_j=\frac{y-\sum_{m\le k<j}\beta_k o_k-\sum_iU_i^{(<j)}}{\beta_j}\bmod\alpha.$$

Earlier congruences ensure divisibility of the numerator. The ideal identity $(\beta_j)=(\alpha^j)$ suffices without a recurrence for the generators. This carry $C_j$ differs from the integral carry $C$ in that it is independent of the fresh digit tensor $T_{j*}$. No internal independence of vector entries is assumed.

<!-- cite:d143reads -->[§14.3 · pp. 91–93](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:d66 -->[Theorem 6.6 · p. 43](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite -->

### 3. Supply the carry at a small scale and extrapolate

Allow per-lane errors $b_j,\varepsilon_j\ge0$ and take $0<\tau_j\le1$ in each digit's initial and read estimates. Assume $J(T_{j*})\ge H(T_j)+\mathcal B_j-nb_j$ and, at $\tau_j F$, a read of $o_j$ with increment at least $n(\tau_j\Delta\log q-\varepsilon_j)$. Supply $C_j$ first at that scale. Reads of $C_j-o_j$ and $o_j$ then make each other free, with the latter increment unchanged by independence. Extrapolation to unit scale using convexity and vanishing at zero gives error $\varepsilon_j/\tau_j$. Removing the auxiliary read costs at most $\tau_j I_F\log q$.

<!-- cite:d142 -->[Lemma 14.2 · p. 91](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:d63 -->[Theorem 6.3 · p. 40](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:d143err -->[(14.2)–(14.3) · p. 90](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite -->

The initial independent label contributes at least $nm\Delta\log q$. Sharing baselines are linear in the logarithm of the group order, so they add to the single joint baseline. The initial labels and baselines cancel between the two functionals, and the main costs of sharing cancel on $\Omega$. This gives the assembly estimate of Proposition 14.3,

$$e_v(T)\ge vA\Delta\log q-N(I_F-\Delta)\log q-\log|\mathcal C|-\sum_{j=m}^{N-1}\left(b_j+\frac{\varepsilon_j}{\tau_j}+\tau_j I_F\log q\right).$$

<!-- cite:d64 -->[Corollary 6.4 · p. 41](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:d143 -->[Proposition 14.3 · p. 91](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:d143reads -->[§14.3 · pp. 91–93](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite -->

### 4. Pass to the limit with three precision choices

Put $L_*=\lceil\exp((\log\log m)^2)\rceil$ and divide the positions into three blocks beginning at $m,\lceil N/2\rceil,N-L_*$. For each block take independent copies of the circuit at its start $j_i$ and multiply $z$ by the algebraic integer $\beta_j/\beta_{j_i}$. Tags and free correction persist and the residue signal is unchanged. Using the starting precision throughout each block gives $b_j,\varepsilon_j=O(1/R)$. With $\tau_j=R^{-1/2}$ the loss per digit is $O(\tau_j)$, summing to $O(Nm^{-50}+N^{-9}+L_*^{-9})=o(1)$. Leakage outside the aperture satisfies $N(I_F-\Delta)=o(1)$.

<!-- cite:d144 -->[§14.4 · pp. 93–94](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:d132 -->[Theorem 13.2 · p. 89](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite -->

Return to $c=(\log q)/d$. Dividing by $\beta_N$ gives the leading size of digit $j$ a factor $e^{-c(N-j)}$. In the first two blocks the distances are at least $N/2,\ L_*$ respectively, absorbing excess log widths $m\,\mathrm{polylog}(m),\ \mathrm{polylog}(m)$. In the last block the excess itself is only $O((1+\log\log m)^{C_0})$. The width of the representatives and a lattice count then give $\log|\mathcal C|=o(A)$. Taking $v=1/100$ proves the claim. Under prime excess, apply Theorem 5.5 to this same family. Divergence as $A\to\infty$ contradicts the upper bound $o(1)$.

<!-- cite:d144 -->[§14.4 · pp. 93–94](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:d208 -->[§20.8 · p. 142](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite -->

## 20. Proof of Corollary 1.2 — Abelian factorization and Brauer induction

<!-- proof-target:19 -->Proof target：[Corollary 1.2 · p. 1](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /proof-target -->

![Include Hecke factors in the zeta function of an extension and return to an integral product for the Artin function](diagrams/hecke-artin.en.svg)

### 1. Finite-order Hecke characters and Dirichlet characters

Class field theory realizes a finite-order Hecke character of a number field $k$ as a character of a finite abelian extension $K/k$. Put $G=\operatorname{Gal}(K/k)$ and take the primitive Hecke function attached to each $\chi\in\widehat G$. Then

$$\zeta_K(s)=\prod_{\chi\in\widehat G}L(s,\chi).$$

Every factor is holomorphic in the open critical strip. A zero of a factor there is therefore a zero of the product and lies on the line by Theorem 1.1. Omitting finitely many Euler factors introduces factors of the form $1-\omega(N\mathfrak p)^{-s}$, $|\omega|=1$, whose zeros lie on $\Re s=0$. For $k=\mathbb Q$ this includes Dirichlet characters, with the same conclusion in the strip for imprimitive characters.

<!-- cite:acor -->[§20.8 · p. 142](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:acf -->[&#91;Neu, Theorem VI.6.1, print p. 395 / PDF p. 404&#93;](https://www.math.utoronto.ca/~ila/Neukirch_Algebraic_number_theory.pdf#page=404)<!-- /cite --> <!-- cite:afact -->[&#91;Neu, Corollary VII.10.5, print p. 524 / PDF p. 532&#93;](https://www.math.utoronto.ca/~ila/Neukirch_Algebraic_number_theory.pdf#page=532)<!-- /cite --> <!-- cite:aab -->[&#91;Neu, Theorem VII.10.6, print p. 526 / PDF p. 534&#93;](https://www.math.utoronto.ca/~ila/Neukirch_Algebraic_number_theory.pdf#page=534)<!-- /cite --> <!-- cite:ahol -->[&#91;Neu, Corollary VII.8.6, print p. 503 / PDF p. 511&#93;](https://www.math.utoronto.ca/~ila/Neukirch_Algebraic_number_theory.pdf#page=511)<!-- /cite -->

### 2. What remains possible for poles of Artin functions

Now take any finite Galois extension $K/k$ and the character $\psi$ of a finite-dimensional complex representation of its group $G$. Brauer induction writes $\psi=\sum_i n_i\operatorname{Ind}_{U_i}^G\chi_i$ for linear characters $\chi_i$ of subgroups $U_i$ and integers $n_i$. Artin formalism gives

$$L(s,\psi,K/k)=\prod_i L(s,\chi_i,K/K^{U_i})^{n_i}.$$

Each factor comes from a finite-order Hecke character over an intermediate field. Negative exponents allow poles, but every zero or pole in the strip must occur at a zero of one of the factors from the previous step. For a fixed $K/k$ the order inequality in Proposition 3.4 even shows that the conclusion for $\zeta_K$ alone suffices. Both arguments leave open the possibility of poles on the line, so Artin's holomorphy conjecture remains a separate question.

<!-- cite:acor -->[§20.8 · p. 142](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:abr -->[&#91;Neu, VII.10.3–10.4, print p. 522 / PDF p. 530&#93;](https://www.math.utoronto.ca/~ila/Neukirch_Algebraic_number_theory.pdf#page=530)<!-- /cite --> <!-- cite:a34 -->[Proposition 3.4 · p. 21](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:hcor -->[Corollary 1.2 · p. 1](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite -->

## 21. External inputs and related work

| Source | Where discussed in this article |
|---|---|
| <!-- cite:hbom -->[&#91;Bom74, §II, Theorem 1, (6)–(7), print pp. 236–239 / PDF pp. 4–7&#93;](https://www.numdam.org/article/SB_1972-1973__15__234_0.pdf#page=4)<!-- /cite --> | [Curve comparison (background)](#proof-overview-step-4) |
| <!-- cite:arec -->[&#91;Neu, VII.10.2–10.4, print pp. 521–522 / PDF pp. 529–530&#93;](https://www.math.utoronto.ca/~ila/Neukirch_Algebraic_number_theory.pdf#page=529)<!-- /cite --> · <!-- cite:aab -->[&#91;Neu, Theorem VII.10.6, print p. 526 / PDF p. 534&#93;](https://www.math.utoronto.ca/~ila/Neukirch_Algebraic_number_theory.pdf#page=534)<!-- /cite --> · <!-- cite:ahol -->[&#91;Neu, Corollary VII.8.6, print p. 503 / PDF p. 511&#93;](https://www.math.utoronto.ca/~ila/Neukirch_Algebraic_number_theory.pdf#page=511)<!-- /cite --> · <!-- cite:afact -->[&#91;Neu, Corollary VII.10.5, print p. 524 / PDF p. 532&#93;](https://www.math.utoronto.ca/~ila/Neukirch_Algebraic_number_theory.pdf#page=532)<!-- /cite --> · <!-- cite:ahil -->[&#91;Neu, Proposition VI.6.9, print p. 399 / PDF p. 408&#93;](https://www.math.utoronto.ca/~ila/Neukirch_Algebraic_number_theory.pdf#page=408)<!-- /cite --> | [Lift the zero to the normal closure and fix the radix](#proof-1-step-1) |
| <!-- cite:alod -->[&#91;LO, (1.1), p. 2&#93;](https://aareyanmanzoor.github.io/assets/articles/lagarias-odlyzko.pdf#page=2)<!-- /cite --> | [Lift the zero to the normal closure and fix the radix](#proof-1-step-1) |
| <!-- cite:alop -->[&#91;LO, (3.3)–(3.6), pp. 10–11&#93;](https://aareyanmanzoor.github.io/assets/articles/lagarias-odlyzko.pdf#page=10)<!-- /cite --> · <!-- cite:aloc -->[&#91;LO, Lemma 4.1, p. 16&#93;](https://aareyanmanzoor.github.io/assets/articles/lagarias-odlyzko.pdf#page=16)<!-- /cite --> | [Identify the Frobenius class for the local congruence and the sign of its residue](#proof-1-step-2) |
| <!-- cite:aloh -->[&#91;LO, (5.5)–(5.9), pp. 18–19&#93;](https://aareyanmanzoor.github.io/assets/articles/lagarias-odlyzko.pdf#page=18)<!-- /cite --> · <!-- cite:alob -->[&#91;LO, Lemmas 5.4, 5.6, 6.2, pp. 20, 22, 25&#93;](https://aareyanmanzoor.github.io/assets/articles/lagarias-odlyzko.pdf#page=20)<!-- /cite --> | [Isolate a contribution without assuming a rightmost zero](#proof-1-step-3) |
| <!-- cite:ahoe -->[&#91;Hoe, Theorem 2, print p. 16 / PDF p. 4&#93;](https://userpages.cs.umbc.edu/lomonaco/f08/643/hwk643/Hoeffding.pdf#page=4)<!-- /cite --> | [Use the same representatives for all dilations](#proof-1-step-4) |
| <!-- cite:aunit -->[&#91;Neu, Theorem I.7.3, print p. 40 / PDF p. 53&#93;](https://www.math.utoronto.ca/~ila/Neukirch_Algebraic_number_theory.pdf#page=53)<!-- /cite --> | [Match the main term to the height at every embedding](#proof-1-step-5) |
| <!-- cite:bach -->[&#91;OpenAI26b, Theorem A.1(1)–(3), p. 6&#93;](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Adelic-comparison-for-tensors-and-Hodge-filtrations-December-11-2026/paper.pdf)<!-- /cite --> | [Satisfy finitely many constraints over a totally imaginary field](#proof-2-step-1) |
| <!-- cite:bgeom -->[&#91;OpenAI26i, Lemmas 2.1, 2.3, pp. 9–10&#93;](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Euclidean-geometry-in-the-asymptotic-spectrum-of-tensors-November-24-2026/paper.pdf)<!-- /cite --> | [Lemma 6.1](#proof-3-step-1) |
| <!-- cite:bhes -->[&#91;Hes, Lemmas 8, 12, pp. 6, 8&#93;](https://math.mit.edu/~larsh/papers/s03/wittsurvey.pdf#page=6)<!-- /cite --> | [Lemma 6.5 → Theorem 6.6](#proof-3-step-3) |
| <!-- cite:bedm -->[&#91;Edm, (17)–(22), print p. 130 / PDF p. 4&#93;](https://deltadbu.github.io/UCAS_algorithm_course/Lectures/Edmonds1971.pdf#page=4)<!-- /cite --> | [Insert one linear form at a time](#proof-4-step-3) |
| <!-- cite:clo -->[&#91;LO, (1.1), p. 2&#93;](https://aareyanmanzoor.github.io/assets/articles/lagarias-odlyzko.pdf#page=2)<!-- /cite --> | [Obtain the next surplus from existing reads](#proof-10-step-3) |
| <!-- cite:dg22 -->[&#91;OpenAI26i, Lemma 2.2, p. 9&#93;](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Euclidean-geometry-in-the-asymptotic-spectrum-of-tensors-November-24-2026/paper.pdf)<!-- /cite --> | [Determine the distance between the two copies of one point](#proof-13-step-2) |
| <!-- cite:dbhvar -->[&#91;BH99, Corollary II.3.6, print p. 185 / PDF p. 208&#93;](https://webhomes.maths.ed.ac.uk/~v1ranick/papers/bridsonhaefligerx.pdf#page=208)<!-- /cite --> · <!-- cite:dbhflat -->[&#91;BH99, Proposition II.2.9, print p. 180 / PDF p. 203&#93;](https://webhomes.maths.ed.ac.uk/~v1ranick/papers/bridsonhaefligerx.pdf#page=203)<!-- /cite --> | [Determine the distance between the two copies of one point](#proof-13-step-2) |
| <!-- cite:dhall -->[&#91;Hall35, Theorem 1, print p. 27 / PDF p. 2&#93;](https://deltadbu.github.io/UCAS_algorithm_course/Lectures/Hall1935.pdf#page=2)<!-- /cite --> | [Determine the distance between the two copies of one point](#proof-13-step-2) |
| <!-- cite:dg33 -->[&#91;OpenAI26i, Proposition 3.3, p. 14&#93;](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Euclidean-geometry-in-the-asymptotic-spectrum-of-tensors-November-24-2026/paper.pdf)<!-- /cite --> · <!-- cite:dg34 -->[&#91;OpenAI26i, Corollary 3.4, p. 15&#93;](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Euclidean-geometry-in-the-asymptotic-spectrum-of-tensors-November-24-2026/paper.pdf)<!-- /cite --> · <!-- cite:dg43 -->[&#91;OpenAI26i, Theorem 4.3, p. 21&#93;](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Euclidean-geometry-in-the-asymptotic-spectrum-of-tensors-November-24-2026/paper.pdf)<!-- /cite --> · <!-- cite:dg53 -->[&#91;OpenAI26i, Theorem 5.3, p. 25&#93;](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Euclidean-geometry-in-the-asymptotic-spectrum-of-tensors-November-24-2026/paper.pdf)<!-- /cite --> | [Remove points outside the reflected strip from the comparison](#proof-13-step-3) |
| <!-- cite:acf -->[&#91;Neu, Theorem VI.6.1, print p. 395 / PDF p. 404&#93;](https://www.math.utoronto.ca/~ila/Neukirch_Algebraic_number_theory.pdf#page=404)<!-- /cite --> · <!-- cite:afact -->[&#91;Neu, Corollary VII.10.5, print p. 524 / PDF p. 532&#93;](https://www.math.utoronto.ca/~ila/Neukirch_Algebraic_number_theory.pdf#page=532)<!-- /cite --> · <!-- cite:aab -->[&#91;Neu, Theorem VII.10.6, print p. 526 / PDF p. 534&#93;](https://www.math.utoronto.ca/~ila/Neukirch_Algebraic_number_theory.pdf#page=534)<!-- /cite --> · <!-- cite:ahol -->[&#91;Neu, Corollary VII.8.6, print p. 503 / PDF p. 511&#93;](https://www.math.utoronto.ca/~ila/Neukirch_Algebraic_number_theory.pdf#page=511)<!-- /cite --> | [Finite-order Hecke characters and Dirichlet characters](#proof-18-step-1) |
| <!-- cite:abr -->[&#91;Neu, VII.10.3–10.4, print p. 522 / PDF p. 530&#93;](https://www.math.utoronto.ca/~ila/Neukirch_Algebraic_number_theory.pdf#page=530)<!-- /cite --> | [What remains possible for poles of Artin functions](#proof-18-step-2) |

### The zero-free region in 003 and two roles of 382

For the field $\mathbb Q(\sqrt{-3})$, Theorem 1.1 in 003 treats every finite-order Hecke $L$-function. It also treats all Dirichlet $L$-functions. It excludes zeros in $\Re s>7/8$, allowing a pole at $s=1$ for the principal character. In the open strip, Corollary 1.2 here confines their zeros to $\Re s=1/2$ and extends the Hecke assertion to every number field. Section 1.1 records this improvement. The prime excess argument in §3 does not assume the earlier zero-free region.

<!-- cite:eqrh -->[&#91;OpenAI26QR78, Theorem 1.1, p. 4&#93;](https://github.com/openai/math/blob/1581d4cbdd69a0faf34b2089614fe2a814316a6a/preprints/The-Quasi-Riemann-Hypothesis-September-30-2026/paper.pdf)<!-- /cite --> <!-- cite:eprior -->[§1.1 · p. 1](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:hcor -->[Corollary 1.2 · p. 1](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite -->

The direct input from 382 is an adelic comparison over each totally imaginary field $E$. It supplies a geometric functional $H_E$ and distributions of local functionals. For finitely many conditions, adjoin the number fields and coefficients involved to $\mathbb Q(i)$ and restrict the comparison over the resulting $E$ to each subfield. Compactness in Theorem 4.2 here gives a single $H$ that still works after adjoining roots.

<!-- cite:ecmp -->[&#91;OpenAI26b, Theorem A.1(1)–(3), p. 6&#93;](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Adelic-comparison-for-tensors-and-Hodge-filtrations-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:eadelic -->[Theorem 4.2, (4.3)–(4.4) · pp. 29–30](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite -->

In the proof of adelic comparison, the Gaussian cut formula in 382 shows that parity checks preserve the geometric functional. Here in §6 the zero-sum shares together with their copies form a subgroup of a finite abelian group. The ranks across cuts thus explain why the baseline is independent of the coefficient field. The manuscript computes this baseline directly in (6.2).

<!-- cite:ecut -->[&#91;OpenAI26a, Theorem A.1, p. 92&#93;](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Arithmetic-tensor-geometry-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:eparity -->[&#91;OpenAI26b, Lemma A.11, pp. 23–24&#93;](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Adelic-comparison-for-tensors-and-Hodge-filtrations-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:ebase -->[§6, Theorem 6.3(2), (6.2) · pp. 37, 40–41](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite -->

In the exterior-power calculation in 382 each column can occur at most once per copy. The symmetric algebra in §7 allows arbitrary nonnegative powers of each variable. The measure in (7.3) then has infinite mass near the origin, where the strict intercept inequalities make the integrand vanish.

<!-- cite:ewedge -->[&#91;OpenAI26a, Theorem B.1, p. 97&#93;](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Arithmetic-tensor-geometry-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:ebose -->[§7, Theorem 7.8, (7.3) · pp. 45, 51](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite -->

### Five Lean statements and their counterparts in the manuscript

We compared the five declarations in the [official scope note](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/lean/docs/384.md) with their designated solution modules. [Main](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/lean/OAI/NumberTheory/ExtendedRiemannHypothesis/Main.lean#L14-L25) shows that for $\Re s>1$, the product $(s-1)\zeta_K(s)$ agrees with an entire function with $g(1)\ne0$. All zeros of $g$ in the open strip lie on the critical line. The [finite comparison](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/lean/OAI/NumberTheory/ExtendedRiemannHypothesis/Comparison/CriticalLine.lean#L22-L37) brings together four inputs.

The [prime excess argument](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/lean/OAI/NumberTheory/ExtendedRiemannHypothesis/Primes/Theorem.lean#L47-L129) embeds the offending field in its normal closure. Summing residues over elements fixing its image shows that some Frobenius series has a pole. This bypasses the transfer of a zero to the zeta function of the normal closure via Proposition 3.4 in the manuscript. The [digit prime construction](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/lean/OAI/NumberTheory/ExtendedRiemannHypothesis/Primes/Digit/Exists.lean#L77-L132) supplies principal prime ideals of arbitrarily large prime norm and controls the sizes of generators of their powers and of residue representatives.

<!-- cite:eprime -->[Proposition 3.4, (3.5)–(3.7) · pp. 21–22](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:esplit -->[§3.6, (3.10) · p. 26](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite -->

Under the adjusted hypotheses in Lean, the [arithmetic bound](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/lean/OAI/NumberTheory/ExtendedRiemannHypothesis/Activation/Theorem.lean#L64-L123) caps the gain per output at $5$ at sufficiently large scales exhibiting prime excess. The [geometric construction](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/lean/OAI/NumberTheory/ExtendedRiemannHypothesis/Comparison/UnboundedGain.lean#L22-L34) achieves any prescribed lower bound for the same $H,J$. It suffices to fix a finite cap $B$, choose $R$ above it and apply both bounds at one such scale. Theorem 5.5 in the manuscript takes the form $\limsup e(T)\le 0$.

<!-- cite:ecomparison -->[Theorems 5.5–5.6 · pp. 36–37](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite -->

The [Dedekind statement](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/lean/ComparatorChallenges/ExtendedRiemannHypothesis.lean#L98-L112) requires holomorphy on $\mathbb C\setminus\{1\}$ and agreement with the defining series for $\Re s>1$. It applies to every such continuation $Z$. The [solution](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/lean/OAI/NumberTheory/ExtendedRiemannHypothesis/FormalConjectures.lean#L221-L262) realizes $K$ inside $\mathbb C$, matches ideals preserving norms and obtains $Z(s)=g(s)/(s-1)$ by uniqueness of analytic continuation. The [classical Riemann hypothesis](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/lean/ComparatorChallenges/ExtendedRiemannHypothesis.lean#L49-L59) follows from the [rational case](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/lean/OAI/NumberTheory/ExtendedRiemannHypothesis/Main.lean#L23-L25).

<!-- cite:hmain -->[Theorem 1.1 · p. 1](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite -->

For [finite-order Hecke characters](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/lean/ComparatorChallenges/HeckeArtin.lean#L55-L70) and [finite-dimensional complex representations of finite Galois groups](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/lean/ComparatorChallenges/HeckeArtin.lean#L86-L109), the [solution](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/lean/OAI/NumberTheory/ExtendedRiemannHypothesis/Main.lean#L27-L45) gives meromorphic continuations after deleting any finite set of Euler factors. Both functions are holomorphic and nonzero off the critical line in the open strip. The Hecke function is holomorphic on the line as well. The Artin statement still allows poles there.

<!-- cite:hcor -->[Corollary 1.2 · p. 1](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:hfinish -->[§20.8 · p. 142](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf)<!-- /cite -->

For a [primitive Dirichlet character](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/lean/ComparatorChallenges/ExtendedRiemannHypothesis.lean#L73-L85) of modulus $q>1$, the proof specializes to a [one-dimensional Artin representation of the cyclotomic field](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/lean/OAI/NumberTheory/ExtendedRiemannHypothesis/FormalConjectures.lean#L59-L154). It omits the factors at $p\mid q$ and, at $p\nmid q$, uses arithmetic Frobenius to obtain the denominator $1-\chi(p)p^{-s}$. The [proof](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/lean/OAI/NumberTheory/ExtendedRiemannHypothesis/FormalConjectures.lean#L156-L208) uses nonvanishing for $\Re s\ge1$ and the functional equation to confine nontrivial zeros to the open strip. The case $q=1$ uses the classical Riemann hypothesis.

The comparator files use `sorry` for the proof bodies. The configurations for the [three declarations](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/lean/ComparatorChallenges/ExtendedRiemannHypothesis.json) and the [other two](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/lean/ComparatorChallenges/HeckeArtin.json) specify the solution modules. We read the declarations, definitions and proof passages cited here. We did not build the Lean project, rerun the comparator or audit every imported module.

## 22. Return to the sources and checking scope

<!-- reading-list -->
- [§§2.1–2.4 · pp. 7–11](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf) — Compare the determinant obstruction, nonvanishing on a curve and the rank gain from one independent digit.
- [Table 2.2 · p. 18](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf) — Look up the roles of the primes and the notation for functionals, digit precision and reads.
- [§§3.2–3.4 · pp. 21–25](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf) — Follow cyclic restriction, selection of a zero and construction of one fundamental domain for the dilations.
- [§5.4 · pp. 36–37](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf) — Check the quantifiers and identify which bound needs the prime excess.
- [§§6–8 · pp. 37–62](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf) — Trace the pressure calculation connecting finite values with powers and the recovery of copies from probes.
- [§§9–12 · pp. 62–86](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf) — Follow the local estimate per tag, control of powers by the product formula and interpolation in characteristic zero.
- [§§13–14 · pp. 86–94](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf) — Identify the conditions on one digit and the assembly of many digits with carries.
- [Theorem 17.1 · pp. 107–108](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf) — See how angular filtering gives low digits and the seeds for high digits.
- [Theorem 20.1 · pp. 129–130](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf) — Check the correction that restores multiplicity for high digits while preserving the residue read.
- [§20.8 · p. 142](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf) — Read the contradiction on the same family and the ensuing argument for Hecke and Artin zeros and poles.
<!-- /reading-list -->

We used the 145-page OpenAI manuscript. Its title page is undated, and its distribution path is dated December 11, 2026. We compared the main statements and the reductions from the prime excess to the arithmetic upper bound and from the digit construction to the geometric lower bound against the passages listed above. We also checked the comparison on the same family and the argument for the corollary. The curve argument serves as a methodological comparison.

The checks cover the passages discussed. We did not independently verify every auxiliary estimate, uniformity in every limiting argument, all cases of the digit circuits or the proofs of the external inputs. For Lean we compared the published declarations and selected proof passages with the manuscript. We did not build the project or rerun the comparator.

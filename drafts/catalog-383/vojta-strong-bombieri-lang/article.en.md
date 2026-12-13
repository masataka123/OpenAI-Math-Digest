# Vojta’s conjecture and strong Bombieri–Lang

**From one counterexample to log tangent vectors, from the exceptional locus to one specialization point**

The manuscript uses two exceptional sets with different quantifiers. It computes equations for a set $Z$ that can vary with the degree bound and the error in the height inequality. For a pair of log general type, a uniform lower bound on log canonical classes of subvarieties gives one open $U$ across field extensions. On $U$ the manuscript deduces finiteness of rational points and integral sections.

## 1. Main results

### Theorem A — <span id="theorem-a"></span>Effective truncated Vojta inequality

Let $X$ be smooth, proper and integral over a number field $K$, let $D$ be a reduced divisor with geometric normal crossings, possibly empty, and let $A$ be a big line bundle. Geometric integrality is optional. Fix a finite set $S$ of places containing all archimedean ones, a finite enlargement $S_0\supseteq S$, a proper model over $\mathcal O_{K,S_0}$ and a closed subscheme $\mathcal D$ with generic support $D$. For $x\in (X\setminus D)(\overline K)$ and $F=K(x)$ put

$$ d(F)=\frac{\log|\operatorname{Disc}F|}{[F:\mathbb Q]},\qquad N_S^{(1)}(D,x)=\frac{1}{[F:\mathbb Q]}\sum_{\substack{w\nmid S_0\\ x\bmod w\in\mathcal D}}\log\#\kappa(w). $$

Each finite place $w$ contributes once even at a crossing or a contact of high order. The input includes finite height presentations. In the projective case use differences of projective heights given by generating sections of two globally generated bundles. In the proper case supply a proper birational map from an integral projective variety, presentations of both pulled-back heights and a nonempty affine chart off $D$ in the isomorphism locus with its lift.

Given an integer $r\ge1$ and rational $\varepsilon>0$, one can compute a proper closed $K$-subset $Z$ containing $D$ and a positive integer $C$ such that for $x\notin Z$ with $[F:K]\le r$,

$$ h_{K_X+D}(x)\le d(F)+N_S^{(1)}(D,x)+\varepsilon h_A(x)+C. $$

If $\dim X>0$, one may prescribe any integer $C$ and allow $Z$ to change. The assertion gives neither a test for the geometric promises nor a running time bound. Arbitrary Weil heights and real $\varepsilon>0$ give the variant with $O(1)$ in place of $C$.

<!-- cite:a -->[Theorem A · p. 2](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Vojtas-conjecture-and-strong-Bombieri-Lang-December-11-2026/paper.pdf)<!-- /cite -->

### Corollary 1.1 — The three-marked line

Use $D_3=[0]+[1]+[\infty]$ on the standard model without finite exclusions. For each integer $b\ge1$ and rational $\eta>0$ one can compute $C(b,\eta)$ such that, for $x\in\overline{\mathbb Q}\setminus\{0,1\}$ of degree at most $b$ and every number field $E$ containing it, counting and normalizing over $E$ gives

$$ h(x)\le (1+\eta)\bigl(N_E^{(1)}(D_3,x)+d(E)\bigr)+C(b,\eta). $$

In particular coprime positive integers $a_0+b_0=c_0$ satisfy $c_0\le C'(\eta)\operatorname{rad}(a_0b_0c_0)^{1+\eta}$ with computable multiplier.

<!-- cite:marks -->[Corollary 1.1 · p. 3](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Vojtas-conjecture-and-strong-Bombieri-Lang-December-11-2026/paper.pdf)<!-- /cite -->

### Theorem B — <span id="theorem-b"></span>Heights on the geometric open

In characteristic zero let $X$ be geometrically integral and projective and $D\subsetneq X$ closed. Resolve any geometric integral subvariety $Y$ not contained in $D$ by a projective $f:V\to Y\hookrightarrow X_{\overline K}$ with $\Delta=(f^{-1}D)_{\rm red}$ simple normal crossings. Call $Y$ of log general type relative to $D$ when $K_V+\Delta$ is big. Assume this for $X_{\overline K}$ itself. Write $E(X,D)$ for the union of $D$ and all positive-dimensional $Y$ failing this test, and $U$ for its complement. Theorem 14.1 allows descent to the ground field.

Now take a number field $K$, assume $\dim X>0$ and let $H$ be ample. Over all positive-dimensional $Y$ meeting $U$ and all the indicated resolutions set

$$ \tau=\inf_{Y,f}\sup\{t\ge0: K_V+\Delta-t f^*H\ \text{is pseudoeffective}\}. $$

One has $0<\tau<\infty$. For every $S$ as above, integer $r\ge1$ and real $0<c<\tau$, every $x\in U(\overline K)$ with $F=K(x)$ and $[F:K]\le r$ satisfies

$$ c h_H(x)\le d(F)+N_S^{(1)}(D,x)+O_{r,c}(1). $$

<!-- cite:pair -->[§1.3, (1.2) · pp. 3–4](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Vojtas-conjecture-and-strong-Bombieri-Lang-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:b -->[Theorem B · p. 4](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Vojtas-conjecture-and-strong-Bombieri-Lang-December-11-2026/paper.pdf)<!-- /cite -->

### Theorem C — <span id="theorem-c"></span>Strong Bombieri–Lang and integral points

Let $K$ be a finitely generated field of characteristic zero and $X/K$ geometrically integral, projective and of log general type relative to a proper closed $D$ as above. For each finitely generated extension $K'/K$ the following hold.

- (i) If $D=\varnothing$, then $U(K')$ is finite, with no extension condition on the points.
- (ii) Fix a finitely generated $\mathbb Z$-algebra $A\subset K'$ with fraction field $K'$ and a separated finite type $A$-scheme $\mathcal U$ with an identification $\mathcal U_{K'}\simeq(X\setminus D)_{K'}$. Then $\{s\in\mathcal U(A):s_{K'}\in U(K')\}$ is finite. These are sections over the entire specified base.

<!-- cite:c -->[Theorem C · p. 4](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Vojtas-conjecture-and-strong-Bombieri-Lang-December-11-2026/paper.pdf)<!-- /cite -->

### Theorem 14.1 — Geometric Lang and a uniform positive coefficient

Let $X$ be integral and projective over an algebraically closed field $k$ of characteristic zero, of log general type relative to a proper closed $D$, with $H$ ample. Then $E(X,D)$ is proper closed, and $E(X_L,D_L)=E(X,D)_L$ as reduced schemes for every algebraically closed extension $L/k$. There is a rational $b>0$ common to all $L$. For every morphism $f$ from a smooth integral projective $V$ to $X_L$, generically finite onto a positive-dimensional image meeting $U_L$, and every reduced simple normal crossings $S_V$ containing the support of $f^{-1}D_L$,

$$ K_V+S_V-bf^*H_L\ \text{is pseudoeffective}. $$

In particular, a nonconstant map from a smooth integral projective curve $C$ with such image satisfies $b\deg_C f^*H_L\le 2g(C)-2+\# f^{-1}(D_L)$. Proper closedness for $D=\varnothing$ is Lang’s geometric conjecture.

<!-- cite:geo -->[Theorem 14.1 · p. 82](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Vojtas-conjecture-and-strong-Bombieri-Lang-December-11-2026/paper.pdf)<!-- /cite -->

### Theorem A.1 — <span id="theorem-a-1"></span>An explicit bound for integer triples

Appendix A allows every real $\eta>0$. Write $N=1+\lceil1/\eta\rceil$, $\operatorname{tow}_0(t)=t$ and $\operatorname{tow}_{j+1}(t)=2^{\operatorname{tow}_j(t)}$. For the coprime positive triples above,

$$ c_0\le\max\{\operatorname{tow}_6(10^{15}N),\operatorname{rad}(a_0b_0c_0)^{1+\eta}\}. $$

<!-- cite:explicit -->[Theorem A.1 · p. 96](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Vojtas-conjecture-and-strong-Bombieri-Lang-December-11-2026/paper.pdf)<!-- /cite -->

## References on the arrows

<!-- reference-guide -->
Unprefixed theorem, lemma, section and equation numbers refer to [Vojta’s conjecture and strong Bombieri–Lang](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Vojtas-conjecture-and-strong-Bombieri-Lang-December-11-2026/paper.pdf). External inputs use the following keys.

- [OpenAI26a](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-abc-conjecture-December-11-2026/paper.pdf) OpenAI — *The abc conjecture*: Supplies Witt polynomial, tensor and base change estimates and uses the effective bounds proved here. 2026-12-11.
- [OpenAI26d](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Adelic-comparison-for-tensors-and-Hodge-filtrations-December-11-2026/paper.pdf) OpenAI — *Adelic comparison for tensors and Hodge filtrations*: The product inequality for tensor functionals over totally imaginary fields. 2026-12-09.
- [OpenAI26g](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Euclidean-geometry-in-the-asymptotic-spectrum-of-tensors-November-24-2026/paper.pdf) OpenAI — *Euclidean geometry in the asymptotic spectrum of tensors*: Planar normalization of mean width. 2026-11-24.
- [GKP16](https://arxiv.org/pdf/1408.4308v2) Daniel Greb, Stefan Kebekus, Thomas Peternell — *Movable curves and semistable sheaves*: Slopes and tensor products for movable classes. arXiv:1408.4308v2 (2015-04-15).
- [CP19](https://www.numdam.org/item/10.1007/s10240-019-00105-w.pdf) Frédéric Campana, Mihai Păun — *Foliations with positive slopes and birational stability of orbifold cotangent bundles*: Algebraic integrability and nonnegativity for log cotangent quotients. Publ. Math. IHÉS 129 (2019), 1–49.
- [ADK13](https://personal.math.ubc.ca/~karu/papers/weaktor.pdf) Dan Abramovich, Jan Denef, Kalle Karu — *Weak toroidalization over non-closed fields*: Toroidalizes the map given by first integrals. Manuscripta Math. 142 (2013), 257–271.
- [BDPP13](https://arxiv.org/pdf/math/0405285v1) Sébastien Boucksom, Jean-Pierre Demailly, Mihai Păun, Thomas Peternell — *The pseudo-effective cone of a compact Kähler manifold and varieties of negative Kodaira dimension*: Tests pseudoeffectivity on birational models. arXiv:math/0405285v1 (2004-05-14).
- [CP15](https://aif.centre-mersenne.org/item/10.5802/aif.2945.pdf) Frédéric Campana, Mihai Păun — *Orbifold generic semi-positivity: an application to families of canonically polarized manifolds*: A big line in a log cotangent tensor power implies log general type. Ann. Inst. Fourier 65 (2015), 835–861.
- [CHM97](https://doi.org/10.1090/S0894-0347-97-00195-1) Lucia Caporaso, Joe Harris, Barry Mazur — *Uniformity of rational points*: For the consequence on curves, deduces uniformity from weak Lang. J. Amer. Math. Soc. 10 (1997), 1–35 (print pagination).

Each citation gives the result and pages. When printed pagination differs from the PDF position, both are shown. GitHub previews do not automatically jump to the cited page.
<!-- /reference-guide -->

## 2. Proof of Theorem A — One denominator direction and proof search

<!-- proof-target:1 -->Proof target：[Theorem A · p. 2](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Vojtas-conjecture-and-strong-Bombieri-Lang-December-11-2026/paper.pdf)<!-- /proof-target -->

**Proof route.** Failure of the search gives one point in one model witnessing failure of every standard candidate. A [joint count on marked lines](#proof-2) bounds local maxima of logarithmic Jacobians. Dual lattices then yield short tangent vectors. Evaluating a determinant on them controls the height of the witness and forces termination. Here $H$ is an unlimited height scale and $o(H)/H$ is infinitesimal.

![From one generic inequality to equations for the exception](diagrams/height.en.svg)

### 1. Combining candidates to obtain one witness

In the projective case enumerate homogeneous equations over $K$ with a geometric point witnessing properness, also excluding $D$. Otherwise use equations on the specified chart and exclude its complement. Multiplying finitely many equations and taking the largest constant combines candidates. Integrality keeps the cut proper. For prescribed $C$ only the equation varies. Enumerate candidates and proofs of success in a recursive theory in parallel. Height comparison occurs inside the formula. Contact witnesses need only supply enough distinct allowed places with lifts.

The theory restricts Replacement to $\Sigma_{1000}$ and adds a sentence including the computable thresholds of the independently proved Theorem 3.1. The manuscript uses reflection for soundness of the success formula. Without a proof, completeness, compactness and a countably saturated extension give a common internal point $x$ avoiding every standard proper closed subset. In positive dimension the embedding height $H$ of its lift to a projective modification exceeds every standard integer, since bounded degree and any standard height bound allow only finitely many points.

<!-- cite:search -->[Lemma 2.1, §§2.1–2.3 · pp. 9–12](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Vojtas-conjecture-and-strong-Bombieri-Lang-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:forbid -->[Theorem 3.1 · pp. 16–17](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Vojtas-conjecture-and-strong-Bombieri-Lang-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:cutoff -->[Lemma 5.4 · pp. 34–36](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Vojtas-conjecture-and-strong-Bombieri-Lang-December-11-2026/paper.pdf)<!-- /cite -->

### 2. From the log canonical bundle to a cotangent line at one point

First consider an internal rational point. For wedges of separated logarithmic differentials, marking zeros and poles combines the product formula for denominators with Theorem 2.3 to bound logarithmic Jacobians. Different frames attain the maximum at different places. One interpolation parameter implements congruences at finite places and approximation at infinity. Auxiliary charts recover the cost of extra primes. For example, replacing $dg$ by $d\log g$ along a stratum cut out by $g$ off the boundary gains at least $\log p$. If the locus over the field of coefficients of height $o(H)$ has smaller dimension, also differentiate a transcendence basis of the coefficient field to recover missing wedge factors. The resulting nonzero map (8.5) extends Theorem 8.8 to points generic over $\mathbb Q$.

<!-- cite:jac -->[§8, (8.1), Lemmas 8.5–8.6 · pp. 52–57](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Vojtas-conjecture-and-strong-Bombieri-Lang-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:rat -->[Proposition 8.7, Theorem 8.8 · pp. 58–59](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Vojtas-conjecture-and-strong-Bombieri-Lang-December-11-2026/paper.pdf)<!-- /cite -->

Taking standard parts of heights divided by $H$ gives a movable curve class. Delete branches carrying zero residue of the cotangent subsheaf before taking the nonnegative part of the log cotangent Harder–Narasimhan filtration. If it has less than full rank, its annihilator saturated in the ordinary tangent bundle is a foliation of positive minimum slope. Toroidalize the dominant rational map given by first integrals and apply Theorem 8.8 on the target. The height of the zero divisor of the determinant map cancels extra contacts, leaving only branches with generically nonzero residue.

<!-- cite:slope -->[Theorem 9.1, Corollary 9.2 · pp. 60–63](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Vojtas-conjecture-and-strong-Bombieri-Lang-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:hn -->[&#91;GKP16, Corollary 2.27, Theorem 4.2, pp. 8, 12&#93;](https://arxiv.org/pdf/1408.4308v2#page=8)<!-- /cite --> <!-- cite:fol -->[&#91;CP19, Theorem 1.1, p. 2&#93;](https://www.numdam.org/item/10.1007/s10240-019-00105-w.pdf#page=2)<!-- /cite --> <!-- cite:tor -->[&#91;ADK13, Theorem 1.1, print pp. 257–258 / PDF pp. 1–2&#93;](https://personal.math.ubc.ca/~karu/papers/weaktor.pdf#page=1)<!-- /cite -->

For a varying line $L$ at the point, nonzero branch residues may cancel in their contact-weighted sum. Principalize bounded-order residue tests on the locus of the point and line, then repeatedly blow up crossings. Surviving crossings require large initial contact order. Let the number of rounds grow first and the order bound second to remove both errors. On the line of a shortest dual vector, using the weight $N(y,L)$ of just the primes where that line detects the Euler vector gives

$$ -\log\lambda_1(\Lambda^\vee)=h_{M_1}(y,L)-N(y,L)+O(1)\le o(H). $$

Lattice transference gives independent short tangent vectors. For bounded degree apply this to the locus of the unordered conjugates and lift through the cover selecting one label. Log differentials on finite charts adjoining roots of boundary equations control the norms even near collisions.

<!-- cite:line -->[§10.3, Proposition 10.4 · pp. 66–68](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Vojtas-conjecture-and-strong-Bombieri-Lang-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:lift -->[§10.5 · pp. 68–70](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Vojtas-conjecture-and-strong-Bombieri-Lang-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:basis -->[Theorem 10.2 · pp. 64–65](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Vojtas-conjecture-and-strong-Bombieri-Lang-December-11-2026/paper.pdf)<!-- /cite -->

### 3. Alternation charges the denominator once

Take good $p>r[K:\mathbb Q]$ unramified in $K$ and put $e_w=e(w/p)$ for $w\mid p$. After unramified extension write $\pi^{e_w}=p$. The logarithmic action of $\pi\,d/d\pi$ divided by $e_w$ defines a direction $\theta_w$ modulo $p$. The short basis has norm $\le\exp(o(H))$ at every embedding and satisfies $p v_i\equiv c_{i,p}\theta_w\bmod p T_w^0$ at these places. Here $T_w^0$ is the log tangent lattice and the same $c_{i,p}\in\mathbb F_p$ works at every $w\mid p$.

Terms using that direction twice vanish by alternation. The local loss in a determinant is bounded by one image length of Euler evaluation modulo $p$. At contact this costs at most $e_w$. Away from contact the ordinary differential image has length at most $e_w-1$ at good places. The different exponent $a_w\ge e_w-1$ gives the common upper bound $a_w+\mathbf1_{\rm contact}$. Summing by the product formula with weights $\log\#\kappa(w)/[F:\mathbb Q]$ gives coefficient one on the discriminant in every dimension.

<!-- cite:basis -->[Theorem 10.2 · pp. 64–65](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Vojtas-conjecture-and-strong-Bombieri-Lang-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:det -->[Lemma 11.1 · p. 72](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Vojtas-conjecture-and-strong-Bombieri-Lang-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:diff -->[Lemma 11.3 · pp. 73–74](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Vojtas-conjecture-and-strong-Bombieri-Lang-December-11-2026/paper.pdf)<!-- /cite -->

### 4. Returning to the proper pair forces termination

Resolve the projective modification and take the constant field of its function field as base. The generic lift retains the same point field $F$, which contains those constants. If $V_n$ is the zero divisor of the determinant of log pullback, the height increases by $h_{V_n}+O(1)$ upstairs. Each local length increases by at most $\operatorname{ord}_w V_n$, whose weighted sum is bounded by the same height up to bounded error. Thus downstairs $h_{K_X+D}\le d(F)+N_S^{(1)}+o(H)$. Bigness gives $h_A\ge c_0 H-O(1)$ for some $c_0>0$, so $\varepsilon h_A+C$ absorbs the error for every standard integer $C$. This contradicts the common witness. Take $C=1$ if unspecified. In dimension zero bound the finitely many evaluations directly and take $Z=\varnothing$.

For arbitrary Weil heights take a projective modification by Chow’s lemma and present both pullbacks by twisting with high powers of an ample bundle. The heights change by $O(1)$ on the isomorphism open and bigness bounds $h_A$ below off a proper closed subset, so one can apply the estimate at a positive rational tolerance below the given real $\varepsilon>0$.

<!-- cite:proper -->[Theorem 11.5, (11.4)–(11.6) · pp. 74–76](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Vojtas-conjecture-and-strong-Bombieri-Lang-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:a -->[Theorem A · p. 2](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Vojtas-conjecture-and-strong-Bombieri-Lang-December-11-2026/paper.pdf)<!-- /cite -->

## 3. Proof of Theorem 2.3 — Simultaneous contacts at one target

<!-- proof-target:2 -->Proof target：[Theorem 2.3 · p. 15](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Vojtas-conjecture-and-strong-Bombieri-Lang-December-11-2026/paper.pdf)<!-- /proof-target -->

<!-- statement:theorem-2-3 -->
### Theorem 2.3 — Joint count on marked lines

In the above model let $k,L\subset{}^*\mathbb Q$ be the fields of elements of height $o(H),O(H)$ respectively. Fix standard integers $m\ge1$, $d_i\ge2$ and sets $M_i\subset\mathbb P^1(k)$ of $d_i$ distinct marks on the respective lines. If the affine coordinates of $y_i\in\mathbb P^1(L)$ are algebraically independent over $k$, reduction of primitive coordinates gives

$$ \sum_{i=1}^m(d_i-2)h(y_i)\le R+o(H),\qquad R=\sum_{q:\ \exists i,\ y_i\bmod q\in M_i\bmod q}\log q. $$

The sum ranges over internal finite primes. The same $q$ contributes only once across all factors.

<!-- cite:joint -->[Theorem 2.3 · p. 15](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Vojtas-conjecture-and-strong-Bombieri-Lang-December-11-2026/paper.pdf)<!-- /cite -->
<!-- /statement -->

![Constructing helpers by congruences and recovering a position over a residue field](diagrams/joint.en.svg)

### 1. One variable for the common divisor

Suppose the gap is at least a positive standard multiple of $H$. On each factor take a marked form of smallest absolute value as one primitive coordinate, and at each $q$ retain the largest order $v_i$. Determinants of pairs of forms bound the other orders on that factor. Subtracting $R$ from the count with multiplicity leaves $\sum_i v_i-1$, positive even for simple contacts on several factors. Round the orders and group primes by pattern. A single Witt variable $G$ represents the common divisor $g_\nu$. Linear conditions limit the weight in its higher slots to about one variable’s share, forcing the remaining degree into powers of $G_0$. This turns the single subtraction into polynomial divisibility.

<!-- cite:gain -->[§§6.1–6.2, (6.2)–(6.3) · pp. 36–38](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Vojtas-conjecture-and-strong-Bombieri-Lang-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:witt -->[Lemmas 6.2–6.3 · pp. 39–43](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Vojtas-conjecture-and-strong-Bombieri-Lang-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:abc-witt -->[&#91;OpenAI26a, Lemma 2.2, p. 11&#93;](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-abc-conjecture-December-11-2026/paper.pdf)<!-- /cite -->

### 2. Securing nonvanishing at the only target

If every selected derivative vanishes at the target, eliminate the positive Witt slots. The derivative ideal contains a Frobenius power of a base polynomial whose degree before powering is independent of $p$. Transference prepares short independent rows congruent to scalar multiples of all monomial values up to that degree. For large $p$ some row pairs nontrivially with the coefficients. Splitting the correction by powers of the digit base gives a low-degree representative $F_a$ and a representative $F_b$ with a large factor, agreeing on prescribed jets at all labels and nonzero at the target.

<!-- cite:witt -->[Lemmas 6.2–6.3 · pp. 39–43](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Vojtas-conjecture-and-strong-Bombieri-Lang-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:row -->[Lemma 7.1, (7.1) · pp. 43–44](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Vojtas-conjecture-and-strong-Bombieri-Lang-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:reps -->[Proposition 7.3 · pp. 46–47](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Vojtas-conjecture-and-strong-Bombieri-Lang-December-11-2026/paper.pdf)<!-- /cite -->

Taylor coefficients give matrices $S_1,S_2$ with disjoint row supports. $S_1$ is small at infinity and $S_2$ has a large common divisor. At each simulation prime $\ell$ choose a congruent helper. Extra Taylor coefficients increase precision to give a small matrix $D_\ell$ reproducing $S_1-S_2$ modulo $\ell^{b_{\rm sim}}$. Fix these integer data. For arbitrarily large $p\equiv1\bmod4$ a single polynomial matrix $G$ then satisfies the jet tests $GS_1\equiv I$ at the target and $GD_\ell\equiv0$ at every helper. The helpers need no height violation of their own.

<!-- cite:sim -->[§§7.5–7.6 · pp. 47–52](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Vojtas-conjecture-and-strong-Bombieri-Lang-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:forbid -->[Theorem 3.1 · pp. 16–17](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Vojtas-conjecture-and-strong-Bombieri-Lang-December-11-2026/paper.pdf)<!-- /cite -->

### 3. Recovering the position costs more than the upper bound allows

Theorem 3.1 rules out this combination. Polarization into signed sums and Hermite interpolation with Taylor correction preserve high congruence precision after transport. Write $U_0$ for the stack of helper blocks and $U'_0$ for the stack augmented by the target difference. At each $\ell$ a map acting at one site approximates the latter from the former. Adelic comparison over $\mathbb Q(i)$ combines these different maps to give $m_*(\mathcal H(U'_0)-\mathcal H(U_0))<1$ for the geometric tensor functional $\mathcal H$. Choosing the smaller matrix at each place then bounds the cost of inserting $S_1$ at an unknown position in a tensor power uniformly up to the cutoff.

<!-- cite:taylor -->[Proposition 4.1, Lemma 4.2 · pp. 19–23](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Vojtas-conjecture-and-strong-Bombieri-Lang-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:local -->[Lemma 5.1, (5.8) · pp. 27–29](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Vojtas-conjecture-and-strong-Bombieri-Lang-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:ach -->[&#91;OpenAI26d, Theorem A.1(1)–(3), p. 6&#93;](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Adelic-comparison-for-tensors-and-Hodge-filtrations-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:abc-choose -->[&#91;OpenAI26a, Propositions 9.3–9.4, pp. 44–45&#93;](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-abc-conjecture-December-11-2026/paper.pdf)<!-- /cite -->

At a split prime $p$, testing candidate positions leaves only the correct one in the ideal output. Sharing the position among four sites gives a direct sum whose increment is half the convex hull perimeter times the logarithm of the number of positions. Two cut ranks bound the discrepancy with the actual output. Grouping matches and mismatches for each guess reduces the number of error terms from quadratic to linear. Upper and lower bounds for the ideal output now contradict each other. The computable thresholds fixed in advance make this obstruction usable at unlimited height.

<!-- cite:insert -->[Lemmas 5.2–5.3, §5.5 · pp. 30–34](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Vojtas-conjecture-and-strong-Bombieri-Lang-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:abc-convex -->[&#91;OpenAI26a, Proposition 10.1, Corollary 10.3, pp. 46, 49&#93;](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-abc-conjecture-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:width -->[&#91;OpenAI26g, Theorem 5.3, §5, pp. 25, 27&#93;](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Euclidean-geometry-in-the-asymptotic-spectrum-of-tensors-November-24-2026/paper.pdf)<!-- /cite --> <!-- cite:cutoff -->[Lemma 5.4 · pp. 34–36](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Vojtas-conjecture-and-strong-Bombieri-Lang-December-11-2026/paper.pdf)<!-- /cite -->

## 4. Proof of Corollary 1.1 — Specializing at three marks

<!-- proof-target:3 -->Proof target：[Corollary 1.1 · p. 3](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Vojtas-conjecture-and-strong-Bombieri-Lang-December-11-2026/paper.pdf)<!-- /proof-target -->

![Absorbing exceptional points and passing to the integer radical](diagrams/marks.en.svg)

### 1. Including the exceptional points

Use the standard height of $\mathcal O(1)$ for both $K_{\mathbb P^1}+D_3$ and $A$, and take $\varepsilon=\eta/(1+\eta)$. The proper exceptional set is finite. Compute a nonzero integer polynomial vanishing on its affine points. The logarithm of the sum of absolute coefficients bounds their heights. Increase the constant accordingly and divide by $1-\varepsilon$ to cover all points over $F=\mathbb Q(x)$.

<!-- cite:a -->[Theorem A · p. 2](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Vojtas-conjecture-and-strong-Bombieri-Lang-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:marks -->[Corollary 1.1 · p. 3](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Vojtas-conjecture-and-strong-Bombieri-Lang-December-11-2026/paper.pdf)<!-- /cite -->

### 2. Compensating for the loss under extension

Under $E/F$ contact persists at all $u\mid w$ but the weight drops by $\sum_{u\mid w}(e_{u/w}-1)\log\#\kappa(u)/[E:\mathbb Q]$. The relative different exponent is at least $e_{u/w}-1$, so the total loss is at most $d(E)-d(F)$. There is no degree restriction on $E$.

<!-- cite:abc-loss -->[&#91;OpenAI26a, Lemma 14.1, p. 60&#93;](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-abc-conjecture-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:marks -->[Corollary 1.1 · p. 3](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Vojtas-conjecture-and-strong-Bombieri-Lang-December-11-2026/paper.pdf)<!-- /cite -->

### 3. Reading off the integer triple

Reduction of $x=a_0/c_0$ to $0,1,\infty$ detects prime divisors of $a_0,b_0,c_0$ respectively. Exponentiation gives the multiplier since $h(x)=\log c_0$ and $d(\mathbb Q)=0$. [The abc conjecture](../the-abc-conjecture/article.en.md) makes this computation from Theorem A here and also uses the [explicit appendix bound](#proof-7).

<!-- cite:marks -->[Corollary 1.1 · p. 3](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Vojtas-conjecture-and-strong-Bombieri-Lang-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:abc-effective -->[&#91;OpenAI26a, §13.2, Theorem A, pp. 59–60&#93;](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-abc-conjecture-December-11-2026/paper.pdf)<!-- /cite -->

## 5. Proof of Theorem 14.1 — Positivity uniform in the subvariety

<!-- proof-target:4 -->Proof target：[Theorem 14.1 · p. 82](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Vojtas-conjecture-and-strong-Bombieri-Lang-December-11-2026/paper.pdf)<!-- /proof-target -->

![From symbols in reduction to an exceptional locus stable under extension](diagrams/geometry.en.svg)

### 1. Differentiating before restriction

First embed a smooth simple normal crossings pair in projective space. In characteristic $p$, factoring the Teichmüller representative of the base slot from each boundary coordinate gives a log jet filtration whose graded pieces involve symmetric powers of Frobenius pullbacks of log differentials. Average the contributions from line quotients on a flag and use bigness of $K_X+D$ to obtain a nonzero section of energy $\le t=M\lambda$ twisted by $-\lambda H$.

The section can vanish identically on $V$. Over the étale locus of a finite projection its norm multiplies the factors from every sheet, so high index on one sheet implies high index of the norm. The bases of high-index points lie on a hypersurface of bounded degree. Unless the image lies in such a proper section, a low-weight derivative remains nonzero after pullback. Even after clearing poles the negative twist retains magnitude $\lambda'\ge\beta t$.

<!-- cite:jet -->[Proposition 14.2, (14.3)–(14.4) · pp. 83–85](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Vojtas-conjecture-and-strong-Bombieri-Lang-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:projection -->[Lemma 12.3 · p. 79](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Vojtas-conjecture-and-strong-Bombieri-Lang-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:abc-proj -->[&#91;OpenAI26a, Lemma 3.4, p. 15&#93;](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-abc-conjecture-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:symbol -->[Lemma 14.4, §14.5 · pp. 87–89](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Vojtas-conjecture-and-strong-Bombieri-Lang-December-11-2026/paper.pdf)<!-- /cite -->

### 2. Extracting a class independent of reduction

Put $T=\Omega_V^1(\log S_V)$, $L=f^*H$, $\pi:\mathbb P_V(T^{\oplus m})\to V$, and let $\xi$ be the tautological quotient class. The symbol of the derivative gives effectivity of $q\xi_p-\lambda'\pi_p^*L_p$ with $0<q\le t$. Since $L$ is nef and big, one can test the fixed class $\xi-\beta\pi^*L$ for pseudoeffectivity in characteristic zero by choosing a reduction separately for each intersection test. After a small ample perturbation a big line bundle embeds in a tensor power of $T$, forcing $K_V+S_V$ to be big. For every movable $\gamma$, additivity of maximum slopes and nonnegativity of quotient determinants give in the limit

$$ \beta L\cdot\gamma\le\mu_{\max,\gamma}(T)\le(K_V+S_V)\cdot\gamma. $$

Duality with movable curves gives the required pseudoeffectivity.

<!-- cite:symbol -->[Lemma 14.4, §14.5 · pp. 87–89](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Vojtas-conjecture-and-strong-Bombieri-Lang-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:dual -->[&#91;BDPP13, Theorems 2.2, 2.4, p. 6&#93;](https://arxiv.org/pdf/math/0405285v1#page=6)<!-- /cite --> <!-- cite:big -->[&#91;CP15, Theorem 4.1, print p. 854 / PDF p. 21&#93;](https://aif.centre-mersenne.org/item/10.5802/aif.2945.pdf#page=21)<!-- /cite --> <!-- cite:hn -->[&#91;GKP16, Corollary 2.27, Theorem 4.2, pp. 8, 12&#93;](https://arxiv.org/pdf/1408.4308v2#page=8)<!-- /cite --> <!-- cite:quot -->[&#91;CP19, Theorem 1.3(2), p. 3&#93;](https://www.numdam.org/item/10.1007/s10240-019-00105-w.pdf#page=3)<!-- /cite -->

### 3. Varying hypersurfaces and descending in dimension

Suppose every dense open retains counterexamples for arbitrarily small coefficients. Choose a dominating family of minimal relative dimension accommodating such lifts. Completing the differentials of evaluation by base differentials makes the geometric generic fibre of log general type. After shrinking the base, the counterexamples lie in proper hypersurface sections of uniformly bounded degree. Resolving a dominating component of the corresponding incidence locus produces a family of smaller relative dimension, a contradiction.

Repeat on components of the complement of the resulting open, stopping at points, components inside the boundary and components failing log general type. The minimum of finitely many positive coefficients gives a common $b$. The recorded components still lack bigness after extension. Conversely every positive-dimensional image escaping their union with $D$ is of log general type by (14.1) on its own resolution. Thus the finite union equals $E$ over every extension. For curves use the reduced inverse image as marking and take degrees, counting distinct branches on the normalization separately.

<!-- cite:family -->[Proposition 14.5 · pp. 90–91](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Vojtas-conjecture-and-strong-Bombieri-Lang-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:tree -->[§14.7 · pp. 91–92](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Vojtas-conjecture-and-strong-Bombieri-Lang-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:geo -->[Theorem 14.1 · p. 82](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Vojtas-conjecture-and-strong-Bombieri-Lang-December-11-2026/paper.pdf)<!-- /cite -->

## 6. Proof of Theorem B — Descending at a fixed slope

<!-- proof-target:5 -->Proof target：[Theorem B · p. 4](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Vojtas-conjecture-and-strong-Bombieri-Lang-December-11-2026/paper.pdf)<!-- /proof-target -->

![Fixing the slope before reapplying the height inequality on discarded components](diagrams/open.en.svg)

### 1. Reserving the error at the outset

Theorem 14.1 on every resolution gives $\tau\ge b>0$. On one resolution of $X$ a complete intersection of ample divisors pairs positively with $f^*H$, so $\tau<\infty$. Fix a rational $a$ with $c<a<\tau$. On each geometric component of a resolution of an integral $K$-subvariety meeting $U$, the class $K_V+\Delta-\tau f^*H$ is pseudoeffective. Adding $(\tau-a)f^*H$ makes it big. A section of a multiple yields $h_{K_V+\Delta}\ge a h_H-O(1)$ off its zero divisor.

<!-- cite:tree -->[§14.7 · pp. 91–92](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Vojtas-conjecture-and-strong-Bombieri-Lang-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:descent -->[§15, (15.1)–(15.2) · pp. 92–93](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Vojtas-conjecture-and-strong-Bombieri-Lang-December-11-2026/paper.pdf)<!-- /cite -->

### 2. Applying the same coefficient on the remaining components

On the isomorphism open the lift preserves the point field. In the models the inverse image supports agree away from finitely many primes. Thus the discriminant stays fixed and truncated counts differ by $O(1)$. Apply the real-error version of Theorem A with $A=f^*H$ and tolerance $a-c$. Subtracting $(a-c)h_H$ from $a h_H$ leaves coefficient $c$. The images of the exception and zero divisor and the complement of the isomorphism open all have smaller dimension. Repeat on each component meeting $U$, absorbing the finitely many zero-dimensional values into the constant. This covers $U$ without computing $E$ or the resulting constant.

<!-- cite:a -->[Theorem A · p. 2](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Vojtas-conjecture-and-strong-Bombieri-Lang-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:descent -->[§15, (15.1)–(15.2) · pp. 92–93](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Vojtas-conjecture-and-strong-Bombieri-Lang-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:b -->[Theorem B · p. 4](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Vojtas-conjecture-and-strong-Bombieri-Lang-December-11-2026/paper.pdf)<!-- /cite -->

## 7. Proof of Theorem C — Separating sections at one closed point

<!-- proof-target:6 -->Proof target：[Theorem C · p. 4](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Vojtas-conjecture-and-strong-Bombieri-Lang-December-11-2026/paper.pdf)<!-- /proof-target -->

![Lowering transcendence degree and recovering finiteness from nondensity](diagrams/finite.en.svg)

### 1. Number fields and reduction to nondensity

By base change for $E$ rename $K'$ as $K$. Let $\Sigma$ denote $X(K)$ in (i) and the generic values of sections in (ii). Separatedness and integrality of the base make those values determine the sections. Over a number field enlarge $S$ as needed to get $\mathcal O_{K,S}$-points of the boundary complement. In both cases the count vanishes and $d(K)$ is fixed. Theorem B and Northcott yield finiteness on $U$.

In positive transcendence degree it suffices to prove nondensity of $\Sigma$ for every positive-dimensional pair in question. If $\Sigma\cap U(K)$ is infinite it is dense on a positive-dimensional component of its closure. Density of rational points forces geometric integrality, and meeting $U$ forces log general type for the induced boundary. In (ii) sections factor through the closure of the component’s boundary complement inside the model. Thus nondensity on that component suffices.

<!-- cite:base -->[§16.3 · pp. 94–95](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Vojtas-conjecture-and-strong-Bombieri-Lang-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:b -->[Theorem B · p. 4](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Vojtas-conjecture-and-strong-Bombieri-Lang-December-11-2026/paper.pdf)<!-- /cite -->

### 2. Marking the total space

Write $K=k(C)$ for a smooth geometrically integral projective curve $C$ with $k$ of transcendence degree one lower. In a projective closure $Z\to C$ of $X$, add finitely many fibres to the closure of $D$ to form $B$. On a resolution, generic-fibre bigness gives positive generic rank of the pushforward of a multiple of the log canonical class minus an ample class. Twist sufficiently on the base and choose a general reduced divisor to get bigness on the total space. Properness extends each point to a section $s:C\to Z$ avoiding $B$ over a common open $C^0$. In (ii) shrink uniformly to make the generators of $A$ regular and identify the models by (16.1).

<!-- cite:total -->[Lemma 16.1 · p. 93](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Vojtas-conjecture-and-strong-Bombieri-Lang-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:special -->[§16.3, (16.1) · pp. 95–96](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Vojtas-conjecture-and-strong-Bombieri-Lang-December-11-2026/paper.pdf)<!-- /cite -->

### 3. Injective evaluation at a point of high degree

Restrict to points escaping the generic fibre of $E_*=E(Z,B)$. Equation (14.2) and the common $C^0$ bound the degrees of the sections by some $M$. If equations of degrees at most $a$ define $E_*$, a section hits it at at most $aM$ geometric points. By the diagonal minors distinct sections coincide at at most $2M$ points. Choose a closed $t\in C^0$ with $[\kappa(t):k]>\max(aM,2M)$. A bad value or a coincidence would occur at all conjugates, hence neither occurs.

If the image is nonempty the special fibre is of log general type and $E(Z_t,B_t)\subseteq E_*\cap Z_t$. Case (i) reduces to induction over $\kappa(t)$. In (ii) adjoin field generators to the image of $A\to\kappa(t)$ and base change every section to this ring, so induction uses a single model. Injectivity yields finiteness off $E_*|_X$, hence nondensity. The component argument in Step 1 now gives both finiteness assertions on $U$.

<!-- cite:eval -->[Lemma 16.2 · p. 94](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Vojtas-conjecture-and-strong-Bombieri-Lang-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:special -->[§16.3, (16.1) · pp. 95–96](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Vojtas-conjecture-and-strong-Bombieri-Lang-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:c -->[Theorem C · p. 4](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Vojtas-conjecture-and-strong-Bombieri-Lang-December-11-2026/paper.pdf)<!-- /cite -->

### 4. Uniformity for curves uses another theorem

On a positive-dimensional variety of general type, finiteness off a proper closed subset implies nondensity over number fields, giving weak Lang. Caporaso–Harris–Mazur’s Theorem 1.1 then gives a bound $B(K,g)$ common to smooth projective curves of fixed genus $g\ge2$ over a fixed number field $K$. Finiteness on each curve alone would not imply this uniformity. This deduction gives no procedure for computing the bound.

<!-- cite:uniform -->[§1.4 · p. 5](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Vojtas-conjecture-and-strong-Bombieri-Lang-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:chm -->[&#91;CHM97, Conjecture A, Theorem 1.1, pp. 2–3&#93;](https://doi.org/10.1090/S0894-0347-97-00195-1)<!-- /cite -->

## 8. Proof of Theorem A.1 — Finite estimates for one triple

<!-- proof-target:7 -->Proof target：[Theorem A.1 · p. 96](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Vojtas-conjecture-and-strong-Bombieri-Lang-December-11-2026/paper.pdf)<!-- /proof-target -->

![Making the obstruction thresholds explicit for a single triple](diagrams/explicit.en.svg)

### 1. Conditions in three directions and finitely many relations

Suppose both bounds fail and put $H=\log c_0$. Since $R=\log\operatorname{rad}(a_0b_0c_0)<(1-1/N)H$, grouping orders of contact of $a_0,b_0,a_0+b_0$ and scaling both coordinates by a common integer still leave a degree margin in (A.2). The estimate just after (3.2) of [The abc conjecture](../the-abc-conjecture/article.en.md) makes the conditions imposed on Witt polynomials cost less than $1/100$ of the dimension in each of three coordinate systems.

<!-- cite:budget -->[Appendix A, (A.1)–(A.2) · pp. 96–97](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Vojtas-conjecture-and-strong-Bombieri-Lang-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:abc-count -->[&#91;OpenAI26a, Lemma 3.2, (3.2), pp. 13–14&#93;](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-abc-conjecture-December-11-2026/paper.pdf)<!-- /cite -->

### 2. Replacing algebraic independence by finite avoidance

Degree and coefficient bounds for the necessary relations are fixed in advance. If a nonzero polynomial vanished identically on the line through $(a_0,b_0)$, the rational root test on a nonzero homogeneous part would contradict the coordinate size. Each equation therefore excludes at most its degree many scales. One scale avoids them all. The short rows are now available and the degree margin of the two representatives survives. The tower bound ensures the numerical conditions for the [single-target obstruction](#proof-2).

Theorem D in the companion paper counts exceptional intervals and leaves their location open. Conversely, applying the explicit bound here at half the increment gives a finite search for the least multiplier for rational exponents in [§13.2 of The abc conjecture](../the-abc-conjecture/article.en.md#proof-1-step-3).

<!-- cite:scale -->[Appendix A · pp. 98–99](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Vojtas-conjecture-and-strong-Bombieri-Lang-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:test -->[Appendix A · pp. 99–100](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Vojtas-conjecture-and-strong-Bombieri-Lang-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:forbid -->[Theorem 3.1 · pp. 16–17](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Vojtas-conjecture-and-strong-Bombieri-Lang-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:abc-d -->[&#91;OpenAI26a, Theorem D, p. 3&#93;](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-abc-conjecture-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:abc-effective -->[&#91;OpenAI26a, §13.2, Theorem A, pp. 59–60&#93;](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-abc-conjecture-December-11-2026/paper.pdf)<!-- /cite -->

## 9. Which papers supply which steps

| Source and result | Used at | Role and hypotheses | Checking scope |
|---|---|---|---|
| <!-- cite:abc-polar -->[&#91;OpenAI26a, Lemmas 5.1–5.2, pp. 23–24&#93;](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-abc-conjecture-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:abc-packet -->[&#91;OpenAI26a, Lemmas 6.1–6.2, 7.2–7.3, pp. 29–30, 33–34&#93;](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-abc-conjecture-December-11-2026/paper.pdf)<!-- /cite --> | [Transport](#proof-2-step-3) <!-- cite:taylor -->[Proposition 4.1, Lemma 4.2 · pp. 19–23](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Vojtas-conjecture-and-strong-Bombieri-Lang-December-11-2026/paper.pdf)<!-- /cite --> | Choose a power of two and a multiple of its square for the sign construction. Transport polarized coefficients by normal forms and interpolation. | Statements and conditions |
| <!-- cite:ach -->[&#91;OpenAI26d, Theorem A.1(1)–(3), p. 6&#93;](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Adelic-comparison-for-tensors-and-Hodge-filtrations-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:abc-adelic -->[&#91;OpenAI26a, Theorem 9.1, p. 42&#93;](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-abc-conjecture-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:width -->[&#91;OpenAI26g, Theorem 5.3, §5, pp. 25, 27&#93;](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Euclidean-geometry-in-the-asymptotic-spectrum-of-tensors-November-24-2026/paper.pdf)<!-- /cite --> | [Local approximation](#proof-2-step-3) <!-- cite:local -->[Lemma 5.1, (5.8) · pp. 27–29](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Vojtas-conjecture-and-strong-Bombieri-Lang-December-11-2026/paper.pdf)<!-- /cite --> | Apply the product inequality over a totally imaginary field. Planar mean width supplies the normalization. | Input and normalization |
| <!-- cite:abc-choose -->[&#91;OpenAI26a, Propositions 9.3–9.4, pp. 44–45&#93;](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-abc-conjecture-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:abc-convex -->[&#91;OpenAI26a, Proposition 10.1, Corollary 10.3, pp. 46, 49&#93;](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-abc-conjecture-December-11-2026/paper.pdf)<!-- /cite --> | [Position recovery](#proof-2-step-3) <!-- cite:insert -->[Lemmas 5.2–5.3, §5.5 · pp. 30–34](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Vojtas-conjecture-and-strong-Bombieri-Lang-December-11-2026/paper.pdf)<!-- /cite --> | Use a negative weighted log sum for placewise choice and approximate a fixed finite list at split primes. | Statements and use |
| <!-- cite:hn -->[&#91;GKP16, Corollary 2.27, Theorem 4.2, pp. 8, 12&#93;](https://arxiv.org/pdf/1408.4308v2#page=8)<!-- /cite --> <!-- cite:fol -->[&#91;CP19, Theorem 1.1, p. 2&#93;](https://www.numdam.org/item/10.1007/s10240-019-00105-w.pdf#page=2)<!-- /cite --> <!-- cite:tor -->[&#91;ADK13, Theorem 1.1, print pp. 257–258 / PDF pp. 1–2&#93;](https://personal.math.ubc.ca/~karu/papers/weaktor.pdf#page=1)<!-- /cite --> | [Cotangent lines](#proof-1-step-2) <!-- cite:slope -->[Theorem 9.1, Corollary 9.2 · pp. 60–63](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Vojtas-conjecture-and-strong-Bombieri-Lang-December-11-2026/paper.pdf)<!-- /cite --> | Obtain first integrals at positive minimum slope and modify the map with the prescribed boundary. | Hypotheses and use |
| <!-- cite:abc-proj -->[&#91;OpenAI26a, Lemma 3.4, p. 15&#93;](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-abc-conjecture-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:dual -->[&#91;BDPP13, Theorems 2.2, 2.4, p. 6&#93;](https://arxiv.org/pdf/math/0405285v1#page=6)<!-- /cite --> <!-- cite:big -->[&#91;CP15, Theorem 4.1, print p. 854 / PDF p. 21&#93;](https://aif.centre-mersenne.org/item/10.5802/aif.2945.pdf#page=21)<!-- /cite --> <!-- cite:quot -->[&#91;CP19, Theorem 1.3(2), p. 3&#93;](https://www.numdam.org/item/10.1007/s10240-019-00105-w.pdf#page=3)<!-- /cite --> | [Fixed numerical class](#proof-4-step-2) <!-- cite:projection -->[Lemma 12.3 · p. 79](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Vojtas-conjecture-and-strong-Bombieri-Lang-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:symbol -->[Lemma 14.4, §14.5 · pp. 87–89](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Vojtas-conjecture-and-strong-Bombieri-Lang-December-11-2026/paper.pdf)<!-- /cite --> | Control the bases of high-index jets and use movable classes and log differentials on a complex projective model. | Principal connections |
| <!-- cite:abc-alt -->[&#91;OpenAI26a, Theorem 2.1, pp. 9–10&#93;](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-abc-conjecture-December-11-2026/paper.pdf)<!-- /cite --> | <!-- cite:alt -->[Theorem C.1 · pp. 105–106](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Vojtas-conjecture-and-strong-Bombieri-Lang-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:transfer -->[Theorem 12.1, Proposition 13.1 · pp. 77–78, 80](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Vojtas-conjecture-and-strong-Bombieri-Lang-December-11-2026/paper.pdf)<!-- /cite --> | Separate route. A multi-target obstruction at split primes gives an empty-boundary estimate on rational points of smooth projective varieties birational over the rationals to projective space. Section 14 uses the jet calculus and section construction. | Entry and conclusion of the alternative route |

## 10. Return to the sources

<!-- reading-list -->
- [Lemma 2.1, §§2.1–2.3 · pp. 9–12](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Vojtas-conjecture-and-strong-Bombieri-Lang-December-11-2026/paper.pdf) — Identify the search formula and the source of a single witness.
- [Theorem 3.1 · pp. 16–17](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Vojtas-conjecture-and-strong-Bombieri-Lang-December-11-2026/paper.pdf) — Separate the primes for simulation from those for polynomial tests.
- [Proposition 7.3 · pp. 46–47](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Vojtas-conjecture-and-strong-Bombieri-Lang-December-11-2026/paper.pdf) — Trace the correction when all selected derivatives vanish.
- [§10.3, Proposition 10.4 · pp. 66–68](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Vojtas-conjecture-and-strong-Bombieri-Lang-December-11-2026/paper.pdf) — See how cancellation of residues changes the local test.
- [Lemma 11.3 · pp. 73–74](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Vojtas-conjecture-and-strong-Bombieri-Lang-December-11-2026/paper.pdf) — Split the cost of one denominator into the different and one contact.
- [Theorem 11.5, (11.4)–(11.6) · pp. 74–76](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Vojtas-conjecture-and-strong-Bombieri-Lang-December-11-2026/paper.pdf) — Compare determinant heights and local lengths under modification.
- [Lemma 14.4, §14.5 · pp. 87–89](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Vojtas-conjecture-and-strong-Bombieri-Lang-December-11-2026/paper.pdf) — Pass from symbols of varying degree to a fixed numerical class.
- [§14.7 · pp. 91–92](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Vojtas-conjecture-and-strong-Bombieri-Lang-December-11-2026/paper.pdf) — Construct the open common to all subvarieties.
- [§15, (15.1)–(15.2) · pp. 92–93](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Vojtas-conjecture-and-strong-Bombieri-Lang-December-11-2026/paper.pdf) — Reapply the height estimate on discarded components.
- [§16.3, (16.1) · pp. 95–96](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Vojtas-conjecture-and-strong-Bombieri-Lang-December-11-2026/paper.pdf) — Distinguish the specialization model from the original open.
- [Appendix A, (A.1)–(A.2) · pp. 96–97](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Vojtas-conjecture-and-strong-Bombieri-Lang-December-11-2026/paper.pdf) — Replace abstract termination by finite estimates for integer triples.
<!-- /reading-list -->

**Formalization scope.** The [official description](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/lean/docs/383.md) lists the truncated inequality, computation from finite encodings, geometric Lang, and heights and finiteness on the open. The [effective comparators](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/lean/ComparatorChallenges/EffectiveVojta.lean#L1023-L1053) use partial recursive functions terminating on valid inputs, separating prescription of the constant in positive dimension. In the [height and finiteness comparators](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/lean/ComparatorChallenges/TruncatedVojta.lean#L381-L422), $0<c<\tau$ is a hypothesis. This range contains no separate declaration of all of Theorem 14.1. Finiteness for each extension does not include a bound for curves depending only on field and genus. The varying-base relative version is separate from the fixed-base Theorem A here.

**Editorial check.** We compared the principal statements in the 11 December 2026 version with the proof passages above and checked the stated inputs against their uses. For CHM97 we consulted the journal text. We did not independently verify formalization inside the search theory, all transport and elimination constants, all pole estimates for Witt sections, the complete alternative proof in Appendices B and C or the proofs of external results. We did not rerun Lean.


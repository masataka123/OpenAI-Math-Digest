# Effective Zilber–Pink for mixed Shimura varieties

**A common section for the degree sum and a period germ for testing optimality**

A bound on the degree of each optimum leaves their number open. The manuscript first captures all the optima of one complex fiber by the same section in a product. Period comparison then reduces the possible Chow forms to a finite list in a fixed problem over the algebraic numbers.

## 1. Main results

Let $S$ be a complex mixed Shimura variety in Pink’s sense, including the pure case, with no additional condition on the center or the field of definition of the weight. Special subvarieties are images of connected components associated to subdata, allowing Hecke translates. Write $S_Z$ for the special closure of an irreducible constructible set $Z$, the smallest special subvariety containing its closure. Its special dimension and defect are

$$
a(Z)=\dim S_Z,\qquad \delta(Z)=a(Z)-\dim Z
$$

respectively. An irreducible relatively closed $Z$ in a locally closed $Y$ is **optimal** if $\delta(Z)<\delta(W)$ for every irreducible relatively closed $W$ with $Z\subsetneq W\subseteq Y$. The collection $\mathcal O(Y)$ includes the components of $Y$. Points and optima strictly inside other optima also count.

<!-- cite:intro -->[§1 · pp. 1–2](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Effective-Zilber-Pink-for-mixed-Shimura-varieties-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:pin-data -->[&#91;Pin90, Definition 2.1, print pp. 29–30 / PDF pp. 30–31&#93;](https://people.math.ethz.ch/~pink/ftp/phd/PinkDissertation.pdf#page=30)<!-- /cite --> <!-- cite:pin-conj -->[&#91;Pin05, Conjectures 1.1–1.3, p. 1&#93;](https://people.math.ethz.ch/~pink/ftp/AOMMML.pdf#page=1)<!-- /cite --> <!-- cite:hp -->[&#91;HP16, Definition 2.5, Lemma 2.7, pp. 6–7&#93;](https://arxiv.org/pdf/1409.0771#page=6)<!-- /cite -->

### Theorem 1.1 — Total degree of all optima

Fix $S$ and a locally closed embedding into projective space. There is a recursive function $F_S$ such that for every irreducible locally closed complex subvariety $Y\subseteq S$ of degree at most $d$, using the degrees of projective closures,

$$
\sigma(Y):=\sum_{Z\in\mathcal O(Y)}\deg Z\le F_S(d).
$$

The heights and field of definition of the coefficients of $Y$ do not enter the bound. If $Y$ is Hodge generic, meaning that $S_Y$ is a connected component, its points on special subvarieties of codimension greater than $\dim Y$ lie in a proper relatively closed subset of $Y$ of degree at most $F_S(d)$.

<!-- cite:bound -->[Theorem 1.1 · p. 1](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Effective-Zilber-Pink-for-mixed-Shimura-varieties-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:pink -->[§4.2 · pp. 14–15](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Effective-Zilber-Pink-for-mixed-Shimura-varieties-December-11-2026/paper.pdf)<!-- /cite -->

### Theorem 1.2 — Listing optima with their defects and special closures

Fix a connected mixed Shimura variety $S$ at congruence level with a locally closed projective embedding over $\overline{\mathbb Q}$ on its canonical model. Let $X\subseteq S$ be locally closed, given by a finite Boolean combination of polynomial equations over a number field. The input $X$ may be reducible. One can list all complex optima $Z$ with their defects $\delta(Z)$ and special closures $S_Z$, specifying the varieties over $\overline{\mathbb Q}$.

<!-- cite:listing -->[Theorem 1.2 · p. 2](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Effective-Zilber-Pink-for-mixed-Shimura-varieties-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:listproof -->[Proposition 17.1 · pp. 151–154](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Effective-Zilber-Pink-for-mixed-Shimura-varieties-December-11-2026/paper.pdf)<!-- /cite -->

## References on the arrows

<!-- reference-guide -->
Unprefixed theorem, lemma, section and equation numbers refer to [Effective Zilber–Pink for mixed Shimura varieties](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Effective-Zilber-Pink-for-mixed-Shimura-varieties-December-11-2026/paper.pdf). External inputs use the following keys.

- [Pin90](https://people.math.ethz.ch/~pink/ftp/phd/PinkDissertation.pdf) Richard Pink — *Arithmetical Compactification of Mixed Shimura Varieties*: Convention for mixed Shimura data. 1990, ETH Zürich PDF.
- [Pin05](https://people.math.ethz.ch/~pink/ftp/AOMMML.pdf) Richard Pink — *A Common Generalization of the Conjectures of André-Oort, Manin-Mumford, and Mordell-Lang*: Special closure and the three conjectural formulations. 2005-04-17.
- [HP16](https://arxiv.org/pdf/1409.0771) P. Habegger and J. Pila — *O-minimality and certain atypical intersections*: Optimality and atypical intersections. arXiv:1409.0771v1 (2014).
- [OpenAI26d](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Adelic-comparison-for-tensors-and-Hodge-filtrations-December-11-2026/paper.pdf) OpenAI — *Adelic comparison for tensors and Hodge filtrations*: Local tensor comparison and recovery of the dimension term. 2026-12-09.
- [Iko15](https://arxiv.org/pdf/1310.8424) Hideaki Ikoma — *On the concavity of the arithmetic volumes*: Arithmetic intersection criterion for pseudo-effectivity. arXiv:1310.8424v3 (2014).
- [OpenAI26e](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Monodromy-and-algebraic-relations-among-periods-December-11-2026/paper.pdf) OpenAI — *Monodromy and algebraic relations among periods*: Simultaneous height approximation on a generically finite cover. 2026-12-09.

Each citation gives the result and pages. When printed pagination differs from the PDF position, both are shown. GitHub previews do not automatically jump to the cited page.
<!-- /reference-guide -->

## 2. Proof of Theorem 1.1 — From a complex family to finitely many Chow forms

<!-- proof-target:1 -->Proof target：[Theorem 1.1 · p. 1](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Effective-Zilber-Pink-for-mixed-Shimura-varieties-December-11-2026/paper.pdf)<!-- /proof-target -->

**Proof route.** [Theorem 3.1](#theorem-3-1) constructs one problem over the algebraic numbers for each degree bound. Using finite-precision comparison in [Theorem 7.6](#theorem-7-6), [Proposition 8.1](#proposition-8-1) bounds the degree and arithmetic data of the Chow point for each optimum on a cover. This allows a count, followed by projection and a change of embedding to recover the original degree sum.

![Pass to one product, count on a cover and descend the degree sum](diagrams/bound.en.svg)

### 1. Turn coefficients into variables before passing to a cover

Work on a connected component with an embedding $\iota$ over the algebraic numbers. A closed $X_d$ in a power $S^r$ depending on $d$ satisfies $\sigma(Y)\le\sigma(X_d)$ by the [common section argument](#proof-2). Take a smooth finite level cover $p:\widetilde S\to S$ and use graph coordinates for $(p^r)^{-1}X_d$, retaining the coordinates downstairs. Finiteness preserves dimensions, and common lifts identify special closures under projection. Every optimum downstairs is the image of one upstairs, and projection does not increase Segre degree.

<!-- cite:family -->[Theorem 3.1 · pp. 10–11](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Effective-Zilber-Pink-for-mixed-Shimura-varieties-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:level -->[Lemma 2.5 · p. 9](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Effective-Zilber-Pink-for-mixed-Shimura-varieties-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:transfer -->[Corollary 4.2, (4.3) · p. 14](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Effective-Zilber-Pink-for-mixed-Shimura-varieties-December-11-2026/paper.pdf)<!-- /cite -->

### 2. Use three bounds to count candidates

For input $X$ over the algebraic numbers, $Z\in\mathcal O(X)$ is a component of $X\cap S_Z$. A larger component would have no greater special dimension and strictly smaller defect. Special subvarieties are defined over $\overline{\mathbb Q}$, so the same holds for $Z$. This allows Proposition 8.1 to cover all complex solutions upstairs.

In $\mathbb P^N$ let $M,Q,H$ bound the degree, absolute degrees of the normalized Chow coordinates and their absolute logarithmic heights, respectively. The primitive minimal polynomial of each coordinate has coefficients of modulus at most $A=2^{Q+2QH}$, giving at most $J=Q^2(2A+1)^{Q+1}$ possible roots. There are at most $L=\binom{N+M}{N}^{N+1}$ coefficient positions. Allowing for the dimension and degree and weighting by degree gives

$$
\sigma(X)\le (N+1)M^2(1+J)^L.
$$

<!-- cite:closure -->[Lemmas 2.2–2.3 · pp. 7–8](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Effective-Zilber-Pink-for-mixed-Shimura-varieties-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:individual -->[Proposition 8.1 · p. 35](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Effective-Zilber-Pink-for-mixed-Shimura-varieties-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:count -->[Lemma 4.1, (4.1) · p. 13](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Effective-Zilber-Pink-for-mixed-Shimura-varieties-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:transfer -->[Corollary 4.2, (4.3) · p. 14](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Effective-Zilber-Pink-for-mixed-Shimura-varieties-December-11-2026/paper.pdf)<!-- /cite -->

### 3. Specify the fixed data and change the embedding back

The computation fixes a valid finite record of the canonical periods upstairs and algebraic maps of the cover. The adjoint representation on the pure quotient is supplemented by relative cohomology encoding paths in the fibers, detecting the unipotent radical of nilpotence class at most two. Direct sums of pullbacks allow the same record to be used as $r$ varies. No procedure for recognizing the Shimura structure from arbitrary equations is supplied.

For a different fixed complex embedding $\iota'$, the graph degree and Bézout give degree comparison constants $c,c'$ in the two directions. Take $F_{\iota'}(d)=cF_\iota(c'd)$. This requires no equality test on complex coefficients. Uniform computation across embeddings requires comparison data. Use the constant $1$ for zero-dimensional components and take the maximum over finitely many components.

<!-- cite:data -->[§6.3 · pp. 20–21](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Effective-Zilber-Pink-for-mixed-Shimura-varieties-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:exist -->[Proposition 6.8 · pp. 21–25](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Effective-Zilber-Pink-for-mixed-Shimura-varieties-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:assembly -->[Theorem 1.1 (proof) · p. 38](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Effective-Zilber-Pink-for-mixed-Shimura-varieties-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:changes -->[§5 · p. 15](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Effective-Zilber-Pink-for-mixed-Shimura-varieties-December-11-2026/paper.pdf)<!-- /cite -->

### 4. Recover Pink’s formulations from defect thresholds

Take $A=S_Y$ or the ambient component. If a component $Z$ of the intersection with a special $T\subseteq A$ satisfies $\dim Z>\dim Y+\dim T-\dim A$, then $\delta(Z)<\dim A-\dim Y$. Conversely a maximal member for this defect condition is an intersection component for $T=S_Z$. For $A=S_Y$ these are exactly the inclusion-maximal proper optima. They cover all points with $a(x)<\delta(Y)$, giving the nondensity assertion above in the Hodge generic case. A set of points satisfying $a(x)\le j$ is dense on each component of its closure, so the same argument bounds the defect of every such component by $j$.

<!-- cite:pink -->[§4.2 · pp. 14–15](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Effective-Zilber-Pink-for-mixed-Shimura-varieties-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:pin-conj -->[&#91;Pin05, Conjectures 1.1–1.3, p. 1&#93;](https://people.math.ethz.ch/~pink/ftp/AOMMML.pdf#page=1)<!-- /cite --> <!-- cite:hp -->[&#91;HP16, Definition 2.5, Lemma 2.7, pp. 6–7&#93;](https://arxiv.org/pdf/1409.0771#page=6)<!-- /cite -->

## 3. Proof of Theorem 3.1 — One section for all optima

<!-- proof-target:2 -->Proof target：[Theorem 3.1 · pp. 10–11](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Effective-Zilber-Pink-for-mixed-Shimura-varieties-December-11-2026/paper.pdf)<!-- /proof-target -->

<!-- statement:theorem-3-1 -->
### Theorem 3.1 — Reduction to a single closed set over the algebraic numbers

Fix a connected mixed Shimura variety $S$ with a locally closed embedding $S\hookrightarrow\mathbb P^n$ over $\overline{\mathbb Q}$ on its canonical model. For any integer $d\ge1$, the equations of the embedded $S$ alone suffice to construct an integer $r$ and a possibly reducible closed subvariety $X_d\subseteq S^r$ over $\overline{\mathbb Q}$. With special subvarieties for the product datum and Segre degree, $\sigma(Y)\le \sigma(X_d)$ for every irreducible locally closed $Y\subseteq S_{\mathbb C}$ of degree $\deg Y\le d$.

<!-- cite:family -->[Theorem 3.1 · pp. 10–11](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Effective-Zilber-Pink-for-mixed-Shimura-varieties-December-11-2026/paper.pdf)<!-- /cite -->
<!-- /statement -->

![Repeat the fiber with fixed coefficients and force a common section by a defect increase](diagrams/section.en.svg)

### 1. Place the coefficients in a space with special closures

Suppose $\dim S>0$ and put $h=\binom{n+d}{n}$. A point outside the projective closure can be separated by a degree-$d$ equation by projecting the closure to a hypersurface missing the projected point. Hence $h$ forms of degree $d$ suffice. Noether normalization supplies a finite surjection $f:C\to\mathbb A^1$ from a curve inside $S$. Realize the $t=h^2$ coefficients as values of $f$ on the factors of $B=C^t$. In the resulting family $X\subseteq B\times S$, some fiber $X_b$ is the closure of $Y$ in $S$. Passing to closures preserves optimality and degree for relatively closed optima.

<!-- cite:open -->[§3.1, (3.2) · p. 11](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Effective-Zilber-Pink-for-mixed-Shimura-varieties-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:universal -->[§3.3 · pp. 12–13](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Effective-Zilber-Pink-for-mixed-Shimura-varieties-December-11-2026/paper.pdf)<!-- /cite -->

### 2. Choose optima missed by successive sections

Set $R_i=X^{\times_B i}$, $R_0=B$ and $m=t+1$. Assume $\mathcal O(R_m)$ is finite, since otherwise the desired comparison is immediate. For each $T\in\mathcal O(R_m)$ let $T_i$ be the closure in $R_i$ of the projection to the parameter and the first $i$ points. Start with a finite sublist of $\mathcal O(X_b)$ and fix the tuple $b_{i-1}$ chosen so far. If some $Z_i$ on the sublist is a component of none of the $T_i(b_{i-1})$, append a very general point of $Z_i$. The choices can realize the special dimensions of the corresponding products simultaneously for every possible tuple, allowing repetitions.

<!-- cite:slice -->[Lemma 3.2 · pp. 11–12](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Effective-Zilber-Pink-for-mixed-Shimura-varieties-December-11-2026/paper.pdf)<!-- /cite -->

### 3. Exceed the dimension available in the parameter

If this continues for $m$ steps, choose $T$ of greatest dimension containing $P=\{b\}\times\prod_i Z_i$ with $\delta(T)\le\delta(P)$. It is optimal. Each section has a component $W_i$ strictly containing $Z_i$, so $\delta(W_i)\ge\delta(Z_i)+1$ by optimality of $Z_i$. Even with special relations between factors, the drop $a(D)-a(\pi D)$ under projection $\pi$ is monotone under inclusion. Indeed one compares the parts of the Lie kernels with negative first index at the same lift.

Apply this first to forgetting the last factor, then to retaining only that factor on the two slices. Writing $\Delta_i(D)=a(D_i)-a(D_{i-1})$ gives

$$
\begin{aligned}
\Delta_i(T)-\Delta_i(P)&\ge a(W_i)-a(Z_i)\\
&\ge 1+\dim T_i-\dim T_{i-1}-\dim Z_i.
\end{aligned}
$$

Summing gives $\delta(T)-\delta(P)\ge m-\dim T_0\ge1$, a contradiction. Thus a common section captures the entire sublist. Projection and linear section bound the contribution of each $T$ by $\deg T$. Since this holds for every finite sublist, $\sigma(X_b)\le\sigma(R_m)$. Take $r=t+m$ and $X_d=\overline{R_m}^{\,S^r}$. For $\dim S=0$ use $r=1$ and $X_d=S$.

<!-- cite:projection -->[Lemma 2.4, (2.1) · pp. 8–9](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Effective-Zilber-Pink-for-mixed-Shimura-varieties-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:increment -->[(3.4)–(3.5) · p. 12](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Effective-Zilber-Pink-for-mixed-Shimura-varieties-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:universal -->[§3.3 · pp. 12–13](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Effective-Zilber-Pink-for-mixed-Shimura-varieties-December-11-2026/paper.pdf)<!-- /cite -->

## 4. Proof of Proposition 8.1 — Exclude an enlargement from approximate period relations

<!-- proof-target:3 -->Proof target：[Proposition 8.1 · p. 35](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Effective-Zilber-Pink-for-mixed-Shimura-varieties-December-11-2026/paper.pdf)<!-- /proof-target -->

<!-- statement:proposition-8-1 -->
### Proposition 8.1 — Bounds for individual Chow points

Given a valid finite presentation on level and locally closed input $X$ over $\overline{\mathbb Q}$, one can compute bounds on the degree, absolute degree of the field generated by the normalized Chow coordinates, and logarithmic projective height of the Chow point of each optimum defined over $\overline{\mathbb Q}$. In each realization considered by proof search the defect is $d_A-\dim A$, where $d_A$ is the generic Hodge flag orbit dimension. For the canonical variation and the corresponding direct sums on products, $d_A=a(A)$.

<!-- cite:individual -->[Proposition 8.1 · p. 35](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Effective-Zilber-Pink-for-mixed-Shimura-varieties-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:flag -->[Proposition 2.6 · pp. 9–10](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Effective-Zilber-Pink-for-mixed-Shimura-varieties-December-11-2026/paper.pdf)<!-- /cite -->
<!-- /statement -->

![Correct tangent directions to bound the defect of the enlargement from approximate relations](diagrams/individual.en.svg)

### 1. Choose a point while controlling tangent directions

Let $B$ be the smallest integer bounding the three quantities for an optimum $Z$ and $2$. In a fixed marking take rational bases of integral vectors for the spaces of generic Hodge tensors in the detecting list. Let $H\ge2$ be the least integer bounding all their entries over such choices and suppose $u=\max(B,H)$ is infinite. Even if $H$ is large, the logarithmic heights of the entries are at most $\log u$, so the equations they give have low complexity for [finite-precision comparison](#proof-4).

On a local parametrization of $Z$, obtain lower bounds for low base polynomials not vanishing identically on $Z$. Then choose a point of the period graph $p(z)=(x(z),c(x(z)))$ at which negligible values of low frame polynomials imply negligible $z$-derivatives. The first choice uses grid points avoiding zeros. The second uses volume estimates for the exceptional sets with large derivatives and countable saturation.

<!-- cite:detector -->[Lemmas 6.1–6.2 · pp. 17–18](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Effective-Zilber-Pink-for-mixed-Shimura-varieties-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:sample -->[Lemmas 8.2–8.3 · pp. 35–36](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Effective-Zilber-Pink-for-mixed-Shimura-varieties-December-11-2026/paper.pdf)<!-- /cite -->

### 2. Compare two velocities of a flag

Write $T$ for the low locus of the residue of $p$ and $Y$ for the relative closure in $X$ obtained from the corresponding base locus. The first choice gives $Z\subseteq Y$. Set $\pi(x',\sigma)=(x',\sigma^{-1}F_{\rm dR}(x'))$. The detecting tensors give low equations requiring the flag to lie in the union of finitely many closures of $d_Z$-dimensional flag orbits of the generic group of $Z$. They hold at $p$ and hence on $T$.

At a graph representative $q$ with gap, the second choice and control of the inverse of a nonzero maximal minor allow $\dim Z$ derivatives to be corrected to horizontal vectors in $T_qT$. Their base projections remain independent. The difference between flag velocities in the moving and flat frames has rank $d_Y$ by Theorem 7.6(ii) and vanishes on these corrected directions. Thus

$$
d_Y+\dim Z\le\operatorname{rank}(d\pi|_{T_qT})
\le\dim\pi(T)\le\dim Y+d_Z.
$$

This gives $\delta(Y)\le\delta(Z)$, so optimality forces $Y=Z$.

<!-- cite:comparison -->[Theorem 7.6 · pp. 33–34](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Effective-Zilber-Pink-for-mixed-Shimura-varieties-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:dimension -->[§8.2 · pp. 37–38](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Effective-Zilber-Pink-for-mixed-Shimura-varieties-December-11-2026/paper.pdf)<!-- /cite -->

### 3. Convert standard bounds to computability

Low equations for $Y=Z$ imply $B\le u^{o(1)}$. Applying Theorem 7.6(i) to this $Z$ in the original marking and clearing denominators gives $H\le u^{o(1)}$, contradicting the choice of $u$. Each optimum in each realization thus admits a standard integer bound. Search for a proof from a fixed finite theory that $B\le n$ for a specific integer $n$ over all realizations and witnesses. Nontermination, by monotonicity and compactness, would give a countably saturated model with one counterexample exceeding every standard integer. This termination argument supplies no running-time estimate.

<!-- cite:search -->[Lemma 7.1, (7.1) · p. 27](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Effective-Zilber-Pink-for-mixed-Shimura-varieties-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:dimension -->[§8.2 · pp. 37–38](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Effective-Zilber-Pink-for-mixed-Shimura-varieties-December-11-2026/paper.pdf)<!-- /cite -->

## 5. Proof of Theorem 7.6 — Comparison at conjugates and mean order of vanishing

<!-- proof-target:4 -->Proof target：[Theorem 7.6 · pp. 33–34](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Effective-Zilber-Pink-for-mixed-Shimura-varieties-December-11-2026/paper.pdf)<!-- /proof-target -->

<!-- statement:theorem-7-6 -->
### Theorem 7.6 — Finite-precision comparison

Fix a path-geometric system as in Definition 6.7. After a finite étale cover of a dense open, it has compatible Betti, de Rham and $2$-adic presentations as a subquotient of a finite sum of Tate twists of degree-$r$ cohomology of smooth affine families of relative dimension $r$ with the specified weight-zero coefficients. Pass to level, include a Tate summand and use the sector markings of §6.2. The assertions hold in both an ordinary countably saturated enlargement and the countably saturated proof-search models with fixed data as in §7.3.

At an infinite scale $u$, call data low if description length, polynomial degrees, absolute degree of a common coefficient field and logarithmic heights are all bounded by $u^{o(1)}$. For standard $g\ge0$ call $z$ moderate if $\log^+|z|\le u^{g+o(1)}$, and negligible if it is zero or its inverse is not moderate. Take residues modulo negligible elements. A representative has gap if every negligible value of a low polynomial is zero. The smallest low closed locus containing such a representative gives the residue low locus. Moderateness includes the inverse matrices and reciprocals of local boundary equations. The number of auxiliary coordinates is standard finite. Continue the marking within a slightly larger sector when changing representatives.

1. Mark at any smooth point of a low irreducible $X$. In each fixed construction by direct sums, tensor products and Tate twists of either sign, the generic Hodge vectors have a rational basis with numerators and denominators bounded by $u^{o(1)}$. The comparison image of a generic Hodge vector with numerators and denominators bounded by $u^{O(1)}$, continued along the smooth locus, is a low rational section on a low dense open. The generic Mumford–Tate group $M_X$ and the comparison torsor $cM_X$ over such an open have low descriptions.
2. For a moderate tuple $p=(x,c(x),w)$ on the period graph, let $Y,X$ be the residue low loci of $p,x$, respectively. Here $w$ denotes auxiliary coordinates. Put $\Phi=c(x)^{-1}\sigma$ and $\Omega=\Phi^{-1}d\Phi$. At every representative $q$ of the residue of $p$ with gap, $\Phi|_Y$ locally submerses onto $M_X$, with $\Omega_q(T_qY)=\operatorname{Lie}(M_X)_{\mathbb C}$. There is also a representative with gap on the graph itself.

<!-- cite:pg -->[Definitions 6.4–6.5, 6.7 · pp. 19–20](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Effective-Zilber-Pink-for-mixed-Shimura-varieties-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:regimes -->[§§7.1–7.3 · pp. 26–29](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Effective-Zilber-Pink-for-mixed-Shimura-varieties-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:low -->[§§7.4–7.5 · pp. 29–33](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Effective-Zilber-Pink-for-mixed-Shimura-varieties-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:comparison -->[Theorem 7.6 · pp. 33–34](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Effective-Zilber-Pink-for-mixed-Shimura-varieties-December-11-2026/paper.pdf)<!-- /cite -->
<!-- /statement -->

![Match measurements across embeddings to obtain short tensors and full comparison rank](diagrams/comparison.en.svg)

### 1. Average local tensor estimates over all places

Sections 10–13 generate transverse flags and encode filtration indices by measurements on finite groups. Theorem 11.4 selects one embedding from each of a bounded number of prescribed packets of complex embeddings of a number field so that preassigned tests give equal sizes. One condition is a bound $\delta k^\alpha$ on total height and overhead across distinct calls, with $\delta$ the smallest packet mass and $k$ the scale.

For the volume estimate, apply $P_v\le H+\lambda\log F_v$ to a nonzero coefficient tensor over a number field. To offset the dimension loss from replacing operator by Frobenius norms at infinity, move the designated left and right legs of a maximizing coefficient in opposite directions. Equal total dimensions on both sides allow the bridge inequality to recover the main dimension term in weighted mean. The comparison gap plus the slack in the norm estimate is nonnegative, so one can restrict to the prescribed packets after averaging over the whole field.

<!-- cite:generate -->[Theorem 10.11 · p. 61](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Effective-Zilber-Pink-for-mixed-Shimura-varieties-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:measure -->[Proposition 11.2 · pp. 75–76](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Effective-Zilber-Pink-for-mixed-Shimura-varieties-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:available -->[Theorem 11.4, (11.6) · p. 77](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Effective-Zilber-Pink-for-mixed-Shimura-varieties-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:volume -->[Proposition 13.6 · pp. 123–126](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Effective-Zilber-Pink-for-mixed-Shimura-varieties-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:adelic -->[&#91;OpenAI26d, Theorem A.1(3), p. 6&#93;](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Adelic-comparison-for-tensors-and-Hodge-filtrations-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:upper -->[(13.16) · p. 124](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Effective-Zilber-Pink-for-mixed-Shimura-varieties-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:bridge -->[&#91;OpenAI26d, Proposition A.12, p. 26&#93;](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Adelic-comparison-for-tensors-and-Hodge-filtrations-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:bridgeuse -->[(13.17) · p. 125](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Effective-Zilber-Pink-for-mixed-Shimura-varieties-December-11-2026/paper.pdf)<!-- /cite -->

### 2. Find conjugates of one closed point on several sheets

In positive dimension Lemma 14.2 rules out small sections obstructing concentration on a small polydisk. Applying Ikoma’s criterion to the resulting non-pseudo-effective arithmetic divisor gives an ample arithmetic test with negative intersection on a birational model. Ampleness can be lost on passing to the cover, so one needs simultaneous height approximation for pullbacks along dominant generically finite maps. The same closed point then has controlled projection height and enough conjugates on each prescribed sheet to meet the measurement budget.

<!-- cite:ikoma -->[&#91;Iko15, Theorem 6.4(1)(iii), p. 29&#93;](https://arxiv.org/pdf/1310.8424#page=29)<!-- /cite --> <!-- cite:height -->[&#91;OpenAI26e, Lemma 2.5, p. 11&#93;](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Monodromy-and-algebraic-relations-among-periods-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:arithmetic -->[§14.1, (14.4) · pp. 129–131](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Effective-Zilber-Pink-for-mixed-Shimura-varieties-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:packets -->[Lemma 14.1 · pp. 128–131](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Effective-Zilber-Pink-for-mixed-Shimura-varieties-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:returns -->[Corollary 14.3 · pp. 131–132](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Effective-Zilber-Pink-for-mixed-Shimura-varieties-December-11-2026/paper.pdf)<!-- /cite -->

### 3. Obtain short bases and comparison sections

Use the estimates for spans and lattice indices of $2$-adic arithmetic orbits together with the comparison of the Zariski closure of the arithmetic image with the generic group. Equations annihilating the translates of evaluation at the identity give bounded-degree relations for the group. Solving for invariants yields the short bases in (i).

If a comparison coordinate $z$ at a low point were not low, a change of scale would allow the two sheets of $y\mapsto y^2$ above $z^2$ to be tested. The line spanned by $(v,1)$ belongs to the auxiliary hyperplane only at $+z$, creating a positive difference of measurements contrary to transport. With the resulting low initial values, bound the degree of the graph of the horizontal section and interpolate using finite jets. Prescribing the images of the detecting tensors cuts out the comparison torsor.

<!-- cite:orbit -->[Proposition 15.1 · p. 134](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Effective-Zilber-Pink-for-mixed-Shimura-varieties-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:group -->[Theorem 15.3 · pp. 136–138](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Effective-Zilber-Pink-for-mixed-Shimura-varieties-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:short -->[Proposition 15.4 · pp. 138–139](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Effective-Zilber-Pink-for-mixed-Shimura-varieties-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:sheets -->[Theorem 15.5 · pp. 139–140](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Effective-Zilber-Pink-for-mixed-Shimura-varieties-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:section -->[Proposition 15.6 · pp. 140–141](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Effective-Zilber-Pink-for-mixed-Shimura-varieties-December-11-2026/paper.pdf)<!-- /cite -->

### 4. Rule out the large orders forced by a rank deficiency

Let $h=\dim M_X$, let $Q$ be the space of polynomials of degree at most $d_0$ on the group, and put $q_0=\dim Q$. If the rank of $\Phi$ is less than $h$, vanishing conditions through order $n$ along $\Phi(\cdot)^{-1}\Phi(b)$ are tested on a lower-dimensional image germ. The mean order $\mu$ of the filtration truncated at $n$ satisfies

$$
\mu\ge n-\frac{\binom{n+h-1}{h}}{q_0},
\qquad q_0\ge\binom{d_0+h}{h}.
$$

Evaluation at the identity kills the positive steps, while its arithmetic translates span the dual. Realize the jets on the moving germ using finitely many fixed templates and transport each translated row to ordinary evaluation at another embedding. Bounding the rows gives $\mu\le 4Cd_0/\lambda$, with $\lambda>0$ a lower bound for active length and $C,\lambda$ independent of $d_0,n$. For fixed $A>4C/\lambda$ and $n=Ad_0$ the subtracted term stays bounded, a contradiction. Thus the rank is full. By (i) the image is locally in the group, so submersion allows a negligible correction to $\Phi=1$. This gives the graph representative in (ii).

<!-- cite:jet -->[Lemma 16.1, (16.2) · p. 143](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Effective-Zilber-Pink-for-mixed-Shimura-varieties-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:mean -->[§16.3, (16.3)–(16.7) · pp. 143–145](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Effective-Zilber-Pink-for-mixed-Shimura-varieties-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:jetcalc -->[§§16.4–16.6 · pp. 145–151](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Effective-Zilber-Pink-for-mixed-Shimura-varieties-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:lift -->[Lemma 7.7, (7.4) · p. 34](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Effective-Zilber-Pink-for-mixed-Shimura-varieties-December-11-2026/paper.pdf)<!-- /cite -->

## 6. Proof of Theorem 1.2 — Filter candidates by the Hodge condition on a germ

<!-- proof-target:5 -->Proof target：[Theorem 1.2 · p. 2](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Effective-Zilber-Pink-for-mixed-Shimura-varieties-December-11-2026/paper.pdf)<!-- /proof-target -->

Work on the inverse image of $X$ on the smooth level cover. The finite record includes algebraic connections, Betti markings, differential forms and dual cycles for generators, and degree bounds for fields of realization. Validity of the record is a promise on the input. No infinite table of period values is used.

<!-- cite:data -->[§6.3 · pp. 20–21](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Effective-Zilber-Pink-for-mixed-Shimura-varieties-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:exist -->[Proposition 6.8 · pp. 21–25](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Effective-Zilber-Pink-for-mixed-Shimura-varieties-December-11-2026/paper.pdf)<!-- /cite -->

![Apply period and germ tests to Chow candidates and descend optima and special closures](diagrams/listing.en.svg)

### 1. Make period zero tests finite by separation

From each coefficient array supplied by Proposition 8.1 and Lemma 4.1, use hyperplane incidence to form a closed set, intersect with the input, decompose into irreducible components and remove duplicates. Spurious Chow forms are allowed, since all true optima are retained. At a smooth algebraic point $x$ of a candidate $A$, Lemma 17.2 bounds a basis of generic Hodge vectors and computes $n$ for each polynomial $P$ over $\overline{\mathbb Q}$ such that

$$
P(c(x))=0\quad\text{or}\quad |P(c(x))|\ge 2^{-n}
$$

In a counterexample with nonzero value below every standard precision, take $u=-\log|P(c(x))|$ and $g=0$. The graph representative from Theorem 7.6(ii) must be the original point since the algebraic base $x$ and branch are fixed. Gap forces the value to be zero. With $n$ obtained by the search of Lemma 7.1, approximate by transport and integration to error less than $2^{-n-2}$ to decide vanishing.

<!-- cite:count -->[Lemma 4.1, (4.1) · p. 13](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Effective-Zilber-Pink-for-mixed-Shimura-varieties-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:list -->[§17.4 · pp. 153–154](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Effective-Zilber-Pink-for-mixed-Shimura-varieties-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:separate -->[Lemma 17.2 · pp. 151–152](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Effective-Zilber-Pink-for-mixed-Shimura-varieties-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:numeric -->[§17.2 · pp. 152–153](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Effective-Zilber-Pink-for-mixed-Shimura-varieties-December-11-2026/paper.pdf)<!-- /cite -->

### 2. Exclude extra Hodge tensors at the sample point

The value $a(x)$ may be smaller than $a(A)$. In the finite list of detecting constructions $\rho$, test whether $\rho(\sigma)v\in F^0_{\rm dR}$ persists on the horizontal germ for each bounded rational vector $v\in W_0$. Starting from the ideal $I_0$ of these conditions and the horizontal derivations $D_i$, form

$$
I_{j+1}=I_j+\sum_i(D_i f:f\in I_j)
$$

until stabilization, which follows from Noetherianity and is detected by Gröbner bases. Testing the final generators at $(x,c(x))$ decides vanishing of all derivatives. The retained vectors have common stabilizer the generic group $M_A$. The rank of its infinitesimal action on the flag at $x$ gives $a(A)$ and hence $\delta(A)$.

<!-- cite:detector -->[Lemmas 6.1–6.2 · pp. 17–18](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Effective-Zilber-Pink-for-mixed-Shimura-varieties-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:separate -->[Lemma 17.2 · pp. 151–152](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Effective-Zilber-Pink-for-mixed-Shimura-varieties-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:germ -->[§17.3 · p. 153](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Effective-Zilber-Pink-for-mixed-Shimura-varieties-December-11-2026/paper.pdf)<!-- /cite -->

### 3. Test optimality inside the finite list

Discard $A$ if a candidate $B$ satisfies $A\subsetneq B$ and $\delta(B)\le\delta(A)$. If any such enlargement over the complex numbers exists, one of greatest dimension is itself optimal and already on the list. Thus comparison among candidates suffices even for reducible input. The empty set gives the empty list.

<!-- cite:list -->[§17.4 · pp. 153–154](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Effective-Zilber-Pink-for-mixed-Shimura-varieties-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:hp -->[&#91;HP16, Definition 2.5, Lemma 2.7, pp. 6–7&#93;](https://arxiv.org/pdf/1409.0771#page=6)<!-- /cite -->

### 4. Recover special closures and descend without repetition

Enumerate closed irreducible $Y$ over $\overline{\mathbb Q}$ containing a survivor $A$ until $\dim Y=a(Y)=a(A)$. The first equality makes $Y$ special and the second forces $Y=S_A$. The search terminates because $S_A$ itself is defined over the algebraic numbers. The finite level map preserves defect and takes special closures to special closures. Remove duplicate images downstairs and output the reduced Chow equation of each projective closure with the corresponding locally closed ambient set.

<!-- cite:list -->[§17.4 · pp. 153–154](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Effective-Zilber-Pink-for-mixed-Shimura-varieties-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:level -->[Lemma 2.5 · p. 9](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Effective-Zilber-Pink-for-mixed-Shimura-varieties-December-11-2026/paper.pdf)<!-- /cite -->

## 7. Which papers supply which steps

| Source and result | Used at | Role and hypotheses | Checking scope |
|---|---|---|---|
| <!-- cite:hp -->[&#91;HP16, Definition 2.5, Lemma 2.7, pp. 6–7&#93;](https://arxiv.org/pdf/1409.0771#page=6)<!-- /cite --> | [Optimality test](#proof-5-step-3) <!-- cite:list -->[§17.4 · pp. 153–154](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Effective-Zilber-Pink-for-mixed-Shimura-varieties-December-11-2026/paper.pdf)<!-- /cite --> | Enlarge to an optimum without increasing defect. | Definition and proof of Lemma 2.7 in the arXiv version, and the choice of maximal dimension here |
| <!-- cite:adelic -->[&#91;OpenAI26d, Theorem A.1(3), p. 6&#93;](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Adelic-comparison-for-tensors-and-Hodge-filtrations-December-11-2026/paper.pdf)<!-- /cite --> | [Local bound](#proof-4-step-1) <!-- cite:upper -->[(13.16) · p. 124](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Effective-Zilber-Pink-for-mixed-Shimura-varieties-December-11-2026/paper.pdf)<!-- /cite --> | Apply local comparison to nonzero coefficient tensors over a number field. | Inequality and norms |
| <!-- cite:bridge -->[&#91;OpenAI26d, Proposition A.12, p. 26&#93;](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Adelic-comparison-for-tensors-and-Hodge-filtrations-December-11-2026/paper.pdf)<!-- /cite --> | [Weighted mean](#proof-4-step-1) <!-- cite:bridgeuse -->[(13.17) · p. 125](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Effective-Zilber-Pink-for-mixed-Shimura-varieties-December-11-2026/paper.pdf)<!-- /cite --> | Match designated legs of total dimension $d_0^p$ on each side and deduct the movement loss. | Leg choices and order of averaging |
| <!-- cite:ikoma -->[&#91;Iko15, Theorem 6.4(1)(iii), p. 29&#93;](https://arxiv.org/pdf/1310.8424#page=29)<!-- /cite --> | [Sheet mass](#proof-4-step-2) <!-- cite:arithmetic -->[§14.1, (14.4) · pp. 129–131](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Effective-Zilber-Pink-for-mixed-Shimura-varieties-December-11-2026/paper.pdf)<!-- /cite --> | Witness failure of pseudo-effectivity by negative intersection on a normal projective arithmetic model. | Criterion and application |
| <!-- cite:height -->[&#91;OpenAI26e, Lemma 2.5, p. 11&#93;](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Monodromy-and-algebraic-relations-among-periods-December-11-2026/paper.pdf)<!-- /cite --> | [Simultaneous approximation](#proof-4-step-2) <!-- cite:arithmetic -->[§14.1, (14.4) · pp. 129–131](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Effective-Zilber-Pink-for-mixed-Shimura-varieties-December-11-2026/paper.pdf)<!-- /cite --> | Allow a pulled-back polarization on an integral projective flat model with smooth positive-dimensional generic fiber. | Finite tests and the open set for the closed point |

**Relation to previous results.** The manuscript contrasts its conclusion with constructible families of weakly optimal subvarieties in the pure case. A degree bound for each member still allows infinitely many members. For closed input the optima of defect zero are the maximal special subvarieties. Here the degree sum ranges over all defects. Earlier manuscripts on abelian varieties and on curves in the Siegel threefold enter the comparison in §1.1. We found no direct input from the other two papers of Catalogue 383 in the proof passages examined.

<!-- cite:history -->[§1.1 · pp. 2–3](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Effective-Zilber-Pink-for-mixed-Shimura-varieties-December-11-2026/paper.pdf)<!-- /cite -->

## 8. Return to the sources

<!-- reading-list -->
- [§4.2 · pp. 14–15](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Effective-Zilber-Pink-for-mixed-Shimura-varieties-December-11-2026/paper.pdf) — Read nondensity and maximal atypical components from the defect threshold.
- [Lemma 3.2 · pp. 11–12](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Effective-Zilber-Pink-for-mixed-Shimura-varieties-December-11-2026/paper.pdf) — Compare drops in special dimension before choosing a common section.
- [Proposition 6.8 · pp. 21–25](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Effective-Zilber-Pink-for-mixed-Shimura-varieties-December-11-2026/paper.pdf) — Separate the adjoint representation on the pure part from paths in the fibers.
- [Lemma 7.1, (7.1) · p. 27](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Effective-Zilber-Pink-for-mixed-Shimura-varieties-December-11-2026/paper.pdf) — Pass from standard bounds to termination of proof search.
- [§8.2 · pp. 37–38](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Effective-Zilber-Pink-for-mixed-Shimura-varieties-December-11-2026/paper.pdf) — Follow tangent correction through to optimality.
- [§16.3, (16.3)–(16.7) · pp. 143–145](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Effective-Zilber-Pink-for-mixed-Shimura-varieties-December-11-2026/paper.pdf) — Locate the mean-order bound independent of the truncation order.
- [Proposition 17.1 · pp. 151–154](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Effective-Zilber-Pink-for-mixed-Shimura-varieties-December-11-2026/paper.pdf) — Distinguish the period zero test, germ test and filtering of candidates.
<!-- /reading-list -->

We read the statements of the two main theorems and three intermediate results and the passages on common sections, counting, tangent spaces, mean order and listing. We compared the external statements in the table with their uses. Independent verification does not cover the full arithmetic realization in §6, all uniform estimates in §§10–16, the encoding in a finite theory or the proofs of the external results.

The comparator statements in the [official Lean guide](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/lean/docs/383.md) address the [degree sum for a fixed embedding](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/lean/ComparatorChallenges/EffectiveZilberPink.lean#L996-L1004) and [listing without repetition](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/lean/ComparatorChallenges/EffectiveZilberPink.lean#L1008-L1019), including the existence of special closures. We compared the scope of the declarations only and did not rerun Lean.

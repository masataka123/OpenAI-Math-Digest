# Arithmetic tensor geometry

**The cost of a shared index under a norm error and a congruence error**

Taking a field trace gives both a small error at a distinguished embedding and a term divisible entrywise by $2^q$. The latter may have arbitrarily large norm. The manuscript bounds how much these two errors can lower the spectral cost of sharing indices at points of the plane.

## 1. Main results

### Theorem 1.1 — Planar functionals and two errors

Place a finite-dimensional complex vector space with a basis at each point of a finite nonempty set $S\subset\mathbb R^2$. A restriction applies one linear map at each point. For $\varnothing\ne I\subseteq S$, let $\Delta(I)$ be half the perimeter of its convex hull, with length for a segment and $0$ for a point. Insert trivial factors outside $I$. Use logarithms to base $2$.

$$D_I(d)=\sum_{j=1}^d\bigotimes_{x\in I}e_j,\qquad Y=\bigotimes_\nu D_{I_\nu}(d_\nu),\qquad w(Y)=\sum_\nu\Delta(I_\nu)\log d_\nu.$$

There is a system of ordinary spectral functionals $H$ on all planar configurations, compatible with insertion and deletion of trivial factors, such that $H(D_I(d))=\Delta(I)\log d$. For $\Delta(S)>0$, write $H=\Delta(S)\log\varphi_S$. The nonnegative function $\varphi_S$ is one on nonzero simple tensors, zero at zero, nonincreasing under restriction, multiplicative on tensor products and additive on direct sums with disjoint blocks at every point. Set $H=0$ on nonzero tensors at one point and $H=-\infty$ at zero.

Let $\mathcal P$ be the pointwise supremum over these systems. Then $\mathcal P(Y)=w(Y)$. Write $Y=Z+G+L$ with $Z_i\in2^{-b}\mathbb Z$ and $G_i\in2^q\mathbb Z$ for every entry, where $b\ge0$ and $q\ge1$ are integers. Let $D_Y$ count all entries, including zeros.

$$\alpha=\log(1+3\|L\|_F/\|Y\|_F),\qquad\beta=\frac b{b+q}.$$

If $\alpha+\beta<1$, then

$$(1-\alpha-\beta)\bigl(\mathcal P(Y)-\mathcal P(Z)\bigr)\le(\alpha+\beta)\operatorname{diam}(S)\log D_Y+\Delta(S)\log 3.\qquad\text{(1.1)}$$

<!-- cite:main -->[Theorem 1.1 · pp. 2–3](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Arithmetic-tensor-geometry-December-11-2026/paper.pdf)<!-- /cite -->

### Corollary 1.2 — A lower bound per copy

Fix $Y$ and write $Y^{\otimes n}=Z_n+G_n+L_n$ as above. If $b_n/q_n\to0$ and $\|L_n\|_F/\|Y\|_F^n\to0$, then $\liminf_n\mathcal P(Z_n)/n\ge w(Y)$. If moreover $Z_n$ is a sum of $2^{o(n)}$ restrictions of products of two-point labels (wires), some product has weight at least $nw(Y)-o(n)$.

<!-- cite:cor -->[Corollary 1.2 · p. 3](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Arithmetic-tensor-geometry-December-11-2026/paper.pdf)<!-- /cite -->

## References on the arrows

<!-- reference-guide -->
Unprefixed theorem, lemma, section and equation numbers refer to [Arithmetic tensor geometry](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Arithmetic-tensor-geometry-December-11-2026/paper.pdf). External inputs use the following keys.

- [OpenAI26i](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Euclidean-geometry-in-the-asymptotic-spectrum-of-tensors-November-24-2026/paper.pdf) OpenAI — *Euclidean geometry in the asymptotic spectrum of tensors*: Scalar extension, interpolation of cubes and the mean width of a diagonal. 2026-11-24.

Each citation gives the result and pages. When printed pagination differs from the PDF position, both are shown. GitHub previews do not automatically jump to the cited page.
<!-- /reference-guide -->

## 2. Theorem 1.1 — Proof overview of the main theorem

<!-- proof-target:1 -->Proof target：[Theorem 1.1 · pp. 2–3](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Arithmetic-tensor-geometry-December-11-2026/paper.pdf)<!-- /proof-target -->

**Proof strategy.** Start with spectral points monotone for a comparison that allows congruence errors. Apply a bound proved in dimension $k$ to an approximation of the identity compressed in that same dimension. This forces existence in dimension $k+1$. Then take $k=2$ and return to ordinary complex spectral functionals.

![From induction on flat dimension to the complex estimate on the plane](diagrams/main.en.svg)

### 1. Test compression in the available dimension

Take rational tensors $X,Y$ on the same set of at least two points with dyadic entries in specified bases. For the modular comparison $X\preceq_M Y$ over the rationals, fix any $\epsilon>0$ and integer $c>0$. For all large $n$, approximate $X^{\otimes n}$ by a restriction of at most $2^{\epsilon n}$ direct copies of $Y^{\otimes n}$. The restriction maps have dyadic entries of height $O(n)$ and the two errors belong entrywise to $2^{cn}\mathbb Z$ and $[-2^{-cn},2^{-cn}]$. A modular $k$-flat is an isometric copy of $\mathbb R^k$ in a spectral space whose points are monotone for this comparison.

<!-- cite:order -->[Definition 5.1 · pp. 12–13](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Arithmetic-tensor-geometry-December-11-2026/paper.pdf)<!-- /cite -->

A modular line exists. Failure in the next dimension forces a uniform discrepancy in the corner distances of a unit cube. Otherwise one realizes the corners in a limit, interpolates one coordinate at a time in a complete geodesic space and takes a limit of enlarged cubes. The discrepancy permits shorter routing in a replicated network. To return the compression of Theorem 9.1 to the original pairs, choose a controller program $u$ giving $Z(u)=I+F(u)$. Write $\widehat Z(u)$ for the accelerated contraction. By (15.1), $Z(u)-\widehat Z(u)=C+G+L$. By (15.2), $\widehat Z(u)-F(u)$ consists only of errors of the two allowed types. Adding these differences gives the identity tensor $I$, so $C$ approximates $I$.

<!-- cite:cube -->[Lemma 5.6 and Proposition 5.7 · pp. 15–16](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Arithmetic-tensor-geometry-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:fill -->[&#91;OpenAI26i, §4.4, pp. 22–23&#93;](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Euclidean-geometry-in-the-asymptotic-spectrum-of-tensors-November-24-2026/paper.pdf)<!-- /cite --> <!-- cite:acc -->[Theorem 9.1 · pp. 35–36](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Arithmetic-tensor-geometry-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:recover -->[§15 · pp. 69–74](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Arithmetic-tensor-geometry-December-11-2026/paper.pdf)<!-- /cite -->

Put the ends of $E$ binary wires at opposite points $-e_j,e_j$. Then $w(I)=2E$. The recovered approximation $C$ satisfies $\mathcal P_k(C)\le 2E-d_*E/2$ for some $d_*>0$. Both precisions exceed $4E$ bits and the denominator exponent $B$ satisfies $\log(B+1)=o(E)$. The origin lies on every segment, so the geometric excess in the [next section](#proof-1) vanishes. Retaining the entropy term gives the contradictory bound

$$\mathcal P_k(C)\ge 2E-O_k\bigl(1+\log(1+B/E)\bigr)=2E-o(E).$$

<!-- cite:rail -->[Corollary 8.5 · p. 33](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Arithmetic-tensor-geometry-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:recover -->[§15 · pp. 69–74](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Arithmetic-tensor-geometry-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:flat -->[Theorem 5.8 · p. 16](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Arithmetic-tensor-geometry-December-11-2026/paper.pdf)<!-- /cite -->

### 2. Obtain a compatible complex system on the whole plane

Take $k=2$ in Theorem 5.8. For finitely many compatibility conditions, extend scalars on the union of the finite configurations, preserving all joint evaluations of rational tensors. Compactness gives a system on the plane. Theorem 4.2 identifies the binary diagonal value with the normalized mean width $\sqrt{2\pi}\,\mathbb E\max_{v\in I}g\cdot v$ for a standard Gaussian vector $g$. In the plane this equals $\Delta(I)$. Multiplicativity now fixes the value of $Y$ for every system.

<!-- cite:scalar -->[&#91;OpenAI26i, Lemma 2.3, p. 10&#93;](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Euclidean-geometry-in-the-asymptotic-spectrum-of-tensors-November-24-2026/paper.pdf)<!-- /cite --> <!-- cite:ext -->[Proposition 3.1 · p. 8](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Arithmetic-tensor-geometry-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:width -->[&#91;OpenAI26i, Theorem 5.3, p. 25&#93;](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Euclidean-geometry-in-the-asymptotic-spectrum-of-tensors-November-24-2026/paper.pdf)<!-- /cite --> <!-- cite:diag -->[Theorem 4.2 · pp. 10–11](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Arithmetic-tensor-geometry-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:end -->[Proof of Theorem 1.1 · p. 74](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Arithmetic-tensor-geometry-December-11-2026/paper.pdf)<!-- /cite -->

### 3. Specialize the error coefficients to the plane

Apply [Theorem 8.1](#theorem-8-1) with radix $2$ over $\mathbb C$. Moving all indices to one point gives $K_L,K_G\le\operatorname{diam}(S)\log D_Y$. Bounding the three-term entropy by $\log 3$ gives (1.1). The value of $Z$ may depend on the system, so the estimate uses the supremum over systems defined on the whole plane.

<!-- cite:bound -->[Theorem 8.1 · p. 27](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Arithmetic-tensor-geometry-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:grid -->[§8.4, (8.1) · p. 33](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Arithmetic-tensor-geometry-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:end -->[Proof of Theorem 1.1 · p. 74](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Arithmetic-tensor-geometry-December-11-2026/paper.pdf)<!-- /cite -->

## 3. Theorem 8.1 — Two truncations and the boundary lower bound

<!-- proof-target:2 -->Proof target：[Theorem 8.1 · p. 27](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Arithmetic-tensor-geometry-December-11-2026/paper.pdf)<!-- /proof-target -->

<!-- statement:theorem-8-1 -->
### Theorem 8.1 — Modular approximation of shared labels

Assume a modular $k$-flat exists. Take $Y=\bigotimes_\nu D_{P_\nu}(q_\nu)$ on a finite nonempty set $S\subset\mathbb R^k$, where each $P_\nu\subseteq S$ is nonempty and each $q_\nu\ge1$ is an integer. Use normalized mean width for $\Delta$. Let $\mathcal P_k$ be the supremum over ordinary systems on the whole flat over $\mathbb R$ or $\mathbb C$. For an even integer $D\ge2$ and integers $B\ge0,Q\ge1$, assume $Y=Z+L+G$ with $Z_i\in D^{-B}\mathbb Z,\ G_i\in D^Q\mathbb Z$.

Put $w=w(Y)$, $\epsilon=\|L\|_F/\|Y\|_F$, $\alpha=\log(1+3\epsilon)$, $\beta=B/(B+Q)$ and assume $\theta=1-\alpha-\beta>0$. Set $K_A=\max(0,\mathcal P_k(A)-w)$ and $K_0=0$. With entropy $h$ in bits,

$$\begin{aligned}
\theta(w-\mathcal P_k(Z))&\le\alpha K_L+\beta K_G+\Delta(S)h(\theta,\alpha,\beta),\\
K_L,K_G&\le\min_{o\in\mathbb R^k}\sum_\nu\log q_\nu\sum_{x\in P_\nu}\|x-o\|-w.
\end{aligned}$$

In particular, integral $Z\equiv Y\bmod 2$ satisfies $\mathcal P_k(Z)\ge w$. When $G=0$, the estimate holds without grid conditions for arbitrary $Z,L$ with $\beta=0$ and $\alpha<1$.

<!-- cite:bound -->[Theorem 8.1 · p. 27](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Arithmetic-tensor-geometry-December-11-2026/paper.pdf)<!-- /cite -->
<!-- /statement -->

![Recover all symbols from the boundary inputs and truncate the errors in order](diagrams/bound.en.svg)

### 1. Make the incoming symbols determining in each direction

Lemma 7.1 needs a bound on every nonexpansive image. Add repeated probe wires between finitely many pairs of points. Each contraction of a distance releases part of the wire cost. If the bound still failed as the multiplicities increased on a dense set, a limit would give an isometric copy of the whole flat violating the definition of $\mathcal P_k$. Apply the same test to the binary diagonal used to select summands.

<!-- cite:probe -->[Lemma 8.2 · p. 27](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Arithmetic-tensor-geometry-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:flux -->[Lemma 7.1 · p. 23](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Arithmetic-tensor-geometry-December-11-2026/paper.pdf)<!-- /cite -->

Place a copy of $Y$ with probes at each site of a lattice box of side $R$. Impose a zero sum in $\mathbb Z/q_\nu\mathbb Z$ on adjacent symbols. For a generic direction $g$, receive each shared label at the point maximizing $g\cdot x$. The sum determines the missing symbol. Processing sites in decreasing projection order gives a unique extension of each boundary input. Subtracting internal contributions and integrating over directions kills the linear terms and retains the integral of $\max_{x\in P_\nu}g\cdot x$. Thus the boundary flux per unit is the weight $w_*$ including probes.

<!-- cite:box -->[§8.2 · pp. 27–29](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Arithmetic-tensor-geometry-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:flux -->[Lemma 7.1 · p. 23](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Arithmetic-tensor-geometry-December-11-2026/paper.pdf)<!-- /cite -->

Here $N$ measures the boundary scale and the flux including probes is $F_B=Nw_*$. Lemma 7.1 gives $M\ge F_B-o(N)$ for a uniform bound $M$ on an approximation satisfying the high-precision conditions of Theorem 6.1, provided the boundary carries $O(N)$ bits and the support projects bijectively to each directional input set. The boundary entries belong to $\{0,\pm1\}$. In the divisible case the exponent $h_N$ clearing the small error must also satisfy $\log_2(2+h_N)=o(N)$. Here one can take $h_N=Bn$ with $n=RN$, which gives the required growth. Copying the inputs to outer points allows each point to decode the support word. Removing its sign and extracting a large diagonal use integral maps, preserving divisibility. Their norm amplification is at most $2^{O(N)}$, which explains the precision $2^{-\omega(N)}$.

<!-- cite:flux -->[Lemma 7.1 · p. 23](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Arithmetic-tensor-geometry-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:high -->[Theorem 6.1 · pp. 18–19](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Arithmetic-tensor-geometry-December-11-2026/paper.pdf)<!-- /cite -->

### 2. Keep $Z+G$ together for the norm estimate

Take $\ell>\alpha,\ u>\beta,\ \ell+u<1$. Expand the $n$ factors first in $L$ and $Y-L$. Independent signed permutations on each leg give $\mathbb E\widetilde V^*\widetilde V=(\|V\|_F^2/d_{\rm in})I$ for a matrix $V$ with input dimension $d_{\rm in}$. With $A$ incoming bits the root mean square Frobenius norm of the sum with more than $\ell n$ copies of $L$ is bounded by

$$2^{A/2}\sum_{j>\ell n}\binom nj\epsilon^j(1+\epsilon)^{n-j}\le2^{A/2}\bigl((1+3\epsilon)2^{-\ell}\bigr)^n.$$

As $A=O(N),\ n=RN,\ R\to\infty$, this is $2^{-\omega(N)}$. Fix a choice of permutations attaining the bound. Now expand the remaining $Y-L=Z+G$. More than $un$ copies of $G$ give a divisibility exponent at least $(uQ-(1-u)B)n>0$. An earlier expansion would leave the norm of $G$ uncontrolled. The grid-free case needs only the first truncation.

<!-- cite:cut -->[§8.2 · pp. 29–30](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Arithmetic-tensor-geometry-December-11-2026/paper.pdf)<!-- /cite -->

### 3. Count the retained terms by entropy

Suppose the bound fails and put $d=w-\mathcal P_k(Z)>0$. For proportions $p=(p_Z,p_L,p_G)$ the upper bound per tile, up to arbitrarily small slack, is

$$w_*-p_Zd+p_LK_L+p_GK_G+\Delta(S)h(p).$$

The sum of the last three terms divided by $p_Z$ is nondecreasing in each of $p_L,p_G$. Choosing $\ell,u$ close enough to $\alpha,\beta$ leaves a uniform deficit below $w_*$ for every retained type. Moving the boundary to a fine fixed mesh and spending $o(N)$ bits to specify the counts still contradicts Lemma 7.1. For singleton labels, pin a slice with at most the mean squared relative error. Gathering all indices at $o$ gives the stated excess bound. Take $D=2,B=0,Q=1,L=0$ for pure congruence.

<!-- cite:ent -->[§8.2 · pp. 30–31](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Arithmetic-tensor-geometry-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:high -->[Theorem 6.1 · pp. 18–19](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Arithmetic-tensor-geometry-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:flux -->[Lemma 7.1 · p. 23](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Arithmetic-tensor-geometry-December-11-2026/paper.pdf)<!-- /cite -->

## 4. Corollary 1.2 — Cost per copy

<!-- proof-target:3 -->Proof target：[Corollary 1.2 · p. 3](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Arithmetic-tensor-geometry-December-11-2026/paper.pdf)<!-- /proof-target -->

![Pass to a limit and extract the largest block](diagrams/cor.en.svg)

### 1. Normalize the errors and the entry count together

Since $D_{Y^{\otimes n}}=D_Y^n$, dividing (1.1) by $n$ gives the right side $(\alpha_n+\beta_n)\operatorname{diam}(S)\log D_Y+\Delta(S)(\log 3)/n\to0$. The coefficient on the left tends to one. Use $\mathcal P(Y^{\otimes n})=nw(Y)$ to obtain the lower limit.

<!-- cite:main -->[Theorem 1.1 · pp. 2–3](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Arithmetic-tensor-geometry-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:cor -->[Corollary 1.2 · p. 3](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Arithmetic-tensor-geometry-December-11-2026/paper.pdf)<!-- /cite -->

### 2. Add the blocks at each point

A sum of restrictions of $m_n=2^{o(n)}$ wire products $W_j$ is a restriction of their direct sum. Apply additivity and monotonicity to each $\varphi_S$ before taking the supremum. This gives

$$nw(Y)-o(n)\le\mathcal P(Z_n)\le\max_j w(W_j)+\Delta(S)\log m_n.$$

The last term is $o(n)$. For one bit shared at the three vertices of a unit equilateral triangle, some product therefore has weight at least $3n/2-o(n)$.

<!-- cite:cor -->[Corollary 1.2 · p. 3](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Arithmetic-tensor-geometry-December-11-2026/paper.pdf)<!-- /cite -->

## 5. External inputs and subsequent uses

| Result | Application | Hypothesis and role |
|---|---|---|
| <!-- cite:scalar -->[&#91;OpenAI26i, Lemma 2.3, p. 10&#93;](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Euclidean-geometry-in-the-asymptotic-spectrum-of-tensors-November-24-2026/paper.pdf)<!-- /cite --> | <!-- cite:ext -->[Proposition 3.1 · p. 8](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Arithmetic-tensor-geometry-December-11-2026/paper.pdf)<!-- /cite --> | Preserve joint evaluations of rational tensors under $\mathbb Q\subset\mathbb C$. |
| <!-- cite:fill -->[&#91;OpenAI26i, §4.4, pp. 22–23&#93;](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Euclidean-geometry-in-the-asymptotic-spectrum-of-tensors-November-24-2026/paper.pdf)<!-- /cite --> | <!-- cite:cube -->[Lemma 5.6 and Proposition 5.7 · pp. 15–16](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Arithmetic-tensor-geometry-December-11-2026/paper.pdf)<!-- /cite --> | Interpolate cube corners in a complete geodesic spectral space. |
| <!-- cite:width -->[&#91;OpenAI26i, Theorem 5.3, p. 25&#93;](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Euclidean-geometry-in-the-asymptotic-spectrum-of-tensors-November-24-2026/paper.pdf)<!-- /cite --> | <!-- cite:diag -->[Theorem 4.2 · pp. 10–11](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Arithmetic-tensor-geometry-December-11-2026/paper.pdf)<!-- /cite --> | The blow-up at a relative interior point contains a whole flat on which one can evaluate the diagonal. |

The adelic comparison uses existence of flats together with an integral of cut ranks of codes and a limit formula for scored exterior powers. The manuscript on Leopoldt and Gross–Kuz’min uses (1.1) itself. The catalogue table gives the hypotheses and locations of these applications.

<!-- cite:flat -->[Theorem 5.8 · p. 16](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Arithmetic-tensor-geometry-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:app -->[Theorems A.1 and B.1 · pp. 92, 97](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Arithmetic-tensor-geometry-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:main -->[Theorem 1.1 · pp. 2–3](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Arithmetic-tensor-geometry-December-11-2026/paper.pdf)<!-- /cite -->

## 6. Return to the sources

<!-- reading-list -->
- [Proof of Theorem 1.1 · p. 74](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Arithmetic-tensor-geometry-December-11-2026/paper.pdf) — Identify the two inputs for the plane
- [§8.2 · pp. 29–30](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Arithmetic-tensor-geometry-December-11-2026/paper.pdf) — Check the order of the two truncations
- [Corollary 8.5 · p. 33](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Arithmetic-tensor-geometry-December-11-2026/paper.pdf) — See why the entropy term matters in the induction
- [Theorems 16.4 and 16.7 · pp. 79, 82–83](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Arithmetic-tensor-geometry-December-11-2026/paper.pdf) — Compare trace divisibility with the correction at a finite place
<!-- /reading-list -->

We compared the main statements, the two truncations, the closing contradiction of the dimension induction and the external statements in the table with their uses. We did not independently verify the boundary lower bound, all compression and routing costs, the transfer theorems of §16 or the appendix proofs. The Comparator statements in the [official Lean notes](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/lean/docs/382.md) do not cover the general tensor estimates.

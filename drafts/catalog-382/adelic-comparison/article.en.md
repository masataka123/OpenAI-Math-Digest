# Adelic comparison for tensors and Hodge filtrations

**From tensor heights to displacements of Hodge filtrations on finite digit bands**

The manuscript bounds the shortfall in local tensor evaluations by a height over a number field. Applied to coefficients of matrix series, this gives a choice of two embeddings at which the encoded Hodge filtrations have the same limiting displacements under prescribed finite-level automorphisms.

## 1. Main results

### Theorem A.1 — <span id="theorem-a-1"></span>Adelic comparison for tensors

Let $K$ be a totally imaginary number field. For a place $v$ above $v_0$ of $\mathbb Q$, use the extended absolute value and put $n_v=[K_v:\mathbb Q_{v_0}]/[K:\mathbb Q]$. Place each based finite-dimensional factor of a tensor $T$ at a point of $\mathbb R^2$. A restriction applies one linear map at each point to the factors there taken together. Use the Euclidean coefficient norm $F_v$ at infinity and the maximum norm at finite places.

For direct sums use separate coordinate blocks at each point of a nonempty finite set $S$ containing all nontrivial positions. For a standard Gaussian $G\in\mathbb R^2$, put

$$ W(S)=\sqrt{2\pi}\,\mathbb E\max_{x\in S}\langle x,G\rangle,\qquad \operatorname{soft}_w(a_j)=w\log\sum_j e^{a_j/w}\ (w>0),\qquad \operatorname{soft}_0=\max. $$

There is one functional $H$ over $K$. For each $\lambda>0$ and each $v$ there is a translation-invariant Borel probability law on functionals $P_v$ over $K_v$ with the topology of pointwise convergence. The individual rules hold throughout its support. Both functionals are $-\infty$ at zero and finite elsewhere.

**(1)** $H$ is invariant under nonzero scalar multiplication, homogeneous of degree one under positive dilation of positions and additive on tensor products. Restrictions cannot increase $H$. Its direct sum rule is $\operatorname{soft}_{W(S)}$. Thus $H(T)=\log\operatorname{rank}T$ for a nonzero matrix placed at two points a unit apart.

**(2)** $P_v$ is additive on products and $P_v(c)=\lambda\log|c|_v$. A map at one point of operator norm at most one cannot increase it. Its direct sum rule is $\operatorname{soft}_{w_v}$, with $w_v=W(S)+\lambda/2$ at infinity and $w_v=W(S)$ elsewhere. Thus a direct sum of $q$ units has value $w_v\log q$. The exponential $e^{P_v}$ is continuous in the coefficients, and $P_v$ is plurisubharmonic at infinity. Moving a factor of dimension $q$ by distance $l$ increases either $H$ or $P_v$ by at most $l\log q$.

**(3)** For every nonzero tensor $T$ over $K$ the sum below converges and

$$ P_v(T)\le H(T)+\lambda\log F_v(T),\qquad \sum_v n_v\bigl(\mathbb E P_v(T)-H(T)\bigr)\ge0. $$

**(4)** Let $L$ be a $K$-linear operation. If the increase in $H$ under $L\otimes 1$ is bounded by $a$ uniformly over all inputs and auxiliary factors, then the increase in $P_v$ is bounded uniformly by $a+\lambda\log\|L\|_v$.

<!-- cite:tensor -->[Theorem A.1 · p. 6](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Adelic-comparison-for-tensors-and-Hodge-filtrations-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:notation -->[§A1 · pp. 5–7](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Adelic-comparison-for-tensors-and-Hodge-filtrations-December-11-2026/paper.pdf)<!-- /cite -->

### Theorem H.1 — <span id="theorem-h-1"></span>Simultaneous comparison of finite-level tests

Let $k\to\infty$ and put $r=\log k$. Take limits along the prescribed nonprincipal ultrafilter. Use the data and hypotheses of §§H1a–H1c.

**Variations.** Take an algebraic point $b=b_k$ of height $h_b$ on a fixed smooth quasi-projective base over a number field. In a fixed spread take finitely many polarized integral variations of weight zero on hyperbolic lines punctured at infinity and along disjoint finite sections. Fix the range of types, arithmetic $\mathbb Z_2$ local systems and Betti comparisons. Constant Tate blocks of type $(0,0)$ with standard lattices are allowed.

At a smooth finite auxiliary section of each varying block assume compatible arithmetic dyadic sections whose Betti realizations on both sides are reductions of integral Hodge vectors. Their geometric monodromy translates must span the rational fiber. Require integral Hodge covectors generating the dual in the same way, without requiring arithmetic realizations for them. On both sides $b$ stays in compact subsets of finitely many smooth charts carrying the local topological identifications and these data.

**Arcs and tests.** Add a polynomial $\sum_{j\ge1}u_jt^j$ to each fixed algebraic center section, with $|t|=e^{-S}$ and $k^{7/10}\le S\le Ck$. The center avoids all punctures or is a finite puncture with $u_1=1$. Require $\log^+|u_j|_v\le ja_v$ with common $a_v\ge0$ for all arcs, and $|u_j|\le C_0^j$ at the packet embeddings. Put $A=\sum_v n_va_v$.

Use a common band of $m=O(r)$ consecutive binary digits and put $N=2^m$. Take two real copies of each block lattice and the level-$N$ Puiseux fibers along the arcs. Extra free cold wires of fixed rank are allowed. A test $g$ is a $\mathbb Z/N\mathbb Z$-linear automorphism of the full module commuting with inertia and transported under embeddings. The number of tests is uniformly bounded. Use integral Betti markings with paths of bounded winding.

**Height.** At each $k$ give uniform probability to the complex embeddings of a common field of definition of the data and tests. Each packet $\mathrm{Ref},\mathrm{Comp}$ has mass at least $\delta=\delta_k>0$. Take all lifts under field extensions. Assume

$$ 1+\log k+h_b+A=o(\delta S). \qquad\text{(H1)} $$

Form $y$ by taking the canonical band restriction of the field of Theorem G.12 on each block and tensoring with the cold anchors on the extra wires. Use the signal units of §G10. For cap width $T$ and $n$ replicas divide squared distances from §B by $n(Tk)^2r/2$. Size is length relative to the cold anchor. At each $k$ one can choose an embedding in each packet and, on each side, thermal data as in §B10, a grid as in §G8 and a phase of $t$, such that (1) and (2) hold simultaneously for every test.

**(1)** The limits of $d(y,gy)^2$ agree on the two sides.

**(2)** Take jointly uniform dual labels $\ell$ on all wires on the reference side. Let $E$ read the digits at positions $\ge0$ on block wires alone and set $(gE)(\ell)=E(g^t\ell)$. In terms of Shannon entropy in nats, the common limit satisfies

$$ \lim d(y,gy)^2\ge 2\lim\frac{H(gE\mid E)}r. \qquad\text{(H2)} $$

**(3)** For every embedding in either packet and every admissible choice of thermal data, grid, band and phase, a block of $d_0$ real wires with $u_k$ upper digits per wire has size $\lim d_0u_k\log(2)/r$. Its limiting squared distances to both anchors equal those of the step heating just the upper digits.

<!-- cite:setup -->[§§H1a–H1c · pp. 180–182](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Adelic-comparison-for-tensors-and-Hodge-filtrations-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:transport -->[Theorem H.1 · p. 182](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Adelic-comparison-for-tensors-and-Hodge-filtrations-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:units -->[§G10 · p. 177](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Adelic-comparison-for-tensors-and-Hodge-filtrations-December-11-2026/paper.pdf)<!-- /cite -->

## References on the arrows

<!-- reference-guide -->
Unprefixed theorem, lemma, section and equation numbers refer to [Adelic comparison for tensors and Hodge filtrations](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Adelic-comparison-for-tensors-and-Hodge-filtrations-December-11-2026/paper.pdf). External inputs use the following keys.

- [OpenAI26a](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Arithmetic-tensor-geometry-December-11-2026/paper.pdf) OpenAI — *Arithmetic tensor geometry*: Rational modular plane, strict comparison, code cuts and exterior powers. 2026-12-09.
- [OpenAI26i](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Euclidean-geometry-in-the-asymptotic-spectrum-of-tensors-November-24-2026/paper.pdf) OpenAI — *Euclidean geometry in the asymptotic spectrum of tensors*: Spectral comparison and the mean width formula on a flat. 2026-11-24.
- [WZ25](https://staff.fnwi.uva.nl/j.zuiddam/papers/convexity.pdf) Avi Wigderson and Jeroen Zuiddam — *Asymptotic spectra: Theory, applications and extensions*: Duality for the asymptotic closure of a Strassen preorder. 2025-08-05.

Each citation gives the result and pages. When printed pagination differs from the PDF position, both are shown. GitHub previews do not automatically jump to the cited page.
<!-- /reference-guide -->

## 2. Proof of Theorem A.1 — A single law at each place

<!-- proof-target:1 -->Proof target：[Theorem A.1 · p. 6](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Adelic-comparison-for-tensors-and-Hodge-filtrations-December-11-2026/paper.pdf)<!-- /proof-target -->

**Proof route.** A height estimate for a minimal geometric functional gives the product inequality for tensor-dependent local maxima. The contribution of shared bits survives the passage to common laws. The [next section](#proof-2) refines the inequality for matrices.

![From the height obstruction to simultaneous selection of local functionals](diagrams/tensor.en.svg)

### 1. Fix a minimal evaluation on the plane

The comparison $X\preceq Y$ of §A2 constructs a power of $X$ from few direct copies of a power of $Y$, allowing one error highly divisible by two and another small at infinity. Maps act on bounded blocks without splitting a prescribed partition. On nonzero classes the integer order is unchanged, projections are available and finite sums of units give bounds. Strassen duality thus applies. Batching blocks of equal size absorbs the subexponential multiplicity it gives.

<!-- cite:preorder -->[&#91;WZ25, Definition 2.4, pp. 19–20&#93;](https://staff.fnwi.uva.nl/j.zuiddam/papers/convexity.pdf#page=19)<!-- /cite --> <!-- cite:dual -->[&#91;WZ25, Theorem 3.22, p. 38&#93;](https://staff.fnwi.uva.nl/j.zuiddam/papers/convexity.pdf#page=38)<!-- /cite --> <!-- cite:extend -->[Lemmas A.4–A.5 · pp. 10–12](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Adelic-comparison-for-tensors-and-Hodge-filtrations-December-11-2026/paper.pdf)<!-- /cite -->

Extend the rational modular plane to $K$. Upon scaling positions by $t$ and dividing values by $t$, convexity gives monotone decrease as $t\downarrow0$. The limit is homogeneous. Compactness gives a minimal $H$. Logarithms of spectral points give the product and restriction rules, and the shared-label width $W(S)$ fixes the direct sum scale.

<!-- cite:plane -->[&#91;OpenAI26a, Theorem 5.8, p. 16&#93;](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Arithmetic-tensor-geometry-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:width -->[&#91;OpenAI26a, Theorem 4.2, p. 10&#93;](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Arithmetic-tensor-geometry-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:extend -->[Lemmas A.4–A.5 · pp. 10–12](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Adelic-comparison-for-tensors-and-Hodge-filtrations-December-11-2026/paper.pdf)<!-- /cite -->

### 2. Obstruct simultaneous local decompositions

Fix a finite $\Sigma$ containing the infinite and dyadic places and those of nonintegrality of $T_0\ne0$. Fix $\delta>0$ and $\sum_{v\in\Sigma}n_va_v<0$. If the decomposition in the figure satisfies $\log F_v(E_v)\le ma_v$ throughout $\Sigma$, a common $\Sigma$-unit makes all the errors exponentially small. Place about $J^2$ copies on a square grid. Terms with few $Z_v$ factors have small norm. For the remaining terms the drop in $H$ allows simulation on the boundary from a smaller tensor $Y$.

To control the height cost of the maps, lift their entries to a finite extension. Approximate prescribed values at one lift of each infinite place and use mean-zero entries at other lifts to control the second moment. Combining the unnormalized trace with finite-place congruences would give $D\preceq Y$ for the boundary target $D$ if such decompositions persisted for arbitrarily large $m$. This contradicts $H(Y)<H(D)$.

<!-- cite:estimate -->[Lemma A.6 · p. 12](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Adelic-comparison-for-tensors-and-Hodge-filtrations-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:strict -->[&#91;OpenAI26a, Proposition 3.1, p. 8&#93;](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Arithmetic-tensor-geometry-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:trace -->[Corollary A.9 and §A6 · pp. 17–20](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Adelic-comparison-for-tensors-and-Hodge-filtrations-December-11-2026/paper.pdf)<!-- /cite -->

Put $c(T)=H(T)+\lambda\log F_v(T)$ and minimize $\operatorname{soft}_{W(S)+\lambda}(c(T_i))$ over ordinary sum decompositions, taking the infimum. The limit per copy $p_v(T)$ on powers can be approximated using subexponentially many terms. Applying $L$ to each term costs at most $a+\lambda\log\|L\|_v$. Differentiation of the sublinear function of mixed product exponents gives additive evaluations retaining this bound. Approaching the prescribed tensor ray realizes the maximum $p_v(T)$ in the limit.

<!-- cite:max -->[Lemma A.10 · pp. 21–22](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Adelic-comparison-for-tensors-and-Hodge-filtrations-December-11-2026/paper.pdf)<!-- /cite -->

### 3. Retain the contribution of shared bits

Collect the terms with $H/m<H(T)-2\delta$ in a short decomposition into $Z_v$. The remainder satisfies $\lambda\log F_v(E_v)/m\le p_v(T)-H(T)+2\delta+o(1)$. Hence a negative sum $\sum_v n_v(p_v(T)-H(T))$ would contradict Lemma A.6 for small $\delta$.

Join copies of shared bits by even parity checks. Counting copies crossing each cut bounds the code cut rank from below. Gaussian averaging then shows that $H$ is preserved. Averaging signs and bit flips halves the squared norm per interior check in expectation, giving $(\lambda/2)\log2$ per bit. Weight finitely many inequalities by nonnegative integers, maximize on the corresponding product and apply convex separation. Compactness gives laws satisfying all constraints. The local upper bounds on shared labels are then equalities throughout the support. Grouping words in powers of a direct sum by multiplicity and optimizing multinomial entropy gives the direct sum rule.

<!-- cite:cut -->[&#91;OpenAI26a, Theorem A.1, p. 92&#93;](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Arithmetic-tensor-geometry-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:bits -->[Lemma A.11 · pp. 23–24](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Adelic-comparison-for-tensors-and-Hodge-filtrations-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:select -->[§§A8–A9 · pp. 24–25](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Adelic-comparison-for-tensors-and-Hodge-filtrations-December-11-2026/paper.pdf)<!-- /cite -->

### 4. Pass to completions and impose stationarity

The ordinary sum bound yields continuity of the exponential and extension to $K_v$. Coordinate extraction gives finiteness off zero. Inheritance gives the scalar, contraction and movement rules. Compactness passes from finite configurations to the plane. Box averages over integer powers of finitely many translations give invariant laws in the limit. At infinity average powers of polynomial tensors over roots of unity and pass to the limit per copy for the disk maximum principle. Holomorphic scalar factors then give harmonic comparison.

<!-- cite:select -->[§§A8–A9 · pp. 24–25](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Adelic-comparison-for-tensors-and-Hodge-filtrations-December-11-2026/paper.pdf)<!-- /cite -->

## 3. Proof of Proposition A.12 — The dimension correction

<!-- proof-target:2 -->Proof target：[Proposition A.12 · p. 26](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Adelic-comparison-for-tensors-and-Hodge-filtrations-December-11-2026/paper.pdf)<!-- /proof-target -->

<!-- statement:proposition-a-12 -->

### Proposition A.12 — A bound for tensors with two designated sides

Under Theorem A.1 designate left and right legs of total dimension $d$ on each side of $T\ne0$, allowing other legs. Move them outward horizontally by $g>0$ to obtain $T'$. Put $m=H(T)+2g\log d-H(T')\ge0$ and $\Sigma_2=\{v:v\mid2\text{ or }v\mid\infty\}$. Then

$$ \begin{aligned} &\sum_{v\in\Sigma_2}n_v(\mathbb E P_v(T)-H(T))+\lambda\sum_{v\notin\Sigma_2}n_v\log F_v(T)\\ &\quad\ge\frac{\lambda}{2}\log d-2m-g\log_2 d\,\log\cosh\!\left(\frac{\lambda\log2}{g}\right). \end{aligned} $$

The last subtracted term is at most $(\log2)\lambda^2\log d/(2g)$.

<!-- cite:bridge -->[Proposition A.12 · p. 26](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Adelic-comparison-for-tensors-and-Hodge-filtrations-December-11-2026/paper.pdf)<!-- /cite -->

<!-- /statement -->

![The midpoint sign operation and the dyadic correction](diagrams/bridge.en.svg)

### 1. Exchange the positions of paired bits

For powers of two, pair left and right bits at distance $g$ among $M$ translated copies. Keep the pair $(a,b)$ and multiply by $(-1)^{c(a+b)}/2$ for a new midpoint index $c$. Guessing $a+b\bmod2$ with a shared bit and summing over $c$ recovers the transposed input. This gives the lower bound on $H(U)$ in the figure.

<!-- cite:bridge -->[Proposition A.12 · p. 26](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Adelic-comparison-for-tensors-and-Hodge-filtrations-December-11-2026/paper.pdf)<!-- /cite -->

### 2. Cancel the linear terms above two

At infinity apply (4) with operator norm $2^{-1/2}$. Above two the Smith forms of the two sign matrices each contribute a linear term $-(\lambda/2)\log2$, canceling the cost of $1/2$. Each set of places has weight one, so the loss $m$ occurs twice. Apply the product inequality to $U$, divide by $M$ and pass to the limit. For general dimensions padding each powered leg to the next power of two costs $O(1)$ in log dimension. Finally use $\log\cosh x\le x^2/2$.

<!-- cite:bridgeproof -->[§A10 · pp. 26–27](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Adelic-comparison-for-tensors-and-Hodge-filtrations-December-11-2026/paper.pdf)<!-- /cite -->

## 4. Proof of Theorem H.1 — Recovering displacements at two embeddings

<!-- proof-target:3 -->Proof target：[Theorem H.1 · p. 182](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Adelic-comparison-for-tensors-and-Hodge-filtrations-December-11-2026/paper.pdf)<!-- /proof-target -->

**Proof route.** Transport energy determines distances to both anchors. Auxiliary operators $U$ and explicit digit readings then suffice to measure the displacement. The comparison reduces to log volumes of matrix series to which the adelic estimates apply.

![From energy on the Hodge grid to simultaneous displacement limits and a lower bound](diagrams/transport.en.svg)

### 1. Measure two flags on a finite band

Section B varies the relative scale of two tensor presentations. The normalized log volumes determine a law whose second moment gives squared distance. In coordinates for two filtrations the two directions are orthogonal. Section G builds a grid from the two Hodge lines of an elliptic curve. The rank-two Lemma G.10 needed for finite detection is proved first on the level-four modular curve by the analytic argument of §§H2–H4. This avoids assuming the finite-band isometry of Corollary G.11 in its own proof.

<!-- cite:metric -->[Theorems B.7 and B.13 · pp. 33, 41](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Adelic-comparison-for-tensors-and-Hodge-filtrations-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:grid -->[Theorem G.9 · pp. 172–173](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Adelic-comparison-for-tensors-and-Hodge-filtrations-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:resolve -->[Lemma G.10 and Corollary G.11 · pp. 174–175](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Adelic-comparison-for-tensors-and-Hodge-filtrations-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:order -->[§H5 · pp. 196–197](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Adelic-comparison-for-tensors-and-Hodge-filtrations-December-11-2026/paper.pdf)<!-- /cite -->

Assign $W_{ij}$ to an orthonormal basis of each $V^{i,j}$. In the polarized connection $\nabla=D_H+\theta+\theta^*$, the term $\theta$ maps type $(i,j)$ to $(i-1,j+1)$. Averaging unitary phases removes cross terms between entries. The energy of each remaining pair is $o(r/k)$. The horizontal Schwarz estimate now gives the integrated bound in the figure.

<!-- cite:field -->[Theorem G.12 · pp. 176–177](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Adelic-comparison-for-tensors-and-Hodge-filtrations-December-11-2026/paper.pdf)<!-- /cite -->

### 2. Exhaust the band length at any embedding

Extend principal parts on a finite cover to meromorphic sections and read Taylor coefficients in another disk. With fixed bounds on auxiliary poles and exponential operator norm bounds, Theorem C.29 controls the log volume gain by energy per sheet. For replica number $n$, $B\to\infty$ and $\lambda=(nB)^{-1/2}$, choose the number $D$ of modes with $\lambda D\asymp\eta\sqrt r$. For the error coefficient $\epsilon'_k$ of (H6), the normalized loss in (H7) is $O(\epsilon'_k/\eta+\eta)$. It vanishes if $\eta\to0$ sufficiently slowly.

<!-- cite:mero -->[Theorem C.29 · p. 95](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Adelic-comparison-for-tensors-and-Hodge-filtrations-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:leak -->[Lemma H.9 · pp. 194–195](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Adelic-comparison-for-tensors-and-Hodge-filtrations-December-11-2026/paper.pdf)<!-- /cite -->

Transport the vectors and covectors from the auxiliary section back along paths. The spanning condition gives full-rank shears in both directions. For each of the cold and hot baselines the quadrilateral diagonal inequality gives $d(y,b_m)^2\ge d(x,b_e)^2$, where $x$ is the external step and $b_m,b_e$ are the main and external anchors. The right sides sum to the full band length, which bounds the sum on the left. Both inequalities are equalities, proving (3). Near a puncture compare the scalar distances to the anchors by harmonic extension. Logarithmic annulus width $O(k)$ and energy $o(kr)$ give squared error $o(k^2r)$. With $o(r)$ lower digits, comparability and equality of lengths identify the block with the hot anchor in macroscopic order.

<!-- cite:swap -->[Lemma H.6 and (H5) · pp. 189–191](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Adelic-comparison-for-tensors-and-Hodge-filtrations-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:angle -->[Proposition H.10 · pp. 197–199](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Adelic-comparison-for-tensors-and-Hodge-filtrations-December-11-2026/paper.pdf)<!-- /cite -->

### 3. Select a common volume target

Retain a fixed fraction of each packet and choose common algebraic vertices for the paths. Approximate the ideal shear by short paths at a fixed reference point $t=c$. Use the energy bound on the small circles on both sides. In the figure $R_0=Tk\sqrt{r/2}$ converts the replica-normalized distances of §H3 into signal units by division. The positive log norms of the Puiseux coefficients of $U(t)^{\pm1}$ are bounded by $b_v+a'_v(j+m)$ for $j\ge-m$, with $\sum n_v a'_v=O(1+h_b+\log k+A)$. The offsets $b_v$ at fixed $k$ disappear in the $B$ limit.

<!-- cite:loop -->[§H6a · p. 199](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Adelic-comparison-for-tensors-and-Hodge-filtrations-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:series -->[Proposition H.12 · p. 201](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Adelic-comparison-for-tensors-and-Hodge-filtrations-December-11-2026/paper.pdf)<!-- /cite -->

Maximize scored coefficients of a power of the matrix series at a slightly more distant position. Proposition A.12 with separation $g=\sqrt r$ recovers the dimension term from the Frobenius norm. The difference of maxima vanishes as the position tends to infinity. Extract a Fourier coefficient on a smaller circle and apply subharmonicity to return to the mean on the prescribed circle. After conditioning on a packet and converting to signal units the error is

$$ O\!\left(\frac1{\delta k}+\frac{1+h_b+\log k+A}{\delta S}\right)=o(1). $$

This uses (H1) and $S=O(k)$. Concentration in probability is uniform over dyadic $n$ after taking the upper limit in $B$. Sum the failure probabilities for finite lists and diagonalize. Fixing both embeddings and phases while retaining an unbounded set of successful $n$ allows one to construct the fields before choosing a sufficiently large $n$ for calibration.

<!-- cite:bridge -->[Proposition A.12 · p. 26](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Adelic-comparison-for-tensors-and-Hodge-filtrations-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:volume -->[Proposition H.16 · pp. 209–212](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Adelic-comparison-for-tensors-and-Hodge-filtrations-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:selecth -->[§H10 · pp. 212–215](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Adelic-comparison-for-tensors-and-Hodge-filtrations-December-11-2026/paper.pdf)<!-- /cite -->

### 4. Subtract the contribution of the external readings

Take the cold baseline and put $a=d(x,b_e)$. Harmonic measure carries the ideal reference shear bound to the small circle. Phase concentration and tail estimates give the same lower bound at both selected phases. By (3) the quadrilateral inequality becomes an equality. Use two external copies, extend the readings to amplitudes $H,J$ and apply $g$ to the main part on one side of the comparison. With $D=d(y,gy)$, two applications of (H5) give

$$ 0\le D_{H,J}-D^2\le\frac{D^2}{J-1}+\frac{J^2a^2+JD^2/(J-1)}{H-1}. $$

After the $k$ limit set $H=J^3$ and let $J\to\infty$. The common corrected quantity $D_{H,J}$ gives (1). The ideal integral shear has bounded nonzero off-diagonal determinant, hence bounded kernel size for that block at finite level. The resulting entropy loss is $O(1)$. Passing the rectangle lower bound of Proposition H.7 through the same limit gives (2).

<!-- cite:ideal -->[Proposition H.7 · pp. 191–192](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Adelic-comparison-for-tensors-and-Hodge-filtrations-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:annulus -->[Lemma H.14 · pp. 205–206](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Adelic-comparison-for-tensors-and-Hodge-filtrations-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:swap -->[Lemma H.6 and (H5) · pp. 189–191](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Adelic-comparison-for-tensors-and-Hodge-filtrations-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:limit -->[§H10c · pp. 214–215](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Adelic-comparison-for-tensors-and-Hodge-filtrations-December-11-2026/paper.pdf)<!-- /cite -->

## 5. Which papers supply which steps

| Source | Used at | Input and scope checked |
|---|---|---|
| <!-- cite:dual -->[&#91;WZ25, Theorem 3.22, p. 38&#93;](https://staff.fnwi.uva.nl/j.zuiddam/papers/convexity.pdf#page=38)<!-- /cite --> | <!-- cite:extend -->[Lemmas A.4–A.5 · pp. 10–12](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Adelic-comparison-for-tensors-and-Hodge-filtrations-December-11-2026/paper.pdf)<!-- /cite --> | Checked the preorder conditions on nonzero classes and the subexponential overhead of asymptotic comparison. |
| <!-- cite:plane -->[&#91;OpenAI26a, Theorem 5.8, p. 16&#93;](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Arithmetic-tensor-geometry-December-11-2026/paper.pdf)<!-- /cite --> | <!-- cite:extend -->[Lemmas A.4–A.5 · pp. 10–12](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Adelic-comparison-for-tensors-and-Hodge-filtrations-December-11-2026/paper.pdf)<!-- /cite --> | Checked the rational modular plane in dimension two. The manuscript handles the block condition over $K$. |
| <!-- cite:estrict -->[&#91;OpenAI26i, Lemma 2.2, p. 9&#93;](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Euclidean-geometry-in-the-asymptotic-spectrum-of-tensors-November-24-2026/paper.pdf)<!-- /cite --> <!-- cite:ewidth -->[&#91;OpenAI26i, Theorem 5.3, p. 25&#93;](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Euclidean-geometry-in-the-asymptotic-spectrum-of-tensors-November-24-2026/paper.pdf)<!-- /cite --> <!-- cite:cat -->[&#91;OpenAI26a, Theorem 3.4, p. 9&#93;](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Arithmetic-tensor-geometry-December-11-2026/paper.pdf)<!-- /cite --> | <!-- cite:early -->[§A2 · p. 8](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Adelic-comparison-for-tensors-and-Hodge-filtrations-December-11-2026/paper.pdf)<!-- /cite --> | Checked strict comparison at all spectral points, width on the plane and curvature of the complete geodesic extension. |
| <!-- cite:strict -->[&#91;OpenAI26a, Proposition 3.1, p. 8&#93;](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Arithmetic-tensor-geometry-December-11-2026/paper.pdf)<!-- /cite --> | <!-- cite:trace -->[Corollary A.9 and §A6 · pp. 17–20](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Adelic-comparison-for-tensors-and-Hodge-filtrations-December-11-2026/paper.pdf)<!-- /cite --> | Checked the bounded number of summands for all powers of a product strictly smaller at every boundary evaluation. |
| <!-- cite:cut -->[&#91;OpenAI26a, Theorem A.1, p. 92&#93;](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Arithmetic-tensor-geometry-December-11-2026/paper.pdf)<!-- /cite --> | <!-- cite:bits -->[Lemma A.11 · pp. 23–24](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Adelic-comparison-for-tensors-and-Hodge-filtrations-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:mask -->[Lemma B.15 · p. 46](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Adelic-comparison-for-tensors-and-Hodge-filtrations-December-11-2026/paper.pdf)<!-- /cite --> | Checked the cut rank and log-base conversion for additive codes on a whole plane. |
| <!-- cite:exterior -->[&#91;OpenAI26a, Theorem B.1, p. 97&#93;](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Arithmetic-tensor-geometry-December-11-2026/paper.pdf)<!-- /cite --> | <!-- cite:wire -->[§B7 · pp. 42–43](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Adelic-comparison-for-tensors-and-Hodge-filtrations-December-11-2026/paper.pdf)<!-- /cite --> | Checked the exterior power estimate for spanning columns, including the finite-length error. |

## 6. Return to the sources

<!-- reading-list -->
- [Lemma A.6 · p. 12](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Adelic-comparison-for-tensors-and-Hodge-filtrations-December-11-2026/paper.pdf) — Identify the height obstruction to simultaneous local decompositions.
- [Lemma A.11 · pp. 23–24](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Adelic-comparison-for-tensors-and-Hodge-filtrations-December-11-2026/paper.pdf) — Compare cut ranks with the second moment under sign changes.
- [§A10 · pp. 26–27](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Adelic-comparison-for-tensors-and-Hodge-filtrations-December-11-2026/paper.pdf) — Track the different normalizations at infinity and above two.
- [§§H1a–H1c · pp. 180–182](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Adelic-comparison-for-tensors-and-Hodge-filtrations-December-11-2026/paper.pdf) — Check the generators, arcs, tests and packet masses.
- [Proposition H.10 · pp. 197–199](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Adelic-comparison-for-tensors-and-Hodge-filtrations-December-11-2026/paper.pdf) — See why the two anchor bounds must both be equalities.
- [§H10 · pp. 212–215](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Adelic-comparison-for-tensors-and-Hodge-filtrations-December-11-2026/paper.pdf) — Use Table 1 to follow the order of replica and phase choices.
<!-- /reading-list -->

We checked both main statements and Proposition A.12, the passage from height estimates to selection in §A, and the order of application and simultaneous choices in §§G–H. We did not independently verify all estimates in §§A4–A6, the metric and analytic constructions in §§B–G, the radius proof in §H7 or all external applications and proofs. The [official Lean scope](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/lean/docs/382.md) excludes the general tensor bounds and adelic comparison of Hodge filtrations from the Comparator statements.

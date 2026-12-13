# Schanuel’s conjecture

**Exponential differentials and the subgroup obtained from paths**

The manuscript measures the failure of field differentials to satisfy the chain rule for the exponential. For a minimal tuple with deficient differential rank, a certain tangent image admits no nonzero rational translation. Monodromy of paths and estimates for jets produce a subgroup, and a residue then gives such a translation.

## 1. Main results

### Theorem 1.1 — Complex Schanuel conjecture

For every $z=(z_1,\ldots,z_m)\in\mathbb C^m$, let $\mathrm{rk}_{\mathbb Q}z$ denote the dimension of the rational span of its entries. Then

$$
\operatorname{trdeg}_{\mathbb Q}\mathbb Q(z_1,\ldots,z_m,e^{z_1},\ldots,e^{z_m})\ge\mathrm{rk}_{\mathbb Q}z.
$$

<!-- cite:main -->[Theorem 1.1 · p. 1](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Schanuels-conjecture-December-11-2026/paper.pdf)<!-- /cite -->

### Corollary 1.2 — Five constants

The numbers $e,\pi,\log\pi,e^\pi,\pi^e$ are algebraically independent over $\mathbb Q$. Here $\log\pi$ is real and $\pi^e=\exp(e\log\pi)$.

<!-- cite:five -->[Corollary 1.2 · p. 2](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Schanuels-conjecture-December-11-2026/paper.pdf)<!-- /cite -->

### Corollary 1.3 — Logarithms and four exponentials

Rationally independent logarithms of nonzero algebraic numbers are algebraically independent. In particular, $\pi$ and the real logarithms of all primes are algebraically independent.

Let $x_1,x_2$ and $y_1,y_2$ be two pairs of complex numbers. If each pair is linearly independent over $\mathbb Q$, at least one $e^{x_i y_j}$ is transcendental. If each pair is linearly independent over $\overline{\mathbb Q}$, at least one $x_i y_j$ lies outside the $\overline{\mathbb Q}$-span of $1$ and all logarithms of nonzero algebraic numbers.

<!-- cite:four -->[Corollary 1.3 · p. 3](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Schanuels-conjecture-December-11-2026/paper.pdf)<!-- /cite -->

### Corollary 1.4 — The real exponential field

The first-order theory of $(\mathbb R,<,+,\cdot,\exp)$ is decidable. It is axiomatized by the ordered field axioms, definable completeness, $\exp'=\exp$ and $\exp(0)=1$. Definable completeness means that every nonempty set bounded above and definable with parameters has a supremum.

<!-- cite:real -->[Corollary 1.4 · pp. 3–4](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Schanuels-conjecture-December-11-2026/paper.pdf)<!-- /cite -->

### Theorem 1.5 — Differential independence

For the universal differential $d$, put $w(z)=dz-d(e^z)/e^z\in\Omega^1_{\mathbb C/\mathbb Q}$. For every finite complex tuple,

$$
\dim_{\mathbb C}\langle w(z_1),\ldots,w(z_m)\rangle=\mathrm{rk}_{\mathbb Q}z.
$$

Equivalently, for every additive map $f\colon\mathbb C\to\mathbb C$ there is a field derivation $\delta\colon\mathbb C\to\mathbb C$ satisfying $\delta z-\delta(e^z)/e^z=f(z)$ for all $z$.

<!-- cite:diff -->[Theorem 1.5 · p. 4](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Schanuels-conjecture-December-11-2026/paper.pdf)<!-- /cite -->

## References on the arrows

<!-- reference-guide -->
Unprefixed theorem, lemma, section and equation numbers refer to [Schanuel’s conjecture](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Schanuels-conjecture-December-11-2026/paper.pdf). External inputs use the following keys.

- [OpenAI26c](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Monodromy-and-algebraic-relations-among-periods-December-11-2026/paper.pdf) OpenAI — *Monodromy and algebraic relations among periods*: Fixed line test, approximation, orbit index and mean order bound. 2026-12-09.
- [AGV73](https://www.cmls.polytechnique.fr/perso/laszlo/sga4/SGA4-3/sga43.pdf) M. Artin, A. Grothendieck, J.-L. Verdier (eds.) — *Théorie des topos et cohomologie étale des schémas (SGA 4)*: Comparison with finite coefficients. Exposé XVI, M. Artin, electronic reset, header pagination.
- [Del71](https://www.numdam.org/item/PMIHES_1971__40__5_0.pdf) Pierre Deligne — *Théorie de Hodge II*: Strictness for mixed Hodge structures and the logarithmic complex. Publ. Math. IHÉS 40 (1971), 5–57.
- [Del74](https://www.numdam.org/item/PMIHES_1974__44__5_0.pdf) Pierre Deligne — *Théorie de Hodge III*: Mixed Hodge structures on relative cohomology. Publ. Math. IHÉS 44 (1974), 5–77.
- [BG26](https://arxiv.org/pdf/2603.08365v3) Alessandro Berarducci, Francesco Gallinaro — *On the elementary theory of the real exponential field*: Completeness under the real Schanuel conjecture. arXiv:2603.08365v3 (2026-09-25).

Each citation gives the result and pages. When printed pagination differs from the PDF position, both are shown. GitHub previews do not automatically jump to the cited page.
<!-- /reference-guide -->

## 2. Proof of Theorem 1.1 — Reduction to differential rank

<!-- proof-target:1 -->Proof target：[Theorem 1.1 · p. 1](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Schanuels-conjecture-December-11-2026/paper.pdf)<!-- /proof-target -->

**Proof route.** The product rule makes $w$ additive. For [Theorem 1.5](#proof-2) the fixed line test excludes a minimal counterexample with algebraic endpoints. With a transcendental endpoint, [Proposition 2.1](#proof-3) and a residue give the contradiction. The resulting rank is compared with transcendence degree.

![Two types of endpoints give the same rank bound](diagrams/rank.en.svg)

### 1. Compare with a transcendence basis

Put $K=\mathbb Q(z,e^z)$. Every $w(z_j)$ belongs to the complex span of $dK$. In characteristic zero the differentials of a transcendence basis of $K$ span this space. Extending the basis to one of $\mathbb C$ gives independence. Thus the dimension in Theorem 1.5 is at most $\operatorname{trdeg}_{\mathbb Q}K$.

On the algebraic locus of $(z,e^z)$ over $\overline{\mathbb Q}$ the local equations $Z_j-z_j-\log(Y_j/e^{z_j})=0$ of the exponential graph have the same differential rank at the point. Each integral relation $uz=0$ gives $uZ=0,\ Y^u=1$, so the corresponding sum of local logarithms vanishing at the center vanishes identically. Remove the redundant equations and apply the implicit function theorem. The intersection is smooth of dimension $\operatorname{trdeg}_{\mathbb Q}K-\mathrm{rk}_{\mathbb Q}z$. Equality in the bound is equivalent to isolation of the intersection point.

<!-- cite:diff -->[Theorem 1.5 · p. 4](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Schanuels-conjecture-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:eq -->[§1.1 · pp. 4–5](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Schanuels-conjecture-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:concl -->[§7 · pp. 20–21](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Schanuels-conjecture-December-11-2026/paper.pdf)<!-- /cite -->

## 3. Proof of Theorem 1.5 — Minimality versus residues

<!-- proof-target:2 -->Proof target：[Theorem 1.5 · p. 4](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Schanuels-conjecture-December-11-2026/paper.pdf)<!-- /proof-target -->

Put $\theta=2\pi i$. Choose the least $s$ for which $\theta,z_1,\ldots,z_s$ are rationally independent but $d\theta,w(z_1),\ldots,w(z_s)$ are dependent. Since $w(\theta)=d\theta$, adjoining $\theta$ cannot decrease the rank deficit. Write $y=e^z$.

![Exclude algebraic endpoints and construct an integral translation](diagrams/residue.en.svg)

### 1. Translates of evaluation span for algebraic endpoints

Give $M=\mathbb G_m\ltimes\mathbb G_a^s$ the law $(a,b)(a',b')=(aa',b+ab')$. In the loop and path basis of $V_i=H_1(\mathbb G_m,\{1,y_i\};\mathbb Q)$ the comparison matrix has rows $(\theta,\ell_i)$ and $(0,1)$, where $\ell_i$ is the marked logarithm. Moving a lifted endpoint on the power cover of degree $2^j$ measures the added loop coefficient modulo $2^j$. Put $r_\lambda=\lambda\ell/\theta$ for a torsion monomial $y^\lambda$. The arithmetic closure is

$$
H=\{(a,b)\in M:\lambda b=r_\lambda(a-1)\text{ whenever }y^\lambda\text{ is torsion},\ \lambda\in\mathbb Z^s\}.
$$

Indeed a row killing translations on the cyclotomic kernel gives a cocycle through the cyclotomic character. Correcting by roots of unity places a monomial root in the ground field at every depth. Divisibility in a finitely generated group obtained from divisors and $S$-units puts the row in the dyadic span of these $\lambda$.

For algebraic endpoints take $\ell=z$. Rational independence gives $H=M$ after every finite extension. On polynomials $A_d$ of degree at most $d$, use $\rho(g)P(u)=P(g^{-1}u)$. This system uses relative homology, a separate Tate line, duals, the kernel imposing equality of boundaries and symmetric powers. The translates of evaluation $e_0$ at the identity span the dual by density. The fixed line test forces any polynomial with algebraic coefficients satisfying $e_0\rho(c)^{-1}P=P(\theta,z)=0$ to vanish identically. Since $dy_i=0$, differential dependence is impossible.

<!-- cite:path -->[§§3.1–3.2 · pp. 8–9](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Schanuels-conjecture-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:artin -->[&#91;AGV73, XVI, Corollary 1.6, Theorem 4.1(ii), print pp. 138, 149 / PDF pp. 145, 156&#93;](https://www.cmls.polytechnique.fr/perso/laszlo/sga4/SGA4-3/sga43.pdf#page=145)<!-- /cite --> <!-- cite:kummer -->[Lemma 3.1 · pp. 10–11](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Schanuels-conjecture-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:presentation -->[§3.3 · p. 11](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Schanuels-conjecture-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:system -->[&#91;OpenAI26c, §8.1, pp. 42–43&#93;](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Monodromy-and-algebraic-relations-among-periods-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:line -->[&#91;OpenAI26c, Corollary 7.2, p. 40&#93;](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Monodromy-and-algebraic-relations-among-periods-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:alg -->[Proposition 3.2 · pp. 11–12](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Schanuels-conjecture-December-11-2026/paper.pdf)<!-- /cite -->

### 2. Exclude rational translations

We may now assume $y_1$ transcendental. Use coordinates $(t,z,y)$ on a smooth affine open $W$ of the locus of $x=(\theta,z,y)$ over $\overline{\mathbb Q}$, with $t,y_i,y_i-1$ invertible. Choose logarithms agreeing with $z$ at $x$. Holding $\theta$ constant, put

$$
\Phi=\left(\frac t\theta,\frac{z-\log y}{\theta}\right),\qquad
\omega=\Phi^{-1}d\Phi=\left(\frac{dt}t,\frac{dz-dy/y}t\right).
$$

Tangent vectors extend to field derivations, so $A_x=\omega_x(T_xW)$ is proper. For $0\ne m\in\mathbb Q^s$ take a matrix $L$ of $s-1$ independent integral rows killing $m$. By minimality for $\theta,Lz$, projection modulo $\mathbb C(0,m)$ is surjective on $A_x$. Hence $(0,m)$ cannot lie in $A_x$.

<!-- cite:min -->[§2 · pp. 6–7](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Schanuels-conjecture-December-11-2026/paper.pdf)<!-- /cite -->

### 3. Differentiate on the full tangent space of the graph closure

Take the local inverse image $B$ of the subgroup $H$ in Proposition 2.1 and the Zariski closure $G\subset W_{\mathbb C}\times H$ of the graph over $B$. For $u=(a,b)\in H$, put $F=(z-\log y)/\theta-b$. On the graph $F=0$, while $dF$ is a rational differential on $G$. Near a graph point of maximal rank, the images of the full tangent spaces at graph points are all the tangent space at zero to the same local image. Density of every open graph piece makes this image a fixed space $D$ on the maximal-rank open set.

Since $y_1$ varies on $B$, a normal projective model has a prime divisor $E$ with $\operatorname{ord}_E y_1\ne0$. Exact differentials have zero residues, so $\operatorname{Res}_E(-\theta\,dF)=(\operatorname{ord}_E y_i)_i=m$. The annihilator of $D$ kills the residue as well, giving $m\in D$. On the graph $\operatorname{Lie}H\subset A_p=\omega_p(T_pW)$ and

$$
(0,dF)=\operatorname{Ad}(u)(\omega-u^{-1}du),\qquad
\operatorname{Ad}(u)(0,m)=(0,am).
$$

Thus $(0,m)\in A_p$. Taking $p\to x$ at constant rank gives the contradiction.

<!-- cite:sub -->[Proposition 2.1 · p. 7](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Schanuels-conjecture-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:res -->[§2, residues · pp. 7–8](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Schanuels-conjecture-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:concl -->[§7 · pp. 20–21](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Schanuels-conjecture-December-11-2026/paper.pdf)<!-- /cite -->

### 4. Realize additive maps

For a rational basis of $\mathbb C$ the vectors $w(b)$ are complex linearly independent. Extend $w(b)\mapsto f(b)$ to a linear functional on the differentials and compose with $d$. Conversely arbitrary values on any finite rationally independent tuple extend to an additive map, ruling out any nontrivial complex linear relation among the corresponding differentials.

<!-- cite:diff -->[Theorem 1.5 · p. 4](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Schanuels-conjecture-December-11-2026/paper.pdf)<!-- /cite -->

## 4. Proof of Proposition 2.1 — Jet dimensions and mean orders

<!-- proof-target:3 -->Proof target：[Proposition 2.1 · p. 7](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Schanuels-conjecture-December-11-2026/paper.pdf)<!-- /proof-target -->

<!-- statement:proposition-2-1 -->

### Proposition 2.1 — A subgroup in the local image

Assume $\theta=2\pi i,z_1,\ldots,z_s$ are rationally independent, $y=e^z$ and $y_1$ is transcendental. For $W,x,\Phi,\omega$ as above, there are an algebraic subgroup $H\subset M_{\mathbb C}$ and $v\in T_xW$ with $(H,1)\subset\Phi(W,x)$, $\omega_x(v)\in\operatorname{Lie}H$ and $dy_1(v)\ne0$.

<!-- cite:sub -->[Proposition 2.1 · p. 7](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Schanuels-conjecture-December-11-2026/paper.pdf)<!-- /cite -->

<!-- /statement -->

![The two inclusions and transfer of existence to the original point](diagrams/jets.en.svg)

### 1. Turn approximation into identities on a sheet

Use common logarithms on the fine sheet $S$ with coordinate $y_1$ and the coarse sheet. Fix a common spread for degrees $1$ and $d$. Applying the orbit estimate to $e_0$ in $A_d^\vee$ gives a basis of height $k^{o(1)}$ for the annihilator $I_d=\{P\in A_d:P|_H=0\}$. In particular, for each basis equation of $I_1$,

$$
\lambda z-r_\lambda t=\lambda(z-\log y)+r_\lambda(\theta-t)
$$

is $o(e^{-Ck})$ on $S$ for every fixed $C>0$. A nonzero value on the left would have modulus at least $e^{-k^\gamma}$ with $\gamma<1$, so it vanishes identically. Hence $\Phi(S)\subset H$. The coarse sheet controls heights when the orbit estimate increases the scale.

<!-- cite:gap -->[&#91;OpenAI26c, Lemmas 4.1–4.2, pp. 22–24&#93;](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Monodromy-and-algebraic-relations-among-periods-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:index -->[&#91;OpenAI26c, Theorem 6.1, pp. 34–35&#93;](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Monodromy-and-algebraic-relations-among-periods-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:return -->[§4.1 · pp. 12–13](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Schanuels-conjecture-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:plane -->[§4.2 · p. 14](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Schanuels-conjecture-December-11-2026/paper.pdf)<!-- /cite -->

### 2. Measure intersection jets on a fixed system

The quotient $Q_d=A_d/I_d$ has dimension $q=\binom{d+h}{h}$. Since $H$ varies, first add one auxiliary component for each monomial $T$ of degree below $n$ in étale coordinates on $W$. In the frame for $\sigma=(t,z)$ impose

$$
P\circ\Phi_p+\sum_T T(P_T\circ\Phi_p)\in\mathfrak m_p^j.
$$

Covariant differentiation lowers the order by at most one, and constant $P_T$ give every jet. This yields a fixed transverse flag. Now impose $P_T\in I_d$ and reduce the first component modulo $I_d$. Replace analytic multipliers of the linear equations of $H$ by Taylor polynomials. Pulling back by a local section over $Y_p$ gives the converse. Thus $(F'_p)^j$ is the kernel of restriction to intersection jets of order below $j$.

If $(H,1)\not\subset Y_p$, some nonzero restricted equation of $Y_p$ on $H$ has uniformly bounded order, since the ascending chain of ideals generated by the coefficients stabilizes. The dimension of surviving jets is at most $C_1 j^{h-1}$. Summing codimensions for $1\le j\le Ld$ gives the lower bound in the diagram.

<!-- cite:contact -->[Lemma 5.1 · p. 15](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Schanuels-conjecture-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:jet -->[Lemma 5.2, (5.1) · pp. 16–17](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Schanuels-conjecture-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:concl -->[§7 · pp. 20–21](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Schanuels-conjecture-December-11-2026/paper.pdf)<!-- /cite -->

### 3. Check the arithmetic hypotheses

After comparison each linear equation becomes $\theta^{-1}(\lambda b-r_\lambda a)$ and spans a line of type $(1,1)$. Products with $A_{d-1}$ generate $I_d$, so the chain including the auxiliary components consists of sub-mixed Hodge structures. The absolute weights and Hodge indices are bounded by $2d$. Replace $\rho(c)^{-1}F$ by $\rho(\sigma)^{-1}F$ before intersecting with the chain. Since $c(x)=\sigma(x)$, the error is $o(e^{-Ck})$. The same lower bound on nonzero minors gives constant step dimensions throughout the sheet and bounds adapted frames and inverses by $\exp(O(k^\gamma))$. Choose $\beta_->\max\{\gamma,7/10,(1+\alpha)/2\}$.

The row $e_0$ kills $(F'_p)^1$ and its translates have index $k^{o(1)}$. Mark the rank $r_0$ lattice to $m=\lfloor\epsilon\log_2 k\rfloor$ digits. For $0<\epsilon r_0^2<\alpha-\alpha_0$ the height and least mass satisfy $(1+h_{\rm pt}+\log k)/\delta\le k^\alpha$. This allows simultaneous comparison of the rows returning to $e_0$ at conjugate points. For fixed $d,n$ the mean takes only finitely many values. Thus the limiting bound at selected points gives on every sufficiently late sheet

$$
h(F'_p)/q\le(3-\eta_0)d/\eta_0
$$

with $\eta_0$ independent of $d,n$.

<!-- cite:plane -->[§4.2 · p. 14](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Schanuels-conjecture-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:strict -->[&#91;Del71, Theorem 2.3.5(ii)–(iii), print p. 30 / PDF p. 27&#93;](https://www.numdam.org/item/PMIHES_1971__40__5_0.pdf#page=27)<!-- /cite --> <!-- cite:split -->[&#91;Del71, Lemmas 1.2.8, 1.2.11, print pp. 11, 13 / PDF pp. 8, 10&#93;](https://www.numdam.org/item/PMIHES_1971__40__5_0.pdf#page=8)<!-- /cite --> <!-- cite:hyp -->[§6.1 · pp. 17–18](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Schanuels-conjecture-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:flags -->[&#91;OpenAI26c, Theorems 5.2, 5.5, pp. 30, 33–34&#93;](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Monodromy-and-algebraic-relations-among-periods-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:mean -->[&#91;OpenAI26c, Proposition 7.1, pp. 38–40&#93;](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Monodromy-and-algebraic-relations-among-periods-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:apply -->[§6.2 · pp. 18–20](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Schanuels-conjecture-December-11-2026/paper.pdf)<!-- /cite -->

### 4. Transfer existence to the original point

Fix $L>(3-\eta_0)/\eta_0$, then choose $d$ so the lower bound exceeds the upper bound for all $1\le h\le s+1$, and finally take $k$ large. Thus $(H,1)\subset Y_p$. Since $y_1$ is a coordinate on $S$, the first inclusion also supplies the desired tangent. Finitely many Taylor coefficients test containment, making existence of the group and vector constructible over $\overline{\mathbb Q}$. Convergence to the generic point $x$ gives density, so this set contains a nonempty open set and hence $x$.

<!-- cite:contact -->[Lemma 5.1 · p. 15](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Schanuels-conjecture-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:concl -->[§7 · pp. 20–21](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Schanuels-conjecture-December-11-2026/paper.pdf)<!-- /cite -->

## 5. Proof of Corollary 1.2 — Enlarge the tuple of arguments

<!-- proof-target:4 -->Proof target：[Corollary 1.2 · p. 2](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Schanuels-conjecture-December-11-2026/paper.pdf)<!-- /proof-target -->

![Apply the bound to two, three and five arguments](diagrams/five.en.svg)

### 1. Obtain full rational rank at each step

The first pair gives algebraic independence of $e,\pi$. A rational value $\log\pi=a/b$ would imply $\pi^b=e^a$. Thus $1,i\pi,\log\pi$ are rationally independent, and Theorem 1.1 gives algebraic independence of $e,\pi,\log\pi$. The real entries of the last tuple are distinct monomials, so the imaginary part brings the rational rank to $5$. After adjoining $i$, the arguments and exponentials generate the same field as the five constants and $i$. Since $i$ is algebraic the five constants have transcendence degree $5$.

<!-- cite:main -->[Theorem 1.1 · p. 1](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Schanuels-conjecture-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:five -->[Corollary 1.2 · p. 2](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Schanuels-conjecture-December-11-2026/paper.pdf)<!-- /cite -->

## 6. Proof of Corollary 1.3 — A rank-one matrix and prime linear polynomials

<!-- proof-target:5 -->Proof target：[Corollary 1.3 · p. 3](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Schanuels-conjecture-December-11-2026/paper.pdf)<!-- /proof-target -->

![From independent logarithms to both four exponentials statements](diagrams/four.en.svg)

### 1. Remove algebraic exponentials

For algebraic $e^{u_i}$ the lower bound of Theorem 1.1 applies to the transcendence degree of the $u_i$ alone. Any finite list of real logarithms of distinct primes together with $i\pi$ is rationally independent by imaginary parts and unique factorization. Dividing the first entry by $i$ preserves algebraic independence.

<!-- cite:main -->[Theorem 1.1 · p. 1](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Schanuels-conjecture-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:four -->[Corollary 1.3 · p. 3](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Schanuels-conjecture-December-11-2026/paper.pdf)<!-- /cite -->

### 2. Distinguish the coefficient fields

Take $K=\mathbb Q$ when all four exponentials are assumed algebraic and $K=\overline{\mathbb Q}$ when all products are assumed to belong to the indicated span. Express the products as affine forms over $K$ on a rational basis of the logarithms involved. Algebraic independence gives the polynomial identity in the diagram. If every entry is constant, take a ratio. Otherwise arrange that $L_{11}$ is nonconstant. Then $L_{12}$ or $L_{21}$ is its constant multiple, contradicting independence of the corresponding pair.

<!-- cite:four -->[Corollary 1.3 · p. 3](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Schanuels-conjecture-December-11-2026/paper.pdf)<!-- /cite -->

## 7. Proof of Corollary 1.4 — From completeness to a decision procedure

<!-- proof-target:6 -->Proof target：[Corollary 1.4 · pp. 3–4](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Schanuels-conjecture-December-11-2026/paper.pdf)<!-- /proof-target -->

![Restriction to real tuples and proof search](diagrams/real.en.svg)

### 1. Enumerate definable completeness

Restricting Theorem 1.1 to real tuples supplies the hypothesis of the completeness theorem. Since the real exponential field is a model, completeness gives its first-order theory. Express differentiation by an $\epsilon$–$\delta$ formula. For each formula enumerate the supremum axiom with universal quantifiers on the parameters. One can then search simultaneously for proofs of any sentence and its negation. Completeness and consistency ensure that exactly one search succeeds.

<!-- cite:main -->[Theorem 1.1 · p. 1](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Schanuels-conjecture-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:ax -->[&#91;BG26, Definition 4.5, p. 7&#93;](https://arxiv.org/pdf/2603.08365v3#page=7)<!-- /cite --> <!-- cite:complete -->[&#91;BG26, Theorem 14.4, p. 31&#93;](https://arxiv.org/pdf/2603.08365v3#page=31)<!-- /cite --> <!-- cite:real -->[Corollary 1.4 · pp. 3–4](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Schanuels-conjecture-December-11-2026/paper.pdf)<!-- /cite -->

## 8. Which papers supply which steps

| Source and result | Used at | Role and hypotheses | Checking scope |
|---|---|---|---|
| <!-- cite:artin -->[&#91;AGV73, XVI, Corollary 1.6, Theorem 4.1(ii), print pp. 138, 149 / PDF pp. 145, 156&#93;](https://www.cmls.polytechnique.fr/perso/laszlo/sga4/SGA4-3/sga43.pdf#page=145)<!-- /cite --> <!-- cite:log -->[&#91;Del71, (3.2.2), (3.2.5), print p. 35 / PDF p. 32&#93;](https://www.numdam.org/item/PMIHES_1971__40__5_0.pdf#page=32)<!-- /cite --> <!-- cite:relative -->[&#91;Del74, (6.3.2)–(6.3.3), (8.3.8)–(8.3.9), print pp. 21, 43 / PDF pp. 18, 40&#93;](https://www.numdam.org/item/PMIHES_1974__44__5_0.pdf#page=18)<!-- /cite --> | <!-- cite:path -->[§§3.1–3.2 · pp. 8–9](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Schanuels-conjecture-December-11-2026/paper.pdf)<!-- /cite --> [§3 · 1](#proof-2-step-1) | Compare finite coefficients on the curve and endpoints in characteristic zero and use relative logarithmic forms. | Statement and use |
| <!-- cite:system -->[&#91;OpenAI26c, §8.1, pp. 42–43&#93;](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Monodromy-and-algebraic-relations-among-periods-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:line -->[&#91;OpenAI26c, Corollary 7.2, p. 40&#93;](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Monodromy-and-algebraic-relations-among-periods-December-11-2026/paper.pdf)<!-- /cite --> | <!-- cite:alg -->[Proposition 3.2 · pp. 11–12](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Schanuels-conjecture-December-11-2026/paper.pdf)<!-- /cite --> [§3 · 1](#proof-2-step-1) | Evaluate on translates dense in the full affine group after every finite extension. | Statement and use |
| <!-- cite:gap -->[&#91;OpenAI26c, Lemmas 4.1–4.2, pp. 22–24&#93;](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Monodromy-and-algebraic-relations-among-periods-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:index -->[&#91;OpenAI26c, Theorem 6.1, pp. 34–35&#93;](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Monodromy-and-algebraic-relations-among-periods-December-11-2026/paper.pdf)<!-- /cite --> | <!-- cite:return -->[§4.1 · pp. 12–13](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Schanuels-conjecture-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:plane -->[§4.2 · p. 14](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Schanuels-conjecture-December-11-2026/paper.pdf)<!-- /cite --> [§4 · 1](#proof-3-step-1) | Control equation heights and the orbit index in one marking. | Statement and use |
| <!-- cite:strict -->[&#91;Del71, Theorem 2.3.5(ii)–(iii), print p. 30 / PDF p. 27&#93;](https://www.numdam.org/item/PMIHES_1971__40__5_0.pdf#page=27)<!-- /cite --> <!-- cite:split -->[&#91;Del71, Lemmas 1.2.8, 1.2.11, print pp. 11, 13 / PDF pp. 8, 10&#93;](https://www.numdam.org/item/PMIHES_1971__40__5_0.pdf#page=8)<!-- /cite --> | <!-- cite:apply -->[§6.2 · pp. 18–20](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Schanuels-conjecture-December-11-2026/paper.pdf)<!-- /cite --> [§4 · 3](#proof-3-step-3) | Adapt frames to the chain of sub-mixed Hodge structures. | Statement and use |
| <!-- cite:flags -->[&#91;OpenAI26c, Theorems 5.2, 5.5, pp. 30, 33–34&#93;](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Monodromy-and-algebraic-relations-among-periods-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:mean -->[&#91;OpenAI26c, Proposition 7.1, pp. 38–40&#93;](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Monodromy-and-algebraic-relations-among-periods-December-11-2026/paper.pdf)<!-- /cite --> | <!-- cite:hyp -->[§6.1 · pp. 17–18](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Schanuels-conjecture-December-11-2026/paper.pdf)<!-- /cite --> <!-- cite:apply -->[§6.2 · pp. 18–20](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Schanuels-conjecture-December-11-2026/paper.pdf)<!-- /cite --> [§4 · 3](#proof-3-step-3) | Use constant step dimensions and the bound $2d$. | Statement and use |
| <!-- cite:ax -->[&#91;BG26, Definition 4.5, p. 7&#93;](https://arxiv.org/pdf/2603.08365v3#page=7)<!-- /cite --> <!-- cite:complete -->[&#91;BG26, Theorem 14.4, p. 31&#93;](https://arxiv.org/pdf/2603.08365v3#page=31)<!-- /cite --> | <!-- cite:real -->[Corollary 1.4 · pp. 3–4](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Schanuels-conjecture-December-11-2026/paper.pdf)<!-- /cite --> [§7 · 1](#proof-6-step-1) | Deduce completeness from the real bound. | Input to the corollary |

## 9. Return to the sources

<!-- reading-list -->
- [Theorem 1.5 · p. 4](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Schanuels-conjecture-December-11-2026/paper.pdf) — Relate rank to derivations.
- [§2, residues · pp. 7–8](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Schanuels-conjecture-December-11-2026/paper.pdf) — Bring the residue back to the point.
- [§4.2 · p. 14](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Schanuels-conjecture-December-11-2026/paper.pdf) — Check the first inclusion and the Hodge condition.
- [Lemma 5.2, (5.1) · pp. 16–17](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Schanuels-conjecture-December-11-2026/paper.pdf) — Recover intersection jets from a fixed flag.
- [§6.2 · pp. 18–20](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Schanuels-conjecture-December-11-2026/paper.pdf) — Check the order of perturbation and passage to the quotient.
- [§7 · pp. 20–21](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Schanuels-conjecture-December-11-2026/paper.pdf) — Check the choice of truncation, degree and scale.
<!-- /reading-list -->

We checked the reductions above in §§1–7 and the statements and uses of the direct inputs. For residues and constancy of the image we followed the manuscript’s own argument. We did not verify the papers motivating these arguments or the full proofs of comparison and completeness for the real exponential field. The [official Lean guide](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/lean/docs/382.md) lists complex Schanuel, differentials and derivations, logarithms and four exponentials. We found no joint five-constant statement in that list. It explicitly excludes decidability of the real exponential field. We did not rerun Lean.

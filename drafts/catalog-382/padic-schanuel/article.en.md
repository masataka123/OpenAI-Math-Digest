# The p-adic Schanuel conjecture

**Two expansions for the differential relations of the exponential and the dimension of its graph intersections**

The manuscript determines the rank of the forms measuring the failure of the exponential chain rule. A minimal linear relation would give incompatible estimates for the length of one kernel, from contact at an algebraic approximation and interpolation along the exponential graph.

## 1. Main results

### Theorem A

Fix any prime $p$ and normalize $v_p(p)=1$ on $\mathbb C_p=\widehat{\overline{\mathbb Q}_p}$. Write $E(u)=\exp_p(u)$ on $D_p=\{u\in\mathbb C_p:v_p(u)>1/(p-1)\}$. For any $z\in D_p^n$ put $Ez=(E(z_i))_i$ and $r(z)=\dim_{\mathbb Q}\langle z_i\rangle_{\mathbb Q}$. For the universal differential $d$, put $\omega(u)=dE(u)/E(u)-du\in\Omega^1_{\mathbb C_p/\mathbb Q}$. Then

$$
\operatorname{trdeg}_{\mathbb Q}\mathbb Q(z,Ez)\ge r(z),
\qquad \dim_{\mathbb C_p}\langle\omega(z_i)\rangle_{\mathbb C_p}=r(z).
$$

<!-- cite:main -->[Theorem A · p. 1](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-p-adic-Schanuel-conjecture-December-11-2026/paper.pdf)<!-- /cite -->

### Proposition 1.1 — Equality and isolation

Fix $\overline{\mathbb Q}\subset\mathbb C_p$. Let $\Gamma_n\subset\mathbb G_a^n\times\mathbb G_m^n$ be the graph of $E$ and $W_x$ the algebraic locus of $x=(z,Ez)$ over $\overline{\mathbb Q}$. The germ of $W_x^{\rm an}\cap\Gamma_n$ at $x$ is smooth of dimension $\delta(z)=\operatorname{trdeg}_{\mathbb Q}\mathbb Q(z,Ez)-r(z)$. Equality in the bound of Theorem A holds precisely when $x$ is isolated in the intersection of $\Gamma_n$ with some variety over $\overline{\mathbb Q}$.

<!-- cite:local -->[Proposition 1.1 · p. 2](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-p-adic-Schanuel-conjecture-December-11-2026/paper.pdf)<!-- /cite -->

### Theorem 1.2 — Finiteness at full rank

Fix a closed variety $V\subset\mathbb G_a^n\times\mathbb G_m^n$ over $\overline{\mathbb Q}$ and put $D=\dim V$. Only finitely many points in $V^{\rm an}\cap\Gamma_n$ have $r(z)=D$. They are simple isolated intersections, and all their coordinates belong to a common finite extension of $\mathbb Q_p$.

<!-- cite:finite -->[Theorem 1.2 · p. 3](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-p-adic-Schanuel-conjecture-December-11-2026/paper.pdf)<!-- /cite -->

### Theorem B

For the same $V$ put $c=1/(p-1)$. Take the affinoid subspace of $V^{\rm an}$ cut out for all $i$ by

$$
v_p(Z_i)\ge c,\qquad |Y_i|_p\le1,\qquad Y_i^p=E(pZ_i).
$$

Intersect each reduced irreducible component with the region $v_p(Z_i)>c$, $v_p(Y_i-1)>c$ for all $i$. The nonempty intersections, called pieces, form a finite cover of $V^{\rm an}\cap\Gamma_n$.

For each piece let $L$ be the smallest rational linear subspace containing its additive projection. Define $T_L$ by $Y^m=1$ for $m\in L^\perp\cap\mathbb Z^n$. Then $r=\dim L$ is the maximum of $r(z)$ on the piece. Its Zariski closure $W$ over $\overline{\mathbb Q}$ is an irreducible component of $V\cap(L\times T_L)$. Its analytic dimension $s$ satisfies $s\le r$ and $s+r=\dim W\le D$. The same cover works over every complete rank-one valued extension of $\mathbb C_p$.

<!-- cite:pieces -->[Theorem B · p. 3](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-p-adic-Schanuel-conjecture-December-11-2026/paper.pdf)<!-- /cite -->

## References on the arrows

<!-- reference-guide -->
Unprefixed theorem, lemma, section and equation numbers refer to [The p-adic Schanuel conjecture](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-p-adic-Schanuel-conjecture-December-11-2026/paper.pdf). External inputs use the following keys.

- [OpenAI26a](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Arithmetic-tensor-geometry-December-11-2026/paper.pdf) OpenAI — *Arithmetic tensor geometry*: Gaussian cuts for codes in radix five at the prime two. 2026-12-09.
- [OpenAI26b](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Adelic-comparison-for-tensors-and-Hodge-filtrations-December-11-2026/paper.pdf) OpenAI — *Adelic comparison for tensors and Hodge filtrations*: Local tensor comparison, distances for two flags and transport of Taylor expansions. 2026-12-09.
- [OpenAI26c](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Monodromy-and-algebraic-relations-among-periods-December-11-2026/paper.pdf) OpenAI — *Monodromy and algebraic relations among periods*: Simultaneous height approximation, Kummer indices and limiting flags. 2026-12-09.
- [OpenAI26g](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-conjectures-of-Leopoldt-and-Gross-Kuzmin-December-11-2026/paper.pdf) OpenAI — *The conjectures of Leopoldt and Gross–Kuz’min*: Weak Schanuel for tuples with algebraic exponentials. 2026-12-08.
- [Bos08](https://www.uni-muenster.de/IVV5WS/WebHop/user/weckerm/heft378.pdf) Siegfried Bosch — *Lectures on Formal and Rigid Geometry*: Normalization and residue fields of affinoid algebras, checked in the lecture notes corresponding to the 2014 reference. Münster, April 2008.

Each citation gives the result and pages. When printed pagination differs from the PDF position, both are shown. GitHub previews do not automatically jump to the cited page.
<!-- /reference-guide -->

## 2. Proof of Theorem A — Incompatible bounds from contact and interpolation

<!-- proof-target:1 -->Proof target：[Theorem A · p. 1](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-p-adic-Schanuel-conjecture-December-11-2026/paper.pdf)<!-- /proof-target -->

**Proof strategy.** The exponential law implies that $\omega$ respects rational relations on the disk. It suffices to prove independence of the forms on each rationally independent tuple. Assuming a minimal relation, test the same polynomials on its locus and on an arc in the exponential graph.

![From a minimal relation to two bounds on the length of the common kernel.](diagrams/rank.en.svg)

### 1. From a minimal relation to a formal hypersurface

Choose a basis $u_1,\ldots,u_n\in D_p$ of a minimal rational subspace supporting a relation and write $y=Eu$. Normalize $\sum c_i\omega(u_i)=0$ by $c_n=1$. Minimality gives rational independence of the $c_i\in\mathbb Q(u,y)$. Closedness yields $\sum_{i<n}dc_i\wedge\omega(u_i)=0$, so each $dc_i$ lies in the span of the $\omega(u_j)$. Over $\mathbb Q(c_1,\ldots,c_n)$ we have $\sum c_i\,dy_i/y_i=d(\sum c_i u_i)$. If some $y_j$ were transcendental over this field, taking a trace and then a residue would give a nonzero integral relation on the $c_i$. Thus all $y_i$ are algebraic over this field. The $dy_i,du_i$ belong to the same span, giving $\operatorname{trdeg}_{\mathbb Q}\mathbb Q(u,y)=n-1$.

<!-- cite:minimal -->[Lemmas 2.1–2.2 · pp. 9–10](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-p-adic-Schanuel-conjecture-December-11-2026/paper.pdf)<!-- /cite -->

If every $y_i$ were algebraic over $\mathbb Q$, then $v_p(y_i-1)=v_p(u_i)>1/(p-1)$ would allow the weak theorem to be applied to $\log_p y_i=u_i$, giving transcendence degree $n$. Take $y_1$ transcendental. Following the paper, put $x=(y,1+u)$, let $W$ be its locus over $\mathbb Q$, and write the variables as $(y,1+z)$. The differential $\Omega$ of $\Phi_b=\log(y/y(b))-(z-z(b))$ has rank $n-1$ at $x$. Thus $\Phi_x$ identifies the formal germ of $W$ with a hypersurface. The $n-1$ independent graph equations together with $n+1$ polynomial equations giving conormals to $W$ have a simple zero at $x$. Hence $x$ is defined over a finite extension of $\mathbb Q_p$.

<!-- cite:weak -->[&#91;OpenAI26g, Theorem 1.1, p. 1&#93;](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-conjectures-of-Leopoldt-and-Gross-Kuzmin-December-11-2026/paper.pdf)<!-- /cite --> · <!-- cite:locus -->[Proposition 4.1 · pp. 20–21](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-p-adic-Schanuel-conjecture-December-11-2026/paper.pdf)<!-- /cite --> · <!-- cite:descent -->[Lemma 2.4 · pp. 11–12](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-p-adic-Schanuel-conjecture-December-11-2026/paper.pdf)<!-- /cite -->

### 2. Saving one power in the jet count

Rational independence of the entries of the normal $c$ gives $A_x\cap\mathbb Q^n=0$ for $A_x=\Omega_x(T_xW)$. If the image contained a line of direction $\beta=\Omega_x(\xi)$ with $dy_x(\xi)\ne0$, lift it to an arc $X(s)$. Relations on the closed forms $dy_i/y_i-dz_i-\beta_i\,ds$ along the arc are generated by constant relations. Indeed, express each form in an independent sublist, differentiate and contract with $\partial_s$ to see that the coefficients are constant. The residue computation on a moving $y_j$ produces one nonzero integral vector annihilated by all relations. The normal row of maximal minors of $\Omega$ annihilates it along the arc, placing it in $A_x$ at $s=0$, a contradiction.

<!-- cite:locus -->[Proposition 4.1 · pp. 20–21](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-p-adic-Schanuel-conjecture-December-11-2026/paper.pdf)<!-- /cite --> · <!-- cite:minimal -->[Lemmas 2.1–2.2 · pp. 9–10](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-p-adic-Schanuel-conjecture-December-11-2026/paper.pdf)<!-- /cite -->

Vary the point and direction together. Noetherianity applied to the coefficient conditions for vanishing on a line gives a uniform bound on contact at algebraic approximations $b$ in a dense open, for $h$-planes $H$ satisfying $\Omega_b(\xi)\in H$ and $dy_b(\xi)\ne0$. Consequently

$$
\dim_{\mathbb C}\widehat{\mathcal O}_{W_{\mathbb C},b}/(\mathfrak m_b^R+\Phi_b^*I(H))\le C_0R^{h-1}.
$$

The simultaneous realization below allows a fixed power change $(y,z)\mapsto(y^a,az)$ for a positive integer $a$. After shrinking the dense open, the completed local rings agree and the new map pulls back to $a\Phi_b$, preserving the bound on contact. Existence of the tangent vector at the $p$-adic embedding amounts to $\Omega_b^{-1}(H)\not\subseteq\ker dy_b$, a rank condition on algebraic matrices that persists at every complex conjugate of the point.

<!-- cite:contact -->[Proposition 4.2 · pp. 21–22](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-p-adic-Schanuel-conjecture-December-11-2026/paper.pdf)<!-- /cite -->

### 3. Measuring one polynomial kernel at two centers

Here length is a limit of normalized logarithms of orders of finite groups. Choose $h$ coordinates on $H$. For polynomials $P$ in $h$ variables of degree $\le d<R$, test the jets of $P((\log y-z)_{\rm sel}/(2\pi i))$. A separate equation cancels $P((\log y)_{\rm sel}/(2\pi i))$ against monomials and eliminates coefficients above level $R$. Denote the remaining input by $J$. Let $K$ consist of the inputs also killing the first expression modulo the equations of $W$ and $y^r-1,r\cdot z$ for $r\in H^\perp\cap\mathbb Z^n$. At the common point $b$ the dimension estimate bounds the extra conditions at each level. Subtracting the length of the kernel in the auxiliary variables gives $|K^\infty|\ge |J^\infty|-wC_0R^h$, where $w=2\eta\ge2\eta_*>0$ is the weight per level.

<!-- cite:jet -->[§5.2 · pp. 25–27](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-p-adic-Schanuel-conjecture-December-11-2026/paper.pdf)<!-- /cite --> · <!-- cite:real -->[Theorem 5.1 · pp. 27–29](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-p-adic-Schanuel-conjecture-December-11-2026/paper.pdf)<!-- /cite --> · <!-- cite:kernel -->[Proposition 5.5 · p. 31](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-p-adic-Schanuel-conjecture-December-11-2026/paper.pdf)<!-- /cite -->

The arc $X(t)=(y(t),1+z(t))$ satisfies $\log y(t)=z(t)$ as power series and $X(t_*)=x$ at the specified $p$-adic embedding. The two complex centers are $(b,t_*)$ and $(X(t_0),t_0)$ with $t_0\ne0$ tending to $0$. Take jets in independent variables $X,t$ before restricting to the arc. The arc need not lie in $W$. For a polynomial $G$ with $G(t_*)=0$ and $G(0)\ne0$, the multiplier $G^R$ kills jets at the common coordinate $t_*$ and is invertible near zero. This transfers the images of the equations into the kernel of restriction to the graph. The restricted expression vanishes for $P(0)=0$, while the constant input alone has rank $wR$. At each selected embedding $\alpha$ this bounds the length of the constant image by $|e_!K^\alpha|\le B+2(1-\eta)d-wR$, where $e(P)=P(0)$ and $B$ is the ordinary scalar input length.

<!-- cite:division -->[Lemmas 5.2–5.3 · pp. 29–30](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-p-adic-Schanuel-conjecture-December-11-2026/paper.pdf)<!-- /cite --> · <!-- cite:constant -->[Proposition 5.6 · pp. 31–32](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-p-adic-Schanuel-conjecture-December-11-2026/paper.pdf)<!-- /cite -->

To realize the measurements simultaneously, the paper controls conjugate points and the Kummer image to prescribe roots for each evaluation. Comparing tensors at the archimedean and finite places gives a common choice of embeddings for all length tests. Positive constants $B_0,\eta_*$ are fixed before $d,R$. At $p=2$ the construction uses radix $5$ to keep the normalized Fourier transform integral at two.

<!-- cite:sample -->[(6.7) · p. 39](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-p-adic-Schanuel-conjecture-December-11-2026/paper.pdf)<!-- /cite --> · <!-- cite:translate -->[Lemmas 6.3–6.4 · pp. 43–45](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-p-adic-Schanuel-conjecture-December-11-2026/paper.pdf)<!-- /cite --> · <!-- cite:assemble -->[§12.5 · pp. 144–146](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-p-adic-Schanuel-conjecture-December-11-2026/paper.pdf)<!-- /cite --> · <!-- cite:radix -->[Appendix A · pp. 146–147](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-p-adic-Schanuel-conjecture-December-11-2026/paper.pdf)<!-- /cite -->

### 4. Interpolation on short digit intervals

Take $L=2$, or $L=5$ at $p=2$. On each short digit interval the image length of $P(a_k+L^{s_k}\alpha)$ equals the corresponding constant image length. Since $s_k=o(\log k)$, the interpolation basis ordered by degree gives an evaluation determinant of $L$-adic valuation $o(\log k)$. The joint evaluation thus loses zero normalized length. Summing over the $q=\binom{d+h}{h}$ rows gives $|K^\infty|\le\sum_\alpha|e_!K^\alpha|$. Using $|J^\infty|=qB+2(1-\eta-B_0)\sum_{|\beta|\le d}|\beta|$ and the mean monomial degree $hd/(h+1)$, the two bounds give

$$
2\eta_*R\le wR\le\frac{2(B_0h+1-\eta)}{h+1}d+\frac{wC_0R^h}{q}.
$$

For $d=\lfloor R^{n/(n+1)}\rfloor$ the right side is $O(R^{n/(n+1)})$ uniformly in $1\le h\le n$, a contradiction. Thus the rank is $r(z)$. The forms belong to the span of $dz_i,dE(z_i)$, whose dimension is the transcendence degree. This proves the lower bound.

<!-- cite:interp -->[Lemma 5.7 · pp. 32–33](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-p-adic-Schanuel-conjecture-December-11-2026/paper.pdf)<!-- /cite --> · <!-- cite:end -->[(5.18) · p. 33](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-p-adic-Schanuel-conjecture-December-11-2026/paper.pdf)<!-- /cite -->

## 3. Proof of Proposition 1.1 — Counting the equations

<!-- proof-target:2 -->Proof target：[Proposition 1.1 · p. 2](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-p-adic-Schanuel-conjecture-December-11-2026/paper.pdf)<!-- /proof-target -->

![Remove integral relations before differentiating the graph equations.](diagrams/local.en.svg)

### 1. Separating relations by an integral matrix

The integral rows satisfying $mz=0$ form a saturated lattice. Extend a basis to the rows of a matrix in $\mathrm{GL}_n(\mathbb Z)$. For $F_i=Y_i/E(Z_i)$, the new equations $F^m-1$ generate the same ideal as $F_i-1$ since the inverse is integral. A relation row gives $mZ=0$ and $Y^m=1$ on $W_x$, leaving just $r(z)$ equations.

<!-- cite:germ -->[Proof of Proposition 1.1 · p. 13](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-p-adic-Schanuel-conjecture-December-11-2026/paper.pdf)<!-- /cite -->

### 2. Reading the rank on the cotangent space

Genericity gives smoothness at $x$ and embeds the cotangent space in the space of universal differentials. The remaining differentials are row combinations of the $\omega(z_i)$ and are independent by Theorem A. The implicit function theorem gives dimension $\dim W_x-r(z)$. Every variety over $\overline{\mathbb Q}$ through $x$ contains $W_x$, so isolation on some such variety is equivalent to $\delta(z)=0$.

<!-- cite:main -->[Theorem A · p. 1](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-p-adic-Schanuel-conjecture-December-11-2026/paper.pdf)<!-- /cite --> · <!-- cite:germ -->[Proof of Proposition 1.1 · p. 13](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-p-adic-Schanuel-conjecture-December-11-2026/paper.pdf)<!-- /cite -->

## 4. Proof of Theorem B — Analytic pieces and algebraic components

<!-- proof-target:3 -->Proof target：[Theorem B · p. 3](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-p-adic-Schanuel-conjecture-December-11-2026/paper.pdf)<!-- /proof-target -->

![Use closed disks for finiteness and a generic point to determine the closure.](diagrams/cover.en.svg)

### 1. A cover from the closed disk

The series $E(pZ_i)$ converges for $v_p(Z_i)\ge c$. In the interior $Y_i=\zeta E(Z_i)$ with $\zeta^p=1$. For nontrivial $\zeta$ we have $v_p(\zeta-1)=c$, so the strict inequalities select the required root. Noetherianity of the affinoid ring gives finitely many components.

<!-- cite:disk -->[§3.4, (3.3) · p. 17](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-p-adic-Schanuel-conjecture-December-11-2026/paper.pdf)<!-- /cite --> · <!-- cite:aff -->[&#91;Bos08, §1.4, Propositions 2–3, print p. 22 / PDF p. 24&#93;](https://www.uni-muenster.de/IVV5WS/WebHop/user/weckerm/heft378.pdf#page=24)<!-- /cite -->

### 2. Why the closure fills a component

On each reduced irreducible component a nonzero function has zero set with empty interior. Baire's theorem gives $x=(a,Ea)$ avoiding the other components and all extra polynomial relations over the countable field $\overline{\mathbb Q}$. Then $W=W_x$, and $ma=0$ forces $mZ=0$ and $Y^m=1$ on $W$. Thus $r=r(a)$ is maximal on the piece. The smooth germ of $W^{\rm an}\cap\Gamma_n$ agrees with the reduced germ of the unique component. Hence $s=\dim W-r$, and containment in the graph over $L$ gives $s\le r$.

On any component $Y$ of $V\cap(L\times T_L)$ containing $W$, the graph still needs only $r$ equations. Hence $s\ge\dim Y-r\ge\dim W-r=s$, which forces $W=Y$.

<!-- cite:local -->[Proposition 1.1 · p. 2](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-p-adic-Schanuel-conjecture-December-11-2026/paper.pdf)<!-- /cite --> · <!-- cite:generic -->[Proof of Theorem B · pp. 18–19](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-p-adic-Schanuel-conjecture-December-11-2026/paper.pdf)<!-- /cite -->

### 3. The same pieces over complete extensions

On an original component through the extension point impose closed bounds at a rational $c'>c$ still satisfied by the point. The nonzero affinoid has a $\mathbb C_p$-point, so the component already occurs in the list. Affinoid Noether normalization preserves the upper dimension bound and the smooth chart at the chosen point preserves the lower bound.

<!-- cite:generic -->[Proof of Theorem B · pp. 18–19](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-p-adic-Schanuel-conjecture-December-11-2026/paper.pdf)<!-- /cite -->

## 5. Proof of Theorem 1.2 — From full rank to simple zeros

<!-- proof-target:4 -->Proof target：[Theorem 1.2 · p. 3](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-p-adic-Schanuel-conjecture-December-11-2026/paper.pdf)<!-- /proof-target -->

![Count zero-dimensional pieces and check simplicity on the original graph.](diagrams/finite.en.svg)

### 1. Using the dimension of a piece

If $r(z)=D$, then $D\le r\le r+s\le D$. Each such piece comes from a zero-dimensional integral affinoid and consists of one point. Finitely many pieces suffice. In general $2s\le D$, and equality for irreducible $V$ forces $W=V=L\times T_L$. Conversely on this product the graph at the origin has dimension $\dim L=D/2$.

<!-- cite:pieces -->[Theorem B · p. 3](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-p-adic-Schanuel-conjecture-December-11-2026/paper.pdf)<!-- /cite --> · <!-- cite:bound -->[Corollary 3.8 · p. 19](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-p-adic-Schanuel-conjecture-December-11-2026/paper.pdf)<!-- /cite -->

### 2. Simplicity on the original variety

Since $\dim W_x\ge r(z)=D$, the locus $W_x$ is a component of $V$ and $x$ meets no other component. Proposition 1.1 gives a smooth zero-dimensional intersection germ. Choose $D$ graph differentials forming a cotangent basis and add $2n-D$ polynomial equations of $V$. The Jacobian is invertible. Lemma 2.4 gives algebraicity over $\mathbb Q_p$, and the compositum for these finitely many points suffices.

<!-- cite:simple -->[Proof of Theorem 1.2 · p. 19](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-p-adic-Schanuel-conjecture-December-11-2026/paper.pdf)<!-- /cite --> · <!-- cite:descent -->[Lemma 2.4 · pp. 11–12](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-p-adic-Schanuel-conjecture-December-11-2026/paper.pdf)<!-- /cite -->

## 6. Which papers supply which steps

| Source | Use | Hypotheses and role |
|---|---|---|
| <!-- cite:weak -->[&#91;OpenAI26g, Theorem 1.1, p. 1&#93;](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-conjectures-of-Leopoldt-and-Gross-Kuzmin-December-11-2026/paper.pdf)<!-- /cite --> | <!-- cite:locus -->[Proposition 4.1 · pp. 20–21](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-p-adic-Schanuel-conjecture-December-11-2026/paper.pdf)<!-- /cite --> | Apply the result to logarithms of algebraic values in $1+D_p$ when [selecting the exponential](#proof-1-step-1). |
| <!-- cite:height -->[&#91;OpenAI26c, Lemma 2.5, p. 11&#93;](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Monodromy-and-algebraic-relations-among-periods-December-11-2026/paper.pdf)<!-- /cite --> · <!-- cite:kummer -->[&#91;OpenAI26c, Lemma 3.1, p. 18&#93;](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Monodromy-and-algebraic-relations-among-periods-December-11-2026/paper.pdf)<!-- /cite --> | <!-- cite:sample -->[(6.7) · p. 39](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-p-adic-Schanuel-conjecture-December-11-2026/paper.pdf)<!-- /cite --> · <!-- cite:translate -->[Lemmas 6.3–6.4 · pp. 43–45](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-p-adic-Schanuel-conjecture-December-11-2026/paper.pdf)<!-- /cite --> | Approximate finitely many heights including vertical tests on a model with smooth generic fiber. Bounds of $k^{o(1)}$ on cover degrees and the heights of units allow the Kummer index estimate to give the grid spacing. |
| <!-- cite:tensor -->[&#91;OpenAI26b, Theorem A.1, p. 6&#93;](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Adelic-comparison-for-tensors-and-Hodge-filtrations-December-11-2026/paper.pdf)<!-- /cite --> · <!-- cite:tpl -->[&#91;OpenAI26b, Theorem B.13, p. 41&#93;](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Adelic-comparison-for-tensors-and-Hodge-filtrations-December-11-2026/paper.pdf)<!-- /cite --> | <!-- cite:adelic -->[§7 · p. 48](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-p-adic-Schanuel-conjecture-December-11-2026/paper.pdf)<!-- /cite --> · <!-- cite:temp -->[Proposition 7.3 · pp. 55–56](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-p-adic-Schanuel-conjecture-December-11-2026/paper.pdf)<!-- /cite --> · <!-- cite:row -->[§8 · p. 83](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-p-adic-Schanuel-conjecture-December-11-2026/paper.pdf)<!-- /cite --> | Choose local functionals for tensors over a number field. At infinity clear poles to apply subharmonicity and rescale the two-flag metric. |
| <!-- cite:cusp -->[&#91;OpenAI26c, Theorem 5.4, p. 32&#93;](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Monodromy-and-algebraic-relations-among-periods-December-11-2026/paper.pdf)<!-- /cite --> · <!-- cite:product -->[&#91;OpenAI26b, Theorem E.15, pp. 130–131&#93;](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Adelic-comparison-for-tensors-and-Hodge-filtrations-December-11-2026/paper.pdf)<!-- /cite --> · <!-- cite:transfer -->[&#91;OpenAI26b, Theorem C.29, pp. 95–96&#93;](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Adelic-comparison-for-tensors-and-Hodge-filtrations-December-11-2026/paper.pdf)<!-- /cite --> | <!-- cite:wt -->[§9 · p. 100](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-p-adic-Schanuel-conjecture-December-11-2026/paper.pdf)<!-- /cite --> · <!-- cite:energy -->[Lemma 9.5 · pp. 107–108](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-p-adic-Schanuel-conjecture-December-11-2026/paper.pdf)<!-- /cite --> · <!-- cite:calibrate -->[Proposition 9.6 · pp. 111–113](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-p-adic-Schanuel-conjecture-December-11-2026/paper.pdf)<!-- /cite --> | Recover limiting flags on weight subquotients with trivial monodromy. Compare fields with integral monodromy to bound energy and transport principal parts to Taylor coefficients on a disjoint disk. |
| <!-- cite:gauss -->[&#91;OpenAI26a, Theorem A.1, p. 92&#93;](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Arithmetic-tensor-geometry-December-11-2026/paper.pdf)<!-- /cite --> | <!-- cite:radix -->[Appendix A · pp. 146–147](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-p-adic-Schanuel-conjecture-December-11-2026/paper.pdf)<!-- /cite --> | The label pairs in radix five form an additive code. Compute the cut ranks and convert to natural logarithms. |
| <!-- cite:aff -->[&#91;Bos08, §1.4, Propositions 2–3, print p. 22 / PDF p. 24&#93;](https://www.uni-muenster.de/IVV5WS/WebHop/user/weckerm/heft378.pdf#page=24)<!-- /cite --> | <!-- cite:disk -->[§3.4, (3.3) · p. 17](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-p-adic-Schanuel-conjecture-December-11-2026/paper.pdf)<!-- /cite --> · <!-- cite:generic -->[Proof of Theorem B · pp. 18–19](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-p-adic-Schanuel-conjecture-December-11-2026/paper.pdf)<!-- /cite --> | Use finiteness and residue fields for strict affinoids. |

Conversely, to recover the weak result from Theorem A, clear valuations of algebraic numbers using powers of $p$ and take a common power into $1+D_p$. Since $\log_p p=0$, all logarithms scale by the same integer. The input above comes from the [independent proof in paper 07](../leopoldt-gross-kuzmin/article.en.md#theorem-1-1).

<!-- cite:reverse -->[§1.3 · p. 4](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-p-adic-Schanuel-conjecture-December-11-2026/paper.pdf)<!-- /cite -->

## 7. Return to the sources

<!-- reading-list -->
- [Lemmas 2.1–2.2 · pp. 9–10](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-p-adic-Schanuel-conjecture-December-11-2026/paper.pdf) — Read off the coefficients and transcendence degree at a minimal relation
- [Proposition 4.2 · pp. 21–22](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-p-adic-Schanuel-conjecture-December-11-2026/paper.pdf) — Use exclusion of lines to save a power in the jet count
- [Theorem 5.1 · pp. 27–29](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-p-adic-Schanuel-conjecture-December-11-2026/paper.pdf) — Identify the lengths to realize at both centers
- [(5.18) · p. 33](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-p-adic-Schanuel-conjecture-December-11-2026/paper.pdf) — Check uniformity in the varying dimension
- [§12.5 · pp. 144–146](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-p-adic-Schanuel-conjecture-December-11-2026/paper.pdf) — Trace the simultaneous choice for all evaluations
- [Proof of Theorem B · pp. 18–19](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-p-adic-Schanuel-conjecture-December-11-2026/paper.pdf) — Pass from analytic dimension to the algebraic component
<!-- /reading-list -->

We compared the statements with the arguments for minimal relations, contact, both length bounds, dimension and finiteness. We have not independently verified all limiting and arithmetic transport arguments in §§6–12 and the appendices. We checked Bosch's results in the 2008 notes and leave the numbering in the 2014 edition open. The [official Lean scope](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/lean/docs/382.md) lists the bound in Theorem A and the rank with opposite signs on the forms. It excludes the local dimension formula. We did not rerun Lean.

---
layout: post
title: 'The Dance of Space: Geom/Topo/Dynam Mumble(1): The Exponential Map'
date: 2025-08-29 02:25:33
description: Exponential maps applied in Lie group & dynamical systems
series: The Dance of Space
tags: 
    - "Geometry Concepts/Tools"
categories: 
    - "Differential Geometry"
featured: false
related_posts: true
related_publications: true
citation: true
math: true
toc:
  beginning: true
  sidebar: left
---

Exponential map as dynamical flow in differential geometry and dynamical systems.

That one sentence was all I wrote down when I first started this post, and it took me a while to understand why I kept seeing the word "exponential" in places that looked so different. In a linear ODE class, $$e^{tA}$$ is a recipe for solving $$\dot x = Ax$$. In a Lie group course, $$\exp$$ is a map from a Lie algebra to a group, and it comes with warnings ("not surjective", "not a homomorphism"). In Riemannian geometry, $$\exp_p$$ shoots geodesics out of a point. Three different books, three different definitions, and somehow the same name. This bothered me for a long time.

The short answer, which the rest of the post tries to earn, is that all three are the **time-1 map of a flow**. The matrix exponential is the flow of a linear vector field. The Lie group exponential is the flow of a left-invariant vector field. The Riemannian exponential is the flow of the geodesic equation. Each time, we take an infinitesimal object (a matrix, a Lie algebra element, a tangent vector), let it generate motion, and look at where we are after one unit of time.

The plan:

1. A warm-up with the ordinary scalar exponential, to collect the two properties we want to keep (§0).
2. The matrix exponential as the solution of $$\dot x = Ax$$: computation, the three kinds of $$2\times 2$$ behavior, and the identity $$\det e^A = e^{\mathrm{tr} A}$$ (§1).
3. The exponential of a Lie group: one-parameter subgroups, rotations in 3D and Rodrigues' formula, a group element that is not an exponential, and what replaces $$e^{X+Y} = e^X e^Y$$ when things don't commute (§2).
4. A short note on the Riemannian exponential map (§3).
5. How the three fit together (§4).

Since this is the mumble series, I'll keep the background light. The [vector field post]({% post_url 2026-03-06-Manifold(4)-VectorFields %}) has the general theory of flows that this post keeps leaning on, and the [Lie group post]({% post_url 2026-02-23-Manifold(5)-Lie %}) has the definitions of Lie groups and Lie algebras.

---

## 0] Warm-up: what the scalar exponential is for

Before matrices, let's remember what $$e^{at}$$ does for us. The function $$x(t) = e^{at}x_0$$ is the unique solution of

$$
\dot x = a x, \qquad x(0) = x_0.
$$

Uniqueness has a one-line proof that we will reuse for matrices: if $$x$$ is any solution, then $$\frac{d}{dt}\big(e^{-at}x(t)\big) = -a e^{-at} x + e^{-at} a x = 0$$, so $$e^{-at}x(t)$$ is constant and equal to $$x_0$$.

The second property is the functional equation

$$
e^{a(s+t)} = e^{as}\,e^{at}.
$$

It says that evolving for time $$s$$ and then for time $$t$$ is the same as evolving for $$s + t$$. Read this way, it is a statement about dynamics, not about numbers: the law $$\dot x = ax$$ doesn't depend on the clock, so the order and the starting time don't matter.

There is also the compound interest picture, $$e^{a} = \lim_{n\to\infty}(1 + a/n)^n$$. Take $$n$$ tiny Euler steps of size $$1/n$$, each multiplying the state by $$(1 + a/n)$$, and the product converges to the exact answer. I like this picture because it generalizes directly: in a group, "take many tiny steps in the direction $$X$$" is exactly what the exponential will mean.

So the exponential has two jobs. It solves the linear ODE, and it turns addition of times into multiplication of evolutions. Both jobs survive the move to matrices. Only the first survives completely, and the failure of the second is where most of the interesting geometry lives.

---

## 1] Dynamical systems: the matrix exponential

### 1.1] Definition, and why it solves $$\dot x = Ax$$

For a square matrix $$A$$, define

$$
e^{A} = \sum_{k=0}^\infty \frac{A^k}{k!} = I + A + \frac{A^2}{2} + \frac{A^3}{6} + \cdots.
$$

The series converges absolutely for every $$A$$, because for any submultiplicative matrix norm $$\|A^k\| \le \|A\|^k$$, so the series of norms is bounded by $$\sum_k \|A\|^k/k! = e^{\|A\|}$$. The same bound holds uniformly for $$tA$$ with $$t$$ in a bounded interval, which lets us differentiate term by term:

$$
\frac{d}{dt}e^{tA} = \sum_{k=1}^\infty \frac{k\,t^{k-1}A^k}{k!} = A\sum_{k=1}^\infty \frac{t^{k-1}A^{k-1}}{(k-1)!} = A\,e^{tA} = e^{tA}A.
$$

The last equality holds because every term of the series is a power of $$A$$, so $$A$$ commutes with $$e^{tA}$$. Consequently $$x(t) = e^{tA}x_0$$ solves $$\dot x = Ax$$ with $$x(0) = x_0$$. Uniqueness goes through exactly as in the scalar case: if $$x$$ is any solution, then

$$
\frac{d}{dt}\big(e^{-tA}x(t)\big) = -A e^{-tA}x + e^{-tA}Ax = 0,
$$

where we used once more that $$A$$ commutes with $$e^{-tA}$$. So $$e^{-tA}x(t) = x_0$$, and the solution is $$e^{tA}x_0$$. (Along the way we also learned that $$e^{-tA}e^{tA} = I$$, so $$e^{tA}$$ is always invertible.)

In the language of the [vector field post]({% post_url 2026-03-06-Manifold(4)-VectorFields %}) (§2.2 there), $$e^{tA}$$ is the **flow** $$\Phi_t$$ of the linear vector field $$X(x) = Ax$$, and $$e^{A}$$ is its time-1 map. Keep this sentence in mind. It is the first of our three exponentials, and the other two will turn out to be versions of it.

### 1.2] Computing it: eigenvectors as independent modes

Summing an infinite series is not how anyone computes $$e^{tA}$$ in practice. The workhorse is diagonalization. If $$A = PDP^{-1}$$ with $$D = \mathrm{diag}(\lambda_1, \dots, \lambda_n)$$, then $$A^k = PD^kP^{-1}$$, and summing the series term by term gives

$$
e^{tA} = P\,e^{tD}P^{-1} = P\,\mathrm{diag}(e^{\lambda_1 t}, \dots, e^{\lambda_n t})\,P^{-1}.
$$

The meaning is simple. In the eigenbasis the system decouples into $$n$$ scalar equations $$\dot c_i = \lambda_i c_i$$, each solved by the warm-up. To solve $$\dot x = Ax$$, we write $$x_0$$ in the eigenbasis, let each coordinate grow or decay at its own rate, and switch back.

**Example.** Take

$$
A = \begin{pmatrix} 2 & 1 \\ 1 & 2 \end{pmatrix}.
$$

Its eigenvalues are $$3$$ (eigenvector $$(1, 1)$$) and $$1$$ (eigenvector $$(1, -1)$$). Writing $$x_0 = c_1(1,1) + c_2(1,-1)$$, the solution is $$x(t) = c_1 e^{3t}(1, 1) + c_2 e^{t}(1, -1)$$. Assembling the matrix,

$$
e^{tA} = \frac{1}{2}\begin{pmatrix} e^{3t} + e^{t} & e^{3t} - e^{t} \\ e^{3t} - e^{t} & e^{3t} + e^{t} \end{pmatrix}.
$$

Two quick sanity checks: at $$t = 0$$ this is $$I$$, and its derivative at $$t = 0$$ is $$\frac{1}{2}\begin{pmatrix} 4 & 2 \\ 2 & 4 \end{pmatrix} = A$$. Geometrically, every trajectory (other than those on the $$(1,-1)$$ line) eventually lines up with the fast direction $$(1, 1)$$, because $$e^{3t}$$ wins over $$e^{t}$$. This "the leading eigenvalue takes over" behavior is the same mechanism behind power iteration, and behind the fact that a linear recurrent network with one dominant eigenvalue forgets everything but one direction.

### 1.3] The three faces of a $$2\times 2$$ exponential

Not every matrix can be diagonalized over $$\mathbb{R}$$. A standard result from linear algebra says that every real $$2\times 2$$ matrix is similar to one of three normal forms:

$$
\begin{pmatrix} a & 0 \\ 0 & b \end{pmatrix}, \qquad
\begin{pmatrix} a & -b \\ b & a \end{pmatrix}\ (b \neq 0), \qquad
\begin{pmatrix} \lambda & 1 \\ 0 & \lambda \end{pmatrix},
$$

corresponding to real distinct (or diagonalizable repeated) eigenvalues, complex eigenvalues $$a \pm ib$$, and a repeated eigenvalue with only one eigenvector (Hirsch, Smale and Devaney, Chs. 2–3). Since $$e^{tPBP^{-1}} = Pe^{tB}P^{-1}$$, it suffices to exponentiate these. The first one we just did. The other two each teach something.

**Rotation.** Let $$J = \begin{pmatrix} 0 & -1 \\ 1 & 0 \end{pmatrix}$$. Then $$J^2 = -I$$, so the powers of $$J$$ cycle through $$I, J, -I, -J$$. Splitting the series into even and odd terms,

$$
e^{tJ} = \Big(1 - \frac{t^2}{2!} + \frac{t^4}{4!} - \cdots\Big)I + \Big(t - \frac{t^3}{3!} + \cdots\Big)J = \cos t\, I + \sin t\, J = \begin{pmatrix} \cos t & -\sin t \\ \sin t & \cos t \end{pmatrix}.
$$

This is Euler's formula $$e^{it} = \cos t + i\sin t$$ in disguise, with $$J$$ playing the role of $$i$$ (indeed $$a + bi \mapsto aI + bJ$$ embeds $$\mathbb{C}$$ into $$2 \times 2$$ real matrices). For the general complex case, $$\begin{pmatrix} a & -b \\ b & a \end{pmatrix} = aI + bJ$$, and since $$aI$$ commutes with everything, $$e^{t(aI + bJ)} = e^{at}\,e^{btJ}$$: rotation at angular speed $$b$$ combined with growth or decay at rate $$a$$. That is a spiral, and the sign of $$a$$ decides whether it winds in or out.

**Hyperbolic rotation.** For contrast, take $$K = \begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}$$. Now $$K^2 = +I$$, and the same splitting gives

$$
e^{tK} = \cosh t\, I + \sinh t\, K = \begin{pmatrix} \cosh t & \sinh t \\ \sinh t & \cosh t \end{pmatrix}.
$$

Points move along the hyperbolas $$x^2 - y^2 = \text{const}$$. (Physicists know this as a Lorentz boost.) $$K$$ is symmetric, with eigenvalues $$\pm 1$$, so this is the saddle of the first normal form seen in a rotated basis. The single sign difference between $$J^2 = -I$$ and $$K^2 = +I$$ is the whole difference between circles and hyperbolas.

**Shear and nilpotent matrices.** Let $$N = \begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix}$$. Then $$N^2 = 0$$, the series stops after two terms, and

$$
e^{tN} = I + tN = \begin{pmatrix} 1 & t \\ 0 & 1 \end{pmatrix}.
$$

This is a shear. Physically, $$N$$ is the free particle: with state $$(x, v)$$ (position and velocity), the equations $$\dot x = v$$, $$\dot v = 0$$ are exactly $$\frac{d}{dt}(x, v) = N(x, v)$$, and $$e^{tN}(x_0, v_0) = (x_0 + tv_0,\ v_0)$$ is uniform motion. In general, if $$N^m = 0$$, then $$e^{tN}$$ is a polynomial in $$t$$ of degree less than $$m$$. No exponential growth at all, only polynomial drift.

Now the third normal form. Write $$\lambda I + N$$, and notice that $$\lambda I$$ commutes with $$N$$. Then

$$
e^{t(\lambda I + N)} = e^{\lambda t}\,e^{tN} = e^{\lambda t}\begin{pmatrix} 1 & t \\ 0 & 1 \end{pmatrix}.
$$

This is where the mysterious $$t e^{\lambda t}$$ terms from an ODE class come from. A critically damped oscillator $$\ddot x + 2\dot x + x = 0$$ has companion matrix $$\begin{pmatrix} 0 & 1 \\ -1 & -2 \end{pmatrix}$$ with the double eigenvalue $$-1$$ and only one eigenvector, so its solutions are $$(c_1 + c_2 t)e^{-t}$$. The polynomial factor is the shear hiding inside a Jordan block.

I find it satisfying that these three pictures (scaling along axes, spiralling, shearing) exhaust what a linear flow in the plane can do. Every phase portrait in [§1.4 of the vector field post]({% post_url 2026-03-06-Manifold(4)-VectorFields %}) is built out of them.

### 1.4] When does $$e^{A+B} = e^A e^B$$?

The scalar law $$e^{a+b} = e^a e^b$$ comes from the binomial theorem, $$(a + b)^k = \sum_j \binom{k}{j}a^j b^{k-j}$$. For matrices the binomial theorem holds exactly when $$AB = BA$$, and the same proof then gives

$$
AB = BA \quad\Longrightarrow\quad e^{A+B} = e^A e^B.
$$

We have used this twice already ($$aI$$ with $$J$$, $$\lambda I$$ with $$N$$). In particular $$e^{sA}e^{tA} = e^{(s+t)A}$$, which is the group law of the flow.

Without commutativity, it fails. Take $$A = N = \begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix}$$ and $$B = N^\top = \begin{pmatrix} 0 & 0 \\ 1 & 0 \end{pmatrix}$$. Both square to zero, so

$$
e^A e^B = \begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}\begin{pmatrix} 1 & 0 \\ 1 & 1 \end{pmatrix} = \begin{pmatrix} 2 & 1 \\ 1 & 1 \end{pmatrix}.
$$

But $$A + B = K$$, and from §1.3,

$$
e^{A+B} = \begin{pmatrix} \cosh 1 & \sinh 1 \\ \sinh 1 & \cosh 1 \end{pmatrix} \approx \begin{pmatrix} 1.543 & 1.175 \\ 1.175 & 1.543 \end{pmatrix}.
$$

Not even close: the first is not symmetric, the second is. In words: shearing right and then shearing up is a different motion from doing both "at the same time". §2.5 measures the difference.

### 1.5] The determinant of an exponential

> **Theorem.** For every square matrix $$A$$, $$\det e^{A} = e^{\mathrm{tr}\,A}$$.

*Proof 1 (algebraic).* Over $$\mathbb{C}$$, every matrix is similar to an upper triangular matrix $$T$$ with the eigenvalues $$\lambda_1, \dots, \lambda_n$$ on the diagonal (Schur). Powers of an upper triangular matrix are upper triangular, with diagonal entries $$\lambda_i^k$$. So $$e^{T}$$ is upper triangular with diagonal entries $$e^{\lambda_i}$$, and

$$
\det e^A = \det e^T = \prod_i e^{\lambda_i} = e^{\sum_i \lambda_i} = e^{\mathrm{tr}\,A}.
$$

*Proof 2 (dynamical).* Let $$f(t) = \det e^{tA}$$. By the group law and multiplicativity of the determinant, $$f(t + h) = f(t)\,\det e^{hA}$$. For small $$h$$, $$e^{hA} = I + hA + O(h^2)$$, and expanding the determinant, $$\det(I + hA) = 1 + h\,\mathrm{tr}\,A + O(h^2)$$ (the only terms linear in $$h$$ come from the diagonal). So

$$
f'(t) = \lim_{h\to 0}\frac{f(t)\big(\det e^{hA} - 1\big)}{h} = \mathrm{tr}(A)\,f(t), \qquad f(0) = 1,
$$

which forces $$f(t) = e^{t\,\mathrm{tr}A}$$. $$\square$$

I prefer the second proof, because it says what the theorem *means*. The determinant of $$e^{tA}$$ is the factor by which the flow scales volume, and $$\mathrm{tr}\,A = \sum_i \frac{\partial (Ax)_i}{\partial x^i}$$ is the divergence of the linear field $$X(x) = Ax$$. So the theorem says: **volume grows at a rate equal to the divergence**. This is the linear case of $$\mathcal{L}_X\mu = (\operatorname{div}X)\,\mu$$ from §3.5 of the [vector field post]({% post_url 2026-03-06-Manifold(4)-VectorFields %}), and of the Liouville-type computation in its §4.3. It also explains why a Gaussian pushed through $$e^{tA}$$ has its peak height scaled by $$e^{-t\,\mathrm{tr}A}$$.

A few consequences are worth writing down, because we'll use all of them in §2.

- $$\det e^A > 0$$ always. So a real matrix with negative determinant, like the reflection $$\mathrm{diag}(1, -1)$$, is never the exponential of a real matrix. (Again a flow fact: flows preserve orientation.)
- If $$\mathrm{tr}\,A = 0$$, then $$\det e^{tA} = 1$$ for all $$t$$. Trace-free linear fields have volume-preserving flows.
- If $$A^\top = -A$$ (skew-symmetric), then $$(e^{A})^\top = e^{A^\top} = e^{-A} = (e^A)^{-1}$$, so $$e^A$$ is orthogonal. And since the diagonal of a skew-symmetric matrix is zero, $$\mathrm{tr}\,A = 0$$, hence $$\det e^A = 1$$: $$e^A$$ is a rotation.

### 1.6] An aside: rotations in neural state space

The last bullet is the mathematical heart of jPCA, which I wrote about in [a research post]({% post_url 2025-08-16-Research(1)-jPCA %}). jPCA fits motor cortex population activity with $$\dot x = Mx$$, where $$M$$ is constrained to be skew-symmetric. Then $$\frac{d}{dt}|x|^2 = 2x^\top M x = 0$$ (a skew-symmetric quadratic form vanishes, since $$x^\top Mx = (x^\top M x)^\top = -x^\top Mx$$), so the norm of the state is conserved, and the flow $$e^{tM}$$ is a rotation. The eigenvalues of $$M$$ come in pairs $$\pm i\omega_k$$, and $$e^{tM}$$ rotates each invariant plane at its own frequency $$\omega_k$$. The "jPC planes" are exactly these planes. Reading this post backwards, a skew-symmetric matrix is an element of the Lie algebra $$\mathfrak{so}(n)$$, and jPCA is fitting a one-parameter subgroup of rotations to neural data. That is where we go next.

---

## 2] Lie groups: from the algebra to the group

### 2.1] Matrix groups and their Lie algebras

Many of the groups we care about sit inside $$\mathrm{GL}(n, \mathbb{R})$$, the invertible $$n\times n$$ matrices: the special linear group $$\mathrm{SL}(n) = \{\det = 1\}$$, the orthogonal group $$\mathrm{O}(n) = \{Q^\top Q = I\}$$, the rotation group $$\mathrm{SO}(n) = \mathrm{O}(n)\cap\mathrm{SL}(n)$$. For a closed subgroup $$G \subseteq \mathrm{GL}(n)$$, the Lie algebra can be defined concretely as

$$
\mathfrak{g} = \{X \in \mathbb{R}^{n\times n} : e^{tX} \in G \text{ for all } t \in \mathbb{R}\},
$$

and it agrees with the tangent space $$T_IG$$ (Hall, Ch. 3). Let's compute two of them, because §1.5 does all the work.

**$$\mathfrak{sl}(n)$$.** If $$e^{tX} \in \mathrm{SL}(n)$$ for all $$t$$, then $$1 = \det e^{tX} = e^{t\,\mathrm{tr}X}$$ for all $$t$$, so $$\mathrm{tr}\,X = 0$$. Conversely, $$\mathrm{tr}\,X = 0$$ gives $$\det e^{tX} = 1$$. So $$\mathfrak{sl}(n)$$ is the trace-free matrices.

**$$\mathfrak{so}(n)$$.** If $$\gamma(t)$$ is a curve in $$\mathrm{O}(n)$$ with $$\gamma(0) = I$$ and $$\dot\gamma(0) = X$$, differentiating $$\gamma^\top\gamma = I$$ at $$t = 0$$ gives $$X^\top + X = 0$$. Conversely, by §1.5, $$e^{tX}$$ is a rotation whenever $$X$$ is skew-symmetric. So $$\mathfrak{so}(n)$$ is the skew-symmetric matrices, of dimension $$n(n-1)/2$$.

The pattern is "linearize the defining equation at $$I$$". A multiplicative constraint on the group ($$\det = 1$$, $$Q^\top Q = I$$) becomes a linear constraint on the algebra ($$\mathrm{tr} = 0$$, $$X^\top + X = 0$$), and the exponential carries one back to the other.

### 2.2] One-parameter subgroups

A **one-parameter subgroup** of $$G$$ is a smooth group homomorphism $$\varphi: (\mathbb{R}, +) \to G$$, so $$\varphi(0) = I$$ and $$\varphi(s + t) = \varphi(s)\varphi(t)$$. The exponential produces one from every $$X \in \mathfrak{g}$$, namely $$t \mapsto e^{tX}$$. The converse is the statement that makes the exponential *the* canonical map:

> **Theorem.** Every one-parameter subgroup of a matrix Lie group has the form $$\varphi(t) = e^{tX}$$ for a unique $$X \in \mathfrak{g}$$, namely $$X = \varphi'(0)$$.

*Proof (for smooth $$\varphi$$).* Differentiate $$\varphi(t + s) = \varphi(t)\varphi(s)$$ in $$s$$ at $$s = 0$$:

$$
\varphi'(t) = \varphi(t)\,\varphi'(0) = \varphi(t)X, \qquad \varphi(0) = I.
$$

This is a linear matrix ODE, and $$e^{tX}$$ solves it with the same initial condition. By uniqueness (§1.1, applied column by column), $$\varphi(t) = e^{tX}$$. $$\square$$

(Hall proves the stronger statement that continuity alone suffices; Hall, Ch. 2.)

Look at the ODE $$\varphi' = \varphi X$$ again. It says that $$\varphi$$ is an integral curve, through $$I$$, of the vector field $$g \mapsto gX$$ on $$G$$. This field is **left-invariant**: left multiplication by any $$h \in G$$ carries its value at $$g$$ to its value at $$hg$$. Every $$X \in \mathfrak{g}$$ extends uniquely to such a field, by translating $$X$$ from the identity to every other point. So we have, for matrix groups,

$$
e^{X} = \text{time-1 flow, starting at } I, \text{ of the left-invariant vector field generated by } X.
$$

For an abstract Lie group (one not given as matrices), this sentence is the *definition* of $$\exp: \mathfrak{g}\to G$$ (Lee, Ch. 20). And it is the same picture as §2.3 of the [vector field post]({% post_url 2026-03-06-Manifold(4)-VectorFields %}): a one-parameter group of transformations is generated by its velocity at $$t = 0$$. In the group setting, the "transformations" are left multiplications, and the generator lives in $$\mathfrak{g}$$.

### 2.3] Rotations in 3D: $$\mathfrak{so}(3)$$ and Rodrigues' formula

$$\mathfrak{so}(3)$$ is three-dimensional, and there is a pleasant way to identify it with $$\mathbb{R}^3$$. Send $$\omega = (\omega_1, \omega_2, \omega_3)$$ to

$$
[\omega]_\times = \begin{pmatrix} 0 & -\omega_3 & \omega_2 \\ \omega_3 & 0 & -\omega_1 \\ -\omega_2 & \omega_1 & 0 \end{pmatrix},
\qquad [\omega]_\times v = \omega\times v.
$$

So a skew-symmetric $$3\times 3$$ matrix *is* a cross product with a fixed vector. Physically, if $$R(t)$$ is the orientation of a spinning rigid body, then $$\dot R R^{-1}$$ is skew-symmetric (differentiate $$RR^\top = I$$), and it equals $$[\omega]_\times$$ with $$\omega$$ the angular velocity. A body spinning at constant angular velocity has $$R(t) = e^{t[\omega]_\times}R(0)$$. The exponential is the passage from "how fast and around which axis" to "where the body has turned to".

To compute it, write $$\omega = \theta k$$ with $$|k| = 1$$, and let $$K = [k]_\times$$. Using the vector identity $$k\times(k\times v) = k(k\cdot v) - v$$,

$$
K^2 = kk^\top - I, \qquad K^3 = K(kk^\top - I) = (Kk)k^\top - K = -K,
$$

since $$Kk = k\times k = 0$$. So the powers of $$K$$ cycle with a sign, just like $$J$$ in §1.3: $$K^3 = -K$$, $$K^4 = -K^2$$, and so on. Collecting odd and even powers in the series for $$e^{\theta K}$$,

$$
\boxed{\ e^{\theta K} = I + \sin\theta\,K + (1 - \cos\theta)\,K^2\ }
$$

This is **Rodrigues' formula**. Let's check it on the $$z$$-axis, $$k = (0, 0, 1)$$. Then $$K = \begin{pmatrix} 0 & -1 & 0 \\ 1 & 0 & 0 \\ 0 & 0 & 0\end{pmatrix}$$, $$K^2 = \mathrm{diag}(-1, -1, 0)$$, and

$$
e^{\theta K} = \begin{pmatrix} 1 - (1 - \cos\theta) & -\sin\theta & 0 \\ \sin\theta & 1 - (1 - \cos\theta) & 0 \\ 0 & 0 & 1\end{pmatrix} = \begin{pmatrix} \cos\theta & -\sin\theta & 0 \\ \sin\theta & \cos\theta & 0 \\ 0 & 0 & 1\end{pmatrix},
$$

rotation by $$\theta$$ around the $$z$$-axis, as it should be. Applied to a vector $$v$$, the formula splits $$v$$ into its component along $$k$$ (fixed) and its component perpendicular to $$k$$ (rotated in the plane spanned by $$v_\perp$$ and $$k\times v$$). Rodrigues' formula is what robotics and computer vision code uses to turn an axis-angle vector into a rotation matrix.

Is every rotation an exponential here? Yes. A rotation $$R \in \mathrm{SO}(3)$$ has eigenvalue $$1$$ (its eigenvalues have modulus one and product one, and complex ones come in conjugate pairs, so with three of them a real eigenvalue $$1$$ must appear). The eigenvector is the axis $$k$$, $$R$$ rotates the orthogonal plane by some angle $$\theta$$, and $$R = e^{\theta K}$$. So $$\exp: \mathfrak{so}(3)\to\mathrm{SO}(3)$$ is onto. It is far from injective, though: $$\theta$$ and $$\theta + 2\pi$$ give the same rotation, and at $$\theta = \pi$$ the axes $$k$$ and $$-k$$ do too. Restricting to the closed ball $$|\omega| \le \pi$$ hits every rotation, once in the interior and twice (antipodally) on the boundary sphere. That gives the classical picture of $$\mathrm{SO}(3)$$ as a solid ball with antipodal boundary points glued, which is $$\mathbb{RP}^3$$.

### 2.4] A group element that is not an exponential

For $$\mathrm{SO}(3)$$ everything was reachable. It is tempting to guess that this is always the case for connected groups. It is not, and $$\mathrm{SL}(2, \mathbb{R})$$ gives the classic counterexample.

> **Claim.** $$A = \begin{pmatrix} -2 & 0 \\ 0 & -1/2 \end{pmatrix} \in \mathrm{SL}(2, \mathbb{R})$$, but $$A \neq e^{X}$$ for every $$X \in \mathfrak{sl}(2, \mathbb{R})$$.

*Proof.* We show that $$\mathrm{tr}\,e^X \ge -2$$ for every trace-free real $$2\times 2$$ matrix $$X$$, while $$\mathrm{tr}\,A = -5/2$$. By Cayley–Hamilton, $$X^2 - (\mathrm{tr}X)X + (\det X)I = 0$$, which for $$\mathrm{tr}\,X = 0$$ reads $$X^2 = -(\det X)\,I$$. Three cases:

- $$\det X < 0$$. Then $$X$$ has real eigenvalues $$\pm\mu$$ with $$\mu = \sqrt{-\det X} > 0$$, so $$e^X$$ has eigenvalues $$e^{\pm\mu}$$ and $$\mathrm{tr}\,e^X = 2\cosh\mu > 2$$.
- $$\det X > 0$$. Then the eigenvalues are $$\pm i\beta$$ with $$\beta = \sqrt{\det X}$$, so $$e^X$$ has eigenvalues $$e^{\pm i\beta}$$ and $$\mathrm{tr}\,e^X = 2\cos\beta \in [-2, 2]$$.
- $$\det X = 0$$. Then $$X^2 = 0$$, so $$e^X = I + X$$ and $$\mathrm{tr}\,e^X = 2$$.

In all cases $$\mathrm{tr}\,e^X \ge -2 > -5/2$$. $$\square$$

The same argument shows that $$\begin{pmatrix} -1 & 1 \\ 0 & -1 \end{pmatrix}$$ is also missed: trace $$-2$$ forces the second case with $$\cos\beta = -1$$, so $$\beta$$ is an odd multiple of $$\pi$$, the eigenvalues $$\pm i\beta$$ of $$X$$ are distinct, $$X$$ is diagonalizable over $$\mathbb{C}$$, and $$e^X = -I$$, not a non-diagonalizable matrix.

This surprised me when I first saw it, because $$\mathrm{SL}(2, \mathbb{R})$$ is connected, and the exponential is a diffeomorphism near $$0$$ (its differential at $$0$$ is the identity, since $$e^{tX} = I + tX + O(t^2)$$). Connectedness does give something weaker: the image of $$\exp$$ contains a neighborhood $$U$$ of $$I$$, the subgroup generated by $$U$$ is open, an open subgroup is also closed (its complement is a union of cosets, each open), so in a connected group it is everything. **Every element of a connected Lie group is a finite product of exponentials.** For our $$A$$, two suffice:

$$
A = (-I)\begin{pmatrix} 2 & 0 \\ 0 & 1/2\end{pmatrix} = e^{\pi J}\,\exp\begin{pmatrix} \ln 2 & 0 \\ 0 & -\ln 2\end{pmatrix}.
$$

Rotate by half a turn, then stretch. Each step is a one-parameter subgroup, but no single one-parameter subgroup does both. For compact connected groups like $$\mathrm{SO}(n)$$ or $$\mathrm{U}(n)$$, the exponential is onto (Hall, Ch. 11). §4 will give a geometric reason why compactness helps.

### 2.5] Not a homomorphism: the Baker–Campbell–Hausdorff formula

§1.4 showed $$e^X e^Y \neq e^{X+Y}$$ in general. For $$X, Y$$ near $$0$$, $$e^Xe^Y$$ is still near $$I$$, so it is $$e^Z$$ for some $$Z$$ near $$0$$, and we can ask what $$Z$$ is. Let's find the first correction by hand. To second order,

$$
e^Xe^Y = \Big(I + X + \tfrac{1}{2}X^2\Big)\Big(I + Y + \tfrac{1}{2}Y^2\Big) = I + X + Y + \tfrac{1}{2}X^2 + XY + \tfrac{1}{2}Y^2 + \cdots.
$$

Try $$Z = X + Y + C$$ with $$C$$ of second order. Then

$$
e^{Z} = I + X + Y + C + \tfrac{1}{2}(X + Y)^2 + \cdots = I + X + Y + C + \tfrac{1}{2}\big(X^2 + XY + YX + Y^2\big) + \cdots.
$$

Matching the second-order terms, $$C + \frac{1}{2}(XY + YX) = XY$$, so $$C = \frac{1}{2}(XY - YX) = \frac{1}{2}[X, Y]$$. Continuing the bookkeeping gives the **Baker–Campbell–Hausdorff formula**

$$
\log\big(e^Xe^Y\big) = X + Y + \frac{1}{2}[X, Y] + \frac{1}{12}\Big([X, [X, Y]] + [Y, [Y, X]]\Big) + \cdots
$$

(Hall, Ch. 5). The remarkable part is not the coefficients but the shape: **every correction term is built from commutators**. So the group multiplication near the identity is completely determined by the vector space $$\mathfrak{g}$$ together with the bracket. This is why the Lie algebra, a linear object, knows so much about the group, a curved one.

A cleaner way to see the bracket is the group commutator. Expanding each factor to second order and multiplying out (the first-order terms cancel, and of the second-order terms only $$XY - YX$$ survives),

$$
e^{sX}e^{tY}e^{-sX}e^{-tY} = I + st\,[X, Y] + O\big((|s| + |t|)^3\big).
$$

Go forward along $$X$$, forward along $$Y$$, back along $$X$$, back along $$Y$$: we miss the identity by $$st[X, Y]$$. This is the group version of the parallelogram that fails to close in §3.3 of the [vector field post]({% post_url 2026-03-06-Manifold(4)-VectorFields %}). Everyday example: hold a book in front of you, rotate it a quarter turn about a vertical axis, then a quarter turn about a horizontal one, and compare with doing it in the other order. The two final positions differ, and for small angles the difference is a rotation about the third axis, because in $$\mathfrak{so}(3)$$, $$[[e_1]_\times, [e_2]_\times] = [e_1\times e_2]_\times = [e_3]_\times$$. Commutators of rotations about $$x$$ and $$y$$ produce rotation about $$z$$. (This is also how we parallel park: two motions that can't move the car sideways combine, through their bracket, into one that does.)

### 2.6] Going back: the logarithm

Since the differential of $$\exp$$ at $$0$$ is the identity, the inverse function theorem gives a local inverse $$\log$$ near $$I$$. For matrices near $$I$$ it is the familiar series

$$
\log(I + B) = B - \frac{B^2}{2} + \frac{B^3}{3} - \cdots, \qquad \|B\| < 1.
$$

Globally, §2.4 tells us $$\log$$ can't always exist, and §2.3 tells us it can't always be unique. There is one family where everything is perfect: symmetric positive definite matrices. If $$S = Q\Lambda Q^\top$$ with all $$\lambda_i > 0$$, then $$\log S = Q\,\mathrm{diag}(\log\lambda_i)\,Q^\top$$ is the unique symmetric matrix with $$e^{\log S} = S$$, and $$\exp$$ is a diffeomorphism from symmetric matrices onto SPD matrices. This one fact powers most of the [SPD post]({% post_url 2026-02-26-GeoMumble(5)-spd %}).

---

## 3] A short note on the Riemannian exponential map

The third "exp" looks the least like the other two, so let's state it and then see what it shares with them. On a Riemannian manifold $$(M, g)$$ (see the [metric post]({% post_url 2026-02-24-Manifold(X)-metric %}) and the [connection post]({% post_url 2026-02-13-Manifold(X+1)-connection %})), for each $$v \in T_pM$$ let $$\gamma_v$$ be the geodesic with $$\gamma_v(0) = p$$ and $$\dot\gamma_v(0) = v$$. Define

$$
\exp_p(v) = \gamma_v(1).
$$

In words: shoot off from $$p$$ in the direction $$v$$, walk straight (in the sense of the [geodesics post]({% post_url 2026-02-08-GeoMumble(4)-geodesics %}), with no sideways acceleration) for one unit of time, and see where we land. Since walking twice as fast covers the same path in half the time, $$\gamma_{tv}(1) = \gamma_v(t)$$, so $$t\mapsto\exp_p(tv)$$ traces the geodesic itself. Also, $$\frac{d}{dt}\big|_{t=0}\exp_p(tv) = v$$, so $$d(\exp_p)_0 = \mathrm{id}$$, and $$\exp_p$$ is a diffeomorphism from a small ball in $$T_pM$$ onto a neighborhood of $$p$$ (do Carmo, Ch. 3). The resulting coordinates are **normal coordinates**: the coordinates of the point we reach are the initial velocity we used to get there.

**Example: the sphere.** On the unit sphere $$S^2 \subset \mathbb{R}^3$$, geodesics are great circles, and for $$v \neq 0$$ tangent at $$p$$,

$$
\exp_p(v) = \cos|v|\;p + \sin|v|\;\frac{v}{|v|}.
$$

(Check: at $$|v| \to 0$$ this is $$p$$, the curve $$t\mapsto\cos(t|v|)p + \sin(t|v|)v/|v|$$ lies on the sphere because $$p \perp v$$, and its velocity at $$t = 0$$ is $$v$$.) Every $$v$$ of length $$\pi$$ lands on the antipode $$-p$$: the whole circle of radius $$\pi$$ in $$T_pS^2$$ collapses to one point. Lengths $$|v| > \pi$$ wrap around and reach points that are closer along another great circle. So $$\exp_p$$ is onto but stops being injective, much like the $$\mathrm{SO}(3)$$ picture in §2.3. This is how the world map in an azimuthal equidistant projection works (the UN emblem is one): distances and directions from the center are exact, and the antipode is smeared over the outer circle.

Two big theorems are worth knowing by name. **Hopf–Rinow**: if $$M$$ is complete as a metric space, then $$\exp_p$$ is defined on all of $$T_pM$$, and any two points are joined by a length-minimizing geodesic, so in particular $$\exp_p$$ is onto (do Carmo, Ch. 7). **Cartan–Hadamard**: if in addition $$M$$ is simply connected with nonpositive sectional curvature, then $$\exp_p$$ is a diffeomorphism from $$T_pM$$ onto $$M$$ (do Carmo, Ch. 7). The SPD manifold with its affine-invariant metric is a Cartan–Hadamard manifold, which is why its logarithm is global. How the differential of $$\exp_p$$ behaves away from $$0$$ (how nearby geodesics spread) is the subject of Jacobi fields, in [this post]({% post_url 2026-04-04-Manifold(X+3)-jacobi %}).

---

## 4] Three exponentials, one idea

Here is the dictionary.

| | Infinitesimal object | Flow | $$\exp$$ is |
|---|---|---|---|
| Linear ODE | matrix $$A$$ | $$\dot x = Ax$$ on $$\mathbb{R}^n$$ | time-1 map $$x_0 \mapsto e^{A}x_0$$ |
| Lie group | $$X \in \mathfrak{g}$$ | left-invariant field $$\dot g = gX$$ on $$G$$ | time-1 point of the flow from $$I$$ |
| Riemannian | $$v \in T_pM$$ | geodesic equation (a flow on $$TM$$) | base point at time 1, starting from $$(p, v)$$ |

The first two rows are literally the same for matrix groups: the left-invariant field $$g\mapsto gX$$ is a *linear* vector field on the space of matrices, so its flow is matrix multiplication by $$e^{tX}$$. The Lie group exponential of a matrix group is the matrix exponential, restricted to $$\mathfrak{g}$$.

The third row needs a second-order equation, $$\nabla_{\dot\gamma}\dot\gamma = 0$$. Written as a first-order system on the tangent bundle (position and velocity together, just like the free particle $$N$$ of §1.3), it is the flow of a vector field on $$TM$$, called the geodesic flow. $$\exp_p(v)$$ is the position component of that flow at time 1.

**When do the Lie and Riemannian exponentials agree?** Put a Riemannian metric on a Lie group $$G$$. If the metric is **bi-invariant** (unchanged by both left and right multiplication), then the Levi-Civita connection on left-invariant fields is $$\nabla_XY = \frac{1}{2}[X, Y]$$, by the Koszul formula. In particular $$\nabla_XX = 0$$, so the integral curves of left-invariant fields, which are the one-parameter subgroups, are geodesics. Hence $$\exp_I = \exp$$ on $$\mathfrak{g} = T_IG$$. Compact groups always carry a bi-invariant metric (for $$\mathrm{SO}(n)$$, $$\langle X, Y\rangle = \mathrm{tr}(X^\top Y)$$ works), and compact manifolds are complete, so Hopf–Rinow makes $$\exp_I$$ onto. That is the geometric reason the Lie exponential of a compact connected group is surjective, which we promised at the end of §2.4.

And $$\mathrm{SL}(2, \mathbb{R})$$? It has no bi-invariant Riemannian metric at all (a connected Lie group has one only if it is a product of a compact group and an abelian one, and $$\mathrm{SL}(2,\mathbb{R})$$ is neither). Any left-invariant metric on it is complete, so the Riemannian $$\exp_I$$ *is* onto, but its geodesics through $$I$$ are no longer the curves $$e^{tX}$$. The one-parameter subgroups fail to be geodesics for every metric we could choose, and that mismatch is where the matrix $$\mathrm{diag}(-2, -1/2)$$ of §2.4 slips through.

**SPD matrices** sit in between. They are not a group under multiplication, but the affine-invariant metric is invariant under $$A \mapsto MAM^\top$$, and at the identity its geodesics are $$t\mapsto e^{tV}$$ with $$V$$ symmetric. So at $$I$$ the Riemannian exponential is the matrix exponential, and at a general point $$A$$ it is the matrix exponential moved over by the symmetry,

$$
\exp_A(V) = A^{1/2}\exp\big(A^{-1/2}VA^{-1/2}\big)A^{1/2}.
$$

The [SPD post]({% post_url 2026-02-26-GeoMumble(5)-spd %}) works this out.

To close the loop, let me return to the opening sentence: "exponential map as dynamical flow". I think the most useful way to remember all of this is that $$\exp$$ is never really about the power series. It is about letting a velocity act for one unit of time in a space where "keep going in the same direction" has a meaning. In $$\mathbb{R}^n$$ with a linear field, the field itself says how to keep going. In a group, left translation says it. On a Riemannian manifold, the connection says it. The power series is what we get when the space happens to be made of matrices.

---

## References

- B. C. Hall, *Lie Groups, Lie Algebras, and Representations*, 2nd ed. Ch. 2 (the matrix exponential, one-parameter subgroups), Ch. 3 (Lie algebras of matrix Lie groups), Ch. 5 (the Baker–Campbell–Hausdorff formula), Ch. 11 (compact groups and surjectivity of the exponential).
- J. M. Lee, *Introduction to Smooth Manifolds*, 2nd ed. Ch. 9 (flows), Ch. 20 (the exponential map of a Lie group, one-parameter subgroups).
- M. W. Hirsch, S. Smale and R. L. Devaney, *Differential Equations, Dynamical Systems, and an Introduction to Chaos*. Chs. 2–3 (planar linear systems and their canonical forms) and the chapters on higher-dimensional linear systems.
- M. P. do Carmo, *Riemannian Geometry*. Ch. 3 (geodesics, the exponential map, normal neighborhoods), Ch. 7 (Hopf–Rinow and Cartan–Hadamard).
- S. H. Strogatz, *Nonlinear Dynamics and Chaos*. Ch. 5 (linear systems and phase portraits).

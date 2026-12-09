---
layout: post
title: 'The Dance of Space: Geom/Topo/Dynam Mumble(5): Symmetric Positive Definite Matrix'
date: 2026-02-26 14:58:02
description: SPD, Riemannian/Information Geometry, Optimal Transport
series: The Dance of Space
# thumbnail: /assets/img/blogs/spd.png
tags: 
    - "Manifold"
    - "Differential Geometry"
categories: 
    - "Brain-Computer Interface"
featured: false
related_posts: true
related_publications: true
citation: true
math: true
toc:
  beginning: true
  sidebar: left
---

We've talked about the collection of positive definite matrices on several occasions already, each time focusing on different facets. On [the post]({% post_url 2026-02-23-Manifold(5)-Lie %}) on Lie group/algebra, 
I explained that it is not a Lie group but a smooth manifold, and then in [the later post]({% post_url 2026-02-24-Manifold(X)-metric %}), we saw that by introducing Riemannian metric we could turn 

$$
\mathrm{SPD}(n)
= \{ A \in \mathbb{R}^{n \times n} \mid A^\top = A,\; A > 0 \}.
$$

into a Riemannian manifold, upon which we could calculate distance and geodesics. Specifically, we spent sometime going over the computation of affine invariant distance:

$$
d(A,B)
= \left\|
\log\left(A^{-1/2} B A^{-1/2}\right)
\right\|_F = \left(
\sum_{i=1}^n (\log \lambda_i)^2
\right)^{1/2}.
$$

where $$\lambda_i$$ are eigenvalues of $$A^{-1}B$$. 

In this blog, I want to dive in a little deeper into this Riemannian manifold with the affine-invariant metric. 

One more time, to recall the geometry of $$\mathrm{SPD}(n)$$

Let

$$
\mathrm{SPD}(n)
= \{ A \in \mathbb{R}^{n\times n} \mid A^\top = A,\; A > 0 \}.
$$

This is a smooth manifold of dimension $$\frac{n(n+1)}{2}$$.

It can be identified with the symmetric space

$$
\mathrm{SPD}(n)
\cong
\mathrm{GL}(n)/\mathrm{O}(n).
$$

Let's start by figuring out where the affine-invariant metric comes from.  

---

## 1] Deriving the Affine-Invariant Metric from First Principles

We want a Riemannian metric satisfying the following properties:

1. Smoothness
2. Positive definiteness
3. Invariance under congruence transformations

$$
A \mapsto M A M^\top
\quad \text{for } M \in \mathrm{GL}(n).
$$

This invariance is the key principle. Sidenote: this is different from similarity transformation ($$A \mapsto M A M^{-1}
\quad \text{for } M \in \mathrm{GL}(n)$$).

Why do we need such invariance under congruence? Because SPD matrices represent quadratic forms.

If a quadratic form is $$q(x) = x^\top A x$$ and we change coordinates $$y = Mx$$, then $$q(y) = x^\top (M^\top A M) x$$. Up to swapping left/right order, this is exactly congruence.

Consequently, congruence encodes the change of coordinates for quadratic forms. And we want the metric to be invariance under such coordinate changes. 

On the other hand, it's not hard to show that SPD stay SPD under congruence. Why? Let $$A \in \mathrm{SPD}(n)$$. Then for any nonzero vector $$x$$,

$$
x^\top (M A M^\top) x
= (M^\top x)^\top A (M^\top x).
$$

Since $$M^\top x \neq 0$$ whenever $$x \neq 0$$ ($$M$$ is invertible), this is strictly positive. So:

$$
M A M^\top \in \mathrm{SPD}(n).
$$

Thus $$\mathrm{SPD}(n)$$ is closed under congruence transformations.

---
Before we continue, it's worth clarifying what "affine-invariant metric" mean. We say the metric is `affine-invariant` if:

$$
d(A,B)
= d(M A M^\top,\; M B M^\top), \forall M \in GL(n)
$$

(should this be actually termed "congruence-invariant"? )

Meaning:

> Distance does not depend on the coordinate system.

that means if we reparameterize space (this is the underlying vector space of $$x, y$$, not the ambient space where $$\mathrm{SPD}(n)$$ lives) by any invertible linear map, such defined distances between SPD matrices will remain unchanged. This is one key property we want to acquire. 

Consequently, in some sense this is the “right” symmetry. Because SPD matrices encode:

- Inner products
- Covariance matrices
- Metrics on vector spaces

Changing basis of the underlying vector space

$$
v \mapsto M v
$$

should not change intrinsic geometry. So the natural symmetry group acting on SPD is:

$$
A \mapsto M A M^\top.
$$

This also explains why we do not use similarity invariance. Notice that similarity preserves eigenvalues (not proved here), whereas congruence preserves:

- Positive definiteness
- Inertia (Sylvester’s law)

But eigenvalues change under congruence. In other words, congruence corresponds to changing coordinates in the domain, not changing the linear operator as a map. $$\mathrm{SPD}$$ matrices are not being viewed as operators; they are being viewed as quadratic forms. This distinction is crucial.

Back to our goal. Now we are clear that we ideally require invariance under congruence. Notice that $$\mathrm{SPD}(n)$$ is an open subset of symmetric matrices, so at any point $$A \in \mathrm{SPD}(n)$$,

$$
T_A \mathrm{SPD}(n)
= \mathrm{Sym}(n),
$$

the space of symmetric matrices (I'll leave it to the readers for the proof). So tangent vectors are symmetric matrices $$H,K$$, and then our goal is to find $$g_A(H, K)$$ that depends smoothly on $$A \in \mathrm{SPD}(n)$$.

Because of invariance, it suffices to define the metric at $$I$$ (echoeing the definition of Lie derivative). Why? Any $$A \in \mathrm{SPD}(n)$$ can be sent to $$I$$ by congruence of $$A^{-1/2}$$. Thus, if we know the metric at $$I$$, invariance determines it everywhere.

Then, we want the metric at identity to be invariant under the stabilizer group: $$I \rightarrow QIQ^\top = I$$, where $$Q \in O(n)$$, so the metric must satisfy

$$
g_I(H,K) = g_I(QHQ^\top, QKQ^\top)
$$

What bilinear forms on symmetric matrices have this invariance? By representation theory (or symmetry reasoning) the only such inner product (up to scaling) is:

$$
g_I(H,K)
= \mathrm{tr}(HK).
$$

This is $$\mathrm{O}(n)$$-invariant (check it yourself) and there's no other alternative.

Finally, to transport this inner product using congruence, given $$A \in \mathrm{SPD}(n)$$, transport back to $$I$$ via:

$$
H \mapsto A^{-1/2} H A^{-1/2}.
$$

Consequently, we define:

$$
g_A(H,K)
= \mathrm{tr}\!\left(
A^{-1/2} H A^{-1} K A^{-1/2}
\right).
$$

Consequently, the final metric is of the form

$$
\boxed{
g_A(H,K)
= \mathrm{tr}(A^{-1} H A^{-1} K)
}
$$

This is indeed the **affine-invariant Riemannian metric** we saw above.

To prove that it's indeed a Riemannian metric, we need to prove that it varies smoothly over the input domain...

---


## 2] Distance and Geodesics
Using symmetry again, because the metric is affine-invariant, we can move $$A$$ to identity without changing distance. Define $$C = A^{-1/2}BA^{-1/2}$$, then

$$
d(A, B) = d(I, C)
$$

Consequently, we only need distance from identity, which we know specifically the metric, jus the Frobenius:

$$
g_I(H, K) = tr(HK)
$$

So near identity, the manifold looks Euclidean. Now consider the exponential curve (just matrix exponential for now, not apriori the exponential map per se):

$$
\gamma(t) = \exp(tX)
$$

which means 

$$
\dot{\gamma}(t) = \gamma(t)X
$$

We then compute its speed: 

$$
||\dot{\gamma}(t)||^2_{\gamma(t)} = tr(\gamma(t)^{-1}\dot{\gamma}(t)\gamma(t)^{-1}\dot{\gamma}(t))
$$

But since 

$$
\gamma^{-1}(t)\dot{\gamma}(t) = X
$$

we obtain that 

$$
||\dot{\gamma}(t)||^2_{\gamma(t)} = tr(X^2)
$$

which means the speed is constant, and that leads naturally to the fact that the exponential curves are geodesics.

From the above it's easy to deduce the geodesic from $$I$$ to any $$C \in \mathrm{SPD(n)}$$: Write $$C = Q\Lambda Q^\top$$, with eigenvalues $$\lambda_i > 0$$. Then define $$X = Q diag(log(\lambda_i)) Q^\top$$. Consequently $$C = exp(X)$$. So the geodesic from identity to $$C$$ is 

$$
\gamma(t) = exp(tX)
$$

Because it's constant speed from $$t = 0$$ to $$t = 1$$, the length of such geodesic is:

$$
\sqrt{tr(X^2)}
$$

Since $$X = Q diag(log(\lambda_i)) Q^\top$$, we obtain

$$
tr(X^2) = \sum_{1}^{n}log(\lambda_i)^2
$$

thus

$$
d(A, B)= \sqrt{\sum_{1}^{n}log(\lambda_i)^2}
$$

where $$\lambda_i$$ are eigenvalues of $$A^{-1}B$$. 

In short, what really happened here conceptually is that symmetry forced the metric, and the metric made the exponential map natural. Based on affine invariance, everything was reduced to identity at which the geometry is close to Euclidean. Logarithm linearizes multiplicative structure, so the geometry becomes Euclidean in log-eigenvalue coordinates.

Two remarks before moving on, because the argument above goes a little fast.

First, the eigenvalues. The matrix $$C = A^{-1/2}BA^{-1/2}$$ is SPD, and it is similar to $$A^{-1}B$$, since $$C = A^{1/2}\,(A^{-1}B)\,A^{-1/2}$$. Similar matrices have the same eigenvalues, so the $$\lambda_i$$ in the formula (the eigenvalues of $$C$$) are the eigenvalues of $$A^{-1}B$$. In particular those are real and positive, even though $$A^{-1}B$$ itself is usually not symmetric. In practice we never need to form $$A^{-1/2}$$: the $$\lambda_i$$ are the solutions of the generalized eigenvalue problem $$Bv = \lambda Av$$.

Second, constant speed is not the same as straight. A circle traversed at unit speed in the plane has constant speed and is certainly not a geodesic. What the computation shows is that $$\exp(tX)$$, $$t\in[0, 1]$$, is *a* curve from $$I$$ to $$C$$ of length $$\sqrt{\mathrm{tr}(X^2)}$$, so $$d(I, C)\le\|\log C\|_F$$. That this curve is the shortest one, so that the inequality is an equality, is exactly the statement that exponential curves solve the geodesic equation. This bothered me the first time I went through the argument, and §3 below proves it in two ways. Granting it for now, here is a quick example.

**Example.** Take $$A = I$$ and $$B = \mathrm{diag}(4, 9)$$. Then $$\lambda = 4, 9$$ and

$$
d(I, B) = \sqrt{(\ln 4)^2 + (\ln 9)^2}\approx\sqrt{1.922 + 4.828}\approx 2.60.
$$

Now take $$B' = \mathrm{diag}(1/4, 1/9)$$. Since $$(\ln\frac{1}{4})^2 = (\ln 4)^2$$, it is at exactly the same distance from $$I$$: shrinking a covariance by some factor is as far from $$I$$ as inflating it by the same factor. The Frobenius distance disagrees badly, $$\|B - I\|_F = \sqrt{73}\approx 8.54$$ while $$\|B' - I\|_F\approx 1.16$$. The affine-invariant metric treats scale multiplicatively, which is what we want when the matrices are covariances.

There's another way to look at the distance formula from above. 

The natural next step is to calculate the geodesics given such Riemannian metric. Solving the geodesic equation gives:

$$
\gamma(t)
= A^{1/2}
\left(
A^{-1/2} B A^{-1/2}
\right)^t
A^{1/2}.
$$

We can also read this formula off without touching the geodesic equation again: it is the identity geodesic $$t\mapsto C^t$$ carried over by the isometry $$X\mapsto A^{1/2}XA^{1/2}$$, which sends $$I$$ to $$A$$ and $$C$$ to $$B$$, and isometries send geodesics to geodesics. The midpoint $$t = 1/2$$ is the **matrix geometric mean**

$$
A\# B = A^{1/2}\big(A^{-1/2}BA^{-1/2}\big)^{1/2}A^{1/2},
$$

and taking determinants gives $$\det(A\# B) = \sqrt{\det A\,\det B}$$. Compare with the Euclidean midpoint for $$A = \mathrm{diag}(1, 9)$$ and $$B = \mathrm{diag}(9, 1)$$, two covariances of the same "volume" (determinant $$9$$) stretched in different directions. The Euclidean average is $$\mathrm{diag}(5, 5)$$, with determinant $$25$$, much fatter than either endpoint. The geodesic midpoint is $$\mathrm{diag}(3, 3)$$, with determinant $$9$$. In diffusion tensor imaging this inflation under Euclidean averaging is called the swelling effect, and it was one of the practical reasons people moved to the affine-invariant (and log-Euclidean) geometry.

Distance:

$$
d(A,B)
= \left\|
\log(A^{-1/2} B A^{-1/2})
\right\|_F.
$$

If $$\lambda_i$$ are eigenvalues of $$A^{-1}B$$, then

$$
d(A,B)
= \left(
\sum_{i=1}^n (\log \lambda_i)^2
\right)^{1/2}.
$$

Please refer to [this blog]({% post_url 2026-02-24-Manifold(X)-metric %}) for deriving the distance formula based on eigenvalues. 

---

## 3] Bigger Picture
At this point you might be wondering why exactly exponential curves solve the geodesic equation. There are two complementary ways to understand why exponential curves are geodesics on $$\mathrm{SPD}(n)$$ under the affine-invariant metric:

1. **Lie–theoretic (symmetric space) argument**, which is conceptual and clean
2. **Direct Riemannian computation**, which is  explicit and concrete

The first one is conceptual and clean, whereas the second one is explicit and concrete. Moreover, the first viewpoint belies a more fundamental fact. Let's do both.

### 3.1] Symmetric space viewpoint 

Recall:

$$
\mathrm{SPD}(n) \cong \mathrm{GL}(n)/\mathrm{O}(n).
$$

This is a **Riemannian symmetric space**. Let me unpack the two halves of that phrase.

*Homogeneous.* $$\mathrm{GL}(n)$$ acts on $$\mathrm{SPD}(n)$$ by congruence, $$M\cdot A = MAM^\top$$, and the action is transitive: every $$A$$ is reached from $$I$$, because $$A = A^{1/2}\,I\,A^{1/2}$$. The matrices that fix $$I$$ are those with $$MM^\top = I$$, which is $$\mathrm{O}(n)$$. So $$M\mapsto MM^\top$$ identifies the cosets $$M\,\mathrm{O}(n)$$ with the points of $$\mathrm{SPD}(n)$$. That is what $$\mathrm{SPD}(n)\cong\mathrm{GL}(n)/\mathrm{O}(n)$$ means, and by §1 the group acts by isometries.

*Symmetric.* Each point has a **geodesic symmetry**, an isometry that fixes the point and reverses every geodesic through it. At $$I$$ it is matrix inversion, $$s_I(A) = A^{-1}$$. It sends $$e^{tX}$$ to $$e^{-tX}$$, and it is an isometry: its differential at $$A$$ is $$H\mapsto -A^{-1}HA^{-1}$$, and

$$
g_{A^{-1}}\big(A^{-1}HA^{-1},\,A^{-1}KA^{-1}\big) = \mathrm{tr}\big(A\,A^{-1}HA^{-1}\,A\,A^{-1}KA^{-1}\big) = \mathrm{tr}\big(HA^{-1}KA^{-1}\big) = g_A(H, K).
$$

(The two minus signs cancel.) Moving it around by congruence, the symmetry at a general point $$A$$ is $$s_A(B) = AB^{-1}A$$: seen from $$A$$, the point $$B$$ is reflected through $$A$$ to the point $$AB^{-1}A$$ on the other side, at the same distance. A Riemannian manifold with such a symmetry at every point is a Riemannian symmetric space, and its geometry is unusually rigid (Helgason's book is the classic reference).

Recall there is a general theorem:

> On a Riemannian symmetric space $$G/K$$, geodesics through the identity coset are exactly curves of the form
> $$
> \gamma(t) = \exp(tX) \cdot o,
> $$
> where $$X$$ lies in the symmetric part of the Lie algebra.

For $$\mathrm{SPD}(n)$$:

- Lie algebra of $$\mathrm{GL}(n)$$ = all matrices
- Decomposition:
  $$
  \mathfrak{gl}(n)
  = \mathfrak{o}(n) \oplus \mathrm{Sym}(n)
  $$
  (skew + symmetric)

The tangent space of $$\mathrm{SPD(n)}$$ at identity corresponds to **symmetric matrices**.

So geodesics through identity are:

$$
\gamma(t) = \exp(tX),
\quad X = X^\top.
$$

This is a structural result of symmetric space geometry. So exponentials are not guessed: they are forced by the homogeneous structure.

---

### 3.2] Riemannian computation
Now let’s verify it directly. Notice that the affine-invariant metric is:

$$
g_A(H,K)
= \mathrm{tr}(A^{-1} H A^{-1} K).
$$

We want curves $$\gamma(t)$$ minimizing energy:

$$
E = \frac12 \int
\mathrm{tr}
\big(
\gamma^{-1}(t) \dot{\gamma}(t)
\gamma^{-1}(t) \dot{\gamma}(t)
\big)
\, dt.
$$

Define the “velocity in body coordinates”:

$$
V(t)
= \gamma^{-1}(t)\dot{\gamma}(t).
$$

Then the energy becomes:

$$
E = \frac12 \int \mathrm{tr}(V^2) dt.
$$

Now vary the curve. The Euler–Lagrange equation gives:

$$
\dot{V} = 0.
$$

So:

$$
V(t) = X
$$

for some constant symmetric matrix $$X$$.

But $$V = \gamma^{-1}(t) \dot{\gamma}(t)$$, so we get:

$$
\gamma^{-1}(t) \dot{\gamma}(t) = X.
$$

Multiply both sides by $$\gamma (t)$$:

$$
\dot{\gamma}(t) = \gamma(t) X.
$$

This is a matrix differential equation.

Solve it:

$$
\gamma(t) = \gamma(0)\exp(tX).
$$

That’s it. So exponential curves solve the geodesic equation because:

> The metric makes the energy depend only on $$\gamma^{-1}\dot{\gamma}$$, and minimizing energy forces that quantity to be constant.

---

### 3.3] Why does this happen geometrically?

This is the key geometric reason: the metric is **left-invariant under congruence action**.  When a metric has strong symmetry:

- Geodesics correspond to 1-parameter subgroups
- Motion with constant “Lie algebra velocity” is straight

Here the straight line condition is:

$$
\gamma^{-1}\dot{\gamma} = \text{constant}.
$$

This is the nonlinear analogue of:

$$
\dot{x} = \text{constant}
$$

in Euclidean space.

---

### 3.4] Why symmetric $$X$$?

Because:

- Tangent space at identity = symmetric matrices
- If $$X$$ were skew-symmetric, $$\exp(tX)$$ would stay in $$\mathrm{O}(n)$$
- Symmetric $$X$$ keeps us inside SPD

Thus:

$$
X = X^\top.
$$

---

### 3.5] Intuition in log coordinates

Consider the map:

$$
A \mapsto \log A.
$$

Near identity:

$$
\gamma(t) = \exp(tX)
$$

becomes:

$$
\log \gamma(t) = tX.
$$

So in log-coordinates:

> Geodesics are straight lines.

This is the cleanest intuition.

---

### 3.6] Big picture summary

Exponential curves solve the geodesic equation because:

1. SPD is a symmetric space.
2. The metric depends only on $$\gamma^{-1}\dot{\gamma}$$.
3. Minimizing energy forces that quantity to be constant.
4. Constant Lie algebra velocity integrates to exponentials.
5. Logarithm linearizes the geometry.

So exponentials are not magic: they are the nonlinear version of straight lines.


---

## 4] Why Curvature Is Negative

Recall:

$$
\mathrm{SPD}(n)
\cong
\mathrm{GL}(n)/\mathrm{O}(n).
$$

This is indeed a __noncompact__ Riemannian symmetric space.

Notice that we have a general theorem:

> If $$G/K$$ is noncompact semisimple, then sectional curvature is nonpositive.

Since $$\mathrm{GL}(n)$$ is noncompact and $$\mathrm{O}(n)$$ is compact,

$$
\mathrm{SPD}(n)
$$

has nonpositive sectional curvature.

The intuition for the above is that if we investigate using the logarithm map:

$$
A \mapsto \log A.
$$

Eigenvalues become:

$$
\lambda_i \mapsto \log \lambda_i.
$$

Distance becomes Euclidean in log-eigenvalue coordinates:

$$
d^2 = \sum (\log \lambda_i)^2.
$$

Logarithm turns multiplicative changes into additive ones. Consequently, multiplicative geometry is turned into hyperbolic-like geometry which entails negative curvature.

It's also true that in this case geodesics spread apart faster than Euclidean ones. (Sectional curvature itself is defined and discussed in the [curvature post]({% post_url 2026-03-15-Manifold(X+2)-curvature %}).)

Nonpositive curvature has one consequence we need right away. Together with completeness and simple connectedness ($$\mathrm{SPD}(n)$$ is a convex cone, so it is contractible), it makes $$\mathrm{SPD}(n)$$ a Cartan–Hadamard manifold, and on such a manifold the exponential map at any point is a diffeomorphism onto the whole space. There is no cut locus and no conjugate point: between any two SPD matrices there is exactly one geodesic. That is what the next section turns into formulas.

---

## 5] Exponential and Logarithmic Map

§2 and §3 found every geodesic through $$I$$, and then the geodesic from $$A$$ to $$B$$. Packaging them as maps on tangent spaces gives the Riemannian exponential and logarithm, which are the tools people actually compute with. Recall the general definition: $$\exp_A(V)$$ is the point reached at time $$1$$ by the geodesic leaving $$A$$ with velocity $$V$$, and $$\log_A$$ is its inverse. (How this "exp" relates to the matrix exponential and to the Lie group exponential is the subject of [GeoMumble(1)]({% post_url 2025-08-29-GeoMumble(1)-exponential-map %}). SPD matrices are a nice case where all of them meet.)

**At the identity.** The geodesic with $$\gamma(0) = I$$ and $$\dot\gamma(0) = V\in\mathrm{Sym}(n)$$ is $$e^{tV}$$, so

$$
\exp_I(V) = e^{V}, \qquad \log_I(B) = \log B.
$$

Here the Riemannian exponential at $$I$$ is literally the matrix exponential, restricted to symmetric matrices. It is a bijection from $$\mathrm{Sym}(n)$$ onto $$\mathrm{SPD}(n)$$: for $$V = QDQ^\top$$ we get $$e^V = Qe^DQ^\top$$, which has positive eigenvalues, and conversely $$\log B = Q\,\mathrm{diag}(\log\lambda_i)\,Q^\top$$ for $$B = Q\,\mathrm{diag}(\lambda_i)\,Q^\top$$. So $$\log_I$$ is defined everywhere. Compare this with the sphere, where $$\exp_p$$ stops being injective at distance $$\pi$$.

**At a general point.** Use the isometry $$\varphi_A(X) = A^{1/2}XA^{1/2}$$, which sends $$I$$ to $$A$$. It is linear in $$X$$, so its differential is given by the same formula and sends $$T_I = \mathrm{Sym}(n)$$ to $$T_A = \mathrm{Sym}(n)$$. Isometries send geodesics to geodesics, so the geodesic from $$A$$ with velocity $$V$$ is $$\varphi_A$$ applied to the geodesic from $$I$$ with velocity $$\varphi_A^{-1}(V) = A^{-1/2}VA^{-1/2}$$. Therefore

$$
\boxed{\ \exp_A(V) = A^{1/2}\exp\big(A^{-1/2}VA^{-1/2}\big)A^{1/2}, \qquad \log_A(B) = A^{1/2}\log\big(A^{-1/2}BA^{-1/2}\big)A^{1/2}.\ }
$$

Two checks. First, $$t\mapsto\exp_A(t\log_A B) = A^{1/2}\big(A^{-1/2}BA^{-1/2}\big)^tA^{1/2}$$ is the geodesic of §2. Second, the length of $$\log_A B$$ in the metric at $$A$$ is the distance. Writing $$C = A^{-1/2}BA^{-1/2}$$ and $$L = A^{1/2}(\log C)A^{1/2}$$, we have $$A^{-1}L = A^{-1/2}(\log C)A^{1/2}$$, so

$$
g_A(L, L) = \mathrm{tr}\big(A^{-1}LA^{-1}L\big) = \mathrm{tr}\big(A^{-1/2}(\log C)^2A^{1/2}\big) = \mathrm{tr}\big((\log C)^2\big) = d(A, B)^2.
$$

There is also a more compact way to write these maps. Since $$A^{-1/2}VA^{-1/2} = A^{1/2}(A^{-1}V)A^{-1/2}$$ and $$\exp(PMP^{-1}) = P\exp(M)P^{-1}$$,

$$
\exp_A(V) = A\,\exp\big(A^{-1}V\big), \qquad \log_A(B) = A\,\log\big(A^{-1}B\big),
$$

where $$\log(A^{-1}B)$$ is the matrix logarithm of a (non-symmetric) matrix with positive eigenvalues. Taking determinants of the first formula and using $$\det e^M = e^{\mathrm{tr}M}$$ from [GeoMumble(1)]({% post_url 2025-08-29-GeoMumble(1)-exponential-map %}),

$$
\det\exp_A(V) = \det A\;e^{\mathrm{tr}(A^{-1}V)}.
$$

So moving along a geodesic changes the log-determinant ("log-volume" of the covariance) at the constant rate $$\mathrm{tr}(A^{-1}V)$$.

**Example 1: $$n = 1$$.** Positive numbers with the metric $$g_a(h, k) = hk/a^2$$. The formulas give $$\exp_a(v) = a\,e^{v/a}$$ and $$\log_a(b) = a\ln(b/a)$$, and $$d(a, b) = |\log_a b|/a = |\ln(b/a)|$$. Geodesics are geometric interpolations $$a^{1-t}b^t$$. This is the one-dimensional heart of everything in this post: the geometry is Euclidean in $$\ln a$$.

**Example 2: a non-commuting step.** Take $$A = \mathrm{diag}(4, 1)$$ and the tangent vector $$V = \begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}$$, which tilts the ellipse of $$A$$. Then $$A^{-1/2}(tV)A^{-1/2} = \frac{t}{2}V$$, and since $$V^2 = I$$, $$\exp(\frac{t}{2}V) = \cosh\frac{t}{2}\,I + \sinh\frac{t}{2}\,V$$. Conjugating back with $$A^{1/2} = \mathrm{diag}(2, 1)$$,

$$
\exp_A(tV) = \begin{pmatrix} 4\cosh\frac{t}{2} & 2\sinh\frac{t}{2} \\ 2\sinh\frac{t}{2} & \cosh\frac{t}{2}\end{pmatrix}.
$$

Its determinant is $$4\big(\cosh^2\frac{t}{2} - \sinh^2\frac{t}{2}\big) = 4$$ for every $$t$$, as the formula above predicts, since $$\mathrm{tr}(A^{-1}V) = 0$$. Compare with the Euclidean straight line $$A + tV = \begin{pmatrix} 4 & t \\ t & 1\end{pmatrix}$$: its determinant is $$4 - t^2$$, which hits zero at $$t = 2$$, after which the "covariance" has a negative eigenvalue. The geodesic can be followed forever and never leaves $$\mathrm{SPD}(n)$$, because the boundary of the cone (singular matrices) is infinitely far away in this metric.

**What the maps are for.** The logarithm $$\log_A$$ flattens the manifold around $$A$$ into the vector space $$\mathrm{Sym}(n)$$, in a way that keeps distances from $$A$$ exact (and distances between other points approximately right when they are close to $$A$$). Two uses come up constantly.

- *Averaging.* The Riemannian (Fréchet, or Karcher) mean of $$A_1, \dots, A_N$$ minimizes $$\sum_i d(M, A_i)^2$$. On a Cartan–Hadamard manifold this function is strictly convex along geodesics, so the minimizer exists and is unique, and its gradient at $$M$$ is $$-2\sum_i\log_M(A_i)$$. This gives the fixed-point iteration $$M\leftarrow\exp_M\big(\frac{1}{N}\sum_i\log_M A_i\big)$$: map everything to the tangent space at the current guess, average there, map back.
- *Tangent space features.* In Riemannian brain-computer interface pipelines (Barachant and colleagues), each EEG trial is summarized by a spatial covariance matrix $$C_i$$. One computes the Riemannian mean $$M$$ of the training covariances, maps every trial to $$\log_M(C_i)$$ (usually in the whitened form $$\log(M^{-1/2}C_iM^{-1/2})$$), vectorizes the upper triangle, and feeds the result to an ordinary linear classifier. The curved data become flat features, with the flattening done at the most representative point.

A cheaper alternative is the **log-Euclidean** metric, $$d_{LE}(A, B) = \|\log A - \log B\|_F$$, which uses the single chart $$\log_I = \log$$ for every point (Arsigny et al.). It agrees with the affine-invariant distance when $$A$$ and $$B$$ commute, but it gives up congruence invariance.

---

## 6] Connection to Wasserstein Distance

Consider zero-mean Gaussian measures:

$$
\mathcal{N}(0,A), \quad \mathcal{N}(0,B).
$$

Their 2-Wasserstein distance is:

$$
W_2^2(A,B)
= \mathrm{tr}(A) + \mathrm{tr}(B) - 2\,\mathrm{tr}
\left(
(A^{1/2} B A^{1/2})^{1/2}
\right).
$$

This induces the **Bures metric** on SPD. (The Wasserstein distance itself, and the optimal transport problem behind it, are developed in [The Flow of Time (4)]({% post_url 2026-03-08-TemMumble(4) %}).)

If we do a direct comparison

Affine-invariant metric:

- Arises from group symmetry
- Negative curvature
- Multiplicative geodesics

Wasserstein/Bures metric:

- Arises from optimal transport
- Related to quantum information
- Different curvature structure

Both treat SPD matrices as a curved manifold, but from different geometric principles.

---

## 7] Connection to Fisher Information

Consider the family of Gaussians:

$$
p(x;A) = \frac{1}{(2\pi)^{n/2} \det(A)^{1/2}} \exp\left(-\frac12 x^\top A^{-1} x
\right).
$$

If we compute the Fisher information metric:

$$
g_A(H,K)
= \mathbb{E}
\left[
\partial_H \log p \;
\partial_K \log p
\right].
$$

One obtains:

$$
\boxed{ g_A(H,K)
= \frac12
\mathrm{tr}(A^{-1} H A^{-1} K)
}
$$

Up to a constant factor. Indeed, this is exactly the affine-invariant metric.

Consequently, this offers another interpretation of the affine-invariant metric as

- The Fisher information metric
- The natural gradient metric
- The intrinsic geometry of Gaussian covariance matrices

Thus:

> SPD geometry = Information geometry of Gaussians.

Fisher information in general, and why it behaves like a metric, is discussed in [The Flow of Time (X)]({% post_url 2026-03-09-TemMumble(X) %}).

---

## 8] Summary

$$\mathrm{SPD}(n)$$ simultaneously appears as:

1. A symmetric space:
   $$
   \mathrm{GL}(n)/\mathrm{O}(n)
   $$

2. A negatively curved manifold under affine-invariant metric

3. The covariance manifold of Gaussians under Fisher metric

4. The state space of quantum density matrices under Bures metric

This is why it appears in optimal transport, information geometry, machine learning, and etc. 

---

## References

- R. Bhatia, *Positive Definite Matrices*. Ch. 4 (matrix means, including the geometric mean) and Ch. 6 (the Riemannian geometry of positive matrices).
- S. Helgason, *Differential Geometry, Lie Groups, and Symmetric Spaces*. The general theory of Riemannian symmetric spaces.
- M. P. do Carmo, *Riemannian Geometry*. Ch. 3 (the exponential map) and Ch. 7 (Hopf–Rinow and Cartan–Hadamard).
- X. Pennec, P. Fillard and N. Ayache, "A Riemannian framework for tensor computing", *International Journal of Computer Vision* (2006). The affine-invariant metric, exp/log maps and means for diffusion tensors.
- V. Arsigny, P. Fillard, X. Pennec and N. Ayache, "Geometric means in a novel vector space structure on symmetric positive-definite matrices", *SIAM Journal on Matrix Analysis and Applications* (2007). The log-Euclidean metric.
- A. Barachant, S. Bonnet, M. Congedo and C. Jutten, "Multiclass brain–computer interface classification by Riemannian geometry", *IEEE Transactions on Biomedical Engineering* (2012).

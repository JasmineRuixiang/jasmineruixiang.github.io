---
layout: post
title: "Manifold and Riemannian Geometry (X+2): Riemannian Curvature, Sectional Curvature, and Ricci Curvature"
date: 2026-03-15 23:09:29
description: Exploration of curvature
series: Manifold and Riemannian Geometry
# thumbnail: /assets/img/blogs/spd.png
tags: 
    - "Geometry Concepts/Tools"
    - "Topology Concepts/Tools"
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

In [the connection post]({% post_url 2026-02-13-Manifold(X+1)-connection %}) we learned how to differentiate vector fields on a manifold and how to carry a vector along a curve by parallel transport. One thing was left hanging there: parallel transport depends on the path. On the sphere, a vector carried around a closed loop comes back rotated ([GeoMumble (4)]({% post_url 2026-02-08-GeoMumble(4)-geodesics %}) computes this angle with Gauss–Bonnet). In the plane it comes back unchanged. Curvature is the measurement of that path dependence, done infinitesimally, at a single point. This post builds the Riemann curvature tensor from the connection, and then compresses it step by step into sectional, Ricci and scalar curvature.

Throughout, $$\nabla$$ is the Levi-Civita connection of a Riemannian metric $$g = \langle\cdot,\cdot\rangle$$ (as in [Manifold (X)]({% post_url 2026-02-24-Manifold(X)-metric %})), although §1 works for any connection.

## 1] Riemannian Curvature Tensor
The key to understanding the **Riemann curvature tensor** is to read the formula as a statement about **how covariant derivatives fail to commute** when we move in two different directions on a manifold.

The definition of Riemannian curvature is the correspondence:

$$
R(X,Y)Z = \nabla_Y\nabla_X Z - \nabla_X\nabla_Y Z + \nabla_{[X, Y]}Z .
$$

This expression measures **how much the vector field $$Z$$ changes when we transport it around an infinitesimal parallelogram spanned by $$X$$ and $$Y$$**.

Let me elaborate below. 

---

### 1.1] What Would Happen in Flat Space

In ordinary Euclidean space with the standard derivative,

$$
\nabla_X \nabla_Y Z = \nabla_Y \nabla_X Z .
$$

So the difference would be **zero**. This reflects the fact that in flat space, the order of taking directional derivatives does not matter (a simple rule we knew from basic Calculus). Consequently, curvature should measure:

> **How much the order of taking derivatives matters.**

---

### 1.2] The Naive Commutator is Not Tensorial

A natural first guess might be

$$
\nabla_X\nabla_Y Z - \nabla_Y\nabla_X Z
$$

But this expression alone **does not behave tensorially**.  
The issue is that the vector fields $$X$$ and $$Y$$ themselves may not commute.

Recall their Lie bracket

$$
[X,Y]
$$

which measures the difference between flowing along $$X$$ then $$Y$$ versus $$Y$$ then $$X$$.

So part of the difference above is simply caused by **the coordinate grid twisting**, not curvature.

---

### 1.3] Subtract the Coordinate Artifact

To isolate the **true geometric effect**, we subtract the derivative along the Lie bracket direction:

$$
\nabla_{[X,Y]}Z
$$

This removes the artifact caused by the noncommutativity of the flows.

So the curvature tensor becomes

$$
R(X,Y)Z
= \nabla_Y\nabla_X Z - \nabla_X\nabla_Y Z + \nabla_{[X,Y]}Z .
$$

Now the result depends **only on the values of $$X,Y,Z$$ at the point**, making it a tensor.

Actually, to require that the operator $$R(X, Y)$$ is linear:

* $$R(X, Y)fZ = fR(X, Y)Z$$

we need to include the term $$\nabla_{[X, Y]}Z$$

---

### 1.4] Geometric Picture: Transport around a Tiny Loop

Imagine the following process:

1. Start at a point $$p$$.
2. Move a tiny distance along $$X$$.
3. Then along $$Y$$.
4. Then back along $$-X$$.
5. Then back along $$-Y$$.

This forms an **infinitesimal parallelogram**. Now parallel transport the vector $$Z$$ around this loop.

In **flat space**, the vector returns unchanged. However, on a **curved manifold**, the vector comes back slightly rotated. The curvature tensor measures exactly that change. More precisely, $$ R(X,Y)Z $$ is the **infinitesimal failure of parallel transport around the loop to return $$Z$$**.

---

### 1.5] What Kind of Object It Is

At each point $$p$$:

$$
R_p : T_pM \times T_pM \times T_pM \to T_pM
$$

So it takes

- two directions defining a **2-plane** ($$X,Y$$)
- a vector $$Z$$

and returns **how $$Z$$ twists when transported around that plane**. Thus curvature is fundamentally a **property of planes**, not just directions. Spoiler alert: This is why sectional curvature depends on a **2-dimensional plane** (see below).

We could summarize the meaning of curvature as:

$$
\textbf{Curvature = failure of covariant derivatives to commute}
$$

after correcting for the fact that vector fields themselves might not commute.

---

### 1.6] One More Intuition

Think of $$ \nabla_X Z $$ as:

> the rate of change of $$Z$$ when moving in direction $$X$$.

Then

- $$ \nabla_Y\nabla_X Z $$
  means: change $$Z$$ along $$X$$, then see how that result changes along $$Y$$.

- $$ \nabla_X\nabla_Y Z $$
  means: reverse the order.

If the space is curved, **these two operations do not give the same result**, and the difference is exactly what the curvature tensor measures.

---

### 1.7] Why This Definition is Fundamental

This definition is powerful because **all classical curvature quantities come from it**. From $$R$$ we derive

- **Sectional curvature**
- **Ricci curvature**
- **Scalar curvature**

Everything about curvature in Riemannian geometry originates from this operator.

---

### 1.8] Expression in Christoffel Symbols

To compute anything we need $$R$$ in coordinates. Since $$R$$ is a tensor (§1.3), it is enough to know what it does to coordinate vector fields. Write $$X_i = \frac{\partial}{\partial x^i}$$ as in the connection post, and define the components $$R^s_{ijk}$$ by

$$
R(X_i, X_j)X_k = \sum_s R^s_{ijk}\, X_s .
$$

Coordinate fields commute, $$[X_i, X_j] = 0$$, so the bracket term drops out and

$$
R(X_i, X_j)X_k = \nabla_{X_j}\nabla_{X_i} X_k - \nabla_{X_i}\nabla_{X_j} X_k .
$$

Now we just apply the definition of the Christoffel symbols twice. First, $$\nabla_{X_i}X_k = \Gamma^l_{ik}X_l$$. Differentiating this along $$X_j$$ with the Leibniz rule (the coefficients $$\Gamma^l_{ik}$$ are functions, and $$X_j$$ acts on them as $$\frac{\partial}{\partial x^j}$$),

$$
\nabla_{X_j}\big(\Gamma^l_{ik}X_l\big) = \frac{\partial \Gamma^s_{ik}}{\partial x^j}\,X_s + \Gamma^l_{ik}\,\Gamma^s_{jl}\,X_s .
$$

The other term is the same with $$i$$ and $$j$$ swapped. Subtracting,

$$
\boxed{\ R^s_{ijk} = \frac{\partial \Gamma^s_{ik}}{\partial x^j} - \frac{\partial \Gamma^s_{jk}}{\partial x^i} + \Gamma^l_{ik}\,\Gamma^s_{jl} - \Gamma^l_{jk}\,\Gamma^s_{il}\ }
$$

(summation over $$l$$). This is the formula in do Carmo, *Riemannian Geometry*, Ch. 4. Two features are worth noticing. The curvature involves *derivatives* of the Christoffel symbols, and the Christoffel symbols already involve first derivatives of $$g_{ij}$$, so curvature is second order in the metric. And the formula is quadratic in $$\Gamma$$, which is why curvature computations get messy so quickly.

Let's check the formula on two examples where we already know the answer.

**The flat plane in polar coordinates.** With $$g = dr^2 + r^2 d\theta^2$$, the nonzero Christoffel symbols are $$\Gamma^r_{\theta\theta} = -r$$ and $$\Gamma^\theta_{r\theta} = \Gamma^\theta_{\theta r} = 1/r$$. Take $$(i, j, k) = (r, \theta, r)$$ and $$s = \theta$$:

$$
R^\theta_{r\theta r} = \frac{\partial \Gamma^\theta_{rr}}{\partial \theta} - \frac{\partial \Gamma^\theta_{\theta r}}{\partial r} + \Gamma^l_{rr}\Gamma^\theta_{\theta l} - \Gamma^l_{\theta r}\Gamma^\theta_{rl}
= 0 - \frac{\partial}{\partial r}\Big(\frac{1}{r}\Big) + 0 - \Gamma^\theta_{\theta r}\Gamma^\theta_{r\theta}
= \frac{1}{r^2} - \frac{1}{r^2} = 0 .
$$

For $$s = r$$ every term vanishes, because $$\Gamma^r_{rr} = \Gamma^r_{\theta r} = 0$$ and $$\Gamma^\theta_{rr} = 0$$. In two dimensions the symmetries of $$R$$ (§2.1) mean this one component decides everything, so $$R = 0$$. The Christoffel symbols are not zero, but the two nonzero contributions cancel exactly. That cancellation is the plane telling us that the polar grid turns, but the space doesn't curve.

**The unit sphere.** In polar coordinates $$(\varphi, \theta)$$, with $$\varphi$$ the angle from the north pole, $$g = d\varphi^2 + \sin^2\varphi\, d\theta^2$$, and the nonzero Christoffel symbols are

$$
\Gamma^\varphi_{\theta\theta} = -\sin\varphi\cos\varphi, \qquad \Gamma^\theta_{\varphi\theta} = \Gamma^\theta_{\theta\varphi} = \cot\varphi .
$$

The same component as before:

$$
R^\theta_{\varphi\theta\varphi} = -\frac{\partial}{\partial\varphi}\cot\varphi - \Gamma^\theta_{\theta\varphi}\Gamma^\theta_{\varphi\theta} = \frac{1}{\sin^2\varphi} - \frac{\cos^2\varphi}{\sin^2\varphi} = 1,
$$

and $$R^\varphi_{\varphi\theta\varphi} = 0$$. So $$R\big(\frac{\partial}{\partial \varphi}, \frac{\partial}{\partial \theta}\big)\frac{\partial}{\partial \varphi} = \frac{\partial}{\partial \theta}$$. This time the two terms do not cancel: $$1/\sin^2\varphi$$ beats $$\cot^2\varphi$$ by exactly $$1$$. In §2.1 we will turn this into the statement that the unit sphere has curvature $$+1$$.

---

### 1.9] Differences between Riemannian Curvature and Covariant Derivative

Both $$\nabla$$ and $$R$$ are built from the same Christoffel symbols, and both are about how vectors change from point to point. It took me a while to see that they are very different kinds of objects. Here is how I now keep them apart.

**$$\nabla_X Z$$ is a differential operator; $$R(X, Y)Z$$ is a tensor.** The covariant derivative is linear over functions only in $$X$$. In $$Z$$ it obeys the Leibniz rule, $$\nabla_X(fZ) = (Xf)Z + f\nabla_X Z$$, so $$(\nabla_X Z)_p$$ depends on $$Z$$ in a neighborhood of $$p$$. The curvature is linear over functions in all three slots. For the slot $$Z$$ we can check it directly. Expanding with the Leibniz rule,

$$
\nabla_Y\nabla_X(fZ) = (YXf)Z + (Xf)\nabla_Y Z + (Yf)\nabla_X Z + f\,\nabla_Y\nabla_X Z,
$$

and the same with $$X$$ and $$Y$$ swapped. The middle terms cancel in the difference, which leaves $$(YXf - XYf)Z = -([X, Y]f)Z$$. The bracket term contributes $$\nabla_{[X,Y]}(fZ) = ([X, Y]f)Z + f\nabla_{[X,Y]}Z$$, and the $$([X, Y]f)Z$$ pieces cancel. So $$R(X, Y)(fZ) = f\,R(X, Y)Z$$: every derivative of $$f$$ is gone. This is the computation behind §1.3. Because of it, $$R_p$$ only needs the three vectors $$X_p, Y_p, Z_p$$, and it makes sense to speak of "the curvature at a point".

**The Christoffel symbols can be switched off at a point; the curvature can't.** The $$\Gamma^k_{ij}$$ are not the components of a tensor. Under a change of coordinates they pick up a term with second derivatives of the coordinate change, and by choosing the coordinates well (normal coordinates, built from geodesics through $$p$$) we can make all $$\Gamma^k_{ij}(p) = 0$$ (Lee, *Introduction to Riemannian Manifolds*, Ch. 5). The polar plane above shows the opposite direction: nonzero $$\Gamma$$'s with no curvature. A tensor that vanishes in one coordinate system vanishes in all of them, so if $$R_p \ne 0$$, no choice of coordinates can hide it. The sphere computation is invariant information; the $$\Gamma$$'s alone are not.

I find a physics analogy helpful here. In general relativity the Christoffel symbols play the role of the gravitational force, and the curvature plays the role of tidal forces. A person in a freely falling elevator feels no gravity (we can make $$\Gamma = 0$$ at a point), but two marbles released side by side slowly drift toward each other, and that drift can't be removed by any choice of frame. The drift of nearby free-falling particles is the subject of the [Jacobi field post]({% post_url 2026-04-04-Manifold(X+3)-jacobi %}), and the equation that governs it has $$R$$ as its coefficient.

**First order versus second order.** $$\nabla$$ involves one derivative of the vector field and one derivative of the metric (through $$\Gamma$$). $$R$$ is built from two covariant derivatives and involves two derivatives of the metric. A loose analogy from calculus: $$\nabla$$ is like a first derivative, and $$R$$ is like the failure of mixed second partial derivatives to commute, which never happens for functions on $$\mathbb{R}^n$$ and is the whole point here.

**Along a curve versus around a loop.** The covariant derivative along a curve compares nearby vectors along one path, and solving $$\frac{DV}{dt} = 0$$ gives parallel transport along that path. Curvature compares two different paths with the same endpoints, or equivalently one closed loop (§1.4). A connection can have plenty of nonzero covariant derivatives and still zero curvature. Then parallel transport is path-independent, at least on simply connected regions, and we can build a frame of parallel vector fields. That is what "flat" means.

---

## 2] Sectional Curvature 


### 2.1] Definition

We will use the following notation:

$$
|x \wedge y|
$$

represents

$$
\sqrt{|x|^2|y|^2 - \langle x, y \rangle ^2}
$$

which is the area of a two-dimensional parallelogram spanned by $$x, y \in V$$. Here $$V$$ is a vector space. 

We define sectional curvature as the following. Let $$\sigma \subset T_pM$$ be a 2-dimensional subspace (a "2-plane") and let $$x, y$$ be any basis of $$\sigma$$.

> **Definition.** The **sectional curvature** of $$\sigma$$ is
> $$
> K(\sigma) = K(x, y) = \frac{\langle R(x,y)x,\ y\rangle}{|x \wedge y|^2}.
> $$

A word on signs, since this tripped me up the first time I read two textbooks side by side. With the convention of §1, $$R(X,Y)Z = \nabla_Y\nabla_X Z - \nabla_X\nabla_Y Z + \nabla_{[X,Y]}Z$$ (do Carmo's), the numerator is $$\langle R(x,y)x, y\rangle$$. Books that define $$R$$ with the opposite sign (Lee, for instance) write the same number as $$\langle R(x,y)y, x\rangle$$. The two conventions agree on $$K$$, and that is what matters: the unit sphere has $$K = +1$$ in both.

Let's check that on the sphere computation of §1.8. There we found $$R\big(\frac{\partial}{\partial \varphi}, \frac{\partial}{\partial \theta}\big)\frac{\partial}{\partial \varphi} = \frac{\partial}{\partial \theta}$$. With $$x = \frac{\partial}{\partial \varphi}$$ and $$y = \frac{\partial}{\partial \theta}$$, we have $$|x|^2 = 1$$, $$|y|^2 = \sin^2\varphi$$ and $$\langle x, y\rangle = 0$$, so

$$
K = \frac{\langle \frac{\partial}{\partial \theta}, \frac{\partial}{\partial \theta}\rangle}{1\cdot\sin^2\varphi - 0} = \frac{\sin^2\varphi}{\sin^2\varphi} = 1
$$

at every point. For a surface there is only one plane at each point, $$\sigma = T_pM$$, and $$K(\sigma)$$ is the Gaussian curvature of Gauss. A sphere of radius $$a$$ has $$K = 1/a^2$$, and the hyperbolic plane of [the connection post]({% post_url 2026-02-13-Manifold(X+1)-connection %}) has $$K = -1$$.

Why does $$K(x, y)$$ only depend on the plane and not on the basis? Because $$R$$ has symmetries. For the Levi-Civita connection, $$\langle R(x,y)z, w\rangle$$ is antisymmetric in $$(x, y)$$, antisymmetric in $$(z, w)$$, and symmetric under swapping the pairs $$(x,y) \leftrightarrow (z,w)$$, and it satisfies the Bianchi identity $$R(x,y)z + R(y,z)x + R(z,x)y = 0$$ (do Carmo, Ch. 4). Changing basis of $$\sigma$$ multiplies the numerator and $$|x\wedge y|^2$$ by the same factor, the square of the determinant of the change of basis.

What's also very important about sectional curvature is that once we know $$K(\sigma), \forall \sigma$$ then we know $$R$$ completely. 

---

### 2.2] Meaning of the Numerator

Recall the geometric meaning of $$R(x, y)z$$: it measures how much the vector $$z$$ changes when parallel transported around a tiny parallelogram spanned by $$x$$ and $$y$$. Now we specialize: 

* $$z = x$$
* Measure the component in direction $$y$$

So $$ \langle R(x,y)x,y \rangle $$

measures how much curvature bends the vector $$x$$ toward $$y$$ when moving around the $$x-y$$ parallelogram. It captures the curvature restricted to that plane.

---

### 2.3] Why Divide by $$|x \wedge y|^2$$
Dividing by it removes dependence on the lengths of $$x,y$$, which is the scaling of the parallelogram. This ensures $$K(x,y)$$ depends only on the plane, not the particular vectors chosen.

Consequently, really it is

$$
K(\sigma) = K(x, y), \forall x, y \in \sigma
$$

---

### 2.4] The Geometric Picture
Imagine a tiny geodesic parallelogram spanned by $$x,y$$. Curvature causes the parallel transport loop to fail to close perfectly. The Riemann tensor measures this failure. Sectional curvature extracts the scalar curvature intensity of that failure __inside the chosen plane__. 

Sectional curvature answers the following question: If I walk in two infinitesimal directions $$x$$ and $$y$$, how much does the manifold curve within that plane?

Positive curvatur indicates that geodesics bend toward each other. Negative curvature indicates geodesics bend away from each other, while zero curvature says that geodesics stay parallel.

---

## 3] Ricci Curvature

### 3.1] Definition

Let $$M$$ be an $$n$$-dimensional Riemannian manifold and let  
$$\{z_1,\dots,z_n\}$$ be an **orthonormal basis** of $$T_pM$$. A standard formula for Ricci curvature in direction $$x$$ is

$$
\mathrm{Ric}_p(x) = \frac{1}{n-1}\sum_{i=2}^{n} \langle R(x,z_i)x , z_i\rangle
$$

where $$\{x,z_2,\dots,z_n\}$$ is an orthonormal basis.

Conceptually this is (note because of orthonormal the denominator of sectional curvature is just 1):

$$
\text{Ric}_p(x) = \frac{1}{n-1} \sum_{i=2}^{n} K(x,z_i)
$$

Consequently, **Ricci curvature = the average sectional curvature of all planes containing $$x$$.**

---

### 3.2] Geometric intuition

Fix a direction $$x$$. There are many 2-planes that contain $$x$$:

$$
\text{span}(x,z_2),\;
\text{span}(x,z_3),\;
\dots,\;
\text{span}(x,z_n)
$$

Each of those planes has its own sectional curvature. Ricci curvature takes the **average curvature of all those planes**.

What then does Ricci curvature describe? Well, it describes **volume distortion along geodesics**.

Imagine shooting out many geodesics from $$p$$ with initial velocity $$x$$.

- If Ricci $$>0 \rightarrow $$ nearby geodesics **tend to converge**
- If Ricci $$<0 \rightarrow $$ they **spread apart**

(we could perhaps imange geodesics on a sphere through a fixed point converge based on the positive curvature) More precisely:

- positive Ricci $$\rightarrow$$ small geodesic balls have **smaller volume than Euclidean**
- negative Ricci $$\rightarrow$$ **larger volume**

This is why Ricci curvature appears in:

- comparison geometry
- Ricci flow
- Einstein’s equations.

---

### 3.3] Why Ricci Curvature is Important

Ricci curvature is exactly the part of curvature that affects **volume growth**.

For a small geodesic ball of radius $$r$$,

$$
\mathrm{Vol}(B_r(p))
= \omega_n r^n \left(1 - \frac{S(p)}{6(n+2)}r^2 + O(r^3) \right)
$$

So scalar curvature tells how the **volume deviates from Euclidean space**.

---

## 4] Scalar curvature: averaging Ricci curvature

Scalar curvature is defined as

$$
K(p)=\frac{1}{n}\sum_j \mathrm{Ric}_p(z_j)
$$

It is simply the **average of Ricci curvature over all directions**.

Equivalently,

$$
S(p) = \sum_{i<j} 2K(z_i,z_j)
$$

So scalar curvature averages the sectional curvature of **all 2-planes at $$p$$**.

A note on normalization, because the two formulas above differ by a constant. With the averaged Ricci curvature of §3.1, $$\sum_j \mathrm{Ric}_p(z_j) = \frac{1}{n-1}\sum_j\sum_{i\neq j}K(z_i, z_j) = \frac{2}{n-1}\sum_{i<j}K(z_i,z_j)$$, so

$$
K(p) = \frac{2}{n(n-1)}\sum_{i<j}K(z_i,z_j), \qquad S(p) = n(n-1)\,K(p).
$$

$$K(p)$$ is the honest average over the $$\binom{n}{2}$$ coordinate planes, and $$S(p)$$ is the unnormalized trace that most of the literature calls "the scalar curvature". The volume formula in §3.3 uses $$S$$. As a check, the unit sphere $$S^2$$ has $$K(p) = 1$$ and $$S = 2$$, and the area of a geodesic disk of radius $$r$$ is $$2\pi(1 - \cos r) = \pi r^2\big(1 - \frac{r^2}{12} + O(r^4)\big)$$, which matches $$1 - \frac{S}{6(n+2)}r^2 = 1 - \frac{2}{24}r^2$$.

---

## 5] The Hierarchy of Curvature Information

We can think of the curvature tensors as progressively losing directional information.

Riemann tensor $$ R(X,Y)Z $$ characterizes the full information including curvature of every plane and direction.

Sectional curvature $$K(\sigma)$$ is slicing out Riemannian curvature tensor by focusing only on a 2-dim plane.  

Ricci curvature $$ \mathrm{Ric}_p(x) $$ is a partial average of the curvature of planes containing a specific direction $$x$$. 

Scalar curvature $$ S(p) $$ is the average curvature over **all directions**. 

Each step throws away information, and each step is still worth having. Sectional curvature is what comparison theorems use (a lower bound on $$K$$ controls how fast geodesics can spread). Ricci curvature is what controls volume and, as we will see in the [Ricci flow post]({% post_url 2026-03-14-GeoMumble(6)-ricci %}), it is the part of curvature that drives a metric toward a nicer one. It is also the curvature that shows up in optimal transport, through the convexity of entropy ([The Flow of Time (X+1)]({% post_url 2026-03-09-TemMumble(X+1) %})). Scalar curvature is a single number per point, and it is the first correction to the volume of small balls.

What none of these tell us directly is how a *family* of geodesics behaves, which is what the pictures in §2.4 and §3.2 keep pointing at ("geodesics bend toward each other"). Making that precise is the job of the Jacobi equation, the subject of the [next post]({% post_url 2026-04-04-Manifold(X+3)-jacobi %}).

---

## References

- M. P. do Carmo, *Riemannian Geometry*. Ch. 4 (the curvature tensor, its coordinate formula and symmetries, sectional, Ricci and scalar curvature). The sign conventions of this post follow do Carmo.
- J. M. Lee, *Introduction to Riemannian Manifolds*, 2nd ed. Ch. 5 (normal coordinates), Ch. 7 (curvature, with the opposite sign convention for $$R$$), Ch. 8 (Gaussian curvature of surfaces).
- A. Gray, "The volume of a small geodesic ball of a Riemannian manifold", *Michigan Mathematical Journal* 20 (1974). The expansion of $$\mathrm{Vol}(B_r(p))$$ in powers of $$r$$.

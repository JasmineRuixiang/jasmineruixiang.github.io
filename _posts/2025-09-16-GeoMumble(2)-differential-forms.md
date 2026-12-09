---
layout: post
title: 'The Dance of Space: Geom/Topo/Dynam Mumble(2): Differential Forms'
date: 2025-09-17 17:49:33
description: Intuite and define differential forms 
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

The second episode to appreciate the inner workings of space is through the differential forms. Differential forms is not an ancient subject, at least compared with calculus itself. Grassmann wrote down his "outer product" in the 1840s, and Élie Cartan turned it into a calculus of differential forms around 1900. Yet the problem it solves is as old as integration: **what kind of object is the thing we integrate?**

In a first calculus course, the integrand $$f(x)\,dx$$ is a function with a decoration. The $$dx$$ tells us which variable to integrate in, and we learn to transform it by rules ($$dx = r\,dr\,d\theta$$-type substitutions, "don't forget the Jacobian"). Then vector calculus arrives with three separate theorems (Green, Stokes, Gauss), each with its own picture, its own orientation conventions, and its own list of hypotheses. I remember memorizing them separately and feeling vaguely cheated, because they so obviously rhyme.

Differential forms are the answer to both complaints. The $$dx$$ becomes an honest object (a covector), integrands become objects that know how to measure little pieces of curves, surfaces and volumes, and the three theorems, together with the fundamental theorem of calculus, become one line:

$$
\int_M d\omega = \int_{\partial M}\omega.
$$

The plan:

1. Why the integrand should be something that eats vectors, and why orientation forces signs (§0).
2. Grassmann's outer product: the wedge of vectors as an oriented parallelogram, and its relation to determinants and to the cross product (§1).
3. Differential forms in coordinates, the wedge of forms, and how forms change under substitution (§2).
4. Pullback and integration (§3).
5. The exterior derivative, which packages gradient, curl and divergence into one operator with $$d^2 = 0$$ (§4).
6. Stokes' theorem and its special cases: FTOC, Green, Stokes, Gauss, worked out on examples (§5), and why it is all just the fundamental theorem of calculus (§6).
7. Closed versus exact forms, the angle form on the punctured plane, and a first glimpse of de Rham cohomology (§7).

I'll use the cotangent space from [Manifold and Riemannian Geometry (2)]({% post_url 2025-09-17-Manifold(2)-tangent-cotangent %}) and, near the end, the divergence and Lie derivative from the [vector field post]({% post_url 2026-03-06-Manifold(4)-VectorFields %}). Mostly, though, everything happens in $$\mathbb{R}^2$$ and $$\mathbb{R}^3$$, where we can compute everything by hand.

---

## 0] Why forms: the integrand eats vectors

Take a line integral in the plane,

$$
\int_\gamma P\,dx + Q\,dy,
$$

along a curve $$\gamma(t) = (x(t), y(t))$$, $$t \in [a, b]$$. We compute it by substituting $$dx = \dot x\,dt$$ and $$dy = \dot y\,dt$$:

$$
\int_a^b \big(P(\gamma(t))\,\dot x(t) + Q(\gamma(t))\,\dot y(t)\big)\,dt.
$$

Look at what the integrand does at each instant. It takes the velocity vector $$\dot\gamma(t) = (\dot x, \dot y)$$ and returns the number $$P\dot x + Q\dot y$$. So "$$P\,dx + Q\,dy$$" is really a rule that, at each point, eats a tangent vector and returns a number, linearly. That is exactly a covector, an element of the cotangent space $$T_p^*\mathbb{R}^2$$ from [Manifold (2)]({% post_url 2025-09-17-Manifold(2)-tangent-cotangent %}). In this reading, $$dx$$ is the covector that returns the $$x$$-component of a vector, $$dx(v) = v^1$$, and $$dy(v) = v^2$$.

Why insist on this? Because it explains two facts we otherwise memorize.

**Parametrization doesn't matter.** If we reparametrize the curve with an increasing change of variable $$t = t(s)$$, the velocity gets multiplied by $$\frac{dt}{ds}$$, the integrand (being linear in the velocity) gets multiplied by the same factor, and that is precisely the factor that the substitution rule $$dt = \frac{dt}{ds}ds$$ produces. The integral can't tell the difference. Linearity in the velocity is what makes the integral a property of the curve rather than of how we traverse it.

**Direction matters.** If we reverse the curve, the velocity flips sign, and so does the integral. A line integral is an integral over an *oriented* curve. The same will be true in every dimension: a $$k$$-form is something we integrate over an oriented $$k$$-dimensional piece of space, and reversing the orientation flips the sign.

Here is a first example that will keep coming back. Let $$\gamma(t) = (\cos t, \sin t)$$, $$t\in[0, 2\pi]$$, the unit circle counterclockwise, and take $$\alpha = -y\,dx + x\,dy$$. Then $$\alpha(\dot\gamma) = (-\sin t)(-\sin t) + (\cos t)(\cos t) = 1$$, so

$$
\oint_\gamma (-y\,dx + x\,dy) = \int_0^{2\pi} 1\,dt = 2\pi.
$$

That is twice the area of the disk, which is not a coincidence. §5 explains it.

For curves, covectors are enough. For surfaces we need something that eats *two* tangent vectors (the two sides of a tiny parallelogram on the surface) and returns a number, the amount of "stuff" through that parallelogram. Again it should be linear in each side, and again it should change sign when the orientation does. Before building such objects, let's understand the parallelograms themselves.

---

## 1] Grassmann's outer product

### 1.1] A word about the name

In linear algebra, "outer product" usually means $$uv^\top$$, the rank-one matrix. That is not what this section is about. Grassmann's *äußeres Produkt* (outer, or exterior, product) is a different operation, now usually written $$u\wedge v$$ and called the **wedge product**. The name "exterior algebra" comes from this. I mention it because the clash confused me for an embarrassingly long time.

### 1.2] The wedge of two vectors

The idea is to have an algebraic object $$u\wedge v$$ that represents the oriented parallelogram spanned by $$u$$ and $$v$$: its area, the plane it lies in, and which way around it goes. What rules should it obey?

First, it should be **bilinear**: doubling one side doubles the area, and a parallelogram on $$u + u'$$ and $$v$$ should split into those on $$u, v$$ and on $$u', v$$ (in the signed sense; drawing the two parallelograms on a common side makes this believable). Second, a degenerate parallelogram has no area, so

$$
u\wedge u = 0.
$$

From these two rules antisymmetry follows. Expand $$0 = (u + v)\wedge(u + v) = u\wedge u + u\wedge v + v\wedge u + v\wedge v = u\wedge v + v\wedge u$$, so

$$
v\wedge u = -u\wedge v.
$$

Swapping the two sides reverses the orientation. That is the whole axiom system. Let's see what it gives.

**In $$\mathbb{R}^2$$.** Write $$u = u^1e_1 + u^2e_2$$ and $$v = v^1e_1 + v^2e_2$$. Expanding by bilinearity and killing $$e_i\wedge e_i$$,

$$
u\wedge v = u^1v^2\,e_1\wedge e_2 + u^2v^1\,e_2\wedge e_1 = (u^1v^2 - u^2v^1)\,e_1\wedge e_2.
$$

The coefficient is $$\det\begin{pmatrix} u^1 & v^1 \\ u^2 & v^2\end{pmatrix}$$, the signed area of the parallelogram. It is positive when $$v$$ lies counterclockwise from $$u$$. So in the plane, the determinant is not some formula we have to accept: it is forced by "area is bilinear and degenerate parallelograms are flat".

**In $$\mathbb{R}^3$$.** The same expansion gives three independent terms:

$$
u\wedge v = (u^2v^3 - u^3v^2)\,e_2\wedge e_3 + (u^3v^1 - u^1v^3)\,e_3\wedge e_1 + (u^1v^2 - u^2v^1)\,e_1\wedge e_2.
$$

The three coefficients are exactly the components of the cross product $$u\times v$$. Each one is the signed area of the shadow of the parallelogram on a coordinate plane: the $$e_1\wedge e_2$$ coefficient is the area of its projection onto the $$xy$$-plane, and so on.

**Example.** Take $$u = (1, 0, 0)$$ and $$v = (0, 1, 1)$$. Then

$$
u\wedge v = (0\cdot 1 - 0\cdot 1)\,e_2\wedge e_3 + (0\cdot 0 - 1\cdot 1)\,e_3\wedge e_1 + (1\cdot 1 - 0\cdot 0)\,e_1\wedge e_2 = -\,e_3\wedge e_1 + e_1\wedge e_2.
$$

The parallelogram is tilted at $$45°$$. Its shadow on the $$xy$$-plane is the unit square (area $$1$$), its shadow on the $$zx$$-plane is also a unit square but traversed the other way (area $$-1$$), and its shadow on the $$yz$$-plane is a segment (area $$0$$). The true area is $$\sqrt{1^2 + 1^2} = \sqrt 2$$, which matches $$|u||v| = 1\cdot\sqrt 2$$ for these perpendicular vectors.

### 1.3] Why the cross product is a 3D accident

In $$\mathbb{R}^n$$, the wedges $$e_i\wedge e_j$$ with $$i < j$$ form a basis of the space of "bivectors", which therefore has dimension $$\binom{n}{2}$$. Only for $$n = 3$$ is $$\binom{n}{2} = n$$, and only then can we trade a bivector for a vector, by taking the normal direction to its plane (and using the orientation to pick which normal). So the cross product is the wedge product in disguise, and the disguise only fits in three dimensions. In $$\mathbb{R}^4$$ a parallelogram has six shadow areas, one for each coordinate plane, and no single normal vector. I find this a relief: the cross product's odd behavior (it is not associative, it only exists in 3D, its sign depends on the right-hand rule) all comes from forcing an oriented plane to pretend to be an arrow.

### 1.4] Three vectors and the determinant

Wedging three vectors in $$\mathbb{R}^3$$, every term with a repeated basis vector dies, and the survivors all reduce to multiples of $$e_1\wedge e_2\wedge e_3$$ with signs given by the parity of the permutation. The result is

$$
u\wedge v\wedge w = \det\big[u\ v\ w\big]\;e_1\wedge e_2\wedge e_3,
$$

the signed volume of the parallelepiped. More generally, $$n$$ vectors in $$\mathbb{R}^n$$ wedge to $$\det[v_1\cdots v_n]\,e_1\wedge\cdots\wedge e_n$$. This is a fine way to *define* the determinant: the unique number that tells how a linear map $$L$$ scales the top wedge, $$Lv_1\wedge\cdots\wedge Lv_n = (\det L)\,v_1\wedge\cdots\wedge v_n$$. Multiplicativity $$\det(LM) = \det L\det M$$ is then obvious (scale by one, then by the other), and so is the fact that $$\det L = 0$$ exactly when $$L$$ flattens some parallelepiped.

---

## 2] From wedges of vectors to differential forms

### 2.1] Covectors and their wedges

We want integrands, which *measure* parallelograms. So we repeat the construction on the dual side. A **$$k$$-covector** on a vector space $$V$$ is a function $$\omega(v_1, \dots, v_k)$$ that is linear in each slot and alternating (swapping two arguments flips the sign, equivalently $$\omega = 0$$ whenever two arguments coincide). For covectors $$\alpha, \beta$$, define their wedge as the 2-covector

$$
(\alpha\wedge\beta)(u, v) = \alpha(u)\beta(v) - \alpha(v)\beta(u),
$$

and in general

$$
(\alpha^1\wedge\cdots\wedge\alpha^k)(v_1, \dots, v_k) = \det\big[\alpha^i(v_j)\big]_{i,j = 1}^k.
$$

With $$\alpha = dx$$ and $$\beta = dy$$ on $$\mathbb{R}^2$$:

$$
(dx\wedge dy)(u, v) = u^1v^2 - u^2v^1,
$$

the signed area of the parallelogram on $$u, v$$. In $$\mathbb{R}^3$$, $$(dx\wedge dy)(u, v)$$ is the signed area of the shadow of that parallelogram on the $$xy$$-plane. So $$dx\wedge dy$$ is a little measuring device that reports projected area onto one coordinate plane. The space of $$k$$-covectors on $$\mathbb{R}^n$$ has basis $$dx^{i_1}\wedge\cdots\wedge dx^{i_k}$$ with $$i_1 < \cdots < i_k$$, and dimension $$\binom{n}{k}$$. In particular there are no nonzero $$k$$-covectors for $$k > n$$: we can't have a nonzero signed 4-volume in 3-space.

A small computation to get used to it: in $$\mathbb{R}^3$$ let $$\omega = dx\wedge dy + 2\,dy\wedge dz$$, and feed it $$u = (1, 0, 0)$$, $$v = (0, 1, 1)$$ from §1.2. We get $$(dx\wedge dy)(u, v) = 1\cdot 1 - 0\cdot 0 = 1$$ and $$(dy\wedge dz)(u, v) = 0\cdot 1 - 0\cdot 1 = 0$$, so $$\omega(u, v) = 1$$. Comparing with §1.2, this is just "pair the coefficients of $$\omega$$ with the shadow areas of $$u\wedge v$$". Covectors and vectors pair up the same way in every degree.

### 2.2] Differential forms

A **differential $$k$$-form** on an open set $$U\subseteq\mathbb{R}^n$$ (or on a manifold) is a smooth choice of $$k$$-covector at each point. In coordinates,

$$
\omega = \sum_{i_1 < \cdots < i_k} f_{i_1\cdots i_k}(x)\;dx^{i_1}\wedge\cdots\wedge dx^{i_k},
$$

with smooth coefficient functions. A 0-form is a function. On $$\mathbb{R}^3$$ there are four kinds, and each matches an old friend from vector calculus:

| Degree | General form | Vector calculus name | What it measures |
|---|---|---|---|
| 0 | $$f$$ | scalar field | value at a point |
| 1 | $$F_1\,dx + F_2\,dy + F_3\,dz$$ | vector field $$F$$, used for work | flow along a curve |
| 2 | $$G_1\,dy\wedge dz + G_2\,dz\wedge dx + G_3\,dx\wedge dy$$ | vector field $$G$$, used for flux | flow through a surface |
| 3 | $$\rho\,dx\wedge dy\wedge dz$$ | scalar density | amount in a volume |

The table shows something that classical vector calculus hides. A "vector field" plays two different roles: as a 1-form it measures work along curves, as a 2-form it measures flux through surfaces. These are different objects (they transform differently under a change of coordinates, as we'll see in §2.4), and $$\mathbb{R}^3$$ only lets us confuse them because it has a dot product and an orientation. Similarly, a function and a density are different objects: one has a value at a point, the other only makes sense integrated over a region.

### 2.3] Wedging forms

Wedge products of forms are taken pointwise, and they obey **graded commutativity**:

$$
\alpha\wedge\beta = (-1)^{kl}\,\beta\wedge\alpha \qquad (\alpha \text{ a } k\text{-form},\ \beta \text{ an } l\text{-form}).
$$

So 1-forms anticommute ($$dx\wedge dy = -dy\wedge dx$$ and $$dx\wedge dx = 0$$), while a 2-form commutes with everything. Example: on $$\mathbb{R}^2$$,

$$
(x\,dx + y\,dy)\wedge(-y\,dx + x\,dy) = x^2\,dx\wedge dy - y^2\,dy\wedge dx = (x^2 + y^2)\,dx\wedge dy,
$$

since the $$dx\wedge dx$$ and $$dy\wedge dy$$ terms vanish. Pause on the meaning: $$x\,dx + y\,dy$$ measures the radial component of a vector (times $$r$$), $$-y\,dx + x\,dy$$ measures the angular component (times $$r$$), and their wedge measures area scaled by $$r^2$$. Radial and angular directions are perpendicular, so the parallelogram they span is a rectangle.

### 2.4] The Jacobian comes for free

Here is the payoff that convinced me forms are the right language. Switch to polar coordinates, $$x = r\cos\theta$$, $$y = r\sin\theta$$. Differentiating,

$$
dx = \cos\theta\,dr - r\sin\theta\,d\theta, \qquad dy = \sin\theta\,dr + r\cos\theta\,d\theta.
$$

Now wedge, using only bilinearity and antisymmetry:

$$
dx\wedge dy = \cos\theta\cdot r\cos\theta\;dr\wedge d\theta \;-\; r\sin\theta\cdot\sin\theta\;d\theta\wedge dr = r(\cos^2\theta + \sin^2\theta)\,dr\wedge d\theta = r\,dr\wedge d\theta.
$$

The factor $$r$$, the Jacobian determinant, appeared without being asked for. This is the general rule: if $$y = F(x)$$ is a change of coordinates on $$\mathbb{R}^n$$, then

$$
dy^1\wedge\cdots\wedge dy^n = \det\Big(\frac{\partial y^i}{\partial x^j}\Big)\,dx^1\wedge\cdots\wedge dx^n,
$$

because each $$dy^i = \sum_j \frac{\partial y^i}{\partial x^j}dx^j$$, and wedging $$n$$ such sums is the determinant computation of §1.4. Note that there is no absolute value. The form keeps track of orientation; $$r\,dr\wedge d\theta$$ and $$r\,d\theta\wedge dr$$ differ by a sign. The absolute value in the change of variables formula from calculus appears only when we decide to integrate with a positive orientation (more in §3.2).

In 3D, the same computation for spherical coordinates $$(r, \varphi, \vartheta)$$, with $$\varphi$$ the angle from the $$z$$-axis, gives $$dx\wedge dy\wedge dz = r^2\sin\varphi\;dr\wedge d\varphi\wedge d\vartheta$$. That is the familiar volume element, again without memorizing anything.

What about 1-forms, which only need one factor of the Jacobian? Under the same change of coordinates, $$dy^i = \sum_j\frac{\partial y^i}{\partial x^j}dx^j$$, so the coefficients of a 1-form transform with the transpose of the Jacobian, while the coefficients of a top-degree form transform with its determinant. This is the precise sense in which the "work" and "flux" vector fields of §2.2 are different objects.

---

## 3] Pullback and integration

### 3.1] Pulling forms back

The computation in §2.4 has a name. Given a smooth map $$F: U\to V$$ and a $$k$$-form $$\omega$$ on $$V$$, the **pullback** $$F^*\omega$$ is the $$k$$-form on $$U$$ defined by

$$
(F^*\omega)_p(v_1, \dots, v_k) = \omega_{F(p)}\big(dF_p v_1, \dots, dF_p v_k\big).
$$

To measure a parallelogram at $$p$$, push its sides forward with $$dF_p$$ and measure the image with $$\omega$$. Covectors pull back, vectors push forward; this is the same direction reversal as in [Manifold (2)]({% post_url 2025-09-17-Manifold(2)-tangent-cotangent %}). Pullback has a refreshingly mechanical rule: it commutes with sums and wedges, $$F^*f = f\circ F$$ for functions, and $$F^*(dy^i) = d(y^i\circ F)$$. In practice, we **substitute**. That is exactly what we did when we replaced $$dx$$ by $$\cos\theta\,dr - r\sin\theta\,d\theta$$.

Unlike vector fields, which can only be pushed forward along diffeomorphisms (§0.6 of the [vector field post]({% post_url 2026-03-06-Manifold(4)-VectorFields %})), forms can be pulled back along *any* smooth map. That asymmetry is one reason forms are so convenient for integration: a parametrized surface is a map from a flat domain into space, and we can pull the integrand back to the flat domain.

### 3.2] Integrating a $$k$$-form

A $$k$$-form is supposed to be integrated over an oriented $$k$$-dimensional manifold. Here is how. Suppose $$M$$ is covered by one orientation-preserving parametrization $$\phi: D\to M$$, with $$D\subseteq\mathbb{R}^k$$ (in general we patch several together with a partition of unity; Lee, Ch. 16). Pull back:

$$
\phi^*\omega = g(u)\,du^1\wedge\cdots\wedge du^k,
$$

and define

$$
\int_M\omega = \int_D g(u)\,du^1\cdots du^k,
$$

an ordinary multiple integral. Why doesn't the answer depend on $$\phi$$? If $$\psi = \phi\circ F$$ is another orientation-preserving parametrization, then by §2.4, pulling back by $$F$$ multiplies $$g$$ by $$\det DF$$, which is positive. That is exactly the factor $$|\det DF|$$ in the change of variables formula for multiple integrals. The transformation law of forms and the transformation law of integrals are the same law, which is the entire reason forms are the right integrands. If $$\psi$$ reverses orientation, $$\det DF < 0$$ and we get a minus sign, which is what we want for oriented integrals.

**Example: a flux integral.** Let $$\beta = x\,dy\wedge dz + y\,dz\wedge dx + z\,dx\wedge dy$$ on $$\mathbb{R}^3$$, and integrate it over the unit sphere $$S^2$$, oriented by the outward normal. One could pull back by spherical coordinates and grind. Here is a shortcut that shows what $$\beta$$ is doing. At a point $$p$$ of the sphere, take an oriented orthonormal pair of tangent vectors $$u, v$$ with $$u\times v = p$$ (outward). Then $$\beta_p(u, v)$$ pairs the coefficient vector $$(x, y, z) = p$$ with the shadow areas of $$u\wedge v$$, which by §1.2 are the components of $$u\times v = p$$. So $$\beta_p(u, v) = p\cdot p = 1$$. On the sphere $$\beta$$ is the area form, and

$$
\int_{S^2}\beta = \mathrm{area}(S^2) = 4\pi.
$$

We'll get the same number from Gauss's theorem in §5.4.

### 3.3] Orientation, briefly

An orientation is a consistent choice of "positive" ordered basis for every tangent space, or equivalently of which top-degree forms count as positive. $$\mathbb{R}^n$$, spheres and tori are orientable. The Möbius strip is not: walking once around its core, a little clockwise circle comes back counterclockwise. On a non-orientable manifold we can't integrate top-degree forms in this sense (we would use densities instead, the absolute-value version). I won't dwell on it, but it is the reason every theorem below carries the word "oriented".

---

## 4] The exterior derivative

### 4.1] Definition

For a function $$f$$, the **differential** is the 1-form

$$
df = \sum_i\frac{\partial f}{\partial x^i}\,dx^i, \qquad df(v) = \text{directional derivative of } f \text{ along } v.
$$

Note that $$df$$ needs no metric, unlike the gradient vector $$\nabla f$$ (to turn $$df$$ into an arrow we need an inner product). The exterior derivative extends $$d$$ to all forms by the rule

$$
d\Big(f\,dx^{i_1}\wedge\cdots\wedge dx^{i_k}\Big) = df\wedge dx^{i_1}\wedge\cdots\wedge dx^{i_k},
$$

extended linearly. It raises the degree by one. It is the unique operator with these properties (Lee, Ch. 14):

- $$d$$ is linear, and on functions it is the differential.
- **Leibniz rule with a sign:** $$d(\alpha\wedge\beta) = d\alpha\wedge\beta + (-1)^k\alpha\wedge d\beta$$ for a $$k$$-form $$\alpha$$.
- $$d\circ d = 0$$.

It also **commutes with pullback**, $$F^*(d\omega) = d(F^*\omega)$$, for every smooth map $$F$$. This is a big deal: it means $$d$$ does not depend on the coordinates used to compute it, so it makes sense on any manifold.

### 4.2] Why $$d^2 = 0$$

For a function,

$$
d(df) = d\Big(\sum_i\frac{\partial f}{\partial x^i}dx^i\Big) = \sum_{i,j}\frac{\partial^2 f}{\partial x^j\partial x^i}\,dx^j\wedge dx^i.
$$

The coefficients are symmetric in $$i, j$$ (mixed partials commute) and the wedges are antisymmetric, so the terms cancel in pairs: the $$(i, j)$$ and $$(j, i)$$ terms are $$\frac{\partial^2 f}{\partial x^j\partial x^i}\big(dx^j\wedge dx^i + dx^i\wedge dx^j\big) = 0$$. For higher forms the Leibniz rule reduces to this case. So $$d^2 = 0$$ is "mixed partial derivatives commute", rewritten. Remember the Lie bracket computation in the [vector field post]({% post_url 2026-03-06-Manifold(4)-VectorFields %}) §3.2, where second derivatives cancelled for the same reason; the same symmetry is at work.

### 4.3] Gradient, curl and divergence

On $$\mathbb{R}^3$$, with the dictionary of §2.2, let's compute $$d$$ in each degree.

**Degree 0.** $$df = \frac{\partial f}{\partial x}dx + \frac{\partial f}{\partial y}dy + \frac{\partial f}{\partial z}dz$$. The coefficients are $$\nabla f$$.

**Degree 1.** Let $$\alpha = F_1\,dx + F_2\,dy + F_3\,dz$$. Term by term,

$$
\begin{aligned}
d(F_1\,dx) &= \frac{\partial F_1}{\partial y}dy\wedge dx + \frac{\partial F_1}{\partial z}dz\wedge dx = -\frac{\partial F_1}{\partial y}dx\wedge dy + \frac{\partial F_1}{\partial z}dz\wedge dx,\\
d(F_2\,dy) &= \frac{\partial F_2}{\partial x}dx\wedge dy - \frac{\partial F_2}{\partial z}dy\wedge dz,\\
d(F_3\,dz) &= -\frac{\partial F_3}{\partial x}dz\wedge dx + \frac{\partial F_3}{\partial y}dy\wedge dz.
\end{aligned}
$$

Collecting,

$$
d\alpha = \Big(\frac{\partial F_3}{\partial y} - \frac{\partial F_2}{\partial z}\Big)dy\wedge dz + \Big(\frac{\partial F_1}{\partial z} - \frac{\partial F_3}{\partial x}\Big)dz\wedge dx + \Big(\frac{\partial F_2}{\partial x} - \frac{\partial F_1}{\partial y}\Big)dx\wedge dy.
$$

The coefficients are $$\nabla\times F$$, now in the flux slots of the table. So the curl of a work field is a flux field. That explains why curl is "a vector field" but behaves strangely under reflections (it's really a 2-form).

**Degree 2.** Let $$\beta = G_1\,dy\wedge dz + G_2\,dz\wedge dx + G_3\,dx\wedge dy$$. In $$d(G_1\,dy\wedge dz)$$ only the $$\frac{\partial G_1}{\partial x}dx$$ part of $$dG_1$$ survives, and similarly for the others. Since $$dy\wedge dz\wedge dx$$ and $$dz\wedge dx\wedge dy$$ are cyclic (even) permutations of $$dx\wedge dy\wedge dz$$,

$$
d\beta = \Big(\frac{\partial G_1}{\partial x} + \frac{\partial G_2}{\partial y} + \frac{\partial G_3}{\partial z}\Big)\,dx\wedge dy\wedge dz.
$$

The coefficient is $$\nabla\cdot G$$.

So grad, curl and div are one operator, $$d$$, applied in degrees 0, 1 and 2. And $$d^2 = 0$$ in degrees 0 and 1 says

$$
\nabla\times(\nabla f) = 0, \qquad \nabla\cdot(\nabla\times F) = 0.
$$

Two identities from a vector calculus course, which I used to verify by expanding nine partial derivatives, are a single fact about mixed partials.

**Examples.** The rotation field $$W = (-y, x, 0)$$ from the [vector field post]({% post_url 2026-03-06-Manifold(4)-VectorFields %}) has work form $$\alpha_W = -y\,dx + x\,dy$$, and

$$
d\alpha_W = -dy\wedge dx + dx\wedge dy = 2\,dx\wedge dy,
$$

so $$\nabla\times W = (0, 0, 2)$$: a constant swirl about the $$z$$-axis, twice the angular velocity of the flow. The Euler field $$E = (x, y, z)$$ has flux form $$\beta_E = x\,dy\wedge dz + y\,dz\wedge dx + z\,dx\wedge dy$$ (the $$\beta$$ of §3.2), and

$$
d\beta_E = 3\,dx\wedge dy\wedge dz,
$$

so $$\nabla\cdot E = 3$$, consistent with $$\operatorname{div}E = n$$ there.

### 4.4] Divergence without coordinates (optional)

Where does the flux form of a vector field come from, without the dictionary? Let $$\mu = dx\wedge dy\wedge dz$$ be the volume form, and define the **interior product** $$\iota_X\mu$$ as the 2-form obtained by feeding $$X$$ into the first slot: $$(\iota_X\mu)(u, v) = \mu(X, u, v)$$. Expanding the determinant,

$$
\iota_X(dx\wedge dy\wedge dz) = X^1\,dy\wedge dz - X^2\,dx\wedge dz + X^3\,dx\wedge dy = X^1\,dy\wedge dz + X^2\,dz\wedge dx + X^3\,dx\wedge dy.
$$

That is exactly the flux form. It makes sense geometrically: $$\mu(X, u, v)$$ is the volume of the slanted box swept out when the parallelogram $$u\wedge v$$ is dragged along $$X$$ for unit time, which is how much fluid crosses it. So divergence is $$d(\iota_X\mu) = (\operatorname{div}X)\,\mu$$.

In §3.5 of the [vector field post]({% post_url 2026-03-06-Manifold(4)-VectorFields %}), divergence was defined by $$\mathcal{L}_X\mu = (\operatorname{div}X)\,\mu$$, the rate at which the flow of $$X$$ expands volume. The two definitions agree because of **Cartan's magic formula**

$$
\mathcal{L}_X\omega = d(\iota_X\omega) + \iota_X(d\omega)
$$

(Lee, Ch. 14). For $$\omega = \mu$$ a top-degree form, $$d\mu = 0$$ (there are no $$(n+1)$$-forms), and the formula reduces to $$\mathcal{L}_X\mu = d(\iota_X\mu)$$. So "how fast the flow expands volume" and "net flux out of a tiny box" are the same number, which is the infinitesimal version of Gauss's theorem.

### 4.5] What $$d$$ measures

Is there a picture of $$d\alpha$$ for a 1-form? Yes: **circulation around tiny loops**. For vectors $$u, v$$ at $$p$$, let $$P_\varepsilon$$ be the parallelogram with corner $$p$$ and sides $$\varepsilon u$$, $$\varepsilon v$$, traversed in the order $$u$$, then $$v$$, then back. Then

$$
d\alpha_p(u, v) = \lim_{\varepsilon\to 0}\frac{1}{\varepsilon^2}\oint_{\partial P_\varepsilon}\alpha.
$$

Check with $$\alpha_W = -y\,dx + x\,dy$$ around the square $$[0,\varepsilon]^2$$, counterclockwise. Bottom edge ($$y = 0$$): $$\alpha_W = x\,dy = 0$$ along it since $$dy = 0$$, contributing $$0$$. Right edge ($$x = \varepsilon$$, $$y$$ from $$0$$ to $$\varepsilon$$): $$\int\varepsilon\,dy = \varepsilon^2$$. Top edge ($$y = \varepsilon$$, $$x$$ from $$\varepsilon$$ to $$0$$): $$\int_\varepsilon^0 -\varepsilon\,dx = \varepsilon^2$$. Left edge ($$x = 0$$): $$0$$. Total $$2\varepsilon^2$$, and dividing by $$\varepsilon^2$$ gives $$2 = d\alpha_W(e_1, e_2)$$. In the same way, $$d\beta$$ for a 2-form is the net flux out of a tiny box, divided by its volume.

There is also a coordinate-free formula that brings the Lie bracket in:

$$
d\alpha(X, Y) = X\big(\alpha(Y)\big) - Y\big(\alpha(X)\big) - \alpha([X, Y])
$$

(Lee, Ch. 14). The last term is there because a "parallelogram" made by following the flows of $$X$$ and $$Y$$ doesn't close when they don't commute, exactly the gap from §3.3 of the [vector field post]({% post_url 2026-03-06-Manifold(4)-VectorFields %}).

If the limit formula above reminds you of Stokes' theorem, that's the point: it *is* Stokes' theorem for an infinitesimal parallelogram. Integrating it up is the next section.

---

## 5] Three in one: Stokes' theorem

> **Generalized Stokes' theorem.** Let $$M$$ be a compact oriented $$k$$-dimensional manifold with boundary $$\partial M$$, with the induced orientation on $$\partial M$$, and let $$\omega$$ be a smooth $$(k-1)$$-form on $$M$$. Then
> $$
> \int_M d\omega = \int_{\partial M}\omega.
> $$

The induced ("outward normal first") orientation means: an ordered basis $$(v_1, \dots, v_{k-1})$$ of $$T_p\partial M$$ is positive when $$(n, v_1, \dots, v_{k-1})$$ is positive for $$M$$, with $$n$$ pointing out of $$M$$. For a region in the plane, at the rightmost point of a disk the outward normal is $$e_1$$, so the positive tangent is $$e_2$$: the boundary goes counterclockwise. For an interval $$[a, b]$$, the outward direction is $$+$$ at $$b$$ and $$-$$ at $$a$$, so $$\partial[a, b] = \{b\} - \{a\}$$.

The theorem says: **the total of the infinitesimal circulations (or fluxes) inside equals the circulation (or flux) around the edge.** The picture is §4.5 summed up. Chop $$M$$ into tiny pieces. On each, $$\int d\omega\approx$$ the integral of $$\omega$$ around its edge. Adding up, every interior edge is traversed twice in opposite directions and cancels, and only the outer boundary survives. Let's see what it says in each dimension, with examples.

### 5.1] $$k = 1$$: the fundamental theorem of calculus

Take $$M = [a, b]$$ and a 0-form $$f$$. Then $$d f = f'(x)\,dx$$, and integrating a 0-form over the oriented points $$\{b\} - \{a\}$$ means evaluating with signs:

$$
\int_a^b f'(x)\,dx = f(b) - f(a).
$$

More generally, for any oriented curve $$\gamma$$ from $$p$$ to $$q$$ in $$\mathbb{R}^n$$,

$$
\int_\gamma df = f(q) - f(p),
$$

the gradient theorem. A consequence that will matter in §7: **the integral of $$df$$ around any closed curve is zero.**

### 5.2] $$k = 2$$ in the plane: Green's theorem

Take a region $$D\subseteq\mathbb{R}^2$$ and $$\omega = P\,dx + Q\,dy$$. From §4.3 (with no $$z$$), $$d\omega = \big(\frac{\partial Q}{\partial x} - \frac{\partial P}{\partial y}\big)\,dx\wedge dy$$, and Stokes becomes Green's theorem:

$$
\oint_{\partial D} P\,dx + Q\,dy = \iint_D\Big(\frac{\partial Q}{\partial x} - \frac{\partial P}{\partial y}\Big)\,dx\,dy,
$$

with $$\partial D$$ counterclockwise.

**Example 1: area from the boundary.** Take $$\omega = \frac{1}{2}(x\,dy - y\,dx)$$. Then $$d\omega = \frac{1}{2}(dx\wedge dy - dy\wedge dx) = dx\wedge dy$$, so

$$
\mathrm{Area}(D) = \frac{1}{2}\oint_{\partial D}(x\,dy - y\,dx).
$$

This explains §0: $$\oint(-y\,dx + x\,dy) = 2\,\mathrm{Area}$$, which was $$2\pi$$ for the unit disk. For an ellipse $$x = a\cos t$$, $$y = b\sin t$$, we get $$x\,dy - y\,dx = (ab\cos^2 t + ab\sin^2 t)\,dt = ab\,dt$$, so the area is $$\frac{1}{2}\cdot 2\pi ab = \pi ab$$, without ever integrating over the inside. Mechanical planimeters, which measure the area of a region by tracing its boundary, are built on this.

**Example 2: why the proof is FTOC.** Let's prove Green's theorem on a rectangle $$R = [a, b]\times[c, d]$$ for $$\omega = P\,dx$$ (the $$Q\,dy$$ part is symmetric). The inside: $$d\omega = -\frac{\partial P}{\partial y}dx\wedge dy$$, and integrating in $$y$$ first by the fundamental theorem of calculus,

$$
\iint_R -\frac{\partial P}{\partial y}\,dx\,dy = -\int_a^b\big(P(x, d) - P(x, c)\big)\,dx.
$$

The boundary, counterclockwise: along the bottom ($$y = c$$, $$x$$ from $$a$$ to $$b$$) we get $$\int_a^b P(x, c)\,dx$$; along the top ($$y = d$$, $$x$$ from $$b$$ to $$a$$) we get $$-\int_a^b P(x, d)\,dx$$; along the vertical sides $$dx = 0$$ and $$P\,dx$$ contributes nothing. The two sides agree. Notice where the minus sign in $$\frac{\partial Q}{\partial x} - \frac{\partial P}{\partial y}$$ came from: the top edge is traversed backwards.

### 5.3] $$k = 2$$ in space: the classical Stokes theorem

For an oriented surface $$S\subset\mathbb{R}^3$$ with boundary curve $$\partial S$$, take the work form $$\alpha_F = F_1\,dx + F_2\,dy + F_3\,dz$$. Its $$d$$ is the flux form of $$\nabla\times F$$, so Stokes reads

$$
\iint_S(\nabla\times F)\cdot n\,dA = \oint_{\partial S}F\cdot dr.
$$

**Example.** Let $$F = W = (-y, x, 0)$$ and $$S$$ the upper unit hemisphere, oriented by the outward normal $$n = (x, y, z)$$. The induced orientation on the boundary (the equator) is counterclockwise seen from above, and the right side is the computation of §0: $$\oint = 2\pi$$. On the left, $$\nabla\times W = (0, 0, 2)$$, so $$(\nabla\times W)\cdot n = 2z$$. In spherical coordinates ($$\varphi$$ from the north pole, $$dA = \sin\varphi\,d\varphi\,d\vartheta$$),

$$
\iint_S 2z\,dA = 2\int_0^{2\pi}\int_0^{\pi/2}\cos\varphi\sin\varphi\,d\varphi\,d\vartheta = 2\cdot 2\pi\cdot\frac{1}{2} = 2\pi.
$$

They agree. Now replace the hemisphere by the flat unit disk with normal $$(0, 0, 1)$$: the integrand is the constant $$2$$, and the answer is $$2\cdot\pi = 2\pi$$ again. Any surface with the same boundary gives the same flux of a curl. That is Stokes applied twice: the difference of two such surfaces is (roughly) the boundary of the region between them, and the flux of $$\nabla\times F$$ out of a closed region is $$\int\nabla\cdot(\nabla\times F) = 0$$. Here $$d^2 = 0$$ shows up as a physical statement: curl fields have no sources, so whatever flows into a closed surface must flow out.

### 5.4] $$k = 3$$: Gauss's divergence theorem

For a solid region $$V\subset\mathbb{R}^3$$ and the flux form $$\beta_G$$ of a vector field $$G$$, $$d\beta_G = (\nabla\cdot G)\,dx\wedge dy\wedge dz$$, and Stokes reads

$$
\iiint_V\nabla\cdot G\;dV = \iint_{\partial V}G\cdot n\;dA.
$$

**Example.** $$G = E = (x, y, z)$$ on the unit ball. The left side is $$3\cdot\frac{4}{3}\pi = 4\pi$$. The right side is the flux integral computed in §3.2, where we found that $$\beta_E$$ restricts to the area form on the sphere, giving $$4\pi$$. Two independent computations, one number.

In probability language, Gauss's theorem is what turns the continuity equation $$\frac{\partial\rho}{\partial t} + \nabla\cdot(\rho X) = 0$$ from §4 of the [vector field post]({% post_url 2026-03-06-Manifold(4)-VectorFields %}) into a statement about regions: the rate of change of the probability mass inside $$V$$ equals minus the flux of $$\rho X$$ out through $$\partial V$$. Mass is neither created nor destroyed, it only crosses boundaries.

### 5.5] The dictionary

| $$k$$ | $$M$$ | $$\omega$$ | $$d\omega$$ | Classical name |
|---|---|---|---|---|
| 1 | curve | function $$f$$ | $$df$$ (gradient) | fundamental theorem of calculus / gradient theorem |
| 2 | plane region | $$P\,dx + Q\,dy$$ | $$\big(\frac{\partial Q}{\partial x} - \frac{\partial P}{\partial y}\big)dx\wedge dy$$ | Green |
| 2 | surface in $$\mathbb{R}^3$$ | work form of $$F$$ | flux form of $$\nabla\times F$$ | Stokes |
| 3 | solid in $$\mathbb{R}^3$$ | flux form of $$G$$ | $$(\nabla\cdot G)\,dV$$ | Gauss |

---

## 6] The fundamental theorem of calculus, again

High dimensional Stokes' theorem is exactly the fundamental theorem of calculus (FTOC) in high-dimensional space. I wrote that sentence in my first notes for this post without being able to defend it. Here is the defense.

The proof of the general theorem has two steps (Lee, Ch. 16; Spivak, *Calculus on Manifolds*, Ch. 5).

**Step 1: a cube.** Take $$M = [0, 1]^k$$ and a $$(k-1)$$-form, which by linearity we may assume is a single term

$$
\omega = f\,dx^1\wedge\cdots\wedge\widehat{dx^i}\wedge\cdots\wedge dx^k
$$

(the hat means "omit"). Then $$d\omega = (-1)^{i-1}\frac{\partial f}{\partial x^i}\,dx^1\wedge\cdots\wedge dx^k$$, since moving $$dx^i$$ from the front into its slot passes it over $$i - 1$$ one-forms. Integrate over the cube, doing the $$x^i$$ integral first with the one-variable FTOC:

$$
\int_{[0,1]^k}d\omega = (-1)^{i-1}\int_{[0,1]^{k-1}}\Big(f\big|_{x^i = 1} - f\big|_{x^i = 0}\Big)\,dx^1\cdots\widehat{dx^i}\cdots dx^k.
$$

On the other side, $$\omega$$ vanishes on the faces where some $$x^j$$ with $$j\neq i$$ is constant (since $$dx^j$$ appears in $$\omega$$ and is zero along such a face). Only the two faces $$x^i = 0$$ and $$x^i = 1$$ contribute, with opposite induced orientations, and the signs work out to match $$(-1)^{i-1}$$. Green's rectangle in §5.2 was the case $$k = 2$$, $$i = 2$$. So on a cube, Stokes *is* FTOC applied in one variable, with the other variables along for the ride.

**Step 2: glue.** A general compact $$M$$ is covered by charts that look like cubes (or half-cubes at the boundary). A partition of unity splits $$\omega$$ into pieces each supported in one chart, Step 1 handles each piece, and the interior faces cancel because neighboring pieces induce opposite orientations on a shared face. This is the "chop into tiny pieces" picture from §5, made rigorous.

So the multidimensional theorem has no new analytic content beyond the one-variable FTOC. The new content is algebraic: the wedge product and $$d$$ organize the signs so that all the one-variable FTOCs fit together, and the interior cancellations happen automatically. I find this the most satisfying part of the subject. Green's, Stokes' and Gauss' theorems were never three facts. They were the fundamental theorem of calculus, seen through the right bookkeeping.

---

## 7] Closed versus exact: the angle form

### 7.1] Two definitions

A form $$\omega$$ is **closed** if $$d\omega = 0$$, and **exact** if $$\omega = d\eta$$ for some form $$\eta$$. Since $$d^2 = 0$$, every exact form is closed. In vector calculus terms, for 1-forms on a region of $$\mathbb{R}^3$$: exact means $$F = \nabla f$$ is a gradient (conservative), and closed means $$\nabla\times F = 0$$. Is every curl-free field a gradient? The answer depends on the shape of the region, not on the field, and this is where topology enters.

### 7.2] The angle form

On the punctured plane $$\mathbb{R}^2\setminus\{0\}$$, consider

$$
\omega = \frac{-y\,dx + x\,dy}{x^2 + y^2}.
$$

**It is closed.** With $$P = -\frac{y}{x^2 + y^2}$$ and $$Q = \frac{x}{x^2 + y^2}$$,

$$
\frac{\partial Q}{\partial x} = \frac{(x^2 + y^2) - 2x^2}{(x^2 + y^2)^2} = \frac{y^2 - x^2}{(x^2 + y^2)^2}, \qquad
\frac{\partial P}{\partial y} = -\frac{(x^2 + y^2) - 2y^2}{(x^2 + y^2)^2} = \frac{y^2 - x^2}{(x^2 + y^2)^2},
$$

so $$d\omega = \big(\frac{\partial Q}{\partial x} - \frac{\partial P}{\partial y}\big)dx\wedge dy = 0$$.

**It is not exact.** On the unit circle, the integrand from §0 is divided by $$x^2 + y^2 = 1$$, so

$$
\oint_{S^1}\omega = 2\pi \neq 0.
$$

If $$\omega$$ were $$df$$ for a function $$f$$ on $$\mathbb{R}^2\setminus\{0\}$$, the integral around a closed curve would vanish by §5.1. So no such $$f$$ exists.

What is going on? In polar coordinates, using $$x\,dy - y\,dx = r^2\,d\theta$$ (pull back by the polar map and compare with §2.3), $$\omega = d\theta$$. Locally, $$\omega$$ *is* exact, the differential of the angle. But the angle is not a function on the punctured plane: walking once around the origin, $$\theta$$ increases by $$2\pi$$ and can't come back to where it started. The form $$d\theta$$ is perfectly global, while $$\theta$$ is not. This is the same phenomenon as the field $$\frac{\partial}{\partial\theta}$$ on the circle in §0.3 of the [vector field post]({% post_url 2026-03-06-Manifold(4)-VectorFields %}): a global object built from a coordinate that itself fails to be global.

Why does Stokes not apply on the disk? Because the disk contains the origin, where $$\omega$$ is not defined. The hole is exactly what breaks the argument "closed curve bounds a region, so the integral is $$\int d\omega = 0$$".

There is a physical version that I like. The magnetic field around a long straight wire carrying current $$I$$ is $$B = \frac{\mu_0 I}{2\pi}\cdot\frac{(-y, x)}{x^2 + y^2}$$, which is our $$\omega$$ times a constant. Outside the wire it is curl-free, yet its circulation around the wire is $$\mu_0 I$$ (Ampère's law). The current hides in the hole.

### 7.3] Winding numbers

Because $$\omega$$ is closed, Stokes on an annulus shows that $$\oint_\gamma\omega$$ is unchanged when $$\gamma$$ is deformed without crossing the origin. For a closed curve,

$$
\frac{1}{2\pi}\oint_\gamma\omega = \text{number of times } \gamma \text{ winds counterclockwise around } 0,
$$

since $$\omega = d\theta$$ measures the angle swept. A curve that doesn't encircle the origin gets $$0$$, the unit circle traversed twice gets $$2$$, and so on.

This gives a clean formula for the index of a zero of a vector field from §0.4 of the [vector field post]({% post_url 2026-03-06-Manifold(4)-VectorFields %}). Think of a planar field $$X$$ as a map $$X: \mathbb{R}^2\setminus\{\text{zeros}\}\to\mathbb{R}^2\setminus\{0\}$$. The index of an isolated zero $$p$$ is the winding number of the arrow along a small circle $$c$$ around $$p$$:

$$
\mathrm{ind}_p(X) = \frac{1}{2\pi}\oint_c X^*\omega.
$$

Check with the rotation field: on the unit circle $$c(t) = (\cos t, \sin t)$$, $$X(c(t)) = (-\sin t, \cos t) = (\cos(t + \pi/2), \sin(t + \pi/2))$$. Its angle is $$t + \pi/2$$, so $$X^*\omega$$ pulls back to $$dt$$, and the index is $$\frac{2\pi}{2\pi} = 1$$, matching the table there. (A neuroscience aside: when a population trajectory rotates in a jPCA plane, as in [this post]({% post_url 2025-08-16-Research(1)-jPCA %}), $$\frac{1}{2\pi}\int\omega$$ along the projected trajectory counts how many cycles it completes, as long as it stays away from the origin.)

### 7.4] A first glimpse of de Rham cohomology

The quotient

$$
H^k_{\mathrm{dR}}(M) = \frac{\{\text{closed } k\text{-forms}\}}{\{\text{exact } k\text{-forms}\}}
$$

is the **$$k$$-th de Rham cohomology** of $$M$$. It measures how many closed forms fail to be exact, and therefore (as the angle form shows) how many "holes" of the right dimension $$M$$ has.

- On $$\mathbb{R}^n$$, or any star-shaped region, every closed form is exact (the **Poincaré lemma**), so $$H^k = 0$$ for $$k\ge 1$$. For 1-forms the proof is concrete: define $$f(p) = \int_{[0, p]}\alpha$$ along the straight segment from the center; closedness and Stokes on small triangles show that $$df = \alpha$$.
- On $$\mathbb{R}^2\setminus\{0\}$$, $$H^1\cong\mathbb{R}$$, spanned by the class of the angle form. Any closed 1-form $$\alpha$$ there can be written as $$\alpha = c\,\omega + df$$, with $$c = \frac{1}{2\pi}\oint_{S^1}\alpha$$. One number, one hole.
- On the torus, $$H^1\cong\mathbb{R}^2$$: one angle form for each of the two independent loops.

The striking thing is that $$H^k$$ is defined using only calculus ($$d$$ and forms), yet it depends only on the topology of $$M$$. Two spaces that can be deformed into each other have the same de Rham cohomology. This is the start of a long story (Bott and Tu, Ch. 1), which connects back to Poincaré–Hopf: the Euler characteristic that the indices of a vector field add up to is the alternating sum of the dimensions of the $$H^k$$.

---

## 8] Summary

| Idea | One-line version |
|---|---|
| Why forms | integrands eat tangent vectors, linearly and with orientation |
| Wedge of vectors | oriented parallelogram; coefficients are determinants (in 3D, the cross product) |
| $$k$$-form | smooth field of alternating $$k$$-linear functions; on $$\mathbb{R}^3$$: functions, work, flux, densities |
| Change of coordinates | wedging the differentials produces the Jacobian determinant automatically |
| Pullback | substitute; the transformation law of forms is the change of variables formula |
| Exterior derivative | $$d$$ is grad, curl, div in one; $$d^2 = 0$$ is symmetry of mixed partials |
| Stokes | $$\int_M d\omega = \int_{\partial M}\omega$$, which is FTOC applied one variable at a time |
| Closed vs exact | the angle form is closed but not exact on $$\mathbb{R}^2\setminus\{0\}$$; the gap is de Rham cohomology |

What I take away from all this: the integrand is an object in its own right. Once we let it eat vectors, the Jacobians, the orientations, the signs in Green's theorem and the three classical theorems all stop being rules to memorize and become consequences of "area is bilinear and alternating". The holes of a space then show up as closed forms that refuse to be exact.

---

## References

- J. M. Lee, *Introduction to Smooth Manifolds*, 2nd ed. Ch. 11 (covectors, the differential, line integrals, conservative fields), Ch. 14 (differential forms, the exterior derivative, Cartan's formula), Ch. 15 (orientations), Ch. 16 (integration on manifolds, Stokes' theorem), Ch. 17 (de Rham cohomology).
- L. W. Tu, *An Introduction to Manifolds*, 2nd ed. Ch. 1 (alternating multilinear functions and differential forms on $$\mathbb{R}^n$$), and the later chapters on integration and de Rham cohomology.
- M. Spivak, *Calculus on Manifolds*. Ch. 4 (forms and chains) and Ch. 5 (Stokes' theorem on manifolds).
- R. Bott and L. W. Tu, *Differential Forms in Algebraic Topology*. Ch. 1 (de Rham theory, the Poincaré lemma).
- T. Needham, *Visual Differential Geometry and Forms*. Act V (forms, with many pictures).
- J. W. Milnor, *Topology from the Differentiable Viewpoint*. The index of a zero, winding numbers and the Poincaré–Hopf theorem.

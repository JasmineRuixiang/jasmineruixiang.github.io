---
layout: post
title: "Manifold and Riemannian Geometry (X): Riemannian metric and Riemannian manifold"
date: 2026-02-24 23:06:01
description: Riemannian metrics as smoothly varying inner products, what they let us measure, gradients and natural gradients, isometries, and the geometry of SPD matrices
series: Manifold and Riemannian Geometry
# thumbnail: /assets/img/blogs/rmx.png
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

## 0] Intuition and Introduction

Look back at what the series has built so far. A smooth manifold ([part (1)]({% post_url 2025-08-29-Manifold(1)-definition %})) has tangent spaces ([part (2)]({% post_url 2025-09-17-Manifold(2)-tangent-cotangent %})), smooth maps between manifolds have differentials ([part (3)]({% post_url 2025-01-14-Manifold(3)-imsubembedding %})), and vector fields have flows and brackets ([part (4)]({% post_url 2026-03-06-Manifold(4)-VectorFields %})). That's a lot of structure, and yet there's a whole list of everyday questions that none of it can answer. How long is this curve? What is the angle between these two tangent vectors? What is the area of this region? Which direction is "steepest uphill" for a function? How far apart are two points?

Each of these needs a ruler, and a bare smooth manifold doesn't come with one. Here is a quick way to convince ourselves. Stretch the plane horizontally by a factor of two, $$(x, y)\mapsto(2x, y)$$. This is a diffeomorphism, so as smooth manifolds the stretched plane and the original are the same object, with the same tangent spaces, the same smooth curves, the same vector fields. But a circle becomes an ellipse, right angles become other angles, and distances change. So lengths and angles are *extra* information, which we have to choose. A Riemannian metric is that choice, made one tangent space at a time.

I find it helpful to keep two pictures in mind throughout. The first is the ant on the sphere from part (2), who can't step outside her surface but can carry a tiny ruler and protractor. A Riemannian metric is the ruler and protractor at each point. The second picture is from data. A recording of $$N$$ neurons gives points in $$\mathbb{R}^N$$, and the question "how different are these two population states?" has no single answer: raw Euclidean distance, Mahalanobis distance after whitening, or a distance between the probability distributions the states encode all give different answers. Choosing among them is choosing a metric.

The plan:

1. What a Riemannian metric is, and how it differs from (and produces) a metric in the sense of metric spaces (§1).
2. The formal definition, its coordinate expression $$g_{ij}$$, and examples: Euclidean space in polar coordinates, the sphere, the hyperbolic half plane (§2).
3. What we can now measure: lengths, angles, volumes, distances (§3).
4. The metric converts covectors into vectors. In particular, the gradient of a function depends on the metric, which leads to the natural gradient in machine learning (§4).
5. Maps and vector fields that preserve the metric: isometries and Killing fields (§5).
6. All of this applied to the space of symmetric positive definite matrices, where several metrics compete (§6).

A question to start: Given a topological manifold, we could use charts/atlas to give coordinates to the local neighborhoods. You may then wonder, well, since we could calculate length/area/volume in the Eulcidean space, doesn't that naturally mean we already have a notion of measurement on the topological manifold itself? Why bother specifying another metric on the topological manifold? After reading this blog, I hope you could immediately notice the logical fallacies behind such claim!

---

## 1] Riemannian Metric

Note: There's a fundamental difference and perhaps surprising connection between Riemannian metric and the usual term of metric used in metric space. The word "metric" is doing two different jobs, and it's worth separating them before we define anything.

### 1.1] Metric space: global distance as a primitive

In a metric space, we start with a function  

$$
d : X \times X \to \mathbb{R}
$$  

satisfying positivity, symmetry, and the triangle inequality. That's it. There's no smoothness, no coordinates, and no tangent spaces: a metric space is **purely topological/analytic**: it tells us how far apart two points are, globally, with no notion of infinitesimal structure.

---

### 1.2] Riemannian metric: infinitesimal inner product

On a smooth manifold, a Riemannian metric assigns to each point $$p \in M$$ an inner product  

$$
g_p : T_p M \times T_p M \to \mathbb{R}
$$  

that varies smoothly with $$p$$.

So instead of distances between points, we get:
- lengths of tangent vectors  
- angles  
- infinitesimal geometry  

This is fundamentally **local** (infinitesimal) data. It tells us how to measure velocities, not how to measure the distance between Paris and Tokyo. To get from one to the other, we have to integrate.

---

### 1.3] The key bridge: Riemannian metric ⇒ metric space

A Riemannian metric *induces* a metric space structure.

Given $$g$$, define the length of a curve 

$$
L(\gamma) = \int \sqrt{g_{\gamma(t)}(\dot{\gamma}(t), \dot{\gamma}(t))} \, dt
$$

Then define distance:

$$
d(p,q) = \inf_{\gamma: p \to q} L(\gamma)
$$

This turns the manifold into a metric space: consequently, we know that **Riemannian metric always induces a metric space** (we'll check this carefully in §3.4, since positivity is less obvious than it looks).

However, it's not the other way around: A general metric space **does not come from a Riemannian metric**. Why not?

Because a metric space:
- has no notion of tangent space  
- no smooth structure  
- no way to define inner products locally  

Even worse:
- many metric spaces are highly singular (fractals, graphs, etc.)
- even smooth manifolds can carry metrics that are not induced by any Riemannian structure (e.g. Finsler metrics, where each tangent space gets a norm that doesn't come from an inner product, like the $$\ell^1$$ "taxicab" norm)

Here's a nice conceptual hierarchy:

$$
\text{Riemannian geometry}
\;\subset\;
\text{length spaces}
\;\subset\;
\text{metric spaces}
$$

While Riemannian metric is **infinitesimal inner product**, metric space is **global distance function**. A Riemannian metric is like specifying a **quadratic form at each point**, and the metric space distance is what we get after **integrating that local data globally**. In a word, a Riemannian metric is a *differential (local) object*,  while a metric space metric is an *integrated (global) object*.

---

## 2] Riemannian Manifold

### 2.1] Definitions

> **Definition.** A **Riemannian metric** on a smooth manifold $$M$$ is a choice, for each $$p\in M$$, of an inner product $$g_p$$ on $$T_pM$$ (bilinear, symmetric, and positive definite: $$g_p(v, v) > 0$$ for $$v\neq 0$$), which varies smoothly with $$p$$: for any smooth vector fields $$X, Y$$, the function $$p\mapsto g_p(X_p, Y_p)$$ is smooth. A **Riemannian manifold** is a pair $$(M, g)$$.

We write $$\langle v, w\rangle_g$$ or just $$\langle v, w\rangle$$ for $$g_p(v, w)$$ when the point is clear, and $$\lvert v\rvert_g = \sqrt{g_p(v, v)}$$.

**In coordinates.** Choose a chart with coordinates $$(x^1, \dots, x^n)$$. Everything about $$g_p$$ is determined by its values on the coordinate basis,

$$
g_{ij}(p) = g_p\Big(\frac{\partial}{\partial x^i}\Big|_p,\ \frac{\partial}{\partial x^j}\Big|_p\Big),
$$

because for $$v = \sum_i v^i\frac{\partial}{\partial x^i}$$ and $$w = \sum_j w^j\frac{\partial}{\partial x^j}$$, bilinearity gives

$$
g_p(v, w) = \sum_{i,j} g_{ij}(p)\,v^iw^j = v^\top G(p)\,w, \qquad G(p) = \big(g_{ij}(p)\big).
$$

So in a chart, a Riemannian metric is a smooth field of symmetric positive definite $$n\times n$$ matrices $$G(p)$$. (Already the SPD matrices of §6 are lurking: at every point, the metric *is* an SPD matrix.) Smoothness of $$g$$ is the same as smoothness of the functions $$g_{ij}$$. Physicists and geometers often write the metric as a "line element",

$$
ds^2 = \sum_{i,j} g_{ij}\,dx^i\,dx^j,
$$

which we can read as "the squared length of an infinitesimal displacement $$(dx^1, \dots, dx^n)$$". Formally, $$dx^i\,dx^j$$ is the symmetric product of the covectors $$dx^i$$ and $$dx^j$$ from part (2), and $$ds^2$$ is a symmetric 2-tensor.

**Change of coordinates.** The matrix $$G$$ depends on the chart, while the inner product it represents doesn't. If $$(y^1, \dots, y^n)$$ is a second chart, then $$\frac{\partial}{\partial y^i} = \sum_k \frac{\partial x^k}{\partial y^i}\frac{\partial}{\partial x^k}$$ (the chain rule, as in part (4) §0.1), so

$$
\tilde g_{ij} = g\Big(\frac{\partial}{\partial y^i}, \frac{\partial}{\partial y^j}\Big) = \sum_{k,l} g_{kl}\,\frac{\partial x^k}{\partial y^i}\,\frac{\partial x^l}{\partial y^j}, \qquad \tilde G = Q^\top G\, Q,\quad Q = \frac{\partial x}{\partial y}.
$$

Compare this with how the matrix of a linear map changes in [Manifold (4) §1.4]({% post_url 2026-03-06-Manifold(4)-VectorFields %}): there it was a similarity $$PAP^{-1}$$, here it is a congruence $$Q^\top GQ$$. Linear maps and bilinear forms are different kinds of objects, and they transform differently. One practical consequence: the eigenvalues of $$G$$ are *not* coordinate-independent, and we should never read geometric meaning into them directly.

**Every smooth manifold has one.** In each chart, the Euclidean metric $$\delta_{ij}$$ is a Riemannian metric on the chart domain. Glue these local metrics together with a partition of unity: $$g = \sum_\alpha \psi_\alpha\, g_\alpha$$. A sum of positive definite forms with nonnegative coefficients, at least one of them positive, is positive definite, so the result is a Riemannian metric on all of $$M$$ (Lee, *Riemannian Manifolds*, Ch. 2). Notice what this argument doesn't do: it doesn't produce a *preferred* metric. There are as many Riemannian metrics as there are ways to glue, and that freedom is the whole subject.

(If we drop positive definiteness and only ask for nondegeneracy, we get pseudo-Riemannian metrics, such as the Minkowski metric $$-dt^2 + dx^2 + dy^2 + dz^2$$ of special relativity. I'll stay with the Riemannian case.)

### 2.2] Examples

#### 2.2.1] Euclidean space, in two coordinate systems

On $$\mathbb{R}^n$$ with Cartesian coordinates, $$g_{ij} = \delta_{ij}$$, that is, $$G = I$$ and $$ds^2 = (dx^1)^2 + \cdots + (dx^n)^2$$. This is the dot product we know, applied to tangent vectors identified with arrows as in part (4) §0.3.

Now the same metric in polar coordinates on $$\mathbb{R}^2\setminus\{0\}$$. With $$x = r\cos\theta$$ and $$y = r\sin\theta$$,

$$
Q = \frac{\partial(x, y)}{\partial(r, \theta)} = \begin{pmatrix} \cos\theta & -r\sin\theta \\ \sin\theta & r\cos\theta\end{pmatrix}, \qquad Q^\top I\, Q = \begin{pmatrix} 1 & 0 \\ 0 & r^2\end{pmatrix},
$$

so

$$
ds^2 = dr^2 + r^2\,d\theta^2.
$$

Two things to notice. First, the coordinate vectors are orthogonal ($$g_{r\theta} = 0$$), but $$\frac{\partial}{\partial\theta}$$ is not a unit vector: its length is $$r$$. That matches part (4) §2.5, where $$\frac{\partial}{\partial\theta}$$ turned out to be the rotation field $$W = (-y, x)$$, which has length $$r$$. Second, the metric is still flat Euclidean space, even though the matrix $$G$$ is no longer constant. A non-constant $$g_{ij}$$ can come from a curved space or from curved coordinates on a flat one, and the coefficients alone don't tell us which. (Curvature is the invariant that does, and it is the topic of the [curvature post]({% post_url 2026-03-15-Manifold(X+2)-curvature %}).)

#### 2.2.2] Induced metrics: the sphere

If $$M$$ sits inside $$\mathbb{R}^N$$, it inherits a metric: measure tangent vectors of $$M$$ with the dot product of $$\mathbb{R}^N$$. More generally, if $$F: M\to\mathbb{R}^N$$ is an immersion, the **induced** (or pullback) metric is

$$
(F^*\langle\cdot,\cdot\rangle)_p(v, w) = dF_p(v)\cdot dF_p(w), \qquad\text{in coordinates}\qquad G = DF^\top DF.
$$

This is positive definite exactly because $$dF_p$$ is injective, which is one more reason immersions were the right notion in [part (3)]({% post_url 2025-01-14-Manifold(3)-imsubembedding %}). If $$dF_p$$ killed some $$v\neq 0$$, then $$v$$ would get length zero.

For the sphere, use the same spherical coordinates as part (2) §12, with azimuth $$\theta$$ and polar angle $$\varphi$$:

$$
F(\theta, \varphi) = (\sin\varphi\cos\theta,\ \sin\varphi\sin\theta,\ \cos\varphi).
$$

The columns of $$DF$$ are

$$
F_\theta = (-\sin\varphi\sin\theta,\ \sin\varphi\cos\theta,\ 0), \qquad F_\varphi = (\cos\varphi\cos\theta,\ \cos\varphi\sin\theta,\ -\sin\varphi),
$$

and their dot products are

$$
F_\theta\cdot F_\theta = \sin^2\varphi, \qquad F_\varphi\cdot F_\varphi = \cos^2\varphi + \sin^2\varphi = 1, \qquad F_\theta\cdot F_\varphi = -\sin\varphi\cos\varphi\sin\theta\cos\theta + \sin\varphi\cos\varphi\sin\theta\cos\theta = 0.
$$

So

$$
ds^2 = d\varphi^2 + \sin^2\varphi\,d\theta^2.
$$

Read it like a map. Moving in $$\varphi$$ (along a meridian) costs the same everywhere. Moving in $$\theta$$ (along a circle of latitude) costs $$\sin\varphi$$ per radian, which is the radius of that latitude circle: a full trip around the equator ($$\varphi = \pi/2$$) has length $$2\pi$$, and near the poles the circles of latitude shrink to nothing. At the poles themselves $$g_{\theta\theta} = 0$$, which is the chart failing (the coordinate $$\theta$$ is meaningless there), and not the metric.

The induced metric uses the embedding, but once computed, the formula $$d\varphi^2 + \sin^2\varphi\,d\theta^2$$ makes no reference to $$\mathbb{R}^3$$. The ant can use it.

#### 2.2.3] The hyperbolic half plane

Here is a metric we could never get by sitting a surface in $$\mathbb{R}^3$$ in an obvious way. On the upper half plane $$\mathbb{H} = \{(x, y): y > 0\}$$, set

$$
ds^2 = \frac{dx^2 + dy^2}{y^2}, \qquad G = \frac{1}{y^2}I.
$$

At each point this is the Euclidean inner product scaled by $$1/y^2$$. So angles are the Euclidean angles (scaling an inner product doesn't change angles), but lengths blow up near the $$x$$-axis. A step of Euclidean size $$\epsilon$$ at height $$y$$ has hyperbolic length $$\epsilon/y$$.

Let's measure a few curves (we'll use the length formula of §1.3, which §3.1 discusses properly).

- *Vertical segment* from $$(0, a)$$ to $$(0, b)$$, with $$0 < a < b$$. Parametrize by $$y$$ itself: $$L = \int_a^b \frac{dy}{y} = \log\frac{b}{a}$$. As $$a\to 0$$ this goes to infinity. The boundary $$y = 0$$ is infinitely far away from every point.
- *Horizontal segment* from $$(-1, 1)$$ to $$(1, 1)$$: Euclidean length $$2$$ at constant height $$1$$, so $$L = 2$$.
- *Circular arc* from $$(-1, 1)$$ to $$(1, 1)$$ along the circle of radius $$\sqrt 2$$ centered at the origin, $$(\sqrt2\cos t, \sqrt2\sin t)$$ for $$t\in[\pi/4, 3\pi/4]$$. The Euclidean speed is $$\sqrt2$$ and the height is $$\sqrt 2\sin t$$, so

  $$
  L = \int_{\pi/4}^{3\pi/4}\frac{\sqrt2}{\sqrt2\sin t}\,dt = 2\int_{\pi/4}^{\pi/2}\frac{dt}{\sin t} = 2\Big[\log\tan\frac t2\Big]_{\pi/4}^{\pi/2} = -2\log\tan\frac\pi8 = 2\log(1 + \sqrt 2) \approx 1.763.
  $$

The arc is *shorter* than the straight segment, even though it is longer in the Euclidean sense ($$\sqrt 2\cdot\frac{\pi}{2}\approx 2.22$$). It pays to climb, because higher up everything is cheaper. In fact the shortest paths in $$\mathbb{H}$$ are exactly the vertical lines and the semicircles centered on the $$x$$-axis (Lee, *Riemannian Manifolds*), and our arc is one of those. Hold on to this example, because it will reappear in §4.3 as the geometry of Gaussian distributions.

---

## 3] What a metric lets us measure

### 3.1] Lengths of curves

For a piecewise smooth curve $$\gamma: [a, b]\to M$$,

$$
L(\gamma) = \int_a^b \lvert\dot\gamma(t)\rvert_g\,dt = \int_a^b\sqrt{\sum_{i,j} g_{ij}(\gamma(t))\,\dot\gamma^i(t)\,\dot\gamma^j(t)}\;dt.
$$

The first thing to check is that this is a property of the path and not of how fast we traverse it. If $$t = \phi(s)$$ is an increasing reparametrization, then $$\frac{d}{ds}\gamma(\phi(s)) = \phi'(s)\,\dot\gamma(\phi(s))$$, the length of this vector is $$\phi'(s)\lvert\dot\gamma\rvert_g$$, and the change of variables $$t = \phi(s)$$ turns $$\int\phi'(s)\lvert\dot\gamma(\phi(s))\rvert_g\,ds$$ back into $$\int\lvert\dot\gamma(t)\rvert_g\,dt$$. The square root is what makes this work: the integrand is homogeneous of degree one in the velocity. (Energy, $$\int\lvert\dot\gamma\rvert^2\,dt$$, is *not* reparametrization invariant, which is exactly why minimizing energy picks out constant-speed curves. That's a story for the connection post.)

Example: on the sphere, the circle of latitude at polar angle $$\varphi_0$$, $$\gamma(t) = (\theta, \varphi) = (t, \varphi_0)$$, has $$\lvert\dot\gamma\rvert^2 = \sin^2\varphi_0$$ and length $$2\pi\sin\varphi_0$$. The meridian from the north pole to the south pole has length $$\pi$$.

### 3.2] Angles

For nonzero $$v, w\in T_pM$$, the angle between them is defined by

$$
\cos\angle(v, w) = \frac{g_p(v, w)}{\lvert v\rvert_g\,\lvert w\rvert_g},
$$

which is between $$-1$$ and $$1$$ by Cauchy–Schwarz for the inner product $$g_p$$. The angle between two curves crossing at $$p$$ is the angle between their velocities.

On the sphere, $$g_{\theta\varphi} = 0$$, so meridians and latitude circles always cross at right angles. In the hyperbolic half plane, $$G$$ is a multiple of the identity at every point, so hyperbolic angles are Euclidean angles. A metric of the form $$\lambda(p)\,\delta_{ij}$$ is called **conformal** to the Euclidean one. Conformal metrics are the ones where a picture drawn in the plane shows angles correctly and only lies about lengths, which is exactly the property of the Mercator projection of the Earth.

### 3.3] Volume

In a chart, the Riemannian volume (area, in two dimensions) of a region $$R$$ is

$$
\mathrm{Vol}(R) = \int_{\varphi(R)}\sqrt{\det G(x)}\;dx^1\cdots dx^n.
$$

Why the square root of the determinant? At a point, the coordinate vectors $$\frac{\partial}{\partial x^i}$$ span a little parallelepiped. Its squared volume, measured with $$g$$, is the Gram determinant $$\det\big(g(\frac{\partial}{\partial x^i}, \frac{\partial}{\partial x^j})\big) = \det G$$. So $$\sqrt{\det G}$$ is the volume of the coordinate box per unit of coordinate volume. Under a change of coordinates, $$\det\tilde G = (\det Q)^2\det G$$ by the congruence rule of §2.1, so $$\sqrt{\det\tilde G} = \lvert\det Q\rvert\sqrt{\det G}$$, which exactly cancels the Jacobian in the change of variables formula. The volume does not depend on the chart.

- *Polar coordinates:* $$\sqrt{\det G} = r$$, giving the familiar $$dA = r\,dr\,d\theta$$.
- *Sphere:* $$\sqrt{\det G} = \sin\varphi$$, and $$\int_0^{2\pi}\int_0^\pi\sin\varphi\,d\varphi\,d\theta = 4\pi$$.
- *Hyperbolic plane:* $$\sqrt{\det G} = 1/y^2$$. The half-infinite strip $$\{0 < x < 1,\ y > 1\}$$ has area $$\int_1^\infty dy/y^2 = 1$$, finite even though it is infinitely long, while the square $$\{0 < x < 1,\ 0 < y < 1\}$$ has infinite area. Everything is backwards from the Euclidean intuition, because the cheap region is far up and the expensive region is near the boundary.

The volume measure $$dV_g$$ is also what makes integrals like $$\int_M f\,dV_g$$ and probability densities on manifolds meaningful. It is the volume form $$\mu$$ whose Lie derivative defined divergence in Manifold (4) §3.5. Choosing a metric gives us a canonical one.

### 3.4] The distance function

Define, as in §1.3,

$$
d_g(p, q) = \inf\{L(\gamma) : \gamma \text{ piecewise smooth from } p \text{ to } q\},
$$

on a connected manifold (where any two points can be joined by such a curve). Symmetry is clear (traverse the curve backwards), and the triangle inequality follows by concatenating a curve from $$p$$ to $$q$$ with one from $$q$$ to $$r$$. The interesting axiom is positivity: why is $$d_g(p, q) > 0$$ when $$p\neq q$$? An infimum of positive numbers can be zero.

*Sketch.* Take a chart around $$p$$ containing a closed coordinate ball $$\bar B$$ of Euclidean radius $$\epsilon$$ centered at $$p$$, small enough that $$q\notin\bar B$$. On the compact set $$\bar B$$, the smallest eigenvalue of $$G(x)$$ is a continuous positive function, so it has a positive minimum $$c^2$$. Then $$\lvert v\rvert_g\ge c\,\lvert v\rvert_{\text{Euclid}}$$ for every tangent vector at every point of $$\bar B$$. Any curve from $$p$$ to $$q$$ has to leave $$\bar B$$, so it has a piece inside $$\bar B$$ of Euclidean length at least $$\epsilon$$, and hence $$g$$-length at least $$c\epsilon > 0$$. $$\square$$

The same comparison shows that small $$d_g$$-balls and small coordinate balls are nested inside each other, so the metric $$d_g$$ induces the original manifold topology (Lee, *Riemannian Manifolds*, Ch. 2). This is the precise version of "a Riemannian manifold is a metric space" from §1.3.

Examples:
- On the unit sphere, $$d_g(p, q)$$ is the angle between $$p$$ and $$q$$ as vectors in $$\mathbb{R}^3$$, the length of the shorter great-circle arc. The distance from the north pole to the south pole is $$\pi$$, while the straight-line chord through the ball (not a curve on the sphere, so it doesn't count) has length $$2$$.
- In the hyperbolic half plane, $$d_g((0, a), (0, b)) = \lvert\log(b/a)\rvert$$. The vertical segment is the shortest path (any curve from $$(0,a)$$ to $$(0,b)$$ has length at least $$\int\lvert\dot y\rvert/y\,dt\ge\lvert\log(b/a)\rvert$$, since $$\lvert\dot\gamma\rvert_g \ge \lvert\dot y\rvert/y$$). Keep this formula in mind: a distance that only depends on the *ratio* $$b/a$$, through a logarithm. It comes back in §6.

---

## 4] Vectors, covectors, and the gradient

### 4.1] The musical isomorphisms

In part (2) we met two dual spaces at each point: tangent vectors $$T_pM$$ and covectors $$T_p^*M$$. Without extra structure there is no preferred way to turn one into the other. (An isomorphism $$V\to V^*$$ needs a choice, just as an isomorphism $$T_pM\to\mathbb{R}^n$$ needed a chart in part (2) §9.) An inner product is exactly such a choice:

$$
\flat: T_pM\to T_p^*M, \qquad v^\flat = g_p(v, \cdot\,).
$$

Positive definiteness makes $$\flat$$ injective, so it is an isomorphism; its inverse is written $$\sharp$$. In coordinates, if $$v = \sum_j v^j\frac{\partial}{\partial x^j}$$, then $$v^\flat = \sum_i v_i\,dx^i$$ with

$$
v_i = \sum_j g_{ij}\,v^j, \qquad\text{and conversely}\qquad \omega^i = \sum_j g^{ij}\,\omega_j \ \text{ for } \omega^\sharp,
$$

where $$(g^{ij})$$ is the inverse matrix $$G^{-1}$$. This is the "lowering and raising of indices" that physics notation does silently, and the names come from music: $$\flat$$ lowers, $$\sharp$$ raises.

### 4.2] The gradient depends on the metric

Here is the place where forgetting about the metric causes real mistakes. A smooth function $$f$$ has a differential $$df_p\in T_p^*M$$, defined with no metric at all: $$df_p(v) = vf$$ is the rate of change of $$f$$ in the direction $$v$$. Its components are the partial derivatives, $$df = \sum_i\frac{\partial f}{\partial x^i}\,dx^i$$. The differential is a covector. It eats a direction and returns a number.

The **gradient** is a vector, and to get a vector from a covector we need $$\sharp$$:

$$
\operatorname{grad} f = (df)^\sharp, \qquad\text{equivalently}\qquad g(\operatorname{grad}f, v) = df(v) \text{ for all } v,
$$

with components

$$
(\operatorname{grad}f)^i = \sum_j g^{ij}\,\frac{\partial f}{\partial x^j}.
$$

In Cartesian coordinates on $$\mathbb{R}^n$$, $$g^{ij} = \delta^{ij}$$ and the gradient components are the partial derivatives, which is why we got away with confusing the two in calculus. In any other situation the partial derivatives are the components of $$df$$, not of $$\operatorname{grad} f$$.

*Polar coordinates.* $$G^{-1} = \mathrm{diag}(1, 1/r^2)$$, so

$$
\operatorname{grad} f = \frac{\partial f}{\partial r}\,\frac{\partial}{\partial r} + \frac{1}{r^2}\,\frac{\partial f}{\partial \theta}\,\frac{\partial}{\partial \theta}.
$$

Take $$f = \theta$$ (defined away from a ray). Then $$\operatorname{grad}\theta = \frac{1}{r^2}\frac{\partial}{\partial\theta}$$, of length $$\frac{1}{r^2}\cdot r = \frac1r$$. That's right: walking one unit around a circle of radius $$r$$ changes the angle by $$1/r$$ radians. The naive answer "the gradient is $$(\frac{\partial\theta}{\partial r}, \frac{\partial\theta}{\partial\theta}) = (0, 1)$$" would be the vector $$\frac{\partial}{\partial\theta}$$ of length $$r$$, which is wrong by a factor of $$r^2$$. The physicists' formula $$\nabla f = \frac{\partial f}{\partial r}\hat e_r + \frac1r\frac{\partial f}{\partial\theta}\hat e_\theta$$, with the unit vectors $$\hat e_\theta = \frac1r\frac{\partial}{\partial\theta}$$ of part (4) §3.3, says the same thing.

*Steepest ascent.* Why is the gradient "the direction of steepest ascent"? Among unit vectors $$v$$, the rate of change is $$df(v) = g(\operatorname{grad}f, v)\le\lvert\operatorname{grad}f\rvert_g$$ by Cauchy–Schwarz, with equality iff $$v$$ points along $$\operatorname{grad} f$$. But "unit vector" was measured with $$g$$. Change the metric and we change which vectors count as unit length, so we change which direction is steepest. In the stretched plane from §0, the circle of unit vectors becomes an ellipse, and the point of the ellipse that maximizes $$df$$ is generally not in the direction of the Euclidean gradient. There is no metric-free notion of steepest ascent.

### 4.3] The natural gradient

This is the cleanest connection I know between Riemannian geometry and machine learning. Gradient descent on a loss $$\mathcal{L}(\theta)$$,

$$
\theta \leftarrow \theta - \eta\,\frac{\partial\mathcal{L}}{\partial\theta},
$$

adds the partial derivatives (components of a covector) to the parameters (coordinates of a point). By §4.2 this silently uses the Euclidean metric in the coordinates $$\theta$$. Rescale or reparametrize the model, and plain gradient descent takes different steps, even though the model's predictions are the same function of the new parameters.

When $$\theta$$ parametrizes a family of probability distributions $$p_\theta$$, there is a better choice. Measure the size of a step $$\delta$$ by how much it changes the *distribution*, using the KL divergence. To second order,

$$
\mathrm{KL}\big(p_\theta\,\Vert\,p_{\theta+\delta}\big) \approx \tfrac12\,\delta^\top F(\theta)\,\delta, \qquad F(\theta)_{ij} = \mathbb{E}_{p_\theta}\Big[\frac{\partial\log p_\theta}{\partial\theta^i}\,\frac{\partial\log p_\theta}{\partial\theta^j}\Big],
$$

where $$F$$ is the Fisher information matrix. It is symmetric and positive semidefinite, and positive definite for a reasonable (identifiable) parametrization, so it is a Riemannian metric on the parameter space: the **Fisher–Rao metric** (Amari, *Information Geometry and Its Applications*). The steepest-descent direction for this metric is, by §4.2, the gradient with the index raised by $$F^{-1}$$:

$$
\theta \leftarrow \theta - \eta\,F(\theta)^{-1}\frac{\partial\mathcal{L}}{\partial\theta}.
$$

This is Amari's **natural gradient** (Amari, 1998). Because it is a gradient in the sense of §4.2 (a vector built from a covector and a metric), it transforms correctly under reparametrization: to first order, the update is the same step in the space of distributions no matter which coordinates we use.

*The Gaussian family.* Take $$p_{\mu,\sigma} = \mathcal{N}(\mu, \sigma^2)$$ in the coordinates $$(\mu, \sigma)$$. The score functions are $$\frac{\partial\log p}{\partial\mu} = \frac{x - \mu}{\sigma^2}$$ and $$\frac{\partial\log p}{\partial\sigma} = -\frac1\sigma + \frac{(x - \mu)^2}{\sigma^3}$$. Using $$\mathbb{E}[(x-\mu)^2] = \sigma^2$$, $$\mathbb{E}[(x-\mu)^3] = 0$$ and $$\mathbb{E}[(x-\mu)^4] = 3\sigma^4$$,

$$
F = \begin{pmatrix}\frac{1}{\sigma^2} & 0 \\ 0 & \frac{2}{\sigma^2}\end{pmatrix}, \qquad ds^2 = \frac{d\mu^2 + 2\,d\sigma^2}{\sigma^2}.
$$

With $$u = \mu/\sqrt2$$ this becomes $$ds^2 = 2\,\frac{du^2 + d\sigma^2}{\sigma^2}$$: twice the hyperbolic metric of §2.2.3, with $$\sigma$$ playing the role of the height $$y$$. So **the space of one-dimensional Gaussians is a hyperbolic plane**. Everything we computed there has a statistical reading. Distributions with tiny $$\sigma$$ sit near the boundary, where a small shift in $$\mu$$ is a large change (two very narrow Gaussians with different means barely overlap). The boundary $$\sigma = 0$$ is infinitely far away. And the cheapest way to move a narrow Gaussian sideways is to widen it first, move, and narrow it again, which is the "it pays to climb" arc of §2.2.3.

The natural gradient for the mean makes this concrete. For the log-likelihood of one sample $$x$$, the ordinary gradient in $$\mu$$ is $$\frac{x - \mu}{\sigma^2}$$, which explodes as $$\sigma\to 0$$. The natural gradient multiplies by $$F^{-1}_{\mu\mu} = \sigma^2$$ and gives $$x - \mu$$, a step that doesn't care about the scale. Adaptive optimizers and the K-FAC family of methods can be read as cheap approximations to this.

The same lesson applies to data, with the metric constant instead of varying. Whitening neural data with its covariance $$\Sigma$$ and then using Euclidean distance is the same as using the constant metric $$G = \Sigma^{-1}$$ (the Mahalanobis distance) on the raw data. Z-scoring is the diagonal version. Whether to do it is a decision about which metric is meaningful, which is the question behind [High Dimensional Nitty-gritty (2)]({% post_url 2026-02-07-HighDim(2)-covariance %}), and the Fisher side of the story continues in [The Flow of Time (X)]({% post_url 2026-03-09-TemMumble(X) %}).

---

## 5] Isometries and Killing fields

### 5.1] Isometries

Having added a structure, the natural question is which maps respect it.

> **Definition.** A diffeomorphism $$F: (M, g)\to(N, h)$$ is an **isometry** if $$h\big(dF_p(v), dF_p(w)\big) = g_p(v, w)$$ for all $$p$$ and all $$v, w\in T_pM$$, that is, $$F^*h = g$$. If this holds for a local diffeomorphism, $$F$$ is a **local isometry**.

An isometry preserves everything built from the metric: lengths of curves (since $$\lvert\frac{d}{dt}F(\gamma)\rvert_h = \lvert\dot\gamma\rvert_g$$), angles, volumes, distances, and, as we'll see in later posts, geodesics and curvature. Two Riemannian manifolds related by an isometry are the same Riemannian manifold for every purpose of geometry. The isometries of $$(M, g)$$ to itself form a group, the isometry group, and it is a good measure of how symmetric the geometry is.

- *Euclidean space.* Rotations, reflections and translations, $$x\mapsto Ax + b$$ with $$A\in O(n)$$. (These are in fact all of them.) The orientation-preserving ones form the group $$SE(n)$$ of the [Lie group post]({% post_url 2026-02-23-Manifold(5)-Lie %}).
- *The sphere.* The orthogonal group $$O(3)$$, acting on $$S^2\subset\mathbb{R}^3$$. Orthogonal maps preserve the dot product of $$\mathbb{R}^3$$, so they preserve the induced metric.
- *The hyperbolic half plane.* In complex notation $$z = x + iy$$, the maps $$z\mapsto az + b$$ with $$a > 0$$, $$b\in\mathbb{R}$$: since $$(x, y)\mapsto(ax + b, ay)$$ scales both $$dx^2 + dy^2$$ and $$y^2$$ by $$a^2$$, the ratio is unchanged. Less obviously, $$z\mapsto -1/z$$: it is holomorphic with $$\lvert dw\rvert = \lvert dz\rvert/\lvert z\rvert^2$$, and $$\mathrm{Im}(-1/z) = y/\lvert z\rvert^2$$, so $$\lvert dw\rvert^2/(\mathrm{Im}\,w)^2 = \lvert dz\rvert^2/y^2$$. Composing these gives all the Möbius maps $$z\mapsto\frac{az + b}{cz + d}$$ with real coefficients and $$ad - bc = 1$$: the isometry group contains $$SL(2,\mathbb{R})$$ (acting through $$\pm$$ pairs), which is the same group we found to have a non-surjective exponential in the Lie post.

*Local isometries and intrinsic geometry.* Rolling a sheet of paper into a cylinder doesn't stretch it. In coordinates, the map from the strip $$\{(u, z): 0 < u < 2\pi\}$$ with metric $$du^2 + dz^2$$ to the unit cylinder $$(\cos u, \sin u, z)$$ has $$DF^\top DF = I$$ (check: the columns $$(-\sin u, \cos u, 0)$$ and $$(0, 0, 1)$$ are orthonormal), so it is a local isometry. To the ant, the cylinder is indistinguishable from the plane. The sphere is different: no piece of the sphere is isometric to a piece of the plane, which is why every flat map of the Earth distorts something. That impossibility is Gauss's *Theorema Egregium*, discussed in [GeoMumble (4)]({% post_url 2026-02-08-GeoMumble(4)-geodesics %}), and the invariant that detects it is curvature.

### 5.2] Killing fields: infinitesimal isometries

[Manifold (4) §2]({% post_url 2026-03-06-Manifold(4)-VectorFields %}) taught us to think of a vector field as an infinitesimal diffeomorphism, the velocity of a flow $$\Phi_t$$. The infinitesimal version of an isometry is therefore a vector field whose flow consists of isometries. As in Manifold (4) §3.5:

> **Definition.** A vector field $$X$$ on $$(M, g)$$ is a **Killing field** if $$\mathcal{L}_Xg = 0$$, equivalently, if every $$\Phi_t$$ (where defined) is an isometry.

In coordinates, the Lie derivative of the metric is

$$
(\mathcal{L}_Xg)_{ij} = \sum_k\Big(X^k\frac{\partial g_{ij}}{\partial x^k} + g_{kj}\frac{\partial X^k}{\partial x^i} + g_{ik}\frac{\partial X^k}{\partial x^j}\Big).
$$

(The first term accounts for $$g$$ changing from point to point, and the other two for the flow stretching the coordinate vectors.)

*Euclidean space.* With $$g_{ij} = \delta_{ij}$$ the first term vanishes, and the Killing equation is

$$
\frac{\partial X^j}{\partial x^i} + \frac{\partial X^i}{\partial x^j} = 0.
$$

The rotation field $$W = (-y, x)$$ satisfies it: $$\frac{\partial X^1}{\partial x} = 0$$, $$\frac{\partial X^2}{\partial y} = 0$$, and $$\frac{\partial X^2}{\partial x} + \frac{\partial X^1}{\partial y} = 1 - 1 = 0$$. The Euler field $$E = (x, y)$$ fails, with $$(\mathcal{L}_Eg)_{ij} = 2\delta_{ij}$$, matching $$\mathcal{L}_Eg = 2g$$ in Manifold (4) §3.5. In general, the Killing fields of $$\mathbb{R}^n$$ are exactly the fields $$X(x) = Ax + b$$ with $$A$$ skew-symmetric (Petersen, *Riemannian Geometry*). Their linear parts form $$\mathfrak{so}(n)$$, and all of them together form the Lie algebra of the isometry group, exactly as Manifold (4) §2.3 suggested: vector fields are to diffeomorphisms as Killing fields are to isometries.

*The same field, a different metric.* In the hyperbolic half plane, the Euler field $$E = x\frac{\partial}{\partial x} + y\frac{\partial}{\partial y}$$ *is* a Killing field: its flow $$(x, y)\mapsto(e^tx, e^ty)$$ is one of the isometries $$z\mapsto az$$ above. So whether a vector field is Killing depends on the metric, which makes sense, since it is a statement about preserving $$g$$. The hyperbolic plane has two more independent Killing fields, $$\frac{\partial}{\partial x}$$ (from $$z\mapsto z + b$$) and $$(x^2 - y^2)\frac{\partial}{\partial x} + 2xy\frac{\partial}{\partial y}$$. Let's check the last one. For a conformal metric $$g = \lambda\,\delta$$ with $$\lambda = 1/y^2$$, the formula above becomes $$\mathcal{L}_Xg = X(\lambda)\,\delta + \lambda\,(\mathcal{L}_X\delta)$$. Here

$$
\mathcal{L}_X\delta = \begin{pmatrix} 2\cdot 2x & -2y + 2y \\ 2y - 2y & 2\cdot 2x\end{pmatrix} = 4x\,\delta, \qquad X(\lambda) = 2xy\cdot\Big(-\frac{2}{y^3}\Big) = -\frac{4x}{y^2},
$$

so $$\mathcal{L}_Xg = -\frac{4x}{y^2}\delta + \frac{1}{y^2}4x\,\delta = 0$$. Three independent Killing fields, matching the three-dimensional group $$SL(2, \mathbb{R})$$.

*The sphere.* The rotation field $$(-y, x, 0)$$ from Manifold (4) §0.3 is a Killing field of $$S^2$$, and so are the rotations about the other two axes. In the coordinates $$(\theta, \varphi)$$ the first one is $$\frac{\partial}{\partial\theta}$$, and it is Killing because none of the $$g_{ij}$$ depend on $$\theta$$: whenever the metric coefficients don't depend on a coordinate, that coordinate vector field is a Killing field (the first term in the formula vanishes, and so do the other two, since the components of $$\frac{\partial}{\partial\theta}$$ are constant).

*Why we care.* Killing fields give conservation laws. If $$X$$ is Killing and $$\gamma$$ is a geodesic (a locally shortest curve, defined properly in the [connection post]({% post_url 2026-02-13-Manifold(X+1)-connection %})), then $$g(X, \dot\gamma)$$ is constant along $$\gamma$$. On the sphere with $$X = \frac{\partial}{\partial\theta}$$, this says $$\sin^2\varphi\;\dot\theta$$ is constant along great circles, which is Clairaut's relation, and it is the geometric version of conservation of angular momentum. It is Noether's theorem in its most geometric form: a continuous symmetry of the metric gives a conserved quantity of its geodesics.

---

## 6] Example: Symmetric Positive Definite Matrices

Everything so far comes together on one space that matters a lot in practice. Recall from the [Lie group post]({% post_url 2026-02-23-Manifold(5)-Lie %}) that we talked about the set of symmetric positive definite matrices,

$$
\mathrm{SPD}(n)
= \{ A \in \mathbb{R}^{n \times n} \mid A^\top = A,\; A > 0 \},
$$

which is not actually a Lie group but a smooth manifold: an open convex cone in $$\mathrm{Sym}(n)$$, of dimension $$\frac{n(n+1)}{2}$$, with $$GL(n)$$ acting on it by congruence $$P\mapsto MPM^\top$$. In particular, this framework pops up a lot in brain signals analysis given that data (spatial) covariance matrices are exactly $$\mathrm{SPD}$$ matrices, and classifying EEG trials by the Riemannian geometry of their covariance matrices is one of the more successful tricks in brain-computer interfaces (Barachant et al., 2012).

### 6.1] Choosing a metric on $$\mathrm{SPD}(n)$$

Since $$\mathrm{SPD}(n)$$ is open in $$\mathrm{Sym}(n)$$, every tangent space is $$T_P\,\mathrm{SPD}(n) = \mathrm{Sym}(n)$$, and a Riemannian metric is a choice of inner product on $$\mathrm{Sym}(n)$$ for each $$P$$. The most obvious choice is the same Frobenius inner product everywhere,

$$
g_P(U, V) = \mathrm{tr}(UV).
$$

This makes $$\mathrm{SPD}(n)$$ a flat, convex piece of Euclidean space. The trouble is that it ignores the structure we just listed. Two complaints:

- *The boundary is too close.* For $$n = 1$$, $$\mathrm{SPD}(1) = (0, \infty)$$, and the Euclidean distance from the variance $$1$$ to the variance $$\epsilon$$ is $$1 - \epsilon < 1$$, however tiny $$\epsilon$$ is. A singular covariance matrix (a degenerate distribution) is at finite distance, and a straight line from an SPD matrix can leave the cone in finite time if extended (a gradient step can produce a matrix with a negative eigenvalue).
- *It is not invariant under change of units.* If we rescale the data, $$x\mapsto Mx$$, every covariance changes by congruence, $$P\mapsto MPM^\top$$, and Frobenius distances change in a way that depends on $$M$$. A distance between covariance matrices that depends on whether we recorded in microvolts or millivolts is hard to interpret.

Both complaints have the same fix, and §5 tells us what to ask for: a metric for which every congruence $$P\mapsto MPM^\top$$ is an isometry. Since congruence acts transitively (Lie post §5.2.4), such a metric is determined by its value at $$I$$, where we may as well use the Frobenius product. Transporting it from $$I$$ to $$P = P^{1/2}IP^{1/2}$$ by the congruence $$M = P^{1/2}$$, which sends a tangent vector $$U$$ at $$I$$ to $$P^{1/2}UP^{1/2}$$ at $$P$$, gives

$$
\boxed{\ g_P(U, V) = \mathrm{tr}\big(P^{-1}U\,P^{-1}V\big).\ }
$$

Let's check the invariance directly. Under $$P\mapsto MPM^\top$$, tangent vectors move by the differential of the same linear map, $$U\mapsto MUM^\top$$. Then

$$
\mathrm{tr}\Big((MPM^\top)^{-1}MUM^\top(MPM^\top)^{-1}MVM^\top\Big) = \mathrm{tr}\Big(M^{-\top}P^{-1}UP^{-1}VM^\top\Big) = \mathrm{tr}\big(P^{-1}UP^{-1}V\big),
$$

where in the middle each $$M^{-1}M$$ and $$M^\top M^{-\top}$$ cancels, and at the end we used $$\mathrm{tr}(M^{-\top}XM^\top) = \mathrm{tr}(X)$$. So every congruence is an isometry. This is the **affine-invariant Riemannian metric** (AIRM).

The $$n = 1$$ case is reassuring. For $$p > 0$$ and a tangent vector $$u\in\mathbb{R}$$, $$g_p(u, u) = u^2/p^2$$, so

$$
ds^2 = \frac{dp^2}{p^2}, \qquad d(a, b) = \Big\lvert\log\frac{b}{a}\Big\rvert.
$$

This is exactly the vertical line of the hyperbolic half plane in §2.2.3 and §3.4: the boundary $$p = 0$$ is infinitely far away, and the distance only depends on the ratio $$b/a$$, so it doesn't care about units. Both complaints are answered. The general formula below is the matrix version of this logarithm of a ratio.

### 6.2] Several metrics, several distances

Of course, there is no unique way of specifying a metric and there are several important ones. To have a taste of how that might look like, let me present the observations in a backward order: based on different selected metrics, we might have different notions of distances as below. 

* (A) Euclidean / Frobenius distance

$$
d(A,B) = \|A - B\|_F.
$$

Here we just treat matrices as vectors. This is simple but not geometrically natural, and it's not invariant under coordinate changes. Note that to make this Euclidean, we actually applied the Frobenius inner product $$\langle A, B\rangle = \mathrm{tr}(A^\top B)$$, the same at every point, as in §6.1.

* (B) Affine-Invariant Riemannian Metric (AIRM, Canonical)

$$
d(A,B)
= \left\|
\log\left(A^{-1/2} B A^{-1/2}\right)
\right\|_F.
$$

This distance has specific properties:

- Geometrically natural 
- Invariant under congruence transforms (they are isometries, §6.1):
  $$
  A \mapsto M A M^\top
  $$
- __Nonpositive__ curvature
- Geodesic (which is nicely multiplicative):
  $$
  \gamma(t)
  = A^{1/2}
  \left(A^{-1/2} B A^{-1/2}\right)^t
  A^{1/2}.
  $$

Notice that this metric turns $$\mathrm{SPD(n)}$$ into a Riemannian symmetric space. The affine-invariant metric is the canonical one because it respects the natural symmetry of the space,

$$
\mathrm{SPD}(n)
= \mathrm{GL}(n) / \mathrm{O}(n).
$$

* (C) Log-Euclidean Metric

$$
d(A,B)
= \|\log A - \log B\|_F.
$$

Here log refers to matrix logarithm. This computation is very easy, and makes the space "flat" after log transform: it is the Frobenius metric pulled back through the diffeomorphism $$\log: \mathrm{SPD}(n)\to\mathrm{Sym}(n)$$, so $$\log$$ is an isometry onto a Euclidean space. It is invariant under orthogonal congruence and scaling, but not under general congruence.

* (D) Bures–Wasserstein Metric

$$
d^2(A,B)
= \mathrm{tr}(A) + \mathrm{tr}(B) - 2 \mathrm{tr}\left( (A^{1/2} B A^{1/2})^{1/2} \right).
$$

This choice is deeply related to optimal transport and quantum information theory: it is the 2-Wasserstein distance between the centered Gaussians $$\mathcal{N}(0, A)$$ and $$\mathcal{N}(0, B)$$.

Each of the four is a legitimate Riemannian metric on the same manifold, and they disagree. That is the lesson of §0 again: the manifold doesn't choose its ruler, we do, and the choice encodes what we care about (units, curvature, convexity, transport cost). [GeoMumble (5)]({% post_url 2026-02-26-GeoMumble(5)-spd %}) derives the affine-invariant metric from first principles and compares it with the Wasserstein and Fisher pictures.

### 6.3] Computing the affine-invariant distance

I want to dwell here a little longer to illustrate the computation of the affine-invariant distance. Practically, the process is as follows: 

Let $$A, B \in \mathrm{SPD}(n)$$.

The affine-invariant distance, as presented above, is

$$
d(A,B)
= \left\|
\log\left(A^{-1/2} B A^{-1/2}\right)
\right\|_F.
$$

We first do diagonalization: since $$A^{-1/2} B A^{-1/2}$$ is SPD, 

$$
A^{-1/2} B A^{-1/2}
= Q \Lambda Q^\top,
$$

where

$$
\Lambda = \mathrm{diag}(\lambda_1,\dots,\lambda_n),
\quad \lambda_i > 0.
$$

These $$\lambda_i$$ are eigenvalues of $$A^{-1}B$$ (they are also called the generalized eigenvalues of the pair $$(A,B)$$), because $$A^{-1}B = A^{-1/2}\big(A^{-1/2}BA^{-1/2}\big)A^{1/2}$$ is similar to $$A^{-1/2}BA^{-1/2}$$. Then we apply matrix logarithm and it's not hard to see that 

$$
\log(A^{-1/2} B A^{-1/2})
= Q \mathrm{diag}(\log \lambda_1,\dots,\log \lambda_n) Q^\top.
$$

On the other hand, notice that the Frobenius norm is invariant under orthogonal conjugation:

$$
\|Q D Q^\top\|_F = \|D\|_F.
$$

So

$$
d(A,B)
= \left(
\sum_{i=1}^n (\log \lambda_i)^2
\right)^{1/2}.
$$

This final formula is very clean: if $$\lambda_i$$ are eigenvalues of $$A^{-1}B$$, then:

$$
\boxed{
d(A,B)
= \left(
\sum_{i=1}^n
(\log \lambda_i)^2
\right)^{1/2}
}
$$

For $$n = 1$$ this is $$\lvert\log(b/a)\rvert$$, the hyperbolic distance from §6.1, as promised. A quick $$2\times 2$$ example: $$A = I$$ and $$B = \mathrm{diag}(e, e^{-1})$$ (stretch one axis by $$e$$, shrink the other by $$e$$) gives $$d = \sqrt{1 + 1} = \sqrt2$$, the same as $$d(I, \mathrm{diag}(e^{-1}, e))$$. Stretching and shrinking by the same factor are equally far from the identity, which is the symmetry $$P\mapsto P^{-1}$$ of the Lie post §5.2.4 at work. The Frobenius distance would say $$\lvert e - 1\rvert$$ and $$\lvert e^{-1} - 1\rvert$$ for the two axes, treating stretching as much more expensive than shrinking.

Furthermore, to connect back to the log-Euclidean metric, notice one special case: if $$A$$ and $$B$$ commute (so they share eigenvectors and can be diagonalized simultaneously), then $$A^{-1/2}BA^{-1/2} = A^{-1}B$$ and $$\log(A^{-1}B) = \log B - \log A$$, so

$$
d(A,B)
= \|\log A - \log B\|_F.
$$

---

We could interpret this distance as

- Diagonalize in coordinates where $$A = I$$ (that is, apply the isometry $$P\mapsto A^{-1/2}PA^{-1/2}$$).
- Measure how much $$B$$ stretches each principal axis.
- Take the Euclidean norm of the log-stretches.

So the distance is just Euclidean distance between the log-eigenvalues.

The affine-invariant metric makes SPD matrices behave like $$\mathbb{R}^n$$ (in log-eigenvalue coordinates), except that

- eigenvectors rotate smoothly,
- curvature is nonpositive.

---

## 7] Back to our question
What's the answer to the question we had at the beginning? Notice that the two live at different layers, and the metric is simply extra structure added on top of the chart, not something the chart is supposed to provide.

First of all, the chart gives coordinates, not geometry. A chart $$\varphi: U \to \mathbb{R}^n$$ is a homeomorphism. Its entire job is to attach labels (coordinate tuples) to points of the manifold, and to guarantee that nearness is preserved (open sets to open sets). That's all a homeomorphism certifies. It says nothing about how far apart two labeled points "really" are on the manifold, because "how far" isn't a topological notion in the first place. Think about the previous claim I had that a topological manifold has no fixed shape, just like a blob of playdough.

The chart lands in $\mathbb{R}^n$, and $\mathbb{R}^n$ happens to carry the Euclidean metric. It's tempting to think the chart therefore imports that Euclidean geometry onto $U$. It does not actually. The chart only uses $\mathbb{R}^n$'s topology (its open sets), not its metric! The Euclidean distance between two coordinate tuples is a fact about $\mathbb{R}^n$, and pulling it back to $U$ would be an arbitrary choice, because a different chart would give a different "distance" for the same two points. Nothing canonical, nothing intrinsic. So the chart genuinely leaves length/angle/area undefined. When we need the geometry, we define the Riemannian metric (for which the chart is necessary to even write down the metric in components). 

This is exactly the layered hierarchy we have framed since the beginning of this series: topological manifold, smooth manifold, Riemannian manifold. The same chart can host many different metrics. Put the round metric $d\phi^2 + \cos^2\phi\,d\lambda^2$ on our coordinate patch and we get a sphere. Put a different $g_{ij}$ on the identical chart and we get an egg or a saddle. It's the geometry, not the chart that changed. The chart being geometry-free is precisely what lets one coordinate system describe infinitely many geometries.

And it resolves the Mercator puzzle we constantly see. The flat map (the chart) and the true distances (the metric) are different data. Reading distances straight off the paper means wrongly assuming the chart's Euclidean distance is the metric. Carry the $g_{ij}$, the "bar scale", alongside the chart, and the true geometry is fully recovered. The chart alone can't give it to us and it isn't meant to from the beginning.

---

## 8] What comes next

A Riemannian metric gives us lengths, angles, volumes, distances and gradients, and it tells us which maps and flows are symmetries. What it doesn't directly give us is a way to *differentiate* vector fields: to say when a velocity is constant along a curve, which curves are "straight", or how to carry a vector from one point to another. Manifold (4) §3 showed that the Lie derivative can't do this job. The tool that can is a connection, and the metric singles out one connection from all the possible ones, the Levi-Civita connection. That's the topic of the [connection post]({% post_url 2026-02-13-Manifold(X+1)-connection %}), where the shortest paths we kept meeting here (great circles, hyperbolic semicircles, the SPD geodesic $$A^{1/2}(A^{-1/2}BA^{-1/2})^tA^{1/2}$$) become solutions of an ODE.

---

## References

- J. M. Lee, *Introduction to Riemannian Manifolds*, 2nd ed. Ch. 2 (Riemannian metrics, induced metrics, existence via partitions of unity, musical isomorphisms, gradient, the distance function and its topology), Ch. 3 (model spaces: Euclidean, spheres, hyperbolic spaces and their isometries).
- M. P. do Carmo, *Riemannian Geometry*. Ch. 1 (Riemannian metrics and isometries).
- P. Petersen, *Riemannian Geometry*, 3rd ed. Killing fields and isometry groups.
- S. Amari, "Natural gradient works efficiently in learning", *Neural Computation*, 1998; and S. Amari, *Information Geometry and Its Applications*. The Fisher–Rao metric and the natural gradient.
- X. Pennec, P. Fillard and N. Ayache, "A Riemannian framework for tensor computing", *International Journal of Computer Vision*, 2006. The affine-invariant metric on SPD matrices.
- R. Bhatia, *Positive Definite Matrices*. Ch. 6 (the Riemannian geometry of positive definite matrices).
- A. Barachant, S. Bonnet, M. Congedo and C. Jutten, "Multiclass brain–computer interface classification by Riemannian geometry", *IEEE Transactions on Biomedical Engineering*, 2012.

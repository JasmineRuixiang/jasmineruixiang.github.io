---
layout: post
title: 'The Flow of Time: Prob/Measure/Transport/Generative Mumble(X+1): Entropy Convexity and Ricci Curvature'
date: 2026-03-12 12:53:18
description: Otto calculus, the entropy Hessian, Ricci curvature, and Lott–Sturm–Villani theory
series: The Flow of Time
# thumbnail: /assets/img/blogs/spd.png
tags: 
    - "Probability"
    - "Optimal Transport"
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

This blog post is dedicated to a specific topic that unites entropy, displacement convexity, and Ricci curvature. In my personal opinion, this is one of the deepest and aesthetically appealing results of modern optimal transport theory. I quickly alluded to it in the [4th blog post]({% post_url 2026-03-08-TemMumble(4) %}) in this series, but here I will expand from there a little more.

In summary, what I will elaborate is where optimal transport becomes **shockingly close to Riemannian geometry**. The key idea is due to Felix Otto: the space of probability densities with the 2-Wasserstein metric behaves like an **infinite-dimensional Riemannian manifold**, and the **entropy Hessian in this manifold contains the Ricci tensor of the base manifold**.

In case we get confused, in this blog I will specifically add subscripts to distinguish differentiation on $$t$$ vs on $$x$$. 

---

## 1] The “manifold” of probability densities

Let

$$
(M,g)
$$

be a smooth $$d$$-dimensional Riemannian manifold with Riemannian metric $$g$$ and Riemannian distance $$d(\cdot,\cdot)$$ (fix any base point $$x_0\in M$$; the finiteness of the second moment below does not depend on the choice).

Let $$dx$$ denote the Riemannian volume measure on $$M$$.

We consider the space

$$
\mathcal P_2(M)
= \left\{
\rho(x) \ge 0 :
\int_M \rho(x)\,dx = 1,
\quad
\int_M d(x_0,x)^2 \rho(x)\,dx < \infty
\right\}.
$$

Each element of $$\mathcal P_2(M)$$ is a **probability density function**

$$
\rho : M \rightarrow \mathbb{R}_{\ge 0}.
$$

We treat $$\mathcal P_2(M)$$ as an **infinite-dimensional manifold**.

---

## 2] Curves of probability densities

Consider a time-dependent probability density

$$
\rho_t(x), \quad
t \in [0,1],\; x \in M.
$$

Thus we have a map (probability flow): 

$$
\rho : [0,1] \times M \rightarrow \mathbb{R}_{\ge 0},
\quad
(t,x) \mapsto \rho_t(x).
$$

Assume mass is conserved over time:

$$
\int_M \rho_t(x)\,dx = 1
\quad
\forall t.
$$

Mass conservation implies the **continuity equation**

$$
\frac{\partial \rho_t}{\partial t}(x) + \nabla \cdot \left(\rho_t(x) v_t(x) \right) = 0.
$$

Here

- $$v_t(x) \in T_xM$$ is a velocity vector field
- $$v : [0,1] \times M \to TM$$

---

## 3] Tangent vectors in probability space

At a fixed density $$\rho_t(x)$$, the time derivative

$$
\dot{\rho}_t(x)
= \frac{\partial \rho_t}{\partial t}(x)
$$

acts as a **tangent vector** in the space of probability measures.

From the continuity equation, we know that

$$
\dot{\rho}_t(x)
= - \nabla \cdot \left( \rho_t(x) v_t(x) \right).
$$

Optimal transport theory shows that along **Wasserstein geodesics**, the velocity field is always a gradient field (we covered this in [Mumble (4)]({% post_url 2026-03-08-TemMumble(4) %})):

$$
v_t(x) = \nabla \phi_t(x)
$$

for some scalar potential

$$
\phi_t : M \to \mathbb{R}.
$$

Thus tangent vectors take the form

$$
\dot{\rho}_t(x)
= - \nabla \cdot \left( \rho_t(x)\nabla \phi_t(x) \right).
$$

Therefore

- tangent vectors acquires a corresponding scalar potentials $$ \phi_t(x) $$

---

## 4] Otto’s Riemannian metric

Felix Otto introduced a __Riemannian metric__ on $$\mathcal P_2(M)$$.

Suppose we have two tangent vectors:

$$
\dot{\rho}^{(1)}(x)
= - \nabla \cdot \left( \rho(x)\nabla \phi_1(x) \right)
$$

and

$$
\dot{\rho}^{(2)}(x) 
= - \nabla \cdot \left( \rho(x)\nabla \phi_2(x) \right).
$$

The **Riemannian inner product** is defined as

$$ 
\langle
\dot{\rho}^{(1)},
\dot{\rho}^{(2)}
\rangle_{\rho}
= \int_M
g_x
\big(
\nabla \phi_1(x),
\nabla \phi_2(x)
\big)
\rho(x)\,dx.
$$

Here

- $$g_x(\cdot,\cdot)$$ is the Riemannian metric at $$x$$.

How to interpret this? Notice that the squared norm of a tangent vector becomes

$$
\| \dot{\rho} \|_\rho^2 = \int_M | \nabla \phi(x) |_g^2 \rho(x)\,dx.
$$

This equals the **kinetic energy of moving mass**.

Indeed, the Benamou–Brenier formula states

$$
W_2^2(\rho_0,\rho_1)
= \inf_{\rho_t,v_t}
\int_0^1
\int_M
|v_t(x)|^2
\rho_t(x)
\,dx\,dt.
$$

---

## 5] Wasserstein geodesic equations

Under Otto’s metric, geodesics satisfy the continuity equation:

$$
\frac{\partial \rho_t}{\partial t}(x) + \nabla \cdot \left( \rho_t(x)\nabla \phi_t(x) \right) = 0
$$

By the Hamilton–Jacobi equation

$$
\frac{\partial \phi_t}{\partial t}(x) + \frac12 | \nabla \phi_t(x) |^2 = 0.
$$

Solving these equations produces the **optimal transport interpolation** (optimal transport flow) between

$$
\rho_0(x)
\quad \text{and} \quad
\rho_1(x).
$$

Just as a sanity check, we should now be comfortable for connecting the static and dynamic view of optimal transport, and easily write out the optimal flow $$\rho_t(x)$$ as the law of the straight flow once we know the optimal map:

$$
\rho_t(x) = \text{Law}((1-t)x + t\Phi^{opt}(x))
$$

or, in other words

$$
\rho_t = ((1-t)\mathrm{Id} + t\Phi^{opt})_{\#}\rho_0
$$

This formula is for flat space. On a curved $$M$$ straight lines are replaced by geodesics: by McCann's theorem the optimal map has the form $$\Phi^{opt}(x) = \exp_x(\nabla\phi(x))$$ for a suitable potential $$\phi$$, and $$\rho_t = \big(x\mapsto\exp_x(t\nabla\phi(x))\big)_{\#}\rho_0$$.

---

## 6] Entropy Functional and Variations

Define the **entropy functional** as (note whether to take negative sign is just a choice; you could also call it negative entropy if you are familiar with the negative sign in front of the integral)

$$
\mathrm{H}(\rho) = \int_M \rho(x)\log\rho(x) \,dx.
$$

This is a functional

$$
\mathrm{H} :
\mathcal P_2(M)
\rightarrow
\mathbb{R}.
$$

Then let's compute the first variation:

$$
\frac{\delta \mathrm{H}}{\delta \rho}(x) = 1+\log\rho(x).
$$

The **Wasserstein gradient flow** equation for entropy then becomes

$$
\frac{\partial \rho_t}{\partial t}(x)
= \nabla \cdot
\left(
\rho_t(x)
\nabla
\frac{\delta \mathrm{H}}{\delta\rho}(\rho_t(x))
\right).
$$

Substitute

$$
\frac{\delta \mathrm{H}}{\delta \rho}(x)= 1+\log\rho_t(x).
$$

Then

$$
\nabla (1+\log\rho_t(x))= \frac{\nabla\rho_t(x)}{\rho_t(x)}.
$$

Thus

$$
\frac{\partial \rho_t}{\partial t}(x)
= \nabla \cdot \left( \nabla \rho_t(x) \right).
$$

Therefore

$$
\frac{\partial \rho_t}{\partial t}(x)= \Delta_x \rho_t(x).
$$

Very surprisingly:

**The heat equation is the gradient flow of entropy in Wasserstein space.**

This result is due to Jordan, Kinderlehrer and Otto (1998), who made it rigorous through a time-discrete minimization now called the **JKO scheme**.

---

## 7] Second Derivative of Entropy along a Geodesic

Let

$$
\{\rho_t(x)\}_{t \, \in \, [0, 1]}
$$

be a Wasserstein geodesic generated by the potential

$$
\phi_t(x).
$$

Compute

$$
\frac{d^2}{dt^2}
\mathrm{H}(\rho_t).
$$

After a long calculation using the continuity equation and the **Bochner identity**, we would obtain

$$
\frac{d^2}{dt^2} \mathrm{H}(\rho_t) =
\int_M
\Big(
|\nabla^2 \phi_t(x)|^2
+
\mathrm{Ric}_x
(
\nabla \phi_t(x),
\nabla \phi_t(x)
)
\Big)
\rho_t(x)
\,dx.
$$

Here

- $$\nabla^2\phi_t(x)$$ is the **Hessian** of $$\phi_t$$
- $$\mathrm{Ric}_x(\cdot,\cdot)$$ is the **Ricci curvature tensor** at $$x$$.

How to interpret this formula then? Well, notice that the Hessian splits into two terms:

* Positive Hessian term $$ |\nabla^2\phi_t(x)|^2 \ge 0$$
* Curvature term $$ \mathrm{Ric}_x ( \nabla\phi_t(x), \nabla\phi_t(x))$$, which depends on the geometry of the manifold.

---

## 8] Convexity from Ricci Curvature

Suppose the manifold satisfies

$$
\mathrm{Ric}_x(v,v)
\ge
K|v|^2
\quad
\text{for all } v\in T_xM.
$$

Then

$$
\mathrm{Ric}_x
(
\nabla\phi_t(x),
\nabla\phi_t(x)
)
\ge
K
|
\nabla\phi_t(x)
|^2.
$$

Thus

$$
\frac{d^2}{dt^2}
\mathrm{H}(\rho_t)
\ge
K
\int_M
|
\nabla\phi_t(x)
|^2
\rho_t(x)
\,dx.
$$

But along a Wasserstein geodesic,

$$
\int_M | \nabla\phi_t(x) |^2 \rho_t(x) \,dx = W_2^2(\rho_0,\rho_1)
$$

Therefore

$$
\mathrm{H}(\rho_t)
\text{ is } K\text{-convex along Wasserstein geodesics}.
$$

---

## 9] Geometric Meaning

This shows that

$$
\text{Hessian}_{W_2}
\mathrm{H}
\sim
\mathrm{Ric}.
$$

So the **Ricci curvature of the manifold controls the convexity of entropy in Wasserstein space**. This insight leads to the **Lott–Sturm–Villani theory**, which defines curvature bounds using optimal transport.

Or put it differently, the Ricci curvature ≥ $$K$$ if and only if

> **The entropy functional is $$K$$-convex along Wasserstein geodesics in the space of probability measures.**

---

## 10] Lott–Sturm–Villani Theory
Look again at the statement in §9. On the left we have $$\mathrm{Ric}\ge K$$, which needs a smooth metric, Christoffel symbols and two derivatives of $$g$$ (see [Manifold and Riemannian Geometry (X+2)]({% post_url 2026-03-15-Manifold(X+2)-curvature %}) for the definition). On the right we have a statement that uses only three ingredients: a distance $$d$$ (to define $$W_2$$ and its geodesics), a reference measure (to define the entropy), and convexity along curves. None of these needs a single derivative. That asymmetry is the whole idea of the **Lott–Sturm–Villani** theory: turn the right-hand side into a *definition*, so that "Ricci curvature bounded below" makes sense on spaces where Ricci curvature itself cannot be computed. This section explains how that works, checks it on examples where we can compute everything, and says what it buys.

### 10.1] Why we want curvature without derivatives

Here are three situations where a smooth Ricci tensor is unavailable, but we would still like to say "this space is positively curved".

1. **Limits of manifolds.** Take a sequence of smooth Riemannian manifolds, all with $$\mathrm{Ric}\ge K$$, and let them converge in the Gromov–Hausdorff sense (distances converge, nothing more). The limit is usually not a manifold. A family of smooth convex surfaces can converge to the boundary of a cube, with corners; a family of thinner and thinner cylinders $$S^1_\varepsilon\times\mathbb{R}$$ collapses onto the line $$\mathbb{R}$$. Gromov and later Cheeger–Colding showed that such limits keep a lot of the geometry of their approximants, so we would like a notion of "$$\mathrm{Ric}\ge K$$" that passes to the limit.
2. **Spaces with a density.** A manifold carrying a weighted volume $$e^{-V}dV$$ (this is every Gibbs measure in statistical physics, and every log-concave prior in statistics) behaves as if its curvature were modified by $$\nabla^2 V$$. We will see this explicitly in §10.3.
3. **Discrete and data spaces.** Graphs, point clouds and other discrete metric spaces have distances and counting measures but no tangent spaces. (For neural data this is the usual situation; compare the remarks about what "neural manifold" can and cannot mean in [Manifold and Riemannian Geometry (1)]({% post_url 2025-08-29-Manifold(1)-definition %}).)

Each of these is a **metric measure space** $$(X,d,m)$$: a complete separable metric space with a reference measure. The question is what "Ricci $$\ge K$$" should mean for such a triple.

### 10.2] The theorem that makes a definition possible

First we need to know that §9 is really an "if and only if". Let me state the K-convexity explicitly. A function $$F$$ along a geodesic $$(\rho_t)_{t\in[0,1]}$$ is **$$K$$-convex** if

$$
F(\rho_t) \le (1-t)F(\rho_0) + tF(\rho_1) - \frac K2\,t(1-t)\,W_2^2(\rho_0,\rho_1)\qquad\text{for all } t\in[0,1].
$$

For $$K=0$$ this is the usual chord inequality. For $$K>0$$ it demands that $$F$$ sits below the chord by a parabola's worth of room, and for $$K<0$$ it allows $$F$$ to rise above the chord by a controlled amount. If $$F$$ is twice differentiable along the curve, the inequality is equivalent to $$\frac{d^2}{dt^2}F(\rho_t)\ge K\,W_2^2(\rho_0,\rho_1)$$, which is exactly what §8 produced. (Quick check: $$f(t) = \frac K2 W^2 t^2$$ has $$f'' = K W^2$$ and satisfies the inequality with equality.)

> **Theorem (Cordero-Erausquin–McCann–Schmuckenschläger 2001; Otto–Villani 2000; von Renesse–Sturm 2005).** Let $$(M,g)$$ be a complete Riemannian manifold with volume measure $$dV$$, and let $$U(\rho) = \int_M\rho\log\rho\,dV$$. Then $$\mathrm{Ric}\ge K$$ everywhere if and only if $$U$$ is $$K$$-convex along every Wasserstein geodesic between absolutely continuous measures in $$\mathcal P_2(M)$$.

The "only if" direction is §7 and §8: the Bochner formula gives $$\frac{d^2}{dt^2}U = \int(|\nabla^2\phi_t|^2+\mathrm{Ric}(\nabla\phi_t,\nabla\phi_t))\rho_t$$, we drop the nonnegative Hessian term, and use $$\mathrm{Ric}\ge K$$. (Making this rigorous takes real work, because the potentials $$\phi_t$$ are only semi-convex and the transport map is only differentiable almost everywhere. That is the content of Cordero-Erausquin, McCann and Schmuckenschläger.)

The "if" direction is a nice argument by contradiction. Suppose $$\mathrm{Ric}_x(v,v) < K|v|^2$$ for some point $$x$$ and unit vector $$v$$. Choose a potential $$\phi$$ with $$\nabla\phi(x) = v$$ and $$\nabla^2\phi(x) = 0$$ (in normal coordinates centred at $$x$$, the linear function $$\phi(y) = \langle v, y\rangle$$ does it). Let $$\rho_0$$ be uniform on a tiny ball around $$x$$ and push it along $$y\mapsto\exp_y(s\nabla\phi(y))$$ for a small $$s$$. Near $$x$$ the Hessian term in the second-variation formula is nearly zero, so $$\frac{d^2}{dt^2}U\approx s^2\,\mathrm{Ric}_x(v,v) < K s^2 \approx K\,W_2^2$$, contradicting $$K$$-convexity. The trick is that we can switch off the Hessian term locally by choosing $$\phi$$, and then only the curvature is left. This is why the Hessian term in §7 is never an obstruction: it can always be made small, while Ricci cannot.

### 10.3] The definition, and the weighted case

> **Definition ($$CD(K,\infty)$$; Sturm 2006, Lott–Villani 2009).** A metric measure space $$(X,d,m)$$ satisfies the **curvature-dimension condition $$CD(K,\infty)$$** if for every pair $$\mu_0,\mu_1\in\mathcal P_2(X)$$ with finite relative entropy there exists *some* $$W_2$$-geodesic $$(\mu_t)$$ between them along which the relative entropy
> $$
> \mathrm{Ent}(\mu\mid m) = \int_X \rho\log\rho\,dm\quad(\mu = \rho\,m),\qquad \mathrm{Ent}(\mu\mid m) = +\infty\ \text{otherwise},
> $$
> is $$K$$-convex.

Two features are worth pausing on. First, the reference measure $$m$$ is part of the data. Changing $$m$$ changes the entropy, and therefore changes the "curvature". Second, the definition asks for convexity along *some* geodesic, not all. On a smooth manifold the geodesic between two absolutely continuous measures is unique, so nothing is lost, but on singular spaces there may be many, and asking for all of them would be too strong to be stable under limits.

*Example 1: weighted manifolds.* Let $$m = e^{-V}dV$$ on a Riemannian manifold. If $$\mu$$ has density $$\tilde\rho$$ with respect to $$dV$$, its density with respect to $$m$$ is $$\tilde\rho\, e^{V}$$, and

$$
\mathrm{Ent}(\mu\mid m) = \int\tilde\rho\log\tilde\rho\,dV + \int V\,\tilde\rho\,dV .
$$

The first term is $$U$$, with second derivative $$\int(|\nabla^2\phi|^2 + \mathrm{Ric}(\nabla\phi,\nabla\phi))\tilde\rho$$ along a geodesic. The second term is a potential energy. Each particle moves along a geodesic $$\gamma(t)$$ with $$|\dot\gamma|$$ constant, so $$\frac{d^2}{dt^2}V(\gamma(t)) = \nabla^2V(\dot\gamma,\dot\gamma)$$. Adding up, the space satisfies $$CD(K,\infty)$$ exactly when

$$
\mathrm{Ric} + \nabla^2 V \;\ge\; K .
$$

This combination is the **Bakry–Émery Ricci tensor**. The density contributes curvature through its log-Hessian.

*Example 2: Gaussian space.* Take $$\mathbb{R}^n$$ with the standard Gaussian $$\gamma = (2\pi)^{-n/2}e^{-|x|^2/2}dx$$, so $$V = \frac12|x|^2 + \text{const}$$ and $$\nabla^2V = I_n$$. Euclidean space is flat, $$\mathrm{Ric}=0$$, yet $$(\mathbb{R}^n,|\cdot|,\gamma)$$ is $$CD(1,\infty)$$. I found this strange at first: positive curvature in flat space? The resolution is that "curvature" here is a property of the triple, and the Gaussian weight makes mass far from the origin expensive in exactly the way positive curvature makes the sphere's volume concentrate. This is also why the $$K$$ in Gaussian concentration inequalities behaves like a curvature.

*Example 3: convex bodies.* Let $$C\subset\mathbb{R}^n$$ be a convex set with Lebesgue measure restricted to it. Wasserstein geodesics between measures on $$C$$ stay in $$C$$ (straight lines between points of $$C$$ stay in $$C$$), and McCann's displacement convexity from [Mumble (4)]({% post_url 2026-03-08-TemMumble(4) %}) applies, so $$C$$ is $$CD(0,\infty)$$, corners and all. A cube has no Ricci tensor at its corners, but it has nonnegative Ricci curvature in this synthetic sense, as it should, being a limit of smooth convex domains.

### 10.4] A worked example: why positive curvature helps convexity

The formula in §7 is convincing but opaque. Here is a computation that I find makes it concrete. It is heuristic (first order in a small parameter $$\varepsilon$$), but every step can be checked by hand.

Work in a space of constant sectional curvature $$\kappa\in\{1,0,-1\}$$ of dimension $$n$$: the unit sphere, Euclidean space, or hyperbolic space. Take a geodesic $$\gamma$$ of length $$L$$ (with $$L<\pi$$ on the sphere). Let $$\rho_0$$ be uniform on a thin disc of radius $$\varepsilon$$ orthogonal to $$\gamma$$ at $$\gamma(0)$$, and $$\rho_1$$ the same disc moved to $$\gamma(L)$$. For small $$\varepsilon$$ the optimal transport moves each point of the first disc to the corresponding point of the second along a geodesic nearly parallel to $$\gamma$$. The transverse separation between neighbouring geodesics is a **Jacobi field** $$J$$ (see [Manifold and Riemannian Geometry (X+3)]({% post_url 2026-04-04-Manifold(X+3)-jacobi %})), which in constant curvature satisfies

$$
J''(s) + \kappa\,J(s) = 0,\qquad J(0) = J(L) = \varepsilon,
$$

in each of the $$n-1$$ transverse directions. Solving:

- $$\kappa = 0$$: $$J(s) = \varepsilon$$. The disc slides along without changing size.
- $$\kappa = 1$$: $$J(s) = \varepsilon\,\dfrac{\sin(L-s) + \sin s}{\sin L}$$, so at the midpoint $$J(L/2) = \varepsilon\,\dfrac{2\sin(L/2)}{\sin L} = \dfrac{\varepsilon}{\cos(L/2)}$$.
- $$\kappa = -1$$: $$J(s) = \varepsilon\,\dfrac{\sinh(L-s) + \sinh s}{\sinh L}$$, so $$J(L/2) = \dfrac{\varepsilon}{\cosh(L/2)}$$.

(For the sphere, $$\sin L = 2\sin(L/2)\cos(L/2)$$; for hyperbolic space, the same identity with $$\sinh,\cosh$$.) So halfway along, the cloud of particles is *wider* than at the ends on the sphere, by a factor $$1/\cos(L/2)$$ in each transverse direction, and *narrower* on hyperbolic space, by a factor $$1/\cosh(L/2)$$. Geodesics on the sphere bulge apart and come back together, while on hyperbolic space they pinch.

Now compute the negative entropy $$U = \int\rho\log\rho$$. A uniform density on a set of volume $$A$$ has $$U = -\log A$$, and to first order the longitudinal thickness does not change (all particles travel the same distance $$L$$), so only the $$n-1$$ transverse widths matter:

$$
U(\rho_{1/2}) - U(\rho_0) =
\begin{cases}
(n-1)\log\cos(L/2) & \kappa = 1,\\
0 & \kappa = 0,\\
(n-1)\log\cosh(L/2) & \kappa = -1,
\end{cases}
$$

and $$U(\rho_1) = U(\rho_0)$$ by symmetry. Compare with the $$K$$-convexity inequality at $$t=\frac12$$, which (since $$W_2\approx L$$) reads $$U(\rho_{1/2}) - U(\rho_0)\le -\frac K8L^2$$. The constant-curvature spaces have $$\mathrm{Ric} = (n-1)\kappa$$, so we need:

- sphere, $$K = n-1$$: $$\log\cos(L/2)\le -\frac{L^2}{8}$$. True, because $$\log\cos x\le -\frac{x^2}{2}$$ for $$|x|<\frac\pi2$$.
- hyperbolic, $$K = -(n-1)$$: $$\log\cosh(L/2)\le \frac{L^2}{8}$$. True, because $$\log\cosh x\le\frac{x^2}{2}$$.

Both inequalities are sharp as $$L\to0$$ (both sides agree to order $$L^2$$, from $$\cos x\approx 1-\frac{x^2}{2}$$ and $$\cosh x\approx1+\frac{x^2}{2}$$), which is what we expect if Ricci curvature is the *best* constant. I like this example because it turns "the entropy Hessian contains Ricci" into a picture: positive curvature spreads the mass out at intermediate times, so the entropy dips below the chord; negative curvature squeezes it, so the entropy bulges above. Villani's *Optimal Transport: Old and New* describes this with a "lazy gas" that has to move from one shape to another with minimal effort and finds itself spread out (positive curvature) or compressed (negative curvature) halfway.

### 10.5] Adding dimension: $$CD(K,N)$$

$$CD(K,\infty)$$ is blind to dimension. Gaussian space is $$CD(1,\infty)$$ in every dimension $$n$$, including in the limit $$n\to\infty$$, so no statement like a diameter bound can follow from it (Gaussian space is unbounded). Many classical theorems under $$\mathrm{Ric}\ge K$$ use the dimension $$n$$ too. To encode an upper bound $$N$$ on the dimension, Lott–Villani and Sturm replace the Boltzmann entropy by the **Rényi entropy**

$$
S_N(\mu\mid m) = -\int_X\rho^{1-1/N}\,dm .
$$

For $$K = 0$$ the condition $$CD(0,N)$$ asks that $$S_{N'}$$ be convex along (some) Wasserstein geodesic for every $$N'\ge N$$. For $$K\neq0$$ the chord is replaced by a curved interpolation built from the model functions $$\sin$$ or $$\sinh$$ (Sturm's distortion coefficients), the same functions that appeared in our Jacobi computation above.

To see what $$S_N$$ measures, take $$\mu$$ uniform on a set $$A$$ of volume $$|A|$$: then $$\rho = 1/|A|$$ and $$S_N(\mu) = -|A|^{1/N}$$. So $$-S_N$$ is a "volume to the power $$1/N$$", and convexity of $$S_N$$ along the geodesic from uniform-on-$$A_0$$ to uniform-on-$$A_1$$ gives (using Hölder's inequality $$\int\rho^{1-1/N}\le|\operatorname{supp}\rho|^{1/N}$$ on the intermediate measure)

$$
|A_t|^{1/N} \ge (1-t)|A_0|^{1/N} + t|A_1|^{1/N},
$$

where $$A_t$$ is the set of $$t$$-midpoints of geodesics from $$A_0$$ to $$A_1$$. In $$\mathbb{R}^n$$ with $$N=n$$ this is the classical **Brunn–Minkowski inequality**. Check with balls of radii $$r_0,r_1$$: the $$t$$-midpoint set contains the ball of radius $$(1-t)r_0+tr_1$$, and $$|B_r|^{1/n}$$ is proportional to $$r$$, so equality holds. So $$CD(0,N)$$ is a curved, measure-theoretic Brunn–Minkowski inequality.

The good news is that the definition reproduces exactly what we hope on smooth spaces: an $$n$$-dimensional Riemannian manifold with its volume measure satisfies $$CD(K,N)$$ if and only if $$\mathrm{Ric}\ge K$$ and $$n\le N$$ (Sturm). And the classical comparison theorems come out of the synthetic definition with their sharp constants: the Bishop–Gromov volume comparison, and the Bonnet–Myers diameter bound $$\operatorname{diam}X\le\pi\sqrt{(N-1)/K}$$ for $$K>0$$. Check on the unit sphere $$S^n$$: $$K = n-1$$ and $$N = n$$ give $$\operatorname{diam}\le\pi$$, which is the actual diameter.

### 10.6] What the synthetic definition buys

**Stability.** The main theorem of Lott–Villani and Sturm is that $$CD(K,N)$$ is preserved under measured Gromov–Hausdorff convergence. The proof idea is simple to state: entropy is lower semicontinuous under weak convergence of measures, and Wasserstein geodesics in the approximating spaces converge (up to subsequences) to Wasserstein geodesics in the limit, so a convexity *inequality* survives the limit. This is exactly why the definition asks for an inequality along some geodesic, and nothing involving derivatives.

**Functional inequalities.** Many classical inequalities follow directly from $$K$$-convexity of entropy, on any $$CD(K,\infty)$$ space with $$K>0$$ (on nonsmooth spaces the gradient in the Fisher information has to be interpreted suitably):

$$
W_2^2(\mu,m)\le\frac2K\,\mathrm{Ent}(\mu\mid m)\quad\text{(Talagrand)},\qquad
\mathrm{Ent}(\mu\mid m)\le\frac{1}{2K}\,I(\mu\mid m)\quad\text{(log-Sobolev)},
$$

where $$I(\mu\mid m) = \int|\nabla\log\rho|^2d\mu$$ is the relative Fisher information (the parameter-free Fisher information of [Mumble (X)]({% post_url 2026-03-09-TemMumble(X) %}), §2.8, now relative to $$m$$). Let's check both on Gaussian space ($$K=1$$) with $$\mu = N(a,I_n)$$. The density is $$\rho = d\mu/d\gamma = \exp(a\cdot x - |a|^2/2)$$, so

$$
\mathrm{Ent}(\mu\mid\gamma) = \mathbb{E}_\mu\big[a\cdot x - |a|^2/2\big] = |a|^2 - \tfrac12|a|^2 = \tfrac12|a|^2,\quad
W_2^2(\mu,\gamma) = |a|^2,\quad
I(\mu\mid\gamma) = |a|^2 .
$$

Talagrand reads $$|a|^2\le 2\cdot\frac12|a|^2$$ and log-Sobolev reads $$\frac12|a|^2\le\frac12|a|^2$$. Both hold with equality, so translated Gaussians are extremal. The proof of Talagrand's inequality from $$K$$-convexity is two lines: along the geodesic from $$m$$ to $$\mu$$, $$\mathrm{Ent}(\mu_t)\le t\,\mathrm{Ent}(\mu) - \frac K2t(1-t)W_2^2$$ (using $$\mathrm{Ent}(m\mid m) = 0$$), and since $$\mathrm{Ent}\ge0$$ for probability measures when $$m$$ is a probability measure, dividing by $$t$$ and letting $$t\to0$$ gives $$0\le\mathrm{Ent}(\mu) - \frac K2W_2^2$$.

**Heat flow.** On a smooth Riemannian manifold the heat flow is the Wasserstein gradient flow of entropy (§6), and $$K$$-convexity of entropy makes it $$K$$-contractive: two heat flows started at $$\mu_0,\nu_0$$ satisfy $$W_2(\mu_t,\nu_t)\le e^{-Kt}W_2(\mu_0,\nu_0)$$. This contraction is again equivalent to $$\mathrm{Ric}\ge K$$ (von Renesse–Sturm). On general $$CD$$ spaces the contraction can fail, which is one of the motivations for the refinement in §10.7. So on a positively curved space any two initial distributions forget their differences exponentially fast, which is a geometric reason behind exponential convergence of Langevin dynamics to a log-concave target.

### 10.7] Two caveats, and where the theory went next

The $$CD$$ condition is generous in one way that surprised me. Finite-dimensional normed spaces, such as $$\mathbb{R}^n$$ with the $$\ell^\infty$$ norm and Lebesgue measure, satisfy $$CD(0,n)$$ even though their geometry is not Riemannian at all (unit balls are cubes, and there is no inner product). To isolate the "Riemannian" spaces, Ambrosio, Gigli and Savaré added the requirement that the heat flow be linear, giving the class of $$RCD(K,N)$$ spaces, which is where much of the current work lives. On the discrete side, Ollivier proposed a coarse Ricci curvature for graphs and Markov chains, $$\kappa(x,y) = 1 - W_1(m_x,m_y)/d(x,y)$$, comparing the transport distance between the neighbourhoods of two points with the distance between the points. It is a different definition, but in the same spirit: curvature is read off from how optimal transport behaves.

Taking stock of the whole post: Otto's metric made $$\mathcal P_2(M)$$ look like a Riemannian manifold, the entropy Hessian in that metric turned out to contain the Ricci tensor of $$M$$, and Lott–Sturm–Villani then flipped the direction of the implication and used entropy convexity to *define* Ricci bounds where no Ricci tensor exists. Perelman's entropy from [Mumble (X)]({% post_url 2026-03-09-TemMumble(X) %}) uses the same "Hessian plus Ricci" bookkeeping, but along a flow of metrics instead of a flow of measures. I still find it a little uncanny that a statement about how a cloud of particles spreads while it moves ends up characterizing the curvature of the space it moves in.

---

## References

- C. Villani, *Optimal Transport: Old and New*. Ch. 14 (Ricci curvature), Ch. 16–17 (displacement convexity), Ch. 29–30 (weak Ricci curvature bounds: definition, stability, and consequences).
- C. Villani, *Topics in Optimal Transportation*, Ch. 5 and Ch. 8 (displacement convexity, Otto calculus).
- F. Santambrogio, *Optimal Transport for Applied Mathematicians*, Ch. 7 (functionals on probability measures and displacement convexity) and Ch. 8 (gradient flows).
- F. Otto, "The geometry of dissipative evolution equations: the porous medium equation", *Comm. PDE* 26 (2001).
- R. Jordan, D. Kinderlehrer and F. Otto, "The variational formulation of the Fokker–Planck equation", *SIAM J. Math. Anal.* 29 (1998).
- F. Otto and C. Villani, "Generalization of an inequality by Talagrand and links with the logarithmic Sobolev inequality", *J. Funct. Anal.* 173 (2000).
- D. Cordero-Erausquin, R. J. McCann and M. Schmuckenschläger, "A Riemannian interpolation inequality à la Borell, Brascamp and Lieb", *Invent. Math.* 146 (2001).
- M.-K. von Renesse and K.-T. Sturm, "Transport inequalities, gradient estimates, entropy, and Ricci curvature", *Comm. Pure Appl. Math.* 58 (2005).
- K.-T. Sturm, "On the geometry of metric measure spaces I and II", *Acta Math.* 196 (2006).
- J. Lott and C. Villani, "Ricci curvature for metric-measure spaces via optimal transport", *Ann. of Math.* 169 (2009).
- L. Ambrosio, N. Gigli and G. Savaré, "Metric measure spaces with Riemannian Ricci curvature bounded from below", *Duke Math. J.* 163 (2014).
- Y. Ollivier, "Ricci curvature of Markov chains on metric spaces", *J. Funct. Anal.* 256 (2009).

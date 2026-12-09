---
layout: post
title: "Manifold and Riemannian Geometry (X+3): Jacobi Fields"
date: 2026-04-04 10:22:42
description: Jacobi fields, the differential of the exponential map, conjugate points, and the Gauss lemma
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

In [the connection post]({% post_url 2026-02-13-Manifold(X+1)-connection %}) we met geodesics one at a time: pick a point, pick a velocity, solve an ODE. In [the curvature post]({% post_url 2026-03-15-Manifold(X+2)-curvature %}) we kept saying things like "positive curvature makes geodesics bend toward each other", which is a statement about *many* geodesics at once. I always found that sentence convincing and slightly slippery. Bend toward each other how fast? Measured how? This post makes it precise.

The tool is the **Jacobi field**: the infinitesimal difference between a geodesic and its neighbors. It answers a question that sounds quite different at first. If we fire a geodesic from $$q$$ with velocity $$w$$ and then nudge the velocity a little, how much does the endpoint move? That is the differential of the exponential map, $$(d\exp_q)_w$$, and computing it turns out to be the same as solving the Jacobi equation, a linear ODE whose coefficient is the curvature tensor.

The plan:

1. Set up the exponential map and say what its differential measures (§0).
2. Derive the Jacobi equation and show that it computes $$d\exp$$ (§1).
3. Solve it in constant curvature, where everything is explicit, and meet conjugate points (§2).
4. Split perturbations into a radial part and a transverse part (§3), and use the split to prove the Gauss lemma in two ways, with and without Jacobi fields (§4).
5. Read curvature off the size and the determinant of $$d\exp$$ (§5).

Conventions: $$(M, g)$$ is a Riemannian manifold with its Levi-Civita connection $$\nabla$$, and $$\langle\cdot,\cdot\rangle = g$$. For a vector field $$V(t)$$ along a curve I write $$\frac{DV}{dt}$$ for the covariant derivative (as in the connection post), and $$J'$$, $$J''$$ for $$\frac{DJ}{dt}$$, $$\frac{D^2J}{dt^2}$$ when the curve is clear. The curvature tensor follows the curvature post (do Carmo's convention),

$$
R(X,Y)Z = \nabla_Y\nabla_X Z - \nabla_X\nabla_Y Z + \nabla_{[X, Y]}Z,
$$

for which the sectional curvature is $$K(x, y) = \langle R(x,y)x, y\rangle / \lvert x\wedge y\rvert^2$$.

---

## 0] Revisit the exponential map

### 0.1] Definition

The geodesic equation is a second order ODE, so a geodesic is determined by where it starts and how fast it leaves. For $$q \in M$$ and $$v \in T_qM$$, let $$\gamma_v$$ be the geodesic with

$$
\begin{cases}
\dfrac{D\dot\gamma}{dt} = 0, \\
\gamma(0)=q,\quad \dot{\gamma}(0)=v.
\end{cases}
$$

> **Definition.** The **exponential map** at $$q$$ is $$\exp_q(v) = \gamma_v(1)$$, defined for all $$v$$ for which $$\gamma_v$$ exists up to time $$1$$.

In words: walk straight from $$q$$ in the direction of $$v$$ for a distance $$\lvert v\rvert$$ (geodesics have constant speed, so after time $$1$$ we have covered length $$\lvert v\rvert$$), and report where we are. A scaling property makes this consistent: $$\gamma_{cv}(t) = \gamma_v(ct)$$, because the right side is a geodesic with initial velocity $$cv$$. So $$\exp_q(tv) = \gamma_v(t)$$, and the straight ray $$t \mapsto tv$$ in $$T_qM$$ is mapped onto the geodesic $$\gamma_v$$.

Two examples to keep in mind:

- In $$\mathbb{R}^n$$, geodesics are straight lines, and $$\exp_q(v) = q + v$$. The exponential map is just "add the vector".
- On the unit sphere $$S^2 \subset \mathbb{R}^3$$, geodesics are great circles traversed at constant speed. For $$v \in T_qS^2$$ (so $$v \perp q$$), $$v \ne 0$$,
$$
\exp_q(v) = \cos\lvert v\rvert\, q + \sin\lvert v\rvert\, \frac{v}{\lvert v\rvert}.
$$
The whole disk $$\lvert v\rvert < \pi$$ is mapped one-to-one onto the sphere minus the antipode $$-q$$, and the entire circle $$\lvert v\rvert = \pi$$ is crushed to the single point $$-q$$. Keep this collapse in mind. It is the first example of a conjugate point (§2.3).

The name "exponential" is not a coincidence. On a compact Lie group with a bi-invariant metric, the Riemannian exponential at the identity is the group exponential, $$\exp(X) = e^X$$ for matrix groups (the matrix exponential I wrote about in [GeoMumble (1)]({% post_url 2025-08-29-GeoMumble(1)-exponential-map %})). In both cases it is "the flow of a straight-line velocity for unit time", as in [Manifold (4)]({% post_url 2026-03-06-Manifold(4)-VectorFields %}) §2.2. On the SPD matrices with the affine-invariant metric, $$\exp$$ and $$\log$$ are the workhorses of Riemannian computation ([GeoMumble (5)]({% post_url 2026-02-26-GeoMumble(5)-spd %})).

### 0.2] What its differential measures

The differential of $$\exp_q$$ at $$w \in T_qM$$ is a linear map

$$
(d\exp_q)_w : T_qM \to T_{\exp_q(w)}M .
$$

(Here we identify $$T_w(T_qM)$$ with $$T_qM$$, since $$T_qM$$ is a vector space.) By definition of the differential, for $$u \in T_qM$$,

$$
(d\exp_q)_w(u)
= \frac{d}{ds}\Big|_{s=0} \exp_q(w + s u)
= \frac{d}{ds}\Big|_{s=0} \gamma_{w+su}(1).
$$

Read this as an experiment. Fire a geodesic with initial velocity $$w$$. Fire another with a slightly perturbed velocity $$w + su$$. Measure how far apart the two endpoints are at time $$t = 1$$, to first order in $$s$$. So

> $$d\exp$$ measures the **sensitivity of geodesic endpoints to perturbations of the initial velocity**.

At $$w = 0$$ there is no sensitivity to worry about: $$\exp_q(su) = \gamma_u(s)$$ has velocity $$u$$ at $$s = 0$$, so $$(d\exp_q)_0 = \mathrm{id}$$. By the inverse function theorem $$\exp_q$$ is then a diffeomorphism near $$0$$, and its inverse gives **normal coordinates** around $$q$$. Away from $$w = 0$$, the answer depends on the geometry. In $$\mathbb{R}^n$$, $$\exp_q(w + su) = q + w + su$$, so $$(d\exp_q)_w(u) = u$$ for every $$w$$: perturbations are neither amplified nor damped. On the sphere, the formula above shows that a perturbation of the direction of $$w$$ with $$\lvert w\rvert = \pi$$ doesn't move the endpoint at all. Somewhere between these two cases, curvature is at work. The rest of the post finds exactly where.

---

## 1] Jacobi fields

### 1.1] Variations through geodesics

The experiment of §0.2 compares one geodesic with a whole family of neighbors. Let's set the family up explicitly. Define the two-parameter map

$$
F(s,t) = \exp_q\big(t(w + s u)\big) = \gamma_{w+su}(t).
$$

For each fixed $$s$$, the curve $$t \mapsto F(s, t)$$ is a geodesic, and at $$s = 0$$ it is our geodesic $$\gamma = \gamma_w$$. A family like this is called a **variation through geodesics**. The object we care about is the velocity of the family in the $$s$$-direction, along the central geodesic:

$$
J(t) := \frac{\partial F}{\partial s}(0, t) \in T_{\gamma(t)}M .
$$

Picture a fan of geodesics leaving $$q$$. $$J(t)$$ is the arrow that points from the central geodesic to its infinitesimal neighbor at time $$t$$. By the definition of $$d\exp$$,

$$
\boxed{\ (d\exp_q)_w(u) = J(1)\ }
$$

and more generally $$(d\exp_q)_{tw}(tu) = J(t)$$. So if we can compute $$J$$, we can compute $$d\exp$$.

### 1.2] The Jacobi equation

What equation does $$J$$ satisfy? We need two facts about two-parameter maps $$F(s, t)$$, both proved in do Carmo, *Riemannian Geometry*, Ch. 3 and Ch. 4.

> **Symmetry lemma.** For a torsion-free connection, $$\displaystyle \frac{D}{\partial t}\frac{\partial F}{\partial s} = \frac{D}{\partial s}\frac{\partial F}{\partial t}$$.

This is the torsion-free condition $$\nabla_X Y - \nabla_Y X = [X, Y]$$ applied to the coordinate fields $$\frac{\partial}{\partial s}, \frac{\partial}{\partial t}$$, which commute. It is the manifold version of "mixed partial derivatives commute".

> **Curvature lemma.** For any vector field $$V(s,t)$$ along $$F$$, $$\displaystyle \frac{D}{\partial t}\frac{D}{\partial s}V - \frac{D}{\partial s}\frac{D}{\partial t}V = R\Big(\frac{\partial F}{\partial s}, \frac{\partial F}{\partial t}\Big)V$$.

This one says that second covariant derivatives do *not* commute, and the failure is the curvature, which is the whole message of the curvature post §1.

Now apply them. Every curve $$t\mapsto F(s, t)$$ is a geodesic, so $$\frac{D}{\partial t}\frac{\partial F}{\partial t} = 0$$ for all $$s$$. Then

$$
\frac{D}{\partial t}\frac{D}{\partial t}\frac{\partial F}{\partial s}
= \frac{D}{\partial t}\frac{D}{\partial s}\frac{\partial F}{\partial t}
= \frac{D}{\partial s}\underbrace{\frac{D}{\partial t}\frac{\partial F}{\partial t}}_{=\,0} + R\Big(\frac{\partial F}{\partial s}, \frac{\partial F}{\partial t}\Big)\frac{\partial F}{\partial t}.
$$

At $$s = 0$$ this reads $$J'' = R(J, \dot\gamma)\dot\gamma = -R(\dot\gamma, J)\dot\gamma$$, using the antisymmetry of $$R$$ in its first two slots.

> **Definition.** A vector field $$J$$ along a geodesic $$\gamma$$ is a **Jacobi field** if
> $$
> J'' + R(\dot\gamma, J)\dot\gamma = 0 .
> $$

(With the opposite sign convention for $$R$$, as in Lee's books, the same equation is written $$J'' + R(J, \dot\gamma)\dot\gamma = 0$$. It is the same equation.)

So the variation field of any variation through geodesics is a Jacobi field. The converse is also true: every Jacobi field arises this way (Lee, *Introduction to Riemannian Manifolds*, Ch. 10). A few remarks on the equation itself:

- It is **linear** in $$J$$. Solutions can be added and scaled. This is what we expect from a linearization: the Jacobi equation is the geodesic equation linearized around $$\gamma$$, in the same way that §1.4 of [Manifold (4)]({% post_url 2026-03-06-Manifold(4)-VectorFields %}) linearizes a vector field around an equilibrium.
- It is **second order**. In a parallel orthonormal frame $$E_1(t), \dots, E_n(t)$$ along $$\gamma$$, writing $$J = \sum_i f_i E_i$$, it becomes a linear ODE system $$f_i'' + \sum_j a_{ij}(t) f_j = 0$$ with $$a_{ij} = \langle R(\dot\gamma, E_j)\dot\gamma, E_i\rangle$$. So a Jacobi field is determined by $$J(0)$$ and $$J'(0)$$, and the Jacobi fields along $$\gamma$$ form a vector space of dimension $$2n$$.
- The coefficient matrix $$a_{ij}$$ is symmetric (by the pair symmetry of $$R$$), and when $$\lvert\dot\gamma\rvert = 1$$ its diagonal entries are sectional curvatures, $$a_{ii} = K(\dot\gamma, E_i)$$ for $$E_i \perp \dot\gamma$$.

That last remark is the precise version of "curvature makes geodesics bend toward each other". In a direction where $$K > 0$$, the equation looks like $$f'' + Kf = 0$$, a harmonic oscillator: the separation is pulled back toward zero. Where $$K < 0$$ it looks like $$f'' - \lvert K\rvert f = 0$$, and the separation grows exponentially. In general relativity the same equation is called the *geodesic deviation equation*, and it describes the tidal forces I mentioned in the curvature post §1.9.

### 1.3] Initial conditions, and the fundamental identity

Back to our fan $$F(s,t) = \exp_q(t(w+su))$$. Its Jacobi field has very specific initial conditions.

- $$J(0) = 0$$, because $$F(s, 0) = q$$ for every $$s$$: all the geodesics start at the same point.
- $$J'(0) = u$$. By the symmetry lemma, $$\frac{D}{\partial t}\frac{\partial F}{\partial s} = \frac{D}{\partial s}\frac{\partial F}{\partial t}$$. At $$t = 0$$, $$\frac{\partial F}{\partial t}(s, 0) = w + su$$, which is a curve in the fixed vector space $$T_qM$$, and its derivative in $$s$$ is $$u$$.

Putting this together with §1.1:

> **Proposition.** Let $$\gamma(t) = \exp_q(tw)$$, and let $$J$$ be the Jacobi field along $$\gamma$$ with $$J(0) = 0$$ and $$J'(0) = u$$. Then
> $$
> (d\exp_q)_{w}(u) = J(1) .
> $$

The interpretation changes slightly from §0.2. $$d\exp$$ is no longer an abstract derivative of an abstract map. It is the solution at time $$1$$ of a linear ODE driven by the curvature along $$\gamma$$, started from $$0$$ with initial velocity $$u$$.

### 1.4] Sanity check: flat space

If $$R = 0$$, the Jacobi equation is $$J'' = 0$$. In a parallel frame this says each component is linear in $$t$$, so with $$J(0) = 0$$, $$J'(0) = u$$, we get $$J(t) = tU(t)$$ with $$U$$ the parallel field with $$U(0) = u$$. In $$\mathbb{R}^n$$ parallel fields are constant, so

$$
J(t) = t u \quad \Rightarrow \quad (d\exp_q)_w(u) = u,
$$

which matches the direct computation $$\exp_q(w + su) = q + w + su$$ from §0.2. Two geodesics from the same point with slightly different velocities separate linearly in time: that is Euclid's parallel postulate in differential form. Curvature is exactly the deviation from this linear behavior.

---

## 2] Constant curvature: everything explicit

### 2.1] The Jacobi equation becomes a scalar ODE

In general the Jacobi equation is a coupled system. On a space of constant sectional curvature $$K$$ it decouples completely. In do Carmo's convention such a space has

$$
\langle R(X,Y)W, Z\rangle = K\big(\langle X,W\rangle\langle Y,Z\rangle - \langle Y,W\rangle\langle X,Z\rangle\big)
$$

(check: $$Z = Y$$, $$W = X$$ gives $$\langle R(X,Y)X,Y\rangle = K\lvert X\wedge Y\rvert^2$$). Taking $$X = W = \dot\gamma$$ and $$Y = J$$,

$$
R(\dot\gamma, J)\dot\gamma = K\big(\lvert\dot\gamma\rvert^2 J - \langle J, \dot\gamma\rangle\dot\gamma\big).
$$

Suppose $$\lvert\dot\gamma\rvert = 1$$ and $$J$$ is perpendicular to $$\dot\gamma$$. Then $$R(\dot\gamma, J)\dot\gamma = KJ$$, and the Jacobi equation is $$J'' + KJ = 0$$. Try $$J(t) = f(t)E(t)$$ with $$E$$ a parallel unit field perpendicular to $$\dot\gamma$$: then $$J'' = f''E$$, and we are left with

$$
f'' + K f = 0, \qquad f(0) = 0,\ f'(0) = 1,
$$

whose solution is

$$
f(t) = \begin{cases} \dfrac{\sin(\sqrt{K}\,t)}{\sqrt{K}}, & K > 0,\\ t, & K = 0,\\ \dfrac{\sinh(\sqrt{-K}\,t)}{\sqrt{-K}}, & K < 0. \end{cases}
$$

Three geometries, three behaviors: geodesics leaving a point together re-converge (sphere), separate linearly (plane), or separate exponentially (hyperbolic space). This is the same trichotomy as in the uniformization theorem of the [Ricci flow post]({% post_url 2026-03-14-GeoMumble(6)-ricci %}).

### 2.2] The sphere, by hand

It is reassuring to see $$\sin t$$ appear from an honest computation, without the curvature tensor. Take the unit sphere, start at the north pole $$N = (0,0,1)$$, and consider the meridians

$$
F(\theta, t) = (\sin t\cos\theta,\ \sin t\sin\theta,\ \cos t).
$$

For fixed $$\theta$$ this is the unit-speed geodesic $$\exp_N\big(t(\cos\theta, \sin\theta, 0)\big)$$, by the formula of §0.1. Varying $$\theta$$ rotates the initial direction. The variation field is

$$
J(t) = \frac{\partial F}{\partial \theta} = \sin t\,(-\sin\theta,\ \cos\theta,\ 0),
$$

a vector of length $$\sin t$$ pointing east. Its direction $$(-\sin\theta, \cos\theta, 0)$$ is constant in $$\mathbb{R}^3$$ and perpendicular to the plane of the meridian, so it is parallel along the meridian (its derivative is zero, so in particular its tangential projection is zero, as in §4 of the connection post). We get $$J = \sin t\,E$$, exactly the formula of §2.1 with $$K = 1$$.

Now read off the differential of $$\exp_N$$. If $$\lvert w\rvert = \rho$$ and $$u \perp w$$ is a unit vector, the Jacobi field along $$\gamma_w$$ (which has speed $$\rho$$) is $$J(t) = \frac{\sin(\rho t)}{\rho}E(t)$$, so

$$
\big\lvert(d\exp_N)_w(u)\big\rvert = \frac{\sin\rho}{\rho}.
$$

For small $$\rho$$ this is close to $$1$$ (no distortion near the base point). It decreases as $$\rho$$ grows, because the meridians are converging. At $$\rho = \pi$$ it is zero: $$(d\exp_N)_w$$ kills every direction perpendicular to $$w$$, which is the collapse of the whole circle $$\lvert w\rvert = \pi$$ onto the south pole.

The hyperbolic plane gives the mirror image, $$\big\lvert(d\exp_q)_w(u)\big\rvert = \frac{\sinh\rho}{\rho}$$, which grows exponentially. A small error in the initial direction of a geodesic in hyperbolic space produces an exponentially large error in the endpoint. I find it helpful to remember this when people talk about embedding trees and hierarchies in hyperbolic space: there is "exponentially much room" far from the origin, and this formula is where that room comes from.

### 2.3] Conjugate points

The collapse at the south pole deserves a name.

> **Definition.** Let $$\gamma$$ be a geodesic with $$\gamma(0) = q$$. A point $$\gamma(t_0)$$, $$t_0 > 0$$, is **conjugate** to $$q$$ along $$\gamma$$ if there is a Jacobi field $$J$$ along $$\gamma$$, not identically zero, with $$J(0) = 0$$ and $$J(t_0) = 0$$.

Geometrically, a conjugate point is where a fan of geodesics leaving $$q$$ refocuses, to first order. By the proposition of §1.3, $$\gamma(t_0)$$ is conjugate to $$q$$ exactly when $$(d\exp_q)_{t_0\dot\gamma(0)}$$ fails to be injective, that is, when $$t_0\dot\gamma(0)$$ is a critical point of $$\exp_q$$ (do Carmo, Ch. 5). The examples:

- On the unit sphere, the first conjugate point of $$q$$ along every geodesic is the antipode $$-q$$, at distance $$\pi$$. The Jacobi fields $$\sin t\,E$$ vanish there.
- In $$\mathbb{R}^n$$ and in hyperbolic space there are no conjugate points at all: $$t$$ and $$\sinh t$$ vanish only at $$t = 0$$. More generally, if all sectional curvatures are $$\le 0$$, then $$\lvert J\rvert^2$$ is convex along any Jacobi field ($$\frac{d^2}{dt^2}\lvert J\rvert^2 = 2\lvert J'\rvert^2 - 2\langle R(\dot\gamma,J)\dot\gamma, J\rangle \ge 0$$, since the last inner product is $$K(\dot\gamma, J)\lvert\dot\gamma\wedge J\rvert^2 \le 0$$), so a Jacobi field that vanishes at $$t = 0$$ and is not identically zero cannot vanish again.

Why care? Because conjugate points are where geodesics stop being shortest. A geodesic segment that contains a point conjugate to its starting point in its interior is not length-minimizing (Lee, *Introduction to Riemannian Manifolds*, Ch. 10). On the sphere this is obvious: a great-circle arc longer than $$\pi$$ passes through the antipode, and the other way around the circle is shorter. The theorem says the same thing happens for a reason that is purely local (a nearby family of geodesics refocuses), even when we can't see a shorter competitor directly.

Combining this with §1.2 gives a first taste of comparison geometry. If the sectional curvature is at least $$k > 0$$, then the Jacobi equation is "at least as oscillatory" as $$f'' + kf = 0$$, and conjugate points must appear by time $$\pi/\sqrt{k}$$. Consequently no geodesic longer than $$\pi/\sqrt{k}$$ minimizes, and the diameter of $$M$$ is at most $$\pi/\sqrt{k}$$. The Bonnet–Myers theorem says this still holds for a complete manifold under the weaker assumption $$\mathrm{Ric} \ge (n-1)k$$ on the Ricci curvature (in the unnormalized sense, the sum of sectional curvatures), and in particular such a manifold is compact (do Carmo, Ch. 9). That is one of the places where the averaged curvature of the curvature post §3 earns its keep.

---

## 3] Radial versus transverse perturbations

### 3.1] The decomposition

Back to a general manifold. Fix $$p \in M$$ and $$v \in T_pM$$, and let $$\gamma(t) = \exp_p(tv)$$. Any perturbation $$w \in T_pM$$ of the initial velocity splits as

$$
w = w_\parallel + w_T, \qquad w_\parallel \parallel v,\quad w_T \perp v .
$$

The two parts do very different things. Perturbing along $$v$$ changes the *speed* of the geodesic but not its *route*. Perturbing perpendicular to $$v$$ changes the route. Since $$d\exp$$ is linear, we can study the two separately.

### 3.2] The radial direction

Perturb $$v$$ in its own direction, $$v \mapsto (1 + s)v$$. By the scaling property of §0.1,

$$
\gamma_{(1+s)v}(t) = \gamma_v\big((1+s)t\big),
$$

so the perturbed geodesic is the *same* curve, traversed faster. Differentiating in $$s$$ at $$s = 0$$ and $$t = 1$$,

$$
(d\exp_p)_v(v) = \dot{\gamma}_v(1).
$$

The radial variation is a reparametrization of the same geodesic. In Jacobi language, the Jacobi field with $$J(0) = 0$$ and $$J'(0) = v$$ is $$J(t) = t\dot\gamma(t)$$. We can check this directly: $$J'' = \frac{D^2}{dt^2}\big(t\dot\gamma\big) = 2\frac{D\dot\gamma}{dt} + t\frac{D^2\dot\gamma}{dt^2} = 0$$, and $$R(\dot\gamma, t\dot\gamma)\dot\gamma = 0$$ by antisymmetry. Curvature never enters. Radial perturbations behave exactly as in flat space.

### 3.3] The transverse direction

Let $$J_T$$ be the Jacobi field along $$\gamma$$ with

$$
J_T(0)=0,\quad J_T'(0)=w_T .
$$

Then by §1.3,

$$
(d\exp_p)_v(w_T) = J_T(1).
$$

This is where all the curvature lives. In constant curvature $$K$$, with $$\lvert v\rvert = \rho$$, §2.1 gives $$J_T(t) = \frac{\sin(\sqrt{K}\rho t)}{\sqrt{K}\rho}W_T(t)$$ with $$W_T$$ the parallel field with $$W_T(0) = w_T$$ (and the $$\sinh$$ or linear version for $$K \le 0$$). So $$d\exp_p$$ at $$v$$ is the identity on the radial line (after parallel transport) and a scaling by $$\frac{\sin(\sqrt K\rho)}{\sqrt K\rho}$$ on the orthogonal complement.

One question is left. Does $$J_T$$ stay perpendicular to $$\dot\gamma$$, or does a transverse perturbation leak into the radial direction? In constant curvature it obviously stays perpendicular. The next section shows that it always does, on any Riemannian manifold, and that fact has a name.

---

## 4] The Gauss lemma, two ways

> **Gauss lemma.** For $$p \in M$$, $$v \in T_pM$$ in the domain of $$\exp_p$$, and any $$w \in T_pM$$,
> $$
> \big\langle (d\exp_p)_v(v),\ (d\exp_p)_v(w)\big\rangle = \langle v, w\rangle .
> $$

For $$w = v$$ this says $$\lvert\dot\gamma(1)\rvert^2 = \lvert v\rvert^2$$, which is constant speed. By linearity it is then enough to prove it for $$w = w_T \perp v$$, where it says

$$
\big\langle \dot\gamma(1),\ (d\exp_p)_v(w_T)\big\rangle = \langle v, w_T\rangle = 0:
$$

**$$\exp_p$$ maps directions perpendicular to the ray to directions perpendicular to the geodesic.** It may stretch or squeeze them (that is curvature), but it never tilts them. I'll give two proofs. The first uses the Jacobi machinery of §1. The second uses only the two properties that define the Levi-Civita connection, which I find makes it clearer *why* it is true. Neither proof uses $$w_T \perp v$$, so both prove the general statement directly.

### 4.1] Proof via Jacobi fields

Let $$J_T$$ be as in §3.3 and define

$$
\psi(t) := \langle J_T(t), \dot{\gamma}(t) \rangle .
$$

Differentiate twice, using metric compatibility (the product rule for $$\langle\cdot,\cdot\rangle$$) and $$\frac{D\dot\gamma}{dt} = 0$$:

$$
\psi'(t) = \langle J_T', \dot\gamma\rangle, \qquad \psi''(t) = \langle J_T'', \dot\gamma\rangle = -\big\langle R(\dot\gamma, J_T)\dot\gamma,\ \dot\gamma\big\rangle = 0 .
$$

The last step is the antisymmetry $$\langle R(X,Y)Z, W\rangle = -\langle R(X,Y)W, Z\rangle$$ with $$Z = W = \dot\gamma$$, the same symmetry that the connection post §13 traced back to metric compatibility. So $$\psi$$ is affine in $$t$$. Its initial conditions are

$$
\psi(0) = \langle 0, v\rangle = 0, \qquad \psi'(0) = \langle w_T, v\rangle,
$$

hence $$\psi(t) = t\,\langle w_T, v\rangle$$. At $$t = 1$$, using $$J_T(1) = (d\exp_p)_v(w_T)$$ and $$\dot\gamma(1) = (d\exp_p)_v(v)$$,

$$
\boxed{
\langle (d\exp_p)_v(v), (d\exp_p)_v(w_T)\rangle
= \langle v, w_T\rangle
}
$$

As a by-product, the argument shows something a bit stronger: along any geodesic, the tangential component $$\langle J, \dot\gamma\rangle$$ of *every* Jacobi field is an affine function of $$t$$. All the interesting behavior of Jacobi fields happens in the normal directions.

### 4.2] Proof without Jacobi fields

Now let's redo the computation with only the variation $$F$$ and the two defining properties of the Levi-Civita connection. Set

$$
F(s,t) = \gamma_{v+sw_T}(t) = \exp_p\big(t(v + sw_T)\big),
$$

so that

$$
(d\exp_p)_v(v) = \frac{\partial F}{\partial t}(0,1), \qquad (d\exp_p)_v(w_T)
= \frac{\partial F}{\partial s}(0,1).
$$

The quantity we want is $$\Phi(1)$$, where

$$
\Phi(t) := \left\langle \frac{\partial F}{\partial s}(0,t),\ \frac{\partial F}{\partial t}(0,t) \right\rangle .
$$

*Step 1: differentiate, using metric compatibility.*

$$
\frac{d\Phi}{dt}
= \left\langle \frac{D}{\partial t}\frac{\partial F}{\partial s},\ \frac{\partial F}{\partial t} \right\rangle
+ \left\langle \frac{\partial F}{\partial s},\ \frac{D}{\partial t}\frac{\partial F}{\partial t} \right\rangle .
$$

*Step 2: use the geodesic equation and torsion-freeness.* Each $$t \mapsto F(s,t)$$ is a geodesic, so $$\frac{D}{\partial t}\frac{\partial F}{\partial t} = 0$$ and the second term vanishes. By the symmetry lemma of §1.2, $$\frac{D}{\partial t}\frac{\partial F}{\partial s} = \frac{D}{\partial s}\frac{\partial F}{\partial t}$$. So

$$
\frac{d\Phi}{dt} = \left\langle \frac{D}{\partial s}\frac{\partial F}{\partial t},\ \frac{\partial F}{\partial t} \right\rangle .
$$

*Step 3: metric compatibility again*, this time in the $$s$$-direction:

$$
\left\langle \frac{D}{\partial s}\frac{\partial F}{\partial t},\ \frac{\partial F}{\partial t} \right\rangle
= \frac{1}{2}\, \frac{\partial}{\partial s} \left\langle \frac{\partial F}{\partial t}, \frac{\partial F}{\partial t} \right\rangle .
$$

*Step 4: conservation of energy.* A geodesic has constant speed, and the geodesic $$t\mapsto F(s, t)$$ starts with velocity $$v + sw_T$$, so

$$
\left\langle \frac{\partial F}{\partial t}, \frac{\partial F}{\partial t} \right\rangle = \lvert v + s w_T\rvert^2 = \lvert v\rvert^2 + 2s\langle v, w_T\rangle + s^2\lvert w_T\rvert^2
$$

for every $$t$$. Differentiating in $$s$$ at $$s = 0$$ gives $$2\langle v, w_T\rangle$$. Hence

$$
\frac{d\Phi}{dt} = \langle v, w_T \rangle,
$$

a constant.

*Step 5: integrate.* $$\Phi(t) = t\,\langle v, w_T\rangle + C$$, and $$\Phi(0) = 0$$ because $$\frac{\partial F}{\partial s}(0, 0) = 0$$ (all the geodesics start at $$p$$). So $$C = 0$$ and

$$
\Phi(1) = \langle v, w_T \rangle,
\qquad\text{that is,}\qquad
\boxed{
\langle (d\exp_p)_v(v), (d\exp_p)_v(w_T)\rangle
= \langle v, w_T\rangle .
}
$$

Comparing the two proofs is instructive. The second never mentions curvature, and it shouldn't have to: in the first proof curvature entered only to drop out again by antisymmetry. What the Gauss lemma really uses is the following list: the geodesic equation, metric compatibility, torsion-freeness, and conservation of energy along geodesics (which is itself a consequence of the first two). Each one appears exactly once in the second proof.

### 4.3] What the Gauss lemma means geometrically

Radial variations slide along the same geodesic at a different speed. Transverse variations move to different geodesics. The Gauss lemma says the two never interfere: under $$\exp_p$$, the inner product between the radial direction and any other direction is the same as it was in $$T_pM$$.

Here is the picture I keep in mind. In $$T_pM$$, draw the rays from the origin and the round spheres $$\lvert v\rvert = r$$ centered at the origin. They cross at right angles. Push everything forward by $$\exp_p$$. The rays become the radial geodesics from $$p$$. The round spheres become **geodesic spheres**, the sets of points at geodesic distance $$r$$ (for small $$r$$). The Gauss lemma says they still cross at right angles. The spheres may be distorted (on the unit sphere, the geodesic circle of radius $$r$$ has circumference $$2\pi\sin r$$ rather than $$2\pi r$$, which is our Jacobi field again), but they stay orthogonal to the radial geodesics.

That orthogonality is the key step in proving that geodesics are locally shortest. Take any curve from $$p$$ to a point $$\exp_p(v)$$ inside a small normal ball. Split its velocity into a radial part and a part tangent to the geodesic spheres. By the Gauss lemma the two parts are orthogonal, so the speed is at least the radial speed, and the radial speed integrates to at least $$\lvert v\rvert$$. The radial geodesic has length exactly $$\lvert v\rvert$$, so it wins (do Carmo, Ch. 3, Prop. 3.6). This closes the loop with the discussion of "straightest versus shortest" in §12 of the [connection post]({% post_url 2026-02-13-Manifold(X+1)-connection %}).

---

## 5] Curvature hiding inside $$d\exp$$

### 5.1] The length of a Jacobi field

Constant curvature gave us closed forms. In general we can't solve the Jacobi equation, but we can expand its solution for small $$t$$, and the first correction is the sectional curvature. Let $$\lvert\dot\gamma(0)\rvert = 1$$, and let $$J$$ be the Jacobi field with $$J(0) = 0$$ and $$J'(0) = w$$, where $$w$$ is a unit vector perpendicular to $$\dot\gamma(0)$$. Then (do Carmo, Ch. 5)

$$
\lvert J(t)\rvert = t - \frac{1}{6}K(\sigma)\,t^3 + o(t^3), \qquad \sigma = \mathrm{span}\{\dot\gamma(0), w\}.
$$

Compare with the constant curvature formulas: $$\sin t = t - \frac{t^3}{6} + \dots$$ for $$K = 1$$ and $$\sinh t = t + \frac{t^3}{6} + \dots$$ for $$K = -1$$. Near $$p$$, every manifold looks like a constant curvature space to third order, *plane by plane*. I find this the most concrete answer to "what is sectional curvature?": it is the rate at which two geodesics leaving $$p$$ in the plane $$\sigma$$ fall behind (or pull ahead of) the linear separation $$t$$.

### 5.2] The determinant of $$d\exp$$ and volume

What happens to volume? In normal coordinates $$x = \exp_p^{-1}$$, the Riemannian volume element is $$\sqrt{\det g_{ij}(x)}\,dx$$, and $$\sqrt{\det g_{ij}(x)}$$ is (the absolute value of) the determinant of $$(d\exp_p)_x$$ measured in orthonormal frames. For small $$x$$,

$$
\sqrt{\det g_{ij}(x)} = 1 - \frac{1}{6}\,\mathrm{Ric}(x, x) + O(\lvert x\rvert^3),
$$

where here $$\mathrm{Ric}(x, x) = \sum_i K(x, e_i)\lvert x\rvert^2$$, summed over an orthonormal basis $$e_i$$ of the complement of $$x$$, is the *unnormalized* Ricci curvature (the sum, not the average, of sectional curvatures of planes containing $$x$$; it is $$(n-1)\lvert x\rvert^2$$ times the $$\mathrm{Ric}_p(x/\lvert x\rvert)$$ of the curvature post §3.1). Heuristically this follows from §5.1: in the direction of $$x$$ nothing is distorted (§3.2), in each of the $$n - 1$$ orthogonal directions $$e_i$$ the length is scaled by roughly $$1 - \frac16 K(x, e_i)\lvert x\rvert^2$$, and to this order the determinant is the product of those factors.

Let's check it in two ways. On the unit sphere $$S^2$$, $$\mathrm{Ric}(x, x) = \lvert x\rvert^2$$, and the formula predicts $$1 - \frac{\lvert x\rvert^2}{6}$$. The exact answer from §2.2 is $$\frac{\sin\rho}{\rho} = 1 - \frac{\rho^2}{6} + \dots$$ with $$\rho = \lvert x\rvert$$. Good. Next, integrate over a small ball to recover the volume formula of the curvature post §3.3. The average of $$\mathrm{Ric}(x, x)$$ over directions is $$\frac{S}{n}\lvert x\rvert^2$$, with $$S$$ the scalar curvature, and $$\int_{\lvert x\rvert<r}\lvert x\rvert^2\,dx = \frac{n}{n+2}\,\omega_n r^{n+2}$$, where $$\omega_n$$ is the volume of the unit ball. So

$$
\mathrm{Vol}(B_r(p)) = \omega_n r^n - \frac{1}{6}\cdot\frac{S}{n}\cdot\frac{n}{n+2}\,\omega_n r^{n+2} + \dots = \omega_n r^n\Big(1 - \frac{S}{6(n+2)}\,r^2 + \dots\Big),
$$

which is exactly the formula there. So the claim "Ricci curvature controls volume" is, at bottom, a statement about Jacobi fields.

### 5.3] An ML aside: densities pushed through $$\exp$$

This determinant shows up in practice whenever we build a probability distribution on a manifold by sampling in a tangent space and pushing forward with $$\exp$$. The change of variables formula of [Manifold (4)]({% post_url 2026-03-06-Manifold(4)-VectorFields %}) §4.1 says the density picks up a factor $$1/\lvert\det d\exp\rvert$$. For hyperbolic space of curvature $$-1$$, §2.2 gives the determinant exactly: one radial direction with factor $$1$$ and $$n - 1$$ transverse directions with factor $$\frac{\sinh\rho}{\rho}$$, so

$$
\det (d\exp_p)_v = \Big(\frac{\sinh \lvert v\rvert}{\lvert v\rvert}\Big)^{n-1}.
$$

This is the correction term in the "wrapped normal" distribution used in hyperbolic VAEs (Nagano et al., 2019). It is pleasant to see a Jacobi field computation sitting inside the log-likelihood of a neural network.

---

## 6] Summary

| Idea | One-line version |
|---|---|
| Exponential map | $$\exp_q(v) = \gamma_v(1)$$: walk along the geodesic with initial velocity $$v$$ for unit time |
| $$(d\exp_q)_w(u)$$ | sensitivity of the geodesic endpoint to a perturbation $$u$$ of the initial velocity |
| Jacobi field | variation field of a family of geodesics; solves $$J'' + R(\dot\gamma, J)\dot\gamma = 0$$ |
| Fundamental identity | $$(d\exp_q)_w(u) = J(1)$$ with $$J(0) = 0$$, $$J'(0) = u$$ |
| Constant curvature | normal Jacobi fields are $$\sin t$$, $$t$$, $$\sinh t$$ times a parallel field |
| Conjugate point | a fan of geodesics refocuses; $$d\exp$$ is singular; geodesics stop minimizing beyond it |
| Radial perturbation | same geodesic, different speed; no curvature involved |
| Transverse perturbation | different geodesics; all the curvature lives here |
| Gauss lemma | $$\langle (d\exp_p)_v(v), (d\exp_p)_v(w)\rangle = \langle v, w\rangle$$; geodesic spheres are orthogonal to radial geodesics |
| Small-$$t$$ expansion | $$\lvert J(t)\rvert = t - \frac16 K t^3 + \dots$$ and $$\det d\exp = 1 - \frac16\mathrm{Ric}(x,x) + \dots$$ |

Looking back, the post is the story of one linear ODE. The geodesic equation is nonlinear and hard. Its linearization, the Jacobi equation, is linear, has the curvature tensor as its only coefficient, and still captures the first-order behavior of every geodesic near $$\gamma$$. That is why curvature controls so much: conjugate points, the Gauss lemma, volume growth, and (through Bonnet–Myers) even the global size of the manifold. Ricci curvature, which kept appearing in §2.3 and §5.2, is also the quantity that drives the [Ricci flow]({% post_url 2026-03-14-GeoMumble(6)-ricci %}), and the "bending toward each other" of geodesics is the differential-geometric root of the geodesic picture in [GeoMumble (4)]({% post_url 2026-02-08-GeoMumble(4)-geodesics %}).

---

## References

- M. P. do Carmo, *Riemannian Geometry*. Ch. 3 (the exponential map, the symmetry lemma, the Gauss lemma, minimizing properties of geodesics), Ch. 4 (the curvature lemma for two-parameter maps), Ch. 5 (Jacobi fields, conjugate points, the expansion of $$\lvert J(t)\rvert$$), Ch. 9 (Bonnet–Myers).
- J. M. Lee, *Introduction to Riemannian Manifolds*, 2nd ed. Ch. 5 (the exponential map and normal coordinates), Ch. 6 (the Gauss lemma and geodesics as shortest curves), Ch. 10 (Jacobi fields, conjugate points, minimizing properties), Ch. 11 (comparison theory).
- A. Gray, "The volume of a small geodesic ball of a Riemannian manifold", *Michigan Mathematical Journal* 20 (1974).
- Y. Nagano, S. Yamaguchi, Y. Fujita and M. Koyama, "A Wrapped Normal Distribution on Hyperbolic Space for Gradient-Based Learning", ICML 2019.

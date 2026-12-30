---
layout: post
title: 'The Dance of Space: Geom/Topo/Dynam Mumble(9): The Lie Derivative'
date: 2026-12-30 01:30:00 -0500
description: Differentiating vector fields, differential forms and tensors by riding a flow, with an interactive demo, worked examples and applications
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

Imagine sitting in a small boat that drifts with a river. We hold a weather vane, and we want to know how the wind changes. An observer on the bank would compare the wind here with the wind a bit downstream. We can't do that so easily: while we drift, the current also turns the boat, so our own idea of "forward" keeps changing. What we can report is how the wind changes *relative to the boat that the current is carrying and turning*. That report is the **Lie derivative** of the wind along the current.

We met this object briefly in §3 of [Manifold and Riemannian Geometry (4)]({% post_url 2026-03-06-Manifold(4)-VectorFields %}), where it was defined for vector fields and shown to equal the Lie bracket. Since then it has kept appearing without a proper introduction: as the definition of divergence, as the equation $$\mathcal{L}_Xg = 0$$ for symmetries of a [metric]({% post_url 2026-02-24-Manifold(X)-metric %}), and as DeTurck's correction term in the [Ricci flow]({% post_url 2026-03-14-GeoMumble(6)-ricci %}). In this post we give it the whole stage.

The plan:

1. One recipe that differentiates every kind of tensor (§1).
2. An interactive demo, where we choose the surface and both fields and watch the recipe run (§2).
3. Vector fields: the bracket formula derived from the flow, and examples by hand (§3).
4. Differential forms: a coordinate formula, then Cartan's magic formula (§4).
5. Metrics and general tensors (§5).
6. What it is good for: conserved quantities, fluids, steering, Ricci flow, and symmetries of neural dynamics (§6).

We'll use flows from [Manifold (4)]({% post_url 2026-03-06-Manifold(4)-VectorFields %}) and pullbacks from the [previous post]({% post_url 2026-12-26-GeoMumble(8)-pullback %}).

---

## 0] What goes wrong with the usual derivative

For a function $$f$$ on a manifold $$M$$, differentiating along a curve is no trouble. The values $$f(\gamma(t))$$ and $$f(p)$$ are both numbers, so we subtract them and divide by $$t$$.

For a vector field $$Y$$ this fails at the subtraction. $$Y_q$$ lives in $$T_qM$$ and $$Y_p$$ lives in $$T_pM$$, and these are two different vector spaces. On a curved surface in $$\mathbb{R}^3$$ we can even see it: the two tangent planes are tilted against each other. We might try to subtract the components of $$Y$$ in some chart, but another chart would give a different answer.

So before we subtract, something has to carry $$Y_q$$ back to $$p$$. There are two standard ways to do so.

- We can choose a rule for transport as extra structure. This is a [connection]({% post_url 2026-02-13-Manifold(X+1)-connection %}), and it leads to the covariant derivative $$\nabla_XY$$.
- We can let the vector field $$X$$ do the carrying itself. $$X$$ has a flow, the flow is a family of diffeomorphisms, and a diffeomorphism moves tangent vectors through its differential. This leads to $$\mathcal{L}_XY$$, and no choice was made beyond $$X$$.

---

## 1] One recipe for every tensor

### 1.1] The definition

Let $$X$$ be a smooth vector field with flow $$\Phi_t$$, so that $$\Phi_t(p)$$ is where we end up after riding $$X$$ from $$p$$ for time $$t$$. (The flow may only exist for short times. That's fine, since we only need $$t$$ near $$0$$.)

For a function, or any covariant tensor $$T$$ (a covector field, a metric, a differential form), the pullback $$\Phi_t^*T$$ reads $$T$$ at the downstream point $$\Phi_t(p)$$ and reports the result at $$p$$. This is just what we want:

> **Definition.** The Lie derivative of $$T$$ along $$X$$ is
>
> $$
> (\mathcal{L}_XT)_p = \frac{d}{dt}\Big|_{t=0}(\Phi_t^*T)_p = \lim_{t\to0}\frac{(\Phi_t^*T)_p - T_p}{t}.
> $$

Vectors naturally travel *with* a map, not against it. To bring $$Y$$ from $$\Phi_t(p)$$ back to $$p$$ we therefore push it forward along the reversed flow:

$$
(\Phi_t^*Y)_p := d(\Phi_{-t})_{\Phi_t(p)}\big(Y_{\Phi_t(p)}\big),
\qquad
(\mathcal{L}_XY)_p = \frac{d}{dt}\Big|_{t=0}d(\Phi_{-t})_{\Phi_t(p)}\big(Y_{\Phi_t(p)}\big).
$$

Forgetting that minus sign is the most common mistake in this subject, and it flips the sign of the answer. The [table in the pullback post]({% post_url 2026-12-26-GeoMumble(8)-pullback %}) is the way to remember it: things that eat vectors pull back along any smooth map, while vector fields can be pulled back here only because $$\Phi_t$$ is invertible.

For a function nothing needs carrying, and the recipe gives the directional derivative:

$$
\mathcal{L}_Xf = \frac{d}{dt}\Big|_{t=0}f(\Phi_t(p)) = Xf.
$$

### 1.2] What does zero mean?

The definition only looks at $$t = 0$$, but it knows about all times. Because $$\Phi_{t+s} = \Phi_s\circ\Phi_t$$, we have $$\Phi_{t+s}^*T = \Phi_t^*(\Phi_s^*T)$$. Differentiating in $$s$$ at $$s = 0$$ gives

$$
\frac{d}{dt}\Phi_t^*T = \Phi_t^*(\mathcal{L}_XT).
$$

If $$\mathcal{L}_XT = 0$$ everywhere, then $$\Phi_t^*T$$ never changes, so it equals $$T$$ for every $$t$$ at which the flow is defined. In the other direction, if $$\Phi_t^*T = T$$ for all $$t$$ then the derivative is plainly zero. So:

> $$\mathcal{L}_XT = 0$$ if and only if the flow of $$X$$ carries $$T$$ into itself.

This is why the Lie derivative shows up wherever there is a symmetry. "$$T$$ is symmetric under $$X$$" is a statement about a whole family of maps, and $$\mathcal{L}_XT = 0$$ turns it into one differential equation that we can check point by point.

---

## 2] Try it: watch an arrow being carried back

Below is a curved surface in $$\mathbb{R}^3$$ with coordinates $$(u, v)$$. The moving streaks follow $$X$$, the current. The small arrows are $$Y$$. Press **Play** to run the definition one step at a time, or drag the point $$p$$ and see the answer update. Dragging anywhere else turns the surface.

{% include lie_derivative.liquid %}

The surface may be bent, but the numbers under the picture are components in the basis $$\frac{\partial}{\partial u}, \frac{\partial}{\partial v}$$. Here are a few things to try.

1. **Shrink $$t$$.** Pick "Two waves" and move $$t$$ from $$1.5$$ toward $$0$$. The third number, the difference divided by $$t$$, approaches the fourth. That is the limit in the definition.
2. **A constant field with a nonzero derivative.** Pick "Rotation, constant field". The components of $$Y$$ don't change from point to point, yet $$\mathcal{L}_XY\neq0$$. Look at the carried arrow: the current rotated it on the way back. We compute this one by hand in §3.3.
3. **A changing field with a zero derivative.** Pick "Rotation, radial field". Now $$Y$$ is different at every point, but the current carries it exactly onto itself.
4. **Change the surface and keep the formulas.** Switch from the hills to the monkey saddle. The picture changes, and the components of $$\mathcal{L}_XY$$ stay the same. The Lie derivative of a vector field never asks about lengths or angles, so it can't tell how the coordinate patch was bent.
5. **Reverse the current.** Drag the slider $$a$$ to a negative value. In the built-in examples each of $$X$$'s components is multiplied by $$a$$, and the answer flips sign along with it.
6. **Close a loop.** Switch the view to "Try to close a loop". Now both fields act as currents: we follow $$X$$, then $$Y$$, then undo each in turn, always for the same time $$t$$. The gap we are left with, divided by $$t^2$$, approaches the same $$\mathcal{L}_XY$$. With "Rotation, radial field" the loop closes exactly. §3.4 explains why the two views agree.

---

## 3] Vector fields

### 3.1] From the flow to the bracket

In [Manifold (4)]({% post_url 2026-03-06-Manifold(4)-VectorFields %}) we stated that $$\mathcal{L}_XY = [X, Y]$$. Let's see where the formula comes from, since each of its two terms has its own meaning.

Work in a chart and expand to first order in $$t$$. The flow moves the point by $$\Phi_t(p) = p + tX(p) + O(t^2)$$. Two things happen to first order.

*The arrow we read is different.* Downstream we find

$$
Y(\Phi_t(p)) = Y(p) + t\,DY(p)\,X(p) + O(t^2),
$$

where $$DY$$ is the matrix with entries $$\frac{\partial Y^j}{\partial x^i}$$ ($$j$$ is the row).

*The current deforms it on the way back.* The differential of the reversed flow is

$$
d\Phi_{-t} = I - t\,DX(p) + O(t^2).
$$

Multiplying the two and keeping the terms of order $$t$$,

$$
d\Phi_{-t}\big(Y(\Phi_t(p))\big) = Y(p) + t\,\big(DY\cdot X - DX\cdot Y\big)(p) + O(t^2).
$$

So

$$
\mathcal{L}_XY = \underbrace{DY\cdot X}_{\text{how } Y \text{ changes along } X}-\underbrace{DX\cdot Y}_{\text{how the current deforms arrows}}
= \sum_{i,j}\Big(X^i\frac{\partial Y^j}{\partial x^i} - Y^i\frac{\partial X^j}{\partial x^i}\Big)\frac{\partial}{\partial x^j} = [X, Y].
$$

In the boat story, the first term is what the observer on the bank sees while following us. The second term corrects for the turning and stretching of the boat. Neither term alone makes sense independently of the chart. Their difference does.

### 3.2] Example: shear on a torus

Take the torus with $$u$$ going around the long way and $$v$$ going around the tube, and let

$$
X = \sin v\,\frac{\partial}{\partial u},\qquad Y = \frac{\partial}{\partial v}.
$$

This is the first torus example in the demo with $$a = b = 1$$.

*By the definition.* Along $$X$$ the coordinate $$v$$ never changes, so the flow is $$\Phi_t(u, v) = (u + t\sin v,\ v)$$. Reversing it and differentiating,

$$
d\Phi_{-t} = \begin{pmatrix}1 & -t\cos v\\ 0 & 1\end{pmatrix},
\qquad
d\Phi_{-t}\begin{pmatrix}0\\1\end{pmatrix} = \begin{pmatrix}-t\cos v\\ 1\end{pmatrix}.
$$

Subtract $$Y = (0, 1)$$ and divide by $$t$$. The result is $$-\cos v\,\frac{\partial}{\partial u}$$.

*By the bracket.* $$Y$$ has constant components, so the first term is zero, and $$-Y(X^u)\frac{\partial}{\partial u} = -\cos v\,\frac{\partial}{\partial u}$$. The two agree.

Here the difference is exactly proportional to $$t$$, so in the demo the third and fourth numbers coincide for every $$t$$, not only for small ones. Notice also where the answer vanishes: at $$v = \pm\frac{\pi}{2}$$, the top and bottom circles of the torus. There the current is at its fastest, so nearby points on either side move at nearly the same speed, and an arrow pointing across is not tilted to first order.

### 3.3] Example: a constant field in a rotating current

On the plane take $$X = -y\,\frac{\partial}{\partial x} + x\,\frac{\partial}{\partial y}$$ and $$Y = \frac{\partial}{\partial x}$$. The flow $$\Phi_t$$ rotates by the angle $$t$$, and so $$d\Phi_{-t}$$ rotates by $$-t$$. The arrow $$Y$$ is $$(1, 0)$$ wherever we read it. After the trip back it is $$(\cos t, -\sin t)$$, and therefore

$$
\mathcal{L}_XY = \frac{d}{dt}\Big|_{t=0}(\cos t, -\sin t) = (0, -1) = -\frac{\partial}{\partial y}.
$$

An observer on the bank says $$Y$$ is constant. A passenger who turns with the current sees it turn the other way. The Lie derivative is the passenger's account.

If we replace $$Y$$ by the radial field $$x\,\frac{\partial}{\partial x} + y\,\frac{\partial}{\partial y}$$, the bracket gives

$$
\big(X(x) - Y(-y)\big)\frac{\partial}{\partial x} + \big(X(y) - Y(x)\big)\frac{\partial}{\partial y} = (-y + y)\frac{\partial}{\partial x} + (x - x)\frac{\partial}{\partial y} = 0.
$$

Rotating the plane doesn't alter the radial field, so the passenger sees no change.

### 3.4] The rules

For vector fields $$X, Y, Z$$ and a smooth function $$f$$:

- **Antisymmetry.** $$\mathcal{L}_XY = -\mathcal{L}_YX$$. In particular $$\mathcal{L}_XX = 0$$: a current is carried into itself.
- **Leibniz rule in $$Y$$.** $$\mathcal{L}_X(fY) = (Xf)\,Y + f\,\mathcal{L}_XY$$.
- **Not linear over functions in $$X$$.** $$\mathcal{L}_{fX}Y = f\,\mathcal{L}_XY - (Yf)\,X$$. The answer at $$p$$ depends on $$X$$ *near* $$p$$, because the flow does. This is what separates it from $$\nabla_XY$$, as we discussed in [Manifold (4)]({% post_url 2026-03-06-Manifold(4)-VectorFields %}), §3.4.
- **Jacobi identity.** $$\mathcal{L}_X[Y, Z] = [\mathcal{L}_XY, Z] + [Y, \mathcal{L}_XZ]$$. This looks like a formal rule to memorize, but it is simply a product rule for the bracket.

And the geometric statement behind the demo's zero examples: $$[X, Y] = 0$$ everywhere if and only if the two flows commute, wherever both are defined (Lee, Ch. 9). In general, with $$\Psi$$ the flow of $$Y$$, going around the loop leaves us at

$$
\Psi_{-t}\circ\Phi_{-t}\circ\Psi_t\circ\Phi_t(p) = p + t^2\,[X, Y]_p + O(t^3),
$$

which we met in [Manifold (4)]({% post_url 2026-03-06-Manifold(4)-VectorFields %}), §3.3. This is the second view of the demo. The first view differentiates once and divides by $$t$$, while this one compares two small steps, one along each field, and so divides by $$t^2$$.

---

## 4] Differential forms

### 4.1] The product rule does the work

Pullbacks respect products, so $$\mathcal{L}_X$$ satisfies a product rule for tensor and wedge products, and for feeding vectors into forms. Take a 1-form $$\alpha$$ and a vector field $$Y$$. The function $$\alpha(Y)$$ is their product in this sense, so

$$
X\big(\alpha(Y)\big) = (\mathcal{L}_X\alpha)(Y) + \alpha(\mathcal{L}_XY).
$$

We know two of these three terms already. Solving for the third,

$$
(\mathcal{L}_X\alpha)(Y) = X\big(\alpha(Y)\big) - \alpha([X, Y]).
$$

Put $$Y = \frac{\partial}{\partial x^j}$$, for which $$[X, \frac{\partial}{\partial x^j}] = -\sum_i\frac{\partial X^i}{\partial x^j}\frac{\partial}{\partial x^i}$$, and we get the components:

$$
(\mathcal{L}_X\alpha)_j = \sum_i\Big(X^i\frac{\partial\alpha_j}{\partial x^i} + \alpha_i\frac{\partial X^i}{\partial x^j}\Big).
$$

Compared with vector fields, the correction term now has a **plus** sign. That is reasonable. Vectors are carried back by $$d\Phi_{-t}$$, while covectors pull back through $$d\Phi_t$$.

There is one more rule, and it makes computations short. Pullbacks commute with the exterior derivative, so

$$
\mathcal{L}_X(d\omega) = d(\mathcal{L}_X\omega).
$$

**Example.** Take $$\alpha = x\,dy$$ and the rotation field $$X = -y\,\frac{\partial}{\partial x} + x\,\frac{\partial}{\partial y}$$. By the product rule,

$$
\mathcal{L}_X(x\,dy) = (Xx)\,dy + x\,d(Xy) = -y\,dy + x\,dx.
$$

We never needed the component formula.

### 4.2] Cartan's magic formula

Let $$\iota_X\omega$$ denote the form we get by feeding $$X$$ into the first slot of $$\omega$$, so that $$(\iota_X\omega)(v_2,\dots,v_k) = \omega(X, v_2,\dots,v_k)$$. It lowers the degree by one. The exterior derivative $$d$$ raises the degree by one. Going up and down in both orders brings us back to where we started, and the sum is the Lie derivative:

> **Theorem (Cartan).** For every differential form $$\omega$$,
>
> $$
> \mathcal{L}_X\omega = d(\iota_X\omega) + \iota_X(d\omega).
> $$

*Why it holds.* Both sides commute with $$d$$ (for the right side, use $$d^2 = 0$$). Both obey the same product rule, $$D(\omega\wedge\eta) = D\omega\wedge\eta + \omega\wedge D\eta$$: for the right side, the signs from $$d$$ and from $$\iota_X$$ cancel. On a function both sides give $$Xf$$, because $$\iota_Xf = 0$$ and $$\iota_X(df) = df(X)$$. In coordinates every form is built from functions and their differentials by wedging and adding, so the two sides agree on everything. $$\square$$

Let's check it on $$\alpha = x\,dy$$ with the rotation field. We have $$\iota_X\alpha = x\cdot x = x^2$$, so $$d(\iota_X\alpha) = 2x\,dx$$. And $$d\alpha = dx\wedge dy$$, so

$$
\iota_X(dx\wedge dy) = dx(X)\,dy - dy(X)\,dx = -y\,dy - x\,dx.
$$

The sum is $$x\,dx - y\,dy$$, as before.

What does the formula *say*? Think of $$\omega$$ as something we integrate over a small $$k$$-dimensional patch, and let the patch drift with $$X$$. The integral changes for two reasons. The boundary of the patch sweeps out new area, which is the $$d(\iota_X\omega)$$ term after applying [Stokes' theorem]({% post_url 2025-09-16-GeoMumble(2)-differential-forms %}). And the interior moves through a region where $$\omega$$ has some $$d\omega$$, which is the second term. Integrated over a patch $$S$$, this reads

$$
\frac{d}{dt}\Big|_{t=0}\int_{\Phi_t(S)}\omega = \int_S\mathcal{L}_X\omega = \int_{\partial S}\iota_X\omega + \int_S\iota_X\,d\omega.
$$

For $$k = 1$$ and $$S$$ an interval on the line, with $$\omega = f\,dx$$, the last integral is zero and we recover the Leibniz rule for moving endpoints: $$f(b)X(b) - f(a)X(a)$$.

### 4.3] Closed forms don't notice small deformations

If $$d\omega = 0$$, Cartan's formula leaves only one term:

$$
\mathcal{L}_X\omega = d(\iota_X\omega).
$$

The Lie derivative of a closed form is *exact*. So if $$S$$ has no boundary (a loop, a closed surface), $$\int_{\Phi_t(S)}\omega$$ doesn't change as $$S$$ drifts along any flow whatsoever. We saw this in [Dance of Space (2)]({% post_url 2025-09-16-GeoMumble(2)-differential-forms %}), §7.3, where winding numbers refused to change as long as the loop avoided the origin. Here is the reason in one line, and it is the mechanism that makes de Rham cohomology topological.

### 4.4] Volume forms and divergence

A volume form $$\mu$$ has the top degree, so $$d\mu = 0$$, and $$\mathcal{L}_X\mu = d(\iota_X\mu)$$ must be some function times $$\mu$$. That function is the divergence:

$$
\mathcal{L}_X\mu = (\operatorname{div}X)\,\mu.
$$

**Example: flowing over the tube of a torus.** Let the torus have radii $$R > r$$, so its area form is $$\mu = r(R + r\cos v)\,du\wedge dv$$. Take $$X = \frac{\partial}{\partial v}$$. Then $$\iota_X\mu = -r(R + r\cos v)\,du$$, and

$$
d(\iota_X\mu) = r^2\sin v\;dv\wedge du = -r^2\sin v\;du\wedge dv,
\qquad
\operatorname{div}\frac{\partial}{\partial v} = \frac{-r\sin v}{R + r\cos v}.
$$

On the upper half, flowing from the outer equator toward the hole, the divergence is negative: the circles around the torus get shorter, so area is squeezed. On the lower half the flow comes back out and the area expands again. A field with constant components can still have nonzero divergence, because the area form changes underneath it.

---

## 5] Metrics and general tensors

### 5.1] The pattern

We have now seen both kinds of index. An upper index (vectors) is corrected with a minus sign and a lower index (covectors) with a plus sign. The product rule says that a tensor with several indices gets one correction for each. For a tensor with one of each kind,

$$
(\mathcal{L}_XA)^i{}_j = \sum_k\Big(X^k\frac{\partial A^i{}_j}{\partial x^k} - A^k{}_j\frac{\partial X^i}{\partial x^k} + A^i{}_k\frac{\partial X^k}{\partial x^j}\Big).
$$

The first term is always the naive derivative along $$X$$, and the rest account for how the flow deforms the slots.

### 5.2] The metric: how a flow distorts lengths

For a Riemannian metric $$g$$ we get two plus signs:

$$
(\mathcal{L}_Xg)_{ij} = \sum_k\Big(X^k\frac{\partial g_{ij}}{\partial x^k} + g_{kj}\frac{\partial X^k}{\partial x^i} + g_{ik}\frac{\partial X^k}{\partial x^j}\Big) = \nabla_iX_j + \nabla_jX_i,
$$

where the last form uses the Levi-Civita connection. If we follow two nearby points as they drift, $$\mathcal{L}_Xg$$ tells us how fast the squared distance between them changes. In fluid and solid mechanics, half of it is called the rate of strain.

**Example: shear.** On the plane let $$X = y\,\frac{\partial}{\partial x}$$ and $$g = dx^2 + dy^2$$. Since $$\mathcal{L}_X(dx) = d(Xx) = dy$$ and $$\mathcal{L}_X(dy) = d(Xy) = 0$$, the product rule gives

$$
\mathcal{L}_Xg = 2\,dx\,dy.
$$

There is no $$dx^2$$ or $$dy^2$$ term, so horizontal and vertical segments keep their length to first order. Segments along the diagonal $$(1, 1)$$ get longer, and those along $$(1, -1)$$ get shorter. The divergence is zero as well, so shearing changes shape while preserving area.

**Example: the torus again.** The metric induced from $$\mathbb{R}^3$$ is $$g = (R + r\cos v)^2\,du^2 + r^2\,dv^2$$.

- For $$X = \frac{\partial}{\partial u}$$, nothing depends on $$u$$, so $$\mathcal{L}_Xg = 0$$. The torus is symmetric under rotation about its axis, and $$X$$ is a **Killing field**.
- For $$X = \frac{\partial}{\partial v}$$, we differentiate the coefficients: $$\mathcal{L}_Xg = -2r\sin v\,(R + r\cos v)\,du^2$$. Rolling around the tube changes the lengths of the circles around the hole, while lengths along the tube stay the same.

There's a nice check here. Half the trace of $$\mathcal{L}_Xg$$ with respect to $$g$$ should be the divergence, and indeed

$$
\frac12\cdot\frac{-2r\sin v\,(R + r\cos v)}{(R + r\cos v)^2} = \frac{-r\sin v}{R + r\cos v},
$$

which is what we found in §4.4. We have a longer discussion of Killing fields, including those of the sphere and the hyperbolic plane, in §5 of the [metric post]({% post_url 2026-02-24-Manifold(X)-metric %}).

### 5.3] A field of linear maps

A $$(1,1)$$ tensor $$A$$ is a linear map of $$T_pM$$ to itself at every point. Suppose $$A$$ is a constant matrix on $$\mathbb{R}^n$$ and $$X(x) = Bx$$ is a linear field. The first term in §5.1 vanishes, and what remains is

$$
\mathcal{L}_XA = AB - BA.
$$

So $$\mathcal{L}_XA = 0$$ exactly when the two matrices commute. We could have guessed this from the recipe: the flow is $$e^{tB}$$, it carries $$A$$ back as $$e^{-tB}Ae^{tB}$$, and differentiating at $$t = 0$$ gives $$AB - BA$$. The commutator of matrices, which we met in the [Lie algebra post]({% post_url 2026-02-23-Manifold(5)-Lie %}), is also a Lie derivative.

---

## 6] What it is good for

### 6.1] Symmetries give conserved quantities

If $$X$$ is a Killing field and $$\gamma$$ is a geodesic, then $$g(X, \dot\gamma)$$ is constant along $$\gamma$$. The proof takes one line. Since $$\nabla_{\dot\gamma}\dot\gamma = 0$$,

$$
\frac{d}{dt}g(X, \dot\gamma) = g(\nabla_{\dot\gamma}X, \dot\gamma) = \tfrac12(\mathcal{L}_Xg)(\dot\gamma, \dot\gamma) = 0.
$$

On our torus with $$X = \frac{\partial}{\partial u}$$, this says that $$(R + r\cos v)^2\,\dot u$$ is constant. A geodesic that starts near the outer equator, moving steeply enough, reaches the inner side, where the radius is small, and must turn faster around the axis there. A geodesic with too much of this "angular momentum" can't reach the inner side at all and is turned back. We learned this without solving the geodesic equation.

### 6.2] Hamiltonian mechanics in one line

Phase space carries a closed, nondegenerate 2-form $$\omega = \sum_i dq^i\wedge dp_i$$. The Hamiltonian field $$X_H$$ is defined by $$\iota_{X_H}\omega = dH$$. Then Cartan's formula gives

$$
\mathcal{L}_{X_H}\omega = d(\iota_{X_H}\omega) + \iota_{X_H}(d\omega) = d(dH) + 0 = 0.
$$

The flow preserves $$\omega$$, so it also preserves the volume form $$\omega\wedge\cdots\wedge\omega$$, and that is Liouville's theorem. Energy conservation is just as short: $$\mathcal{L}_{X_H}H = dH(X_H) = \omega(X_H, X_H) = 0$$. (We looked at the pendulum version in [Manifold (4)]({% post_url 2026-03-06-Manifold(4)-VectorFields %}), §4.3.)

### 6.3] Things that drift with a fluid

Let a fluid move with velocity $$X_t$$, which may change in time, and let $$T_t$$ be any tensor that also changes in time. The rate of change seen by a passenger is

$$
\frac{d}{dt}\big(\Phi_t^*T_t\big) = \Phi_t^*\Big(\frac{\partial T_t}{\partial t} + \mathcal{L}_{X_t}T_t\Big).
$$

So "$$T$$ is carried along by the fluid" always means $$\frac{\partial T}{\partial t} + \mathcal{L}_XT = 0$$. What differs from one case to another is the type of $$T$$:

- $$T$$ is a function, such as the temperature when heat doesn't diffuse. We get $$\frac{\partial f}{\partial t} + Xf = 0$$.
- $$T = \rho\,\mu$$ is a mass or probability density. We get the continuity equation $$\frac{\partial\rho}{\partial t} + \operatorname{div}(\rho X) = 0$$, the same one that underlies probability flows in [Manifold (4)]({% post_url 2026-03-06-Manifold(4)-VectorFields %}), §4.2.
- $$T$$ is the vorticity 2-form of an ideal fluid (constant density, no viscosity). The equation says vortex lines are carried by the flow, which is Helmholtz's theorem.

I find this quite satisfying: three equations that usually sit in different chapters are the same equation applied to a function, a top form and a 2-form.

### 6.4] Steering

If a car can only move along two fields $$X$$ and $$Y$$, it can still make progress in the direction $$[X, Y]$$ by alternating between them. Since $$[X, Y] = \mathcal{L}_XY$$, the Lie derivative tells us which new directions the controls can reach. We worked out parallel parking this way in [Manifold (5)]({% post_url 2026-02-23-Manifold(5)-Lie %}), §2.5.

### 6.5] Ricci flow up to diffeomorphism

Two metrics that differ by a diffeomorphism describe the same geometry. The infinitesimal version of "differ by a diffeomorphism" is $$\mathcal{L}_Wg$$ for some vector field $$W$$. So adding $$\mathcal{L}_Wg$$ to the [Ricci flow]({% post_url 2026-03-14-GeoMumble(6)-ricci %}) moves the metric around without changing its shape, and DeTurck used that freedom to make the equation parabolic. The same term defines **Ricci solitons**, the metrics that satisfy

$$
\operatorname{Ric} + \tfrac12\mathcal{L}_Xg = \lambda g.
$$

Under Ricci flow, such a metric changes only by scaling and by sliding along itself.

### 6.6] Symmetries of neural dynamics

Suppose we model a neural population as a dynamical system $$\dot x = X(x)$$ on a latent space, and suppose there is some transformation we suspect doesn't matter, generated by a field $$S$$. For example, $$S$$ might rotate the plane that encodes the direction of a reach. If the dynamics treat all directions alike, then transforming the state and letting it evolve should give the same result as evolving first and transforming after. In other words the two flows commute, and that is

$$
\mathcal{L}_SX = [S, X] = 0.
$$

This gives us something we can measure. Given a fitted field $$X$$ and a candidate symmetry $$S$$, the size of $$\mathcal{L}_SX$$ at each point tells us where in state space the symmetry holds and where it breaks. We could also add it as a penalty while fitting a decoder, which would build in the symmetry softly instead of forcing it. For linear dynamics $$X = Ax$$ and $$S = Bx$$, it comes down to the matrix commutator $$AB - BA$$. (Take this as a suggestion rather than an established method. How well it works on noisy recordings would have to be tested.)

---

## 7] Practice problems

**P1** *(vector fields)*. On $$\mathbb{R}^2$$ compute $$\mathcal{L}_XY$$ for $$X = x\,\frac{\partial}{\partial x}$$ and $$Y = \frac{\partial}{\partial x}$$, first with the flow and then with the bracket.

{% details Answer %}
The flow is $$\Phi_t(x, y) = (e^tx, y)$$, so $$d\Phi_{-t}$$ multiplies the first component by $$e^{-t}$$. The carried arrow is $$(e^{-t}, 0)$$, whose derivative at $$0$$ is $$(-1, 0)$$. With the bracket: $$-Y(x)\frac{\partial}{\partial x} = -\frac{\partial}{\partial x}$$. The current stretches arrows as it moves forward, so it shrinks them on the way back.
{% enddetails %}

**P2** *(forms)*. Compute $$\mathcal{L}_X(dx\wedge dy)$$ for $$X = x\,\frac{\partial}{\partial x} + y\,\frac{\partial}{\partial y}$$ in two ways.

{% details Answer %}
Product rule: $$\mathcal{L}_X(dx) = d(Xx) = dx$$, and likewise for $$dy$$, so the answer is $$2\,dx\wedge dy$$. Cartan: $$\iota_X(dx\wedge dy) = x\,dy - y\,dx$$, and its exterior derivative is $$dx\wedge dy - dy\wedge dx = 2\,dx\wedge dy$$. The divergence is $$2$$.
{% enddetails %}

**P3** *(the angle form)*. On $$\mathbb{R}^2\setminus\{0\}$$ let $$\omega = \frac{x\,dy - y\,dx}{x^2 + y^2}$$ and let $$X$$ be the rotation field. Show that $$\mathcal{L}_X\omega = 0$$ without expanding any quotient.

{% details Answer %}
$$\omega$$ is closed, so $$\mathcal{L}_X\omega = d(\iota_X\omega)$$. With $$X = -y\,\frac{\partial}{\partial x} + x\,\frac{\partial}{\partial y}$$ we get $$\omega(X) = \frac{x\cdot x + y\cdot y}{x^2 + y^2} = 1$$, and $$d(1) = 0$$.
{% enddetails %}

**P4** *(metric)*. Find all $$c$$ for which $$X = y\,\frac{\partial}{\partial x} + c\,x\,\frac{\partial}{\partial y}$$ is a Killing field of the Euclidean plane.

{% details Answer %}
$$\mathcal{L}_X(dx) = dy$$ and $$\mathcal{L}_X(dy) = c\,dx$$, so $$\mathcal{L}_X(dx^2 + dy^2) = 2\,dx\,dy + 2c\,dx\,dy = 2(1 + c)\,dx\,dy$$. This vanishes only for $$c = -1$$, a rotation.
{% enddetails %}

**P5** *(symmetry)*. Let $$X = Ax$$ with $$A = \begin{pmatrix}\alpha & -\beta\\ \beta & \alpha\end{pmatrix}$$ be a spiral on the plane and let $$S$$ be the rotation field. Is $$S$$ a symmetry of these dynamics? What if we change the lower right entry to $$\alpha' \neq \alpha$$?

{% details Answer %}
$$S = Jx$$ with $$J = \begin{pmatrix}0 & -1\\ 1 & 0\end{pmatrix}$$, and $$A = \alpha I + \beta J$$ commutes with $$J$$. So $$\mathcal{L}_SX = 0$$ and rotation is a symmetry. With unequal diagonal entries, $$A$$ no longer commutes with $$J$$, because the decay rate now depends on the direction, and the symmetry is broken.
{% enddetails %}

---

## 8] Summary

| Object | $$\mathcal{L}_X$$ of it | Zero means |
|---|---|---|
| Function $$f$$ | $$Xf$$ | $$f$$ is conserved along $$X$$ |
| Vector field $$Y$$ | $$[X, Y] = DY\cdot X - DX\cdot Y$$ | the two flows commute |
| 1-form $$\alpha$$ | $$X^i\frac{\partial\alpha_j}{\partial x^i} + \alpha_i\frac{\partial X^i}{\partial x^j}$$ (summed over $$i$$) | $$\alpha$$ is preserved by the flow |
| Differential form $$\omega$$ | $$d(\iota_X\omega) + \iota_X(d\omega)$$ | $$\int_S\omega$$ is unchanged as $$S$$ drifts |
| Volume form $$\mu$$ | $$(\operatorname{div}X)\,\mu$$ | the flow preserves volume |
| Metric $$g$$ | $$\nabla_iX_j + \nabla_jX_i$$ | the flow is by isometries |

Every row is the same instruction: ride the current, read the object there, carry it back, and compare. The formulas differ only because vectors, covectors and their products are carried in different ways.

---

## References

- J. M. Lee, *Introduction to Smooth Manifolds*, 2nd ed. Ch. 9 (flows, Lie derivatives of vector fields, commuting flows), Ch. 12 (Lie derivatives of tensor fields), Ch. 14 (Cartan's magic formula), Ch. 22 (symplectic manifolds, Hamiltonian vector fields).
- J. M. Lee, *Introduction to Riemannian Manifolds*, 2nd ed. Killing vector fields.
- V. I. Arnold, *Mathematical Methods of Classical Mechanics*. Hamiltonian flows and Liouville's theorem.
- V. I. Arnold and B. A. Khesin, *Topological Methods in Hydrodynamics*. Ideal fluids and the transport of vorticity.
- B. Chow and D. Knopf, *The Ricci Flow: An Introduction*. DeTurck's trick and Ricci solitons.
- M. P. do Carmo, *Differential Geometry of Curves and Surfaces*. Geodesics on surfaces of revolution and Clairaut's relation.

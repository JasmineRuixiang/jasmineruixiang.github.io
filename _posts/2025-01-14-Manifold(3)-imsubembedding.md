---
layout: post
title: "Manifold and Riemannian Geometry (3): Immersion, Submersion and Embedding"
date: 2026-01-14 20:22:25
description: Explore relations of maps between manifolds
series: Manifold and Riemannian Geometry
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

This is episode 3 on the smooth manifold series. Today we will be diving into the properties of maps between manifolds. I will first summarize how to understand and compute the differential of a smooth map between manifolds, both abstractly and concretely, culminating in the matrix-valued example  
$$
F(A) = A^\top A.
$$

Once we have the differential, the rest of the post is about one number: its **rank**. In [part (2)]({% post_url 2025-09-17-Manifold(2)-tangent-cotangent %}) we built the tangent space $$T_pM$$, and $$dF_p: T_pM \to T_{F(p)}N$$ is a linear map between two such spaces. Linear algebra tells us that the most important thing about a linear map is its rank, and it turns out the same is true for smooth maps, at least locally. When $$dF_p$$ is invertible, $$F$$ is locally invertible (the inverse function theorem, §5). When $$dF_p$$ is injective, $$F$$ locally looks like the inclusion of a flat sheet into a bigger space (an **immersion**, §4 and §6). When $$dF_p$$ is surjective, $$F$$ locally looks like a projection (a **submersion**, §6). Asking for the injective kind of map to also behave well globally gives **embeddings** (§7), and the images of embeddings, or the level sets of submersions, are the **submanifolds** (§8). The example $$F(A) = A^\top A$$ will keep coming back, and by the end it will hand us the orthogonal group $$O(n)$$ as a manifold, together with its tangent space at the identity.

---

## 1] Differential: canonical definition 
### 1.1 Differential of a Smooth Map (Intrinsic Definition)

Let
$$
F : M \to N
$$
be a smooth map between smooth manifolds.

For any point $$p \in M$$, the **differential** is a linear map which is a __pushforward of derivations__. 
$$
dF_p : T_p M \longrightarrow T_{F(p)} N.
$$

### Derivation-based definition
If $$v \in T_p M$$ is a tangent vector viewed as a derivation, then
$$
(dF_p v)(g) := v(g \circ F),
\qquad g \in C^\infty(N).
$$

This definition is **coordinate-free**.

It might appear at first both unnecessarily abstract and underestimated as to its computation. We might claim that it is essentially just a Jacobian matrix in local coordinates. However, the essence of this concept resides on its definition to be conceptually a coordinate-independent linear map between tangent spaces.

---

### 1.2 Coordinate Representation and the Jacobian

To compute $$dF_p$$ in practice:

1. Choose a chart $$(U,\varphi)$$ on $$M$$ with $$p \in U$$
2. Choose a chart $$(V,\psi)$$ on $$N$$ with $$F(p) \in V$$

Define the coordinate expression:
$$
\tilde F = \psi \circ F \circ \varphi^{-1}
:
\mathbb{R}^m \to \mathbb{R}^n.
$$

Then:
$$
\boxed{
dF_p \;\text{is represented by}\; D\tilde F(\varphi(p))
}
$$

That is, **the Jacobian matrix is the coordinate representation of the differential**.

> The Jacobian depends on coordinates; the linear map $$dF_p$$ does not.

---

### 1.3 Why this is not “just” the Jacobian

The Jacobian depends on coordinates;  
$$dF_p$$ does not.

More precisely:

- $$dF_p$$ is a **geometric linear map**
- The Jacobian is a **matrix representation** of that map in chosen bases:
  $$
  \frac{\partial \bigl(\psi^1 \circ F,\;\dots,\;\psi^n \circ F\bigr)}
      {\partial \bigl(x^1,\;\dots,\;x^m\bigr)}
  $$

If you change charts, the matrix changes by:

$$
\boxed{
J_{\text{new}} = D\psi\,\cdot\, J_{\text{old}} \,\cdot\, (D\varphi^{-1})
}
$$

but the underlying linear map $$dF_p$$ stays the same.

---

## 2] Differential: alternative interpretation
### 2.1 Curve-based definition

This is also coordinate-free:

If  
$$
\gamma : (-\varepsilon,\varepsilon) \to M
$$
is a smooth curve with
$$
\gamma(0) = p
\quad \text{and} \quad
\gamma'(0) = v \in T_p M,
$$
then
$$
\boxed{
dF_p(v) = (F \circ \gamma)'(0) \in T_{F(p)} N.
}
$$

No coordinates anywhere. This viewpoint is often the most intuitive and is fully equivalent to the derivation definition.

---

### 2.2 Curves in local coordinates

Choose charts:

- $$(U,\varphi)$$ on $$M$$ with $$p \in U$$
- $$(V,\psi)$$ on $$N$$ with $$F(p) \in V$$

Define the coordinate representation:
$$
\tilde F := \psi \circ F \circ \varphi^{-1}
:
\mathbb{R}^m \to \mathbb{R}^n.
$$

Now define the coordinate curve:
$$
\tilde\gamma := \varphi \circ \gamma
:
(-\varepsilon,\varepsilon) \to \mathbb{R}^m.
$$

Consequently, in coordinates the statement is the following:

$$
\boxed{
D\tilde F(\varphi(p)) \cdot \tilde\gamma'(0) = 
D(\psi \circ F \circ \varphi^{-1})(\varphi(p))
\cdot
(\varphi \circ \gamma)'(0).
} 
$$

In the coordinate formula,
$$
\gamma'(0)
\quad \text{really means} \quad
\tilde\gamma'(0) =
(\varphi \circ \gamma)'(0).
$$

Here's a diagram that makes everything explicit

$$
\begin{array}{ccc}
T_p M & \xrightarrow{dF_p} & T_{F(p)} N \\
\downarrow d\varphi_p & & \uparrow d\psi^{-1}_{\psi(F(p))} \\
\mathbb{R}^m & \xrightarrow{D\tilde F(\varphi(p))} & \mathbb{R}^n
\end{array}
$$

Thus:

- $$\gamma'(0)$$ lives in $$T_p M$$
- $$(\varphi \circ \gamma)'(0) = d\varphi_p(\gamma'(0)) \in \mathbb{R}^m$$
- $$D\tilde F(\varphi(p))$$ acts on that coordinate vector

---

### 2.3 Sidenote: Graph Differential

The **graph** of $$F$$ is
$$
\Gamma_F = \{ (p, F(p)) \mid p \in M \} \subset M \times N.
$$

Define the graph map:
$$
\Phi : M \to M \times N,
\quad
\Phi(p) = (p, F(p)).
$$

Its differential is:
$$
\boxed{
d\Phi_p(v) = (v, dF_p(v)).
}
$$

This is what is often called the **graph differential**.

---

## 3] Special Case: Maps Between Vector Spaces

### 3.1 A great simplification

If $$M = \mathbb{R}^m$$, $$N = \mathbb{R}^n$$, then:
$$
T_p M \cong \mathbb{R}^m,
\quad
T_{F(p)} N \cong \mathbb{R}^n.
$$

In this case:
- $$dF_p$$ is a linear map $$\mathbb{R}^m \to \mathbb{R}^n$$
- Its matrix is exactly the **Jacobian matrix**
- $$dF_p(H)$$ coincides with the **Fréchet / directional derivative**

---

### 3.2 Worked Example: $$F(A) = A^\top A$$

Let
$$
F : \mathbb{R}^{n \times n} \to \mathbb{R}^{n \times n},
\quad
F(A) = A^\top A.
$$

Since $$\mathbb{R}^{n \times n}$$ is a vector space,
$$
T_A(\mathbb{R}^{n \times n}) \cong \mathbb{R}^{n \times n}.
$$

#### 3.2.1 Direct computation
There are several ways to compute the differential. The most straight-forward method is to do the following (as you might imagine):

For $$ H \in T_A(\mathbb{R}^{n \times n}) $$,
$$
dF_A(H) =
\left.\frac{d}{dt}\right|_{0} (A+tH)^\top(A+tH).
$$

Expanding:
$$
(A+tH)^\top(A+tH) =
A^\top A + t(H^\top A + A^\top H) + t^2 H^\top H.
$$

Thus:
$$
\boxed{
dF_A(H) = H^\top A + A^\top H.
}
$$


#### 3.2.2 Curve-based computation

Let $$ A(t) $$ be a smooth curve with:
$$
A(0)=A,
\quad
A'(0)=H.
$$

Then:
$$
dF_A(H) =
\left.\frac{d}{dt}\right|_{0} A(t)^\top A(t) =
H^\top A + A^\top H.
$$

This makes it clear that the definition of $$dF_A(H)$$ is __coordinate-free__.

Sidenote: if we restrict $$A$$ to symmetric or SPD matrices, what will we see? Or what if we connect this to Riemannian geometry on $$GL(n)$$ or $$SPD(n)$$? We'll come back to this later when we discuss Lie group and Lie algebra.

---

## 4] Back to classical regular surfaces (parametrizations, immersions)

### The Question in do Carmo DiffGeom

In do Carmo’s definition of a **regular surface** in $$\mathbb{R}^3$$, a coordinate map $$X : U \subset \mathbb{R}^2 \to \mathbb{R}^3$$ is required to satisfy two conditions:

1. $$X$$ is a **differentiable homeomorphism** onto its image.
2. The differential $$dX_p$$ is **injective** at every point $$p \in U$$.

Since $$X$$ maps from $$\mathbb{R}^2$$ to $$\mathbb{R}^3$$, its differential can never be surjective, so injectivity (rank 2) is the meaningful requirement.

A natural question arises:

> If $$X$$ is already a differentiable homeomorphism, isn’t its differential automatically injective?

The answer is **no**.

Well, to make it explicit, let's figure out first what a differentiable homeomorphism actually gives us: If $$X : U \to \mathbb{R}^3$$ is a differentiable homeomorphism onto its image, then:

* $$X$$ is **continuous and injective**
* $$X^{-1}$$ is **continuous** (but *not* necessarily differentiable)
* Topologically, $$X(U)$$ looks like a 2‑dimensional surface

This is a **topological** statement plus differentiability of $$X$$. It controls *points*, but says nothing about what happens to *directions*. Crucially, differentiability of the inverse is *not* assumed.

Fine, but then why injectivity of the differential is not automatically assured? Notice that the differential

$$
dX_p : \mathbb{R}^2 \to \mathbb{R}^3
$$

being injective means it has **rank 2** meaning no tangent direction is collapsed. A map can be:

* injective,
* continuous with continuous inverse,
* differentiable,

and *still* have rank drop somewhere. Let me give a concrete example:

Consider
$$
X(u,v) = (u^3, v, 0).
$$

Properties of this map:

* It is **injective**
* It is a **homeomorphism onto its image**
* It is differentiable everywhere

However, its differential is
$$
dX_{(u,v)} =
\begin{pmatrix}
3u^2 & 0 \\
0 & 1 \\
0 & 0
\end{pmatrix}
$$

At $$u = 0$$, this matrix has **rank 1**, not 2. One tangent direction is squashed. Therefore, this map is **not an immersion**, and it does **not** define a regular surface in do Carmo’s sense.

---

However, you might observe here a seemingly apparent paradox: “But the image is **Just** a plane!”

Well, the image of
$$
X(u,v) = (u^3, v, 0)
$$
is
$$
\{(x,y,0) : x,y \in \mathbb{R}\},
$$
which is the entire $$xy$$-plane indeed. As a **subset** of $$\mathbb{R}^3$$, this plane is perfectly flat, so one might expect its tangent plane at every point to be the whole plane. So then why does the tangent collapse under this map?

---

The key point here is that here are **two distinct notions** at play:

1. The tangent plane of a **subset** of $$\mathbb{R}^3$$
2. The tangent plane **defined by a parametrization**

In do Carmo’s approach, tangent planes are defined *via parametrizations*. The tangent plane at a point is
$$
T_pS = \operatorname{span}\{X_u(p), X_v(p)\}.
$$

For the map above:
$$
X_u = (3u^2, 0, 0), \quad X_v = (0,1,0).
$$

At $$u=0$$:
$$
X_u(0,v) = (0,0,0), \quad X_v(0,v) = (0,1,0),
$$
so the span is **1‑dimensional**.

This means:

> The parametrization fails to distinguish two independent directions in the parameter domain.

Geometrically, the $$u$$-direction has been crushed.

---

But does the plane still have a 2D tangent plane?

Yes, but **not via this parametrization**.

If instead we parametrize the same plane by
$$
Y(s,t) = (s,t,0),
$$
then
$$
dY =
\begin{pmatrix}
1 & 0 \\
0 & 1 \\
0 & 0
\end{pmatrix},
$$
which has rank 2 everywhere.

So the *same subset* becomes a **regular surface** under a different map.

---
Finally, what does this meana conceptually? The key lesson is:

> **Regularity is not a property of the subset alone; it is a property of the subset together with its smooth structure.**

Different parametrizations can induce:

* a **good** smooth structure (immersion)
* or a **bad** one (rank collapse)

This is why do Carmo requires that **there exists** a local parametrization with injective differential.

---

In other words, if you ask “Does that mean there might exist other maps which make the plane a regular surface?”, then the answer is Yes, absolutely. The plane *is* a regular surface because such maps exist.

Behind that is another question: “Does immersion entirely depend on which maps we pick?” Yes!

* **Immersion is a property of the map**, not of the set.
* A **regular surface** is a set for which *good immersions exist everywhere*.

In this seense, do Carmo does separate the conditions, being deliberately modular:

1. **Homeomorphism** → good topology (no self‑intersections)
2. **Injective differential** → good differential geometry

whether neither condition implies the other.

Finally, some of key points:

* The same subset of $$\mathbb{R}^3$$ can support **many different smooth structures**
* Differential geometry only works once a smooth structure is fixed
* Parametrizations are how do Carmo *builds* that structure

This is why modern texts often say:

> “A surface is a 2‑dimensional smooth manifold embedded in $$\mathbb{R}^3$$.”

Do Carmo reaches this notion **from parametrizations upward**, rather than assuming it at the start.

---


> **Topology sees points.**
> **Differential geometry sees directions.**

A homeomorphism controls points.
Injectivity of the differential controls directions.

You need **both** to get a regular surface.

The cubic example leaves us with a question. If a homeomorphism can still crush a direction, what does a *non-degenerate* differential buy us? The answer is the inverse function theorem, and it is the engine behind everything else in this post.

---

## 5] Association with inverse function theorem

### 5.1 The theorem

> **Inverse function theorem.** Let $$F: M \to N$$ be a smooth map between manifolds of the same dimension $$n$$, and suppose $$dF_p: T_pM \to T_{F(p)}N$$ is invertible. Then there are open sets $$U \ni p$$ and $$V \ni F(p)$$ such that $$F|_U: U \to V$$ is a diffeomorphism (Lee, Ch. 4).

The manifold version costs nothing once we have the Euclidean one. Pick charts $$(U, \varphi)$$ around $$p$$ and $$(V, \psi)$$ around $$F(p)$$. By §1.2 the Jacobian $$D\tilde F(\varphi(p))$$ of $$\tilde F = \psi\circ F\circ\varphi^{-1}$$ represents $$dF_p$$, and since $$d\varphi_p$$ and $$d\psi_{F(p)}$$ are isomorphisms (part (2), §7), $$D\tilde F(\varphi(p))$$ is an invertible $$n \times n$$ matrix. The inverse function theorem in $$\mathbb{R}^n$$ makes $$\tilde F$$ a diffeomorphism near $$\varphi(p)$$, and then $$F = \psi^{-1}\circ\tilde F\circ\varphi$$ is a composition of three diffeomorphisms near $$p$$.

Why should the Euclidean theorem be true? Near $$p$$ we have $$F(p + h) \approx F(p) + A h$$ with $$A = DF(p)$$ invertible. To solve $$F(x) = y$$ for $$y$$ near $$F(p)$$, we can iterate $$x \mapsto x + A^{-1}\big(y - F(x)\big)$$. If $$F$$ were exactly linear, this would land on the answer in one step. Since $$F$$ is only approximately linear near $$p$$, the iteration is a contraction on a small ball, and the contraction mapping principle hands us a unique solution. So the theorem says: **if the linearization is invertible, the small nonlinear corrections are too weak to spoil invertibility.**

Two words in the statement carry a lot of weight. "Open sets" means the conclusion is purely local, and "diffeomorphism" means that the inverse is smooth as well, which is exactly the thing a mere homeomorphism like $$(u, v) \mapsto (u^3, v, 0)$$ fails to give.

### 5.2 Examples

**Polar coordinates.** Let $$P(r, \theta) = (r\cos\theta, r\sin\theta)$$ on $$\{r > 0\}$$. Its Jacobian is

$$
DP = \begin{pmatrix} \cos\theta & -r\sin\theta \\ \sin\theta & r\cos\theta \end{pmatrix}, \qquad \det DP = r\cos^2\theta + r\sin^2\theta = r > 0.
$$

So $$P$$ is a local diffeomorphism at every point. But $$P$$ is not injective, since $$P(r, \theta + 2\pi) = P(r, \theta)$$. The inverse function theorem gives a smooth local inverse near each point (the familiar $$r = \sqrt{x^2 + y^2}$$, $$\theta = \arctan(y/x)$$ plus a branch choice), and no global one. "Locally invertible everywhere" does not mean "invertible". At $$r = 0$$ the determinant vanishes, and indeed the whole line $$\{0\} \times \mathbb{R}$$ gets squashed to the origin.

**The complex exponential.** As a map of $$\mathbb{R}^2$$, $$E(x, y) = (e^x\cos y, e^x\sin y)$$ (that is, $$z \mapsto e^z$$) has $$\det DE = e^{2x} > 0$$ everywhere, so it is a local diffeomorphism at every point of the plane. It is periodic in $$y$$, so it is very far from injective. The same lesson as polar coordinates, now with no bad points at all.

**The cube, again.** $$f(x) = x^3$$ on $$\mathbb{R}$$ is a smooth bijection with continuous inverse $$x^{1/3}$$. But $$f'(0) = 0$$, and the inverse has infinite slope at $$0$$, so $$f$$ is not a diffeomorphism. This is the one-dimensional shadow of do Carmo's $$(u^3, v, 0)$$ from §4. The theorem only runs in one direction: an invertible differential gives a smooth local inverse, and a smooth bijection does not give an invertible differential.

**Our matrix map.** Take $$F(A) = A^\top A$$ from §3.2 at $$A = I$$. There $$dF_I(H) = H^\top + H$$. This kills every skew-symmetric $$H$$, so $$dF_I$$ is not injective and the inverse function theorem says nothing. And indeed $$F$$ is very far from locally invertible near $$I$$: every orthogonal matrix $$Q$$ has $$F(Q) = Q^\top Q = I$$, so a whole $$\frac{n(n-1)}{2}$$-dimensional family is squashed to a single point. The image of $$dF_I$$ is not all of $$\mathbb{R}^{n\times n}$$ either. It is exactly the symmetric matrices, since every symmetric $$S$$ equals $$dF_I(S/2)$$. Keep both facts in mind: the kernel (skew-symmetric matrices) will become the tangent space of $$O(n)$$, and the image (symmetric matrices) tells us which target space to use. Both pay off in §8.2.

### 5.3 The rank theorem

The inverse function theorem handles the case where $$dF_p$$ is an isomorphism. The general statement is about rank.

> **Constant rank theorem.** Let $$F: M^m \to N^n$$ be smooth, and suppose $$\operatorname{rank} dF_q = r$$ for all $$q$$ in a neighbourhood of $$p$$. Then there are charts $$(U, \varphi)$$ centered at $$p$$ and $$(V, \psi)$$ centered at $$F(p)$$ in which
> $$
> \psi\circ F\circ\varphi^{-1}(x^1, \dots, x^m) = (x^1, \dots, x^r, 0, \dots, 0).
> $$

(Lee, Ch. 4.) In other words, a map of constant rank $$r$$ looks, in good coordinates, exactly like its own linear part: keep $$r$$ coordinates, kill the rest. The proof is two applications of the inverse function theorem, one in the source and one in the target. We'll see the two extreme cases worked out in §6.3.

Why the hypothesis "constant near $$p$$" and not just "rank $$r$$ at $$p$$"? Because rank can jump *up* as we move away from $$p$$. If some $$r \times r$$ minor of the Jacobian is nonzero at $$p$$, it stays nonzero nearby by continuity, so the rank near $$p$$ is at least the rank at $$p$$, and it may well be bigger. The map $$f(x) = x^2$$ on $$\mathbb{R}$$ has rank $$0$$ at the origin and rank $$1$$ everywhere else. No choice of coordinates turns it into the constant map (rank $$0$$) or into the identity (rank $$1$$) near $$0$$: it folds the line in half, and that fold is a feature no chart can remove.

The same continuity argument has a happy consequence. If the rank at $$p$$ is already as large as it can be, namely $$\min(m, n)$$, it cannot jump up, so it is constant near $$p$$ for free. Injective differentials and surjective differentials are both of this kind. These are the immersions and submersions, and they are the subject of the next section.

---

## 6] Immersion, submersion

### 6.1 Definitions and first examples

> **Definition.** Let $$F: M^m \to N^n$$ be smooth. $$F$$ is an **immersion** if $$dF_p$$ is injective for every $$p \in M$$ (so $$\operatorname{rank} dF_p = m$$, which forces $$m \le n$$). $$F$$ is a **submersion** if $$dF_p$$ is surjective for every $$p$$ (so $$\operatorname{rank} dF_p = n$$, and $$m \ge n$$).

A map that is both is a local diffeomorphism, by §5.1. I like to remember the two by what they refuse to do. An immersion never collapses a direction: distinct velocities in $$M$$ stay distinct in $$N$$. A submersion never misses a direction: every velocity in $$N$$ is achieved by some velocity in $$M$$.

**Immersions.**

- A curve $$\gamma: \mathbb{R} \to \mathbb{R}^2$$ is an immersion exactly when $$\gamma'(t) \neq 0$$ for all $$t$$, since a linear map out of $$\mathbb{R}$$ is injective iff it sends $$1$$ to something nonzero. So $$t \mapsto (\cos t, \sin t)$$ is an immersion of $$\mathbb{R}$$, even though it wraps around the circle infinitely many times. Immersions don't have to be injective.
- The cusp $$\gamma(t) = (t^2, t^3)$$ is injective and a homeomorphism onto its image, but $$\gamma'(0) = (0, 0)$$, so it is not an immersion. Its image has a sharp corner at the origin. The curve can afford to turn a corner precisely because it comes to a full stop there. This is the one-dimensional cousin of do Carmo's $$(u^3, v, 0)$$ in §4, and it is the reason the immersion condition is in the definition of a regular curve or surface.
- The inclusion $$S^n \hookrightarrow \mathbb{R}^{n+1}$$ is an immersion. So is the graph map $$x \mapsto (x, f(x))$$ of any smooth $$f: \mathbb{R}^m \to \mathbb{R}^k$$, because the Jacobian $$\begin{pmatrix} I_m \\ Df \end{pmatrix}$$ contains the identity block.

**Submersions.**

- The model is the projection $$\pi: \mathbb{R}^m \to \mathbb{R}^n$$, $$(x^1, \dots, x^m) \mapsto (x^1, \dots, x^n)$$. Similarly, the projection $$M \times N \to M$$ of a product, and the projection $$\pi: TM \to M$$ of the tangent bundle, which in the coordinates of [Manifold (4) §0.1]({% post_url 2026-03-06-Manifold(4)-VectorFields %}) is $$(x, v) \mapsto x$$.
- $$f(x) = \lvert x\rvert^2$$ on $$\mathbb{R}^n \setminus \{0\}$$. Its differential is $$df_x(v) = 2\,x\cdot v$$, which is a nonzero linear map $$\mathbb{R}^n \to \mathbb{R}$$ whenever $$x \neq 0$$, hence surjective. On all of $$\mathbb{R}^n$$ it fails to be a submersion at the origin only. The fibers $$f^{-1}(c)$$, $$c > 0$$, are the spheres of radius $$\sqrt c$$, which is not a coincidence (§8.2).
- A linear map $$K: \mathbb{R}^N \to \mathbb{R}^d$$ of rank $$d$$. This one is close to my heart. A linear brain-computer interface decoder maps a vector of $$N$$ firing rates to, say, a $$d = 2$$ dimensional cursor velocity. If $$K$$ has full rank it is a submersion, and each fiber $$K^{-1}(y)$$ is an affine copy of $$\ker K$$, an $$(N - d)$$-dimensional space of population activity patterns that all produce the same output. This is the "output-null space" that shows up in the motor-cortex literature (see the [learning and constraints post]({% post_url 2025-08-25-Research(2)-constraint-learning %})). Neural activity can wander along a fiber without moving the cursor at all.

The rest of this section looks at both kinds of maps in coordinates.

### 6.2 Immersions in coordinates: a nonzero minor

Here I want to emphasize one key fact that:

> immersion imply a nonzero determinant in coordinates

Why? Again, let's recall that immersion means the differential is injective
Let  
$$
\phi:M^m\to N^n,\qquad m\le n
$$
and let $$p\in M$$.  
Saying **$$\phi$$ is an immersion at $$p$$** means the differential
$$
d\phi_p:T_pM\to T_{\phi(p)}N
$$
is **injective**.

Equivalently (in linear algebra language):  
$$
\operatorname{rank}(d\phi_p)=m.
$$

Now, if write it in local coordinates → Jacobian matrix has rank $$m$$
Pick coordinate charts:

- on $$M$$: $$x=(x^1,\dots,x^m)$$ around $$p$$
- on $$N$$: $$y=(y^1,\dots,y^n)$$ around $$\phi(p)$$

Then locally $$\phi$$ looks like a smooth map between Euclidean spaces:
$$
y^a = \phi^a(x^1,\dots,x^m),\qquad a=1,\dots,n.
$$

Its differential in these coordinates is represented by the **Jacobian matrix**
$$
J(p)=\left(\frac{\partial \phi^a}{\partial x^i}(p)\right)
$$
which is an $$n\times m$$ matrix.

The immersion condition says:
$$
\operatorname{rank}(J(p))=m.
$$

So the columns of $$J(p)$$ are linearly independent.

Now we use a standard linear algebra fact:

> An $$n\times m$$ matrix has rank $$m$$ **iff** there exists an $$m\times m$$ submatrix (choose $$m$$ rows) whose determinant is nonzero.

Why?

- If **every** $$m\times m$$ minor determinant were zero, then **every** set of $$m$$ rows would be linearly dependent, so the rank would be $$<m$$.
- Since the rank is $$m$$, at least one choice of $$m$$ rows gives an invertible $$m\times m$$ matrix.

Concretely: there exist indices
$$
1\le a_1<\cdots<a_m\le n
$$
such that the matrix
$$
\left(\frac{\partial \phi^{a_\alpha}}{\partial x^i}(p)\right)_{\alpha,i}
$$
has
$$
\det\left(\frac{\partial \phi^{a_\alpha}}{\partial x^i}(p)\right)\neq 0.
$$

If we now **rename/reorder the target coordinates** so that those special indices become $$1,\dots,m$$, then we can assume:

$$
\det\left(\frac{\partial (\phi^1,\dots,\phi^m)}{\partial (x^1,\dots,x^m)}(p)\right)\neq 0.
$$

That’s exactly the statement: in coordinates (after renumbering if needed), an immersion gives a nonzero determinant of an $$m\times m$$ Jacobian block.

In one line summary: an immersion means $$\phi$$ “doesn’t collapse any tangent directions,” so locally you can find $$m$$ coordinate functions of $$\phi$$ that vary independently, and “vary independently” is exactly “Jacobian block has nonzero determinant.”

---
#### Side note: Connection to the Constant Rank Theorem / local normal form of an immersion?

Remember that Constant Rank Theorem (specialized to immersions) says:
Let $$\phi:M^m\to N^n$$ be smooth, and suppose $$\phi$$ is an **immersion at $$p$$**.  
That means
$$
\operatorname{rank}(d\phi_p)=m.
$$

Then the constant rank theorem says:

> There exist coordinate charts  
> $$
> (U,x)\ \text{around }p,\qquad (V,y)\ \text{around }\phi(p)
> $$
> such that in these coordinates the map becomes
> $$
> y\circ \phi\circ x^{-1}(u^1,\dots,u^m)
> \;=\;
> (u^1,\dots,u^m,0,\dots,0).
> $$

So locally, $$\phi$$ looks like the **standard inclusion**
$$
\mathbb{R}^m \hookrightarrow \mathbb{R}^n,\qquad u\mapsto (u,0).
$$

That is the precise geometric meaning of “immersion.”

In these special coordinates,
$$
\phi^1(u)=u^1,\;\dots,\;\phi^m(u)=u^m,\qquad 
\phi^{m+1}(u)=0,\dots,\phi^n(u)=0.
$$

So the Jacobian matrix is literally
$$
J=
\begin{pmatrix}
I_m\\
0
\end{pmatrix}
$$
(an $$n\times m$$ matrix).

Now look at the top $$m\times m$$ block:
$$
\frac{\partial(\phi^1,\dots,\phi^m)}{\partial(u^1,\dots,u^m)} = I_m,
$$
so
$$
\det(I_m)=1\neq 0.
$$

That’s exactly the coordinate statement.

How this matches the “minor is nonzero” argument? Before using the constant rank theorem, we only know:

- $$J(p)$$ has rank $$m$$
- therefore some $$m\times m$$ minor determinant is nonzero

Then the constant rank theorem tells us that we can actually **choose coordinates** so that the “good minor” becomes the *first* $$m$$ coordinates, and the map becomes $$(u,0)$$.

So:

- **Linear algebra fact:** full rank $$\Rightarrow$$ some minor $$\neq 0$$
- **Constant rank theorem:** we can change coordinates to make that minor the obvious identity matrix.

The geometric picture (why $$(u,0)$$ is the right normal form) is that an immersion means $$\phi$$ “injects tangent vectors,” so locally $$\phi(U)\subset N$$ is an $$m$$-dimensional “sheet” sitting inside an $$n$$-dimensional space. In good coordinates on $$N$$, that sheet looks like:

$$
\{(y^1,\dots,y^n): y^{m+1}=\cdots=y^n=0\},
$$

i.e. an embedded copy of $$\mathbb{R}^m$$.

So locally, $$\phi$$ is just a parametrization of that sheet.

### 6.3 Submersions in coordinates, and where the normal forms come from

Submersions work the same way with rows and columns swapped. If $$F: M^m \to N^n$$ is a submersion at $$p$$, its $$n \times m$$ Jacobian has rank $$n$$, so some choice of $$n$$ columns gives a nonzero $$n\times n$$ minor. After renumbering the source coordinates,

$$
\det\left(\frac{\partial (F^1, \dots, F^n)}{\partial (x^1, \dots, x^n)}(p)\right) \neq 0,
$$

and the constant rank theorem says that in suitable charts $$F(x^1, \dots, x^m) = (x^1, \dots, x^n)$$: locally, every submersion is a projection.

Both normal forms come straight out of the inverse function theorem, and the trick is pleasant enough that I want to show it. Work in coordinates, so $$F: \mathbb{R}^m \to \mathbb{R}^n$$ near $$p$$.

*Submersion.* With the good minor in the first $$n$$ columns, define $$G: \mathbb{R}^m \to \mathbb{R}^m$$ by padding $$F$$ with the leftover coordinates,

$$
G(x) = \big(F(x),\ x^{n+1}, \dots, x^m\big), \qquad DG(p) = \begin{pmatrix} A & B \\ 0 & I_{m-n} \end{pmatrix},
$$

where $$A$$ is the invertible $$n\times n$$ block. $$DG(p)$$ is block triangular with invertible diagonal blocks, so it is invertible, and $$G$$ is a local diffeomorphism by §5.1. Use $$y = G(x)$$ as new coordinates on the source. Then $$F\circ G^{-1}(y) = (y^1, \dots, y^n)$$, because the first $$n$$ components of $$G(x)$$ are $$F(x)$$ by construction.

*Immersion.* With the good minor in the first $$m$$ rows, define $$H: \mathbb{R}^m \times \mathbb{R}^{n-m} \to \mathbb{R}^n$$ by thickening $$F$$ in the missing directions,

$$
H(x, z) = F(x) + (0, z), \qquad DH(p, 0) = \begin{pmatrix} A & 0 \\ C & I_{n-m} \end{pmatrix}.
$$

Again block triangular and invertible, so $$H$$ is a local diffeomorphism of $$\mathbb{R}^n$$. Use $$H^{-1}$$ as new coordinates on the target. Since $$H(x, 0) = F(x)$$, we get $$H^{-1}\circ F(x) = (x, 0)$$, which is the normal form of the side note above.

Notice the asymmetry. For a submersion we change coordinates in the *source* (we add the missing coordinates to $$F$$). For an immersion we change coordinates in the *target* (we add the missing directions to the image). One immediate consequence of the submersion picture: a projection maps open sets to open sets, so **every submersion is an open map**, and its fibers $$F^{-1}(c)$$ look locally like the slices $$\{x^1 = c^1, \dots, x^n = c^n\}$$. We will turn that last observation into a theorem in §8.2.

---

## 7] Embedding

### 7.1 Definition and examples

An immersion is good at the level of directions, but as the circle example of §6.1 shows, it can still wrap around and hit the same point many times. To get a map whose image is an honest copy of $$M$$ we need to add conditions on points and on topology.

> **Definition.** A **smooth embedding** is an immersion $$F: M \to N$$ that is also a homeomorphism onto its image $$F(M) \subseteq N$$, where $$F(M)$$ carries the subspace topology.

So there are three requirements: an injective differential (directions), injectivity of $$F$$ (points), and continuity of $$F^{-1}: F(M) \to M$$ (nearby points of the image come from nearby points of $$M$$). The third one is the subtle one, and the best way to understand the definition is to watch each requirement fail on its own.

**Fails on directions: the cusp.** $$t \mapsto (t^2, t^3)$$ from §6.1 is injective and a homeomorphism onto its image, but not an immersion.

**Fails on points: the wrapped line.** $$t \mapsto (\cos t, \sin t)$$ from $$\mathbb{R}$$ is an immersion, but not injective.

**Fails on topology: the figure eight.** Let

$$
\beta(t) = (\sin 2t,\ \sin t), \qquad t \in (-\pi, \pi).
$$

As $$t$$ runs from $$-\pi$$ to $$0$$ we have $$\sin t < 0$$ and $$\beta$$ traces the lower lobe of an "8", passing through the origin at $$t = 0$$. From $$0$$ to $$\pi$$ it traces the upper lobe, and as $$t \to \pi$$ it creeps back toward the origin without reaching it. Let's check the three conditions.

- *Immersion.* $$\beta'(t) = (2\cos 2t, \cos t)$$. The second component vanishes only at $$t = \pm\pi/2$$, where the first is $$2\cos(\pm\pi) = -2 \neq 0$$. So $$\beta' \neq 0$$ everywhere.
- *Injective.* Suppose $$\beta(t) = \beta(s)$$. From $$\sin t = \sin s$$ with $$t, s \in (-\pi, \pi)$$, either $$s = t$$ or $$s = \pm\pi - t$$ (the sign matching the sign of $$t$$). In the second case $$\sin 2s = \sin(\pm 2\pi - 2t) = -\sin 2t$$, so $$\sin 2t = 0$$, and the only such $$t \in (-\pi, \pi)$$ with $$s = \pm\pi - t$$ also in $$(-\pi, \pi)$$ is $$t = \pm\pi/2 = s$$. So $$\beta$$ is injective. The origin is hit exactly once, at $$t = 0$$.
- *Not a homeomorphism onto its image.* The points $$\beta(\pi - 1/k)$$ converge to the origin $$= \beta(0)$$ in $$\mathbb{R}^2$$, but the parameters $$\pi - 1/k$$ converge to $$\pi$$, not to $$0$$. So $$\beta^{-1}$$ is not continuous at the origin.

The image is the full "8", a compact set, while the domain $$(-\pi, \pi)$$ is not compact, so they can't be homeomorphic in any case. The two ends of the parameter interval are glued, topologically, onto the middle.

**Fails on topology, dramatically: the irrational line on the torus.** Think of the torus as $$T^2 = S^1 \times S^1 \subset \mathbb{C}^2$$ and fix an irrational number $$\alpha$$. Define

$$
\gamma(t) = (e^{it},\ e^{i\alpha t}), \qquad t \in \mathbb{R}.
$$

It is an immersion, since $$\lvert\gamma'(t)\rvert = \sqrt{1 + \alpha^2} \neq 0$$. It is injective: $$\gamma(t) = \gamma(s)$$ means $$t - s = 2\pi k$$ and $$\alpha(t - s) = 2\pi l$$ for integers $$k, l$$, so if $$k \neq 0$$ then $$\alpha = l/k$$ is rational, a contradiction. Hence $$k = 0$$ and $$t = s$$. But the image is **dense** in the torus. Look at the times $$t = 2\pi k$$, where the first factor returns to $$1$$: the second factor is $$e^{2\pi i\alpha k}$$. The fractional parts of $$\alpha k$$ are all distinct (irrationality again), so for any $$N$$, two of the $$N + 1$$ numbers $$\{\alpha k\}$$, $$k = 0, \dots, N$$, lie within $$1/N$$ of each other. Their difference gives a $$k$$ with $$\{\alpha k\}$$ within $$1/N$$ of $$0$$ or $$1$$, and multiples of that $$k$$ step around the circle in steps smaller than $$1/N$$. So the line comes back to the circle $$\{1\} \times S^1$$ in a dense set of points, and by rotating, the same is true of every circle $$\{e^{i\phi}\} \times S^1$$. In particular there are times $$t_j \to \infty$$ with $$\gamma(t_j) \to \gamma(0)$$, so $$\gamma^{-1}$$ is not continuous and $$\gamma$$ is not an embedding. I find this example unsettling the first time around: a perfectly straight line, wound around a donut at an irrational slope, never closes up and comes arbitrarily close to every point of the donut.

**Embeddings that work.** The inclusion $$S^n \hookrightarrow \mathbb{R}^{n+1}$$. The graph map $$x \mapsto (x, f(x))$$, whose inverse on the image is the restriction of the projection $$(x, y) \mapsto x$$, hence continuous. And, by the next result, every injective immersion of a compact manifold.

> **Proposition.** If $$M$$ is compact, every injective immersion $$F: M \to N$$ is an embedding (Lee, Ch. 4).

*Proof.* We need $$F^{-1}: F(M) \to M$$ to be continuous, which is the same as $$F$$ sending closed sets of $$M$$ to closed sets of $$F(M)$$. A closed subset $$C$$ of the compact space $$M$$ is compact, its image $$F(C)$$ is compact, and a compact subset of the Hausdorff space $$N$$ is closed. $$\square$$

This explains the figure eight and the irrational line: both fail because the domain is not compact, and a non-compact end of the domain sneaks back toward points that are already in the image. If we instead parametrize the "8" by the compact circle, $$t \mapsto (\sin 2t, \sin t)$$ for $$t \in \mathbb{R}/2\pi\mathbb{Z}$$, we lose injectivity ($$t = 0$$ and $$t = \pi$$ both go to the origin). Either way, the "8" is not the image of any embedding: near the crossing point it looks like a "$$\times$$", and removing that point leaves four little arcs instead of the two that a point of a $$1$$-manifold would leave.

Is it restrictive to study manifolds sitting inside Euclidean space? Not at all, by the **Whitney embedding theorem**: every smooth $$n$$-manifold embeds in $$\mathbb{R}^{2n}$$ (Lee, Ch. 6 proves the easier $$\mathbb{R}^{2n+1}$$ version). So the abstract manifolds of [part (1)]({% post_url 2025-08-29-Manifold(1)-definition %}) are, up to diffeomorphism, no more general than submanifolds of some $$\mathbb{R}^K$$. We still prefer to work intrinsically, because the embedding is far from unique and none of the extra information it carries (where the manifold sits, how it bends in the ambient space) is part of the manifold itself.

There is a lesson here for neural data too. Population activity of head-direction cells, for example, traces out a ring in the $$N$$-dimensional space of firing rates, which is (approximately) an embedding of $$S^1$$ into $$\mathbb{R}^N$$. When we plot the first two or three principal components, we compose that embedding with a linear projection, and the composite can easily fail to be injective. Trajectories that cross in a PCA plot may well not cross in the full space, exactly as the "8" in the plane could be the shadow of an embedded loop in $$\mathbb{R}^3$$. This is the same remark made in [Manifold (4) §1.2]({% post_url 2026-03-06-Manifold(4)-VectorFields %}) about tangled-looking phase portraits.

### 7.2 A key difference between embedding and immersion

**“no self-intersections” is one of the key geometric consequences of being *embedded*** (as opposed to merely *immersed*). As stated above, if a manifold $$M$$ is **embedded** in $$\mathbb{R}^k$$, it sits inside $$\mathbb{R}^k$$ as a “nice subset,” like a surface you could physically draw without crossing itself. More formally, an **embedding**
$$
F: M \to \mathbb{R}^k
$$
means:

1. $$F$$ is a **smooth immersion** (its differential is injective everywhere), and  
2. $$F$$ is a **homeomorphism onto its image** $$F(M)$$ (with the subspace topology).

That second condition is exactly what rules out the classic “self-crossing” pathology. If the image “intersects itself” in the sense that two different points $$p\neq q\in M$$ map to the same point in $$\mathbb{R}^k$$, i.e.
$$
F(p)=F(q),
$$
then $$F$$ is **not injective**, so it can’t be an embedding.

So: **an embedded submanifold cannot cross itself as a set in $$\mathbb{R}^k$$**.

On the other hand, an **immersion** can look like a manifold with self-crossings in $$\mathbb{R}^k$$. An example will be the “figure-eight curve” in $$\mathbb{R}^2$$ can be parametrized smoothly with nonzero derivative everywhere, so it’s an immersion, but it’s **not embedded** because it fails injectivity / fails to be a homeomorphism onto its image.

In short, 
- **Embedded $$\Rightarrow$$** injective + “topologically correct” inclusion  
  $$\Rightarrow$$ **no self-intersections**.
- **Immersed $$\Rightarrow$$** locally nice but can globally overlap  
  $$\Rightarrow$$ **self-intersections possible**.

---

## 8] Submanifolds

So far we have talked about maps. Now turn the question around and ask about subsets: when is a subset $$S \subseteq M$$ a manifold in its own right, in a way that fits with the smooth structure of $$M$$? There are two answers, and they match the two kinds of good maps we just met.

### 8.1 Embedded submanifolds and slice charts

> **Definition.** A subset $$S \subseteq M$$ is an **embedded submanifold** if it is a topological manifold in the subspace topology and carries a smooth structure for which the inclusion $$S \hookrightarrow M$$ is a smooth embedding.

Equivalently, $$S$$ is the image of an embedding (give the image the structure transported from the domain). The definition is clean but hard to check directly. The working criterion is local, and it is the immersion normal form of §6 seen from the target side.

> **Slice chart theorem.** $$S \subseteq M^m$$ is an embedded $$k$$-dimensional submanifold if and only if every $$p \in S$$ lies in a chart $$(U, (x^1, \dots, x^m))$$ of $$M$$ in which
> $$
> S \cap U = \{q \in U : x^{k+1}(q) = \cdots = x^m(q) = 0\}.
> $$

(Lee, Ch. 5.) In such a chart, $$S$$ is a flat $$k$$-dimensional plane, and $$(x^1, \dots, x^k)$$ restricted to $$S$$ is a chart for $$S$$. So an embedded submanifold is a subset that can be locally straightened by a change of coordinates of the big manifold.

*Graphs.* Let $$f: \mathbb{R}^m \to \mathbb{R}^k$$ be smooth and $$\Gamma = \{(x, f(x))\} \subset \mathbb{R}^{m+k}$$. The map $$(x, y) \mapsto (x, y - f(x))$$ is a diffeomorphism of $$\mathbb{R}^{m+k}$$ (its inverse is $$(x, w) \mapsto (x, w + f(x))$$), and it sends $$\Gamma$$ to $$\{w = 0\}$$. One global slice chart, so $$\Gamma$$ is an embedded $$m$$-dimensional submanifold.

*The sphere.* The upper hemisphere $$\{x^{n+1} > 0\}$$ of $$S^n$$ is the graph of $$x^{n+1} = \sqrt{1 - \lvert x \rvert^2}$$ over the open unit ball, and similarly for the other $$2n + 1$$ hemispheres. These graph charts give slice charts, so $$S^n$$ is an embedded submanifold of $$\mathbb{R}^{n+1}$$. This works, but it is clumsy. The next theorem does it in one line.

### 8.2 Regular level sets

Most submanifolds we meet in practice are defined by equations: $$\lvert x \rvert^2 = 1$$, $$A^\top A = I$$, $$\det A = 1$$. The question is when the solution set of an equation is a manifold, and the submersion normal form of §6.3 answers it.

> **Regular level set theorem.** Let $$F: M^m \to N^n$$ be smooth and $$c \in N$$. Suppose $$dF_p$$ is surjective at every $$p \in F^{-1}(c)$$ (we say $$c$$ is a **regular value**). Then $$S = F^{-1}(c)$$ is an embedded submanifold of $$M$$ of dimension $$m - n$$, and
> $$
> T_pS = \ker dF_p.
> $$

*Proof sketch.* Surjectivity of $$dF_p$$ is an open condition (§5.3), so $$F$$ is a submersion on a neighbourhood of each $$p \in S$$. By §6.3 there are charts centered at $$p$$ and at $$c$$ in which $$F(x^1, \dots, x^m) = (x^1, \dots, x^n)$$. In these coordinates $$c$$ is the origin, and $$S$$ is $$\{x^1 = \cdots = x^n = 0\}$$, which is a slice chart (with the coordinates listed in a different order). For the tangent space, take any curve $$\gamma$$ in $$S$$ through $$p$$. Then $$F\circ\gamma \equiv c$$, and differentiating gives $$dF_p(\gamma'(0)) = 0$$, so $$T_pS \subseteq \ker dF_p$$. Both sides have dimension $$m - n$$ (rank-nullity for the left, and the dimension of $$S$$ for the right), so they are equal. $$\square$$

The formula $$T_pS = \ker dF_p$$ is worth pausing on. It says: the directions in which we can move while staying on the level set are exactly the directions in which $$F$$ does not change to first order. It is the abstract version of "differentiate the constraint", the very thing we did by hand for the circle and the sphere in [part (2) §0]({% post_url 2025-09-17-Manifold(2)-tangent-cotangent %}).

**Example 1: spheres.** $$f(x) = \lvert x \rvert^2$$ on $$\mathbb{R}^{n+1}$$ has $$df_x(v) = 2\,x\cdot v$$, surjective for $$x \neq 0$$, so every $$c > 0$$ is a regular value. Hence $$S^n = f^{-1}(1)$$ is an embedded $$n$$-dimensional submanifold, with

$$
T_xS^n = \ker df_x = \{v \in \mathbb{R}^{n+1} : x \cdot v = 0\}.
$$

That is "the tangent plane is perpendicular to the radius", now as a theorem.

**Example 2: the orthogonal group.** This is where $$F(A) = A^\top A$$ from §3.2 finally pays off. Restrict it to the open set $$GL(n) \subset \mathbb{R}^{n\times n}$$ (open, because $$\det A \neq 0$$ is an open condition) and, following the hint from §5.2, take the target to be the space $$\mathrm{Sym}(n)$$ of symmetric matrices, of dimension $$\frac{n(n+1)}{2}$$:

$$
F: GL(n) \to \mathrm{Sym}(n), \qquad F(A) = A^\top A, \qquad dF_A(H) = H^\top A + A^\top H.
$$

The values of $$dF_A$$ are symmetric, so the target makes sense. Is $$dF_A$$ surjective onto $$\mathrm{Sym}(n)$$? Given a symmetric $$S$$, try $$H = \tfrac12 (A^\top)^{-1}S$$. Then

$$
A^\top H = \tfrac12 S, \qquad H^\top A = \tfrac12 S^\top A^{-1} A = \tfrac12 S,
$$

so $$dF_A(H) = S$$. Every $$dF_A$$ is surjective, $$F$$ is a submersion, and in particular $$I$$ is a regular value. Therefore

$$
O(n) = F^{-1}(I) = \{A : A^\top A = I\}
$$

is an embedded submanifold of $$\mathbb{R}^{n\times n}$$ of dimension $$n^2 - \frac{n(n+1)}{2} = \frac{n(n-1)}{2}$$, with tangent space at the identity

$$
T_I\,O(n) = \ker dF_I = \{H : H^\top + H = 0\},
$$

the skew-symmetric matrices. This answers the sidenote at the end of §3.2. For $$n = 2$$ we get dimension $$1$$: $$O(2)$$ is two circles (the rotations and the reflections), and $$T_I\,O(2)$$ is spanned by $$J = \begin{pmatrix} 0 & -1 \\ 1 & 0 \end{pmatrix}$$, the generator of the rotation field in [Manifold (4) §2.2]({% post_url 2026-03-06-Manifold(4)-VectorFields %}). For $$n = 3$$, dimension $$3$$, matching the three axes we can rotate about. The skew-symmetric matrices at the identity are the Lie algebra $$\mathfrak{so}(n)$$, and the [Lie group post]({% post_url 2026-02-23-Manifold(5)-Lie %}) picks up exactly here.

The choice of target was not cosmetic. As a map into all of $$\mathbb{R}^{n\times n}$$, $$dF_A$$ is never surjective (its image is only the symmetric matrices), so the theorem would not apply, even though $$O(n)$$ is the same set. Part of using the theorem well is choosing the smallest target that contains the image.

**Example 3: the special linear group.** $$\det: GL(n) \to \mathbb{R}\setminus\{0\}$$ has differential $$d(\det)_A(H) = \det(A)\,\mathrm{tr}(A^{-1}H)$$ (Jacobi's formula). Taking $$H = tA$$ gives $$t\,n\det A$$, which runs over all of $$\mathbb{R}$$, so the differential is surjective. Hence $$SL(n) = \det^{-1}(1)$$ is an embedded submanifold of dimension $$n^2 - 1$$, and $$T_I\,SL(n) = \{H : \mathrm{tr}\,H = 0\}$$.

**Example 4: orthonormal frames.** The same computation as Example 2 works for tall matrices. $$F(X) = X^\top X$$ from $$n\times k$$ matrices of full column rank to $$\mathrm{Sym}(k)$$ is a submersion (for $$S$$ symmetric, $$H = \tfrac12 X(X^\top X)^{-1}S$$ satisfies $$dF_X(H) = S$$), so the **Stiefel manifold** $$V_k(\mathbb{R}^n) = \{X : X^\top X = I_k\}$$ is a manifold of dimension $$nk - \frac{k(k+1)}{2}$$. This is the space of orthonormal $$k$$-frames, the natural home of PCA loadings and of the subspace computations in [GeoMumble (3)]({% post_url 2026-02-03-GeoMumble(3)-subspace %}). Optimization "with orthogonality constraints" is optimization on this manifold.

**Non-example: a cross.** $$f(x, y) = x^2 - y^2$$ has $$df = (2x, -2y)$$, which vanishes only at the origin. For $$c \neq 0$$, $$f^{-1}(c)$$ is a hyperbola, a perfectly good $$1$$-manifold. For $$c = 0$$, the origin lies on the level set and $$0$$ is not a regular value: $$f^{-1}(0)$$ is the pair of lines $$y = \pm x$$, which cross at the origin and are not a manifold there. As $$c \to 0$$ the hyperbolas pinch into the cross. On the other hand, $$g(x, y) = x^2 + y^2$$ at the non-regular value $$0$$ has $$g^{-1}(0) = \{0\}$$, which *is* a manifold, just of dimension $$0$$ instead of the predicted $$1$$. Regularity is sufficient, not necessary.

### 8.3 Immersed submanifolds

The second answer is weaker. An **immersed submanifold** of $$M$$ is the image $$S = F(N)$$ of an injective immersion $$F: N \to M$$, given the topology and smooth structure that make $$F: N \to S$$ a diffeomorphism. Every embedded submanifold is immersed. The figure eight $$\beta((-\pi, \pi))$$ and the irrational line $$\gamma(\mathbb{R}) \subset T^2$$ of §7.1 are immersed and not embedded. The point to keep in mind is that the topology of an immersed submanifold is the one from $$N$$, which can be finer than the subspace topology. In the irrational line, an open interval of the line is open in its own topology, while in the subspace topology every neighbourhood of a point contains pieces of infinitely many far-away strands.

Why does the distinction matter? Here is the failure that convinced me. For an embedded submanifold $$S \subseteq M$$, a smooth map $$G: P \to M$$ whose image lies in $$S$$ is automatically smooth as a map into $$S$$ (Lee, Ch. 5). For immersed submanifolds this can fail, and the figure eight shows how. Extend $$\beta(t) = (\sin 2t, \sin t)$$ to all of $$\mathbb{R}$$ (it is $$2\pi$$-periodic) and set

$$
c(s) = \beta(\pi + s), \qquad s \in (-1, 1).
$$

This is a smooth curve in $$\mathbb{R}^2$$ whose image lies in the "8": it runs through the origin along the second branch (with velocity $$\beta'(\pi) = (2, -1)$$). But as a map into the figure eight with its immersed topology, $$c$$ is not even continuous. In terms of the parameter, $$\beta^{-1}(c(s))$$ equals $$\pi + s$$ for $$s < 0$$, equals $$0$$ at $$s = 0$$, and equals $$-\pi + s$$ for $$s > 0$$, so it jumps twice. The ambient manifold sees a smooth curve, and the submanifold's own topology sees a teleportation.

Immersed submanifolds still come up naturally, and the main source is Lie theory. The irrational line is a subgroup of the torus group $$T^2$$ (since $$\gamma(t + s) = \gamma(t)\gamma(s)$$), and it is a perfectly good Lie subgroup, only not an embedded one. The closed subgroup theorem says that this is the only way it can go wrong: a subgroup that is a closed subset is automatically embedded. More on that in the [Lie group post]({% post_url 2026-02-23-Manifold(5)-Lie %}).

### 8.4 Summary

| | rank of $$dF_p$$ | local model | typical example |
|---|---|---|---|
| local diffeomorphism | $$m = n$$ | the identity | polar coordinates on $$r > 0$$ |
| immersion | $$m$$ (injective) | $$x \mapsto (x, 0)$$ | the figure eight $$\beta$$ |
| submersion | $$n$$ (surjective) | $$(x, y) \mapsto x$$ | $$\lvert x\rvert^2$$ on $$\mathbb{R}^n\setminus\{0\}$$ |
| embedding | $$m$$, plus homeomorphism onto image | a slice $$\{x^{k+1} = \cdots = x^m = 0\}$$ | $$S^n \hookrightarrow \mathbb{R}^{n+1}$$ |

The one idea behind the whole table is that the rank of $$dF_p$$ controls what $$F$$ looks like near $$p$$, through the inverse function theorem. What it can't control is global behaviour: wrapping, crossing and dense winding all happen with perfectly good differentials, and that is why embeddings need the extra topological condition.

Next in the series, [Manifold (4)]({% post_url 2026-03-06-Manifold(4)-VectorFields %}) chooses a tangent vector at every point at once. The rank story comes back immediately there: a vector field can be pushed forward along a map only when the map is a diffeomorphism, for the same reasons (non-injectivity and non-surjectivity) we have been tracking in this post.

---

## References

- J. M. Lee, *Introduction to Smooth Manifolds*, 2nd ed. Ch. 3 (differentials), Ch. 4 (inverse function theorem, rank theorem, immersions, submersions, embeddings, the figure eight), Ch. 5 (embedded and immersed submanifolds, slice charts, regular level sets), Ch. 6 (Whitney embedding).
- L. W. Tu, *An Introduction to Manifolds*, 2nd ed. Regular level sets and the constant rank theorem, with matrix group examples.
- M. P. do Carmo, *Differential Geometry of Curves and Surfaces*. Ch. 2 (regular surfaces and parametrizations).
- V. Guillemin and A. Pollack, *Differential Topology*. Ch. 1 (immersions, submersions, the local immersion and submersion theorems, transversality).

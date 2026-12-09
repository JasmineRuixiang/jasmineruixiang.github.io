---
layout: post
title: "Manifold and Riemannian Geometry (5): Lie Group and Lie Algebra"
date: 2026-02-23 21:39:24
description: Lie groups as manifolds of symmetries, Lie algebras as their infinitesimal generators, the exponential map, and matrix computations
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

In [Manifold and Riemannian Geometry (4)]({% post_url 2026-03-06-Manifold(4)-VectorFields %}) we learned that a vector field and its flow are two descriptions of the same thing, that the matrix exponential $$e^{tA}$$ is the flow of the linear field $$x \mapsto Ax$$, and that the Lie bracket $$[X, Y]$$ measures how far two flows are from commuting. Each of those facts was about a vector field living *on* some manifold. In this post the manifold itself becomes the object of symmetry: we look at manifolds that are also groups, where points can be multiplied.

Why care? Because most of the symmetries we meet are of this kind. The rotations of a rigid body form a group, and they also form a smooth three-dimensional space: we can rotate a little bit, then a little bit more, and the set of all rotations has no corners. The poses of a camera or a robot arm (a rotation plus a translation) form a six-dimensional group. In neuroscience, jPCA fits motor-cortex activity with a skew-symmetric matrix, and as we'll see, that is a statement that the population state is being moved along a curve in the rotation group. Whenever a set of transformations can be composed, inverted and varied smoothly, we have a Lie group.

The punchline of the theory is a dramatic simplification. A group looks the same at every point (we can slide any point to any other by multiplying), so all the geometry is already visible at the identity element $$e$$. The tangent space $$T_eG$$ is a finite-dimensional vector space, and the bracket of vector fields from Manifold (4) turns it into an algebraic object, the **Lie algebra**. Then the exponential map, which is nothing but the flow of a vector field, carries the algebra back to the group. In practice this means that questions about a curved, nonlinear group can often be answered with matrix algebra.

The plan:

1. Lie groups: definition, the standard matrix groups, and the fact that a group is "the same everywhere" (§1).
2. Left-invariant vector fields, and how they turn $$T_eG$$ into a Lie algebra whose bracket is the commutator $$AB - BA$$ (§2). Worked examples: $$\mathfrak{so}(3)$$ and the cross product, and $$\mathfrak{se}(2)$$ and parallel parking.
3. The exponential map as a flow, one-parameter subgroups, and the Baker–Campbell–Hausdorff formula (§3).
4. The adjoint representation, which tells us how the algebra looks from different points of the group (§4).
5. Computations with symmetric and SPD matrices, which are *not* Lie groups, and why (§5).
6. A short tour of where this shows up in neuroscience and ML (§6).

I'll assume [part (3)]({% post_url 2025-01-14-Manifold(3)-imsubembedding %}) on immersions, submersions and regular level sets, since that's where the matrix groups first became manifolds, and Manifold (4) on flows and brackets.

---

## 1] Lie Group

### 1.1] Definition

> **Definition.** A **Lie group** is a group $$G$$ that is also a smooth manifold, such that multiplication $$m: G \times G \to G$$, $$m(g, h) = gh$$, and inversion $$i: G \to G$$, $$i(g) = g^{-1}$$, are smooth maps.

The two structures have to talk to each other, and smoothness of the group operations is the minimal way to ask for that. (Smoothness of inversion actually follows from smoothness of multiplication, by an application of the inverse function theorem to $$(g, h) \mapsto (g, gh)$$, so in practice we only check multiplication; see Lee, Ch. 7.) We write $$e$$ for the identity element, or $$I$$ when $$G$$ is a group of matrices.

A word on notation: I'll write $$\mathfrak{g}$$ for the Lie algebra of $$G$$ (to be defined in §2), so $$\mathfrak{gl}(n)$$ goes with $$GL(n)$$, $$\mathfrak{so}(n)$$ with $$SO(n)$$, and so on.

### 1.2] Examples, and a few non-examples

**Vector spaces.** $$(\mathbb{R}^n, +)$$ is a Lie group. Addition and negation are linear, hence smooth. It is abelian, which will make it the boring example in all that follows (in a good way: it is the baseline against which we measure non-commutativity).

**The circle and the torus.** The unit complex numbers $$S^1 = \{z \in \mathbb{C} : \lvert z\rvert = 1\}$$ under multiplication form a Lie group: in the angle coordinate, multiplication is addition of angles. Products of Lie groups are Lie groups, so the torus $$T^n = S^1 \times \cdots \times S^1$$ is one too.

**The general linear group.** $$GL(n) = \{A \in \mathbb{R}^{n\times n} : \det A \neq 0\}$$ is an open subset of the vector space of all matrices (the determinant is continuous), so it is an $$n^2$$-dimensional manifold. Matrix multiplication is polynomial in the entries, and by Cramer's rule the entries of $$A^{-1}$$ are polynomials divided by $$\det A$$, which is never zero on $$GL(n)$$. Both are smooth. As [part (2) §10.5]({% post_url 2025-09-17-Manifold(2)-tangent-cotangent %}) observed, every tangent space of $$GL(n)$$ is canonically the full space of matrices.

**Groups cut out by equations.** In [part (3) §8.2]({% post_url 2025-01-14-Manifold(3)-imsubembedding %}) we used the regular level set theorem to show that

$$
O(n) = \{A : A^\top A = I\}, \qquad SL(n) = \{A : \det A = 1\}
$$

are embedded submanifolds of $$\mathbb{R}^{n\times n}$$, of dimensions $$\frac{n(n-1)}{2}$$ and $$n^2 - 1$$. They are also subgroups of $$GL(n)$$, and multiplication restricted to an embedded submanifold is still smooth, so they are Lie groups. Since $$\det(A^\top A) = (\det A)^2 = 1$$, an orthogonal matrix has determinant $$\pm 1$$, and $$O(n)$$ splits into two pieces. The piece containing the identity is the **special orthogonal group**

$$
SO(n) = \{A \in O(n) : \det A = 1\},
$$

the rotations. The other piece consists of the reflections composed with rotations, and it is not a subgroup (it doesn't contain $$I$$).

$$SO(2)$$ is the set of matrices $$\begin{pmatrix} \cos\theta & -\sin\theta \\ \sin\theta & \cos\theta\end{pmatrix}$$, which is a circle, and in fact the same Lie group as $$S^1$$ (send the matrix to $$e^{i\theta}$$). $$SO(3)$$ is three-dimensional, and it is more interesting. Every rotation of $$\mathbb{R}^3$$ is a rotation by some angle $$\theta \in [0, \pi]$$ about some axis (Euler's theorem), so we can encode it as the vector $$\theta k$$, where $$k$$ is the unit axis. This fills the closed ball of radius $$\pi$$. Rotating by $$\pi$$ about $$k$$ is the same as rotating by $$\pi$$ about $$-k$$, so antipodal points on the boundary sphere describe the same rotation and have to be glued. The result is the real projective space $$\mathbb{RP}^3$$. I find this picture worth keeping: a path in $$SO(3)$$ that runs straight out to the boundary of the ball reappears at the opposite point, which is how a continuously increasing rotation angle wraps around.

**Rigid motions.** The special Euclidean group $$SE(n)$$ consists of the maps $$x \mapsto Rx + t$$ with $$R \in SO(n)$$ and $$t \in \mathbb{R}^n$$. Composition is $$(R_1, t_1)(R_2, t_2) = (R_1R_2,\ R_1t_2 + t_1)$$, which is easier to remember with the homogeneous-coordinate trick:

$$
(R, t) \ \longleftrightarrow\ \begin{pmatrix} R & t \\ 0 & 1 \end{pmatrix} \in GL(n + 1), \qquad \begin{pmatrix} R_1 & t_1 \\ 0 & 1 \end{pmatrix}\begin{pmatrix} R_2 & t_2 \\ 0 & 1 \end{pmatrix} = \begin{pmatrix} R_1R_2 & R_1t_2 + t_1 \\ 0 & 1 \end{pmatrix}.
$$

So $$SE(n)$$ is a matrix group as well, of dimension $$\frac{n(n-1)}{2} + n$$. $$SE(2)$$, the poses of a car on a parking lot (position plus heading), is three-dimensional, and $$SE(3)$$, the poses of a rigid body or a camera, is six-dimensional.

**Non-example: the sphere $$S^2$$.** We'll see in §2.1 that every Lie group carries a vector field that vanishes nowhere. The hairy ball theorem of [Manifold (4) §0.3]({% post_url 2026-03-06-Manifold(4)-VectorFields %}) says that $$S^2$$ has no such field, so there is no way at all to make $$S^2$$ into a Lie group. (Among spheres, only $$S^0$$, $$S^1$$ and $$S^3$$ are Lie groups. $$S^3$$ is the group of unit quaternions.)

**Non-example: symmetric matrices under multiplication.** $$\mathrm{Sym}(n)$$ is a Lie group under *addition* (it's a vector space), but not under multiplication. The product of two symmetric matrices need not be symmetric:

$$
\begin{pmatrix} 1 & 0 \\ 0 & 2 \end{pmatrix}\begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix} = \begin{pmatrix} 0 & 1 \\ 2 & 0 \end{pmatrix}.
$$

The same problem kills the symmetric positive definite matrices, which we'll examine in §5. There we'll also see the reason at the level of Lie algebras.

### 1.3] Translations: a group looks the same everywhere

For each $$g \in G$$, **left translation** $$L_g: G \to G$$, $$L_g(h) = gh$$, is smooth (it is multiplication with one slot frozen), and it has the smooth inverse $$L_{g^{-1}}$$. So every $$L_g$$ is a diffeomorphism, and it carries the identity to $$g$$. Its differential at $$e$$ is therefore a linear isomorphism

$$
d(L_g)_e: T_eG \xrightarrow{\ \cong\ } T_gG.
$$

This is the first big structural fact: **a Lie group is homogeneous**. Any local picture at $$e$$ can be slid to any other point by a diffeomorphism of the whole group, so nothing distinguishes one point from another. Compare this with the sphere, which is also homogeneous (rotations move any point to any other), or with a generic surface, which is not: a bump on a surface is a feature that distinguishes the points on top of it.

For matrix groups, $$L_g$$ is the restriction of the *linear* map $$H \mapsto gH$$ of $$\mathbb{R}^{n\times n}$$. A linear map is its own differential, so

$$
d(L_g)_I(A) = gA, \qquad T_gG = g\,T_IG = \{gA : A \in T_IG\}.
$$

### 1.4] Tangent spaces at the identity

To find $$T_IG$$ for a matrix group, differentiate a curve $$g(t)$$ in $$G$$ with $$g(0) = I$$, as in part (3).

- $$GL(n)$$ is open in $$\mathbb{R}^{n\times n}$$, so $$T_I\,GL(n) = \mathbb{R}^{n\times n}$$. Dimension $$n^2$$.
- $$O(n)$$ and $$SO(n)$$: differentiating $$g(t)^\top g(t) = I$$ at $$t = 0$$ gives $$\dot g(0)^\top + \dot g(0) = 0$$. So $$T_I\,SO(n) = \{A : A^\top = -A\}$$, the skew-symmetric matrices. Dimension $$\frac{n(n-1)}{2}$$, matching part (3).
- $$SL(n)$$: the derivative of $$\det g(t)$$ at $$t = 0$$ is $$\mathrm{tr}\,\dot g(0)$$, so $$T_I\,SL(n) = \{A : \mathrm{tr}\,A = 0\}$$. Dimension $$n^2 - 1$$.
- $$SE(n)$$: differentiating $$\begin{pmatrix} R(t) & t(t) \\ 0 & 1 \end{pmatrix}$$ at the identity gives $$\begin{pmatrix} \Omega & v \\ 0 & 0 \end{pmatrix}$$ with $$\Omega$$ skew-symmetric and $$v \in \mathbb{R}^n$$ arbitrary.

In each case, the inclusion "$$\subseteq$$" comes from differentiating the defining equation, and equality follows by counting dimensions. Each of these tangent spaces is a vector space of matrices. The next section explains why each one also carries a bracket.

---

## 2] Lie Algebra

### 2.1] Left-invariant vector fields

Homogeneity suggests a special class of vector fields: choose a vector at $$e$$ and spread it over the whole group by left translation.

> **Definition.** A vector field $$X$$ on $$G$$ is **left-invariant** if $$d(L_g)_h(X_h) = X_{gh}$$ for all $$g, h \in G$$. In the language of Manifold (4) §0.6, $$X$$ is $$L_g$$-related to itself for every $$g$$: $$(L_g)_*X = X$$.

Setting $$h = e$$ gives $$X_g = d(L_g)_e(X_e)$$, so a left-invariant field is completely determined by its value at the identity. Conversely, for any $$A \in T_eG$$ the formula

$$
X^A_g = d(L_g)_e(A)
$$

defines a left-invariant field (it is smooth, Lee Ch. 8, and invariant because $$L_g\circ L_h = L_{gh}$$ and the chain rule). So

$$
\{\text{left-invariant vector fields on } G\} \ \longleftrightarrow\ T_eG, \qquad X \mapsto X_e,\quad A \mapsto X^A.
$$

This is a remarkable reduction: the vector fields on a manifold form an infinite-dimensional space $$\mathfrak{X}(M)$$, but the left-invariant ones form a vector space of the same finite dimension as $$G$$. For matrix groups the formula is as simple as it gets:

$$
X^A_g = gA.
$$

On $$SO(2)$$, for instance, with $$A = J = \begin{pmatrix} 0 & -1 \\ 1 & 0 \end{pmatrix}$$, the field $$g \mapsto gJ$$ is the unit-speed "turn counterclockwise" field on the circle of rotations.

**Lie groups are parallelizable.** If $$A_1, \dots, A_n$$ is a basis of $$T_eG$$, then $$X^{A_1}_g, \dots, X^{A_n}_g$$ is a basis of $$T_gG$$ at every $$g$$, because $$d(L_g)_e$$ is an isomorphism. A global frame of nowhere-vanishing, everywhere-independent vector fields means the tangent bundle is trivial, $$TG \cong G \times \mathbb{R}^n$$. This is the promised obstruction for $$S^2$$: by [Manifold (4) §0.1]({% post_url 2026-03-06-Manifold(4)-VectorFields %}), $$TS^2$$ is not a product, so $$S^2$$ is not a Lie group. For compact Lie groups we get even more from Poincaré–Hopf: a nowhere-vanishing field has an empty sum of indices, so $$\chi(G) = 0$$. Circles and tori pass this test, and so does $$SO(3)$$ (being a compact odd-dimensional manifold, its Euler characteristic is zero anyway).

### 2.2] The bracket

Now bring in the bracket of Manifold (4) §3. The key fact is that brackets are natural under diffeomorphisms: if $$F$$ is a diffeomorphism, then $$F_*[X, Y] = [F_*X, F_*Y]$$ (Lee, Ch. 8). This is believable from the flow picture of Manifold (4) §3.3: $$F$$ carries the flows of $$X$$ and $$Y$$ to the flows of $$F_*X$$ and $$F_*Y$$, so it carries the failure of the first pair to commute to the failure of the second pair to commute. Apply it with $$F = L_g$$ to two left-invariant fields:

$$
(L_g)_*[X, Y] = [(L_g)_*X, (L_g)_*Y] = [X, Y].
$$

So **the bracket of two left-invariant fields is again left-invariant**, and since left-invariant fields correspond to vectors in $$T_eG$$, we can define a bracket on $$T_eG$$ itself:

$$
[A, B] := [X^A, X^B]_e.
$$

> **Definition.** A **Lie algebra** is a vector space $$\mathfrak{g}$$ with a bilinear map $$[\cdot, \cdot]: \mathfrak{g}\times\mathfrak{g} \to \mathfrak{g}$$ that is antisymmetric, $$[A, B] = -[B, A]$$, and satisfies the **Jacobi identity**
> $$
> [A, [B, C]] + [B, [C, A]] + [C, [A, B]] = 0.
> $$
> The **Lie algebra of $$G$$** is $$\mathfrak{g} = T_eG$$ with the bracket above.

Antisymmetry and the Jacobi identity are inherited from the bracket of vector fields, where they can be checked directly from $$[X, Y]f = X(Yf) - Y(Xf)$$ (the Jacobi identity is a matter of writing out twelve terms and watching them cancel in pairs).

How should we think of the Jacobi identity? Read it as $$[A, [B, C]] = [[A, B], C] + [B, [A, C]]$$. That says that the operation $$[A, \cdot\,]$$ obeys a Leibniz rule with respect to the bracket itself. So the Jacobi identity is the same Leibniz rule that defined tangent vectors in [part (2)]({% post_url 2025-09-17-Manifold(2)-tangent-cotangent %}), now one level up: "bracketing with $$A$$" is a derivation of the algebra.

### 2.3] For matrix groups, the bracket is the commutator

Let's compute the bracket for a matrix group, using the flat formula from Manifold (4) §3.4, $$[X, Y] = DY\cdot X - DX\cdot Y$$, which applies because $$G$$ sits inside the vector space $$\mathbb{R}^{n\times n}$$ and our fields are restrictions of fields on that vector space. The field $$X^B(g) = gB$$ is linear in $$g$$, so its derivative in the direction $$H$$ is $$DX^B(g)[H] = HB$$. Then

$$
[X^A, X^B]_g = DX^B(g)\big[X^A_g\big] - DX^A(g)\big[X^B_g\big] = (gA)B - (gB)A = g\,(AB - BA).
$$

At $$g = I$$:

$$
\boxed{\ [A, B] = AB - BA.\ }
$$

So the abstract bracket on $$T_IG$$ is the matrix commutator. Two consequences right away:

- The commutator of two skew-symmetric matrices is skew-symmetric, $$(AB - BA)^\top = B^\top A^\top - A^\top B^\top = BA - AB$$ when $$A^\top = -A$$ and $$B^\top = -B$$. The commutator of two traceless matrices is traceless (it is always traceless, since $$\mathrm{tr}(AB) = \mathrm{tr}(BA)$$). So the tangent spaces of §1.4 are closed under the bracket, as they must be.
- If $$G$$ is abelian, the bracket vanishes. (For the torus, all the left-invariant fields are the constant "go around" fields, and their flows obviously commute.)

**The geometric meaning, checked by hand.** Manifold (4) §3.3 said that the bracket measures the gap in a loop of flows. The flow of $$X^A$$ is $$\Phi_t(g) = g\,e^{tA}$$ (we'll justify this in §3, but it's easy to check: $$\frac{d}{dt}\,ge^{tA} = ge^{tA}A = X^A_{ge^{tA}}$$). Starting at $$g$$, flowing along $$X^A$$ for time $$t$$, then $$X^B$$ for $$s$$, then back along each, we land at

$$
g\, e^{tA}e^{sB}e^{-tA}e^{-sB}.
$$

Expanding each exponential to second order, $$e^{tA} = I + tA + \tfrac{t^2}{2}A^2 + \dots$$, and multiplying out, all the terms of order $$t^2$$ and $$s^2$$ cancel, and what is left is

$$
e^{tA}e^{sB}e^{-tA}e^{-sB} = I + ts\,(AB - BA) + O\big((\lvert s\rvert + \lvert t\rvert)^3\big),
$$

which is exactly $$g + ts\,[X^A, X^B]_g$$ to this order. The commutator of matrices and the commutator of flows are the same thing.

### 2.4] Example: $$\mathfrak{so}(3)$$ and the cross product

A skew-symmetric $$3\times 3$$ matrix has three free entries, and there is a standard way to package them as a vector. For $$\omega = (\omega_1, \omega_2, \omega_3)$$ set

$$
\hat\omega = \begin{pmatrix} 0 & -\omega_3 & \omega_2 \\ \omega_3 & 0 & -\omega_1 \\ -\omega_2 & \omega_1 & 0 \end{pmatrix}, \qquad \text{so that}\qquad \hat\omega\, v = \omega \times v.
$$

(Check one row: the first entry of $$\hat\omega v$$ is $$-\omega_3 v_2 + \omega_2 v_3$$, which is the first entry of $$\omega\times v$$.) So an element of $$\mathfrak{so}(3)$$ *is* an angular velocity vector: the velocity field $$v \mapsto \omega \times v$$ of a body spinning about the axis $$\omega$$ at rate $$\lvert\omega\rvert$$. The basis elements are

$$
L_x = \hat e_1 = \begin{pmatrix} 0 & 0 & 0 \\ 0 & 0 & -1 \\ 0 & 1 & 0 \end{pmatrix},\quad
L_y = \hat e_2 = \begin{pmatrix} 0 & 0 & 1 \\ 0 & 0 & 0 \\ -1 & 0 & 0 \end{pmatrix},\quad
L_z = \hat e_3 = \begin{pmatrix} 0 & -1 & 0 \\ 1 & 0 & 0 \\ 0 & 0 & 0 \end{pmatrix}.
$$

Let's compute one bracket by hand. $$L_xL_y$$ has a single nonzero entry, a $$1$$ in position $$(2, 1)$$, and $$L_yL_x$$ has a single $$1$$ in position $$(1, 2)$$. So

$$
[L_x, L_y] = L_xL_y - L_yL_x = \begin{pmatrix} 0 & -1 & 0 \\ 1 & 0 & 0 \\ 0 & 0 & 0 \end{pmatrix} = L_z,
$$

and cyclically $$[L_y, L_z] = L_x$$, $$[L_z, L_x] = L_y$$. Since $$e_1\times e_2 = e_3$$ and so on, this says that the hat map turns the cross product into the bracket:

$$
[\hat\omega, \hat\eta] = \widehat{\omega\times\eta}.
$$

(By bilinearity, checking the basis is enough.) So $$(\mathbb{R}^3, \times)$$ is a Lie algebra, and it is $$\mathfrak{so}(3)$$. The Jacobi identity for the bracket becomes the classical Jacobi identity for the cross product, $$a\times(b\times c) + b\times(c\times a) + c\times(a\times b) = 0$$, which I had memorized long before I knew where it came from.

What does $$[L_x, L_y] = L_z$$ mean physically? Hold a book flat in front of you. Rotate it a little about the $$x$$-axis, then a little about the $$y$$-axis, then undo the first rotation, then undo the second. By §2.3 the net result is not the identity but a small rotation about the $$z$$-axis, of angle about the product of the two small angles. Rotations in 3D don't commute, and the bracket tells us precisely how they fail to.

### 2.5] Example: $$\mathfrak{se}(2)$$ and parallel parking

By §1.4, the Lie algebra of $$SE(2)$$ consists of the $$3\times 3$$ matrices

$$
\begin{pmatrix} 0 & -\omega & v_1 \\ \omega & 0 & v_2 \\ 0 & 0 & 0 \end{pmatrix}
= \omega\,R + v_1\,T_1 + v_2\,T_2,
$$

with the basis $$R = E_{21} - E_{12}$$ (rotate), $$T_1 = E_{13}$$ (translate along the first axis), $$T_2 = E_{23}$$ (translate along the second axis), where $$E_{ij}$$ is the matrix with a single $$1$$ in position $$(i, j)$$. Using $$E_{ij}E_{kl} = \delta_{jk}E_{il}$$:

$$
[R, T_1] = (E_{21} - E_{12})E_{13} - E_{13}(E_{21} - E_{12}) = E_{23} = T_2,
$$

$$
[R, T_2] = (E_{21} - E_{12})E_{23} - E_{23}(E_{21} - E_{12}) = -E_{13} = -T_1,
$$

$$
[T_1, T_2] = E_{13}E_{23} - E_{23}E_{13} = 0.
$$

The last one says that translations commute, which we knew. The first two say that "rotate" and "translate" do not, and the commutator of rotating with driving along $$T_1$$ is a translation along $$T_2$$.

Now think of a car. In the car's own frame, it can do two things: drive forward (along its heading, a left-invariant field built from $$T_1$$) and turn (left-invariant field built from $$R$$, if we idealize a car that can turn in place; a real car turns while moving, which is a combination of the two). It *cannot* slide sideways. Yet the bracket $$[R, T_1] = T_2$$ says that a loop of the form "turn, drive, turn back, drive back" produces a net sideways displacement. That is parallel parking: a sequence of allowed motions whose commutator is the motion we wanted but were not allowed to make directly. I find this one of the most satisfying applications of an abstract definition. The theorem behind it (Chow–Rashevskii, in control theory) says that if the brackets of the allowed fields span the tangent space, every configuration can be reached.

---

## 3] The exponential map

### 3.1] One-parameter subgroups

In Manifold (4) §2.3 we saw that a complete vector field is the same thing as a smooth action of the group $$(\mathbb{R}, +)$$ on a manifold. On a Lie group, there is an even more economical version.

> **Definition.** A **one-parameter subgroup** of $$G$$ is a smooth group homomorphism $$\varphi: (\mathbb{R}, +) \to G$$, that is, $$\varphi(s + t) = \varphi(s)\varphi(t)$$.

> **Theorem.** Left-invariant vector fields are complete. For each $$A \in \mathfrak{g}$$, the integral curve $$\varphi_A$$ of $$X^A$$ starting at $$e$$ is a one-parameter subgroup, and every one-parameter subgroup arises this way, with $$A = \varphi'(0)$$ (Lee, Ch. 20).

*Proof sketch.* Left translation carries integral curves of $$X^A$$ to integral curves of $$X^A$$: if $$\gamma' = X^A\circ\gamma$$, then $$(L_g\circ\gamma)' = d L_g(X^A_\gamma) = X^A_{g\gamma}$$. Suppose the integral curve through $$e$$ is defined on $$(-\epsilon, \epsilon)$$. Then for every $$g$$, the curve $$g\,\varphi_A(t)$$ is the integral curve through $$g$$, and it is defined for the *same* $$\epsilon$$. A uniform time of existence at every point means no integral curve can stop (extend it by $$\epsilon/2$$ at a time), so $$X^A$$ is complete.

For the homomorphism property, fix $$s$$ and compare the two curves $$t \mapsto \varphi_A(s + t)$$ and $$t \mapsto \varphi_A(s)\varphi_A(t)$$. Both are integral curves of $$X^A$$ (the first is a time shift, the second a left translation), and both start at $$\varphi_A(s)$$ when $$t = 0$$. By uniqueness they are equal. This is word for word the proof of the group law $$\Phi_t\circ\Phi_s = \Phi_{t+s}$$ in Manifold (4) §2.1. Conversely, if $$\varphi$$ is a one-parameter subgroup with $$\varphi'(0) = A$$, differentiating $$\varphi(s + t) = \varphi(s)\varphi(t)$$ in $$t$$ at $$t = 0$$ shows that $$\varphi$$ is an integral curve of $$X^A$$, hence equal to $$\varphi_A$$. $$\square$$

### 3.2] The exponential map is a flow

> **Definition.** The **exponential map** of $$G$$ is $$\exp: \mathfrak{g} \to G$$, $$\exp(A) = \varphi_A(1)$$.

Rescaling time gives $$\varphi_{sA}(t) = \varphi_A(st)$$ (both sides are integral curves of $$X^{sA}$$ through $$e$$), so $$\exp(tA) = \varphi_A(t)$$, and the one-parameter subgroups are exactly the curves $$t \mapsto \exp(tA)$$. The flow of $$X^A$$ through an arbitrary point $$g$$ is the left-translated curve, so

$$
\Phi^A_t(g) = g\,\exp(tA).
$$

The flow of a left-invariant field is *right* multiplication. (Left-invariant fields generate right translations, and vice versa. This bothered me for a while, until I realized that the two kinds of translation commute, $$L_g\circ R_h = R_h\circ L_g$$, which is exactly why the flow of a field that is invariant under all $$L_g$$ has to be built from the other kind.)

**For matrix groups, $$\exp$$ is the matrix exponential.** The curve $$\varphi(t) = e^{tA} = \sum_k \frac{t^kA^k}{k!}$$ satisfies $$\varphi(0) = I$$ and $$\varphi'(t) = e^{tA}A = X^A_{\varphi(t)}$$, so it is the integral curve of $$X^A$$ through $$I$$, and $$\exp(A) = e^A$$. This closes a loop with Manifold (4) §2.2, where $$e^{tA}$$ appeared as the flow of the linear vector field $$x\mapsto Ax$$ on $$\mathbb{R}^n$$. The two vector fields are different (one lives on $$\mathbb{R}^n$$, the other on $$GL(n)$$), but the left-invariant field $$g \mapsto gA$$ is itself a linear vector field on the vector space of matrices, so it is no surprise that the same exponential solves both. There is more on the exponential map from the dynamical-systems side in [GeoMumble (1)]({% post_url 2025-08-29-GeoMumble(1)-exponential-map %}).

A few properties, each with a one-line reason:

- $$\exp(0) = e$$ and $$d(\exp)_0 = \mathrm{id}_{\mathfrak{g}}$$, since $$\frac{d}{dt}\big|_0\exp(tA) = A$$. By the inverse function theorem ([part (3) §5]({% post_url 2025-01-14-Manifold(3)-imsubembedding %})), $$\exp$$ is a diffeomorphism from a neighbourhood of $$0$$ in $$\mathfrak{g}$$ onto a neighbourhood of $$e$$ in $$G$$. Its local inverse is called $$\log$$.
- $$\exp((s + t)A) = \exp(sA)\exp(tA)$$, because $$t\mapsto\exp(tA)$$ is a homomorphism. But in general $$\exp(A + B) \neq \exp(A)\exp(B)$$: equality holds when $$AB = BA$$, and §3.4 explains what replaces it otherwise.
- For matrices, $$\det e^A = e^{\mathrm{tr}\,A}$$ (diagonalize, or triangularize over $$\mathbb{C}$$). So $$\exp$$ maps traceless matrices into $$SL(n)$$, and every $$e^A$$ has positive determinant: the image of $$\exp$$ always lies in the connected component of the identity.
- If $$A^\top = -A$$, then $$(e^A)^\top = e^{A^\top} = e^{-A} = (e^A)^{-1}$$, so $$e^A$$ is orthogonal, with determinant $$e^{\mathrm{tr}A} = e^0 = 1$$. The exponential of a skew-symmetric matrix is a rotation.

### 3.3] Examples

**$$SO(2)$$.** With $$J$$ as before, $$J^2 = -I$$, so splitting the series into even and odd powers gives $$e^{\theta J} = \cos\theta\, I + \sin\theta\, J$$, the rotation by $$\theta$$. The exponential map $$\mathfrak{so}(2) \cong \mathbb{R} \to SO(2)$$ is $$\theta \mapsto e^{i\theta}$$, wrapping the line around the circle. It is surjective and periodic.

**$$SO(3)$$ and Rodrigues' formula.** Let $$k$$ be a unit vector and $$K = \hat k$$. Then $$K^2v = k\times(k\times v) = k(k\cdot v) - v$$, and applying $$K$$ once more, $$K^3v = k\times\big(k(k\cdot v) - v\big) = -k\times v$$. So $$K^3 = -K$$, and the powers of $$K$$ cycle with period four up to sign. Grouping the series,

$$
e^{\theta K} = I + \Big(\theta - \frac{\theta^3}{3!} + \cdots\Big)K + \Big(\frac{\theta^2}{2!} - \frac{\theta^4}{4!} + \cdots\Big)K^2 = I + \sin\theta\,K + (1 - \cos\theta)\,K^2.
$$

This is **Rodrigues' formula**, the rotation by angle $$\theta$$ about the axis $$k$$. Sanity check: $$e^{\theta K}k = k$$ (since $$Kk = k\times k = 0$$), so the axis is fixed, and on a vector $$v \perp k$$ we have $$K^2v = -v$$, so $$e^{\theta K}v = \cos\theta\, v + \sin\theta\, (k\times v)$$, a rotation by $$\theta$$ in the plane perpendicular to $$k$$. So $$\exp(\hat\omega)$$ is the rotation about $$\omega/\lvert\omega\rvert$$ by angle $$\lvert\omega\rvert$$, and the ball picture of §1.2 is literally the exponential map restricted to the ball of radius $$\pi$$ in $$\mathfrak{so}(3) \cong \mathbb{R}^3$$. It is surjective (every rotation has an axis) and injective on the open ball, and it glues antipodal points of the boundary sphere.

**$$SE(2)$$ and driving in circles.** Take $$\xi = \begin{pmatrix} \omega J & v \\ 0 & 0\end{pmatrix}$$ with $$\omega \neq 0$$. Its powers are $$\xi^k = \begin{pmatrix} (\omega J)^k & (\omega J)^{k-1}v \\ 0 & 0\end{pmatrix}$$ for $$k \ge 1$$, so

$$
e^{\xi} = \begin{pmatrix} e^{\omega J} & Vv \\ 0 & 1\end{pmatrix}, \qquad V = \sum_{k\ge 1}\frac{(\omega J)^{k-1}}{k!} = (\omega J)^{-1}\big(e^{\omega J} - I\big) = \frac{1}{\omega}\begin{pmatrix} \sin\omega & -(1 - \cos\omega) \\ 1 - \cos\omega & \sin\omega\end{pmatrix}.
$$

(For the last step, $$(\omega J)^{-1} = -\frac{1}{\omega}J$$, and multiply it out.) The one-parameter subgroup $$t\mapsto e^{t\xi}$$ is a car moving at constant speed with a constant steering angle: it drives along a circular arc. Take $$v = (1, 0)$$ and $$\omega = \pi$$. After time $$1$$ the car has turned by $$\pi$$, and $$Vv = \frac{1}{\pi}(\sin\pi, 1 - \cos\pi) = (0, \frac{2}{\pi})$$. That's right: it drove a half circle of length $$1$$, so of radius $$\frac{1}{\pi}$$, and ended up a diameter $$\frac{2}{\pi}$$ to the left of where it started, facing backwards. As $$\omega \to 0$$, $$V \to I$$ and the arc straightens into a line, as it should.

This example shows something easy to miss. The one-parameter subgroups of $$SE(2)$$ are circular arcs, not straight lines, even though "rotate at constant rate while translating at constant rate" sounds like it should give a straight-line translation plus a rotation. The translation velocity $$v$$ is measured in the car's frame, which keeps turning.

**$$\exp$$ need not be surjective.** Even for connected groups. In $$SL(2)$$, consider $$g = \begin{pmatrix} -2 & 0 \\ 0 & -\tfrac12\end{pmatrix}$$. If $$g = e^A$$ with $$A$$ real and traceless, the eigenvalues of $$A$$ are $$\pm\lambda$$ with $$\lambda$$ real, or $$\pm i\mu$$, or $$0, 0$$. In the first case the eigenvalues of $$e^A$$ are $$e^{\pm\lambda} > 0$$. In the second they are $$e^{\pm i\mu}$$, of modulus $$1$$. In the third, $$A$$ is nilpotent and $$e^A = I + A$$ has both eigenvalues equal to $$1$$. None of these is $$\{-2, -\tfrac12\}$$, so $$g$$ is not an exponential. (It is a product of two exponentials, which is enough for most purposes.) For compact connected groups like $$SO(n)$$, $$\exp$$ is always surjective.

### 3.4] Baker–Campbell–Hausdorff: the bracket determines the group locally

If $$\exp(A + B) \neq \exp(A)\exp(B)$$, what is $$\log\big(\exp(A)\exp(B)\big)$$? Let's expand to second order:

$$
e^Ae^B = \Big(I + A + \tfrac12A^2\Big)\Big(I + B + \tfrac12B^2\Big) + O(3) = I + A + B + \tfrac12A^2 + AB + \tfrac12B^2 + O(3).
$$

If we try $$C = A + B + \tfrac12[A, B]$$, then

$$
e^C = I + C + \tfrac12C^2 + O(3) = I + A + B + \tfrac12(AB - BA) + \tfrac12(A^2 + AB + BA + B^2) + O(3),
$$

which matches exactly. Continuing the computation gives the **Baker–Campbell–Hausdorff formula**

$$
\log\big(e^Ae^B\big) = A + B + \tfrac12[A, B] + \tfrac1{12}[A, [A, B]] - \tfrac1{12}[B, [A, B]] + \cdots,
$$

where every term after $$A + B$$ is an iterated bracket (Hall, Ch. 5). The fact that *only brackets* appear is the real content. It means that near the identity, the group multiplication is completely determined by the Lie algebra. Two Lie groups with the same Lie algebra are locally the same group. (Globally they can differ: $$SO(3)$$ and the unit quaternions $$S^3$$ have the same Lie algebra, and $$S^3$$ wraps twice around $$SO(3)$$.)

A concrete use: compose a rotation by a small angle $$a$$ about $$x$$ with a rotation by a small angle $$b$$ about $$y$$. The BCH formula gives a single rotation vector

$$
aL_x + bL_y + \tfrac12 ab\,[L_x, L_y] + \cdots = aL_x + bL_y + \tfrac12 ab\,L_z + \cdots,
$$

so to first order the rotation vectors add, and the first correction is a twist about $$z$$ of size $$\frac{ab}{2}$$. In robotics and in rotation-averaging problems this formula is used constantly. I like it because it makes the slogan "the Lie algebra is the group, linearized" precise: the algebra is a vector space, where adding is easy, and BCH tells us the price of pretending the group is one too.

---

## 4] The adjoint representation

### 4.1] Conjugation and $$\mathrm{Ad}$$

Left-invariant fields were defined using left translation. What happens if we translate on the right instead, or compare the two? The natural tool is conjugation $$C_g(h) = ghg^{-1}$$. It fixes $$e$$, so its differential at $$e$$ maps $$\mathfrak{g}$$ to itself:

$$
\mathrm{Ad}_g = d(C_g)_e: \mathfrak{g} \to \mathfrak{g}.
$$

For matrix groups, $$C_g$$ is the restriction of the linear map $$H \mapsto gHg^{-1}$$, so

$$
\mathrm{Ad}_g(A) = gAg^{-1}.
$$

$$\mathrm{Ad}_g$$ is an invertible linear map, and $$\mathrm{Ad}_{gh} = \mathrm{Ad}_g\mathrm{Ad}_h$$, so $$g\mapsto\mathrm{Ad}_g$$ is a homomorphism $$G \to GL(\mathfrak{g})$$, the **adjoint representation**. It also intertwines the exponential: since $$C_g$$ is a homomorphism, it maps one-parameter subgroups to one-parameter subgroups, and $$g\,e^{tA}g^{-1} = e^{t\,gAg^{-1}}$$.

Differentiating once more, at $$g = e$$ in the direction $$A$$,

$$
\frac{d}{dt}\Big|_{t=0} e^{tA}Be^{-tA} = AB - BA = [A, B],
$$

so the derivative of $$\mathrm{Ad}$$ is $$\mathrm{ad}_A = [A, \cdot\,]$$, and the two are related by $$\mathrm{Ad}_{e^A} = e^{\mathrm{ad}_A}$$. This gives yet another reading of the bracket: $$[A, B]$$ is the rate at which $$B$$ changes when we conjugate it by the flow of $$A$$. It is the Lie derivative $$\mathcal{L}_{X^A}X^B$$ of Manifold (4) §3.1, transported to the identity.

### 4.2] Example: changing frames in $$SO(3)$$

For a rotation $$R \in SO(3)$$ and any vectors, $$R(a\times b) = (Ra)\times(Rb)$$ (rotations preserve the cross product). Then for every $$v$$,

$$
R\hat\omega R^\top v = R\big(\omega\times R^\top v\big) = R\omega\times v, \qquad\text{so}\qquad \mathrm{Ad}_R(\hat\omega) = \widehat{R\omega}.
$$

The adjoint action of a rotation on angular velocities is just rotating the axis. This is the formula that converts between two ways of describing a spinning body. If $$R(t)$$ is the orientation of a body, then $$\dot R$$ is in $$T_{R}SO(3) = R\,\mathfrak{so}(3) = \mathfrak{so}(3)\,R$$, and we can write it either as

$$
\dot R = R\,\hat\Omega_{\text{body}} \qquad\text{or}\qquad \dot R = \hat\omega_{\text{space}}\,R.
$$

The first expresses the angular velocity in the body's own frame (what a gyroscope bolted to the body measures), the second in the fixed lab frame. They are related by $$\hat\omega_{\text{space}} = R\hat\Omega_{\text{body}}R^\top = \mathrm{Ad}_R(\hat\Omega_{\text{body}})$$, that is, $$\omega_{\text{space}} = R\,\Omega_{\text{body}}$$. Left-invariant fields describe motion in body coordinates, right-invariant fields describe it in space coordinates, and $$\mathrm{Ad}$$ translates between them.

### 4.3] Invariant inner products, and a bridge to metrics

If an inner product on $$\mathfrak{g}$$ is invariant under every $$\mathrm{Ad}_g$$, we can spread it over $$G$$ by left translation and the result is also invariant under right translation, a **bi-invariant metric**. For $$SO(n)$$, the Frobenius inner product $$\langle A, B\rangle = \mathrm{tr}(A^\top B)$$ works:

$$
\langle gAg^\top, gBg^\top\rangle = \mathrm{tr}\big(gA^\top g^\top gBg^\top\big) = \mathrm{tr}\big(A^\top B\big).
$$

For a bi-invariant metric, the geodesics through $$e$$ turn out to be exactly the one-parameter subgroups, so the group exponential of this post agrees with the Riemannian exponential map defined via geodesics in the [connection post]({% post_url 2026-02-13-Manifold(X+1)-connection %}). On a general Lie group there is no bi-invariant metric (for $$SE(n)$$ there is none), and the two exponentials differ. What a metric is, and why the choice matters, is the subject of the [next post on Riemannian metrics]({% post_url 2026-02-24-Manifold(X)-metric %}).

---

## 5] Computation and examples

Matrix groups give us the computations; the matrix *sets* that fail to be groups teach us just as much. The two non-examples promised in §1.2 are the symmetric and the symmetric positive definite matrices, and the second is everywhere in applications.

### 5.1] Symmetric matrices

Why is $$\mathrm{Sym}(n)$$ not a Lie group under multiplication? The quick answer from §1.2 is that it isn't closed: the product of two symmetric matrices is symmetric exactly when they commute. It also contains singular matrices (the zero matrix, for a start), so it isn't even inside $$GL(n)$$.

The Lie algebra gives a deeper reason, and it explains why we can't rescue the situation by restricting to invertible or positive definite symmetric matrices either. Suppose some subgroup of $$GL(n)$$ made only of symmetric matrices were a Lie group with $$I$$ as its identity. Its tangent space at $$I$$ would consist of symmetric matrices (derivatives of curves of symmetric matrices are symmetric), and by §2.3 it would have to be closed under the commutator. But for symmetric $$S_1$$ and $$S_2$$,

$$
[S_1, S_2]^\top = (S_1S_2 - S_2S_1)^\top = S_2S_1 - S_1S_2 = -[S_1, S_2],
$$

so the commutator of two symmetric matrices is *skew*-symmetric. For it to be symmetric as well it must vanish, so all the tangent vectors would commute, and only a commutative family of symmetric matrices could form a Lie group. Here is the picture I keep in mind: if we move from $$I$$ along a pure stretch in one direction and then a pure stretch in a different direction, the commutator loop of §2.3 does not return to $$I$$, and its first-order gap is a rotation. Stretches don't close up among themselves; their failure to commute leaks into the rotations.

In fact $$\mathfrak{gl}(n)$$ splits as

$$
\mathfrak{gl}(n) = \mathfrak{so}(n) \oplus \mathrm{Sym}(n), \qquad A = \tfrac{A - A^\top}{2} + \tfrac{A + A^\top}{2},
$$

with $$[\mathfrak{so}, \mathfrak{so}] \subseteq \mathfrak{so}$$, $$[\mathfrak{so}, \mathrm{Sym}] \subseteq \mathrm{Sym}$$, and $$[\mathrm{Sym}, \mathrm{Sym}] \subseteq \mathfrak{so}$$ (each of these is a one-line transpose check like the one above). The rotations form a subalgebra, the stretches don't. This is the same split as the decomposition $$A = S + K$$ we're about to see in §5.2.1, and it will explain the structure of $$\mathrm{SPD}(n)$$ in §5.2.4.

---

### 5.2] Symmetric Positive Definite (SPD) Matrix

#### 5.2.1] Definition and Geometric Intuition

Let's start with the real case. A real matrix $$A \in \mathbb{R}^{n \times n}$$ is called **positive definite** if

$$
x^\top A x > 0 \quad \text{for all } x \neq 0.
$$

Perhaps a necessary clarification here: a positive definite matrix is __NOT__ necessarily symmetric. What actually happens is, say we write $$A$$ as

$$
A = S + K
$$

where

$$
S = \frac{A + A^\top}{2}, \qquad
K = \frac{A - A^\top}{2}.
$$

Here $$S$$ is symmetric and $$K$$ is skew-symmetric (this is the splitting $$\mathfrak{gl}(n) = \mathrm{Sym}(n) \oplus \mathfrak{so}(n)$$ from §5.1). Now compute, simply by linearity:

$$
x^\top A x = x^\top S x + x^\top K x.
$$

Notice that for any skew-symmetric matrix $$K$$,

$$
x^\top K x = 0,
$$

because $$x^\top Kx$$ is a number, so it equals its own transpose $$x^\top K^\top x = -x^\top Kx$$. Therefore,

$$
x^\top A x = x^\top S x.
$$

This means that the quadratic form only "sees" the symmetric part. Consequently, if $$x^\top A x > 0$$ for all $$x \neq 0$$, then the symmetric part $$S$$ is positive definite. Hence, positive definiteness does NOT force $$A$$ to be symmetric. It only forces the symmetric part of $$A$$ to be positive definite. On the other hand, we can add any skew-symmetric matrix to a _symmetric_ positive definite matrix and the quadratic form will not change at all. $$A$$ can definitely be non-symmetric. For example, $$A = \begin{pmatrix} 1 & 1 \\ -1 & 1\end{pmatrix}$$ has $$x^\top Ax = x_1^2 + x_2^2$$.

It's also true that because the value of the "test" depends entirely on the symmetric part, many mathematicians find it cleaner to simply define positive definiteness for symmetric matrices only.

For many textbooks it's typically required that a PD matrix to be also symmetric. That's because it has very strong structure, like real positive eigenvalues, orthogonal diagonalization, and it thus defines an inner product and a Riemannian metric (we will come back to this later on), etc. Without symmetry, eigenvalues can be complex, matrix may not be diagonalizable, and the spectral theory breaks. So in analysis and geometry, "positive definite matrix" is usually defined to mean __symmetric__ positive definite. That's sometimes also a convention.

The geometric intuition for the fact of skew-symmetric matrix adding no effects on the quadratic form is that skew-symmetric part represents an __infinitesimal rotation__ (an element of $$\mathfrak{so}(n)$$, in the language of §2). And rotations do not change $$x^\top Ax$$ because quadratic forms measure "energy" or "stretching", and rotations don't stretch, they just spin. More precisely, $$Kx$$ is always perpendicular to $$x$$, so moving $$x$$ along $$Kx$$ doesn't change its length to first order. $$S$$ controls stretching, and $$K$$ controls rotation; the quadratic form only detects stretching.

Another definition of positive definite is to require 
* 1. $$A$$ symmetric,
* 2. All eigenvalues are positive

where symmetry is explicitly added as part of the definition (just by condition 2 we do NOT necessarily obtain $$x^\top Ax \geq 0$$: the matrix $$\begin{pmatrix} 1 & 10 \\ 0 & 1\end{pmatrix}$$ has both eigenvalues equal to $$1$$, but $$x = (1, -1)$$ gives $$x^\top Ax = 1 - 10 + 1 = -8$$).

So in practice, people define:

$$
\mathrm{Sym}(n) = \{ A \mid A^\top = A, A \in \mathbb{R}^{n \times n} \}
$$

and then set up the following

$$
\mathrm{SPD}(n)
= \{ A \in \mathrm{Sym}(n) \mid A > 0 \}.
$$

Thus SPD means Symmetric Positive Definite, where the "S" is mostly for clarity and convention.

Finally, to complicate/complete the story a little bit more, for complex matrices, for $$z^* M z$$ to be real and positive, $$M$$ must be Hermitian (the complex analogue of symmetry, I'll not expand here).

---

#### 5.2.2] Geometry of SPD Matrices

Let

$$
\mathrm{SPD}(n)
= \{ A \in \mathbb{R}^{n \times n} \mid A^\top = A,\; A > 0 \}.
$$

First of all, is $$\mathrm{SPD}$$ a group? 

The answer is no. Why? Because 

- Under addition: the sum of two SPD matrices is SPD, but there is no identity element ($$0$$ is not positive definite) and no additive inverses ($$-A$$ is negative definite).
- Under multiplication: it is not closed (product not symmetric: if $$A, B \in \mathrm{SPD}(n)$$, then in general $$AB \notin \mathrm{SPD}(n)$$; it is symmetric only when $$A$$ and $$B$$ commute). Consequently, the space of symmetric positive definite ($$\mathrm{SPD}$$) matrices is __not__ a Lie group under multiplication, and §5.1 showed that no amount of trimming would make it one.

However, notice that $$GL(n)$$ is a Lie group, and 

$$
\mathrm{SPD}(n)
= \mathrm{GL}(n) / \mathrm{O}(n).
$$

Consequently, although it's not a Lie group, it is indeed 

- A smooth manifold of dimension $$\frac{n(n+1)}{2}$$
- A Riemannian symmetric space

I'll explain the quotient in §5.2.4, after settling the topology.

---

#### 5.2.3] What topology?

Given that we claim it's a manifold, you may wonder what topology we are using here. Specifically, we identify symmetric matrices with vectors in the Euclidean space $$\mathbb{R}^{n(n+1)/2}$$ (one coordinate for each entry on or above the diagonal). The topology is simply the subspace topology inherited from Euclidean space.

Why then is it a manifold? Because symmetric matrices form a vector space, positive definiteness is an open condition, and eigenvalues depend continuously on entries. Concretely, $$A$$ is positive definite iff its smallest eigenvalue is positive, and the smallest eigenvalue is a continuous function of the entries, so a small perturbation of an SPD matrix stays SPD. An open subset of a vector space is a manifold of the same dimension.

In effect, $$\mathrm{SPD}$$ matrices form an open cone: if $$A$$ is SPD, so is $$cA$$ for every $$c > 0$$. And if $$A, B$$ are SPD, so is $$(1-t)A + tB$$ for $$t \in [0, 1]$$, since $$x^\top((1-t)A + tB)x$$ is a positive combination of positive numbers.

Therefore:

$$
\mathrm{SPD}(n)
$$

is an **open convex cone** in $$\mathrm{Sym}(n)$$, the vector space of symmetric matrices. Its boundary consists of the positive *semi*definite matrices that are singular, which is where covariance matrices of degenerate (low-rank) data live.

---

#### 5.2.4] $$\mathrm{SPD}(n)$$ as a quotient of $$GL(n)$$

Here is how the identity $$\mathrm{SPD}(n) = GL(n)/O(n)$$ works. The group $$GL(n)$$ acts on $$\mathrm{SPD}(n)$$ by **congruence**,

$$
g\cdot P = gPg^\top.
$$

This is an action ($$g\cdot(h\cdot P) = ghPh^\top g^\top = (gh)\cdot P$$), and it preserves $$\mathrm{SPD}(n)$$ because $$x^\top gPg^\top x = (g^\top x)^\top P(g^\top x) > 0$$ for $$x \neq 0$$. Statistically, if $$x$$ has covariance $$P$$, then $$gx$$ has covariance $$gPg^\top$$, so congruence is "change of linear coordinates on the data".

- *The action is transitive.* Every $$P \in \mathrm{SPD}(n)$$ has a symmetric positive square root $$P^{1/2}$$ (diagonalize $$P = Q\Lambda Q^\top$$ and take $$Q\Lambda^{1/2}Q^\top$$), and $$P^{1/2}\cdot I = P^{1/2}P^{1/2} = P$$. So every SPD matrix is reached from $$I$$.
- *The stabilizer of $$I$$ is $$O(n)$$.* $$g\cdot I = gg^\top = I$$ exactly when $$g$$ is orthogonal.

So the map $$GL(n) \to \mathrm{SPD}(n)$$, $$g \mapsto gg^\top$$, is surjective and constant on each coset $$gO(n)$$ (since $$gQ(gQ)^\top = gg^\top$$), and two matrices have the same image iff they lie in the same coset. That is the bijection $$GL(n)/O(n) \cong \mathrm{SPD}(n)$$, and with the quotient manifold structure it is a diffeomorphism (Lee, Ch. 21). Dimensions agree: $$n^2 - \frac{n(n-1)}{2} = \frac{n(n+1)}{2}$$.

At the level of tangent spaces, this is the splitting of §5.1. The tangent space of $$GL(n)$$ at $$I$$ is $$\mathfrak{gl}(n) = \mathfrak{so}(n)\oplus\mathrm{Sym}(n)$$. The $$\mathfrak{so}(n)$$ part is tangent to the stabilizer $$O(n)$$, so it doesn't move $$I$$ at all, and the $$\mathrm{Sym}(n)$$ part is what's left: $$T_I\,\mathrm{SPD}(n) = \mathrm{Sym}(n)$$, as it must be for an open subset of $$\mathrm{Sym}(n)$$. The relations $$[\mathfrak{so}, \mathfrak{so}] \subseteq \mathfrak{so}$$, $$[\mathfrak{so}, \mathrm{Sym}]\subseteq\mathrm{Sym}$$ and $$[\mathrm{Sym}, \mathrm{Sym}]\subseteq\mathfrak{so}$$ are what make the quotient a **symmetric space**: there is an extra symmetry $$P \mapsto P^{-1}$$ fixing $$I$$ and reversing every direction at $$I$$ (on tangent vectors at $$I$$ it is $$S \mapsto -S$$).

Finally, the matrix exponential restricted to $$\mathrm{Sym}(n)$$ is a bijection onto $$\mathrm{SPD}(n)$$. If $$S = Q\,\mathrm{diag}(s_i)\,Q^\top$$, then $$e^S = Q\,\mathrm{diag}(e^{s_i})\,Q^\top$$ is SPD, and every SPD matrix has a unique symmetric logarithm (take $$\log$$ of the eigenvalues). In fact it is a diffeomorphism, so $$\mathrm{SPD}(n)$$ is diffeomorphic to the vector space $$\mathbb{R}^{n(n+1)/2}$$. Note that this $$\exp$$ is not the exponential map of any Lie group in the sense of §3 ($$\mathrm{Sym}(n)$$ is not a Lie algebra under the commutator). It is, however, the Riemannian exponential map at $$I$$ for the affine-invariant metric, which is how it reappears in the [metric post]({% post_url 2026-02-24-Manifold(X)-metric %}) and in [GeoMumble (5)]({% post_url 2026-02-26-GeoMumble(5)-spd %}).

One last twist. Although $$\mathrm{SPD}(n)$$ is not a Lie group under matrix multiplication, we can *give* it a group structure by pulling back addition through the logarithm: $$P \odot Q = \exp(\log P + \log Q)$$. This makes $$\mathrm{SPD}(n)$$ an abelian Lie group isomorphic to $$(\mathrm{Sym}(n), +)$$, and it is the structure behind the log-Euclidean metric (Arsigny et al., 2007). Whether this is a natural thing to do depends on whether we want our geometry to respect the congruence action. Mostly we do, which is why the affine-invariant metric is the canonical one.

---

## 6] Where this shows up

**jPCA and rotational dynamics.** jPCA fits neural population activity with a linear dynamical system $$\dot x = Mx$$ whose matrix is constrained to be skew-symmetric, $$M \in \mathfrak{so}(n)$$. The solution is $$x(t) = e^{tM}x(0)$$, and by §3.2, $$e^{tM}$$ is a one-parameter subgroup of $$SO(n)$$. So the fitted model says that the population state moves along an orbit of a one-parameter group of rotations: every pairwise distance and every norm is preserved, and the state just turns. Decomposing $$M$$ into $$2\times 2$$ rotation blocks (its eigenvalues come in pairs $$\pm i\omega_k$$) gives the "jPC planes", each rotating at its own frequency $$\omega_k$$. I discuss this in more detail, including the Lie-algebra view, in the [jPCA post]({% post_url 2025-08-16-Research(1)-jPCA %}).

**Optimizing over rotations and poses.** Pose estimation, camera calibration, SLAM and rotation averaging all optimize over $$SO(3)$$ or $$SE(3)$$. Optimizing directly over the nine entries of $$R$$ leaves the group after the first gradient step. The standard fix is to parametrize updates in the Lie algebra: $$R \leftarrow R\,\exp(\hat\delta)$$, with the small $$\delta \in \mathbb{R}^3$$ chosen by any unconstrained method. This stays on the group exactly, and near $$R$$ the map $$\delta\mapsto R\exp(\hat\delta)$$ is a chart by §3.2. BCH tells us how to combine updates.

**Equivariance.** Many neural network architectures (for molecules, point clouds, images) are designed to be equivariant under a group such as $$SO(3)$$ or $$SE(3)$$: rotating the input rotates the output in a predictable way. The adjoint representation of §4 is the simplest example of the kind of linear representation such networks are built from.

**Covariance matrices.** Spatial covariance matrices of EEG or ECoG signals are SPD, and classifiers that respect the geometry of $$\mathrm{SPD}(n)$$ from §5 (rather than treating the entries as a vector) work noticeably better in brain-computer interfaces. The geometry they use comes from a Riemannian metric, which is where the series goes next.

---

## 7] Summary

| Object | Definition | Matrix version | Example |
|---|---|---|---|
| Lie group $$G$$ | group + manifold, smooth operations | closed subgroup of $$GL(n)$$ | $$SO(3)$$, $$SE(2)$$ |
| Left translation | $$L_g(h) = gh$$ | $$H \mapsto gH$$ | slides $$e$$ to $$g$$ |
| Lie algebra $$\mathfrak{g}$$ | $$T_eG$$ with bracket of left-invariant fields | $$[A, B] = AB - BA$$ | $$(\mathbb{R}^3, \times) = \mathfrak{so}(3)$$ |
| One-parameter subgroup | homomorphism $$\mathbb{R}\to G$$ | $$t\mapsto e^{tA}$$ | rotation about a fixed axis, driving in a circle |
| Exponential map | $$\exp(A) = $$ time-1 flow of $$X^A$$ from $$e$$ | matrix exponential | Rodrigues' formula |
| BCH | $$\log(e^Ae^B) = A + B + \tfrac12[A, B] + \cdots$$ | | composing small rotations |
| Adjoint | $$\mathrm{Ad}_g = d(C_g)_e$$, $$\mathrm{ad}_A = [A, \cdot\,]$$ | $$gAg^{-1}$$ | body vs. space angular velocity |

The common thread is that a Lie group is a manifold where vector fields, flows and brackets from Manifold (4) are forced to be as simple as possible: they are all determined by one finite-dimensional vector space and one bilinear operation on it. The SPD matrices show the other side: a homogeneous space that is not a group, whose geometry is inherited from $$GL(n)$$ but needs one more ingredient, a choice of inner product on each tangent space, to measure distances. That ingredient is a Riemannian metric, the topic of [the next post]({% post_url 2026-02-24-Manifold(X)-metric %}).

---

## References

- B. C. Hall, *Lie Groups, Lie Algebras, and Representations*, 2nd ed. Ch. 1 (matrix Lie groups and their examples), Ch. 2 (the matrix exponential), Ch. 3 (Lie algebras, the adjoint map), Ch. 5 (the Baker–Campbell–Hausdorff formula).
- J. M. Lee, *Introduction to Smooth Manifolds*, 2nd ed. Ch. 7 (Lie groups), Ch. 8 (left-invariant vector fields and Lie algebras), Ch. 20 (the exponential map, one-parameter subgroups), Ch. 21 (homogeneous spaces and quotients by group actions).
- L. W. Tu, *An Introduction to Manifolds*, 2nd ed. Lie groups and their Lie algebras, with matrix exponential computations.
- R. M. Murray, Z. Li and S. S. Sastry, *A Mathematical Introduction to Robotic Manipulation*. Ch. 2 (rigid body motion, $$\mathfrak{so}(3)$$, $$\mathfrak{se}(3)$$, Rodrigues' formula, body and spatial velocities).
- V. Arsigny, P. Fillard, X. Pennec and N. Ayache, "Geometric means in a novel vector space structure on symmetric positive-definite matrices", *SIAM Journal on Matrix Analysis and Applications*, 2007.
- M. M. Churchland et al., "Neural population dynamics during reaching", *Nature*, 2012 (jPCA).

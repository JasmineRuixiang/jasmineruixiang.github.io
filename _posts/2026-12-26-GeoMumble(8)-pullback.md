---
layout: post
title: 'The Dance of Space: Geom/Topo/Dynam Mumble(8): Pullbacks from Scratch'
date: 2026-12-26 11:12:11
description: Pushforwards and pullbacks of vectors, covectors, metrics and forms, with worked examples and practice problems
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

Every pullback rule comes from one fact: a smooth map $$F:M\to N$$ has a linear differential $$dF_p:T_pM\to T_{F(p)}N$$. Vectors are inputs, so they travel **with** $$F$$. Anything that measures vectors (functions, covectors, metrics, forms) travels **against** $$F$$, because it measures the pushed-forward vectors at $$F(p)$$.

$$
(F^*T)_p(v_1,\dots,v_k)=T_{F(p)}\big(dF_p v_1,\dots,dF_p v_k\big)
$$

---

## 1] Each object moves in one direction, fixed by its type

Whether an object pushes forward or pulls back is fixed by what kind of object it is. Contravariant objects (vectors and anything built from them) push forward along any smooth map. Covariant objects (anything that eats vectors and returns numbers) pull back along any smooth map. Mixed objects need $$F$$ to be a diffeomorphism.

| Object | Example | Type | How it moves | Along any smooth $$F$$? |
| --- | --- | --- | --- | --- |
| Tangent vector at a point | $$\gamma'(t)\in T_{\gamma(t)}M$$ | contravariant, rank 1 | push forward: $$dF_p(v)$$ | yes |
| $$k$$-vector (bivector for $$k=2$$) | $$v\wedge w\in\Lambda^2T_pM$$ | contravariant, alternating | push forward: $$dF(v)\wedge dF(w)$$ | yes, pointwise |
| Vector field | $$\partial_\theta$$ on all of $$M$$ | contravariant, a section of $$TM$$ | push forward $$F_*X$$ | only if $$F$$ is a diffeomorphism |
| Function (0-form) | $$f(x,y)=x^2+y^2$$ | scalar | pull back: $$F^*f=f\circ F$$ | yes |
| Covector / 1-form | $$dx$$, $$y\,dx+x\,dy$$ | covariant, rank 1 | pull back: $$(F^*\alpha)(v)=\alpha(dF\,v)$$ | yes |
| Metric | $$dx^2+dy^2$$ | covariant rank 2, symmetric, positive definite | pull back: $$(F^*g)(v,w)=g(dF\,v,dF\,w)$$ | yes as a tensor; a metric only if $$F$$ is an immersion |
| Differential $$k$$-form | $$dx\wedge dy$$ | covariant rank $$k$$, alternating | pull back, same formula | yes |
| Mixed tensor | a $$(1,1)$$ tensor (pointwise linear map) | one up, one down | $$dF\circ A\circ dF^{-1}$$ | only if $$F$$ is a diffeomorphism |

Why a vector field cannot be pushed forward along a general $$F$$: if $$F$$ is not injective, two points with $$F(p)=F(q)$$ can send two different vectors to the same point. If $$F$$ is not surjective, points of $$N$$ outside the image get no vector at all. A covariant object has neither problem, because $$(F^*\omega)_p$$ only reads $$\omega$$ at the single point $$F(p)$$.

---

## 2] At a single point it is linear algebra

Fix a linear map $$L:V\to W$$ with matrix $$A$$ in bases $$\{e_i\}$$ of $$V$$ and $$\{f_a\}$$ of $$W$$, so $$(Lv)^a=A^a{}_i\,v^i$$. Dual bases are $$\{\epsilon^i\}$$ of $$V^*$$ and $$\{\phi^a\}$$ of $$W^*$$. On a manifold, $$L=dF_p$$, $$A$$ is the Jacobian $$\partial F^a/\partial x^i$$, $$e_i=\partial_i$$ and $$\epsilon^i=dx^i$$.

### Vectors push forward

$$v\mapsto Lv$$. Components: $$v^i\mapsto A^a{}_i v^i$$, a column vector multiplied by $$A$$.

### Covectors pull back

For $$\alpha\in W^*$$, define $$L^*\alpha:=\alpha\circ L\in V^*$$. This is the only way to compose: $$\alpha$$ eats vectors in $$W$$, and $$L$$ produces them from vectors in $$V$$. Components:

$$
(L^*\alpha)_i=(L^*\alpha)(e_i)=\alpha(Le_i)=\alpha_a A^a{}_i,\qquad L^*\phi^a=A^a{}_i\,\epsilon^i.
$$

So a covector is a row vector multiplied by $$A$$ on the right. $$L^*$$ is the transpose of $$L$$.

### Covariant $$k$$-tensors pull back

$$(L^*T)(v_1,\dots,v_k)=T(Lv_1,\dots,Lv_k)$$, with components $$(L^*T)_{i_1\cdots i_k}=T_{a_1\cdots a_k}A^{a_1}{}_{i_1}\cdots A^{a_k}{}_{i_k}$$. Two cases matter most:

- **Bilinear form** with matrix $$B$$ (an inner product, a metric at a point): $$[L^*B]=A^\top B\,A$$.
- **Alternating $$k$$-form:** $$L^*(\phi^{a_1}\wedge\cdots\wedge\phi^{a_k})=\sum_{i_1\lt\cdots\lt i_k}\det\big(A^{a_r}{}_{i_s}\big)\,\epsilon^{i_1}\wedge\cdots\wedge\epsilon^{i_k}$$, a sum of $$k\times k$$ minors of $$A$$. For $$k=\dim V=\dim W$$ this is $$\det A\;\epsilon^1\wedge\cdots\wedge\epsilon^n$$.

### $$k$$-vectors push forward, and pair with forms

$$\Lambda^kL(v_1\wedge\cdots\wedge v_k)=Lv_1\wedge\cdots\wedge Lv_k$$. A $$k$$-form evaluated on $$k$$ vectors is the pairing of the form with their wedge, and the two transfers are adjoint:

$$
\langle L^*\omega,\;v_1\wedge\cdots\wedge v_k\rangle=\langle\omega,\;Lv_1\wedge\cdots\wedge Lv_k\rangle.
$$

This is the whole definition of the pullback written as a duality. Contravariant and covariant objects move in opposite directions so that their pairing is preserved.

### Evaluating a $$k$$-form on $$k$$ vectors

$$(\alpha^1\wedge\cdots\wedge\alpha^k)(v_1,\dots,v_k)=\det[\alpha^i(v_j)]$$, the determinant convention used by Lee. For $$k=2$$: $$(dx^i\wedge dx^j)(a,b)=a^ib^j-a^jb^i$$.

---

## 3] On manifolds, apply the linear version at every point

Let $$F:M\to N$$ be smooth, with coordinates $$x^i$$ on $$M$$, $$y^a$$ on $$N$$, and components $$F^a=y^a\circ F$$.

1. **Differential.** $$dF_p:T_pM\to T_{F(p)}N$$ is linear, with matrix $$J^a{}_i=\partial F^a/\partial x^i(p)$$ in coordinate bases: $$dF_p(\partial_i)=\dfrac{\partial F^a}{\partial x^i}\,\partial_a\big\vert_{F(p)}$$.
2. **Pushforward of a vector.** $$F_*v:=dF_p(v)$$. For a curve, $$\gamma'(t)=d\gamma_t(\partial_t)$$.
3. **Pullback of a function.** $$F^*f:=f\circ F$$.
4. **Pullback of a covariant $$k$$-tensor field** (covector field, metric, $$k$$-form): $$(F^*T)_p:=(dF_p)^*\big(T_{F(p)}\big)$$, i.e.

   $$
   (F^*T)_p(v_1,\dots,v_k)=T_{F(p)}(dF_pv_1,\dots,dF_pv_k).
   $$

   The result is a smooth covariant $$k$$-tensor field on $$M$$, for any smooth $$F$$.

Two features carry over from the point-wise picture. The coefficients of $$T$$ are read at $$F(p)$$, not at $$p$$. And the result keeps its symmetry type: a symmetric tensor pulls back to a symmetric one, an alternating tensor to an alternating one.

---

## 4] Ten rules cover every computation

Each rule is marked with the objects it applies to. Rules 1–3, 5–7 and 9 apply to every covariant tensor. Rules 4 and 8 are about differential forms only.

1. **Linearity.** $$F^*(S+T)=F^*S+F^*T$$. *(all covariant tensors)*

2. **Function multiples.** $$F^*(f\,T)=(f\circ F)\,F^*T$$. Coefficients are evaluated at $$F(p)$$. *(all covariant tensors)*

3. **Products.** $$F^*(S\otimes T)=F^*S\otimes F^*T$$, hence $$F^*(\alpha\beta)=F^*\alpha\,F^*\beta$$ (symmetric product) and $$F^*(\alpha\wedge\beta)=F^*\alpha\wedge F^*\beta$$. *(all covariant tensors)*

4. **Commutes with $$d$$.** $$F^*(df)=d(f\circ F)$$ for functions, and $$F^*(d\omega)=d(F^*\omega)$$ for $$k$$-forms. The first is the chain rule. There is no analogue for metrics, since $$d$$ is defined only on forms. *(functions, forms)*

5. **Functoriality.** $$(G\circ F)^*=F^*\circ G^*$$ (order reverses), $$\mathrm{id}^*=\mathrm{id}$$, and for a diffeomorphism $$(F^{-1})^*=(F^*)^{-1}$$. The pushforward of a covariant tensor along a diffeomorphism is defined as $$F_*T:=(F^{-1})^*T$$. *(everything)*

6. **Basis covectors.** $$F^*(dy^a)=dF^a=\dfrac{\partial F^a}{\partial x^i}\,dx^i$$. Rules 1–3 and 6 together give the substitution recipe: replace $$y^a$$ by $$F^a(x)$$ and $$dy^a$$ by $$dF^a$$, then expand. *(all covariant tensors)*

7. **Component formulas.** 1-form: $$(F^*\alpha)_i=(\alpha_a\circ F)\,J^a{}_i$$. 2-tensor (metric): $$[F^*g]=J^\top\,(g\circ F)\,J$$; with a Euclidean target, $$(F^*g)_{ij}=\partial_iF\cdot\partial_jF$$. $$k$$-form: $$F^*(dy^{a_1}\wedge\cdots\wedge dy^{a_k})=\sum_{I}\det\big(\partial F^{a_r}/\partial x^{i_s}\big)\,dx^{i_1}\wedge\cdots\wedge dx^{i_k}$$ over increasing $$I$$; top degree with $$\dim M=\dim N$$: $$(f\circ F)\det J\;dx^1\wedge\cdots\wedge dx^n$$. *(by type)*

8. **Integration.** $$\int_\gamma\omega:=\int_{[a,b]}\gamma^*\omega$$, and $$\int_{\sigma(D)}\omega:=\int_D\sigma^*\omega$$ for a parametrized $$k$$-surface. For a diffeomorphism, $$\int_MF^*\omega=\pm\int_N\omega$$, with the sign set by orientation. *(forms)*

9. **Evaluation shortcut.** $$(F^*T)(\partial_i,\partial_j,\dots)=T(\partial_iF,\partial_jF,\dots)$$, because $$dF(\partial_i)=\partial_iF$$. *(all covariant tensors)*

10. **Inclusions restrict.** For a submanifold $$\iota:S\hookrightarrow N$$, $$\iota^*T$$ is $$T$$ restricted to tangent vectors of $$S$$. Through a parametrization, substitution enforces tangency automatically. In ambient coordinates you must impose it, as with $$\langle p,v\rangle_L=0$$ on $$\mathbb{H}^n$$. *(all covariant tensors)*

---

## 5] Metrics and 2-forms pull back by the same formula but behave differently

A metric and a 2-form are both covariant 2-tensors, so $$(F^*T)(v,w)=T(dF\,v,dF\,w)$$ defines the pullback of either. The difference is symmetry: $$g(v,w)=g(w,v)$$ while $$\omega(v,w)=-\omega(w,v)$$. Everything else follows from that.

| Question | Metric $$g$$ | 2-form $$\omega$$ |
| --- | --- | --- |
| Basis products | $$dx^i\,dx^j=dx^j\,dx^i$$ | $$dx^i\wedge dx^j=-dx^j\wedge dx^i$$, $$dx^i\wedge dx^i=0$$ |
| Matrix transforms as | $$J^\top G J$$ | $$J^\top\Omega J$$, which for top degree collapses to a factor $$\det J$$ |
| Is the pullback still the same kind of object? | Still symmetric; positive definite only if $$dF$$ is injective (immersion) | Always a valid 2-form, possibly zero |
| Commutes with $$d$$? | Not applicable | Yes: $$F^*d\omega=dF^*\omega$$ |
| What it measures | Lengths and angles: $$L(\gamma)=\int\sqrt{\gamma^*g}$$ | Signed, oriented flux or area: $$\int\sigma^*\omega$$ |
| Polar coordinates on $$\mathbb{R}^2$$ | $$dx^2+dy^2\mapsto dr^2+r^2d\theta^2$$ | $$dx\wedge dy\mapsto r\,dr\wedge d\theta$$ |

The link between them is the Riemannian volume form. In oriented coordinates, $$dV_g=\sqrt{\det g}\;dx^1\wedge\cdots\wedge dx^n$$. For polar coordinates, $$\det g=r^2$$ gives $$r\,dr\wedge d\theta$$, the same answer as pulling back $$dx\wedge dy$$. For an orientation-preserving local diffeomorphism, $$F^*(dV_g)=dV_{F^*g}$$.

---

## 6] Worked examples

### E1. One linear map, every object type

Let $$L:\mathbb{R}^2\to\mathbb{R}^3$$, $$L(x^1,x^2)=(x^1,\;x^2,\;x^1+x^2)$$, so $$A=\begin{pmatrix}1&0\\0&1\\1&1\end{pmatrix}$$, $$Le_1=(1,0,1)$$, $$Le_2=(0,1,1)$$.

**Vector.** $$L(2e_1-e_2)=(2,-1,1)$$.

**Covector** $$\alpha=dy^1+2\,dy^3$$: row $$(1,0,2)$$ times $$A$$ gives $$(3,2)$$, so $$L^*\alpha=3\,dx^1+2\,dx^2$$. Check: $$\alpha(Le_1)=1+2\cdot1=3$$.

**Inner product** (Euclidean on $$\mathbb{R}^3$$): $$A^\top A=\begin{pmatrix}2&1\\1&2\end{pmatrix}$$, so $$L^*g=2(dx^1)^2+2\,dx^1dx^2+2(dx^2)^2$$. The cross coefficient is $$2g_{12}=2$$.

**2-forms**, by minors of $$A$$ on rows $$(a,b)$$: $$L^*(dy^1\wedge dy^2)=1\cdot dx^1\wedge dx^2$$, $$L^*(dy^1\wedge dy^3)=\det\begin{pmatrix}1&0\\1&1\end{pmatrix}dx^1\wedge dx^2=dx^1\wedge dx^2$$, $$L^*(dy^2\wedge dy^3)=\det\begin{pmatrix}0&1\\1&1\end{pmatrix}dx^1\wedge dx^2=-dx^1\wedge dx^2$$.

**Bivector.** $$L(e_1\wedge e_2)=(f_1+f_3)\wedge(f_2+f_3)=f_1\wedge f_2+f_1\wedge f_3-f_2\wedge f_3$$. Its coefficients $$(1,1,-1)$$ are exactly the three numbers above: the duality $$\langle L^*\omega,e_1\wedge e_2\rangle=\langle\omega,L(e_1\wedge e_2)\rangle$$.

### E2. A function and a 1-form under polar coordinates

$$F(r,\theta)=(r\cos\theta,\,r\sin\theta)$$. Then $$F^*(x^2+y^2)=r^2$$.

By rule 6, $$F^*dx=\cos\theta\,dr-r\sin\theta\,d\theta$$ and $$F^*dy=\sin\theta\,dr+r\cos\theta\,d\theta$$. For $$\omega=-y\,dx+x\,dy$$:

$$
F^*\omega=-r\sin\theta(\cos\theta\,dr-r\sin\theta\,d\theta)+r\cos\theta(\sin\theta\,dr+r\cos\theta\,d\theta)=r^2\,d\theta.
$$

### E3. Metric and area form under polar coordinates

Squaring and adding the same two expressions:

$$
F^*(dx^2+dy^2)=(\cos^2\theta+\sin^2\theta)dr^2+2(-r\sin\theta\cos\theta+r\sin\theta\cos\theta)\,dr\,d\theta+r^2(\sin^2\theta+\cos^2\theta)d\theta^2=dr^2+r^2d\theta^2.
$$

Wedging instead: $$F^*(dx\wedge dy)=(\cos\theta\,dr-r\sin\theta\,d\theta)\wedge(\sin\theta\,dr+r\cos\theta\,d\theta)=r\cos^2\theta\,dr\wedge d\theta-r\sin^2\theta\,d\theta\wedge dr=r\,dr\wedge d\theta$$. The $$dr\wedge dr$$ and $$d\theta\wedge d\theta$$ terms vanish; $$\det J=r$$.

### E4. $$F^*$$ commutes with $$d$$, checked

Same $$F$$, $$\omega=x\,dy$$. Route 1: $$d\omega=dx\wedge dy$$, so $$F^*d\omega=r\,dr\wedge d\theta$$.

Route 2: $$F^*\omega=r\cos\theta(\sin\theta\,dr+r\cos\theta\,d\theta)=r\sin\theta\cos\theta\,dr+r^2\cos^2\theta\,d\theta$$. Then

$$
d(F^*\omega)=r(\cos^2\theta-\sin^2\theta)\,d\theta\wedge dr+2r\cos^2\theta\,dr\wedge d\theta=(2r\cos^2\theta-r\cos^2\theta+r\sin^2\theta)\,dr\wedge d\theta=r\,dr\wedge d\theta.
$$

### E5. A curve: line integral and arc length from one map

Helix $$\gamma(t)=(\cos t,\sin t,t)$$. Then $$\gamma^*dx=-\sin t\,dt$$, $$\gamma^*dy=\cos t\,dt$$, $$\gamma^*dz=dt$$.

**Form:** $$\gamma^*(x\,dy-y\,dx+dz)=(\cos^2t+\sin^2t+1)\,dt=2\,dt$$, so the integral over $$[0,2\pi]$$ is $$4\pi$$.

**Metric:** $$\gamma^*(dx^2+dy^2+dz^2)=(\sin^2t+\cos^2t+1)\,dt^2=2\,dt^2$$. Speed $$\sqrt2$$, length over $$[0,2\pi]$$ is $$2\sqrt2\,\pi$$.

The same pullback machinery gives both, but the form integrates $$\gamma^*\omega$$ directly while the length integrates $$\sqrt{\gamma^*g}$$.

### E6. The sphere: induced metric and area form

$$X(\theta,\phi)=(\sin\theta\cos\phi,\sin\theta\sin\phi,\cos\theta)$$, polar angle first. By rule 9, $$g_{ij}=X_i\cdot X_j$$, giving $$X^*\bar g=d\theta^2+\sin^2\theta\,d\phi^2$$.

For $$\omega=x\,dy\wedge dz+y\,dz\wedge dx+z\,dx\wedge dy$$, $$\omega_p(a,b)=p\cdot(a\times b)$$. Here $$X_\theta\times X_\phi=\sin\theta\,X$$, so $$X^*\omega=\sin\theta\,d\theta\wedge d\phi$$, which equals $$\sqrt{\det g}\,d\theta\wedge d\phi$$.

### E7. Functoriality reverses the order

$$F:\mathbb{R}\to\mathbb{R}^2$$, $$F(t)=(t,t^2)$$; $$G:\mathbb{R}^2\to\mathbb{R}$$, $$G(x,y)=xy$$; $$u$$ the coordinate on the target $$\mathbb{R}$$.

$$G^*du=d(xy)=y\,dx+x\,dy$$. Then $$F^*(G^*du)=t^2\,dt+t\cdot2t\,dt=3t^2\,dt$$. Directly, $$(G\circ F)(t)=t^3$$ and $$(G\circ F)^*du=d(t^3)=3t^2\,dt$$. The middle step is the book's Example 3.14.

### E8. Hyperboloid to disk, in summary

$$\psi:D\to\mathbb{H}^2\subset\mathbb{R}^{2,1}$$ is the inverse stereographic projection, $$\iota$$ the inclusion. The disk metric is $$g_D=\psi^*\iota^*g_L=(\iota\circ\psi)^*g_L=\dfrac{4(du^2+dv^2)}{(1-u^2-v^2)^2}$$ by substitution (rule 6). Equivalently, $$\phi=\psi^{-1}$$ is an isometry, $$\phi^*g_D=\iota^*g_L$$ (rule 5). Computing in ambient coordinates instead needs the tangency constraint (rule 10).

### E9. A pulled-back metric can fail to be a metric

$$\pi:\mathbb{R}^3\to\mathbb{R}^2$$, $$\pi(x,y,z)=(x,y)$$. Then $$\pi^*(dx^2+dy^2)=dx^2+dy^2$$ on $$\mathbb{R}^3$$, with no $$dz^2$$ term: it gives $$\partial_z$$ length 0. It is a symmetric 2-tensor but not a Riemannian metric, because $$d\pi$$ kills $$\partial_z$$. Meanwhile $$\pi^*(dx\wedge dy)=dx\wedge dy$$ is a perfectly good 2-form on $$\mathbb{R}^3$$.

### E10. Vector fields do not push forward along non-injective maps

$$F:\mathbb{R}\to\mathbb{R}$$, $$F(x)=x^2$$, and $$X=\partial_x$$. At $$x=1$$, $$dF(\partial_x)=2\,\partial_y\big\vert_1$$. At $$x=-1$$, $$dF(\partial_x)=-2\,\partial_y\big\vert_1$$. Two different vectors land at the same point $$y=1$$, so "$$F_*X$$" is not a vector field. The covector $$dy$$ pulls back without trouble: $$F^*dy=2x\,dx$$.

---

## 7] Practice problems

Answers are folded; try each before opening it.

**P1** *(linear)*. $$L(x^1,x^2)=(2x^1-x^2,\;x^1+3x^2)$$. Pull back (a) $$\alpha=3\,dy^1-dy^2$$, (b) $$dy^1\wedge dy^2$$, (c) the Euclidean inner product.

{% details Answer %}
$$A=\begin{pmatrix}2&-1\\1&3\end{pmatrix}$$. (a) $$3(2\,dx^1-dx^2)-(dx^1+3\,dx^2)=5\,dx^1-6\,dx^2$$. (b) $$\det A=6+1=7$$, so $$7\,dx^1\wedge dx^2$$. (c) $$A^\top A=\begin{pmatrix}5&1\\1&10\end{pmatrix}$$: $$5(dx^1)^2+2\,dx^1dx^2+10(dx^2)^2$$.
{% enddetails %}

**P2** *(functions, rule 4)*. $$f(x,y,z)=xyz$$, $$F(u,v)=(u,v,uv)$$. Compute $$F^*f$$ and $$F^*df$$ two ways.

{% details Answer %}
$$F^*f=u^2v^2$$, so $$d(F^*f)=2uv^2\,du+2u^2v\,dv$$. Other way: $$df=yz\,dx+xz\,dy+xy\,dz$$ pulls back to $$v\cdot uv\,du+u\cdot uv\,dv+uv(v\,du+u\,dv)=2uv^2\,du+2u^2v\,dv$$.
{% enddetails %}

**P3** *(1-form)*. Pull back $$x\,dx+y\,dy$$ along polar coordinates.

{% details Answer %}
$$r\,dr$$. Fastest route: $$x\,dx+y\,dy=\tfrac12d(x^2+y^2)$$, and by rule 4 its pullback is $$\tfrac12d(r^2)=r\,dr$$.
{% enddetails %}

**P4** *(top form)*. Pull back $$dx\wedge dy\wedge dz$$ along $$\Phi(r,\theta,\phi)=(r\sin\theta\cos\phi,\;r\sin\theta\sin\phi,\;r\cos\theta)$$.

{% details Answer %}
$$\det J=r^2\sin\theta$$, so $$r^2\sin\theta\;dr\wedge d\theta\wedge d\phi$$. At $$r=1$$ the factor is the sphere's $$\sin\theta$$.
{% enddetails %}

**P5** *(induced metric)*. Find the metric and area element of the graph $$F(u,v)=(u,v,h(u,v))$$.

{% details Answer %}
$$F_u=(1,0,h_u)$$, $$F_v=(0,1,h_v)$$, so $$F^*\bar g=(1+h_u^2)\,du^2+2h_uh_v\,du\,dv+(1+h_v^2)\,dv^2$$. $$\det g=1+h_u^2+h_v^2$$, area element $$\sqrt{1+h_u^2+h_v^2}\;du\,dv$$.
{% enddetails %}

**P6** *(surface integral)*. With the same graph over a region $$D$$, compute $$F^*(z\,dx\wedge dy)$$.

{% details Answer %}
$$F^*dx=du$$, $$F^*dy=dv$$, $$z\circ F=h$$. So $$F^*(z\,dx\wedge dy)=h\,du\wedge dv$$, and the flux is $$\int_Dh\,du\,dv$$: the volume under the graph.
{% enddetails %}

**P7** *(curve metric)*. Length of the helix $$\gamma(t)=(a\cos t,a\sin t,bt)$$, $$t\in[0,2\pi]$$.

{% details Answer %}
$$\gamma^*\bar g=(a^2\sin^2t+a^2\cos^2t+b^2)\,dt^2=(a^2+b^2)\,dt^2$$, so the length is $$2\pi\sqrt{a^2+b^2}$$.
{% enddetails %}

**P8** *(metric and form together)*. Cylinder $$F(\theta,z)=(\cos\theta,\sin\theta,z)$$. Pull back $$\bar g$$ and $$\omega=x\,dy\wedge dz+y\,dz\wedge dx$$.

{% details Answer %}
$$F_\theta=(-\sin\theta,\cos\theta,0)$$, $$F_z=(0,0,1)$$: $$F^*\bar g=d\theta^2+dz^2$$, a flat metric. For the form: $$x\,dy\wedge dz\mapsto\cos^2\theta\,d\theta\wedge dz$$ and $$y\,dz\wedge dx\mapsto\sin\theta\,dz\wedge(-\sin\theta\,d\theta)=\sin^2\theta\,d\theta\wedge dz$$. Total $$d\theta\wedge dz$$, matching $$\sqrt{\det g}=1$$ with the outward normal.
{% enddetails %}

**P9** *(rule 4)*. Verify $$F^*(d\omega)=d(F^*\omega)$$ for $$F(u,v)=(u+v,\;uv)$$ and $$\omega=y\,dx$$.

{% details Answer %}
$$d\omega=dy\wedge dx=-dx\wedge dy$$. $$\det J=\det\begin{pmatrix}1&1\\v&u\end{pmatrix}=u-v$$, so $$F^*d\omega=(v-u)\,du\wedge dv$$. Other side: $$F^*\omega=uv(du+dv)$$, and $$d(uv)\wedge(du+dv)=(v\,du+u\,dv)\wedge(du+dv)=(v-u)\,du\wedge dv$$.
{% enddetails %}

**P10** *(conceptual)*. For a curve $$F:\mathbb{R}\to\mathbb{R}^2$$, which of these can be transferred, in which direction, and what can you say about the result? (a) a vector field on $$\mathbb{R}^2$$; (b) a 2-form on $$\mathbb{R}^2$$; (c) the Euclidean metric; (d) $$\partial_t$$ at a point $$t$$; (e) the bivector $$\partial_x\wedge\partial_y$$ at $$F(t)$$.

{% details Answer %}
(a) No: vectors do not pull back. (b) Yes, pulls back, and the result is 0 because $$\Lambda^2T^*\mathbb{R}=0$$. (c) Pulls back to $$\lvert F'(t)\rvert^2dt^2$$, a metric exactly where $$F'(t)\ne0$$. (d) Pushes forward to $$F'(t)$$. (e) No: a bivector does not pull back. In the other direction there is nothing to transfer: $$\Lambda^2T_t\mathbb{R}=0$$, so the only bivector at $$t$$ is 0.
{% enddetails %}

**P11** *(symmetric vs alternating)*. $$F(u,v)=(v,u)$$. Pull back $$dx\,dy$$, $$dx\wedge dy$$ and $$dx^2$$.

{% details Answer %}
$$F^*(dx\,dy)=dv\,du=du\,dv$$ (unchanged). $$F^*(dx\wedge dy)=dv\wedge du=-du\wedge dv$$ (orientation reversed, $$\det J=-1$$). $$F^*(dx^2)=dv^2$$.
{% enddetails %}

**P12** *(hyperbolic)*. Using $$\gamma(t)=(t,0)$$, $$t\in[0,r]$$, compute the hyperbolic distance from the origin to $$(r,0)$$ in the Poincaré disk.

{% details Answer %}
$$\gamma^*g_D=\dfrac{4\,dt^2}{(1-t^2)^2}$$, so the length is $$\displaystyle\int_0^r\frac{2\,dt}{1-t^2}=2\tanh^{-1}r=\ln\frac{1+r}{1-r}$$. (That this radial segment is the shortest path is a separate fact.)
{% enddetails %}

**P13** *(induced metric)*. Helicoid $$F(u,v)=(u\cos v,\;u\sin v,\;v)$$.

{% details Answer %}
$$F_u=(\cos v,\sin v,0)$$, $$F_v=(-u\sin v,u\cos v,1)$$, $$F_u\cdot F_v=0$$: $$F^*\bar g=du^2+(1+u^2)\,dv^2$$.
{% enddetails %}

**P14** *(bivector duality)*. With $$L$$ from E1, compute $$\big(L^*(2\,dy^1\wedge dy^3-dy^2\wedge dy^3)\big)(e_1,e_2)$$ two ways.

{% details Answer %}
Pull back: $$2\cdot1-(-1)=3$$, so $$3\,dx^1\wedge dx^2$$, value $$3$$. Push forward: $$L(e_1\wedge e_2)=f_1\wedge f_2+f_1\wedge f_3-f_2\wedge f_3$$; pairing with the form picks the $$f_1\wedge f_3$$ and $$f_2\wedge f_3$$ coefficients: $$2\cdot1+(-1)(-1)=3$$.
{% enddetails %}

**P15** *(error spotting)*. Someone writes $$F^*(f\,dy)=f\,dF^1$$ for $$F:\mathbb{R}^2\to\mathbb{R}^2$$. What is wrong?

{% details Answer %}
Two things. The coefficient must be $$f\circ F$$, read at $$F(p)$$ (rule 2). And $$dy$$ is $$dy^2$$, so its pullback is $$dF^2$$, not $$dF^1$$. Correct: $$F^*(f\,dy)=(f\circ F)\,dF^2$$.
{% enddetails %}

---

## 8] Pitfalls that cause most wrong answers

- **Wrong direction.** Covariant objects pull back along a map into the space where they live. To put a metric on $$D$$ from $$\mathbb{H}^2$$, use a map $$D\to\mathbb{H}^2$$, or $$(\phi^{-1})^*$$.
- **Coefficient at the wrong point.** $$F^*(fT)=(f\circ F)F^*T$$; never leave $$f(y)$$ unsubstituted.
- **Cross terms in symmetric products.** In $$g=g_{ij}dx^idx^j$$ the term $$dx^1dx^2$$ appears with coefficient $$2g_{12}$$.
- **Wedge signs.** $$dx\wedge dx=0$$ and $$d\theta\wedge dr=-dr\wedge d\theta$$; collect into one ordered basis before reading off coefficients.
- **Convention factors.** With $$\omega=\tfrac12\omega_{ij}dx^i\wedge dx^j$$, $$\omega(a,b)=\omega_{ij}a^ib^j$$. Dropping the $$\tfrac12$$ doubles the answer.
- **Ambient computations without tangency.** Formulas such as $$dF(v)$$ computed from an ambient Jacobian are only meaningful for $$v$$ tangent to the submanifold.
- **Expecting a metric back.** $$F^*g$$ is positive definite only where $$dF$$ is injective.
- **Notation $$dx^i/dt$$.** It means $$dx^i(\gamma'(t))=(x^i\circ\gamma)'(t)$$, a number, not the covector $$dx^i$$ divided by anything.

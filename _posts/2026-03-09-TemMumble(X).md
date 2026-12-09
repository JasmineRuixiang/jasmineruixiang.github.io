---
layout: post
title: 'The Flow of Time: Prob/Measure/Transport/Generative Mumble(X): Entropy and Fisher Information'
date: 2026-03-10 23:36:29
description: Entropy, its convexity, Fisher information, and Perelman's entropy along Ricci flow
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

## 1] Entropy 

### 1.1] Entropy Definitions
In this sectio, I mean to clarify the relationships between **entropy**, **negative entropy**, and their convexity properties under different interpolations of probability distributions.

#### 1.1.1] Discrete Shannon Entropy

For a discrete distribution:

$$
H(p) = - \sum_i p_i \log p_i
$$

This is the original **Shannon entropy**.

---

#### 1.1.2] Differential Entropy (Continuous Case)

For a continuous density $$p(x)$$:

$$
H(p) = -\int p(x)\log p(x)\,dx
$$

This is called **differential entropy**.

Important properties:

- It **depends on the coordinate system**
- It can be **negative**
- It is **not invariant under reparameterization**

Note that this is not the continuous analogue of the discrete entropy (Shannon entropy). 

---

#### 1.1.3] Boltzmann / Gibbs Entropy

In statistical physics:

$$
S = k_B \log W
$$

where $$W$$ is the number of microstates.

In distribution form (Gibbs entropy):

$$
S = -k_B \int p(x)\log p(x)\,dx
$$

Thus, up to the constant $$k_B$$, this is the same functional as differential entropy.

---

#### 1.1.4] Negative Entropy

Negative entropy is defined as

$$
F(p) = \int p(x)\log p(x)\,dx
$$

So

- **Entropy** is concave
- **Negative entropy** is convex

---

#### 1.1.5] Relative Entropy

Relative entropy is also frequently known as and referred to by the name of Kullback Leibler (KL) Divergence:

$$
D_{KL}(p|q) = \int p(x)\log\frac{p(x)}{q(x)}dx
$$

This should be interpreted as the continuos counterpart of the discrete Shannon entropy. They are both scale invariant. I will elaborate this below. 

---

### 1.2] Mixture Interpolation of Distributions

Given two distributions $$p$$ and $$q$$, their **mixture interpolation** is

$$
\rho_t = (1-t)p + tq, \quad t \in [0,1].
$$

Interpretation:

- With probability $$1-t$$, sample from $$p$$
- With probability $$t$$, sample from $$q$$

This is a **straight line in the linear space of densities**.

---

### 1.3] Convexity Under Mixtures

#### 1.3.1] Negative Entropy is Mixture Convex

Remember the definition of the negative entropy:

$$
F(\rho) = \int \rho(x)\log \rho(x)\,dx
$$

For mixture interpolation

$$
\rho_t = (1-t)\rho_0 + t\rho_1
$$

we have

$$
F(\rho_t)
\le
(1-t)F(\rho_0) + tF(\rho_1).
$$

Therefore

**Negative entropy is convex under mixtures.**

The reason is that $$ \phi(x)=x\log x $$ is a convex function.

---

#### 1.3.2] Entropy is Mixture Concave

Differential entropy is

$$
H(\rho) = -\int \rho\log\rho.
$$

Since it is the negative of a convex functional, then

$$
H(\rho_t)
\ge
(1-t)H(\rho_0) + tH(\rho_1).
$$

Thus **Differential entropy is concave under mixtures.**

---

### 1.4] Why Differential Entropy Depends on Coordinates

Now we have a general feel about different kinds of entropy and its convexity properties, you might have a natural question as to why the differential entropy is not a continuous counterpart of the discrete Shannon entropy. Afterall, it seems to be just taking limits. Also, what does it mean to say that differential entropy is not invariant under change of variables. Let's investigate into this a little bit more. 

Let

$$
y = g(x).
$$

The density transforms according to the Jacobian:

$$
p_Y(y) = p_X(x)\left|\frac{dx}{dy}\right|.
$$

Computing the entropy after transformation gives (this is not hard; consider as a little exercise for yourself)

$$
H(Y)
= H(X) + \mathbb{E}[\log |g'(X)|].
$$

Thus differential entropy **changes under reparameterization**.

For example, let

$$
X \sim \text{Uniform}(0,1).
$$

Then, perhaps a little surprisingly, 

$$
H(X)=0.
$$

Define $$ Y=2X$$, then $$ Y\sim\text{Uniform}(0,2)$$ and thus

$$
H(Y)=\log 2
$$

This demonstrates that simply **changing the scale** changes differential entropy.

Why does this happen? Well, differential (continuous) entropy involves densities:

$$
p(x)=\frac{dP}{dx}.
$$

Since the base measure $$dx$$ depends on the coordinate system, entropy does too.

In other words, differential entropy is really **entropy relative to the Lebesgue measure**.

---

### 1.5] Coordinate-Invariant Quantities

The good news is, quantities involving **density ratios** remain invariant. For example: **KL divergence**

$$
D_{KL}(p||q) = \int p(x)\log\frac{p(x)}{q(x)}dx.
$$

Under coordinate change, Jacobians cancel:

$$
\frac{p_Y(y)}{q_Y(y)} = \frac{p_X(x)}{q_X(x)}.
$$

Thus, **KL divergence is coordinate invariant.**

---

### 1.6] Mixture Geometry vs Transport Geometry

Mixture interpolation does not move mass.

Example:

- $$p$$: Gaussian centered at $$-5$$
- $$q$$: Gaussian centered at $$5$$

Mixture interpolation produces **two bumps**, because the distributions coexist, but physical transport should produce **one bump moving across space**.

I also discussed this difference in [Mumble (4)]({% post_url 2026-03-08-TemMumble(4) %}). 

In optimal transport, particles move. If $$T(x)$$ is the optimal transport map, then

$$
x_t = (1-t)x + tT(x).
$$

The density evolves via

$$
\rho_t = ((1-t)\mathrm{Id}+tT)_\# \rho_0.
$$

This path is the **Wasserstein geodesic**.

---

### 1.7] Displacement Convexity
The subjects of the following two sections have been discussed in the previous blog and I will expand them in the next post. For now, as a review and also to reinforce our interpreation, please allow me to state the findings again: 

McCann (1997) proved that the functional (negative entropy)

$$
U(\rho) = \int \rho\log\rho
$$

is convex along Wasserstein geodesics:

$$
U(\rho_t)
\le
(1-t)U(\rho_0) + tU(\rho_1).
$$

Thus, **negative entropy is displacement convex.**

Since entropy is the negative of this functional,

$$
H(\rho) = -U(\rho),
$$

we obtain that **entropy is displacement concave.**

In summary, differnetial entropy is both mixture concave and displacement concave, and negative entropy is convex in both concepts. 

---

### 1.8] Why Displacement Convexity Matters

Mixture interpolation corresponds to **randomly choosing distributions**, where optimal transport corresponds to **moving mass in space**. 

This might sound trivial, but many physical and probabilistic dynamics follow transport geometry.

For example, the **Fokker–Planck equation**

$$
\frac{\partial \rho}{\partial t} = \nabla\cdot(\rho\nabla V)+\Delta\rho
$$

Jordan–Kinderlehrer–Otto (1998) showed:

> This PDE is the **gradient flow of entropy in Wasserstein space**.

This connects optimal transport, diffusion equations, statistical physics, and Riemannian geometry into a unified framework.

---

## 2] Fisher Information 

**Fisher information** measures how much information an observable random variable carries about an unknown parameter of a statistical model. Intuitively, it quantifies **how sensitive the probability distribution is to changes in the parameter**. As the name indicates, this concept was introduced by Ronald A. Fisher.

### 2.1] Setup and Definition

Suppose

- A random variable $$X$$ has probability density (or mass) function  

$$
p(x|\theta)
$$

- $$\theta$$ is an unknown parameter we want to estimate.

The **score function** is

$$
s(x,\theta) = \frac{\partial}{\partial \theta} \log p(x|\theta)
$$

which measures how much the **log-likelihood changes with the parameter**.

The `Fisher information` is the variance of this score:

$$
I(\theta) = \mathbb{E}\left[\left(\frac{\partial}{\partial\theta}\log p(X|\theta)\right)^2\right]
$$

where the expectation is taken over $$X \sim p(x|\theta)$$.

An equivalent form (under regularity conditions) is

$$
I(\theta) =
-\mathbb{E}\left[
\frac{\partial^2}{\partial \theta^2}\log p(X|\theta)
\right]
$$

(I'll leave it for the readers to prove it)

---

### 2.2] Intuition of Fisher Information

Think of the log likelihood function (assume $$i.i.d$$ samples):

$$
\log (L(\theta)) = \log (p(X|\theta)) = \mathbb{E}\left[\log p(X|\theta)\right]
$$

and the folloiwng two scenarios:

* 1) Low Fisher information: The likelihood is **flat** with respect to $$\theta$$: small changes in $$\theta$$ barely change the distribution and thus data tells you little about the parameter.
* 2) High Fisher information: The likelihood is **sharp** around the true value: small changes in $$\theta$$ strongly change the distribution and thus data strongly determines $$\theta$$.

Consequently, Fisher information measures **parameter identifiability from data**.

---

### 2.3] Example: Normal Mean

Let

$$
X \sim N(\mu, \sigma^2)
$$

with known $$\sigma$$ and unknown $$\mu$$. The log likelihood is

$$
\log p(x|\mu)
= -\frac{(x-\mu)^2}{2\sigma^2} + C
$$

and the derivative:

$$
\frac{\partial}{\partial \mu} \log p(x|\mu)
= \frac{x-\mu}{\sigma^2}
$$

If we square and take expectation:

$$
I(\mu)
= \mathbb{E}\left[\left(\frac{x-\mu}{\sigma^2}\right)^2\right]
= \frac{1}{\sigma^4} \mathbb{E}[(x-\mu)^2]
= \frac{1}{\sigma^2}
$$

this means that 

$$
I(\mu)=\frac{1}{\sigma^2}
$$

Notice that this is consisten with our interpretation:

- Larger variance indicates less information
- Smaller variance represents more information

---

### 2.4] Multiple Samples

For $$n \;\; i.i.d.$$ samples:

$$
I_n(\theta) = n I(\theta)
$$

Information **adds linearly with independent data**.

---

### 2.5] Connection to Estimation (Cramér–Rao Bound)

Fisher information determines the **best possible accuracy of estimators** via the **Cramér–Rao bound**:

$$
\text{Var}(\hat{\theta}) \ge \frac{1}{I_n(\theta)}
$$

**More Fisher information leads to lower possible estimation variance**.

---

### 2.6] Geometric Interpretation (Information Geometry)

In **information geometry** (A major developer of this geometric viewpoint is Shun-ichi Amari), Fisher information defines a **Riemannian metric** on the space of probability distributions.

The metric tensor is

$$
g_{ij}(\theta)
= \mathbb{E}
\left[
\frac{\partial \log p}{\partial \theta_i}
\frac{\partial \log p}{\partial \theta_j}
\right]
$$

This is called the **Fisher information metric**. The geometry of statistical models (distances, geodesics, curvature) is built from this metric.

---

### 2.7] Conceptual Summary

Fisher information measures:

- **Sensitivity of the distribution to parameters**
- **Amount of information data carries about parameters**
- **Best possible precision of estimators**
- **Riemannian metric on the statistical manifold**

---

### 2.8] Fisher Information, Grigori Perelman, and Ricci Flow


Everything in §2 so far has lived in statistics: a family $$p(x\mid\theta)$$, a parameter, an estimator. So it surprised me (a lot, the first time) that the same integral sits at the center of Grigori Perelman's 2002 work on the Ricci flow, the work that finished Hamilton's program for the Poincaré and geometrization conjectures. The history of that program is told in [The Dance of Space (6)]({% post_url 2026-03-14-GeoMumble(6)-ricci %}), and I won't retell it here. The aim of this section is narrower. I want us to see that Perelman's "entropy" is a close relative of the entropy and Fisher information of this post, and that its monotonicity along the Ricci flow is the same kind of statement as "entropy increases along the heat flow". Once the analogy is visible, the formulas stop looking like magic.

The plan is: first a version of Fisher information with no parameter in it (§2.8.1), then the classical story of entropy along the heat flow (§2.8.2), and then Perelman's two functionals, $$\mathcal F$$ and $$\mathcal W$$, read through that lens (§2.8.3 and §2.8.4).

#### 2.8.1] Fisher information without a parameter

Take a density $$\rho$$ on $$\mathbb{R}^n$$ and turn it into a statistical model by sliding it around: $$p(x\mid\theta) = \rho(x-\theta)$$, with $$\theta\in\mathbb{R}^n$$ the unknown location. This is a *location family*. The score is

$$
\frac{\partial}{\partial \theta_i}\log \rho(x-\theta) = -\frac{\partial \log\rho}{\partial x^i}(x-\theta),
$$

so by §2.6 the Fisher matrix (at $$\theta = 0$$, and by translation invariance at every $$\theta$$) is

$$
g_{ij} = \int \frac{\partial \log\rho}{\partial x^i}\,\frac{\partial \log\rho}{\partial x^j}\,\rho\,dx .
$$

Its trace no longer mentions $$\theta$$ at all:

$$
I(\rho) = \int |\nabla\log\rho|^2\,\rho\,dx = \int \frac{|\nabla\rho|^2}{\rho}\,dx = 4\int |\nabla\sqrt{\rho}|^2\,dx .
$$

(The last form uses $$\nabla\sqrt\rho = \nabla\rho/(2\sqrt\rho)$$, so $$I$$ is four times the Dirichlet energy of $$\sqrt\rho$$.) I like to read $$I(\rho)$$ as "how easy is it to locate this blob?". A sharp spike is easy to locate, and its Fisher information is large. A broad smear is hard to locate, and its Fisher information is small. This matches the flat-vs-sharp likelihood picture of §2.2.

*Example.* For $$\rho = N(0,\sigma^2 I_n)$$ we have $$\nabla\log\rho = -x/\sigma^2$$, so

$$
I(\rho) = \frac{1}{\sigma^4}\,\mathbb{E}|x|^2 = \frac{n\sigma^2}{\sigma^4} = \frac{n}{\sigma^2},
$$

which for $$n=1$$ is the $$1/\sigma^2$$ of §2.3. The vector field $$\nabla\log\rho$$ is the "score" that diffusion models learn (see the Fokker–Planck discussion at the end of [Manifold and Riemannian Geometry (4)]({% post_url 2026-03-06-Manifold(4)-VectorFields %})), and $$I(\rho)$$ is its mean squared length. So the statistician's score and the generative modeller's score are the same object, just differentiated in $$\theta$$ versus $$x$$.

#### 2.8.2] Entropy along the heat flow: de Bruijn's identity

Now let the density evolve by the heat equation on $$\mathbb{R}^n$$,

$$
\frac{\partial \rho_t}{\partial t} = \Delta\rho_t ,
$$

and assume enough decay at infinity to integrate by parts. With $$H(\rho) = -\int\rho\log\rho\,dx$$ as in §1,

$$
\frac{d}{dt}H(\rho_t) = -\int (1+\log\rho_t)\,\Delta\rho_t\,dx = \int \nabla\log\rho_t\cdot\nabla\rho_t\,dx = \int\frac{|\nabla\rho_t|^2}{\rho_t}\,dx = I(\rho_t).
$$

(The constant $$1$$ drops out because $$\int\Delta\rho_t\,dx = 0$$.) This is **de Bruijn's identity**. Usually it is stated for $$\frac{\partial \rho}{\partial t} = \frac12\Delta\rho$$, which gives $$\frac12 I$$ instead; the factor is only bookkeeping. It says two things at once: entropy never decreases along the heat flow (a baby second law), and the rate of increase is exactly the Fisher information.

There is a geometric way to say this that connects to §1.8. The heat flow is the Wasserstein gradient flow of the negative entropy $$U = \int\rho\log\rho$$ (this is worked out in detail in [Mumble (X+1)]({% post_url 2026-03-09-TemMumble(X+1) %}), §6). Along any gradient flow, the energy drops at a rate equal to the squared length of the gradient. In Otto's metric the gradient of $$U$$ at $$\rho$$ corresponds to the potential $$1+\log\rho$$, with squared length

$$
\int |\nabla(1+\log\rho)|^2\rho\,dx = I(\rho).
$$

So **Fisher information is the squared length of the Wasserstein gradient of entropy**. de Bruijn's identity is just "$$\frac{d}{dt}U = -|\mathrm{grad}\,U|^2$$" in disguise.

What about the second derivative? Write $$u = \log\rho_t$$. From the heat equation, $$\frac{\partial u}{\partial t} = \Delta u + |\nabla u|^2$$. Differentiating $$I = \int|\nabla u|^2\rho$$ and using the Bochner identity in flat space, $$\frac12\Delta|\nabla u|^2 = |\nabla^2 u|^2 + \nabla u\cdot\nabla\Delta u$$, a few integrations by parts (I'll spare the bookkeeping; every term with three derivatives cancels against another one) give

$$
\frac{d}{dt}I(\rho_t) = -2\int |\nabla^2\log\rho_t|^2\,\rho_t\,dx \;\le\; 0 .
$$

So Fisher information decreases, and entropy is a *concave* function of time along the heat flow: it rises quickly at first and then levels off.

*Example (checking both formulas).* Start from $$N(0,\sigma^2 I_n)$$. The heat flow keeps it Gaussian, $$\rho_t = N\big(0,(\sigma^2+2t)I_n\big)$$, so $$H(\rho_t) = \frac n2\log\big(2\pi e(\sigma^2+2t)\big)$$. Then

$$
\frac{d}{dt}H = \frac{n}{\sigma^2+2t} = I(\rho_t),
\qquad
\frac{d^2}{dt^2}H = -\frac{2n}{(\sigma^2+2t)^2}.
$$

On the other side, $$\nabla^2\log\rho_t = -\frac{1}{\sigma^2+2t}I_n$$, whose squared norm is $$\frac{n}{(\sigma^2+2t)^2}$$, so $$-2\int|\nabla^2\log\rho_t|^2\rho_t = -\frac{2n}{(\sigma^2+2t)^2}$$. Both match.

One more remark before we meet Perelman. If we run the same computation on a Riemannian manifold $$(M,g)$$, the Bochner identity picks up a curvature term, $$\frac12\Delta|\nabla u|^2 = |\nabla^2u|^2 + \langle\nabla u,\nabla\Delta u\rangle + \mathrm{Ric}(\nabla u,\nabla u)$$, and the result becomes

$$
\frac{d}{dt}I(\rho_t) = -2\int_M\Big(|\nabla^2\log\rho_t|^2 + \mathrm{Ric}(\nabla\log\rho_t,\nabla\log\rho_t)\Big)\rho_t\,dV .
$$

This is the first place where Ricci curvature (see [Manifold and Riemannian Geometry (X+2)]({% post_url 2026-03-15-Manifold(X+2)-curvature %})) walks into a story about entropy. It is the same Hessian-plus-Ricci combination that controls displacement convexity in the next post. Keep an eye on the shape "a Hessian squared plus Ricci", because Perelman's formulas will glue these two into a single square.

#### 2.8.3] Perelman's $$\mathcal F$$-functional

Hamilton's **Ricci flow** evolves a metric on a closed manifold $$M^n$$ by

$$
\frac{\partial g}{\partial t} = -2\,\mathrm{Ric}(g).
$$

In good coordinates $$\mathrm{Ric}$$ looks like $$-\frac12\Delta g$$ plus lower-order terms, so this is a heat equation for the metric itself: bumps in curvature diffuse away. The heat equation for densities is a gradient flow (§2.8.2), so it is natural to ask whether the Ricci flow is a gradient flow of something. Perelman's first move was to show that it is, by writing the functional down:

$$
\mathcal F(g,f) = \int_M \big(R + |\nabla f|^2\big)\,e^{-f}\,dV_g ,
$$

where $$R$$ is the scalar curvature of $$g$$ and $$f$$ is an auxiliary function. Now look at it with §2.8.1 in mind. Put $$u = e^{-f}$$ and normalize $$\int_M u\,dV = 1$$, so $$u$$ is a probability density on $$(M,g)$$. Since $$\nabla u = -u\nabla f$$,

$$
\int_M |\nabla f|^2 e^{-f}\,dV = \int_M \frac{|\nabla u|^2}{u}\,dV = I(u),
$$

and therefore

$$
\mathcal F(g,f) = \underbrace{\int_M R\,u\,dV}_{\text{average scalar curvature}} + \underbrace{I(u)}_{\text{Fisher information}} .
$$

On a flat manifold, $$\mathcal F$$ *is* the Fisher information of $$u$$. That is the bridge I promised in the title of this section.

> **Theorem (Perelman, 2002).** Let $$g(t)$$ solve the Ricci flow on a closed manifold, and let $$f(t)$$ solve
> $$
> \frac{\partial f}{\partial t} = -\Delta f + |\nabla f|^2 - R .
> $$
> Then $$\int_M e^{-f}dV$$ stays constant and
> $$
> \frac{d}{dt}\mathcal F\big(g(t),f(t)\big) = 2\int_M \big|\mathrm{Ric} + \nabla^2 f\big|^2\,e^{-f}\,dV \;\ge\; 0 .
> $$

Two quick checks make the equation for $$f$$ less mysterious. First, in terms of $$u = e^{-f}$$: $$\Delta u = u\,(|\nabla f|^2 - \Delta f)$$, so

$$
\frac{\partial u}{\partial t} = -u\,\frac{\partial f}{\partial t} = u\big(\Delta f - |\nabla f|^2 + R\big) = -\Delta u + R\,u .
$$

This is the **conjugate heat equation**, a *backward* heat equation with a potential. Second, under the Ricci flow the volume form evolves by $$\frac{\partial}{\partial t}dV = \frac12\operatorname{tr}\big(g^{-1}\tfrac{\partial g}{\partial t}\big)dV = -R\,dV$$. Hence

$$
\frac{d}{dt}\int_M u\,dV = \int_M\big(-\Delta u + Ru - Ru\big)\,dV = 0,
$$

so $$u$$ stays a probability density. The extra $$+Ru$$ in the conjugate heat equation is exactly what compensates for the volume shrinking where $$R>0$$.

I won't reproduce the proof of the monotonicity formula (it is a page of tensor calculus, done carefully in Topping's lecture notes and in Kleiner–Lott; see the references). The structure is worth seeing, though. Perelman computes the first variation of $$\mathcal F$$ under a change $$\delta g = v$$, $$\delta f = h$$, while keeping the measure $$e^{-f}dV$$ fixed, and finds

$$
\delta\mathcal F = -\int_M \big\langle v,\ \mathrm{Ric}+\nabla^2 f\big\rangle\,e^{-f}\,dV .
$$

So the steepest-ascent direction is $$v = -2(\mathrm{Ric}+\nabla^2 f)$$ (the factor $$2$$ is a normalization), and along that flow $$\frac{d}{dt}\mathcal F = 2\int|\mathrm{Ric}+\nabla^2 f|^2e^{-f}dV$$, the usual "rate equals squared gradient". The flow $$\frac{\partial g}{\partial t} = -2(\mathrm{Ric}+\nabla^2 f)$$ differs from the Ricci flow by the term $$-2\nabla^2 f = -\mathcal L_{\nabla f}\,g$$, which is a Lie derivative (§3 of [Manifold (4)]({% post_url 2026-03-06-Manifold(4)-VectorFields %})). A Lie derivative term only moves the metric along a family of diffeomorphisms, so after pulling back by the flow of $$\nabla f$$ we recover the honest Ricci flow, and $$f$$ gets transformed into the solution of the equation in the theorem. In this sense **the Ricci flow is, up to diffeomorphisms, the gradient flow of $$\mathcal F$$**.

Now put this next to §2.8.2. Along the heat flow the Fisher information changes at rate $$-2\int\big(|\nabla^2\log\rho|^2 + \mathrm{Ric}(\nabla\log\rho,\nabla\log\rho)\big)\rho$$, a Hessian squared plus a separate Ricci term. Along the Ricci flow, with $$\nabla^2 f = -\nabla^2\log u$$, Perelman's Fisher-information-plus-curvature changes at rate $$2\int|\mathrm{Ric} - \nabla^2\log u|^2u$$. The Hessian and the Ricci tensor have merged into one perfect square, and that merging is possible only because the metric is moving too. The sign flip also makes sense. The density $$u$$ solves a *backward* heat equation, so it diffuses as $$t$$ decreases. Read in the direction in which $$u$$ actually spreads out, $$\mathcal F$$ goes down, just as Fisher information goes down while a density diffuses.

The equality case is informative. $$\frac{d}{dt}\mathcal F = 0$$ exactly when $$\mathrm{Ric}+\nabla^2 f = 0$$, a **steady gradient Ricci soliton**, which is a metric that the Ricci flow only moves by diffeomorphisms. Perelman used this to rule out "steady breathers" (solutions that come back to themselves up to a diffeomorphism) other than Ricci-flat metrics on closed manifolds: going around a period would force $$\inf_f\mathcal F$$ to return to its starting value, so its derivative has to vanish along the way.

#### 2.8.4] The $$\mathcal W$$-entropy

$$\mathcal F$$ is insensitive to scale in the wrong way: it cannot tell a shrinking sphere from a static one. To handle shrinking (the situation near a singularity) Perelman introduced a scale parameter $$\tau>0$$ and the functional

$$
\mathcal W(g,f,\tau) = \int_M \Big[\tau\big(R+|\nabla f|^2\big) + f - n\Big]\,u\,dV,
\qquad u = (4\pi\tau)^{-n/2}e^{-f},\quad \int_M u\,dV = 1 .
$$

The density $$u$$ is normalized like a heat kernel at time $$\tau$$, and $$\tau$$ plays the role of a variance (or a temperature). Let's unpack it in our language. From $$\log u = -\frac n2\log(4\pi\tau) - f$$ we get $$\int f\,u\,dV = H(u) - \frac n2\log(4\pi\tau)$$, where $$H(u) = -\int u\log u\,dV$$ is the differential entropy of §1. So

$$
\mathcal W = \tau\Big(\int_M R\,u\,dV + I(u)\Big) + H(u) - \frac n2\log(4\pi\tau) - n .
$$

So $$\mathcal W$$ is "$$\tau$$ times $$\mathcal F$$, plus Shannon entropy", shifted by constants chosen to make the model case vanish. This is why the word *entropy* is more than a metaphor here. (Section 5 of Perelman's first paper is titled "A statistical analogy" and makes the thermodynamic reading explicit.)

*Example (the model case).* Take flat $$\mathbb{R}^n$$ and the heat kernel $$u = (4\pi\tau)^{-n/2}e^{-|x|^2/(4\tau)}$$, a Gaussian with covariance $$2\tau I_n$$. Then $$R = 0$$, $$I(u) = \frac{n}{2\tau}$$ by §2.8.1, and $$H(u) = \frac n2\log(4\pi e\tau) = \frac n2\log(4\pi\tau) + \frac n2$$. So

$$
\mathcal W = \tau\cdot\frac{n}{2\tau} + \frac n2\log(4\pi\tau) + \frac n2 - \frac n2\log(4\pi\tau) - n = 0 .
$$

The Gaussian is the zero point of $$\mathcal W$$, and in fact on $$\mathbb{R}^n$$ we have $$\mathcal W\ge 0$$ for every admissible $$f$$ and $$\tau$$. Minimizing $$\tau I(u) - \frac n2\log(4\pi\tau)$$ over $$\tau$$ (the minimum is at $$\tau = \frac{n}{2I(u)}$$) turns $$\mathcal W\ge0$$ into

$$
\frac{1}{2\pi e}\,e^{2H(u)/n}\cdot I(u) \;\ge\; n,
$$

which is Stam's inequality between entropy power and Fisher information, an equivalent form of the Euclidean logarithmic Sobolev inequality. So on flat space, "$$\mathcal W\ge 0$$" is a sharp functional inequality from information theory, with Gaussians as the equality case. I find this one of the nicest small facts in the whole story: Perelman's entropy, restricted to the flat case, is a statement Shannon's successors had already proved about blurring densities.

> **Theorem (Perelman, 2002).** Let $$g(t)$$ solve the Ricci flow, let $$\frac{d\tau}{dt} = -1$$, and let
> $$
> \frac{\partial f}{\partial t} = -\Delta f + |\nabla f|^2 - R + \frac{n}{2\tau}.
> $$
> Then
> $$
> \frac{d}{dt}\mathcal W = 2\tau\int_M\Big|\mathrm{Ric} + \nabla^2 f - \frac{1}{2\tau}\,g\Big|^2\,u\,dV \;\ge\; 0 .
> $$

Equality holds exactly for **shrinking gradient solitons**, $$\mathrm{Ric}+\nabla^2 f = \frac{1}{2\tau}g$$. We can check that the Gaussian fits: on flat $$\mathbb{R}^n$$ with $$f = |x|^2/(4\tau)$$ we have $$\nabla^2 f = \frac{1}{2\tau}I_n$$, so the integrand vanishes, consistent with $$\mathcal W\equiv0$$ above. The round sphere shrinking to a point under the Ricci flow is another example, with $$f$$ constant.

What did the monotonicity buy? Two things that I'll only state. Shrinking breathers must be shrinking solitons (same argument as for $$\mathcal F$$, using $$\mu(g,\tau) = \inf_f\mathcal W$$). More importantly, $$\mathcal W$$ gives the **no local collapsing theorem**: along a Ricci flow on a closed manifold on a finite time interval, there is a $$\kappa>0$$ such that whenever $$|\mathrm{Rm}|\le r^{-2}$$ on a ball of radius $$r$$ (with $$r$$ below a fixed scale), that ball has volume at least $$\kappa r^n$$. Small balls cannot become thin like a needle while curvature stays bounded. This is what lets one zoom in at a singularity and extract a meaningful limit, which was the main obstacle Hamilton's program had run into.

#### 2.8.5] The analogy, side by side

| | Heat flow on densities | Ricci flow on metrics |
|---|---|---|
| What evolves | $$\rho_t$$, by $$\frac{\partial \rho}{\partial t} = \Delta\rho$$ | $$g(t)$$, by $$\frac{\partial g}{\partial t} = -2\,\mathrm{Ric}$$, coupled to a backward heat equation for $$u$$ |
| Monotone quantity | $$H(\rho_t)$$ increases at rate $$I(\rho_t)$$ | $$\mathcal F = \int Ru + I(u)$$ and $$\mathcal W = \tau\mathcal F + H(u) + \text{const}$$ increase |
| Rate | $$\frac{d}{dt}I = -2\int\big(\lvert\nabla^2\log\rho\rvert^2 + \mathrm{Ric}(\nabla\log\rho,\nabla\log\rho)\big)\rho$$ | $$2\int\lvert\mathrm{Ric}+\nabla^2f\rvert^2u$$, and $$2\tau\int\lvert\mathrm{Ric}+\nabla^2f-\frac{g}{2\tau}\rvert^2u$$ |
| Model case | Gaussians: entropy power and Fisher information in balance | Solitons; the Gaussian soliton on $$\mathbb{R}^n$$ has $$\mathcal W = 0$$ |
| Geometric reading | heat flow is the Wasserstein gradient flow of $$\int\rho\log\rho$$ | Ricci flow is (up to diffeomorphisms) the gradient flow of $$\mathcal F$$ |

When I first read Perelman's paper, the functionals looked like they had been pulled out of a hat. Seen from this post, they are the most natural things to try: if we want a quantity that behaves under the Ricci flow the way entropy behaves under diffusion, we write down entropy and Fisher information for a density that lives on the evolving manifold, and add the curvature term needed to complete the square. The same "Hessian plus Ricci" bookkeeping is what makes entropy convex along Wasserstein geodesics, which is the subject of the next post, [Mumble (X+1)]({% post_url 2026-03-09-TemMumble(X+1) %}). (The two stories were later joined directly by McCann and Topping, who showed that super-solutions of the Ricci flow can be characterized by contraction of Wasserstein distances under the backward heat flow.)

---

## References

- T. M. Cover and J. A. Thomas, *Elements of Information Theory*, 2nd ed. Ch. 8 (differential entropy) and Ch. 17 (inequalities in information theory, including de Bruijn's identity and the entropy power inequality).
- S.-i. Amari, *Information Geometry and Its Applications*. The Fisher metric on statistical manifolds.
- G. Perelman, "The entropy formula for the Ricci flow and its geometric applications", arXiv:math/0211159 (2002). §1 ($$\mathcal F$$), §3 ($$\mathcal W$$), §4 (no local collapsing), §5 (a statistical analogy).
- B. Kleiner and J. Lott, "Notes on Perelman's papers", *Geometry & Topology* 12 (2008). Detailed proofs of the monotonicity formulas.
- P. Topping, *Lectures on the Ricci Flow*, LMS Lecture Note Series 325. An accessible account of $$\mathcal F$$, $$\mathcal W$$ and their monotonicity.
- R. J. McCann and P. Topping, "Ricci flow, entropy and optimal transportation", *American Journal of Mathematics* 132 (2010).
- C. Villani, *Optimal Transport: Old and New*. Bochner's formula and the link between Ricci curvature and entropy.

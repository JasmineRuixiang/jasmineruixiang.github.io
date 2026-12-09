---
layout: post
title: 'The Dance of Space: Geom/Topo/Dynam Mumble(6): Ricci Flow and Ricci Curvature' 
date: 2026-03-14 23:57:22
description: Introduction of Ricci flows and Ricci curvatures 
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

## 0] Introduction
Today I will cover a beautiful subject in differenetial geometry: Ricci flows and Ricci curvature. 

I highly recommend readers this [intro paper](https://differentialgeometri.wordpress.com/2022/01/13/an-illustrated-introduction-to-the-ricci-flow-third-version/) written by Gabriel Kahn. 

Generally, in Riemannian geometry, curvature measures how space bends. For instance, on a sphere, geodesics (shortest paths) come closer together compared to flat space; on a hyperbolic surface, they diverge.

Ricci curvature is a particular way of summarizing curvature: Instead of describing how all directions bend (that’s what the full __Riemann curvature tensor__ does), Ricci curvature focuses on __volume distortion__. More concretely, it tells us how the volume of a small geodesic ball deviates from the volume we'd expect in flat Euclidean space.

Intuitively, we could summarize into the following: 
> Positive Ricci curvature (like on a sphere) means geodesics tend to converge, and small balls have less volume than in flat space.
>
>Zero Ricci curvature (like in Euclidean space) means geodesics neither converge nor diverge, so volumes match Euclidean.
>
>Negative Ricci curvature (like on a hyperbolic space) means geodesics diverge, so small balls have more volume than Euclidean.

Mathematically, Ricci curvature is obtained by “tracing” the __Riemann curvature tensor__. It compresses information about how different directions curve into a symmetric 2-tensor `Ric`. 

In order to provide somewht more historical context and motivation, please indulge me in belabouring a little on the story of Poincaré conjecture, because for many Ricci flow is famous as a central tool in proving Poincaré conjecture. But even before that, let's start with a similar (many consider a precursor) theorem in 2D.

### 0.1] Classification Theorem of Surfaces

> Every closed surface is topologically equivalent to
either a sphere with $$g$$ handles (genus $$g$$) or a connected sum of projective planes.

> Every compact simply connected surface is homeomorphic to the sphere.

> any closed orientable surface of genus $$1$$ is topologically the same as a Torus.

This is a classification theorem about the topology, not the applied geometry (for geometry, please see the following two sections). 

---

### 0.2] The Uniformization Theorem
Classifies the geometries of two dimensional surfaces. As Poincaré argued:

> Any __two__ dimensional __closed__ surfaces could be defomred into one of the three following kinds of geometry with __constant curvature__, depending on the number of holes they have:
> 1) Round sphere (curvature 1) if no holes;
> 2) Flat space (curvature 0) if one hole (for example, a donut);
> 3) Hyperbolic plane (curvature -1) if more than one hole.

or 

> Every simply connected Riemann surface is conformally equivalent to exactly one of three spaces:
> 1) the 2-sphere;
> 2) the Euclidean plane;
> 3) the Hyperbolic plane.

or 

> For each __conformal class__ of metrics on a __closed__ surface, there is a special metric with _constant curvature_.

or 

> For any Riemannian metric on a __closed__ surface, there exists a __conformally equivalent__ metric with _constant curvature_, and it is __unique__ within that conformal class.

Consequently, all 2-dimensional geometries collapse into three universal models. This works because curvature in dimension 2 is very simple: the entire curvature tensor is determined by one scalar, the __Gaussian curvature__.

Note that the above is a gentler version. The actual theorem has a stronger claim (conformal transformation, and could also classify non-orientable surfaces). 

As Gabriel Kahn put in his blog, this might seem very bizarre at first glance. I was once so confused here: If the surface has no hole, should not it be a plane? If it has one hole/donut, how could it be made into a flat space?

Well, notice that the classification is towards geometry, not the underlying topology. The above confusion comes from mixing two different things:

* 1) Topology of the surface (how many holes there are / its genus)
* 2) Geometry placed on that surface (the metric and curvature)

The Uniformization Theorem is about the geometry we can put on a given topological surface, not about changing the topology into another object like a plane. What this theorem actually says is that 

> For any connected 2-dimensional surface, we can choose a metric so that its Gaussian curvature is constant everywhere. And here only the above three possibilities exist. 

If the genus is 0, then the constant curvature is positive, which corresponds to a sphere model; if genus 1, then the constant curvature is 0, which corresponds to a flat plane; if genus larger than 1, negative curvature and thus hyperbolic space. 

So the theorem says every surface admits a metric of one of these three constant curvatures. Importantly, the topology does not change but only the metric changes.

Now come back to the original confusion: Why does the sphere corresponds to “no holes”? 

Well, __a closed surface with no holes is topologically a 2-sphere__. Uniformization says we can choose a metric with constant positive curvature. The canonical model is the 2-sphere. Very importantly, this does not mean the surface becomes a plane. The plane has different topology (it is even not compact).

Remember that the Uniformalization theorem concerns only closed (compact and no boundary) surfaces, and a Euclidean plane is not compact at all. Uniformization does not change the surface into a plane or sphere. It says we can choose a metric on that same surface whose curvature is constant, and the sign of that curvature depends only on the number of holes.

Interestingly, this also reveals one subtle phenomenon when we think about why a torus can be flat. Think of the following construction:

Take a square in the plane and then glue opposite edges. This produces a torus, topologically. Then because the square came from the Euclidean plane, the metric inherited is flat everywhere. Formally this torus is

$$
\mathbb{T}^2 = \mathbb{R}^2/\mathbb{Z}^2
$$

Locally it looks exactly like the Euclidean plane, but globally the edges wrap around. A classic physical analogy is a video game map with periodic boundaries: you walk straight and eventually return to where you started (this might also be used to illustrate rational vs irrational cycling).

Also notice that compact surfaces with non-positive curvature cannot be smoothly immersed in $$\mathbb{R}^3$$. 

(Here "immersed" means isometrically, keeping the metric, and at least twice differentiable.) The reason is short. A compact surface in $$\mathbb{R}^3$$ has a point farthest from the origin, and near that point the surface sits inside a sphere touching it, so the Gaussian curvature there is at least that of the sphere, hence positive. So a compact surface in $$\mathbb{R}^3$$ always has somewhere with $$K > 0$$, and a metric with $$K \le 0$$ everywhere can't be realized.

This has to do with the isometric embedding theorems of John Nash and Mikhail Gromov, and the full story has a twist I still find hard to believe. Nash (1956) proved that every Riemannian manifold can be isometrically embedded, smoothly, in some Euclidean space $$\mathbb{R}^N$$, with $$N$$ large. So abstract metrics never ask for more than "enough room". Earlier, Nash (1954) and Kuiper (1955) had proved something much stranger: if we only ask the embedding to be $$C^1$$ (once differentiable), then any short embedding can be corrected to an isometric one, even in codimension one. In particular the flat torus *does* embed isometrically in $$\mathbb{R}^3$$ in the $$C^1$$ sense. The surface has to be corrugated at infinitely many scales, so that it is differentiable but has no curvature in the classical sense, which is how it escapes the argument above. In 2012 a group of French mathematicians (the Hévéa project) computed and rendered such a $$C^1$$ flat torus, and the pictures look like a fractal donut. Gromov later turned Nash's trick into a general method (convex integration, and the "h-principle") in *Partial Differential Relations* (1986). The moral for us: the obstruction for the flat torus is about curvature, and curvature needs two derivatives.

You might have a natural question here: aren't there donuts everywhere in coffee shops (thus in this 3D world)? The key issue is the difference between intrinsic curvature and extrinsic shape. The above statement refers to intrinsic flatness, not just the object sitting in 3D space. 

A physical donut shape in $$\mathbb{R}^3$$ is a torus embedded in space. Mathematically this is the standard Torus, but this surface is not __intrinsically__ flat.

If we compute the Gaussian curvature of the standard torus in $$\mathbb{R}^3$$, the outer side has positive curvature whereas the inner side has negative curvature. Consequently, in general the curvature is not zero.

However, here we are talking about _flat_ torus and flat surface means its Gaussian curvature is zero everywhere. For examples, Euclidean plane, cylinder, or a cone (away from the bottom). These are also called developable surfaces: we can cut them and lay them flat without stretching.

The Uniformization Theorem says a genus-1 surface admits a flat metric. It says that it's __possible__ to choose this metric, but not necessarily it has to be a uniform constant metric (Gaussian curvature is intrinsic and could be determined entirely by the choosen metric). The standard construction for such flat torus is the $$T^2 = \mathbb{R}^2 / \mathbb{Z}^2$$ from above. 

This object is intrinsically flat everywhere. The distance is just the Euclidean distance. But it __cannot be embedded smoothly into $$\mathbb{R}^3$$__ without distorting the metric.

Why this is not possible? There is a deep geometric obstruction coming from Gauss’s Theorema Egregium. This theorem says that Gaussian curvature depends only on the metric, not on how the surface sits in space. If a torus embedded in $$\mathbb{R}^3$$
were flat, then its Gaussian curvature would have to be zero everywhere. But any smooth torus embedded in $$\mathbb{R}^3$$ must have regions of positive and negative curvature, so a smooth flat embedding is impossible.

Consequently, the everyday chocolate donut works fine because it "isn't flat". It stretches the metric compared with the flat torus. That stretching creates curvature:

* outer rim: bulges (positive curvature)
* inner rim: saddle-like (negative curvature)

It lives in $$\mathbb{R}^3$$, but not with the flat metric anymore. It could have a flat metric, but then it would not live in $$\mathbb{R}^3$$ anymore. Think of trying to bend a sheet of paper: we can roll it into a cylinder without stretching, but making a donut requires stretching somewhere. Since the flat torus metric forbids stretching, it cannot be realized smoothly in $$\mathbb{R}^3$$. 

A side note: although a flat torus cannot embed smoothly in $$\mathbb{R}^3$$, it can embed in $$\mathbb{R}^4$$. This is one of the first places where higher-dimensional geometry behaves very differently. 

Also to be rigorous, even among flat metrics there are infinitely many choices. A flat torus is determined by a lattice in the plane. Instead of identifying edges of a square, we can identify edges of any parallelogram. Formally:

$$
T^2 = \mathbb{R}/\Lambda
$$

where $$\Lambda$$ is a lattice and different lattices produce different flat geometries. This parameter space is studied in _moduli space_ and _Teichmüller Theory_. 

This hints at the final subtlety we've neglected so far, on what “unique” means in the Uniformization Theorem. As we said, for a closed genus-1 surface the constant curvature must be 0, but there are many flat metrics, not just one. The uniqueness statement is within a __conformal class__, not among all metrics.

Rmemember one of our version of this theorem:

> For any Riemannian metric on a __closed__ surface, there exists a __conformally equivalent__ metric with _constant curvature_, and it is __unique__ within that __conformal class__.

So the key phrase is __conformal class__. Two metrics are conformally equivalent if they differ by scaling with a positive function:

$$
g' = e^{2u}g
$$

As conformality suggests, this preserves angles but changes lengths.

Still use the flat torus example: For a torus, the constant curvature must be 0, so the uniformization metric is flat/ 

But a torus has __infinitely many conformal classes__, and each one produces its own flat metric. Hence there are infinitely many flat torus geometries.








Finally, you might wonder why this has anything to do with our main topic today. Well, as we will learn later, the Ricci Flow evolves the metric so that the surface flows toward the uniformization metric. On a surface it essentially smooths the curvature until it becomes constant, recovering the three cases above.That is why the Uniformization Theorem is the 2-dimensional precursor to the Poincaré Conjecture program in 3 dimensions.

### 0.3] An Important Reminder
If you are still confused, I would suggest dissecting the structure/object you are consideirng into the following three components:

* 1) Topology;
* 2) The (Riemannian) Metric;
* 3) if any, the Embedding in $$\mathbb{R}^3$$

The topology could be determined by the surface classification theorem (if we know the genus, then the topology is fixed), whereas the (Riemannian) metric indicates the intrinsic geometry. And please endow me to reinforce the following:

Geometry does __NOT__ necessarily mean a shape in $$\mathbb{R}^3$$. This is perhaps a subtle point: A metric defines intrinsic geometry, meaning measurements made within the surface itself. We already saw this idea from Gauss in his Theorema Egregium: It says curvature depends only on the metric, but __not on how the surface sits in space__. Consequently, a geometry does not require an embedding into $$\mathbb{R}^3$$.

Some geometries cannot appear as smooth surfaces in $$\mathbb{R}^3$$. For example, the flat Torus exists as an intrinsic geometry but it cannot be smoothly embedded in $$\mathbb{R}^3$$. In fact, Most intrinsic geometries do not correspond to a simple shape in $$\mathbb{R}^3$$. 

Then, an embedding places the surface inside space. For example: the familiar Torus embedded in $$\mathbb{R}^3$$. This embedding induces a particular metric (from Euclidean space), which has positive and negative curvature, and that donut corresponds to one specific geometry among infinitely many possible metrics on the torus.

---

### 0.4] Thurston's Geometrization Conjecture
In dimensions $$n \geq 3$$, curvature is much more complicated. Instead of a single number $$K$$, we have the full Riemann curvature tensor, which contains many independent components. Because of this, manifolds can have wildly different curvature structures and there is no classification into just three geometries: a direct analogue of uniformization does not exist. 

The closest result is __Thurston's Geometrization Conjecture__, proved using Ricci Flow and completed by Grigori Perelman. Instead of three geometries, there are __8__ model geometries for 3-manifolds, including:

* 1) spherical geometry
* 2) Euclidean geometry
* 3) hyperbolic geometry

and several others like $$\mathbb{S}^2 \times \mathbb{R}$$, Nil, Sol, etc. A 3-manifold decomposes into pieces that each admit one of these geometries.Thus, geometrization is sometimes described as the 3-dimensional analogue of uniformization, but it is much more complicated.

Unfortunately, for higher dimensions there is no general geometric classification theorem comparable to uniformization. Instead, geometers study special problems such as: constant scalar curvature metrics, Einstein metrics, or special holonomy manifolds. 

A deep reason this happens (and one that surprises many people) is that dimension 2 is the only dimension where conformal geometry and curvature are tightly constrained, which is why Riemann surfaces are unusually rigid compared with higher-dimensional manifolds.

---

### 0.5] Poincaré Conjecture

From the previous surface classification theorem and the uniformization theorem we know that a simply connected compact surface is topologically equivalent to a sphere. Can we extend this claim to higher dimensions? Or, what about just 3D? Here's the Poincaré conjecture:

> __Poincaré Conjecture__: Any closed (compact, without boundary) and simply connected three dimensional manifold is topologically equivalent to the three dimensional sphere $$S^3$$.

The Poincaré conjecture and the higher dimensional counterparts have attracted mathematicians' interest for decades. Numerous brilliant minds are setlted upon strivng to solve it, resulting in all higher dimensions resolved except 3 by the 80s. Stephen Smale settled dimensions $$n \ge 5$$ in 1961, and Michael Freedman settled $$n = 4$$ (in the topological category) in 1982. The case $$n = 3$$, the one Poincaré actually asked about in 1904, was the last one standing.

What strikes me about this history is that the low dimension was the hard one. In high dimensions there is enough room to move things around (Smale's methods use the room to untangle handles), and in dimension 2 the uniformization theorem does everything. Dimension 3 has neither luxury. The eventual proof didn't come from topology at all. It came from a PDE that deforms the metric, and that is the story of the next two sections.

---

### 0.6] Richard Hamilton's Ricci Flow

In 1982 Richard Hamilton published "Three-manifolds with positive Ricci curvature". The idea was disarmingly simple. Uniformization tells us every surface carries a best metric, one of constant curvature. Instead of looking for that metric directly, why not start from *any* metric and let it improve itself, the way a temperature distribution relaxes to equilibrium? He proposed the evolution equation

$$
\frac{\partial g_{ij}}{\partial t} = -2\,\mathrm{Ric}_{ij},
$$

which we will study in §3 and §4. Where the Ricci curvature is positive, the metric shrinks; where it is negative, the metric expands. §4 explains in what sense this is a heat equation for the metric.

Hamilton's theorem in that paper was the first big success of the method:

> **Theorem (Hamilton, 1982).** Let $$M$$ be a closed 3-manifold carrying a metric with positive Ricci curvature. Then the volume-normalized Ricci flow starting from that metric exists for all time and converges to a metric of constant positive sectional curvature.

A closed 3-manifold with a metric of constant positive curvature is a quotient $$S^3/\Gamma$$ of the round sphere by a finite group of isometries. If $$M$$ is simply connected, then $$\Gamma$$ is trivial and $$M$$ is $$S^3$$. So Hamilton proved the Poincaré conjecture for every simply connected 3-manifold that happens to admit a metric with $$\mathrm{Ric} > 0$$. The proof is a beautiful use of the maximum principle: under the flow, the curvature becomes more and more *pinched* (the ratio of its largest to smallest eigenvalue tends to $$1$$) as it blows up, so after rescaling the manifold looks rounder and rounder.

The hypothesis $$\mathrm{Ric} > 0$$ is, of course, the whole difficulty. A general simply connected 3-manifold comes with no such metric, and when we run the flow from an arbitrary metric, it develops **singularities**: the curvature blows up somewhere in finite time, before the manifold has had a chance to become round. The standard example is the **neckpinch**. Take a 3-sphere shaped like a dumbbell, two big round bells joined by a thin neck that looks like $$S^2 \times [-1, 1]$$. In the neck, the small 2-spheres have large positive curvature, so they shrink fast (a round $$S^2$$ of radius $$r$$ has $$r^2$$ decreasing at rate $$2$$, as we compute in §4.4). The bells are big and shrink slowly. So the neck pinches off in finite time while the bells are still fat. (Angenent and Knopf later proved rigorously that this happens for rotationally symmetric dumbbells.)

Hamilton spent the next fifteen years building a program around this problem. He developed a maximum principle for tensors, a Harnack inequality for the flow (1993), compactness theorems that let us zoom in on a forming singularity and take a limit, and, together with Ivey, a pinching estimate showing that in dimension 3, wherever the curvature is large, it is mostly positive. In "Four-manifolds with positive isotropic curvature" (1997) he introduced **surgery**: when a neck is about to pinch, stop the flow, cut the neck out, glue a round cap onto each side, and restart. In dimension 2 the program is complete. Hamilton (1988) and Chow (1991) showed that the normalized Ricci flow on any closed surface converges to a metric of constant curvature, which gives a flow proof of the uniformization theorem of §0.2.

In dimension 3, two obstacles remained. The first: when we zoom in on a singularity, could the limit be something nasty that surgery can't handle? The worrying candidate was "Hamilton's cigar", a 2-dimensional steady soliton $$g = \frac{dx^2 + dy^2}{1 + x^2 + y^2}$$ (shaped like a cigar: capped at one end, and far away asymptotic to a thin flat cylinder), times a line. There is no good way to do surgery on that. The second: even if every individual surgery works, could the surgery times pile up, infinitely many in finite time, so that the flow never gets anywhere?

---

### 0.7] Obstacle and Final Puzzle by Grigori Perelman

In November 2002 Grigori Perelman, then at the Steklov Institute in St. Petersburg, posted a preprint on the arXiv called "The entropy formula for the Ricci flow and its geometric applications". Two more followed in 2003: "Ricci flow with surgery on three-manifolds" (March) and "Finite extinction time for the solutions to the Ricci flow on certain three-manifolds" (July). Together they complete Hamilton's program, and with it the proof of both the Poincaré conjecture and Thurston's geometrization conjecture. He never submitted them to a journal.

I won't pretend to explain the proof (the expositions by Kleiner–Lott and by Morgan–Tian run to hundreds of pages), but the main ideas can be described.

**Ricci flow is a gradient flow.** Perelman introduced the functional

$$
\mathcal{F}(g, f) = \int_M \big(R + \lvert\nabla f\rvert^2\big)\,e^{-f}\,dV_g ,
$$

where $$R$$ is the scalar curvature and $$f$$ is an auxiliary function. He showed that, if $$f$$ evolves by a backward heat equation alongside the metric, $$\mathcal{F}$$ is nondecreasing, and that Ricci flow is (up to diffeomorphisms) the gradient flow of $$\mathcal{F}$$. The term $$\int\lvert\nabla f\rvert^2 e^{-f}$$ is exactly the Fisher information of the density $$e^{-f}$$, which I discussed in [The Flow of Time (X)]({% post_url 2026-03-09-TemMumble(X) %}) §2.8. A scale-dependent version, the **$$\mathcal{W}$$-entropy**, is also monotone, and Perelman explicitly compared it to the entropy of statistical mechanics. §4.5 below sets this next to the entropy of the ordinary heat equation.

**No local collapsing.** From the monotonicity of $$\mathcal{W}$$, Perelman deduced that a Ricci flow on a closed manifold can't collapse: on a ball of radius $$r$$ where the curvature is at most $$r^{-2}$$, the volume is at least $$\kappa r^n$$ for a constant $$\kappa > 0$$ depending on the initial metric. The cigar times a line *is* collapsed (its cross-sections stay thin far out), so it can never appear as a blow-up limit. The first obstacle is gone.

**Canonical neighborhoods.** Using no local collapsing and Hamilton–Ivey pinching, Perelman classified what a 3-dimensional Ricci flow can look like near a point of very high curvature: after rescaling, it is close to a round neck $$S^2 \times$$ interval, to a cap (a 3-ball attached to a neck), or to a whole compact component of positive curvature. These are exactly the pieces surgery knows how to handle.

**Surgery, done carefully.** With canonical neighborhoods in hand, Perelman defined Ricci flow with surgery: when the curvature gets large, cut along thin necks, glue in standard caps, discard components that are nearly round (they are spheres or quotients of spheres), and continue. He showed that the canonical neighborhood property survives surgery and that only finitely many surgeries happen in any finite time interval. The second obstacle is gone.

**Finite extinction.** For a simply connected closed 3-manifold (more generally, one whose prime decomposition contains no aspherical pieces), the flow with surgery becomes **extinct** in finite time: everything eventually shrinks away. (Colding and Minicozzi gave an independent proof of finite extinction.) Now run the movie backwards. Every piece that disappeared was a sphere or a quotient of a sphere, and every surgery undid a connected sum or split off an $$S^2 \times S^1$$. So the original manifold is a connected sum of spherical space forms and copies of $$S^2 \times S^1$$. A simply connected one can only be $$S^3$$. That is the Poincaré conjecture.

For geometrization, Perelman also studied what happens when the flow runs forever: the manifold splits into a "thick" part, which converges to a hyperbolic metric, and a "thin" part, which is collapsed and can be shown to be a graph manifold. This is the decomposition into the model geometries of §0.4.

The verification took the community several years. Detailed expositions were written by Bruce Kleiner and John Lott, by John Morgan and Gang Tian, and by Huai-Dong Cao and Xi-Ping Zhu. Perelman was awarded the Fields Medal in 2006 and the Clay Millennium Prize in 2010, and declined both. I find it fitting that the last word on a question about topology, the shape of a space with no metric at all, came from an equation about how metrics change, and that the key new idea was an entropy.

---


## 1] Riemannian Geometry and Tensor
The Riemann tensor is written in the following way:

$$
R(X, Y)Z = \nabla_X \nabla_Y Z - \nabla_Y \nabla_X Z - \nabla_{[X, Y]} Z
$$

This tensor captures all information about curvature. Succinctly, this is a 4-tensor: $$R_{ijkl}$$. 

The above is an unfair treatment of Riemannian geometry. The full story (the curvature tensor from the connection, and how it compresses into sectional, Ricci and scalar curvature) is in [Manifold and Riemannian Geometry (X+2)]({% post_url 2026-03-15-Manifold(X+2)-curvature %}), which builds on the [connection post]({% post_url 2026-02-13-Manifold(X+1)-connection %}). Note that the two posts use opposite sign conventions for $$R$$ (this one follows Lee, that one follows do Carmo); the Ricci tensor and all the curvatures that matter below are the same in both. 

How to understand: Riemannian metric tensor informs the manifold where to expand, shrink, and curve.  How does Riemannian metric tensor relate with curvature? 


## 2] Ricci Curvature 
Based on the Riemann tensor, what is the curvature? 

To get Ricci curvature, we take a __trace__ of the Riemann tensor:

$$
Ric_{ij} = R^{k}_{ikj} = g^{kl}R_{kilj}
$$

This reduces the information down to a 2-tensor (like the metric itself). Geometrically, this represents the volume distortion of geodesic balls.


## 3] Ricci Flow
Introduced by `Richard Hamilton (1982)`, Ricci flow is a process that evolves a Riemannian metric $$g(t)$$ over time:

$$
\frac{\partial g_{ij}}{\partial t} = -2 Ric_{ij}
$$

The factor -2 is just convention (to simplify later computations; §4.2 shows that it is the normalization that makes the leading term exactly a Laplacian). We could think of this as a heat equation for geometry: Just as heat diffuses to smooth out temperature differences, Ricci flow smooths out __irregularities__ in curvature. As illustrated in the above section of Ricci curvature, we could naturally arrive at the result that positive curvature regions tend to shrink and negative curvature regions expand. Over time, the underlying geometry becomes more "regular”, like ironing out wrinkles. 

The effect of Ricci flow on curvature could be expressed in the following way. The derivative of scalar curvature $$R$$ under this flow is: 

$$
\frac{\partial R}{\partial t} = \Delta R + 2 |Ric|^2
$$

This resembles a heat equation ($$\Delta R$$) plus a positive correction. Consequently, curvature tends to diffuse out but also grows in positive-curvature regions.


#### Examples of Ricci Flow
Perhaps the simplest example is to imagine how a sphere evolves under Ricci flow. We all know that a round sphere has positive Ricci curvature. The Ricci flow equation says:

$$
\frac{\partial g_{ij}}{\partial t} = -2 Ric_{ij}
$$

Since Ricci is positive, the metric shrinks, and thus makes the sphere to contract uniformly, eventually collapsing to a point. This closely mirrors the idea that positive curvature makes geodesics converge. Under the Ricci flow, it tightens further.

Another simple example is the flat torus. Since the Ricci curvature is 0 everywhere, 

$$
\frac{\partial g_{ij}}{\partial t} = 0
$$

the torus will stay unchanged after the flow forever. This is analogous to heat diffusion on a perfectly uniform temperature field where nothing would effectively changes. 

Likewise, a hyperbolic surface has negative Ricci curvature. Consequently, under the Ricci flow, the metric would expand and the hyperbolic surface would grow larger and more uniform in curvature.

In a nutshell, irregular geometries with bumps or folds (different curvature in different regions) get “smoothed” over time. All the high-curvature “wrinkles” would get flatten out, like how heat equalizes temperature.


### Application of Ricci Flow
Poincare conjecture, Ricci flow, surgery theory, what Terrence Tao called "one of the most impressive recent achievements of modern mathematics"

Poincare conjecture: 
> Any closed 3-manifold that is simply-connected, compact, and boundless is homeomorphic to a 3-sphere. 

Specifically, Poincare conjecture in higher dimensions has been solved around 1961, and dimension 4 case has been proved by Michael Freedman who by which won Fields medal in 1986. The $$n = 3$$ case seemed really difficult to crack and it was only at 2002 that Grisha Perelman proved it using Ricci flow.

Very briefly, since a sphere has positive curvature, by applying Ricci flow through time such sphere will contract and eventually vanish (§4.4 computes when). Perelman proved a converse in the setting that matters: for a simply connected closed 3-manifold, the Ricci flow with surgery starting from *any* metric goes extinct in finite time, and a manifold that disappears this way must be built from spheres, quotients of spheres and copies of $$S^2 \times S^1$$; being simply connected leaves only $$S^3$$. §0.6 and §0.7 tell this story in more detail.

One of the most triumphant use of Ricci flow happens when Grigori Perelman (2002–2003) to prove __the Poincaré conjecture__ and the more general __Thurston geometrization conjecture__. He showed how Ricci flow with “surgery” (cutting and patching when singularities form) classifies 3-manifolds.

---

## 4] Heat Flow

Throughout this post I have called Ricci flow "a heat equation for geometry". It's time to back up that slogan. This section first recalls what makes the ordinary heat equation smooth things out, then shows in what precise sense $$\frac{\partial g}{\partial t} = -2\,\mathrm{Ric}$$ has the same structure, and where the analogy breaks.

### 4.1] What the heat equation does

The heat equation for a temperature $$u(x, t)$$ is

$$
\frac{\partial u}{\partial t} = \Delta u .
$$

Three of its properties are the ones we want to carry over.

**It kills wrinkles, fastest first.** On the circle, $$u(x, t) = e^{-k^2 t}\sin(kx)$$ is a solution for every integer $$k$$. A wrinkle of frequency $$k$$ decays at rate $$k^2$$, so the sharp, high-frequency features disappear almost instantly and the smooth, low-frequency ones linger. Any initial temperature is a sum of such modes, and after a while only the constant mode survives. On $$\mathbb{R}^n$$ the same thing appears as convolution with a Gaussian of width $$\sqrt{2t}$$.

**It obeys a maximum principle.** At a spatial maximum of $$u$$ we have $$\Delta u \le 0$$, so the maximum can't increase; at a minimum, the minimum can't decrease. Hot spots cool down and cold spots warm up. This is the property Hamilton used again and again for curvature (§0.6).

**It increases entropy.** If $$u > 0$$ is a probability density on $$\mathbb{R}^n$$ (decaying fast enough to integrate by parts), then

$$
\frac{d}{dt}\int u\log u\,dx = \int (\log u + 1)\,\Delta u\,dx = -\int \frac{\lvert\nabla u\rvert^2}{u}\,dx .
$$

So the Boltzmann entropy $$-\int u\log u$$ increases, and its rate of increase is the **Fisher information** $$\int \lvert\nabla u\rvert^2/u = \int u\,\lvert\nabla\log u\rvert^2$$ (this identity is due to de Bruijn). In [The Flow of Time (X)]({% post_url 2026-03-09-TemMumble(X) %}) Fisher information appeared as a statistical quantity. Here it is the speed at which heat flow forgets. And there is a deeper fact behind this: the heat equation is exactly the gradient flow of the entropy with respect to the Wasserstein metric of optimal transport (Jordan, Kinderlehrer and Otto, 1998), which is the geometry of [The Flow of Time (X+1)]({% post_url 2026-03-09-TemMumble(X+1) %}). In the language of [Manifold (4)]({% post_url 2026-03-06-Manifold(4)-VectorFields %}) §4.5, heat flow is the Fokker–Planck equation with no potential, i.e. a continuity equation driven by the vector field $$-\nabla\log u$$.

### 4.2] Why Ricci flow is a heat equation for the metric

At first sight $$\frac{\partial g}{\partial t} = -2\,\mathrm{Ric}$$ looks nothing like $$\frac{\partial u}{\partial t} = \Delta u$$. There is no Laplacian in sight. It is hiding inside $$\mathrm{Ric}$$. The Ricci tensor is built from second derivatives of the metric, and in well-chosen coordinates (harmonic coordinates, in which each coordinate function satisfies $$\Delta_g x^k = 0$$) it takes the form

$$
\mathrm{Ric}_{ij} = -\frac{1}{2}\,g^{kl}\,\frac{\partial^2 g_{ij}}{\partial x^k\,\partial x^l} + Q_{ij}\Big(g, \frac{\partial g}{\partial x}\Big),
$$

where $$Q_{ij}$$ only involves the metric and its *first* derivatives (quadratically). Plugging this in,

$$
\frac{\partial g_{ij}}{\partial t} = g^{kl}\,\frac{\partial^2 g_{ij}}{\partial x^k\,\partial x^l} - 2Q_{ij} ,
$$

which is a heat equation for each component $$g_{ij}$$, plus lower order terms. Now we can see where the mysterious $$-2$$ of §3 comes from. The minus sign makes the equation run *forward* like diffusion, not backward. The factor $$2$$ cancels the $$\frac12$$, so the leading term is exactly the Laplacian. With any other negative constant we would get the same flow at a different speed; $$-2$$ is the normalization that makes it "the" heat equation.

There is one subtlety, and it is not cosmetic. Ricci flow doesn't care about coordinates: if $$g(t)$$ is a solution and $$\phi$$ is a diffeomorphism, then $$\phi^*g(t)$$ is a solution too. Because of this freedom the equation is only *weakly* parabolic in general coordinates, and the standard PDE theory does not apply directly. Hamilton's 1982 proof of short-time existence needed the heavy Nash–Moser machinery. A year later DeTurck found a cleaner route: add a well-chosen Lie derivative term $$\mathcal{L}_W g$$ (the Lie derivative of [Manifold (4)]({% post_url 2026-03-06-Manifold(4)-VectorFields %}) §3.5) that fixes the coordinates, solve the resulting strictly parabolic equation, and pull back by the flow of $$W$$. I like this as an example of the Lie derivative earning its keep in a place one wouldn't expect.

### 4.3] Surfaces: a heat equation for the conformal factor

In two dimensions the analogy becomes literal. On a surface the Ricci tensor is $$\mathrm{Ric} = K g$$, with $$K$$ the Gaussian curvature, so Ricci flow reads $$\frac{\partial g}{\partial t} = -2Kg$$. The metric only gets rescaled pointwise, so it stays in its conformal class (§0.2). Write $$g(t) = e^{2u(t)}g_0$$ for a fixed background metric $$g_0$$. Then $$\frac{\partial g}{\partial t} = 2\frac{\partial u}{\partial t}\,g$$, and the flow becomes the scalar equation $$\frac{\partial u}{\partial t} = -K$$. The curvature of a conformal metric is

$$
K = e^{-2u}\big(K_0 - \Delta_{g_0}u\big),
$$

where $$K_0$$ is the curvature of $$g_0$$. So

$$
\frac{\partial u}{\partial t} = e^{-2u}\big(\Delta_{g_0} u - K_0\big).
$$

This is a nonlinear heat equation for the conformal factor $$u$$. (In two dimensions $$e^{-2u}\Delta_{g_0} = \Delta_g$$, so the leading term is the Laplacian of the current metric.) If $$g_0$$ is a flat torus, $$K_0 = 0$$ and the equation is $$\frac{\partial u}{\partial t} = e^{-2u}\Delta_{g_0}u$$: bumps in the conformal factor diffuse away and $$u$$ relaxes to a constant, i.e. to a flat metric. That is the flat torus of §0.2 being found by the flow.

Gauss–Bonnet ([GeoMumble (4)]({% post_url 2026-02-08-GeoMumble(4)-geodesics %})) tells us how the total area moves. The area element scales like the metric, $$\frac{\partial}{\partial t}dA = -2K\,dA$$, so

$$
\frac{d}{dt}\mathrm{Area} = -2\int_M K\,dA = -4\pi\chi(M) = 8\pi(\mathrm{genus} - 1).
$$

A sphere loses area at the constant rate $$8\pi$$, a torus keeps its area, and a surface of genus $$\ge 2$$ grows. For the round unit sphere, $$g(t) = (1 - 2t)\,g_0$$, so the area is $$4\pi(1 - 2t)$$, which indeed decreases at rate $$8\pi$$ and vanishes at $$t = \frac12$$. The normalized flow, which rescales to keep the area fixed, converges to constant curvature on every closed surface (Hamilton 1988, Chow 1991), and the sign of the limit is the sign of $$\chi(M)$$. That is the uniformization theorem, recovered by diffusion.

### 4.4] Diffusion plus reaction: why singularities form

If Ricci flow were *only* a heat equation, it would smooth everything and we would never need surgery. The lower order terms $$Q_{ij}$$ spoil this, and their effect is clearest in the evolution of the scalar curvature quoted in §3:

$$
\frac{\partial R}{\partial t} = \Delta R + 2\lvert\mathrm{Ric}\rvert^2 .
$$

This is a **reaction-diffusion** equation. The $$\Delta R$$ term diffuses curvature, like heat. The term $$2\lvert\mathrm{Ric}\rvert^2$$ is a source that is always nonnegative. Since $$\mathrm{Ric}$$ is a symmetric matrix with trace $$R$$, Cauchy–Schwarz on its eigenvalues gives $$\lvert\mathrm{Ric}\rvert^2 \ge R^2/n$$, so

$$
\frac{\partial R}{\partial t} \ge \Delta R + \frac{2}{n}R^2 .
$$

Now use the maximum principle on the minimum $$R_{\min}(t)$$. At a spatial minimum $$\Delta R \ge 0$$, so $$R_{\min}$$ satisfies $$\frac{d}{dt}R_{\min} \ge \frac{2}{n}R_{\min}^2$$ (in the sense of one-sided derivatives). Two consequences. First, $$R_{\min}$$ never decreases: Ricci flow never makes the most negatively curved place worse. Second, if $$R_{\min}(0) = \rho > 0$$, comparing with the ODE $$y' = \frac{2}{n}y^2$$ gives

$$
R_{\min}(t) \ge \frac{\rho}{1 - \frac{2\rho t}{n}},
$$

which blows up at $$t = \frac{n}{2\rho}$$. So a closed manifold with positive scalar curvature must develop a singularity in finite time, no matter how we choose the metric.

The round sphere shows the bound is sharp. For the round $$S^n$$ of radius $$r$$, $$\mathrm{Ric} = \frac{n-1}{r^2}g$$, so the flow keeps it round and $$\frac{d}{dt}r^2 = -2(n-1)$$, that is, $$r(t)^2 = r_0^2 - 2(n-1)t$$. It disappears at $$T = \frac{r_0^2}{2(n-1)}$$. Its scalar curvature is $$R = \frac{n(n-1)}{r^2}$$, so $$\rho = \frac{n(n-1)}{r_0^2}$$ and the bound above predicts blow-up by $$\frac{n}{2\rho} = \frac{r_0^2}{2(n-1)}$$. Exactly the same time. (For an Einstein metric $$\lvert\mathrm{Ric}\rvert^2 = R^2/n$$, so the inequality is an equality.) For the neck of §0.6, the 2-sphere factor of radius $$r$$ obeys $$\frac{d}{dt}r^2 = -2$$, which is why thin necks die first. On the other side, a hyperbolic metric has $$\mathrm{Ric} = -\frac{n-1}{r^2}g$$ and expands forever, $$r(t)^2 = r_0^2 + 2(n-1)t$$.

So the heat analogy is good but partial. Diffusion evens curvature out, the quadratic reaction term concentrates positive curvature until it blows up, and the whole difficulty of the Poincaré conjecture was to understand what the blow-up looks like.

### 4.5] Entropy for heat flow and for Ricci flow

The last parallel is the one Perelman exploited. For the heat equation, §4.1 found a monotone quantity (the entropy) whose rate of change is a Fisher information. Perelman's functional from §0.7,

$$
\mathcal{F}(g, f) = \int_M \big(R + \lvert\nabla f\rvert^2\big)\,e^{-f}\,dV_g ,
$$

is the analogue for Ricci flow. If $$g$$ evolves by Ricci flow and $$f$$ by

$$
\frac{\partial f}{\partial t} = -\Delta f + \lvert\nabla f\rvert^2 - R
$$

(a backward heat equation, chosen so that the measure $$e^{-f}dV_g$$ stays fixed in time), then

$$
\frac{d}{dt}\mathcal{F} = 2\int_M \big\lvert \mathrm{Ric} + \nabla^2 f\big\rvert^2\,e^{-f}\,dV_g \ \ge\ 0 .
$$

A few things in this formula are worth pausing on.

- On flat $$\mathbb{R}^n$$, $$R = 0$$ and $$\mathcal{F}$$ is exactly the Fisher information of the probability density $$e^{-f}$$ (when it is normalized). So $$\mathcal{F}$$ is "Fisher information plus curvature".
- $$\mathcal{F}$$ is constant exactly when $$\mathrm{Ric} + \nabla^2 f = 0$$. Such metrics are the **steady gradient Ricci solitons**, which move under the flow only by diffeomorphisms. They play the role of equilibria, like the constant temperature for the heat equation. (Hamilton's cigar from §0.6 is one of them; Perelman's companion $$\mathcal{W}$$-entropy plays the same game for *shrinking* solitons, the round sphere being the basic example.)
- The tensor $$\mathrm{Ric} + \nabla^2 f$$ is the Bakry–Émery Ricci tensor of the weighted manifold $$(M, g, e^{-f}dV)$$. It is exactly the curvature that decides whether the relative entropy is convex along Wasserstein geodesics: on such a weighted manifold, entropy is displacement convex if and only if $$\mathrm{Ric} + \nabla^2 f \ge 0$$ (von Renesse and Sturm, 2005, for $$f = 0$$; Villani, *Optimal Transport: Old and New*, Ch. 14 and 17, for the weighted version). That is the theme of [The Flow of Time (X+1)]({% post_url 2026-03-09-TemMumble(X+1) %}).

This last connection still surprises me. Two communities, one studying optimal transport and diffusion of probability measures, the other studying how metrics evolve, arrived at the same combination of Ricci curvature, a Hessian and an entropy. Ricci curvature seems to be the curvature that probability "feels".

### 4.6] Side by side

| | Heat equation | Ricci flow |
|---|---|---|
| Unknown | a function $$u$$ (temperature, density) | a metric $$g$$ |
| Equation | $$\frac{\partial u}{\partial t} = \Delta u$$ | $$\frac{\partial g}{\partial t} = -2\,\mathrm{Ric} = \Delta g + \text{lower order}$$ |
| Smoothing | high-frequency modes decay first | curvature irregularities diffuse (§4.2, §4.3) |
| Reaction | none | $$2\lvert\mathrm{Ric}\rvert^2$$ in $$\frac{\partial R}{\partial t}$$; positive curvature blows up (§4.4) |
| Equilibria | constants (harmonic functions) | Einstein metrics and Ricci solitons |
| Monotone quantity | entropy, with derivative = Fisher information | Perelman's $$\mathcal{F}$$ and $$\mathcal{W}$$ (§4.5) |
| Long-time behavior | converges to equilibrium | may form singularities; needs surgery in dimension 3 |

---

## 5] Summary

Ricci curvature is the trace of the Riemann tensor, the part of curvature that controls how the volume of small balls deviates from Euclidean space. Ricci flow, $$\frac{\partial g}{\partial t} = -2\,\mathrm{Ric}$$, uses it to move the metric, and in the right coordinates it is a heat equation for the metric with a quadratic reaction term. In two dimensions the reaction is harmless and the flow recovers the uniformization theorem. In three dimensions the reaction creates singularities, and the work of Hamilton (the flow, the maximum principle, surgery) and Perelman (entropy, no local collapsing, canonical neighborhoods, finite extinction) turned those singularities into a classification of 3-manifolds, including the Poincaré conjecture. Along the way the same entropy and Fisher information that govern diffusion of probability densities reappeared as the monotone quantities of Ricci flow.

---

## References

- R. S. Hamilton, "Three-manifolds with positive Ricci curvature", *Journal of Differential Geometry* 17 (1982), 255–306.
- R. S. Hamilton, "The Ricci flow on surfaces", in *Mathematics and General Relativity*, Contemporary Mathematics 71 (1988); B. Chow, "The Ricci flow on the 2-sphere", *Journal of Differential Geometry* 33 (1991).
- D. DeTurck, "Deforming metrics in the direction of their Ricci tensors", *Journal of Differential Geometry* 18 (1983).
- G. Perelman, "The entropy formula for the Ricci flow and its geometric applications" (arXiv:math/0211159, 2002); "Ricci flow with surgery on three-manifolds" (arXiv:math/0303109, 2003); "Finite extinction time for the solutions to the Ricci flow on certain three-manifolds" (arXiv:math/0307245, 2003).
- B. Kleiner and J. Lott, "Notes on Perelman's papers", *Geometry & Topology* 12 (2008).
- J. Morgan and G. Tian, *Ricci Flow and the Poincaré Conjecture*, Clay Mathematics Monographs 3 (2007).
- B. Chow and D. Knopf, *The Ricci Flow: An Introduction* (2004). Ch. 1 and 2 (special solutions: spheres, hyperbolic space, the cigar), Ch. 5 (surfaces).
- P. Topping, *Lectures on the Ricci Flow*, LMS Lecture Note Series 325 (2006). A short, readable introduction to Perelman's entropy.
- J. Nash, "The imbedding problem for Riemannian manifolds", *Annals of Mathematics* 63 (1956); N. Kuiper, "On $$C^1$$-isometric imbeddings I, II", *Indagationes Mathematicae* (1955); M. Gromov, *Partial Differential Relations* (1986).
- R. Jordan, D. Kinderlehrer and F. Otto, "The variational formulation of the Fokker–Planck equation", *SIAM Journal on Mathematical Analysis* 29 (1998).
- M.-K. von Renesse and K.-T. Sturm, "Transport inequalities, gradient estimates, entropy and Ricci curvature", *Communications on Pure and Applied Mathematics* 58 (2005).
- C. Villani, *Optimal Transport: Old and New* (2009). Ch. 14 (Ricci curvature, the Bakry–Émery tensor), Ch. 17 (displacement convexity).

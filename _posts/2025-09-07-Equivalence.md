---
layout: post
title: 'Equivalence: What does "being equal" represent?'
date: 2025-09-7 00:23:16
description: Compare various equivalences in set theory, topology, geometry, group theory and deep learning
series: Miscellaneous
tags: 
    - "Geometry Concepts/Tools"
    - "Topology Concepts/Tools"
categories: 
    - "Differential Geometry"
    - "Topology"
featured: false
related_posts: true
related_publications: true
citation: true
math: true
toc:
  beginning: true
  sidebar: left
---

When are two things the same? In school the answer was easy: $$2 + 2$$ and $$4$$ are the same number, and that's the end of it. Then at some point a topology teacher holds up a coffee mug and a donut and says they are "the same", and a differential geometer replies that $$x \mapsto x^3$$ is a perfectly good homeomorphism but "not the right kind of sameness". A set theorist adds that the integers and the even integers have "the same size", even though one sits strictly inside the other. Somewhere in between, a deep learning paper says a convolutional network "doesn't care" where the cat is in the image.

All of these are notions of equivalence, and for a long time I kept them in separate drawers: homeomorphism, diffeomorphism, homotopy equivalence, homomorphism and isomorphism, invariance and equivariance, cardinality and equipotence. This post is my attempt to put them in one drawer. The thread that ties them together is simple to state:

> Every notion of "sameness" is a choice of which structure we keep and which we are willing to forget.

A bijection keeps only the elements. A homeomorphism also keeps which points are near which. A diffeomorphism also keeps directions and rates. A homotopy equivalence throws away a lot (even dimension!) but keeps holes. A group isomorphism keeps the multiplication table and nothing about what the elements "are". Once we see each notion as "what is preserved", the zoo becomes a ladder, and the interesting questions become: what does each rung forget, and why would we ever want to forget it?

The plan:

1. Equivalence relations and quotients, the common language for all of this (§1).
2. Sets with no structure at all: cardinality, the Hilbert Hotel and Cantor's diagonal (§2).
3. Add nearness: homeomorphism (§3).
4. Add smoothness: diffeomorphism, and the strange story of exotic spheres (§4).
5. Relax to deformation: homotopy equivalence (§5).
6. Switch to algebra: homomorphisms and isomorphisms (§6).
7. Sameness under a group of transformations: invariance and equivariance, with CNNs as the worked example (§7).
8. A reflection on choosing what to forget (§8).

---

## 1] Equivalence relations and quotients

### 1.1] Three axioms

> **Definition.** A relation $$\sim$$ on a set $$X$$ is an **equivalence relation** if for all $$x, y, z \in X$$:
> 1. (reflexive) $$x \sim x$$;
> 2. (symmetric) $$x \sim y \Rightarrow y \sim x$$;
> 3. (transitive) $$x \sim y$$ and $$y \sim z \Rightarrow x \sim z$$.

These are exactly the properties we expect from anything we'd call "the same". A thing is the same as itself, sameness doesn't have a direction, and sameness chains. Relations that fail one of the axioms are common and useful, but they are not sameness. "Is within distance $$1$$ of" is reflexive and symmetric but not transitive ($$0$$ is close to $$0.9$$, which is close to $$1.8$$, which is not close to $$0$$). "Is less than or equal to" is reflexive and transitive but not symmetric.

The **equivalence class** of $$x$$ is $$[x] = \{y \in X : y \sim x\}$$. The key fact is that the classes cut $$X$$ into disjoint pieces.

> **Proposition.** The equivalence classes of $$\sim$$ form a partition of $$X$$: every $$x$$ lies in some class, and two classes are either equal or disjoint. Conversely, every partition of $$X$$ comes from the equivalence relation "lies in the same piece".

*Proof.* $$x \in [x]$$ by reflexivity, so the classes cover $$X$$. Suppose $$z \in [x] \cap [y]$$. For any $$w \in [x]$$, we have $$w \sim x$$, $$x \sim z$$ (symmetry), and $$z \sim y$$, so $$w \sim y$$ by transitivity and $$w \in [y]$$. Hence $$[x] \subseteq [y]$$, and by the same argument $$[y] \subseteq [x]$$. The converse is a direct check of the three axioms. $$\square$$

So "equivalence relation" and "partition" are two descriptions of one thing. I find the partition picture easier to hold: an equivalence relation is a way of drawing fences in $$X$$ and declaring that we no longer care about differences *within* a fenced region.

### 1.2] Quotients: collapsing each class to a point

Once we have the fences, we can build a new set whose points *are* the fenced regions:

$$
X/\!\sim\; = \{[x] : x \in X\}, \qquad \pi: X \to X/\!\sim, \quad \pi(x) = [x].
$$

This is the **quotient**. It is the formal version of "squint until equivalent things look identical". A few examples that come up all over this blog:

- **Clock arithmetic.** On $$\mathbb{Z}$$, set $$a \sim b$$ if $$n$$ divides $$a - b$$. The quotient $$\mathbb{Z}/n\mathbb{Z}$$ has $$n$$ points, and it is what a clock face computes with.
- **The circle.** On $$\mathbb{R}$$, set $$s \sim t$$ if $$s - t \in \mathbb{Z}$$. Every class has exactly one representative in $$[0, 1)$$, and the quotient $$\mathbb{R}/\mathbb{Z}$$ is a circle: walking along $$\mathbb{R}$$ and passing $$1$$ brings us back to where $$0$$ was.
- **Projective space.** On $$S^n$$, identify $$v \sim -v$$. The quotient is $$\mathbb{RP}^n$$, which appeared in [Manifold (1)]({% post_url 2025-08-29-Manifold(1)-definition %}) as an example of a manifold built by gluing.
- **Tangent vectors.** In [Manifold (2)]({% post_url 2025-09-17-Manifold(2)-tangent-cotangent %}), one definition of a tangent vector at $$p$$ is an equivalence class of curves through $$p$$ that have the same velocity in some chart. Two curves are "the same tangent vector" when they agree to first order, and we forget everything else about them.
- **Functions almost everywhere.** In $$L^2$$, two functions that differ only on a set of measure zero are identified. Without this quotient, $$\|f\| = 0$$ would not force $$f = 0$$. This is the reason the [Hilbert space post]({% post_url 2026-03-19-Hillbert %}) needs equivalence classes before it can even talk about a norm.
- **Homology.** In the [clique topology post]({% post_url 2026-07-01-clique-topology %}), two cycles are identified when they differ by a boundary, and the homology group is the quotient $$\ker\partial_m / \operatorname{im}\partial_{m+1}$$. Two loops that can be slid into each other across filled-in material become the same hole.

What makes quotients useful, and not just a renaming, is that functions which respect the relation pass down to them.

> **Universal property.** If $$f: X \to Y$$ satisfies $$x \sim x' \Rightarrow f(x) = f(x')$$, then there is a unique map $$\bar f: X/\!\sim\; \to Y$$ with $$\bar f \circ \pi = f$$, namely $$\bar f([x]) = f(x)$$.

The hypothesis is exactly what makes $$\bar f([x]) = f(x)$$ well defined: it can't depend on which representative we pick. For instance, $$t \mapsto (\cos 2\pi t, \sin 2\pi t)$$ takes the same value on $$t$$ and $$t + 1$$, so it descends to a map $$\mathbb{R}/\mathbb{Z} \to S^1$$, and that map is a bijection. That is the precise sense in which "$$\mathbb{R}/\mathbb{Z}$$ is a circle". We will meet this property again in §6 (the first isomorphism theorem) and in §7 (invariant functions), and in both places it does real work.

### 1.3] Isomorphism: the template behind everything below

Each section of this post follows the same template. We fix a kind of **object** (sets, topological spaces, smooth manifolds, groups) and a kind of **structure-preserving map** between them (functions, continuous maps, smooth maps, homomorphisms). Then we say:

> Two objects $$A$$ and $$B$$ are **the same** (isomorphic) if there are structure-preserving maps $$f: A \to B$$ and $$g: B \to A$$ with $$g \circ f = \mathrm{id}_A$$ and $$f \circ g = \mathrm{id}_B$$.

This is an equivalence relation for any reasonable choice of maps. Reflexivity uses the identity map, symmetry swaps $$f$$ and $$g$$, and transitivity composes: if $$f, g$$ witness $$A \cong B$$ and $$f', g'$$ witness $$B \cong C$$, then $$f' \circ f$$ and $$g \circ g'$$ witness $$A \cong C$$. All we used is that identities are allowed and that the maps can be composed.

The template is the whole story in one line: **pick the maps, and we have picked the sameness.** Weaker maps give coarser sameness. Notice the pattern also contains a trap. Asking for a structure-preserving bijection is not the same as asking for a structure-preserving map with a structure-preserving inverse, and §3 and §4 both turn on exactly this gap. Homotopy equivalence (§5) bends the template differently: it keeps the maps but relaxes "$$= \mathrm{id}$$" to "can be deformed to $$\mathrm{id}$$".

---

## 2] Sets with no structure: cardinality

### 2.1] Same size means "there is a bijection"

Start at the bottom of the ladder, with sets and arbitrary functions. A function with an inverse function is a **bijection**, so the template of §1.3 says:

> **Definition.** Two sets $$A$$ and $$B$$ are **equipotent** (have the same **cardinality**), written $$\lvert A\rvert = \lvert B\rvert$$, if there is a bijection $$A \to B$$.

For finite sets this is just counting. Pairing off the elements of $$\{a, b, c\}$$ with $$\{1, 2, 3\}$$ *is* what counting means, and the pigeonhole principle says a set with $$n$$ elements is never equipotent to one with $$m \neq n$$ elements. Every structure on the elements is forgotten: $$\{1, 2, 3\}$$ and $$\{\text{red}, \text{dog}, \pi\}$$ are the same set in this sense.

Things get strange when the sets are infinite. Here are a few bijections with $$\mathbb{N} = \{0, 1, 2, \dots\}$$:

- **The even numbers.** $$n \mapsto 2n$$ is a bijection from $$\mathbb{N}$$ onto the evens. A proper subset has the same size as the whole.
- **The integers.** Send $$n$$ to $$n/2$$ if $$n$$ is even and to $$-(n + 1)/2$$ if $$n$$ is odd. The list $$0, -1, 1, -2, 2, -3, \dots$$ hits every integer exactly once.
- **Pairs of naturals.** The Cantor pairing function
$$
\pi(m, n) = \frac{(m + n)(m + n + 1)}{2} + n
$$
is a bijection $$\mathbb{N} \times \mathbb{N} \to \mathbb{N}$$. It walks the grid along anti-diagonals: $$(0,0) \mapsto 0$$, $$(1,0) \mapsto 1$$, $$(0,1) \mapsto 2$$, $$(2,0) \mapsto 3$$, $$(1,1) \mapsto 4$$, $$(0,2) \mapsto 5$$, and so on. The term $$\frac{(m+n)(m+n+1)}{2}$$ counts the points on all earlier diagonals, and $$n$$ is the position on the current one.
- **The rationals.** Every positive rational is $$p/q$$ in lowest terms, so $$\mathbb{Q}_{>0}$$ injects into $$\mathbb{N} \times \mathbb{N}$$, which is countable. The rationals are dense in the line, and yet there are no more of them than natural numbers.

A set equipotent to $$\mathbb{N}$$ is **countably infinite**; its cardinality is written $$\aleph_0$$. The even-numbers example is the general rule, not an accident. Dedekind took it as the *definition*: a set is infinite exactly when it is equipotent to a proper subset of itself (that this agrees with the naive notion of "not finite" uses a weak form of the axiom of choice, which I'll quietly assume).

### 2.2] The Hilbert Hotel

Hilbert's way of making this concrete is a hotel with rooms numbered $$1, 2, 3, \dots$$, every one of them occupied.

**One new guest arrives.** The manager asks the guest in room $$n$$ to move to room $$n + 1$$. Everyone still has a room, and room $$1$$ is free. The map $$n \mapsto n + 1$$ is a bijection from $$\{1, 2, \dots\}$$ onto $$\{2, 3, \dots\}$$.

**A bus with infinitely many guests arrives.** Move the guest in room $$n$$ to room $$2n$$. Now all odd rooms are free, and the passenger in seat $$j$$ takes room $$2j - 1$$.

**Infinitely many buses arrive, each with infinitely many guests.** Treat the current guests as "bus $$0$$", with the guest in room $$j$$ in seat $$j$$. A guest is now labeled by a pair $$(i, j)$$ with $$i \geq 0$$ and $$j \geq 1$$, and the manager assigns room $$\pi(i, j - 1) + 1$$ using the pairing function above. Since $$\pi$$ is a bijection, every guest gets exactly one room and no room is left empty.

This bothered me the first time I saw it, because the hotel is "full" and yet always has room. The resolution is that "full" is a statement about a particular bijection between guests and rooms, and a different bijection can leave rooms free. For finite hotels the two notions coincide; for infinite ones they come apart. Size, in the sense of bijections, is blind to the subset relation.

### 2.3] Cantor's diagonal: not every infinity is the same

Does every infinite set have size $$\aleph_0$$? No, and the proof is one of the most beautiful arguments I know.

> **Theorem (Cantor).** The interval $$(0, 1)$$ is not countable.

*Proof.* Suppose $$x_1, x_2, x_3, \dots$$ were a list of every number in $$(0, 1)$$. Write each in decimal, $$x_n = 0.d_{n1} d_{n2} d_{n3} \dots$$. Build a new number $$y = 0.e_1 e_2 e_3 \dots$$ digit by digit:

$$
e_n = \begin{cases} 5 & \text{if } d_{nn} \neq 5, \\ 4 & \text{if } d_{nn} = 5. \end{cases}
$$

Then $$y$$ differs from $$x_n$$ in the $$n$$-th digit, for every $$n$$. Since the digits of $$y$$ are only $$4$$s and $$5$$s, $$y$$ has a unique decimal expansion (the ambiguity $$0.0999\ldots = 0.1000\ldots$$ only involves expansions ending in all $$0$$s or all $$9$$s), so differing in a digit really means $$y \neq x_n$$. Also $$y \in (0, 1)$$. So $$y$$ is not on the list, a contradiction. $$\square$$

The choice of $$4$$ and $$5$$ is the only fiddly part, and it is there precisely to dodge the two-expansion issue. The same idea, stripped of decimals, gives a more general statement.

> **Theorem (Cantor).** For any set $$X$$, there is no surjection $$X \to \mathcal{P}(X)$$ onto its power set. In particular $$\lvert X\rvert < \lvert \mathcal{P}(X)\rvert$$.

*Proof.* Given $$f: X \to \mathcal{P}(X)$$, let $$S = \{x \in X : x \notin f(x)\}$$. If $$S = f(s)$$ for some $$s$$, then $$s \in S \iff s \notin f(s) = S$$, which is absurd. So $$S$$ is not in the image. $$\square$$

The set $$S$$ is the diagonal number in disguise: it disagrees with $$f(x)$$ about the element $$x$$, for every $$x$$. So there is an endless tower $$\lvert\mathbb{N}\rvert < \lvert\mathcal{P}(\mathbb{N})\rvert < \lvert\mathcal{P}(\mathcal{P}(\mathbb{N}))\rvert < \cdots$$, and $$\lvert\mathcal{P}(\mathbb{N})\rvert = \lvert\mathbb{R}\rvert$$ (binary expansions turn subsets of $$\mathbb{N}$$ into reals, up to the same countable fiddling).

### 2.4] The line and the plane have the same size

Now the result that unsettled Cantor himself. First, a tool that saves us from building bijections by hand.

> **Schröder–Bernstein theorem.** If there are injections $$A \to B$$ and $$B \to A$$, then there is a bijection $$A \to B$$ (Halmos, *Naive Set Theory*).

> **Proposition.** $$\lvert\mathbb{R}\rvert = \lvert\mathbb{R}^2\rvert$$.

*Proof.* First, $$x \mapsto \tan\big(\pi(x - \tfrac12)\big)$$ is a bijection $$(0,1) \to \mathbb{R}$$, and applying it in each coordinate gives a bijection $$(0,1)^2 \to \mathbb{R}^2$$. So it is enough to compare $$(0,1)$$ and $$(0,1)^2$$.

An injection $$(0,1) \to (0,1)^2$$ is easy: $$x \mapsto (x, \tfrac12)$$.

For the other direction, write each $$x \in (0,1)$$ by its decimal expansion that does *not* end in an infinite string of $$9$$s; this expansion is unique. Given $$x = 0.a_1 a_2 a_3 \dots$$ and $$y = 0.b_1 b_2 b_3 \dots$$, interleave the digits:

$$
(x, y) \longmapsto 0.a_1 b_1 a_2 b_2 a_3 b_3 \dots
$$

The result does not end in all $$9$$s (that would need both $$x$$ and $$y$$ to), and it isn't $$0$$ (that would need $$x = y = 0$$). So it is a legitimate expansion of a number in $$(0, 1)$$, and we can read $$x$$ and $$y$$ back from the odd and even digits. That makes the map injective. Schröder–Bernstein finishes the job. $$\square$$

Cantor wrote to Dedekind in 1877, after finding this, "Je le vois, mais je ne le crois pas" ("I see it, but I don't believe it"). The reason it is hard to believe is that we instinctively feel the plane is "bigger" than the line, because it has more dimensions. The proposition says dimension is invisible at this level. Any bijection $$\mathbb{R} \to \mathbb{R}^2$$ has to be wildly discontinuous, tearing nearby points far apart. So if we want dimension to mean something, we have to keep track of nearness. That is the next rung.

(The same issue came up in [Manifold (1)]({% post_url 2025-08-29-Manifold(1)-definition %}), where giving $$\mathbb{R}^m$$ and $$\mathbb{R}^n$$ the discrete topology made every bijection a homeomorphism, and so made $$\mathbb{R}^1$$ "the same as" $$\mathbb{R}^{100}$$. The discrete topology is a way of not keeping track of nearness.)

---

## 3] Adding nearness: homeomorphism

### 3.1] Definition, and why the inverse must be continuous

> **Definition.** A **homeomorphism** between topological spaces $$X$$ and $$Y$$ is a continuous bijection $$f: X \to Y$$ whose inverse $$f^{-1}$$ is also continuous. If one exists, $$X$$ and $$Y$$ are **homeomorphic**.

Continuity is the structure being preserved: $$f$$ never tears nearby points apart. Asking for $$f^{-1}$$ to be continuous as well means $$f$$ never glues points that were apart. It is tempting to think a continuous bijection automatically has a continuous inverse, as it does for linear maps between finite-dimensional spaces. It doesn't. Take

$$
f: [0, 2\pi) \to S^1, \qquad f(t) = (\cos t, \sin t).
$$

This is continuous and bijective. But points of the circle just below $$(1, 0)$$, at angle $$2\pi - \varepsilon$$, are sent by $$f^{-1}$$ near $$2\pi$$, while $$(1, 0)$$ itself goes to $$0$$. The inverse tears the circle open at that point. And indeed the two spaces can't be homeomorphic: $$S^1$$ is compact and $$[0, 2\pi)$$ isn't, and compactness is preserved by continuous maps.

This is the trap from §1.3 in action. "Continuous bijection" does not give the template of §1.3, because the inverse map need not be in our chosen class.

### 3.2] The coffee mug and the donut

The classic picture: a coffee mug made of clay can be squeezed, without tearing or gluing, into a solid donut. The hole in the handle becomes the hole of the donut, and the cup part gets pushed down into the body. So the solid mug and the solid torus are homeomorphic, and so are their surfaces. What survives this kneading is anything that only depends on nearness: the number of pieces, compactness, the number of holes.

I want to add one warning about this picture, because it confused me for a while. Homeomorphism is an *intrinsic* notion. It is a map between the two spaces, and it doesn't care whether the map can be realized as a continuous deformation inside $$\mathbb{R}^3$$. A knotted circle (a trefoil) is homeomorphic to an ordinary circle, because the map $$t \mapsto$$ (the point at parameter $$t$$ along the knot) is a homeomorphism. But no continuous motion in $$\mathbb{R}^3$$ unties it. That second, stronger notion (ambient isotopy) is a different sameness, the one knot theory studies. The clay picture is a heuristic that happens to work for the mug.

### 3.3] Telling spaces apart: invariants

To show two spaces *are* homeomorphic, we build a homeomorphism. To show they are *not*, we find a property preserved by homeomorphisms that one has and the other lacks. Such a property is a **topological invariant**. A trick I like for small examples is to count what happens when we delete a point, since a homeomorphism $$f: X \to Y$$ restricts to a homeomorphism $$X \setminus \{p\} \to Y \setminus \{f(p)\}$$.

- **$$\mathbb{R}$$ vs $$\mathbb{R}^2$$.** Removing any point from $$\mathbb{R}$$ leaves two pieces; removing a point from $$\mathbb{R}^2$$ leaves one connected piece. So they are not homeomorphic, even though §2.4 found a bijection between them.
- **Letters of the alphabet.** Think of the letters as thin curves (in a plain sans-serif font). The letter X has a point (the center) whose removal leaves four pieces. The letter Y has a point whose removal leaves three, and no point whose removal leaves four. So X and Y are not homeomorphic. On the other hand, O and D are homeomorphic (both are circles), and O is not homeomorphic to I, since removing a point from O never disconnects it.
- **Sphere vs torus.** Both are compact, connected surfaces. Any loop on the sphere can be shrunk to a point, but the loop around the tube of a torus can't. The precise version is the fundamental group, or the first homology group, and the Euler characteristic gives another invariant: $$\chi(S^2) = 2$$ and $$\chi(T^2) = 0$$. The Poincaré–Hopf theorem in [Manifold (4)]({% post_url 2026-03-06-Manifold(4)-VectorFields %}) gives a satisfying reason to care: the number $$\chi$$ controls how the zeros of any vector field on the surface must add up.

The deep version of the $$\mathbb{R}$$ vs $$\mathbb{R}^2$$ argument is **invariance of domain**: if a nonempty open subset of $$\mathbb{R}^m$$ is homeomorphic to an open subset of $$\mathbb{R}^n$$, then $$m = n$$. This is what makes the dimension of a topological manifold well defined, and it is discussed at length in [Manifold (1)]({% post_url 2025-08-29-Manifold(1)-definition %}). So the price of remembering nearness is paid back immediately: dimension, which cardinality forgot, comes back as an invariant.

---

## 4] Adding smoothness: diffeomorphism

### 4.1] Definition, and the cube map

For smooth manifolds we can also keep track of derivatives.

> **Definition.** A **diffeomorphism** is a smooth bijection $$F: M \to N$$ whose inverse $$F^{-1}$$ is also smooth.

The structure preserved now includes directions and rates. By the chain rule, $$d(F^{-1})_{F(p)} \circ dF_p = \mathrm{id}_{T_pM}$$, so the differential $$dF_p$$ of a diffeomorphism is a linear isomorphism at every point. Tangent spaces are carried isomorphically to tangent spaces, as in [Manifold (3)]({% post_url 2025-01-14-Manifold(3)-imsubembedding %}).

The standard example of what can go wrong is

$$
F: \mathbb{R} \to \mathbb{R}, \qquad F(x) = x^3.
$$

$$F$$ is smooth and bijective, and its inverse $$F^{-1}(y) = y^{1/3}$$ is continuous. So $$F$$ is a homeomorphism. But $$F^{-1}$$ has derivative $$\frac{1}{3}y^{-2/3}$$, which blows up at $$y = 0$$, so $$F^{-1}$$ is not differentiable there and $$F$$ is not a diffeomorphism. The diagnosis matches the chain rule argument: $$F'(0) = 0$$, so $$dF_0$$ is not invertible. The map squashes a whole direction at the origin, and no smooth map can un-squash it. (The same phenomenon in two dimensions, $$(u, v) \mapsto (u^3, v, 0)$$, is the example in [Manifold (3)]({% post_url 2025-01-14-Manifold(3)-imsubembedding %}) of a differentiable homeomorphism onto its image whose differential is not injective.)

So again the trap of §1.3: "smooth bijection" and "smooth with smooth inverse" are different, and $$x^3$$ lives in the gap.

### 4.2] Different smooth structures that are still the same

Here is a twist I found confusing for a long time. We can use $$x^3$$ to *define* a smooth structure on $$\mathbb{R}$$. Let $$\tilde{\mathbb{R}}$$ be the set $$\mathbb{R}$$ with the single global chart $$\psi(x) = x^3$$. This is a legitimate smooth manifold (one chart, nothing to check). Is the chart $$\psi$$ smoothly compatible with the standard chart $$\mathrm{id}$$? The transition map is $$\mathrm{id} \circ \psi^{-1}(u) = u^{1/3}$$, which is not smooth at $$0$$. So $$\tilde{\mathbb{R}}$$ and $$\mathbb{R}$$ have **different smooth structures** on the same underlying set: the function $$x$$ is smooth on $$\mathbb{R}$$ but, written in the $$\psi$$-chart as $$u^{1/3}$$, not smooth on $$\tilde{\mathbb{R}}$$.

And yet they are diffeomorphic. Consider $$G: \tilde{\mathbb{R}} \to \mathbb{R}$$, $$G(x) = x^3$$. In the charts $$\psi$$ on the source and $$\mathrm{id}$$ on the target, its coordinate representation is

$$
\mathrm{id} \circ G \circ \psi^{-1}(u) = \big(u^{1/3}\big)^3 = u,
$$

the identity. So $$G$$ is a diffeomorphism (Lee, Ch. 1 and Ch. 2 discuss this example). "Different smooth structure" and "not diffeomorphic" are different things. The atlas $$\psi$$ is just the standard line with its coordinate relabeled.

### 4.3] A remark on exotic structures

Given the last example, a natural question is whether there are homeomorphic manifolds that are *not* diffeomorphic, so that smoothness is a strictly finer sameness than topology. In low dimensions, no: in dimensions $$1$$, $$2$$ and $$3$$, every topological manifold has a smooth structure, and any two smooth structures on it are diffeomorphic. Then in 1956 Milnor found smooth manifolds that are homeomorphic to the sphere $$S^7$$ but not diffeomorphic to it, the first **exotic spheres** (Milnor, "On manifolds homeomorphic to the 7-sphere", *Annals of Mathematics*, 1956). Kervaire and Milnor later counted $$28$$ of them up to orientation-preserving diffeomorphism. Dimension $$4$$ is the strangest of all: $$\mathbb{R}^n$$ has a unique smooth structure for every $$n \neq 4$$, while $$\mathbb{R}^4$$ has uncountably many pairwise non-diffeomorphic ones.

I won't pretend to understand the proofs. What I take from them is the lesson of this whole post in its sharpest form. Homeomorphism and diffeomorphism look almost identical as definitions (swap "continuous" for "smooth"), and they agree on every surface we will ever draw. They still disagree in general, because derivatives are additional structure that topology does not see.

### 4.4] Why a machine learner might care

A normalizing flow, or the flow of an ODE as in [Manifold (4)]({% post_url 2026-03-06-Manifold(4)-VectorFields %}), is a diffeomorphism. So it can bend and stretch a distribution, but it can never change the topology of where the mass lives. If we push a standard Gaussian on $$\mathbb{R}^2$$ through a diffeomorphism of $$\mathbb{R}^2$$, the result still has positive density on all of $$\mathbb{R}^2$$. It can make the density tiny along a thin channel, but it can never cut the support into two separate clusters, and it can never punch a hole of exactly zero density in the middle. The flow can only approximate such targets, by squeezing a lot of probability through narrow regions. This is one way to see why the generative models in [The Flow of Time (8)]({% post_url 2026-03-13-TemMumble(8) %}) sometimes struggle with multimodal data: the sameness they are built on is diffeomorphism, and the target isn't diffeomorphic to the source.

---

## 5] Relaxing to deformation: homotopy equivalence

### 5.1] Sameness up to wiggling

So far each rung has added structure and made sameness *stricter*. Homotopy equivalence goes the other way. It keeps continuous maps but relaxes what "inverse" means.

> **Definition.** Two continuous maps $$f_0, f_1: X \to Y$$ are **homotopic**, $$f_0 \simeq f_1$$, if there is a continuous $$H: X \times [0, 1] \to Y$$ with $$H(\cdot, 0) = f_0$$ and $$H(\cdot, 1) = f_1$$. Two spaces are **homotopy equivalent** if there are continuous $$f: X \to Y$$ and $$g: Y \to X$$ with
> $$
> g \circ f \simeq \mathrm{id}_X, \qquad f \circ g \simeq \mathrm{id}_Y.
> $$

Compare with §1.3: the equations $$g \circ f = \mathrm{id}$$ are replaced by "$$g \circ f$$ can be continuously deformed into $$\mathrm{id}$$". The map $$H$$ is a movie, with $$t \in [0, 1]$$ as time, that slowly morphs one map into the other. Every homeomorphism is a homotopy equivalence (take $$H$$ constant in time), but the converse fails badly.

### 5.2] The disk and the point

Let $$D = \{x \in \mathbb{R}^2 : \lvert x\rvert \leq 1\}$$ and $$P = \{0\}$$. Take $$f: D \to P$$ the only possible map and $$g: P \to D$$ the inclusion of the center. Then $$f \circ g = \mathrm{id}_P$$ on the nose. The other composite $$g \circ f$$ sends every point of $$D$$ to the center. It is homotopic to $$\mathrm{id}_D$$ through

$$
H(x, t) = (1 - t)\,x,
$$

which shrinks the disk to its center as $$t$$ runs from $$0$$ to $$1$$: at $$t = 0$$ it is the identity and at $$t = 1$$ it is $$g \circ f$$. Each $$H(x, t)$$ stays in $$D$$ because $$\lvert(1 - t)x\rvert \leq \lvert x\rvert \leq 1$$. So **the disk is homotopy equivalent to a point**. A space with this property is called **contractible**. The same formula shows every $$\mathbb{R}^n$$, and every convex set, is contractible.

This is the first time on our ladder that two "same" spaces have different dimensions, and even different cardinalities. Homotopy equivalence forgets both.

### 5.3] The annulus and the circle

Let $$A = \{x \in \mathbb{R}^2 : 1 \leq \lvert x\rvert \leq 2\}$$ and $$S^1 = \{\lvert x\rvert = 1\}$$. Take $$i: S^1 \to A$$ to be the inclusion and $$r: A \to S^1$$, $$r(x) = x/\lvert x\rvert$$, the radial projection. Then $$r \circ i = \mathrm{id}_{S^1}$$ exactly, and

$$
H(x, t) = (1 - t)\,x + t\,\frac{x}{\lvert x\rvert}
$$

deforms $$\mathrm{id}_A$$ (at $$t = 0$$) into $$i \circ r$$ (at $$t = 1$$). For each $$x$$, $$H(x, t)$$ moves along the ray through $$x$$ from $$x$$ to the unit circle, so $$1 \leq \lvert H(x, t)\rvert \leq \lvert x\rvert \leq 2$$ and we never leave $$A$$. This is a **deformation retraction**: the annulus is squashed onto its inner circle, and nothing is torn. So the annulus and the circle are homotopy equivalent.

What did the squashing keep? The hole. A loop going once around the annulus can't be shrunk to a point, and neither can the circle itself. What it forgot is the thickness. This is exactly the information homotopy equivalence is designed to keep: the number and arrangement of holes, as measured by the fundamental group and by homology. Both are homotopy invariants (Hatcher, Ch. 0 and Ch. 2).

Back to the letters of §3.3. As curves, X, Y, T and I are all contractible, so they are homotopy equivalent to each other and to a point, even though X and Y are not homeomorphic. O, D, P and Q (in a font where the tail of Q doesn't cross the circle) are all homotopy equivalent to a circle. B and 8 are homotopy equivalent to two circles joined at a point. Homotopy equivalence sorts the alphabet by holes and nothing else.

### 5.4] Why data analysis likes this sameness

The fact that homology only sees space up to homotopy equivalence is what makes it usable on data. In the [clique topology post]({% post_url 2026-07-01-clique-topology %}), we build a simplicial complex out of a correlation matrix and read off Betti numbers. No point cloud sampled from a ring of neurons is homeomorphic to a circle: it is a finite set of points. But a complex built from balls around those points can be homotopy equivalent to a circle. The **nerve theorem** makes this precise: if a space is covered by open sets whose nonempty finite intersections are all contractible, then the simplicial complex recording which sets intersect is homotopy equivalent to the space (Hatcher, §4.G). So homotopy equivalence is the right sameness for asking "what shape is my data", because it is coarse enough to forgive sampling, thickness and noise, yet fine enough to see holes.

The clique topology method then adds one more layer of forgetting. It only uses the *order* of the matrix entries, so two matrices related by any monotone reparametrization give exactly the same answer. That is another equivalence relation, chosen on purpose, and it reappears in §7 as an invariance.

---

## 6] Algebra: homomorphism and isomorphism

### 6.1] Maps that respect an operation

Now forget space and keep only an operation. For groups, the structure-preserving maps are the homomorphisms.

> **Definition.** A map $$\varphi: G \to H$$ between groups is a **homomorphism** if $$\varphi(gh) = \varphi(g)\varphi(h)$$ for all $$g, h \in G$$. An **isomorphism** is a bijective homomorphism.

Unlike §3 and §4, here the trap of §1.3 doesn't bite: the inverse of a bijective homomorphism is automatically a homomorphism. (Apply $$\varphi$$ to $$\varphi^{-1}(a)\varphi^{-1}(b)$$; it gives $$ab$$, so $$\varphi^{-1}(ab) = \varphi^{-1}(a)\varphi^{-1}(b)$$.) Algebra is kinder than topology in this respect.

Some examples:

- **The exponential.** $$\exp: (\mathbb{R}, +) \to (\mathbb{R}_{>0}, \cdot)$$ satisfies $$e^{a + b} = e^a e^b$$, and $$\log$$ is its inverse. So adding real numbers and multiplying positive real numbers are *the same group*. This is not a figure of speech: it is why a slide rule, which adds lengths, can multiply. In [Manifold (5)]({% post_url 2026-02-23-Manifold(5)-Lie %}) and in the [exponential map post]({% post_url 2025-08-29-GeoMumble(1)-exponential-map %}), the matrix exponential plays the same role between a Lie algebra and its Lie group, with the twist that $$e^{A + B} = e^A e^B$$ only holds when $$A$$ and $$B$$ commute.
- **The determinant.** $$\det: GL(n, \mathbb{R}) \to (\mathbb{R}\setminus\{0\}, \cdot)$$ is a homomorphism because $$\det(AB) = \det A \det B$$. It is far from injective: it forgets almost everything about a matrix except how it scales volume (and whether it flips orientation).
- **Reduction mod $$n$$.** $$\mathbb{Z} \to \mathbb{Z}/n\mathbb{Z}$$, $$a \mapsto [a]$$, is a homomorphism. It is the quotient map $$\pi$$ of §1.2.

A homomorphism can forget elements (many can go to the same place), but it cannot scramble the multiplication table.

### 6.2] Kernels, quotients and the first isomorphism theorem

How much does a homomorphism forget? Exactly its **kernel** $$\ker\varphi = \{g : \varphi(g) = e\}$$, since $$\varphi(g) = \varphi(g')$$ if and only if $$g^{-1}g' \in \ker\varphi$$. So "has the same image under $$\varphi$$" is the equivalence relation $$g \sim g' \iff g^{-1}g' \in \ker\varphi$$, and the classes are the cosets of the kernel. The universal property of §1.2 then says $$\varphi$$ descends to the quotient, and the descended map is injective by construction.

> **First isomorphism theorem.** For any homomorphism $$\varphi: G \to H$$, the kernel is a normal subgroup and $$G/\ker\varphi \cong \operatorname{im}\varphi$$ (Dummit & Foote, Ch. 3).

In words: a homomorphism is a quotient followed by an inclusion. Every way of "forgetting structure-compatibly" is collapsing some equivalence classes. Two quick instances:

- $$t \mapsto e^{2\pi i t}$$ is a homomorphism from $$(\mathbb{R}, +)$$ onto the unit circle in $$\mathbb{C}$$ under multiplication, with kernel $$\mathbb{Z}$$. So $$\mathbb{R}/\mathbb{Z} \cong S^1$$ as groups, upgrading the bijection of §1.2.
- $$\det$$ is onto $$\mathbb{R}\setminus\{0\}$$ with kernel $$SL(n, \mathbb{R})$$, so $$GL(n, \mathbb{R})/SL(n, \mathbb{R}) \cong \mathbb{R}\setminus\{0\}$$. Once we stop caring about everything except volume scaling, a matrix is just a nonzero number.

### 6.3] Same or different? Small groups

Isomorphism invariants work like topological invariants. To show $$\mathbb{Z}/2 \times \mathbb{Z}/3 \cong \mathbb{Z}/6$$, observe that $$(1, 1)$$ has order $$6$$ (its multiples are $$(1,1), (0,2), (1,0), (0,1), (1,2), (0,0)$$), so it generates a cyclic group of order $$6$$. To show $$\mathbb{Z}/2 \times \mathbb{Z}/2 \not\cong \mathbb{Z}/4$$, observe that every element of $$\mathbb{Z}/2 \times \mathbb{Z}/2$$ satisfies $$2g = 0$$, while $$1 \in \mathbb{Z}/4$$ does not. Both groups have four elements, so they are equipotent; as groups they differ.

### 6.4] Canonical and non-canonical sameness

One more distinction, which took me years to appreciate. Every real vector space of dimension $$n$$ is isomorphic to $$\mathbb{R}^n$$, but choosing the isomorphism means choosing a basis, and there is no preferred one. Likewise a finite-dimensional $$V$$ is isomorphic to its dual $$V^*$$ (same dimension), but every isomorphism depends on a choice. By contrast, $$V \to V^{**}$$, $$v \mapsto (\alpha \mapsto \alpha(v))$$, needs no choices at all. Mathematicians call the second kind **canonical** (or natural).

Why does this matter? Because a non-canonical identification is a hidden choice, and hidden choices leak into computations. The tangent and cotangent spaces in [Manifold (2)]({% post_url 2025-09-17-Manifold(2)-tangent-cotangent %}) are isomorphic but not canonically, which is why gradients and velocities transform differently under a change of coordinates. An inner product is precisely an extra structure that makes $$V \cong V^*$$ canonical; that is the content of the Riesz representation theorem in the [Hilbert space post]({% post_url 2026-03-19-Hillbert %}), and of the Riemannian metric in [Manifold (X)]({% post_url 2026-02-24-Manifold(X)-metric %}). So "are these the same?" has a third possible answer beyond yes and no: "yes, once you choose something".

Neuroscience has its own version of this question. When we say a neural population "represents" a variable, part of what we mean is that there is a structure-preserving map from the variable to the neural states, a homomorphism of sorts. I discuss how far that analogy goes in the [neural representation post]({% post_url 2026-06-28-Research(3)-neural-representation %}).

---

## 7] Sameness under a group: invariance and equivariance

### 7.1] Group actions and orbits

The previous sections compared *different* objects. A very common situation in practice is different: we have one space $$X$$ (images, signals, point clouds) and a group $$G$$ of transformations acting on it (translations, rotations, permutations). An **action** assigns to each $$g \in G$$ a map $$x \mapsto g \cdot x$$ with $$e \cdot x = x$$ and $$(gh)\cdot x = g \cdot (h \cdot x)$$.

Declare $$x \sim y$$ if $$y = g \cdot x$$ for some $$g$$. This is an equivalence relation, and the three group axioms supply the three equivalence axioms one for one: the identity gives reflexivity, inverses give symmetry ($$y = g\cdot x \Rightarrow x = g^{-1}\cdot y$$), and closure under composition gives transitivity ($$z = h\cdot y = (hg)\cdot x$$). I find this lovely. A group is exactly the kind of thing whose actions produce sameness. The classes are the **orbits**, and the quotient $$X/G$$ is the **orbit space**: "images up to translation", "point clouds up to rotation".

### 7.2] Invariant and equivariant maps

Given an action of $$G$$ on the inputs $$X$$, there are two natural ways for a map $$f$$ to respect it.

> **Definition.** $$f: X \to Y$$ is **invariant** if $$f(g\cdot x) = f(x)$$ for all $$g, x$$. If $$G$$ also acts on $$Y$$, then $$f$$ is **equivariant** if $$f(g\cdot x) = g\cdot f(x)$$.

An invariant map collapses each orbit to a single output. By the universal property of §1.2, it is the same thing as a map defined on the orbit space $$X/G$$. An equivariant map does something subtler: it doesn't throw the transformation away, it carries it along. Transform the input, and the output transforms in the corresponding way. The orbit structure of $$X$$ is mapped onto the orbit structure of $$Y$$.

Two plain examples. The length $$\lvert x\rvert$$ of a vector in $$\mathbb{R}^n$$ is rotation-invariant. The map $$x \mapsto 2x$$ is rotation-equivariant: rotating and then doubling equals doubling and then rotating. Composition behaves the way we'd hope. Equivariant followed by equivariant is equivariant, and equivariant followed by invariant is invariant.

### 7.3] The worked example: convolutional networks

Let $$x: \mathbb{Z} \to \mathbb{R}$$ be a one-dimensional signal (a row of pixels), and let the group of integer translations act by

$$
(T_a x)(t) = x(t - a),
$$

which shifts the signal $$a$$ steps to the right. A convolutional layer with filter $$w$$ computes $$(w * x)(t) = \sum_s w(s)\, x(t - s)$$. Then

$$
(w * T_a x)(t) = \sum_s w(s)\, x(t - s - a) = (w * x)(t - a) = \big(T_a (w * x)\big)(t).
$$

So $$w * T_a x = T_a(w * x)$$: **convolution is translation-equivariant**. Shift the cat and the feature map shifts with it. A pointwise nonlinearity $$\sigma$$ (ReLU, say) also commutes with shifts, since $$\sigma\big(x(t - a)\big)$$ is just $$\sigma(x)$$ shifted. So a stack of convolutions and pointwise nonlinearities is equivariant, and this is the design principle behind CNNs (Goodfellow, Bengio & Courville, *Deep Learning*, Ch. 9). It is also why convolution needs so few parameters: equivariance forces the same filter to be used at every location.

For classification we want invariance, not equivariance ("is there a cat?", not "where is the cat?"). The standard move is to end with a **global pooling** layer. If $$y = \text{layers}(x)$$ is the final feature map and we take $$\sum_t y(t)$$ (or the max over $$t$$), then

$$
\sum_t (T_a y)(t) = \sum_t y(t - a) = \sum_t y(t),
$$

because shifting doesn't change a sum over all positions. Equivariant layers followed by an invariant pooling give an invariant network, exactly as in §7.2. (Strictly speaking, these identities hold on an infinite grid or with circular padding. With zero padding at the borders, they hold away from the edges.)

Real networks are less clean, and the reason is instructive. Many architectures downsample with stride $$2$$, keeping only every other position. Take the alternating signal $$x = (1, 0, 1, 0, 1, 0, \dots)$$ and keep the even positions: we get $$(1, 1, 1, \dots)$$. Shift the input by one, $$T_1 x = (0, 1, 0, 1, \dots)$$, and the same subsampling gives $$(0, 0, 0, \dots)$$. A one-pixel shift of the input changed the output completely. Subsampling is equivariant only to shifts by multiples of the stride. This is not a toy worry: Azulay and Weiss showed that standard CNNs can change their predictions under one-pixel shifts of natural images (Azulay & Weiss, *JMLR*, 2019), and Zhang proposed blurring before subsampling to recover approximate shift-invariance (Zhang, *ICML*, 2019). The lesson I take from this: a network is only as invariant as its least equivariant layer.

### 7.4] Which group, which sameness?

The CNN story generalizes. Pick the group whose orbits we consider "the same input", and design layers equivariant to it: rotations for molecules and point clouds, permutations of nodes for graphs, gauge transformations on manifolds. This program is laid out in Bronstein, Bruna, Cohen and Veličković, *Geometric Deep Learning: Grids, Groups, Graphs, Geodesics, and Gauges* (2021).

Two examples from closer to home make the same point. In the clique topology method, the group of strictly increasing functions $$f: \mathbb{R} \to \mathbb{R}$$ acts on symmetric matrices entrywise, and the matrix ordering $$\widehat M$$ is a *complete* invariant: two matrices have the same ordering exactly when they lie in the same orbit (Giusti et al., 2015). Every statistic computed from the ordering is therefore invariant, which is why the method can test for geometry without knowing the nonlinearity between distance and correlation. And when comparing neural representations, the choice of similarity measure is a choice of group. Centered kernel alignment (CKA) is invariant to orthogonal transformations and isotropic scaling of the neural coordinates, but not to arbitrary invertible linear maps (Kornblith et al., *ICML*, 2019). Deciding which of these should count as "the same representation" is a scientific question, not a technical detail.

---

## 8] Choosing what to forget

Let me put the ladder side by side.

| Sameness | Objects | Maps | What is kept | What is forgotten | A telltale invariant |
|---|---|---|---|---|---|
| Equipotence | sets | bijections | number of elements | everything else | cardinality |
| Homeomorphism | topological spaces | continuous, continuous inverse | nearness | distances, angles, smoothness | connectedness, compactness, dimension |
| Diffeomorphism | smooth manifolds | smooth, smooth inverse | nearness and directions | metric | the smooth structure |
| Homotopy equivalence | topological spaces | continuous, inverse up to deformation | holes | dimension, thickness, size | homology, fundamental group |
| Group isomorphism | groups | homomorphisms, bijective | the multiplication table | what the elements are | order of elements |
| Invariance under $$G$$ | one space with a $$G$$-action | $$f(g\cdot x) = f(x)$$ | the orbit | position within the orbit | anything defined on $$X/G$$ |

The implications between the rows are worth spelling out, because some of them fail. Diffeomorphic implies homeomorphic (a smooth map is continuous). Homeomorphic implies homotopy equivalent, and homeomorphic implies equipotent (a homeomorphism is a bijection). But homotopy equivalence and cardinality are unrelated: the disk and the point are homotopy equivalent but have different cardinalities, and $$\mathbb{R}$$ and $$\mathbb{R}^2 \setminus \{0\}$$ have the same cardinality but are not homotopy equivalent (one has a hole). So the ladder is really a partial order, with branches.

Looking at the table, I notice that every rung is defined by the same move: decide what may vary, and treat everything that differs only in that way as one thing. Coarser relations make more things equal and leave fewer invariants to compute; finer relations keep more information but are harder to decide. Neither is better. The disk and the point being "the same" would be absurd in a physics problem about heat flow, and exactly right if we only want to know whether a region has a hole. A CNN that treats shifted images as the same is correct for "is there a cat?" and wrong for "where should the robot grab?".

This is the reflection I wanted to arrive at. When we say two things are equal, we are never only describing the things. We are also stating what we care about. The quotient construction of §1.2 makes that choice explicit: write down the relation, collapse its classes, and what remains is precisely the structure we decided to keep. When I compare neural trajectories across sessions, or two learned representations, or two point clouds, the first question I now try to ask is "the same up to what?". Usually the answer is already hiding in the analysis method, chosen implicitly, and it is better to choose it on purpose.

---

## References

- P. R. Halmos, *Naive Set Theory*. Equivalence relations, cardinal numbers, the Schröder–Bernstein theorem and Cantor's theorem.
- J. R. Munkres, *Topology*, 2nd ed. Ch. 2 (continuous functions, homeomorphisms), Ch. 3 (connectedness and compactness as invariants), Ch. 9 (the fundamental group).
- A. Hatcher, *Algebraic Topology*. Ch. 0 (homotopy, homotopy equivalence, deformation retractions), Ch. 2 (homology and its homotopy invariance), §4.G (nerves of covers).
- J. M. Lee, *Introduction to Smooth Manifolds*, 2nd ed. Ch. 1 (smooth structures and the example of $$x^3$$), Ch. 2 (smooth maps and diffeomorphisms), Ch. 3 (differentials).
- J. W. Milnor, "On manifolds homeomorphic to the 7-sphere", *Annals of Mathematics* 64 (1956).
- D. S. Dummit and R. M. Foote, *Abstract Algebra*, 3rd ed. Ch. 1 to 3 (groups, homomorphisms, quotient groups and the isomorphism theorems), Ch. 4 (group actions and orbits).
- I. Goodfellow, Y. Bengio and A. Courville, *Deep Learning*. Ch. 9 (convolution, equivariance and pooling).
- A. Azulay and Y. Weiss, "Why do deep convolutional networks generalize so poorly to small image transformations?", *JMLR* (2019).
- R. Zhang, "Making convolutional networks shift-invariant again", *ICML* (2019).
- M. M. Bronstein, J. Bruna, T. Cohen and P. Veličković, *Geometric Deep Learning: Grids, Groups, Graphs, Geodesics, and Gauges* (2021).
- S. Kornblith, M. Norouzi, H. Lee and G. Hinton, "Similarity of neural network representations revisited", *ICML* (2019).
- C. Giusti, E. Pastalkova, C. Curto and V. Itskov, "Clique topology reveals intrinsic geometric structure in neural correlations", *PNAS* (2015).

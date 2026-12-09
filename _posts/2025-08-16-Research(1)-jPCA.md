---
layout: post
title: Rotational Dynamics in Neural Population
date: 2025-08-16 18:30:16
description: Introduce neural latent dynamics from jPCA
series: Computational Neuroscience/BCI Research 
tags: 
    - "Latent Dynamics"
    - "Neural Manifold"
    - "Dimensionality Reduction"
categories: 
    - "Computational Neuroscience"
featured: false
related_posts: true
related_publications: true
citation: true
math: true
toc:
  beginning: true
  sidebar: left
---

## Preface
> All changed, changed utterly:
> 
> A terrible beauty is born. 
>
>  –––– William Butler Yeats, _Easter, 1916_
>

---

Many years later, when I reflect back on the first quarter of the 21st century studies on computational neuroscience and  brain-computer interface (BCI), among papers on fancy Neural Network based decoders and clinical breakthroughs expanding from cursor and motor BCI to speech and vision, I might still recollect a distant afternoon when I first heard the name Mark Churchland, and more specifically, neural population dynamics and jPCA (Avid readers of _Gabriel García Márquez_ might be smiling or provoked at the blatantly imitated time traversal imbued in this sentence structure). "Terrible beauty", that's the phrase which came to my mind at that time. Since then, such impression has taken its roots only deeper as we observe an ongoing and accelerating burst of more research with similar flavor supporting the dynamical system view of neural population. 

I perhaps first read this paper {% cite jpca %} at least a decade after it got published, but the astonishing finding and the elegance of the algorithm, together with its implicit influences which reshaped my views on interpreting neural population and, also, the current buzzword "emergence", made it a classic enduring the test of time. This post is both a flashback and an exploration, where I extract a few key components from the article, specifically its dynamical systems interpretation and the jPCA algorithm itself, and briefly discuss around a few questions and extend from the paper to some open queries in the end. 


## Dynamical systems perspective
A traditional perspective characeterizes neural activities from the primary motor cortex (M1) as representing the corresponding movement parameters. Equivalently, we could write out a parametric equation:

$$
r_n(t) = f_n(param_{1}(t), param_{2}(t), param_{3}(t), ...) 
$$

where $$r_n(t)$$ is the firing rate for the $$n$$th neuron, tuned by the corresponding function $$f_n$$. Alternatively, instead of a representational model, another perspective based on neural population encoding which reflects behavior parameters not on the single neuron level, but on the population level with a __dynamical system__, could be written as follows: 

$$
\dot{r}(t) = f(r(t)) + u(t)
$$

Here $$f$$ might represent a linear dynamical system (linear dynamical system, or can be nonlinear) and $$u(t)$$ is an unknown external input. In this view, the dynamics, i.e., the evolution of population response, encodes the movement parameters. Or put differently, within a dynamical system model, each single-unit response should reflect the "dynamical factors" exhibited from each latent state in the latent space, which we aim to identify from the observed high-dimensional neural pouplation recordings.

## Quasi-rhythmic responses 
As made clear in the article, the critical finding of this study is that reaching, a non-oscillatory movement (unlike the swimming leech or a walking monkey), leads to a quasi-oscillatory neural trajectory. More surprisingly, the rotations are distinct not by reaching curvatures but determined from the initial conditions, which are encoded by the __preparatory activities__. We will see that __preparatory activities__ feature as an essential ingredient in Churchland and his colleagues' research, leading to surpising results from analysis on nullspace/output-potent space {% cite nullspace %} and {% cite prep_review %} a few years later. Specifically, as the authors summarized, the trajectories have the following primary properties, which support the dynamical systems perspective:

> 1] Rotation is a ubiquitous phenomenon during behavior;  
>
> 2] Trajectories have the same directions for all rotations;  
>
> 3] Preparatory activities determine the initial conditions which govern trajectories;  
>
> 4] Rotations do not directly correlate with the curvature  


<div class="row mt-3">
    <div class="col-sm mt-3 mt-md-0 text-center">
        {% include figure.liquid loading="eager" path="assets/img/jPCA/jPCA_fig_3.png" class="img-fluid rounded z-depth-1" zoomable=true
        width="65%" %}
    </div>
</div>
<div class="caption">
    Adapted from Fig. 3 in {% cite jpca %}. jPCA projections into the first 2 jPC dimensions from different monkeys on tasks across different conditions and targets. Each trajectory plots the first <strong>200ms</strong> activities following the preparatory state (initial conditions). Colors correpond to projection onto jPC1. 
</div>


An interesting reflection is that with the dynamical systems perspective hypothesis, rotations of neural states should be similar no matter what reaching conditions: only the initial conditions would determine the trajectories, with the underlying $$f$$ being identical. I found this line of thought extremely insightful, which demonstrates how important it is to deeply understand theory to deduce results, though they might look unorthodox at first glance  for example, the neural states were expected be similar even when the reaches are in opposite directions if they share similar preparatory activities, because they are highly correlated with initial conditions. The only question that remains is how to determine initial conditions. Again, this ties by to experimental observations and penetrative reflections/insights into the perhaps daily orthodox phenomena.  

The authors also carried some control (shuffling) analyses, and corroborated that such rotational pattern does explain a significant amount of data variance. Interestingly, the authors also discovered that, although rotations are consistent for all conditions in the same jPCA plane (similar orietations and speeds), such rotations actually exist in multiple jPCA planes. As shown below, all top 3 jPCA planes contain rotations, but with higher-numbered jPCA planes carrying less ordered rotations with slower speed. Perhaps not so surprisingly, both PMd and M1 exhibit such rotational structures, with initial states/prepatory activities better distinguished in PMd (PMd is known for movement planning and with stronger preparatory activities. Eight years later, Russo et al. {% cite russo %} would showcase an obvious distinction between how M1 and PMd encode movement sequence/planning by exploring their corresponding latent trajectories, providing further insights into representational differences between these two brain regions) 

<div class="row mt-3">
    <div class="col-sm mt-3 mt-md-0 text-center">
        {% include figure.liquid loading="eager" path="assets/img/jPCA/jPCA_supfig_4.png" class="img-fluid rounded z-depth-1" zoomable=true
        width="55%" %}
    </div>
</div>
<div class="caption">
    Adapted from Supplementary Fig. 4 in {% cite jpca %}. jPCA projections into different planes exhibit similar rotation structures. 
</div>


## jPCA
Based on the dynamical systems perspective, since we focus on time-dependent variations, a naive PCA is not sufficent to extract such temporal structures from neural activities (PCA is not specifically designed for incapsulating dynamical structures). Here Churchland et. al. developed an algorithm called jPCA to reoslve this issue. Specifically, it finds orthonormal axes (thus basis which define linear subspaces) which capture the strongest rotational components from the subspace identified by PCA (to ensure that the rotational dynamics come from subspaces that efficiently "represent" the high dimensional neural space). Conseuqently, this is equivalent to rotating the PCA projections to help viewers better "see" the rotation most clearly (as shown in Supplementary Movie 2 below). In the paper the authors chose the PCA dimension as 6, and the data projected from the 6-D PCA space to the first 2 jPCA components, thus a plane which captures the strongest rotations, is displayed (Adapted Supplementary Movie 2, shown below) to reveal the underlying oscillatory structure. 

<div class="row mt-3">
    <div class="col-sm mt-3 mt-md-0 text-center">
        {% include video.liquid path="assets/video/jPCA/jPCA_Supp_Video_2.mp4" class="img-fluid rounded z-depth-1" controls=true autoplay=true %}
    </div>
</div>
<div class="caption">
    Adapted from Supplementary Movie 2 in {% cite jpca %}, showing jPCA projections are essentially a different view of PCA projections. 
</div>

The core of jPCA lies in the following steps:

> 1] Fit a linear dynamical system (linear dynamical system) for $$\dot{X}_{red} = M_{skew}X_{red}$$, where $$X_{red}$$ is of size $$6 \times ct$$, $$c$$: conditions, $$t$$: time. Notice that this is really just a matrix formulation of $$\dot{x}_{red, i} = M_{skew}x_{red, i}$$, where $$\dot{x}_{red, i}, \; x_{red, i}$$ are column vectors and $$\dot{X}_{red} = [\dot{x}_{red, 1}, \; \dot{x}_{red, 2}, \; ..., \; \dot{x}_{red, (c(t-1))}], X_{red} = [x_{red, 1}, \; x_{red, 2}, \; ..., \; x_{red, c(t-1)}]$$. Since $$\dot{X}_{red}$$ is of size $$6 \times c(t-1)$$ (use discrete time difference as approximations for the differentice), $$M_{skew} \in \mathbb{R}^{6 \times 6}$$. Notice that to be precise, $$X_{red}$$ is also truncated to be $$6 \times c(t-1)$$. 6 is the dimensionlality of a PCA projection before starting jPCA, as mentioned above;   
>
> 2] Since $$M_{skew}$$ is a skew-symmetric matrix, it has pure imaginary eigenvalues and thus captures rotational dynamics;  
> 
> 3] Identify the complex vectors $$V_1$$ and $$V_2$$ corresponding to the largest two imaginary eigenvalues. From these locate the real planes: $$jPC_1 = V_1 + V_2$$, and $$jPC_2 = j(V_1 - V_2)$$;  
>
> 4] The first 2 jPC projection is thus $$X_{jPC} = [jPC_1; jPC_2] \times X_{red}$$. Similar projections for other jPCA planes. 

Note that the above $$[jPC_1; jPC_2] \in \mathbb{R}^{2 \times 6}$$. Also, for a given jPCA plane, the choice of orthogonal basis is arbitruary, so the authors pick $$ jPC_1$$ and $$ jPC_2$$ such that the rotation is anti-clockwise and the preparatory activities spread along most clearly on $$jPC_1$$. 

For the sections below, I'll dive into details of the jPCA algorithm. Readers might want to skip the following if the above information is sufficient. For a more detailed description of jPCA, let's start by reordering $$X$$ as $$X \in \mathbb{R}^{ct \times n}$$, and for instance $$X$$ might be choosen as $$X_{red} \in \mathbb{R}^{ct \times k}$$, for $$k = 6$$ after PCA projection. For simpler and more general notation, for the following I will use $$X$$ for illustration. 

### Dynamical summary of data
For a canonical PCA projection, we would start by finding the covaraince matrix $$\Sigma = X^TX \in \mathbb{R}^{n \times n}$$ (notice that here $$n$$ represents not the number of samples, but the number of features). We assume that $$X$$ is already mean-centered. To capture dynamical structure, we will need a different $$n \times n$$ matrix to summarize the data: consider a time-invariant linear dynamical system: $$\dot{x}(t) = x(t)M, M \in \mathbb{R}^{n \times n}$$ (in accordance with the size of $$X$$, $$x(t)$$ is a row vector: $$x(t) \in \mathbb{R}^{1 \times n}$$). Consequently, this reduces to solving 

$$
M^{*} = \argmin_{M \in \mathbb{R}^{n \times n}} ||\dot{X} - XM||_{F}
$$

Or simply put, $$M^{*} = X \backslash \dot{X}$$. Notice that this optimization has a simple and closed-form solution: 

$$
M^{*} = (X^TX)^{-1}X^T\dot{X}
$$

As the authors argued, the data covariance matrix $$\Sigma$$ captures __an ellipsoid which best fits the data__. It geometrically represents an ellipsoid because quadratic forms from symmetric positive semidefinite matrices naturally yield ellipsoids. Notice that a quadratic form 

$$
q(x) = x^TAx
$$

where $$A$$ is symmetric, could be interpreted as the square of distorted length of x. Consequently, the level set $$x^TAx = c$$ defines the set all points with distorted length (by $$A$$) equal to $$\sqrt{c}$$. If $$A$$ is symmetric and positive definite, then the level set becomes an ellipsoid Specifically, $$\Sigma$$ (with data already demeaned) encodes the spread and correlation of data along different directions. The corresponding eigenvectors point at the principal directions of variation, while the eigenvalues indicate how much the data varies along those directions. Notice that here "best fit" is not in the sense of $$L_2$$, but that the covariance ellipsoid axes align with the data’s main directions of variability, and its radii scale with the spread of the data. In other words, If we project the data onto the directions of eigenvectors/ellipsoid axes, the ellipsoid gives a natural compact summary of how spread out the data are. Consequently, if the data is uncorrelated in all feature dimensions and the variance along each feature is identical (isotropic), then the covariance is $$\Sigma = \sigma I$$ and thus the ellipsoid is a sphere. In summary, $$\Sigma$$ is a geometric label of the second order structure of the data. However, given such benefits, it does not take temporal information into consideration, whereas $$M^*$$ characterizes a linear dynamical system which best fits (linearly) the data $$X$$ (to be fair, here the data $$X$$ already carries with it some dynamical structure). 


### Skew-symmetric specification for rotation
For a general linear dynamical system, the dynamics include both expansions/contractions and rotations. Specifically, if $$M$$ has real eigenvalues $$\lambda_i$$, the system exhibits exponential growth (unstable direction, all $$\lambda_i > 0$$), or exponential decay (stable direction, all $$\lambda <0$$) along the corresponding eigenvectors, or saddle behavior (some $$\lambda_i < 0$$ while some $$\lambda_j > 0 $$). Geometrically, this looks like stretching or shrinking along certain axes. If $$M$$ has complex eigenvalues $$\alpha_i \pm i\beta_i$$ the system combines exponential scaling (from $$\alpha_i$$) with rotation (from $$\beta_i$$). If $$\alpha_i=0$$, it's pure rotation. If $$\alpha_i \neq 0$$, then the dynamics exhibit a spiral (either expansion or contraction depending on the sign of $$\alpha_i$$). Note that the above are local behaviors around fixed pionts, and will be easier to visualize (with fewer combinatorial conditions) in second-order linear dynamical system since there'll only be 2 eigenvalues.  

In this study, the authors are particularly interested in extracting potentially pure rotational dynamics. Consequently, Churchland and colleagues started with the decomposition that every linear transformation $$M$$ (thus the linear dynamics of $$\dot{X}$$, within the same space) can be dissected into two components:

$$
M = M_{symm} + M_{skew}
$$

where $$M_{symm} = (M + M^T)/2, M_{skew} = (M - M^T)/2$$, so that $$M_{symm} = M_{symm}^T, \; M_{skew} = -M_{skew}^T$$. This raises an interesting point whether all linear transformations can be decomposed into symmetric and skew-symmetric components: well, not quite, since here the formula only exist for $$M$$ being a square matrix. However, even if $$M \in \mathbb{R}^{k \times l}, \; k \neq l$$, it is still a linear transformation. How should we reconcile and think deeper here? I will leave this to the last open queries for further discussions.

With such decomposition, $$M_{symm}$$ has purely real eigenvalues and $$M_{skew}$$ has purely imaginary eigenvalues (in conjugate pairs). They describe expansions/contractions and rotations, correspondingly (This relation is further illustrated in the last section together with matrix exponential and Lie group/algebra).

Consequently, if we specify the set of skew-symmetric matrices as $$\not \mathbb{S}^{n\times n}$$, and 

$$
M^{*} = \argmin_{M \in \not \mathbb{S}^{n \times n}} ||\dot{X} - XM||_{F}
$$

### Solution of the constrained optimization
#### Matrix problem rewritten into vector form
For solving the above optimization constrained to only skew-symmetric matrices, Churchland and colleagues did the following modifications: first notice that when solving $$M^{*} = X \backslash \dot{X} = (X^TX)^{-1}X^T \dot{X}$$, each column of M is independently determined by the corresponding column of $$\dot{X}$$. Consequently, the matrix optimization problem could be written in vector format: unroll $$M \in \mathbb{R}^{n \times n}$$ into $$m = M(:)$$, where $$m \in \mathbb{R}^{n^2}$$, and thus the unconstrained least squares problem could be rewritten as:

$$
m^{*} = \argmin_{m \in \mathbb{R}^{n^2}} ||\dot{x} - \tilde{X}m||_{F}
$$

where $$\dot{x} = \dot{X}(:)$$, and $$\tilde{X}$$ is a block diagonal matrix with $$X$$ repeated on the $$n$$ diagonal blocks. PS: I totally agree that the matrix/vector formats are equivalent, but it does not take $$M^{*} = X \backslash \dot{X} = (X^TX)^{-1}X^T \dot{X}$$ to realize such format conversion. By inspecting upon $$\dot{X} = XM$$, we should already know that each column of $$\dot{X}$$ is independently informed by the corresponding column of $$M$$. The deeper reason for this rewrittiing is revealed as below: 

#### Skew-symmetric matrix constraint
To add skew-symmetricity constraint to the optimization problem, notice that for $$\not \mathbb{S}^{n \times n}$$, the degrees of freedom is $$n(n-1)/2$$ (the diagonals are automatically 0, thus with $$n$$ less than $$n(n+1)/2$$ as the degrees of freedon/dimensionality in symmetric matrix). The next crucial step is to realize that a skew-symmetric matrices are equivalently represented as vectors of the form $$k \in \mathbb{R}^{n(n-1)/2}$$. I also want to mention that this is fundamentally related to the underlying Lie group structure [TODO] and I'll leave them to the last section for more discussoins.

A side note: the paradigm of setting constraints/descriptions even before fitting the model also reinforces my view that acquiring __geometric priors__, or basically whatever kinds of priors, embedded in the decoding models is alleviating model's "__cognitive burden__" (exactly like a spider offloading its attention onto its web to detect when its prey is coming instead of staying focused all the time (See Chapter 1 of %cite modelsmind %)). It vaguely evokes the flavor of the current trend of speech BCI, which entails large language models for improving RNN decding. Geometric deep learning is also a field with similar guiding principle.  

Back to the central topic, with this vector $$k \in \mathbb{R}^{n(n-1)/2}$$, we could likewise simply form a linear map $$H$$ which transforms $$\mathbb{R}^{n(n-1)/2}$$ into $$\mathbb{R}^{n^2}$$. Specifically, 

$$
m = Hk
$$

where $$H \in \mathbb{R}^{n^2 \times n(n-1)/2}$$, and $$m \in \mathbb{R}^{n^2}$$. There's no unique way to design $$H$$; one simple method might be the following:

$$
H = 
\begin{bmatrix}
I_{n(n-1)/2} \\
0_{n \times n(n-1)/2} \\
-I_{n(n-1)/2}
\end{bmatrix} = 
\begin{bmatrix}
1 & 0 & \cdots & 0 \\
0 & 1 & \cdots & 0 \\
\vdots & 0 & \ddots & 0 \\
0 & 0 & \cdots & 1 \\
0 & 0 & \cdots & 0 \\
0 & 0 & \cdots & 0 \\
\vdots & 0 & \ddots & 0 \\
0 & 0 & \cdots & 0 \\
-1 & 0 & \cdots & 0 \\
0 & -1 & \cdots & 0 \\
\vdots & 0 & \ddots & 0 \\
0 & 0 & \cdots & -1 \\
\end{bmatrix}
$$

In a nutshell, $$k$$ encodes the lower/upper triangle of $$M_{skew}$$ and $$H$$ can be hand-coded (not shown here, but sparse and has only $$n(n-1)/2$$ positions of 1 and $$n(n-1)/2$$ positions of -1). 

#### Final closed-form optimization
Notice that now we finally see the benefit of the vector format: $$Hk$$ returns a vector of shape $$\mathbb{R}^{n^2}$$ which equivalently represents $$M_{skew} \in \not \mathbb{S}^{n \times n}$$. Consequently, the original constrained optimzation problem 

$$
M^{*} = \argmin_{M \in \not \mathbb{S}^{n \times n}} ||\dot{X} - XM||_{F}
$$

is eventually rewritten as 

$$
k^{*} = \argmin_{k \in \mathbb{R}^{n(n-1)/2}} ||\dot{x} - \tilde{X}Hk||_{2}
$$

Notice that this is similar in form to the OLS problem, and can thus be written in closed form:

$$
k^{*} = (\tilde{X}H)\backslash \dot{x}
$$

and eventually 

$$
M^*_{skew} = R(Hk^*)
$$

where $$R$$ is a reshaping map from $$\mathbb{R}^{n^2}$$ to $$\mathbb{R}^{n \times n}$$. 

The authors also briefly discussed a few other implementation techniques, including solving the constrained optimization problem using a gradient descent based method. However, since this optimization problem has a unique global optimum, they should return the same results. 



## Discussions

### What does it represent to decompose the dynamics?
With $$M^{*}_{skew}$$, the authors could find out the corresponding eigenvectors and eigenvalues and do projections accordingly. Since skew-symmetric matrices only have pure imaginary eigenvalues and the eigenvectors come in __orthogonal, complex conjugate__ pairs (thus could think about the decomposition of $$M_{skew}^{*}$$ as extracting orthogonal planes), the real projection planes $${u_{i, 1}, u_{i, 2}}$$ are calculated from the complex conjugate vector pairs $${v_{i, 1}, v_{i, 2}}$$ (with the corresponding eigenvalues $$\pm \beta_i$$) by $$u_{i, 1} = v_{i, 1} + v_{i, 2}, \; u_{i, 1} = j(v_{i, 1} - v_{i, 2})$$ with normalization (magnitude 1). Why do we eigendecompose the summary matrix (either $$\Sigma$$ or $$M$$)? Or more specifically, what do these eigenvectors/eigenvalues inform us? Notice that the eigenvector/eigenvalue decomposition logics are different here: For PCA, eigenvectors of the covariance matrix $$\Sigma$$ serve as principal components of the underlying data (geometric view: axes of ellipsoid as mentioned above); For jPCA, the eigenvectors stipulate the axes/subspace along which the solutions of the underlying dynamical system show rotational patterns. Projections onto jPC's with the largest magnitude of the corresponding eigenvalues present the most significant rotation: higher frequency and more consistency (also shown in Supplemantary Video 4). 

Theoretically, this results from the fact that the magnitude of the pure imaginary eigenvalues encodes the frequency of oscillation (rotation speed). In our case here, since each conjugate pair $$\pm \beta_i$$ corresponds to a 2D __invariant subspace__ in which the flow is a rotation at frequency $$\beta_i$$, the 6D dynamics are essentially a __direct sum__ of 2D oscillatory patterns, each rotating at its own frequency. The real basis ($$u_{i, 1}, u_{i, 2}$$) is formed using the above calculation (why would the above calculation make sense? A question for readers), and they form an real 2D invariant subspace where the projection exhibits a circle/ellipse trajectory at the frequency $$\beta_i$$. Moreover, there's no expansion nor contraction and the magnitude of $$\beta_i$$ indicates the __oscillation frequency/rotation speed__. Why does the magnitude of eigenvalues encode rotational frequency? This can be seen from the solution to the linear dynamical system. 

Let me give a very simple exmaple (perhaps the simplest in this case):
Assume for our LDS: $$\dot{x}(t) = Ax(t), \; x(t) \in \mathbb{R}^2$$, where

$$
A = 
\begin{bmatrix}
0 & -\omega \\
\omega & 0
\end{bmatrix}
$$

with $$\omega > 0$$. The eigenvalues are easily calculated to be $$\lambda = \pm i\omega$$, and thus the solution is 

$$
x(t) = e^{At}x(0)
$$

where

$$
e^{At} = 
\begin{bmatrix}
\cos(\omega t) & -\sin(\omega t) \\
\sin(\omega t) & \cos(\omega t)
\end{bmatrix}
$$

Consequently, it's obvious that $$e^{At}$$ is a rotation matrix, applied on $$x(0)$$ with pure rotation with angular speed $$\omega$$. Notice that in the above I also utilize the fact that the general solution for LDS entails matrix exponential. I'm currently also writing another blog on exponential maps not only on its application in linear differential equations, but also in differential geometry/Lie group. It turns out to be much more fundamental than how contrived it might appear at first glane. A fantastic object. 

Now let me also show the solution for a general LDS with pure imaginary eigenvalues. The $$2 \times 2$$ example above is special in two ways: the matrix is already skew-symmetric, and the plane of rotation is a coordinate plane. What happens for a general real $$A \in \mathbb{R}^{n \times n}$$ whose eigenvalues all lie on the imaginary axis? I find it useful to build the answer in three steps, because each step shows one thing the skew-symmetric constraint of jPCA quietly assumes.

__Step 1: one conjugate pair gives one invariant plane.__ Since $$A$$ is real, its nonreal eigenvalues come in conjugate pairs $$\pm i\omega$$ ($$\omega > 0$$), with conjugate eigenvectors $$v$$ and $$\bar v$$. Write $$v = a + ib$$ with $$a, b \in \mathbb{R}^n$$. Taking real and imaginary parts of $$A(a + ib) = i\omega(a + ib)$$ gives

$$
Aa = -\omega b, \qquad Ab = \omega a.
$$

So the real plane $$\mathrm{span}\{a, b\}$$ is invariant under $$A$$. ($$a$$ and $$b$$ are linearly independent: if they were dependent over $$\mathbb{R}$$, then $$v$$ would be a complex multiple of a real vector, and a real matrix cannot send a real vector to a nonreal multiple of itself.) Inside this plane, write $$x(t) = c_1(t)\,a + c_2(t)\,b$$. Then $$\dot x = c_1 Aa + c_2 Ab = \omega c_2\, a - \omega c_1\, b$$, so

$$
\dot c_1 = \omega c_2, \qquad \dot c_2 = -\omega c_1,
$$

which is our $$2 \times 2$$ rotation again (clockwise in the $$(a, b)$$ coordinates). Its solution $$c_1 = \alpha\cos\omega t + \beta\sin\omega t$$, $$c_2 = -\alpha\sin\omega t + \beta\cos\omega t$$ gives

$$
x(t) = \cos(\omega t)\,(\alpha a + \beta b) + \sin(\omega t)\,(\beta a - \alpha b),
$$

or more compactly $$x(t) = \mathrm{Re}\big(\gamma\, e^{i\omega t} v\big)$$ with $$\gamma = \alpha - i\beta$$ (expand to check). The trajectory is periodic with period $$2\pi/\omega$$, so $$\omega$$ is still the angular frequency. But in the original coordinates it is an __ellipse__, not a circle: it is a circle only when $$a \perp b$$ and $$\|a\| = \|b\|$$.

This also answers the question for readers above (skip this paragraph if you'd like to try it first). If $$V_1 = a + ib$$, then $$V_2 = \bar V_1 = a - ib$$, so $$V_1 + V_2 = 2a$$ and $$j(V_1 - V_2) = j \cdot 2ib = -2b$$. The jPCA recipe simply extracts the real invariant plane $$\mathrm{span}\{a, b\}$$, up to scaling. For a skew-symmetric $$M$$ the plane comes out "round" automatically. Since $$v^\top M v$$ is a scalar, it equals its own transpose $$v^\top M^\top v = -v^\top M v$$, so $$v^\top M v = 0$$. On the other hand $$v^\top M v = i\omega\, v^\top v$$. Hence $$v^\top v = (\|a\|^2 - \|b\|^2) + 2i\,a^\top b = 0$$ (no complex conjugate here), which says exactly $$\|a\| = \|b\|$$ and $$a \perp b$$. So after normalization, $$jPC_1$$ and $$jPC_2$$ are orthonormal, and the projected trajectory is a circle.

__Step 2: the diagonalizable case is a rotation seen through a linear distortion.__ Suppose $$A$$ is diagonalizable over $$\mathbb{C}$$, with eigenvalues $$\pm i\omega_1, \dots, \pm i\omega_m$$ and possibly some zeros. Collect the real pairs $$(a_k, b_k)$$ from Step 1 and a basis of $$\ker A$$ into the columns of a real invertible matrix $$P$$. The relations $$Aa_k = -\omega_k b_k$$, $$Ab_k = \omega_k a_k$$ say that

$$
P^{-1}AP = B = \mathrm{diag}\big(\omega_1 J,\ \dots,\ \omega_m J,\ 0, \dots, 0\big), \qquad J = \begin{bmatrix} 0 & 1 \\ -1 & 0 \end{bmatrix},
$$

and therefore

$$
e^{At} = P\, \mathrm{diag}\big(R(\omega_1 t),\ \dots,\ R(\omega_m t),\ I\big)\, P^{-1}, \qquad R(\theta) = e^{\theta J} = \begin{bmatrix} \cos\theta & \sin\theta \\ -\sin\theta & \cos\theta \end{bmatrix},
$$

using $$J^2 = -I$$, so that $$e^{\theta J} = \cos\theta\, I + \sin\theta\, J$$. In words: the solution is a superposition of $$m$$ elliptical oscillations, one in each invariant plane, each at its own frequency $$\omega_k$$, plus a constant component in $$\ker A$$. If the frequencies are incommensurate, the trajectory never closes and winds densely around a torus (quasi-periodic motion).

Notice that $$B$$ is skew-symmetric. So __a diagonalizable real matrix with purely imaginary eigenvalues is similar to a skew-symmetric matrix__, $$A = PBP^{-1}$$. In the coordinates $$y = P^{-1}x$$ the dynamics $$\dot y = By$$ is a pure rotation and $$\|y\|$$ is conserved. Back in the original coordinates this means the quadratic form

$$
x^\top Q\, x, \qquad Q = P^{-\top}P^{-1},
$$

is conserved, so every trajectory lives on an ellipsoid of the positive definite matrix $$Q$$. The skew-symmetric constraint in jPCA corresponds to the special case where $$P$$ can be chosen orthogonal, $$Q = I$$: the ellipsoids are spheres, the invariant planes are mutually orthogonal, and the orbits are circles. A general $$A$$ with imaginary spectrum describes the same kind of rotation, only seen through the linear distortion $$P$$. I think this is a useful way to read the skew-symmetric fit: it bets that the PCA coordinates are already "round" with respect to the rotation.

__Step 3: without diagonalizability, imaginary eigenvalues are not enough.__ If $$A$$ has a repeated imaginary eigenvalue with a nontrivial Jordan block, the solution picks up polynomial factors in $$t$$. The simplest case is the eigenvalue $$0$$ (purely imaginary in a degenerate sense) with $$A = \begin{bmatrix} 0 & 1 \\ 0 & 0 \end{bmatrix}$$: then $$e^{At} = \begin{bmatrix} 1 & t \\ 0 & 1 \end{bmatrix}$$, a shear that grows linearly. A genuinely oscillating example lives in $$\mathbb{R}^4$$: with $$A = \begin{bmatrix} \omega J & I \\ 0 & \omega J \end{bmatrix}$$, write $$A = D + N$$ with $$D = \mathrm{diag}(\omega J, \omega J)$$ and $$N = \begin{bmatrix} 0 & I \\ 0 & 0 \end{bmatrix}$$. These commute and $$N^2 = 0$$, so

$$
e^{At} = e^{Dt}(I + Nt) = \begin{bmatrix} R(\omega t) & t\,R(\omega t) \\ 0 & R(\omega t) \end{bmatrix}.
$$

The eigenvalues are $$\pm i\omega$$ (each twice), yet the first two coordinates rotate with an amplitude growing like $$t$$: a spiral that is not driven by any real part. Skew-symmetric matrices can never do this, since they are always diagonalizable (they are normal, see the last section), so jPCA rules this case out by construction.

Two remarks connect this to other posts. First, everything above is the matrix exponential at work, which is the subject of my [post on the exponential map]({% post_url 2025-08-29-GeoMumble(1)-exponential-map %}). Second, pure rotation is fragile. A center (purely imaginary eigenvalues) is not hyperbolic, so the Hartman–Grobman theorem does not apply: adding an arbitrarily small real part to the eigenvalues turns the ellipses into spirals, and in a nonlinear system the linearization alone cannot decide what happens near such an equilibrium (see §1.4 of [Manifold (4)]({% post_url 2026-03-06-Manifold(4)-VectorFields %}), which also describes jPCA as fitting the best rotational vector field). I take this as one more reason to read the jPCA rotations as a description of roughly one cycle of transient dynamics, rather than as evidence of a sustained oscillator, which is the point of the next section.



### Quasi-similarity: micro-vs macro- explainers
One caveat from this paper is that the extracted neural trajectory is only "quasi-oscillatory", not always a complete rotation: the oscillation usually exists for barely 1 cycle. It's a little unclear how the activities would evolve if more than $$200ms$$ of neural population activities, recorded outside of this structured delay paradigm, are projected using jPCA. At the same time, for many neurons, the preparatory and movement-related single neuron responses do exhibit some quasi-oscillations which last for about 1 cycle (See in below).

<div class="row mt-3">
    <div class="col-sm mt-3 mt-md-0 text-center">
        {% include figure.liquid loading="eager" path="assets/img/jPCA/jPCA_fig_2.png" class="img-fluid rounded z-depth-1" zoomable=true
        width="70%" %}
    </div>
</div>
<div class="caption">
    Adapted from Fig. 2 in {% cite jpca %}. Trace colors are according to the strength of preparatory activities (red with greatest preparotory response). It allows clear view of the evolution of preparatory patterns during the movement. 
</div>

I mentioned the word __emergence__ at the beginning a little bit. I don't think anyone ever doubts that the population level behavior is composed of, or resulting from, micro-level patterns from units in the population. The key question is what is the __correct__ first level of explanation for the corresponding object of the selected problem. Will the microstates encode the "fundamental truth", if any, or the emergent structures provide the most fundamental explanation. You probably can tell that I'm being very vague here. Actually, this debate, or the gradual shift from reductionism to emergence, exists in many fields nowadays across computational/systems/cognitive neuroscience, LLM from deep learning, and of course physics, etc. In this paper the authors did not give a clear explanation of how such single unit level multiphasic response produces the observed rotation structure at the population level. However, it was indeed observed that the jPCA projection onto each axis does exhibits similar patterns as single-neuron response(shown below)

<div class="row mt-3">
    <div class="col-sm mt-3 mt-md-0 text-center">
        {% include figure.liquid loading="eager" path="assets/img/jPCA/jPCA_supfig_1.png" class="img-fluid rounded z-depth-1" zoomable=true width="60%" %}
    </div>
</div>
<div class="caption">
    Adapted from Supplementary Fig. 1 in {% cite jpca %}. The projections onto jPC's are similar to single neuron response. 
</div>

The quasi-similarities (I think this might nicely capture the fuzzy feeling here) of signal patterns through time (shown by the 2 figures above) in the population level and the single-neuron level could be explained by the fact that jPC's capture the most conscipuous patterns in the data among the recorded neural population, or that each jPCA projection is a weighted sum/average of individual-neuron resopnses. Likewise, each single neuron could also be interpreted as a combination of all the jPC projected patterns, except that the intertwined relationship is not obvious if just viewed from a single neuron or a pattern itself. 

### Multiphasic response and phase difference
A multiphasic response means that a single neuron’s activity might rise and fall (or exhibit multiple peaks and troughs) over time during a reaching movement. Indeed, from the above figures we could observe that motor cortex neurons often exhibit these complex, multiphasic temporal patterns. From there we might argue that perhaps a sufficient condition for the rotation structures is that neurons exhibit multiphasic responses. However, this turns out to be not necessarily true. Such complexity at the level of individual neurons, while intriguing, doesn’t automatically translate into coherent rotational dynamics at the level of the population. The authors also tested on a "complex-kinematic model" and recorded EMG. Though both carry multi-phasic reponses, they do not show clear rotation patterns. 

In the end, as the authors argued, multiphasic responses are not enough: we also need the multi-phasic patterns to have consistent phases for around 90 degrees apart. This is an intriguing math argument. Indeed, for the population to trace out a rotational trajectory, at least 2 temporal patterns need to be phase-shifted by __90 degrees__ (if there's amplitude change then the trajectory should be an ellipse) with the same frequency (if different frequencies or time-dependent frequencies, might be more complex). Observed rotation implies the existence of a complex eigenvector pair and a 2D subspace whose coordinates are quadrature components ($$90$$ degrees apart) with common frequency after appropriate linear transform/projection, since such 2D subspace might not show itself in high D space. On the contrary, wwo components in $$90$$ degrees phase lag with the common frequency produce an elliptical rotation in their plane (circle if with the same amplitude). If frequency is different or with drifting phase/amplitude, a clean rotation need not appear. In reality, among high dimensional noise and condition-dependent variance, even a clean rotation might be burried in non-oscillatory trajectories. 

### From oscillation to non-oscillation
Another core question is how such rotational pattern generates non-oscillatory movement patterns, e.g. reaching. The authors conducted some further simulation analyses and demonstrated that it's possible to reconstruct EMG (deltoid) activities from weighted sum of rotations with different magnitude and phases (they call this the generator-model). It's interesting to see this because EMG does not acquire the latent rotational patterns, yet it could be reconstructed from rotational dynamics. Further quantification analyses also showed that only the neural data and generator-model exhibit rotational patterns, whereas two other models (velocity-tuned, complex-kinematic models) do not. Since EMG showed only weak rotation, as the authors put, this further illustrates that the latent rotation dynamics do not necessarily result from a muli-phasic reponse, but how such response is constructed. 

### Speed vs. amplitude
One interesting finding is that the speed of movements is not encoded as the speed of the latent trajectories (they have similar angular velocity). The amplitude of rotation dictates different movement speeds (for example faster or slower reaches). As Churchland et al. argued, this could be nicely explained since rotations with larger amplitude represent more strongly multi-phasic responses, with which EMG frequently entails larger accelerations. 

### The effect of cross-condition mean
The rotational structure is dependent upon the initial states (dynamical systems view) specified by the prepratory activities, which captures the condition-dependent activities (here condition refers to experiment conditions). Indeed, to clearly observe such differences, the cross-condition mean is substracted first for each single neuron before PCA/jPCA. The authors also illustrated the effects of keeping the cross-condition mean, as shown below:

<div class="row mt-3">
    <div class="col-sm mt-3 mt-md-0 text-center">
        {% include figure.liquid loading="eager" path="assets/img/jPCA/jPCA_supfig_11.png" class="img-fluid rounded z-depth-1" zoomable=true width="60%" %}
    </div>
</div>
<div class="caption">
    Adapted from Supplementary Fig. 11 in {% cite jpca %}. 
</div>

The goal of mean subtraction is to preserve only data distinguished in different conditions. In panel a. and b., each trace represents a trial-averaged firing rate for one (experiment) condition, with the same coloring scheme indicating the strength of preparatory activities. The yellow trace indicates the cross-condition mean for that neuron. Panel b. substracts the mean (yellow line being 0 all along) while panel a. keeps it. If without substraction of cross-condition mean, the first jPCA plane would preserve condition-independent curved trajectories. The authors argued that this is not surprising, since many neurons exhibit similar behaviors across different conditions, which are thus naturally captured by PCA projections. Since jPCA is extracting patterns from PCA space, it's expected that such patterns would be kept. Interestingly, even in panel c., these trajectories still carry some curvature, though it's difficult to pinpoint how it's theoretically generated. Panel d. displays the jPCA projection onto the second jPC plane ($$jPC3_, \; jPC_4$$) and we do see similar rotational structures dependent upon initial states specified by the preparatory activities. Consequently, to always explore the condition-dependent dynamics, the authors argued to substract cross-condition mean first before PCA/jPCA. 

### Skew-symmetric constraint: prior or posterior 
The authors stressed that because they are interested in only in rotational linear dynamical systems, the original least square problem is solved under constrained optimization. However, I'm a little confused why not fitting a general linear dynamical system and then extract out the __unique__ skew-symmetric component, onto which the neural data could be projected to observe the rotational effects. In this manner, the fitted $$M^{*}$$ instead of $$M_{skew}^{*}$$ might capture more subtle dynamics and would not distort the inherent dynamical components. 


## Conclusions
In summary, 

> 1] M1 reaching behavior supports the dynamical systems perspective 
> 
> 2] Rotation is a ubiquitous phenomenon, and does not relate to movement curvature and orientation
> 
> 2] Preparatory activities encode the initial conditions for the underlying dynamical system

The shift of views from single neuron analysis in pursuit of movement/behavior correlates/representations, to a dynamical system analysis at the neural population level, is becoming an increasingly populat domain. As we will see later, the other side of the same story, geometry instead of dynamics, will quickly come into the arena under the name of neural manifold. This notion, with both the aboundance of aesthetic elegance and disatisfying lack of mathematical rigor from either topology or differential geometry, will be an eternal theme for the following research, projects, and blogs of mine. 


## Open Querries
1] The annotomical circuitry that leads to the dynamical system/latent trajectory is still unclear. 

2] What happens after the 200ms? As shown in Supp Movie 3 below, how would the observed rotations evolve later in time (notice that all the rotations exist for merely 1~1.5 cylces)? Do they end up in the same positions (or just same in this subspace)? 

<div class="row mt-3">
    <div class="col-sm mt-3 mt-md-0 text-center">
        {% include video.liquid path="assets/video/jPCA/jPCA_Supp_Video_3.mp4" class="img-fluid rounded z-depth-1" controls=true autoplay=true %}
    </div>
</div>
<div class="caption">
    Adapted from Supplementary Movie 3 in {% cite jpca %}, showing the evolution of the projected states. 
</div>

3] Although in the Discussions section, I briefly talked about the reason for existence of the rotational structures, The problem still remains as to how individual oscillations of different phases and amplitudes would result in a consistent rotation. 

4] Inspired from the jPCA algorithm, apart from $$\Sigma$$ (covariance of demeaned data) or $$M^*$$, is there other way of capturing the data statistics from different perspectives?


## Extensions
### Hermitian, unitary, and normal matrices
Churchland and colleagues put the following at the end of the 
[Supplementary Information](https://static-content.springer.com/esm/art%3A10.1038%2Fnature11129/MediaObjects/41586_2012_BFnature11129_MOESM225_ESM.pdf):

> "The convenience of being able to eigendecompose a
summary matrix and yield orthogonal vectors belongs to the class of normal matrices, which by definition
are diagonalizable by a unitary matrix. The class of normal matrices includes symmetric and skew-symmetric matrices, among others. This fact suggests a broader class of PCA variants that are a subject
of future work."

In order to understand the inner workings of matrix decomposition, I'd like to review first the following definitions. 

> _Def_: The Hermitian tranpose (or conjugate transpose) of a matrix $$A$$ is denoted as $$A^{\dagger} = \bar{A}^{T}$$, which is tranpose of the complex conjugate (applied to each entry). Equivalent notations are $$A^H, \; A^{*}$$. Notice that for a real matrix $$A \in \mathbb{R}^{n \times n}, \; A^{\dagger} = A^{T}$$. 
>
>   
> _Def_: A matrix is called __Hermitian__ (or __self-adjoint__) if 
> $$
> A = A^{\dagger}
> $$. 
> Notice that if A is a real __Hermitian__ matrix, then it is equivalently __symmetric__.   
>
>. 
> _Def_: A matrix $$U$$ is called __unitary__ if
> $$
> U^{\dagger}U = I
> $$
> Notice that a real __unitary__ matrix is equivalently __orthogonal__.   

We also have the following theorems for the above special matrices (more discussions seen in this [note](https://www.math.purdue.edu/~eremenko/dvi/lect3.26.pdf)):

>_Spectral theorem_ for Hermitian matrices: For a __Hermitian__ matrix,
>
>(i) all eigenvalues are real,  
>
>(ii) eigenvectors corresponding to distinct eigenvalues are orthogonal,  
>
>(iii) there is an orthonormal basis consisting of eigenvectors.  

and likewise 

>_Spectral theorem_ for unitary matrices: For a __unitary__ matrix,
>
>(i) all eigenvalues have magnitude 1,  
>
>(ii) eigenvectors corresponding to distinct eigenvalues are orthogonal,  
>
>(iii) there is an orthonormal basis consisting of eigenvectors.  

Consequently, Hermitian and unitary matrices are always __diagonalizable__ (indeed some eigenvalues might be the same). Notice that eigenvectors of any matrix corresponding
to distinct eigenvalues are linearly independent. Here with Hermitian and unitary matrices they are not only linearly indepedent, but also __orthogonal__.

Theorems (i) for both Hermitian and unitary matrices could be proven separately. Since (ii) and (iii) are the same, we might be thinking about looking for a greater class of matrices which include these two types, while carrying more general properties, entailing (ii) and (iii). Let me introduce the following: 

> _Def_: A normal matrix is a matrix that commutes with its adjoint: 
> $$
> [A, A^{\dagger}] = 0
> $$
> where [B, C] = BC - CB

Note that Hermitian and unitary matrices are special cases of a normal matrix. __Skew-Hermitian__ ($$A^{\dagger} = -A$$; in real case, skew-symmetric) matrices are also normal matrices. Also, the previous definitions will be helpful for the next extension into Lie group/algebra. For normal matrices we have the following:

> _Spectral theorem_ for normal matrices: A matrix is __normal__ _if and only if_ there is an orthogonal basis
consisting of eigenvectors.

The above is equivalent to saying that a normal matrix $$A$$ is __unitarily diagonalizable__: 

$$
A = U\Lambda U^{\dagger}
$$

where $$U$$ is unitary (orthogonal if $$A$$ is real), and $$\Lambda$$ is diagonal. From the above theorem we could easily see that a symmetric matrix $$A$$ has all real eigenvalues (becuase it's a Hermitian matrix). Consequently, it has the decomposition: 

$$
A = B \Lambda B^{-1}
$$

where $$\Lambda$$ is a real diagonal matrix, B orthogonal.

The speicality of the spectral theorem on normal matrices is that for non-normal matrices, you might still have eigenvectors, but they don’t form an orthogonal basis (sometimes they don’t even span the whole space). For example, $$A = \begin{bmatrix}1 & 1 \\ 0 & 1 \end{bmatrix}$$, which has identical eigenvector so even not a full basis. Normal matrices are exactly those that can be diagonalized by an orthogonal (or unitary) change of basis, with nice orthogonal eigenvectors spanning the whole space.

There's also a famous fact between Hermitian and unitary matrix:

> There exists a 1-1 correponsdence between the set of unitary matrices $$U$$ and the exponental of the set of Hermitian matrices $$H$$, i.e.:
>
> $$
> U = exp(iH)
> $$

The proof is not hard and not displayed here. The message it encodes is important: the unitary matrices are exactly in the format of the exponential map (same name as in LDS, different meaning, but could be interpreted similarly; see the future blog) of Hermitian matrices. 

Similarly, we could show the following for orthogonal matrices: Given $$A$$ as a skew-symmetric (real) matrix ($$A^{\dagger} = A^{T} = -A$$), notice first that 

$$
-iA = iA^T = iA^{\dagger} = (-iA)^{\dagger}
$$

Consequently, $$-iA$$ is a Hermitian matrix and thus since

$$
e^{A} = e^{i(-iA)} = e^{i(-iA)^{\dagger}}
$$

Then $$e^{A}$$ is a unitary matrix. Since $$A$$ is real, $$e^{A}$$ has to be real. Consequently, $$e^{A}$$ is an orthogonal matrix. In other words, the exponential map of __skew-symmetric__ matrices leads to an __orthogonal__ matrix. However, this mapping does not result in all orthogonal matrices:

$$
det(e^A) = e^{trA} = e^{0} = 1
$$

which means that this mapping only characterizes rotation matrices (determinant equal to 1, unlike reflection which changes the orientation). Again, we arrive at the logic of fitting a skew-symmetric matrix for rotational dynamics, from pure matrix calculation (a little bit of Lie group/algebra flavor, but without resorting to the fact that the solution of LDS is matrix exponential mapping; Or maybe there's a deeper connection?). 


### Linear transformation and decomposition
Notice that within jPCA, the authors made the following decomposition: $$M = M_{symm} + M_{skew}$$, which naturally dissects the linear dynamics into expansions/contractions and rotations. I'm wondering whether similar decomposition can be made for general linear transformation (not necessarily in the linear dynamical systems framework) $$A \in \mathbb{R}^{k \times k}$$ for $$y = Ax, \; x,y \in \mathbb{R}^{k}$$. 

Again, any real square matrix $$A$$ can be uniquely decomposed into:

$$
A = S + K
$$

where $$S = (A + A^T)/2$$ is symmetric, and $$K = (A - A^T)/2$$ is skew-symmetric. Consequently, $$y = Ax = (S + K)x = Sx + Kx$$. Let's interpret each component separately. 

For the symmetric part $$Sx$$, based on the above __spctral theorem for Hermitian matrices__, because $$S$$ is diagonalizable with real eigenvalues and orthogonal eigenvectors, its effect is to scale space (stretch or compress) along mutually orthogonal directions. An example will be to turning a circle into an ellipse (pure stretching).

For the skew-symmetric part $$Kx$$, it represents the "rotation-like" part of the transformation. In fact, $$\forall x, \; x^T(Kx) = 0$$ (simple proof). Consequently, $$Kx$$ is always orthogonal to $$x$$. While $$K$$ teleports $$x$$ to orthogonal positions, it might also scale it (according to its matrix elements). A simple example below: the 2D skew-symmetric matrix is of the form:

$$
\begin{bmatrix}
0 & -\alpha \\
\alpha & 0
\end{bmatrix}
$$

if $$\alpha \neq 0$$, then alongside the orthogonal teleportation there's indeed some scaling. A deeper interpretation of the decomposed skew-symmetric matrix here is still to relate it with the exponential map and rotation matrix: unsurprisingly, the exact reason it's associated with "rotation" is that the matrix exponential of a skew-symmetric matrix $$e^{tK}$$ is always a rotation. Although I proved this statement above, we could also draw some intuition if we begin with some infinitesimal analysis:

If we look at rotation by a small angle $$\theta$$ (still in 2D): 

$$
R(\theta) \approx I + K\theta
$$

where 

$$K = 
\begin{bmatrix}
0 & -1 \\
1 & 0
\end{bmatrix}
$$

Here $$R(\theta)$$ is finite rotation, and $$K$$ is the infinitesimal generator: the first-order linear part of the rotation near identity (Lie algebra?). This connection is exact through the matrix exponential:

$$
R(\theta) = e^{\theta K}
$$

For any skew-symmetric $$K$$, $$e^{\theta K}$$ is a true rotation matrix, and that's why we call $$K$$ a generator: by exponentiating it we recover a roataion matrix. If we take the first order Tyler expansion on $$e^{\theta K}$$ (really, just truncate the first two terms $$I, K\theta$$ based on the matrix exponential definition), we get the exact approximation of $$R(\theta)$$ as above. In the end, $$K$$ by itself is not a rotation (since it’s not orthogonal), but it encodes the infinitesimal direction of change: skew-symmetric matrices are the infinitestimal generators of rotations. 

Geometrically, we could also think about rotate a vector in a small time step $$\Delta t$$:

$$
v(t + \Delta t) \approx v(t) + \Delta Kv(t)
$$

where $$Kv(t)$$ is perpendicular to $$v(t)$$, thus encoding a vector tangent to the movement trajectory (thus a circle $$\rightarrow$$ rotation). 

By the way, the above is a 2D example. In 3D, skew-symmetric matrices correspond to rotation axes, via the famous __Rodrigues formula__.

Then a next question is: how about $$M \in \mathbb{R}^{k \times l}, k \neq l$$? This definitely cannot be a dissection into symmetric and skew-symmetric matrices because this general $$M$$ is not a square matrix at all. Moreover, if we want to extend to non-square matrix, we are absolutely out of the realm of dynamical systems. How do we characterize a general linear transformation? 

In that case we can conduct the following 2 decompositions: one is called polar decomposition. For any real matrix $$A$$, it admits a polar decomposition:

$$
A = UP
$$

where $$U$$ is a "partial" isometry (orthogonal on the column space of $$A$$, behaving like a rotation/reflection), and $$P = A^TA/2$$ is symmetric positive semidefinite (behaving like scaling/stretching). If 
$$A$$ is square and invertible, $$U$$ is orthogonal and $$P$$ is symmetric positive definite. 

Or an even more general form of decomposition: the well-known __SVD__ decomposition:

$$
A = U\Sigma V
$$

where $$U, V$$ are orthogonal and $$\Sigma$$ is diagonal. In this decomposition, $$V$$ rotates the input space, $$\Sigma$$ stretches along the axes, and $$S$$ adds another result to the output space. 

### Relations with Matrix Lie group and Lie algebra
In fact, the above discussion already taps into the domain of Lie algebra but without formally defining the underlying group/algebra structure. Specifically, the set of all $$n \times n$$ real skew-symmetric matrices $$K$$ forms a __vector space__, denoted $$\mathfrak{so}(n)$$. Importantly, this space is closed under the Lie bracket:

$$
[K_1, K_2] = K_1K_2 - K_2K_1
$$

(we've already seen this above for definition of normal matrices). Consequentl, $$\mathfrak{so}(n)$$ is formally a __Lie algebra__. Not surprisingly, the correspondingly __Lie group__ is the __special orthogonal group__: 

$$
SO(n) = \{Q \in GL_n(\mathbb{R}) | QQ^T = I, det(Q)=1\}
$$

This is exactly the group for rotation. The relation between the Lie group and Lie algebra is naturally established by the __exponential map__. Lie theory tells us that the tangent space of a Lie group at the identity element forms a Lie algebra. Specifically, 

$$
Q = e^K \in SO(n), \; \forall K \in \mathfrak{so}(n)
$$

Interestingly, we arrived at the same exact relationship between skew-symmetric matrices and matrices representing rotation (special orthogonal groups with determinant 1) from 2 perspectives: dynamical systems and Lie group/algebra. Consequently, you might feel that there's a more fundamental connection. Yes there is and I'll write out a separate blog on it! 


<!-- ### Cartan decomposition of Lie algebra -->
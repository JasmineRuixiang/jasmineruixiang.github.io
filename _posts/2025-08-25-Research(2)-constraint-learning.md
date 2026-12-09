---
layout: post
title: Learning and Constraints
date: 2025-08-25 22:09:34
description: Neural constraints on learning, both spatial and temporal
series: Computational Neuroscience/BCI Research
tags: 
    - "Learning"
    - "Neural Manifold"
    - "Dimensionality Reduction"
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

This blog covers two papers which focuses on exploring constraints during learning in monkey's behavior from different perspectives. The first one {% cite Sadtler2014 %} approaches the constraint as a spatial restriction of neural activities residing upon some low dimensional neural manifold, while the second {% cite Oby2025 %} deliberately perturbs the motion sequence, the temporal order movement to explore whether the monkeys are capabable of adapting neural dynamics. In terms of methods, these two papers share much in common in terms of latent space calculation, and in order not to make this blog unbearably long, I will elaborate more on the first paper's algorithms, while glossing over many details in the second. In total, through juxtaposing these studies, hopefully we could glean some integrated thoughts on the constraints of neural dynamics form both the spatial and temporal perspectives. 

Both spatial (neural manifold view) and temporal (dynamical system view) on constraints of neural activities. 

# Spatial constraints (Sadtler et.al. 2014)
## Experiment setup
For {% cite Sadtler2014 %}, two male Rhesus macaques were trained to perform closed-loop BCI cursor task (Radial 8). Around 85-91 neural units (threshold-crossings) were recorded. The experiment pipeline is demonstrated below:

<div class="row mt-3">
    <div class="col-sm mt-3 mt-md-0 text-center">
        {% include figure.liquid loading="eager" path="assets/img/learning_constraint/Fig_1a.png" class="img-fluid rounded z-depth-1" zoomable=true
        width="70%" %}
    </div>
</div>
<div class="caption">
    Adapted from Fig. 1a in {% cite Sadtler2014 %}. Note that on the right hand side the authors already presented where to place the two kinds of perturbation. The color scheme (green, yellow, and black) is consistent throughout figures in this paper.
</div>


## Decoding paradigm
### Dimensionality reduction technique
The control space is just 2D because the decoder output is cursor velocities in $$\mathbb{R}^2$$, illustrated as black line in Fig.2 black line (Note: it's actually a 2D plane, but here for simplicity shown as a black line ($$\mathbb{R}^1$$)). 

They used Factor Analysis (Santhanam et al., 2009, "Factor-analysis methods for higher-performance neural prostheses", *Journal of Neurophysiology*; see also Yu et al., 2009, "Gaussian-process factor analysis for low-dimensional single-trial analysis of neural population activity", *Journal of Neurophysiology*; I'll write a blog on GPFA later) to extract what they called the "intrinsic manifold", which captures the co-modulation patterns among the recorded neural population. This is shown as the underlying yellow plane in Fig.2 (might be confusing, but it's not the 2D control space). Note that at the time of publication, neural manifold was not yet in a popular trend, so the authors briefly characterized the term "intrinsic manifold" with the following illustration:

<div class="row mt-3">
    <div class="col-sm mt-3 mt-md-0 text-center">
        {% include figure.liquid loading="eager" path="assets/img/learning_constraint/Fig_1b.png" class="img-fluid rounded z-depth-1" zoomable=true
        width="65%" %}
    </div>
</div>
<div class="caption">
    Adapted from Fig. 1b in {% cite Sadtler2014 %}. .
</div>

The authors further elaborated on the intrinsic manifold and its associated dimensionality at the end of the paper. For consistency of comparisons, Sadtler et. al. used a __linear__ 10-D intrinsic manifold across all days. They then performed some offline analysis to explore if 10 is a legitimate choice. Specifically, they estimated the intrinsic dimensionality (EID) as the peak of maximal cross-validated log-likelihood (LL). In panel a the vertical bars represent the standard error of LL from across 4 cross-validation folds. Panel b. shows EID for all days and both 2 monkeys. The authors also showed the LL difference between 10D manifold vs manifold with EID (panel c., with units being the the number of standard errors of LL for the EID model). From panel c. the authors observed that 89% of days the 10-D manifold only differs within one standard error of LL with the EID manifold. Panel d. indicates the cumulative explained variance by the 10-D manifold. Notice that 10 dimensions already explained almost all neural variance. 

<div class="row mt-3">
    <div class="col-sm mt-3 mt-md-0 text-center">
        {% include figure.liquid loading="eager" path="assets/img/learning_constraint/Fig_4.png" class="img-fluid rounded z-depth-1" zoomable=true
        width="70%" %}
    </div>
</div>
<div class="caption">
    Adapted from Fig.4 in {% cite Sadtler2014 %}.
</div>

The factor analysis method works in the following way (I'll keep the same notation as the paper). Let's assume the high dimensional neural signal (here the z-scored spike counts) acquired every 45ms time bin is denoted as $$u \in \mathbb{R}^{q \times 1}$$ (naturally, $$q$$ neural units), and $$z \in \mathbb{R}^{10}$$ the latent variable. Factor analysis assumes the observed neural activity is related to the unobservable latent variables under a Gaussian distribution:

$$
\begin{equation}
u \mid z \sim N(\Lambda z + \mu, \psi)
\end{equation}
$$

where the latent vector is assumed to come from 

$$
\begin{equation}
z \sim N(0, I)
\end{equation}
$$

Here the covariance matrix $$\psi$$ is diagonal. Consequently, the intrinsic manifold is defined on the span of the columns of $$\Lambda$$, and each column of $$\Lambda$$ represents a latent dimension where $$z$$ encodes the corresponding projections/coordinates. All three parameters $$\Lambda, \mu, \psi$$ are estimated from __Expectation-Maximization (EM)__ method (I'll also write a blog about this later, especially how it as a classical inferenc engine is closely related to Evidence Lower Bound (__ELBO__), a populat loss/objective function for modern-day generative models based on DNN like VAE and Diffusion). 


### Intuitive mapping
The intuitive mapping is selected by fitting a modified Kalman Filter (Wu, Gao, Bienenstock, Donoghue & Black, 2006, "Bayesian population decoding of motor cortical activity using a Kalman filter", *Neural Computation*). Specifically, for each __z-scored__ spike count $$z_t$$, after obtaining the posterior mean $$\hat{z}_{t} = E[z_t \mid u_t]$$ and __z-scoring__ each dimension (these z-scorings are important, which will be stressed a multiple times later), the authors started with the common linear dynamical system (LDS) assumption of Kalman Filter:

$$
\begin{align}
x_t \mid x_{t-1} &\sim N(Ax_{t-1} + b, Q) \\
\hat{z}_t \mid x_t &\sim N(Cx_t + d, R)
\end{align}
$$

The parameters $$A,b,Q,C,d,R$$ are obtained by maximum likelihood estimation, where $$x_t$$ is the estimate of monkey's intended velocity (label for the data). Since the spike counts and the latent factors were both __z-scored__ and the calibration kinematics were centered, $$\mu = d = b = 0$$. 

Consequently, by filtering the goal is to estimate $$\hat{x}_{t} = E[x_t \mid \hat{z}_{1}, \;, ... \;, \hat{z}_{t}]$$. The authors directly gave out the formula below to express $$\hat{x}_t$$ in terms of the final decoded velocity at the previous step $$\hat{x}_{t-1}$$ and the current z-scored spike count $$u_{t}$$: 

$$
\begin{equation}
\hat{x}_t = M_1 \hat{x}_{t-1} + M_2 u_t
\end{equation}
$$

$$
\begin{equation}
M_1 = A - KCA
\end{equation}
$$

$$
\begin{equation}
M_2 = K\Sigma_{z}\beta
\end{equation}
$$

$$
\begin{equation}
\beta = \Lambda^T(\Lambda \Lambda^T + \Psi)^{-1}
\end{equation}
$$

where $$K$$ is the steady-state Kalman gain matrix. As part of the process of z-scoring the latent factors, $$\Sigma_z$$ is a __diagonal__ matrix whose diagonal element ($$p, p$$) refers to the inverse of standard deviation of the $$pth$$ factor. Since both spike counts and latent factors are __z-scored__, the perturbed mappings (see in the next section) "would not require a neural unit to fire outside of its observed spike count range".

The above formula might sound confusing, so I present below a detailed derivation. It's not so complicated but readers who are not interested in derivation feel free to skip it. 

#### Derivation of the iterative filtering equation
I'll derive the above formula (5 - 8) in the following 3 steps. In the end, this is nothing brand new and elusive. 

> Step 1: Obtain the posterior of $$z \mid u$$
>
> Step 2: z-score the latents
>
> Step 3: Apply Kalman filter
>

##### Step 1: Linear Gaussian system 
I'll start with a well-known fact about linear Gaussian system (this derivation is also the core of Gaussian Process and Kalman Filter; Stop for a second and marvel again at the all-encompassing power of Gaussian distribution). Assume two random vectors $$z \in \mathbb{R}^m$$ and $$x \in \mathbb{R}^n$$ which follow the Gaussian distribution:

$$
\begin{equation}
p(z) = N(z \mid \mu_z, \Sigma_z)
\end{equation}
$$

$$
\begin{equation}
p(x \mid z) = N(x \mid Az + b, \Omega)
\end{equation}
$$

The above illustrates a __linear Gaussian system__. Note that $$A \in \mathbb{R}^{n \times m}$$. Consequently, the correponsding joint distribution $$p(z, x) = p(z)p(x \mid z)$$ is also a Gaussian with an $$(m + n)$$ dimensional random vector:

$$
\begin{equation}
p(z, x) = N(
\begin{bmatrix}
z \\
x
\end{bmatrix} \mid
\tilde{\mu}, \tilde{\Sigma})
\end{equation}
$$

where

$$
\begin{align}

\tilde{\mu} &= 
\begin{bmatrix}
\mu_z \\
A\mu_z + b
\end{bmatrix} \\

\tilde{\Sigma} &= 
\begin{bmatrix}
\Sigma_z & \Sigma_z A^T \\
A\Sigma_z & A\Sigma_z A^T + \Omega
\end{bmatrix}

\end{align}
$$


The above could be easily derived from matching the corresponding moments, so I will not show in full details. From this joint Gaussian, we could thus easily continue to write out the posterior distribution:

$$
\begin{equation}
p(z \mid x) = N(z \mid \mu', \Sigma')
\end{equation}
$$

where

$$
\begin{equation}
\mu' = \mu_z + \Sigma_z A^T(A\Sigma_z A^T + \Omega)^{-1}(x - (A \mu_z + b))
\end{equation}
$$

$$
\begin{equation}
\Sigma' = \Sigma_z - \Sigma_z A^T(A\Sigma_z A^T + \Omega)^{-1}A\Sigma_z
\end{equation}
$$

The above posterior is known as __Bayes' rule for Gaussians__. It states that if both the prior $$p(z)$$ and the likelihood $$p(x \mid z)$$ are Gaussian, so is the posterior $$p(z \mid x)$$ (equivalently, Gaussian prior is a __conjugate prior__ of Gaussian likelihood or Gaussians are __closed under updating__, {% cite pml2Book %} P29).  One interesting fact is that although the posterior mean is a linear function of $$x$$, the posterior covariance is entirely independent of $$x$$. This is a peculiar property of Gaussian distribution (Interested readers please see more explanations in {% cite pml2Book %} sections 2.3.1.3, 2.3.2.1-2, and 8.2). Finally, keen readers might already perceive the equation (15,16) prelude the form of the Kalman Filter posterior update equations. 

From the above posterior Gaussian form, by plugging in the notations specified in (1-2) with $$z = z_t, \; x = u_t, \; \mu_z = 0, \; \Sigma_z = I \;, A = \Lambda, \; b = \mu \;, \Omega = \Psi$$ we obtain the following:

$$
\begin{equation}
p(z_t \mid u_t) = N(z_t \mid \mu_{post}, \Sigma_{post})
\end{equation}
$$

where

$$
\begin{align}
\mu_{post} &= 0 + I \Lambda^T(\Psi + \Lambda I \Lambda^T)^{-1}(u_t - (\Lambda 0 + \mu)) \\
&= \Lambda^T(\Psi + \Lambda \Lambda^T)^{-1}u_t
\end{align}
$$

and 

$$
\begin{align}
\Sigma_{post} &= I - I\Lambda^T(\Psi + \Lambda I \Lambda^T)^{-1}\Lambda I \\
&= I - \Lambda^T(\Psi + \Lambda \Lambda^T)^{-1}\Lambda
\end{align}
$$

I deliberately used a different set of notations for the posterior linear Gaussian system, so if you are interested please do this little derivation on your own. Since $$\hat{z}_t = E[z_t \mid u_t]$$, from above we know that 

$$
\begin{equation}
\hat{z}_t = \Lambda(\Psi + \Lambda \Lambda^T)^{-1}u_t
\end{equation}
$$

##### Step 2: Perform z-scoring
The second step is to z-score the posterior mean $$\hat{z}_t$$, which, here, is dividing each position of this vector by the corresponding standard deviation:

$$
\begin{equation}
\hat{z}_{t, z-scored} = 
\begin{bmatrix}
\hat{z}_{t}^{1} / \sigma_{1} \\
\hat{z}_{t}^{2} / \sigma_{2} \\
\vdots \\
\hat{z}_{t}^{p} / \sigma_{p}
\end{bmatrix} = 

\begin{bmatrix}
\frac{1}{\sigma_1} & 0 & 0 &\cdots & 0 \\
0 & \frac{1}{\sigma_2} & 0 & \cdots & 0 \\
\vdots & & \ddots & & \vdots \\
0 & 0 & 0 & \cdots & \frac{1}{\sigma_{p}}
\end{bmatrix} \hat{z}_t = 
\Sigma_z \hat{z}_t

\end{equation}
$$

For simplicity, for the below I'll replace $$\hat{z}_{t, z-scored}$$ with $$\hat{z}_t$$.

##### Step 3: Apply Kalman Filter
As in Step 1, let me right down the filtering equation for a pure Kalman Filter based on the Gaussian linear assumption made in (9-10) (For the following I'll drop off $$b, d$$ since they are 0). The notations below might be a little messy, but I want to keep it rigorous. The hat on $$x, P$$ refer to estimates not ground truth, and $$t \mid t-1$$ indicates prior estimation while $$t \mid t$$ indicates posterior estimation at time point $$t$$.

$$
\begin{align}
\hat{x}_{t|t-1} &= A\hat{x}_{t-1|t-1} \\
\hat{P}_{t|t-1} &= A\hat{P}_{t-1|t-1}A^T + Q \\
K_t &= \hat{P}_{t|t-1}C^T(C\hat{P}_{t|t-1}C^T + R)^{-1}\\
\hat{x}_{t|t} &= \hat{x}_{t|t-1} + K_t(\hat{z}_{t} - C\hat{x}_{t|t-1}) \\
\hat{P}_{t|t} &= (I - K_tC)\hat{P}_{t|t-1}
\end{align}
$$

Again, we play the trick of substitution, starting with (27):

$$
\begin{align}
\hat{x}_{t\mid t} &= \hat{x}_{t \mid t-1} + K_t(\hat{z}_{t} - C\hat{x}_{t \mid t-1})  \\
&= A\hat{x}_{t-1 \mid t-1} + K_t(\hat{z}_t - CA\hat{x}_{t-1 \mid t-1}) \\
&= (A - K_tCA)\hat{x}_{t-1 \mid t-1} + K_t \hat{z}_t \\
&= (A - K_tCA)\hat{x}_{t-1 \mid t-1} + K_t\Sigma_z( \Lambda^T(\Psi + \Lambda \Lambda^T)^{-1}u_t)  \\
&= (A - K_tCA)\hat{x}_{t-1 \mid t-1} + K_t\Sigma_z \Lambda^T(\Psi + \Lambda \Lambda^T)^{-1}u_t 
\end{align}
$$

Finally, if we define $$M_1 = A - KCA$$, $$M_2 = K\Sigma_z \beta$$, $$\beta = \Lambda^T(\Psi + \Lambda \Lambda^T)^{-1}$$ (formula (6-8)), we'd claim what we saw in (5):

$$
\hat{x}_t = M_1 \hat{x}_{t-1} + M_2 u_t
$$

What I wrote as $$\hat{x}_{t \mid t}$$ is the posterior prediction which the authors denoted $$\hat{x}_{t}$$ for simplicity (same logic for $$t-1$$). The only subtlety that remains here is that in the above derivation I used the dynamic Kalman Gain $$K_t$$, calculated for every time point $$t$$. In the paper the authos utilized steady Kalman Gain (that's why there's no subscript $$t$$) but that's basically iterate the above filtering equations many times with the given set of model parameters ($$A,Q,C,R$$) until $$K_t$$ converges to some matrix $$K = \lim_{t \rightarrow \infty} K_t$$, and then use that matrix for all time steps. Basically, you could just replace $$K$$ with $$K_t$$ without changing the backbone of the inference structure. 

Before we jump into the perturbation method, the formula (5) does inform us the central philosophy of Kalman Filter: it integrates model prediction by its specified linear dynamics and the observation together, to arrive at an optimal (I'll not dive deep into what optimality represents here) posterior inference. Extracting out the linear relationship between prediction at timestep $$t$$ and the previous step $$t-1$$ together with the observation input would help understanding the perturbation method below.

## Perturbation method
Then the core methodology of this study is to change the BCI mapping so that the altered control space would be lying either within or outside of the insintric manifold. The paper does present some confusion as to how intuitive mapping and control space would be distinguished. My interpretation is that the control space refers to the ideal potential neural subspace for which to control the cursor optimally. Since within a short time neural connectivity is kept unaltered, the true intrinsic manifold is approximately invariant and thus the required potential neural subspace might not be reachable. By default the control space/intuitive mapping lies within the intrinsic manifold (that's why it's called "intuitive", because that's is what the neural network system has learned to achieve). 

The neuronal connectivity statistics is referred to as the natural co-modulation patterns.

In short, a within-manifold perturbation only reoriented the control space such that it still resides in the intrinsic manifold (shown in Fig.3 red line). This does not require monkeys to readapt neuronal connectivity patterns to achieve such new control space. It only altered the function from the intrinsic manifold to cursor kinematics. On the other hand, an outside-manifold perturbation alters the control space allowing it to live off the intrinsic manifold (Fig.3 blue line). Notice that if such outside-manifold perturbation pushes the control space along the orthogonal subspace that passes through the original control space, then the mapping from the neural comodulation patterns to cursor kinematics is preserved (basically just project the altered control space to the intrinsic manifold, then would recover the original control space). However, the underlying comodulation/covariation patterns among the neural population are altered. 

<div class="row mt-3">
    <div class="col-sm mt-3 mt-md-0 text-center">
        {% include figure.liquid loading="eager" path="assets/img/learning_constraint/Fig_1c.png" class="img-fluid rounded z-depth-1" zoomable=true
        width="45%" %}
    </div>
</div>
<div class="caption">
    Adapted from Fig.1c in {% cite Sadtler2014 %}.
</div>

After the perturbation, the authors observed if the monkeys could eventually learn to readapt to the new mapping, to achieve great cursor control performance. For within-manifold perturbation, the monkeys only need to learn to associate cursor kinemaitcs to a new set of neural comodulation patterns (still within reach because lying in the same intrinsic manifold). However, for outside-manifold perturbation, they had to generate new co-modulation patterns in order to reach outside of the existing intrinsic manifold. Consequently, the authors predicted that within-manifold perturbation is easier to learn compared to outside-manifold perturbation. The authors did find results to back up this claim and since they are not the main focus of this blog, I'll refer interested readers to the original paper to take a look (FIgure 2). 


### Perturbation as permutation
Other than that, I do want to dive deep into how such within/outside-manifold perturbations were implemented. Specifically, 
from the derivation section readers should be already familiar with equations (5-8), the intuitive mapping. The perturbed mappings are the corresponding modified versions.

The within-manifold perturbation still manages to maintain the relationship between neural units to latent factors, but perturb that between latents and cursor kinematics: $$\hat{z}_{t}$$ is permuted before going into the Kalman inference (multiplying with the Kalman Gain)(Figure 1 red). Since permutation is simply re-orientation, the within-manifold perturbation is equivalent to re-orientating the coordinate system within the manifold (the manifold is preserved because the row space of $$\Lambda^T$$ is preserved (equation (7))). Mathematically, 

$$
\begin{align}
\hat{x}_t = M_1 \hat{x}_{t-1} + M_{2, WM}u_t \\
M_{2, WM} = K\eta_{WM}\Sigma_z\beta 
\end{align}
$$

and $$\eta_{WM}$$ is a $$10 \times 10$$ permutation matrix (10 because of the latent dimensionality)

For outside-manifold perturbation, it changes the relationship between the neural units and latent factors by permuting $$u_t$$ before passing it into factor analysis (Figure 1 blue). Specifically, 

$$
\begin{align}
\hat{x}_t = M_1 \hat{x}_{t-1} + M_{2, OM}u_t \\
M_{2, OM} = K\Sigma_z\beta \eta_{OM}
\end{align}
$$

and $$\eta_{OM}$$ is a $$q \times q$$ permutation matrix ($$q$$ is the number of neural units). The underlying logic is that in the __neural space__ for $$u_t$$, the monkeys might not be able to adapt to conteract the perturbation brought by permutation, since $$\eta_{OM}$$ directly acts upon $$u_t$$. 

### Select perturbed mappings
The authors also devised a clever plan to dictate the specific permutation matrices to choose (for a permutation matrix with size $$k \times k$$, there're $$k!$$ numbers of them) in three steps, with the central goal that the perturbed mapping would not be too difficult nor easy to learn: 

#### Step 1: Find the candidate set
For within-manifold perturbations, all $$10!$$ possible permutation matrices are treated as the candidate set. For outside-manifold perturbations, th strategy differs for two monkeys. For one monkey only permutations of nueral units with largetst modulation depths are selected. For the other monkey, the solution is to randomly put all units with the highest modulation depths into 10 groups of $$m$$ each (the rest with low modulation forms an 11th group). The outside-manifold perturbation is formed by permutating these 10 groups instead of each unit (thus $$10!$$ in total matching that of within-manifold perturbation). 

#### Step 2: Open-loop velocities prediction per  perturbation
The second step hinges on estimating the open-loop velocities for each candidate permutation. Specifically, it approximates the decoded cursor kinematics if the monkeys did not learn to adapt:

$$
\begin{equation}
x_{OL}^i = M_{2, P}u_{B}^i
\end{equation}
$$

where $$u_{B}^i$$ is the mean z-scored spike counts across all trials on the $$i^{th}$$ target($$8$$ in total), and $$P$$ represents either $$OM$$ or $$WM$$. The method here echoes the dissection made explicity in equation(5), where the current step prediction $$\hat{x}_t$$ is a linear combination of prediction from last step $$\hat{x}_{t-1}$$ and neural activities at the present $$M_2 u_t$$. 

#### Step 3: Determine potential perturbations
Finally, to determine a perturbation the authors compared the open-loop velocities under the perturbed mapping with those under the intuitive mapping for each target. These velocities should only differ in an acceptable range so the monkeys would not find it too simple nor difficult to learn. The authors quantified this metric by defining a range over differences in velocity angles and magnitude, and chose perturbations that fall in this specified range for all targets. 


## Quantifiable metric
### Amount of the learning
To quantify the potential amount of learning under two perturbation kinds, the authors resorted primarily to two performance metric: (the change of) relative acquisition time and relative success rate across perturbation blocks. Specifically, as shown below, the black dot represents the intuitive mapping, while the red and blue dots indicate the imediate performance just after corresponding perturbations. Red and blue asterisks represent the best performance during the within the perturbation sessions. The dashed line indicates the maximum learning vector $$L_{max}$$ (note that it starts on the red dot), and thus the aount of learning ($$A_i \in \mathbb{R}$$) is quantified as the length of the projection of the raw learning vector onto the maximum learning vector, normalized by the length of the maximum learning vector:

$$
A_i = \frac{L_{raw, i} \cdot L_{max}}{\|L_{max}\|^2}
$$

where $$i \in \{red, blue\}$$. Pictorially, it's illustrated as below:

<div class="row mt-3">
    <div class="col-sm mt-3 mt-md-0 text-center">
        {% include figure.liquid loading="eager" path="assets/img/learning_constraint/Fig_2cd.png" class="img-fluid rounded z-depth-1" zoomable=true
        width="75%" %}
    </div>
</div>
<div class="caption">
    Adapted from Fig.2c and Fig.2d in {% cite Sadtler2014 %}.
</div>

Note that the asterisks in the above represent the time point/bin corresponding to __maximal__ amount of learning. In real case, for each time bin the authors would pinpoint the end points for the learning vectors (for calculations in details, please refer to the METHODS section of the paper), and compute the amount of learning correspondingly (the red and blue learning vectors might end in different positions with a diferent set of relative acquisition time and success rate up to that time bin).

The amount of learning for all sessions was presented above in the right pannel. Notice that a value of 1 indicates "complete" learning of the new relationship between the required neural co-modulation and cursor kinematics, reverting to the performance level of the intuitive control, while 0 indicates no learning. The authors did observe that there's significant amount of learning for within-manifold perturbations than outside-manifold perturbation. To see changes in success rates and acquisition time during perturbation blocks, instead of a single metric $$L$$ as shown above, the authors also plotted them separately as below:

<div class="row mt-3">
    <div class="col-sm mt-3 mt-md-0 text-center">
        {% include figure.liquid loading="eager" path="assets/img/learning_constraint/Ext_Fig_2.png" class="img-fluid rounded z-depth-1" zoomable=true
        width="80%" %}
    </div>
</div>
<div class="caption">
    Adapted from Extended Fig.2 in {% cite Sadtler2014 %}.
</div>

### After-effects
A second metric Sadtler et. al. employed is observe how the monkeys performed as they reintroduce the intuitive mapping, or the so-called after-effects after washout of the perturbed mapping. Specifically, the after-effect is measured as the amount of performance imparement (tentative: acquisition time, success rate) at the beginning at the wash-out block (like how impairement was measured at the beginning of a perturbation block). A large wash-out effect indicates that the monkeys have learned and adapted to the perturbed mapping. For within-manifold perturbation, the authors did observe brief impaired performance but not so for outside-manifold perturbation, indicating that learning did occur during the former. 

<div class="row mt-3">
    <div class="col-sm mt-3 mt-md-0 text-center">
        {% include figure.liquid loading="eager" path="assets/img/learning_constraint/Ext_Fig_3.png" class="img-fluid rounded z-depth-1" zoomable=true
        width="70%" %}
    </div>
</div>
<div class="caption">
    Adapted from Extended Fig.3 in {% cite Sadtler2014 %}.
</div>

### Principal/canonical angles
To quantify the comparisons between the intuitive and the perturbed mappings, Sadtler et.al. also calculated the principal angles between two linear subspaces. Notice that by equations (5) and (7) above, both subspaces are spanned by the rows of $$M_2$$ ($$M_{2, WM}$$ for within-manifold perturbation, and $$M_{2, OM}$$ for outside-manifold perturbation). Consuquently, the two principal angles specify the maximum and minimum angles of separation between the intuitive and the perturbed control spaces. Notice that since the spike counts are z-scored, the control spaces also center at the origin.  

To give a short summary of principal angles calculation: let $$\mathcal A, \mathcal B \subset \mathbb{R}^q$$ be two $$k$$-dimensional subspaces (here $$k = 2$$, the intuitive and the perturbed control spaces). The first principal angle $$\theta_1$$ is the smallest angle we can find between a unit vector of $$\mathcal A$$ and a unit vector of $$\mathcal B$$:

$$
\cos\theta_1 = \max_{a\in\mathcal A,\ b\in\mathcal B,\ \|a\| = \|b\| = 1} a^Tb .
$$

The maximizing pair $$(a_1, b_1)$$ are the first principal vectors. The second angle $$\theta_2$$ is defined the same way after restricting to the orthogonal complements of $$a_1$$ in $$\mathcal A$$ and of $$b_1$$ in $$\mathcal B$$, and so on, giving $$0 \le \theta_1 \le \dots \le \theta_k \le \pi/2$$. In practice we never solve these maximizations one by one. The standard recipe is:

> 1] Find orthonormal bases $$Q_A, Q_B \in \mathbb{R}^{q \times k}$$ of the two subspaces, e.g. by a QR decomposition of $$M_2^T$$ and $$M_{2,P}^T$$ (the rows of $$M_2$$ span the control space).
>
> 2] Compute the SVD of the small $$k \times k$$ matrix $$Q_A^TQ_B = U\Sigma V^T$$.
>
> 3] Read off $$\cos\theta_i = \sigma_i$$, with principal vectors given by the columns of $$Q_AU$$ and $$Q_BV$$.

Note the role of the SVD here. The matrix $$Q_A^TQ_B$$ collects all inner products between the basis vectors of the two subspaces, but these individual numbers depend on which orthonormal bases we happened to pick: replacing $$Q_A$$ by $$Q_AO$$ for an orthogonal $$O$$ turns the matrix into $$O^TQ_A^TQ_B$$. The singular values do not change under such replacements, so they are exactly the basis-independent content of the comparison. (I went through this argument in more detail, together with why naive basis-by-basis comparison is unstable, in [The Dance of Space (3)]({% post_url 2026-02-03-GeoMumble(3)-subspace %}).)

A small example: in $$\mathbb{R}^3$$ take $$\mathcal A = \mathrm{span}(e_1, e_2)$$ and $$\mathcal B = \mathrm{span}(e_1, \cos\alpha\, e_2 + \sin\alpha\, e_3)$$. With these orthonormal bases, $$Q_A^TQ_B = \begin{bmatrix}1 & 0\\ 0 & \cos\alpha\end{bmatrix}$$, so the singular values are $$1$$ and $$\cos\alpha$$ and the principal angles are $$0$$ and $$\alpha$$. The two planes share the line through $$e_1$$ and are tilted by $$\alpha$$ about it, which is exactly what we would draw by hand.

Sidenote: how do principal angles relate to principal eigenvalues and principal curvatures? I think the shared word is not an accident. In all three cases "principal" means a list of extreme values of a quadratic quantity, found one direction at a time on successively orthogonal directions. Principal eigenvalues of a symmetric matrix $$S$$ are the successive extremes of the Rayleigh quotient $$x^TSx / x^Tx$$. Principal curvatures of a surface are the extremes of the normal curvature over tangent directions, i.e. the eigenvalues of the shape operator. And for principal angles, if $$b \in \mathcal B$$ is a unit vector then $$\max_{a} a^Tb = \|P_{\mathcal A}b\|$$ (the length of its projection onto $$\mathcal A$$), so $$\cos^2\theta_i$$ are the successive extremes of $$\|P_{\mathcal A}b\|^2/\|b\|^2$$ over $$b \in \mathcal B$$, which are the eigenvalues of $$Q_B^TQ_AQ_A^TQ_B$$, i.e. the squared singular values above. All three are spectral theorems in disguise.


## Discussions
Since Sadtler et. al. employed closed-looop BCI control, they were able to causally alter the model/map from neural activities to the decoded cursor velocities. 

This paper highlights a potential methodology of BCI research: since the mapping from neural activities to control correlates is __fully specified__, thus could be causally perturbed to explore the corresponding changes of controlled behavior. This allowed the authors to __design/know apriori__ the optimal/required neural activities (specified by the altered mapping) to achieve task success, and thus to observe if animals could generate such neural patterns. 

An outside-manifold perturbation does not necessarily specify that it lives in orthogonal subspace of the intrinsic manifold. Also, because here the intrinsic manifold is illustrated as a plane, in real world scenario, it is unlikely that it exists as a linear subspace. Consequently, specifying a space that is "orthogonal" to the potential manifold (nonlinear, other than a linear subspace) might be problematic. 

The amount of learning is entirely dependent upon performance itself, which is difficult to causally link to neural changes. 

Performance can improve because the population found the co-modulation pattern that the new decoder requires, but it can also improve through strategies that have little to do with that pattern: slowing down near the target, aiming differently, or making better use of visual feedback of the cursor. All of these move the point in the (relative acquisition time, relative success rate) plane in a similar direction. So the metric tells us that the animals got better; it does not by itself tell us how. This is why the neural-level analyses later in the paper (the after-effects, and the required changes in preferred directions below) matter so much for the argument.

For the amount of learning metric, why would 0 indicate no learning? Formally, $$A_i = 0$$ whenever $$L_{raw,i}$$ is orthogonal to $$L_{max}$$, not only when $$L_{raw,i} = 0$$. Here is a concrete case. Put relative acquisition time on the horizontal axis and relative success rate on the vertical axis, and suppose that after normalization $$L_{max}$$ points along $$(-1, 1)$$ (faster and more successful, back toward the intuitive mapping). A session whose raw learning vector points along $$(1, 1)$$, i.e. the animal trades speed for accuracy, gets $$A_i \propto -1 + 1 = 0$$, even though its behavior clearly changed. So "0" really means "no progress toward intuitive-level performance", and a speed–accuracy trade-off would be scored as no learning (this is the "orthogonal learning" I worried about). Negative values are also possible. Reporting the two components separately, as in Extended Fig. 2 below, is a useful complement for exactly this reason.

Notice that the after-effects analysis echoed a lot of research methodology in force-field or curl-field perturbation for cursor control in monkey motor control studies. The classical version is the velocity-dependent force field of Shadmehr & Mussa-Ivaldi (1994, "Adaptive representation of dynamics during learning of a motor task", *Journal of Neuroscience*), studied in human reaching: when the field is switched off after adaptation, reaches err in the mirror-image direction of the original perturbation. That error is taken as evidence that an internal model changed, because a purely strategic correction could simply be dropped when the perturbation disappears. The logic in Sadtler et al. is the same. An after-effect at washout says that something about the mapping the animal uses was changed by the perturbation block, and its absence for outside-manifold perturbations is consistent with little having been learned. One caveat carries over from the motor learning literature: after-effects measure only what was learned *and* is not immediately switched off, so they can underestimate learning that relies on quickly reversible strategies.

The authors also showed that learning did not improve through sessions (readers might refer to Extended Figure 4 in {% cite Sadtler2014 %} for further information). 

The perspective and consideration that Sadtler et.al took to ensure alternative explanations for the observed distinction of learnability do not hold are informative. I enjoyed its rigorosity, especially when they considered perturbed maps which might be initialy difficult to learn and carefully implement the controls (demonstrate that they have controled). To not diverge from the main focus of this blog, I'll not cover those dicussions. The way that the authors listed clearly alternative explanations and how they tackled each is a very inviting, powerful, and efficient way of writing. 

From the methods the authors used, they only estimated a linear manifold. A linear manifold generally needs more dimensions than a nonlinear one to explain the same amount of variance [citation needed: the source the author had in mind; one candidate that makes this point is Jazayeri & Ostojic, 2021, "Interpreting neural computations by examining intrinsic and embedding dimensionality of neural activity", *Current Opinion in Neurobiology*]. A circle drawn in a plane is the simplest example: it is intrinsically 1-dimensional, but the smallest linear subspace containing it is 2-dimensional, and a curve that winds through $$\mathbb{R}^{10}$$ can need all 10 linear dimensions while having only one degree of freedom. So the "10" here is an upper estimate of the number of degrees of freedom in the population, and the intrinsic manifold of the paper is better read as "the smallest linear subspace that contains the activity" (an embedding dimension) than as the manifold itself. This is exactly the gap between the word *manifold* and what is actually estimated that I complained about in [Manifold and Riemannian Geometry (1)]({% post_url 2025-08-29-Manifold(1)-definition %}).

The dissection of control into an estimation of intrinsic manifold (Factor Analysis) and then build an intuitive mapping (decoder, Kalman Filter) to relate the latent factors to cursor kinematics is different from directly mapping neural activities to movement. Such dissection becomes a common theme for the past two decades, with the emphasis on latent manifold structure beecomes increasingly popular. More than a theoretical refinement, practically speaking, such dissection also allows the authors to perform two different types of perturbation.

The dissection also makes the latent space the object that gets perturbed. A within-manifold perturbation changes the readout from the 10 latents to the cursor (the permutation $$\eta_{WM}$$ acts after factor analysis), while an outside-manifold perturbation changes what the latents are (the permutation $$\eta_{OM}$$ acts before it). Without the intermediate layer, there would be only one map to change and no principled way to separate these two kinds of demands.

This is also where the linearity of the estimated manifold could matter. Suppose the population activity actually lives on a curved low-dimensional surface inside the 10-dimensional linear subspace that FA recovers. Then a within-manifold perturbation, which is "within" only in the linear sense, might ask the population to produce patterns that lie in the span of the surface but off the surface itself. Such patterns would be hard to produce for the same reason outside-manifold patterns are hard, even though the experiment labels them "within". If this happens, it would add variability to how learnable within-manifold perturbations are, and a nonlinear estimate of the manifold could sharpen the within/outside distinction. Recent work arguing that neural manifolds are nonlinear would be the natural place to test this [citation needed: "the nonlinear manifold paper 2025" from the author's notes; possibly Fortunato et al., "Nonlinear manifolds underlie neural population activity during behaviour" (Gallego lab); please confirm the year and venue].

For defining the candidate set of potential outside-manifold perturbation for the second monkey,  while the group looping strategy is a clever way to equalize possible permutation matrices with within-manifold perturbation ($$10!$$), I'm not completely persuaded by the logic behind it. When explaning the logic for the second monkey outside-manifold perturbation, the authors stated that the within-maifold perturbation only permutes the neural space with $$10$$ dimensions, while the outside-manifold perturbation on average deal with 39 dimensions (number of permuted units). Thus the monkey would have to search for more space for outside-manifold perturbation. I think the subtlety here lies in the fact that within-manifold perturbation is not performed on the level of the ambient neural space, but on the latent 10-dimensional space which is extracted out of the original neural space and each basis vector of the latent space is a __linear combination__ of the neural units. Its is not explicitly clear to me whether/how these two spaces should be compared solely based on the dimensonality it carries. 

Additionally, though I do appreciate the flavor of group assignment (there's even a flavor of group action here; anyway, permutation matrices form a permutation group), I am not sure if each of the $$10!$$ permutations on groups of neural units is "equivalent" to a permutation among 10 latent axes. 

Another question is whether an outside-manifold perturbation is really guaranteed to be outside the manifold. As far as I can tell from the construction, nothing forces it. The perturbed control space is spanned by the rows of $$M_{2,OM} = K\Sigma_z\beta\eta_{OM}$$, which are the rows of $$M_2$$ with their entries (one per neural unit) permuted. A permuted version of a vector that lies close to a 10-dimensional subspace of a roughly 90-dimensional space will usually have a large component outside that subspace, simply because a generic direction does. But "usually" is not "always", and a permutation that mostly shuffles units with similar loadings could leave the control space largely inside the intrinsic manifold. A direct check would be to project each perturbed control space onto the intrinsic manifold and report the fraction of its norm that survives, or equivalently the principal angles between the perturbed control space and the intrinsic manifold. The principal angles that the paper reports are between control spaces (intuitive vs. perturbed), which is a related but different quantity.

### Required changes in preferred directions
There's one interesting method that I don't have enough time to delve into, which is the calculation of changes in preferred directions for each neural unit. This is calculated to make sure that learning two perturbation types would require similar effort for the monkeys to adapt (interested readers might refer to Figure 3b in the paper). The authors began by discussing comparing the columns of $$M_2, \; M_{WM, or OM}$$, which reflects how each neural unit impacts the decoded cursor kinematics. This strategy is not adopted because for the second monkey $$M_2$$ and $$M_{OM}$$ share many columns for the un-permuted columns, making it an unfair comparison. However, it's informative if we associate this view of $$M_2 u_t$$ by assiging each column of $$M_2$$ with a coordinate in $$u_t$$ with that mentioned in the principal angles section where rows of $$M_2$$ represnet an axis upon which $$u_t$$ is projected. These two perspectives which interpret linear matrix multiplication as either a __transformation__ (of basis vectors in space) or a __projection__ which will be further illustrated in an upcoming post. 

Then, the authors came up with another technique. They assumed that 

> 1] under perturbation the monkeys would still manage to keep the same cursor velocity in the intutive mapping, 
>
> 2] The perturbed firing rates should be as close as possible to those in the intuitive mapping

and these two assumptions transform into a constrained optimization problem: Find $$u_p^{i}$$ such that its Euclidean distance with $$u_B^{i}$$ is minimized when $$M_2u_B^i = M_{2, P}u_p^i$$:

> $$u_p^{i, *} = \arg\min_{u_p^i} ||u_p^i - u_B^i||_2$$
>
> s.t. $$M_2u_B^i = M_{2, P}u_p^i$$

This can be solved in closed-form with Lagrange multipliers (for rigorosity, the inverse below should be replaced with the Moore-Penrose Pseudoinverse, unless $$M_{2, P}$$ is full-rank, which I'm not sure I could theoretically make that claim). Due to limited space, I'll leave the proof to another blog on linear transformation, where I also illustrate its relationship with CCA and with the trajectory alignment of Gallego et al. (2020, "Long-term stability of cortical population dynamics underlying consistent behavior", *Nature Neuroscience*):

$$
\begin{equation}
u_p^i = u_B^i + M_{2, P}^T(M_{2, P}M_{2, P}^T)^{-1}(M_2 - M_{2, P})u_B^i
\end{equation}
$$

where $$u_B^i$$ is the mean normalized spike count vector across all trials for each target $$i$$ in the basline blocks. 

Then the authors fit a standard cosine tuning model for each unit $$k$$ with all targets:

$$
\begin{equation}
u_B^i(k) = m_k \cdot cos(\theta_i - \theta_B(k)) + b_k
\end{equation}
$$

where for each neural unit $$k$$, its preferred direction is encoded as $$\theta_B(k)$$, $$m_k$$ the depth of modulation, $$b_k$$ the model offset, $$\theta_i$$ the direction of the $$ith$$ target. Apply the same calculation for $$u_P^i$$ to obtain the preferred direction $$\theta_P(k)$$ for each unit $$k$$ under the perturbaed mapping. Finally, the preferred direction changes (for each neural unit) is calculated as:

$$
\begin{equation}
\mid \theta_P(k) - \theta_B(k) \mid
\end{equation}
$$

### Selection of intrinsic dimensionality
Usually we do not have a coherent and systematic way to determine the optimal intrinsic dimensionality. Here for factor analysis, based on its explicit probabilistic inference structure, the authors could easily compute the likelihood for cross-validated data. Concretely, for each candidate dimensionality $$d$$ we fit $$\Lambda \in \mathbb{R}^{q\times d}, \mu, \Psi$$ on the training folds and evaluate the log-likelihood of the held-out spike counts under the marginal distribution

$$
u \sim N(\mu, \Lambda\Lambda^T + \Psi).
$$

If $$d$$ is too small, the model cannot capture the shared covariance and the held-out likelihood is low. If $$d$$ is too large, the extra columns of $$\Lambda$$ start fitting noise specific to the training folds, and the held-out likelihood drops again. The EID is the peak in between. Compare this with plain PCA, which has no likelihood: there the choice is usually a variance threshold (80%? 90%? 95%?), which is a convention rather than an estimate.

Two caveats. First, the EID describes the recorded sample, not the brain. It depends on how many units were recorded, how many trials were available, and how rich the task is, and Williamson et al. (2016, "Scaling properties of dimensionality reduction for neural populations and network models", *PLoS Computational Biology*) studied systematically how such estimates change as neurons and trials are added. Second, it is worth asking which way an error in the fixed choice of 10 would push the main result. If the true repertoire were smaller than 10 dimensions, some "within-manifold" perturbations would demand patterns the animals cannot produce, making within-manifold learning look harder. If it were larger, some "outside-manifold" perturbations would demand patterns that are actually reachable, making outside-manifold learning look easier. Both errors shrink the difference between the two conditions, so, if my reasoning is right, the reported difference is if anything conservative with respect to this choice.

### Measurement of cumulative shared variance
Based on equations (13), the original covariance of $$u$$ is decomposed (with minor substitutions) into a shared component $$\Lambda \Lambda^T$$ and an independent component $$\Psi$$. In order to calculate the amount of shared variance along orthogonal directions within the manifold (notice this is a linear manifold), consequently, the authors calculated the eigenvalues of $$\Lambda \Lambda^T$$ which present the shared variances, each corresponds to an orthonormalized latent dimension. This is similar to the first step of jPCA in Churchland 2012 {% cite jpca %} from [the last blog]({% post_url 2025-08-16-Research(1)-jPCA %}), where PCA is applied before looking for rotations.

Why eigenvalues of $$\Lambda\Lambda^T$$, and not simply the norms of the columns of $$\Lambda$$? Because factor analysis has a rotational ambiguity. If $$O$$ is any $$10\times 10$$ orthogonal matrix, then $$\Lambda O$$ gives exactly the same model: $$Oz \sim N(0, I)$$ whenever $$z \sim N(0, I)$$, and $$(\Lambda O)(\Lambda O)^T = \Lambda\Lambda^T$$. So the individual columns of $$\Lambda$$ carry no meaning on their own; only their span and $$\Lambda\Lambda^T$$ do. The eigendecomposition

$$
\Lambda\Lambda^T = \sum_{i=1}^{10} \lambda_i v_iv_i^T, \qquad \lambda_1 \ge \dots \ge \lambda_{10} \ge 0,
$$

picks out the one orthonormal basis of the manifold (unique up to signs when the $$\lambda_i$$ are distinct) ordered by how much shared variance each direction carries. The cumulative shared variance curve is then $$c(k) = \sum_{i\le k}\lambda_i \big/ \sum_{i\le 10}\lambda_i$$. For a toy example with three latent dimensions and $$\lambda = (6, 3, 1)$$, we get $$c = (0.6, 0.9, 1.0)$$: two orthonormalized dimensions already carry 90% of the shared variance. Note that $$c(k)$$ measures the *shared* variance only. The private variance $$\Psi$$ is left out by construction, so a statement like "10 dimensions explain almost all the variance" should be read as almost all of the shared variance. (Since the spike counts are z-scored, all of this is computed on a correlation rather than a covariance matrix; I discussed what z-scoring does to PCA-type analyses in [High Dimensional Nitty-gritty (2)]({% post_url 2026-02-07-HighDim(2)-covariance %}).)


## Conclusions
The neural manifold reflects the inherent connectivity which constrains (in a short term) the potentially learnable patterns. Consequently, the neural connectivity network structure dictates possible neural patterns and corresponding behavior repertoire the animals are capable of performing. 

This paper strengthens my belief in the legit usability of the low dimensional structure among neural population, and more crucially the value of perturbation methods to causally verify the neural manifold. Specifically, the extraction of latent factors, other than directly mapping neural activties to cursor kinematics, not only adds more interpretability to the framework, but also provies a readily distinguishable strategy of within/outside-manifold perturbations. This reminds me of many other models with latent factors in between, for example GPFA (Yu et al., 2009, *Journal of Neurophysiology*), LFADS (Pandarinath et al., 2018, "Inferring single-trial neural population dynamics using sequential auto-encoders", *Nature Methods*), PSID (Sani et al., 2021, "Modeling behaviorally relevant neural dynamics enabled by preferential subspace identification", *Nature Neuroscience*) and CEBRA (Schneider, Lee & Mathis, 2023, "Learnable latent embeddings for joint behavioural and neural analysis", *Nature*). Each of them puts a latent space between the recorded neurons and the behavior, and each one therefore makes a Sadtler-style "within vs. outside" question well posed, at least in principle. 



# Dynamical constraints (Oby et.al. 2025)
This paper {% cite Oby2025 %} presented some surprising facts about neural dynamics. One key question the authors are interested is whether the sequential representation or computation that neural population could perform is temporally locked. The critical assumption is that if neural dynamics does reflect the underlying connectivity, then it should be robust and difficult to alter. More specifically, they tested if such neural population patterns could be produced but in a __reversed__ time ordering and the results show otherwise: even when the animals were presented with different visual feedback or strong incentive to change the time order (for example, reversing the time course) of the neural activities, the temporal evolution of the neural dynamics is still robust and difficult to violate (thought I think the claim might be too strong. See more in the discussions).   

## Different views of the high dimensional neural space


<div class="row mt-3">

  <!-- Left column: text -->
  <div class="col-sm-7">
    <p>
      Note that unlike many previous BCI works, neural activities are mapped to curosr __positions__ directly instead of velocities. The modeling framework is similar to {% cite Sadtler2014 %}, in that high dimensional neural activities <strong>90D</strong> are mapped into <strong>10D</strong> latents by <strong>GPFA</strong> (instead of simply <strong>FA</strong> in {% cite Sadtler2014 %}), and then build corresponding linear maps from <strong>10D</strong> latent factors to <strong>2D</strong> cursor positions using different maps. Since each map is a linear projection of latent factors to <strong>2D</strong> space, it is geoemtrically equivalant to observing the high dimensional signals from a specified angle. The key ingredient of this paper is that the authors found if with some linear <strong>2D</strong> mapping/projection, the neural trajectories are readily flexible and reversible, whereas some other views robustly exhibited no significant change even if the monkeys were inspired to alter the neural trajectories.
    </p>

    <p>
      There're two mappings the authors emphasizd, one is called "movement-intention" (MoveInt) mapping, under which the monkeys could intuitively control the cursor to move between two diametrically placed targets <strong>A</strong> and <strong>B</strong>. Indeed, under MoveInt, the neural trajectories (equivalent to cursor motion here) could go back and forth between <strong>A</strong> and <strong>B</strong> with significant overlapping. This might lead readers to believe that the neural dyanmcis are also reversible. 
    </p>
  </div>

  <!-- Right column: image -->
  <div class="col-sm-5 text-center">
        {% include figure.liquid loading="eager" path="assets/img/learning_constraint/Oby_Fig_2.png" class="img-fluid rounded z-depth-1" zoomable=true
        %}
    <div class="caption">
      Adapted from Fig. 2 in {% cite Oby2025 %}. a: decoding pipeline. b: Overlapping neural/cursor trajectories under multipl orientations. From this it seems that time courses of neural dynamics are flexible for different orientations (thus including reversing the temporal order). 
    </div>
  </div>
</div>

However, under another 2D mapping selected as maximizing the separations ($$SepMax$$) between $$A$$ to $$B$$ trajectories v.s. $$B$$ to $$A$$ trajectories, the neural trajectories overlapping by $$MoveInt$$ projection are clearly distinguished. This is shown below:

<div class="row mt-3">
    <div class="col-sm mt-3 mt-md-0 text-center">
        {% include figure.liquid loading="eager" path="assets/img/learning_constraint/Oby_Fig_3.png" class="img-fluid rounded z-depth-1" zoomable=true
        width="75%" %}
    </div>
</div>
<div class="caption">
    Adapted from Fig. 3 in {% cite Oby2025 %}. See a. and b. where A-B and B-A trajectories are distinct. Panels c. and d. show results from quantitative metric (discriminability <strong>d'</strong> between midpoints of trajectories signify separation of trajectories).  
</div>

### MoveInt vs SepMax projections
Both $$MoveInt$$ and $$SepMax$$ projections are calculated by fitting a simple linear transformation to the extracted $$10D$$ latents $$\hat{z}_t$$ to acquire $$2D$$ cursor positions $$\hat{x}_t$$, which is used to displace the cursor in closed-loop control:

$$
\begin{equation}
\hat{x}_t = W\hat{z}_t + c
\end{equation}
$$

except they have different weight matrices and bias $$W$$ and $$c$$.

For $$MoveInt$$ projection, $$\hat{x}_t$$ is selected as the label velocity vectors, and thus $$W_{MI} \in \mathbb{R}^{2 \times 10}$$ and $$c_{MI} \in \mathbb{R}^{2 \times 1}$$ are obtained by the correpsonding linear regression:

$$
\begin{align}
W_{MI} = XZ^{T}(ZZ^T)^{-1} \\
c_{MI} = -W_{MI}(\frac{1}{n}\sum_{t=1}^{n}\hat{z}_t)
\end{align}
$$

where $$Z = [\hat{z}_1, \hat{z}_2, ..., \hat{z}_n] \in \mathbb{R}^{10 \times n}$$ represents the collection of $$GPFA$$ latent states, and $$X = [x_1, x_2, ..., x_n] \in \mathbb{R}^{2 \times n}$$ indicates the intended cursor position. $$n$$ is the total number of timesteps during calibration. 

For $$SepMax$$ projection, the goal is to identify subspace upon which cursor trajectories showcased maximal separation during the two-target task from target pair $$A$$ to $$B$$ and $$B$$ to $$A$$. The projections is acquired by satisfying the following 3 objectives: 1] maximizing separation between midpoints of both ways ($$\bar{z}_{AB}$$ and $$\bar{z}_{BA}$$); 2] minimizing trial-to-trial variance at midpoints ($$\Sigma_{AB}$$ and $$\Sigma_{BA}$$); and 3] maximizing projections of $$\bar{z}_{A}$$ and $$\bar{z}_{B}$$. 

The algorithm for $$SepMax$$ projection could be summarized in the following:

> 1] Compute trial-averaged starting points $$\bar{z}_{A}, \; \bar{z}_{B}$$ from $$A$$ to $$B$$ and $$B$$ to $$A$$ trials, respectively, 
>
> 2] Calculate midpoint $$m = \frac{\bar{z}_{A} + \bar{z}_{B}}{2}$$
> 
> 3] For a given trial, project the trajectory $$\hat{z}_t$$ onto the axis connecting $$\bar{z}_{A}$$ and $$\bar{z}_{B}$$. Define $$\hat{z}_{t_{c}}$$ as the trial midpoint, where $$t_{c}$$ is the timepoint where the projection is closest to $$m$$, 
>
> 4] Define $$\bar{z}_{AB}$$ as the trial-averaged midpoint over $$\hat{z}_{t_{c}}$$ from $$A$$ to $$B$$ trajectories, similarly $$\bar{z}_{BA}$$ from $$B$$ to $$A$$, 
>
> 5] Simiar to 4], calculate covariance $$\Sigma_{AB}$$ over $$\hat{z}_{t_{c}}$$ for $$A$$ to $$B$$ trials, and simiarly $$\Sigma_{BA}$$ for $$B$$ to $$A$$ trials, 
>
> 6] Finally, to obtain the ideal $$2D$$ projection and find two orthonormal vectors collected in $$P_{SM} = [p_1, p_2] \in \mathbb{R}^{10 \times 2}$$, solve the optimization problem below:
> 
> $$ J = -w_{mid}p_{1}^T(\bar{z}_{AB} - \bar{z}_{BA}) + w_{var}p_{1}^T(\Sigma_{AB} + \Sigma_{BA})p_1 - w_{start}p_{2}^T(\bar{z}_B - \bar{z}_A)$$
>
> 7] To align the space from $$P_{SM}$$ with animals' workspace: 
> $$W_{SM} = AP_{SM}^T, \;, c_{SM} = -AP_{SM}^Tm$$
> 
> where
> 
> $$A = R_{\theta}OS$$

Note that $$\bar{z}_{A}, \bar{z}_{B}, m, \bar{z}_{AB}, \bar{z}_{BA} \in \mathbb{R}^{10 \times 1}$$, $$W_{SM} \in \mathbb{R}^{2 \times 10}, A \in \mathbb{R}^{2 \times 2}, c_{SM} \in \mathbb{R}^{2 \times 1}$$ and $$w_{mid}, w_{var}, w_{start}$$ are all weighting hyperparameters. The above objective function is composed of 3 separate aims which match exactly the those mentioned in above. Consequently, along $$p_1$$ trajectories of different directions are maximally separated, while targets are distinguished on an orthogonal $$p_2$$ axis.

The goal for step 7] is that after projection the starting points of $$A$$ to $$B$$ and $$B$$ to $$A$$ align with the two targets $$A$$ and $$B$$ in animals' workspace. $$A$$ is comprised with 3 transformations:

> 1) Scaling the axes of $$P_{SM}$$ with a diagonal matrix $$S \in \mathbb{R}^{2 \times 2}$$ such that distance between $$\bar{z}_A$$ and $$\bar{z}_B$$ is identical to $$A$$ and $$B$$ in $$MoveInt$$ projection, 
>
> 2) Optionally flip the projection along the $$A - B$$ axis with $$O \in \mathbb{R}^{2 \times 2}$$ (see more in discussion), such that the controlled cursor movements align with the expected orientation,
>
> 3) Rotation with $$R_{\theta}$$ so the projection aligns with workspace targets $$A$$ and $$B$$. 

The above process is illustrated below in panels d. and e. Notice that the above postprocessing is not an isometry, in that a scaling is also applied ($$P_{SM}$$). 

<div class="row mt-3">
    <div class="col-sm mt-3 mt-md-0 text-center">
        {% include figure.liquid loading="eager" path="assets/img/learning_constraint/Oby_Ext_Fig_10.png" class="img-fluid rounded z-depth-1" zoomable=true
        width="80%" %}
    </div>
</div>
<div class="caption">
    Adapted from Extended Fig.10 in {% cite Oby2025 %}. d., e.: demonstration of the above quantities.  
    f.: projection of the midpoints of both way trajectories, 
    <span class="math">\(\bar{z}_{AB}\)</span> and <span class="math">\(\bar{z}_{BA}\)</span>, 
    onto an axis <strong>a</strong> with maximal midpoint separation.  
    The discriminability <strong>d'</strong> is calculated from the projected mean and variance:  
    <span class="math">\(d' = \frac{|\bar{z}_{AB}^Ta - \bar{z}_{BA}^Ta|}{\sqrt{\tfrac{1}{2}a^T(\Sigma_{AB} + \Sigma_{BA})a}}\)</span>
</div>


After identifying the existence of irreversible neural trajectories, the authors continued to explore how robust time course evolution is, with 3 experiments that built upon the previous ones which increasingly motivated the monkeys to adapt neural dynamics.  

## Task 1: Visual feedback task
Firstly, the authors gave monkeys the visual feedback of neural trajectory mappings by $$SepMax$$ projection (not $$MoveInt$$). Based on the underlying inherent tendency to streighten cursor trajectories, the authors intended to observe if the monkeys would indeed made such adjustments, which would then demonstrate that temporal evolution of neural patterns is flexible. However, the authors found that the cursor trajectories were robust and were independent of which visual feedback the monkeys received. This further corroborates the claim that the monkeys did not have volitional control over certain time order of neural trajectories. The experiment paradigm and results are summarized below:

<div class="row mt-3">
    <div class="col-sm mt-3 mt-md-0 text-center">
        {% include figure.liquid loading="eager" path="assets/img/learning_constraint/Oby_Fig_4.png" class="img-fluid rounded z-depth-1" zoomable=true
        width="80%" %}
    </div>
</div>
<div class="caption">
    Adapted from Fig. 4 in {% cite Oby2025 %}. Given visual feedback from the <strong>SepMax</strong> projection (b.), the authors still do not observe straightening of cursor trajectories for <strong>SepMax</strong> projection (c.). In fact, projections in either linear subspace are robust whether which visual feedback is presented (d.). 
</div>

One key remaining question is whether the robustness of constraint exists only in the $$SepMax$$ projection subspace, or if it's a common phenomena also observable in other dimensions. Consequently, the authors applied random $$2D$$ projections of the $$10D$$ latents and conducted flow field analysis (I did not have space to go into details, but flow field analysis was employed to quantify the discrimination of trajectories). 

<div class="row mt-3">
    <div class="col-sm mt-3 mt-md-0 text-center">
        {% include figure.liquid loading="eager" path="assets/img/learning_constraint/Oby_Ext_Fig_4.png" class="img-fluid rounded z-depth-1" zoomable=true
        width="90%" %}
    </div>
</div>
<div class="caption">
    Adapted from Extended Fig.4 in {% cite Oby2025 %}. Latent factors are projected into <strong>2D</strong> space by random projection matrices and the flow field is calculated. This is repeated for 400 times and the corresponding comparisons of flow fields in the corresponding projections  under different feedbacks (<strong>MoveInt</strong> or <strong>SepMax</strong>) are shown in cyan distribution as "other feedback" in g. and h. Note that d. is an example comparison of flow fields for <strong>SepMax</strong> projection. In order to interpret the other-feedback distributions the authors also devised two control groups where no change or maximal change in flow fields is expected. For no-change distribution, subsets of trials from the same feedback is used to calculate flow fields, called "fixed feedback". For maximal change, two distributions are devised: one is reversing the direction of the flow field so they overlap and are maximally different (called "time-reversed", e.), and the other with altered starting targets (called "alternate-target", f.). The difference in flow field is min-max normalized by fixed feedback and time reversed feedback, respectively, the smaller the less difference among flow field comparisons. g. indicates that other feedback distribution is not significantly different from fixed feedback. h. shows that state space highly overlaps between fixed feedback, other feedback, andn time reversal. Taking stock, the other feedback distributions show low flow difference under and hight flow overlapping under different feedbacks, suggesting that the neural trajectories are indeed robust in the <strong>10D</strong> latent space. 
</div>

Note that the above figure only demonstrates that neural trajectories are robust and highly consistent/__constrained__ under different feedbacks in many different dimensions, viewed from distinct perspectives/projections. This does not necessarily translate to the unversality of separability of trajectories in different subspaces other than $$SepMax$$ projection. It is the former, the inability to alter neural trajectories under whatever visual feedback in some projected space, that the authors refer to as the __constraint__. It is this constraint that the authors found could be extended to many other dimensions (other than just $$SepMax$$ projection) by the distribution from random projections (other feedback) shown above. 

## Task 2: IT task

<div class="row mt-3">

  <div class="col-sm-7 text-center">
        {% include figure.liquid loading="eager" path="assets/img/learning_constraint/Oby_Fig_6.png" class="img-fluid rounded z-depth-1" zoomable=true
        %}
    <div class="caption">
      Adapted from Fig.6 in {% cite Oby2025 %}. Looking at the flow field generated by the previous two-target trials (a.), the authors explored if the monkeys could move back against the flow field (b.), to achieve an "intermediate target" (IT) on the midway (c.). Black lines: single-trial trajectories, thick lines being the trial average. For quantification, initial angles of trajectories were calculated under multiple comparison groups. d.: trajectory to IT (black) v.s. direct path against the flow field (black dashed), compared to trajectory to the blue target (red) v.s.direct path (black dashed), showed as % difference in e. 0% indicates the cursor movement is along the flow field, whereas 100% implies that monkeys could move against the flow field. The authors also performed similar analyses with no-change (f. and g.: initial angles between direct path to IT and early trials (red), with direct path to IT and late trials(dashed red)) and full-change control (h. and i.: initial angles between directh path to IT with different targets (here blue and aqua))
    </div>
  </div>

  <div class="col-sm-5">
    <p>
        In the second task, the authors explicitly motivated the monkeys to present the neural activities (by the cursor movement) in a time-reversed ordering by motivating them to move against an empirically derived flow field (from past cursor trajectories) towards an "intermediate target" (<strong>IT</strong>) along the path from <strong>A</strong> to <strong>B</strong>. The authors observed that in order to go from target <strong>B</strong> to <strong>IT</strong>, the monkeys did not adopt the time-reversed pathway of <strong>A</strong> to <strong>B</strong>, but followed, at least initially, the path specified by the flow field from <strong>B</strong> to <strong>A</strong> and then reverted back towards <strong>IT</strong>. Consequently, the monkeys failed to reproduce the existing neural activities patterns in the reversed time-ordering, and they did not (initially) violated the flow field. This is quantified by initial angles of trajectories across multiple control/comparison groups ('no-change': early vs. late trials, where there is no expectation of difference; 'full-change': difference of initial angles among trials of different end targets (same starting target) in the <strong>MoveInt</strong> projection), and the authors discovered that the initial angles during the IT task is not significantly different from the 'no-change' condition, but not with 'full-change' condition. This demonstrates that the time course of neural population is robust and not easily modifiable. 
    </p>
  </div>

</div>


## Task 3: Instructed path task
In the third task, in order to further motivate the monkeys to reverse neural trajectories, the authors appied an "instructed path task" where a visualb boundary was applied to the time-reversed trajectory. However, the monkeys only minimally modified the cursor trajectories as the bounday was reduced in size, and the trajectories followed the flow field instead of violating it while showcasing the reverting/hooking phenomena in the $$IT$$ task. This again demonstrates that the temporal evolution of neural activity patterns is robust and thus it is robustly constrained. 

<div class="row mt-3">
    <div class="col-sm mt-3 mt-md-0 text-center">
        {% include figure.liquid loading="eager" path="assets/img/learning_constraint/Oby_Fig_7.png" class="img-fluid rounded z-depth-1" zoomable=true
        width="85%" %}
    </div>
</div>
<div class="caption">
    Adapted from Fig.7 in {% cite Oby2025 %}. The monkeys were required to move the cursor to the IT (as in Task 2) within the visual boundary (a.), with the boundary decreasing in size to motivate monkeys to change trajectories (b., failed trials shown in red). c.: five boundary sizes with different distances from the boundary to the target(dashed line), and trial-averaged trajectories for successful trials only for each boundary. d. and e.: Comparison of the initial angle between direct IT path (black dashed) and the trial-averaged trajectory of all trials (black), and that between direct IT path (black dashed) and trial-averaged trajectories in the two-target taks (task 1, dark red). The distribution of percent difference is similar to the no-change distribution (dark red triangle and line) seen in Fig.6. indicating that even with visual boundaries the cursor trajectories are still robust. 
</div>


## Discussions
I like how the experiments are built upon each other to add more constraints and motivation for the monkeys to reverse the time course of neural activities. The quantification methods used (flow field analysis, initial angle comparison among trajectories) are great tools to add to future research. Many adjustments and tweaks of experiment sessions to enable further exploration are interesting to read, like for Task 1 the authors also flipped the projection on the screen along the axis connecting two targets, in order to observe if cursor trajectories would also be reflected or not (details not discussed in this blog, illustration shown below; should be self-explanatory). 

<div class="row mt-3">
    <div class="col-sm mt-3 mt-md-0 text-center">
        {% include figure.liquid loading="eager" path="assets/img/learning_constraint/Oby_Ext_Fig_5.png" class="img-fluid rounded z-depth-1" zoomable=true
        width="85%" %}
    </div>
</div>
<div class="caption">
    Adapted from Extended Fig.5 in {% cite Oby2025 %}. When reflection of the projection is added (a., rotation matrix <strong>O</strong>), two possilibies based on whether the neural trajectories were dependent on visual preference (curvature is preserved, Possibility 1) or the underlying network connectivity (curvature is also flipped, Possibility 2). c. shows that the orientation of the cursor trajectories under the reflected <strong>SepMax</strong> feedback in the reflected <strong>SepMax</strong> projection is also flipped compared to those under the <strong>SepMax</strong> feedback in the <strong>SepMax</strong> projection (A typo above the third panel of c., should be "Reflected Separation-Maximizing Projection" instead of "Reflected Separation-Maximizing Feedback"). d.: quantified flow field difference between <strong>SepMax</strong> and reflected <strong>SepMax</strong> projections (under corresopnding feedbacks) is significantly larger than the difference between <strong>SepMax</strong> under <strong>MoveInt</strong> and <strong>SepMax</strong> feedbacks. Consequently, the neural trajectories are determined not by visual preference but underlying connectivity constraints.  
</div>


A dynamical system does not simply allow flowing back. If the population state follows an autonomous flow $$\dot{x} = f(x)$$, then the time-reversed trajectory $$y(t) = x(-t)$$ satisfies $$\dot{y} = -f(y)$$, a different vector field. Asking the animal to retrace a trajectory backwards is therefore asking it to change the vector field (or to fight it with input), not just to start from a different initial condition. I make this precise in the subsections below.

I have two worries about how strong the conclusion is. The first is about how the challenge was posed. Each task asks for the reversal fairly directly. An alternative would be to change the demand gradually across sessions, for example rotating the required path a few degrees at a time, which might succeed where a sudden demand fails (this is the hysteresis idea below). The shrinking boundary of Task 3 goes in this direction, but within a short time frame.

The second worry is training history. Would the flow field look the same if the monkeys had been trained from the start with visual feedback in the $$SepMax$$ view? My assumption (not something I checked in the paper) is that most of the animals' prior BCI practice happened under intuitive, $$MoveInt$$-like mappings, so the flow field that was measured is also, in part, a product of that history. The reflection experiment below argues against a purely visual explanation on short timescales, but it does not address what months of different training could do.

Instead of an abrupt change of the experiment, graduallly apply the changes: not to go to reversa in total in an instant: reminds me of hysterisis. The conclusion seems so strong. 

Would this be a byproduct of the training process itself? ---- if the monkeys were trained with visual feedback of the maximum separation view, would that be different?


### Linear mapping
Every map in this paper is linear: the GPFA loading from latents to neurons, and the two readouts $$W_{MI}, W_{SM} \in \mathbb{R}^{2\times 10}$$ from latents to the cursor. Each readout has an 8-dimensional null space inside the 10-dimensional latent space, and the two readouts have different null spaces. That is the whole reason the same neural trajectories can look reversible in one view and irreversible in the other. In the $$MoveInt$$ view, the components that distinguish $$A\to B$$ from $$B\to A$$ fall (mostly) into the null space of $$W_{MI}$$, so the two directions overlap on the screen; $$SepMax$$ is constructed precisely to put those components into the readout.

Two consequences follow. First, "reversible" and "irreversible" are properties of a trajectory *together with a projection*, not of the trajectory alone. A 10-dimensional trajectory that never retraces itself can still look like it goes back and forth along a line, once we look at it through a 2D linear window that hides the difference. Second, the claims of the paper are about a linear latent space. If the population activity is better described by a nonlinear manifold (see the discussion in the Sadtler part above), a nonlinear readout might find views in which the constraint looks different. I don't expect this to undo the main finding, since the flow-field analysis with random projections (Extended Fig. 4) suggests the constraint is visible in most linear views, but the linear setting is worth keeping in mind when generalizing. The same output-null versus output-potent structure comes back at the end of this section.


### Dynamical systems explanation
The authors claimed that the observed time course activities reflect the underlying connectivity among the neural population. They made associations with network models where at any present, the activities of each node is determined by the previous time behavior of all nodes, the network connectivity, and the external input. This is explicitly reflected by the dynamical systems perspective (let's not go to SDE for now):

$$
\begin{equation}
\dot{x}(t) = f(x(t)) + u(t)
\end{equation}
$$

Discretizing the above would reveal previous time step dependence, and the dynamics is specified by $$f$$ determined by network connectivity. The paper {% cite jpca %} discussed in [my earlier post]({% post_url 2025-08-16-Research(1)-jPCA %}) made this the backbone of modeling. From this perspective, it seems not surprising that neural trajectories do not necessarily need to be reversible. One extreme hypothetical case: imagine the following simple $$2D$$ linear dynamical system

$$
\begin{equation}
\dot{x}(t) = Jx(t), \qquad J = \begin{bmatrix} 0 & -1 \\ 1 & 0 \end{bmatrix}.
\end{equation}
$$

Its phase portrait is a family of concentric circles around the origin, all traversed counter-clockwise at unit angular speed; the solution is $$x(t) = R(t)x(0)$$ with $$R(t)$$ the rotation by angle $$t$$. It's not difficult to observe that the vector field at each state, $$\dot{x}(t)$$, is perpendicular to the state itself, since $$x^TJx = 0$$ for every $$x$$. Consequently, the dynamics exhibit pure rotation. Now take $$p_1 = (1, 0)$$ and let $$p_2 = (\cos 10^\circ, -\sin 10^\circ)$$ be the point just $$10^\circ$$ *clockwise* from it. Although $$p_2$$ looks very close, the flow cannot take us there directly: starting at $$p_1$$ it carries us counter-clockwise, and we reach $$p_2$$ only after sweeping $$350^\circ$$, at time $$t = 35\pi/18 \approx 6.1$$. The short clockwise path is a trajectory of the reversed field $$\dot{x} = -Jx$$. If we try to force it with an input, $$\dot{x} = Jx + u$$, then following the clockwise circle requires $$u = -2Jx$$: an input as large as twice the intrinsic dynamics, at every moment. This is the toy version of the hooked trajectories in Task 2. (The same rotational structure is what jPCA looks for, and the [jPCA post]({% post_url 2025-08-16-Research(1)-jPCA %}) discusses how such skew-symmetric dynamics are fit to data.)


Consequently, to alter the time course would require substantial adjustment of the connectivity itself to change $$f$$, which in a short time span is not quite likely readily achievable. 

### Constraints on the input
Since the monkeys were assumed to freely change their neural activities input to $$M1$$, the fact that they were no capable of altering the trajectory indicates that changing inputs could only affect the dynamics in a limited way. The authors hypothesized that perhaps the inputs could only affect certain dmensions of neural dynamics (for example, shown by $$MoveInt$$), or it could not overcome the intrinsic dynamics the neural network carries. These two hypotheses make different predictions. If inputs can only reach a few dimensions, then the monkeys should be able to change the trajectory freely inside those dimensions (the $$MoveInt$$ view is consistent with this: the cursor goes back and forth without trouble) and not at all outside them. If instead inputs reach everywhere but are weak compared with $$f$$, then we should see partial, graded deviations that grow with time and with incentive. The hooked trajectories of Task 2 look more like the second picture to me (see the next two subsections), but the two are not exclusive, and separating them would need a model of $$u(t)$$ that the experiment does not provide.

### Hysteresis explanation
Hysteresis means that the state of a system depends on its history and not only on the current conditions: a magnet's magnetization depends on the fields it has seen before, and a bistable switch stays where the last push left it. My worry above was that the experiments test the dynamics with fairly direct demands, and a system with hysteresis can respond very differently to a sudden demand than to the same demand reached through a slow sequence of small steps.

Here is the dynamical picture I have in mind. Suppose the effective vector field $$f_\lambda$$ depends on a slowly changing parameter $$\lambda$$ (say, synaptic weights shaped by practice), and that for the current $$\lambda$$ there is a single stable "channel" carrying the state from $$A$$ to $$B$$. A sudden demand to go from $$B$$ toward an intermediate target asks the state to cross the channel against the flow, and the input needed is large (as in the rotation example, where it was twice the dynamics). A gradual demand instead changes the task by small amounts, and if plasticity can track it, $$\lambda$$ drifts so that a second channel, or a bent version of the first, appears. Reaching the reversed path through such a sequence would then be possible, and undoing it would not happen by just removing the demand: the history would be stored in $$\lambda$$.

Task 3 already has a gradual element (the boundary shrinks over trials), and the trajectories changed only slightly. So within the timescale of these sessions the data argue against an easy hysteresis route. Whether training over weeks, with a curriculum designed for it, could reshape the flow field is a different question, and I don't think the paper was designed to answer it. I'd read the conclusion as "the flow field is hard to violate on the timescale of a few sessions", which is already a strong and useful statement.

### Eventual, but not initial, violation of flow field
Recall what happened in Task 2: going from $$B$$ toward the intermediate target, the cursor first followed the usual $$B\to A$$ path dictated by the flow field and only later turned back toward $$IT$$. The initial portion obeys the flow, and the deviation comes later. I find this asymmetry informative, and the input-driven model $$\dot{x} = f(x) + u(t)$$ gives a natural reading of it.

At the start of a trial the state sits at a well-defined initial condition, where the intrinsic flow is strong and well organized (in the rotation example, $$|f(x)| = |x|$$ is largest far from the origin). A bounded input cannot overcome it, so the state goes where the flow sends it. But the effect of a small, persistent input accumulates. To first order, the deviation that the input causes by time $$t$$ is $$\int_0^t D\Phi_{t-s}\,u(s)\,ds$$, the input integrated along the way and carried forward by the linearized flow $$D\Phi$$. So over a longer time the state can be pushed into regions of state space where the flow is weaker or points in a more useful direction, and from there the cursor can turn toward the target. In other words, the input does not reverse the flow; it chooses, slowly, which part of the flow the state ends up riding. On this reading, the late "violation" is not a contradiction of the dynamical constraint but a demonstration of how weak the input is compared with $$f$$: it takes a whole detour to accomplish what a strong input could do directly.

This also suggests a quantitative test that I would like to see: estimate the input $$u(t) = \dot{x} - f(x)$$ along hooked trajectories (with $$f$$ estimated from the two-target trials) and check whether its magnitude stays roughly constant while its integrated effect grows. If the input were instead switched on late, the hook would reflect a change of strategy rather than slow accumulation.

### Determinism and the exception
To arrive at a given state $$z(t)$$, $$z(t-1)$$ is pre-determined. Is the only exception an attractor or a limit cycle? Let me separate three cases, because the answer differs.

For a smooth autonomous ODE $$\dot{z} = f(z)$$, the answer is: there is no exception. Solutions are unique forwards and backwards in time, and the flow map $$\Phi_t$$ is a diffeomorphism with inverse $$\Phi_{-t}$$ (see [Manifold and Riemannian Geometry (4)]({% post_url 2026-03-06-Manifold(4)-VectorFields %}), where flows are built from vector fields). So the present state determines the past exactly, and two distinct trajectories can never pass through the same state. Even near a stable fixed point this holds: infinitely many trajectories approach the attractor, but they approach it only asymptotically, never reaching it in finite time, so no two of them merge.

What attractors do change is how *practically* recoverable the past is. Near a stable fixed point or a stable limit cycle, nearby trajectories are squeezed together exponentially, so the backward flow stretches them apart exponentially. Any noise or measurement error is then amplified when we try to run time backward, and the past becomes unrecoverable in practice. A limit cycle is a special case in another way: on the cycle itself, the past and the future are the same set of states, and the state determines the phase but the number of completed loops is lost.

The second case is discrete-time dynamics that are not invertible, such as a recurrent network with saturating or rectifying units: $$z_{t} = \sigma(Wz_{t-1} + b)$$ can map many different $$z_{t-1}$$ to the same $$z_t$$ (for a ReLU, any two previous states whose pre-activations differ only in coordinates that are negative), and then the past really is not determined by the present. The third case is noise: with $$dz = f(z)\,dt + \sigma\,dW$$ the state only determines a probability distribution over the past.

For the paper, the relevant point is a different one. Uniqueness only forbids crossings in the *full* state space. In a 2D projection, two trajectories can cross freely, because their difference may live in the hidden dimensions. This is exactly what the $$MoveInt$$ view shows, and it connects to tangling below.

### Relation with rotational dynamics
The study might remind us of rotational dynamics {% cite jpca %}, discussed in [my earlier post]({% post_url 2025-08-16-Research(1)-jPCA %}). A previous study showed that simply reversing the hand kinematics would not necessarily lead to reversal of the direction of the rotational dynamics {% cite russo2018 %}. What's even more striking here is that there's no arm movement component included here, thus further emphasizing that kinematic movement or somatosensory feedback (as shown coupling many monkey studies) is not a necessary condition for engendering the neural dynamics, which nonetheless carries on an inherent property of the underlying neuronal connectivity. 

### Relation with low-tangling
On another hand, the monkeys were motivated to produce neural latents that evolve with high tangling, but in fact neural trajectories showed only low tangling. Russo et al. {% cite russo2018 %} measure tangling at time $$t$$ by

$$
Q(t) = \max_{t'} \frac{\|\dot{x}_t - \dot{x}_{t'}\|^2}{\|x_t - x_{t'}\|^2 + \varepsilon},
$$

which is large when two moments have similar states but different derivatives. A trajectory that is a smooth flow of a vector field has low tangling, because nearby states have nearby velocities $$f(x)$$; high tangling means the trajectory cannot be generated by any smooth autonomous dynamics without help from strong inputs. Russo et al. found that motor cortex keeps tangling low compared with muscle activity, and argued that low tangling is what makes noise-robust autonomous dynamics possible.

Now look at what the tasks in Oby et al. ask for. Traversing the $$A\to B$$ path backwards means revisiting the same states with the opposite velocity, so for matching points the numerator is $$\|2\dot{x}_t\|^2$$ while the denominator is close to $$\varepsilon$$: about as tangled as a trajectory can be. The animals' refusal to produce it, and the detours they took instead, are what the low-tangling hypothesis predicts. In this sense the two papers are two sides of one claim. Russo et al. observe that motor cortex activity is untangled during natural behavior, and Oby et al. show that it stays untangled even when the task rewards tangling.

### Relation with output-null/potent space
Finally, this does echoe the flavor of output-potent/null subspace (another blog coming soon). Indeed, the distingushed properties of neural dynamics observed in $$MoveInt$$ v.s. $$SepMax$$ projections echoe the observation that different perspectives of viewing neural dynamics might lead to functionally distinguished inerpretations: preparatory activities encoded in the null-space are not read out as they are projected onto the "same" coordinates on the readout output-potent space, but they specify the initial conditions to drive the temporal evolution of neural activities along the output-potent space. 


## Conclusions
The animals' dynamical structure is robust and highly constrained. Across three tasks with increasing incentive (visual feedback in the $$SepMax$$ view, an intermediate target that required moving against the flow, and a shrinking boundary around the reversed path) the neural trajectories kept their direction-dependent shape, and the animals reached the goals by detours that respected the flow field rather than by reversing it. The flow fields were also similar across many random 2D projections, so the constraint is not an artifact of one cleverly chosen view, and the reflection experiment argues that it reflects the network rather than visual preference.

Read together with Sadtler et al., the picture is that motor cortex has a repertoire constrained in *where* activity can go (the intrinsic manifold) and in *how* it moves through that space (the flow field). My own reading is a little more cautious than the paper's on one point: the evidence is strongest for timescales of single sessions, and the question of what longer, deliberately graded training could change is left open.

# Discussions
These two studies offer powerful information that dimensionality reduction could be not just a visualization tool, but a causal summary of the underlying neural connectivity and anatomical constraints, which correlates to the neural computations that neural population could implement. 

Associating Sadtler 2014 with Churchland 2012, there's a common convergence on using matrices to explore transformations. This again reinforces my idea that perhaps group theory needs to be rigorously introduced into neuroscience, for describing which transformations a population can and cannot implement (also associate with Barack & Krakauer, 2021, "Two views on the cognitive brain", *Nature Reviews Neuroscience*, which relates __computation__ to __transformation of representations__ to explain cognitive phenomena; I pick up this thread in [Neural Representation]({% post_url 2026-06-28-Research(3)-neural-representation %}), §8).

# Conclusions
The two papers look at the same kind of experiment from two angles. Both use a brain-computer interface, where the map from neural activity to behavior is fully specified by the experimenter, so the required activity is known in advance and we can ask directly whether the animal can produce it. Sadtler et al. ask *which* activity patterns are available, and find that patterns inside the intrinsic manifold can be recruited within a session while patterns outside it mostly cannot. Oby et al. ask *in what order* the available patterns can be visited, and find that even inside the manifold the population follows a flow field that it does not readily reverse.

Put in the language of dynamical systems, Sadtler et al. constrain the support of the population state (where the state can be), and Oby et al. constrain the vector field on that support (how the state moves). I am tempted to go one step further. If the population follows $$\dot{x} = f(x)$$ and $$f$$ is tangent to some low-dimensional set, then that set is invariant: states that start on it stay on it. Under that reading the intrinsic manifold is not a separate constraint from the flow field. It is the invariant set that the flow keeps the state on, and the two papers are measuring two aspects of one dynamical object, its shape and its direction of travel. This is my interpretation rather than a claim of either paper, and it would need a model that fits both the manifold and the flow from the same data to test it.

Both results are statements about short timescales. Golub et al. (2018, "Learning by neural reassociation", *Nature Neuroscience*) analysed how within-manifold learning happens and argued that the animals re-associate existing activity patterns with new cursor movements rather than create new patterns. Oby et al. (2019, "New neural activity patterns emerge with long-term learning", *PNAS*) reported that outside-manifold perturbations can be learned when training is extended over many days, with new activity patterns appearing. So "constraint" here should be read as "hard to change quickly", which leaves room for the slow, plasticity-driven changes I speculated about in the hysteresis subsection.

What I take away is mostly methodological. Dimensionality reduction, done with a model that has a likelihood (FA, GPFA), together with a decoder that is under the experimenter's control, turns a description of neural data into something that can be perturbed and tested. The caveats are the ones that kept coming up above: the manifolds are linear, the readouts are linear, and the behavioral metrics cannot by themselves tell us how the neural activity changed. Whether these low-dimensional structures deserve the name *manifold* (I have my doubts, see [Manifold and Riemannian Geometry (1)]({% post_url 2025-08-29-Manifold(1)-definition %})), and whether they are *representations* that the brain uses or only good summaries of its constraints, are the questions I take up in [Neural Representation]({% post_url 2026-06-28-Research(3)-neural-representation %}). The rotational dynamics of the [jPCA post]({% post_url 2025-08-16-Research(1)-jPCA %}) are a third example of the same theme: a low-dimensional flow field, estimated from data, that the population seems to follow whether or not the behavior asks for it.

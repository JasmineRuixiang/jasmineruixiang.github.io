---
layout: post
title: 'Neural Representation: A Rewinding Narrative'
date: 2026-06-28 16:56:31
description: Neural representation, computation, dynamics
series: Computational Neuroscience/BCI Research
tags: 
    - "Representation"
    - "Learning"
    - "Neural Manifold"
    - "Dimensionality Reduction"
categories: 
    - "Neuroscience"
featured: false
related_posts: true
related_publications: true
citation: true
math: true
toc:
  beginning: true
  sidebar: left
---

This blog is a collection of thoughts on the concept of neural representation, a notion lonng proposed and debated, yet demonstrates a relentless trajectory of thoughts devoted to understanding neural computation and dynamics. In this blog I will share my thoughts revolving around certain key assumptions, concepts, and applications of this notion, based on various sources of research articles, reviews, and opinion papers I read and pondered upon through the past few years. 

---

### [1] What is a representation?
A representation, at first glance, is a way of expressing some internal/external variables/stimuli. Very naturally, it is further analyzed/utilized by downstream processes for other motion and cognition purposes. So already from this description we could extract a few key properties of representation: 1) It needs to capture some information about what it describes (ideally in a structural way); 2) It acuiqres an objective correct/incorrect standard; 3) we need to verify that it's actually employed (not merely some statistical patterns).  

Let me specify 2): The reason normativity isn't decorative and has to be stated as a condition is that it's the thing that separates representation from mere correlation/causation. A tree ring correlates with the year, a footprint with the foot, smoke with fire. None of these can be wrong. They covary and that's all. The moment we want to say a system represents X, rather than merely responds to X, we need it to be possible for the system to get X wrong while the machinery keeps running. Misrepresentation is the test that tells us there's content there to be incorrect about. This is standard (it's why Dretske, Millikan, Ramsey's "job description challenge" all foreground it; see Dretske, 1988, *Explaining Behavior*; Millikan, 1984, *Language, Thought, and Other Biological Categories*; Ramsey, 2007, *Representation Reconsidered*). Consequently, structural relationship alone is just homomorphism/correlation, and that's possessed by tree rings and shadows. If we accept structure-only as sufficient, we've defined representation so broadly that it includes every reliable causal trace in nature, and we've lost the very thing that made positing representations explanatorily special.

#### [1.1] A logic sequence: correlation, causation, homomorphism, and representation

From the above definitions we could sense a potential urge or risk of confounding several common-sense notions: correlation, causation, and homorphism with representation. Let me make a clarification:

__Correlation__ is the weakest notion here indeed. Bare correlation is cheap, and any reliable covariation counts, and as we established, mere correlation can't even misrepresent in the right way without extra machinery.

Tree rings carry information about a tree's age. Smoke carries information about fire. A thermometer's mercury level carries information about temperature. None of these means anything to the system containing it; they are natural indicators, causally coupled to their source.

Between __causality and representation__, it's not that representation is non-causal or more than causal in some spooky additive sense. The claim (via Chirimuuta, M. (2024). The brain abstracted: Simplification in the history and philosophy of neuroscience) is about explanatory purchase, not metaphysical surplus: positing a representation lets us explain behavior by reference to the distal relationship between organism and environment, rather than by tracing the full proximal causal chain.

Very concretely: we can in principle explain a rat solving a maze as a giant chain of synaptic events. This is pure causality, no representation talk at all. But that explanation doesn't make the pattern perspicuous: it doesn't tell us why this rat succeeds and that one fails, why a lesion here matters and there doesn't, what the rat is getting right or wrong about the world. Representation talk buys us a compression: it groups the indefinitely many causal micro-stories that all amount to "tracking the location of the goal" and lets us predict and explain at that level. The "beyond" is beyond the micro-causal description, not beyond causation as such.

However, one laziness about (Burnston and Ryan, 2026) is that they never __differentiate__ the encoding vs latent structure views on explanatory power/causality: does their own view deliver this explanatory purchase any better than the encoding view does? The encoding view also explains via distal relations (V1 "says edge," the message is about the world). If "beyond mere causality" is the prize, the encoding view already claims it. 

For __homomorphism__: in structural representation theory (Cummins, Swoyer, O'Brien & Opie, Shea's book which (Burnston and Ryan, 2026) cites, especially Swoyer (1991)) uses "homomorphism" to mean a structure-preserving mapping from relations among representational vehicles to relations among represented items. Notice that this is not an abstract algebra/group theoretic notion at all. Homomorphism (in the strong, structure-preserving sense) is expensive and impressive: it's the manifold-geometry-mirrors-task-geometry story that makes the view sound rigorous.

In (Burnston and Ryan, 2026), they briefly mentioned homomorphism (a homomorphism between relational structures is in some sense a precise object). However, the deficiency is that the precision is unusable until we fix three things the authors never fix and usually glossed over in many other texts:

(a) The signature problem: which relations get preserved? A homomorphism is only defined relative to a chosen set of relations. Change the relation set, change whether the map is a homomorphism. This is not a footnote. It's the whole game. Any two sufficiently rich structures admit some homomorphism between them under some relabeling of relations; Newman's objection (a classic problem for structuralism in philosophy of science) is precisely that "X is homomorphic to Y" is nearly vacuous unless we independently pin down which relations are the privileged ones. So when someone says a manifold's structure "mirrors" task structure, the rigorous question is: under which relations? Distance? Adjacency? Betweenness? Topology? And the answer matters enormously: a ring manifold for head direction preserves cyclic order and rough metric, but if we only demand order preservation we get a much weaker (and much cheaper) claim than if we demand metric-preservation. The term "homomorphism" hides this choice instead of forcing it. See (Shea 2014, Exploitable Isomorphism and Structural Representation) for more discussions. 

Indeed, (Shea 2014) acknowledged that founding an account of representational content on isomorphism, homomorphism or structural resemblance has proven elusive, largely because these relations are too liberal when the candidate structure over representational vehicles is unconstrained (again, this is Newman's problem, conceded by the principal). And in many cases where there is a clear isomorphism, it is not relied on in the way the representations are used. Shea's fix is to shift all the load-bearing rigor off the structural relation and onto use: "an isomorphism must be used, hence usable, if it is to be an ingredient in a theory of content". 

Also, BCI provides a causal confirmation of the usefulness aspect (e.g., Sadtler 2014). 

(b) Directionality and degeneracy: homomorphism is too weak in many scenario. Plain homomorphism is not injective. Many states can map to one world-item/stimulus, or worse for representation the structure can collapse. The constant map that sends everything to a single element is a homomorphism for many signatures. If all we require is "a structure-preserving map exists," we've required almost nothing, because trivial and degenerate maps qualify. What representation actually needs is something stronger and directional: roughly, that variation in the stimuli is recoverable from variation in the states (this sounds closer to an embedding or an isomorphism). "Homomorphism" names the weak thing and lets the readers supply the strong thing, which is a non-responsible rhetoric trick. 

(c) Exact vs. approximate: the math notion is brittle and the neural reality is graded. Algebraic and model-theoretic homomorphism is an all-or-nothing relation: the equation holds or it doesn't. But every interesting neural case is approximate: the manifold roughly mirrors task geometry, with noise, distortion, and various sources of variance. The moment we go to approximate structure-preservation, we've left the domain where the crisp definition lives, and we now need a metric on how good the mapping is, a tolerance, and a story about which distortions are representationally benign versus content-changing. None of that is supplied by the word "homomorphism." And the bite specific to (Burnston and Ryan, 2026) is that their five physiological properties (see below section 2, e.g., mixed selectivity, mixed variance) are arguments that the latent structure is systematically contaminated by non-task variation. That's an argument that the homomorphism is bad: lossy and low-fidelity. Consequently, we need an approximate, graded notion of structure-preservation far more than most structuralists do, and the authors invoke the exact term while their own evidence demands the inexact one.

In conclusion, using the word homomorphism in structural relations sense not in abstract algebra is fine, but the kill is that "homomorphism" is precise only once we specify a signature, a directionality/injectivity strength, and an exact-vs-approximate tolerance. The authors specify none of these, while their own empirical argument forces specific (and demanding) answers to all three. The word imports the connotation of rigor while the parameters that would make it rigorous are left blank. 

#### [1.2] Snapping back to the structural relationship vs exploitation

With the above discussions on the often mixed up notions, we could dive one layer deeper onto the definition itself. There's an inherent tention between the structural information (homomorphism) a representation carries vs the usage/exploitation by the downstream systems. 

And here's where the whole thread snaps back onto the (Burnston and Ryan, 2026)'s real vulnerability. If the rigor lives entirely in the use/exploitation condition, then whether (Burnston and Ryan, 2026) have a rigorous account at all depends entirely on whether their notion of use is as disciplined as Shea's. And recall what they do with Shea's use condition: they swap his "algorithmic/exploitation" reading (the downstream systems process the representation information from the last system as input) for their "organismic" notion of use, meaning that __the whole system uses the state, no downstream consumer required__. That is a substantive weakening of precisely the condition that was carrying all the rigor because Shea's exploitation is constrained (some downstream process must actually rely on the relation in producing the task function). "The organism as a whole uses it" is far looser.

Consequently, perhaps the correct, hard-won conclusion of this homomorphism talk is not about homomorphism at all: the rigor in Shea's account was deposited in the use condition, and (Burnston and Ryan, 2026) quietly withdrew it thereby replacing algorithmic exploitation (widely used in their so-called encoding view) with organismic use while leaving the structural relation language in place to look as though structure is doing the work. The pressure point isn't "define your homomorphism", but that "your inherited framework put all its rigor in use, and you adopted the one reading of use that spends it.". A helpful reference here: in the Mind & Language symposium on Shea's book (Shea, 2018, *Representation in Cognitive Science*), Gallistel raises questions about homomorphism and correlational information [citation needed: exact reference for Gallistel's commentary in that symposium].

The actual discussion/support of algorithmic vs organismic usage will be in section [5]. But here I intend to point to one logic weakness of the paper. 


---

#### [1.3] Detachability

Another subtle point of neural representation is that it needs to be detachable (Barack & Krakauer 2021). 

A representation is detachable if it can be tokened (activated / occur) even when the thing it is about is not present, i.e., it is not stimulus-bound. We can think about an airplane with no airplane in sight; we could plan, imagine, or reason about things that are absent, past, future, or purely hypothetical. Barack & Krakauer 2021 review frames this explicitly as a claim about the causal structure of the nervous system:

> "an explanation that requires that representations are detachable must be organized such that the presence of the representation is not stimulus bound: the representation can occur even in the absence of the stimulus in the world that is the representation's content. But this implies that any models that require stimulus input to cause that representation are wrong."

Their worked example is inferotemporal (IT) cortex "object representations." The usual evidence is: show an image of an airplane → a processing cascade → neural activity that correlates with "airplane." But that only shows a stimulus-evoked response. A genuine representation of an airplane would be one that can occur without any airplane: during planning a trip, imagining the flight, or telling a story about a past vacation. That evidence, they note, "remain(s) to be gathered."

Why is detachability required? The key is that Barack & Krakauer 2021 are defining a strong, semantic notion of representation precisely to explain cognition, as opposed to sensorimotor reflexes. Under neuroscience's default weak notion ("a representation is any informative guiding signal"), even a stimulus-bound sensor counts. Detachability is one of the constraints that separates the two, for three connected reasons:

* 1. __It distinguishes a representation from a mere detector / stimulus–response__. A photoreceptor firing to light, or a neuron that fires only while a specific image is on the screen, is a registration of the stimulus or a transducer reading, not something that stands in for the stimulus. If a state can only ever exist while its cause is present, it isn't representing the thing so much as being causally driven by it. (This mirrors Krakauer 2017's distinction between genuine behavior and a stimulus-response fragment.)

* 2. __Cognition operates on absent things, so it needs offline, decoupled tokens__. The paper opens with: "What is thought? Decision-making, planning, belief, recall, reasoning, all of these mental phenomena are about something." Every one of those requires activating the representation __without__ its referent: we can't plan a trip to Hawaii while requiring Hawaii to be present, or recall an airplane while requiring an airplane. Detachability is what makes representations usable __offline__: in memory, imagination, counterfactual reasoning, prospection. Without it, we'd be locked into reflexive, stimulus-driven responding, which is exactly the "sensorimotor" regime they contrast cognition against.

* 3. __It's a falsifiable, methodological criterion, which tells us what evidence to demand__. Because detachability is a claim about causal structure, it converts "is this really a representation?" into a testable question: does the activity occur when the stimulus is absent (during imagining/planning/recall)? Stimulus-evoked correlation is not enough. This is why they can say the IT "object code" hasn't yet been shown to be a representation in the rich sense.

By the way, detachablity also resonates with the essential philosophical demand behind offline / internally-generated activity in __predictive processing__ (the brain generating representations top-down, not just stimulus-driven). 

One caveat: detachability is a strong criterion, and I am not sure it is always the right filter. It may be too strong. An early visual representation of an edge is stimulus-locked almost by definition, and yet it can be wrong (illusory contours), it is used downstream, and it has structure. Excluding it would mean that most of sensory neuroscience is not about representation at all. My reading is that Barack & Krakauer need detachability for *cognitive* representations specifically, and that it should be read as the extra condition that separates those from sensory ones, not as a condition on representation in general.

By the way, detachability could also be related to intrinsic properties (not behavior/label linked). Remind me of Gardner 2022 Nature on toroidal topology, the finding of persistence during sleep and across environments. The toroidal structure is present when the animal is not navigating anything. That makes it an intrinsic property of the population rather than a stimulus driven one, which is the same point as the detachability criterion we discussed earlier: a representational structure that exists in the absence of its typical cause. 
 

---
#### [1.4] So what are the defintions?

Here we require a semantic representation: a state that stands for something, and its semantic content is what it stands for, its referent. 

According to Barack & Krakauer 2021, the following constraints they impose as jointly constituting semanticity:

* Aboutness plus evaluability: A semantic state can be assessed for truth, accuracy, or success. This is decisive, because it implies the state can misrepresent: you can think there is an airplane when there is none. A pure covariance detector cannot be wrong in this way; if the correlation fails, it simply is not firing, and nothing false has been asserted. The possibility of error is a hallmark of meaning.

* Detachability: the state can occur without its referent. A meaning can be entertained offline, in memory, imagination, or planning. Content that only exists while its cause is present is closer to a transducer reading than to a meaning.

* Combinability: Semantic contents compose systematically, the way "snow" and "white" and the predication relation compose into "snow is white." Compositional structure is a signature of a genuine semantic system, and it is why linguistic meaning is their recurring example.

* Produced and consumed by the system: The content must be used by the organism to generate behavior. This is the consumer side familiar from Millikan and Dretske, whom the paper cites in that cluster of references. Meaning is not just in the correlation, it is in the fact that downstream machinery treats the state as standing for something and acts accordingly.

Why such restrictions/descriptions? 

First, it draws the line between cognition and sensorimotor reflex. Reflexes can be fully explained with the weak notion, states causally coupled to stimuli. Decision making, planning, belief, recall, and reasoning are all about things, often absent things, and can be true or false. If we only have covariance signals, we have not explained thought but a sophisticated reflex arc. This is why they say a stronger notion of representation is needed "to go from movements to the mind."

Second, it sets up the critique of Sherringtonianism. Once content must be semantic and compositional, assigning it to individual nodes becomes untenable: either we need a dedicated circuit for every content to behavior mapping, which explodes combinatorially, or we land in grandmother cell semantic atomism, where a single node means "snow is white." Their objection is that in the Sherringtonian scheme complex contents are not really represented at all, since only individual nodes carry content, whereas sentence meaning exceeds the sum of word meanings. Distributed representational spaces, on the Hopfieldian picture, carry compositional semantic content naturally, with different regions of a latent state space assigned different contents.

---

#### [1.5] A sidenote about neural information
"Information" in neuroscience is not necessarily meant in Shannon's entropy sense (a point I first heard made on the Brain Inspired podcast). Shannon was explicit that his theory sets meaning aside: in the 1948 paper he wrote that the "semantic aspects of communication are irrelevant to the engineering problem." Shannon information is a property of a joint distribution. The mutual information between a stimulus $$S$$ and a response $$R$$,

$$
I(S;R) = H(R) - H(R\mid S),
$$

measures how much knowing $$S$$ reduces our uncertainty about $$R$$ (and, symmetrically, vice versa). That is all it measures. It is symmetric, so it cannot say which variable is "about" which. It does not care whether any part of the brain ever reads $$R$$. And a tree ring has plenty of mutual information with the tree's age.

So how is the research usually conducted? Mostly, yes, by measuring statistical dependence, in three flavors. One estimates mutual information between stimuli and spike counts or spike timing directly. A second trains a decoder and reports how well $$S$$ can be predicted from $$R$$ (decoding accuracy is a lower bound on what is available, not a measure of what is used). The third computes Fisher information of a population code, which tells us how precisely $$S$$ could be estimated by an ideal observer (the same quantity I discussed from the statistics side in [The Flow of Time (X)]({% post_url 2026-03-09-TemMumble(X) %})). All three are correlational in the sense of [1.1]: they establish that information is *present*.

To verify that it is *used*, we need something else: an intervention on $$R$$ with a predicted effect on behavior, or a known consumer that reads $$R$$. This is the job description that Shea's exploitation condition gives, and it is why the BCI experiments of [6.4] matter: there the consumer is built by the experimenter, and the question of use becomes a question we can answer.

---

#### [1.6] A sidenote about correlation

Does a correlation matrix capture geometric information? Partly, and it is worth being precise about which geometry.

Let $$z_i \in \mathbb{R}^T$$ be the centered activity of neuron $$i$$ over $$T$$ time bins, and $$u_i = z_i/\|z_i\|$$ its normalized version. The correlation between neurons $$i$$ and $$j$$ is $$C_{ij} = u_i^Tu_j$$, so $$C$$ is the Gram matrix of the unit vectors $$u_1, \dots, u_N$$. A Gram matrix determines the configuration of its vectors up to an orthogonal transformation, and in particular

$$
\|u_i - u_j\|^2 = 2 - 2C_{ij}.
$$

So the correlation matrix *is* a geometry: the geometry of the neurons, viewed as $$N$$ points on a sphere in $$\mathbb{R}^T$$, up to rotation. (The set of such matrices is itself a curved space, the positive semidefinite cone, which I discussed in [The Dance of Space (5)]({% post_url 2026-02-26-GeoMumble(5)-spd %}).) If neurons have tuning curves on some stimulus space and correlations fall off with the distance between preferred stimuli, as for place cells, then this geometry of neurons reflects the geometry of the stimulus space. That is exactly what clique topology exploits ([6.5] and [6.6], and the method in [Topological Neuroscience [1]]({% post_url 2026-07-01-clique-topology %})).

What a correlation matrix cannot see is the geometry of the *states*, the shape of the point cloud of population vectors. Correlations are second-order statistics, and very different clouds share them. A simple example: points spread uniformly on the unit circle in $$\mathbb{R}^2$$ and a Gaussian $$N(0, \frac12 I)$$ both have covariance $$\frac12 I$$ (for the circle, $$\mathbb{E}[\cos^2\theta] = \mathbb{E}[\sin^2\theta] = \frac12$$ and $$\mathbb{E}[\cos\theta\sin\theta] = 0$$). One is a ring with a hole, the other a blob; no correlation-based method can tell them apart. So when a paper says that the "geometry" of a representation has been measured, the first question is whether it means the geometry of neurons (second-order, available from $$C$$) or the geometry of states (higher-order, requiring the full point cloud).

---

### [2] Representation as an encoding

The usual analogy we hear about is that a representation encodes the structural patterns of the external/internal stimuli, the environment, or the world around us. This is naturally an encoder/decoder or information-theoretic view. Very intuitive and explanatory, satisfying with the conditions in the definition of representation above (carry structures, normativity, used by downstream processes (as decoders)). What might potentially go wrong? 

Let me first write the view down. An *encoding model* gives the distribution of responses $$r \in \mathbb{R}^N$$ given a stimulus or variable $$s$$, $$p(r \mid s)$$, usually through tuning curves $$f_i(s)$$ and a noise model. A *decoding model* goes the other way, $$p(s \mid r)$$ or an estimator $$\hat{s}(r)$$. For independent Poisson neurons with rates $$f_i(s)$$ in a window of length $$T$$, the Fisher information about $$s$$ is

$$
I(s) = T\sum_{i=1}^N \frac{f_i'(s)^2}{f_i(s)},
$$

which tells us that the informative neurons are those on the steep flanks of their tuning curves, not at their peaks. (For a check: for one neuron with $$f(s) = a + bs$$, $$I = Tb^2/(a+bs)$$, larger where the rate is low and the slope fixed.) This is the encoding view at its most quantitative, and it is useful.

Here is what can go wrong, in increasing order of seriousness.

1. **The variables are the experimenter's.** An encoding model is fit to variables we chose ($$s$$ = orientation, reach direction, position). Good fits show that the activity carries information about our variables, not that the brain uses those variables. A population that tracks some unknown combination will still "encode" each of our variables to some degree.
2. **Decodability is not use.** A decoder trained by us can extract anything that is linearly or nonlinearly present, including information no downstream area reads. Kriegeskorte & Diedrichsen (2019, "Peeling the onion of brain representations", *Annual Review of Neuroscience*) make this point carefully and argue for asking what a *biologically plausible* readout could extract. This is the gap between [1.5] (information present) and [1.2] (information exploited).
3. **The code is assumed to be fixed.** The encoding view treats each neuron as sending a message whose meaning does not change with context. Section [3] collects the evidence that neurons respond to mixtures of variables, and that the mixtures shift with task and context.
4. **The consumer has to know too much.** If meaning changes with context, then whatever reads the message must know the context to interpret it. This is the objection of Burnston and Ryan, 2026 (their Section 4.2, as I discuss in [5.1] and [5.2]): the decoder becomes a homunculus that already has the context-sensitive competence we wanted to explain.

Points 1 and 2 are methodological and can be addressed within the encoding view (choose variables from a behavioral theory, as Krakauer would insist in [6]; test readouts causally). Points 3 and 4 are what motivate the latent-structure alternative, and they are what the rest of the post weighs.

---

### [3] Neural properties that muddle a clear representation, or do they?

It has been claimed that "in general, neural activities do not correspond to one particular environmental or experimental variable. They show mixed selectivity and mixed variance; they are multiplexed and context-sensitive."(Burnston and Ryan, 2026) Could we then conclude that there's no specific information retained in the neural activities? That would be so strong a claim. 

But why would this directly refute encoding models, favoring a latent structure framework? 

(Burnston and Ryan, 2026) propose that "representations are due to the interaction of the latent structure of a brain system with its environment." 

Before accepting the inference, let me look at the properties one by one, using the standard empirical references.

*Mixed selectivity.* Neurons in prefrontal cortex respond to combinations of task variables (stimulus, rule, response) rather than to one of them. Rigotti et al. (2013, "The importance of mixed selectivity in complex cognitive tasks", *Nature*) showed that *nonlinear* mixed selectivity raises the dimensionality of the population response, and that this makes many combinations of variables linearly decodable from the population. Read this way, mixed selectivity is a feature of a good population code, not evidence against coding: a linear readout can extract each variable, and many conjunctions besides.

*Context dependence.* Mante, Sussillo, Shenoy & Newsome (2013, "Context-dependent computation by recurrent dynamics in prefrontal cortex", *Nature*) trained monkeys to report either the motion or the color of a stimulus depending on a cue. The same prefrontal population carried both kinds of information in both contexts, and context changed which information was integrated toward the choice. Their explanation was dynamical: a recurrent network in which context shifts the dynamics so that the relevant input is selected. Again, nothing is lost; the selection lives in the dynamics instead of in a dedicated channel.

*Multiplexing and private variance.* Single neurons carry several signals at once, and a lot of their variance is shared with nothing we measure. This is the property that hurts single-neuron decoding most, and it is also the one where the evidence is most dependent on what we chose to measure (point 1 of [2]).

So what do these properties refute? I think they refute the *Sherringtonian* version of encoding, in which each neuron is a labeled line carrying one variable. They do not refute *population* encoding, in which variables are read from linear or nonlinear combinations of many neurons; in fact the mixed-selectivity results are usually presented as arguments *for* population codes. What they do put pressure on is the consumer: if the readout weights must change with context (point 4 of [2]), something has to set them. Whether "latent structure interacting with the environment" answers that question, or only renames it, is what [5] is about.


---


### [4] Latent world under the surface: dynamics and "manifold"

#### [4.1] Single neurons vs neural population

Barack 2021 review distinguishes the Sherringtonian view vs the Hopfieldian view.

The problem of Sherringonian view is not that single neuron levels are not important, they are the fundamental building blocks of neural computation adn cognition, but that they should not be the first level of explanation. 

Reasons to counteract it:

* 1) "Combination of stimulus properties". Many tasks require responding to *conjunctions* of features, and a single linear threshold unit cannot separate classes that are not linearly separable in its inputs (the perceptron's famous failure on XOR). A population with nonlinear mixed responses lifts the inputs into a higher-dimensional space where those conjunctions become linearly separable (compare the mixed-selectivity discussion in [3]). This is the usual argument that the population, not the single cell, is where such computations live.

It's worth mentioning the following two usually misunderstood points (often solicited as counterexamples to attack the Sherringtonian view):

* 1] Attack 1: exclusive disjunction (XOR). The classic anti perceptron result (Minsky and Papert) says a simple linear unit cannot compute XOR, and this became a favorite motivation for the Hopfieldian view. Barack and Krakauer concede the point about perceptrons but deny it transfers to biological neurons. They give a toy example (two inputs onto a cell, one excitatory and one inhibitory, with a nonlinear threshold) showing a single neuron can compute XOR in principle. They also note real dendritic nonlinearity (Gidon et al. 2020, human layer 2/3 neurons). So XOR is not an in principle barrier to the Sherringtonian.

* 2] Attack 2: population level phenomena. Reverberating activity, cell assemblies, central pattern generators, oscillatory communication, and the newer wave of low dimensional latent structure recovered from high dimensional data are often cited against the primacy of neuron to neuron connections. Barack and Krakauer 2021 again defend Sherrington: the view can "sanction" population codes as long as each neuron is committed to a role by its own properties, and low dimensional dynamics are compatible if the specific circuitry that generates them is taken as the first level explainer. Their exact hedge is that population phenomena are "a strike against Sherrington only if attempts to account for them in local circuit terms fail."

Consequently, what are the true problems of Sherringtonian view? 

* 1) The scaling or lookup table problem (from XOR). Even granting that a dedicated triplet of cells (see above) can compute one XOR, that does not scale: every distinct categorization would need its own dedicated circuit, "a giant lookup table," which Barack and Krakauer 2021 call wildly impractical. This grows into a representational critique: assigning content only to individual nodes forces either a __combinatorial explosion__ of dedicated circuits (a new reflex like pathway for every content to movement mapping) or __a grandmother cell style semantic atomism__ that cannot represent compositional content (sentence meaning exceeds the sum of word meanings).

* 2) The first level explainer question (from population phenomena). Notice the Sherringtonian rescue of low dimensional dynamics works only by insisting that single neurons and connections remain the primary explainer, with the population relegated to second level. That concession is the whole ballgame.

As I will explain later, the true dispute is not about which entities exist (both camps grant that neurons and populations both matter). It is about which is the __first level explainer__ of cognition. Barack and Krakauer 2021 signals this by resolving every attack with the phrase "as long as the circuit is taken as the first level explainer." It defers the verdict rather than settling it, because whether the Sherringtonian is entitled to keep single neurons at the first level is argued later on levels of explanation: they make the positive case: __the Hopfieldian view subsumes the Sherringtonian__ (any node to node system can be redescribed as movement through a neural space, but not vice versa), so trajectories through state space that are invariant to which specific neurons are sampled are better first level explainers. That subsumption plus the representational critique, not XOR or population codes, is where they think Sherringtonianism actually fails.

Consequently, the support of a neural population narrative (the Hopfieldian view) is not to neglect single neuron contribution, but to recognize that the first level explanatory power can only be endowed to the population representation space. Single neural activities are projections and only emerge out of the cognitive/computatinal representation space (latent, low dimensinoal) embedded in the high dimensional neural space. 

The Hopfieldian view has problems of its own, and I'd rather list them than pretend the population level is free:

* *Which space?* A state space is defined by the neurons we happen to record. Different samples of neurons, areas or recording methods give different spaces, and the claim that trajectories are "invariant to which neurons are sampled" is an empirical claim to be checked, not a given.
* *Identifiability.* Latent coordinates are rarely unique. Factor analysis, for instance, only determines its loading matrix up to a rotation (I worked this out in [Learning and Constraints]({% post_url 2025-08-25-Research(2)-constraint-learning %})), so statements about individual latent "dimensions" need care.
* *The interface.* Inputs arrive and outputs leave through specific cells and wires; something must translate between node-and-wire processing and state-space dynamics ([8.5]).
* *Description vs. explanation.* A beautiful state-space picture may still be a coarse-grained description of the hardware ([6.3]).
* *Why this wiring?* This is the one Barack & Krakauer address directly.


One key question is then given that single neuron level connectivity details are not our primary focus, why does the brain feature its specific wiring patterns? As Barack and Krakauer 2021 argued, this could be answered again by stating that "the wiring diagram is a second-level explainer of visual processing. The first-level explainer is the population dynamics of each region, and the wiring helps explain those dynamics". Of course, connectivities among brain regions abound, but it might not be neede to "commit to full specification of the neuron to neuron connections within or between areas". 

There are different ways to view these two branches. First, it's not correct at all that both views deny the existence or the importance of the other side, for which two views are more intermixed than they seem: Sherringtonian/single neuron doctrine does not neglect patterns that emerge only from neural population, and the Hopfieldian view never says that the population is not structured by each neuron unit component. Simply saying these two differ by proposing single neurons vs neural population is a superficial, boring, and incorrect claim. Moreover, Specifically, the Sherringtonian view is not to say that a single neuron encodes computation/representation (which is absurd), nor does it say that individual neurons do so, but that single neurons together with __their interconnections__ achieve neural computation for cognitive ad behaviors. Consequently, supporters for the Sherringtonian view could claim that such connectivities underly the neural maniofld from high dimensional populations, and thus they causally implement all related functions and they are the first-level explainers. Similarly, the Hopfieldian view could also admit the importance of single neurons when asked to explain how population patterns occur. 

Secondly, the two views differ less in what they say exists than in what they treat as *invariant*. A Sherringtonian explanation is tied to particular cells and connections: replace those cells and the explanation has to be rewritten. A Hopfieldian explanation is stated in terms of a state space and a flow on it, and it survives any change of the underlying neurons that preserves the flow (up to the kind of equivalence discussed in [8.3]). This is what Barack & Krakauer mean when they say that the Hopfieldian view subsumes the Sherringtonian one: any node-to-node description can be rewritten as motion in a state space, but a state-space description can be realized by many different wirings. So the real disagreement is about which level of description has the right invariances for explaining cognition, and that question can, at least in principle, be settled empirically: if behaviorally relevant structure is conserved across animals or across days while the participating neurons change, the invariance belongs to the population level.

Thirdly, the two views are not rivals at every scale. At the sensory periphery and at the motor output, the node-and-wire description is often the right one (a photoreceptor, a motor neuron pool). In between, where the same cells carry different content at different moments, the state-space description earns its place. The two may simply be appropriate at different stages, which is exactly why the interface problem in [8.5] is the interesting one.

---



#### [4.2] What does latent represent?

Since a representation has many facets and easily confused with many other notions (see [1.1]), we need to state very clearly what representations describe. For example, many times bundling correlation with structural correspondence/homomorphism under one label, "structural relationship," allows interpreting and framing it both ways: invoke the expensive thing to sound like they've got real structure-preservation, then retreat to the cheap thing if anyone demands they actually demonstrate it. So crucially,  which one neural latent structures are supposed to instantiate, or what hangs on the difference. Such undefended slide between the strong and weak readings bother me many times, a little like motte and bailey: The "bailey" is the valuable, exposed claim thay actually want (rich structure preservation). The "motte" is the cheap, easily defended fallback (mere correlation). They advance the bailey when unchallenged and scurry back to the motte when attacked, then re-emerge as if the motte vindicated the bailey. 

But on the other hand, such disjunction is to some extent intentionally made, since the correlation-or-structural-correspondence disjunction is inherited verbatim from Shea, where keeping the structural relation liberal is a deliberate design choice and the rigor is offloaded onto the use/exploitation condition, as we covered in [1.2].

Also, from [1.2], (Burnston and Ryan, 2026) make a specific empirical bid that latent structures mirror task structure, which is reaching for the strong homomorphism end, the bailey. But their entire Section 4 (mixed selectivity, mixed variance, "private variance") is an argument that the states are contaminated, which pushes the actual neural case toward the weak, corrupted correlation end, the motte. So one live charge we could immediately bring out is no necessarily that "you bundled two things illegitimately" but that "you oscillate across Shea's legitimate disjunction opportunistically, a sort of rhetorical weight on geometric mirroring, but only evidential retreat to mere (and degraded) correlation when your own physiology bites." Notice it points at the same seam as everything else we've found earlier: the work (Burnston and Ryan, 2026) is supposed to be done by structure, but the structure can't bear it, so it gets quietly done (or not done) by use. So there is the strong/weak slide, but it's not the bundling of concepts together under the name representation rather than Burnston and Ryan, 2026's traversal of an inherited bundle.

So, does the latent structure actually describe correlation? Or really some geometric structure? My answer is that it depends on the method, and the method is usually linear. PCA and factor analysis are built from the covariance matrix, so the latent structure they return is second-order structure: correlation, in the sense of [1.6]. A ring and a Gaussian blob with the same covariance give the same PCA subspace. To claim geometry in a stronger sense, a method has to look beyond second-order statistics: nonlinear embeddings, latent dynamical models fit to single trials, or topological methods such as clique topology and persistent homology ([6.5] to [6.7]). And even then, as I argued in [1.1], "geometric structure" is only a claim once we say which relations are preserved (distances, neighborhoods, topology) and how approximately. So when a paper says that latent structure "mirrors" task structure, I now ask two questions: was the latent structure estimated from second-order statistics, and which relations is the mirroring supposed to preserve?



---


### [5] Representation: encoding or latent

Now, with the above discussions we could probably discuss with more bases on whether representation is actually an encoding scheme or a latent structure together with context-dependent mixture (as Burnston and Ryan, 2026 claim).

#### [5.1] Algorithmic vs organismic usage

On p.12: "this does not require that some downstream behavioral system reads the relevant variables from the representation. Simply constraining behavior or providing a signal that biases a behavioral-motor decision is sufficient." That's the no-reader condition with teeth. And it does eventually do dialectical work: thei whole section 4.2 of Burnston and Ryan, 2026 attacks on encoding turns on the decoder/consumer needing illicit contextual knowledge, and the organismic view dodges that by denying there's a knowing consumer at all. 

How does [3] support this move? The argument, as I reconstruct it, runs: neurons have mixed and context-dependent responses; therefore a downstream reader of a fixed message would have to know the context to interpret it; therefore either the reader is a homunculus, or there is no reader and the state is used by the system as a whole. The organismic reading takes the second branch. As I argued in [3], the empirical premise is solid, but it supports population codes at least as well as it supports the absence of a reader, since mixed selectivity is usually invoked precisely to make linear readouts *easier*.

However, the deeper potential objection I have for that is that: Grant them the differentia. Is "whole-system use" vs "downstream consumer" a difference in mechanism or only in description? Their own cashout is "a signal that biases a behavioral motor decision." But a signal biasing downstream motor circuitry just is a signal causally influencing a downstream structure, which is what "a consumer receiving an input" denotes. The boundary between "the organism uses the state to bias behavior" and "the motor system consumes the state as input" looks like a choice of grain, not a fact about the wiring.

Let me make the worry testable. If "organismic use" is a different mechanism from "consumption by a downstream structure", then the two should make different predictions under some intervention, since a difference in mechanism is a difference in counterfactual dependence (this is the interventionist reading of causation in Woodward, 2003, *Making Things Happen*). Suppose a state $$x$$ in area A biases a choice. On the consumer story, there is a pathway from A to the motor system, and interrupting that pathway (while leaving A intact) should remove the bias. On the organismic story, as far as I can tell, the prediction is the same: interrupting the route by which A influences behavior removes the influence. I cannot find an intervention for which the two stories disagree. If there is none, the difference is one of description, and the organismic view has not escaped the consumer, it has stopped naming it.

There is a version of the organismic view that would make a real difference: if the "use" is distributed, so that no single pathway carries it and the bias survives any partial interruption, degrading gracefully. That is an empirical claim about redundancy, and it is interesting. But it is a claim about how many consumers there are and how they are arranged, not about whether there is a consumer at all. And it brings back the issue of [5.2]: whatever selects the context-appropriate use is doing exactly the job that was called illicit when the encoding view assigned it to a decoder.


---

#### [5.2] Normativity and misrepresentation

In the beginning passages of [1] we already established that stripping normativity out and there's no answer to "why is this representation and not just causal flow?". However, when Burnston and Ryan, 2026 approach the differences of encoding vs latent view of representation, there are a few logic fallacies and confusions that bite on their statements. 

On the encoding view, misrepresentation is just a tokening that occurs outside the conditions that fix its content (For example, you recognized person A as B under dim light). On the latent view, their misrepresentation story (p.12 of Burnston and Ryan, 2026) has two modes: (i) the system mislocates the stimulus value within the structure, or (ii) the system fails to deploy the right subspace for the context. Now look at mode (i). "The activation landed at the wrong location on the axis" is the very same event the encoding theorist calls "the wrong message was tokened." Relabeling the state space as a manifold rather than a message doesn't change the normative fact, and both say this: the world is X, the system's state corresponds to not X, and behavior fails accordingly. So for the core notion of misrepresentation-as-mismatch, the accounts are simply just notational variants. The latent view inherits exactly the same normativity, because normativity attaches to the correspondence-and-its-failure, and both posit a correspondence whose failure is misrepresentation.

In fact we can sharpen this into a charge: their whole paper grants that latent structure still gives us a structural correspondence between activity locations and world values. Normativity rides on that correspondence. So of course it's the same on both views: they kept the thing normativity attaches to. To claim a different notion of normativity, they'd need to have changed what representation fundamentally is, and they didn't; they changed where the structure lives (learned connectivity vs. an encoded message), not whether there's a structure to be right or wrong about.

To be fair though, mode (ii) (wrong subspace) is not available to the encoding view in the same form, and the authors clearly think this is their normativity payoff (it's why the engram cases are all context-misrepresentation: same fear engram, freezing in the small box is "right," rearing in the big box is the system having deployed structure inappropriate to context). On the strict encoding picture, each unit just emits its message in response to its input; there is no further fact of "the system selected the wrong interpretive frame for an otherwise-correctly-tokened state." Encoding normativity is one-level, just message matches world or doesn't. Latent normativity is, they want to claim, two-level: you can get the local value right but the context-indexing wrong.
Consequently, for first-order mismatch (mode i), normativity is identical and they shouldn't pretend otherwise. The genuine candidate-difference is mode (ii), context-misrepresentation.

However, mode (ii) is exactly where the earlier threads come back to bite them. Two problems, both ones we already built:

First, recall in their section 4.2's deepest objection against encoding: that smuggling "the receiver knows which inputs to attend to, given context" into a subcomponent is illicit, because homuncular decomposition is supposed to explain context-sensitive knowledge, not presuppose it. But mode (ii) misrepresentation requires the system to select the appropriate subspace for the context. That selection is precisely a piece of context-recognition. So they've reintroduced, at the system level, the very context-sensitive competence they called illicit when the encoding theorist placed it in a subcomponent. But they could claim that "ours is organismic, not a knowing homunculus", and now we're back to the earlier problem : is "the system deploys the right subspace" a different mechanism from "a downstream selector gates the right channel," or only a different grain of description? If it's only description, then mode ii normativity is encoding normativity wearing a manifold costume, directly echoing [5.1].

Second (and this is the back-door re-entry we have been tracking), their positive normativity now quietly depends on context-recognition as a normatively-assessable function. They said early (p.2) that normativity is one of the two ingredients, then spend the paper acting as though structure does the work. But mode (ii) reveals normativity sitting on a function ("recognize the context, deploy the matching subspace") they never gave content-conditions for. What makes a given subspace the appropriate one for a context? On Shea's framework the answer would have to come from the use/exploitation condition, and we've established they've swapped exploitation for the looser "organismic use." So the appropriateness standard that mode-(ii) normativity needs is underwritten by the one condition they weakened. The normativity doesn't differ from encoding in kind; where it does reach beyond encoding (context-selection), it's resting on an ungrounded notion of "appropriate subspace."

---

#### [5.3] Context and task dependence, one more time

Now perhaps we have more in-depth understanding of task dependence.

For the encoding view, it's usually interpreted that each subcomponent along the chain of processing lines only take inputs and exports functionally specific outputs as its representation for the next subsystem. By this breaking down of complex cognitive processes, each compoent does not necessarily need to "understand/interpret" the ultimate task goal or context. 

The latent view tells a different story about the same phenomenon. There is no chain of fixed messages; there is one state space whose dynamics are shaped by context, so that the same input moves the state along different directions in different contexts. The Mante et al. 2013 model from [3] is the clearest example: context does not change what the input carries, it changes which component of the input the recurrent dynamics integrate. In this picture, task dependence is a property of the flow rather than of any message, and nothing has to "know" the context except the dynamics themselves.

Put side by side, I see the trade-off like this. The encoding view localizes context-sensitivity in a component (a gate, a decoder with switchable weights) and is then charged with presupposing it. The latent view distributes context-sensitivity into the dynamics and is then charged with leaving it unexplained: *why* does the flow reconfigure in the right way for the right context? As [5.2] argued, mode (ii) misrepresentation ("wrong subspace for the context") needs exactly that explanation. So my summary is that neither view yet explains context dependence. The latent view has a better *description* of it (one population, context-shaped dynamics, consistent with the data in [3]), and the encoding view has a clearer account of what would count as getting it wrong. A satisfying theory would need both: dynamics that select, and a standard of correctness for the selection, which is where the world-model idea of [7] comes in.


---

### [6] Representation and behavior

The authors of (Krakauer, Ghazanfar, Gomez-Marin, MacIver & Poeppel's 2017 Neuron perspective, "Neuroscience Needs Behavior: Correcting a Reductionist Bias.")  push back against a tacit reductionist program that has come to dominate neuroscience: the belief that if you get powerful enough tools (optogenetics, connectomics, genetic targeting, large-scale recording) and establish causal necessity/sufficiency relationships between circuits and behavior, understanding will follow. Their claim: causal-mechanistic explanation at the neural level is not sufficient to explain how the brain generates behavior. What's needed alongside it is careful theoretical and experimental decomposition of behavior itself. Their slogan for the division of labor: behavioral work provides understanding, neural interventions test causality, and behavioral work is epistemologically prior.

#### [6.1] The key problem: from correlation and causality to explanation

Why is causality intervention not enough? Well, two structural problems undercut the "just manipulate the circuit" view. First, degeneracy and multiple realizability: the same behavior can arise from different circuits, and the same circuit can produce different behaviors, so inspecting lower level properties alone can't fix the mapping to behavior. Second, we usually don't even know which level of organization is the relevant one for a given behavior. They lean on Marr's three levels (computational/"why," algorithmic/"what," implementation/"how") and his metaphor that studying neurons to understand perception is like studying feathers to understand flight: you can't infer the algorithm from the hardware nearly as well as you can from analyzing the problem being solved.


The key problem is that the mapping between neural activity and behavior is many-to-many, as the figure below summarizes, so no single causal manipulation can pin down which neural description is the explanatory one:

<div class="row mt-3">
    <div class="col-sm mt-3 mt-md-0 text-center">
        {% include figure.liquid loading="eager" path="assets/img/neural_representation/krakauer_2017_fig1.png" class="img-fluid rounded z-depth-1" zoomable=true
        width="90%" %}
    </div>
</div>
<div class="caption">
    Figure 1 from  (Krakauer, Ghazanfar, Gomez-Marin, MacIver & Poeppel's 2017 Neuron perspective) paper: Complex mapping relations between neural activities and behaviors
</div>

One interesting question they mentioned in the paper is that we are trying to understand from the implementation of processes (the processors, i.e., the neural systmes, hardware, or the "how") to infer the underlying processing principle (neural computation), which has been muddling and far from easy to solve. The feather analogy, which I quote fully in [6.2], makes the point: we could study feathers in complete detail (their structure, their material, how they bend) and still not understand flight, because flight is explained by aerodynamics, a theory of the problem the wing solves. The feathers are one way of implementing a solution, and studying them only makes sense once we know what the solution is.

Consequently, Krakauer et al. proposed to carefully include (apriori) behavior into the experimental framework. 

In front of an evolving trend of neural technologies (that enable neural population recordings, or perturbations methods such as optogenetics), large-scale neural data and the modeling methods that try to describe them may not ncessarily euqal a conceptual framework for explanation and interpretation. Here Krakauer proposes to go beyond correlation and causation, for a more pluralistic narrative of brain-behavior relationships. And this specifically requires more detailed and carefully planned exploration, stipulation, and control of behaivors in experiments. 

Conceptual machinery that (Krakauer, Ghazanfar, Gomez-Marin, MacIver & Poeppel's 2017 Neuron perspective) invoke: 1) A few recurring ideas: the _substitution bias_ (Kahneman): technique-driven neuroscience quietly swaps a hard question for an easier one. 2) Filler terms:  verbs like "mediates," "underlies," "encodes," "modulates" that dress up a bare correlation or causal claim as if it were an explanation. 3) The mereological fallacy which ascribes to individual neurons psychological properties that only belong to the whole organism, with the mirror-neuron "action understanding" literature as the example (neurons get credited with "understanding" though no behavioral test of understanding was run). 4) Finally emergence / downward causation, which points at components doing different things than the organized whole, so causal claims often only make sense across levels simultaneously (an anaology they draw is that ion channels don't beat, but heart cells do).


---

#### [6.2] The presciption and David Marr's 3 levels
The solution that (Krakauer, Ghazanfar, Gomez-Marin, MacIver & Poeppel's 2017 Neuron perspective) gave is what they call a more __pluralistic neuroscience__: multiple legitimate modes of explanation, not the assumption that implementation level description will "naively emerge" into algorithmic understanding. Well-designed, ethologically grounded behavioral experiments (they lean on Tinbergen here: behavior as an evolved entity, VR as a tool only usable once you understand the natural behavior) can stand alone and must generally come first, so that neural experiments are designed against real algorithmic hypotheses rather than fishing in high-dimensional data.


<div class="row mt-3">
    <div class="col-sm mt-3 mt-md-0 text-center">
        {% include figure.liquid loading="eager" path="assets/img/neural_representation/krakauer_2017_fig2.png" class="img-fluid rounded z-depth-1" zoomable=true
        width="90%" %}
    </div>
</div>
<div class="caption">
    Figure 2 from  (Krakauer, Ghazanfar, Gomez-Marin, MacIver & Poeppel's 2017 Neuron perspective) paper:
    David Marr's 3 levels of understanding of complex systems:
</div>

Explanation of Marr's 3-level analysis should be self-explanatory from the above figure. 

This 3 level analysis points at a sharp fact, which Krakauer et al. repetitively emphasize throughout: being able to describe or causally perturb sometihng does not amount to an explanation or understanding. As quoted from Marr (1982/2010 Vision): "...trying to understnad perception by understanding neurons is like trying to understand a bird's flight by studying only feathers. It just cannot be done". This is a very strong standpoint, and I do think there's much degree of freedom open to debate. For example, you could say that a proper analogy migt be the end effectors (muscles and glands, for example) instead of neurons themselves. However, this does not obfuscate the critical point that striving to understand the underlying principles/patterns (level 2, what/rules) from the implementation (level 3, how/physical) is much more difficult than from the fundamental computation perspective (level 1, why/problem). 

Consequently, the key issue is that from the implementation level how much of details should we neglect and collapse? This also relates to the perhaps broader question on what is life and mind. Carbon-based materials might not be the necessary condition, the same reasons that neurons as physiological functioning units might also not be necessarily required. You could say that the word implementation contains, on its own, many levels of conditions: materials, hierarchies, compositions, etc., some of which might be redundant for the specific conditions we are referring to. For example, Krakauer gave out the example of chess: "Understanding the game does not depend on knowing anything about the material out of which the board or chesss pieces are made". For the problem of neural computation that we care about, the materials does not matter for sure. However, this reinforces the idea that the word "implementation" smears over many different subcategories which are only collapsable under different given contexts. 

Associated with this is the mereological fallacy. Krakauer used the mirror neurons as an example: Mirror neurons are said to encode the "understanding" of others' actions, but "understanding" is a psychological property that can only sensibly be ascribed to the whole organism, not to a single neuron. Attributing a capacity of the whole to one of its parts is a category error (the mereological fallacy, from Bennett & Hacker). In the paper's own register, they wrote "neural circuits do not feel pain, whole organisms do." The same logic applies to neurons "understanding."

At the same time, we usually mistake an interpretation for a result. Again for the mirror neuron example, what was actually measured is that these neurons fire both when an animal performs a goal-directed action and when it observes the same action i.e., goal-linked firing. The leap to "therefore they implement action understanding" is an interpretation layered on top of the recording, with no independent behavioral test of understanding to license it. There's no behavioral decomposition specifying what "understanding an action" consists of and how you'd measure it separately from the neural correlate, so the explanatory word ("understanding") is doing work the evidence hasn't earned.

---

#### [6.3] Neural population dynamics or manifold: anything new? 

We might wonder: how would our brain utilize a manifold space? How would our brain employ fixed points? These are next-level questions, which could definitely be included as part of understanding. 

A subtle difference: modern neuroscience employs neural population recordings, which already extend beyong the single neuron narrative. How does this make a different, or not, for characterizing and then interpretating neural-behavior relationships? 

Krakauer thought there's no fundamental difference, but I want to discuss a little more here. Compared to the "feather" analogy, there're two aspects that neural population brings other than single neuron narrative: (a) grain of measurement (single neuron vs. population). (b) the kind of question asked (implementation vs. computation/algorithm, i.e. Marr's level 3 vs. levels 1–2). Krakauer's argument is mostly about (b), and the population dynamics/manifold revolution is mostly a fix for (a). That's why neural poulation is more of a partial resolution.

Where does population dynamics genuinely help? 1) Granularity match. Krakauer worries about a granularity mismatch: behavior and neural data described at incommensurable grains can't be aligned. A neural trajectory with a reach trajectory is a level-matched comparison in a way that a single tuning curve with a whole behavior never was. Population geometry buys us a description at the grain behavior actually lives at. 2) Another perhaps interesting point I find is __a candidate invariant across degeneracy__. Because of multiple realizability, single circuits might underdetermine the algorithm. Population geometry is attractive precisely as something that might be conserved across degenerate realizations, where the same low-D structure two different circuits converge on. That's the flavor of thing an algorithmic-level theory should capture. 3) Sometimes the dynamics/manifolds are the algorithm. One of the strongest case is to train an RNN on a task, reverse-engineer its attractor dynamics, e.g. line attractors for integration or curved manifolds for Bayesian estimation. Here the latent dynamics are a mechanistic-but-computational story, which genuinely climbs toward Marr's level 2.

One exampe of multiple realizability: in motor learning under perturbation, it was believed that cerebellar circuity implements error-based learning. However, it's now generally regarded that multiple learning algorithms operate together to fulfil such functions, for example an explicit, strategic component alongside an implicit, error-based one (Taylor, Krakauer & Ivry, 2014, "Explicit and implicit contributions to learning in a sensorimotor adaptation task", *Journal of Neuroscience*). 


But where it does not resolve it (and can re-create the feather)? Notice again that Marr's deeper claim is that you cannot infer the algorithm from the hardware, no matter how elegantly you coarse-grain the hardware. A latent manifold discovered purely bottom-up (e.g., record $$\rightarrow$$ PCA/jPCA $$\rightarrow$$ "look, rotational dynamics!") is still an implementation-level description, just prettier. "Why rotations?" is not answered by the geometry itself; it's answered by a computational argument (rotations are an efficient way to generate multiphasic muscle output), and that argument comes from the behavior/task, not from the manifold: 

* Strip the behavioral anchor and the beautiful latent space is a coarse-grained feather.

This is exactly the question we've targeted all way along:

> Is neural population geometry/dynamics genuinely a computational/algorithmic-level theory (Marr 1–2), or does it risk being sophisticated description of the implementation?

Consequently, the resolution isn't the population lens, but  what we pair it with. Krakauer would probably say that population geometry matters when it's driven by a behavioral/computational decomposition (the very pluralistic loop he advocates). The manifold earns algorithmic status when a task analysis tells us what problem the geometry solves. Discovered geometry-first, it's level-3 description dressed up; discovered behavior-/computation-first and then mapped to geometry, it's the algorithmic theory we're actually asking for. The population move fixes the grain, while only the behavioral anchor fixes the level. Put differently, going from feathers to "the shape of the whole wing in flight" is real progress, but it's still anatomy until we've worked out that flapping, not the wing's material, is what generates lift. The wingbeat is the computation and the manifold is a very good description of the wing. We should focus with equal amount of attention and rigor on the bridge across levels, not simply enhancing the resolution at a specific implementation level. 

This also relates to the ML black box conundrum for interpretability studies. It's not that we do not know each activation value, outputs from a specific layer, we know them. It's because we know all things everything all at once that we do not know how to interprete such massive amount of data. Similarly, figuring out all connectivity and synaptic inputs/outputs might not on its own point to a better understanding of brain-behavior relations.

Take flocking as an example. According to Krakauer, it could "only be understood at the algorithmic level, which in turn an only be determined by studying the emergent behavior itself". The algorithmic level refers to the 2nd level (what/rules) in Marr's 3-level analysis. Well, you might argue that this example exactly supports neural population view: we definitely cannot infer the flockign pattern from a single bird, but instead required to examine the entire population out of which the flocking patterns emerge. Where does the "behavior" enter or is needed?

Let's take a look at how bird flocking is studied: through high-resolution quantitative measurement of the collective behavior: The STARFLAG project (Cavagna, Giardina, Parisi and colleagues in Rome) reconstructed the 3D position and velocity of every individual bird in wild starling flocks of up to ~2,600–4,000 members, using synchronized stereo cameras plus computer-vision stereo-matching. That's the behavioral data, measured at fine granularity, in the animal's natural setting.

Statistical analysis were implemented to extract the interaction rule. From those 3D reconstructions they derived non-obvious, quantitative laws they could never read off one bird:
* Topological, not metric, interaction: each bird coordinates with a fixed number of nearest neighbors (~six to seven), regardless of how far away they are, and not with everyone inside some fixed radius (Ballerini et al., PNAS 2008).
* Scale-free correlations: velocity fluctuations are correlated across the entire flock no matter its size (Cavagna et al., PNAS 2010), and information (a turn) propagates across the flock with almost no damping (Attanasi et al., Nature Physics 2014)

One famous example is Reynold's boids model: a generative model + simulation, tested against the data, which posits three local rules: separation (avoid crowding), alignment (steer toward the average heading of local flockmates), cohesion (steer toward their average position). Then we simulate to check whether those rules reproduce the measured statistics (Reynolds 1987, "Flocks, herds and schools: a distributed behavioral model", *SIGGRAPH*). When the metric version failed to match real flocks, the data forced the rule to be revised to topological neighbors.

Consequently, "study the behavior itself" is measure the emergent phenomenon quantitatively at matched granularity, hypothesize a generative interaction rule, and validate it by simulation against that data. Observation is step 1; the understanding is the validated generative rule ("align to ~7 topological neighbors"). That rule is a Marr level-1/2 (computational/algorithmic) statement, and, as Krakauer stresses, dissecting one bird could never yield it.

However, there's a suble yet important difference: when we talk about brain to behavior, there's a cascade/hierarchy of transmission/transformation which eventually leads to end muscle movements, whereas the the birds themselves constitute the flocking patterns. A more comparable analogy is between bird flocking with neural population geometry/dynamics. Consequently, when we say we need behavior information of flocking, we are talking about the movements/velocities of each specific bird (that's their behavior), which correspondingly is just the collection of neural population activities.  

However, modern neural population latent/dynamics solved this issue? Do manifold/dynamics offer a new bridge from neurons to behavior? I think the answer is a yes. It's true that dimensionality reduction and dynamics model fitting are themselves intrinsic methods, but later comparisons analyses do reveal how their geometric/dynamic/topological features are correlated (causally) with behavior. 

Then why isn't "geometry correlated with behavior" enough for neuroscience? This is a real subtlety! Manifold studies do relate geometry to behavior, but Krakauer's objection turns on how. There's a distinction:

* 1] Behavior as a label/regressor: "this manifold axis correlates with reach direction / choice / head angle." Behavior is used to annotate and decode neural activity. This is still neural-activity-first, behavior-as-annotation.
* 2] Behavior as an independent computational theory: a decomposition of the task into its component processes/algorithm, derived by analyzing the behavior itself, into which the neural geometry then slots as the implementation.

Correlating geometry with a label is case 1] above. The flocking analogy makes the gap vivid: the raw 3D bird tracks correlated with flock turns ≈ neural geometry correlated with behavioral labels. Both are necessary data. But the understanding is the boids/topological-interaction model, the analog of which, in neuroscience, is the independently-derived computational algorithm, not "PC1 tracks head direction." Barack & Krakauer put the sharp version in their own review: behavior is "at best given backseat status," and "correlation does not imply computation" (Barack & Krakauer, 2021).

What Krakauer actually wants comes down to three things:

* 1) A behavior-first task decomposition, done independently of the neural data. His model case is his own bradykinesia work: the theory ("low vigor = a skewed effort/accuracy cost function") came from human psychophysics first, and then guided the mouse optogenetics (Krakauer et al., 2017). You derive the algorithm from the behavior, then ask whether the neural geometry implements it.
* 2) Ethologically rich, high-granularity behavior, not impoverished lab tasks (a reach direction, a binary choice) chosen for recording convenience. Strikingly, Perich agrees: he warns that "simple, low-dimensional tasks may enforce that neural manifolds appear to be similar owing to behavioral constraints, disguising subtle functional differences" (Perich et al., 2025). A binary-choice label is a thin behavioral theory.
* 3) Causal tests of the behaviorally-derived algorithm's implementation: interventions to test understanding, not substitute for it.

Actually a few years later, in another review, Krakauer advances the claim that the population/Hopfieldian level is the right level, while insisting it must be anchored to the ecological (computational) level, and openly conceding the gap is still open: "a new theory of computation via these neural objects is needed," and "simply describing these operations in terms of linear dynamical systems is insufficient to connect the behavior of these state spaces to their ecological function" (Barack & Krakauer, 2021). That's Krakauer saying: right level, but we still lack the algorithmic theory. Similarly, Perich et al. 2025 is also sympathetic and cites Krakauer 2017 and calls for ethologically rich behavior + causal manifold experiments, and concedes the field is still largely correlative/post-hoc: manifolds are estimated after the fact by fitting embeddings to trajectories (the "chicken-or-egg" problem), and it remains an open question whether the manifold has more explanatory power than its circuits (Perich et al., 2025). It even leans on Krakauer's own emergence analogy ("you wouldn't explain a movie by describing 100 frames").

Maybe the honest verdict could be given as the following: the recent work inherits Krakauer's open problem rather than refuting it. The best exemplars already meet his bar, e.g. Bayesian-timing manifolds (Sohn/Narain/Jazayeri) and context-dependent integration (Mante & Sussillo) have genuine computational theories that the geometry then implements. The bulk of "geometry correlates with variable X" work does not yet: stripping off these terms, we still lack an understanding of how different components come together to implement the neural computation; it's at the level Krakauer wants (population/algorithmic) but stops at description. In flocking terms: the field now has beautiful 3D tracks and is increasingly demanding the boids model, but often still ships the tracks and calls it the model.

I admit that it's still a little fuzzy at the neuron population level. It's a necessary condition for emergence (when we talk about a mechanism, it naturally integrates across many different subcomponents. As Krakauer summarized, "Ion channels do not beat, heart cells do. Neural circuits do not feel pain, whole organisms do"), but how behavior trickles in is still open to debate. 

---

#### [6.4] Causal perturbation

If description alone leaves us with "a coarse-grained feather", the obvious next move is to intervene. The cleanest intervention on a neural manifold that I know of is Sadtler et al. 2014 ("Neural constraints on learning", *Nature*), which I went through in detail in [Learning and Constraints]({% post_url 2025-08-25-Research(2)-constraint-learning %}). Let me recall the design, because it shows both what perturbation can do and where it stops.

Two rhesus monkeys controlled a computer cursor with a brain-computer interface driven by roughly 85 to 90 units recorded in primary motor cortex. Factor analysis on the population activity gave a 10-dimensional linear subspace, the "intrinsic manifold", capturing the dominant co-modulation patterns among the units. The intuitive decoder (a Kalman filter) read the cursor velocity from the 10 latent factors. Then, within a single session, the authors swapped the decoder for a perturbed one of two kinds. A *within-manifold* perturbation permuted the latent factors before the readout: the animal still had to produce activity inside the same 10-dimensional subspace, but with a new assignment of patterns to cursor directions. An *outside-manifold* perturbation permuted the neural units before factor analysis, so that the decoder now required co-modulation patterns that lie largely outside the intrinsic manifold. The two kinds were selected to impair the initial performance by similar amounts. The result: within the session, the monkeys largely recovered their performance under within-manifold perturbations and much less under outside-manifold perturbations, and washout after within-manifold blocks showed after-effects, a sign that something had been learned. The authors also checked several alternative explanations (for instance, that outside-manifold perturbations simply required larger changes in the units' preferred directions) and argued that they could not account for the difference.

Why do I find this the strongest single piece of evidence for taking population structure seriously? Because a BCI makes the downstream "consumer" explicit. In [1.2] the rigor of a structural account was located in the use/exploitation condition, and here the experimenter writes down the consumer: the decoder is a known linear map from activity to behavior. Changing the decoder changes which activity patterns are useful, and the animal's ability to adapt then reveals which patterns the population can produce. The manifold stops being a picture and becomes a predictor of what can be learned quickly, which is the sense of "causal" that matters here. (This is also what I meant in [1.1] by BCI providing a causal check of the "usefulness" condition.)

But notice what this kind of causation does and does not give us. It shows that the intrinsic manifold constrains short-term learning, and it is consistent with the hypothesis that the constraint comes from network connectivity. It does not tell us *why* the manifold has the shape it has, what computation the 10 dimensions serve, or whether the brain's own downstream circuits read the activity along these dimensions at all. The consumer in the experiment is artificial: we learn that the brain can learn to drive *a* decoder from within-manifold patterns, not that its natural consumers use those patterns as a representation. In Marr's terms the experiment is a sharp test at the implementation level of a constraint, and it is silent about the algorithm.

With perturbation techniques we could establish causal interventions, but this is still different from understanding how each specific component combines to perform the required neural computation. 

A very interesting example: Jonas and Kording 2017 findings. Jonas & Kording took a fully-understood chip (the 6502 running Donkey Kong / Space Invaders / Pitfall) and threw the full neuroscience toolkit at it: lesioning transistors, computing tuning curves, recording "local field potentials," running dimensionality reduction, and failed to recover the fetch-decode-execute architecture. Krakauer's diagnosis is that they had no behavioral-level hypothesis. The "behavior" they analyzed was even just 10 s of activity with no one playing, which is a stimulus-response fragment. And he adds that even a complete activity map of a full game, with better algorithms, would still yield nothing, "since again no behavioral-level hypothesis is being tested; there is no conceptual structure in place." You're staring at an infinite set of patterns with no principled way to know which ones matter.

The correct strategy Krakauer proposed, is the engineer who inverts the order. She does not start at the transistors. She starts by analyzing the behavior (the game-play) itself, and decomposes it into what the system must be computing and why:

* What does the machine actually do? It plays the game.
* She studies the game-play at a high level: sprite positions/shapes/colors over time, how the score updates, how outputs depend on joystick input.
* From that she builds a task analysis: a functional spectrum of the computations the chip must perform, for example track agent positions, detect collisions, update the score, render sprites, respond to input.
* Only then does she ask: how is the chip fulfilling these higher-order needs? Now transistor-probing is targeted and she knows which functions to hunt for ("where is collision detection implemented?"), so specific parts of the chip finally become interpretable.

The crucial point is what "behavior-guided" means here. It does not refer to __"record the chip's activity while it plays and correlate transistors with game state."__ It means analyze the behavior first to derive the functional/computational decomposition (Marr level 1), and use that to direct and interpret the circuit-level investigation. 

The behavior supplies the __hypotheses and the target functions__ that make the low-level probing productive. Strikingly, the engineer's first move (studying game-play) doesn't even require opening the chip: the behavior is analyzed as an external phenomenon to build the spec that is epistemologically prior.

This is exactly the behavioral theory vs. behavioral label distinction from [6.3]. Correlating transistor activity with game state is just treating behavior as a label (What the failed study amounts to). Deriving "the chip must detect collisions, update score, track sprites" from analyzing game-play is to treat behavior as a theory / task analysis (What the engineer does). 

By the way, it's the same shape as the flocking case: studying the game-play to derive the chip's computational demands amounts to studying the flock to derive "align to ~7 topological neighbors." In both, we extract the generative/functional decomposition of the behavior first, and that's what makes the substrate (transistors / neurons / one bird) interpretable. It's also Marr's top-down level 1 (what problem, why) then towards level 3 (how the hardware implements it), which Krakauer argues is the productive direction, versus trying to read the algorithm off the hardware.

<div class="row mt-3">
    <div class="col-sm mt-3 mt-md-0 text-center">
        {% include figure.liquid loading="eager" path="assets/img/neural_representation/krakauer_2017_fig3.png" class="img-fluid rounded z-depth-1" zoomable=true
        width="90%" %}
    </div>
</div>
<div class="caption">
    Figure 3 from  (Krakauer, Ghazanfar, Gomez-Marin, MacIver & Poeppel's 2017 Neuron perspective) paper:
    Why causal intervention is not equivalent to an understanding
</div>

Step 1 is the causal/interventionist fact (implementation level).

A simple example from Krakauer 2017 would be Bradykinesia, which is causally related to dopamine depletion in the substantia nigra and is partially and transiently reversed by increasing dopamine with medication. Notice that this is the necessity/sufficiency gold standard: deplete dopamine $$\rightarrow$$ slowness; restore it $$\rightarrow$$ improvement. But the key fact is that "nevertheless, work restricted to this level cannot explain why dopamine depletion causes a loss of vigor."

What does this mean? Knowing dopamine causes bradykinesia doesn't tell you what bradykinesia is. Is it an inability to move fast? A broken force generator? A motor-execution fault? The causal fact is silent on this.

Consequently, Step 2 is the behavioral understanding (computational level) from human psychophysics:

"…psychophysical studies in patients with Parkinson disease suggested that low vigor in these patients is caused by a loss of implicit motivation for moving fast because of a skewed cost function containing effort and accuracy terms (Mazzoni et al.)."

This is pure behavior where no cells are touched. Mazzoni/Krakauer showed Parkinson's patients can move fast when it's worth it; they're not unable. Consequently, the deficit is reconceived: the brain implicitly computes that fast movement "isn't worth the effort": a change in a vigor cost function, not a broken actuator. That's a Marr level-1/2 characterization of what the deficit actually is.

Finally, Step 3: the mechanistic follow-up (this is where cells get suppressed), guided by Step 2:

"These human psychophysical experiments then led to analogously designed experiments in mice that demonstrated that there are cells in the dorsal striatum whose activity correlates with movement vigor, and that suppression of these cells optogenetically reduces vigor (Panigrahi et al.)."

So how are dopamine and the psychophysics connected? They're different Marr levels of the same phenomenon, bridged by one concept: vigor.

* Dopamine depletion = the cause (level 3).
* "Vigor set by an effort/accuracy cost function" = what that cause actually alters, computationally (level 1–2), discovered from behavior.
* The full mechanistic chain the field ended up with: dopamine depletion → impaired striatal vigor representation → loss of vigor → bradykinesia.

The behavioral analysis is the connective tissue. It did two things a pure dopamine study could not:

* 1) It made the dopamine fact intelligible. Without "vigor", "dopamine $$\rightarrow$$ slowness" is a bare correlation, and we'd go looking for a "movement-speed knob." The behavioral work told us dopamine is really setting a cost–benefit computation and that's why depleting it slows movement.
* 2) It told the neuroscientists what to look for and how to design the experiment. The mouse optogenetics hunted for vigor cells because the human behavior had defined vigor as the right variable.

In summary, the interventionist gold standard (dopamine necessary and sufficient) delivered no understanding of bradykinesia; the behavioral/computational analysis supplied the explanatory concept, which then guided the causal circuit work. Behavior was epistemologically prior and methodologically generative.

Actually, it's the same shape as the two cases we already discussed:

* 1) Engineer/microprocessor: analyze game-play → derive the chip's functional demands → then probe transistors productively.
* 2) Flocking: measure the flock → derive "align to ~7 neighbors" → then the individual makes sense.
* 3) Bradykinesia: analyze patients' behavior → derive "vigor = cost function" → then the dopamine/striatal mechanism (and its optogenetic test) makes sense.

In each, behavior gives us the theory (what's being computed and why); the neural intervention then tests the implementation. The dopamine work isn't opposed to the psychophysics; it's the level-3 answer to the level-1 question the psychophysics posed.

Furthermore, this really echoes with the nullspace research. Kaufman, Churchland, Ryu & Shenoy (2014, "Cortical activity in the null space: permitting preparation without movement", *Nature Neuroscience*) started from a behavioral and computational puzzle rather than from the data: motor cortex is active while a monkey prepares a reach, yet the arm does not move, so how can preparatory activity avoid driving the muscles? Their answer was geometric. If muscle output is (approximately) a linear readout of cortical activity, then any activity in the null space of that readout is invisible to the muscles, and they found that preparatory activity is largely confined to "output-null" dimensions while movement-epoch activity also occupies "output-potent" ones. (Churchland & Shenoy, 2024, *Nature Reviews Neuroscience*, review how this idea has developed.) This is the pattern Krakauer asks for: the question ("how can one prepare without moving?") comes from the behavior, the geometric hypothesis (null space) comes from a computational argument, and only then is the population data checked against it. The geometry earns its explanatory status because we know what problem it solves.

Sadtler et al. 2014 sits next to it in an interesting way. Both studies treat the population as a space with privileged subspaces, and both show that the subspaces have consequences. But in the nullspace work, the privileged subspace is defined by a readout we hypothesize the body uses (muscles), whereas in Sadtler et al. it is defined by the covariance of the activity itself, and the readout is supplied by the experimenter. One tells us how a natural consumer might ignore some activity; the other tells us how hard it is for activity to leave its usual space when an artificial consumer asks it to. Neither alone says what the population *represents*, which is why I keep returning to the use condition from [1.2]. (The same null/potent logic reappears in the dynamical constraints of Oby et al. 2025, discussed at the end of [Learning and Constraints]({% post_url 2025-08-25-Research(2)-constraint-learning %}).)


---

#### [6.5] The "intrinsic" nature of neural patterns

Giusti's clique topology paper emphasizes the possibility of using clique topology to extract stable neural features intirnsically (irrespective of the stimuli/task structure), opposite view of Krakauer 2017 Perspective above. 

The Giusti's paper wonders that without knowing the neural coding properties (tuning curves and receptive field, etc. like the place field), would we still be able to extract neural patterns intrinsically. 

But first of all, let's think through this: how would knowing the coding properties help?

If we know the coding properties, we would know the map from stimulus to firing rate for each cell, and therefore we can read off each neuron's preferred stimulus value (its place field center, for example). This does two things:

1) It hands us the represented stimulus space and a coordinate for every neuron. Geometric organization is then not something we have to infer: we can just embed the N neurons as N points in some vector space and confirm directly that they live on some low-dimensional structure.

2) It gives us the falloff relationship explicitly. For example, we know that place cells "have correlations that decrease with distance between represented ... locations" and that this "is easy to see by correlating neural responses directly to the relevant stimuli" (Giusti). So with the labels in hand, detecting geometry reduces to a supervised check: correlate responses against the known stimulus and recover each tuning curve.

Without knowledge of coding properties we have only the correlation matrix, and there's no stimulus labels, no field centers, no idea which variable is even being represented. So a priori it's unclear if we can recover the geometry from correlations alone. Their claim (Giusti clique topology paper, restated in the Discussion, page 5) is that geometric organization "can be detected from pairwise correlations alone, without any a priori knowledge about the nature of receptive fields." Of course knowing the coding properties would let us assign each neuron a coordinate in the represented space and verify the manifold directly perhaps, but Giusti argues for doing it unlabeled, from the correlation ordering alone, and invariant to an unknown monotone nonlinear function.

An interesting finding from the Giusti's 2015 clique topology paper is that: 

The PF/scrambled-PF experiment establishes that place-field geometry is *sufficient* to reproduce the geometric Betti signature and that bare common global drive is not (scrambled fields push $$\bar{\beta}_2, \bar{\beta}_3$$ out of the geometric regime), and (within navigation tasks, relative to the global-drive-only null) that the spatial coherence of the fields is *necessary*; but this necessity is scoped not absolute, and both models are synthetic Poisson processes driven only by trajectory, so the intrinsic dynamics source is deleted by construction before the comparison begins. That deletion matters because navigation geometry is *over-determined*: the nonspatial results (wheel, REM) later prove intrinsic network geometry exists, and since the network doesn't stop being itself during navigation, both the static spatial map and the intrinsic dynamics are simultaneously present in real navigation spike trains. Consequently, the experiment cannot show the signature is *caused by* the map rather than the dynamics, and the honest claim is "place-field geometry suffices to reproduce, and dominates at fine timescales," not "navigation geometry reflects place-field geometry." 

More interestingly, the confound sharpens once we notice $$F_i(x)$$ is itself estimated from navigation data already containing intrinsic dynamics (theta/assembly sequences are spatially organized), so the field is partly the time-averaged spatial *footprint* of those dynamics; permuting it destroys all spatially coherent structure regardless of origin (the intrinsic spatial shadow, not the intrinsic dynamics which were never in the model). What genuinely dissociates the two sources is the fine-timescale result (Fig. S12–13): navigation geometry persists at fine $$\tau$$ while wheel/REM geometry deteriorates, because position changes slowly and spatial correlations survive short windows whereas the intrinsic component does not. Consequently, the spatial contribution is real and timescale robust, but at $$1$$ s both components are live and the origin claim stays underdetermined. 

Something to notice is that although Giusti paper demonstrated the intrinsicality of neural patterns of place cells, it depends on the timescale they pick. Finer timescales break the neural patterns which render it different from when actually during the task. 

---

#### [6.6] "Reflection" of task/stimuli structure? A three layer dissection

When would the neural activities reflect the task/stimuli structure? In what form? 

__Is it a faithful representation? Do we need to look at the high dimensionla neuron space? Is the so-called neural manifold the correct to think about? Is brain actually using that for doing computation?__ 

In Giusti's paper they claim that intrinc geometry patterns could be recovered from neural data alone using their clique topology method. 

There's actually 3 levels of "geometry" (I actually am very against using this word "geometry", the same as "manifold", as it provides no further clarity while specifying no further mathematical details): 1] task/stimuli structure; 2] neural state (high dimensions or latent space) patterns; 3] Correlation matrix structure (clique topology, SPD matrices). 

Let's start with level 3], perhaps the easiest one: 

What the clique topology method actually targets is most cleanlyt stated in the Supplementary Text (p. 16), where they frame the whole enterprise as two questions: 1) Is the matrix a monotonic transformation of a random or a geometric matrix? 2) Can we distinguish these without knowing a potential monotonic nonlinear function applied to it? Consequently, the output of clique topology is a _model classification_, not a __reconstruction__. It tells us which null our matrix's order complex statistically resembles. It does not hand us the represented "manifold", its coordinates, or even (reliably) its dimension. The authors are explicit that "the precise dimension is sensitive to noise and currently difficult to estimate" (p. 3), so what we get intrinsically from $$C_{ij}$$ is not the task geometry.

Notice that in the paper when Giusti mentioned geometric matrices, the authors are using that in a specific sense: that the order complex of $$C_{ij}$$ is statistically consistent with being a monotone transform of a negative Euclidean distance matrix of $$N$$ points sampled in some $$\mathbb{R}^d$$. That is a much weaker certificate than saying that hte neurons encodes the stimuli (like the 2D environment box). 

However, Giusti et.al. demonstrated that wheel running and REM sleep also show the geometric signature during REM sleep where there is no task/stimulus geometry at all. What clique topology detects cannot be the task geometry: the authors read this as a property of the intrinsic hippocampal circuit ("not merely a byproduct of spatially structured inputs"). The geometric signature and the task geometry coincide during tasks like navigation, but the method is certifying "Euclidean-like organization," not just the task.

To be fair, such method does capture task geometry in the place field example. During navigation, place fields tile a 2D box and correlation falls off with distance between field centers (Giusti's ref. 3), so $$C_{ij} \approx f(||c_i - c_j||)$$ with the $$c_i$$ being positions in the 2D box. The authors showed that the PF / scrambled-PF models isolate this: the spatial coherence of the fields is what produces the geometric signature, and destroying it kills $$\bar{\beta}_2$$, $$\bar{\beta}_3$$. Consequently, the source of the structure is (position-coding) task geometry. 

In summary, the geometry the neurons represent (during navigation) is the task geometry, but what $$C_{ij}$$ yields intrinsically is a dimension-agnostic statistical certificate of Euclidean consistency, distinguishable from both randomness and certain nongeometric structure, but not the task manifold itself.

Some other examples on how neural patterns reflect task geometry: For example, orientation-tuned neurons (Hubel DH, Wiesel TN (1959) Receptive fields of single neurones in the cat’s striate cortex. J Physiol 148:574–591.) and hippocampal place cells (O’Keefe J, Dostrovsky J (1971) The hippocampus as a spatial map. Brain Res 34(1):171–175.) demonstrate correlations which decrease as the corresponding represented variables increase (orientation angles or position locations). How to detect this? This loops back to [6.1], and a simple strategy is just to measure the correlation between neural activities and the corresponding task stimuli.

Let me be explicit and precise on the place cells example:

1. Place cells have spatially localized receptive fields. A place cell fires when the animal's position is inside its place field, i.e. its preferred region of the environment, so each neuron is effectively tagged with a location as its field center or simply a point in a let's say 2D box.

2. Correlation falls off monotonically with distance between field centers. Two cells whose fields are close together co-fire often (the animal passes through both nearly together); cells with distant fields rarely co-fire. In formula we could write $$C_{ij} \approx f(||c_i - c_j||)$$ with $$c_i$$ the field centers and $$f$$ monotone decreasing.

3. That is exactly the definition of a geometric matrix. Giusti's geometric matrix is $$C_{ij} = f(-||p_i - p_j||)$$: a monotone function of negative Euclidean distances among points in $$\mathbb{R}^d$$. And because clique topology is invariant under the monotone f, we don't even need to know $$f$$ because the ordering is what matters.

Notice that here there's no claim or employment of somatotopy (neurons close in anatomical distance share larger covariance). 

To be fair, the whole worry motivating the paper is whether we can detect geometric organization intrinsically, from correlations alone, without using the stimulus labels. Place cells during navigation are the one case where we already know the answer must be "yes, geometric," from decades of receptive-field work. So if the label-free method returned "random" or "nongeometric" here, the clique topology method would be broken. Getting the geometric signature confirms the tool detects what it's supposed to, on ground truth. They actually say as much in the setup: geometric structure "is expected due to the existence of spatially localized receptive fields... but has not previously been detected intrinsically using only the pattern of correlations" (p. 3, Giusti).


---

#### [6.7] Euclidean vs Non-euclidean geometry

Giusti's clique topology originally worked with the geometric matrices obtained from uniform sampling from a Euclidean unit ball. Howeve, notice that this method cannot distinguish Euclidean vs non-Euclidean method, because it only relies on the metric property (triangle inequality). 

To be precise, the triangle inequality is a metric axiom, not a Euclidean one. It holds in hyperbolic space, on any Riemannian manifold, in any metric space. So the mechanism in the paper,  near transitivity coupling the edge ordering, cliques filling holes, cycles dying young, fires for any metric geometry where correlation decreases with distance. Therefore the geometric-vs-random detection still works for hyperbolic or other non-Euclidean data. Clique topology would flag hyperbolic neural data as "geometric," not "random."

Of course there're many genuine metric geometries that aren't Euclidean: hyperbolic, spherical, geodesic distance on any Riemannian manifold. These still obey the triangle inequality (it's a theorem for geodesic distance, not a Euclidean special feature). So they don't give us a triangle-violating counterexample (there're two notions of metric coing into play at the same time and that's why it appears confusing).

What is Euclidean-specific is the reference distribution, not the tool. Giusti's "geometric" null is narrowly defined: $$N$$ points sampled uniformly from the unit cube $$[0,1]^d \subset R^d$$, $$C_{ij} = -||p_i-p_j||$$ with the Euclidean norm. The specific Betti curve shapes and the dimension stratification they report are properties of that sampling family. Hyperbolic space has exponential volume growth rather than polynomial, so uniform sampling there produces quantitatively different distance orderings and hence different Betti curves. So:

* Out of the box, Giusti cannot distinguish Euclidean from hyperbolic: both sit in the broad "geometric" bucket, well below random.
* To characterize which geometry, we would swap the forward model: sample from $$\mathbb{H}^d$$ (with a chosen curvature), push through the identical clique-topology and Betti-curve pipeline, and compare the data's Betti curves against a family of geometric nulls rather than the single Euclidean one.

That swap is exactly what the Sharpee lab's work does (clique topology plus a hyperbolic forward model, comparing Betti curves across candidate geometries): Zhou, Smith & Sharpee (2018, "Hyperbolic geometry of the olfactory space", *Science Advances*) for odor space, and Zhang et al. (2023, *Nature Neuroscience*) for hippocampal place-cell activity [citation needed: confirm which of these the author meant by "ZhouZhang (Sharpee) 2023"]. Giusti gives the invariant readout and the Euclidean anchor; the non-Euclidean question is answered by adding candidate-geometry forward models on top of the same persistent-homology substrate. 




---

### [7] The world model and generation

Sections [1] to [6] kept running into the same wall. A representation has to be about something, it has to be usable, it should be detachable from its stimulus, and our best population-level descriptions are still mostly read off the data with behavior as a label. There is one more idea that ties these requirements together, and in my opinion it is the one that gives "representation" its sharpest operational meaning: a representation is something a system can *generate from*. This section is about that idea, under its two current names, *world model* and *generative model*.

#### [7.1] What is a world model?

The idea is old. Kenneth Craik (1943, *The Nature of Explanation*) proposed that an organism carries a "small-scale model" of external reality and of its own possible actions, so that it can try out alternatives before acting. In motor control the same idea became the *forward model*: given the current state and a motor command, predict the sensory consequences (Wolpert, Ghahramani & Jordan, 1995, "An internal model for sensorimotor integration", *Science*). In machine learning, "world model" now usually means a learned latent dynamical system $$z_{t+1} = F(z_t, a_t)$$ together with a decoder $$x_t \approx G(z_t)$$, which an agent can roll forward in imagination to plan.

What all of these share is that the model can be *run*. That is the operational difference from the encoding picture of [2]. An encoder is a map from the world to internal states, $$x \mapsto z$$. A world model also contains the map back, $$z \mapsto x$$, and a rule for how $$z$$ evolves. In the language of generative modeling (see [The Flow of Time (7)]({% post_url 2026-03-10-TemMumble(7) %}) for the general framework), the encoder is the recognition model $$q(z \mid x)$$ and the world model is the generative model $$p(x \mid z)\,p(z)$$, possibly with dynamics on $$z$$. The Helmholtz machine of Dayan, Hinton, Neal & Zemel (1995, *Neural Computation*) made this pairing explicit as a model of perception, and predictive coding (Rao & Ballard, 1999, *Nature Neuroscience*) turned it into a proposal about cortical circuitry, in which higher areas send predictions down and lower areas send prediction errors up.

#### [7.2] Generation as a test of representation

Here is why I think generation matters for the debates earlier in this post. Go back to the four criteria from [1.4].

*Detachability* is almost the definition of a generative model. A state that can be produced without its stimulus and then used to produce stimulus-like activity is exactly what a sampler does when it draws $$z \sim p(z)$$ and decodes it. Planning, imagery and recall are all "run the model with the input unplugged".

*Normativity* gets a natural home. A generative model makes predictions, and predictions can be wrong. If the model generates $$\hat{x}$$ and the world delivers $$x$$, the mismatch is an error signal *inside the system's own terms*, not only in the eyes of an outside observer who knows the stimulus. This gives a candidate answer to the worry of [5.2] about where the standard of correctness lives: for a generative system, misrepresentation is a prediction that fails. (Whether this is a full answer is another matter. A model can be wrong in ways it never detects, and the standard of what counts as "the same" $$x$$ is still set by the task.)

*Use* becomes concrete. In [1.2] I argued that Shea puts all the rigor of a structural account into the exploitation condition, and that the "organismic use" of Burnston and Ryan, 2026 spends it. A world model gives a specific consumer: the planner, or the comparison between prediction and observation. If we can show that a structure is used to predict, we have shown that it is exploited, in Shea's sense, without appealing to a vague notion of whole-organism use.

*Combinability* fits too: generative models with latent variables can recombine factors to produce things never seen (a red square from "red" and "square"), which is one concrete reading of compositionality ([8.4]).

So my proposal for a working definition, at least for the purposes of this post, is: a neural structure is a representation of $$X$$ to the extent that the system can use it to *generate* predictions about $$X$$ that are checked against $$X$$, including when $$X$$ is absent. This is stronger than correlation and stronger than homomorphism, and it is testable.

#### [7.3] What would neural evidence look like?

The strongest kind of evidence is internally generated activity that has the structure of the task without the task being present. A few examples I am confident about:

* Hippocampal reactivation. Wilson & McNaughton (1994, "Reactivation of hippocampal ensemble memories during sleep", *Science*) found that place cells that fired together during exploration tended to fire together again during subsequent sleep. Later work on "replay" of place-cell sequences during rest and sleep extended this to whole trajectories, which reads naturally as the hippocampus running a spatial model offline.
* The grid-cell torus of Gardner et al. 2022 (*Nature*), already mentioned in [1.3], persisted across environments and during sleep. The geometry is present when nothing is being navigated, which is what we would expect if it belongs to a generator rather than to a stimulus-driven encoder.
* The intrinsic manifold of Sadtler et al. 2014 ([6.4]) can be read in the same way, as the support of what the motor cortex can generate: patterns inside it are easy to produce on demand, patterns outside are not.

Two warnings. First, "the activity looks like task activity" is still a correlation between internally generated activity and the task. To show *generation* in the strong sense, we would need the internally generated activity to be used: to affect later choices, to support planning, or to predict upcoming input. Second, the word "world model" is now in danger of going the way of "manifold" and "geometry" (see my complaint in [6.6]): a label that sounds rigorous while specifying nothing. When someone says a circuit "has a world model", the questions to ask are concrete. What does it predict? Over what horizon? Conditioned on which actions? And how do we know the prediction is consumed?

#### [7.4] Generation in neural population dynamics

The dynamical-systems view of motor cortex is, in this sense, already a generative view. In the framing of Shenoy, Sahani & Churchland (2013, "Cortical control of arm movements: a dynamical systems perspective", *Annual Review of Neuroscience*), the population state evolves as

$$
\dot{x} = f(x) + u(t),
$$

with preparatory activity setting the initial condition and the dynamics $$f$$ generating the time-varying output that drives the muscles. The rotational structure found by jPCA ([Rotational Dynamics in Neural Population]({% post_url 2025-08-16-Research(1)-jPCA %})) is one signature of such a generator. Under this view the question "what does a motor cortex neuron encode (direction? speed? force?)" is the wrong question, in the same way that asking which pixel of a diffusion model's noise "encodes" the cat is the wrong question. The neuron is a coordinate of a generator, and the content lives in the flow.

This is also where the encoding versus latent debate of [5] gets a concrete test. An encoding model predicts that activity is a function of the represented variables at each moment. A generative-dynamical model predicts that activity is a function of the *state* of a dynamical system, which carries history, and that the system should resist being driven along paths its flow does not support. The second prediction is exactly what Oby et al. 2025 tested by asking monkeys to reverse their neural trajectories, which they largely could not do ([Learning and Constraints]({% post_url 2025-08-25-Research(2)-constraint-learning %})). I read that result as support for the generator picture in motor cortex. It does not settle anything for areas whose job is less obviously to generate output, like inferotemporal cortex, where the case of [1.3] (an airplane representation that can occur without an airplane) is still waiting for its evidence.

---
### [8] Representation and transformation

To fully understand cognitive phenomena, representation is not enough: we also need to grasp how representations are transformed and how/at what level such transformations are implemented. 

Kriegeskorte & Diedrichsen (2019, "Peeling the onion of brain representations", *Annual Review of Neuroscience*) argue that what a brain region represents should be characterized by what downstream readouts could extract from it, which already ties representation to transformation.

To be very clear, here transformation means dyanmics, a change of neural states in the representational space (not through different layers, etc.). In this sense, this section is a natural continuation of the previous dynamics vs manifold section. However, now I want to focus more on the properties of transformation itself. 

Also to clarify, there might be different levels/aspects of transformation. We could talk about an __anatomic hierarchical transformation__: an operation localized at a node, with the result shipped along a connection to the next node, cast as information intake by neural transfer functions from neurons to neurons, implemented by particular synaptic operations, specific neurotransmitters, dendritic or axon hillock nonlinearities, and intracellular ion flows. Another __dynamical latent transformation__ is predicated of a space, not of a cell, and it is described in dynamical vocabulary: attractors, bifurcations, limit cycles, trajectories. The same population carries different content at different moments, and the computation is the evolution of the state. This notion of transformation echoes the previous dynamical systems view, and could be movement either within or between representation spaces. Both carry with them spatal and temporal aspects. 

Not so surprisingly, the above two kinds of transformations correspond to the Sherringtonian vs Hopfieldian views. 

#### [8.1] What is a transformation
Not necessarily a group-theoretic transformation. In the most general sense, a transformation is just a map $$T: X \to Y$$ between two state spaces, or from a space to itself. The dynamics of [7.4] give a family of such maps, $$\Phi_t: X \to X$$, sending the state at time $$0$$ to the state at time $$t$$. A readout $$W: \mathbb{R}^N \to \mathbb{R}^2$$, like the BCI decoders in [6.4], is a transformation between spaces. Neither needs any algebraic structure.

The transformations form a *group* when they can be composed, include the identity, and each one can be undone. The familiar linear examples are scaling, rotation and reflection. Rotations of the plane form $$SO(2)$$, and this is the group behind jPCA: a skew-symmetric matrix $$J$$ generates the rotations $$e^{tJ}$$ ([Rotational Dynamics in Neural Population]({% post_url 2025-08-16-Research(1)-jPCA %})). Scalings by positive numbers form a group, and a single reflection together with the identity forms the two-element group $$\mathbb{Z}/2$$. Transformations can also be nonlinear: invertible smooth maps of a manifold to itself form the diffeomorphism group, and the flow of a complete vector field is a one-parameter group of diffeomorphisms, $$\Phi_{t+s} = \Phi_t \circ \Phi_s$$ (see [Manifold and Riemannian Geometry (4)]({% post_url 2026-03-06-Manifold(4)-VectorFields %})). In every case, though, the price of admission is invertibility.

Many transformations that matter in neuroscience are not invertible. A readout from $$N$$ neurons to 2 cursor dimensions has an $$(N-2)$$-dimensional null space, and everything in that null space is lost. Saturating and rectifying nonlinearities merge distinct inputs. Forgetting and abstraction are, by design, many-to-one. Such maps still compose, but they form at most a *semigroup* or *monoid* (composition and identity, no inverses).

So what does the extra algebraic structure of a group bring us, when we have it? Four things, as far as I can see.

1. **Orbits and invariants.** A group acting on a space partitions it into orbits, the sets of states reachable from each other by group elements. Anything invariant under the group is a function on the orbits, so the group tells us exactly what information survives the transformations.
2. **Generators.** A continuous (Lie) group is determined near the identity by its infinitesimal generators, so a whole family of transformations can be summarized by a few matrices (see [Manifold and Riemannian Geometry (5)]({% post_url 2026-02-23-Manifold(5)-Lie %})). For jPCA, one skew-symmetric matrix generates every rotation in its plane.
3. **Representation theory.** The ways a group can act linearly on a vector space are classified. For $$SO(2)$$, every real representation splits into a trivial part and 2-dimensional planes in which the rotation by $$\theta$$ acts as rotation by $$n\theta$$ for some integer $$n$$. If a population responds *equivariantly* (see [8.2]) to a circular variable such as head direction, this classification restricts what the population activity can look like: it is built from planes rotating at integer multiples of the stimulus angle.
4. **Testable composition rules.** If a circuit implements the transformations "rotate by $$a$$" and "rotate by $$b$$", the group law predicts that their composition is "rotate by $$a+b$$". This is exactly what path integration does with heading: it composes many small rotations. A prediction of this kind can fail, which makes it useful.

The cost is the restriction to invertible transformations. My view is that we should use group structure where the task gives it to us (angles, positions, rotations of objects) and not force it elsewhere.

---
#### [8.2] Symmetry, invariance, and equivariance

In neuroscience, “transformation” and “symmetry” often get conceptually mixed together, but they're not the same.

For example, if $$f(Rx)=f(x)$$, then $$R$$ is a symmetry of $$f$$. A transformation is an operation; a symmetry is a transformation that leaves something unchanged. Let me make the vocabulary precise. Suppose a group $$G$$ acts on the stimulus space $$X$$ and on the neural space $$Y$$, and let $$f: X \to Y$$ be the map from stimuli to population responses.

* $$f$$ is **invariant** if $$f(g\cdot x) = f(x)$$ for all $$g$$: the response does not change when the stimulus is transformed.
* $$f$$ is **equivariant** if $$f(g\cdot x) = g\cdot f(x)$$: transforming the stimulus transforms the response in a corresponding way. Invariance is the special case in which $$G$$ acts trivially on $$Y$$.

A small example shows that "corresponding way" need not mean "the same way". Let $$SO(2)$$ act on $$\mathbb{R}^2 \cong \mathbb{C}$$ by rotation. Then $$f(z) = |z|$$ is invariant; $$f(z) = z$$ is equivariant with the same action; and $$f(z) = z^2$$, i.e. $$f(x_1, x_2) = (x_1^2 - x_2^2,\ 2x_1x_2)$$, is equivariant with the action "rotate by $$2\theta$$" on the output, since $$(e^{i\theta}z)^2 = e^{2i\theta}z^2$$. This is the integer $$n$$ of point 3 in [8.1].

This distinction becomes extremely important in visual invariance, object recognition, motor control, coordinate transformations, neural population geometry, and equivariant neural networks. Two concrete cases:

* *Convolutional networks* are (up to boundary effects and striding) equivariant to translation, because convolution commutes with shifting the image; pooling and the final classifier then aim at invariance. Cohen & Welling (2016, "Group equivariant convolutional networks", *ICML*) generalized this construction to other groups. The usual story of the ventral visual stream is similar: increasing invariance to position and size of objects along the hierarchy, with equivariant intermediate stages.
* *Head direction.* A head-direction system is equivariant in the sense above: turning the animal by $$\theta$$ moves the activity bump around a ring by a corresponding angle. Chaudhuri et al. (2019, "The intrinsic attractor manifold and population dynamics of a canonical cognitive circuit across waking and sleep", *Nature Neuroscience*) recovered such a ring from mouse head-direction cells, and in *Drosophila* the bump of activity in the ellipsoid body moves around a ring as the fly turns (Seelig & Jayaraman, 2015, *Nature*). Note that the readout "is the animal facing north?" is neither invariant nor equivariant; it is a non-invertible map that throws the symmetry away, which is often the point of a readout.

Does equivariance naturally, necessarily, or exclusively lead to group theory? *Naturally*, yes: if the transformations under consideration compose and can be undone, they form a group, and an equivariant map is then what algebraists call an intertwiner between two representations of that group, so the whole machinery of [8.1] applies. *Necessarily*, no: the condition $$f(g\cdot x) = g\cdot f(x)$$ only needs a set of transformations acting on both spaces compatibly with composition, which makes sense for semigroups and monoids too. Time only moves forward, so equivariance to time shifts in a causal system is a monoid statement, and blurring or coarse-graining an image is an operation without inverse that a system could still be equivariant to. *Exclusively*, no as well: the brain's symmetries are usually approximate and partial (we recognize rotated faces only up to a point), and an exact group is an idealization. I would use group theory as the clean limiting case and expect real neural systems to be approximately equivariant over a limited range.

---
#### [8.3] Computational equivalence

When do two systems compute "the same thing"? The question comes up constantly: comparing two animals, two brain areas, a brain area and a trained network, or the same area on two different days. And as with "homomorphism" in [1.1], the answer depends entirely on a choice we usually leave implicit: *which transformations are we willing to ignore?* Each answer defines a different equivalence relation (I wrote about equivalence relations in general in [Equivalence]({% post_url 2025-09-07-Equivalence %})), and each corresponds to a group or a class of maps, which is why this subsection belongs next to [8.1] and [8.2].

Let me go through the common choices from strict to loose.

1. **Same activity up to relabeling of neurons.** Two populations are equivalent if one is a permutation of the other. This is far too strict for comparing animals, since there is no correspondence between neurons across brains.
2. **Same geometry: equivalence up to rotations and translations.** If $$Y = XO + b$$ for an orthogonal $$O$$, all pairwise distances between conditions are preserved. Representational similarity analysis (Kriegeskorte, Mur & Bandettini, 2008, "Representational similarity analysis: connecting the branches of systems neuroscience", *Frontiers in Systems Neuroscience*) compares the matrices of pairwise dissimilarities, so it implicitly treats systems related by such isometries (and often by a global scaling) as the same. Williams, Kunz, Kornblith & Linderman (2021, "Generalized shape metrics on neural representations", *NeurIPS*) made the choice of group explicit and turned it into a family of proper distances between representations.
3. **Equivalence up to invertible linear maps.** If $$Y = XA$$ with $$A$$ invertible, distances can change, but linear decodability is preserved. Alignment by CCA, as in Gallego et al. (2020, *Nature Neuroscience*) for neural dynamics recorded across days, effectively works at this level.
4. **Equivalence of dynamics: conjugacy.** For dynamical systems, the natural notion is that a map $$h$$ carries trajectories to trajectories, $$h \circ \Phi_t = \Psi_t \circ h$$, where $$\Phi_t$$ and $$\Psi_t$$ are the two flows. If $$h$$ is linear we get linear conjugacy, if it is a diffeomorphism smooth conjugacy, if it is only a homeomorphism topological conjugacy. Topological conjugacy preserves the number and type of fixed points, limit cycles and how they connect, and forgets almost all metric information.
5. **Input–output equivalence.** Two systems are equivalent if they produce the same outputs for the same inputs, regardless of their internal states. This is Marr's computational level, and it says nothing at all about the inside.

A small example shows how much the choice matters. Take the rotation $$\dot{x} = Jx$$ with $$J = \begin{bmatrix}0 & -1\\ 1 & 0\end{bmatrix}$$ (circles traversed at unit speed), and a second system $$\dot{y} = Ay$$ with $$A = SJS^{-1}$$ and $$S = \mathrm{diag}(2, 1)$$, i.e. $$A = \begin{bmatrix}0 & -2\\ 1/2 & 0\end{bmatrix}$$. Since $$y = Sx$$ maps solutions to solutions, the trajectories of the second system are the ellipses $$y(t) = (2\cos t, \sin t)$$ (starting from $$y(0) = (2, 0)$$), traversed with the same period $$2\pi$$. At level 4 the two systems are identical: same frequency, same direction of rotation, a single neutrally stable center. At level 2 they differ: the distance between the states at $$t = 0$$ and $$t = \pi$$ is $$2$$ for the circle and $$4$$ for the ellipse, while the distance between the states at $$t = \pi/2$$ and $$t = 3\pi/2$$ is $$2$$ for both, so an RSA matrix built from these four "conditions" would call them different. Neither verdict is wrong. They answer different questions.

This is not only a philosopher's point. Maheswaranathan, Williams, Golub, Ganguli & Sussillo (2019, "Universality and individuality in neural dynamics across large populations of recurrent networks", *NeurIPS*) trained many recurrent networks with different architectures on the same tasks and found that their representational geometry could differ substantially while the topology of their fixed points and the dynamics around them were shared. In the terms above, the networks were inequivalent at level 2 and (approximately) equivalent at level 4. Ostrow et al. (2023, "Beyond geometry: comparing the temporal structure of computation in neural circuits with dynamical similarity analysis", *NeurIPS*) built a comparison method aimed directly at the dynamical level for exactly this reason.

My own conclusion is that "computational equivalence" should always come with its group named, just as "homomorphism" should come with its signature ([1.1]). And if the dynamical view of [7.4] is right, the default level for comparing neural populations should be something like level 4: two circuits compute the same thing if their flows are conjugate in the relevant region of state space, whatever their geometries look like. That also gives a precise reading of the "candidate invariant across degeneracy" I hoped for in [6.3]: degenerate implementations of one computation should be conjugate, not isometric.

---
#### [8.4] Compositionality
A group gives us compositionality by definition. Is all composable transformation from groups? No. Any two maps compose as long as the output space of one is the input space of the other, and composition is always associative. What groups add are an identity and inverses. A projection $$P$$ composes with itself ($$P\circ P = P$$) but has no inverse, so projections live in a monoid, not a group. In that sense composability is cheap and invertibility is what is special.

It is also worth separating two meanings of "compositionality" that often get mixed in neuroscience. The first is the one above: composing *transformations*, $$T_2 \circ T_1$$. The second is the compositionality of *representations* in the sense of Fodor & Pylyshyn (1988, "Connectionism and cognitive architecture: a critical analysis", *Cognition*): the content of a complex representation is determined by the contents of its parts and the way they are combined, which is the "combinability" criterion of [1.4]. The two meet when parts are combined by an operation that itself behaves well, for example when representations of task components add as vectors and the sum is usable for the combined task. Yang et al. (2019, "Task representations in neural networks trained to perform many cognitive tasks", *Nature Neuroscience*) trained recurrent networks on many cognitive tasks and reported compositional structure in how the networks represented tasks; this is the kind of result that would connect the two meanings.

Group theory deliberately restricts the possible transformations, and that restriction gives us structure. Here is what each item on my list would let us ask of a neural system:

* *Subgroups*: does the system respect a smaller symmetry in some contexts (for example only rotations, not reflections)?
* *Generators*: which few inputs produce all the transformations? For a head-direction ring, angular velocity input generates every rotation of the bump.
* *Symmetries, invariants and orbits*: what does a readout keep, and what does it discard?
* *Representations of the group*: which frequencies (the integers $$n$$ of [8.1]) appear in the population response?
* *Continuous transformations and their infinitesimal generators*: can the dynamics be written as $$\dot{x} = Ax$$ with $$A$$ in a known Lie algebra, as jPCA assumes for rotations?

Each of these is a precise question with a yes-or-no answer, which is more than "the representation has geometry" usually gives us.

---
#### [8.5] An integration of transformations
The interface problem: Sensory input enters and motor output exits through Sherringtonian style node and connection processes (sense organs, the final common path to the skeletomuscular system), while the middle is Hopfieldian. Since the two notions of transformation are not the same kind of operation, something has to translate between them, and Barack and Krakauer 2021 say plainly that "a theory of the interface between the two types of circuit is needed."

---

### [9] A broad roadmap

_Cognition_ is one type of _computation_, specifically a "restricted" class of _transformations_ of _representations_ (Barack and Krakauer 2021).

I like this sentence because each noun in it names one of the problems this post has circled around, and the order in which the problems have to be solved is not the order in which the sentence lists them. Let me lay out the order I currently believe in, with what each step needs and where I think we stand.

1. **Say what a representation is, before looking for one.** From [1]: a representation needs content (it is about something), normativity (it can be wrong), use (something exploits it), and, for cognition, detachability. Structure alone, whether called homomorphism, geometry or manifold, is not enough, and every claim of structure should come with its signature, its direction, and its tolerance. Status: conceptually clear, empirically mostly unchecked.
2. **Choose the level and the grain.** From [4] and [6]: the population (Hopfieldian) level is a good candidate for the first-level explainer, but the population lens only fixes the grain. What fixes the Marr level is a computational or behavioral theory of the task, derived independently of the neural data. Status: the grain has moved; the behavioral theories are mostly still missing.
3. **Find the structure, with tools whose assumptions we know.** Dimensionality reduction, latent dynamical models, and topological methods such as clique topology ([6.5] to [6.7], and the method itself in [Topological Neuroscience [1]]({% post_url 2026-07-01-clique-topology %})). Each tool certifies something specific: a subspace, a flow, a "geometric versus random" classification. None of them certifies a manifold in the mathematician's sense (see [Manifold and Riemannian Geometry (1)]({% post_url 2025-08-29-Manifold(1)-definition %})), and none of them certifies a representation.
4. **Test the structure causally, with a known consumer.** From [6.4]: BCI perturbations of the kind in Sadtler et al. 2014 and Oby et al. 2025 ([Learning and Constraints]({% post_url 2025-08-25-Research(2)-constraint-learning %})) turn a described structure into a prediction about what can be learned or produced. Status: strong evidence that population structure constrains behavior on short timescales; much less known about what natural downstream circuits read.
5. **Ask whether the structure generates.** From [7]: the sharpest test of representation is whether the system can run the structure offline, to predict, plan or imagine, and whether those predictions are used. The dynamical-systems view of motor cortex ([Rotational Dynamics in Neural Population]({% post_url 2025-08-16-Research(1)-jPCA %})) is the most developed example of a generative reading of population activity.
6. **Characterize the transformations, and name the group.** From [8]: once we have representations, cognition is in how they are transformed. Here the mathematical tools (groups, equivariance, conjugacy of flows) can finally do more than decorate. The open question I care most about is the interface of [8.5], how node-to-node transformations at the sensory and motor ends hand over to population-level dynamics in between.
7. **Close the loop with behavior.** Every step above can drift into describing the hardware more and more finely. The flocking, microprocessor and bradykinesia cases of [6.3] and [6.4] all say the same thing: the behavior supplies the questions that make the substrate interpretable.

Steps 1, 3 and 4 are where my own work currently sits, and they are the ones later posts in this series will make concrete. Steps 5 and 6 are where I think the mathematics of the other series on this blog (flows and transport in The Flow of Time, groups and symmetries in Manifold and Riemannian Geometry) could matter most for neuroscience, if it is used to make claims precise rather than to name them.


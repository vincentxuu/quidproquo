---
title: "Which Explainer-Frame Principles Hold Up When Someone Else Tests Them: Mayer's Multimedia Learning, the 15-Principle List, the Modality Replications, and Independent Meta-Analyses"
date: 2026-12-10
category: design
type: deep-dive
tags: [infographic, reading-guide, book, learning-science]
lang: en
series:
  name: "Infographic Design"
  order: 82
tldr: "Mayer builds the cognitive theory of multimedia learning on dual channels, limited capacity, and active processing, and turns three decades of his lab's experiments into 15 design principles; his own effect sizes run large, two 2011 replication attempts found no modality effect, and independent meta-analyses land smaller. For an explainer video, do the three things with steadier independent evidence first: put text next to the picture it describes, synchronize narration with visuals, and add cues; treat replacing on-screen text with narration as a conditional option."
description: "A reading guide to Richard E. Mayer's Multimedia Learning (third edition) based on Cambridge University Press's public preface and excerpt, Mayer's 2024 open-access review, independent meta-analyses by Noetel et al. (2021) and Cromley and Chen (2025), and abstracts of two 2011 modality replication failures. Covers the core claim, the 15 principles, the replication dispute, and comparisons with Paivio, Sweller, and Clark & Mayer."
---

> :globe: [中文版](/posts/design/2026-12-10-infographic-mayer-multimedia-learning)

The book is *Multimedia Learning* by Richard E. Mayer, a psychology professor at the University of California, Santa Barbara. Mayer spent decades studying how people learn from words and pictures, and here he gathers that work into the cognitive theory of multimedia learning (CTML) and 15 design principles. The first edition appeared in 2001, the second in 2009, and the [third edition](https://assets.cambridge.org/97813166/38088/frontmatter/9781316638088_frontmatter.pdf) from Cambridge University Press in 2021; according to the author's preface, it covers 201 experimental comparisons by him and his collaborators, mostly measuring whether learners can apply what they learned to new situations.

This guide has not read the whole book. It draws on four kinds of public material: the publisher's authorized preface, contents, and [first-chapter excerpt](https://assets.cambridge.org/97813166/38088/excerpt/9781316638088_excerpt.pdf) (about 2–3% of the book); Mayer's [2024 open-access review](https://link.springer.com/article/10.1007/s10648-023-09842-1); two independent meta-analyses read in full ([Noetel et al. 2021](https://osf.io/pynzr), an overview of reviews, and [Cromley and Chen 2025](https://par.nsf.gov/servlets/purl/10637927), a re-analysis of Mayer's own corpus); and the [abstract](https://repub.eur.nl/pub/74771) and [replication record](https://forrt.org/flora-replication-atlas/doi/10.1024/1010-0652/a000049/) of two 2011 papers that failed to replicate the modality principle (only abstracts and replication records were available). So the article covers the book's core claim, the discussion it sparked, and what later work revised, not chapter details; quotations from the book come from the public preface and excerpt.

For anyone designing explainer videos, slides, or instructional animation, the book is worth checking against a simple question: how should pictures and words be combined, and which rules come from one lab's repeated findings versus surviving replication elsewhere? Afterwards you will start with three things that have steadier independent support — putting text next to the picture it describes, making narration and visuals appear together, and using cues to show where the narration is pointing — and know why the familiar rule "replace on-screen text with narration" deserves a question mark. This site's guide to [how to design explainer video frames](/posts/design/2026-12-10-infographic-explainer-video-frames-en) covers four practical decisions; this post goes back to where those rules came from.

## What the book sets out to prove: words plus pictures help people understand more than words alone

The preface states the whole book's thesis in one sentence:

> People learn better from words and pictures than from words alone.

The public first-chapter excerpt is more direct: this is the "multimedia principle" and "the guiding thesis being tested in this book." Mayer rejects the quantitative rationale that pictures simply present the same material twice or that "one picture is worth a thousand words." His rationale is qualitative: words and pictures present different things, and understanding happens when learners connect the corresponding verbal and pictorial representations. The excerpt uses a car braking system: the words say "the piston moves forward in the master cylinder" while the animation shows the piston moving forward, and the learner builds a deeper representation by matching the two.

Three assumptions ground the claim, as summarized in Mayer's 2024 review: humans have separate but interacting channels for auditory/verbal and visual/pictorial information (dual channels); each channel can process only a few pieces of information at a time (limited capacity); and meaningful learning requires the learner to select relevant material, organize it into a coherent mental representation, and integrate it with prior knowledge (active processing). Mayer sorts the load during learning into three kinds: extraneous processing unrelated to the instructional goal, essential processing needed to represent the material in working memory, and generative processing aimed at making sense of it. The 15 principles fall into groups that address each: the first five reduce extraneous processing, the next four manage essential processing, and the last six foster generative processing. The table below lists the 15 principles and his lab's median effect sizes from the 2024 review.

| Principle | Plain-language description | Median effect size d (number of experiments) |
|---|---|---|
| 1. Coherence | Remove material unrelated to the learning goal | 0.86 (19) |
| 2. Signaling | Add cues that highlight key material and structure | 0.69 (16) |
| 3. Redundancy | Adding printed on-screen text to graphics and narration does not help when the lesson is fast-paced | 0.10 (12) |
| 4. Spatial contiguity | Put corresponding words and pictures close together | 0.82 (9) |
| 5. Temporal contiguity | Present corresponding narration and visuals at the same time | 1.31 (8) |
| 6. Segmenting | Break the lesson into segments the learner controls | 0.67 (7) |
| 7. Pretraining | Teach the names and characteristics of key concepts first | 0.78 (10) |
| 8. Modality | Graphics with narration beat graphics with on-screen text | 1.00 (19) |
| 9. Multimedia | Words plus pictures beat words alone | 1.35 (13) |
| 10. Personalization | Use conversational rather than formal wording | 1.00 (15) |
| 11. Voice | A friendly human voice beats a machine voice | 0.74 (7) |
| 12. Image | Adding the speaker's image on screen does not necessarily help | 0.20 (7) |
| 13. Embodiment | An on-screen instructor with more gesture and expression | 0.58 (17) |
| 14. Immersion | 3D immersive VR does not necessarily beat a 2D desktop | -0.10 (9) |
| 15. Generative activity | Guide learners to summarize, draw, or otherwise generate during learning | 0.71 (44) |

An effect size (d or g) is the difference between two group averages in standard deviations; by convention, 0.2 is small, 0.5 medium, and 0.8 large. Two things about the table matter: the numbers are medians from Mayer's own experiments with collaborators, not pooled estimates across all research; and even on his own numbers, the last few principles are small or near zero.

## What the author says: three decades from one lab

The preface traces the editions: the 2001 first edition reported 45 experimental comparisons, the 2009 second edition 93, and the 2021 third edition 201, all "carried out by my colleagues and me." Every study uses transfer tests as the main learning outcome — transfer tests pose problems in new situations to see whether students can apply the principle, not just recall terms. The third edition adds three principles (embodiment, immersion, generative activity) and recasts "individual differences" from a principle into a boundary condition: principles that work for beginners may not work for more experienced learners.

The preface also names its limits: most research still consists of "learning in short-term studies with immediate tests in laboratory environments involving college students," and the author calls for longer follow-ups, delayed tests, authentic teaching settings, and boundary conditions for each principle. Put that next to the growth figures and the book's evidence structure is clear: it is a long-running, internally consistent synthesis of one research group's experiments, not a pooled collection from independent teams. That makes it a strong source for the theory and for candidate principles, but not a final verdict on all the evidence.

## Independent meta-analyses: same direction, smaller size

When other teams pool studies across labs, the numbers get more conservative. Noetel et al. (2021) in *Review of Educational Research* gathered 29 systematic reviews covering 1,189 studies; they found 11 design principles with significant positive effects on learning, with an overall average effect size of g = 0.38. The larger benefits came from captions on second-language videos, temporal and spatial contiguity, and signaling. For modality, the independent meta-analysis they cite (Reinwein 2012) found g = 0.38, falling to g = 0.20 after statistically adjusting for publication bias. Noetel et al. also warn that the included reviews differed in analytic choices, so an overview of reviews inherits those inconsistencies.

Cromley and Chen (2025) took a different route: instead of reviewing reviews, they collected Mayer's peer-reviewed multimedia articles from 1990 through 2022 — 92 articles, 181 studies, 591 effects — and re-meta-analyzed them. The overall effect was g = 0.37, declining slightly with publication year, for a cumulative drop of about 0.33 over 33 years. Effects were larger when Mayer was first author. By principle, removing seductive details, modality, personalization, the multimedia principle, and sentence-level coherence had the largest significant effects; animation, games, and simulations were less consistent; virtual reality's average effect was small and not significant. The authors also checked publication bias: the funnel plot was asymmetric, but they judged a file-drawer problem unlikely for such a prolific author and noted that the most extreme positive effects came mostly from small-sample studies in the 1990s.

Put the two independent analyses beside Mayer's own medians and the reading is straightforward: same direction, discounted magnitude. Several principles in his 2024 review land between 0.7 and 1.35, while the independent overall averages are 0.37 to 0.38. That does not mean his experiments were wrong; it means effects from one lab, small samples, and lab settings tend to run larger than a cross-study average. The appendix compares the main numbers.

## Modality: two attempts to replicate it found no effect

The modality principle is the most frequently borrowed rule from the book for slides and videos: rather than putting words on screen, speak them in narration. Mayer's lab reports a median effect size of 1.00 across 19 experiments, under the condition that the lesson is fast-paced and system-controlled. The trouble is that the effect has not held up consistently when others rerun it. In 2011, the same issue of *Zeitschrift für Pädagogische Psychologie* carried two replication papers.

The first, by [Tabbers and van der Spoel](https://repub.eur.nl/pub/74771), is titled "a double replication failure." In Experiment 1, 60 participants watched a lightning-formation animation with either narrated text or on-screen text; half of the participants also did a counting task that taxes the phonological loop in working memory. If the two channels were separate, the counting task should have interfered more with the narration group. Instead it affected both groups equally, and there was no main effect of modality at all. Experiment 2 varied both text modality and animation speed to test whether the on-screen text group simply lacked time to connect text and animation; no differences appeared on any dependent measure. The authors conclude that the double failure, and the lack of support for the different-channels explanation, raise doubts about the principle's theoretical rationale and limit its practical use as a design rule.

The second, by [Lindow et al.](https://doi.org/10.1024/1010-0652/a000049), translated into German the materials Moreno and Mayer used in 1999 and reran the comparison. Experiment 1 presented text and pictures sequentially and found no modality effect; Experiment 2 presented them simultaneously and again found none. Their suggestion is blunt: the apparent robustness of the modality effect in the literature might be explained, at least in part, by publication bias. The FLoRA replication atlas records the Lindow et al. attempt.

So can you still use modality? The evidence conflicts, and picking one side would overstate it. Cromley and Chen (2025) still find modality among the larger effects inside Mayer's own corpus; Noetel et al.'s independent overview counts it as robust positive evidence, though the adjusted estimate drops from 0.38 to 0.20; and the two 2011 direct replications found nothing. The practical reading is to treat it as a conditional option: narration may help when the lesson is system-paced, fast, and aimed at novices; if viewers need captions, watch in silence, or must remember on-screen wording, there is no obligation to force it. The steadier move is to make two versions of one segment, ask a transfer question that requires reasoning on each, and not just ask which one viewers liked.

## Three names to compare: Paivio, Sweller, and Clark & Mayer

The book is often mentioned alongside three names, and each plays a different role.

**Paivio supplies the ancestor of "dual coding."** Mayer's 2024 review says explicitly that CTML builds on [Paivio's 1986 dual-coding theory](https://dictionary.apa.org/dual-coding-theory). Dual coding is about memory representation: verbal material and mental images can each be encoded, and concrete words such as "table" or "horse" are remembered better than abstract words such as "honesty" because they can be stored in two codes. Mayer borrows the idea that two kinds of representation can support each other, but CTML's two channels are auditory/verbal and visual/pictorial processing channels, and its experiments compare words plus pictures or narration plus animation. That is different from Paivio's evidence about the memory advantage of concrete words. So do not describe modality findings as "Paivio's dual-coding theory proves narration always beats on-screen text": his theory is an ancestor of the family, not the experimental evidence for that practical rule.

**Sweller supplies cognitive load theory; the two theories compete and borrow from each other.** The [2019 review by Sweller, van Merriënboer, and Paas](https://link.springer.com/article/10.1007/s10648-019-09465-5) says cognitive load theory began in the 1980s around a simple premise: working memory can process only a few novel elements at a time, so instruction should reduce extraneous load and manage the intrinsic load of the material itself. They also revised "germane load" in 2019: earlier treated as a separate load added to the total, it is now described as redistributing working memory resources from extraneous to learning-relevant processing. Mayer's 2024 review calls cognitive load theory one of the "competing theories" that influenced CTML. CTML's three demands (extraneous, essential, generative) map onto the same concern but stay focused on learning from words and pictures; cognitive load theory is a broader instructional design theory, not a list of 15 multimedia principles. Both accept limited working memory and both use modality — Sweller et al. (2019) still call Ginns's 2005 modality meta-analysis "still worth reading" — which shows that scholars sharing a theoretical base can still differ in how much confidence they place in replication failures. Noetel et al. (2021) conclude that the results support many tenets of both theories.

**Clark & Mayer is the practical e-learning translation.** Ruth Colvin Clark and Mayer's *[e-Learning and the Science of Instruction](https://www.wiley.com/en-us/e-learning-and-the-science-of-instruction-proven-guidelines-for-consumers-and-designers-of-multimedia-learning-5th-edition-p-9781394177370)* reached its fifth edition in 2023; the publisher describes it as evidence-based guidance for instructional designers, multimedia developers, and course buyers, with the new edition adding video instruction, digital games, and immersive VR. This guide has also not read Clark & Mayer's text; only the publisher's description and bibliographic record were checked. The division of labor is roughly this: *Multimedia Learning* lays out the theory, experiments, and 15 principles; Clark & Mayer turns the same principles into a practitioner's guide for online courses. For the experimental basis of a principle, go to Mayer; for how to apply it in a course frame, go to Clark & Mayer.

## Is the book still worth reading today? Do three things first, then consider the rest

Worth reading, with an adjusted reading style. Its value is threefold. First, Mayer gives the field a shared vocabulary — spatial contiguity, temporal contiguity, signaling, modality, redundancy, segmenting — that later discussions of explainer frames rarely avoid. Second, almost every rule comes with experiments a reader can trace. Third, the preface itself states where the effect sizes come from and what the limits are, so readers do not have to take the book on faith. What needs adjusting is treating the 15 principles as hypotheses to be discounted rather than equally solid rules. Start with the three with steadier independent support; treat the rest as bonus moves.

This also answers the question this series keeps asking: is a design rule backed by experiments, by consensus, or by one author's claim? Mayer's book is a clear case of "backed by experiments, with layers of strength." Spatial contiguity, temporal contiguity, and signaling have large medians in Mayer's lab and show up among the larger effects in Noetel et al.'s independent overview. Modality has experimental support but failed direct replication, making it a contested rule. Voice, embodiment, immersion, and image are mostly small or non-significant effects inside Mayer's lab that need more independent replication. Next time you see "research shows explainer videos should use narration and put only keywords on screen," ask which principle, whose experiments, whether an independent meta-analysis exists, and whether anyone failed to replicate it.

Three things you can do tonight:

1. **Put text next to the picture.** Pick one teaching frame and move every label next to the part or step it names; delete the legend in the corner. If a number sits in a separate list, place it directly beside the mark it describes.
2. **Synchronize narration and visuals.** Write out the script line by line and mark the second each line appears in the recording; show the corresponding element at that moment. When the narration says "the piston moves forward," show the piston moving forward then, rather than demonstrating the whole sequence a second early.
3. **Add cues.** Next to each keyword in the script, write the on-screen element it refers to; when the narration reaches the word, change that element's color, box it, or add an arrow, then return it to gray after. Keep one accent color per segment. Then find someone who has not seen it and ask a "why" or "what if" question that needs reasoning, not just whether it looked nice.

## Appendix: key numbers compared

| Item | Mayer's lab (2024 review medians) | Independent research |
|---|---|---|
| Multimedia design principles overall | Principle medians roughly 0.7–1.35 | 808 effect sizes from 11 reviews: g = 0.38 (Noetel et al. 2021); 591 effects from 92 Mayer articles: g = 0.37 (Cromley & Chen 2025) |
| Modality | d = 1.00 (19 experiments) | Reinwein 2012 meta-analysis: g = 0.38; g = 0.20 after adjusting for publication bias (k = 86; cited in Noetel et al.); Tabbers & van der Spoel 2011: two experiments found no effect (N = 60 and N = 70); Lindow et al. 2011: two experiments found no effect |
| Temporal / spatial contiguity | Temporal 1.31 (8 experiments); spatial 0.82 (9 experiments) | Contiguity overall g = 0.74 (k = 46; cited in Noetel et al. from Ginns 2006) |
| Signaling | 0.69 (16 experiments) | g = 0.43 (k = 209; cited in Noetel et al. from Schneider et al. 2018) |
| Segmenting | 0.67 (7 experiments) | Overall g = 0.34 (k = 123; cited in Noetel et al. from Rey et al. 2019); instructor-segmented g = 0.41, learner-segmented g = 0.20 |

## References

- [Cambridge University Press: Multimedia Learning, third edition, frontmatter and contents (PDF)](https://assets.cambridge.org/97813166/38088/frontmatter/9781316638088_frontmatter.pdf)
- [Cambridge University Press: Multimedia Learning, third edition, chapter 1 excerpt (PDF)](https://assets.cambridge.org/97813166/38088/excerpt/9781316638088_excerpt.pdf)
- [Mayer, R. E. (2024). The Past, Present, and Future of the Cognitive Theory of Multimedia Learning. Educational Psychology Review.](https://link.springer.com/article/10.1007/s10648-023-09842-1)
- [Noetel, M., et al. (2021). Multimedia Design for Learning: An Overview of Reviews with Meta-Meta-Analysis. Review of Educational Research.](https://doi.org/10.3102/00346543211052329) ([OSF preprint full text](https://osf.io/pynzr))
- [Cromley, J. G., & Chen, R. (2025). A meta-analysis of Richard Mayer's multimedia learning research. Educational Research Review.](https://doi.org/10.1016/j.edurev.2025.100730) ([NSF Public Access Repository author manuscript](https://par.nsf.gov/servlets/purl/10637927))
- [Tabbers, H. K., & van der Spoel, W. (2011). Where did the Modality Principle in Multimedia Learning Go? Zeitschrift für Pädagogische Psychologie, 25(4), 221–230.](https://doi.org/10.1024/1010-0652/a000047) ([Erasmus University repository abstract](https://repub.eur.nl/pub/74771))
- [Lindow, S., Fuchs, H. M., Fürstenberg, A., Kleber, J., Schweppe, J., & Rummer, R. (2011). On the Robustness of the Modality Effect: Attempting to Replicate a Basic Finding. Zeitschrift für Pädagogische Psychologie, 25(4), 231–243.](https://doi.org/10.1024/1010-0652/a000049)
- [FLoRA Replication Atlas: On the Robustness of the Modality Effect replication record](https://forrt.org/flora-replication-atlas/doi/10.1024/1010-0652/a000049/)
- [Sweller, J., van Merriënboer, J. J. G., & Paas, F. (2019). Cognitive Architecture and Instructional Design: 20 Years Later. Educational Psychology Review, 31, 261–292.](https://link.springer.com/article/10.1007/s10648-019-09465-5)
- [Wiley: e-Learning and the Science of Instruction, 5th Edition (Clark & Mayer)](https://www.wiley.com/en-us/e-learning-and-the-science-of-instruction-proven-guidelines-for-consumers-and-designers-of-multimedia-learning-5th-edition-p-9781394177370)
- [APA Dictionary of Psychology: dual coding theory](https://dictionary.apa.org/dual-coding-theory)

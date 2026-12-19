---
title: "Invisible craft: when accuracy beats impressiveness"
date: 2026-12-19
category: learning
type: deep-dive
tags: [taste, judgment, product-sense, ai]
lang: en
series:
  name: "Cultivating Taste"
  order: 8
tldr: "Kaye Mao's team spent months on an NLP summary model that was only 70-80% right; they dropped generation, pulled exact source text with links instead, and accuracy passed 95%. When accuracy misses the task threshold, cutting the impressive approach is itself craft."
description: "Enterprise design's invisible craft: an unused model, a shrunk animation, and the discipline of withholding—judged through craft, care, and coherence."
draft: false
---

> :globe: [中文版](/posts/learning/2026-12-19-invisible-craft)

Essay 1 listed craft (is it well made? do the details hold?) and care (did they care even where nobody looks?) separately. This essay joins them with one case: when accuracy is life-and-death, what does craft look like?

The object is Kaye Mao's account of enterprise design in Spectra. She has designed for ICU records and chip engineering—products users do not choose and errors cost dearly. Her proudest moments, she says, were not micro-interactions but "invisible decisions": a model not used, an animation shrunk, a structure nobody sees under the screen.[^1]

## My judgment: below the accuracy threshold, cutting the impressive approach is craft

The core case is clinical note summaries. The team spent months on an NLP model to auto-generate problem summaries, but it reached only 70-80% correctness—in a clinical setting, one in five summaries wrong, with no way for the reader to know which. The team stopped auto-generation, pulled exact text from the most recent physician-written note, and linked clinicians straight to the source; accuracy rose above 95%.[^1]

My judgment: that decision is craft, and a shape of care. Essay 1 quoted Jony Ive: a beautiful surface hiding chaos beneath would be rejected. Mao's version runs the other way—a surface that cannot be trusted makes precision underneath pointless, so the surface comes off and auditable source text remains.

Through three dimensions:

## Craft: accuracy before fluency

Craft is often read as "polish," but in this case the thing polished was accuracy, not animation. An NLP summary can sound completely plausible and be wrong—fluency impersonating correctness, the most common generative trap. The team's craft was refusing to let fluency pass: 70-80% is "good enough" in a consumer app and "unusable" in a medical record. Different thresholds, different definitions of craft.

PostHog's taste essay makes the interface-level version: janky software breeds suspicion; polished software earns the presumption that care lurks beneath. But the presumption holds only when care really is beneath.[^2] Mao's case is the harder version: without accuracy beneath, no surface smoothness survives.

## Care: the unseen parts get a higher standard

Care asks whether unseen places get attention. This case pushes further: even finished, useful-looking output that is not accurate enough gets discarded. Discarding months of work takes not only judgment but care reaching the consequence—someone will act on it.

It connects to essay 1's instinct: the half-second "hmm" is sometimes risk sensing, not aesthetics. Mao's cockpit analogy: consumer-car smoothness that delays a warning by half a second is not delight, it is risk; enterprise delight is bulk actions, information above the fold, keyboard shortcuts—time saved and errors avoided, not liveliness.[^1]

## Coherence: does the whole tell one story?

The last cell is coherence: remove any part—does the whole weaken? Here the removed part ("AI summary") made the whole stronger, not weaker, because the product's story changed from "AI generates for you" to "information you can audit and trust." A cut that strengthens the whole is positive evidence of coherence: that part never belonged in that form.

Scaled to AI collaboration: models propose, frame, and draft fast (essay 4), but "should this part exist in generated form at all?" is a human judgment. This team's answer: where stakes are high, tolerance low, and audit required, generation exits and source text enters.

## The principle

**Below the accuracy threshold, drop the impressive approach; invisible withholding is craft too.**

## Three months later, how will I revisit this?

On March 19, 2027, I will check whether I made any such cut: which feature or output was downgraded to source-direct form, and was the reason an accuracy threshold? If three months pass without cutting a single generative approach, the question is whether my threshold is set too low—or whether I never measured accuracy at all.

Conversely, if I over-conserved and pushed everything back to manual while output stalled, I will tier the threshold: low-stakes contexts allow 70-80%; high-stakes ones demand auditability.

## References

- [Kaye Mao — The Invisible Kind of Craft (Spectra)](https://spectra.substack.com/p/the-invisible-kind-of-craft)
- [PostHog — Good Taste Makes Great Products](https://posthog.com/newsletter/good-taste-great-products)
- [Essay 1: In the AI Era, Taste Is an Amplifier](/posts/learning/2026-08-20-taste-as-amplifier-en)
- [Previous essay: The model already answered. Are you still thinking?](/posts/learning/2026-12-19-detecting-cognitive-surrender-en)

[^1]: Mao reports the model's 70-80% accuracy, the source-text redesign passing 95%, and the cockpit analogy; figures are her project experience, not a controlled study—cited here for the decision, not as a general effect size.
[^2]: PostHog's janky/nice contrast is practitioner writing (with interface examples); borrowed here only for "presumed care must really be underneath."

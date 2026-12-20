---
title: "AI Engineer Interview Daily — 2026-12-21: ML Fundamentals"
date: 2026-12-21
category: daily
type: digest
tags: [ai-engineer-interview, daily, machine-learning]
lang: en
description: "Monday's topic is ML Fundamentals: starting from 'you multiply the batch size by 8, how do you change the learning rate?', practice explaining how mini-batch gradient variance shrinks with batch size, and what the linear scaling rule and warmup each fix."
tldr: "Growing the batch by B times only cuts the standard deviation of the gradient estimate to 1/√B, while compute grows B times. For SGD the common move is the linear scaling rule (learning rate times B) plus warmup; the rule was proposed for SGD, so retune when you use Adam."
series:
  name: "AI Engineer 面試日練"
  order: 124
---

> :globe: [中文版](/posts/daily/2026-12-21-ai-interview-daily)

## Today's topic

Monday is ML Fundamentals. Last Monday covered L2 regularization and AdamW. Today stays in optimization but changes the angle: batch size.

Natively's Gradient Descent question bank (updated December 12) lists "what happens when you multiply the batch size by eight" as a frequent follow-up. A PracHub MLE question asks more directly how batch size affects the variance of the gradient estimate. These usually come up in phone screens and test whether you can connect averaging to learning rate in one causal chain.

## Core concepts

### A mini-batch gradient is an average of per-example gradients

Write the mini-batch gradient as the mean of B per-example gradients. Its variance is the single-example variance divided by B, and its standard deviation divided by √B. This assumes independent samples. If many rows in a batch come from the same user, the samples are correlated and the noise drops less than √B.

### Diminishing returns: compute grows linearly, noise shrinks by a square root

Make the batch 4 times larger and you pay 4 times the compute for half the gradient noise. That is why batches cannot grow forever: past some point, the extra compute buys almost no better direction.

### The linear scaling rule

Goyal et al. (2017) proposed it: multiply the batch by k, multiply the learning rate by k. They report no accuracy loss on ImageNet up to a batch of 8192 images, and trained ResNet-50 in one hour on 256 GPUs. The intuition: each step is more accurate, so you can take a bigger one.

### Warmup handles early training

Right after a learning rate increase, the weights are still close to random and a large step can diverge. Warmup ramps the learning rate from a small value up to the target. Natively's loss-curve table also lists "lower the rate and add warmup" as the first fix for a loss that turns NaN early.

### Large batches may generalize worse

A common explanation is that small-batch gradient noise acts as implicit regularization, and with a fixed epoch budget a large batch also means fewer updates. The mitigation is the scaling rule plus warmup above. The "sharp versus flat minima" story has limits, so don't state it too confidently.

## Today's practice question

### Question

You raise the mini-batch from 256 to 2048. Training gets faster, but final validation performance drops. How do you diagnose and fix it?

**Source**: self-written (adapted from the batch-size follow-ups on PracHub and Natively)　**Difficulty**: medium　**Round**: phone screen

### How to break it down

1. **Clarify first**: SGD or Adam? Was the learning rate changed? Is the epoch count fixed? Is the training loss also worse, or only validation?
2. **Build a framework**: split it into an optimization problem (training loss can't keep up) and a generalization problem (same training loss, worse validation). The fixes differ.
3. **Go to the core**: with 8 times the batch and an unchanged learning rate, the effective step is relatively small, and with fixed epochs there are 8 times fewer updates. The model may simply be undertrained.
4. **Close**: give a concrete action, and say that the SGD rule can't be copied to Adam as is.

### Sample answer (how you could say it in the interview)

> **Check the symptom first.** I would compare training loss across the two runs. If the large-batch run also has higher training loss, it is an optimization problem, not a generalization one.
>
> **Then the mechanism.** An 8 times larger batch lowers gradient noise, but with fixed epochs there are 8 times fewer updates. If the learning rate stayed the same, the model takes fewer and smaller steps. With SGD I would apply the linear scaling rule, multiplying the learning rate by 8, and add warmup to avoid early divergence.
>
> **Finally the fix.** If it is Adam, that rule wasn't designed for it, so I would treat the learning rate as a hyperparameter to search again, using a short learning-rate range test. Only if training loss catches up and validation is still worse would I suspect generalization and consider more regularization or a smaller batch.

### Self-check

Use this table to see whether your answer missed a key point:

| Checklist item | Mentioned? |
|---------|---------|
| Separate optimization problems from generalization problems | |
| Gradient standard deviation falls with √B | |
| Fixed epochs mean fewer updates | |
| Linear scaling rule together with warmup | |
| The rule targets SGD; Adam needs retuning | |
| Bonus: correlated samples reduce noise less than √B | |

## Further reading

- [Gradient Descent Interview Questions — Natively](https://heynatively.com/interview-questions/gradient-descent) — hand-computed updates, batch-size follow-ups, a loss-curve diagnosis table.
- [How does the batch size affect the variance of the gradient estimate? — PracHub](https://prachub.com/interview-questions/how-does-the-batch-size-affect-the-variance-of-the-gradient-estimate) — the source of today's follow-up, with grading points and four follow-up questions.
- [Accurate, Large Minibatch SGD: Training ImageNet in 1 Hour — arXiv](https://arxiv.org/abs/1706.02677) — the original paper for the linear scaling rule and warmup.

## References

- [Gradient Descent Interview Questions — Natively](https://heynatively.com/interview-questions/gradient-descent) — backs the "batch times eight" follow-up, the linear scaling rule and the loss-curve fixes.
- [How does the batch size affect the variance of the gradient estimate? — PracHub](https://prachub.com/interview-questions/how-does-the-batch-size-affect-the-variance-of-the-gradient-estimate) — backs batch size versus gradient variance and the correlated-samples follow-up (the page lists grading points only; the 1/B derivation is added from standard statistics).
- [Accurate, Large Minibatch SGD: Training ImageNet in 1 Hour — Goyal et al.](https://arxiv.org/abs/1706.02677) — backs the linear scaling rule, batch 8192 and 256 GPUs in one hour (I read the arXiv abstract page, not the full text).

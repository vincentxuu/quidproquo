---
title: "AI Engineer Interview Drill — 2026-12-07: ML Fundamentals"
date: 2026-12-07
category: daily
type: digest
tags: [ai-engineer-interview, daily, machine-learning]
lang: en
description: "Monday's topic is ML Fundamentals: why classification uses cross-entropy instead of MSE, framed as a judgment about gradient behavior rather than a convention you memorized."
tldr: "With a sigmoid output, MSE gradients get scaled by p(1-p) and nearly vanish when the model is confidently wrong; cross-entropy's log cancels that factor so the gradient becomes p minus y. Be ready to show it with one numeric example."
series:
  name: "AI Engineer 面試日練"
  order: 110
---

> :globe: [中文版](/posts/daily/2026-12-07-ai-interview-daily)

## Today's topic

Monday is ML Fundamentals. Earlier Mondays covered bias-variance, evaluation metrics, data leakage and calibration; today goes one level lower, to loss functions. Candidate reports collected by a third-party interview guide describe DeepMind-style ML knowledge rounds as roughly an hour of oral questions on optimization, regularization, loss functions and transformers (candidate reports, not an official statement). "Why cross-entropy instead of MSE for classification?" is a classic follow-up there, and deriving the gradient yourself separates people who memorized it from people who understand it.

## Core concepts

### The loss value and the loss gradient are different things

The optimizer updates parameters with the gradient, not the loss value. So a loss function is good when its gradient is large exactly where the model most needs correcting. Say this first in an interview; it sets the criterion for everything after.

### Cross-entropy is negative log-likelihood

It measures how unlikely the observed label is under the model's predicted distribution: `-[y log p + (1-y) log(1-p)]` for binary, `-log p_c` for multiclass. The penalty grows sharply and has no upper bound: for a positive example, p=0.9 gives about 0.105, p=0.01 about 4.605, p=0.000001 about 13.816.

### Sigmoid plus MSE: the gradient vanishes when confidently wrong

With half squared error `1/2 (p-y)²` and a sigmoid, the gradient with respect to the logit is `(p-y)·p(1-p)`. The extra `p(1-p)` comes from the sigmoid derivative and goes to zero as p nears 0 or 1. For a fraud example with y=1 and p=0.01, the MSE gradient is about -0.0098 while the cross-entropy gradient is -0.99, roughly a hundred times larger. The more wrong and confident the model is, the weaker MSE's correction signal.

### With softmax or sigmoid, the cross-entropy gradient is "prediction minus target"

It simplifies to `p - y` (a probability vector minus a one-hot label for multiclass), with no saturation factor. Be precise: cross-entropy does not stop the sigmoid from saturating; the log cancels the sigmoid's derivative. Loss and output nonlinearity must be chosen as a pair.

### MSE is not "wrong", just a poor default for classification

MSE on probabilities is the Brier score, a valid proper scoring rule whose ideal minimum is the true probability. The accurate claim is that its optimization landscape is worse and its penalty for confident mistakes is bounded (at most 0.5 with the half convention), so training is usually slower and less stable.

## Today's practice question

### Question

Your binary classifier has a sigmoid output and a teammate trained it with MSE. Late in training the loss barely moves, yet the validation set still has many confidently wrong samples. Explain the likely cause and how you would fix it.

**Source**: self-written (adapted from common question types on datarekha, systemdesign.academy and similar banks)　**Difficulty**: intermediate　**Round**: phone screen

### How to break it down

1. **Clarify**: Is the output a sigmoid or raw probability? Are labels imbalanced? Are the logits of the wrong samples very large in magnitude while the loss stalls?
2. **Frame**: Separate loss value from gradient size, then split the gradient by the chain rule into probability error times sigmoid derivative.
3. **Go deep**: Use one number (p=0.01, y=1): MSE gradient about -0.0098 versus -0.99 for cross-entropy. Saturated samples are stuck. Add that cross-entropy is the Bernoulli maximum-likelihood objective.
4. **Close**: Give an actionable fix and note that implementations should use a logit-based loss to avoid numerical issues from taking a log after a sigmoid.

### Sample answer (what you could say)

> **Cause first**: I suspect gradient saturation from sigmoid plus MSE. The gradient with respect to the logit is `(p-y)·p(1-p)`, and the second factor goes to zero near 0 or 1. For a sample with y=1 and p=0.01 the probability error is -0.99, but after multiplying by p(1-p) the gradient is only about -0.0098. The optimizer gets almost no correction signal, so the loss looks stuck and the confidently wrong samples stay wrong.
>
> **Then the fix**: Switch to binary cross-entropy. Its gradient with respect to the logit simplifies to `p - y`, so the same sample gets -0.99 and is not squashed by the sigmoid derivative. In code I would use a logit-based version such as PyTorch's `BCEWithLogitsLoss`, which fuses the sigmoid and log to avoid blow-ups when p is tiny. If classes are imbalanced I would add pos_weight or resample.
>
> **Finally, verify**: I would check that the gradient norm on the wrong samples returns to a normal scale, and that validation recall and calibration improve. I would also be honest about the trade-off: if labels are very noisy, cross-entropy is more sensitive to mislabeled outliers, so label smoothing may help.

### Self-check

Use this table to see whether your answer covered the key points:

| Check | Mentioned? |
|---------|---------|
| Separated loss value from gradient; optimizer uses the gradient | |
| Wrote the sigmoid-plus-MSE gradient with the p(1-p) factor | |
| Compared gradients numerically (about -0.0098 vs -0.99) | |
| Explained the log cancels the saturation factor; gradient is p minus y | |
| Noted MSE is valid (Brier score), just worse to optimize | |
| Bonus: logit-based loss for numerical stability, plus label noise and label smoothing | |

## Further reading

- [Why use cross-entropy loss instead of MSE for classification? — datarekha](https://datarekha.com/interview/deep-learning/cross-entropy-vs-mse/) — Step-by-step derivation with the p=0.01 fraud sample; today's numbers were checked against it.
- [Cross-Entropy | AI Wiki](https://aiwiki.ai/wiki/cross-entropy) — One table comparing cross-entropy and MSE on gradients, convexity and outlier sensitivity.
- [Squared error vs. cross-entropy — CS7150 class demo](https://cs7150.github.io/classdemos/demos/objectives/output-loss.html) — Drag the logit to see both gradients, and how each loss maps to a Gaussian or Bernoulli likelihood.

## References

- [Why use cross-entropy loss instead of MSE for classification? — datarekha](https://datarekha.com/interview/deep-learning/cross-entropy-vs-mse/) — Source of the formulas and the p=0.01 numbers in the sigmoid-plus-MSE and cross-entropy sections, and of the loss values 0.105, 4.605 and 13.816.
- [Cross-Entropy | AI Wiki](https://aiwiki.ai/wiki/cross-entropy) — Supports the claim that cross-entropy avoids gradient vanishing under sigmoid and softmax outputs.
- [Squared error vs. cross-entropy — CS7150](https://cs7150.github.io/classdemos/demos/objectives/output-loss.html) — Supports the Gaussian versus Bernoulli negative log-likelihood framing.
- [Google DeepMind Machine Learning Engineer Interview Guide — datainterview.com](https://www.datainterview.com/blog/google-deepmind-machine-learning-engineer-interview) — Supports the candidate-reported ML knowledge round on optimization, regularization and loss functions (search snippet only; the page fetch was blocked by a Vercel checkpoint, so the full text was not read).

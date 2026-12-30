---
title: "AI Engineer Interview Daily — 2026-12-14: ML Fundamentals"
date: 2026-12-14
category: daily
type: digest
tags: [ai-engineer-interview, daily, machine-learning]
lang: en
description: "Monday's topic is ML Fundamentals: starting from 'I added weight decay to Adam and nothing changed', practice explaining why L2 regularization and weight decay are different things in adaptive optimizers, and what AdamW fixes."
tldr: "For SGD, L2 regularization and weight decay are equivalent. For Adam they are not: the L2 term gets divided by the second-moment estimate, so parameters with large gradient history barely decay. AdamW applies decay directly to the weights; in an interview, explain the difference and say you would retune the decay value after switching."
series:
  name: "AI Engineer 面試日練"
  order: 117
---

> :globe: [中文版](/posts/daily/2026-12-14-ai-interview-daily)

## Today's topic

Monday is ML Fundamentals. Earlier Mondays covered bias-variance, evaluation metrics, data leakage and probability calibration, and last Monday covered loss functions. Today moves to the training side: how regularization and the optimizer interact.

Recent question banks, such as the Overfitting and Gradient Descent pages Natively updated on December 12, treat "isn't weight decay just L2?" as a standard follow-up. It tests regularization and Adam at once, and shows whether you conflate the two. It tends to come up in phone-screen Q&A.

## Core concepts

### L1 gives zeros, L2 only shrinks

The L1 penalty has a constant slope however small a weight gets, so weak features are pushed all the way to zero, which makes L1 a feature selector too. The L2 slope shrinks with the weight, so weights get small but rarely reach zero. The Bayesian reading: L2 is a Gaussian prior, L1 is a Laplace prior.

### Standardize features before a penalty

The penalty acts on coefficient size, and coefficient size depends on units. The scikit-learn guide's example is travel time in hours next to distance in meters: unstandardized, Ridge shrinks the hours coefficient more even when both matter equally.

### Regularization trades a little bias for much less variance

Don't stop at "regularization prevents overfitting". The more precise claim is that it deliberately adds some bias to remove more variance. Pick the strength with cross-validation, not by feel.

### For SGD, L2 equals weight decay; for Adam it doesn't

With SGD the two match once rescaled by the learning rate. Adam divides the gradient by the square root of the second-moment estimate. If the L2 term sits inside the gradient, it is divided too: parameters with large gradient history get the weakest decay, the opposite of what you want.

### AdamW decouples the decay

AdamW shrinks the weights in a separate step outside the gradient update. Loshchilov and Hutter (first posted November 2017) report better generalization for Adam and a best decay value that depends less on the learning rate. PyTorch's AdamW defaults to a weight decay of 1e-2.

## Today's practice question

### Question

You raise `weight_decay` in Adam, but validation performance barely moves. What could explain it, and what would you do?

**Source**: self-written (adapted from the follow-up style in Natively's question bank)　**Difficulty**: intermediate　**Round**: phone screen

### How to break it down

1. **Clarify first**: Is it `Adam` or `AdamW`? Does the framework fold weight decay into the gradient (L2) or apply it to the weights directly? Are BatchNorm and bias parameters being decayed?
2. **Build a frame**: Confirm it is actually overfitting (look at the gap between training and validation curves) before discussing the mechanism. Don't start by tuning hyperparameters.
3. **Go to the core**: Once L2 is in the gradient, the second-moment division makes decay strength vary per parameter and entangles it with the learning rate.
4. **Close**: Give concrete actions, and admit the decay value must be searched again after switching optimizers.

### Sample answer (how you could say it in the interview)

> **Confirm the symptom**: I'd check the training and validation curves first. If validation loss isn't rising against training, weight decay may show no effect simply because there was no overfitting to fix.
>
> **Then the mechanism**: If it is overfitting, I'd suspect weight decay is being applied as an L2 term inside the gradient. Adam divides the gradient by the square root of the second moment, so parameters with large gradient history get almost no decay. Raising the coefficient only changes the behavior of a small subset of parameters.
>
> **Then the fix**: I'd switch to AdamW so decay acts on the weights directly, and search the decay value again, since the best value differs between the two. I'd exclude bias and normalization parameters from decay, and use early stopping as a backstop: monitor a validation metric, set a patience, and restore the best checkpoint.

### Self-check

Use this table to see whether your answer missed anything:

| Checkpoint | Mentioned? |
|---------|---------|
| Confirmed it is really overfitting before discussing regularization | |
| Said L2 and weight decay are equivalent only under SGD | |
| Explained Adam dividing the L2 gradient by the second moment | |
| Said the decay value must be retuned after moving to AdamW | |
| Noted bias and normalization parameters are usually not decayed | |
| Bonus: early stopping watches a validation metric and restores the best checkpoint | |

## Further reading

- [Overfitting & Regularization Interview Questions — Natively](https://heynatively.com/interview-questions/overfitting-and-regularization) — diagnosis, L1/L2, dropout, AdamW and double descent; today's follow-up comes from this page.
- [Gradient Descent Interview Questions — Natively](https://heynatively.com/interview-questions/gradient-descent) — hand-computed updates, momentum, Adam bias correction and AdamW, with a loss-curve symptom table.
- [Decoupled Weight Decay Regularization — arXiv](https://arxiv.org/abs/1711.05101) — the original AdamW paper.

## References

- [Overfitting & Regularization Interview Questions — Natively](https://heynatively.com/interview-questions/overfitting-and-regularization) — L1/L2 differences, feature standardization, the "is weight decay L2" follow-up, early stopping practice.
- [Gradient Descent Interview Questions — Natively](https://heynatively.com/interview-questions/gradient-descent) — Adam's moments, bias correction and the PyTorch AdamW default (weight decay 1e-2).
- [Decoupled Weight Decay Regularization — Loshchilov and Hutter](https://arxiv.org/abs/1711.05101) — L2 vs weight decay inequivalence under Adam and the AdamW design; the abstract confirms decoupling decay from the loss-gradient step, better Adam generalization, and a decay factor less tied to the learning rate (abstract page only, not the full paper).

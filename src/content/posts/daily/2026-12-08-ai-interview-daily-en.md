---
title: "AI Engineer Interview Drill — 2026-12-08: Deep Learning & NLP"
date: 2026-12-08
category: daily
type: digest
tags: [ai-engineer-interview, daily, deep-learning]
lang: en
description: "Tuesday's topic is Deep Learning & NLP: explain pre-norm versus post-norm as a question about how gradients travel along the residual path, then what RMSNorm drops."
tldr: "In post-norm the gradient on the residual path crosses a normalization at every layer and shrinks with depth, which is why it needs warmup; pre-norm moves the norm inside the branch so the skip path stays clean, but needs a final norm; RMSNorm only removes the mean subtraction."
series:
  name: "AI Engineer 面試日練"
  order: 111
---

> :globe: [中文版](/posts/daily/2026-12-08-ai-interview-daily)

## Today's Topic

Tuesday is Deep Learning & NLP. Earlier Tuesdays covered LoRA, attention derivations, RoPE, KV cache and MoE. Today is a design choice present in every transformer block yet often dismissed with "putting it in front is more stable": where the normalization goes, and why newer models often use RMSNorm instead of LayerNorm. Interviewers like this question because it tests both your grasp of gradients on the residual path and whether you can design a small experiment to back up your claim.

## Core Concepts

### Two placements: is the norm on the skip path?

Post-norm is `LN(x + sublayer(x))`, the layout of the original Transformer paper. Pre-norm is `x + sublayer(LN(x))`, with the norm inside the branch. The shapes match but training behavior differs, so don't say "it's just a reordering".

### Post-norm gradients cross a norm at every layer

In post-norm the output of each residual add is normalized immediately, so the gradient flowing backward passes through a norm at every layer. At depth the gradient reaching the lower layers shrinks, and training typically needs learning-rate warmup to survive. In pre-norm the skip path has no norm, so the gradient reaches the embedding directly and deep stacks need fewer warmup tricks.

### Pre-norm needs a final norm

The pre-norm residual stream is never normalized, so its scale is unbounded as layers add up. A final norm is needed before the output head. This is a common follow-up, and failing it usually signals a memorized conclusion.

### RMSNorm just does one step less

LayerNorm subtracts the mean and divides by the standard deviation; RMSNorm skips the mean and divides by the root mean square. One fewer operation, with stability in practice comparable to LayerNorm, which is why many newer LLMs use it. Don't say "RMSNorm needs the mean to be stable"; it drops the mean on purpose.

### Keep dropout off the skip path

Put dropout on the attention output and after the MLP's second linear layer, before the residual add. Putting it on the skip path breaks the additive identity, making deep gradients harder to carry.

## Today's Practice Question

### Question

The original Transformer put LayerNorm after the residual add; most recent models put it before the sublayer. Explain why that matters, how you would demonstrate it in one afternoon, and what RMSNorm changes.

**Source**: aiengineeringfromscratch.com question bank (adapted here)　**Difficulty**: Medium　**Round**: onsite

### Breaking It Down

1. **Clarify first**: How deep is the model? Is warmup in use? Do they want the why or an implementation?
2. **Build a frame**: Write both placements as formulas and mark whether the skip path contains a norm.
3. **Go to the core**: Going backward, post-norm crosses a norm at every layer while pre-norm's skip path does not; the cost is an uncontrolled residual-stream scale, hence the final norm.
4. **Close with evidence**: Stack 12 layers of each variant with identical initialization, run one backward pass, and print the gradient norm at the embedding.

### Sample Answer (how you might say it in the interview)

> **The difference first**: the original paper is post-norm, `LN(x + sublayer(x))`; most current models are pre-norm, `x + sublayer(LN(x))`. The difference is whether the skip path has a norm. In post-norm the backward gradient crosses a normalization at every layer, so at depth the lower layers get a smaller gradient and training usually needs warmup. In pre-norm the skip path is clean and the gradient reaches the embedding directly.
>
> **Cost and verification**: the pre-norm residual stream isn't normalized, so I'd add a final norm before the head. To verify, I'd build a small 12-layer model with a `pre_ln` flag, feed identical weights and inputs to both, run one backward pass, and compare the gradient norm at the embedding. I'd expect pre-norm to be larger, but I'd go by the measurement.
>
> **Then RMSNorm**: it skips the mean subtraction and divides by the RMS, one operation fewer, with comparable stability in practice. If someone wants to keep LayerNorm, I'd ask for a measured quality or stability difference on their own run.

### Self-Check

Use this table to see whether your answer covered the key points:

| Checklist item | Mentioned? |
|---------|---------|
| Both formulas, with the difference on the skip path | |
| Gradient crossing a norm every layer, and its link to warmup | |
| Why pre-norm needs a final norm | |
| Experiment: same init, gradient norm at the embedding | |
| RMSNorm drops the mean subtraction, nothing else | |
| Bonus: dropout stays off the skip path | |

## Further Reading

- [Why the norm moved in front of the sublayer](https://aiengineeringfromscratch.com/interviews/transformers/pre-norm-vs-post-norm) — the source question and follow-ups, with common wrong answers.
- [Deep Learning Interview Questions with Answers (TensorTonic)](https://www.tensortonic.com/guides/deep-learning-interview-questions) — common questions from backprop and normalization to RNNs, with short answers for spoken review.

## References

- [Why the norm moved in front of the sublayer](https://aiengineeringfromscratch.com/interviews/transformers/pre-norm-vs-post-norm) — formulas for both placements, the gradient argument, final norm, RMSNorm, dropout placement and the experiment.
- [Deep Learning Interview Questions with Answers](https://www.tensortonic.com/guides/deep-learning-interview-questions) — LayerNorm versus batch normalization, and transformer interviews starting from attention and layer normalization.

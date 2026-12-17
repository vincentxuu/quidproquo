---
title: "AI Engineer Interview Daily — 2026-12-18: Coding"
date: 2026-12-18
category: daily
type: digest
tags: [ai-engineer-interview, daily, coding]
lang: en
description: "Friday is Coding: implement top-k plus top-p sampling in NumPy, practicing a numerically stable softmax, argpartition for top-k, and the order and renormalization when two truncations stack."
tldr: "The trick in sampling questions is three details, not the API: subtract the max before softmax to avoid overflow, use argpartition for top-k instead of a full sort, and keep the token that just crosses the top-p threshold, then renormalize after truncating. These are where code looks reasonable but the distribution is wrong."
series:
  name: "AI Engineer 面試日練"
  order: 121
---

> :globe: [中文版](/posts/daily/2026-12-18-ai-interview-daily)

## Today's Topic

Friday is Coding. Today's problem is a regular in LLM-era ML coding rounds: write a top-k plus top-p sampling function in NumPy, with no framework.

A TensorTonic guide from 2026-12-10 lists the "looks right, is wrong" bugs common in ML roles: softmax without numerical stability, the wrong loss reduction, a causal mask off by one, and a KV cache written at the wrong position. Sampling hits the first category, and it fits in 20 minutes, which suits a phone screen.

## Core Concepts

### Numerically stable softmax: subtract the max first

With a logit of 1000, `exp(1000)` becomes `inf`. Softmax is unchanged when you subtract the same constant from every element, so subtract the maximum. The largest term becomes `exp(0)=1` and nothing overflows. Saying this unprompted usually earns more credit than writing it correctly.

### Top-k: use argpartition, not a full sort

To get the k largest, `np.argpartition` is O(n) while a full `argsort` is O(n log n). With a vocabulary of hundreds of thousands of tokens the gap matters. The k items it returns are unordered, so sort those k again before top-p.

### Top-p: keep the token that just crosses the threshold

Accumulate probabilities from largest to smallest and stop at the first point where the cumulative value reaches p. A common bug keeps one token too few: if the top token alone exceeds p, you end up with an empty set. Use `searchsorted` to find the first cumulative value ≥ p, then add one.

### Renormalize after truncating

Top-k and top-p only cut the tail, so the survivors sum to less than 1. Passing them to `rng.choice` raises an error or quietly skews the result. Divide by the sum after truncating.

## Today's Practice Question

### Question

Implement `sample_top_k_top_p(logits, k, p, temperature)`. Take 1-D logits, divide by temperature, keep the top k, apply top-p truncation within those, and return the sampled token index. Logits may include very large values (such as 1000) and very small ones (such as -1e9); k may exceed the vocabulary size.

**Source**: self-written (based on the ML coding bug categories in the TensorTonic guide)　**Difficulty**: Medium　**Round**: phone screen

### How to Break It Down

1. **Clarify**: apply k before p; what happens as temperature approaches 0; the range of the logits; whether the result must be reproducible (pass in a random generator).
2. **Frame**: divide by temperature, take top-k, stable softmax, truncate by cumulative probability, renormalize, sample. Six small steps; narrate each as you write.
3. **Core**: the key trade-off is how many tokens top-p keeps. `searchsorted(cum, p) + 1` guarantees at least one, and the token that crosses the threshold counts.
4. **Wrap up**: state the complexity (top-k is O(n); everything after touches only k items), then close with two tests: extreme logits produce no NaN, and sampling a fixed distribution tens of thousands of times matches the theoretical frequencies.

### Sample Answer (what you could say in the interview)

> **Order and stability first.** I divide the logits by temperature, then take the k largest with `argpartition` instead of sorting the whole vocabulary. I sort those k, subtract the max, then exponentiate and normalize, so a logit of 1000 cannot overflow.
>
> **Then top-p.** I take a cumulative sum of the sorted probabilities and use `searchsorted` to find the first position where it is at least p. Adding one gives the count to keep, so even if the top token already exceeds p, it stays. After truncating I divide by the sum again, otherwise the probabilities total less than 1.
>
> **Verification.** I would test two things: logits of `[1000, 999, 0, -1e9]` give no NaN, and probabilities `[0.5, 0.3, 0.15, 0.05]` with k=3, p=0.7 only ever return the first two tokens, at theoretical frequencies of 0.625 and 0.375, which 20,000 draws should approach.

### Reference Implementation

```python
import numpy as np

def sample_top_k_top_p(logits, k, p, temperature=1.0, rng=None):
    rng = rng or np.random.default_rng()
    z = np.asarray(logits, dtype=np.float64) / temperature
    k = min(k, z.size)
    idx = np.argpartition(z, -k)[-k:]
    idx = idx[np.argsort(-z[idx])]
    s = z[idx] - z[idx].max()
    probs = np.exp(s)
    probs /= probs.sum()
    cum = np.cumsum(probs)
    keep = int(np.searchsorted(cum, p, side="left")) + 1
    idx, probs = idx[:keep], probs[:keep]
    probs /= probs.sum()
    return int(rng.choice(idx, p=probs))
```

This implementation was run: extreme logits give no NaN; `[0.5, 0.3, 0.15, 0.05]` with k=3, p=0.7 over 20,000 draws gave 0.621 and 0.379 (theory 0.625 and 0.375); k=2, p=1.0 gave the same result.

### Self-Check

Use this table to see whether your answer missed anything:

| Check item | Mentioned? |
|---------|---------|
| Subtract the max before softmax to avoid exp overflow | |
| argpartition for top-k, not a full sort | |
| Top-p keeps at least one token, including the one that crosses the threshold | |
| Renormalize after truncating | |
| Edge cases: k larger than the vocabulary, tiny temperature | |
| Bonus: sample a fixed distribution tens of thousands of times and compare with theory | |

## Further Reading

- [AI-Assisted Coding Interviews — TensorTonic](https://www.tensortonic.com/guides/ai-assisted-coding-interview) — how AI-assisted coding rounds at Meta and others work, and the ML bug categories an assistant tends to miss
- [Top 20 Python ML Interview Questions — Aced](https://www.aced.io/blog/top-python-machine-learning-interview-questions) — common Python and NumPy ML interview questions, useful as a review list
- [Deep-ML Review (2026) — PracHub](https://prachub.com/resources/deep-ml-review-2026-is-it-the-leetcode-for-machine-learning) — a review of Deep-ML, a LeetCode-style practice site for ML

## References

- [AI-Assisted Coding Interviews: What They Test and How to Practice for ML Roles — TensorTonic](https://www.tensortonic.com/guides/ai-assisted-coding-interview) — for Today's Topic: Meta's 60-minute AI-assisted coding flow and the bug categories (softmax, loss reduction, causal mask, KV cache)
- [Implement Numerically Stable Softmax — TensorTonic](https://www.tensortonic.com/problems/softmax-function) — for the stable softmax concept; you can practice it directly
- [Top 20 Python ML Interview Questions and Answers (2026 Guide) — Aced](https://www.aced.io/blog/top-python-machine-learning-interview-questions) — for Further Reading: advice on implementing algorithms from scratch in NumPy

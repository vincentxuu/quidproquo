---
title: "AI Engineer Interview Daily — 2026-12-25: Coding"
date: 2026-12-25
category: daily
type: digest
tags: [ai-engineer-interview, daily, coding]
lang: en
description: "Friday topic Coding: write causal attention and a single-step KV-cache decode in NumPy, practicing a numerically stable softmax, mask ordering, narrating shapes, and verifying your own answer."
tldr: "An ML coding round tests whether you can turn known math into correct, vectorized code: subtract the max in softmax, fill the mask with negative infinity before the softmax, and say every array's shape as you type. Verify by checking that full attention matches the step-by-step KV-cache version."
series:
  name: "AI Engineer Interview Daily"
  order: 128
---

> :globe: [中文版](/posts/daily/2026-12-25-ai-interview-daily)

## Today's topic

Friday is Coding. An ML coding round usually runs 45 to 60 minutes and asks you to write a model, a layer or a metric from scratch in Python and NumPy. As TensorTonic's guide points out, this differs from LeetCode: the first sentence of the prompt already names the method, and the real grading is on shapes, numerical details, and whether you can explain the math while typing.

Today covers one of the most common Transformer questions: scaled dot-product attention with a causal mask, followed by a single-step decode with a KV cache. Hack2Hire's ML project bank lists the Transformer decoder block, KV cache and BPE tokenizer too, so this family is stable.

## Core concepts

### Numerically stable softmax

Subtract each row's maximum before exp. The result is unchanged, but exp can no longer overflow. Interviewers often ask "what if a logit is 1000?" Use `keepdims=True` so the division broadcasts per row.

### Three details of attention

Divide scores by √d, or softmax saturates at large dimensions. Fill future positions with negative infinity before the softmax; masking after it only zeroes the probabilities, so rows no longer sum to 1. Softmax runs over the key axis, the last one.

### Why memory grows with the square of the length

The score matrix is T × T. Say so directly, then add that long sequences use blockwise computation to avoid holding the whole matrix.

### One decode step with a KV cache

When generating token t, the K and V of past positions never change, so you store them and compute only the new token's q, k and v, then append the new k and v. Each step is one query against t keys, so the cost grows linearly with the current length. The cache needs no mask because it only holds the past.

### Narrate shapes as you go

Say it after each line: "q is T by d, k transposed is d by T, scores are T by T." TensorTonic's guide calls this one of the cheapest ways to look strong.

## Today's practice question

### Question

Implement single-head causal self-attention in NumPy, with q, k and v of shape (T, d). Then write a `decode_step` that handles one token at a time with a KV cache, and explain how you confirm the two versions agree.

**Source**: self-written (based on TensorTonic's ML coding questions and Hack2Hire's KV cache problem)　**Difficulty**: Medium　**Round**: onsite (coding)

### How to break it down

1. **Clarify first**: single head or multi-head? A batch dimension? Are loops allowed? Any padding? Pin down the scope before typing.
2. **Build a frame**: three small functions: stable softmax, full attention, decode step. Write softmax first; the other two reuse it.
3. **Go to the core**: two likely follow-ups. The mask goes before the softmax, and the decode step needs no mask because the cache only holds the past.
4. **Close**: finish with a test. Feed the same q, k, v step by step through decode step; the output should match each row of full attention.

### Sample answer (what you could say in the interview)

> **Softmax first.** I subtract the max, take exp, and use keepdims so the division broadcasts per row. A logit of 1000 won't overflow, and I'll try `[1000, 1001]` to show it.
>
> **Then full attention.** q is T by d, scores are q times k transposed divided by root d, so T by T. I use a lower-triangular matrix as the mask and fill future positions with negative infinity before the softmax, so every row still sums to 1, then multiply by v to get T by d. Memory is T squared, and for long sequences I'd mention blockwise computation.
>
> **Finally the decode step.** Given the new token's q, k, v and the existing cache, I append the new k and v, score q against the whole cache, softmax, and take the weighted sum of v. No mask is needed here. To verify, I compare the full version against the step-by-step version row by row; I ran it and they match.

```python
import numpy as np

def softmax(x, axis=-1):
    x = x - x.max(axis=axis, keepdims=True)
    e = np.exp(x)
    return e / e.sum(axis=axis, keepdims=True)

def causal_attention(q, k, v):
    T, d = q.shape
    s = q @ k.T / np.sqrt(d)
    s = np.where(np.tril(np.ones((T, T), bool)), s, -np.inf)
    return softmax(s) @ v

def decode_step(q_t, k_cache, v_cache, k_t, v_t):
    k_cache = np.concatenate([k_cache, k_t[None]], 0)
    v_cache = np.concatenate([v_cache, v_t[None]], 0)
    w = softmax(k_cache @ q_t / np.sqrt(q_t.shape[0]))
    return w @ v_cache, k_cache, v_cache
```

### Self-check list

Use this table to check whether your answer missed a key point:

| Item | Mentioned? |
|---------|---------|
| Softmax subtracts the max and uses keepdims | |
| Scores divided by √d | |
| Mask filled with negative infinity before softmax | |
| Narrated every array's shape | |
| Decode step needs no mask; cost grows linearly with length | |
| Bonus: verified full vs. step-by-step, and mentioned blockwise computation | |

## Further reading

- [ML Coding Interview Questions: 20 to Implement From Scratch (TensorTonic)](https://www.tensortonic.com/guides/ml-coding-interview-questions) — twenty from-scratch questions, each with what the interviewer checks.
- [ML Project Coding Interview Questions (Hack2Hire)](https://www.hack2hire.com/question-bank/questions/ml-project-coding) — small PyTorch project problems, including KV cache, BPE tokenizer and debugging.

## References

- [ML Coding Interview Questions: 20 to Implement From Scratch (TensorTonic)](https://www.tensortonic.com/guides/ml-coding-interview-questions) — the ML coding interview format, causal attention, softmax and KV cache checks, and the advice to narrate shapes.
- [ML Project Coding Interview Questions (Hack2Hire)](https://www.hack2hire.com/question-bank/questions/ml-project-coding) — ML coding interview problems: Transformer decoder block, KV cache and BPE tokenizer.

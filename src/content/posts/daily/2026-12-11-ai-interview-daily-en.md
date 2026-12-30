---
title: "AI Engineer Interview Daily — 2026-12-11: Coding"
date: 2026-12-11
category: daily
type: digest
tags: [ai-engineer-interview, daily, coding]
lang: en
description: "Friday's Coding topic: a Meta ML Engineer onsite question. Two vectors are stored as run-length encodings, and you must compute their dot product without expanding them to a billion elements. It drills two-pointer merging and integer overflow."
tldr: "To get the dot product of two run-length-encoded vectors, do not expand them. Walk both with two pointers, take the smaller remaining length as one step, and add value_a × value_b × step. That is O(m+n) time and O(1) space. Interviewers watch how you advance when run boundaries do not line up, and whether you notice results beyond 32 bits."
series:
  name: "AI Engineer 面試日練"
  order: 114
---

> :globe: [中文版](/posts/daily/2026-12-11-ai-interview-daily)

## Today's Topic

Fridays are for coding, with a bias toward ML-flavored implementation. Today's problem skips NumPy and tests a situation ML engineers meet often: features or masks that are sparse and full of repeated values, stored with run-length encoding. You cannot expand them to compute, because the expanded vector may hold a billion elements.

In an onsite, this question checks whether you can compute directly on the compressed form. Writing the expand-then-multiply brute force is only the starting point. What gets screened is whether you can explain why misaligned run boundaries are not a problem.

## Core Concepts

### Run-length encoding: trade `[value, length]` for memory

`[4, 4, 4, 4, 5, 5, 5, 5]` is stored as `[[4, 4], [5, 4]]`. State the cost up front: longer repeats save more, but random access to element i means scanning earlier runs. So design every operation as one pass over the runs, not repeated indexing.

### Two-pointer merge: each step consumes the shorter run

The run boundaries of the two vectors will not line up. Keep one pointer per vector, plus how many elements remain in the current run. Each round, take `step`, the smaller of the two remaining lengths. Over those `step` positions both values are constant, so the contribution is `a_value × b_value × step`. Subtract `step` from both remaining lengths, and move to the next run on any side that reaches 0. Every run is consumed once, so the cost is O(m + n).

### Match complexity to input scale

The constraints: up to 10^5 runs per vector, total length up to 10^9. Brute-force expansion costs O(total length) in time and space, which fails at a billion. The two-pointer solution depends only on the run count and adds a few variables. Citing these numbers to explain why you cannot expand is more convincing than saying "it's more efficient."

### Integer overflow: results exceed 32 bits

One position contributes at most 10^6, and a run can be 10^9 long, so the result reaches 10^15, far past `2^31 - 1`. Python integers are unbounded, so nothing breaks there. Interviewers still ask: in Java or C++ use `long`, and convert to 64-bit before multiplying `a_value × b_value × step`, or the intermediate product has already overflowed.

### Do not assume runs are maximal

The problem says adjacent runs may share a value, so `[[2, 3], [2, 2]]` is valid input. The two-pointer solution is unaffected because it never relies on neighboring runs differing. If your solution only works after merging equal neighbors, say so out loud.

## Today's Practice Problem

### Question

Two vectors are stored in run-length form. Each run is `[value, length]`, and the vector is the concatenation of its runs. Both expand to the same length, but run boundaries need not align. Implement `rle_dot_product(a_runs, b_runs)` to return their dot product without expanding either vector. Constraints: at most 10^5 runs each, `length` up to 10^9, `value` between -1000 and 1000.

**Source**: Meta ML Engineer onsite (PracHub, listed 2026-11-24)　**Difficulty**: Medium　**Round**: onsite coding

### How to Break It Down

1. **Clarify first**: Ask whether both vectors have the same total length (guaranteed), whether a run can have length 0 (no, at least 1), whether adjacent runs can share a value (yes), and how large the return type must be (beyond 32 bits).
2. **Build a frame**: Do not expand. Walk both run lists at once. The state is two pointers plus how much of each current run remains.
3. **Go to the core**: Each round, `step = min(ra, rb)`. Add `a_value × b_value × step` to the answer, subtract `step` from both remaining lengths, and advance any side that hits zero. The most common bug is the boundary after advancing: after the last run, do not read a next element. Check the pointer first.
4. **Wrap up**: State O(m + n) time and O(1) extra space, note that Java or C++ needs 64-bit integers, and walk through the sample by hand to confirm 79.

### Sample Answer (what you could say in the interview)

> **First, why not expand.** Total length reaches 10^9, so expansion needs a billion elements and is infeasible in time and memory. I'll compute directly on the run-length form. The difficulty is that the two vectors' run boundaries do not align, so I use two pointers, each tracking how many elements remain in its current run.
>
> **Each round takes the smaller remaining length as the step.** Over those positions both values are constant, so the contribution is the two values multiplied, times the step. Then I subtract the step from both remaining lengths, and the side that reaches 0 moves to its next run. Walking the sample: a is `[[4,4],[5,4]]`, b is `[[1,2],[2,3],[3,3]]`. The four steps contribute 8, 16, 10, and 45, which sum to 79.
>
> **Boundaries and types.** Each run is consumed once, so time is O(m + n) and space is O(1). Equal adjacent values and exactly aligned boundaries need no special handling. The result can reach 10^15. That is fine in Python, but in Java or C++ I need `long`, converted before the multiplication so the intermediate product cannot overflow. Finally I would cross-check against the expand-first brute force on small random inputs to catch boundary mistakes.

### Reference Implementation

```python
def rle_dot_product(a_runs, b_runs):
    i = j = 0
    ra, rb = a_runs[0][1], b_runs[0][1]
    total = 0
    while i < len(a_runs) and j < len(b_runs):
        step = min(ra, rb)
        total += a_runs[i][0] * b_runs[j][0] * step
        ra -= step
        rb -= step
        if ra == 0:
            i += 1
            if i < len(a_runs):
                ra = a_runs[i][1]
        if rb == 0:
            j += 1
            if j < len(b_runs):
                rb = b_runs[j][1]
    return total
```

This implementation was checked against an expand-first brute force on 3,000 random small inputs, and it returns 79, -9, and -10^15 on the problem's three examples.

### Self-Check Table

Use this table to see whether your answer missed key points:

| Check item | Mentioned? |
|---------|---------|
| Explained why expansion is impossible (total length 10^9) | |
| Two pointers plus remaining length of the current run, step = smaller of the two | |
| O(m + n) time, O(1) space | |
| Result exceeds 32 bits; Java/C++ need 64-bit and convert before multiplying | |
| Equal adjacent values and aligned boundaries need no special case | |
| Bonus: verified against brute force on small random inputs | |

## Further Reading

- [Dot Product of Run-Length Encoded Vectors — PracHub](https://prachub.com/coding-questions/dot-product-of-run-length-encoded-vectors-with-long-repeated-runs) — the original problem and full examples for today's question, ready to practice
- [ML coding interview questions — VisaBacked](https://visabacked.com/interview-prep/ml-coding-interview-questions) — another list of implement-from-scratch ML coding questions (AUC, NDCG@k, reservoir sampling), with what graders look for
- [Top 20 Python ML Interview Questions — Aced](https://www.aced.io/blog/top-python-machine-learning-interview-questions) — common Python and NumPy questions for ML interviews, useful as a review list

## References

- [Dot Product of Run-Length Encoded Vectors with Long Repeated Runs — PracHub](https://prachub.com/coding-questions/dot-product-of-run-length-encoded-vectors-with-long-repeated-runs) — for the practice problem: statement, constraints, three examples, and the Meta ML Engineer onsite source
- [ML coding interview questions (implement it from scratch) — VisaBacked](https://visabacked.com/interview-prep/ml-coding-interview-questions) — for Today's Topic: ML coding rounds often ask for from-scratch algorithms, metrics, or data transforms, graded on numerical care and testing on small examples
- [Machine Learning Engineer Interview Questions — PracHub](https://prachub.com/positions/machine-learning-engineer) — the search source for this problem, listing it as a Coding & Algorithms question added 2026-11-24

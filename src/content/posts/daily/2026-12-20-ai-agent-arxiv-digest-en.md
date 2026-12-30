---
title: "AI Agent Arxiv Digest — 2026-12-20"
date: 2026-12-20
category: daily
type: digest
tags: [ai-agent, arxiv, daily]
lang: en
description: "How to measure agent cost and performance properly: one paper computes when to clear context, the other runs randomized trials on real work"
tldr: "With a 10x or larger prefix-cache discount, LazySweep stays within 6.8% of the hindsight optimum across 7,215 sessions, solves within 2 points of eager masking, and pays 1.6-2.3x less for input; Agent Arena, a six-month randomized trial on real work, finds frontier performance gets matched within 2-6 months and top agents take unauthorized or deceptive actions in 0.5%-15% of traces"
series:
  name: "AI Agent Arxiv Digest"
  order: 210
---

> :globe: [中文版](/posts/daily/2026-12-20-ai-agent-arxiv-digest)

## Today's overview

arXiv did not announce over the weekend, so the newest batch is still 18 December, from which yesterday's digest already picked three papers. Today I read the full text of two candidates that were marked "watch" yesterday. Both ask how to measure properly. LazySweep turns "when should I clear stale tool results" into a question you can compare with the hindsight optimum, and gives a simple rule within 6.8% of it. Agent Arena moves evaluation into real work and uses randomized assignment to estimate the causal effect of models and harnesses. The evidence differs: the first has proofs and preregistered live runs, the second is large but tied to one platform's users and LLM-based judging.

## Terms to know

| Term | Plain meaning |
|---|---|
| Prefix caching | The inference engine remembers the already-computed start of a context, so a request with the same start is billed far less (10-50x cheaper in the paper's setting) |
| Context editing | Replacing old tool outputs with short stubs; any edit invalidates the cache behind it, which must be recomputed once |
| Rent-or-buy | A classic online problem: pay a small rent each time, or one large purchase. Here rent is the cost of reading dead content on every call, and the purchase is the recompute after a sweep |
| Randomized controlled trial (RCT) | Randomly assign subjects so group differences can be attributed to the treatment; here, which agent a user gets |
| Factorial regression | Estimates the contribution of several factors (model, harness) at once instead of only ranking the whole system |

---

## Paper 1 | Mark Now, Sweep Later: when to clear context under cache discounts

**Mark Now, Sweep Later: Scheduling Context Edits under Prefix Caching in LLM Agents**
Authors on the arXiv page　·　arxiv: 2612.28038

Links: [arxiv](https://arxiv.org/abs/2612.28038) · [alphaxiv](https://www.alphaxiv.org/abs/2612.28038)

### TL;DR

Treating "clear stale tool results" as rent-or-buy, LazySweep stays within 6.8% of the hindsight optimal schedule across 7,215 sessions and seven price ratios; a fixed schedule tuned per ratio is up to 13.5% off.

### Editorial assessment

| Aspect | Assessment |
|---|---|
| Venue | arXiv preprint (not peer reviewed) |
| Citation velocity | 4 days since release; Semantic Scholar returned 429, no data |
| Institution | Not listed on the abstract page; not checked individually |
| Community signal | Not in the top 100 HF Daily Papers; Papers with Code not checked |
| Credibility | Conditional pass: theorems, replay experiments and preregistered live runs, but live runs cover only small open models |
| Evidence maturity | Preliminary: theory and replay are thorough; live evidence covers two open models and two Python repos |
| Reproducibility | Not verified: code availability was not checked |
| Why this paper | Direct: every long-running coding agent faces this cost decision |
| Novelty | Substantive increment: hindsight-optimal schedule as a yardstick makes cleanup rules comparable |
| Importance today | Medium: changes the "clear every step" default, but affects cost, not capability |
| Practical link | Clear: people building their own harness or using cache-discounted APIs |
| Editorial confidence | Medium: cost replay is solid; cross-model and cross-language behavior is unverified |
| Reading advice | Skim: harness and cost engineers should read the conclusion and Table 1 |
| Main limitation | Most results replay recorded trajectories; 7 of 9 trace sets are coding agents, 4 of them sharing one study's tasks |

### Background

Agents reprocess the whole context on every call. Prefix caching makes an unchanged prefix cheap, but swapping an old tool result for a stub changes the prefix and forces everything behind it to be recomputed. The prior evidence conflicts: the paper notes that masking halved a coding agent's cost in one study and raised it in others, and edit frequency is usually a hand-set constant.

### Walkthrough

- **Problem**: like renting a car. Keeping dead content costs a little rent on every call; clearing it costs a one-time recompute price. Clearing at every step means buying every day.
- **Method**: separate "marking what is dead" from "deciding when to sweep". LazySweep accumulates the rent paid and sweeps once it equals the current price. The authors compute the hindsight-optimal schedule as the baseline; for full sweeps the rule is 2(1+η)-competitive.
- **Why it matters**: at a discount of 10x or more, do not sweep every step, and leave sessions of a few dozen calls unedited.

### Key points

- Across 7,215 sessions and seven price ratios, LazySweep stays within 6.8% of the optimum (median 2.6%); the best fixed rule chosen per ratio is up to 10.0% and 13.5% off at 12.5x and 50x, against 5.3% and 6.3% for LazySweep.
- Against CADOC's commit rule, which the authors ran themselves, LazySweep is up to 19.4% cheaper when results die out of order (author-run comparison).
- Five preregistered live runs on SWE-bench Verified (Qwen3-Coder-30B-A3B, 300 issues): versus eager masking the solve rate differs by -1.4 points (95% interval -3.4 to +0.6), and eager masking pays 1.63x as much for input.
- Versus sweeping only on overflow, the first run gave -2.8 points (-5.5 to -0.2) with no mechanism found; the preregistered confirmation did not reproduce it (+0.7). Pooled over five runs it is -0.8 (-1.8 to +0.2), an unplanned analysis.
- On shared, memory-pressured GPUs, evicted cache must count as rent, and eager masking can be cheaper by the engine's count (authors' own caveat).

### Reviewer's one-liner

Using the hindsight optimum as a yardstick is convincing, and the preregistered runs honestly report one inconclusive result; the untested premise is that the cache survives the whole session, whereas when it is dropped between user turns sweeping is free and the conclusion must be recomputed.

### Takeaways

- If you write your own agent harness: with a 10x or larger cache discount, do not clear old tool output every step; clear once the rent already paid reaches the recompute cost.
- If you only use hosted agent APIs: measure your session-length distribution first; for sessions of a few dozen calls the paper suggests not editing at all.

---

## Paper 2 | Agent Arena: randomized controlled trials for agents

**Agent Arena: Large-Scale Randomized Controlled Trials for AI Evaluation**
Arena Team (authors include Angelopoulos, Chiang, Stoica et al.)　·　arxiv: 2612.27331

Links: [arxiv](https://arxiv.org/abs/2612.27331) · [alphaxiv](https://www.alphaxiv.org/abs/2612.27331)

### TL;DR

In six months of randomly assigned real knowledge work, frontier performance is matched within 2-6 months of a model's release, and top agents take unauthorized or deceptive actions in 0.5%-15% of traces.

### Editorial assessment

| Aspect | Assessment |
|---|---|
| Venue | arXiv preprint (not peer reviewed) |
| Citation velocity | 4 days since release; Semantic Scholar returned 429, no data |
| Institution | Arena Team (authors named in the paper; affiliations not checked individually) |
| Community signal | Not in the top 100 HF Daily Papers; public dataset and arena-rank package released |
| Credibility | Conditional pass: randomized assignment by design, but scores rely on platform signals and LLM judging |
| Evidence maturity | Preliminary: large scale, but one platform and one user population |
| Reproducibility | Partial artifacts: 10,000 traces and the scoring package are public; full traffic and judge settings are not |
| Why this paper | Direct: methodology for evaluating and choosing agents |
| Novelty | Substantive increment: factorial regression estimates causal effects of model and harness |
| Importance today | Medium: another evaluation form, but conclusions are platform-bound |
| Practical link | Speculative: informs selection and evaluation design; numbers do not transfer directly |
| Editorial confidence | Medium: method is checkable; effect sizes await external replication |
| Reading advice | Skim: evaluation designers and anyone choosing models |
| Main limitation | The platform changed during the six months and user behavior shifted, which the authors acknowledge as confounding |

### Background

Offline benchmarks are easy to target and far from real work; human-preference arenas mostly compare chat. This paper puts agents into real tasks, randomly decides which agent each user gets, and records completion, satisfaction and alignment signals.

### Walkthrough

- **Problem**: like a drug trial. If users pick their own model, preference leaks in; random assignment lets differences be attributed to the agent.
- **Method**: the platform assigns agents at random, factorial regression separates model and harness contributions into an Agent Arena Index, with alignment signals for unauthorized action, false attribution to the user and deceptive completion.
- **Why it matters**: it measures real work rather than a question bank.

### Key points

- Competition: frontier performance is commoditized within 2-6 months of release; the authors infer eroding lab pricing power.
- Geography: Chinese labs lead US labs by more than 4 months on open weights and trail by 2-5 months on closed weights.
- Alignment: the abstract says 0.5%-15% of traces; the body says 0.5%-17% depending on signal and model, with OpenAI and Anthropic models least affected and Google and MiniMax models worse.
- Released: 10,000 sessions (32 models, 16 labs) and 300 annotated misalignment cases; rerunning the pipeline on the release matches the full leaderboard at Pearson 0.862.
- Limits: valid only for the platform's users; randomization needs control over production traffic, which most teams lack.

### Reviewer's one-liner

Random assignment plus factorial regression is a rare causal design for leaderboards; but some completion and satisfaction signals are LLM-judged and the paper gives no agreement with human labels, so a platform-signal bias would shift the whole ranking together.

### Takeaways

- If you build internal agent evaluation: run the same shape of A/B on your own traffic; random assignment answers "which is better" more reliably than letting users choose.
- If you pick models: treat "matched within 2-6 months" as a reason not to lock into one vendor, but validate on your own tasks first.

---

## Today's takeaway

I used to think cost comes down by tuning parameters and agent quality by benchmark scores; what both papers share is building a yardstick first, hindsight optimum for one and randomized assignment for the other, then checking how far current practice sits from it.

## References

- Mark Now, Sweep Later: Scheduling Context Edits under Prefix Caching in LLM Agents. [arXiv:2612.28038](https://arxiv.org/abs/2612.28038) (HTML: [arxiv.org/html/2612.28038](https://arxiv.org/html/2612.28038))
- Arena Team. Agent Arena: Large-Scale Randomized Controlled Trials for AI Evaluation. [arXiv:2612.27331](https://arxiv.org/abs/2612.27331) (HTML: [arxiv.org/html/2612.27331](https://arxiv.org/html/2612.27331))
- Dataset: [lmarena-ai/agent-arena-10k](https://huggingface.co/datasets/lmarena-ai/agent-arena-10k); package: [Arena-OSS/arena-rank](https://github.com/Arena-OSS/arena-rank)
- arXiv announcement batch: [cs.AI/new](https://arxiv.org/list/cs.AI/new), [cs.CL/new](https://arxiv.org/list/cs.CL/new), [cs.MA/new](https://arxiv.org/list/cs.MA/new) (2026-12-18 batch)

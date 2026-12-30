---
title: "AI Agent Arxiv Digest — 2026-12-13"
date: 2026-12-13
category: daily
type: digest
tags: [ai-agent, arxiv, daily]
lang: en
description: "Two papers asking whether a change really helped: test harness edits as paired runs from the state where the agent fails, and replace per-step large-model review of tool calls with a small planner and a probabilistic gate"
tldr: "ASSAY beats other harness-evolution methods in all 8 benchmark and model settings, 5.6 points ahead on average; Typed Plans' 4B planner matches a GPT-4o plus o3-mini reviewer system on BFCL Non-Live with 9.5x fewer reviewer calls. Both are author-run preprints awaiting external replication."
series:
  name: "AI Agent Arxiv Digest"
  order: 203
---

> :globe: [中文版](/posts/daily/2026-12-13-ai-agent-arxiv-digest)

## Today's Overview

Both papers ask the same question: when you add a check or an edit to an agent system, how do you know it helped? ASSAY targets automatic harness evolution. It argues that judging an edit by whole-trajectory success credits luck as skill, and replaces that with paired with/without-edit runs from the state where passing and failing runs part. Typed Plans targets review of tool calls. It argues a large model need not check every step: a small planner plus a fixed-threshold probabilistic verifier can match the big reviewer, and the reviewer breaks fewer correct plans. Both are preprints with author-run numbers; evidence maturity differs and is marked per paper.

## Terms to know first

| Term | Plain explanation |
|---|---|
| Harness | The instructions, tools, memory and control logic around a frozen model, excluding the weights |
| Prefix tree | Multiple runs of one task merged by their shared first steps, used to see where successes and failures diverge |
| Paired counterfactual test | Start from the same execution state, run once with the edit and once without, and compare only what follows |
| Typed IR | A structured plan where each step has explicit data references, return types and a safe/danger tag |
| Help : harm ratio | How often a reviewer fixes a wrong call versus breaks a correct one; more telling than accuracy alone |

---

## Paper 1 | ASSAY: Testing harness edits where the agent fails

**ASSAY: Testing Harness Edits Where the Agent Fails**
Yang Meng, Jiachun Li, Qizheng Zhang et al. (MIT, Stanford, University of Chicago)　·　arxiv: 2612.17171

Links: [arxiv](https://arxiv.org/abs/2612.17171) · [alphaxiv](https://www.alphaxiv.org/abs/2612.17171)

### TL;DR

Treating each harness edit as a hypothesis about one execution state and testing it with paired runs, ASSAY beats the other evolution methods in all 8 settings (4 benchmarks, 2 models), 5.6 points ahead on average, and spends fewer rollouts than every baseline in 7 of them.

### Editorial assessment

| Dimension | Assessment |
|---|---|
| Venue | arXiv preprint (not peer reviewed) |
| Citation velocity | 3 days since posting; no citation data in OpenAlex yet |
| Institutions | MIT, Stanford, University of Chicago |
| Community reaction | Not on HF Daily Papers / no replication repo seen |
| Credibility | Pass — read method, main results, ablations and limitations; three distinct baselines and a held-out test set |
| Evidence maturity | Preliminary — 4 benchmarks and 2 frozen models, but a single author-run study |
| Reproducibility | Unconfirmed — full setup in the text and appendix, but no public code link seen |
| Why this paper | Direct — automatic harness editing is becoming routine for agent platforms, and this questions how edits are accepted |
| Direction novelty | Substantive increment — the new part is the acceptance evidence: state-level paired comparison instead of whole-trajectory outcomes |
| Importance today | High — many similar methods are appearing; acceptance rules decide whether they learn or chase noise |
| Practical link | Clear — any pipeline that keeps a prompt or skill edit because the score went up |
| Editorial confidence | Medium — supports the narrow claim that paired state tests beat outcome comparison, not every environment |
| Reading advice | Must read — anyone building self-improving agents or automatic skill evolution |
| Main limitation | The environment must be restorable to the same state from a logged prefix |

### Background

Recent harness-evolution methods let a proposer read failed trajectories, rewrite instructions or skill documents, and keep the higher-scoring version. Both decisions, where to change and whether to keep, rest on trajectory outcomes: which runs failed and whether the score rose.

### Intermediate walkthrough

- **Problem**: Imagine deciding whether to change a hiring process from one noisy round of interviews. Re-running the same unchanged harness turns 24–29% of failing tasks into passes and 18–21% of passing tasks into failures, the authors measure.
- **Method**: Three steps. Locate: run each task several times, merge runs into a prefix tree, find the state where passing and failing runs part. Test: replay the logged prefix to that state, then continue once with the edit and once without. Admit: run a sequential test on states the proposer never saw, and keep the edit only if it still helps.
- **Why it matters**: If your agent platform edits prompts or skills automatically and accepts on "score went up", it may keep edits that were just lucky.

### Key points

- On WebShop the full method reaches 60.0% test success; removing the prefix tree and sampling failures at random drops it to 47.0%
- Running each task only once leaves 1 of 53 candidates through the screen, and the harness stays at 15.3%, the starting level
- Comparing whole-trajectory outcomes reaches only 53.4% on WebShop; of 42 candidates passing the local test, paired testing admits 27 of the 31 with a significant positive effect, outcome comparison admits 12
- Cost of that: paired testing also admits 6 of the 11 edits with no effect, though none of the 42 has a significant negative effect
- Savings: the offline screen removes 85–88% of valid proposals before any rollout; prefix replay cuts executor tokens per on/off pair by 35–52%
- Baselines are GEPA, SkillOpt, Meta-Harness and Best-of-N under the same rollout budget (2,000, or 1,400 on GAIA2); margins are 3.1 to 10.4 points per setting (author-run, awaiting external replication)
- Limitation: ASSAY tests edits but does not improve them; if the proposer writes nothing good it can only reject, and it fits poorly where the environment cannot be restored from a logged prefix

### Reviewer's one-liner

It turns "an edit is a hypothesis" into a state-level paired test, and the ablations separate each step's contribution; what remains to see is how it fares outside four replayable interactive benchmarks.

### Your take-away

- If you run automatic prompt or skill optimisation: do not just compare the overall score after the edit. Re-run the same tasks several times with no change to measure the noise floor, then decide how large a gain counts.
- If you design agent execution logs: make state restorability a requirement, so you can branch from the failure point later.

---

## Paper 2 | Typed Plans, Lightweight Judges: Typed plans and a light gate for tool-call verification

**Typed Plans, Lightweight Judges: Rethinking Representation and Verification in Tool-Calling Agents**
Akshat Pandey, Aryan Jain, Sarwari Mallela et al. (IIIT Hyderabad)　·　arxiv: 2612.17231

Links: [arxiv](https://arxiv.org/abs/2612.17231) · [alphaxiv](https://www.alphaxiv.org/abs/2612.17231)

### TL;DR

A 4B planner with a probabilistic verifier (JEV) scores 91.2 relevance on BFCL Non-Live, matching the GPT-4o plus o3-mini reviewer system at 91.8, with 9.5x fewer reviewer calls and harm cut from 11.7% to 0.6%.

### Editorial assessment

| Dimension | Assessment |
|---|---|
| Venue | arXiv preprint (not peer reviewed; the cover labels it a course final report) |
| Citation velocity | 3 days since posting; no citation data in OpenAlex yet |
| Institutions | IIIT Hyderabad |
| Community reaction | No community signal |
| Credibility | Conditional pass — four benchmarks and reported failure cases, but each benchmark uses different tuned settings |
| Evidence maturity | Preliminary — main result is mostly BFCL; the baseline comparison setup needs a second look |
| Reproducibility | Partial artifacts — appendix lists final settings and prompts; code and data release unconfirmed |
| Why this paper | Direct — reviewer cost and wrongful edits are everyday problems when deploying tool-calling agents |
| Direction novelty | Application rewrite — typed plans and tiered review are existing ideas combined; the new part is judging by help : harm |
| Importance today | Medium — read with ASSAY, these are two layers of "how to verify a change" |
| Practical link | Clear — tool calls with side effects that are hard to undo (booking, editing records) |
| Editorial confidence | Low to medium — direction is sound, but the claim only holds as "feasible on BFCL" |
| Reading advice | Skim — focus on how help : harm is measured |
| Main limitation | Final settings are tuned per benchmark; the reviewer still edits correct plans |

### Background

The current approach has a large model review every provisional tool call. Reinforced Agent already showed reviewers both fix and introduce errors, harming up to 14.2% of tasks. It is costly and the outcome is hard to predict.

### Intermediate walkthrough

- **Problem**: Imagine a manager reading every outgoing email word by word. Most do not need it, and the manager sometimes changes correct text into wrong text.
- **Method**: A 4B planner writes a typed plan: each step states where its data comes from, its return type, and whether it is safe or dangerous. JEV outputs only label probabilities and a fixed threshold decides pass or flag; only flagged plans go to a 27B editor and judge.
- **Why it matters**: Review moves from "every step" to "when in doubt", and is judged by both help and harm instead of final accuracy alone.

### Key points

- BFCL Non-Live: 4B planner relevance 91.2 vs Reinforced Agent (GPT-4o plus o3-mini) 91.8 and GPT-4o alone 90.9
- Reviewer calls fall from 1.33 to 0.14 per task (9.5x), harm 0.6% vs 11.7%, help : harm 9.1:1 vs 3.1:1
- LoRA tuning on about 19K plans raises relevance to 94.9
- Typed plans are broken less by the reviewer than graph plans (help : harm 9.1:1 vs 3.7:1)
- Failure case: with the old IR the gate missed 89 of 108 Non-Live relevance failures, and nearly every correct "no tool" answer got flagged, which led to a v2 pre-check
- On tau2-bench, 664 of 818 wrong write steps used argument values invented before earlier tool results were shown
- All comparisons are author-run and need external replication

### Reviewer's one-liner

Measuring reviewer damage with help : harm is the strength; be careful that final settings are tuned per benchmark, so the BFCL result is not a general conclusion.

### Your take-away

- If every tool call in your agent goes through a large-model review: measure the review's help and harm first, then consider escalating only when a cheap gate has doubts.
- If you write tools with side effects (editing records, placing orders): have the plan state each step's data source and a safety tag; it is easier to catch invented arguments that way than by reviewing afterwards.

---

## Takeaway of the day

I used to think a review layer or an automatic harness edit counted as working if the final score rose. Both papers say the score can mislead: test the change where it acts, with paired with/without runs, and record how much it helped and how much it hurt.

## References

- [arXiv: ASSAY (2612.17171)](https://arxiv.org/abs/2612.17171)
- [arXiv HTML: ASSAY (2612.17171v1)](https://arxiv.org/html/2612.17171v1)
- [arXiv: Typed Plans, Lightweight Judges (2612.17231)](https://arxiv.org/abs/2612.17231)
- [arXiv HTML: Typed Plans, Lightweight Judges (2612.17231v1)](https://arxiv.org/html/2612.17231v1)
- [OpenAlex: ASSAY](https://openalex.org/W7250401194)
- [OpenAlex: Typed Plans, Lightweight Judges](https://openalex.org/W7250375123)
- [arXiv cs.AI announcement batch 2026-12-11](https://arxiv.org/list/cs.AI/new)
- [arXiv cs.MA announcement batch 2026-12-11](https://arxiv.org/list/cs.MA/new)

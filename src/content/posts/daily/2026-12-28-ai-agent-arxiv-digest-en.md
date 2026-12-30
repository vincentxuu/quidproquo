---
title: "AI Agent Arxiv Digest — 2026-12-28"
date: 2026-12-28
category: daily
type: digest
tags: [ai-agent, arxiv, daily]
lang: en
description: "Both papers ask whether a correct agent run proves the agent understood: one audits successful trajectories with counterfactual tools, the other breaks down 308 fixes to a production travel agent, most of them code changes rather than prompt changes"
tldr: "Same Trace, Opposite Outcomes finds 6 of 15 correct submissions after fine-tuning fail a one-tool counterfactual check, and 4 of 7 correct refusals have a recorded trace identical to a failed case; Deterministic by Design reports that 80% of 308 fixes to a production travel agent changed only code and 2% only prompts. Both are single-author preprints with preliminary evidence"
series:
  name: "AI Agent Arxiv Digest"
  order: 218
---

> :globe: [中文版](/posts/daily/2026-12-28-ai-agent-arxiv-digest)

## Today at a glance

arXiv has no weekend announcements, so today still draws on the 25 December batch. Only two papers made it, sharing one theme: success is not the same as reliability. The first shows, in a small synthetic setting, that an agent can submit the right answer while its recorded trace cannot tell it apart from a failure. The second is a field report on a production travel agent, with one rule: what must be correct belongs in code, not in the model. Both are single-author arXiv preprints with results from the authors' own setups: preliminary evidence, pending external replication. A third candidate, SQCAD (2612.40302, memory authorization), stays on the watch list because its own text calls the accuracy differences "descriptive rather than decisive".

## Terms to know first

| Term | Plain explanation |
|---|---|
| Counterfactual audit | Change one tool response the agent never queried, recompute the correct answer, and see whether the verdict flips; tests whether a success was lucky |
| Trajectory | The record of each action and tool response in one agent task |
| Abstention | The agent says "this task is unsolvable" instead of forcing an answer |
| Golden cases | Fixed test cases with predefined answers and scoring that every release must pass |
| Simulated traveler | Another model plays a user against the live agent to find problems |
| Judge model | An LLM that scores conversations or answers; it can be wrong too |

---

## Paper 1｜Same Trace, Opposite Outcomes: Auditing Successful Agent Trajectories with Counterfactual Tools

**Same Trace, Opposite Outcomes: Auditing Successful Agent Trajectories with Counterfactual Tools**
Ziliang Zhang (affiliation not listed)　·　arxiv: 2612.40487

Links: [arxiv](https://arxiv.org/abs/2612.40487) · [alphaxiv](https://www.alphaxiv.org/abs/2612.40487)

### TL;DR

After fine-tuning, a 9B model's correct first submissions in 24 synthetic terminal worlds rise from 2 to 15, but 6 of those 15 fail a "change one unqueried tool response" check; 4 of 7 correct refusals have a recorded trace identical to a failed solvable case.

### Editorial assessment

| Dimension | Assessment |
|---|---|
| Venue | arXiv preprint (not peer reviewed) |
| Citation velocity | 4 days since submission; no citation data yet |
| Institution | Single author; no affiliation on the page |
| Community response | Not on HF Daily Papers; no public replication repo |
| Credibility | Conditional pass — method, setup and decision rules are checkable, answers use exact match rather than an LLM judge, but scale is tiny |
| Evidence maturity | Proof of concept — 24 worlds, one rollout per policy per world |
| Reproducibility | Not provided — no code or data link, although settings (QLoRA rank 16, 3 epochs, etc.) are detailed |
| Why this paper | Direct — a concrete way to check whether a successful trajectory deserves trust, usable for training-data curation |
| Novelty | Substantive increment — new is the evaluation lens: whether the record can distinguish a right answer from a wrong one |
| Importance today | Medium — teams fine-tuning on successful trajectories hit this problem directly |
| Practical link | Clear — data curation: keep useful tool-use examples but review the stopping decisions |
| Editorial confidence | Medium — numbers trace to tables, but the setting is synthetic and single-run |
| Reading advice | Skim — must-read for those filtering fine-tuning data; others can take the conclusion |
| Main limitation | One adapter, one rollout per policy per world, 16 prompts from one generator; frequencies may change with task family or seed |

### Background

A common recipe for agent fine-tuning keeps trajectories whose final answer is correct, assuming a correct answer means a process worth learning. But an agent that says "unsolvable" on an unsolvable task may just have a habit of giving up, not have verified anything.

### Intermediate walkthrough

- **Problem**: A new support agent answers "we don't have that feature" every time. When the feature truly does not exist he is right, but the transcript cannot show whether he checked.
- **Method**: In 24 synthetic worlds (8 unsolvable) with four deterministic tools each, the authors take successful trajectories, offline change one response the agent never queried, keep every logged response fixed, and enumerate the permitted solutions to recompute the answer. If the answer changes, the record did not prove the agent's judgment, and the counterexample names the missing query.
- **Why it matters**: No re-running the agent and no judge model; you only need to recompute the correct answer. For teams doing rejection-sampling fine-tuning, it can flag refusals made without verification.

### Key points

- Correct first submission before/after fine-tuning: 2/24 (8.3%) → 15/24 (62.5%); correct refusal on unsolvable tasks 0/8 → 7/8; false refusal on solvable tasks 0/16 → 4/16 (author self-report, awaiting external replication).
- A trivial rule "write UNSOLVABLE if the answer file is empty" also scores 7/8 on unsolvable tasks but falsely rejects 11/16 solvable ones and solves only 1/8 pairs, showing refusal counts alone are uninformative.
- 4 of 7 correct refusals match a failed solvable case in the recorded trace up to submission.
- Offline search over 60 single-entry edits (48 disruptions, 12 repairs) flags 6 of 15 successes (5 refusals, 1 solution); the original pairs recover 4 and extensions find 2 more.
- Adoption bar: you need a tool model that can recompute the right answer, so it fits simulable environments, not open-ended tasks.
- Stated limits: only evaluation runs are audited, not the training pool, and retraining gains are not measured.

### Reviewer's one-liner

Turning "does this success prove the judgment?" into a computable check is the strength; the whole result rests on 24 synthetic worlds and single rollouts, so the next question is whether real tools and open tasks admit such counterfactuals.

### Your take-away

- If you fine-tune on successful trajectories: pull out the "successful refusal" trajectories and check whether the record contains a query that separates solvable from unsolvable before keeping them.
- If you build agent evals: report false-refusal rate on solvable tasks alongside refusal accuracy.

---

## Paper 2｜Deterministic by Design: Building and Evaluating a Production Conversational Travel Agent

**Deterministic by Design: Building and Evaluating a Production Conversational Travel Agent**
Anantharaman Janakiraman (affiliation not listed; the text describes an internal pilot at a large online travel platform)　·　arxiv: 2612.40356

Links: [arxiv](https://arxiv.org/abs/2612.40356) · [alphaxiv](https://www.alphaxiv.org/abs/2612.40356)

### TL;DR

In a production pilot travel agent, 80% of 308 merged behavior fixes changed only code and 2% only instruction text; the rule is that the model interprets and phrases, while code handles currency, totals and filters using typed data.

### Editorial assessment

| Dimension | Assessment |
|---|---|
| Venue | arXiv preprint (not peer reviewed) |
| Citation velocity | 4 days since submission; no citation data yet |
| Institution | Single author; no affiliation on the page |
| Community response | Not on HF Daily Papers; no public repo |
| Credibility | Conditional pass — specific numbers and candid account of measurement errors, but the author wrote most commits, set the rules and ran the measurements |
| Evidence maturity | Preliminary — a single-system field report without a control |
| Reproducibility | Not provided — no code or data link; internal pilot |
| Why this paper | Direct — shows how a production agent splits work between model and code |
| Novelty | Adaptation — the idea is not new; new is the numbered production experience and the record of eval failures |
| Importance today | Medium — rare statistics on what kinds of fixes a production agent needs |
| Practical link | Clear — affects architecture split and four-layer test design |
| Editorial confidence | Medium — claims are limited to this system's experience |
| Reading advice | Skim — for engineers shipping agents, focus on the judge-failure list |
| Main limitation | No comparison with a prompt-first version; the author says "the months before they moved are the only baseline" |

### Background

Most agent behavior problems prompt a prompt edit first. But prompt effects are not guaranteed and are hard to regression-test. This paper takes the opposite stance: whatever code can guarantee should not be left to the model.

### Intermediate walkthrough

- **Problem**: A travel agent quotes USD as TWD or adds a total wrong. However fluent the model is, the user is hurt on the spot.
- **Method**: The model interprets intent and writes the reply; currency, totals, applied filters, map positions and saved state are handled by code on typed data, not by matching the traveler's words. Evaluation has four layers: offline tests, golden cases, simulated travelers, and scoring of real conversations.
- **Why it matters**: It offers a rare production tally of where behavior fixes land.

### Key points

- 308 fixes: 80% code only, 18% code plus instruction text, 2% instruction text only; code-only share rose from 70% in October to 91% in December (author self-report).
- Evaluation: 6,123 offline tests (6,045 pass, 78 skipped for needing live services), 136 golden cases, 696 simulated conversations over eight days.
- The judge raised 223 findings; review confirmed 121 as real defects and cleared 102; 65 of the confirmed ones are fixed.
- The judge itself failed: it saw only 3,000 characters of each tool result, so grounded prices looked invented; in a replay of 47 rulings, 3 of 5 records got both a pass and a fail from identical input.
- The fourth layer, scoring real conversations, is the least developed and reports no results.
- Limits: simulated travelers have no account, so past bookings and personalization go untested; text only, no voice.

### Reviewer's one-liner

Publishing the fix breakdown and the judge's own failures is the rare honest part; without a prompt-first control, whether "code first" is the cause still needs other teams to check.

### Your take-away

- If you ship an agent: list the fields where a mistake causes an incident (currency, amount, filters) and move each to code, leaving the model to phrasing.
- If you use an LLM judge: confirm it sees no less than the agent did (are tool responses truncated?) and rerun one batch of rulings to check consistency.

---

## Takeaway

I used to think a correct answer or a smooth launch meant reliability; today's two papers say the outcome is not enough: the record must be able to separate right from wrong, and your own judge can be wrong too.

## References

- [Same Trace, Opposite Outcomes (arXiv 2612.40487)](https://arxiv.org/abs/2612.40487)
- [Same Trace, Opposite Outcomes HTML](https://arxiv.org/html/2612.40487)
- [Deterministic by Design (arXiv 2612.40356)](https://arxiv.org/abs/2612.40356)
- [Deterministic by Design HTML](https://arxiv.org/html/2612.40356)
- [SQCAD (arXiv 2612.40302)](https://arxiv.org/abs/2612.40302)
- [SQCAD code and LifecycleBench](https://github.com/Topps-2025/SQCAD)
- [arXiv cs.AI new listing (2026-12-25 batch)](https://arxiv.org/list/cs.AI/new)
- [arXiv cs.MA new listing (2026-12-25 batch)](https://arxiv.org/list/cs.MA/new)
- [HuggingFace Daily Papers API](https://huggingface.co/api/daily_papers)

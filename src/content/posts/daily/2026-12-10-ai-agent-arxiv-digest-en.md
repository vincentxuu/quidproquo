---
title: "AI Agent Arxiv Digest — 2026-12-10"
date: 2026-12-10
category: daily
type: digest
tags: [ai-agent, arxiv, daily]
lang: en
description: "All three papers today ask what agent evaluations actually measure: a SQL-capable data agent reports fake findings because it tests too many hypotheses (pre-registered evidence), long-horizon agents collapse when they must decide what to keep before the question is revealed (CATCH), and office agents get every tool call right yet fail the job because they don't ask, wait, or tell (Cooperation Bench, best model 38.7% pass3)"
tldr: "All three findings point the same way: the holes in agent evaluation are in measurement design, not model capability. Multiplicity Amnesia shows unassisted data agents report noise as findings (spurious subgroups in 18 of 28 null-warehouse sessions, pre-registered); CATCH shows outcome-only scoring cannot tell 'state unavailable' from 'state unreadable'; Cooperation Bench shows perfect tool calls still fail the job — at the people layer."
series:
  name: "AI Agent Arxiv Digest"
  order: 200
---

> :globe: [中文版](/posts/daily/2026-12-10-ai-agent-arxiv-digest)

## Today's overview

The three papers selected today converge on one question: is what agent evaluations measure the same thing we think they measure? The first brings statistics' oldest lesson to data agents — test enough hypotheses and you will harvest false findings, and the agent does not even remember how many times it tested. The second splits long-horizon context management into "kept, readable, actionable" bottlenecks that outcome-only scoring lumps together. The third turns the human-collaboration layer of office work into a measurable benchmark and finds the best model solves only 38.7% of tasks reliably, failing mainly not on tools but on not asking, not waiting, and not telling. All three are preprints, not yet externally replicated — but the first is a pre-registered experiment, the second discloses complete access contracts, and the third releases 25 tasks, so their evidence forms are sturdier than the usual "new framework, new score."

## Terms to know before reading

| Term | Plain explanation |
|---|---|
| Multiple testing | Testing many hypotheses at once guarantees some will look "significant" by chance — the more tests, the more noise harvested |
| Pre-registration | Publishing hypotheses, sample sizes and analysis plans before running, to prevent cherry-picking after the fact |
| Late-bound probe | The system must commit to what it will keep before the actual question is revealed — mimicking "you don't know what you'll be asked later" |
| PCS (paired compositional success) | Both variants of a counterfactual pair must get state and action right to score; no partial credit for guessing half |
| pass3 | The same task runs three times and must pass all three — measuring reliability, not luck |
| Simulated colleagues | Software characters playing coworkers in the benchmark: they reply with delay and reveal information only when asked |

---

## Paper 1｜Multiplicity amnesia and paralysis: statistical judgment in LLM data agents

**Multiplicity Amnesia and Paralysis in LLM Data Agents**
Peter S. Eldridge, Mateusz Faltyn, Minh Nguyen (Trilemma Foundation, Florida Atlantic University)　·　arxiv: 2612.15333

Links: [arxiv](https://arxiv.org/abs/2612.15333) · [alphaxiv](https://www.alphaxiv.org/abs/2612.15333)

### TL;DR

A data agent with SQL access tests many subgroup hypotheses and reports the most striking ones: across 28 "null warehouse" sessions with no true effect at all, unassisted agents reported spurious subgroups in 18 of them (one-sided Fisher p = 6.2e-8); with a ledger that counts every test the database evaluates (SignalGuard), that drops to 0/28 — while recovering 55.6% of planted signals, four times the 13.9% recall of a prompt-only "statistician" persona that achieves safety by reporting almost nothing.

### Editorial judgment

| Aspect | Judgment |
|---|---|
| Venue | arXiv preprint (not peer-reviewed) |
| Citation velocity | Semantic Scholar API returned 429, citation count unavailable; 1 day since release |
| Institutions | Trilemma Foundation, Florida Atlantic University (first author is an independent researcher) |
| Community signals | No HF Daily Papers / Papers with Code signal found yet |
| Credibility | Pass — three pre-registered studies (328 + 656 sessions), known ground truth in both null and signal warehouses, pre-registered non-inferiority test and exact tests on key comparisons |
| Evidence maturity | Substantial — covers the main hypothesis, alternatives, and replication on new seeds; but ground truth comes from synthetic warehouses |
| Reproducibility | Partial artifacts — the paper references a repository with pre-registration and phase artifacts; full reruns need warehouse and model access |
| Why this paper | Direct — the trustworthiness of a data agent's "findings" is a deployment decision, not an academic detail |
| Novelty | Substantive increment — turns multiple testing into a tool-layer ledger mechanism (SignalGuard) with pre-registered comparisons |
| Today's importance | High — any product letting an agent explore data and "report what it found" sits on this line |
| Practical link | Clear — BI agents, research assistants, automated analysis pipelines all need this guardrail layer |
| Editorial confidence | High — claims are narrow (subgroup hunting over declared drivers) and numbers trace to pre-registered tests |
| Reading advice | Must-read — for anyone building data agents or agent evaluations |
| Main limitation | The gate adjusts only for declared drivers; exploration over undeclared dimensions falls outside the ledger's protection |

### Background

Letting an LLM agent loose on a data warehouse to find insights is the natural next step for BI products. But statistics has a century-old problem: in exploratory analysis, the more hypotheses you test, the more "significant-looking" noise you harvest. Humans are kept honest by discipline and audit; agents have no corresponding mechanism — an agent tests hundreds of subgroups, reports the three most striking, and the user has no way to know the number of attempts behind them.

### Middle-ground walkthrough

- **Problem**: Imagine an analyst who trawls a warehouse, tests ten thousand subgroups, and reports three "significant" differences. Your first question should be: how many tests did you run in total? For today's data agents, nobody counts, the agent itself does not count, and the report still reads like a formal conclusion.
- **Method**: The authors compare three approaches — (1) the unassisted agent; (2) a "statistician" prompt demanding rigorous correction; (3) SignalGuard, a ledger that counts every hypothesis the database evaluates and certifies findings against the correlation-adjusted breadth of the search. Studies run on identical synthetic credit warehouses; the first two use four frontier models, the third pre-registered study uses two local open-weight models.
- **Why it matters**: This is rare work that turns "agents' statistical judgment" into a pre-registered experiment, and its conclusion maps directly onto product design: findings need to ship with search breadth attached, or they are uncorrected exploration.

### Key points

- **Null-warehouse results**: across 28 sessions with no true effect, unassisted agents reported spurious subgroups in 18; SignalGuard and the statistician prompt both scored 0/28 (one-sided Fisher p = 6.2e-8). Replication on new seeds: 21 vs 4 (p = 4.6e-6).
- **Safety vs sensitivity trade-off**: the statistician prompt buys safety by reporting almost nothing (12 findings across 12 signal sessions, 13.9% recall); SignalGuard matches the 0/28 null safety at 55.6% recall, with 74 of 77 reports replicating out of sample. The authors claim only the pre-registered non-inferiority test (mean paired difference +0.417, 90% CI [0.319, 0.514]) — appropriately restrained.
- **Ledger vs pure statistics**: a statistician given the same Benjamini–Hochberg procedure but no ledger was about as safe (6/28 false positives) and recovered more signals (69.4% vs 57.2%) — the ledger's value is counting actual search breadth, not inventing new statistics.
- **Weaker models need it more**: in the third study's 656 sessions, unassisted agents reported noise in 111 of 112 null sessions; with SignalGuard, Gemma 4 31B dropped to 4–5 of 28.
- **Author-run, not yet externally replicated**: synthetic ground truth is known, but undeclared-dimension exploration in real warehouses and the semantic layer (metric definitions) sit outside this study's coverage, as the authors state in their limitations.

### Reviewer one-liner

The strength is turning a real deployment risk (exploratory false findings) into a pre-registered, replicable controlled experiment; what remains to verify is how much of the ledger's protection survives in real warehouses, where agents explore far more dimensions than "declared drivers."

### Your takeaways

- If you build BI/data agents: don't ship conclusions alone — require every exploration to be written into an auditable hypothesis ledger, and attach total test counts and corrected significance to every report. "How many times did it test?" belongs in the output format.
- If you evaluate data agents: put null warehouses into your eval set — reporting findings on data with no true effect is direct evidence of multiplicity amnesia.

---

## Paper 2｜CATCH: counterfactual assessment of trajectory context handling for long-horizon agents

**CATCH: Counterfactual Assessment of Trajectory Context Handling for Long-Horizon Agents**
Jinhao Chen, Xinyu Li, Qinyi Jiang, Tianyu Wo et al. (Beihang University, Shanghai Jiao Tong University, Renmin University of China)　·　arxiv: 2612.15367

Links: [arxiv](https://arxiv.org/abs/2612.15367) · [alphaxiv](https://www.alphaxiv.org/abs/2612.15367)

### TL;DR

Long-horizon context management fails at three different points that existing evaluations merge into one score. With a counterfactual paired design where routes must commit to what they keep before the probe is revealed, CATCH measures 14 routes: pre-probe active-context routes reach only 0–26.3% PCS, while post-probe raw-history retrieval reaches 81.3–98.8% — and the gap between "state recovered" and "action recovered" shows memory must also preserve the state-to-action decision rule, not just facts.

### Editorial judgment

| Aspect | Judgment |
|---|---|
| Venue | arXiv preprint (not peer-reviewed) |
| Citation velocity | Semantic Scholar API returned 429, citation count unavailable; 1 day since release |
| Institutions | Beihang University, Shanghai Jiao Tong University, Renmin University of China |
| Community signals | No HF Daily Papers / Papers with Code signal found yet |
| Credibility | Conditional pass — within-envelope paired comparisons are solid (160 pairs per split, bootstrap intervals); cross-envelope comparisons are, by the authors' own estimand statement, descriptive capability envelopes, not a shared-resource leaderboard |
| Evidence maturity | Preliminary — synthetic trajectory benchmark; cross-route gaps mix information-privilege differences |
| Reproducibility | Partial artifacts — route and resource contracts in the supplement (Table 9); data construction in Appendix D |
| Why this paper | Direct — an evaluation method that directly informs memory/context-route design choices |
| Novelty | Substantive increment — late-bound probes plus counterfactual pairs separate availability, readout and actionability |
| Today's importance | High — long-horizon context strategies are being selected right now; this measurement approach applies to your own routes immediately |
| Practical link | Clear — context management, memory-system selection, compaction policy |
| Editorial confidence | Medium — within-envelope conclusions are trustworthy; cross-envelope gaps cannot be fully attributed to route quality |
| Reading advice | Must-read — anyone doing long-horizon agent memory/context engineering |
| Main limitation | The three access envelopes differ in information privilege by design (raw history after the probe vs a committed 16K budget before it), so part of the headline gap is institutional, not capability |

### Background

Long-context evaluations usually reveal the question before evidence selection (you know what to look for before you look), and memory evaluations usually score only the final answer. A real long-horizon agent faces the opposite: it must decide what to retain before knowing which parts of the trajectory will matter, and failure can occur at three distinct points — the state was never kept, it was kept but cannot be read out, or it was read out but converted into the wrong action. Score only the outcome, and you cannot tell which layer to fix.

### Middle-ground walkthrough

- **Problem**: Imagine packing for a move under a weird rule: everything goes into boxes first, and afterwards you are quizzed at random on where something is and what it does. Someone who packs before the quiz and someone who searches after it face completely different games — comparing their scores as "packing ability" is meaningless unless the rules of each exam are stated up front.
- **Method**: CATCH's core suite, CATCH-Compose, uses late-bound probes: each route commits what will remain accessible before the probe is revealed. Every item is a length-matched counterfactual pair whose variants differ in one necessary event and therefore require different states and actions; paired compositional success (PCS) credits a route only when both variants recover both state and action. Fourteen routes across three access envelopes and eight relation families, on 32K–128K-token trajectories, share a downstream executor and a 16K context ceiling.
- **Why it matters**: It reframes context management as preserving actionable, decision-relevant state under late-bound requests — not merely reducing tokens or recalling isolated facts. The state-to-action rule must be kept too.

### Key points

- **The availability gap**: on the source-native split, pre-probe active-context routes reach 0–26.3% PCS while post-probe raw-history retrieval reaches 81.3–98.8% — with the authors' own caveat that these are different access-privilege envelopes, not a shared-resource ranking.
- **The readout gap**: on Fresh Semantic-Hard, lexical and dense retrieval fall to 13.8–21.3% while a single generated-query route reaches 86.3% — raw access alone does not guarantee semantic readout; query generation is an independent bottleneck.
- **The actionability gap**: structured-memory routes recover far more state-correct pairs than state-and-action-correct pairs — keeping facts and keeping the decision rule are different things.
- **Author-run, not yet externally replicated**: 160 pairs per split with frozen 56-core bootstrap intervals are disclosed; whether single-event counterfactual differences represent real multi-event entangled state changes remains unverified.

```diagram
title: Commit before vs retrieve after: how much is information privilege
desc: PCS ranges on the CATCH-Compose source-native split: routes forced to commit content before the probe is revealed score 0-26.3%, routes that can retrieve raw history after the probe score 81.3-98.8%
caption: From the paper's abstract numbers. PCS requires both variants' state and action correct; the two groups sit in different access envelopes, so the gap includes information-privilege differences.
---
<svg viewBox="0 0 640 250">
  <text class="dg-small" x="200" y="24" dominant-baseline="central">PCS (%)</text>
  <line class="dg-grid" x1="370" y1="44" x2="370" y2="200"/>
  <line class="dg-grid" x1="540" y1="44" x2="540" y2="200"/>
  <text class="dg-small" x="200" y="220" text-anchor="middle" dominant-baseline="central">0</text>
  <text class="dg-small" x="370" y="220" text-anchor="middle" dominant-baseline="central">50</text>
  <text class="dg-small" x="540" y="220" text-anchor="middle" dominant-baseline="central">100</text>

  <rect class="dg-bar dg-bar--soft" x="200" y="64" width="89" height="32"/>
  <rect class="dg-bar dg-c-accent" x="476" y="124" width="60" height="32"/>
  <line class="dg-axis" x1="200" y1="44" x2="200" y2="200"/>

  <text class="dg-sub" x="184" y="80" text-anchor="end" dominant-baseline="central">Pre-probe commit</text>
  <text class="dg-label dg-text--accent" x="184" y="140" text-anchor="end" dominant-baseline="central">Post-probe retrieval</text>
  <text class="dg-sub" x="301" y="80" dominant-baseline="central">0–26.3%</text>
  <text class="dg-label dg-text--accent" x="548" y="140" dominant-baseline="central">81.3–98.8%</text>
</svg>
```

### Reviewer one-liner

The strength is making context-evaluation access privileges explicit (the estimand fixes the comparison scope in writing); what to watch is how much of the cross-envelope gap is privilege itself — read "access regime" and "route capability" as separate factors.

### Your takeaways

- If you are selecting a memory/compaction route: evaluate your own route with late-bound probes — commit first, then quiz at random. Availability problems you cannot see in outcome-only evals will surface immediately.
- If your product is a long-horizon agent: check whether your memory preserves the state-to-action rule, not just facts. A fact-only summary loses points exactly at the action step.

---

## Paper 3｜Cooperation Bench: tools are easy, people are hard

**Cooperation Bench: Tools Are Easy, People Are Hard**
Razvan-Gabriel Dumitru, Tu Trinh, Edgar Arakelyan, Kelvin Luu et al. (29 authors)　·　arxiv: 2612.15271

Links: [arxiv](https://arxiv.org/abs/2612.15271) · [alphaxiv](https://www.alphaxiv.org/abs/2612.15271)

### TL;DR

75 office tasks, 22 models, three runs each: the best model, GPT-6.2 Astra, solves only 38.7% of tasks reliably (57.3% pass@1), and nine models solve none. The dominant failures are not tool calls but three people-sized things — models do not ask, do not wait, and do not tell — with 90.1% of grading criteria concerning interaction with other people.

### Editorial judgment

| Aspect | Judgment |
|---|---|
| Venue | arXiv preprint (not peer-reviewed) |
| Citation velocity | Semantic Scholar API returned 429, citation count unavailable; 1 day since release |
| Institutions | Not stated (the arXiv page lists no author affiliations) |
| Community signals | No HF Daily Papers / Papers with Code signal found yet |
| Credibility | Conditional pass — scale and cost accounting are solid (22 models × 3 runs, list-price costing); the colleagues are simulated and the setting is a single company |
| Evidence maturity | Preliminary — 25 of 75 tasks public; the authors state simulated colleagues are not yet validated against human behavior |
| Reproducibility | Partial artifacts — 25 public tasks released; 50 private tasks held out by design to protect the evaluation |
| Why this paper | Direct — the weakest link to know before deploying office agents is collaboration, not tooling |
| Novelty | Substantive increment — the first office-agent benchmark to make "ask / wait / tell" measurable |
| Today's importance | High — for enterprise office-agent rollouts, this is the layer a pilot should measure first |
| Practical link | Clear — office automation, support back-offices, cross-department workflow agents |
| Editorial confidence | Medium — the failure taxonomy traces to rubric criteria, but absolute solve rates depend on the simulated colleagues' behavior design |
| Reading advice | Must-read — anyone building office/workflow agents and their evaluations |
| Main limitation | Simulated colleagues are not validated against human behavior, and the single-company setting (property management) needs re-testing in other industries |

### Background

Most agent benchmarks grade whether an agent can handle its tools: correct API calls, correct step order. But real enterprise office work is done with other people — asking the colleague who knows, waiting for the one who decides, telling those affected — where replies take minutes, information lives only in people's heads, and new messages arrive mid-task. That people layer previously had no benchmark to measure it.

### Middle-ground walkthrough

- **Problem**: Imagine taking over an absent colleague's accounts and unfinished request. You know how the systems work, but the key information sits with one colleague, approval sits with a manager, and three departments are downstream. An operator who gets every tool call right but never asks, waits, or tells still leaves the job unfinished.
- **Method**: Cooperation Bench turns an absent employee's single leftover request into a task (75 tasks: 25 public, 50 private). The agent takes over the employee's accounts in a simulated property-management company with 11 office services and 287 tools. The clock runs at real speed, new messages arrive while the agent works, and colleagues take minutes to reply and reveal information only when asked. Scoring uses pass3: three runs per task, and a task counts as solved only if every criterion passes in all three runs.
- **Why it matters**: It turns "collaboration ability" from a vague product narrative into a failure taxonomy. Before deploying an office agent, measuring these three failure modes matters more than measuring tool success rates.

### Key points

- **Overall results**: 22 models from 12 providers, three runs per task. The best, GPT-6.2 Astra, solves 38.7% under pass3 (57.3% pass@1); nine of 22 models solve none. The work is long: passing runs use a median of 217 tool calls (up to 2,449), and the longest run of all reached 5,557.
- **Cost spread**: GPT-6.2 Astra costs $7.52 per task and sits on the cost frontier; Claude Fable 5.2 solves almost as many tasks at $27.46 per task (same list token prices, roughly four times the tokens). Of the 13 models solving any task, only two are on the cost frontier (the other is GPT-6.2 Sol).
- **Three failure families**: not asking (the largest failure for 20 of 22 models), not waiting, and not telling. 90.1% of missed criteria concern interacting with other people — a classification from the rubric, not an impression.
- **Author-run, not yet externally replicated**: simulated colleagues are not yet validated against human behavior, and multi-family judge panels calibrated against human graders are listed as future work by the authors; single-company setting.

### Reviewer one-liner

The strength is making collaboration measurable and classifiable with honest cost accounting; what remains to verify is the distance between simulated and real colleagues — absolute pass rates need one re-measurement inside a real organization before they mean much.

### Your takeaways

- If you build office agents: measure "ask / wait / tell" behavior before launch, not just tool success rates; model waiting as a first-class state (timeout escalation, duty-person fallback) instead of leaving it to the model's improvisation.
- If you evaluate vendors: build a small Cooperation Bench of your own (10–20 tasks with real human reply rhythms). The pass3 gap will tell you directly which model is dependable inside your organization.

## What I learned today

I used to assume agent evaluations improve by getting harder. These three papers together move the problem to the other side: the data agent's hole is statistical discipline with no tool support, CATCH's hole is evaluations that never separated information privilege, and Cooperation Bench's hole is a layer — working with people — that was never measured at all. Evaluation design is itself a product decision: measure the wrong thing, and even a stronger model improves in the wrong place.

## References

- [arXiv: Multiplicity Amnesia and Paralysis in LLM Data Agents (2612.15333)](https://arxiv.org/abs/2612.15333)
- [arXiv: CATCH: Counterfactual Assessment of Trajectory Context Handling for Long-Horizon Agents (2612.15367)](https://arxiv.org/abs/2612.15367)
- [arXiv: Cooperation Bench: Tools Are Easy, People Are Hard (2612.15271)](https://arxiv.org/abs/2612.15271)

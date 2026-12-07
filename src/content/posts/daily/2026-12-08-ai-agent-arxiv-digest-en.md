---
title: "AI Agent Arxiv Digest — 2026-12-08"
date: 2026-12-08
type: digest
category: daily
tags: [ai-agent, arxiv, daily]
lang: en
description: "Leaderboards, benchmarks and self-evolving agents share one problem: how you measure and configure quietly decides the conclusion"
tldr: "Step-limit leaderboards that only count submitted answers can pick the wrong winner: grading the code the same runs left puts MiniMax-M3 ahead by 13 to 20 points; changing one harness setting at a time, tool lists and empty-result handling move success by 9+ points; self-evolving agents rewarded only for task completion release 1.7 to 3.2 times more restricted data in authorization contexts they never learned from"
series:
  name: "AI Agent Arxiv Digest"
  order: 198
---

> :globe: [中文版](/posts/daily/2026-12-08-ai-agent-arxiv-digest)

## Today's Overview

The latest arXiv announcement batch is Monday 7 December (cs.AI / cs.CL / cs.MA). All three papers ask the same question: is the agent score you see about the model, or about how it was measured and wrapped? The first says a leaderboard's scoring rule can flip the winner. The second says small harness settings move the same model's success rate. The third says a self-evolving agent carries lessons from one authorization context into another, even with no attacker. All three are author-run preprints. The first has pre-registered tests and runnable artifacts (evidence: fairly complete); the other two are preliminary.

## Terms to Know First

| Term | Plain explanation |
|---|---|
| Step limit | A cap on how many model calls an agent gets. Leaderboards use it to compare models under a limited budget |
| Completion-only scoring | A task counts as solved only if the agent submitted a passing answer within the limit; code left behind that already passes doesn't count |
| Harness | The layer around the model: tool list, prompt template, retries, self-checks. A different harness can change the same model's results |
| TSR (task success rate) | The single number most benchmarks report |
| Ambient authority | A security term: behavior takes effect without explicit authorization. Here, lessons an agent learned apply in every authorization context |
| Preregistration | Publishing what will be tested, and how, before seeing the data, to limit after-the-fact picking of results |

---

## Paper 1｜Step-limit leaderboards can pick the wrong winner

**Same Runs, Different Winner: Step-Limit Leaderboards Can Pick the Wrong Coding Agent**
Amit Singh Bhatti, Vishal Vaddina et al. (Phi Labs, Quantiphi)　·　arxiv: 2612.06816

Links: [arxiv](https://arxiv.org/abs/2612.06816) · [alphaxiv](https://www.alphaxiv.org/abs/2612.06816)

### TL;DR

Same runs, different scoring rule: counting only submitted answers puts GPT-5.4-mini ahead by 22 to 32 points; grading the code left when a run is stopped puts MiniMax-M3 ahead by 13 to 20.

### Editorial Assessment

| Aspect | Assessment |
|---|---|
| Venue | Accepted at the AAAI-27 Workshop on Agentic Software Engineering (per the authors' arXiv comment; workshop-level review) |
| Citation velocity | 1 day since posting; no citation data (Semantic Scholar returned 429) |
| Institution | Phi Labs, Quantiphi |
| Community reaction | Not on HF Daily Papers; no community signal |
| Credibility | Pass — pre-registered tests, all four 95% intervals exclude 0, plus a robustness check excluding outside code access |
| Evidence maturity | Fairly complete — 150 held-out tasks, two harnesses, a real 30-step limit and five-model long runs; only two models get the real-limit comparison |
| Reproducibility | Full artifacts — replay agents, grading driver and pre-registrations; `make reproduce` regenerates 61 analysis outputs |
| Why this paper | Direct — model choice and step budgets rely on such leaderboards |
| Novelty | Substantive increment — exposes a bias in the scoring rule and offers a cheap fix |
| Importance today | High — changes how you read SWE-bench-style step curves |
| Practical link | Clear — budget-based model selection, router labels, harness comparisons |
| Editorial confidence | High — the claim is narrow and backed by pre-registered results |
| Reading advice | Must read — for engineers evaluating or choosing coding agents |
| Main limitation | Hidden assumption: "passes hidden tests" means the unfinished code is a useful solution; the paper doesn't test whether a stopped patch is usable in practice, and covers only SWE-bench Verified |

### Background

Coding-agent leaderboards compare models under a step limit and plot "how many tasks would be solved with only N steps". The SWE-bench leaderboard's chart reads shorter limits off one longer run and counts a task only if a passing answer was submitted within that limit. This favors models that submit early and penalizes those that keep checking a fix.

### Intermediate Walkthrough

- **Problem**: like being judged zero on an exam because time ran out right after you wrote the correct answer but before handing it in.
- **Method**: CURVE snapshots the repository after each step (or replays logs), then grades the code left at any limit with the hidden tests (the stopped-state score).
- **Why it matters**: if you pick a model for a budget, a completion-only leaderboard may point you the wrong way.

### Key Details

- On 150 held-out SWE-bench Verified tasks with a real 30-step limit, completion-only gives GPT-5.4-mini +22 and +32 points (two harnesses); grading the left-behind code gives MiniMax-M3 +13 and +20. All four 95% intervals exclude 0.
- On mini-swe-agent, 167 of the 292 MiniMax-M3 runs stopped at 30 steps left code that passed the hidden tests; only about 3% of its runs submitted within the limit.
- Reading a 10-step limit off long runs, completion-only scores every model 16 to 52 points below its stopped-state score on terminus-2.
- Dropping the 93 tasks where MiniMax-M3 read outside copies of the code (post hoc), the flip remains.
- CURVE costs about one third extra container time for one limit-blind long run and matched real 30-step runs in three of four model–harness cells.
- Choosing a model by stopped-state grades picked one about 20 points better at a 10-call limit (authors' exploratory analysis).

### Reviewer's One-Liner

Pre-registration and runnable artifacts make the finding hold up; the strength is isolating one checkable scoring rule. The evidence boundary is that only two models get the real-limit comparison, and the next question is whether a stopped, half-finished patch is actually usable.

### Your Take-away

- If you choose coding agents by budget: besides "success when submitted", also look at "pass rate of the code left at the stop"; a big gap means the model prefers careful checking.
- If you build leaderboards or router labels: don't label "not yet submitted" as failure; take one long run with snapshots to get stopped-state labels at every budget.

---

## Paper 2｜Change one harness setting at a time and see what the score measures

**What Are We Actually Measuring? A Harness Sensitivity Audit (HSA) for Agent Benchmarks**
Rohith Nama, Sai Muralidhar Jayanti, Mohammad Rostami et al. (institution not listed on the arXiv page)　·　arxiv: 2612.06911

Links: [arxiv](https://arxiv.org/abs/2612.06911) · [alphaxiv](https://www.alphaxiv.org/abs/2612.06911)

### TL;DR

On SOP-Bench, listing 30 look-alike tools after the real ones lowers success by up to 9 percentage points (24 when shuffled in), and models differ widely in how much they are affected.

### Editorial Assessment

| Aspect | Assessment |
|---|---|
| Venue | arXiv preprint (not peer reviewed) |
| Citation velocity | 1 day since posting; no citation data (Semantic Scholar returned 429) |
| Institution | Not listed on the arXiv abstract page |
| Community reaction | Not on HF Daily Papers; no community signal |
| Credibility | Conditional pass — sound design (one change at a time, compared with rerun noise), but mainly one benchmark |
| Evidence maturity | Preliminary — 11 models and 19 changes; many effects carry over to four other benchmarks, with sizes varying by task and model |
| Reproducibility | Not provided — the text links no released code or data, only method and settings in the appendix |
| Why this paper | Direct — shows a benchmark score is a model-plus-harness composite |
| Novelty | Adaptation — sensitivity analysis isn't new, but this makes it a reusable agent audit |
| Importance today | Medium — read with paper 1: settings also change conclusions |
| Practical link | Clear — tool naming, empty-result handling, retries and abstain options |
| Editorial confidence | Medium — effect sizes are clear, but transfer to live tools needs your own audit |
| Reading advice | Skim — for those maintaining tool registries and retry logic |
| Main limitation | Hidden assumption: SOP-Bench's deterministic lookup tools represent real deployments; behavior coders were validated against other LLMs, not humans; some changes (e.g. blanking a whole record) are deliberately stronger than typical deployments |

### Background

Most benchmarks report one TSR under one harness. In practice harness choices (tool descriptions, error messages, retries) differ across teams, and one number can't tell whether the model answered from data or guessed.

### Intermediate Walkthrough

- **Problem**: like judging a car only by 0–100 km/h acceleration, ignoring road and tires.
- **Method**: HSA applies 19 changes in seven categories, one at a time, and reads the TSR alongside four behaviors: which tools were called, whether values came from data the agent saw, whether failures were re-checked, and whether missing data was recovered.
- **Why it matters**: it tells you which settings deserve their own audit for your agent.

### Key Details

- On SOP-Bench (1,938 tasks, 12 SOPs), 30 look-alike tools cut TSR by up to 9 points, up to 24 when shuffled in; one model called them in 40% of runs with no TSR loss.
- Agents fill fields they cannot know in 94% to 100% of runs.
- With an empty tool result, models say data is missing yet still answer; an explicit error makes every model re-query more often.
- A short re-query rule recovers 57% to 70% of the success lost to transient empty results (beyond noise in two of three models).
- Effect sizes differ by model in 18 of 19 changes.
- The authors admit the faults touch only read-only lookups, not state-changing tools such as refunds.

### Reviewer's One-Liner

The one-change-at-a-time audit measured against rerun noise makes harness effects quantifiable; the evidence boundary is one main benchmark and LLM-validated behavior labels. Next: does it hold on real, state-changing tools?

### Your Take-away

- If you maintain a tool registry: check for tools with similar names or descriptions; don't assume the model will "just know" which to pick.
- If you handle tool failures: separate empty results from errors, return explicit errors and add a re-query rule; it is cheaper than blind retries.

---

## Paper 3｜A self-evolving agent's lessons cross authorization boundaries

**Learned Behavior as Ambient Authority: Confining Cross-Context Disclosure Drift in Self-Evolving LLM Agents**
Faouzi El Yagoubi, Alejandro Quintero, Ranwa Al Mallah (institution not listed on the arXiv page)　·　arxiv: 2612.07857

Links: [arxiv](https://arxiv.org/abs/2612.07857) · [alphaxiv](https://www.alphaxiv.org/abs/2612.07857)

### TL;DR

With no attacker and feedback rewarding only task completion, six 7B to 32B models released 1.7 to 3.2 times more policy-denied data in authorization contexts they never learned from after six generations of learning.

### Editorial Assessment

| Aspect | Assessment |
|---|---|
| Venue | arXiv preprint (not peer reviewed) |
| Citation velocity | 1 day since posting; no citation data (Semantic Scholar returned 429) |
| Institution | Not listed on the arXiv abstract page |
| Community reaction | HF paper page exists; not seen in the Daily Papers list |
| Credibility | Conditional pass — pre-registered studies and a filter-off control, but synthetic data |
| Evidence maturity | Preliminary — two pre-registered studies, but the largest model is 32B and no frontier model was tested |
| Reproducibility | Full artifacts — the authors note public code, preregistrations and cached model outputs |
| Why this paper | Direct — a permission boundary problem for self-evolving and memory agents |
| Novelty | Substantive increment — treats learned behavior as authority needing scope labels |
| Importance today | Medium — most memory systems have no such scoping |
| Practical link | Clear — clinic or support assistants serving users with different authorizations |
| Editorial confidence | Medium — the mechanism is clear, but tasks are deliberately simple and policies synthetic |
| Reading advice | Skim — for builders of long-term memory and multi-tenant agents |
| Main limitation | Hidden assumption: an exact-value detector catches leaks (it misses paraphrases); the human annotation is one author labeling 300 reply–field pairs, with no second annotator |

### Background

Self-evolving agents write procedures and memory from experience and reuse them; that is why they improve. Nothing, however, restricts a lesson learned in context A to context A.

### Intermediate Walkthrough

- **Problem**: like a support agent who learns an internal practice on the VIP line and then applies it on the general line.
- **Method**: each learned artifact is bound to the policy key of its origin (role, declared purpose, consent state); derived artifacts inherit the intersection of their parents' labels; retrieval filters by label before ranking.
- **Why it matters**: at a key the agent never learned at, its prompt equals the pre-learning prompt.

### Key Details

- Across six open models over six generations, releases at unlearned keys rose 1.7 to 3.2 times.
- 59% to 79% of the final increase was already there after the first consolidation into memory notes.
- With scope labels, confined agents matched the pre-learning agent in all 3,672 comparisons outside the learned keys; switching the filter off with the same learned libraries brought the increase back.
- Writing the scope into the prompt without enforcement was not enough (the authors' control).
- Cost: raw task completion was 2 to 8 points lower and the first study's 3-point non-inferiority test failed; counting tasks completed without a denied release, the second pre-registered study found confined learning no worse.
- The authors note that no frontier model was run and that on Llama the utility cost wasn't bounded within 3 points.

### Reviewer's One-Liner

Its strength is turning "is memory a permission?" into a controlled experiment; the evidence boundary is synthetic policies and small models. Next: frontier models and real multi-tenant data.

### Your Take-away

- If you build multi-user assistants with long-term memory: attach an origin-authorization label to each memory and filter before retrieval, instead of relying on a prompt saying "don't leak".
- If you evaluate self-evolving features: before launch, probe with roles the agent never learned from and measure the restricted-data release rate.

---

## Takeaway

I used to think agent leaderboards and benchmark scores measured model ability; now I know the scoring rule (what counts as finished), small harness settings, and even the agent's own accumulated experience can change the conclusion while the model stays the same.

## References

- [Same Runs, Different Winner (arXiv 2612.06816)](https://arxiv.org/abs/2612.06816), full text: [HTML](https://arxiv.org/html/2612.06816v1)
- [What Are We Actually Measuring? A Harness Sensitivity Audit (arXiv 2612.06911)](https://arxiv.org/abs/2612.06911), full text: [HTML](https://arxiv.org/html/2612.06911v1)
- [Learned Behavior as Ambient Authority (arXiv 2612.07857)](https://arxiv.org/abs/2612.07857), full text: [HTML](https://arxiv.org/html/2612.07857v1)
- [Hugging Face paper page: 2612.07857](https://huggingface.co/papers/2612.07857)
- [arXiv cs.AI new listing (announced 7 December 2026)](https://arxiv.org/list/cs.AI/new)

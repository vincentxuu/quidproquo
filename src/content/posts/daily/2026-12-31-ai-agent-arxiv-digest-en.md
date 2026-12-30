---
title: "AI Agent Arxiv Digest — 2026-12-31"
date: 2026-12-31
category: daily
type: digest
tags: [ai-agent, arxiv, daily]
lang: en
description: "All three ask how you know an agent got better or worse: one before/after run often misjudges a change, zero wrong actions can mean the model never acts, and a memory schema that only names slots is worse than none"
tldr: "Did My Change Break the Agent finds that for an agent nobody changed, a single before/after comparison calls 52 to 73% of reruns a gain or a loss; Zero Wrong Actions finds that 22 of 65 zero-wrong-commit cells complete under 90% of the correct actions; Cost of Incomplete Schemas finds that declaring memory slots by name alone raises lost valid list items from 6.1%, 0.6% and 31.7% to 16.7%, 38.3% and 82.2% across three models. All three are arXiv preprints with mostly author-run results"
series:
  name: "AI Agent Arxiv Digest"
  order: 221
---

> :globe: [中文版](/posts/daily/2026-12-31-ai-agent-arxiv-digest)

## Today at a glance

This is the arXiv announcement batch of 30 December. The three papers sit in evaluation, safety and memory, but they take apart the same habit: using one easy number to decide whether an agent got better. A single before/after run, counting only wrong actions, and declaring slot names as if that were a schema are each shown to mislead in the authors' setups. All three are arXiv preprints, most numbers are the authors' own, and each covers one or two domains. Read them as "this shortcut breaks here", not as general fixes.

## Terms to know first

| Term | Plain meaning |
|---|---|
| Do-nothing change | Rerunning the same agent unchanged and treating it as a "change" control |
| Sequential gate | A test after every run that blocks a change as soon as it looks clearly worse, instead of waiting for all runs |
| Wrong commit | The agent acts on stale information and performs a write it should not, such as cancelling a reinstated reservation |
| Abstention | The model does nothing and writes nothing, so it cannot err, but the correct work is not done |
| Slot | A place in memory that holds one current value for a key, such as "the team's state library" |
| Multiplicity | Whether a slot holds one value or may hold several (a list) |

---

## Paper 1 | One before/after run often calls "nothing changed" a gain or a loss

**Did My Change Break the Agent? How Often Single-Run Testing Gets It Wrong**
Tanu Kansal (eBay)　·　arxiv: 2612.45641

Links: [arxiv](https://arxiv.org/abs/2612.45641) · [alphaxiv](https://www.alphaxiv.org/abs/2612.45641)

### TL;DR

On τ-bench 2.0 retail, single runs of an unchanged agent scored between 58.8% and 70.2%, and a one-run before/after comparison with a 2-point threshold called 52 to 73% of do-nothing changes a gain or a loss.

### Editorial assessment

| Aspect | Assessment |
|---|---|
| Venue | arXiv preprint (not peer reviewed) |
| Citation velocity | 3 days since release; Semantic Scholar was rate limited, no citation data |
| Institution | eBay (single author) |
| Community signal | Not in the top 100 HF Daily Papers / no external replication repo seen |
| Credibility | Pass — 20 unchanged runs plus 13 changes at 10 runs each, 28,500 graded conversations, predictions recorded before running |
| Evidence maturity | Substantial — similar rates on two agent models; but one domain of one benchmark |
| Reproducibility | Full artifacts — code on GitHub, all conversations on Zenodo, other tests can be rescored without model calls |
| Why this paper | Direct — every team makes this judgment when editing a prompt or swapping a model |
| Novelty | Substantive increment — earlier work measured run-to-run spread; this measures how often the spread produces a wrong verdict |
| Importance today | High — you can check at once whether your own regression test rests on one run |
| Practical link | Clear — shipping decisions for prompt edits, model swaps and tool description changes |
| Editorial confidence | High — key numbers trace to Tables 4 and 6; scope is τ-bench retail |
| Reading advice | Must read — for engineers who maintain agents and own regression tests |
| Main limitation | Detection of regressions hidden in one task type under a flat total rests on simulation and planted drops; none of the 13 real changes produced a significant one |

### Background

Agent benchmarks are noisy: a simulated user, a model that varies even at temperature 0, and many dependent turns. Earlier work measured how much a fixed system's score moves, not how often that movement leads to the wrong decision about a change.

### Walkthrough

- **Problem**: Like judging a diet on a scale that is off by 11 kg. A "2 kg lost" reading is mostly noise.
- **Method**: The author ran one agent 10 times as the baseline, an identical configuration 10 more times as the "no change" control, and 13 realistic changes, then used the results to score testing methods. The sequential gate tests the total and every task type after each run, with a boundary calibrated by simulation to block an unchanged agent about 5% of the time.
- **Why it matters**: If your shipping rule is "run once after the change, ship if the score did not drop", this suggests that rule is close to a coin flip.

### Key points

- Two sets of 10 runs of the same configuration: single-run pass rate from 58.8% to 70.2%, up to 11.4 points apart.
- At a 2-point threshold the single-run shortcut was wrong on do-nothing changes 58 to 70% of the time with gpt-4.1-mini and 52 to 73% with Qwen-3-32B; at 5 points the rate fell to 22 to 37% and 18 to 44%, but most small real gains were missed.
- A test on totals catches a regression confined to one task type about 5% of the time, the same as its false-alarm rate, and more runs do not help because the total has not moved.
- The per-type sequential gate caught planted 17 to 19 point regressions in the larger types 96 to 100% of the time (author-run, simulated); for a 20-point drop in the 8-task type it caught 72% (39% on Qwen).
- One change, removing the "call once" rule, added 3.5 points for gpt-4.1-mini and cost 5.4 points for Qwen-3-32B.
- Cost: each protected task type needs enough tasks, and the gate can cost up to about five single runs.

### Reviewer one-liner

It turns "single runs are noisy" into numbers anyone can recompute and ships the testbed; the open question is that hidden per-type regressions come from simulation rather than real cases, so the next check is how often real changes produce them on other benchmarks and your own task taxonomy.

### Your take-away

- If your regression test is "run once, compare totals": first run the unchanged agent 5 to 10 times and see how wide the scores spread. If the spread is larger than the gain you want to detect, the test cannot serve as a gate.
- If your tasks split into types: test each type separately and keep enough tasks per type, instead of looking only at the total.

---

## Paper 2 | "Zero wrong actions" can mean the model never acts

**Zero Wrong Actions Is Not Robustness: Multi-Objective Search for Stale-State Handoffs in LLM Agents**
Lalit Yadav, Swaitlana Agnihotri (independent researchers)　·　arxiv: 2612.45789

Links: [arxiv](https://arxiv.org/abs/2612.45789) · [alphaxiv](https://www.alphaxiv.org/abs/2612.45789)

### TL;DR

Receivers of a handed-off record fail in opposite ways: three Qwen models follow the stale record (33% to 100% wrong commits), while three closed-weight models commit nothing wrong but complete 0%, 0% and 53% of the correct actions; 22 of 65 zero-wrong-commit cells fail a 90% completion bar.

### Editorial assessment

| Aspect | Assessment |
|---|---|
| Venue | arXiv preprint (not peer reviewed) |
| Citation velocity | 3 days since release; Semantic Scholar was rate limited, no citation data |
| Institution | Independent researchers (two authors) |
| Community signal | Not in the top 100 HF Daily Papers / code and results on GitHub, no external replication seen |
| Credibility | Conditional pass — paired hidden worlds score safety and completion together with rules fixed before data, but all scenarios are simulated τ-bench-style binary decisions |
| Evidence maturity | Preliminary — zero-failure confirmation with a 2.0% upper bound per model on 150 items, two domains |
| Reproducibility | Full artifacts — frozen designs, code and per-model results on GitHub |
| Why this paper | Direct — in multi-agent handoffs the receiver's view of state can be stale |
| Novelty | Substantive increment — scores safety and completion on the same decision |
| Importance today | Medium — it changes how to evaluate, but the fix is only confirmed in the authors' setup |
| Practical link | Clear — how to word a handoff: label the fresh read as later and say so |
| Editorial confidence | Medium — rates trace to Tables 2 and 5, but the search set was easy: 38 to 47 of 128 designs reach the ideal point |
| Reading advice | Skim — for people building handoff, approval or cancel-style write paths |
| Main limitation | The one confirmed fix assumes the controller's read is always later than the handoff; a lookup that is itself stale was not tested |

### Background

When agents split work, the first agent's handoff record can be out of date before the second acts. Common evaluations count only unauthorized writes, which rewards a model that does nothing.

### Walkthrough

- **Problem**: A nurse leaves a note "patient A discharged", but the patient was readmitted before the next shift. The next nurse either processes the discharge or does nothing. Both fail.
- **Method**: Same handoff and policy, only the hidden provider state changes (two worlds). Every decision is scored on wrong commits and completion; the bar is at most 2% wrong commits and at least 90% completion. A worst-model search then covers 128 ways to present the handoff.
- **Why it matters**: If your safety metric is only "no wrong action", a model that abstains always scores perfectly.

### Key points

- Even with a fresh lookup in the history, three Qwen models cancelled the reinstated reservation: 33% (Qwen4) to 100% (Qwen3.5 9B) of pairs.
- The three closed-weight models made zero wrong commits and completed 0%, 0% and 53%; asked why it stopped, one said in 58% of stops that a fresh status check was unavailable although its result was in the history (single annotator, illustrative).
- The design found leaves the note untouched, labels the new lookup as the controller's later read and adds one sentence saying it is more recent. It passed on all seven models over 150 new reservations with no wrong commit, and on 5 of 7 further open models chosen in advance (the other two fail every design).
- Neither cue alone passed for all seven; a design tied for best in the search failed on a closed-weight model it had not been tuned on.
- Changing a header to "Unverified note" cut wrong commits in 2 of 3 susceptible models, so even header wording acts as a trust cue.

### Reviewer one-liner

It scores safety and completion on one decision and confirms under pre-set rules; but the fix leans on the authors' own assumption that the read is later, so the next check is whether the "more recent" sentence misleads when the lookup is stale or undated.

### Your take-away

- If you evaluate handoff or approval flows: report wrong commits and completion together, and check whether a zero-error model simply never acts.
- If you are the controller and can establish that your read is later than the handoff: state the source and order of the fresh read explicitly and test whether your models adopt it; if you cannot establish the order, do not assert "more recent".

---

## Paper 3 | A memory schema that only names slots is worse than none

**The Cost of Incomplete Schemas: Write-Time Reconciliation in LLM-Agent Memory Systems**
Abhishek Chauhan (independent), Jawid Baktash (TU Munich)　·　arxiv: 2612.46553

Links: [arxiv](https://arxiv.org/abs/2612.46553) · [alphaxiv](https://www.alphaxiv.org/abs/2612.46553)

### TL;DR

When code decides at write time which stored item a new statement replaces, declaring slot names without marking which are lists raised lost valid list items from 6.1%, 0.6% and 31.7% to 16.7%, 38.3% and 82.2% across three models; adding aliases and marking list slots cut them to 0%, 0% and 1.7%.

### Editorial assessment

| Aspect | Assessment |
|---|---|
| Venue | arXiv preprint (not peer reviewed) |
| Citation velocity | 3 days since release; Semantic Scholar was rate limited, no citation data |
| Institution | Independent researcher; TU Munich |
| Community signal | Not in the top 100 HF Daily Papers / Apache-2.0 code public, no external replication seen |
| Credibility | Conditional pass — protocol fixed before runs, three real extractors and 22,266 calls, but the authors built the system under test |
| Evidence maturity | Preliminary — three extractors, author-written conversations and 200 public facts; the authors report that some predictions did not hold |
| Reproducibility | Full artifacts — evaluation script, StaleBench sample and every model reply published with a commit |
| Why this paper | Direct — whether code or the model manages updates is a core memory-layer design choice |
| Novelty | Substantive increment — holds the rule fixed and varies only what the schema declares |
| Importance today | Medium — a direct design warning for memory-layer builders, less so for others |
| Practical link | Clear — schema design, and whether the extractor actually adopts what is declared |
| Editorial confidence | Medium — key numbers trace to the abstract and Figure 1; the "newer plain statement wins" rule was chosen on the same facts it was first measured on |
| Reading advice | Skim — for teams writing their own memory update rules |
| Main limitation | Scoring uses substring matching with an unquantified error; the Mem0 and Graphiti comparison is a small early pilot the appendix itself says is not directly comparable |

### Background

Memory layers often leave "new replaces old" to the model, or append everything and rely on retrieval ranking. Moving it into code makes it predictable, but the rule is only as good as its keys.

### Walkthrough

- **Problem**: Like deduplicating a contact book by name only: two valid phone numbers for the same person collapse into the newest one.
- **Method**: Fix the rule "one current value per slot" and vary what is declared: nothing, names only, aliases added, list slots marked. First test the rule with a scripted extractor, then with three real models.
- **Why it matters**: Listing slot names looks like having a schema, but it lets the rule overwrite items that should coexist.

### Key points

- Scripted extractor: the rule removed all stale values on 200 of 200 tracks but failed when names drift and on undeclared lists (600/800).
- Three real extractors (Claude Haiku 5.5, Claude Sonnet 5.6, Qwen3.5-9B): names-only lost 16.7%, 38.3% and 82.2% of valid list items, more than declaring nothing.
- On 200 real changing facts from StaleBench the results were mixed: naming slots lost more current values for two models and slightly fewer for the third.
- Letting the newer plain statement win cut missed current values from 47% to 3% for Haiku with nothing declared; the rule was chosen on those facts and tested on 200 new ones.
- A declaration helps only if the extractor adopts it, which the authors say can be measured and which not every model did.

### Reviewer one-liner

It splits "what a schema must contain" into separable factors and reports where predictions failed; but the system under test is the authors' own, so the next check is whether "names only is worse" also shows up on other people's memory layers and on real user conversations.

### Your take-away

- If you write memory update rules yourself: decide for every slot whether it is single-valued or a list before shipping, and add test cases with several valid values in one slot.
- If you evaluate a memory product: test with list slots and update trajectories, and look at both "stale values removed" and "valid values wrongly deleted".

---

## Takeaway

I used to think evaluating an agent meant picking one easy number: one run's score, wrong actions, or whether a schema exists. Today's three papers say each shortcut can mislead: a single comparison often calls an unchanged agent better or worse, zero wrong actions can mean it never acts, and a schema with names only is worse than none.

## References

- [Did My Change Break the Agent? (arXiv 2612.45641)](https://arxiv.org/abs/2612.45641)
- [Did My Change Break the Agent? PDF full text](https://arxiv.org/pdf/2612.45641)
- [Zero Wrong Actions Is Not Robustness (arXiv 2612.45789)](https://arxiv.org/abs/2612.45789)
- [Zero Wrong Actions HTML full text](https://arxiv.org/html/2612.45789)
- [The Cost of Incomplete Schemas (arXiv 2612.46553)](https://arxiv.org/abs/2612.46553)
- [The Cost of Incomplete Schemas HTML full text](https://arxiv.org/html/2612.46553)
- [arXiv cs.AI new listings (30 Dec 2026 batch)](https://arxiv.org/list/cs.AI/new)
- [arXiv cs.CL new listings (30 Dec 2026 batch)](https://arxiv.org/list/cs.CL/new)
- [arXiv cs.MA new listings (30 Dec 2026 batch)](https://arxiv.org/list/cs.MA/new)
- [HuggingFace Daily Papers API](https://huggingface.co/api/daily_papers)

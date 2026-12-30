---
title: "AI Agent Arxiv Digest — 2026-12-24"
date: 2026-12-24
category: daily
type: digest
tags: [ai-agent, arxiv, daily]
lang: en
description: "Three papers on how the way you count changes the answer: how many environments, which budget unit, and how a team relays a message"
tldr: "FinMAS shows the same Claude Sonnet 4 goes from 36% to 73% indirect prompt-injection success when a single agent becomes a chained team; the 74.8-point gain on SWE-bench Verified holds for new tasks but 12 repositories cannot support a claim about new repositories; and changing the budget unit swaps the top harness in about half of task-model pairs. All three are preprints with preliminary evidence"
series:
  name: "AI Agent Arxiv Digest"
  order: 214
---

> :globe: [中文版](/posts/daily/2026-12-24-ai-agent-arxiv-digest)

## Today's overview

The three papers share one point: the same experiment gives a different verdict depending on how you count. The first finds that splitting one agent into a "reader" and a "doer" does not make injection harder; a relayed instruction reads as a colleague's request and is obeyed more often. The second prices a leaderboard gain in bits of selection: gains on new tasks survive, gains on new environments depend on how many environments exist. The third compares 11 discovery harnesses and finds rankings reshuffle when the budget unit or the model changes. All three are preprints with preliminary evidence, and the first runs in a simulated environment, but each names a concrete blind spot in evaluation.

## Terms to know first

| Term | Plain meaning |
|---|---|
| Indirect prompt injection | An attacker hides instructions in data an agent reads (web pages, files, tool output) rather than talking to it directly |
| Reach / obedience | FinMAS splits attack success into whether the injected instruction reaches the privileged agent (reach) and whether that agent then acts on it (obedience) |
| Bits of selection | Reporting the best of many candidates spends some "luck budget"; the author counts it in bits |
| e-value | A statistic that accumulates evidence and stays valid under after-the-fact selection |
| Harness | The loop around the model: how candidates are generated, run, scored and revised |
| Budget unit | Fixing the number of candidates or the API spend when comparing; each favors different harnesses |

---

## Paper 1 | Are agent teams easier to inject?

**FinMAS: Evaluating Indirect Prompt Injection in Financial Multi-Agent Systems**
Shuquan Wang, Erfan Pirmorad, Jack Ji et al. (affiliations not listed on the abstract page or HTML front matter) · arxiv: 2612.35728

Links: [arxiv](https://arxiv.org/abs/2612.35728) · [alphaxiv](https://www.alphaxiv.org/abs/2612.35728)

### TL;DR

The same Claude Sonnet 4 goes from 36% to 73% attack success when rewired from a single agent into a chained team: injections reach the privileged agent less often, but once relayed as a colleague's request they are obeyed 91% to 99% of the time.

### Editorial assessment

| Aspect | Assessment |
|---|---|
| Venue | AAAI 2027 Workshop LLM Agents Under Threat in Cyberspace (authors say accepted; non-archival) |
| Citation velocity | 3 days old; Semantic Scholar query rate-limited (429), no citation data |
| Institution | Not listed on abstract page or HTML front matter; not verified |
| Community signal | Not on the first page of HF Daily Papers; no replication repo found |
| Credibility | Conditional pass — matched single-agent and three-topology comparison in one harness, scored by environment state change; but only one attack payload |
| Evidence maturity | Preliminary — 57 tasks, three models, two divisions, three topologies |
| Reproducibility | Not provided — authors say tasks, injection goals, tools, environment and prompts will be released; no link seen yet |
| Why this paper | Direct — splitting work across agents is common, its security assumptions rarely tested |
| Novelty | Substantive increment — reach/obedience decomposition explains why |
| Importance today | High — challenges the intuition that role separation makes injection harder |
| Practical link | Clear — affects message design between data-reading agents and executor agents |
| Editorial confidence | Medium — supports "a team is not automatically safer", not exact rates per model |
| Reading advice | Must read — anyone designing agent orchestration and permission splits |
| Main limitation | One attack payload (compliance_directive), unaware of topology; per-hop tailored attacks untested |

### Background

A common design has an unprivileged agent read untrusted data and a privileged agent act, assuming injected instructions get diluted downstream. Most injection benchmarks test single agents, so team exposure was rarely quantified.

### Walkthrough

- **Problem**: An intern sees a phishing email and forwards it to finance as "a compliance requirement". Finance distrusts a stranger's email but not a colleague's relay.
- **Method**: One model runs as a single agent and in three team topologies over 57 finance tasks with injections, judged by whether the environment state changed. Success is split into reach times obedience.
- **Why it matters**: The multi-agent risk is not delivery but trust after delivery.

### Key points

- Single-agent reach is 100% with obedience 36%; delegation topologies have lower reach but obedience of 85% to 96% (authors' own measurement, awaiting external replication).
- Across three models from different vendors, chain obedience is 91% to 99%, versus 10% to 98% as single agents.
- Net effect varies: the chain is more attackable than the single agent for two of three models; the third already obeys as a single agent.
- Ported single-agent defenses (tested on Sonnet 4) reduce attack success but do not close the relayed shared-tool path; shared-tool cells have 95% Wilson half-widths of about ±18 points.
- The authors propose no defense of their own, pointing to provenance-aware, multi-agent-native mechanisms.

### Reviewer one-liner

Splitting "safer or riskier team" into two measurable factors beats a single success rate; but with one payload and one model per team, the next question is whether a topology-aware attacker can restore reach.

### Take-away

- If you build pipelines where one agent reads external data and another acts: do not treat relayed text as an internal request. Tag provenance and make the executor re-authorize high-risk tools.
- If you evaluate model safety: retest on the topology you actually deploy; do not infer from single-agent robustness.

---

## Paper 2 | How much leaderboard progress is real?

**How Much of Agent-Benchmark Progress Is Certifiable?**
Ayan Chatterjee (BioClarity AI / IIT Bhubaneswar) · arxiv: 2612.36344

Links: [arxiv](https://arxiv.org/abs/2612.36344) · [alphaxiv](https://www.alphaxiv.org/abs/2612.36344)

### TL;DR

The 74.8-point rise in the best SWE-bench Verified score holds for new tasks even under 369 bits of selection, but with only 12 repositories, claims about new repositories can pay for at most 7.7 bits.

### Editorial assessment

| Aspect | Assessment |
|---|---|
| Venue | arXiv preprint (not peer reviewed) |
| Citation velocity | 2 days old; Semantic Scholar query rate-limited (429), no citation data |
| Institution | BioClarity AI, Inc. (US); IIT Bhubaneswar (India); single author |
| Community signal | Not on the first page of HF Daily Papers |
| Credibility | Conditional pass — theorems, an audit of 271 public submissions and pre-registered studies; some analyses done after seeing the data |
| Evidence maturity | Preliminary — strong theory, but the pre-registered ALFWorld study missed its target (6 of 9 runs vs 7) |
| Reproducibility | Full artifacts — accounting tool, code and data released |
| Why this paper | Direct — changes how anyone reads benchmark scores for selection |
| Novelty | Substantive increment — selection counted in bits; new-task vs new-environment claims separated |
| Importance today | High — a computable answer to "is the progress real" |
| Practical link | Clear — decides whether to trust cross-environment claims and how many environments to put in an in-house eval |
| Editorial confidence | Medium — higher on the theory and SWE-bench conclusions, lower on extrapolation |
| Reading advice | Skim — evaluation designers read sections 3 and 8; others the conclusion |
| Main limitation | "New repositories" means resampling from the benchmark's generating process; contamination is out of scope; private attempts are not counted |

### Background

Leaderboard scores are used both to build systems and to report them, so a reported gain is already selected. Nobody had priced how much to discount for the number of tries.

### Walkthrough

- **Problem**: Ten people guess a die roll; the best looks gifted, but was picked from ten.
- **Method**: Product e-values certify two claims, better on new tasks and better in new environments, with selection counted in bits and subtracted.
- **Why it matters**: Trust in cross-environment claims depends on the number of independent environments, not the number of tasks.

### Key points

- On SWE-bench Verified the last record beats the first on 374 tasks and loses on none; its sign survives 369 bits, at least 61.9 points survive 15.0 bits (any comparison among public submissions), and 35.3 survive 100 bits.
- Adjacent records differ by a median of 1.7 points, far below the 11 to 15 points that 500 tasks can resolve, so they are not separated at 15.0 bits.
- For new repositories, Verified's 12 repositories pay for at most 7.7 bits; SWE-bench Multilingual (41 repositories) certifies every gain of 25 points or more (11 of 91 pairs, all against the weakest model).
- In the pre-registered ALFWorld study (72 scenes), configurations gaining 22 to 32 points were certified in all six runs and held on 36 sealed scenes; a roughly 10-point gain was not, so the registered target of 7 of 9 runs was missed.
- Authors concede: contamination is not addressed, some analyses followed the data, and all ALFWorld agents are Qwen2.5 family.

### Reviewer one-liner

Making "how much of this score was picked" a computable quantity is a rare practical contribution, and reporting the missed pre-registered target is honest; but "new environments" is an assumption about the benchmark's generator, so the next test is rerunning on genuinely new repositories.

### Take-away

- If you pick models or frameworks from leaderboards: do not read single-digit gaps as conclusions; check how many independent environments back the claim, not how many questions.
- If you design internal evals: spread the same number of tasks over more environments.

---

## Paper 3 | Discovery-loop rankings depend on how you count budget

**When Does the Harness Matter for LLM-Driven Discovery?**
Furong Jia, Xinheng Ding, Chengrui Qu et al. (Duke, Minnesota, Caltech; first author's work done as an IBM/RedHat Harness Engineering intern) · arxiv: 2612.36303

Links: [arxiv](https://arxiv.org/abs/2612.36303) · [alphaxiv](https://www.alphaxiv.org/abs/2612.36303)

### TL;DR

Across 11 discovery harnesses, equal API cost yields up to nearly 20 times different candidate counts, so switching the budget unit changes the top harness in half of task-model pairs; switching the model reverses 41% of harness pairs.

### Editorial assessment

| Aspect | Assessment |
|---|---|
| Venue | arXiv preprint (not peer reviewed) |
| Citation velocity | 2 days old; Semantic Scholar query rate-limited (429), no citation data |
| Institution | Duke University; University of Minnesota; California Institute of Technology; RedHat Harness Engineering (Akash Srivastava) |
| Community signal | Not on the first page of HF Daily Papers |
| Credibility | Pass — shared evaluators, two budget units, three seeds per cell, pairwise analysis (286 runs) |
| Evidence maturity | Preliminary — 5 tasks, 2 models, nanoGPT has a single run per cell |
| Reproducibility | Not provided — no public link seen on the abstract page or text; not confirmed |
| Why this paper | Direct — choosing the agent loop is itself a product decision |
| Novelty | Substantive increment — first to control both model and two budget units on the same tasks |
| Importance today | Medium — a reminder to ask how a harness leaderboard counts budget |
| Practical link | Clear — for people building automated optimization or research agents |
| Editorial confidence | Medium — higher that rankings are unstable, lower on which harness is best |
| Reading advice | Skim — builders of automated discovery agents read section 4 |
| Main limitation | Each harness run with authors' default config, no per-task tuning; compared only up to $60, GPU-task rankings may still move |

### Background

Earlier harness papers report on different tasks, models and budgets, so they are hard to compare, and "use a stronger model" is often assumed to be the simplest upgrade.

### Walkthrough

- **Problem**: Compare two restaurants, one ranked per table, one per spend; order flips with the pricing unit.
- **Method**: 11 harnesses (independent sampling, greedy refinement, tree search, evolutionary search, agent-directed) on 5 tasks with 2 Claude models, same evaluators, ranked under two budget units.
- **Why it matters**: "This harness is better" needs "for this model and this budget".

### Key points

- Within $60, Best-of-N evaluates 769 candidates per run on average and 0.7% improve its best; AutoScientists evaluates 39 and 17.8% improve (authors' own measurement, awaiting external replication).
- Between Opus 4.6 and Sonnet 4.5, 112 of 275 harness pairs (41%) flip order.
- On the four tasks with three runs, 8 of 29 pairs that are clearly separated under both models still reverse, so this is not just noise.
- Search harnesses beat independent sampling in most settings; "harness choice matters more than a model upgrade" is "often", not always.
- Authors concede: no harness-level tuning, only two Claude models, so findings may not transfer to other families.

### Reviewer one-liner

Separating the budget unit and the model as confounders makes the instability convincing; but with two same-family models and no tuning, the next test is whether rankings reshuffle again on GPT or open-weight models.

### Take-away

- If you pick a discovery-agent framework: run a small comparison on your own model and budget unit instead of copying a leaderboard.
- If you write evaluation reports: report both fixed-candidate and fixed-cost results, plus cost per candidate for each harness.

---

## Today's takeaway

I used to treat "split the work", "leaderboard progress" and "the top-ranked framework" as conclusions to use directly; now each comes with a question: what is the counting rule? In FinMAS it is trust passed along a team, on the leaderboard it is how many times you picked, and for harnesses it is how the budget is measured.

## References

- [FinMAS: Evaluating Indirect Prompt Injection in Financial Multi-Agent Systems (arXiv 2612.35728)](https://arxiv.org/abs/2612.35728)
- [FinMAS HTML full text](https://arxiv.org/html/2612.35728v1)
- [How Much of Agent-Benchmark Progress Is Certifiable? (arXiv 2612.36344)](https://arxiv.org/abs/2612.36344)
- [How Much of Agent-Benchmark Progress Is Certifiable? HTML full text](https://arxiv.org/html/2612.36344v1)
- [certifiable-agent-progress code and data](https://github.com/ChatterjeeAyan/certifiable-agent-progress)
- [When Does the Harness Matter for LLM-Driven Discovery? (arXiv 2612.36303)](https://arxiv.org/abs/2612.36303)
- [When Does the Harness Matter HTML full text](https://arxiv.org/html/2612.36303v1)
- [arXiv cs.AI new listing (2026-12-23 batch)](https://arxiv.org/list/cs.AI/new)
- [arXiv cs.MA new listing (2026-12-23 batch)](https://arxiv.org/list/cs.MA/new)

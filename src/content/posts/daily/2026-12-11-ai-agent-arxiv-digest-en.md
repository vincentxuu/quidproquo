---
title: "AI Agent Arxiv Digest — 2026-12-11"
date: 2026-12-11
category: daily
type: digest
tags: [ai-agent, arxiv, daily]
lang: en
description: "Three things agent teams assume they can reuse as-is, and why they can't: a runtime monitor after a model swap, a memory system versus simply reading the full history, and concurrent agents editing one workspace"
tldr: "A runtime monitor's transfer AUROC runs 0.52, 0.82, 0.42 across three models, so revalidate after any model change; SeaMem scores 63.3 vs 59.2 for long-context reading at about half the tokens on MemoryAgentBench; TMerge runs concurrent agents 32% faster than serial for 9% more cost. All three are author-run preprints awaiting external replication."
series:
  name: "AI Agent Arxiv Digest"
  order: 201
---

> :globe: [中文版](/posts/daily/2026-12-11-ai-agent-arxiv-digest)

## Today's overview

Each of today's three papers takes apart one thing agent teams assume they can simply carry over. The first shows that a validated safety monitor cannot be reused after the agent's model or environment changes: the same monitor's transfer AUROC is 0.52, 0.82, 0.42 across three models, not monotone in capability. The second argues that agent memory is about delivering the original records a question needs, not about a fancier store; every memory system its authors reproduce loses to the backbone simply reading the raw history, and only SeaMem beats it, at about half the tokens. The third shows that concurrent agents editing one workspace need neither whole-app locks nor full reruns: replay the cheap tool calls, reuse the expensive model replies. All three are preprints with author-run numbers and no external replication yet; the evidence form differs by paper and is marked below.

## Terms to know before reading

| Term | Plain explanation |
|---|---|
| Runtime monitor | A classifier that watches an agent's trajectory while it runs and flags trouble (permission violations, leaks) |
| AUROC | The probability the monitor ranks a harmful run above a clean one; 0.5 is guessing, below 0.5 means the ranking is inverted |
| Portability | Whether a monitor trained in a source environment still ranks correctly in a new target |
| Evidence access | The memory task as defined here: put the few original records a question needs in front of the model |
| Fork / validated replay | Each agent works in an isolated workspace copy; at merge time cheap tool calls are re-run and the model is called again only where its input changed |
| Serializable | A concurrent result equals the result of running the tasks one after another |

---

## Paper 1｜Detectable does not mean portable

**Monitorability Is Not Portability: Directed Evidence for Runtime Monitor Reuse**
Zhuang Qiang Bok, Zhongtian Sun (Deep Insight Labs, University of Kent, University of Cambridge)　·　arxiv: 2612.14846

Links: [arxiv](https://arxiv.org/abs/2612.14846) · [alphaxiv](https://www.alphaxiv.org/abs/2612.14846)

### TL;DR

A monitor trained on ToolSandbox gets transfer AUROC 0.520 (GPT-4.1 mini), 0.822 (GPT-4.1) and 0.421 (GPT-5.5) on HarnessAudit, even though HarnessAudit is learnable in-domain for all three (AUROC 0.83–0.97): the problem is that the source ranking did not travel, not that the target is hard to monitor.

### Editorial assessment

| Aspect | Assessment |
|---|---|
| Venue | arXiv preprint (not peer reviewed) |
| Citation velocity | Published 2 days ago, no citation data (Semantic Scholar returned 429 today) |
| Institutions | Deep Insight Labs; University of Kent; University of Cambridge |
| Community response | Not on HF Daily Papers; no community signal |
| Credibility | Conditional pass — labels come from deterministic environment rules, not an LLM judge; but the model grid has only three models |
| Evidence maturity | Preliminary — 1,532 GPT-5.5 episodes plus follow-ups, some positive-class samples are small |
| Reproducibility | Not provided — the paper says code is "planned" for GitHub; no link yet |
| Why this paper | Direct — anyone putting guardrails on agents hits this at the next model upgrade |
| Novelty | Substantive increment — separates "detectable, portable, actionable" into three different questions |
| Importance today | High — changes the default assumption about guardrails after a model swap |
| Practical link | Clear — guardrail revalidation after model, tool, permission or environment changes |
| Editorial confidence | Medium — direction is credible, but the "inverted U" is three points and the authors say it is not a law |
| Reading advice | Must read — for agent safety and observability engineers |
| Main limitation | Three models and roughly six distinct targets; the GPT-4.1 reverse direction has only 16 positives and is labelled exploratory |

### Background

Recent work shows that early trajectory prefixes can predict agent failure for online auditing and repair. Most of it reports accuracy on the source environment. In deployment, models, tools, permissions and environments change, and a high source score does not guarantee a correct ranking on the new target.

### Intermediate walkthrough

- **Problem**: A burglar alarm tuned in warehouse A is moved to warehouse B. It still rings, but you cannot tell whether it is accurate, noisy, or backwards.
- **Method**: The authors split the question into three layers: does the target expose a learnable signal (monitorability), does the source ranking survive (portability), and is the score early and clean enough to intervene (actionability). They then propose SELECT TRUST, which accumulates labelled target evidence and approves reuse via an anytime-valid test, controlling false trust under its independent-pair assumption.
- **Why it matters**: "This guardrail was validated before" is not a reason. After any model, tool, permission or environment change, re-check with labelled target data.

### Key points

- For GPT-5.5, ToolSandbox→HarnessAudit is 0.421, while HarnessAudit→ToolSandbox is 0.815: same model, same pair, opposite conclusion by direction.
- The 0.421 interval includes 0.5 (31 harmful, 240 clean episodes), so that cell alone does not prove inversion; the composite-source FIN+ToolSandbox→HarnessAudit cell at 0.346 is clearer below-chance evidence.
- Removing environment-identity features lifts 0.346 to 0.589, so part of the failure is shortcutting on environment identity; CORAL and other offline adaptations do not close the remaining gap.
- A single probe of up to 8 harmful and 12 clean labelled episodes has mean absolute error 0.162 (model holdout) and 0.169 (family holdout), versus 0.297 and 0.458 for the frozen diagnostic model, about 1.8 to 2.7 times larger.
- A sealed DeepSeek V3.2 check got 4 of 4 decisions right, but the target had 18 harmful episodes, under the authors' own bar of 20, so it counts only as one-sided support.
- Acknowledged limits: no adaptive adversaries, no continuous drift, no live interruption; the breaker curve is retrospective.

### One-line reviewer take

Separating "where is the monitor accurate" into three independently testable questions is the most useful part, and labels do not depend on an LLM judge; but three models and about six targets cannot carry a general rule, and the untested premise is that these benchmark environments stand in for your production setting.

### Take-aways

- If you ship agent guardrails: put "revalidate on any model, tool, permission or environment change" in the upgrade checklist, and keep a small set (ten to a few dozen) of labelled trajectories from the target environment.
- If you build eval platforms: report in-domain AUROC and transfer AUROC with direction; one score hides the problem.

---

## Paper 2｜Memory systems lose to "just read it all," unless they deliver the right evidence

**SeaMem: Structured Evidence Access for Long-Term Agent Memory**
Zian Zhao, Mingxing Mu, Lu Mi (Tsinghua University)　·　arxiv: 2612.13756

Links: [arxiv](https://arxiv.org/abs/2612.13756) · [alphaxiv](https://www.alphaxiv.org/abs/2612.13756)

### TL;DR

Every memory system the authors reproduce scores below the backbone reading the raw history on MemoryAgentBench; SeaMem keeps the intact history, reads it by source ("Owners"), and scores 63.3 ± 0.6 against 59.2 for long-context reading at about half the tokens.

### Editorial assessment

| Aspect | Assessment |
|---|---|
| Venue | arXiv preprint (not peer reviewed) |
| Citation velocity | Published about 1.5 months ago; Semantic Scholar returned 429 today, no citation data |
| Institutions | Tsinghua University (College of AI; Aerospace Engineering) |
| Community response | Not on HF Daily Papers; no community signal |
| Credibility | Conditional pass — baselines run official implementations under one shared scorer, with ablations; but ablations are mostly single runs |
| Evidence maturity | Preliminary — two benchmarks, three backbones, three-run means, but ablations and key controls are one run |
| Reproducibility | Not provided — no public code link found in the text (protocol and settings tables are published) |
| Why this paper | Direct — long-term memory is core to agent products, and it challenges "more elaborate is better" |
| Novelty | Substantive increment — reframes memory as evidence access rather than compression and storage |
| Importance today | Medium — gives a testable baseline: does your memory beat plain full-history reading? |
| Practical link | Clear — support bots, long conversations, coding assistants over long histories |
| Editorial confidence | Medium — main numbers trace to tables, but the protocol is the authors' own and unreplicated |
| Reading advice | Skim — memory-layer and RAG builders should read the method and limitations |
| Main limitation | Where no cue exists (detective reasoning) it trails long-context reading by 9.8 points; the Planner runs on every question and on coverage questions reads over twice as much without being more accurate |

### Background

Recent memory systems (summaries, graphs, vector indexes) rewrite history into a more refined store. Once a key detail is dropped or rewritten, the model never sees the original record again.

### Intermediate walkthrough

- **Problem**: You hand an assistant a year of meeting notes. Their summary looks tidy, but when you ask "who set the budget cap in March?" that sentence is not in it.
- **Method**: SeaMem keeps the full original history and splits it into Owners by source. Reads inside an Owner deliver few, precise original records; a Planner follows cues across Owners; a structured read gives every Owner a share of the reading budget so evidence with no cue is not silently missed.
- **Why it matters**: if your memory layer cannot beat letting the model read the history directly, the complexity is buying nothing.

### Key points

- MemoryAgentBench (gpt-5.4-mini, three-run mean): SeaMem 63.3 ± 0.6 versus 59.2 for long-context reading, at about half the tokens (author-run).
- On BEAM it has the highest average from 100K to 1M tokens, but is lowest of four systems on summarization and weak on abstention.
- It leads where a cue exists and is within about two points where none does; detective reasoning is 9.8 points behind.
- Multi-hop fact consolidation stays low in absolute terms (32.7).
- Baselines keep their release defaults and change only the backbone; Infini Memory reproduces well below its published figures (gpt-5-mini: 52.9 and 55.6 versus 61.3 and 64.7), which the authors address in Appendix D.2.
- Adoption cost: needs history with clear source boundaries, plus extra model calls for the Planner and the Owner descriptions (model-written, up to 200 words each).

### One-line reviewer take

"Beat plain full-history reading first" is a practical baseline, and the authors are candid about where they trail; but the protocol is theirs and baselines are reproduced on new backbones, so the untested premise is that these reproduced numbers reflect each system's real strength.

### Take-aways

- If you build a long-term memory layer: add a "read the full history" control before choosing retrieval or compression; if the gap is small, the complexity is not worth it.
- If you work on RAG: when auditing memory failures, separate "the cue was visible but not followed" from "no cue existed at all"; they need different fixes.

---

## Paper 3｜Merging concurrent agents: replay the tools, reuse the model calls

**TMerge: Serializable Execution for Concurrent AI Agents at Parallel Speed**
Yiying Zhang, Yutong Huang (UC San Diego, GenseeAI)　·　arxiv: 2612.14219

Links: [arxiv](https://arxiv.org/abs/2612.14219) · [alphaxiv](https://www.alphaxiv.org/abs/2612.14219)

### TL;DR

Across 40 task groups from OSWorld, WorkBench, AppWorld, TerminalBench and WebArena, TMerge is on average 32% faster than serial execution at 9% more cost, up to 61% faster than existing solutions, with results as correct as serial.

### Editorial assessment

| Aspect | Assessment |
|---|---|
| Venue | arXiv preprint (not peer reviewed) |
| Citation velocity | Published 2 days ago, no citation data (Semantic Scholar returned 429 today) |
| Institutions | UC San Diego; GenseeAI |
| Community response | Not on HF Daily Papers; no community signal |
| Credibility | Pass — six baselines, five benchmarks, latency and cost breakdowns, plus external-effect tests |
| Evidence maturity | Substantial — end-to-end, ablation, commercial harnesses (Claude Code, Codex CLI) and failure handling |
| Reproducibility | Partial artifacts — code public on GitHub (WukLab/merge4agent); the CoAgent baseline was reimplemented from its paper |
| Why this paper | Direct — concurrency across agents and humans in one workspace is a real deployment bottleneck |
| Novelty | Substantive increment — recasts database concurrency control as "replay tools, reuse model calls" |
| Importance today | Medium — concurrent agents are growing and most setups rely on locks or full reruns |
| Practical link | Clear — multiple sub-agents in one workspace, or humans and agents editing together |
| Editorial confidence | Medium-high — numbers are backed by figures, but they are author-run and guarantees cover only what TMerge mediates |
| Reading advice | Skim — agent-runtime and sandbox builders should read the design section |
| Main limitation | The guarantee covers only mediated inputs and effects; undeclared endpoints, sockets or host mounts fall outside it, and exactly-once delivery is not promised |

### Background

Common approaches share one live workspace with locks, or give each agent a copy and merge files afterwards. The first waits or rolls back whenever agents read early and write late; the second loses tool-call ordering and in-memory state.

### Intermediate walkthrough

- **Problem**: Two assistants edit the same calendar. One reads the schedule in the morning and writes in the afternoon, and the other changed it in between. Either lock the whole calendar, or make the first redo everything.
- **Method**: Each agent works in an isolated environment forked from a shared base. At merge time TMerge re-runs its tool calls on the latest committed workspace (cheap) and reuses each recorded model reply when the rebuilt input is unchanged (expensive), calling the model again only where input changed.
- **Why it matters**: the authors note agents change state only through tool calls, choosing an action costs far more than executing it, and a model call depends on other tasks only through its observations; those three properties make replay cheaper than locks or reruns.

### Key points

- Over 40 groups: 32% faster than serial, 9% more cost; OCC and CoAgent cost 20% and 47% more and are still slower than serial.
- File merge fails 35% of runs; LLM merge fails 14% and costs 2.8 times serial; TMerge succeeds wherever serial does.
- On the AppWorld Spotify group TMerge reuses all 94 replayed model replies (94/94); on the four-branch Teammates workload it reuses 16 of 25 and finishes about a third sooner, while every four-branch CoAgent run fails.
- On commercial harnesses (Claude Code, Codex CLI) latency is 0.57 to 0.88 times serial.
- Smallest gain on TerminalBench, where branches read files other branches write, so replay cannot reuse much.
- Adoption cost: point the harness's model endpoint at its gateway and declare external endpoints; guarantees cover only what is mediated.

### One-line reviewer take

Using the cost structure (tools cheap, models expensive) as the design basis is the cleanest part, backed by public code and failure cases; still to watch is replay semantics with stochastic models ("a possible serial execution" versus what users expect) and undeclared side effects in real deployments.

### Take-aways

- If you build multi-sub-agent platforms: measure whether your agents read early and write late on shared state; that is where replay helps most, and late-read early-write workloads gain little.
- If agents and humans share a document: the effect-broker idea (hold emails and payments in an outbox until the branch publishes) can be adopted on its own, without the whole system.

---

## Today's takeaway

I used to treat "validated guardrail, fancier memory, locks for concurrency" as the default answer to three separate problems. Now I'd test each default first: revalidate the guardrail on labelled target data, make the memory layer beat plain full-history reading, and exploit the "tools cheap, models expensive" cost structure for concurrency.

## References

- [arXiv: Monitorability Is Not Portability: Directed Evidence for Runtime Monitor Reuse (2612.14846)](https://arxiv.org/abs/2612.14846)
- [arXiv HTML: Monitorability Is Not Portability (2612.14846v1)](https://arxiv.org/html/2612.14846v1)
- [arXiv: SeaMem: Structured Evidence Access for Long-Term Agent Memory (2612.13756)](https://arxiv.org/abs/2612.13756)
- [arXiv HTML: SeaMem (2612.13756v1)](https://arxiv.org/html/2612.13756v1)
- [arXiv: TMerge: Serializable Execution for Concurrent AI Agents at Parallel Speed (2612.14219)](https://arxiv.org/abs/2612.14219)
- [arXiv HTML: TMerge (2612.14219v1)](https://arxiv.org/html/2612.14219v1)
- [TMerge code: WukLab/merge4agent](https://github.com/WukLab/merge4agent)

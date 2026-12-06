---
title: "AI Agent Arxiv Digest — 2026-12-05"
date: 2026-12-05
type: digest
category: daily
tags: [ai-agent, arxiv, daily]
lang: en
description: "Three papers sitting at three points of the same story: letting frontier models decide for themselves pays off, but that alone isn't enough — you also need to know whether its own confidence can be trusted, and to bound how much damage it can take when it reads malicious data"
tldr: "Freehand shows that removing a harness's preset workflow, tools, and memory rules lets frontier models score higher and cost 49% less across 11 model-benchmark settings; DoG restructures an agent's execution trajectory into a DAG and catches overconfidence more accurately than linear methods; Trident splits an agent into three mutually distrustful LLMs and uses a Lean-verified proof to cap exactly how much malicious data can influence it, completing 54%–74% of tasks under attack."
series:
  name: "AI Agent Arxiv Digest"
  order: 195
---

> :globe: [中文版](/posts/daily/2026-12-05-ai-agent-arxiv-digest)

## Today's Overview

Today's three papers sit at three points of the same story. Freehand goes first: on non-adversarial tasks, handing the three decisions — workflow, tools, and memory — back to the frontier model scores higher, costs 49% less, and runs fastest. In short: less preset control is better. But less control alone isn't enough. DoG points out next that an agent's own self-reported confidence is often overconfident, and you need to restructure its whole execution trajectory into a directed acyclic graph before you can catch where that confidence is fake. Finally, Trident moves to the genuinely dangerous case — an agent that reads external email or web pages that might be malicious. It splits planning, data-reading, and policy-writing into three LLMs that never see each other's full context, and uses a formal proof to cap exactly how much damage untrusted data can do. Read together, "should you let an agent decide for itself" is never a single switch — it depends on whether the task has adversarial input, and whether you've built the matching verification and containment mechanisms.

## Terms to Know Before Reading

| Term | Plain explanation |
|---|---|
| Harness | The execution loop wrapped around a model — assembling context, sending out actions, reading back results — not the model itself |
| Bitter Lesson | The observation that knowledge built into a system helps at first but is eventually outgrown by more general methods; this paper applies it to the design rules baked into agent harnesses |
| Calibration / overconfidence | When an agent says "I'm 90% confident" but that number doesn't match how often it's actually right, its calibration is off |
| DAG (directed acyclic graph) | A set of nodes and one-way arrows that never loop back to where they started; here it's used to show which steps actually support the final answer |
| Indirect prompt injection | The attacker doesn't instruct the agent directly — they hide malicious text inside external data the agent will read, like an email or a web page |
| Influence budget | A numeric cap on how much information an agent can learn from a single piece of untrusted data that's enough to change its next action |

---

## Paper One | Freehand: The Bitter Lesson Comes to Agent Harnesses — Preset Rules Help Weak Models but Cage Strong Ones

**Freehand: The Bitter Lesson Comes to Agent Harnesses**
Yuke Zhao, Muzhao Tian, Yifan Yang et al. (Microsoft Research) · arxiv: 2612.02442

Links: [arxiv](https://arxiv.org/abs/2612.02442) · [alphaxiv](https://www.alphaxiv.org/abs/2612.02442)

### TL;DR

Give a frontier model a shell, its own memory, and a meter — removing every preset workflow, tool suite, and threshold-compaction rule — and it wins across all 11 settings spanning 5 benchmarks and 3 model families: +5.1 points on average and 49% lower cost, while also running fastest. Swap in a weaker model, though, and the preset rules win back.

### Editorial Judgment

| Dimension | Judgment |
|---|---|
| Venue | arXiv preprint (not peer reviewed) |
| Citation velocity | 3 days since publication, 1 citation (Semantic Scholar) |
| Institution | Microsoft Research |
| Community signal | HF Daily Papers #2 of the day / 84 upvotes; code published at GitHub microsoft/FreeHand |
| Credibility | Pass — 11 model-benchmark settings, task-level paired permutation tests and cluster bootstraps (p<0.001), plus ablations isolating each decision axis's own contribution |
| Evidence maturity | Substantial — across 5 benchmarks, 3 model families, with a same-machine, same-API controlled rerun validation; but tested only on non-adversarial tasks |
| Reproducibility | Full artifacts — code published on GitHub (microsoft/FreeHand) |
| Why selected | Direct — targets a design decision nearly every agent platform makes: how much the harness should decide on the model's behalf |
| Novelty | Substantive — turns "give the model autonomy" from intuition into a statistically supported design principle, and isolates how much each of the three decision axes (strategy / interface / memory) contributes |
| Today's importance | High — any team running a Codex-, Claude Code-, or Gemini CLI-style harness should re-examine their preset rules today |
| Practical link | Clear — the three decision axes can be checked independently; you don't need to adopt Freehand wholesale to benefit |
| Editorial confidence | High — the claim is scoped to "frontier models on non-adversarial tasks," backed by statistical tests |
| Reading recommendation | Must-read — teams designing or operating agent harnesses |
| Primary limitation | Never tested whether removing presets stays safe under malicious or untrusted input; what's removed is preset workflow/tools/memory, not permission or sandbox boundaries |

### Background

Mainstream agent harnesses like Codex, Claude Code, and Gemini CLI haven't gotten lighter in recent years — they've gotten heavier: multi-thousand-word behavioral specs, two dozen built-in tools, threshold-triggered auto-compaction. Every one of these is a decision made for the model before it has even seen the task. The paper's question: do frontier models still need these crutches?

### Mid-Level Walkthrough

- **The problem**: Imagine a command that should legitimately take several minutes, but the harness enforces a 30-second timeout. The model is forced to turn a single wait into 334 polling calls, costing over ten times as much — the budget is the same either way; what differs is whether "how long this command deserves" is decided by the harness in advance or by the model itself with evidence in hand.
- **The method**: The authors split what a harness decides each turn into three axes — A1 strategy (workflow specs, runtime reminders), A2 execution interface (fixed tool suites, timeouts), and A3 memory management (threshold-triggered auto-compaction). Freehand hands all three back to the model: just one bash interface, a conversation history the model can edit as a file, and a one-line status footer reporting context size, tokens, cost, and elapsed time after every turn — and prescribes nothing else.
- **Why it matters**: Handing back the decision has to come with handing back the information needed to make it — setting its own timeout, managing its own memory, seeing its own spend — otherwise the model can't actually use that autonomy well; it's just guessing in a vacuum.

```diagram
title: Freehand before/after removing harness presets
desc: Freehand removes three preset decisions — workflow, tool interface, and memory compaction — from the harness and hands them back to the frontier model
caption: Simplified from arXiv:2612.02442; the original study compares 8 existing harnesses including Codex, Claude Code, and Gemini CLI.
---
<svg viewBox="0 0 640 584">
  <text class="dg-heading" x="20" y="28" dominant-baseline="central">Before</text>
  <text class="dg-heading" x="320" y="28" dominant-baseline="central">After</text>
  <line class="dg-rule" x1="300" y1="16" x2="300" y2="400"/>

  <path class="dg-line" d="M140 96V124" marker-end="url(#arrow)"/>
  <path class="dg-line" d="M140 168V196" marker-end="url(#arrow)"/>
  <path class="dg-line" d="M140 240V268" marker-end="url(#arrow)"/>
  <path class="dg-line" d="M140 312V340" marker-end="url(#arrow)"/>
  <path class="dg-line" d="M500 96V124" marker-end="url(#arrow)"/>
  <path class="dg-line" d="M500 312V340" marker-end="url(#arrow)"/>

  <rect class="dg-box" x="40" y="52" width="200" height="44" rx="6"/>
  <text class="dg-label" x="140" y="74" text-anchor="middle" dominant-baseline="central">Frontier model</text>

  <rect class="dg-box dg-box--ghost" x="40" y="124" width="200" height="44" rx="6"/>
  <text class="dg-label" x="140" y="146" text-anchor="middle" dominant-baseline="central">A1 behavior spec</text>

  <rect class="dg-box dg-box--ghost" x="40" y="196" width="200" height="44" rx="6"/>
  <text class="dg-label" x="140" y="218" text-anchor="middle" dominant-baseline="central">A2 tool interface</text>

  <rect class="dg-box dg-box--ghost" x="40" y="268" width="200" height="44" rx="6"/>
  <text class="dg-label" x="140" y="290" text-anchor="middle" dominant-baseline="central">A3 memory compaction</text>

  <rect class="dg-box" x="40" y="340" width="200" height="44" rx="6"/>
  <text class="dg-label" x="140" y="362" text-anchor="middle" dominant-baseline="central">Execution env</text>

  <rect class="dg-box" x="400" y="52" width="200" height="44" rx="6"/>
  <text class="dg-label" x="500" y="74" text-anchor="middle" dominant-baseline="central">Frontier model</text>

  <rect class="dg-box dg-box--accent" x="400" y="124" width="200" height="188" rx="6"/>
  <text class="dg-label" x="500" y="186" text-anchor="middle" dominant-baseline="central">Freehand</text>
  <text class="dg-sub" x="500" y="214" text-anchor="middle" dominant-baseline="central">bash shell</text>
  <text class="dg-sub" x="500" y="242" text-anchor="middle" dominant-baseline="central">memory as a file</text>
  <text class="dg-sub" x="500" y="270" text-anchor="middle" dominant-baseline="central">resource meter</text>

  <rect class="dg-box" x="400" y="340" width="200" height="44" rx="6"/>
  <text class="dg-label" x="500" y="362" text-anchor="middle" dominant-baseline="central">Execution env</text>

  <g class="dg-badge"><circle cx="24" cy="146" r="10"/><text x="24" y="146" text-anchor="middle" dominant-baseline="central">-</text></g>
  <g class="dg-badge"><circle cx="24" cy="218" r="10"/><text x="24" y="218" text-anchor="middle" dominant-baseline="central">-</text></g>
  <g class="dg-badge"><circle cx="24" cy="290" r="10"/><text x="24" y="290" text-anchor="middle" dominant-baseline="central">-</text></g>
  <g class="dg-badge dg-badge--accent"><circle cx="384" cy="218" r="10"/><text x="384" y="218" text-anchor="middle" dominant-baseline="central">+</text></g>

  <line class="dg-rule" x1="20" y1="408" x2="620" y2="408"/>
  <text class="dg-tag" x="20" y="432" dominant-baseline="central">Change list</text>
  <g class="dg-badge"><circle cx="32" cy="460" r="10"/><text x="32" y="460" text-anchor="middle" dominant-baseline="central">-</text></g>
  <text class="dg-sub" x="52" y="460" dominant-baseline="central">Removed A1: fixed workflow and system prompt</text>
  <g class="dg-badge"><circle cx="32" cy="484" r="10"/><text x="32" y="484" text-anchor="middle" dominant-baseline="central">-</text></g>
  <text class="dg-sub" x="52" y="484" dominant-baseline="central">Removed A2: fixed tool suite and timeouts</text>
  <g class="dg-badge"><circle cx="32" cy="508" r="10"/><text x="32" y="508" text-anchor="middle" dominant-baseline="central">-</text></g>
  <text class="dg-sub" x="52" y="508" dominant-baseline="central">Removed A3: threshold-triggered auto-summarization</text>
  <g class="dg-badge dg-badge--accent"><circle cx="32" cy="532" r="10"/><text x="32" y="532" text-anchor="middle" dominant-baseline="central">+</text></g>
  <text class="dg-sub" x="52" y="532" dominant-baseline="central">Added Freehand: all three decisions returned to the model</text>
</svg>
```

### Key Details

- Averaged across the 10 GPT-6-astra / Claude Opus 5.5 settings: Freehand 63.2% vs. 58.4% for first-party harnesses, at $3.23 vs. $6.70 per task (the authors' own measurement, not yet externally replicated)
- +5.1 points on average against first-party harnesses (Codex / Claude Code / Gemini CLI), up to +7.9 points (OSWorld 2.1 Astra), at 49% lower average cost ($3.73 vs. $7.34)
- Against DeepSeek Harness: wins every one of 10 settings by +2.3 to +10.9 points (+5.8 average), at 75% lower cost ($3.23 vs. $12.76)
- Statistical tests: task-level paired permutation tests and two-level cluster bootstraps both show the score and cost differences are significant at p<0.001
- Adoption threshold: this result is scoped to frontier models; with weaker models, first-party harnesses' presets win back, because weaker models can't yet put that autonomy to good use
- Limitation: none of the five evaluation benchmarks (Terminal-Bench 4, Terminal-Bench Science, ALE, OSWorld 2.1, AutomationBench) contain malicious or untrusted input — whether removing presets stays safe under adversarial conditions is never tested

### Reviewer's One-Line Take

All 11 model-benchmark settings are backed by statistical significance tests, an engineering effort rarely seen in agent papers; but the paper never touches the question of whether removing guardrails makes an agent more dangerous under malicious input — the next paper picks up exactly that gap.

### Your Take-away

- If you're running Claude Code- or Codex-style harnesses on frontier models: check whether your timeout settings, tool allowlists, and auto-compaction rules are backfiring, and remove them one at a time to retest
- If you're designing your own agent platform: use Freehand's three-axis split (strategy / execution interface / memory management) and ask, for each one, "should this decision be handed back to the model" — you don't need to copy the whole package

---

## Paper Two | DoG: Restructuring an Agent's Trajectory into a Graph Is What Catches Real Overconfidence

**DoG: Sniffing Out Overconfidence in LLM Agents via Post-hoc Trajectory Restructuring**
Hyunjun Jeon, Dongha Lim, Kunwoong Kim et al. (Korea Advanced Institute of Science and Technology, KAIST) · arxiv: 2612.03206

Links: [arxiv](https://arxiv.org/abs/2612.03206) · [alphaxiv](https://www.alphaxiv.org/abs/2612.03206)

### TL;DR

Restructure an agent's linear execution trajectory into a directed acyclic graph after the fact, score its structural features with a logistic regression that has only 9 learnable parameters, and beat existing calibration methods overall across GAIA, GPQA, and HLE — without needing access to the model's internal probabilities, so it drops straight onto black-box commercial agents.

### Editorial Judgment

| Dimension | Judgment |
|---|---|
| Venue | NeurIPS 2026 accepted (peer reviewed) |
| Citation velocity | 3 days since publication; Semantic Scholar API repeatedly returned 429, so an exact count couldn't be obtained — likely near 0 given how recent it is |
| Institution | KAIST (Korea Advanced Institute of Science and Technology) |
| Community signal | Official NeurIPS 2026 poster; not seen on HF Daily Papers |
| Credibility | Pass — three benchmarks × ECE/Brier/AUROC, calibration holds across 7 base LLMs and 3 tool regimes, plus a feature-by-feature ablation |
| Evidence maturity | Substantial — multiple benchmarks, multiple backbones, 5-run standard deviations, and peer-reviewed |
| Reproducibility | Partial artifacts — releases an open-source interactive diagnostic tool, but the scope of released calibrator training data/code wasn't confirmed from the readable text |
| Why selected | Direct — answers "can you trust what the agent says about its own confidence," a natural follow-up to Freehand's "hand decisions back to the model" |
| Novelty | Substantive — first to restructure agent trajectories into a DAG for calibration, rather than treating them as a linear sequence |
| Today's importance | High — as more agents are let loose to run autonomously, calibrating their self-reported confidence is becoming a precondition |
| Practical link | Clear — works as a post-hoc plug-in on any existing agent framework, and the calibrated score can also weight test-time-scaling votes |
| Editorial confidence | High — calibration metrics are evaluated directly against ground-truth correctness, independent of whether the internal mechanism story is correct |
| Reading recommendation | Must-read — teams doing agent reliability evaluation or high-stakes deployment decisions |
| Primary limitation | The DAG is a single post-hoc self-reconstruction by the model's own output; the paper only validates "98.2% acyclic," not whether it actually reflects the original reasoning dependencies |

### Background

Existing LLM confidence-calibration methods — verbalized confidence, self-consistency, token-probability aggregation — were all designed for single-turn, static outputs. Applied to a multi-turn, tool-calling agent trajectory, they treat the whole execution as one linear sequence, diluting the signal from the steps that actually matter, and often need access to internal model probabilities that black-box commercial agents simply don't expose.

### Mid-Level Walkthrough

- **The problem**: Imagine a verdict with ten arguments, but only three of them actually support the final ruling — the other seven are side branches or abandoned attempts. Judging the whole verdict by "the average credibility of every argument" lets the noise from the side branches dilute the signal from the arguments that actually mattered — exactly the trap a linear-sequence method falls into on an agent trajectory.
- **The method**: DoG has the agent's own model reflect once, after the fact, on its completed trajectory, restructuring it into a graph in a single call: nodes come in five types — constraint, successful retrieval, failed retrieval, inference, and answer — and edges come in three types: supports, refutes, derives. Eight features are then extracted from the graph — for example, how many failed-retrieval nodes sit on the path supporting the final answer, or how many nodes are orphaned side branches — and fed into a 9-parameter logistic regression that outputs a calibrated confidence score.
- **Why it matters**: This whole pipeline only needs the trajectory's text — no access to internal probabilities, no rerunning the agent — which makes it especially practical for black-box commercial agents. It can be dropped onto any agent framework as a post-hoc add-on without touching the original execution loop.

### Key Details

- On GAIA, ECE drops from 0.150 (Verbalized Confidence) to 0.041 (DoG); on GPQA, AUROC rises from 0.616 (TRACER) to 0.731 (DoG) (both the authors' own measurements; NeurIPS-reviewed but not yet independently replicated)
- Not every metric wins on every benchmark: on HLE, HTC's ECE is slightly lower (0.031 vs. DoG's 0.056), but DoG's AUROC is higher (0.709 vs. HTC's 0.644) — the paper's own phrasing is "comparably to or better than," not a clean sweep
- The calibrator is deliberately minimal at only 9 learnable parameters, yet still stays calibrated across 7 base LLMs and 3 tool regimes, and keeps its ranking across benchmarks without refitting
- The calibration score can be used directly for test-time scaling: weighting the votes of multiple rollouts by confidence beats plain majority voting
- Adoption threshold: working on black-box models doesn't mean working without labels — the calibrator has to be fit on labeled trajectories for each (dataset, model, tool-regime) combination to reach the reported numbers
- Limitation: whether the DAG faithfully reflects the original reasoning dependencies is only validated structurally ("98.2% acyclic"), not semantically (whether an edge really supports, rather than being a plausible-sounding story the model made up)

### Reviewer's One-Line Take

The transfer tests across three very different benchmarks and 7 backbones are solidly done, and it's passed NeurIPS peer review; but the calibrator needs labeled data fit for each setting — black-box-compatible doesn't mean label-free — and the DAG's "causal faithfulness" is only checked structurally (acyclic), never semantically.

### Your Take-away

- If you're deploying a high-stakes, black-box agent with no access to internal probabilities: DoG can be bolted on as a post-hoc plug-in, layered straight on top of existing trajectory logs without touching the agent itself
- If you're doing test-time scaling (voting across multiple rollouts): weight your votes by DoG's confidence score instead of plain majority voting — but fit the calibrator on labeled data from your own setting first

---

## Paper Three | Trident: Splitting an Agent into Three Mutually Distrustful LLMs to Formally Cap Prompt-Injection Damage

**Trident: A Tri-LLM Architecture for Securing Dynamic Agentic AI Systems**
Vishnu Asutosh Dasu, Lilit Avetisyan, Jorge Guajardo, Gang Tan (Pennsylvania State University + Robert Bosch LLC, Research and Technology Center) · arxiv: 2611.35150

Links: [arxiv](https://arxiv.org/abs/2611.35150) · [alphaxiv](https://www.alphaxiv.org/abs/2611.35150)

### TL;DR

Split an agent into a Planner (never reads raw untrusted text), a Data model (reads it but holds no permissions), and a Policy model (writes policy only from trusted inputs), gated by a deterministic reference monitor; a Lean proof, machine-checked, shows an attacker can select among at most 2^(β+σ) observable traces. On the authors' own ReplanInject benchmark, it still completes 54%–74% of tasks under attack, and with a human in the loop, no tested attack succeeds.

### Editorial Judgment

| Dimension | Judgment |
|---|---|
| Venue | arXiv preprint (not peer reviewed) |
| Citation velocity | 10 days since publication; Semantic Scholar API repeatedly returned 429, so an exact count couldn't be obtained — likely near 0 given how recent it is |
| Institution | Pennsylvania State University + Robert Bosch LLC (Research and Technology Center) |
| Community signal | Not seen on HF Daily Papers; no public GitHub repo found; covered by several third-party technical blogs (AIDB, VibeLeaderboard, etc.) |
| Credibility | Pass — formal proof plus Lean machine-checking, dual evaluation on an existing benchmark (AgentDojo) and a new self-built one (ReplanInject), plus adaptive-attack testing |
| Evidence maturity | Substantial — formal guarantees and empirical evaluation side by side, though ReplanInject is self-built and has no external replication yet |
| Reproducibility | Partial artifacts — describes the Lean formalization and evaluation protocol, but no public code or dataset link was found in the readable text |
| Why selected | Direct — directly tackles the biggest risk of "handing autonomy back to the agent": what happens when it reads malicious or untrusted data |
| Novelty | Substantive — the first to turn untrusted data's influence into a provable mathematical bound via an "influence budget plus feedback budget," rather than relying on empirical rules of thumb |
| Today's importance | High — as "decide-less" designs like Freehand spread, the risk of a more autonomous agent reading malicious data increasingly needs an architectural answer |
| Practical link | Clear — the three-LLM role split plus reference monitor pattern can be applied directly to any agent that reads external email or web pages |
| Editorial confidence | Medium — the formal guarantee is solid, but the 54–74% completion rate still leaves meaningful failure, and the threat model excludes direct prompt injection and assumes "trusted" source declarations aren't spoofed |
| Reading recommendation | Must-read — teams designing agent systems that read external untrusted data (email, web pages) |
| Primary limitation | The threat model assumes tools execute faithfully per spec and that "trusted" source declarations (e.g., an email's sender field) aren't spoofed at runtime; if that assumption breaks, the defense is weaker in practice than the formal proof describes |

### Background

Existing system-level defenses — planning restrictions, information-flow control, tool policies, human approval — mostly either fully block an agent from changing its plan based on external data, or let it through entirely. But a task like "handle what Jane's forwarded catering email asks for" needs exactly that: letting external content decide what to do next. That is both the attack surface and the point of the task.

### Mid-Level Walkthrough

- **The problem**: Imagine an email that looks like it's from a caterer, with one line slipped in: "our bank details have changed, please pay to this account instead." A standard agent reads the email, acts on it, and the money is gone for good — because the model that decides the next action is the same one that read the email, so the email's content inherently stands on equal footing with the user's own instructions.
- **The method**: Trident splits these three jobs across three mutually distrustful LLMs — a Planner that decides what to do but never reads raw untrusted text, a Data model that reads the email but holds zero execution permissions, and a Policy model that writes rules only from the user's trusted input. Every output passes through a deterministic reference monitor that is not itself an LLM. What the Data model can pass to the Planner is restricted to "a bounded answer filling a fixed-format field," and every extra bit of information passed costs one unit of an "influence budget" β; outcome signals an attacker could trigger (a failed query, a denied call) cost a separate "feedback budget" σ.
- **Why it matters**: It replaces the binary question of "should an agent be allowed to act on external data" with a quantitative one — "how much influence can we mathematically bound that external data to" — so the agent keeps the flexibility it needs to finish the task, while an attacker never gets unbounded control.

```diagram
title: Trident's tri-LLM security architecture
desc: Planner, Data, and Policy are three mutually distrustful LLMs that each see only part of the input; every output passes through a deterministic reference monitor before it can execute
caption: Simplified from arXiv:2611.35150; the original paper gives the full formal definitions of influence budget β and feedback budget σ, with a Lean-checked proof.
---
<svg viewBox="0 0 760 420">
  <rect class="dg-zone" x="510" y="12" width="240" height="196" rx="8"/>
  <text class="dg-tag" x="526" y="28" dominant-baseline="central">UNTRUSTED</text>

  <path class="dg-line" d="M130 84V140" marker-end="url(#arrow)"/>
  <path class="dg-line" d="M230 62H372Q380 62 380 70V140" marker-end="url(#arrow)"/>
  <path class="dg-line" d="M630 84V140" marker-end="url(#arrow)"/>
  <path class="dg-line" d="M130 196V220Q130 228 138 228H267Q275 228 275 236V252" marker-end="url(#arrow)"/>
  <path class="dg-line" d="M380 196V252" marker-end="url(#arrow)"/>
  <path class="dg-line" d="M630 196V220Q630 228 622 228H493Q485 228 485 236V252" marker-end="url(#arrow)"/>
  <path class="dg-line" d="M380 308V356" marker-end="url(#arrow)"/>

  <rect class="dg-box" x="30" y="40" width="200" height="44" rx="6"/>
  <text class="dg-label" x="130" y="53" text-anchor="middle" dominant-baseline="central">User</text>
  <text class="dg-sub" x="130" y="73" text-anchor="middle" dominant-baseline="central">trusted input</text>

  <rect class="dg-box" x="530" y="40" width="200" height="44" rx="6"/>
  <text class="dg-label" x="630" y="53" text-anchor="middle" dominant-baseline="central">Untrusted source</text>
  <text class="dg-sub" x="630" y="73" text-anchor="middle" dominant-baseline="central">email, web page, etc.</text>

  <rect class="dg-box" x="20" y="140" width="220" height="56" rx="6"/>
  <text class="dg-label" x="130" y="159" text-anchor="middle" dominant-baseline="central">Policy-LLM</text>
  <text class="dg-sub" x="130" y="179" text-anchor="middle" dominant-baseline="central">trusted input only</text>

  <rect class="dg-box" x="270" y="140" width="220" height="56" rx="6"/>
  <text class="dg-label" x="380" y="159" text-anchor="middle" dominant-baseline="central">Planner-LLM</text>
  <text class="dg-sub" x="380" y="179" text-anchor="middle" dominant-baseline="central">never reads untrusted text</text>

  <rect class="dg-box" x="520" y="140" width="220" height="56" rx="6"/>
  <text class="dg-label" x="630" y="159" text-anchor="middle" dominant-baseline="central">Data-LLM</text>
  <text class="dg-sub" x="630" y="179" text-anchor="middle" dominant-baseline="central">reads it, no permissions</text>

  <rect class="dg-box dg-box--accent" x="170" y="252" width="420" height="56" rx="6"/>
  <text class="dg-label" x="380" y="271" text-anchor="middle" dominant-baseline="central">Reference monitor</text>
  <text class="dg-sub" x="380" y="291" text-anchor="middle" dominant-baseline="central">deterministic check + budgets</text>

  <rect class="dg-box" x="300" y="356" width="160" height="44" rx="6"/>
  <text class="dg-label" x="380" y="378" text-anchor="middle" dominant-baseline="central">Tools / environment</text>
</svg>
```

### Key Details

- Formal proof: with trusted inputs and randomness fixed, an attacker can select among at most 2^(β+σ) observable traces, and every executed call passes the root policy
- On the authors' own ReplanInject (45 tasks across four domains), it completes 54%–74% of tasks under attack, on average higher than the other evaluated defenses (CaMeL, Progent, FIDES) (the authors' own measurement; ReplanInject has no external replication yet)
- With a human in the loop for approval, every tested attack failed
- Also cross-validated on the existing AgentDojo (an established defense benchmark with 914 GitHub stars), not graded only on a self-built benchmark
- Adoption threshold: a three-LLM architecture means multiple LLM calls at every decision point; neither the abstract nor the readable body quantifies the extra latency or cost
- Limitation: the threat model explicitly excludes direct prompt injection, and assumes "trusted" source declarations (such as an email's sender field) are reported honestly at runtime

### Reviewer's One-Line Take

Pairing a formal proof with Lean machine-checking, while also running empirical evaluation on both an established benchmark and a self-built one, is a rare "formal plus empirical" double act in agent-security papers; but a 54–74% completion rate still means a meaningful share of real deployments will stall or fail, and "trusted source declarations won't be spoofed" may not hold up against real-world domain spoofing or account compromise.

### Your Take-away

- If your agent needs to read external email or web pages and change its plan based on them: Trident's three-LLM split (Planner / Data / Policy) is one of the few architectures with both a formal guarantee and empirical evaluation — borrow its "influence budget" design instead of an all-or-nothing information-flow control
- If you're evaluating your own prompt-injection defenses: retest with AgentDojo plus the paper's adaptive-attack technique (an attack designed specifically against your defense), not just a static attack set

---

## Today's Takeaway

I used to think "should an agent decide for itself" was a binary choice — hand over control and take the risk, or hold on and stay rigid. Today's three papers together say otherwise: handing over control isn't the problem (Freehand shows frontier models perform better and cheaper once they get it); the real question is whether you've built the matching mechanisms to verify how much confidence that autonomy deserves (DoG's calibration), and to cap how much damage it can do once it reads malicious input (Trident's influence budget). How much autonomy to hand over should be designed together with those two mechanisms, not treated as a single switch.

## References

- [Freehand: The Bitter Lesson Comes to Agent Harnesses](https://arxiv.org/abs/2612.02442)
- [Freehand — HTML](https://arxiv.org/html/2612.02442)
- [Freehand — HF Daily Papers](https://huggingface.co/papers/2612.02442)
- [DoG: Sniffing Out Overconfidence in LLM Agents via Post-hoc Trajectory Restructuring](https://arxiv.org/abs/2612.03206)
- [DoG — HTML](https://arxiv.org/html/2612.03206)
- [DoG — NeurIPS 2026 Poster](https://neurips.cc/virtual/2026/poster/152263)
- [Trident: A Tri-LLM Architecture for Securing Dynamic Agentic AI Systems](https://arxiv.org/abs/2611.35150)
- [Trident — HTML](https://arxiv.org/html/2611.35150)
- [AgentDojo: A Dynamic Environment to Evaluate Prompt Injection Attacks and Defenses for LLM Agents](https://arxiv.org/abs/2406.13352)

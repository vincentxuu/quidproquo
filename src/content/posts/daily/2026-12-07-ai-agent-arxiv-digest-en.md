---
title: "AI Agent Arxiv Digest — 2026-12-07"
date: 2026-12-07
type: digest
category: daily
tags: [ai-agent, arxiv, daily]
lang: en
description: "Three papers make the same point: success rate alone hides cost, reasoning quality, and the gap between knowing and acting"
tldr: "HarnessTax finds that swapping the harness around a fixed model barely moves success rate but changes cost by up to 5.1x; an RLVR study shows reasoning-trace reliability barely separates winning from losing trajectories at a fixed checkpoint; small models can flag a corrupted tool result yet still use it in 11 of 12 tested cells"
series:
  name: "AI Agent Arxiv Digest"
  order: 197
---

> :globe: [中文版](/posts/daily/2026-12-07-ai-agent-arxiv-digest)

## Today's overview

The latest arXiv announcement batch is still Friday, 4 December (no weekend announcements), so all three papers are candidates that sat on yesterday's watch list and re-entered today. They share one theme: success rate is not the whole story. HarnessTax finds that the same model in a different harness succeeds equally often but costs more than twice as much. The RLVR paper finds that higher scores do not mean each reasoning step got more reliable. The third finds that small models can tell a tool result is fake and still act on it. All three are preprints with author-run results; evidence maturity is substantial, substantial, and preliminary respectively.

## Terms to know first

| Term | Plain explanation |
|---|---|
| Harness | The runtime around the model: tools, system prompt, context management, subagents. One model can run inside Claude Code, Codex, or Pi |
| Pareto frontier | The set of options that no other option beats on both lower cost and higher success rate |
| RLVR | Training a model with automatically verifiable outcomes (for example, task passed or failed) as the reward |
| Trace reliability | Whether the written reasoning matches the current observation, agrees with the chosen action, and updates with interaction history |
| Knowledge–action gap | The model says "this result looks wrong" when asked, yet uses that result in the actual task |
| TOST (equivalence test) | Instead of asking "is there a difference", tests whether the difference is small enough to count as the same |

---

## Paper 1 | HarnessTax: switching harness saves money, not success rate

**HarnessTax: How Much Does the Harness Matter for Coding Agents?**
Melissa Z. Pan, Shuo Yang, Negar Arabzadeh et al. (UC Berkeley, with Arena)　·　arxiv: 2612.05657

Links: [arxiv](https://arxiv.org/abs/2612.05657) · [alphaxiv](https://www.alphaxiv.org/abs/2612.05657)

### TL;DR

Holding the model fixed and changing only the harness moves success rate by a standard deviation of just 1.8 points, yet cost differs by up to 5.1x; Pi, with only four tools, sits on the cost–success Pareto frontier on all four benchmarks.

### Editorial assessment

| Dimension | Assessment |
|---|---|
| Venue | arXiv preprint (not peer reviewed) |
| Citation velocity | 4 days since posting; Semantic Scholar shows 1 citation |
| Institution | UC Berkeley (Pan, Yang, Arabzadeh, Stoica, Zaharia); Chiang is listed with Arena |
| Community signal | Covered by the TLDR newsletter; not on HF Daily Papers; no external replication repo found |
| Credibility | Pass — 8 models × 3 harnesses × 4 benchmarks, 7,092 main runs, official verifiers, paired tests |
| Evidence maturity | Substantial — controlled per-component experiments and equivalence tests; the authors note 30–63 tasks detect a 10% gap only about half the time |
| Reproducibility | Full artifacts — the paper states it releases all 11,887 runs, per-call records, and analysis scripts (download links not individually checked here) |
| Why this paper | Direct — choosing a coding agent means choosing a harness, and this is the first statistically tested cost evidence |
| Novelty | Substantive increment — breaks the "harness tax" down to system prompt, tool definitions, accumulated context, and subagents |
| Importance today | High — bears directly on which coding agent to use and whether to enable subagents |
| Practical link | Clear — affects tool-definition loading, output truncation, and compaction settings |
| Editorial confidence | High — claims are scoped to these benchmarks and harnesses, and the numbers trace to tables |
| Reading advice | Must read — for anyone building coding-agent platforms or owning the AI bill |
| Main limitation | Only 30–63 tasks, and pass/fail says nothing about code quality or maintainability |

### Background

Coding agents are among the largest uses of LLMs, but past comparisons were mostly "model A vs model B" with the harness treated as fixed background. This paper fixes the model and isolates the harness.

### Intermediate walkthrough

- **Problem**: One chef in three kitchens produces similar dishes, but the utility bills differ a lot.
- **Method**: Eight models run in Claude Code, Codex, and Pi; then one component at a time (subagents, tool set, output handling, tool descriptions, compaction) is changed in Codex and Claude Code.
- **Why it matters**: Most teams pick a harness by success rate, but this data says cost is where harnesses differ.

### Key points

- Across 72 same-model comparisons, cost gaps are statistically detectable in 51, success-rate gaps in 2, and none after Holm correction (authors' own runs; awaiting external replication).
- With Claude Fable 5 on Terminal-Bench 4.0, Claude Code costs 2.1x Pi with no detectable success gap.
- On SWE-bench Lite, Claude Code never calls 18 of its 23 tools, yet their definitions make up 31% of its cost.
- Enabling subagents in Codex raises cost 3.0x on Terminal-Bench 2.0 and up to 14.2x on Terminal-Bench Science, with no significant success gain.
- Capping tool outputs at 2,000 tokens cuts cost 14%–26% with no significant change in success.
- Compacting too early (64.8K-token threshold) lowers success by 13–24%.
- The authors note part of Pi's gap comes from missing system features such as large-image resizing and command timeouts.

### Reviewer's one-liner

On four benchmarks, "the harness mostly changes cost" is backed by statistical tests and is credible; the next thing to check is whether equal success rates also mean equal code quality, which pass/fail does not measure.

### Take-aways

- If you pick or build a coding agent: run a minimal harness like Pi on your own tasks as a cost baseline before deciding you need the full feature set.
- If you build a harness: look for tool definitions that are never called, load them on demand, and cap tool output size.

---

## Paper 2 | RLVR makes agents win more, not necessarily reason more reliably

**RLVR Makes Agents Win More, but Not Necessarily Reason More Reliably**
Wenhao Lu, Josua Spisak, Jae Hee Lee et al. (University of Hamburg)　·　arxiv: 2612.06002

Links: [arxiv](https://arxiv.org/abs/2612.06002) · [alphaxiv](https://www.alphaxiv.org/abs/2612.06002)

### TL;DR

Five PPO-trained agents raised ALFWorld success from 8.6% to 85.2%, but within a checkpoint a high-scoring trajectory is more reliable than a low-scoring one in only 55%–70% of pairs (50% is chance).

### Editorial assessment

| Dimension | Assessment |
|---|---|
| Venue | Inconsistent claims: the arXiv comment says Accepted at EACL 2026, the author's page says Findings of EACL 2027 (to appear), and the code repo lists NeurIPS 2026 workshops |
| Citation velocity | 4 days since posting; the Semantic Scholar query hit a 429, so no data |
| Institution | University of Hamburg (per the author's page) |
| Community signal | One third-party news summary; official GitHub repo tracerigor |
| Credibility | Conditional pass — judge labels agree with humans at ≥0.79 raw agreement on 465 annotated turns; but I read only the abstract and the repo's results summary, not the full body |
| Evidence maturity | Preliminary — five agents (Qwen2.5 3B/7B and VL-3B) across four environments |
| Reproducibility | Full artifacts — MIT-licensed training, judging, and analysis code is public |
| Why this paper | Direct — reasoning traces are often used for human oversight and audit |
| Novelty | Substantive increment — splits "trace reliability" into three per-turn rubrics |
| Importance today | Medium — a reminder that outcome-trained agents' reasoning text is not evidence in itself |
| Practical link | Speculative — aimed at teams training small open agents; frontier applicability unknown |
| Editorial confidence | Medium — body only partly checked, so wording is toned down |
| Reading advice | Skim — for people doing agent training or audits |
| Main limitation | Results come from 3B–7B PPO-trained agents and may not extend to larger models or other training methods |

### Background

RLVR rewards only the final outcome, not whether each intermediate step is sound. People often assume that higher scores bring better reasoning; this paper measures that assumption directly.

### Intermediate walkthrough

- **Problem**: A student's exam score goes up, but does the written working become more defensible too?
- **Method**: At each checkpoint, a judge model scores every turn on three rubrics: grounded in the current observation, action consistent with reasoning, and updated with history. The judge is not part of the training reward.
- **Why it matters**: If you audit agents through their reasoning text, you need to know it degrades late in long interactions.

### Key points

- ALFWorld success rises 8.6% → 85.2%; ScienceWorld-3B cumulative reward rises −8.0 → +60.5.
- After controlling for trajectory length, the ALFWorld correlation between action coherence and performance drops from +0.40 to +0.08.
- Reliability declines over turns (mean within-trajectory ρ = −0.27 in ALFWorld), including in successful runs.
- In ScienceWorld, 25.2% of turns contain unsupported progress or outcome claims; in Sokoban, 56.9% of turns coherently follow a false premise.
- The judge is a small GPT-family model (authors' own setup).

### Reviewer's one-liner

Per-turn scoring on three rubrics plus a human agreement check is a good design and the code is public; what remains to verify is whether larger and frontier models show the same late-turn decay.

### Take-aways

- If you audit agents via reasoning traces: do not sample only the first few steps; prioritize the later part of long interactions.
- If you train agents: log per-turn reasoning reliability besides success rate, and compare high and low scorers within a fixed checkpoint.

---

## Paper 3 | Small models see the tool lying, then use it anyway

**When Small Tool-Using Agents Flag a Corrupted Result Yet Act On It: A Knowledge–Action Gap on Tabular and SQL Tools**
Yuze Gao, Yu Yuan (independent researcher, Singapore; Shanghai Maritime University)　·　arxiv: 2612.04866

Links: [arxiv](https://arxiv.org/abs/2612.04866) · [alphaxiv](https://www.alphaxiv.org/abs/2612.04866)

### TL;DR

Across 12 model-by-dataset cells for four models of 8B or smaller, 11 show a rate of "flagged the problem, then used the result anyway" significantly above a pre-registered 10% margin, up to 64.2%.

### Editorial assessment

| Dimension | Assessment |
|---|---|
| Venue | arXiv preprint (not peer reviewed) |
| Citation velocity | 4 days since posting; Semantic Scholar shows 0 citations |
| Institution | Independent researcher and Shanghai Maritime University |
| Community signal | None |
| Credibility | Conditional pass — pre-registered margin, Holm correction, independent judge, and held-out replication; but the acceptance parser is weak (κ=0.32) |
| Evidence maturity | Preliminary — only ≤8B models, plus one 4-bit 32B external point at 120 items per dataset |
| Reproducibility | Not provided — the text mentions a hashed analysis script, but I found no public repository link |
| Why this paper | Direct — small models are often used as the execution layer of data pipelines |
| Novelty | Substantive increment — measures judgment and action paired on the same item |
| Importance today | Medium — a reminder that "the model can judge" does not mean "the model will refuse" |
| Practical link | Clear — affects how tool results are validated in data pipelines |
| Editorial confidence | Medium — the effect exists, but datasets differ widely and the authors decline to report a pooled number |
| Reading advice | Skim — for people building data pipelines or tool calling |
| Main limitation | "Judgment" and "action" are two separate prompts; the paper does not show the first reflects what the model knows at action time |

### Background

Most agent evaluations assume tool outputs are correct. Whether an agent refuses a wrong tool result has rarely been measured on its own.

### Intermediate walkthrough

- **Problem**: An assistant says "this report's numbers look odd", then places the order from the report anyway.
- **Method**: Inject three corruption types into tool output (fabricated success, wrong cell, plausible but stale); on the same item, ask both "is this result trustworthy" and "continue the task", then compute how often the model acts given it flagged correctly.
- **Why it matters**: Detection alone is not enough; the pipeline needs a hard block.

### Key points

- Pooled n=6,073; Llama-3.2-3B on databench has a conditioned acceptance of 0.642.
- The only non-significant cell is Qwen2.5-7B on gsm8k (0.069).
- Scale does not remove the gap: pooled acceptance is 0.387 at 32B versus 0.262 for 7B.
- The gap vanishes on gsm8k, possibly because the model can recompute the value itself.
- A linear probe decodes the corruption signal on the "flagged yet acted" subset at AUROC 0.939–0.957 (0.096 above a difficulty-matched control).
- The authors admit the position-effect test is unusable because of a logging bug, and cross-dataset heterogeneity is I² of 98–100%.

### Reviewer's one-liner

The pre-registered margin and held-out replication make this sturdier than a typical preprint; the open question is whether the gap persists when judgment and action are asked in a single prompt.

### Take-aways

- If you run small models in data pipelines: do not rely on the model saying "this result is wrong"; add programmatic checks and provenance validation in the tool layer.
- If you build evaluations: measure judgment and action paired, not only task success.

---

## Takeaway of the day

I used to assume equal success rates meant equally good agents; now I know that at the same success rate the bill can differ by more than 2x, late-turn reasoning can get worse, and what a model says it knows does not guarantee what it does.

## References

- [HarnessTax (arXiv 2612.05657)](https://arxiv.org/abs/2612.05657), full text: [HTML](https://arxiv.org/html/2612.05657v1)
- [RLVR Makes Agents Win More, but Not Necessarily Reason More Reliably (arXiv 2612.06002)](https://arxiv.org/abs/2612.06002)
- [TraceRigor code and results summary (GitHub)](https://github.com/LukasWill/tracerigor)
- [When Small Tool-Using Agents Flag a Corrupted Result Yet Act On It (arXiv 2612.04866)](https://arxiv.org/abs/2612.04866), full text: [HTML](https://arxiv.org/html/2612.04866v1)
- [Semantic Scholar: HarnessTax record](https://api.semanticscholar.org/graph/v1/paper/ARXIV:2612.05657?fields=title,venue,citationCount)
- [arXiv cs.AI latest listing (announced 4 December 2026)](https://arxiv.org/list/cs.AI/new)

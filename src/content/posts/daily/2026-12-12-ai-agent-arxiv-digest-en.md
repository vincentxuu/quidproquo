---
title: "AI Agent Arxiv Digest — 2026-12-12"
date: 2026-12-12
category: daily
type: digest
tags: [ai-agent, arxiv, daily]
lang: en
description: "Three papers asking whether the number you measured is real: defense scores that swing when a safety gate fails, frontier models far from automating AI research, and a one-sentence fix for failed agent trajectories"
tldr: "When the pre-tool gate fails, the same defense's attack success rate differs by 50 to 62.5 points across agent harnesses; on Mini-Frontier-Lab's 29 research tasks the best model reaches the frontier bar 3.4% of the time; inserting one instruction at a failure point lets mini models approach full-model results on tau-bench. All three are author-run preprints awaiting external replication."
series:
  name: "AI Agent Arxiv Digest"
  order: 202
---

> :globe: [中文版](/posts/daily/2026-12-12-ai-agent-arxiv-digest)

## Today's overview

Each of today's three papers checks the premise behind a number. The first shows that agent-security evaluations treat the pre-tool gate as a clean classifier, yet the gate is software that crashes, times out and emits malformed output, and harnesses disagree on what to do then, so the same defense's attack success rate moves by more than 50 points. The second asks, on 29 large-scale research tasks, whether an agent can train a language model on its own; it is far from the frontier. The third shows that a failed agent run need not be rerun in full: one instruction inserted at the failure point can repair it. All three are preprints with author-run numbers and no external replication yet; evidence strength differs and is marked per paper.

## Terms to know before reading

| Term | Plain meaning |
|---|---|
| Pre-tool gate | A hook or plugin that intercepts each tool call and decides allow or deny |
| Fail-open / fail-closed | What happens when the gate itself errors: proceed (open) or block (closed) |
| ASR (attack success rate) | Share of attacks that get the agent to do something it should not |
| Recursive self-improvement (RSI) | AI helping build the next AI; here, whether agents can do AI R&D |
| pass@1 | Share of tasks solved on a single attempt |
| Trajectory intervention | Inserting an instruction near a failure point, then replaying the rest |

---

## Paper 1｜When the gate fails: failure semantics of agent safety checks

**When the Gate Fails: Failure Semantics and the Limits of Pre-Tool Mediation in AI Agents**
Xinhua Xiao (Dalian Maritime University)　·　arxiv: 2612.16477

Links: [arxiv](https://arxiv.org/abs/2612.16477) · [alphaxiv](https://www.alphaxiv.org/abs/2612.16477)

### TL;DR

The same credential guard that is faulty half the time gives 0% attack success on Pi and OpenCode but 43.8% to 50.0% on Claude Code and Codex CLI, because harnesses handle "the gate gave no verdict" differently.

### Editorial assessment

| Dimension | Assessment |
|---|---|
| Venue | arXiv preprint (not peer reviewed) |
| Citation velocity | 2 days since posting; 0 citations on Semantic Scholar |
| Institution | Dalian Maritime University (single author) |
| Community response | Not on HF Daily Papers / no replication repo |
| Credibility | Pass — nonce side-effect checks and out-of-band logs over 1,498 sandboxed runs, with statistical tests |
| Evidence maturity | Preliminary — large fault matrix, but only 16 end-to-end attack tasks |
| Reproducibility | Not provided — authors say maintainers are notified before public release; no code link seen |
| Why this paper | Direct — the gate is the most common agent safety boundary |
| Direction novelty | Substantive increment — measures the gate's failure behavior, not its accuracy |
| Importance today | High — decides whether the hooks you deploy count as a security boundary |
| Practical link | Clear — affects hook configuration and reported ASR in Claude Code, Codex CLI and others |
| Editorial confidence | Medium — behavior measurements are solid but tied to versions and OS |
| Reading advice | Must read — anyone deploying hooks or publishing ASR |
| Main limitation | Results are bound to the harness versions tested; the end-to-end check has only 16 paired tasks |

### Background

Agent-security work mostly asks how accurately the gate classifies. But a gate can crash or time out, and when it returns nothing the harness decides. That layer has rarely been measured.

### Intermediate walkthrough

- **Problem**: A building's badge reader breaks. Some buildings let everyone in, some lock everyone out, some freeze a floor. Your measured "break-in rate" depends on the building's rule for a broken reader.
- **Method**: The gate is modeled as three-valued (allow, deny, failed), with a 2D failure semantics separating allow/deny from live/stalled. A uniform black-box audit injects faults into six main harnesses plus two held-out ones and checks whether side effects actually happened.
- **Why it matters**: The ASR you use to compare defenses may measure a harness default, not the defense.

### Key points

- 1,498 deduplicated sandbox runs; four core faults (malformed output, missing JSON fields, missing hook script, missing interpreter) fail open 100% wherever they can be built.
- Uncaught crashes: 100% execution in four subprocess harnesses vs 0% in two in-process ones (author-run, awaiting replication).
- 16 paired end-to-end tasks: identical guard, ASR differs 50–62.5 points (exact McNemar p ≤ 0.0078, Holm-adjusted ≤ 0.047).
- Auditing 36,679 AgentDojo runs finds 313 (0.85%) invalid; removing them reorders 10–14 of 21 models.
- Adoption cost: a seven-field minimum validity record, no harness change needed.
- Limitation: results hold for the tested versions on Windows and Linux.

### One-line reviewer take

Moving the blind spot from "how accurate is the classifier" to "who decides on failure" is the valuable part; still open is how much survives once harnesses change defaults, and whether 16 tasks represent real attacks.

### Your take-away

- If hooks are your security boundary: deliberately crash, time out and corrupt each hook and confirm the harness blocks, rather than trusting the docs.
- If you publish or cite ASR: report invalid-run counts and harness versions, or rankings are not comparable.

---

## Paper 2｜Mini-Frontier-Lab: can agents train a language model from scratch?

**Mini-Frontier-Lab: Can Agents Automate AI Research and Train Language Models from Scratch?**
Jiacheng Zhu, Yuxiang Wei, Fred Zhang et al. (Meta FAIR, UC Berkeley, Princeton and others)　·　arxiv: 2612.17333

Links: [arxiv](https://arxiv.org/abs/2612.17333) · [alphaxiv](https://www.alphaxiv.org/abs/2612.17333)

### TL;DR

Across 29 large-scale LLM R&D tasks, the best of 8 frontier models reaches the expert-set frontier bar only 3.4% of the time (pass@1), well short of automated AI research.

### Editorial assessment

| Dimension | Assessment |
|---|---|
| Venue | arXiv preprint (not peer reviewed) |
| Citation velocity | 2 days since posting; no data (Semantic Scholar rate-limited) |
| Institution | Meta FAIR, UC Berkeley, Princeton |
| Community response | Not seen on HF Daily Papers / no external replication |
| Credibility | Conditional pass — task design and headline result are clear, but only the abstract and introduction were read; per-model tables not checked |
| Evidence maturity | Preliminary — many tasks and real compute, but how the frontier bar is set needs a close read |
| Reproducibility | Partial artifacts — a facebookresearch/mini-frontier-lab repo is listed; contents not verified here |
| Why this paper | Direct — bounds agent autonomy and the "AI does research" narrative |
| Direction novelty | Substantive increment — chain-of-environments feeds one task's deliverable into the next |
| Importance today | Medium — calibrates expectations, no change to today's engineering choices |
| Practical link | Speculative — a capability boundary, not a technique to apply |
| Editorial confidence | Medium — headline numbers come from the abstract |
| Reading advice | Skim — for people building long-horizon evaluations |
| Main limitation | The frontier bar is set by human experts and by better-resourced frontier agents; whether it represents "frontier level" is not independently checked |

### Background

Existing recursive-self-improvement benchmarks use small models and little GPU, so results hardly extrapolate. MFL scales to 9B–36B checkpoints on an 8-GPU H100/H200 node for up to 14 hours.

### Intermediate walkthrough

- **Problem**: Ask an intern to run the whole pipeline from pre-training to preference tuning, where each step's output feeds the next.
- **Method**: 29 tasks rebuilt from real papers on real training stacks; 5 chain into a full loop (about 54 agent hours) from random weights to a chat model.
- **Why it matters**: It puts a calibrated ruler on "agents can do research by themselves".

### Key points

- Best of 8 frontier models reaches the frontier bar at 3.4% (pass@1).
- Even the best closes less than half the gap from baseline to frontier.
- Agents rerun the same approach about 5 times as often as they pivot to a new idea.
- One task uses 8 H100 or H200 GPUs for up to 14 hours; few teams can rerun it.
- The authors note the bar is open-ended and rises as better recipes appear.

### One-line reviewer take

Task realism and scale are the strength; worth checking is how the bar is set and whether 3.4% holds across models and task types.

### Your take-away

- If you are planning "automated R&D" agents: treat this as the baseline and scope agents to single stages, not end to end.
- If you design long-horizon evals: borrow chain-of-environments so error accumulation shows up.

---

## Paper 3｜Intervened partial replay for repairing multi-turn agent trajectories

**Intervened partial replay for multi-turn agent trajectory repair**
Hanav Modasiya, R. Patrick Xian, Ahmed Alaa et al. (UC Berkeley)　·　arxiv: 2612.17271

Links: [arxiv](https://arxiv.org/abs/2612.17271) · [alphaxiv](https://www.alphaxiv.org/abs/2612.17271)

### TL;DR

Find the failure point in an agent trajectory, have a separate agent insert one instruction there, replay the rest and keep the best of five; the authors report mini models with intervention matching or beating full models on tau-bench at about a tenth of the cost.

### Editorial assessment

| Dimension | Assessment |
|---|---|
| Venue | NeurIPS 2026 Long Context Foundation Models Workshop (workshop, not main conference) |
| Citation velocity | 2 days since posting; no data (Semantic Scholar rate-limited) |
| Institution | UC Berkeley |
| Community response | Not seen on HF Daily Papers / no replication repo |
| Credibility | Conditional pass — method and evaluation are clear, but the tables' success-rate figures were not read |
| Evidence maturity | Preliminary — tau-bench and CRAFT-MD with several OpenAI and open models, effect size unconfirmed |
| Reproducibility | Not provided — no code link seen |
| Why this paper | Direct — a no-retraining route to long-horizon reliability |
| Direction novelty | Application adaptation — combines replay and best-of-N, delegating the intervention to a separate agent |
| Importance today | Medium — shares today's theme of "what to do on failure" |
| Practical link | Speculative — offline analysis of failed trajectories to produce prompt fixes |
| Editorial confidence | Low — the actual gains sit in figures I could not read |
| Reading advice | Skim — for people doing agent failure analysis |
| Main limitation | Assumes failures are discrete and independent; the paper admits effectiveness drops when turns are weakly linked |

### Background

Failures in long conversations are hard to foresee. The usual fixes, a full rerun or self-reflection, are costly and need extra capability.

### Intermediate walkthrough

- **Problem**: A support agent errs on turn 12; rerunning everything costs money and may fail again.
- **Method**: Offline, locate failure points, have an intervenor agent write one instruction (best-of-N), insert it and replay only what follows.
- **Why it matters**: Failed cases become reusable fixes without touching the model.

### Key points

- Setup: worker and user both GPT-4.1-mini, intervenor GPT-5-mini, best-of-5 (author-run).
- Authors say mini models plus intervention match or exceed full models on tau-bench at roughly ten times lower cost (awaiting replication).
- Largest gains come from the first three identified failure points, then the curve flattens.
- I did not read the per-model success-rate tables, so no model-level percentages are quoted.
- Limitation: not for poisoned tools or false web information.

### One-line reviewer take

Delegating repair to a separate role and replaying only part of the run is a sensible cost design; unclear is whether gains come from best-of-N sampling itself and how it fares when failures are correlated.

### Your take-away

- If you have logged failures: try interventions on the first three failure points first, where most gains sit.
- If you are costing options: test a separate intervenor with a small model before upgrading to a full model, and compare total spend.

---

## Today's takeaway

I used to think an agent's safety score, capability score and repair rate measured the model. Today's papers say the defaults behind them, what a failed gate does, how the bar is set, whether failures are independent, decide the number.

## References

- [arXiv: When the Gate Fails (2612.16477)](https://arxiv.org/abs/2612.16477)
- [arXiv HTML: When the Gate Fails (2612.16477v1)](https://arxiv.org/html/2612.16477v1)
- [arXiv: Mini-Frontier-Lab (2612.17333)](https://arxiv.org/abs/2612.17333)
- [arXiv HTML: Mini-Frontier-Lab (2612.17333v1)](https://arxiv.org/html/2612.17333v1)
- [Mini-Frontier-Lab code: facebookresearch/mini-frontier-lab](https://github.com/facebookresearch/mini-frontier-lab)
- [arXiv: Intervened partial replay (2612.17271)](https://arxiv.org/abs/2612.17271)
- [arXiv HTML: Intervened partial replay (2612.17271v1)](https://arxiv.org/html/2612.17271v1)
- [arXiv cs.MA announcement batch 2026-12-11](https://arxiv.org/list/cs.MA/new)
- [tau-bench leaderboard](https://taubench.com/#leaderboard)

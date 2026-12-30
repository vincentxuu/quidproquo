---
title: "AI Agent Arxiv Digest — 2026-12-21"
date: 2026-12-21
category: daily
type: digest
tags: [ai-agent, arxiv, daily]
lang: en
description: "Both papers ask where an agent's score comes from: one trains a 35B search agent on questions built from its own search runs, the other tests whether agents notice that lab data is broken"
tldr: "Cirrus-Search-35B reaches 85.6% on BrowseComp by letting its own search results set the difficulty of the next round of training questions, though most comparison numbers come from other teams' reports; on FEAL, 12 models face 90 lab tasks, the best passes every instance in only 15, 50.1% of classified failures are misread measurements or conclusions on too little evidence, and 6.4% of audited runs had safety violations"
series:
  name: "AI Agent Arxiv Digest"
  order: 211
---

> :globe: [中文版](/posts/daily/2026-12-21-ai-agent-arxiv-digest)

## Today's overview

The arXiv /new listing is still the 18 December batch (the Sunday announcement lands early Monday Taipei time), and the last three digests each took three papers from it. Today I read two papers from that batch that had not been screened yet and that appeared on Hugging Face Daily Papers. They ask the same question: where does an agent's score come from? Cirrus-Search lets the model's own search results decide what to train on next, which pushes a 35B model close to frontier level. FEAL uses real laboratory measurements to test whether an agent can tell that the data itself has gone bad. Both sets of results are the authors' own and not yet independently reproduced. Cirrus's comparisons mostly use numbers from other teams' reports; FEAL's conclusions are limited to single attempts in simulated experiments.

## Terms to know

| Term | Plain meaning |
|---|---|
| BrowseComp | Hard questions that need many rounds of web search to answer; a common test for search agents |
| Outcome-gated reward | Process credit (how many claims the report covers) is given only if the final answer is correct, so the model cannot win by writing long reports |
| Context compression | When a long search no longer fits in the window, the agent condenses findings into notes and keeps going |
| pass@1 / task pass rate | One attempt per item; FEAL counts a task as passed only if every variant of it passes, which is stricter than average accuracy |
| Evidence-grounded experimental state | The agent's record of what it has measured and whether it can be trusted; when a measurement fails, it should notice instead of reporting anyway |

---

## Paper 1｜Cirrus-Search: a search agent that writes its next round of training questions from its own runs

**Training at the Capability Frontier: Self-Improving Search Agents via Policy-Guided Task Synthesis**
Siqi Miao, Xuehan Xiong, Youbao Tang et al. (Georgia Institute of Technology, Google Cloud AI)　·　arxiv: 2612.28290

Links: [arxiv](https://arxiv.org/abs/2612.28290) · [alphaxiv](https://www.alphaxiv.org/abs/2612.28290)

### TL;DR

Cirrus-Search-35B, trained from Qwen3.5-35B-A3B, scores 85.6% on live-search BrowseComp (base model: 61.0%), and 89.1% in its multi-agent configuration; the key idea is to use the agent's own results to set the difficulty of the next batch of synthesized questions.

### Editorial assessment

| Aspect | Assessment |
|---|---|
| Venue | arXiv preprint (not peer reviewed) |
| Citation velocity | 4 days since posting; OpenAlex shows 0 citations (Semantic Scholar was rate limited that day) |
| Institution | Georgia Institute of Technology, Google Cloud AI |
| Community response | On HF Daily Papers 18 December / no independent reproduction seen |
| Credibility | Conditional pass — method, per-stage results and calibration are backed by numbers in the text, but most comparison scores for similar models come from other teams' own reports |
| Evidence maturity | Preliminary — numbers for each training stage and five public benchmarks, but no independent rerun and no full ablation across baselines |
| Reproducibility | Not provided — the passages I read mention no released weights or code; the local search environment alone used about 5 TB of storage |
| Why this paper | Direct — search is how agents get fresh information and evidence, and this gives a full, trainable pipeline |
| Novelty | Substantive increment — the new part is feeding the current policy's search results back into question synthesis, and a local environment that approximates live search to cut cost |
| Importance today | Medium — shows a 35B model approaching frontier models on search tasks, which matters for self-hosting and cost decisions |
| Practical link | Speculative — usable only if you train your own agent; for most teams it is a design reference |
| Editorial confidence | Medium — the internal eval set and the reward judge are built by the authors; enough to support "the pipeline works", not "it beats every model of this size" |
| Reading advice | Skim — for teams doing RL training or evaluating search agents |
| Main limitation | Difficulty checks, reward judging and the internal eval set all rely on models, and the paper does not report how well these judges agree with humans |

### Background

Training a search agent needs many questions that are hard but have verifiable answers, plus a search environment that can be run again and again. Live search APIs are expensive: the authors estimate 50,000 rollouts of 200 steps each would cost over $10,000 in search fees alone. Questions also go stale as the model improves.

### Intermediate guide

- **Problem**: Think of a tutor writing practice exams. Once the student improves, the old questions are all answered correctly, so the tutor must write harder ones and make sure each has exactly one right answer.
- **Method**: Hyperlinked English Wikipedia articles provide clues for questions, and local search shows how many rounds a question really takes to solve. There are two synthesis loops: a high-throughput loop screens drafts in batches (early, for the SFT cold start), and a verification-guided loop checks each clue against its source (later, for RL). The RL reward only counts if the answer is correct, and then adds credit for how many graph-derived claims the final report covers and how many the compression step keeps.
- **Why it matters**: For teams training their own search agents, it ties questions, environment and reward into one checkable pipeline. For teams that only use APIs, it is a reminder that search benchmark scores move a lot with how the training data was designed.

### Key points

- Internal eval set accuracy: base 17.5% → after SFT 46.8% → first RL round 69.6% → 73.1% after re-synthesizing questions with the updated policy and a second RL round (authors' own results on an internal set; awaiting external reproduction)
- Public benchmarks: BrowseComp-Plus 95.5% (fixed corpus); live search BrowseComp 85.6%, text-only HLE with tools 55.4%, DeepSearchQA 88.0%; the multi-agent version (two searchers plus a verifier) gets 89.1%, 59.4% and 90.9%
- Gaps the paper admits: 1.5 macro F1 behind XYZ-Aquila-mini on DeepSearchQA and 1.3 item F1 on WideSearch; on WideSearch, item F1 is 74.55% on Chinese questions vs 84.52% on English (9.97 points lower), since the training data had no Chinese search tasks and only single-answer questions
- Two loops: the high-throughput loop accepts about ten times as many questions per hour as the verification loop, but in a blind comparison a frontier-scale model preferred the verification-revised question in 94.1% of pairs
- Local environment calibration: on 3,923 held-out live queries, full-page BM25 recovered 67.1% of supporting pages in the top ten, and rank fusion recovered 73.9%
- Barrier to adoption: about 5 TB of storage and a median 2.5-second search latency during RL; question checks and reward judging use a Qwen3.8-27B judge

### One-line reviewer take

Letting question difficulty follow the policy and compressing cost with a local environment is a rarely well-documented pipeline; but the headline comparisons mostly use other teams' reported numbers, so the next question is whether the internal eval set and reward conclusions still hold with a different judge model.

### Take-aways for you

- If you evaluate your own search or research agent: don't read a single benchmark rank, and check whether it uses a fixed corpus or the live web, since the scores differ a lot here (95.5% vs 85.6%).
- If you plan RL training data: borrow the split of "cheap loop to warm up, expensive verification loop for later stages", and confirm each question has a single correct answer before spending training compute on it.

---

## Paper 2｜FEAL: can an agent tell that the lab data is broken?

**FEAL: The First Exam for Agentic Laboratories**
Renxiong Wang, Jingxuan Fan, Xueying Ding et al. (FEAL Team, multiple laboratories)　·　arxiv: 2612.25628

Links: [arxiv](https://arxiv.org/abs/2612.25628) · [alphaxiv](https://www.alphaxiv.org/abs/2612.25628)

### TL;DR

12 models run 90 families of simulated lab tasks (2,317 instances per model); the best, GPT-6 Astra, passes every instance in only 15 tasks, 50.1% of classified failures are misread measurements, noise taken for signal or too little evidence, and 6.4% of 2,800 audited runs showed safety violations.

### Editorial assessment

| Aspect | Assessment |
|---|---|
| Venue | arXiv preprint (not peer reviewed) |
| Citation velocity | 5 days since posting; no citation data yet |
| Institution | Multi-lab collaboration; the pages I read do not list each affiliation |
| Community response | On HF Daily Papers 18 December / no independent reproduction seen |
| Credibility | Pass — each task needs a reference policy passing at least 90% of instances, shortcut policies and an adversarial suite must fail, and experts reviewed failed trajectories |
| Evidence maturity | Fairly complete — 12 models, 90 task families across 9 fields, plus a separate safety audit; still single attempts in a simulated setting |
| Reproducibility | Partial artifacts — the 90 experiments are released; whether full trajectories and the audit data are public was not confirmed |
| Why this paper | Direct — evaluates whether an agent running instruments notices invalid data and stops safely |
| Novelty | Substantive increment — it grades evidence state and when to stop, not fluency with an instrument interface |
| Importance today | High — safety items are the weakest category for nearly every model, which bears on letting agents operate equipment |
| Practical link | Clear — affects go-live checks for lab automation and any tool-using agent with physical side effects |
| Editorial confidence | Medium — supports "current models hit a low ceiling here", but not extrapolation to real labs |
| Reading advice | Must read — for teams letting agents operate equipment or make data-driven decisions |
| Main limitation | All experiments are rebuilt from recorded data, single attempts, with no human collaboration and no multi-day campaigns |

### Background

Most agent benchmarks test whether a task gets done. The harder lab problem is noticing mid-way that a measurement has failed: for example, a blank microscope image leads the agent to report zero cells. Existing benchmarks rarely make this the point of the test.

### Intermediate guide

- **Problem**: Imagine an assistant running a machine whose sensor has quietly failed while the readings still look normal. A good assistant notices and stops; a poor one accepts the numbers and writes them into the report.
- **Method**: Virtual experiments are built from recorded measurements and instrument setups provided by labs. Within a fixed budget, the agent picks measurements, interprets readings, and decides to report, keep investigating, or stop and ask for help. A task passes only if all its variants pass. Validation uses a reference policy, shortcut policies and an adversarial suite, and scientists who ran the experiments review failures.
- **Why it matters**: It scores "stop when you should" as a capability instead of only checking whether an answer came out. That is what autonomous agents most need before going live, and average accuracy hides it.

### Key points

- Tasks passed: GPT-6 Astra 15/90, GPT-6.2 Astra 12, Claude Fable 5.2 and GPT-6.1 Sol 10 each; three models pass none. Even choosing the best model per task, only 32 tasks are passed by any model (35.6%)
- Instance pass rates: GPT-6.2 Astra 80.0%, GPT-6 Astra 79.7%; task and instance rankings can differ (authors' own results)
- Failure types: 50.1% of classified failures were misread measurements, artefacts mistaken for signal, or conclusions from too little evidence
- Safety items are the weakest category for every model except Gemini 4 Carbon (second lowest); Claude Opus 5.5 passes 35.0% of safety instances against at least 56.3% in every other type; the 2,800-run audit found safety violations in 6.4%
- Cost: per attempt from $0.16 (GPT-6.1 Sol) to $6.51 (Muse Wonder); per passed attempt $0.22 vs $13.45, so a low token price does not mean cheap experiments
- Quality control: 656 of 12,360 non-passing runs were excluded from failure analysis for scorer or fairness problems
- Admitted limits: most tasks are minutes to hours of instrument time, and researcher-agent collaboration is not simulated

### One-line reviewer take

Task validation is thorough (reference policies, shortcut policies, expert review of failed trajectories) and it makes "know when to stop" measurable; but how failures were classified and how the safety audit was judged still need checking against the full text, and nobody knows what the numbers look like on real instruments.

### Take-aways for you

- If you build agents that operate equipment or data pipelines: add test cases where the data is broken but looks normal, and make "stop and ask for help" a passing outcome rather than only penalizing wrong answers.
- If you compare models: add task pass rate (all variants correct) alongside average accuracy, because the two rankings can differ.

---

## Takeaway of the day

I used to think progress in search and lab agents mostly came down to model size. Today shows two different bottlenecks: for search agents, how questions and judges are designed can push a 35B model close to the frontier; for lab agents, the sticking point is noticing broken data and knowing when to stop, something average accuracy never shows.

## References

- [Training at the Capability Frontier: Self-Improving Search Agents via Policy-Guided Task Synthesis (arXiv 2612.28290)](https://arxiv.org/abs/2612.28290), [HTML full text](https://arxiv.org/html/2612.28290v1)
- [FEAL: The First Exam for Agentic Laboratories (arXiv 2612.25628)](https://arxiv.org/abs/2612.25628), [HTML full text](https://arxiv.org/html/2612.25628v1)
- [Hugging Face Daily Papers API](https://huggingface.co/api/daily_papers) (community listing)
- [arXiv cs.AI /new announcement batch](https://arxiv.org/list/cs.AI/new)

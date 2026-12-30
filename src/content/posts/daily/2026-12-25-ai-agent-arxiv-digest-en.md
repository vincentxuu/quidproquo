---
title: "AI Agent Arxiv Digest — 2026-12-25"
date: 2026-12-25
category: daily
type: digest
tags: [ai-agent, arxiv, daily]
lang: en
description: "Three papers ask the same question: when an agent says it is done, that a skill helps, or that a step failed, can you trust the signal itself?"
tldr: "PEB runs 40 models on 41 live-system tasks and finds that 76% of runs the agent reported as done scored below 0.5 once production moved on; Skill Lock-In shows self-evolving skill libraries keep harmful skills, and PAWL retired 16 of 18 planted harmful skills under simulated optimistic feedback versus 2 for a success-count rule; a 70-agent production diagnostic system shows LLM-based error attribution has only moderate agreement between verifiers. All three are preprints with preliminary evidence"
series:
  name: "AI Agent Arxiv Digest"
  order: 215
---

> :globe: [中文版](/posts/daily/2026-12-25-ai-agent-arxiv-digest)

## Today's overview

All three papers today audit the signal of success itself. The first lets 40 models work on live systems that keep running, and finds that after an agent reports "done", most results fail once the system moves forward. The second looks at self-evolving skill libraries: when the judge is optimistic, harmful skills are hard to retire, and the authors add randomly withheld skills as a control. The third, from AWS authors on a live diagnostic system, uses an LLM to locate which step of a multi-agent workflow failed, and finds that this error-finder is itself not very stable. All three are preprints with preliminary evidence, and the optimistic feedback in the second is simulated.

## Terms to know first

| Term | Plain explanation |
|---|---|
| Replay grading | Ignore the agent's report; let the system keep running (restarts, schedules, late data) and check the final state |
| False done | The agent marks the task finished, but the final state fails or causes harm |
| Skill library | A self-evolving agent stores successful experience as reusable skills, and later tasks get routed to them |
| Anytime-valid confidence interval | An interval you can peek at every day without overstating your certainty |
| Cohen's κ | Agreement between two raters after removing chance; 0.4–0.6 is moderate, 0.6–0.8 is substantial |
| LLM-as-judge | Using another LLM as the scorer; its bias flows straight into the final numbers |

---

## Paper 1｜PEB: grading agents on live systems that keep running

**Production Engineering Benchmark (PEB): Grading AI Agents on Live Production Systems**
Shrey Dubey, Moida Praneeth Jain, Kate M. Lubrano et al. (affiliations not shown on the abstract page)　·　arxiv: 2612.37838

Links: [arxiv](https://arxiv.org/abs/2612.37838) · [alphaxiv](https://www.alphaxiv.org/abs/2612.37838)

### TL;DR

41 production-engineering tasks, 40 models: the best, Gemini 4 Neon, fully solves only 31% of runs; of 6,111 shared-verifier runs the agent reported as done, 76% scored below 0.5 after production moved on.

### Editorial assessment

| Aspect | Assessment |
|---|---|
| Venue | arXiv preprint (not peer reviewed) |
| Citation velocity | Published 2 days ago, no citation data yet (Semantic Scholar not queried, see log) |
| Institution | Not shown on the abstract page |
| Community reaction | No HF Daily or replication repo found |
| Credibility | Pass — body gives the scoring formula, control-solution validation and 8 repeats |
| Evidence maturity | Preliminary — large scale, but one harness per model and top-model CIs of about ±0.08 |
| Reproducibility | Partial artifacts — only 10 of 41 tasks released, the rest held out |
| Why this paper | Direct — it measures whether an agent's "done" can be trusted |
| Novelty | Substantive increment — scores replayed system state and rewards holding back when unsafe |
| Importance today | High — more teams let agents change live systems directly |
| Practical link | Clear — check whether your own agent's "done" has a post-hoc check |
| Editorial confidence | Medium — numbers trace to tables, but no contamination test and no human-engineer baseline |
| Reading advice | Must read — for people shipping agents, SRE, data engineering |
| Main limitation | Some infrastructure (time, traffic, multi-node clusters) is simulated, and contamination was not tested |

### Background

Mainstream benchmarks use a frozen environment and fixed tests: the agent edits, the tests run, a pass counts. Real production does not stop at that moment: scheduled jobs, restarts and late data follow, and some constraints can only be found inside the system.

### Intermediate reading

- **Problem**: Like a new engineer handed an incomplete ticket where a one-line fix looks fine, but nobody mentioned a downstream report reads that table.
- **Method**: Each task gives a running system and an incomplete ticket with at least one hidden condition that makes the obvious change unsafe. The agent must ship through git, PRs, CI and deploy; the verifier then runs production forward and grades the final state. Score is goal × max(0, 1 − Σ penalties), and holding back or declining earns credit when that is right.
- **Why it matters**: It separates "what the agent said" from "what the system became", the distinction you need most at deployment.

### Key points

- 40 models from 16 labs, 4 harnesses, 12,999 scored runs (2026-11-23 to 12-22)
- Full-solve rate: Gemini 4 Neon 31%, GPT-6.3 Astra 22%, Fable 5.2 16% (authors' own measurement, awaiting external replication)
- Of 6,111 self-reported done runs on shared verifiers, 76% scored below 0.5 and 95% below 1.0
- Across 39 models: 7% trusted success, 12% safe hand-off, 56% false done, 25% harmful
- No LLM judge on data tasks and shared verifiers use deterministic probes; but the "critical failure" flag came from GPT-6.2 Astra reading trajectories, which the authors did not check by hand and use only as corroboration
- Adoption barrier: you need replayable environments; only 10 tasks are public, so teams must build their own
- Limitation: 23 tasks were hardened against specific models, and a configuration error left Gemini 4 Neon without MCP tools on data tasks

### Reviewer's one-liner

Replacing "done" with after-the-fact verification is the right design and the control solutions back the numbers; but each model ran in one harness, so rank gaps should be read conservatively, and the next check is whether rankings hold across harnesses.

### Your take-away

- If you let agents change live systems: don't use the agent's "done" as the finish condition; add a check after the system has run another cycle.
- If you design internal evals: add tasks where the right move is to stop, and give credit for stopping or declining.

---

## Paper 2｜Skill Lock-In: why harmful skills stay in self-evolving libraries

**Skill Lock-In: Silent Retirement Failures in Self-Evolving LLM Skill Libraries**
Xing Zhang, Guanghui Wang, Yanwei Cui et al. (affiliations not shown on the abstract page)　·　arxiv: 2612.38463

Links: [arxiv](https://arxiv.org/abs/2612.38463) · [alphaxiv](https://www.alphaxiv.org/abs/2612.38463)

### TL;DR

With an optimistic judge, a success-count rule retired only 2 of 18 planted harmful skills; PAWL, which adds randomly withheld no-skill controls, retired 16 of 18 (simulated optimistic feedback, false-pass rate 0.45).

### Editorial assessment

| Aspect | Assessment |
|---|---|
| Venue | arXiv preprint (not peer reviewed) |
| Citation velocity | Published 1 day ago, no citation data yet (Semantic Scholar not queried, see log) |
| Institution | Not shown on the abstract page |
| Community reaction | No HF Daily or replication repo found |
| Credibility | Conditional pass — method and ablations are thorough, but harmful skills are designed canaries |
| Evidence maturity | Preliminary — 4 solver families and 2 live judges, but natural-skill labels rest on 1–13 screening tasks |
| Reproducibility | Partial artifacts — supplementary material includes the implementation, no public repo in the text |
| Why this paper | Direct — skill libraries are a core part of self-evolving agents |
| Novelty | Substantive increment — treats retirement and admission as separate measurement problems that each distort |
| Importance today | Medium — still research, but the architecture problem already shows up in practice |
| Practical link | Speculative — informative for any agent that accumulates skills or memory, not validated on products |
| Editorial confidence | Medium — supports the narrow claim that sparse use plus optimistic feedback hides harmful skills |
| Reading advice | Skim — read the method section if you build self-evolving agents or skill memory |
| Main limitation | Harms are interface or format changes, optimistic feedback is simulated, and PAWL withholds skills on about 15% of tasks |

### Background

Self-evolving agents store successful experience as skills and route later tasks to them. A common way to manage them is counting successes: keep what succeeds, retire what does not.

### Intermediate reading

- **Problem**: Like a widely circulated SOP that is actually harmful, but only a few cases use it and the graders are lenient, so no one ever sees the problem.
- **Method**: The paper names three causes: sparse use dilutes the statistic, judge optimism distorts the signal, and routing changes stop sampling before evidence resolves. PAWL withholds a skill with probability q = 0.15, uses the no-skill outcomes as a task-matched reference, and decides retirement or admission with anytime-valid confidence intervals.
- **Why it matters**: Retiring a skill cannot rest on success counts alone; you need a control to know whether it helps at all.

### Key points

- Main solver Claude Opus 4.7, replicated with Kimi K2.5, GLM-5 and GPT-5.5; judges are Opus 4.7 and GLM-5
- False-pass rate 0.45: PAWL retires 16/18 vs 2/18 for success-count; at 0.70, 8/18 vs 0/18 (simulated feedback)
- Screened synthesized skills: admits 15/18 helpful and 0/18 harmful; the point-estimate ablation admits 13/18 harmful candidates
- Detection cost: median attempts to detect a harmful plant rise from 48 (clean) to 138 (0.45) and 332 (0.70)
- Adoption barrier: the routing layer must be able to randomly hide skills, and about 15% of tasks run without skill help
- Limitation: in a 1,000-round check, 12/18 near-neutral plants were retired, and 11 of those intervals include zero

### Reviewer's one-liner

Framing retirement as a measurement problem is useful and the control design is clean; but the harmful skills are artificial and the guarantees need a matched reference population, which real libraries may not provide.

### Your take-away

- If your agent accumulates skills or memory: don't keep or retire on success count alone; withhold a small slice of tasks to keep a control.
- If you score skills with an LLM judge: measure how often it lets harmful output through before setting the admission threshold.

---

## Paper 3｜Where Does the Error Live? A three-level evaluation of multi-agent workflows

**Where Does the Error Live? A Three-Level Framework for Evaluating Multi-Agent Workflows in Production**
Ahmed Elmokashfi, Stefano Costanzo (authors affiliated with AWS, deploying organization not named)　·　arxiv: 2612.38007

Links: [arxiv](https://arxiv.org/abs/2612.38007) · [alphaxiv](https://www.alphaxiv.org/abs/2612.38007)

### TL;DR

On a live diagnostic system with over 70 agents, 68% of LLM-attributed failures are "attention" errors, yet verifier agreement on failure class is only κ = 0.431.

### Editorial assessment

| Aspect | Assessment |
|---|---|
| Venue | arXiv preprint (not peer reviewed) |
| Citation velocity | Published 2 days ago, no citation data yet (Semantic Scholar not queried, see log) |
| Institution | Authors affiliated with AWS (per the body) |
| Community reaction | No HF Daily or replication repo found |
| Credibility | Conditional pass — real deployment data, but a single domain, closed data, and no human adjudication of class labels |
| Evidence maturity | Preliminary — 14 weeks and 408 cases of observational data, intervention comparisons not controlled for case mix |
| Reproducibility | Not provided — no code, and the data is non-public production incidents |
| Why this paper | Direct — locating errors in multi-agent workflows is the tool practice lacks most |
| Novelty | Adaptation — treats human case-closure records as free ground truth; the three-level frame is organizational value |
| Importance today | Medium — it shows evaluation tooling itself needs stability engineering |
| Practical link | Clear — deployed on a workflow handling hundreds of incidents weekly |
| Editorial confidence | Medium — supports "measure your verifier's stability", not "errors are mostly attention" |
| Reading advice | Skim — for people working on multi-agent observability or evaluation |
| Main limitation | LLM labels for failure class are not human validated, and agreement is only moderate |

### Background

When a multi-agent workflow goes wrong you usually see only a wrong final answer, not which agent or which kind of error. The ground truth arrives only when a human closes the case, so most analysis is done afterwards by people or by an LLM looking back.

### Intermediate reading

- **Problem**: Like a 90-step assembly line that produced a defective part, and you want to know whether the cause was missing input, something overlooked, or something dropped in handoff.
- **Method**: Level 1 scores against closure records; Level 2 has an LLM reconstruct the causal graph and classify errors as Knowledge, Reach, Attention or Plumbing; Level 3 checks reasoning trajectories before acting, using a deterministic classifier instead of LLM extraction.
- **Why it matters**: The evaluator can be unstable too, so measure its variance, not just the system under test.

### Key points

- Level 1 (14 weeks, n = 408): scores ≥8 are 31.4%; after adding domain grounding, the middle band fell from 51.1% to 36.7% (p = 0.022)
- Level 2: of 254 executions, 172 misaligned: Attention 117 (68%), Reach 39 (23%), Plumbing 15 (9%), Knowledge 1 (1%)
- Agreement: rating κ = 0.631, causal direction κ = 0.507, failure class κ = 0.431; originating-step agreement only 24.0%
- Level 3: LLM-extraction symbolic pipeline F1 was 0.760 and 0.550 across two draws (each ±0.10); the deterministic classifier reached 0.853 (±0.005), about 20× lower variance
- Adoption barrier: you need full case-closure records, and about one third of resolved tickets pass the eligibility gates
- Limitation: 0.853 is in-sample and runs in shadow mode, with no claim of preventing incidents

### Reviewer's one-liner

The authors openly report low verifier agreement and measure the variance, which is to their credit; but "68% attention" rests on unvalidated LLM classification, so treat it as a lead, and the next step is a human-adjudicated sample.

### Your take-away

- If you build agent observability: make "run the evaluator twice on the same data" a standing check, and read its own variance first.
- If you prioritize work by failure attribution: hand-label a sample first to see how far the class labels differ from human judgment.

---

## Today's takeaway

I used to think evaluating an agent meant picking a good scorer; now I know that "done" as self-report, skill success counts and LLM error attribution can each be optimistic or unstable, so measure the signal itself before trusting what it tells you.

## References

- [Production Engineering Benchmark (PEB) (arXiv 2612.37838)](https://arxiv.org/abs/2612.37838)
- [PEB HTML full text](https://arxiv.org/html/2612.37838v1)
- [Skill Lock-In: Silent Retirement Failures in Self-Evolving LLM Skill Libraries (arXiv 2612.38463)](https://arxiv.org/abs/2612.38463)
- [Skill Lock-In HTML full text](https://arxiv.org/html/2612.38463v1)
- [Where Does the Error Live? (arXiv 2612.38007)](https://arxiv.org/abs/2612.38007)
- [Where Does the Error Live? HTML full text](https://arxiv.org/html/2612.38007v1)
- [arXiv cs.AI new listing (2026-12-24 batch)](https://arxiv.org/list/cs.AI/new)

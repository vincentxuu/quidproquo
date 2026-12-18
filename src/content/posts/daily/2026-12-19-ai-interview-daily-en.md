---
title: "AI Engineer Interview Daily — 2026-12-19: Paper Reading"
date: 2026-12-19
category: daily
type: digest
tags: [ai-engineer-interview, daily, paper-reading]
lang: en
description: "Saturday topic, Paper Reading: What Do Additional Agents Buy? Practice answering 'should this workflow be split into multiple agents?' and how to present a controlled-comparison paper in an interview."
tldr: "The paper compares single-agent and multi-agent systems under the same compute budget. On Sonnet 5 and Gemini 3.8 Flash, a tuned single agent matches or beats every multi-agent system at up to three times lower cost; multi-agent only wins on older models. In an interview, spell out the fairness conditions and note the result is limited to the models and benchmarks tested."
series:
  name: "AI Engineer Interview Daily"
  order: 122
---

> :globe: [中文版](/posts/daily/2026-12-19-ai-interview-daily)

## Today's Topic

Saturday is paper day. Interviewers often ask "what interesting paper have you read lately?" The goal is not to recite numbers but to say in 30 seconds: the problem, the core idea, how it differs from prior work, and the limitations. Today's paper is [What Do Additional Agents Buy? A Controlled Comparison of Single- & Multi-Agent Systems](https://arxiv.org/abs/2612.28759) (submitted 17 Dec 2026, preprint). It speaks directly to the most common agent architecture question: is this workflow worth splitting into multiple agents?

## Core Concepts

### Three usual selling points of multi-agent

Multi-agent systems are usually credited with specialized workflows, separate context windows, and more test-time compute. The paper asks whether a tuned single agent can capture those same benefits. In an interview, splitting the claims apart is more convincing than saying "multi-agent is better" or "worse."

### Fair comparison: same compute budget

Earlier comparisons often let the multi-agent side spend more compute, or pitted it against an untuned single agent, so the reason for a win was unclear. This paper has an optimizer search designs for each architecture and lets the single agent run the same workflow with the same test-time compute. The first question for any controlled comparison: are the two budgets equal?

### Main result: single agent holds up on new models

On the newest models tested (Sonnet 5 and Gemini 3.8 Flash), the single agent matches or beats the multi-agent system on every benchmark, usually at lower cost (up to three times cheaper) and up to three times lower median latency. When the optimizer could build either, it explored both but usually returned a single agent, because those candidates scored best.

### The exception: older models

Multi-agent beat the best single agent only on older or weaker backbones (Sonnet 4.6, Qwen3-235B), where fresh subagent contexts counteract early stopping or accuracy plateaus on long trajectories. In other words, multi-agent partly compensates for model weaknesses, and that value shrinks as models improve.

### The practical default

The paper's recommendation: on modern models, optimize a single agent first and add agents only when a controlled comparison shows they help. As an engineering principle: architectural complexity should be earned by measurement, not assumed.

## Today's Practice Question

### Question

"Our support flow is three agents: plan, execute, review. Should we keep it or merge into one? Back your view with a paper you've read."

**Source**: self-written (typical of architecture and research-taste rounds at AI teams)　**Difficulty**: Medium　**Round**: onsite

### How to Break It Down

1. **Clarify first**: Ask which model, how long the tasks are, current cost and latency, and whether anyone measured each agent's contribution.
2. **Build a framework**: Split the multi-agent benefits into workflow, separate context, and extra compute, and ask for each whether a single agent can get it.
3. **Core trade-off**: Gains from splitting versus cost and latency. Use the paper's design: run the same workflow in one context with the same call budget.
4. **Close**: Propose a concrete experiment and the result that would make you keep three agents.

### Sample Answer (what you could say)

> **The paper**: I recently read What Do Additional Agents Buy? The authors had an optimizer tune single-agent and multi-agent systems separately, and gave the single agent the same compute to run the same workflow. On Sonnet 5 and Gemini 3.8 Flash, the single agent matched or beat every multi-agent system, at up to three times lower cost and latency. Multi-agent only won on older Sonnet 4.6 and Qwen3-235B.
>
> **What it means for our flow**: In a plan-execute-review flow, the workflow itself is probably what helps, not the separate contexts. I'd put the three steps into one context with the same call budget and measure resolution rate, cost, and P50 latency. If the single agent holds up, merge. If tasks are long and the model stops early, separate contexts may still help, so I'd keep them and compare against a continuation mechanism.
>
> **Caveats**: It's a preprint and the conclusion is limited to the models and benchmarks tested. Our tasks may fall on the other side, so I'd replicate on our own data before deciding.

### Self-Check

Use this table to check whether your answer missed anything:

| Check | Mentioned? |
|---------|---------|
| State the question: do gains come from workflow, separate context, or extra compute | |
| Name the fairness conditions: same test-time compute, both sides tuned | |
| Cite concrete results: single agent matches or beats on new models, up to 3x lower cost and latency | |
| Mention the exception: multi-agent wins on older models or long trajectories with early stopping | |
| Flag limits: preprint, limited to tested models and benchmarks, not yet independently replicated | |
| Bonus: propose a concrete single-context experiment on your own flow | |

## Further Reading

- [What Do Additional Agents Buy? (arXiv abstract)](https://arxiv.org/abs/2612.28759) — confirm version, authors, and the full abstract.
- [alphaxiv discussion page](https://www.alphaxiv.org/abs/2612.28759) — see community questions on the experimental design.

## References

- [What Do Additional Agents Buy? A Controlled Comparison of Single- & Multi-Agent Systems](https://arxiv.org/abs/2612.28759) — the abstract's comparison design, models, cost and latency results, older-model exception, and practical default.
- [AI Agent Arxiv Digest — 2026-12-19](/posts/daily/2026-12-19-ai-agent-arxiv-digest-en) — editorial assessment and limitations for the same paper.

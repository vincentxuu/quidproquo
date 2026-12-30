---
title: "AI Engineer Interview Daily — 2026-12-23: ML System Design"
date: 2026-12-23
category: daily
type: digest
tags: [ai-engineer-interview, daily, system-design]
lang: en
description: "Wednesday's topic is ML System Design. This week: how to ship a new model safely. Practice explaining what shadow, A/B testing, canary and rollback each solve, and how to split a latency budget."
tldr: "A new model should go live in stages: shadow checks that predictions aren't broken, an A/B test checks that it creates business value, and a canary ramps traffic with rollback always ready. Add a stage-by-stage latency budget and 'deployment' becomes a complete serving design."
series:
  name: "AI Engineer 面試日練"
  order: 126
---

> :globe: [中文版](/posts/daily/2026-12-23-ai-interview-daily)

## Today's Topic

Wednesday is always ML System Design. Earlier weeks covered feature stores and monitoring. Today we move to deployment: the model is trained, offline metrics look good, and now it has to meet real traffic safely.

The prep guides we read agree that an ML system design round expects serving and deployment as its own piece of the design. "Put it behind an API" is not an answer. If you can connect shadow, A/B testing, canary, rollback and the latency budget into one story, you can cover the "serving and deployment" block of a 45-minute round with confidence.

## Core Concepts

### Shadow deployment: watch predictions without affecting users

In shadow mode the new and old models both receive live requests, but only the old model's result goes back to the user. The new model's output is logged and compared. It is zero-risk, and lets you check prediction distributions, latency and error rate on real inputs. The cost is serving spend close to double, and you get no real user reaction. So shadow verifies "nothing is broken", not "this is better".

### A/B testing: does it create business value?

An A/B test splits traffic: the control group keeps the old model, the treatment group gets the new one, and you compare business metrics such as CTR and session length with statistical significance. Two things to add in an interview: a user must not flip between versions during the experiment, and you need guardrail metrics beside the primary one, so a click gain doesn't quietly hurt something like content diversity.

### Canary and rollback: ramp gradually, always be able to go back

A canary sends the new model to a small slice of traffic first (commonly 1% to 5%), then widens it if nothing regresses, for example from 5% to 100% over 24 hours. Its purpose differs from an A/B test: the A/B test answers "is it worth shipping?", the canary answers "does the system hold up at scale?". Plan rollback at design time: keep the previous model and its version tag, so a regression is fixed by changing routing, not by retraining.

### Latency budget: a number for every hop

Interviewers want to see the total split into stages. A common split: request hits the API gateway, goes to the model server, features come from the online feature store (within about 10 ms), inference runs (within about 50 ms), and the total sits near 100 ms with headroom for everything else. The budget also drives model choice: when it is tight, a simple, fast model with good features often beats a large one.

## Today's Practice Question

### Question

Your team trained a new ranking model for a recommender. Its offline AUC is 1.5% higher than the production model. Design the rollout: how you validate it, how you ramp it, how you retreat if it fails, and how you allocate the latency budget along the serving path.

**Source**: self-written, based on DataInterview's ML system design framework and Deep-ML's "Compare shadow deployment, canary, A/B rollout, and rollback"　**Difficulty**: Intermediate　**Round**: system design

### How to Break It Down

1. **Clarify first**: What is the latency budget? What is the QPS? What are the primary and guardrail business metrics? Can we switch back to the previous model instantly?
2. **Build a framework**: Split the rollout into three gates: shadow (nothing broken), A/B test (valuable), canary (holds at scale). Each gate has an explicit pass condition.
3. **Go deep on the core**: The trade-off at each gate: shadow's cost and missing user reaction, the A/B test's sample size and duration, the canary's ramp pace and automatic rollback conditions.
4. **Close**: Stress that rollback is part of the design, and that after an incident you can trace whether data, model or serving was at fault.

### Sample Answer (what you could say in the interview)

> **Scope first**: I'd confirm the latency budget, say 100 ms end to end. I'd split it roughly into 10 ms for feature fetch, 50 ms for inference, and the rest for the gateway and post-ranking logic. If the new model blows that budget, a higher offline AUC doesn't let it ship.
>
> **Then three gates**: Gate one is shadow. Old and new models both take live requests, only the old one responds. I compare prediction distributions, p99 latency and error rate; the pass condition is no unusual distribution shift and latency within budget. It costs nearly double the serving resources, so I'd run it for a few days, and it shows no user reaction. Gate two is an A/B test: control sees the old model, treatment the new one, each user pinned to one group. Primary metrics are CTR and session length, with content diversity as a guardrail, and I need statistical significance to continue. Gate three is a canary: start at 5% of traffic and ramp to 100% over 24 hours, watching latency, error rate and business metrics at each step.
>
> **Finally rollback**: I keep the previous model and its version tag, switch through a routing config, and revert automatically if any gate regresses, with no retraining. After a rollback I use the predictions and features logged during shadow to trace whether data, model or serving caused it.

### Self-Check

Use this table to see whether your answer missed key points:

| Check item | Mentioned? |
|---------|---------|
| Shadow's purpose and cost (zero risk, but expensive and no user reaction) | |
| A/B test design, statistical significance and guardrail metrics | |
| Canary ramp pace and automatic rollback conditions | |
| Latency budget split by stage, tied to model choice | |
| Model version tags and an instantly switchable route | |
| Bonus: distinguishing A/B from canary, plus post-launch monitoring and retraining triggers | |

## Further Reading

- [The ML System Design Interview Framework (DataInterview)](https://www.datainterview.com/courses/machine-learning-system-design/playbook-framework) — time allocation for a full round, and what to say about deployment and rollback in the serving stage.
- [ML System Design (General) Interview Prep (Deep-ML)](https://www.deep-ml.com/interview-prep/ml-system-design-general) — question bank including "compare shadow, canary, A/B rollout and rollback" and "decompose a sub-100 ms serving latency budget".
- [ML Model Serving Architecture (PracHub)](https://prachub.com/concepts/ml-model-serving-architecture) — explains that these interviews test whether you can turn a model into a reliable, low-latency product capability.

## References

- [The ML System Design Interview Framework](https://www.datainterview.com/courses/machine-learning-system-design/playbook-framework) — shadow and canary definitions, the 5% to 100% over 24 hours ramp after an A/B test, latency budget split and rollback triggers.
- [ML System Design (General) Interview Prep: Questions, Process & Study Plan](https://www.deep-ml.com/interview-prep/ml-system-design-general) — deployment-pattern comparison and latency-budget questions.
- [ML Model Serving Architecture — Tech Interview Concept](https://prachub.com/concepts/ml-model-serving-architecture) — what serving-architecture questions look for.
- [Machine Learning System Design Interview Guides (CalibreOS)](https://www.calibreos.com/learn/mlsd) — shadow mode, champion-challenger, canary and rollback in model evaluation and monitoring.

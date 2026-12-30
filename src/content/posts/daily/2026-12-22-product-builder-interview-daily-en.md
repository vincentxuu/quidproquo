---
title: "Product Builder Interview Daily — 2026-12-22: Metrics & Analytics"
date: 2026-12-22
category: daily
type: digest
tags: [product-builder-interview, daily, metrics]
lang: en
description: "Metrics practice: how to define success metrics and a rollout plan for DoorDash's 15-minute DashMart Express, using goal, one primary metric per side, guardrails and an experiment. The case is LINE's Iran user surge, a reminder to check external causes first."
tldr: "Open a metrics answer with the goal, pick one primary metric defined as who counts, which action and what time window, add guardrails, and end with a launch decision rule. In a three-sided marketplace, give each side its own metric."
series:
  name: "Product Builder 面試日練"
  order: 125
---

> :globe: [中文版](/posts/daily/2026-12-22-product-builder-interview-daily)

## Today's Topic

Today is Metrics & Analytics. These questions are not a test of metric vocabulary. They check whether you can define "success" so two people would count it the same way, and say what decision follows from the number. Soreno sorts metrics questions into four types: success metrics, metric change, trade-offs, and north star or goal setting. Say which type you think you were asked in your first few seconds, and your answer will have the right shape.

## Core Framework Cheat Sheet

### Framework 1: Eight steps for a success-metrics question

Soreno suggests the same order every time, spoken out loud, so the interviewer can follow:

| Step | What to do |
|---|---|
| 1 Clarify | Ask one or two questions: product, user, stage |
| 2 Goal | One sentence covering the user goal and the business goal |
| 3 Flow | Walk the user flow and list candidate metrics at each step (AARRR and HEART only generate options) |
| 4 Primary metric | Choose one and define it: who counts, which action, what window |
| 5 Supporting metrics | Two or three, at least one leading indicator |
| 6 Guardrails | Name what must not get worse |
| 7 Measurement | Usually an A/B test, plus what result would make you ship |
| 8 Wrap-up | Two sentences: goal, primary metric, decision rule |

### Framework 2: Metric dropped or spiked? Check the data before the cause

Soreno's order: confirm the number is real (did the definition, logging or pipeline change), then look at size and shape (a sudden step usually means a release, outage or logging change; a slow slide usually means changed behavior), then time patterns, segments (geography, platform, version, channel, new versus returning users), internal changes, external factors, and finally which funnel step lost people. The first two steps keep you from spending ten minutes explaining a drop that was never real.

## Today's Practice Question

### Question

"DoorDash is launching DashMart Express, a premium feature that guarantees delivery within 15 minutes. How do you define the success metrics, optimize the three-sided marketplace, and decide how to roll it out across the US, APAC and EMEA?"

(Source: a DoorDash Data Scientist interview report on PracHub, attributed there to Interview Query. The reporter says this was the case-round question they practiced.)

### How to break it down

1. **Clarify**: Is "15 minutes" a promise or a target? Is the fee a subscription or per order? Which city first? Two questions are enough.
2. **Define the three sides**: The reporter stresses that the three sides are customers, dashers and restaurants, and each needs its own metric, not just an overall one.
3. **Pick and define the primary metric**: One metric, with who counts, which action and what window. For example, "Express orders delivered within the promised time."
4. **Add guardrails**: Walk Soreno's list: experience (latency, complaints), quality (refunds), the rest of the product (does it cannibalize regular orders), cost, trust.
5. **Talk rollout**: Explain how you would set up the control group and size the sample. The reporter says interviewers push further, for example into multi-armed bandits, so be ready to say when you would use one and what it costs.

### Sample answer (what you could say in the interview)

> **Goal first.** I would first confirm that "15 minutes" is a promise to the customer. The goal is to let customers who are in a hurry pay for speed without overloading dashers or merchants. It is a three-sided marketplace, so I would pick one metric per side and one primary metric.
>
> **Metrics.** The primary metric is weekly Express orders delivered within the promised time. It counts only paid orders that actually arrived in 15 minutes, so speed and willingness to pay are both inside it. The customer-side supporting metric is the share of customers who place a second Express order, which is a leading indicator. For dashers I would watch earnings per active hour and offer rejection rate, and for merchants on-time food-ready rate. I would set four guardrails: overall on-time rate must not fall because Express pulls capacity, complaint and refund rate, whether regular orders get crowded out, and cost per order.
>
> **Rollout.** I would start with one city and compare zones or time slots, so dashers moving between groups do not contaminate the test. I would use a standard A/B test first because I want a clean answer to "is this worth doing." Only if we later compare several variants, such as different promised times, would I consider a multi-armed bandit. It shifts traffic to the better variant faster, but the conclusion is less clean. Decision rule: the primary metric improves and none of the four guardrails get worse, and only then do we expand to the next region.

### Self-check

| Check | Mentioned? |
|---------|---------|
| Clarified the problem and goal before metrics | |
| Each of the three sides has a metric | |
| Primary metric is defined: who counts, which action, what window | |
| At least one leading indicator and concrete guardrails | |
| Experiment design and a launch decision rule | |
| Bonus: said why you chose this method over the alternative, and its cost | |

## Today's Case

**LINE: Iran's user surge came from competitors' outages, not from LINE's own features**

Soreno cites LINE's letter to SEC staff: LINE's monthly active users in Iran grew from 1,251,539 at the end of 2013 to 9,770,400 at the end of 2014. LINE itself explained that this was fueled primarily by interruption of messaging services offered by some competitors in that market. It is a clean example of a metric spike whose cause is external.

**Interview link**: When asked why a metric rose or fell last week, put competitors, news and app store policies on your checklist, and say so before you credit your own launch. It makes your diagnosis look more complete than one that only looks at internal changes.

## Further Reading

- [Product Manager Metrics Interview Questions and Answers](https://soreno.ai/articles/product-manager-metrics-interview-questions) — four question types, metric formulas, the eight-step answer and the metric-drop checklist
- [DoorDash Data Scientist interview with two 30-minute rounds](https://prachub.com/interview-experiences/doordash-data-scientist-interview-with-two-30-minute-rounds-2222) — an interview report with a SQL round and the DashMart Express case

## References

- [Product Manager Metrics Interview Questions and Answers](https://soreno.ai/articles/product-manager-metrics-interview-questions) — the eight steps in Framework 1, the order in Framework 2, the guardrail list, and the LINE Iran figures in the case (the article cites LINE's letter to the SEC)
- [DoorDash Data Scientist interview with two 30-minute rounds](https://prachub.com/interview-experiences/doordash-data-scientist-interview-with-two-30-minute-rounds-2222) — the practice question, the need to define metrics for each side of a three-sided marketplace, and the interviewer follow-up on multi-armed bandits

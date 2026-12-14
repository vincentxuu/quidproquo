---
title: "Product Builder Interview Daily — 2026-12-15: Metrics & Analytics"
date: 2026-12-15
category: daily
type: digest
tags: [product-builder-interview, daily, metrics]
lang: en
description: "Metrics practice: a search-ranking launch where impressions and clicks rise but orders fall. Rule out a data problem, split the funnel, then design the experiment. The case is a merchant auto-prep scenario from a reported DoorDash interview."
tldr: "For metrics questions, confirm the data is not broken, split the funnel to find where it breaks, and only then discuss causes and experiments. When the top of the funnel rises and the bottom falls after a launch, answer roll-back questions with a primary metric plus guardrails, and fix sample size and stopping rules up front."
series:
  name: "Product Builder Interview Daily"
  order: 118
---

> :globe: [中文版](/posts/daily/2026-12-15-product-builder-interview-daily)

## Today's topic

Metrics questions do not test how many metrics you have memorized. They test whether you can reason in order when the numbers contradict each other. Two versions are common: a metric suddenly drops and you must find the cause, or a launch moves some numbers up and others down and you must decide whether to roll back. Interviewers watch whether you doubt the data first, whether you locate the problem at one step of the funnel, and whether you fix sample size and stopping rules before you talk about an experiment.

## Framework cheat sheet

### Framework 1: five steps for a metric drop

This order is the answer structure from VirtualInterview, not an industry standard, but each step guards against a common mistake. Say the order out loud before you start so the interviewer can follow and redirect you.

| Step | What to do | Mistake it prevents |
|---|---|---|
| 1. Clarify | How is the metric defined, and has the definition changed? Which week against which? Is 12% outside normal weekly variation? | Explaining a drop that is not real |
| 2. Check the data | Did tracking change or a pipeline lag this week? | Mistaking broken logging for changed behavior |
| 3. Internal or external | Internal: release, pricing change, broken page, a campaign that ended. External: holiday, competitor launch, OS update | Looking only at your own product |
| 4. Segment | Platform, country, new vs returning, traffic source, and the funnel step where users stop | Stopping at the total |
| 5. Hypothesis and decision | Name the likeliest cause, one check that confirms it, and what you would do today | Listing twenty causes without a judgment |

### Framework 2: design the experiment before reading results

| Item | What to fix in advance |
|---|---|
| Hypothesis | Falsifiable by the metrics you chose |
| Primary and guardrail metrics | One primary metric, plus the ones that could be hurt (load time, errors, refunds) |
| Randomization unit | Usually the user, not the page view |
| Sample size and duration | Computed before launch, rounded up to whole weeks so weekdays and weekends are both included |
| Stopping rule | Run to the planned size, unless guardrails clearly degrade |

A handy rule of thumb for sample size: n per group is about 16σ²/δ², where δ is the smallest effect you want to detect and σ² is the variance (for a conversion rate p, σ² = p(1−p)). With a 10% baseline and a smallest effect of 0.5 percentage points, that is about 57,600 users per variant (Evan Miller's formula, as cited by VirtualInterview). The other number to remember is peeking: checking repeatedly and stopping at the first significant reading can push a nominal 5% false-positive rate to 26.1%.

## Today's practice question

### Question

You are the product data scientist supporting Search. A new ranking algorithm has launched to 100% of users. After launch: search impressions +12%, merchant page clicks +15%, orders -3%, revenue -2%, customer satisfaction -4%.

The interviewer follows up: What hypotheses would you generate? What additional data would you request? Would you roll back or keep monitoring? How would you design an experiment to validate your leading hypothesis? Which guardrail metrics would you watch?

(Source: a DoorDash Data Scientist interview report reposted on PracHub, originally from Interview Query, reported July 2026)

### How to break it down

1. **Clarify and check the data**: ask when the change shipped and whether anything else changed in the same window; confirm the order and satisfaction tracking was not modified.
2. **Split the funnel**: impressions → clicks → orders. Up at the top and down at the bottom means the break is after the click. Check whether conversion on the merchant page fell.
3. **Form hypotheses**: the new ranking surfaces results that attract clicks but do not fit the user's intent (worse relevance), it favors certain merchants or categories, or page load or merchant availability got worse. Pair each hypothesis with a cut that would test it.
4. **Decide and experiment**: a 100% launch has no control group, so start with before/after and segment comparisons; to validate, route part of the traffic back to the old ranking as a holdout.
5. **Guardrails**: orders, revenue, satisfaction, support contact rate, and say under what condition you would roll back immediately.

### Sample answer (what you could say in the room)

> **First, make sure this is not a data problem.** I would ask when the change shipped and whether anything else changed that week, then confirm the order and satisfaction tracking was untouched. Impressions and clicks up with orders down is an unusual combination, so I doubt the numbers before I explain them.
>
> **Then locate the problem at one funnel step.** Impressions are up 12% and clicks up 15%, so people are arriving; the loss is after the click, in conversion from merchant page to order. I would cut by platform, new vs returning users, and category to see whether the drop is broad or concentrated. My leading hypothesis is that the new ranking raised clicks without raising relevance: people click, find it is not what they wanted, and leave. That also fits the 4% drop in satisfaction.
>
> **Decision and experiment.** With orders, revenue and satisfaction all falling, I lean toward routing the most affected traffic back to the old ranking now. Then I would split traffic between old and new, with orders per search as the primary metric and revenue, satisfaction and support contacts as guardrails. I would compute sample size first, round to whole weeks, and not stop early unless guardrails clearly degrade, to avoid false positives from peeking.

### Self-check

| Item | Mentioned? |
|---------|---------|
| Confirmed the data is intact and nothing else changed at the same time | |
| Located the problem at a funnel step instead of stopping at totals | |
| Offered more than one hypothesis, each with a way to test it | |
| Made a clear call on roll back vs monitor, with reasons | |
| Experiment has a primary metric, guardrails, sample size and stopping rule | |
| Bonus: noted that a full launch has no control group, so you build a holdout | |

## Today's case

**A DoorDash interview scenario: automatic meal prep makes customers happier but costs small merchants traffic**

The same DoorDash interview report has a third case: the product team makes meal preparation start automatically once a merchant accepts an order, instead of requiring a manual "Start Preparing" press. After launch, average delivery time falls 2 minutes and customer satisfaction rises 5%, but merchant complaints increase significantly, and small merchants report a 40% decline in impressions and lower revenue. This is a hypothetical from the interview, not a publicly documented DoorDash product decision.

**Interview link**: this kind of question tests how you trade off when two sides' metrics move in opposite directions. State each side's primary metric and guardrails, check whether the complaints are caused by the feature (for example, compare merchants with and without it enabled), then pick one of full roll-back, partial roll-back or keep, and explain how you would tell leadership: conclusion first, then numbers, then what you still do not know.

## Further reading

- [Data Science Case Study Interview: Two Worked Cases](https://virtualinterview.ai/articles/data-science-case-study-interview) — a metric-drop case and an A/B test case answered aloud, with sample size and peeking
- [Quantitative Product Management: Using Statistics to Drive Decisions & Interview Answers](https://product-managers.blog/quant-pm) — how generalist PM interviews treat statistics, without needing to code
- [DoorDash Data Scientist interview with four SQL problems and a case](https://prachub.com/interview-experiences/doordash-data-scientist-interview-with-four-sql-problems-and-a-case-4871) — the original report behind today's question, with two more cases

## References

- [DoorDash Data Scientist interview with four SQL problems and a case](https://prachub.com/interview-experiences/doordash-data-scientist-interview-with-four-sql-problems-and-a-case-4871) — the practice question and the three scenarios in the case; reported July 2026, sourced from Interview Query
- [Data Science Case Study Interview: Two Worked Cases](https://virtualinterview.ai/articles/data-science-case-study-interview) — Framework 1's five steps, Framework 2's design items, the sample-size formula and the 26.1% peeking figure
- [Quantitative Product Management: Using Statistics to Drive Decisions & Interview Answers](https://product-managers.blog/quant-pm) — the note on statistics expectations in PM interviews
- [ByteDance Data PM Interview Questions 2026: Complete Guide](https://product-managers.blog/bytedance-data-pm-interview-questions-2026) — clarify the business goal first, then hypothesis, metric and validation plan

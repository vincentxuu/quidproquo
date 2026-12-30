---
title: "Product Builder Interview Daily — 2026-12-18: Growth & Experimentation"
date: 2026-12-18
category: daily
type: digest
tags: [product-builder-interview, daily, growth]
lang: en
description: "Growth & Experimentation daily drill: use sample-size arithmetic to decide which experiments earn one of eight yearly test slots, then practice questioning a '70% of our tests won' claim."
tldr: "In a growth interview, do the sample-size math first: a low baseline rate and a small expected lift mean a test that runs for months and does not deserve a slot. And when you hear that 70% of experiments won, ask how a win is defined, because the win rates large companies publish are 10-20%."
series:
  name: "Product Builder 面試日練"
  order: 121
---

> :globe: [中文版](/posts/daily/2026-12-18-product-builder-interview-daily)

## Today's Topic

Earlier Fridays covered growth loops, the viral coefficient and traps in reading test results. Today's question comes before all of that: before an experiment runs, how do you decide it is worth running? A growth PM gets only a limited number of clean experiments a year. Interviewers want to see you work out how many users and how many weeks each test needs, then rank by that, not by which idea feels most exciting.

## Core Framework Cheat Sheet

### Framework 1: The arithmetic of test slots

A rough rule for users needed per arm: 16 times the variance of the baseline rate, divided by the square of the difference you want to detect (Evan Miller's rule of thumb, about 95% confidence and 80% power). The key point is that the sample size falls with the square of the lift. A small change on thin traffic cannot be measured.

| Step | What to do | What to say in the interview |
|---|---|---|
| 1. Get monthly traffic and baseline rate | How many users reach this step, and what converts today | "First, is this step big enough?" |
| 2. Compute sample size and duration | Users needed divided by monthly traffic | "This takes months, so it doesn't fit." |
| 3. Question the expected lift | Where did 15% or 25% come from? | "An expected lift is a hope, not a source." |
| 4. If the step is too thin, change the approach | Test a bolder change, or run interviews plus a before/after comparison | "I'd make a bigger bet." |

### Framework 2: A believable win rate

KORE1 cites Kohavi and Thomke in Harvard Business Review: only about 10-20% of experiments at Google and Bing produce positive results, and at Microsoft overall a third help, a third do nothing and a third do harm. So "140 experiments in two years, about 70% won" is not proof of talent. More likely the tests were timid, a launch was counted as a win, or the test was stopped the first time the dashboard turned green.

- When asked about your win rate, say first how you define a win: criteria written before launch, plus whether the change held after rollout.
- A very low rate also needs an explanation: ten tests with no wins may mean poor test selection.

## Today's Practice Question

### Question

"A checkout step gets 6,000 users a month and converts at 12%. Two stakeholders each want a button test. What do you tell them?"

(Source: KORE1 growth PM interview question bank, 2026-11-23; rephrased as a spoken question)

### How to Break It Down

1. **Clarify**: monthly traffic on the step, the baseline rate, and the lift each stakeholder expects.
2. **Size the sample**: at a 12% baseline, detecting a 10% relative lift (1.2 points) takes about 11,700 users per arm, roughly 23,500 in total.
3. **Convert to time**: at 6,000 users a month that is about four months for one test, so only one can run.
4. **Offer an alternative**: a button color rarely moves conversion by 10%. Test a bolder change (a 30% relative lift needs only about 2,600 users, around two weeks), or admit the step is too thin and run a dozen customer calls plus a before/after comparison with the caveats written down.
5. **Answer the stakeholders**: don't say yes to both. Explain why neither fits and what you recommend next.

### Sample Answer (what you could say in the room)

> **I'd do the math before agreeing to anything.** This step gets 6,000 users a month at 12%. Detecting a 10% relative lift needs about 11,700 users per arm, over 23,000 in all, which is four months of traffic for a single test. A button change is unlikely to move conversion by 10%, so I would not run either test.
>
> **I'd take one of two routes.** First, make the bet bigger: a change that could plausibly move the number by 30% needs only about 2,600 users, so two weeks. Second, if there is no change that big, I'd say the step is too thin to test and use a dozen customer calls to find the cause, then a before/after comparison with the limits stated.
>
> **To the two stakeholders**, I'd show the arithmetic and explain that we have a limited number of test slots a year and I want them spent on tests we can actually read.

### Self-Check

| Checklist item | Mentioned? |
|---------|---------|
| Asked for monthly traffic, baseline and expected lift | |
| Actually computed sample size and duration | |
| Noted that sample size falls with the square of the lift | |
| Questioned where the expected lift came from | |
| Offered an alternative (bolder change or interviews) | |
| Bonus: wrote the decision rule down before launch | |

## Today's Case

**A KORE1 interview scenario: the candidate whose tests mostly won**

Jennifer Burdick, recruiting manager at KORE1, describes a finalist at a subscription software company who ran 140 experiments in two years and said about 70% won. Her point is that at companies that publish their results, most tests lose; Kohavi and Thomke report that only about 10-20% of experiments at Google and Bing produce positive results. So 70% is usually not a sign of talent. The tests may have been timid (button copy, banner colors), a launch may have been counted as a win, or the person stopped on the first morning the dashboard turned green. KORE1's advice is to ask "what did you count as a win?" and to accept answers in the 10-35% range, provided the candidate can define a win.

**Interview connection**: when asked about your results, volunteer your win rate, how you defined a win, and whether the change held after rollout. That is more credible than a big round number.

## Further Reading

- [Growth Product Manager Interview Questions 2026 (KORE1)](https://kore1.com/growth-product-manager-interview-questions) — full question bank covering test design, slot ranking, readout traps and loop arithmetic
- [How Not To Run an A/B Test (Evan Miller)](https://www.evanmiller.org/how-not-to-run-an-ab-test.html) — the sample-size rule of thumb and the cost of peeking

## References

- [Growth Product Manager Interview Questions 2026 (KORE1)](https://kore1.com/growth-product-manager-interview-questions) — checkout question, win-rate range and the 140-experiment scenario
- [The Surprising Power of Online Experiments (Harvard Business Review)](https://hbr.org/2017/09/the-surprising-power-of-online-experiments) — experiment win rates at Google, Bing and Microsoft
- [How Not To Run an A/B Test (Evan Miller)](https://www.evanmiller.org/how-not-to-run-an-ab-test.html) — sample-size formula used in Framework 1

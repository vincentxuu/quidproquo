---
title: "Product Builder Interview Daily — 2026-12-21: Product Sense"
date: 2026-12-21
category: daily
type: digest
tags: [product-builder-interview, daily, product-sense]
lang: en
description: "Product sense practice: answer 'design a product for bus commuters' in five steps (goal, user, problem, solution, measure), with the emphasis on cutting three pain points down to one. The case is Instagram keeping one thing from Burbn."
tldr: "Product sense questions test whether you can collapse a vague prompt into 'this group of people, this pain point, this verifiable metric'. Picking one user, cutting the other problems and saying what you gave up beats the flashiest idea."
series:
  name: "Product Builder 面試日練"
  order: 124
---

> :globe: [中文版](/posts/daily/2026-12-21-product-builder-interview-daily)

## Today's Topic

Product sense questions ("design a product for X", "how would you improve Y") look like a creativity test, but they score judgment: which people, which problem, what you leave out. The interviewer is asking one thing throughout: would I trust this person to make product calls on my team? The most common failure is naming features before choosing a user, often four ideas in the first two minutes.

## Core Framework Cheat Sheet

**The five-step spoken version** (several 2026 interview guides converge on this order; say each step out loud):

| Step | What to do | One-line example |
|---|---|---|
| 1 Goal | Ask about the goal, then commit to an assumption | "I'll assume the goal is weekly active days, not revenue. Is that right?" |
| 2 User | Segment by behavior, pick one and say why | "New users in week one, because most drop-off happens there" |
| 3 Problem | List 2-3 pains, keep one | "The one that is frequent, painful and badly served today" |
| 4 Solution | Three options with genuinely different mechanisms; recommend one | "Light, medium, heavy; I start with light because..." |
| 5 Measure | One primary metric plus one guardrail | "Primary is completion rate; guardrail is support calls must not rise" |

**CIRCLES** works as a checklist: Identify and Report force you to talk about the user first, Cut through prioritization forces a trade-off, and Summarize forces you to end with a recommendation rather than a menu. A framework is scaffolding, not a script; people who recite a script fall apart at the first interruption.

## Today's Practice Question

### Question

"You are the PM of a bus commuter app. Design a product that helps people who ride the bus to work every day." (Source: self-written, adapted from common 2026 product sense prompts)

### How to Break It Down

1. **Clarify**: Ask about the goal (retention, growth or revenue), the market (which city) and the time frame. If the interviewer says "up to you", stop asking, state an assumption and move on.
2. **Define the user**: Segment by behavior, not demographics: fixed-schedule commuters, multi-transfer riders, occasional riders, riders with mobility needs. Pick one and tie the reason back to the goal.
3. **Analyze**: Walk through that group's day and list pains (not knowing when the bus arrives, fear of missing a transfer, crowded rush hour). Rank by frequency, severity and how poor the current workaround is, then keep one.
4. **Propose**: Offer three options with different mechanisms, compare value and cost, recommend one and say why the other two wait.
5. **Define success**: One primary metric, one guardrail, and the risk you worry about most.

### Sample Answer (what you could say in the room)

> **Goal first.** One check: does the app mostly want more weekly usage days, or more new users? If there is no preference, I'll assume weekly usage days among regular commuters, so we are talking about retention.
>
> **Then user and problem.** Among commuters I pick people who transfer once a day. They face four decision points daily, and one missed connection delays the whole trip, so their pain is much higher than a direct-route rider's. Today they juggle two apps and the stop sign. The sharpest pain is: "when my bus arrives, can I still catch the next one?"
>
> **Options and trade-off.** Light is a transfer reminder push; medium recalculates the transfer from live arrival predictions; heavy is full cross-route journey planning. I start with light because it tests "do people want to be nudged" within a week. I invest in the other two only if reminders change behavior. The cost: I am not touching rush-hour crowding for now, and this group will feel we did not solve everything.
>
> **Measure.** Primary metric is transfer success rate: the share of people who got a reminder and caught the next bus on time. The guardrail is push opt-out rate; if it passes a set threshold, we are interrupting, not helping.

### Self-Check

| Check | Mentioned? |
|---------|---------|
| Asked about the goal and committed to an assumption | |
| Segmented by behavior, picked one group, tied the reason to the goal | |
| Ranked pains, kept one, said which were cut | |
| Three options with different mechanisms, and why one goes first | |
| Primary metric plus guardrail | |
| Bonus: named evidence that would make you reverse your recommendation | |

## Today's Case

**Instagram: keeping one thing from a pile of Burbn features**

Instagram's predecessor Burbn was a Foursquare-like check-in app. Co-founder Kevin Systrom called it "confusing, undifferentiated and slow": a few people used it heavily, but outsiders bounced. The team asked: if we could keep one core feature, what would it be? Photo sharing was what people used most, so they dropped features unrelated to photos and focused on problems like ugly phone photos and filters that were expensive and clunky (check-ins stayed, but as a side feature). In Systrom's words, it is not about what you do, but about what you don't do that defines your product.

**Interview connection**: When asked "how do you choose among many ideas", this case shows two moves: find the problem in what users actually do rather than what the design intended, and treat the list of cut features as part of the decision, said out loud.

## Further Reading

- [Product Sense: The PRODUCT Framework for PMs](https://arshadali.dev/product-management/2026/11/25/product-sense-product-framework) — starts from one discarded carton of milk and asks "walk me through the last time this happened" before deciding whether to build anything.
- [The CIRCLES Method for PM Interviews: Is It Still Useful in 2026?](https://pminterviewai.com/blog/circles-method-pm-interview) — runs CIRCLES through a full mock round and marks where it helps and where it runs out.
- [Product Sense Interview: The 2026 Guide](https://pminterviewai.com/product-sense-interview) — the four things this round checks: user judgment, problem selection, solution focus, measurement and trade-offs.

## References

- [Distilled From Burbn, Instagram Makes Quick Beautiful Photos Social (TechCrunch, 2010)](https://techcrunch.com/2010/09/20/instagram) — case: the move from Burbn to Instagram and doing one thing well.
- [Kevin Systrom on Instagram's meteoric rise (The Next Web, 2011)](https://thenextweb.com/news/kevin-systrom-on-instagrams-meteoric-rise-and-when-is-it-coming-to-android-interview) — case: Burbn's problems, keeping one core feature, "what you don't do defines your product".
- [Product Sense: The PRODUCT Framework for PMs](https://arshadali.dev/product-management/2026/11/25/product-sense-product-framework) — core framework: problem versus solution, evidence versus hypothesis.
- [Product Sense Interview: The 2026 Guide](https://pminterviewai.com/product-sense-interview) — the four things interviewers score.
- [Product manager interview questions (2026)](https://interviewcopilot.io/blog/product-manager-interview-questions) — the five-step spoken version: goal, user, problem, solution, measure.

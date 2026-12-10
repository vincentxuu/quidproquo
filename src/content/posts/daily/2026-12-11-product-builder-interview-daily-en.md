---
title: "Product Builder Interview Daily — 2026-12-11: Growth & Experimentation"
date: 2026-12-11
category: daily
type: digest
tags: [product-builder-interview, daily, growth]
lang: en
description: "Growth and experimentation drill: when a test loses, look for evidence instead of inventing explanations; when it wins, verify with a blackout test, and at year end check whether the wins actually added up. Case: Flo's onboarding test that lost twice, then won 23%."
tldr: "When an interviewer asks what you do after a losing A/B test, do not just say rerun it. Segment the audience to find evidence, redesign from that evidence, verify a win with a removal test, and check at year end whether the wins really grew the business."
series:
  name: "Product Builder 面試日練"
  order: 114
---

> :globe: [中文版](/posts/daily/2026-12-11-product-builder-interview-daily)

## Today's Topic

The last two Fridays covered growth loops and the viral coefficient k. Today is the other half interviewers love to press on: do you trust your own experiment results? A growth PM's job is not to run more experiments but to avoid fooling themselves. Three questions come up again and again: what do you do when a test loses, can you ship a win straight away, and is a growth chart proof of success? Strong answers do not name tools; they show how "I think" becomes "I saw."

## Core Framework Cheat Sheet

### Framework 1: Iterate on evidence, not on explanations

When a test loses, teams reach for a plausible story (the design is off, the copy is too long) and rerun. Flo's Mike Charniatsou puts it this way: an explanation usually tells you what you want to be true, while evidence tells you where to look; explanations are unlimited, so chasing them becomes a vicious cycle of re-testing. The rule: rerun only when you have new evidence, never on a new explanation alone.

| Step | What to do | How to say it |
|---|---|---|
| 1. Validate the test | Sample ratio, instrumentation, novelty effects | "First I rule out problems with the test itself" |
| 2. Segment for evidence | See who got stuck and at which step | "I look at the funnel by segment, not the average" |
| 3. Redesign from evidence | Fix what the stuck group hit | "This version comes from evidence, not a guess" |
| 4. Blackout a win | Remove the new element and test again | "If removing it loses, the lift is real" |

### Framework 2: Separate correlation from causation, then define the metric

GrowthBook gives an example: teams that used a sample project were twice as likely to pay, so it looks like every new account should get one. But people with a clear project in mind may be more willing both to try the sample and to pay. Separating the two takes random assignment, not a chart. Define the metric on an outcome the customer values (for example a first confirmed booking), not on the action itself (services created), or you are measuring your own default. Three points:

- Keep every assigned user in the denominator, including those who dismiss the guide.
- Assign concurrently rather than comparing last month to this month, or a new partner channel will hand the product credit it did not earn.
- Write guardrails (refunds, support contacts) down in advance, so you do not win one step and lose the lifecycle.

```diagram
title: A losing test: from inventing explanations to finding evidence
desc: Two tests each lose about 10% and the team reruns on explanations; segmenting shows about 75% of users got no result, the evidence-based rewrite wins 23%, and a blackout test confirms it.
caption: Simplified; figures are from Flo's Mike Charniatsou on the Sub Club podcast.
step: Add a step that identifies the perimenopause phase; the test loses about 10%
step: Guess at design fixes and rerun; same result
step: Segment the audience; about 75% were never assigned a phase
step: Rewrite the question with the medical team and let unclassified users move on; wins 23%
step: Blackout removes the new step; the test loses, confirming the lift
---
<svg viewBox="0 0 440 150">
  <path class="dg-line" d="M88 56H112" marker-end="url(#arrow)" data-step="2"/>
  <path class="dg-line" d="M200 56H224" marker-end="url(#arrow)" data-step="3"/>
  <path class="dg-line" d="M312 56H336" marker-end="url(#arrow)" data-step="5"/>

  <g data-step="1 2">
    <rect class="dg-box" x="8" y="28" width="80" height="56" rx="6"/>
    <text class="dg-label" x="48" y="47" text-anchor="middle" dominant-baseline="central">Test loses</text>
    <text class="dg-sub" x="48" y="67" text-anchor="middle" dominant-baseline="central">twice</text>
  </g>

  <g data-step="3">
    <rect class="dg-box" x="112" y="28" width="88" height="56" rx="6"/>
    <text class="dg-label" x="156" y="47" text-anchor="middle" dominant-baseline="central">Segment</text>
    <text class="dg-sub" x="156" y="67" text-anchor="middle" dominant-baseline="central">75% no phase</text>
  </g>

  <g data-step="4">
    <rect class="dg-box dg-box--accent" x="224" y="28" width="88" height="56" rx="6"/>
    <text class="dg-label" x="268" y="47" text-anchor="middle" dominant-baseline="central">Rewrite</text>
    <text class="dg-sub" x="268" y="67" text-anchor="middle" dominant-baseline="central">wins 23%</text>
  </g>

  <g data-step="5">
    <rect class="dg-box" x="336" y="28" width="92" height="56" rx="6"/>
    <text class="dg-label" x="382" y="47" text-anchor="middle" dominant-baseline="central">Blackout</text>
    <text class="dg-sub" x="382" y="67" text-anchor="middle" dominant-baseline="central">loses if cut</text>
  </g>
</svg>
```

## Today's Practice Question

### Question

"Your team added a personalization question to the signup flow, and the A/B test shows conversion down 10%. A colleague says the design is probably bad and suggests redesigning and rerunning. How do you handle it? If the redesign wins, do you ship it to everyone right away?"

(Source: adapted from A/B interview scenarios in the Sub Club podcast and OctoHires; the question is self-written, case details below.)

### How to break it down

1. **Rule out problems with the test**: sample ratio, instrumentation gaps, novelty effects. Only talk product once those are clean.
2. **Find evidence, not explanations**: segment and look at the funnel step by step to see who is stuck and where, rather than accepting "the design is bad."
3. **Rerun only with new evidence**: the redesign must target what you saw, such as "most people could not answer this question," not a hunch about layout.
4. **Do not ship a win blindly**: run a blackout (remove the new element and test again), and check guardrails and downstream metrics such as trial activation and refunds.
5. **Audit at year end**: add up the claimed lifts from the year's experiments and compare with actual business growth; the gap is the share of wins that were never real.

### Sample answer (what you could say in the interview)

> **I would not redesign first; I would look at evidence first.** A 10% drop means I first confirm the test is valid: sample ratio, instrumentation, novelty. Then I segment to see where people get stuck. "The design is bad" is an explanation, and there are unlimited explanations, so I do not want it deciding a rerun. If the breakdown shows most people simply could not answer the question, that is evidence. I would rewrite it with a domain expert and let people who cannot be classified move on instead of blocking them.
>
> **I would not ship a win straight away either.** A lift that big looks too good, so I would run a blackout test: remove the new step and test again. If removing it loses, the lift came from this change. I would also check guardrails, because winning conversion does not mean trial activation, retention and refunds are fine too.
>
> **Finally, I would do a year-end check**: add up the lifts our experiments claimed over the year and compare with actual business growth. A big gap means some wins were not real. That forces the team to write decision criteria before each experiment instead of finding reasons afterward.

### Self-check

| Item | Mentioned? |
|---------|---------|
| Ruled out problems with the test (sample ratio, instrumentation) | |
| Segmented to find evidence instead of accepting an explanation | |
| Reran only with new evidence | |
| Verified a win with a blackout or equivalent | |
| Checked guardrails and downstream metrics, not one step's conversion | |
| Bonus: year-end audit of whether wins added up | |

## Today's Case

**Flo: a test that lost twice, won 23% on the third version, and was verified by a fourth that removed it**

Flo is a women's health app. Its web onboarding team added a step to work out which perimenopause phase a user was in. The hypothesis made sense, but the first test dropped conversion by almost 10%. The team assumed a design problem and ran it again with the same result. Only after segmenting the audience did they find the question was worded so users could not answer it: about 75% were never assigned a phase, and these were people who had clicked an ad promising to tell them their phase, only to see a "sorry, we could not pinpoint it" screen. The third version, rewritten with the medical team and letting unclassified users move on, won 23%. Suspecting it was too good to be true, the team ran a fourth, blackout test that removed the new section entirely; it lost, confirming the uplift. Mike's summary: every iteration built on an explanation lost, and the one built on evidence won.

**Interview link**: when asked "what do you do when a test loses" or "how do you know a win is real," use this order: segment to find evidence, redesign from it, verify with a blackout, and say you also watch guardrails and downstream metrics.

## Further Reading

- [Why experimentation matters in product-led growth](https://www.growthbook.io/insights/why-experimentation-matters-product-led-growth) — correlation versus causation, acquisition mix polluting before/after comparisons, and metric definition by example
- [A/B Testing Interview Questions and Answers (2026)](https://octohires.com/blog/a-b-testing-interview-questions) — ten core questions plus advanced scenarios on peeking, network effects and long-term effects

## References

- [Flo gets 40% of its subscriptions more than six months after install](https://www.revenuecat.com/blog/growth/mike-charniatsou-flo-sub-club-podcast-2026) — Flo's lost-twice-then-23% case, the blackout test, and the year-end check on whether wins add up
- [What 80M users taught Flo about A/B testing](https://subclub.com/episode/what-80m-users-taught-flo-about-ab-testing-mike-charniatsou) — the podcast page behind the case, with key takeaways
- [Why experimentation matters in product-led growth](https://www.growthbook.io/insights/why-experimentation-matters-product-led-growth) — Framework 2: correlation versus causation, concurrent assignment, metric and denominator definition
- [A/B Testing Interview Questions and Answers (2026)](https://octohires.com/blog/a-b-testing-interview-questions) — practice scenario plus guardrail and peeking answer points

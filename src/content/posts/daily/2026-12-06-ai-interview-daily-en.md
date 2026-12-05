---
title: "AI Engineer Interview Drill — 2026-12-06: Behavioral & Weekly Review"
date: 2026-12-06
category: daily
type: digest
tags: [ai-engineer-interview, daily, behavioral]
lang: en
description: "Sunday's behavioral drill: a production model quietly regresses after a routine rollout and no one owns the investigation. We walk through turning that into a STAR story, then review this week's six topics from bias-variance to an agentic RAG paper."
tldr: "Behavioral interviews aren't testing how impressive you are — they're testing whether you'll turn a vague \"it feels worse\" complaint into a verifiable eval process when no one owns the problem, and then turn that process into a standing safeguard for the team."
series:
  name: "AI Engineer 面試日練"
  order: 109
---

> :globe: [中文版](/posts/daily/2026-12-06-ai-interview-daily)

## This Week's Behavioral Drill

### Story frame: driving a cross-team eval safety net for a production model

**Situation**: You're the AI Engineer on your company's core recommendation model. Two weeks after a routine embedding-model upgrade shipped, the business team starts getting scattered complaints that "recommendations got worse." No monitoring alert fired. The data team, the MLOps team, and your own team all say "not our problem" — and the rollout's offline metrics were all normal, even slightly better, at review time.

**Task**: You're asked to produce a clear answer within a week on whether the upgrade actually caused a regression, even though this isn't on anyone's OKRs and all three teams have only half an incentive to help you dig.

**Action**: You break the vague "it feels worse" complaint into something verifiable, instead of arguing about whether the feeling is right — you build a chain of evidence instead. Three layers: first, pull two weeks of production logs before and after the upgrade and compare live CTR and return rate sliced by task type (new-user cold start, repeat purchase, long-tail items), not just the blended average; second, for the cold-start slice you suspect, hand-label 200 samples into a small but clean eval set and run an offline A/B between the old and new embedding model; third, turn the gap into a cross-team-readable comparison report with an explicit counter-case — "if this wasn't caused by the upgrade, here's what we'd expect to see instead" — rather than just handing over a conclusion. Once the report is out, you proactively bring the data and MLOps teams into the same room to look at the numbers together, shifting the conversation from "whose fault" to "what do we monitor before the next rollout."

**Result**: You confirm the regression was a drift in embedding similarity distribution specific to the cold-start slice — masked in the blended average by the other slices. The "slice-level monitoring plus a fixed eval set before every rollout" process you drove afterward cut the quarterly rate of rollback requests for this class of upgrade from 1-2 per quarter down to zero over the following two quarters.

### How to tell this story

- Do: lead with how you turned a vague complaint into something verifiable — that's the part interviewers actually want to hear — before you get to the result. Concrete technical details like "sliced comparison instead of blended average" prove you've actually done this, not memorized a script.
- Do: emphasize that you actively redirected the "whose fault" conversation toward "how do we prevent this next time" — that's a senior signal. Always attach a number to the result, even an estimate, and say how you estimated it.
- Don't: reduce this to a pure debugging story and drop the organizational difficulty — no clear owner, three teams each half-motivated — that's actually what the behavioral round is testing.
- Don't: claim all the credit at the end. Behavioral interviewers will probe "what did everyone else do" — honestly crediting the team is more credible than "I solved it alone."

```diagram
title: How to verify a disputed quality regression
desc: Slice production metrics by task type to find the gap, reproduce it with an offline eval set, then write the cross-team report that drives a standing slice-monitoring and pre-rollout eval process.
caption: Simplified: a real investigation also checks whether the data pipeline or feature distribution drifted at the same time.
step: Slice production metrics before and after the rollout by task type (new user, repeat purchase, long tail)
step: Check whether the cold-start slice actually shows a gap; if not, rule out this rollout as the cause
step: If there's a gap, hand-label 200 samples into an eval set and re-run old vs. new offline
step: Check whether the offline run reproduces the same gap; if not, go back and look elsewhere
step: If it reproduces, write the cross-team report and drive slice monitoring plus pre-rollout eval into standard practice
---
<svg viewBox="0 0 640 548">
  <path class="dg-line" d="M280 34V56" marker-end="url(#arrow)" data-step="1"/>
  <path class="dg-line" d="M280 108V140" marker-end="url(#arrow)" data-step="2"/>
  <path class="dg-line dg-line--warn" d="M376 188H428" marker-end="url(#arrow-warn)" data-step="2"/>
  <path class="dg-line" d="M280 232V264" marker-end="url(#arrow)" data-step="2"/>
  <path class="dg-line" d="M280 316V348" marker-end="url(#arrow)" data-step="4"/>
  <path class="dg-line dg-line--warn" d="M376 396H428" marker-end="url(#arrow-warn)" data-step="4"/>
  <path class="dg-line dg-line--accent" d="M280 440V472" marker-end="url(#arrow-accent)" data-step="4"/>

  <circle class="dg-dot" cx="280" cy="28" r="6" data-step="1"/>

  <g data-step="1">
    <rect class="dg-box" x="120" y="60" width="320" height="48" rx="6"/>
    <text class="dg-label" x="280" y="84" text-anchor="middle" dominant-baseline="central">Slice metrics by task type</text>
  </g>

  <g data-step="2">
    <path class="dg-box" d="M280 144L376 188L280 232L184 188Z"/>
    <text class="dg-label" x="280" y="178" text-anchor="middle" dominant-baseline="central">Gap found?</text>
    <text class="dg-sub" x="280" y="200" text-anchor="middle" dominant-baseline="central">cold start</text>
  </g>

  <g data-step="2">
    <rect class="dg-box dg-box--warn" x="432" y="164" width="176" height="48" rx="6"/>
    <text class="dg-label" x="520" y="188" text-anchor="middle" dominant-baseline="central">Rule out rollout</text>
  </g>

  <g data-step="3">
    <rect class="dg-box" x="120" y="268" width="320" height="48" rx="6"/>
    <text class="dg-label" x="280" y="292" text-anchor="middle" dominant-baseline="central">Build 200-sample eval set, run A/B</text>
  </g>

  <g data-step="4">
    <path class="dg-box" d="M280 352L376 396L280 440L184 396Z"/>
    <text class="dg-label" x="280" y="386" text-anchor="middle" dominant-baseline="central">Reproduced?</text>
    <text class="dg-sub" x="280" y="408" text-anchor="middle" dominant-baseline="central">offline A/B</text>
  </g>

  <g data-step="4">
    <rect class="dg-box dg-box--warn" x="432" y="372" width="176" height="48" rx="6"/>
    <text class="dg-label" x="520" y="396" text-anchor="middle" dominant-baseline="central">Look elsewhere</text>
  </g>

  <g data-step="5">
    <rect class="dg-box dg-box--accent" x="120" y="476" width="320" height="56" rx="6"/>
    <text class="dg-label" x="280" y="496" text-anchor="middle" dominant-baseline="central">Cross-team report</text>
    <text class="dg-sub" x="280" y="516" text-anchor="middle" dominant-baseline="central">drive pre-rollout eval standard</text>
  </g>

  <text class="dg-edge dg-text--warn" x="402" y="176" text-anchor="middle" dominant-baseline="central" data-step="2">no</text>
  <text class="dg-edge" x="290" y="250" text-anchor="start" dominant-baseline="central" data-step="2">yes</text>
  <text class="dg-edge dg-text--warn" x="402" y="384" text-anchor="middle" dominant-baseline="central" data-step="4">no</text>
  <text class="dg-edge" x="290" y="458" text-anchor="start" dominant-baseline="central" data-step="4">yes</text>
</svg>
```

## This Week's Review

| Day | Topic | What we practiced | Self-rating |
|---|---|---|---|
| Mon | ML Fundamentals | Why accuracy breaks down on imbalanced data, and how bias-variance, L1/L2, precision/recall/F1, and train/validation/test splits chain into a full diagnostic | TBD |
| Tue | Deep Learning & NLP | How an MoE router picks experts with top-k + softmax, why the balance loss needs summing across the whole training step instead of one micro-batch, and how Expert Parallelism + EPLB fix inference-time hotspots | TBD |
| Wed | ML System Design | Using a Twilio-scale API traffic prompt to chain feature store, candidate generation + ranking, offline/online metrics, and drift monitoring into one pipeline | TBD |
| Thu | LLM & Agent Engineering | A real OpenAI interview question: a customer says the model got worse after an upgrade — how to pull production traces, build an eval set, and slice by task type instead of arguing from feeling | TBD |
| Fri | Coding | Computing minADE/minFDE for multimodal trajectory prediction in NumPy with zero Python for-loops, while handling per-scenario variable-length ground truth | TBD |
| Sat | Paper Reading | ViBES: turning one-shot multimodal RAG into a budgeted agentic version, with a reward that scores both final-answer correctness and whether it actually found the annotated gold evidence | TBD |

Today's behavioral story actually ties two of this week's topics together: Thursday's "customer says the model got worse after an upgrade" was the technical half of the verification; today's piece is the other half — the organizational reality that no one owns the investigation and three teams are each only half-motivated. Interviewers often fold both questions into the same round.

## Looking Ahead

Next week's topic rotation stays the same (Mon ML Fundamentals through Sun Behavioral), but the questions and papers will be new. The weights in `interview-focus.json` are currently all set to 1, so there's no extra-practice override in effect. If a topic from this week felt especially rough — Wednesday's system design or Friday's NumPy vectorization, for example — you can bump its weight to 2-3 in `src/data/interview-focus.json`, and next week it'll show up as extra practice beyond its fixed day.

## References

- [STAR Interview Questions: What They Are + How to Answer Them (Coursera)](https://www.coursera.org/articles/star-interview-questions) — the reference for this post's STAR framing and dos/don'ts structure
- [Qualcomm Machine Learning Engineer Interview: Questions & Prep (knok.work)](https://knok.work/blog/qualcomm-machine-learning-engineer-interview.html) — the week-4 "behavioral prep and mock interviews" step backs this post's advice to quantify results and avoid vague claims
- [AI Engineering Interview Questions, Company-Wise (GitHub, pallavi-shekhar)](https://github.com/pallavi-shekhar/ai-engineering-interview-questions-company-wise) — documents where the behavioral/"Jedi" round actually sits in several AI companies' real interview loops and what it's paired with

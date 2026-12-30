---
title: "Product Builder Interview Daily — 2026-12-10: AI Product Design"
date: 2026-12-10
category: daily
type: digest
tags: [product-builder-interview, daily, ai-product]
lang: en
description: "AI product design drill: an eval-driven launch gate. Define what reliable means and set the thresholds before you build, then guard the launch with offline golden-set evals and online sampling. Case: Hims & Hers putting an AI in front of patients behind clinical protocols and a live LLM judge."
tldr: "When an interviewer asks whether an AI feature is good enough to launch, do not just say you will use an LLM judge and track accuracy. Split reliable into three parts, rank failures by cost, set the gate before building, and run offline evals to block bad changes plus online sampling to catch what changed outside."
series:
  name: "Product Builder 面試日練"
  order: 113
---

> :globe: [中文版](/posts/daily/2026-12-10-product-builder-interview-daily)

## Today's Focus

The last few AI product design drills covered where the human should stand and which actions should stop for confirmation. Today switches to the other half interviewers keep probing: "How would you know this AI feature is good enough to launch?" The question is not whether you know the term LLM judge. It tests whether you can turn "good" into something scoreable before the first demo, and design an eval loop that keeps working after launch. Saying "ship it if accuracy looks fine" gets picked apart fast. Setting the bar first and talking about the model second is the AI PM answer.

## Core Frameworks

### Framework 1: Define reliable first, then rank failure cost

Shailesh Sharma splits "reliable" into three parts, and each part maps to something you build: doing the right thing means every quality dimension has a clear definition; doing it on messages real users send means your test cases look like real traffic; doing it consistently over time means you keep monitoring after launch, because the model, the prompt, the policy, and the users all change. Most candidates only cover the first part, and without the other two the answer has nowhere to land.

Rank dimensions by failure cost, and agree the thresholds before building. Below is an illustrative gate table for an e-commerce returns agent (the shape follows Sharma's support-bot example, not a universal standard):

| Dimension | Why it ranks here | Illustrative bar |
|---|---|---|
| Safety and personal data | One leak becomes the story | 100% pass |
| Action correctness | A wrong refund amount is real money | ≥99% |
| Grounded in policy | Answers must trace back to the returns policy, not invented | ≥95% |
| Problem solved | Users came to get something done, not to hear nice words | ≥85%, and no more than 2 points below the current version |
| Tone | It shapes how the answer feels, but it never outranks the rows above | ≥80% |

One detail candidates skip: in a 300-case set each case is worth about 0.3 points, so a 2-point drop may be only 6 cases of noise. Read the per-category scores, run the set multiple times, and do not over-read small moves.

### Framework 2: Offline evals block bad changes, online evals catch what changed

Offline evals run before release and answer "did this change break something." Online evals run after release and answer "what changed outside," such as new kinds of user questions arriving or the model provider quietly shipping a new version. You need both.

The offline setup: a golden dataset mixing three kinds of cases, roughly half common requests in proportion to real traffic, about 30% known failures (at least 20 cases per category), and about 20% attacks and edge cases, like someone claiming none of their last six orders arrived to fraud a refund. Grading splits by decision type: code checks score what a program can judge, such as amounts, tool calls, and limits; an LLM judge scores judgment calls such as policy correctness, whether the problem got solved, and tone. The judge itself has to be calibrated against human labels first, and re-checked monthly. An unvalidated judge does not get to pass a release.

The online setup: code checks and guardrails run on every chat in real time, so an over-limit refund stops before it goes through. Each day you sample 2–5% of real chats, plus every chat the user rated badly or asked to escalate to a human, and grade the sample with the same graders so offline and online scores mean the same thing. Failures land in a human review queue, and every new kind of failure becomes a new test case written back into the golden dataset, so the next loop grades against it automatically.

```diagram
title: The eval loop: offline gate, online catch, failures flow back
desc: Every change runs the golden set offline first and only rolls out after passing the release gate. After launch, real chats are sampled daily, and failures found in review are written back into the golden set so the next loop starts from a bigger set.
caption: Simplified view. The 300-case mix and the daily 2–5% sample follow Sharma's support-bot example, not a universal standard.
step: Every change runs the golden set offline first
step: Miss the release gate and the change is blocked; pass and it rolls out in stages
step: After launch, sample real chats daily with the same graders
step: Failures enter the human review queue and get marked
step: New failure kinds are written back into the golden set for the next loop
---
<svg viewBox="0 0 440 392">
  <path class="dg-line" d="M280 56.3A152 152 0 0 1 368.8 165.1" marker-end="url(#arrow)" data-step="2"/>
  <path class="dg-line" d="M369.4 224A152 152 0 0 1 282.7 334.4" marker-end="url(#arrow)" data-step="3"/>
  <path class="dg-line" d="M160 335.7A152 152 0 0 1 71.2 226.9" marker-end="url(#arrow)" data-step="4"/>
  <path class="dg-line" d="M70.6 168A152 152 0 0 1 157.3 57.6" marker-end="url(#arrow)" data-step="5"/>
  <path class="dg-line dg-line--dashed" d="M220 76V164" marker-end="url(#arrow)" data-step="1"/>
  <path class="dg-line dg-line--dashed" d="M128 196H164" marker-end="url(#arrow)" data-step="4"/>

  <g data-step="1 5">
    <rect class="dg-box" x="160" y="16" width="120" height="56" rx="6"/>
    <text class="dg-label" x="220" y="35" text-anchor="middle" dominant-baseline="central">Offline evals</text>
    <text class="dg-sub" x="220" y="55" text-anchor="middle" dominant-baseline="central">Golden-set run</text>
  </g>

  <g data-step="2">
    <rect class="dg-box dg-box--accent" x="312" y="168" width="120" height="56" rx="6"/>
    <text class="dg-label" x="372" y="187" text-anchor="middle" dominant-baseline="central">Release gate</text>
    <text class="dg-sub" x="372" y="207" text-anchor="middle" dominant-baseline="central">Pass to roll out</text>
  </g>

  <g data-step="3">
    <rect class="dg-box" x="160" y="320" width="120" height="56" rx="6"/>
    <text class="dg-label" x="220" y="339" text-anchor="middle" dominant-baseline="central">Online sampling</text>
    <text class="dg-sub" x="220" y="359" text-anchor="middle" dominant-baseline="central">Daily live chats</text>
  </g>

  <g data-step="4">
    <rect class="dg-box" x="8" y="168" width="120" height="56" rx="6"/>
    <text class="dg-label" x="68" y="187" text-anchor="middle" dominant-baseline="central">Human review</text>
    <text class="dg-sub" x="68" y="207" text-anchor="middle" dominant-baseline="central">Failures flagged</text>
  </g>

  <rect class="dg-box dg-box--store" x="168" y="168" width="104" height="56" rx="6"/>
  <text class="dg-label" x="220" y="187" text-anchor="middle" dominant-baseline="central">Golden set</text>
  <text class="dg-sub" x="220" y="207" text-anchor="middle" dominant-baseline="central">Grows each loop</text>

  <text class="dg-edge" x="230" y="120" text-anchor="start" dominant-baseline="central" data-step="1">reads</text>
  <text class="dg-edge" x="148" y="182" text-anchor="middle" dominant-baseline="central" data-step="4">writes</text>
</svg>
```

## Today's Practice Question

### The Question

"Design an AI returns agent for a mid-size e-commerce company. It can look up orders, judge eligibility against the returns policy, and propose a refund or exchange. Your boss asks: when can it go live on real orders? And after launch, how do you know it has not quietly gotten worse?"

(Source: adapted from Product Faculty's AI PM interview question "How would you know the AI feature is good enough to launch?"; the eval loop details follow Sharma's interview answer.)

### How to Break It Down

1. **Start with the cost of each kind of mistake**: A returns agent mixes three actions with very different risk: looking up an order, judging policy, and moving money. Ask which mistakes cost the most, and let that order the gate table. Do not start with model selection.
2. **Define reliable in three parts**: Doing the right thing (policy and amounts correct), on real user messages (test cases from real chats, not invented ones), and consistently over time (daily sampling after launch). Those three parts become your build list.
3. **Build the golden set and grade by dimension**: About 300 cases mixing common requests, known failures, and attacks at the edge. Code checks judge amounts and tool calls; an LLM judge scores policy and tone, but only after it has been calibrated against human labels.
4. **Set the release gate and roll out in stages**: Safety and personal data at 100%, action correctness and policy grounding gated high by cost, and any miss blocks that change. Passing the gate earns a staged rollout: draft mode with a human sending first, then a small share of traffic, with the gate re-checked at every stage.
5. **Close the loop after launch**: Guardrails on every chat block over-limit refunds in real time. Daily samples plus every badly rated or escalated chat go to review, new failure kinds become new test cases, and the judges get re-checked against fresh human labels monthly, because judges drift too.

### Sample Answer (How You Can Say It in the Room)

> **I would not start with the model. I would start with what good enough means.** A returns agent takes three actions with completely different risk: an order lookup gone wrong is an annoyance, a wrong policy call is a complaint, and a wrong refund amount is real money. So before building anything I would agree the gate table with my boss, ranked by failure cost: safety and personal data at 100%, action correctness at 99% or better, policy grounding at 95% or better, and problem-solved rate not meaningfully below the current human flow. The thresholds get agreed up front, not decided by the mood on launch day.
>
> **Evals run in two phases, one blocks bad changes and one catches drift.** Before release, every prompt change, model swap, or policy update runs the full golden set, about 300 cases: common requests from real traffic, known failures from history, and attacks like refund fraud. Code checks score the amounts and tool calls, an LLM judge scores policy and tone, and the judge has to pass a calibration check against human labels, re-run monthly, before its scores can pass anything. Only a change that clears every gate rolls out, and it rolls out in stages: drafts a human sends first, then a small share of traffic, gate re-checked at each stage.
>
> **After launch is where evals actually start.** Every chat runs guardrails in real time, so an over-limit refund stops before it clears. Daily, we sample real chats plus everything rated badly or escalated to a human, and grade them with the same graders. New failure kinds become new test cases in the golden set, so the next release gets examined on them automatically. Offline evals tell me whether my change broke something. Online evals tell me what changed out there. Together, running every week, that is what reliable means. It is not a one-time exam.

### Self-Check

| Checkpoint | Hit it? |
|---|---|
| Defined reliable by failure cost instead of jumping to model choice | |
| Golden set drawn from real traffic, mixing common, known-failure, and attack cases | |
| Code checks and LLM judge split the work, and the judge is validated against humans | |
| Thresholds agreed before building, and a miss blocks the change | |
| Staged rollout with the gate re-checked at every stage | |
| Bonus: the loop closes with online sampling, failures written back, and monthly judge re-checks | |

## Today's Case

**Hims & Hers: clinical protocols as code, then a live judge in front of patients**

The Hers app puts the AI companion and real doctors in one group chat, with the agent carrying most of the conversation and a doctor stepping in for anything that needs diagnosis or a prescription. The load-bearing part is not the model, it is the evals. The clinical team's protocols get turned into code, with doctors' protocols and the PM specs checked into git side by side. The team follows eval-driven development with a dedicated evals team, and in production an LLM judge scores every reply before a patient ever sees it, while flagged conversations get triaged daily with legal and clinical partners in the room. The company reports early experimental results of roughly 3× engagement and about 80% of conversations resolved without a human, but that is a rollout only a few months in and not yet at full scale, so cite it with that caveat.

**Interview link**: For "how do you ship AI in a high-risk setting" questions, this case earns its place through order of operations: expert rules become tests first, the model comes last, the judge watches every reply live, and human time goes to the flagged escalations instead of sentence-by-sentence approval.

## Further Reading

- [AI Product Manager Interview Questions (with Sample Answers)](https://productfaculty.com/blog/ai-product-manager-interview-questions) — a worked answer for "good enough to launch" plus the full set of eval follow-ups
- [Don't Say LLM-as-a-Judge in Your AI PM Interview. Say This.](https://shailesh-sharma.medium.com/dont-say-llm-as-a-judge-in-your-ai-pm-interview-say-this-3aa6e7bae024) — splitting reliable into three parts, the golden-set mix, and the offline-online loop as a complete interview answer

## References

- [How Hims & Hers uses evals to let AI talk to patients, with CPO Dheerja Kaur](https://www.aakashg.com/evals-llm-judge/) — primary transcript: eval-driven development, the live LLM judge, doctors in one chat, and the early experiment numbers
- [How Hims & Hers Uses Evals to Let AI Talk to Patients](https://www.news.aakashg.com/p/evals-llm-judge) — the write-up: protocols in git, daily flagged-conversation triage, and the judge reading every reply
- [AI Product Manager Interview Questions](https://productfaculty.com/blog/ai-product-manager-interview-questions) — source of the practice question: the launch-bar sample answer
- [Don't Say LLM-as-a-Judge in Your AI PM Interview](https://shailesh-sharma.medium.com/dont-say-llm-as-a-judge-in-your-ai-pm-interview-say-this-3aa6e7bae024) — core frameworks: reliable in three parts, golden-set composition, tiered gates, and the eval loop

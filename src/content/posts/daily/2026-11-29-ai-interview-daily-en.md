---
title: "AI Engineer Interview Drill — 2026-11-29: Behavioral & Weekly Review"
date: 2026-11-29
category: daily
type: digest
tags: [ai-engineer-interview, daily, behavioral]
lang: en
description: "Sunday's topic is Behavioral & Weekly Review: by late 2026 many teams' behavioral interviews have shifted from quizzing definitions to handing you a real quality call and watching how you decide what's acceptable — practiced here through a STAR story about a production summarization feature that users said 'felt worse' with no way to quantify it, followed by a recap of all seven topics this week."
tldr: "Today's core story is about turning a fuzzy 'it feels worse' judgment call into a test that stakeholders actually sign off on and that gets re-run on every future deploy, when nobody handed you a clear pass/fail threshold to begin with. What interviewers are checking isn't whether your gut call was right — it's whether you can turn gut feel into a method someone else can reuse."
series:
  name: "AI Engineer 面試日練"
  order: 102
---

> :globe: [中文版](/posts/daily/2026-11-29-ai-interview-daily)

## This Week's Behavioral Interview Practice

### Story Framework: Turning a Quality Judgment Call Into a Repeatable Test When No Threshold Exists

**Situation**: You're the engineer who owns a production summarization feature that condenses long customer-service conversation logs into bullet-point highlights for the support team. One day, several support agents start saying in an internal channel that "the summaries have been missing more key points lately" — but nobody can say exactly which kind of thing is being missed, or how often. Your team never built any automated quality-regression test, and nobody has ever defined how much missing content counts as acceptable. You're asked to decide, within a week, whether to roll the feature back to the previous version.

**Task**: You're expected to determine, with no formal spec and no existing baseline, whether quality has actually regressed — and that judgment can't just be your own gut call. It has to be something the business side can get behind, and it has to become something that gets re-run on every future deploy, not something that disappears once this one incident is resolved.

**Action**: I did three things. First, instead of jumping to a conclusion, I pulled ten real conversation logs that support agents had flagged as problematic and read every summary output myself, breaking "missing key points" into three concrete failure modes — dropped decision items, dropped explicit time commitments the customer made, and minor complaints misclassified as the main issue. Second, I took those three failure modes to two senior support leads and asked them to label twenty new conversation samples' summary outputs as "acceptable" or "unacceptable," and when marking something unacceptable, to say which failure mode it fell under — the point was to make sure the bar wasn't something I alone had set, but something aligned with the people who actually use the feature. Third, I turned those twenty labeled samples into a fixed graded eval set, wrote a script to run the current model against it and measure the rate of each failure mode, then ran the same set against the model version from two weeks earlier to compare.

```diagram
title: From "it feels worse" to a repeatable quality test
desc: When support flags a quality drop with no hard numbers, first collect real failure cases and break them into concrete error modes, then have stakeholders label a sample set as acceptable or unacceptable to build a graded eval set and measure the pass rate. If the pass rate misses the bar stakeholders agreed on, hold the release and list the failing cases; if it clears the bar, ship it and save the eval set as a regression test for every future deploy.
caption: Simplified illustration — in practice this eval set keeps growing as new failure cases turn up; this only shows the first pass at building it.
---
<svg viewBox="0 0 680 530">
  <path class="dg-line" d="M280 34V56" marker-end="url(#arrow)"/>
  <path class="dg-line" d="M280 108V140" marker-end="url(#arrow)"/>
  <path class="dg-line" d="M280 192V224" marker-end="url(#arrow)"/>
  <path class="dg-line" d="M280 276V318" marker-end="url(#arrow)"/>
  <path class="dg-line dg-line--warn" d="M420 366H428" marker-end="url(#arrow-warn)"/>
  <path class="dg-line dg-line--accent" d="M280 410V446" marker-end="url(#arrow-accent)"/>

  <circle class="dg-dot" cx="280" cy="28" r="6"/>

  <rect class="dg-box" x="160" y="60" width="240" height="48" rx="6"/>
  <text class="dg-label" x="280" y="78" text-anchor="middle" dominant-baseline="central">Support says quality is down</text>
  <text class="dg-sub" x="280" y="98" text-anchor="middle" dominant-baseline="central">but no one can quantify it</text>

  <rect class="dg-box" x="160" y="144" width="240" height="48" rx="6"/>
  <text class="dg-label" x="280" y="162" text-anchor="middle" dominant-baseline="central">Collect real failure cases</text>
  <text class="dg-sub" x="280" y="182" text-anchor="middle" dominant-baseline="central">break into error patterns</text>

  <rect class="dg-box" x="160" y="228" width="240" height="48" rx="6"/>
  <text class="dg-label" x="280" y="246" text-anchor="middle" dominant-baseline="central">Stakeholders label samples</text>
  <text class="dg-sub" x="280" y="266" text-anchor="middle" dominant-baseline="central">acceptable vs unacceptable</text>

  <path class="dg-box" d="M280 322L420 366L280 410L140 366Z"/>
  <text class="dg-label" x="280" y="356" text-anchor="middle" dominant-baseline="central">Eval pass rate</text>
  <text class="dg-sub" x="280" y="378" text-anchor="middle" dominant-baseline="central">meets the bar?</text>

  <rect class="dg-box dg-box--warn" x="432" y="338" width="200" height="56" rx="6"/>
  <text class="dg-label" x="532" y="356" text-anchor="middle" dominant-baseline="central">Hold the release</text>
  <text class="dg-sub" x="532" y="378" text-anchor="middle" dominant-baseline="central">list what failed</text>

  <rect class="dg-box dg-box--accent" x="160" y="450" width="240" height="60" rx="6"/>
  <text class="dg-label" x="280" y="470" text-anchor="middle" dominant-baseline="central">Ship it</text>
  <text class="dg-sub" x="280" y="492" text-anchor="middle" dominant-baseline="central">save as a regression test</text>

  <text class="dg-edge dg-text--warn" x="424" y="352" text-anchor="middle" dominant-baseline="central">no</text>
  <text class="dg-edge" x="292" y="428" text-anchor="start" dominant-baseline="central">yes</text>
</svg>
```

**Result**: The comparison showed that the new version's rate for the "dropped time commitment" failure mode had jumped from 6% in the old version to 19%, while the other two failure modes had actually improved. Once the two support leads saw that breakdown, they agreed that the dropped-commitment issue was unacceptable but that a full rollback wasn't necessary — just a fix for that one failure mode. We added an explicit rule to the prompt that same day, re-ran the eval, brought the rate down to 4%, and shipped the next day — the whole decision took a third of the week we'd originally budgeted for it. The longer-term effect was that this twenty-sample graded eval set became a standing check before every deploy, grew to sixty samples within three months as new failure cases turned up, and the team never again had a situation where someone said "quality feels worse" with no way to pin down why.

### How to Tell This Story

- **Do**: Open by being explicit that nobody handed you a clear pass/fail threshold, then describe how you built one out of real cases plus stakeholder input — interviewers are listening for how you create structure out of ambiguity, not whether you already knew the answer.
- **Do**: Emphasize that you turned a one-off judgment call into something anyone can re-run later — that's the difference between individual judgment and a team asset, and it's increasingly the thing 2026 behavioral interviews probe for: more teams now hand candidates a set of real model outputs and ask how they'd decide whether it's safe to ship, rather than quizzing technical vocabulary.
- **Don't**: Avoid framing it as "I just knew from experience that it got worse" — that reads as lacking method. Interviewers want to hear how you turned intuition into something verifiable, not how good your intuition is.
- **Don't**: Don't skip the step where you brought stakeholders in to label what counts as acceptable. Leave that out and it sounds like you set the bar alone behind closed doors, which invites the charge of being arbitrary — and it costs you a chance to show cross-functional collaboration.

## Weekly Review

| Day | Topic | What we drilled | Self-check |
|---|---|---|---|
| Mon | ML Fundamentals | Calibration: a high AUC only means good ranking, not trustworthy probabilities — separating the two with reliability diagrams, ECE, and Brier score | fill in yourself |
| Tue | Deep Learning & NLP | Why KV cache becomes a memory-bandwidth bottleneck at decode time, and how GQA/MQA shrink what gets stored and read by sharing KV heads | fill in yourself |
| Wed | ML System Design | Designing an A/B test for a feed-ranking launch: sample size, SRM, CUPED, peeking, and guardrail non-inferiority tests | fill in yourself |
| Thu | LLM & Agent Engineering | When RAG retrieves conflicting documents, splitting the response into claim matching, metadata checks, and conflict scoring before deciding how to respond | fill in yourself |
| Fri | Coding | Hand-coding a simplified continuous batching scheduler, where the throughput gain depends directly on output-length variance (CV) | fill in yourself |
| Sat | Paper Reading | RLVB (arXiv:2611.32884): outcome reward can't teach "when to answer" — using a simulator's exact posterior as a process reward instead | fill in yourself |
| Sun | Behavioral & Weekly Review | Building a stakeholder-aligned judgment standard with no existing threshold, and turning it into a repeatable pre-deploy regression test | fill in yourself |

## Looking Ahead to Next Week

Next week's topic rotation stays the same (Mon through Sun: ML Fundamentals, Deep Learning & NLP, ML System Design, LLM & Agent Engineering, Coding, Paper Reading, Behavioral & Weekly Review). All seven topic weights in `src/data/interview-focus.json` are currently set to 1, so there's no extra-practice direction flagged this week. If you notice yourself missing the same checklist item every time a topic comes up — say, forgetting monitoring in system-design questions, or edge cases in coding questions — bump that topic's weight to 2-3, and next week's drill will pull it in beyond its regular day.

## References

- [Demystifying evals for AI agents — Anthropic](https://www.anthropic.com/research/demystifying-evals-for-ai-agents) — supports the overall story framework: how to design a one-off quality judgment call into a maintainable eval set split into competency and regression evaluations, mirroring the three steps used to build the graded eval set in the story
- [Hire for Judgment, Not Prompts: How to Build an AI Team That Outlasts the Hype](https://linkedin.com/pulse/hire-judgment-prompts-how-build-ai-team-outlasts-hype-fabian-cooper-kddwf) — supports the story framework and the second "Do": the 2026 shift from quizzing technical vocabulary to handing candidates real outputs and asking how they'd judge whether something is safe to ship
- [35 AI Engineering Problems That Expose the Limits of Senior Developers](https://medium.com/engineering-playbook/35-ai-engineering-problems-that-expose-the-limits-of-senior-developers-977b3a80100b) — background on the kinds of advanced AI-engineering interview questions that cover evaluation and model-behavior judgment
- [hackerrank Engineering Manager Interview: Questions & Prep (2026)](https://knok.work/blog/hackerrank-engineering-manager-interview.html) — supports the overall structure in "How to Tell This Story": the STAR method's Action should take up most of the answer, and Result needs concrete numbers

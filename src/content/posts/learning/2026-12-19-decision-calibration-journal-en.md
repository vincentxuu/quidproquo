---
title: "A good outcome is not a good decision: keeping a calibration journal"
date: 2026-12-19
category: learning
type: deep-dive
tags: [taste, judgment, decision-making, ai]
lang: en
series:
  name: "Cultivating Taste"
  order: 5
tldr: "A good outcome can be luck, and a bad outcome can follow a sound decision. Poker players call confusing the two resulting. My practice: at decision time write the probability, the reasons, and a review date; when the result arrives, only score it—do not rewrite what you thought."
description: "Resulting, premortems, and the Brier score: three tools for judging decision quality separately from outcome quality, with a five-field journal you can copy."
draft: false
---

> :globe: [中文版](/posts/learning/2026-12-19-decision-calibration-journal)

The previous essay covered the in-the-moment move: answer first, then look. This one covers the afterwards move: how not to be fooled by the result.

Start with the most common misjudgment. A hard thing ships, and buried in the process was an obvious gamble—numbers unfinished, staffing short, schedule compressed past reason. Celebrating the ship makes it easy to record "it worked" as "that gamble was right." Next time the stakes are larger, the same gamble gets copied, with no smaller chance of failure—just a new scene.

## My judgment: score twice, separately; only reconcile, never rewrite

I score every important decision twice, always in separate lines:

1. **Decision quality**: given what could be known at reasonable cost, did the reasoning hold? Were the opposing cases considered?
2. **Outcome quality**: how did it actually turn out?

The two scores must not lend points to each other. Annie Duke, in *Thinking in Bets*, calls the confusion **resulting**: inferring decision quality from outcome quality. Her example is Seattle's pass call from the one-yard line in Super Bowl XLIX—intercepted, universally criticized. Given the situation and the low base rate of interceptions on such plays, Duke argues it was a defensible decision paired with a bad outcome.[^1]

The more dangerous cell is the opposite: a bad decision with a good outcome. It teaches the wrong lesson most effectively, because it lets you copy the error with a success story attached.

```diagram
title: Score decision quality and outcome quality separately
desc: The four cells combine decision quality with outcome quality; dumb luck (bottom right) is the most dangerous, because it records luck as method.
caption: The one-yard-line pass example is from Annie Duke, Thinking in Bets: a defensible decision with a bad outcome.
---
<svg viewBox="0 0 640 456">
  <line class="dg-rule" x1="384" y1="40" x2="384" y2="420"/>
  <line class="dg-rule" x1="88" y1="230" x2="616" y2="230"/>
  <path class="dg-axis" d="M150 420V36" marker-end="url(#arrow)"/>
  <path class="dg-axis" d="M150 420H620" marker-end="url(#arrow)"/>
  <text class="dg-small" x="138" y="48" text-anchor="end" dominant-baseline="central">Dec. quality High</text>
  <text class="dg-small" x="138" y="408" text-anchor="end" dominant-baseline="central">Dec. quality Low</text>
  <text class="dg-small" x="158" y="440" dominant-baseline="central">Outcome quality Low</text>
  <text class="dg-small" x="616" y="440" text-anchor="end" dominant-baseline="central">Outcome quality High</text>
  <text class="dg-tag" x="166" y="60" dominant-baseline="central">Good call, bad luck: keep going</text>
  <text class="dg-tag" x="600" y="60" text-anchor="end" dominant-baseline="central">Earned success</text>
  <text class="dg-tag" x="166" y="400" dominant-baseline="central">Earned failure: fix process</text>
  <text class="dg-tag dg-text--warn" x="600" y="400" text-anchor="end" dominant-baseline="central">Dumb luck: most dangerous</text>
  <circle class="dg-dot dg-dot--accent" cx="196" cy="118" r="7"/>
  <text class="dg-label dg-text--accent" x="212" y="118" dominant-baseline="central">One-yard-line call</text>
  <text class="dg-sub" x="212" y="140" dominant-baseline="central">Defensible call</text>
  <text class="dg-sub" x="212" y="158" dominant-baseline="central">Bad outcome</text>
</svg>
```

So my practice is: **at decision time, write the probability, the reasons, and a review date; when the date arrives, only reconcile—was the probability accurate, which reason did new information overturn—without rewriting the original judgment.** Rewriting what you thought is the easiest self-soothing move, and the key reason calibration never improves.

## Calibration: things you call 70% should happen about 70% of the time

Calibration measures whether events you call 70% likely happen roughly 70% of the time. Calling 90% on things that almost always happen, and 30% on things that rarely do, means you can separate signal. Calling everything 60–80% means you are hedging, not informing.

The standard yardstick is the Brier score (lower is better, 0 is perfect). For yes/no events: subtract the outcome (1 happened, 0 did not) from your probability, square it, and average. Always saying 50% scores 0.25—below that, your probabilities carry information beyond coin-flipping.[^2]

The number itself matters less than what it forces: questions must resolve ("ships by September 30" works; "goes well" does not), you must use the full range (write 95% when you mean it, not 70% for everything), and you must update in small steps—Tetlock's best forecasters revised often and incrementally rather than in occasional big swings.[^3]

That is why calibration must be written down. No record, no score. No score, no way to tell "I got more accurate" from "I merely got bolder."

But training transfer deserves a question mark. Stone et al. (2023) found automated calibration training reduced overconfidence in a controlled task (modified blackjack) but not in realistic baseball forecasting; Gruetzemacher et al. (2024), using an interactive app in a college football forecasting tournament, did find improvement.[^5] Read together, the honest conclusion is: feedback can improve calibration, but effects depend on task realism and feedback timing—"I trained" is not a guarantee.

[^5]: Stone et al. (2023, JBeDM) split by task (controlled: effective; realistic: not); Gruetzemacher et al. (2024) is exploratory (153 business students, 52 forecasts). Cited here only for the transfer limit.

## Inversion: assume failure, list how it died

Resulting guards the afterwards; Gary Klein's premortem guards the beforehand: before work starts, assume "six months from now it has failed badly," have everyone write failure reasons alone first, then rank them together. Klein cites Mitchell, Russo & Pennington (1989): imagining an event has already happened increased the number of reasons people generated by about 30%.[^4]

Note the yardstick: the original study measured the *count of reasons generated*, not a 30% improvement in judgment accuracy. Essay 1 in this series used the looser phrasing; here is the precise one: a premortem makes you think of more ways to die, and turns dissent in a meeting from disloyalty into contribution. Whether each listed failure mode deserves belief still has to be judged case by case.

In AI collaboration the premortem has one extra use: put "I merely approved the model's output" on the failure list. It feels redundant in the moment. At reconciliation time it becomes a named failure cause instead of a vague "my judgment was off this time."

## Systems: a journal is a small system, not a notebook

A decision journal that is light enough to keep needs five fields:

| Field | What to write |
|---|---|
| Decision | One sentence stating the choice made |
| Probability | A number on a resolvable question (e.g., "live by Sep 30: 60%") |
| Reasons | Your three main grounds, plus the weakest link you know of |
| Review date | When the outcome is decidable or circumstances change |
| Reconciliation | Two lines only: was the probability accurate, which reason fell |

Two rules while writing. First, write before discussing: premortem experience says write alone first, answer-first experience says judge alone first—discussion anchors on whoever speaks first. Second, reconciliation stays reconciliation: a good outcome does not whitewash a bad decision, and a bad outcome does not rewrite a good decision into a black mark. Keep the cells separate and learning happens. The open-source decision-log app is built in exactly this shape: forced probabilities, outside view and pre-committed reasons first, then Brier/ECE scoring with a calibration curve—code and scoring tests public, directly comparable field by field.[^6] A different route to visible judgment is Jeff Gothelf's four-part rubric, scoring a decision 1–3 on dimensions like customer evidence: it makes "was that a good call?" discussable and teachable. Unlike a journal, it scores the team's process, not one person's probability accuracy.[^7]

[^6]: decision-log (GitHub): single-user local Next.js/SQLite app; scoring is centralized in `src/lib/calibration.ts` with known-answer tests.
[^7]: Gothelf's rubric is a teaching framework from practitioner experience, not a peer-reviewed scale; borrowed here only for the "make judgment visible" move.

The cost is about ten minutes per entry. It does not fit every decision: reversible, low-stakes calls should just be made. Save the effort for reversals that are expensive—hires, architecture choices, launch dates, whether to cut a feature already three weeks built.

## The principle

**Write the probability and the reasons at decision time; when the result arrives, only reconcile—never rewrite.**

Taste does not grow from the number of judgments. It grows from the number of judgments reality has scored. Written probabilities do not become accurate on their own, but they accumulate into a mirror for your own biases.

## Three months later, how will I revisit this?

On March 19, 2027, I will compute the first batch's Brier score and calibration table: did high-probability calls actually happen, and where did the middle range land? If everything sits at 60–80%, I am still hedging—the fix is writing style (use the ends), not more fields. If reconciliation keeps getting skipped, the review date was set wrong; shorten it.

The previous essay's answer-first guards against surrender in the moment. This essay's journal guards against rewriting afterwards. Together they are what this series means by self-calibration.

## References

- [Annie Duke — Don't Be a Resulter](https://annieduke.substack.com/p/dont-be-a-resulter)
- [Gary Klein — Performing a Project Premortem (HBR, 2007)](https://hbr.org/2007/09/performing-a-project-premortem)
- [Better Decisions Cheatsheet: Pre-mortems, Decision Journals and Calibration (2025)](https://alecor.net/content/2025/07/30/better-decisions-cheatsheet.html)
- [Stone et al. — Automated calibration training for forecasters (2023)](https://doi.org/10.1002/bdm.2334)
- [Gruetzemacher et al. — Calibration training using an interactive app (2024)](https://doi.org/10.1002/ffo2.177)
- [decision-log (GitHub open-source calibration journal)](https://github.com/Warlockobama/decision-log)
- [Jeff Gothelf — Four Ways to Measure Judgment (2026)](https://jeffgothelf.com/blog/you-can-quantify-cost-here-are-four-ways-to-measure-judgment)
- [Essay 1: In the AI Era, Taste Is an Amplifier](/posts/learning/2026-08-20-taste-as-amplifier-en)
- [Previous essay: The model already answered. Are you still thinking?](/posts/learning/2026-12-19-detecting-cognitive-surrender-en)

[^1]: Duke's resulting example is Seattle's one-yard-line pass call in Super Bowl XLIX; this essay paraphrases her argument—see the original for detail.
[^2]: Brier scores come in 0–1 and 0–2 scales (whether both outcomes are summed). Check the scale before comparing numbers. This essay uses 0–1.
[^3]: Tetlock and colleagues' training studies show feedback-based probability training improves calibration; this essay uses only the qualitative finding, not a single study's effect size.
[^4]: Mitchell, Russo & Pennington (1989) measured the count of reasons generated; claims about premortem accuracy need separate evidence, which this essay does not assert.

## Update Log

- 2026-12-20: Added the decision-quality × outcome-quality quadrant diagram.

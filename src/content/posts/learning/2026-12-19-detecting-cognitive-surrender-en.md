---
title: "The model already answered. Are you still thinking? Approving vs. judging"
date: 2026-12-19
category: learning
type: deep-dive
tags: [taste, judgment, decision-making, ai]
lang: en
series:
  name: "Cultivating Taste"
  order: 4
tldr: "When the model proposes the frame, the recommendation, and the draft, and the human only approves, independent thought contributed zero. My practice is answer first, then look: write your own judgment before seeing the suggestion, then say in your own words why you changed or did not."
description: "Three forms of approval, evidence on overreliance and cognitive forcing, and a low-effort answer-first practice for keeping judgment in the loop."
draft: false
---

> :globe: [中文版](/posts/learning/2026-12-19-detecting-cognitive-surrender)

The first essay in this series put "detecting cognitive surrender" in the last layer, in a single line: are you thinking, or merely approving AI output? This essay unpacks that line into a practice.

The object is a moment you meet every day: the model offers a frame, a recommendation, or a draft first. You read it carefully, nod, and work moves on. Afterwards, without borrowing the model's wording, can you state your own reason for the decision?

## My judgment: answer first, then look, then say it in your own words

I favor one order: **write your own judgment first, then look at the model's suggestion, then say in your own words why you changed or did not.**

The order sounds like a detour. In fact it changes who is judging. If the suggestion arrives first, what remains is an impression to approve or reject. If your judgment is written down first, you have something to compare it against—where it agrees, where it differs, and whether the difference is new information the model supplied or an assumption you do not accept.

This is not anti-AI. Suggestions are often better than what I would have thought first. The question is only whether I participated in this judgment. A decision I participated in can be revised by experience later. A decision I merely approved teaches nothing when it goes wrong, because the error was not in my judgment—I made none.

Anthropic's 2026 study measured this in a learning setting: 52 engineers learning an unfamiliar library, the AI-assisted group scored 17 points lower on a quiz minutes later (50% vs. 67%), concentrated in debugging questions. The authors stress the difference was not AI versus no AI, but how: participants who asked follow-ups and conceptual questions while coding retained more.[^5] Preliminary and small—do not extrapolate to senior practitioners—but the direction matches answering first: participate in understanding, do not merely receive output.

[^5]: Anthropic study (n=52, Trio library task) calls itself preliminary; the speed difference was not significant. Cited here: the quiz gap and the usage difference.

## Detecting cognitive surrender: three forms of approval

I split approval into three forms. They all look like "using AI," and the work they do is completely different:

| Form | What you actually did | What remains |
|---|---|---|
| Take it wholesale | Adopt the suggestion with no version of your own to compare | A result, no revisable judgment |
| Nod at the explanation | Read the model's rationale and find it reasonable | An impression of the rationale, easily confused with having thought |
| Answer, then compare | Write your judgment and reason first, then see where the suggestion differs | Two judgments to compare; the difference itself is information |

```diagram
title: Suggestion first leaves only approval; answer first gives you something to compare
desc: When the suggestion arrives first, only an approve-or-reject impression remains; writing your judgment first gives two judgments to compare.
caption: Same tools, only the order changes: judgment exists before the suggestion, and the difference itself is information.
---
<svg viewBox="0 0 640 452">
  <text class="dg-heading" x="52" y="28" dominant-baseline="central">Suggestion first</text>
  <text class="dg-heading" x="372" y="28" dominant-baseline="central">Answer first</text>
  <line class="dg-rule" x1="320" y1="16" x2="320" y2="308"/>
  <path class="dg-line" d="M160 100V132" marker-end="url(#arrow)"/>
  <path class="dg-line dg-line--accent" d="M480 100V132" marker-end="url(#arrow-accent)"/>
  <path class="dg-line" d="M480 188V220" marker-end="url(#arrow)"/>
  <rect class="dg-box" x="52" y="56" width="216" height="44" rx="6"/>
  <text class="dg-label" x="160" y="78" text-anchor="middle" dominant-baseline="central">Model suggestion</text>
  <rect class="dg-box dg-box--warn" x="52" y="136" width="216" height="56" rx="6"/>
  <text class="dg-label" x="160" y="158" text-anchor="middle" dominant-baseline="central">Approve / reject</text>
  <text class="dg-sub" x="160" y="178" text-anchor="middle" dominant-baseline="central">No version of your own</text>
  <rect class="dg-box dg-box--accent" x="372" y="56" width="216" height="44" rx="6"/>
  <text class="dg-label" x="480" y="78" text-anchor="middle" dominant-baseline="central">Your judgment</text>
  <rect class="dg-box" x="372" y="136" width="216" height="44" rx="6"/>
  <text class="dg-label" x="480" y="158" text-anchor="middle" dominant-baseline="central">Model suggestion</text>
  <rect class="dg-box" x="372" y="224" width="216" height="56" rx="6"/>
  <text class="dg-label" x="480" y="246" text-anchor="middle" dominant-baseline="central">Compare</text>
  <text class="dg-sub" x="480" y="266" text-anchor="middle" dominant-baseline="central">What changed, and why</text>
  <g class="dg-badge"><circle cx="36" cy="164" r="10"/><text x="36" y="164" text-anchor="middle" dominant-baseline="central">−</text></g>
  <g class="dg-badge dg-badge--accent"><circle cx="356" cy="78" r="10"/><text x="356" y="78" text-anchor="middle" dominant-baseline="central">+</text></g>
  <g class="dg-badge"><circle cx="356" cy="252" r="10"/><text x="356" y="252" text-anchor="middle" dominant-baseline="central">+</text></g>
  <line class="dg-rule" x1="52" y1="308" x2="588" y2="308"/>
  <text class="dg-tag" x="52" y="332" dominant-baseline="central">CHANGES</text>
  <g class="dg-badge dg-badge--accent"><circle cx="64" cy="364" r="10"/><text x="64" y="364" text-anchor="middle" dominant-baseline="central">+</text></g>
  <text class="dg-sub" x="84" y="364" dominant-baseline="central">Add Your judgment: write it before the suggestion</text>
  <g class="dg-badge"><circle cx="64" cy="396" r="10"/><text x="64" y="396" text-anchor="middle" dominant-baseline="central">+</text></g>
  <text class="dg-sub" x="84" y="396" dominant-baseline="central">Add Compare: the gap between judgments is new info</text>
  <g class="dg-badge"><circle cx="64" cy="428" r="10"/><text x="64" y="428" text-anchor="middle" dominant-baseline="central">−</text></g>
  <text class="dg-sub" x="84" y="428" dominant-baseline="central">Remove Approve / reject: no nod-only ending</text>
</svg>
```

The second form is the easiest to misjudge. In a 2021 experiment (N=199), Buçinca and colleagues found that adding explanations next to suggestions did not reduce following wrong suggestions; some studies even found explanations made adoption more likely. An explanation makes you feel you understood, but understanding a rationale and producing one are different things.[^1]

In the same experiment, what worked was "cognitive forcing": making people judge first, delaying the suggestion, or requiring a human reason before showing the model's. Those designs significantly reduced overreliance. The cost is just as clear: the designs that reduced overreliance most received the lowest subjective ratings, and benefits concentrated among people higher in need for cognition. Answering first works, and it is more tiring. How tiring, and for whom, has no one-size answer.

A 2025 CHI follow-up split "explanation" further: explanations raised adoption of both correct and incorrect answers (and reduced follow-ups), but sources behaved differently—they raised adoption of correct answers while lowering adoption of wrong ones. What helps discrimination is not "having a rationale" but "a rationale you can check."[^4] That supports answering first: only with a judgment of your own can you use sources to compare, instead of being carried by fluent prose.

[^4]: The CHI 2025 large-scale experiment (arXiv:2502.08554) also found that inconsistent explanations reduced overreliance on wrong answers.

## Empathy: surrender is easiest when you are tired

A large Microsoft Research survey at CHI 2025 (319 knowledge workers using AI, 936 real cases) measured self-reported mental effort, not performance—keep that boundary clear. Its direction is useful: higher confidence in AI was associated with less reported critical thinking; higher confidence in one's own ability was associated with more, at a higher perceived cost. On high-stakes tasks requiring accuracy people spent more effort; on routine tasks under time pressure they spent less.[^2]

That describes when surrender happens. It is rarely "I do not care about quality." It is the tired, rushed moment when one more round of thought is a cost. Vincent Yu's framework from essay 1—taste as pattern recognition plus building and defending criteria—lowers the bar here: defending does not need to be long. **After reading the suggestion, close it and state in one sentence of your own why you accept or reject it.** If you cannot, you usually do not lack an opinion; you have not formed one yet.

Logan Lincoln's 2026 account of taste in the AI era splits taste into judgment under ambiguity, empathy from accumulated exposure, and restraint about when to stop. That is an argument, not evidence, but it fits: answering first is not an extra ritual. It forces judgment and empathy to move before the suggestion arrives, leaving a version that is yours.[^3]

## Calibration: write the confidence down too

Answering first only covers whether you thought in the moment. Whether you thought well needs a later reckoning—next essay's topic. One hook belongs here: when you answer first, note your confidence ("about 70%"), and if the suggestion changes your mind, note whether the reason is new information or fear of being wrong.

Three months later I will ask three questions: how often I answered first, how often answering first led me to reject or revise a suggestion, and how often the suggestion turned out right while my first answer was wrong. If the second number is near zero, answering first is only a ritual. If you never look at the third, it becomes an excuse for stubbornness.

## The principle

**Answer first, then look; afterwards say in your own words why you changed or did not. If you cannot say it, you have not finished thinking.**

Models propose, frame, recommend, and draft quickly. Only one thing slows down: letting your own judgment exist first, then letting it meet the suggestion.

## Three months later, how will I revisit this?

On March 19, 2027, I will count how often I actually answered first and what the confidence reckoning shows. If answering first keeps getting skipped, I will change the trigger (for example, only on irreversible decisions), not abandon the move. If answering first makes me overturn good suggestions more often, I will lower its weight.

Essays 2 and 3 asked the same question of speaking products—which decisions does the practice leave to you? AI collaboration asks it too: look first at what work this round still leaves for you to do.

## References

- [Buçinca, Malaya & Gajos — To Trust or to Think: Cognitive Forcing Functions Can Reduce Overreliance on AI (CSCW 2021)](https://arxiv.org/html/2102.09692)
- [Lee et al. — The Impact of Generative AI on Critical Thinking (CHI 2025), Microsoft Research summary](https://www.microsoft.com/en-us/research/blog/the-future-of-ai-in-knowledge-work-tools-for-thought-at-chi-2025)
- [Logan Lincoln — Taste Is the Last Skill AI Can't Commoditise (2026)](https://loganlincoln.com/blog/taste-last-skill-ai-cant-commoditise)
- [Fostering Appropriate Reliance on LLMs: Explanations, Sources, and Inconsistencies (CHI 2025)](https://arxiv.org/html/2502.08554)
- [Anthropic — How AI assistance impacts the formation of coding skills (2026)](https://www.anthropic.com/research/AI-assistance-coding-skills)
- [Art Kreimer — What Product Taste Actually Is (2026)](https://www.artkreimer.com/product_taste/)
- [Essay 1: In the AI Era, Taste Is an Amplifier](/posts/learning/2026-08-20-taste-as-amplifier-en)

[^1]: Buçinca et al.'s forcing designs included delaying the suggestion and requiring a human judgment first. They reduced overreliance, scored lowest subjectively, and effects were moderated by need for cognition.
[^2]: Lee et al.'s survey is self-reported: the confidence association is correlational, not causal evidence that AI use reduces ability.
[^3]: Lincoln's three-part account is a first-person argument used here to name the practice, not cited as evidence.

## Update Log

- 2026-12-20: Added the suggestion-first vs answer-first before/after diagram.

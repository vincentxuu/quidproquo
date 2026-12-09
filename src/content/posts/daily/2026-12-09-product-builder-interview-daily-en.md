---
title: "Product Builder Interview Daily — 2026-12-09: Strategy & Execution"
date: 2026-12-09
category: daily
type: digest
tags: [product-builder-interview, daily, strategy]
lang: en
description: "Execution drill: the team your launch depends on is three weeks behind and hasn't said so officially. Practice going to the source first, turning bad news into options, and using DACI to make clear who decides. Case: Apple delaying the more personalized Siri."
tldr: "When a dependency slips, the interviewer isn't listening for how hard you chase. They want to hear you confirm at the source, lay out three options (cut scope, move the date, add resources), and say who decides, who will be disappointed, and what signal would change your mind."
series:
  name: "Product Builder 面試日練"
  order: 112
---

> :globe: [中文版](/posts/daily/2026-12-09-product-builder-interview-daily)

## Today's Focus

The last few Strategy drills were almost all about moats and market positioning. Today switches to the Execution half: the plan is set, and then something goes wrong. "A team you depend on just slipped. What do you do?" is one of the most common execution prompts, and third-party question banks list a behavioral version of it for both Microsoft and Google PM loops. The interviewer is checking whether you stay calm in front of bad news, lay out the options, make a call, and tell the right people. Chasing harder is not the answer they want.

## Core Frameworks

**Framework 1: Five moves for an execution answer** (from Builders Camp's execution interview guide)

| Move | What to say in a sentence or two |
|---|---|
| 1. Restate the constraint | What is fixed and what can move: date, team, scope, quality bar. If the prompt hides it, ask: "Is this date tied to an external commitment?" |
| 2. Name the lens | Pick one rule and say why it fits: cost of delay (what each day of waiting costs), value against effort, or reversibility (protect what you can't undo) |
| 3. Make the call | Pick one option, specific enough that the team could start tomorrow |
| 4. Say who loses and how they hear | Whose option got cut, and when and how they find out |
| 5. Name the signal that would change your mind | One observable number or event, and the date you'll look for it |

The guide's point: most candidates manage moves 1 to 3. Moves 4 and 5 are what separate people, because they show you'll keep managing the decision after you make it.

**Framework 2: DACI, making clear who decides** (Atlassian Team Playbook)

| Role | Who it is | In a slip question, usually |
|---|---|---|
| Driver | Gathers information, frames the options, gets a decision made by an agreed date | You (the PM) |
| Approver | The one person who makes the final call | The product owner or the business lead for the launch |
| Contributors | Have expertise and make recommendations, but no vote | Dependency team lead, engineering, marketing |
| Informed | Told once the decision is made | Support, sales, external comms |

Atlassian insists there is only one Approver. The most common mistake in slip questions is a PM quietly moving the date alone, or throwing the problem into a big meeting where nobody actually decides.

## Today's Practice Question

### The Question

"Your model launch depends on the infrastructure team finishing a new serving cluster. They're three weeks behind and haven't said so officially. What do you do?" Follow-up (our own): marketing has already announced the launch date publicly. Does that change your approach?

(Source: a representative AI TPM execution-round question from productinterview.tools; the site notes its played-out interview is a written example, not a real transcript. The follow-up is our own addition.)

### How to Break It Down

1. **Clarify the problem**: Ask "who estimated the three weeks and how reliable is it," "is the date tied to an external commitment," and "what's the minimum capacity the core experience needs." The prompt says "haven't said so officially" on purpose. It tests whether you go to the source privately before escalating over anyone's head.
2. **Define who is affected**: Three groups: users waiting for the feature, marketing or sales who made promises outside, and the team you depend on. Each cares about something different, so the trade-offs differ too.
3. **Structure the analysis**: Following Framework 1, use cost of delay and reversibility as the lens and line up the options: launch at smaller scale on existing capacity, move the date, or add resources to help the dependency team catch up.
4. **Propose a solution**: Pick one and say who will be disappointed. If you need to escalate, bring the dependency team with you to the Approver. Don't go around them.
5. **Define success**: Not "launched on time," but "core metrics within the launched scope hit target," plus a leading signal: whether the dependency team's new estimate slips again.

```diagram
title: When a dependency slips, first ask if scope can shrink
desc: After hearing about the slip, confirm at the source. If cutting scope still keeps the core experience, ship on time; if not, check whether the date is tied to an external commitment. If it is, escalate with options; if not, move the date.
caption: Simplified, based on the answer structures from productinterview.tools and Builders Camp. The add-resources option is covered in the text and left out of the diagram.
step: Hear about the slip, then confirm the cause and new estimate with the dependency team
step: If a smaller scope still keeps the core experience, ship smaller on the original date
step: If not, check whether the date is tied to an external commitment; if so, bring options to the Approver
step: If there's no external commitment, move the date and update the plan and risk log
---
<svg viewBox="0 0 448 464">
  <path class="dg-line" d="M120 34V56" marker-end="url(#arrow)" data-step="1"/>
  <path class="dg-line" d="M120 108V140" marker-end="url(#arrow)" data-step="2"/>
  <path class="dg-line dg-line--accent" d="M216 188H268" marker-end="url(#arrow-accent)" data-step="2"/>
  <path class="dg-line" d="M120 232V264" marker-end="url(#arrow)" data-step="3"/>
  <path class="dg-line" d="M216 312H344Q352 312 352 320V344" marker-end="url(#arrow)" data-step="3"/>
  <path class="dg-line" d="M120 356V388" marker-end="url(#arrow)" data-step="4"/>

  <circle class="dg-dot" cx="120" cy="28" r="6" data-step="1"/>

  <g data-step="1">
    <rect class="dg-box" x="52" y="60" width="136" height="48" rx="6"/>
    <text class="dg-label" x="120" y="84" text-anchor="middle" dominant-baseline="central">Verify first</text>
  </g>

  <g data-step="2">
    <path class="dg-box" d="M120 144L216 188L120 232L24 188Z"/>
    <text class="dg-label" x="120" y="178" text-anchor="middle" dominant-baseline="central">Cut scope?</text>
    <text class="dg-sub" x="120" y="200" text-anchor="middle" dominant-baseline="central">core intact</text>
  </g>

  <g data-step="2">
    <rect class="dg-box dg-box--accent" x="272" y="164" width="160" height="48" rx="6"/>
    <text class="dg-label" x="352" y="188" text-anchor="middle" dominant-baseline="central">Ship smaller</text>
  </g>

  <g data-step="3">
    <path class="dg-box" d="M120 268L216 312L120 356L24 312Z"/>
    <text class="dg-label" x="120" y="302" text-anchor="middle" dominant-baseline="central">Public date?</text>
    <text class="dg-sub" x="120" y="324" text-anchor="middle" dominant-baseline="central">event, contract</text>
  </g>

  <g data-step="3">
    <rect class="dg-box" x="272" y="348" width="160" height="56" rx="6"/>
    <text class="dg-label" x="352" y="366" text-anchor="middle" dominant-baseline="central">Escalate</text>
    <text class="dg-sub" x="352" y="388" text-anchor="middle" dominant-baseline="central">Approver decides</text>
  </g>

  <g data-step="4">
    <rect class="dg-box" x="40" y="392" width="160" height="56" rx="6"/>
    <text class="dg-label" x="120" y="410" text-anchor="middle" dominant-baseline="central">Move the date</text>
    <text class="dg-sub" x="120" y="432" text-anchor="middle" dominant-baseline="central">update plan, risks</text>
  </g>

  <text class="dg-edge" x="242" y="176" text-anchor="middle" dominant-baseline="central" data-step="2">Yes</text>
  <text class="dg-edge" x="130" y="248" text-anchor="start" dominant-baseline="central" data-step="3">No</text>
  <text class="dg-edge" x="276" y="300" text-anchor="middle" dominant-baseline="central" data-step="3">Yes</text>
  <text class="dg-edge" x="130" y="372" text-anchor="start" dominant-baseline="central" data-step="4">No</text>
</svg>
```

### Sample Answer (how you might say it in the room)

> **Confirm before escalating**: My first step is to talk privately with the infrastructure lead and ask three things: what's really blocking them, what the new estimate is, and whether there's anything we can help with. Say the answer is that hardware arrived late and some of it is faulty, and they expect three to four more weeks. I still don't escalate yet, because all I have is a problem, not options.
>
> **Turn bad news into options**: I'd use cost of delay as the lens and lay out three options. One, open to a small group of users on existing capacity: the core inference experience holds, but scale is limited. Two, push the whole launch back four weeks. Three, borrow people from another project to help validate the hardware, which slows another product line. If marketing has already announced the date, option one becomes much more valuable, because a public promise is hard to take back.
>
> **Say who decides, who loses, and what would change my mind**: I'd go to the product owner together with the infrastructure lead, bring all three options, recommend the first, and let the product owner decide. The sales team expecting a full rollout loses out, so I'd align with them in person on the new rollout schedule the same day. Every week I'd watch two signals: whether the cluster estimate slips again, and whether latency and error rates for the small launch stay under threshold. If either breaks, we switch to the delay option.

### Self-Check

Use this table to check whether your answer covered the key points:

| Check item | Covered? |
|---------|---------|
| Confirmed cause and new estimate at the source, without going over heads or blaming | |
| Named a lens (cost of delay, reversibility) instead of picking by feel | |
| Laid out at least three options, each with its cost | |
| Said who the Approver is and which option you recommend | |
| Named who will be disappointed, and when and how they hear | |
| Bonus: named the signal that would change your decision, and how you protect the relationship with the dependency team | |

## Today's Case

**Apple: delaying the more personalized Siri was the right execution call; the cost came from a promise already sold**

At WWDC in June 2024, Apple showed a Siri that understands personal context and can act across apps, and it featured the capability in an iPhone 16 TV ad starring Bella Ramsey. On March 7, 2025, an Apple spokesperson told John Gruber: "It's going to take us longer than we thought to deliver on these features and we anticipate rolling them out in the coming year." Within days Apple made the ad private, and a false-advertising class action followed. In May 2026 Apple agreed to a $250 million settlement while denying all the allegations. The personalized Siri was finally announced at WWDC 2026 and shipped with iOS 27 in September.

**Interview angle**: Use this for "how do you communicate a delay externally" or "when should you delay instead of forcing a launch." The delay itself wasn't the mistake; Gruber praised Apple at the time for setting expectations accurately. The problem was that marketing promoted the feature before it was ready. In DACI terms, external promotion, which should only have been informed, turned an unconfirmed date into a commitment ahead of time (this is our reading; Apple hasn't described its internal process this way). When you get the follow-up "marketing already announced the date," this example shows why an external commitment makes the cost of delay jump.

## Further Reading

- [How to answer product manager execution interview questions](https://builderscamp.com/guides/interview/product-manager-execution-interview-questions) — the full five moves and three lenses, with a worked example on three must-fix bugs found by QA
- [A Team You Depend On Is Slipping. What Do You Do?](https://www.productinterview.tools/questions/ai-programme-management/dependency-slipping/) — the original prompt for today's question, with a played-out interview and scoring notes
- [Handle a Dependency Team Slipping a Date That Blocks Your Launch](https://codemia.io/practice/handle-a-dependency-team-slipping-a-date-that-blocks-your-launch) — the Microsoft PM behavioral version, listing five things interviewers expect and common follow-ups

## References

- [How to answer product manager execution interview questions — Builders Camp](https://builderscamp.com/guides/interview/product-manager-execution-interview-questions) — for "Framework 1: Five moves for an execution answer"
- [DACI: A Decision-Making Framework — Atlassian Team Playbook](https://www.atlassian.com/team-playbook/plays/daci) — for the role definitions in "Framework 2: DACI"
- [A Team You Depend On Is Slipping. What Do You Do? — productinterview.tools](https://www.productinterview.tools/questions/ai-programme-management/dependency-slipping/) — for the practice question and breakdown
- [Handle a Dependency Team Slipping a Date That Blocks Your Launch — Codemia](https://codemia.io/practice/handle-a-dependency-team-slipping-a-date-that-blocks-your-launch) — for the Microsoft behavioral version mentioned in Today's Focus
- [Getting a Launch Back on Track When a Partner Team You Depend On Falls Behind — PracHub](https://prachub.com/interview-questions/getting-a-launch-back-on-track-when-a-partner-team-you-depend-on-falls-behind) — for the Google behavioral version mentioned in Today's Focus
- [Apple Is Delaying the 'More Personalized Siri' Apple Intelligence Features — Daring Fireball](https://daringfireball.net/2025/03/apple_is_delaying_the_more_personalized_siri_apple_intelligence_features) — Apple's delay statement, for Today's Case
- [Apple Pulls iPhone 16 Ad Showing Off 'More Personal Siri' — MacRumors](https://www.macrumors.com/2025/03/10/apple-pulls-iphone-16-ad-more-personal-siri/) — the pulled ad, for Today's Case
- [Siri AI Settlement: Here's How Much Apple Will Pay You — MacRumors](https://www.macrumors.com/2026/11/21/apple-siri-ai-settlement-payment-amount/) — settlement amount and Siri AI release timing, for Today's Case

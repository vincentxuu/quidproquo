---
title: "Product Builder Interview Daily — 2026-12-05: Technical PM"
date: 2026-12-05
category: daily
type: digest
tags: [product-builder-interview, daily, technical-pm]
lang: en
description: "A promo spike maxes out the rate limit, and password-reset texts get blocked along with it — practice writing the engineering call up as an RFC/ADR that engineers can actually push back on, instead of handing over an answer that just sounds right."
tldr: "A Technical PM interview question isn't testing whether you can code — it's testing whether you locate the bottleneck first, then lay out the option and the rejected alternatives in an RFC/ADR so engineers have something to challenge."
series:
  name: "Product Builder 面試日練"
  order: 108
---

> :globe: [中文版](/posts/daily/2026-12-05-product-builder-interview-daily)

## Today's Focus

The easiest way to misread a Technical PM interview is to assume the interviewer wants to see you code. What they're actually watching for is something else: can you turn an engineering judgment call into a decision document engineers are willing to sit down and argue with — not "I think this is better," but the option, the rejected alternatives, and the cost of each laid out so someone else has something to push back on. Today's drill uses two frameworks, the RFC process and the Architecture Decision Record (ADR), on a question type that actually happened: how to trade off between developers, paying customers, and infrastructure when a rate limit maxes out.

## Core Framework Cheat Sheet

| Framework | Core question it answers | When to use it |
|---|---|---|
| RFC process | Has this decision been opened up for people to challenge? | Cross-team alignment is needed, or the option itself is contested |
| ADR (Architecture Decision Record) | Why is the decision what it is, and what did it cost? | The decision is already made and needs a traceable record |

**RFC process (five steps):**

1. **State the problem**: write down the symptom and the constraints first, not the proposed fix.
2. **List the options, including the rejected ones**: at least two, each with its trade-offs spelled out — don't just dress up one "correct" answer.
3. **Open a comment period**: let the affected teams push back in writing on the document itself, not just nod along in a meeting.
4. **Record the decision**: write down what got chosen, why, and who signed off.
5. **Track execution**: a decision isn't the finish line — someone has to keep watching the metrics to confirm it actually worked.

**ADR template (four fields):**

| Field | What goes in it |
|---|---|
| Context | What constraints you were under, and what was still uncertain |
| Decision | Which option you picked |
| Consequences | The upside and the cost of that choice, including technical debt you might owe later |
| Alternatives considered | The options you rejected, and why |

What interviewers are usually really checking is the "Alternatives considered" field — if you can't name an option you rejected, it usually means you never seriously compared anything in the first place.

## Today's Practice Question

### The question

"You're the PM for an outbound SMS notification API. During a promo spike, several mid-market enterprise accounts hit the rate limit, and that blocks the password-reset verification texts on the same account too, so users can't log in. What do you do?"

(Source: adapted from a real Technical PM interview scenario at Twilio, publicly disclosed in Twilio's own Candidate Resources and third-party interview-prep guides covering this question type)

### How to break it down

1. **Clarify the problem**: find out exactly which layer the rate limit is applied at — master account, subaccount, or a single sending number — and whether the bottleneck is your own API ingress or the downstream carrier's throughput cap (10DLC). Jumping straight to a fix without locating the bottleneck first is the easiest way to lose points here.
2. **Define the stakeholders**: the "user" in this question isn't one segment, it's three parties — the developer integrating the API (who doesn't want to hand-roll a complex queue), the paying enterprise customer (whose password-reset texts absolutely cannot sit behind a marketing batch), and the infrastructure team (who has to guard against someone gaming the priority tag). All three pull in different directions; name each one's position explicitly before proposing anything.
3. **Structure the analysis**: write a mini RFC/ADR laying out at least two options with real trade-offs — for example, "keep a single shared limit and let customers isolate traffic themselves" versus "build priority tiering into the platform" — rather than landing on the one option that happens to sound right.
4. **Propose a fix**: split it into a short-term and a mid-term layer. Short term, route affected customers to an isolated subaccount or a dedicated verification API, and surface live queue depth in the API response and console. Mid term, ship a priority parameter with a TTL (time-to-live) on a dedicated messaging tier, so an expired reset code is invalidated outright instead of arriving late and useless.
5. **Define success**: quantify it — the rate-limit error rate on high-priority traffic, P95 delivery latency for verification texts, adoption of the new tier — and name the abuse risk up front: developers tagging everything as "high priority" to game the system, which you cap with explicit usage limits or tiering rules.

### Sample answer (say this out loud in the interview)

> **Locate the bottleneck first**: I'd confirm which layer the limit is actually hitting. If it's our own API gateway, we have more room to move; if the real bottleneck is the downstream carrier's 10DLC cap, no amount of gateway tuning fixes it in the short term, and I need to reconcile with the carrier first.
>
> **Three parties pulling in different directions**: there are three stakeholders in tension here — developers want predictable behavior without writing their own retry and queuing logic; the enterprise customer cares that a time-sensitive text like a password reset never gets stuck; and the platform needs to stop people from gaming the system by tagging everything "urgent." I wouldn't pretend all three can be perfectly satisfied at once — I'd lay out two options as a mini RFC and compare them directly.
>
> **Tiered fix and the risk that comes with it**: short term, I'd route the affected customers' verification traffic to an isolated subaccount so it stops competing with the marketing batch for the same quota, and add live queue depth to the API response so developers can make their own call. Mid term, I'd ship a dedicated tier with a priority flag and a TTL — an expired reset code just gets invalidated instead of arriving late with no use left. I'd measure success with two numbers: whether the rate-limit error rate on high-priority traffic actually drops, and whether abuse of the "high priority" tag stays capped by the usage limit.

### Self-check list

| Checkpoint | Covered? |
|---|---|
| Located the bottleneck's layer first, instead of guessing at a fix | |
| Named all three stakeholders (developer / enterprise customer / infrastructure) | |
| Wrote at least one rejected alternative in RFC/ADR-style language | |
| Proposed a concrete tiered (short-term / mid-term) fix | |
| Defined quantified success metrics and named the abuse risk | |
| Bonus: cited how a real product actually solved this to back up the proposal | |

## Today's Case

**Twilio Verify: splitting verification traffic into its own product, not just a flag on an existing one**

Twilio ran into exactly this kind of rate-limit conflict, and its fix wasn't a "priority" checkbox bolted onto the existing API — it split verification texts into a separate product, Twilio Verify, so customers route and bill that traffic differently from the start. The architecture itself stops verification traffic from ever competing with marketing traffic for the same rate-limit quota.

```diagram
title: Splitting verification texts out of a shared rate limit
desc: Before, marketing and verification texts shared one rate limiter; after, verification texts route through an isolated subaccount with a priority tier, insulated from marketing traffic.
caption: Simplified: downstream carrier routing is unchanged; only Twilio's own traffic split is shown.
---
<svg viewBox="0 0 640 440">
  <text class="dg-heading" x="20" y="28" dominant-baseline="central">Before</text>
  <text class="dg-heading" x="340" y="28" dominant-baseline="central">After</text>
  <line class="dg-rule" x1="316" y1="16" x2="316" y2="308"/>

  <path class="dg-line" d="M152 112V168" marker-end="url(#arrow)"/>
  <path class="dg-line" d="M152 212V264" marker-end="url(#arrow)"/>
  <path class="dg-line" d="M396 100V168" marker-end="url(#arrow)"/>
  <path class="dg-line" d="M540 100V168" marker-end="url(#arrow)"/>

  <rect class="dg-box" x="22" y="56" width="260" height="56" rx="6"/>
  <text class="dg-label" x="152" y="76" text-anchor="middle" dominant-baseline="central">Customer requests</text>
  <text class="dg-sub" x="152" y="96" text-anchor="middle" dominant-baseline="central">marketing + verification</text>

  <rect class="dg-box" x="92" y="168" width="120" height="44" rx="6"/>
  <text class="dg-label" x="152" y="190" text-anchor="middle" dominant-baseline="central">Shared limiter</text>

  <rect class="dg-box dg-box--store" x="104" y="264" width="96" height="44" rx="6"/>
  <text class="dg-label" x="152" y="286" text-anchor="middle" dominant-baseline="central">Carrier</text>

  <rect class="dg-box" x="336" y="56" width="120" height="44" rx="6"/>
  <text class="dg-label" x="396" y="78" text-anchor="middle" dominant-baseline="central">Marketing</text>

  <rect class="dg-box" x="336" y="168" width="120" height="44" rx="6"/>
  <text class="dg-label" x="396" y="190" text-anchor="middle" dominant-baseline="central">General limiter</text>

  <rect class="dg-box dg-box--accent" x="480" y="56" width="120" height="44" rx="6"/>
  <text class="dg-label" x="540" y="78" text-anchor="middle" dominant-baseline="central">Verification</text>
  <g class="dg-badge"><circle cx="464" cy="78" r="10"/><text x="464" y="78" text-anchor="middle" dominant-baseline="central">+</text></g>

  <rect class="dg-box dg-box--accent" x="462" y="168" width="156" height="56" rx="6"/>
  <text class="dg-label" x="540" y="188" text-anchor="middle" dominant-baseline="central">Isolated subaccount</text>
  <text class="dg-sub" x="540" y="208" text-anchor="middle" dominant-baseline="central">priority tier + TTL</text>
  <g class="dg-badge"><circle cx="446" cy="196" r="10"/><text x="446" y="196" text-anchor="middle" dominant-baseline="central">+</text></g>

  <line class="dg-rule" x1="20" y1="332" x2="620" y2="332"/>
  <text class="dg-tag" x="20" y="356" dominant-baseline="central">Changes</text>
  <g class="dg-badge"><circle cx="32" cy="380" r="10"/><text x="32" y="380" text-anchor="middle" dominant-baseline="central">+</text></g>
  <text class="dg-sub" x="52" y="380" dominant-baseline="central">Split out verification path: no longer competes with marketing for the same quota</text>
  <g class="dg-badge dg-badge--accent"><circle cx="32" cy="408" r="10"/><text x="32" y="408" text-anchor="middle" dominant-baseline="central">+</text></g>
  <text class="dg-sub" x="52" y="408" dominant-baseline="central">Added isolated subaccount + priority tier: TTL expiry invalidates stale codes outright</text>
</svg>
```

**Interview angle**: when answering a rate-limit trade-off question, Twilio Verify is strong closing material — it shows that a "tiered fix" doesn't have to stop at a temporary API parameter. The mature move is recognizing the conflict will keep recurring and splitting the time-sensitive traffic into its own product line, with its own account routing and billing.

## Further Reading

- [Google Technical Program Manager Interview: Prep Guide](https://soreno.ai/articles/google-technical-program-manager-interview) — scoring dimensions for TPM system-design rounds, plus a worked capacity and SLA trade-off exercise
- [Atlassian System Design Interview (2026 Guide)](https://www.tryexponent.com/blog/atlassian-system-design-interview) — how Atlassian ladders follow-up constraints in its system-design round to test whether a candidate can adapt a design on the fly
- [Twilio Product Manager Interview: Loop, Questions & Prep](https://soreno.ai/articles/twilio-product-manager-interview) — the six-point API-design checklist, and the original scenario behind today's practice question

## References

- [Twilio Product Manager Interview: Loop, Questions & Prep](https://soreno.ai/articles/twilio-product-manager-interview) — source scenario for today's practice question and sample answer (rate limits, subaccounts, priority tiers, TTL)
- [Google Technical Program Manager Interview: Prep Guide](https://soreno.ai/articles/google-technical-program-manager-interview) — corresponds to the ADR "Alternatives considered" / trade-off memo section

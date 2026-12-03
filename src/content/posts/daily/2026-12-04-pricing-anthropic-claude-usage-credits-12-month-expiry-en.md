---
title: "Pricing Watch: Claude's Consumer Usage Credits Get a 12-Month Expiry on Dec 7, Taiwan Carved Out"
date: 2026-12-04
category: daily
type: digest
lang: en
tags: [ai-agent, pricing, daily, anthropic]
description: "Anthropic's official terms confirm that Claude Pro/Max/Ultra usage credits purchased on or after December 7, 2026 will expire 12 months after purchase, replacing the current no-expiry rule; OpenAI and Google's Gemini API prepaid credits already expire after 12 months/1 year, and Canada and Taiwan are explicitly carved out of the new rule"
tldr: "Anthropic's official terms confirm that Claude Pro/Max/Ultra usage credits bought on or after December 7, 2026 expire 12 months after purchase; credits bought before that date never expire. OpenAI and Google's Gemini API prepaid credits already expire after 1 year/12 months, so this closes the last gap on the consumer side — and Canada and Taiwan are explicitly exempt from the new rule."
series:
  name: "AI Pricing Watch"
  order: 48
---

> :globe: [中文版](/posts/daily/2026-12-04-pricing-anthropic-claude-usage-credits-12-month-expiry)

## Summary

Anthropic quietly added a new rule to its official [Consumer Credit Terms](https://www.anthropic.com/legal/consumer-credit-terms) and [Claude Help Center](https://support.claude.com/en/articles/12429409-manage-usage-credits-for-paid-claude-plans): starting December 7, 2026, usage credits that Claude Pro, Max, and Ultra subscribers buy — one-time purchases, discounted bundles, and auto-reload purchases alike — will expire 12 months after purchase, with any unused balance removed from the account when it expires. Credits bought before December 7 keep the old rule and never expire. This isn't Anthropic unilaterally tightening the screws: OpenAI's prepaid API credits have long forfeited unused balances after a year, and Google's Gemini API Prepay credits already expire after 12 months. Anthropic was actually the last of the three major labs to put an expiry date on consumer-side credits, so this closes the final gap. The detail worth noting is buried in the fine print: Japanese users already moved to a shorter six-month expiry on September 10, while Canadian and Taiwanese users are explicitly carved out of the expiry rule entirely — their credits still never expire.

## Before / After

| Item | Old rule | New rule | Change | Effective date |
|---|---|---|---|---|
| Pro/Max/Ultra usage credit expiry | Never expires | Expires 12 months after purchase | New expiry added | 2026-12-07 (purchases on or after this date) |
| Team / seat-based Enterprise usage credits | Expire after 12 months (existing rule) | Same | No change | Already in effect |
| Japan-resident usage credits | Never expired | Expire after 6 months | New expiry, shorter than elsewhere | 2026-09-10 (already in effect) |
| Canada/Taiwan-resident usage credits | Never expires | Still never expires | No change (explicitly exempt) | — |
| Promotional credits | Expire on the date stated at issuance, or one year from issuance if unstated | No change | No change | — |

```diagram
title: Timeline of Claude's consumer usage-credit expiry policy
desc: Japan-resident usage credits already moved to a 6-month expiry on 2026-09-10; general consumer accounts (Pro/Max/Ultra) get a matching 12-month expiry starting 2026-12-07, and the first batch of credits starts expiring on 2027-12-07.
caption: Scale anchored at 2026-09-10 (x=64), 1.18px per day (x = 64 + days × 1.18); 2026-12-07 is day 88, 2027-12-07 is day 453. Gaps between dates are true intervals, not evened out for layout.
---
<svg viewBox="0 0 680 300">
  <line class="dg-axis" x1="40" y1="124" x2="640" y2="124"/>
  <text class="dg-small" x="644" y="124" dominant-baseline="central">Time</text>

  <rect class="dg-band dg-band--warn" x="168" y="236" width="432" height="24"/>
  <text class="dg-small dg-text--warn" x="384" y="248" text-anchor="middle" dominant-baseline="central">12-month countdown window (pre-12/7 credits unaffected)</text>

  <g>
    <line class="dg-rule" x1="64" y1="130" x2="64" y2="172"/>
    <circle class="dg-dot" cx="64" cy="124" r="4"/>
    <text class="dg-label" x="64" y="186" text-anchor="middle" dominant-baseline="central">9/10 Japan first</text>
    <text class="dg-sub" x="64" y="208" text-anchor="middle" dominant-baseline="central">6-month expiry</text>
  </g>
  <g>
    <line class="dg-rule" x1="168" y1="76" x2="168" y2="118"/>
    <circle class="dg-dot dg-dot--accent" cx="168" cy="124" r="6"/>
    <text class="dg-label dg-text--accent" x="168" y="40" text-anchor="middle" dominant-baseline="central">12/7 rule takes effect</text>
    <text class="dg-sub" x="168" y="62" text-anchor="middle" dominant-baseline="central">Consumer 12-month clock starts</text>
  </g>
  <g>
    <line class="dg-rule" x1="600" y1="130" x2="600" y2="172"/>
    <circle class="dg-dot dg-dot--accent" cx="600" cy="124" r="6"/>
    <text class="dg-label dg-text--accent" x="600" y="186" text-anchor="middle" dominant-baseline="central">From 2027/12/7</text>
    <text class="dg-sub" x="600" y="208" text-anchor="middle" dominant-baseline="central">First batch expires</text>
  </g>
</svg>
```

## Cost Math

There's no $/1M-token price move to compare here — the real cost is that stockpiled discounted credit, for the first time, has a shelf life.

**Scenario**: An individual developer on Claude Max who runs Claude Code heavily buys a $1,000 bundle every month to get the [maximum 30% bundle discount](https://support.claude.com/en/articles/14246112-buy-usage-bundles), paying $700. Actual usage fluctuates, and in a typical month they only burn through $600 worth, leaving $400 to build up as a buffer for a planned year-end crunch.

| | Bought before 12/7 (old rule) | Bought on or after 12/7 (new rule) | Difference |
|---|---|---|---|
| Monthly payment (30% discount) | $700 | $700 | No difference |
| Monthly leftover buffer | $400, kept indefinitely | $400, expires 12 months after that purchase | Buffer now has a clock |
| Buffer accumulated over 12 months | $4,800, usable anytime | $4,800, but the first month's $400 starts expiring in month 13 | The oldest layer disappears first |
| Expiry risk | 0 | Any buffer held past 12 months starts losing its oldest layer each month | A new, purely avoidable loss |

The point here isn't a price hike — the monthly payment and the 30% discount are unchanged. What changed is that credit you stockpile for later now has an expiration date: if you're used to buying a little extra and drawing it down slowly, you now need to track the expiry of each individual purchase, or the oldest batch may vanish before you ever get to use it.

## Impact on Developers and Businesses

### Who's hit hardest

Individual developers and small teams who buy large bundles for the 20–30% discount but have uneven usage — the "stockpile now, draw down later" pattern — are hit hardest, since stockpiling used to carry zero risk and now turns into a straight loss past the 12-month mark. Close behind are people treating Claude credits like a long-term prepaid balance, for example a company that buys a year's worth of credit centrally and doles it out to team members in batches — that now needs an added layer of tracking each batch's own expiry date. Anyone whose monthly usage roughly matches their monthly purchase is unaffected.

### Competitive landscape

After this change, the three major labs' consumer-side prepaid credit expiry rules converge almost completely:

| Vendor | Prepaid/usage credit expiry rule | Status |
|---|---|---|
| OpenAI (API prepaid credits) | Expire 1 year after purchase, no extension | In effect for years; Japan residents shortened to 180 days in 2026 |
| Google (Gemini API Prepay) | Expire 12 months after purchase | In effect (Prepay became the default for new accounts from 2026-03-23) |
| Anthropic (Claude consumer usage credits) | Expire 12 months after purchase | From 2026-12-07 (previously never expired) |

Anthropic is the last of the three to add an expiry date to consumer-side credits — OpenAI and Google users have long been used to a one-year shelf life, so this reads less like Anthropic singling out its own users and more like catching up to industry norms. The actual point of differentiation shows up in the regional exceptions instead: OpenAI shortened Japan's window to 180 days (stricter), and Anthropic also set Japan at six months, but at the same time carved Canada and Taiwan out of the expiry rule entirely. Neither OpenAI nor Google appears to publish a comparable list of regional exemptions, which may trace back to local consumer-protection rules governing prepaid balances.

### Recommended actions

- If you're used to buying large bundles and stockpiling them: switch to buying based on your projected usage for the next one to two months instead of maxing out the monthly cap in one go, or check each batch's expiry date on the Settings > Usage page periodically — Anthropic will email you before credits expire, but don't rely on the reminder alone; put a calendar check on it.
- If you manage a team that buys a year's worth of credit centrally and distributes it: redesign your disbursement cadence for purchases made after 12/7, so credits don't land in someone's hands with only a few months left before they expire.
- If you're in Taiwan or Canada: this change doesn't affect you — your credits still never expire, and there's no reason to change your buying habits because of this news.

## Time-Sensitive Notice

:warning: **Effective date**: December 7, 2026. Claude Pro/Max/Ultra usage credits purchased before (and including) that date never expire. Credits purchased on or after December 7 — whether one-time purchases, discounted bundles, or auto-reload — expire 12 months after purchase, and any unused balance is removed from the account with no extension or refund. Check each batch's expiry date at Settings > Usage. Japan-resident credits already moved to a six-month expiry on 2026-09-10; Canadian and Taiwanese residents are unaffected by this new rule and their credits remain permanent.

## Today's Takeaway

On the surface, Anthropic adding an expiry date reads like a tightening against consumers — but zoomed out to the three major labs as a whole, Anthropic was actually the outlier all along. "Unused prepaid credit gets forfeited after a year" has long been the default across OpenAI and Google; Anthropic's permanent usage credits were the one exception among the three, and that exception just ran out on 2026-12-07. It's easy to only track pricing changes by who raised or cut prices, but a terms update like this — one that simply brings a vendor in line with industry norms — is just as worth noting. It isn't a competitive move any one lab is initiating; it's a signal that the three labs' consumer-facing commercial terms are converging, and that tells you more about where the market's rules are heading than a single $/token move does.

## References

- [Supplemental Consumer Credit Terms | Anthropic (official terms, source of the 12/7 expiry date)](https://www.anthropic.com/legal/consumer-credit-terms)
- [Manage usage credits for paid Claude plans | Claude Help Center](https://support.claude.com/en/articles/12429409-manage-usage-credits-for-paid-claude-plans)
- [Buy usage bundles | Claude Help Center (bundle discount amounts and monthly cap)](https://support.claude.com/en/articles/14246112-buy-usage-bundles)
- [Manage usage credits for Team and seat-based Enterprise plans | Claude Help Center (comparison: existing 12-month rule on the enterprise side)](https://support.anthropic.com/en/articles/12005970-manage-usage-credits-for-team-and-seat-based-enterprise-plans)
- [Setting up and managing prepaid API billing | OpenAI Help Center (comparison: OpenAI's 1-year prepaid expiry)](https://help.openai.com/en/articles/8264644-setting-up-and-managing-prepaid-api-billing)
- [Billing | Gemini API | Google AI for Developers (comparison: Prepay credits expire after 12 months)](https://ai.google.dev/gemini-api/docs/billing)
- [Claude Usage Credits Now Expire After 12 Months — Emergent (third-party cross-check, announcement dated 11/6)](https://emergent.sh/news/claude-usage-credits-now-expire-after-12)

---
title: "Pricing Watch | Google Gemini 4 Carbon/Argon's Introductory Price Expires, Doubles Today"
date: 2026-12-01
category: daily
type: digest
tags: [ai-agent, pricing, daily, google]
lang: en
description: "Google's own Gemini API pricing page confirms Gemini 4 Carbon and Argon's introductory rates expired on 2026-12-01: input $2 to $4, output $10 to $20, with Batch and Priority doubling in lockstep. Neon and Hydrogen are unaffected."
tldr: "Gemini 4 Carbon and Argon's introductory price doubled starting today (2026-12-01): input $2 to $4, output $10 to $20, with Standard, Batch, and Priority all doubling together. The hike moves Carbon/Argon from the mid-tier bracket they shared with Claude Sonnet 5.5 and GPT-6.2 Sol straight into Claude Opus 5.5's bracket ($4/$20). Gemini 4 Neon and Hydrogen, the lower tiers, are untouched."
series:
  name: "AI Pricing Watch"
  order: 45
---

> :globe: [中文版](/posts/daily/2026-12-01-pricing-google-gemini-4-carbon-argon-price-double)

## Summary of Changes

Google's Gemini API pricing page has said from the day these two models launched that the current rate for Gemini 4 Carbon and Argon only holds through November 30, 2026. Today, December 1, the list price doubles automatically: input goes from $2 to $4, output from $10 to $20, and Standard, Batch, and Priority tiers all double together, context caching included. This isn't a surprise hike — Google baked the expiry date into the pricing page from launch, and the industry has been tracking it for over a week — but for any team that hasn't adjusted its call logic yet, today's bill still jumps by exactly 2x. The bigger story is positioning: Carbon and Argon go from sitting in the same mid-tier bracket as Claude Sonnet 5.5 and GPT-6.2 Sol to landing squarely in Claude Opus 5.5's bracket ($4/$20), a full tier up.

## Before / After

| Item | Old (promo, through 11/30) | New (from 12/1) | Change | Effective |
|---|---|---|---|---|
| Carbon/Argon Standard Input | $2.00/1M tokens | $4.00/1M tokens | ↑100% | 2026-12-01 |
| Carbon/Argon Standard Output | $10.00/1M tokens | $20.00/1M tokens | ↑100% | 2026-12-01 |
| Carbon/Argon Context Caching | $0.10/1M tokens | $0.20/1M tokens | ↑100% | 2026-12-01 |
| Carbon/Argon Batch In/Out | $1.00 / $5.00/1M tokens | $2.00 / $10.00/1M tokens | ↑100% | 2026-12-01 |
| Carbon/Argon Flex In/Out | $1.00 / $5.00/1M tokens | $2.00 / $10.00/1M tokens | ↑100% | 2026-12-01 |
| Carbon/Argon Priority In/Out | $3.60 / $18.00/1M tokens | $7.20 / $36.00/1M tokens | ↑100% | 2026-12-01 |
| Gemini 4 Neon (reference, unaffected) | $3.00 / $15.00/1M tokens | unchanged | — | — |
| Gemini 4 Hydrogen (reference, unaffected) | $1.50 / $7.50/1M tokens | unchanged | — | — |

## Cost Model

**Scenario**: an agent handling 10,000 customer-support conversations a day (averaging 1,500 input + 500 output tokens each) on Gemini 4 Carbon or Argon, Standard tier. Monthly volume = 10,000 × 30 days = 300,000 conversations: 450M input tokens, 150M output tokens.

| | Old price (through 11/30) | New price (from 12/1) | Monthly increase |
|---|---|---|---|
| Input cost/month | $900 | $1,800 | $900 |
| Output cost/month | $1,500 | $3,000 | $1,500 |
| **Total** | **$2,400/mo** | **$4,800/mo** | **$2,400 (↑100%)** |

## Impact on Developers/Enterprises

### Who's affected most

Nobody benefits — this is a straight price increase. The teams hit hardest are the ones using Carbon or Argon as a "value flagship": both models launched with an introductory price deliberately pegged to the mid-tier bracket of Claude Sonnet 5.5 and GPT-6.2 Sol, aimed squarely at developers who wanted flagship-grade reasoning without flagship-grade cost. That group's bill just doubled, and the original reason they picked these models — the discount — is now gone entirely, which stings more than the same percentage hike would for someone who was already paying flagship rates.

### Competitive landscape

Flagship model pricing after the hike (input/output, USD per 1M tokens):

| Model | Input | Output | Note |
|---|---|---|---|
| Claude Fable 5.2 / Mythos 5.2 | $8.00 | $40.00 | Most expensive flagship |
| GPT-6.2 Astra | $8.00 | $40.00 | Price-matched with Claude's flagship |
| **Claude Opus 5.5** | **$4.00** | **$20.00** | — |
| **Gemini 4 Carbon/Argon (new)** | **$4.00** | **$20.00** | As of today, price-matched with Claude Opus 5.5 |
| Gemini 4 Neon | $3.00 | $15.00 | Now cheaper than Carbon/Argon within Google's own lineup |
| GPT-6.2 Sol | $2.00 | $10.00 | — |
| Claude Sonnet 5.5 | $2.00 | $10.00 | Where Carbon/Argon sat as recently as yesterday |

Before the hike, Carbon and Argon were crowded into the same $2/$10 mid-tier bracket as Claude Sonnet 5.5 and GPT-6.2 Sol. After the hike, they jump straight to Claude Opus 5.5's $4/$20 bracket — repositioning themselves from "the strongest model in the mid-tier" to "the cheaper option among flagships." It also exposes an odd internal ordering: Google positions Neon as a step below Carbon/Argon in capability, but after the hike Neon ($3/$15) is now cheaper than Carbon/Argon ($4/$20) — the "more capable, more expensive" ladder inside Google's own lineup is now out of step.

### Recommendations

- If you're still running production volume on Carbon or Argon's Standard tier: your cost just doubled as of today. Check whether that increase is already absorbed by your billing or pass-through logic before you find out at month-end.
- If you picked Carbon/Argon specifically because the introductory price was cheap: they're now priced the same as Claude Opus 5.5, so it's worth re-running your eval against both rather than relying on the old price-based assumption.
- If your task can tolerate a smaller model: Gemini 4 Neon is now 25% cheaper than Carbon/Argon and carries no known expiry risk — just confirm it's capable enough first.
- If you run off-peak work on Batch or Flex: the two tiers are priced identically after the hike ($2/$10), so the discount gap you were counting on hasn't changed — only the baseline it's measured against has doubled.

## Timing Note

:clock: **Promotional price expired**: 2026-11-30. Gemini 4 Carbon and Argon's introductory rates (Standard $2/$10, Batch/Flex $1/$5, Priority $3.6/$18) expired, and the official list price (double) took effect 2026-12-01. A separate price increase is already scheduled for Gemini 3.8 Flash and Gemini 3.6 Flash on 2027-01-01 ($0.75/$3.75 to $1.50/$7.50) — that's a different pair of models, and it hasn't taken effect yet.

## Today's Takeaway

Google wrote this "price increase" into the pricing page on day one, as a countdown with a published expiry date, not a surprise announcement. But even a fully disclosed schedule only generates real developer-community attention once it actually takes effect — a publicly scheduled hike and a silent one get roughly the same volume of discussion beforehand; what people actually notice is always the moment the bill changes, not the announcement weeks earlier. The other thing this surfaced is a small pricing-ladder inconsistency inside Google's own Gemini 4 lineup (Neon ending up cheaper than Carbon/Argon despite being positioned as the lower-capability model) — the kind of misalignment that usually only becomes visible once a price change removes the old price point that happened to paper over it.

## References

- [Gemini API Pricing (Google, official)](https://ai.google.dev/gemini-api/docs/pricing)
- [Google doubles Gemini 4 Argon and Carbon API prices on December 1](https://deai.org/news/gemini-4-api-price-doubling)
- [Google Doubles Gemini 4 Carbon API Prices From December 1](https://whatsthebigdata.com/ai-news/gemini-4-carbon-api-price-increase)
- [AI model API pricing, Nov 2026: Claude, GPT, Gemini and Grok compared](https://100xfounder.com/ai-model-api-pricing)

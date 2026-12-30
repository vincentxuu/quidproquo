---
title: "Pricing Watch: GPT-5.6 Sol's Promo Expires, Price Reverts to $5/$30"
date: 2026-12-06
category: daily
type: digest
tags: [ai-agent, pricing, daily, openai]
lang: en
description: "OpenAI's pricing page confirms GPT-5.6 Sol's promotional rate was not extended past Nov 30: as of Dec 1, the price reverted to its pre-promo rate — input $4 to $5, output $20 to $30, cached input $0.40 to $0.50 — closing a question left open by two earlier posts on this site"
tldr: "GPT-5.6 Sol's promotional pricing expired on Nov 30 without renewal. OpenAI's pricing page confirms the new rate equals the pre-promo price: input $4 to $5 (+25%), output $20 to $30 (+50%), cached input $0.40 to $0.50 (+25%). This rate only sticks around until Dec 23, when GPT-5.6 Sol is retired entirely."
series:
  name: "AI Pricing Watch"
  order: 50
---

> :globe: [中文版](/posts/daily/2026-12-06-pricing-openai-gpt-5-6-sol-promo-expires)

## Summary

This site reported on Nov 15 that GPT-5.6 Sol's promotional rate was set to expire on Nov 30, but at the time OpenAI had only published the expiry date, not what came after it. The Nov 26 follow-up added another wrinkle: OpenAI announced GPT-5.6 Sol would be retired entirely on Dec 23, which made the "will it get more expensive" question feel almost moot. The answer is in now: OpenAI's pricing page has reset `gpt-5.6-sol`'s standard rate to exactly the pre-August-discount price mentioned in the Nov 15 post — input $5.00, output $30.00, cached input $0.50 (USD/1M tokens). This isn't a fresh price hike; it's the promotional rate expiring and the list price snapping back. For teams still running production traffic on GPT-5.6 Sol, the increase is real, and it only lasts 23 days — the model shuts down across ChatGPT Chat, Work, and Codex on Dec 23.

## Before and After

| Item | Old (promo, through Nov 30) | New (standard, from Dec 1) | Change | Effective |
|---|---|---|---|---|
| GPT-5.6 Sol Input (short context) | $4.00/1M tokens | $5.00/1M tokens | +25% | 2026-12-01 |
| GPT-5.6 Sol Output (short context) | $20.00/1M tokens | $30.00/1M tokens | +50% | 2026-12-01 |
| GPT-5.6 Sol Cached Input (short context) | $0.40/1M tokens | $0.50/1M tokens | +25% | 2026-12-01 |

Short context means ≤272K input tokens. OpenAI's pricing page also lists long-context (>272K) rates at $10.00 input / $45.00 output / $1.00 cached, but OpenAI never published the equivalent promotional long-context rate, so it's left out of the comparison above.

## Cost Calculation

**Scenario**: an agent handling 10,000 customer-support conversations a day (averaging 1,500 input tokens + 500 output tokens each) on GPT-5.6 Sol's short-context tier. Monthly volume = 10,000 x 30 days = 300,000 conversations, 450M input tokens and 150M output tokens.

| | Old rate (before Nov 30) | New rate (from Dec 1) | Monthly increase |
|---|---|---|---|
| Input cost/month | $1,800 | $2,250 | $450 |
| Output cost/month | $3,000 | $4,500 | $1,500 |
| **Total** | **$4,800/month** | **$6,750/month** | **$1,950 (+40.6%)** |

## Impact on Developers and Enterprises

### Who Benefits

Nobody — this is a promotional rate expiring, not a deliberate price increase. The teams hit hardest are the ones who kept running GPT-5.6 Sol as the "cheap option" right up to the end. As the Nov 26 post noted, OpenAI itself has been pointing customers toward GPT-6.2 Sol ($2/$10) as the replacement model, which signals OpenAI never intended to extend the old model's discount.

### Competitive Positioning

Mid-tier model pricing after the reset (input/output, USD per 1M tokens):

| Model | Input | Output | Note |
|---|---|---|---|
| Claude Opus 5.5 | $4.00 | $20.00 | — |
| Gemini 4 Argon (new rate from Dec 1, see this site's Dec 1 post) | $4.00 | $20.00 | — |
| **GPT-5.6 Sol (new rate from Dec 1)** | **$5.00** | **$30.00** | Now pricier than Claude Opus 5.5 and Gemini 4 Argon |
| Claude Sonnet 5.5 | $2.00 | $10.00 | — |
| GPT-6.2 Sol | $2.00 | $10.00 | OpenAI's recommended replacement for GPT-5.6 Sol; Sol retires entirely on Dec 23 |

This table confirms what the Nov 26 post pointed toward: post-promo GPT-5.6 Sol ($5/$30) isn't just 150% more expensive than GPT-6.2 Sol — it now costs more than "flagship" models like Claude Opus 5.5 and Gemini 4 Argon. GPT-5.6 Sol has gone from mid-tier value pick to the most expensive mid-tier model on the board, with no remaining reason to stay on it.

### Recommendations

- If you're still calling `gpt-5.6-sol` in production: your bill already went up on Dec 1. Check whether your budget alerts reflect the new thresholds before you find out at month-end reconciliation.
- If you haven't migrated yet: switching to `gpt-6.2-sol` now saves 60% against the new rate ($5 to $2, $30 to $10) — more than the 50% the Nov 26 post calculated against the old promo rate — and you don't have to wait to be forced off on Dec 23.
- If your budgeting tooling has the old promo rate hardcoded: that kind of static assumption quietly goes stale once a promotion expires. Pull pricing from OpenAI's live pricing page on a schedule instead of hardcoding a one-time number.

## Time-Sensitive Notes

:clock: **Promotion expiry**: 2026-11-30 (already passed). GPT-5.6 Sol's new standard rate took effect 2026-12-01, equal to its pre-promo price.

:warning: **Retirement date**: 2026-12-23. GPT-5.6 Sol will be retired alongside GPT-5.6 Terra from ChatGPT Chat, Work, and Codex (see this site's [Nov 26 report](/posts/daily/2026-11-26-pricing-openai-gpt-5-6-sol-terra-retirement)). That means the new $5/$30 rate only lasts about three weeks before neither the old nor new price applies — migrating straight to GPT-6.2 Sol is the only path forward.

## Today's Takeaway

This finally resolves a question left open across two earlier posts on this site: "what does the price become after the promotion ends?" The answer isn't a new number — it's the word "promotional" doing exactly what it says. The promotion ended, and the list price returned to where it started. After tracking pricing changes for a while, a pattern shows up: the "original price" a vendor quotes next to a promotional rate is often more worth recording than the promo price itself, because the news cycle around a promotion's expiry rarely matches the attention it got when it launched, and that detail is easy to lose. If the Nov 15 post hadn't recorded that original price, this would just read as "GPT-5.6 Sol got more expensive" — an isolated data point, not a return to baseline.

## References

- [OpenAI: API Pricing (official pricing page, `gpt-5.6-sol` standard and batch rates, checked 2026-12-06)](https://developers.openai.com/api/docs/pricing)
- [AI Costs Rise as Labs Call for Limits | December 1, 2026 (confirms promo expired Nov 30, new rate in effect, cached input $0.40 to $0.50)](https://www.linkedin.com/pulse/ai-costs-rise-labs-call-limits-december-1-2026-glenn-broder-flnve)
- [This series, Nov 15: Gemini 4 Carbon/Argon expiry date set for Dec 1 doubling, GPT-5.6 Sol promo closes Nov 30 with no new price](/posts/daily/2026-11-15-pricing-multi-vendor-pricing-changes)
- [This series, Nov 26: OpenAI retires GPT-5.6 Sol/Terra Dec 23, Codex migration to GPT-6.2 Sol cuts cost in half](/posts/daily/2026-11-26-pricing-openai-gpt-5-6-sol-terra-retirement)

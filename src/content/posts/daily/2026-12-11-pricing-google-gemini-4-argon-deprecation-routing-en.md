---
title: "Pricing Watch | Gemini 4 Argon retires Dec 15 and routes to Carbon: same list price, possibly a different bill"
date: 2026-12-11
category: daily
type: digest
tags: [ai-agent, pricing, daily, google]
lang: en
description: "Google's Gemini API changelog of 2026-12-01 deprecates gemini-4-argon: from December 15 it can't be selected in AI Studio and API requests route to gemini-4-carbon. Both list at $4/$20, but Carbon may spend more thinking tokens."
tldr: "Google retires gemini-4-argon on 2026-12-15. API requests then route automatically to gemini-4-carbon at the same $4.00/$20.00 per 1M tokens, so nothing errors and no code change is needed. Google itself warns Carbon can spend more thinking tokens on complex tasks, so measure output cost and latency on your own traffic before Dec 15."
series:
  name: "AI Pricing Watch"
  order: 53
---

> :globe: [中文版](/posts/daily/2026-12-11-pricing-google-gemini-4-argon-deprecation-routing)

## Summary

Google's Gemini API changelog of 2026-12-01 marks `gemini-4-argon` as deprecated. From December 15, Argon can no longer be selected in Google AI Studio, and every API request to `gemini-4-argon` is routed to `gemini-4-carbon` and billed at Carbon's rates. Unlike OpenAI and Anthropic shutdowns, the old model ID does not return an error; Google swaps the model on the server side. List prices don't change (Standard is $4.00/$20.00 for both), so the invoice shows no increase. The risk is that a different model may spend different thinking tokens and take different time on the same request.

## Before and after

| Item | Before | After | Change | Effective |
|---|---|---|---|---|
| gemini-4-argon status | Selectable, callable | Not selectable in AI Studio; API requests route to gemini-4-carbon | Deprecated | 2026-12-15 |
| Standard input | $4.00/1M tokens | $4.00/1M tokens (Carbon rate) | 0% | 2026-12-15 |
| Standard output (incl. thinking tokens) | $20.00/1M tokens | $20.00/1M tokens (Carbon rate) | 0% | 2026-12-15 |
| Cached input | $0.20/1M tokens | $0.20/1M tokens | 0% | 2026-12-15 |
| Batch / Flex / Priority | Same as Carbon | Same as Carbon | 0% | 2026-12-15 |
| Output tokens per request | Argon behavior | Carbon "can spend more thinking tokens" | Not quantified by Google | 2026-12-15 |

Google states that Carbon and Argon share the same API schema and rate limits, so existing integrations keep working.

## Cost estimate

List prices are equal, so the estimate is a sensitivity check on Carbon's extra thinking tokens. Google gives no figure; the percentages below are my assumptions, not official data.

**Scenario**: an agent handling 10,000 support conversations a day (about 1,500 input + 500 output tokens each) on the Standard tier. That is 300,000 conversations a month: 450M input tokens and 150M output tokens.

| | Before (Argon) | Carbon +10% output (assumed) | Carbon +30% output (assumed) |
|---|---|---|---|
| Input cost/month | $1,800 | $1,800 | $1,800 |
| Output cost/month | $3,000 | $3,300 | $3,900 |
| **Total** | **$4,800** | **$5,100 (↑6.3%)** | **$5,700 (↑18.8%)** |

Each extra 1% of output tokens adds $30 a month in this scenario.

## Impact on developers and teams

### Who benefits

Nobody gains on price. This is a change that won't break anything but may quietly cost more. The most exposed are agents that set a high `thinking_level` and a generous `max_output_tokens`, because their thinking volume is already large and any difference between models gets amplified. People who only try prompts by hand in AI Studio will find Argon missing from the dropdown after 12/15 and need to switch themselves.

### Competitive landscape

Carbon is the main Gemini 4 model. With Argon gone, the line narrows to Hydrogen, Neon and Carbon. Standard list prices (input / output per 1M tokens):

| Model | Input | Output | Note |
|---|---|---|---|
| Gemini 4 Hydrogen | $1.50 | $7.50 | Lowest tier |
| Claude Sonnet 5.5 | $2.00 | $10.00 | Same mid tier |
| GPT-6.2 Sol | $2.00 | $10.00 | Same mid tier |
| Gemini 4 Neon | $3.00 | $15.00 | Google's suggestion for faster responses |
| **Gemini 4 Carbon (Argon traffic lands here)** | **$4.00** | **$20.00** | Same price as Claude Opus 5.5 |
| Claude Opus 5.5 | $4.00 | $20.00 | — |

Google's own notice also recommends Neon, citing faster responses and lower per-turn token spend. If you care about Argon for latency or cost, Neon may fit better than Carbon, so compare both.

### Recommendations

- If your code hardcodes `gemini-4-argon`: change it to `gemini-4-carbon` before 12/15 and run your own eval while both are still selectable side by side.
- If latency and per-turn token spend matter: also test `gemini-4-neon` ($3/$15); Google's migration guide covers it.
- Either way, review `thinking_level`, `max_output_tokens` and client timeouts. Google explicitly says to do this before 12/15.
- High-volume teams should record average output tokens for a week before and after 12/15 to confirm the routing hasn't pushed the bill up.

## Deadline

**Retirement date**: 2026-12-15. `gemini-4-argon` can't be selected in AI Studio, and API requests route to `gemini-4-carbon`. Per AI Signal's report, Google's deprecations row still read "No shutdown date announced" on Dec 2, so the 12/15 date was added after the changelog entry. Migrate to `gemini-4-carbon` (or `gemini-4-neon`) before then. Migration guides: Google's Gemini 4 Carbon and Gemini 4 Neon migration guides, linked from the sources below.

One related Google date: introductory pricing for Gemini 3.8 Flash and 3.6 Flash is scheduled to end on 2027-01-01, when prices double. This comes from the third-party tracker AI Token Cost; I did not confirm it on Google's own pages.

## Takeaway

I used to think of a model shutdown as binary: still works, or errors. Google's approach is a third kind: the old ID keeps answering while a different model sits behind it. That makes cost tracking tricky, because the rate card doesn't move at all and the change hides in how many thinking tokens each request spends. For "automatic routing" notices, read actual token usage, not the price list.

## References

- [Google AI Studio Docs: Gemini API changelog (2026-12-01 Gemini 4 Argon deprecation and automatic routing)](https://ai.google.dev/gemini-api/docs/changelog)
- [Google AI Studio Docs: Deprecations (gemini-4-argon shutdown 2026-12-15, replacement gemini-4-carbon)](https://ai.google.dev/gemini-api/docs/deprecations)
- [Google AI Studio Docs: Pricing (Gemini 4 Carbon and Argon list prices)](https://ai.google.dev/gemini-api/docs/pricing)
- [AI Signal: Gemini 4 Argon Retires Dec 15: Cost of Moving](https://aisignalhq.com/posts/gemini-4-argon-retires-december-15-2026-cost-of-moving/)
- [AI Token Cost: AI API Token Pricing & Price Changes Log (updated 2026-12-10)](https://aitokencost.dev/ai-api-price-changes/)

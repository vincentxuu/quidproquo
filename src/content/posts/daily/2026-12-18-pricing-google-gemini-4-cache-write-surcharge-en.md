---
title: "Pricing Watch｜Gemini 4 cache writes cost 1.25x from Jan 12, 2027: one-shot, non-repeating prompts pay the most"
date: 2026-12-18
category: daily
type: digest
tags: [ai-agent, pricing, daily, google]
lang: en
description: "Google's pricing page and caching docs say that from 2027-01-12, cache writes on every Gemini 4 model are billed at 1.25x the base input rate. Cache reads stay at 0.05x, and cached context gets a default minimum 5-minute window. You can switch cache writes off per request"
tldr: "From 2027-01-12, Gemini 4 bills tokens written to the cache at 1.25x the base input rate. Reads stay at 0.05x. Multi-turn agent loops mostly still come out ahead, but one-shot long prompts pay 25% more unless cache_control turns writes off."
series:
  name: "AI Pricing Watch"
  order: 55
---

> :globe: [中文版](/posts/daily/2026-12-18-pricing-google-gemini-4-cache-write-surcharge)

## Summary

Google put the same warning on the Gemini API pricing page and the caching docs. From 2027-01-12, cache writes on every Gemini 4 model are billed at 1.25x the base input rate of your service tier. Writes carry no surcharge today. Cache reads do not change: they stay at 0.05x the base input rate, a 95% discount. In exchange, Google guarantees that cached context keeps the read discount for at least 5 minutes by default.

The change entered the Gemini API changelog on December 11, and this series had not covered it. The unit prices stay put. What changes is the shape of the bill. Caching used to be free money; from January it is an investment that has to pay back. A multi-turn agent loop earns it back on the second turn. A one-shot request with a fresh prompt every time just pays more, unless you turn writes off.

## Before and after

List prices are unchanged. The new line item is the cache write. The table uses the Standard tier on the paid plan, per 1M tokens. Write prices are computed from Google's 1.25x rule.

| Item | Old | New | Change | Effective |
|---|---|---|---|---|
| Gemini 4 Carbon cache write | $4.00 (no surcharge) | $5.00 | ↑25% | 2027-01-12 |
| Gemini 4 Neon cache write | $3.00 (no surcharge) | $3.75 | ↑25% | 2027-01-12 |
| Gemini 4 Hydrogen cache write | $1.50 (no surcharge) | $1.875 | ↑25% | 2027-01-12 |
| Cache reads (all Gemini 4) | base × 0.05 | base × 0.05 | Unchanged | n/a |
| Cache retention | Best effort | Default minimum 5 minutes | Now guaranteed | 2027-01-12 |
| Batch API | Free implicit caching | Free implicit caching | Unchanged for now; update to follow | n/a |
| Gemini 3 and earlier | Unchanged | Unchanged | Not affected | n/a |

Gemini 4 supports implicit caching only, and it is on by default. With no request changes, eligible prompts are written to the cache with a 5-minute TTL at the 1.25x rate. The floor is 4,096 input tokens, so shorter requests never enter the cache and are not affected.

## Cost estimate

Both scenarios use Gemini 4 Carbon (Standard: $4.00 input, $20.00 output, $0.20 cached read, per 1M tokens). They assume every cacheable token is written to the cache, which is the worst case for cost.

**Scenario A: multi-turn agent loop.** Each session runs 10 turns. Turn 1 sends 20,000 input tokens. Each later turn resends the 19,000 accumulated tokens (cache hit) plus 1,000 new ones, and every turn produces 500 output tokens. 1,000 sessions a day, 30,000 a month.

| | Old pricing | New pricing | Monthly difference |
|---|---|---|---|
| Input cost/month | $4,506 | $5,376 | +$870 |
| Output cost/month | $3,000 | $3,000 | $0 |
| **Total** | **$7,506** | **$8,376** | **+$870 (↑11.6%)** |

**Scenario B: one-shot long prompts with no repeated content.** 10,000 requests a day, each with 6,000 input tokens (above the 4,096 floor) and 500 output tokens, 300,000 a month.

| | Old pricing | New (writes on) | New (writes off) |
|---|---|---|---|
| Input cost/month | $7,200 | $9,000 | $7,200 |
| Output cost/month | $3,000 | $3,000 | $3,000 |
| **Total** | **$10,200** | **$12,000 (↑17.6%)** | **$10,200** |

Scenario A rises only 11.6%, not 25%, because the 95% read discount absorbs most of the surcharge. Scenario B has no cache hits at all, so the full write surcharge lands on the invoice. These figures are my own calculations from the assumptions above, not numbers Google published. Your real bill depends on your hit rate.

## What it means for developers and teams

### Who is least affected

Nobody benefits, but multi-turn chat, coding assistants and agent loops are hit the least. Google's docs say these workloads keep the 95% read discount as the cache window refreshes. The guaranteed 5-minute window also makes hit rates easier to predict. Until now, how long a prefix stayed cached was best effort.

### Competitive picture

List prices are unchanged, so Gemini 4's position against other vendors is too. The table shows current standard prices for the main models (USD per 1M tokens), taken from aitokencost.dev's roundup of each vendor's official pricing page.

| Model | Input | Cached read | Output |
|---|---|---|---|
| Gemini 4 Hydrogen | $1.50 | $0.075 | $7.50 |
| Claude Sonnet 5.5 | $2.00 | $0.10 | $10.00 |
| GPT-6.2 Sol | $2.00 | $0.10 | $10.00 |
| Gemini 4 Neon | $3.00 | $0.15 | $15.00 |
| Gemini 4 Carbon | $4.00 | $0.20 | $20.00 |

I did not read Anthropic's or OpenAI's cache-write rules, so this post does not compare write prices across vendors. One consequence: when you compare cached-read prices, Gemini 4 now needs a write cost added before the comparison is like for like.

### What to do

- Running multi-turn agents on Gemini 4: no rush. Check the cache hit rate on your bill first. A high hit rate absorbs the surcharge.
- Running one-shot long prompts with different content each time (batch summaries, one-off classification): add `cache_control` with writes off before January 12 to stay at 1.0x input. Google says you can add it ahead of time and it takes effect on January 12.
- Running offline bulk jobs: use the Batch API, which is outside this change for now.

## Time-sensitive notes

**Cache-write surcharge starts:** 2027-01-12. You are billed automatically from that date unless you add the parameter that turns writes off.

Two other Google dates this month are worth noting:

- **TTS preview models shut down:** `gemini-2.5-flash-preview-tts`, `gemini-2.5-pro-preview-tts` and `gemini-3.1-flash-tts-preview` shut down on 2026-12-18, which is today. Google recommends `gemini-3.8-flash-tts` or `gemini-3.8-flash-lite-tts`.
- **Gemini 3.8 Flash-Lite TTS promotional price ends:** through 2026-12-31, input is $0.50 (text) and output is $6.00 (audio). From 2027-01-01 they become $1.00 and $12.00, both doubled.

## Takeaway

I used to treat caching as a pure cost-saver: turn it on and it pays, so compare vendors on read price alone. This change splits the price into a write half and a read half. A big read discount only matters if your prompts actually get read again. Next time I compare caching costs, I will first ask whether my traffic is a repeated prefix or a one-off long document.

## References

- [Context caching - Gemini API (Upcoming Gemini 4 caching and pricing changes)](https://aistudio.google.com/docs/caching#gemini-4-caching-pricing-changes)
- [Gemini Developer API pricing - Gemini API](https://aistudio.google.com/docs/pricing)
- [Google to charge 1.25x for Gemini 4 cache writes from January 12 | MLQ.ai](https://mlq.ai/news/google-to-charge-125x-for-gemini-4-cache-writes-from-january-12/)
- [AI API Price Changes December 2026: Token Price Log | aitokencost.dev](https://aitokencost.dev/ai-api-price-changes/)
- [Gemini API deprecations (TTS preview model shutdowns)](https://aistudio.google.com/docs/deprecations)

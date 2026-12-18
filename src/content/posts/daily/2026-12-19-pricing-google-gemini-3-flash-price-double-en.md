---
title: "Pricing Watch｜Gemini 3.8 Flash and 3.6 Flash prices double on 2027-01-01, 13 days left"
date: 2026-12-19
category: daily
type: digest
tags: [ai-agent, pricing, daily, google]
lang: en
description: "Google's pricing page now carries the date: Gemini 3.8 Flash and 3.6 Flash input, output, caching, Batch, Flex and Priority rates all double from 2027-01-01, which erases the Flash tier's price advantage"
tldr: "From 2027-01-01, Gemini 3.8 Flash and 3.6 Flash standard prices go from $0.75/$3.75 to $1.50/$7.50 per 1M tokens, and Batch, Flex, Priority, caching and TTS double too. The price now matches Gemini 4 Hydrogen, so any agent still running on Flash should rerun its cost model now."
series:
  name: "AI Pricing Watch"
  order: 56
---

> :globe: [中文版](/posts/daily/2026-12-19-pricing-google-gemini-3-flash-price-double)

## Summary

Google's Gemini API pricing page now lists two prices for every rate on Gemini 3.8 Flash and 3.6 Flash: one through December 31, 2026 and one starting January 1, 2027. The new price is exactly twice the old one. Standard, Batch, Flex, Priority, cache reads and cache storage all double, and so do the 3.8 Flash TTS and Flash-Lite TTS models on the same page.

This site mentioned the date on December 11, but only from a third-party tracker, and I had not confirmed it on Google's own page. Today I read the date directly on the official page, so this post tracks it as a confirmed event. After the doubling, 3.8 Flash costs $1.50/$7.50, the same list price as Gemini 4 Hydrogen, so the Flash tier no longer sits a step below the newer line.

## Before and after

Paid tier, per 1M tokens, as read from the official Gemini API pricing page. 3.8 Flash and 3.6 Flash have the same list prices, so they share one column.

| Item | Old | New | Change | Effective |
|---|---|---|---|---|
| Standard input | $0.75 | $1.50 | ↑100% | 2027-01-01 |
| Standard output (incl. thinking) | $3.75 | $7.50 | ↑100% | 2027-01-01 |
| Standard cache read | $0.075 | $0.15 | ↑100% | 2027-01-01 |
| Batch/Flex input | $0.375 | $0.75 | ↑100% | 2027-01-01 |
| Batch/Flex output | $1.875 | $3.75 | ↑100% | 2027-01-01 |
| Batch/Flex cache read | $0.0375 | $0.075 | ↑100% | 2027-01-01 |
| Priority input | $1.35 | $2.70 | ↑100% | 2027-01-01 |
| Priority output | $6.75 | $13.50 | ↑100% | 2027-01-01 |
| Cache storage (per 1M tokens per hour) | $0.50 | $1.00 | ↑100% | 2027-01-01 |
| 3.8 Flash TTS: text input / audio output | $0.50 / $9.00 | $1.00 / $18.00 | ↑100% | 2027-01-01 |

For 3.8 Flash, the Standard cache-read row was elided in the page excerpt I read. The $0.15 figure comes from the third-party tracker aiganak.com and matches the ratio of the Batch cache price on the official page ($0.0375 → $0.075), but I did not read that exact cell on Google's page. The 3.6 Flash $0.075 → $0.15 is stated on the official page.

## Cost estimate

**Scenario**: an agent handling 10,000 customer conversations a day (1,500 input and 500 output tokens each) on Gemini 3.8 Flash Standard, no caching, 30 days, 300,000 conversations a month.

| | Old price | New price | Monthly delta |
|---|---|---|---|
| Input per month (450M tokens) | $337.50 | $675.00 | +$337.50 |
| Output per month (150M tokens) | $562.50 | $1,125.00 | +$562.50 |
| **Total** | **$900.00** | **$1,800.00** | **+$900.00 (↑100%)** |

The dollar amount is small here, but the doubling scales linearly: at 100x the traffic, the monthly bill goes from $90,000 to $180,000. The estimate leaves out thinking tokens; real output is usually higher, so the dollar increase will be too.

## What it means for developers and teams

### Who benefits

Nobody. The hardest hit are workloads that picked Flash because it was cheap: bulk classification, extraction, support triage, batch summaries. Their cost is almost entirely token price, so there is no other lever to absorb it. Batch and Flex double as well, so the "half off" they offer is now half of a higher base.

### Competitive landscape

After 2027-01-01, standard prices of the main models (per 1M tokens, USD) look like this. Figures for other vendors come from satcove.com's December 2026 price table, a third-party roundup; I did not check each against the vendors' own pages.

| Model | Input | Output | Note |
|---|---|---|---|
| Claude Haiku 5.5 | $0.10 | $0.50 | Up to 100K prompt; $0.50/$2.50 above |
| GPT-6 Luna | $0.10 | $0.50 | OpenAI's lowest tier |
| GPT-6.1 Terra | $1.00 | $5.00 | OpenAI mid tier |
| **Gemini 3.8 Flash (new price)** | **$1.50** | **$7.50** | Same as Gemini 4 Hydrogen |
| Gemini 4 Hydrogen | $1.50 | $7.50 | Lowest Gemini 4 tier |
| Claude Sonnet 5.5 | $2.00 | $10.00 | — |
| GPT-6.2 Sol | $2.00 | $10.00 | — |

After the doubling, 3.8 Flash costs 50% more than GPT-6.1 Terra and is only 25% below Sonnet 5.5 and GPT-6.2 Sol. If those three are close in quality on your task, the remaining reason to stay on 3.8 Flash is migration cost.

### What to do

- If you run large volumes of low-complexity requests on Gemini 3.8 Flash or 3.6 Flash: plug your monthly traffic into the scenario above and, before December 31, run your own eval against cheaper models such as Claude Haiku 5.5 and GPT-6 Luna
- If the work is not urgent: move it to Batch or Flex; the unit price doubles too, but it is still half of Standard
- If you need Flash-or-better quality: rerun your eval with 3.8 Flash next to Gemini 4 Hydrogen, since they will cost the same and you should not keep the older one to save money
- Until 2027-01-01 you need to do nothing; the old prices hold through December 31

## Timing

**Doubling takes effect**: 2027-01-01. Requests through December 31 are billed at the old price; the new price applies from January 1.

TTS doubles on the same page: the 3.8 Flash TTS audio output goes from $9.00 to $18.00, and 3.8 Flash-Lite TTS from $6.00 to $12.00 (the latter was already noted in this site's December 18 post).

## Takeaway

I used to treat "Flash tier" as a stable price band: a new generation ships and the old one stays at its price while it fades out. This is a different path. The older generation was not cut or shut down; it was pulled up to the same price as the newer entry-level model. A Flash price is not a fixed position, it is Google deciding which model it wants you to pick. When choosing a model, look at the list price and also at whether that price carries an expiry date.

## References

- [Gemini Developer API pricing - Gemini API (3.8 Flash, 3.6 Flash and TTS prices through 2026-12-31 and from 2027-01-01)](https://aistudio.google.com/docs/pricing)
- [LLM API price changes: OpenAI, Anthropic and Google | aiganak.com (announcement log for the 2027-01-01 doubling)](https://aiganak.com/llm-price-changes)
- [AI API price changes log (2026) | aitokencost.dev](https://aitokencost.dev/ai-api-price-changes)
- [AI model API prices per million tokens, December 2026 | satcove.com (competitor list prices)](https://satcove.com/blog/ai-model-api-prices-per-million-tokens-december-2026)
- [Pricing Watch｜Gemini 4 cache writes cost 1.25x from Jan 12, 2027](/posts/daily/2026-12-18-pricing-google-gemini-4-cache-write-surcharge-en)

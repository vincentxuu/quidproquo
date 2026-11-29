---
title: "Pricing Watch: Vertex AI Puts a Price on Cache Writes for Gemini 4 Hydrogen/Neon, +25% From Jan 12, 2027"
date: 2026-11-29
category: daily
type: digest
tags: [ai-agent, pricing, daily, google]
lang: en
description: "Google's Gemini Enterprise Agent Platform (Vertex AI) release notes announce that from 2027-01-12, cache writes on Gemini 4 Hydrogen and Neon will cost 1.25x the standard input price; Carbon and Argon are unaffected."
tldr: "Starting 2027-01-12, Vertex AI's Gemini 4 Hydrogen and Neon (including Neon for cyber) get explicit cache control with TTL, but cache writes now cost 1.25x the standard input price instead of being free. Carbon and Argon only support implicit caching, so they're untouched. That makes Google the last of the big three to start charging a premium on cache writes — OpenAI and Anthropic already do."
series:
  name: "AI Pricing Watch"
  order: 43
---

> :globe: [中文版](/posts/daily/2026-11-29-pricing-google-vertex-gemini4-cache-write-fee)

## Summary

Google's release notes for the Gemini Enterprise Agent Platform — Gemini's home on Vertex AI — say that from 2027-01-12, Gemini 4 Hydrogen and Gemini 4 Neon (including the allowlisted Neon for cyber) get explicit caching with configurable TTL. The catch: cache writes stop being free. The default rate is 1.25x the standard input price, and longer TTLs cost more. Today, writing to a cache costs exactly the same as a regular input token — no premium. This is the first time Google has put a price on the act of creating a cache. Notably, the official model pages for Gemini 4 Carbon and Argon both state they only support implicit caching, so this change leaves Google's current flagship models untouched — only the newer Hydrogen and Neon get the fee. It also makes Google the last of the major providers to charge extra for cache writes; OpenAI and Anthropic already do.

## Before / After

| Item | Before | After (from 2027-01-12) | Change | Effective date |
|---|---|---|---|---|
| Gemini 4 Hydrogen/Neon cache write price | Same as standard input price (no premium) | Standard input price × 1.25 (default; longer TTL may cost more) | ↑25%+ | 2027-01-12 |
| Gemini 4 Hydrogen/Neon cache read (hit) | 5% of standard input price (95% discount) | Unchanged | — | — |
| Cache control | Implicit only, no TTL control | New explicit caching with configurable TTL (default 60-minute expiry, extendable) | New feature | 2027-01-12 |
| Gemini 4 Carbon/Argon | Implicit caching only | Not affected by this change | Unchanged | — |

## Cost Estimate

**Scenario**: An agent service opens 2,000 new sessions a day, creating one 50,000-token cache per session (a long system prompt plus tool definitions) on Gemini 4 Hydrogen (standard input $1.50/1M tokens). Monthly cache-write volume: 2,000 × 50,000 × 30 = 3,000M tokens.

| | Today (write = standard input price) | From 2027-01-12 (×1.25) | Monthly increase |
|---|---|---|---|
| Cache write cost/month | $4,500 | $5,625 | +$1,125 (↑25%) |

This only covers the cost of creating a cache. The rate for reading from an existing cache (5% of standard input price) doesn't change. The more sessions you open relative to how many times each cache gets reused, the bigger this new cost looks as a share of your bill; long conversations that reuse the same cache many times will feel the increase much less, since reads — not writes — dominate their spend.

## Impact on Developers and Businesses

### Who's affected most

Nobody really "benefits" here — only the degree of impact differs. Workloads that rebuild a long context on nearly every request (for example, a one-off analysis of a different document each time) take the full hit, since almost every dollar spent gets the 25% markup. Long, multi-turn agents that read the same cache repeatedly (a coding agent making many tool calls in one session) are affected the least, because reads — at a 95% discount — dominate their cost, and writes are a small slice.

### Competitive landscape

How the big three currently charge for cache writes:

| Provider | Charges extra for cache writes? | Rate |
|---|---|---|
| OpenAI (GPT-6 family) | Yes (already) | 30-minute cache ×1.25, 12-hour cache ×2.5 |
| Anthropic (Claude) | Yes (already) | 5-minute cache ×1.25, 1-hour cache ×2 |
| **Google (Gemini 4 Hydrogen/Neon, from 2027-01-12)** | **Yes (new)** | **1.25x by default; longer TTL may cost more (exact tiers not published)** |
| Google (Gemini 4 Carbon/Argon) | No (explicit caching unsupported) | Cache writes remain priced at the standard input rate |

Google's new 1.25x default lands right at the low end of both OpenAI's and Anthropic's existing ranges, so all three providers now converge on the same floor price for a cache write. The difference is that Google uses a continuously adjustable TTL instead of OpenAI's and Anthropic's fixed time tiers — in theory that lets Google price cache lifetime more precisely than either competitor, but "longer costs more" is currently just a direction, not a published schedule.

### Recommendations

- If you build explicit caches on Gemini 4 Hydrogen or Neon on Vertex AI: work out how many times each cache gets read on average before you build a new one. Workloads with low reuse per cache will feel this increase the most.
- If you use Gemini 4 Carbon or Argon: this change doesn't apply to you. Neither model supports explicit caching, so there's no cache-write premium either.
- Don't assume Google's eventual TTL-tiered rates will mirror OpenAI's or Anthropic's fixed tiers (1.25x/2x/2.5x). Google has only confirmed the direction ("longer costs more"), not the numbers — rerun your estimate once the tier schedule is published.
- The Gemini Developer API (`ai.google.dev`, as opposed to Vertex AI) doesn't offer explicit caching today, so this change only affects users on the Vertex AI path.

## Timing Note

:clock: **Effective date**: 2027-01-12. From that date, cache writes on Gemini 4 Hydrogen and Gemini 4 Neon (including Neon for cyber) default to 1.25x the standard input price, with longer TTLs potentially costing more (exact tiers not yet published). Before that date, cache writes remain priced the same as a regular input token.

## Takeaway

Google's announcement follows a pattern this series has seen before: give a confirmed default (1.25x) but leave the key variable — how much more a longer TTL actually costs — undefined. Readers can't pre-compute the right TTL to use yet. What's more interesting is how narrowly the change is scoped: within the same Gemini 4 generation, Carbon and Argon — the models Google is currently pushing hardest — are completely untouched, while only Hydrogen and Neon, the two models with the newer explicit-caching feature, get the fee. The new capability and the new charge arrived bundled together: users get TTL control, but the price is the cache-write premium, and the two can't be separated.

## References

- [Gemini Enterprise Agent Platform release notes (official, Google Cloud)](https://docs.cloud.google.com/gemini-enterprise-agent-platform/release-notes)
- [Context caching overview (official docs, Google Cloud)](https://docs.cloud.google.com/gemini-enterprise-agent-platform/models/context-cache/context-cache-overview)
- [Gemini 4 Neon model page (official, Google Cloud)](https://docs.cloud.google.com/gemini-enterprise-agent-platform/models/gemini/4-neon)
- [Gemini 4 Carbon model page (official, Google Cloud; not included in this change)](https://docs.cloud.google.com/gemini-enterprise-agent-platform/models/gemini/4-carbon)
- [Data Studios: AI API pricing this week — OpenAI healthcare models from $2, Claude Opus 4.5 retires](https://www.datastudios.org/post/ai-api-pricing-this-week-openai-healthcare-models-claude-opus-4-5-retirement)

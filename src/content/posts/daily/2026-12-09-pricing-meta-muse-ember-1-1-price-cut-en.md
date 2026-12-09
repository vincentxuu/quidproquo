---
title: "Pricing Watch: Meta Muse Ember 1.1 Cuts Prices 30%, Drops the Long-Context Premium, Free Until Dec 15"
date: 2026-12-09
category: daily
type: digest
tags: [ai-agent, pricing, daily, meta, google]
lang: en
description: "Meta launched Muse Ember 1.1 with Meta Model API list prices 30% below Muse Ember 1.0 ($0.10/$0.50 to $0.07/$0.35), cached input halved, and no more long-context premium above 200K input tokens; it is free until 11:59 pm PT on Dec 15. Google's Lyria RealTime and the Live Music API shut down the same day"
tldr: "Meta Muse Ember 1.1 lists at $0.07 input, $0.35 output and $0.002 cached input per 1M tokens, 30% below Muse Ember 1.0, and no longer charges more for requests above 200K input tokens. It is free until 11:59 pm PT on Dec 15. Long-document agent workloads gain the most: the same workload can drop from $2,790 to $651 a month."
series:
  name: "AI Pricing Watch"
  order: 51
---

> :globe: [中文版](/posts/daily/2026-12-09-pricing-meta-muse-ember-1-1-price-cut)

## Summary

Meta launched Muse Ember 1.1 on Dec 8 with API list prices 30% below Muse Ember 1.0 and cached input cut in half. The change that gets less attention is the other one: 1.0 bills any request above 200K input tokens entirely at long-context rates ($0.30 input, $1.50 output), while 1.1 drops that tier and charges $0.07/$0.35 at any length. Once small-model pricing settled at the $0.10/$0.50 level, there was little room left to cut short-context rates, so Meta went after long context instead. For agents that use a small model as a subagent to read large volumes of documents, that matters more than the 30% headline. Muse Ember 1.1 is also free on Meta Model API and Muse Code until 11:59 pm PT on Dec 15.

## Before and After

| Item | Old (Muse Ember 1.0) | New (Muse Ember 1.1) | Change | Effective |
|---|---|---|---|---|
| Input (≤200K input tokens) | $0.10/1M tokens | $0.07/1M tokens | ↓30% | 2026-12-08 |
| Output (≤200K input tokens) | $0.50/1M tokens | $0.35/1M tokens | ↓30% | 2026-12-08 |
| Cached Input (≤200K input tokens) | $0.004/1M tokens | $0.002/1M tokens | ↓50% | 2026-12-08 |
| Input (>200K input tokens) | $0.30/1M tokens | $0.07/1M tokens | ↓76.7% | 2026-12-08 |
| Output (>200K input tokens) | $1.50/1M tokens | $0.35/1M tokens | ↓76.7% | 2026-12-08 |
| Cached Input (>200K input tokens) | $0.012/1M tokens | $0.002/1M tokens | ↓83.3% | 2026-12-08 |
| Free offer | — | $0 | — | 2026-12-08 to 12-15 23:59 PT |

A few notes:

- This is pricing for a new model version, not a price cut on 1.0. `muse-ember-1.0` remains available at its old price.
- Both models run in Standard mode only. Meta's Contributor mode (discounted pricing in exchange for letting Meta train on your content) does not apply to Muse Ember.
- The pricing page currently lists `muse-ember-1.1` rate limits at 150 RPM / 3M TPM, versus 3,000 RPM / 4M TPM for 1.0. Check your quota before load tests or large batch jobs.
- Meta's pricing page lists no Batch rate for Muse Ember, so Batch is not in the table.

## Cost Estimate

**Scenario A**: an agent handling 10,000 customer-service conversations a day (1,500 input tokens + 500 output tokens each on average). That is 300,000 conversations a month, 450M input tokens and 150M output tokens, all within the 200K tier.

| | Old (1.0) | New (1.1) | Monthly savings |
|---|---|---|---|
| Input cost/month | $45.00 | $31.50 | $13.50 |
| Output cost/month | $75.00 | $52.50 | $22.50 |
| **Total** | **$120.00** | **$84.00** | **$36.00 (↓30%)** |

For short conversations it is a plain 30%, and the dollar amount is small. The gap opens up on long documents.

**Scenario B**: an agent that reads contracts or codebases, 1,000 requests a day, each with 300K input tokens + 2K output tokens. That is 9,000M input tokens and 60M output tokens a month, and on 1.0 every request falls into the long-context tier.

| | Old (1.0, >200K tier) | New (1.1) | Monthly savings |
|---|---|---|---|
| Input cost/month | $2,700.00 | $630.00 | $2,070.00 |
| Output cost/month | $90.00 | $21.00 | $69.00 |
| **Total** | **$2,790.00** | **$651.00** | **$2,139.00 (↓76.7%)** |

```diagram
title: On long documents, Muse Ember 1.1 costs a quarter of 1.0
desc: For a long-document workload of 1,000 requests a day at 300K input + 2K output each, Muse Ember 1.1 costs $651 a month, Muse Ember 1.0 costs $2,790 because of its long-context premium, and Claude Haiku 5.5 at its above-100K rate costs $4,650.
caption: Estimated from each vendor's official list prices (checked 2026-12-09). Monthly usage is 9,000M input and 60M output tokens. Bar length x = 200 + monthly cost × 0.08, starting from 0. Claude Haiku 5.5 prompts above 100K tokens are billed at $0.50/$2.50.
---
<svg viewBox="0 0 640 250">
  <text class="dg-small" x="200" y="24" dominant-baseline="central">Monthly cost (USD)</text>
  <line class="dg-grid" x1="400" y1="44" x2="400" y2="200"/>
  <line class="dg-grid" x1="600" y1="44" x2="600" y2="200"/>
  <text class="dg-small" x="200" y="220" text-anchor="middle" dominant-baseline="central">0</text>
  <text class="dg-small" x="400" y="220" text-anchor="middle" dominant-baseline="central">2,500</text>
  <text class="dg-small" x="600" y="220" text-anchor="middle" dominant-baseline="central">5,000</text>

  <g class="dg-c-muted">
    <rect class="dg-bar dg-bar--soft" x="200" y="104" width="223.2" height="32"/>
    <rect class="dg-bar dg-bar--soft" x="200" y="154" width="372" height="32"/>
  </g>
  <rect class="dg-bar dg-c-accent" x="200" y="54" width="52.1" height="32"/>
  <line class="dg-axis" x1="200" y1="44" x2="200" y2="200"/>

  <text class="dg-label dg-text--accent" x="184" y="70" text-anchor="end" dominant-baseline="central">Muse Ember 1.1</text>
  <text class="dg-sub" x="184" y="120" text-anchor="end" dominant-baseline="central">Muse Ember 1.0</text>
  <text class="dg-sub" x="184" y="170" text-anchor="end" dominant-baseline="central">Claude Haiku 5.5</text>

  <text class="dg-label dg-text--accent" x="264" y="70" dominant-baseline="central">$651</text>
  <text class="dg-sub" x="435" y="120" dominant-baseline="central">$2,790</text>
  <text class="dg-sub" x="582" y="170" dominant-baseline="central">$4,650</text>
</svg>
```

Meta's own example points the same way: finding one photo in a single request of about 675K tokens cost 77% less on 1.1 than on 1.0, and the first answer arrived in 12–14 seconds versus 49–52 seconds.

## Impact on Developers and Companies

### Who Benefits Most

The biggest winners are agents that use a small model as a subagent and feed it a lot of context at once: reading long contracts, scanning whole codebases, processing large batches of documents or image descriptions. That is how Meta positions it too: a larger model (Muse Wonder) plans, Muse Ember does the volume work. These workloads were the most likely to cross 1.0's 200K threshold, and 1.0 bills the whole request at the long-context rate, not just the tokens past the threshold, so crossing it tripled the unit price of the entire request. With no tier on 1.1, long-document routing no longer needs chunking just to stay under the threshold.

Short conversations and classification tasks with small inputs only get the 30%. Their monthly bills are already low, so the difference is not worth a big architecture change.

### Competitive Landscape

Small-model price ranking (input / output, USD/1M tokens, from official pricing pages on 2026-12-09):

| Model | Input | Output | Cached Input | Long context |
|---|---|---|---|---|
| **Muse Ember 1.1** | **$0.07** | **$0.35** | **$0.002** | **No premium** |
| GPT-6 Luna | $0.10 | $0.50 | $0.01 | Separate long-context rate of $0.20/$0.75 |
| Claude Haiku 5.5 | $0.10 | $0.50 | $0.01 | $0.50/$2.50 above 100K tokens |
| Muse Ember 1.0 | $0.10 | $0.50 | $0.004 | $0.30/$1.50 above 200K tokens |

On short-context list prices, GPT-6 Luna, Claude Haiku 5.5 and Muse Ember 1.0 all sit at $0.10/$0.50. Muse Ember 1.1 cuts to $0.07/$0.35, the cheapest in this table. The gap is wider on long context: Haiku 5.5 charges 5x the unit price above 100K, while Muse Ember 1.1 charges the same at any length. List price is only half the picture, though. Each vendor's tokenizer counts tokens differently, so the same document produces different token counts on different models. Measure real cost with your own data.

### What to Do

- If your subagents often take more than 100K–200K tokens of context: put Muse Ember 1.1 into this week's eval and run the full suite before Dec 15 while it is free, which gives you a real bill estimate at no cost.
- If you use Muse Ember 1.0: switching the model name to `muse-ember-1.1` gets you the new pricing. But 1.1's rate limit is only 150 RPM, so check that it is enough before switching, or ask Meta to raise it.
- If your workload is short conversations: the difference may be only tens of dollars a month. Compare quality and latency first, and don't switch on unit price alone.
- If you use it through a third-party channel such as Google Cloud, OpenRouter or Vercel: Meta says the free offer covers these channels, but Google Cloud is marked "subject to capacity", and each channel's later price may not match Meta Model API. Check each channel's billing page.

## Deadlines

**Free offer ends**: 2026-12-15 at 11:59 pm PT (Dec 16, 15:59 Taipei time). After that, Muse Ember 1.1 is billed at list price: $0.07 input, $0.35 output, $0.002 cached input per 1M tokens.

**Shutting down the same day: Google Lyria RealTime**. The Gemini API changelog of Dec 8 announced that `lyria-realtime-exp` will shut down on 2026-12-15. It is the only model on the Live Music API (`BidiGenerateMusic` endpoint), so the whole Live Music API and the Google GenAI SDK `live.music.connect` methods go away with it. Requests won't be rerouted to another model: Live Music sessions will end with WebSocket close errors, and REST calls will return 4xx. Google offers no real-time streaming replacement; for non-real-time music generation, use `lyria-3.5` or `lyria-3-clip-preview`. There are only 7 days between the announcement and the shutdown, so teams using it need to remove those calls before Dec 15. Migration guide: [Generate music with Lyria 3.5](https://ai.google.dev/gemini-api/docs/music-generation).

## Today's Takeaway

When comparing small-model prices, the habit is to look at the first row: input and output unit prices. What Meta actually changed this time is the second table: the long-context threshold and tier. Haiku 5.5 at 100K and Muse Ember 1.0 at 200K both switch the whole request to a rate several times higher, and agent subagents are exactly the workloads that take the longest context. When picking a small model, "above how many tokens does the rate change, and does it apply to the whole request or just the excess" belongs next to the unit price.

## References

- [Meta: Build for everyday coding and agent workflows with Muse Ember 1.1 (official announcement, list prices and the Dec 15 free offer)](https://dev.meta.ai/resources/blog/build-with-muse-ember-1-1)
- [Meta Model API: Pricing and rate limits (Muse Ember 1.0/1.1 rates, 200K long-context tier, rate limits)](https://dev.meta.ai/docs/pricing-rate-limits)
- [Analytics India Magazine: Meta Releases Muse Ember 1.1 With 30% Lower API Pricing](https://analyticsindiamag.com/ai-news/meta-releases-muse-ember-11-with-30-lower-api-pricing)
- [Yahoo Tech: Meta's Muse Ember 1.1 Cuts Costs, Free Until December 15](https://tech.yahoo.com/ai/meta-ai/articles/metas-muse-ember-1-1-011000838.html)
- [AI Token Cost: AI API Price Changes Log (Muse Ember 1.1 on Dec 8, Lyria RealTime shutdown on Dec 15)](https://aitokencost.dev/ai-api-price-changes/)
- [OpenAI: API Pricing (GPT-6 Luna rates)](https://developers.openai.com/api/docs/pricing)
- [Anthropic: Claude API Pricing (Claude Haiku 5.5 rates and 100K long-context tier)](https://platform.claude.com/docs/en/about-claude/pricing)
- [Google: Gemini API Release notes (Dec 8 Lyria RealTime shutdown notice)](https://ai.google.dev/gemini-api/docs/changelog)
- [Google: Gemini deprecations (shutdown schedule)](https://ai.google.dev/gemini-api/docs/deprecations)

---
title: "Pricing Watch｜Perplexity drops Claude Opus/Sonnet 4.5 from its Agent API on Jan 22 — migrating costs less"
date: 2026-12-10
category: daily
type: digest
tags: [ai-agent, pricing, daily, anthropic, perplexity]
lang: en
description: "Perplexity announced that Claude Opus 4.5 and Sonnet 4.5 will sunset on its Agent API and Orchestrator API on 2027-01-22. No replacement is mandated, and the current 5.5 rates on the same page are cheaper than 4.5: Sonnet $3/$15 → $2/$10 (down 33%), Opus $5/$25 → $4/$20 (down 20%), so the migration lowers the bill"
tldr: "Perplexity's Agent API and Orchestrator API will remove anthropic/claude-opus-4-5 and anthropic/claude-sonnet-4-5 on 2027-01-22. Switching to the current Claude Sonnet 5.5 ($2/$10) or Opus 5.5 ($4/$20) is cheaper than 4.5 either way; at support-desk volume the migration saves $1,200 a month."
series:
  name: "AI Pricing Watch"
  order: 52
---

> :globe: [中文版](/posts/daily/2026-12-10-pricing-perplexity-claude-4-5-sunset)

## Summary

Perplexity announced on its community forum and docs pages that `anthropic/claude-opus-4-5` and `anthropic/claude-sonnet-4-5` sunset on its Agent API and Orchestrator API on January 22, 2027. The notice names no replacement; it only asks developers to switch before the cutoff. This is the classic third-party-channel sunset: Anthropic's own pricing page marks Sonnet 4.5 as retired (except on Bedrock) but Opus 4.5 carries no retired tag, yet the channel decides it will no longer serve either model. The twist is that the obvious migration targets, the 5.5 generation, are priced below 4.5 across the board, so for most bills this sunset is a price cut rather than the usual forced upgrade to a more expensive tier.

## Before / after

Old rates are Anthropic's official standard prices for the 4.5 generation (the Batch API is half: Opus 4.5 $2.50/$12.50, Sonnet 4.5 $1.50/$7.50). New rates are the current-model prices on Perplexity's Agent API docs page, identical to Anthropic's official 5.5 prices.

| Item | Old (Claude 4.5) | New (Claude 5.5) | Change | Effective |
|---|---|---|---|---|
| Claude Opus Input | $5.00/1M tokens | $4.00/1M tokens (Opus 5.5) | ↓20% | Migrate before 2027-01-22 |
| Claude Opus Output | $25.00/1M tokens | $20.00/1M tokens (Opus 5.5) | ↓20% | Migrate before 2027-01-22 |
| Claude Sonnet Input | $3.00/1M tokens | $2.00/1M tokens (Sonnet 5.5) | ↓33.3% | Migrate before 2027-01-22 |
| Claude Sonnet Output | $15.00/1M tokens | $10.00/1M tokens (Sonnet 5.5) | ↓33.3% | Migrate before 2027-01-22 |

## Cost estimate

**Scenario**: an agent handling 10,000 support conversations a day (1,500 input + 500 output tokens each), migrating within the Sonnet tier:

| | Old pricing (Sonnet 4.5) | New pricing (Sonnet 5.5) | Monthly saving |
|---|---|---|---|
| Input cost / month | $1,350.00 | $900.00 | $450.00 |
| Output cost / month | $2,250.00 | $1,500.00 | $750.00 |
| **Total** | **$3,600.00** | **$2,400.00** | **$1,200.00 (↓33.3%)** |

```diagram
title: Migrating to 5.5 lowers the monthly bill
desc: Monthly cost estimate for 10,000 support conversations a day (1,500 input + 500 output tokens each): Sonnet 4.5 $3,600 → Sonnet 5.5 $2,400; Opus 4.5 $6,000 → Opus 5.5 $4,800.
caption: Estimated from Anthropic's official rates and Perplexity's Agent API docs page (checked 2026-12-10). Monthly volume: 450M input, 150M output tokens. Bar length x = 200 + monthly cost × 0.06, starting from 0.
---
<svg viewBox="0 0 640 290">
  <text class="dg-small" x="200" y="24" dominant-baseline="central">Monthly cost (USD)</text>
  <line class="dg-grid" x1="350" y1="44" x2="350" y2="240"/>
  <line class="dg-grid" x1="500" y1="44" x2="500" y2="240"/>
  <text class="dg-small" x="200" y="258" text-anchor="middle" dominant-baseline="central">0</text>
  <text class="dg-small" x="350" y="258" text-anchor="middle" dominant-baseline="central">2,500</text>
  <text class="dg-small" x="500" y="258" text-anchor="middle" dominant-baseline="central">5,000</text>

  <g class="dg-c-muted">
    <rect class="dg-bar dg-bar--soft" x="200" y="54" width="216" height="32"/>
    <rect class="dg-bar dg-bar--soft" x="200" y="154" width="360" height="32"/>
  </g>
  <rect class="dg-bar dg-c-accent" x="200" y="104" width="144" height="32"/>
  <rect class="dg-bar dg-c-accent" x="200" y="204" width="288" height="32"/>
  <line class="dg-axis" x1="200" y1="44" x2="200" y2="240"/>

  <text class="dg-sub" x="184" y="70" text-anchor="end" dominant-baseline="central">Claude Sonnet 4.5</text>
  <text class="dg-label dg-text--accent" x="184" y="120" text-anchor="end" dominant-baseline="central">Claude Sonnet 5.5</text>
  <text class="dg-sub" x="184" y="170" text-anchor="end" dominant-baseline="central">Claude Opus 4.5</text>
  <text class="dg-label dg-text--accent" x="184" y="220" text-anchor="end" dominant-baseline="central">Claude Opus 5.5</text>
  <text class="dg-sub" x="428" y="70" dominant-baseline="central">$3,600</text>
  <text class="dg-label dg-text--accent" x="356" y="120" dominant-baseline="central">$2,400</text>
  <text class="dg-sub" x="572" y="170" dominant-baseline="central">$6,000</text>
  <text class="dg-label dg-text--accent" x="500" y="220" dominant-baseline="central">$4,800</text>
</svg>
```

## Impact on developers and companies

### Who benefits most

Anyone still running 4.5 through Perplexity's channel: Sonnet → Sonnet 5.5 saves 33.3%, Opus → Opus 5.5 saves 20%, $1,200 a month at the volume above, no renegotiation needed. The real cost is the migration itself: model IDs like `anthropic/claude-sonnet-4-5` are hard-coded in code or config, and switching means editing the ID and re-running evals to confirm quality did not regress — especially prompt-cache hit structure and effort settings. For most teams that engineering time costs more than the rate difference saves.

### Competitive landscape

This notice cleanly separates "channel sunset" from "vendor end-of-life." On Anthropic's own pricing page Sonnet 4.5 is marked retired (except Bedrock) and Opus 4.5 carries no retired tag at all — yet the channel is dropping both. A model being alive at the vendor does not mean your channel still sells it. For teams in Taiwan buying through aggregators (Perplexity, OpenRouter and similar), the practical implication is that the migration clock may be set by the channel, earlier and with less support than the vendor's EOL notice; "this channel's sunset cadence" belongs in the selection criteria.

The same docs page provides the mirror example: Perplexity warns that OpenAI's `gpt-5`, `gpt-5-mini` and `gpt-5-nano` leave its channel on 2026-12-11, matching OpenAI's own deprecations page exactly.

### Action items

- Audit hard-coded model IDs: search your codebase for `claude-opus-4-5` and `claude-sonnet-4-5` and put every hit on the migration list. The cutoff is 2027-01-22 with no hour or timezone named in the notice — do not cut it close.
- The migration target is not a hard choice: stay in tier. Sonnet volume goes to Sonnet 5.5, Opus volume to Opus 5.5, both cheaper than the 4.5 rates. Fable 5.2 ($8/$40) is a different price band, for long-horizon agent work specifically.
- Do not skip the evals — I think this is the step that matters most. The 5.5 generation bills cache hits at a different multiplier (0.05× base input on Opus 5.5 and Sonnet 5.5 versus 0.1× on most other models), so long-context agents will see their bill structure change; re-estimate with your own traffic before rollout.
- If your product wraps Perplexity's Agent API as a search tool inside an agent, the two departing models are the Claude models doing extraction and reasoning behind it; renaming the model should be enough, but check whether your calls depend on any 4.5-specific parameter behavior.

## Deadline reminder

**Sunset date**: 2027-01-22. `anthropic/claude-opus-4-5` and `anthropic/claude-sonnet-4-5` will no longer be available on Perplexity's Agent API and Orchestrator API; migrate before then. The notice names no official replacement.

**Another sunset expiring tomorrow**: OpenAI's `gpt-5`, `gpt-5-mini`, `gpt-5-nano` and `gpt-5-pro` shut down on 2026-12-11 (announced June 11; see our November 16 pricing post for the full comparison). Anything still calling those IDs needs to move today.

## What I learned today

I used to assume sunsets always meant "forced upgrade at a higher price." This one is the opposite: the channel drops the old generation and the current generation happens to be cheaper, because the vendor cut prices along the way. The more durable lesson is the split clock: a model still appearing on the vendor's pricing page says nothing about whether your channel still sells it. There are three sunset clocks — vendor EOL, cloud platform, aggregator channel — and an audit has to check all three.

## References

- [Perplexity Community: Claude Opus 4.5 and Claude Sonnet 4.5 sunset on January 22, 2027 (official notice)](https://community.perplexity.ai/t/claude-opus-4-5-and-claude-sonnet-4-5-sunset-on-january-22-2027/7022)
- [Perplexity Docs: Agent API Models (4.5 sunset warning and 5.5 rates)](https://docs.perplexity.ai/docs/agent-api/models)
- [Anthropic Docs: Pricing (Claude 4.5 rates and Batch 50% discount)](https://platform.claude.com/docs/en/about-claude/pricing)
- [OpenAI Developers: Deprecations (gpt-5 family shutdown on 2026-12-11 and replacements)](https://developers.openai.com/api/docs/deprecations)
- [Data Phoenix: Perplexity sets January 22 cutoff for two Claude 4.5 models on its APIs](https://dataphoenix.info/news/perplexity-claude-4-5-api-cutoff)

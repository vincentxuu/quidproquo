---
title: "Pricing Watch | OpenAI Retires Three Legacy Image Models, Mini Users Pushed Onto Rates 3-4x Higher"
date: 2026-12-02
category: daily
type: digest
tags: [ai-agent, pricing, daily, openai]
lang: en
description: "OpenAI's API deprecations page confirms gpt-image-1-mini, gpt-image-1.5, and chatgpt-image-latest were shut down on 2026-12-01, all three routed to the same replacement, gpt-image-2.6. Mini had no price-matched successor, so per-image cost jumps 2.5x to 5x."
tldr: "OpenAI shut down gpt-image-1-mini, gpt-image-1.5, and chatgpt-image-latest on 2026-12-01, pointing all three to the same official replacement: gpt-image-2.6 (Sunburst/Flare). Mini users had no price-matched tier to move to: a medium-quality image went from about $0.011 to about $0.0435 (up 295%). Users already on 1.5/chatgpt-image-latest barely feel it, and high quality even got slightly cheaper."
series:
  name: "AI Pricing Watch"
  order: 46
---

> :globe: [中文版](/posts/daily/2026-12-02-pricing-openai-gpt-image-legacy-sunset)

## Summary of Changes

OpenAI's official [API deprecations page](https://platform.openai.com/docs/deprecations) confirms that `gpt-image-1-mini`, `gpt-image-1.5` (including the `gpt-image-1.5-2025-12-16` snapshot), and the `chatgpt-image-latest` alias were shut down on 2026-12-01 — not deprecated, shut down: the standard API no longer accepts requests for them. OpenAI points all three to the same replacement: `gpt-image-2.6-sunburst` or `gpt-image-2.6-flare`. On the surface this reads as a routine retirement notice, not a price hike. But the three retiring models sat in very different price brackets. `gpt-image-1.5` and `chatgpt-image-latest` were already priced the same as 2.6, so moving over is close to painless. `gpt-image-1-mini` was the only cheap option among the three, and forcing it into the flagship-priced 2.6 tier means the same image now costs 2.5x to 5x more, depending on the quality setting. OpenAI flagged this shutdown date back on 2026-06-02, but never announced a price-matched "2.6 mini" to take mini's place — there's currently no slot in OpenAI's own API for that price bracket.

## Before / After

### Standard-tier rates (USD per 1M tokens)

| Item | Before | After (all routed to gpt-image-2.6) | Change | Effective |
|---|---|---|---|---|
| `gpt-image-1-mini` text input | $2.00 | $5.00 | +150% | 2026-12-01 |
| `gpt-image-1-mini` image input (cached) | $2.50 ($0.25) | $8.00 ($2.00) | +220% | 2026-12-01 |
| `gpt-image-1-mini` image output | $8.00 | $30.00 | +275% | 2026-12-01 |
| `gpt-image-1.5`/`chatgpt-image-latest` text input (cached) | $5.00 ($1.25) | $5.00 ($1.25) | Flat | 2026-12-01 |
| `gpt-image-1.5`/`chatgpt-image-latest` image input (cached) | $8.00 ($2.00) | $8.00 ($2.00) | Flat | 2026-12-01 |
| `gpt-image-1.5`/`chatgpt-image-latest` image output | $32.00 | $30.00 | -6% | 2026-12-01 |

### Per-image cost at 1024x1024 (output-token counts from OpenAI's own pricing calculator)

| Quality | `gpt-image-1-mini` (before) | `gpt-image-1.5`/`chatgpt-image-latest` (before) | Routed to `gpt-image-2.6` | Mini's increase | 1.5/latest's increase |
|---|---|---|---|---|---|
| Low | $0.005 | $0.009 | $0.025 | +400% | +178% |
| Medium | $0.011 | $0.034 | $0.0435 | +295% | +28% |
| High | $0.036 | $0.053 | $0.053 | +47% | Flat |

```diagram
title: Per-image cost — legacy model vs. the gpt-image-2.6 everyone is routed to
desc: gpt-image-1-mini's increase outpaces gpt-image-1.5/chatgpt-image-latest at every quality tier; at medium quality, cost goes from $0.011 to $0.0435, nearly 4x.
caption: USD cost per 1024x1024 image, converted from OpenAI's own pricing calculator's output-token counts. Only gpt-image-1-mini is charted here; the 1.5/latest-side figures are in the Before/After table above. Conversion: baseline y=300, 40 units per $0.01 (y = 300 - dollars x 4000), vertical axis starts at 0.
---
<svg viewBox="0 0 640 340">
  <text class="dg-small" x="64" y="32" dominant-baseline="central">USD / image (1024x1024)</text>
  <line class="dg-grid" x1="72" y1="220" x2="612" y2="220"/>
  <line class="dg-grid" x1="72" y1="140" x2="612" y2="140"/>
  <text class="dg-small" x="64" y="220" text-anchor="end" dominant-baseline="central">0.02</text>
  <text class="dg-small" x="64" y="140" text-anchor="end" dominant-baseline="central">0.04</text>
  <text class="dg-small" x="64" y="300" text-anchor="end" dominant-baseline="central">0</text>
  <line class="dg-axis" x1="72" y1="300" x2="612" y2="300"/>

  <g class="dg-c-s1">
    <rect class="dg-bar" x="90" y="280" width="64" height="20"/>
    <rect class="dg-bar" x="276" y="256" width="64" height="44"/>
    <rect class="dg-bar" x="462" y="156" width="64" height="144"/>
    <text class="dg-sub" x="122" y="266" text-anchor="middle" dominant-baseline="central">0.005</text>
    <text class="dg-sub" x="308" y="242" text-anchor="middle" dominant-baseline="central">0.011</text>
    <text class="dg-sub" x="494" y="142" text-anchor="middle" dominant-baseline="central">0.036</text>
    <text class="dg-sub dg-text--series" x="90" y="96" dominant-baseline="central">Before: gpt-image-1-mini</text>
  </g>
  <g class="dg-c-accent">
    <rect class="dg-bar" x="162" y="200" width="64" height="100"/>
    <rect class="dg-bar" x="348" y="126" width="64" height="174"/>
    <rect class="dg-bar" x="534" y="88" width="64" height="212"/>
    <text class="dg-sub" x="194" y="186" text-anchor="middle" dominant-baseline="central">0.025</text>
    <text class="dg-label dg-text--accent" x="380" y="110" text-anchor="middle" dominant-baseline="central">0.0435</text>
    <text class="dg-sub" x="566" y="74" text-anchor="middle" dominant-baseline="central">0.053</text>
    <text class="dg-label dg-text--series" x="90" y="70" dominant-baseline="central">After: routed to gpt-image-2.6</text>
  </g>

  <text class="dg-small" x="158" y="320" text-anchor="middle" dominant-baseline="central">Low</text>
  <text class="dg-small" x="344" y="320" text-anchor="middle" dominant-baseline="central">Medium</text>
  <text class="dg-small" x="530" y="320" text-anchor="middle" dominant-baseline="central">High</text>
</svg>
```

The routing only matters for accounts that were already calling these three models — but it isn't automatic. `gpt-image-1-mini`, `gpt-image-1.5`, and `chatgpt-image-latest` no longer accept standard API requests as of today; callers have to actively change the model parameter to keep working. That's different from Google's 11/2 auto-routing for `gemini-2.5-pro`/`gemini-2.5-flash` (see [our 11/4 report](/posts/daily/2026-11-04-pricing-google-gemini-2-5-pro-flash-developer-api-sunset)), which keeps old requests running by silently rerouting them. OpenAI gave no such grace period here — past the shutdown date, calls just fail.

## Cost Model

**Scenario**: a product team generating 10,000 images a month at 1024x1024, medium quality. We model both the group that used `gpt-image-1-mini` for cost savings and the group that was already on `gpt-image-1.5`/`chatgpt-image-latest`, after both are routed to `gpt-image-2.6`.

| | Before/month | After/month (routed to 2.6) | Monthly increase |
|---|---|---|---|
| Was on `gpt-image-1-mini` ($0.011/image) | $110 | $435 | +$325 (+295%) |
| Was on `gpt-image-1.5`/`chatgpt-image-latest` ($0.034/image) | $340 | $435 | +$95 (+28%) |

Both groups land close to the same $435/month after the move — and that's exactly the problem. Mini existed precisely because some workloads don't need flagship quality and just want cheap volume. After routing to 2.6, there's no slot on the official rate card for that need anymore; teams either pay more or look elsewhere to fill the gap.

## Impact on Developers/Enterprises

### Who's unaffected

Teams already on `gpt-image-1.5`/`chatgpt-image-latest` for quality-focused work barely notice: high-quality cost is flat, low/medium only rise slightly, and switching the model parameter is enough to keep going.

### Who's hurt most

Teams running high-volume cheap thumbnails, drafts, or product previews on mini take the biggest hit: this retirement removes the only budget image option in OpenAI's native API, with no price-matched successor, and the bill triples or quadruples outright.

### Competitive landscape

With the mini tier gone, teams that need cheap image generation have to look elsewhere: open-weight image models on third-party platforms (Qwen-Image, the FLUX family) typically run $0.003 to $0.01 per image, several times cheaper than routing to 2.6. This retirement effectively hands the "cheap image generation" segment to non-OpenAI options — the opposite direction from last month's [80% input cut on GPT-5.6 Luna](/posts/daily/2026-11-26-pricing-openai-gpt-5-6-sol-terra-retirement) in text models. The image product line is consolidating into a single high price point instead.

### What to do

- If you're still calling `gpt-image-1-mini`, `gpt-image-1.5`, or `chatgpt-image-latest`, requests should already be failing as of today — check your monitoring now rather than waiting for a user report.
- If you run high-volume cheap thumbnails/drafts, decide whether you actually need to move to 2.6. If you just need "acceptable quality, very low cost," there's currently no matching product in OpenAI's own API, so it's worth evaluating third-party open-weight image models too.
- `gpt-image-1.5`/`chatgpt-image-latest` users moving to 2.6 don't need to rebudget much, but low-quality drafts use over 4x the output tokens on 2.6 versus the prior generation — switch to medium quality rather than keeping your old low-quality settings.

## Timing Note

**Shutdown date**: 2026-12-01 (already in effect). `gpt-image-1-mini`, `gpt-image-1.5` (including the 2025-12-16 snapshot), and `chatgpt-image-latest` no longer accept standard API requests. Migration guide: the deprecations page names `gpt-image-2.6-sunburst` or `gpt-image-2.6-flare` as the replacement; also read the [2.6 launch announcement](/posts/daily/2026-11-07-model-openai-gpt-image-2-6) to check whether new parameters like GIF, markup editing, and SVG output affect your existing call format.

## Today's Takeaway

A "model retirement" notice isn't the same as "no price increase." The expensive part here isn't a new headline rate OpenAI announced — it's that the cheap option quietly disappeared, forcing everyone into the same price bracket. Judging whether a retirement notice is a good or bad deal for you isn't just about whether the replacement's list price changed; it's about which bracket you were in, and whether anyone else on the retirement list shared it with you. Compare this to last month's [Anthropic Claude Opus 4.5 retirement](/posts/daily/2026-11-28-pricing-anthropic-claude-opus-4-5-retirement), where Anthropic published the exact "breakeven at 1.25x tokenizer inflation" math alongside the announcement — OpenAI gave only a shutdown date here, with no conversion math at all, leaving developers to work out the increase themselves.

## References

- [OpenAI API Deprecations (official docs — shutdown dates and replacement models for all three)](https://platform.openai.com/docs/deprecations)
- [OpenAI API Pricing (official pricing page — current gpt-image-2.6 rates)](https://platform.openai.com/docs/pricing)
- [AI Model Retirements December 2026 (third-party roundup of OpenAI/Google December shutdown schedules, cross-checked dates)](https://mean.ceo/tpost/ai-model-retirements-december-2026)
- [GPT Image 2.6 pricing: same rates as 2.5, higher bill (third-party per-image cost conversion for 2.6)](https://weneedai.net/gpt-image-2-6-pricing)
- [A complete guide to GPT image 1 mini pricing (third-party per-image cost conversion for gpt-image-1-mini)](https://www.eesel.ai/blog/gpt-image-1-mini-pricing)

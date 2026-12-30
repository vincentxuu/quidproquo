---
title: "Model Card: Kimi K3.2 Flash"
date: 2026-12-23
category: daily
type: digest
tags: [ai-agent, model-release, daily, moonshot-ai, model-family-kimi]
lang: en
description: "Moonshot AI's first Flash-tier model, Kimi K3.2 Flash: 1M context, $0.30 input and $1.20 output, built to run as parallel subagents. API and weights are not out yet."
tldr: "Kimi K3.2 Flash, released 2026-12-22: 1M context, native image and video input, $0.30 input / $1.20 output per 1M tokens, $0.006 cached input. Terminal-Bench 4.1 is 60.6, 5.8 points below Opus 5.5. Moonshot suggests K3.1 Pro as planner and several Flash copies as workers; API and weights come in the coming weeks."
series:
  name: "AI Model Tracker"
  order: 146
glossary:
  - term: "Kimi"
    def: "Moonshot AI's chat and agent model family; K3.2 Flash is its first speed- and cost-oriented Flash-tier model"
---

> :globe: [中文版](/posts/daily/2026-12-23-model-moonshot-ai-kimi-k3-2-flash)

## Model Info

| Item | Value |
|---|---|
| Model ID | Not published (API not open yet; pick Kimi K3.2 Flash with `/model` in Kimi Code) |
| Vendor | Moonshot AI |
| Parameters | Not disclosed |
| Context window | 1M tokens (native image and video input) |
| Input price (USD/1M tokens) | $0.30 (cache hit $0.006; 5-minute cache write $0.30; 1-hour cache write $0.60) |
| Output price (USD/1M tokens) | $1.20 |
| Open source | Announced (Moonshot says "coming weeks"; weights and license not published) |
| Release date | 2026-12-22 |
| Announcement | [Kimi Blog: Meet Kimi K3.2 Flash](https://www.kimi.ai/blog/kimi-k3-2-flash) |
| Hugging Face | Not listed yet |
| Family | Kimi K3.x (first K3.2 model, and Kimi's first Flash tier) |

The prices come from Moonshot's blog for the Kimi API, but the API itself is not open. Today the model is available only in Kimi.ai, the Kimi app, Kimi Work and Kimi Code, with up to 12 hours of rollout.

## Highlights

- 1M context and native image and video input at a Flash price: $0.30 input, $1.20 output, and $0.006 for cached input, 98% below uncached input.
- In Moonshot's 33-row comparison table, K3.2 Flash beats DeepSeek V4.1 Flash 1214 on 29 rows (per CellCog's reading). On GDP.pdf v1.1 it scores 49.0, about 10 points above Opus 5.5 (39.4).
- Moonshot positions it explicitly as a subagent for K3.1 Pro: Pro plans and reviews code, several Flash copies explore the codebase, make changes and run tests in parallel.
- It has been tuned for Huawei Ascend 950DT and T-Head Zhenwu M890 chips, with no quality loss at inference according to Moonshot.

## Benchmarks

| Benchmark | K3.2 Flash | DeepSeek V4.1 Flash 1214 | Best in table |
|---|---|---|---|
| Terminal-Bench 4.1 | 60.6 | 61.1 | Claude Opus 5.5 66.4 |
| SWE-marathon v1.2 | 48.3 | 46.7 | Claude Opus 5.5 72.5 |
| APEX-Agents | 76.2 | 74.0 | K3.2 Flash 76.2 (highest) |
| GDP.pdf v1.1 | 49.0 | 38.8 | K3.2 Flash 49.0 (highest) |
| HLE-Diamond | 39.0 | 33.1 | Claude Opus 5.5 67.9 |

:warning: These are Moonshot's own results at maximum (Max) reasoning effort. Seven rows are marked internal tests and none has been independently reproduced. The numbers are taken from CellCog's reading of Moonshot's chart. Moonshot's table leaves out K3.1 Pro, so it does not show what you lose by moving down from Pro. Artificial Analysis's independent run (2026-12-22) puts K3.2 Flash at 43 on its Intelligence Index, level with K3.1 Pro and 5 points above DeepSeek V4.1 Flash, but it used 3.4 times as many output tokens per task as K3.1 Pro.

## Versus the previous model and competitors

Against K3.1 Pro the big change is price, not score: output drops from $10.00 to $1.20 and input from $2.00 to $0.30. But Artificial Analysis measured K3.2 Flash writing about 277,000 output tokens per task, 3.4 times Pro, so real output cost per task is roughly 40% of Pro's, not the 12% on the price list. Moonshot itself says K3.1 Pro is still stronger on harder tasks.

Against peers it leads on office-style agent work (APEX-Agents, AutomationBench-AA, GDP.pdf) and clearly trails on long coding and hard knowledge: 24.2 points behind Opus 5.5 on SWE-marathon and 28.9 on HLE-Diamond. Against DeepSeek V4.1 Flash the price is the same tier: CellCog records DeepSeek's peak price as identical and its off-peak price as half, so the case for choosing K3.2 Flash is quality, not price.

## What it means for agent builders

The most useful part is the architecture Moonshot recommends: one strong model as orchestrator, several cheap models as executors. That gives "which model for subagents" a vendor-backed recipe, and a $0.006 cached-input price matters for agents that resend a long history at every step.

- If you run bulk extraction, classification or browser automation: test it once the API opens; latency and unit price both favor this work.
- If you build subagents for a coding agent: follow the recipe with K3.1 Pro planning and Flash executing in parallel, but keep a stronger model for review on long tasks.
- If you want to self-host: wait for the weights and license. K3.1 Pro's license had conditions for large companies.

All three limits Moonshot lists matter for agent safety: over-explaining, overthinking at Max effort, and occasionally reading files outside the task scope. For the third, use an `AGENTS.md` boundary plus a sandbox, directory permissions or approval steps, not a prompt alone. Not a fit: a primary model for the hardest reasoning or long-horizon engineering.

## Takeaway

I assumed a Flash model's selling point was "an order of magnitude cheaper." K3.2 Flash is cheap per token, but independent testing shows it spends more tokens to get its scores, which shrinks the headline discount to about 60%. For small models, compare cost per task, not cost per token.

## References

- [Kimi Blog: Meet Kimi K3.2 Flash (official announcement, 2026-12-22)](https://www.kimi.ai/blog/kimi-k3-2-flash)
- [CellCog: Kimi K3.2 Flash price, benchmarks and limits (summarizes Moonshot's table and Artificial Analysis results)](https://cellcog.ai/blog/kimi-k3-2-flash/)
- [TechNode: Moonshot AI launches Kimi K3.2 Flash (chip support, rollout)](https://technode.com/2026/12/22/moonshot-ai-launches-kimi-k3-2-flash-with-support-for-huawei-and-alibaba-chips/)
- [Artificial Analysis: K3.2 Flash independent results (X post)](https://x.com/ArtificialAnlys/status/2135204301094150176)
- [Kimi API Platform](https://platform.kimi.ai/)

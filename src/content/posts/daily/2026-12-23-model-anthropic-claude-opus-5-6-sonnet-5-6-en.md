---
title: "Model Card: Claude Opus 5.6 and Sonnet 5.6"
date: 2026-12-23
category: daily
type: digest
tags: [ai-agent, model-release, daily, anthropic, model-family-claude]
lang: en
description: "Anthropic's Claude Opus 5.6 and Sonnet 5.6: unchanged prices ($4/$20 and $2/$10), 1M context, 57.6% on FrontierCode 2.0 Main, and biology safeguards applied to a Sonnet model for the first time."
tldr: "Claude Opus 5.6 ($4/$20) and Sonnet 5.6 ($2/$10), released 2026-12-21 at the same prices as their predecessors, with 1M context and 128K max output. Opus 5.6 scores 57.6% on FrontierCode 2.0 Main (Opus 5.5: 47.3%). Sonnet 5.6 is the new Free-plan default. Requests in high-risk areas are redirected by classifiers to older models."
series:
  name: "AI Model Tracker"
  order: 147
glossary:
  - term: "Claude"
    def: "Anthropic's large language model family; 5.6 is the latest version of its Opus and Sonnet tiers"
---

> :globe: [中文版](/posts/daily/2026-12-23-model-anthropic-claude-opus-5-6-sonnet-5-6)

## Model Info

| Item | Opus 5.6 | Sonnet 5.6 |
|---|---|---|
| Model ID | `claude-opus-5-6` (Bedrock: `global.anthropic.claude-opus-5-6`) | `claude-sonnet-5-6` |
| Vendor | Anthropic | Anthropic |
| Parameters | Not disclosed | Not disclosed |
| Context window | 1M tokens (128K max output) | 1M tokens (128K max output) |
| Input price (USD/1M tokens) | $4.00 | $2.00 |
| Output price (USD/1M tokens) | $20.00 | $10.00 |
| Cache read (USD/1M tokens) | $0.20 | $0.10 |
| Open source | No | No |
| Release date | 2026-12-21 | 2026-12-21 |
| Announcement | [Anthropic: Introducing Claude Opus 5.6 and Claude Sonnet 5.6](https://www.anthropic.com/claude-opus-5-6-and-sonnet-5-6) | Same |
| Family | Claude 5.x | Claude 5.x |

Opus 5.6's model ID and prices come from Anthropic's API docs. Sonnet 5.6's model ID and cache price come from third-party summaries; the announcement only says Sonnet 5.6 is priced the same as Sonnet 5.5, and I did not read Sonnet 5.6's docs page. Opus 5.6 has an October 2026 knowledge cutoff, `medium` default effort, and always-on adaptive thinking.

## Highlights

- Opus 5.6 reaches 57.6% on FrontierCode 2.0 Main (Xhigh effort), 10.3 points above Opus 5.5's 47.3%. Sonnet 5.6 scores 52.1%, also above Opus 5.5.
- Vision and spatial skill is the theme. In Anthropic's jigsaw test, Opus 5.6 finished all five runs in 13–17 minutes; Opus 5.5 finished none.
- In an external 540-page document audit, Sonnet 5.6 found 94% of planted errors (Sonnet 5.5: 65%), and got all 1,048 edits right in a slide-markup test (Sonnet 5.5 missed 44).
- Inside the Cyber Verification Program, Opus 5.6 matches or beats Claude Mythos 5.2 at finding software vulnerabilities.

## Benchmarks

| Benchmark | Opus 5.6 | Sonnet 5.6 | Predecessors (Opus 5.5 / Sonnet 5.5) | Best competitor |
|---|---|---|---|---|
| FrontierCode 2.0 Main | 57.6% | 52.1% | 47.3% / 42.2% | Gemini 4 Neon 46.2% |
| Terminal-Bench 4.1 | 73.0% | 67.9% | 69.2% / 68.8% | GPT-6.3 Astra 67.3% |
| AA Intelligence Index v5.1 | 65 | 59 | 55 / 52 | GPT-6.3 Astra 61 |
| AutomationBench 1.5 | 63.0% | 50.0% | 27.0% / 35.0% | Gemini 4 Neon 71.0% |
| BenchCAD 2.1 (with tools) | 91.4% | 82.0% | 65.3% / 60.9% | No competitor score in table |

:warning: The 5.6 and competitor numbers come from Anthropic's own table (mostly at each model's highest effort; the AA index is scored by Artificial Analysis). The Opus 5.5 and Sonnet 5.5 columns come from a third-party summary (Beer and Code) and were not checked row by row against Anthropic's original. Anthropic did not list SWE-bench in this announcement.

## Versus the previous models and competitors

Against Opus 5.5 the biggest gains are long tasks and vision: FrontierCode up 10.3 points, AutomationBench from 27.0% to 63.0%, BenchCAD from 65.3% to 91.4%. Terminal-Bench 4.1 gains only 3.8 points. Sonnet 5.6 slips slightly there, from 68.8% to 67.9%, a small regression visible in the official table. One third-party report adds that in the standard single-1M-window setup, both 5.6 models scored below Opus 5.5 on a long-context test. Anthropic attributes this to the models running out of context before submitting; when remaining context is shown, scores return to 95.4% (Opus 5.6) and 92.6% (Sonnet 5.6).

Against competitors, Opus 5.6 leads on seven of the eight percentage benchmarks in Anthropic's table. The exception is AutomationBench, where Gemini 4 Neon's 71.0% beats its 63.0%. Prices are unchanged: Opus 5.6 at $4/$20 is below Claude Fable 5.2's $8/$40, and Sonnet 5.6 at $2/$10 is half of Opus. Anthropic says Sonnet 5.6 costs about 10% more than Sonnet 5.5 at default effort in Claude Code because it pulls more tools into context; at Low effort it still beats Sonnet 5.5.

## What it means for agent builders

The thing to watch is not the scores but the safety classifiers, which change what your calls return. Requests touching biology, cybersecurity, a narrow slice of LLM pretraining research and cryptography are mostly redirected to an older model: biology requests on Opus 5.6 go to Opus 5, and on Sonnet 5.6 to Sonnet 5.5. In the API, developers enable this fallback themselves, and Anthropic admits the safeguards are conservative and will block some legitimate work.

- If you build security or life-science agents: check whether your organization is in the Cyber Verification Program or Life Sciences Verification Program. Otherwise one workflow can drop to an older model midway and give inconsistent output.
- If you run high-volume everyday agents (inbox, spreadsheet and document checks): Sonnet 5.6 at $2/$10 with a 94% audit hit rate is the best value here. It is also the Free-plan default.
- If you build long-running coding, 3D, front-end or visual agents: use Opus 5.6. Anthropic demonstrated it designing a circuit board and a Blender scene on its own.

Not a fit: workloads needing the lowest latency (Opus latency is listed as Moderate) and restricted-domain workflows that cannot tolerate classifier interruptions.

## Takeaway

I used to read a same-price generation as a quiet price cut. This time Anthropic also applied biology safeguards to a Sonnet-tier model for the first time, which means the same model ID can behave like different models depending on the request. When choosing a model, test the fallback behavior as part of the interface, alongside price and score.

## References

- [Anthropic: Introducing Claude Opus 5.6 and Claude Sonnet 5.6 (official announcement)](https://www.anthropic.com/claude-opus-5-6-and-sonnet-5-6)
- [Claude docs: Opus 5.6 overview (model ID, pricing, capabilities)](https://platform.claude.com/docs/en/models/opus-5-6/overview)
- [Anthropic: Claude Opus 5.6 and Sonnet 5.6 system card](https://www.anthropic.com/document/claude-opus-5-6-sonnet-5-6-system-card)
- [llm-stats: Claude Opus 5.6 and Sonnet 5.6 launch (pricing, long-context test)](https://llm-stats.com/blog/research/claude-opus-5-6-sonnet-5-6-launch)
- [Beer and Code: Claude Opus 5.6 and Sonnet 5.6 price, benchmarks, migration (predecessor numbers)](https://blog.beerandcode.com.br/en/news/claude-opus-5-6-sonnet-5-6-price-benchmarks)
- [Mac Observer: Anthropic launches Claude Opus 5.6 and Sonnet 5.6](https://macobserver.com/news/anthropic-launches-claude-opus-5-6-and-sonnet-5-6-with-major-coding-and-design-upgrades)

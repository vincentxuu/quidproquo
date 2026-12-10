---
title: "Model Card: MiniMax M4"
date: 2026-12-11
category: daily
type: digest
tags: [ai-agent, model-release, daily, minimax, model-family-minimax]
lang: en
description: "MiniMax releases M4, a 2.74T-total / 66B-active natively multimodal MoE with a 1M context window at $0.80/$3.10. It tops most open-weight evals but trails Claude Opus 5.5 by nearly 30 points on long-horizon software engineering."
tldr: "MiniMax M4: 2.74T total and 66B active parameters (MoE), 1M context window, $0.80 input, $0.05 cached input and $3.10 output per 1M tokens. MiniMax's technical report claims the top open-weight score on 27 of 30 evals and 80.0 on OSWorld v2.1 (Claude Opus 5.5: 81.8), but only 44.0 on SWE-Marathon v1.2 (Opus 5.5: 72.5). Weights are not released and the license is unannounced; every score is self-reported."
series:
  name: "AI Model Tracker"
  order: 127
glossary:
  - term: "MiniMax"
    def: "A Shanghai-based LLM company known for its M-series agentic models (M1 to M4) and the Hailuo video generation model"
---

> :globe: [中文版](/posts/daily/2026-12-11-model-minimax-minimax-m4)

## Model Info

| Item | Value |
|---|---|
| Model ID | `MiniMax-M4` |
| Vendor | MiniMax |
| Parameters | 2.74T total, 66B active (MoE, natively multimodal) |
| Context window | 1,000,000 tokens |
| Input price (USD/1M tokens) | $0.80 (cached input $0.05) |
| Output price (USD/1M tokens) | $3.10 |
| Open source | MiniMax calls it open-weight, but weights are not out and the license is unannounced (it says "within the next few weeks," after safety evaluations) |
| Release date | 2026-12-03 (API live; official blog and technical report published 2026-12-04) |
| Announcement | [MiniMax Blog: MiniMax M4](https://www.minimax.io/blog/m4) |
| HuggingFace | N/A (weights not released) |
| Family | MiniMax M4 (predecessors M3 and M3.1 Flash: 428B total, about 23B active) |

## Highlights

- About six times larger than its predecessor: 2.74T total and 66B active parameters, versus 428B and about 23B for M3.1 Flash. All 68 attention layers use a new sparse attention mechanism, MSA2. MiniMax says per-token KV cache need drops to a quarter of the previous version, with 4.48x prefill and 8x decode throughput.
- MFlashKV moves most of the KV cache to SSD and keeps only hot blocks and indices in HBM. MiniMax claims that at 100 TPS per user, M4 on Huawei Ascend 950DT delivers 3x the throughput of Kimi K3.1 on NVIDIA GB300. The Kimi baseline comes from SemiAnalysis; the M4 figure is MiniMax's own measurement.
- Reinforcement learning took roughly 20% of pre-training compute. MiniMax trained specialist models across 28 domains and merged them into one. There are five reasoning-effort levels: going from low to max adds 18.3 points on internal coding pass rate at about 1.5x the output tokens.
- In a showcase, M4 wrote a 120,000-line Rust desktop browser from scratch in 24 hours and over 4,000 tool calls (Acid3: 100/100). MiniMax also says early M4 checkpoints helped build M4's own RL data and infrastructure, using about 15% of post-training R&D compute.

## Benchmarks

| Benchmark | M4 | Best open-weight rival | Best closed model |
|---|---|---|---|
| SWE-Marathon v1.2 (long-horizon SWE) | 44.0 | DeepSeek-V4.1-Flash 39.2, Kimi K3.1 Pro 29.2 | Claude Opus 5.5 72.5 |
| FrontierCode-AA 2.0 | 33.0 | DeepSeek-V4.1-Flash 28.2 | Claude Fable 5.2 48.8 (Opus 5.5: 46.9) |
| OSWorld v2.1 (desktop use) | 80.0 | Kimi K3.1 Pro 79.6 | Claude Opus 5.5 81.8 |
| Frontier Finance | 64.1 | Kimi K3.1 Pro 56.8 | Gemini 4 Neon 66.6 (Opus 5.5: 57.2) |
| Razavi-Bench (analog circuit design) | 94.3 | Kimi K3.1 Pro 84.8 | Claude Opus 5.5 97.7 |

:warning: All numbers come from MiniMax's technical report (some evals were run internally). No weights are out, so nobody outside can reproduce them. The report covers 30 evals, and M4 has the top score among the open-weight models compared on 27 of them. This table is an excerpt compiled by Stack Futures, not the full leaderboard.

## Versus the Predecessor and Competitors

M4 is not a straight upgrade of M3.1 Flash. That model was a cheap, fast $0.15/$0.60 option. M4 is a flagship at about five times the price and six times the size. MiniMax's pitch shifts from "lowest unit price" to "co-design model and hardware so a big model runs cheaply on domestic chips."

Against competitors the split is clean. On bounded tasks (desktop use, finance, analog circuit design) M4 stays within a few points of Claude Opus 5.5, and beats it on finance. Long-horizon software engineering is the big gap: SWE-Marathon trails Opus 5.5 by 28.5 points, and MiniMax's own blog admits a substantial gap to the best overseas models. On independent measures, a third-party roundup reports 47 on the Artificial Analysis Intelligence Index, level with Kimi K3.1 Pro.

At $0.80/$3.10 the price is low for a flagship. Cached input at $0.05 is about 1/16 of the regular input price, which helps agents that reread long contexts. Note that these are API prices. Until the weights ship, nobody can estimate self-hosting cost.

## What It Means for Agent Development

The key point is the gap between bounded tasks and long-horizon tasks. M4's desktop-use and finance scores are close to top closed models. Tasks like SWE-Marathon, which need a plan held together over many hours, are far behind.

- If you build computer-use or financial-analysis agents: M4 is a cheap candidate for your comparison set. Its OSWorld v2.1 score of 80.0 is 1.8 points below Opus 5.5's 81.8, at a clearly lower output price. Validate on your own task set first; the official numbers are only a starting point.
- If you build coding agents that work autonomously for hours: current evidence says it does not match the Claude models yet. Don't swap out your main model on price alone. At most, use it as a cheap sub-task model.
- If you plan to self-host: wait for the weights and the license. Even with only 66B active, 2.74T total needs many high-memory accelerators. MFlashKV's SSD offload is worth following, but MiniMax says it works with MSA2 as trained in M4, so it won't transplant to arbitrary models.
- MiniMax says it deliberately weakened some security capabilities in the public general-purpose version and will offer a separate Cyber edition to vetted research institutions. If you build security agents, don't assume you get what the report describes.

## Takeaway

I used to think of open-weight competition as "how fast scores catch up to Claude." M4 shows a different axis: pick the chips and the HBM budget first, then derive the architecture. The result is close on bounded tasks and far behind on long-horizon ones. When evaluating agent models, judge single-step ability and long-horizon plan-keeping separately. One composite score hides the difference.

## References

- [MiniMax Blog: MiniMax M4: The Intelligence Frontier Under Compute Constraints (pricing, MSA2/MFlashKV, RL, open-source plan)](https://www.minimax.io/blog/m4)
- [GitHub: MiniMax-AI/MiniMax-M4 (technical report and release status)](https://github.com/minimax-ai/minimax-m4)
- [MiniMax-M4 Technical Report (PDF)](https://raw.githubusercontent.com/MiniMax-AI/MiniMax-M4/main/docs/MiniMax_M4_Technical_Report.pdf)
- [Stack Futures: MiniMax M4 Arrives at 2.74T Parameters (benchmark excerpt and weights-not-released note)](https://stackfutures.com/blog/minimax-m4-2-74t-open-weight-66b-active-0-80-3-10-per-million-swe-marathon-44-vs-opus-72-5-dec-2026/)
- [AI First Look: MiniMax M4 (Artificial Analysis Intelligence Index 47, model ID)](https://aifirstlook.com/minimax-m4/)
- [This site: Model Card, MiniMax M3.1 Flash (predecessor, zh-TW only)](/posts/daily/2026-10-20-model-minimax-m3-1-flash)

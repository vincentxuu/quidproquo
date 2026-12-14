---
title: "Model Card: DeepSeek-V4.1-Flash-1214"
date: 2026-12-15
category: daily
type: digest
tags: [ai-agent, model-release, daily, deepseek, model-family-deepseek]
lang: en
description: "DeepSeek upgrades V4.1-Flash to the 1214 build: same price, parallel tool calls cut end-to-end time, Terminal-Bench 4.1 rises from 39.2 to 61.1, and OSWorld V2.1 reaches 83.3"
tldr: "DeepSeek-V4.1-Flash-1214 (API name deepseek-flash): live 2026-12-14, MIT-licensed, 1M context, 384K max output, unchanged pricing (peak $0.30 input / $1.20 output, half off-peak). Terminal-Bench 4.1 goes from 39.2 (1017 build) to 61.1 and OSWorld V2.1 from 74.9 to 83.3, with new computer-use ability. All scores are DeepSeek's own."
series:
  name: "AI Model Tracker"
  order: 131
glossary:
  - term: "DeepSeek V4.1"
    def: "DeepSeek's model generation launched in September 2026. The first Flash release uses a Causal Encoder-Decoder architecture and has since been updated through dated builds such as 1017 and 1214."
---

> :globe: [中文版](/posts/daily/2026-12-15-model-deepseek-deepseek-v4-1-flash-1214)

## Model Info

| Item | Value |
|---|---|
| Model ID | `deepseek-flash` (API name, now served by DeepSeek-V4.1-Flash-1214; Hugging Face repo `deepseek-ai/DeepSeek-V4.1-Flash-1214`) |
| Vendor | DeepSeek |
| Parameters | Not restated in this release (the earlier V4.1-Flash was a 552B-parameter MoE) |
| Context Window | 1,000,000 tokens (max output 384K) |
| Input price (USD/1M tokens) | Peak $0.30 (cache miss) / $0.006 (cache hit); off-peak $0.15 / $0.003 |
| Output price (USD/1M tokens) | Peak $1.20; off-peak $0.60 |
| Open source | Yes (MIT) |
| Release date | 2026-12-14 |
| Official announcement | [DeepSeek API Docs: Change Log](https://api-docs.deepseek.com/updates/) |
| Hugging Face | [deepseek-ai/DeepSeek-V4.1-Flash-1214](https://huggingface.co/deepseek-ai/DeepSeek-V4.1-Flash-1214) |
| Family | DeepSeek V4.1 (predecessor: V4.1-Flash-1017) |

## Highlights

- Terminal-Bench 4.1 rises from 39.2 (1017 build) to 61.1, and Terminal-Bench Science 0.1 from 11.3 to 46.5
- Total output length is similar to the 1017 build, but parallel tool calls reduce the number of waits for tool results, shortening end-to-end task time noticeably
- Much stronger computer use: OSWorld V2.1 goes from 74.9 to 83.3; the model can read the screen and carry out a series of operations in the background, and works with DeepSeek Harness, Codex, Claude Code and OpenCode
- Better at building whole projects from scratch, writing kernels and designing infrastructure; DeepSeek also says this build was trained jointly on NVIDIA and Ascend 950DT GPUs

## Benchmarks

| Benchmark | 1214 | Predecessor (1017) | Best competitor |
|---|---|---|---|
| Terminal-Bench 4.1 | 61.1 | 39.2 | Kimi K3.1 Pro 68.2 |
| Terminal-Bench Science 0.1 | 46.5 | 11.3 | GPT 6.2 Sol 67.1 |
| SWE-sweep | 13.1 | 4.9 | GPT 6.2 Sol 11.6 |
| OSWorld V2.1 | 83.3* | 74.9* | Claude Opus 5.5 87.2* |
| THU-ResearchMath | 65.7 | 42.7 | GPT 6.2 Sol 86.2 |

:warning: All numbers are DeepSeek's own and have not been independently reproduced. Coding-agent scores use the Claude Code harness; OSWorld V2.1 scores marked * were run on the official offline subset (82 tasks, no internet), and unmarked scores are cited from each vendor's report. THU-ResearchMath is a private set of 65 research-level math problems from Tsinghua University.

## Versus the predecessor and competitors

Against the 1017 build, the biggest gains are on long-horizon work: Terminal-Bench Science 0.1 gains 35.2 points and THU-ResearchMath 23. Both were weak in 1017 and 1214 closes the most ground there.

Against competitors, it wins on SWE-sweep (13.1 vs 11.6 for GPT 6.2 Sol and 10.1 for Claude Opus 5.5). On Terminal-Bench 4.1, 61.1 beats Minimax M4 (56.6) but trails GPT 6.2 Sol (61.5), Claude Opus 5.5 (66.4) and Kimi K3.1 Pro (68.2). It loses clearly on research-level math: 65.7 against 86.2 for GPT 6.2 Sol and 81.3 for Claude Opus 5.5. DeepSeek itself says it still trails leading proprietary models overall.

Pricing is unchanged: $0.15/$0.60 off-peak and $0.30/$1.20 at peak. The old names `deepseek-v4-flash` and `deepseek-v4-flash-vision-exp` still work but are now served by 1214 and billed at the Flash price. Big score gains, no price increase.

## What it means for agent builders

The point of this release is time, not just score. DeepSeek's Pareto chart plots performance against wall-clock time, and parallel tool calls make the same output length finish faster.

- If you build coding agents: let the model issue several independent tool calls at once, and make sure your harness executes them in parallel and returns results together; otherwise you won't see the speedup
- If you build computer-use or desktop-automation agents: OSWorld V2.1 83.3 puts an open-weights model close to Claude Opus 5.5's 87.2, a cheap background option, but limit permissions and give clear instructions first
- If your task is research-level math or science reasoning: THU-ResearchMath and Terminal-Bench Science both trail GPT 6.2 Sol by a wide margin, so don't swap it in blindly
- Not suited to: using vendor-reported numbers as a purchasing basis; measure on your own task set first.

## Takeaway

I assumed a dated build update was a minor patch, but the official notes put end-to-end time among the main claims. When evaluating agent models, look at how long a task takes to finish, not just score and unit price.

## References

- [DeepSeek API Docs: Change Log (2026-12-14 DeepSeek-V4.1-Flash-1214 Update)](https://api-docs.deepseek.com/updates/)
- [DeepSeek API Docs: Models & Pricing (pricing, context, peak hours)](https://api-docs.deepseek.com/quick_start/pricing/)
- [Hugging Face: deepseek-ai/DeepSeek-V4.1-Flash-1214 (README, benchmark table, license)](https://huggingface.co/deepseek-ai/DeepSeek-V4.1-Flash-1214)
- [Our model card: DeepSeek-V4.1-Flash](/posts/daily/2026-09-12-model-deepseek-deepseek-v4-1-flash-en)

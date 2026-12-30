---
title: "Model Card | Qwen4-35B-A3B"
date: 2026-12-05
category: daily
type: digest
tags: [ai-agent, model-release, daily, qwen, model-family-qwen]
lang: en
description: "Alibaba's Qwen team ships Qwen4-35B-A3B, the first open-weight model of the Qwen4 generation — 35B parameters with only ~3B active, a 1M-token context window, Apache-2.0 licensed. DeepSWE jumps from the previous dense 27B model's 42.2 to 61.8, though GPQA actually drops below the previous generation"
tldr: "Qwen4-35B-A3B: 35B total parameters with roughly 3B active (plus a 20.5B N-gram embedding table and a 2B MTP head), a 1M-token native context window, Apache-2.0 open weights, and no official API pricing yet. Against the dense Qwen3.8-27B, DeepSWE v1.1 jumps from 42.2 to 61.8 and Terminal Bench 4.1 jumps from 5.6 to 21.2, but GPQA actually falls from 89.2 to 86.9."
series:
  name: "AI Model Tracker"
  order: 121
glossary:
  - term: "A3B"
    def: "Qwen's naming convention for MoE models: the total parameter count is followed by the activated parameter count, so 35B-A3B means roughly 3B of the 35B total parameters are activated per token"
---

> :globe: [中文版](/posts/daily/2026-12-05-model-qwen-qwen4-35b-a3b)

## Model Info

| Field | Value |
|---|---|
| Model ID | `Qwen/Qwen4-35B-A3B` (Hugging Face); called `qwen4-35b-a3b` on the QwenCloud API |
| Vendor | Alibaba (Qwen team) |
| Parameters | 35B total parameters, roughly 3B active per token (Hugging Face's own blog post cites roughly 3.8B active, including the MTP head); plus a 20.5B-parameter N-gram Embedding table and a 2B-parameter MTP head, for about 57B on disk |
| Context Window | 1,048,576 tokens (1M, native) |
| Input Pricing (USD/1M tokens) | Official QwenCloud API pricing not yet announced; third-party hosts (OpenRouter) list standard rates as low as $0.04 |
| Output Pricing (USD/1M tokens) | Not yet announced officially; third-party hosts list standard rates as low as $0.30 |
| Open Source | Yes (Apache-2.0) |
| Release Date | 2026-12-04 |
| Official Announcement | [Qwen's official X announcement](https://x.com/Alibaba_Qwen/status/2128672205282435077), [Hugging Face's official blog post](https://huggingface.co/blog/qwen4) |
| HuggingFace | [Qwen/Qwen4-35B-A3B](https://huggingface.co/Qwen/Qwen4-35B-A3B) |
| Family | Qwen 4.x (the first open-weight model of the Qwen4 generation, following the closed flagship Qwen4-Max released 2026-11-16 — same architecture, different degree of openness) |

## Capability Highlights

- Large gains in agentic coding and terminal operation: Terminal Bench 4.1 jumps from 5.6, the previous dense Qwen3.8-27B's score, to 21.2 (nearly 4x); DeepSWE v1.1 jumps from 42.2 to 61.8
- A 20.5B-parameter N-gram embedding table replaces some computation with lookups: llama.cpp keeps this table on disk by default (lazy mode), so the 4-bit quantized build needs only about 21.9GB of memory to run — far less than the footprint a 57B-parameter file would suggest
- A 2B-parameter MTP (Multi-Token Prediction) head drafts several tokens at once for the main model to verify: Hugging Face's own test on an Apple M5, using llama.cpp's 4-bit build with 3 draft tokens, measured roughly a 22% speedup
- Under vLLM, a single request can reach about 330 tokens/second, and the server sustains roughly 2,660 output tokens/second across 64 concurrent requests

## Benchmark Results

| Benchmark | Qwen4-35B-A3B | Previous Gen (dense Qwen3.8-27B) | Competitor |
|---|---|---|---|
| DeepSWE v1.1 | 61.8 | 42.2 | Inkling 2 Mini: 48.2 |
| Terminal Bench 4.1 | 21.2 | 5.6 | Inkling 2 Mini: 5.6 |
| APEX Agents v1.1 | 59.0 | 47.5 | Inkling 2 Mini: 50.9 |
| GPQA | 86.9 | 89.2 (Qwen3.8-27B wins) | Inkling 2 Mini: 86.9 (tie) |
| FrontierCode | 16.1 | — | Qwen3.8-Flash-Next (125B): 27.1 |

All scores are the ones Alibaba cites in its own announcement: DeepSWE, Terminal Bench 4.1 and FrontierCode are credited to Artificial Analysis, APEX Agents to the Mercor leaderboard, and GPQA is Alibaba's own measurement. No independent outlet has reproduced the full 12-test chart yet.

## Comparison with Previous Generation / Competitors

Against the dense Qwen3.8-27B, Alibaba's own 12-test chart shows 10 wins, 1 tie (Chartography), and 1 loss (GPQA, 86.9 vs 89.2). The biggest gains are in agentic coding: DeepSWE v1.1 is up 19.6 points and Terminal Bench 4.1 is up 15.6 points, which suggests the model got noticeably better at sustained, multi-turn terminal operation and bug-fixing — while pure knowledge recall (GPQA) actually regressed, hinting that this training run leaned harder into agentic tasks.

Against the same-architecture but 3.5x-larger Qwen3.8-Flash-Next (125B), the 12-test chart is an even 6-6 split: Qwen4-35B-A3B wins on DeepSWE, NL2Repo (whole-repository generation), AutomationBench, HealthBench Professional, Chartography, and VideoIndex, and loses on Terminal Bench, FrontierCode (16.1 vs 27.1), and all three "professional work" benchmarks (Work360, APEX Agents, AA-Briefcase). Alibaba's claim that it "matches Qwen3.8-Flash-Next at about one-third the size" holds up on this chart — it's a draw, not a win.

On pricing, Alibaba hasn't announced official QwenCloud API rates yet, but open weights let third parties (AkashML, Alibaba Cloud Int., Prime Intellect, and others on OpenRouter) list it the same day, with standard rates as low as $0.04 input / $0.30 output per million tokens — far below the $1.50/$4.50 of the flagship Qwen4-Max. This also closes a gap: Qwen3.5 and Qwen3.6 both had a 35B-A3B size, but Qwen3.8 skipped straight to the 125B Flash-Next. Qwen4 brings this "runs at home" mid-size tier back.

## Implications for Agent Development

If you're building agents for long-document analysis or enterprise knowledge-base Q&A: the native 1M-token context window plus Apache-2.0 self-hosting means you no longer have to send an entire contract or knowledge base through a cloud API — the 35B-A3B size (about 22GB of memory once 4-bit quantized) can run on your own hardware.

If you're building a coding agent or one that operates a terminal: the jump on Terminal Bench 4.1 (5.6 → 21.2) is the biggest gain here, and it's worth evaluating as a replacement for whatever model you're currently using for multi-turn shell operations and bug-fixing.

Not a fit: tasks that need top-tier academic knowledge recall (GPQA actually trails the company's own previous-generation dense 27B model); also not a fit if you need to match a true flagship on "professional work" benchmarks (Work360, APEX Agents, and AA-Briefcase all lose to the 125B Flash-Next) — those scenarios still call for Qwen4-Max or another flagship model.

## Today's Takeaway

Qwen3.5 and Qwen3.6 both shipped a 35B-A3B size, but Qwen3.8 skipped it and went straight to the 125B Flash-Next — it looked for a while like the mid-size, self-hostable tier had been abandoned. Qwen4-35B-A3B brings it back, and it does so using the exact same architecture as the closed flagship Qwen4-Max (QSA, Gated DeltaNet, and N-gram Embedding) — only the degree of openness and the parameter count differ. That breaks the assumption that a flagship and its open counterpart have to take different technical paths; openness now looks more like a business decision than a ceiling on technical capability.

## References

- [Qwen's official X announcement](https://x.com/Alibaba_Qwen/status/2128672205282435077)
- [Hugging Face model card: Qwen/Qwen4-35B-A3B](https://huggingface.co/Qwen/Qwen4-35B-A3B)
- [Hugging Face's official blog post: Welcome Qwen 4](https://huggingface.co/blog/qwen4)
- [Qwen4-35B-A3B Is Out — a full walk-through of all 12 benchmarks](https://gnana70.medium.com/qwen4-35b-a3b-is-out-35b-is-back-with-a-20b-n-gram-table-and-a-1m-token-context-3fd12cbd4766)
- [MLQ.ai: Alibaba releases open Qwen4-35B-A3B model that can run on a 24 GB Mac](https://mlq.ai/news/alibaba-releases-open-qwen4-35b-a3b-model-that-can-run-on-a-24-gb-mac)
- [OpenRouter: Qwen4 35B A3B API Pricing & Providers](https://openrouter.ai/qwen/qwen4-35b-a3b)

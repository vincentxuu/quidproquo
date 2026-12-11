---
title: "Model Card | ZAYA1.5-8B-Diffusion"
date: 2026-12-12
category: daily
type: digest
tags: [ai-agent, model-release, daily, zyphra, model-family-zaya]
lang: en
description: "Zyphra open-sources ZAYA1.5-8B-Diffusion, an 8.8B-parameter (1.3B active) self-speculative diffusion LLM that scores 61.1% on SWE-bench Verified and decodes up to 2.1x faster for a single request with an unchanged output distribution."
tldr: "ZAYA1.5-8B-Diffusion: 8.8B total / 1.3B active MoE, 131,072-token context, Apache 2.0. SWE-bench Verified 61.1%, 49.5% average over 16 evals (level with the 32B Nemotron 3.5 Lightning). About 1,200 tokens/s per request on one B200, up to 2.1x its own autoregressive mode, falling to 1.4x at 128 concurrent requests. The speedup needs the vLLM zaya images; Transformers decodes autoregressively only. Scores are Zyphra's own."
series:
  name: "AI Model Tracker"
  order: 129
glossary:
  - term: "ZAYA"
    def: "Zyphra's open MoE language model family. ZAYA1.5 builds on ZAYA1-8B with diffusion draft heads and agent-oriented post-training."
  - term: "Self-speculative decoding"
    def: "One set of weights both drafts several tokens and verifies them, with no separate draft model. The output distribution matches ordinary autoregressive decoding."
---

> :globe: [中文版](/posts/daily/2026-12-12-model-zyphra-zaya1-5-8b-diffusion)

## Model Info

| Item | Value |
|---|---|
| Model ID | `Zyphra/ZAYA1.5-8B-Diffusion` |
| Vendor | Zyphra |
| Parameters | 8.8B total, 1.3B active (including embeddings; 0.75B without). Diffusion draft heads add 0.67B, so the checkpoint holds 9.5B |
| Context window | 131,072 tokens |
| Input price (USD/1M tokens) | No official API pricing (self-host) |
| Output price (USD/1M tokens) | No official API pricing (self-host) |
| Open source | Yes (Apache 2.0) |
| Release date | 2026-12-10 |
| Announcement | [Zyphra Blog](https://www.zyphra.com/our-work/zaya1.5-8b-diffusion) |
| HuggingFace | [Zyphra/ZAYA1.5-8B-Diffusion](https://huggingface.co/Zyphra/ZAYA1.5-8B-Diffusion) |
| Family | ZAYA (base checkpoint: ZAYA1-8B) |

## Highlights

- SWE-bench Verified 61.1% (Hermes harness), above the 32B Nemotron 3.5 Lightning (54.9%) and the 4.2B Qwen3.5-4B (51.1%). Its 49.5% average over 16 evals matches Nemotron 3.5 Lightning at under a third of the total size.
- Self-speculative diffusion decoding: each forward pass verifies 7 drafted tokens and drafts the next 7, committing 3.2 tokens per pass on average. It needs no separate draft model and keeps the autoregressive output distribution at any temperature.
- On one NVIDIA B200: about 1,215 tokens/s for a single request and over 25,000 across 128 concurrent requests, 2.1x (single) to 1.4x (128 concurrent) faster than the same weights decoding autoregressively.
- Apache 2.0. Zyphra says all training data is open-source data, data filtered and augmented in house, or synthetic data it generated itself, with no tasks from data vendors.

## Benchmarks

| Benchmark | ZAYA1.5-8B-Diffusion | Similar-size small model | Best larger competitor |
|---|---|---|---|
| SWE-bench Verified | 61.1% | Qwen3.5-4B: 51.1% | Laguna XS 2.1 (33B): 60.2% |
| Terminal-Bench 2.1 | 27.7% | Ling-3.0-Tiny: 27.7% | Laguna XS 2.1: 29.0% |
| HMMT Feb 2026 | 77.5% | Qwen3.5-4B: 65.7% | Nemotron 3.5 Lightning: 75.3% |
| LiveCodeBench v6 (100-prompt subset) | 77.3% | Ling-3.0-Tiny: 60.8% | Nemotron 3.5 Lightning: 78.2% |
| AA-LCR (long-context reasoning) | 57.7% | Qwen3.5-4B: 64.0% | Nemotron 3.5 Lightning: 59.8% |

:warning: Zyphra reran every model in its own harness under the same conditions, with thinking on for ZAYA. There is no independent reproduction yet and the technical report is still to come. The last row is its weakest result: even the smaller Qwen3.5-4B beats it.

## Versus the Predecessor and Competitors

Against the base ZAYA1-8B, the architecture and pretrained checkpoint are unchanged; what differs is the training afterward. Continued pretraining follows the TiDAR recipe (next-token prediction plus cross-entropy on fully masked blocks), then agentic midtraining, then reinforcement learning in autoregressive mode on multi-hour SWE and terminal sessions, enterprise agent work and STEM reasoning. The card gives no matching benchmarks for ZAYA1-8B, so the size of the improvement cannot be quantified.

Against competitors it wins on size: with 1.3B active parameters it matches the average of 24B to 33B models that activate 2.5B to 3.6B (49.5 vs Nemotron 3.5 Lightning's 49.5, and above LFM2.5-24B-A2B's 40.9). It loses on long-context reasoning, and some tests still show a wide gap (SWE-bench Pro v2: 58.3% vs 77.4% for Laguna XS 2.1). There is no API price, so cost depends on your own GPUs.

## What It Means for Agent Development

The story on this card is decoding speed more than scores. Agent sessions repeat identifiers, arguments and tool output, and Zyphra says the model commits about 5 to 7 tokens per pass on repeated text against about 2.6 on new text. The more a workload looks like an agent session, the bigger the gain.

- If you self-host a latency-sensitive coding agent: a 2.1x single-request speedup cuts per-turn wait directly. Measure the real token commit rate on your own traces.
- If you serve high concurrency: the speedup drops to 1.4x at 128 concurrent requests. Work out the GPU cost before deciding.
- If you only use Hugging Face Transformers: it loads the model but skips the draft heads and decodes autoregressively, with no speedup. You need the vLLM `zaya` images and `--speculative-config`, currently supported on NVIDIA Blackwell, H200, DGX Spark and AMD MI355X.
- Poor fit: multimodal work (text only) and long-document reasoning (weak on AA-LCR). In multi-turn tool use, send each assistant message's `reasoning_content` back unchanged.

## Takeaway

I used to treat diffusion language models as an alternative route to replace autoregression. ZAYA1.5 uses diffusion as an accelerator for an autoregressive model: the same weights draft, the same forward pass verifies, and the output distribution stays the same. The gain lives in the decoding layer, so adopting it depends on your inference stack, not on model quality.

## References

- [Zyphra: ZAYA1.5-8B-Diffusion (official announcement)](https://www.zyphra.com/our-work/zaya1.5-8b-diffusion)
- [Hugging Face: Zyphra/ZAYA1.5-8B-Diffusion (model card, evals, throughput, limitations)](https://huggingface.co/Zyphra/ZAYA1.5-8B-Diffusion)
- [MarkTechPost: Zyphra Releases ZAYA1.5-8B-Diffusion](https://www.marktechpost.com/2026/12/11/zyphra-zaya1-5-8b-diffusion-release/)
- [MLQ.ai: Zyphra releases ZAYA1.5-8B-Diffusion with 61.1% on SWE-bench (release date December 10)](https://mlq.ai/news/zyphra-releases-zaya15-8b-diffusion-with-611-swe-bench-and-21x-speed/)

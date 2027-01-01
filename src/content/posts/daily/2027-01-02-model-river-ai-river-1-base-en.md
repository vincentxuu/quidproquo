---
title: "Model Card | River-1-Base"
date: 2027-01-02
category: daily
type: digest
tags: [ai-agent, model-release, daily, river-ai, model-family-river]
lang: en
description: "River AI releases River-1-Base, an open-weight base model with 2.66T total parameters, only 52.8B active per token and a native 1M context. Self-reported SWE-bench Verified Func is 59.91%, ahead of DeepSeek-V4-Pro-Base (44.40%), which saw 33T training tokens."
tldr: "River-1-Base is River AI's open-weight base model (not a chat model), released Dec 31: 2.66T total parameters, 52.8B active (50.4x sparsity), native 1,048,576-token context, trained on 15.42T tokens. The River Open Model License allows commercial use, but derivatives must carry River in their name. In vendor-run tests it beats DeepSeek-V4-Pro-Base on SWE-bench Verified Func, MATH and GPQA Diamond, but trails on factual recall (SimpleQA, TriviaQA). No public inference pricing yet."
series:
  name: "AI Model Tracker"
  order: 155
glossary:
  - term: "River"
    def: "River AI's open-weight model family; River-1-Base is its second-generation pretrained base model"
  - term: "Engram"
    def: "A sparse conditional-memory component that looks up hashed n-grams; the tables can live in host memory instead of GPU memory"
---

> :globe: [中文版](/posts/daily/2027-01-02-model-river-ai-river-1-base)

## Model Info

| Item | Value |
|---|---|
| Model ID | `riverai-org/River-1-Base` (Hugging Face repo; no API model ID on the official page) |
| Vendor | River AI Inc. |
| Parameters | 2.66T total, 52.8B active per token (non-embedding matmul parameters, 50.4x sparsity); about 235B of the total is Engram memory tables |
| Context Window | 1,048,576 tokens (native 1M) |
| Input price (USD/1M tokens) | Not published (the pricing page loads prices with JavaScript; none were visible when fetched) |
| Output price (USD/1M tokens) | Not published (same) |
| Open source | Yes (River Open Model License: commercial use, fine-tuning, distillation and redistribution allowed; derivatives must include "River" in the name) |
| Release date | 2026-12-31 |
| Announcement | [River AI Blog: Introducing River-1-Base](https://river.ai/river-1-base) |
| HuggingFace | [riverai-org/River-1-Base](https://huggingface.co/riverai-org/River-1-Base) |
| Family | River 1.x |

This is a pretrained base checkpoint, not an instruction-tuned or chat model. The README says to use raw document or code-completion prompts with an explicit BOS token (ID 128000).

## Highlights

- All 62 layers use a latent MoE block: 1,536 routed experts per layer with 16 chosen per token, plus 2 shared experts. The vendor says 50.4x sparsity is the highest among public autoregressive base models.
- Attention mixes local and global layers 3:1: 46 sliding-window layers (window 2,048) and 16 global MLA layers, so the 1M-token KV cache is carried only by the 16 global layers.
- Trained on 15.42T tokens (an estimated 4.88 x 10^24 FLOPs). The vendor says a team of 4 did it in about 60 days on 2,304 GB300 GPUs at 57.3% MFU.
- In base-to-base tests, SWE-bench Verified Func (execution version) reaches 59.91%, 15.52 points above DeepSeek-V4-Pro-Base, which saw 33T tokens.

## Benchmarks

| Benchmark | River-1-Base | River-0-Base (previous) | Competitor: DeepSeek-V4-Pro-Base |
|---|---|---|---|
| SWE-bench Verified Func (execution, n=232) | 59.91% | 43.97% | 44.40% |
| MATH 4-shot | 82.18% | 75.58% | 71.24% |
| GPQA Diamond Base (n=198) | 57.07% | 48.48% | 51.52% |
| MMLU-Pro 5-shot | 74.34% | 73.19% | 71.98% |
| LongBench-v2 256K (all, n=503) | 50.50% | not tested | 47.71% |

All numbers are River AI's own, using greedy decoding and one shared harness; nobody has reproduced them independently yet. The only comparison points are DeepSeek-V4-Pro-Base and River's previous model, with no other open-weight base models such as Kimi or Qwen alongside. The vendor admits it trails DeepSeek-V4-Pro-Base on closed-book factual recall (SimpleQA, TriviaQA), and those scores are not in the table.

## Versus the Previous Generation and Competitors

Against River-0-Base (23.35B active, 6.50T tokens), the biggest jump is software engineering: SWE-bench Verified Func goes from 43.97% to 59.91% (+15.94 pp), and MATH from 75.58% to 82.18% (+6.60 pp). MMLU-Pro gains only 1.15 pp, which suggests the training budget leaned toward code, math and long documents rather than broad knowledge.

Against DeepSeek-V4-Pro-Base, River-1-Base used under half the tokens (15.42T vs 33T) and still leads on the listed code, math and long-context items. The widest gap is on LongBench-v2 documents beyond 256K (58.33% vs 45.83%, +12.50 pp). It loses on factual Q&A and non-English web knowledge, and the vendor says so in its limitations section. A second caveat is dormant capacity: 25.5% of SwiGLU units in the first 20 layers are still inactive, which the authors leave to post-training and the next run.

There is nothing to compare on price. This is a weights release; the River API is mainly for SFT, reinforcement learning and distillation on top of open weights, billed per token, but the pricing page showed no numbers when fetched.

## What It Means for Agent Development

The clearest signal is that base-model coding ability is still rising fast. Nearly 60% on SWE-bench Verified Func comes from a base model with no instruction tuning or RL, so a post-trained agent built on it could start from a higher floor than current open-weight bases.

- If you build coding agents and plan to post-train yourself: River-1-Base is worth evaluating as a starting point. The license allows commercial use and distillation, as long as derivatives carry "River" in the name.
- If your agent needs very long context (whole repos, long documents): native 1M context and the 256K+ document results are the selling point, but test on your own data first.
- Poor fit: chat or tool calling out of the box (it has no chat format), and small teams hoping to self-host. The vendor's NVFP4/MXFP8 packing still needs about 1.71 TiB of GPU memory (EP16), plus about 437 GiB of Engram tables in host memory. Agents that lean on factual Q&A should also wait, since the vendor names that as a weak spot.

## Takeaway

I used to equate "few active parameters" with "easy to deploy". River-1-Base activates only 52.8B parameters, but it has 2.66T in total and a checkpoint of about 5.32 TB in BF16, so even loading it takes a cluster of 16 or more GPUs. Sparsity saves compute per token, not memory. With models like this, check total weight size first and active parameters second.

## References

- [Introducing River-1-Base (River AI announcement): architecture, training, benchmarks, license and limitations](https://river.ai/river-1-base)
- [riverai-org/River-1-Base (Hugging Face): specs, checkpoint format, serving requirements, license](https://huggingface.co/riverai-org/River-1-Base)
- [River AI Pricing: inference and training price page (prices load via JavaScript)](https://river.ai/pricing)

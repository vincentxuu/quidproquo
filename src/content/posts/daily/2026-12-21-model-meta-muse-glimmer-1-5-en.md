---
title: "Model Card: Muse Glimmer 1.5"
date: 2026-12-21
category: daily
type: digest
tags: [ai-agent, model-release, daily, meta, model-family-muse]
lang: en
description: "Meta's open-weight 30B local agent model Glimmer 1.5: Apache 2.0, 1M+ context, DeepSWE 74.1, Terminal-Bench 4.1 at 34.9, and 32GB of memory holds a 1M context at 4-bit"
tldr: "Muse Glimmer 1.5, released 2026-12-18: 29.6B dense parameters (including the vision encoder), 1M+ context, Apache 2.0, no official API price. Meta's own results: DeepSWE v1.1 at 74.1 (Qwen4-35B-A3B 63.0), Terminal-Bench 4.1 at 34.9 (Qwen4-35B-A3B 21.2), Artificial Analysis index 34, with about one third of Qwen4-35B-A3B's output tokens per task."
series:
  name: "AI Model Tracker"
  order: 144
glossary:
  - term: "DFlash-2"
    def: "Speculative-decoding drafter (about 2.8B parameters) shipped with Muse Glimmer 1.5 to speed up local generation"
---

> :globe: [中文版](/posts/daily/2026-12-21-model-meta-muse-glimmer-1-5)

## Model Info

| Item | Value |
|---|---|
| Model ID | `meta-models/Muse-Glimmer-1.5-30B` (INT4 and NVFP4 variants also exist; `muse-inference pull glimmer_1_5`) |
| Vendor | Meta (Meta Superintelligence Labs) |
| Parameters | About 29.6B (dense, including a ~1.8B vision encoder) |
| Context Window | 1M+ tokens |
| Input price (USD/1M tokens) | No official API price (open weights, self-hosted; I found no third-party hosted price) |
| Output price (USD/1M tokens) | No official API price (same) |
| Open source | Yes (Apache 2.0) |
| Release date | 2026-12-18 |
| Announcement | [Meta Research: Muse Glimmer 1.5](https://research.meta.ai/blog/muse-glimmer-1-5) |
| HuggingFace | [meta-models/Muse-Glimmer-1.5-30B](https://huggingface.co/meta-models/Muse-Glimmer-1.5-30B) |
| Family | Muse Glimmer (same architecture as Glimmer 1.0, released in August) |

The architecture carries over from Glimmer 1.0: a 52-layer dense Transformer alternating local (2048 sliding window) and global attention at 3:1, with a 16:1 GQA ratio. Inputs are text, image and video; output is text only, with no audio support. Knowledge cutoff is 2026-02-28. Reasoning effort is selectable (low, medium, high, xhigh), defaulting to xhigh.

## Highlights

- **Big jump in agent and coding ability**: DeepSWE v1.1 reaches 74.1 versus 4.4 for Glimmer 1.0; Terminal-Bench 4.1 reaches 34.9 versus 0.5.
- **Fewer tokens**: Artificial Analysis index 34 at about 66.2K output tokens per task; Qwen4-35B-A3B in the same table scores 25 at about 205.1K.
- **1M context on local hardware**: with a 4-bit KV cache, weights plus a 1M KV cache take about 22 GiB, and Meta says 32GB of RAM fits a 1M context.
- **Small quantization loss**: INT4 loses 2.0% and NVFP4 1.3% on average across 16 benchmarks, and DFlash-2 speculative drafters ship alongside.

## Benchmarks

| Benchmark | Glimmer 1.5 (xhigh) | Glimmer 1.0 (high) | Strongest comparison (same table) |
|---|---|---|---|
| DeepSWE v1.1 | 74.1 | 4.4 | Qwen4-35B-A3B 63.0 |
| Terminal-Bench 4.1 | 34.9 | 0.5 | Qwen4-35B-A3B 21.2 |
| AutomationBench | 65.0 | 6.8 | Qwen4-35B-A3B 57.9 |
| OSWorld v2.1 | 32.1 | 1.9 | Qwen 3.8-27B 22.4 |
| Screenspot Pro (original) | 72.6 | 60.4 | Inkling 2 Mini 76.5 |
| AA-Omniscience v1.1 | -5.9 | -32.0 | Qwen4-35B-A3B 2.0 |

All numbers are published by Meta. Items marked AA come from the Artificial Analysis suite, with methodology in Meta's evaluation report; I saw no independent replication.

## Versus the Previous Generation and Competitors

Against Glimmer 1.0, the largest gains are in agent and terminal tasks. The predecessor scored near zero on DeepSWE and Terminal-Bench 4.1, while 1.5 beats every rival in the table. Model size did not change; post-training and context training did.

Against same-class rivals, it wins on coding and agent tasks and loses in two places: Screenspot Pro goes to Inkling 2 Mini, and knowledge-heavy AA-Omniscience is -5.9 versus 2.0 for Qwen4-35B-A3B. TheNextWeb also notes it struggles with knowledge questions. It is a working model, not an encyclopedia.

On pricing, there is no API price, and Apache 2.0 means no extra licensing cost for commercial use. The cost moves to hardware: 24GB GPUs run 512K context, while a 32GB Mac or an RTX 5090 fits 1M.

## What It Means for Agent Builders

The direct effect is a higher ceiling for local agents. Meta's numbers show a dense 30B beating a 35B-A3B MoE on DeepSWE, so single-GPU models can now carry part of a coding-agent workload.

- If you build offline or data-residency-bound coding agents: this is the first option to try. Apache 2.0 plus llama.cpp, vLLM and SGLang support means swapping the runtime does not change licensing.
- If you build computer-use or GUI agents: OSWorld v2.1 at 32.1 is the best in the table but low in absolute terms, so use it as an assistant, not unattended.
- If you need knowledge-heavy QA or a RAG generator: AA-Omniscience is negative, so pair it with retrieval instead of relying on its memory.

Poor fits: audio in or out (unsupported), and low-latency high-concurrency cloud serving (dense 30B costs more compute per token than an A3B MoE). The HF page also says upstream engines do not support it natively yet, so use the GETTING_STARTED guide or muse-inference for now.

## Takeaway

I assumed local models needed MoE to run agent tasks on consumer GPUs. Glimmer 1.5 is a dense 30B that beats MoE rivals on agent benchmarks while using about two thirds fewer tokens per task, which makes token efficiency as important a metric as the score itself.

## References

- [Meta Research: Muse Glimmer 1.5 announcement (2026-12-18)](https://research.meta.ai/blog/muse-glimmer-1-5)
- [Hugging Face: Muse-Glimmer-1.5-30B model card (architecture, benchmarks, license)](https://huggingface.co/meta-models/Muse-Glimmer-1.5-30B)
- [Hugging Face: Muse Glimmer 1.5 collection (quantized variants and DFlash-2 drafters)](https://huggingface.co/collections/meta-models/muse-glimmer-15)
- [Meta: muse-inference (GitHub, local inference engine)](https://github.com/meta-models/muse-inference)
- [TheNextWeb: Meta releases Muse Glimmer 1.5](https://thenextweb.com/news/meta-muse-glimmer-1-5-open-weight-coding-model-single-gpu)

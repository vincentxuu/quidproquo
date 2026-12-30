---
title: "Model Card: NVIDIA Nemotron-Labs Dory 2.0 4B"
date: 2026-12-24
category: daily
type: digest
tags: [ai-agent, model-release, daily, nvidia, model-family-nemotron]
lang: en
description: "NVIDIA's 4B looped model Dory 2.0 lets one set of weights run 1 to 4 loops at inference: 94.6 on AIME25 and 65.5 on SWE-bench Verified at four loops, plus a new depth-distillation step that strengthens the one-loop setting"
tldr: "Dory 2.0 4B, released 2026-12-22: 4B parameters, 256K context, OpenMDW-1.1 license, BF16, NVFP4 and GGUF weights. One checkpoint runs 1 to 4 loops chosen per request; NVIDIA's own results go from 74.8 to 94.6 on AIME25 and from 47.1 to 65.5 on SWE-bench Verified, with two loops as the recommended default. No official API price, and vLLM support is still in PR review."
series:
  name: "AI Model Tracker"
  order: 148
glossary:
  - term: "Looped Language Model"
    def: "A model that reapplies the same shared layers to add compute per token without adding parameters; the loop count can be changed at inference time"
  - term: "Depth Distillation"
    def: "The same model at a higher loop count teaches itself at a lower loop count, narrowing the accuracy gap between loop settings"
---

> :globe: [中文版](/posts/daily/2026-12-24-model-nvidia-nemotron-labs-dory-2-0-4b)

## Model Info

| Item | Value |
|---|---|
| Model ID | `nvidia/NVIDIA-Nemotron-Labs-Dory2.0-4B-BF16` (also `-NVFP4` and `-GGUF` variants) |
| Vendor | NVIDIA (Nemotron Labs) |
| Parameters | 4B (dense; 52 layers split into a 14-layer input block, a 24-layer shared recurrent block and a 14-layer output block) |
| Context window | Up to 256K tokens (the length stated on the model card) |
| Input price (USD/1M tokens) | No official API price (open weights, self-hosted; I found no third-party hosted price) |
| Output price (USD/1M tokens) | No official API price (same) |
| Open source | Yes (OpenMDW License 1.1) |
| Release date | 2026-12-22 |
| Official announcement | [NVIDIA Nemotron: Dory2.0 4B blog](https://research.nvidia.com/labs/nemotron/dory2.0/) |
| HuggingFace | [nvidia/NVIDIA-Nemotron-Labs-Dory2.0-4B-BF16](https://huggingface.co/nvidia/NVIDIA-Nemotron-Labs-Dory2.0-4B-BF16) |
| Family | Nemotron (Dory line from Nemotron Labs; predecessor is Dory 1.0) |

English only. Each extra loop sends a token through 24 more layers without adding parameters: effective depth is 28 + 24k layers (k is the loop count), so 52 layers at one loop and 124 at four.

## Highlights

- **Compute you choose at inference time**: one checkpoint, 1 to 4 loops per request. AIME25 goes from 74.8 (one loop) to 94.6 (four), SWE-bench Verified from 47.1 to 65.5
- **Looping shortens the output**: compared with one loop, two, three and four loops generate on average 34%, 42% and 44% fewer output tokens, about half on math and agentic tasks. NVIDIA estimates that at two loops the cost per solved task is lower than at one loop on 10 of 13 benchmarks
- **Depth distillation**: after RL, the model at a higher loop count teaches itself at a lower one. On the 13-benchmark average, the one-loop setting rises from 38.5 to 43.3 and the gap between one and four loops shrinks from 19.6 to 15.3 points
- **Memory and speed**: last-loop KV caching keeps attention KV memory at the one-loop size (the default per-loop cache is 2.5x at four loops) at a cost of about 1.4 points on average at four loops. Self-speculative decoding drafts at one loop and verifies at four with the same checkpoint: 1.73x to 1.78x decode throughput at batch size 1, falling to 1.29x to 1.45x at batch size 64

## Benchmarks

| Benchmark | Dory 2.0 (K=1/2/4) | Predecessor Dory 1.0 | Best rival in the same table |
|---|---|---|---|
| AIME25 | 74.8/91.4/94.6 | Not listed | Qwen3.6 35B-A3B 92.0 |
| SWE-bench Verified | 47.1/61.5/65.5 | 50.3/59.5/61.8 (K=1/2/4, from the earlier card) | Qwen3.6 35B-A3B 69.9 |
| Terminal-Bench 2.1 | 14.5/25.8/30.1 | Not listed | Qwen3.6 35B-A3B 43.4 |
| τ³-Banking | 10.7/18.4/19.7 (20.0 at K=3) | Not listed | Gemma4 26B-A4B 13.7 |
| GPQA | 65.7/72.5/75.6 | Not listed | Qwen3.6 35B-A3B 85.4 |
| AA-LCR (long context) | 57.0/69.2/73.0 | Not listed | Qwen3.6 35B-A3B 68.5 |

All numbers are NVIDIA's own, with every model run under one harness (NeMo Gym / NeMo Evaluator SDK), a single run per setting. The model card has no Dory 1.0 column; the only "predecessor" figures above are SWE-bench numbers I took from our earlier Dory 1.0 card, and the evaluation setup may differ, so 50.3 versus 47.1 at K=1 should not be read as a regression. Comparison models are Qwen3.5 4B/9B, Gemma4 12B/26B-A4B and Qwen3.6 35B-A3B.

## Versus the Predecessor and Rivals

Against Dory 1.0 the changes fall in four places: a hybrid of Gated DeltaProduct (GDP) layers and attention (1.0 used sliding-window plus full attention), a learned per-token step size for how far to move the hidden state toward each loop's result (adaptive-delta), loop conditioning that tells each layer where it sits in the loop budget, and depth distillation. Training used 7T pretraining tokens, 50B more tokens to reach 256K context, then SFT and 200 steps of RLVR.

Against rivals, the wins are on math and long context: at four loops AIME25 94.6, AIME26 93.4, IMO-AnswerBench 82.8 and AA-LCR 73.0 all beat the 35B-total-parameter Qwen3.6 35B-A3B in the same table. The losses are just as clear: GPQA (75.6 vs 85.4), HLE (15.8 vs 19.2), Terminal-Bench 2.1 (30.1 vs 43.4) and SWE-bench Verified (65.5 vs 69.9). The 13-benchmark average is the highest in the table at four loops (58.6), but only 43.3 at one loop, so the advantage has to be paid for with loop compute.

There is no API price, so the cost is your own GPUs. The loop count turns cost into a dial: compute per token rises with loops, but outputs get shorter, so total cost does not necessarily rise. NVIDIA's estimate is that two loops are cheaper per solved task on 10 of 13 benchmarks and four loops on only 6, which is why the official advice is to start at two.

## What It Means for Agent Builders

The interesting part is one model with a different depth per request. Routing between a small fast model and a large accurate one normally means two deployments; here simple requests can use one loop and hard ones four, with one set of weights to load.

- If you run self-hosted agents with tight GPU memory: 4B plus last-loop KV caching keeps KV memory at the one-loop size. Start with two loops on your own tasks, then decide whether four is worth it
- If your workload is math, reasoning or long-document QA: the four-loop scores are the highest in the table, so compare cost and latency against whatever 9B to 35B model you use now
- If you build terminal or coding agents: Terminal-Bench 2.1 is 30.1 against 43.4 for Qwen3.6 35B-A3B; this model is not tuned for it, though the official guidance suggests considering four loops for agentic tasks
- Not a fit: multilingual use (English only), teams that need a hosted API, and anyone shipping right now, because Dory2.0 support in vLLM is still under PR review (install from a specific branch) and llama.cpp needs a specific branch build

## Takeaway

I used to equate "more inference compute" with a longer chain of thought. This card does something different: the model runs its shared layers more times inside each token, and the output gets shorter, so cost does not necessarily go up. Distilling a model into its own shallower self also suggests that a stable low-latency version and a high-accuracy version need not be two models. All of it is NVIDIA's own single-run measurement with no third-party replication, so treat the numbers as vendor claims for now.

## References

- [NVIDIA Nemotron: Dory2.0 4B blog (official announcement, 2026-12-22)](https://research.nvidia.com/labs/nemotron/dory2.0/)
- [Hugging Face: NVIDIA-Nemotron-Labs-Dory2.0-4B-BF16 model card (architecture, benchmarks, license, vLLM and llama.cpp setup)](https://huggingface.co/nvidia/NVIDIA-Nemotron-Labs-Dory2.0-4B-BF16)
- [arXiv: One Model to Loop Them All: Elastic Latent Recurrence for Language Models](https://arxiv.org/abs/2610.12582)
- [Hugging Face: NVIDIA-Nemotron-Labs-Dory2.0-4B-GGUF](https://huggingface.co/nvidia/NVIDIA-Nemotron-Labs-Dory2.0-4B-GGUF)
- [OpenMDW License Agreement 1.1](https://openmdw.ai/license/1-1/)
- [This site: Model Card NVIDIA Nemotron Labs Dory 1.0](/posts/daily/2026-10-19-model-nvidia-nemotron-dory-1-0-en)

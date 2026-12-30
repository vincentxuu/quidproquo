---
title: "Model Card | GLM-5.4"
date: 2026-12-26
category: daily
type: digest
tags: [ai-agent, model-release, daily, zhipu, model-family-glm]
lang: en
description: "Z.ai puts GLM-5.4 weights on Hugging Face: its first Loop Transformer flagship runs the same 28 layers twice, about 754B parameters, 1M context, API price unchanged from GLM-5.3"
tldr: "GLM-5.4 (zai-org/GLM-5.4) weights reached Hugging Face on 2026-12-23: about 754B parameters, 1M context, 128K max output, API $1.40 input / $4.40 output per 1M tokens, same as GLM-5.3. Z.ai says looping the same 28 layers twice gives intelligence comparable to 2T-3T parameter models. No official score table; third-party Artificial Analysis index is 42 vs 32 for GLM-5.3."
series:
  name: "AI Model Tracker"
  order: 150
glossary:
  - term: "Loop Transformer"
    def: "An architecture that runs a block of weight-shared layers for several passes, refining hidden states each time, so depth grows without adding parameters"
  - term: "GLM"
    def: "Z.ai (Zhipu) general language model family; the GLM-5 series targets agents and coding"
---

> :globe: [中文版](/posts/daily/2026-12-26-model-zhipu-glm-5-4)

## Model Info

| Item | Value |
|---|---|
| Model ID | `glm-5.4` (Z.ai API); `zai-org/GLM-5.4` (Hugging Face, mxfp8 weights) |
| Vendor | Z.ai (Zhipu) |
| Parameters | About 754B (Hugging Face safetensors total 753,985,860,610; active parameters not disclosed) |
| Context window | 1M tokens; 128K max output tokens |
| Input price (USD/1M tokens) | $1.40 (cached input $0.26) |
| Output price (USD/1M tokens) | $4.40 |
| Open source | Yes (license field on Hugging Face says "other", a custom license; terms not read for this card) |
| Release date | Official blog dated 2026-11-23; API available 2026-12-02; weights published 2026-12-23 |
| Announcement | [Z.ai Blog: GLM-5.4](https://z.ai/blog/glm-5.4) |
| HuggingFace | [zai-org/GLM-5.4](https://huggingface.co/zai-org/GLM-5.4) |
| Family | GLM-5.x (predecessor: GLM-5.3 model card, 2026-08-25) |

Inputs are text, image and video; output is text. This is the first GLM flagship to accept images and video natively.

## Highlights

- **First Loop Transformer flagship**: it runs 28 layers of the GLM-5 base for two iterations, the second refining the first. It was converted from the existing base through continued training, not pre-trained from scratch. Z.ai says the result matches 2T-3T parameter models; no controlled comparison is given, so treat it as self-reported
- **Three changes to keep deployment cost down**: per-token gates for each pass so hidden-state scale does not blow up; the second pass reuses the first pass's sparse KV and adds only a sliding-window cache; the second pass reuses the first pass's sparse-attention indices at zero indexing cost
- **30B ablation**: same architecture and parameter count, about 10% more total training compute; the looped version gains most on math, scientific reasoning and long-context tasks, and average output length drops 10-14% on most benchmarks. This is Z.ai's own small-model experiment, with numbers only in an image
- **Speed**: Z.ai claims up to 200 tokens/s off-peak and 70-80 tokens/s at peak

## Benchmark Performance

Neither the official blog nor the API docs include a score table, so every number below is third-party.

| Benchmark | GLM-5.4 | GLM-5.3 | Source |
|---|---|---|---|
| Artificial Analysis Intelligence Index (Max) | 42 | 32 | FriendliAI citing Artificial Analysis |
| Terminal-Bench 4.1 | 46.5% | 40.9% | Same |
| AutomationBench-AA | 69.4% | 62.2% | Same |
| Arena Code Arena WebDev | 1,688 (#17 of 167) | 1,622 (#37) | FriendliAI citing Arena, ranking of 12-06 |

:warning: All third-party summaries, not Z.ai measurements, and no independent reproduction yet. The same article says GLM-5.4's SWE-bench results were not out at the time, and its Agent Arena Index rank is #33 of 75, less striking than WebDev. Several content-farm sites in search results list figures such as SWE-bench Verified 61.8%; their sources are unclear and they contradict each other, so this card does not use them.

## Versus Predecessor and Competitors

Against GLM-5.3 the gain comes from a different place. GLM-5.3 pushed the same base through post-training to 88.2 on Terminal-Bench 2.1; GLM-5.4 changes the architecture, at the same ~750B class and 1M context, and adds native vision. On Artificial Analysis the cost per task is about equal ($5.08 vs $5.01) while the score is 10 points higher and output tokens per task are lower (79.4k vs 119k), consistent with Z.ai's claim that part of the reasoning moves into loop depth.

Z.ai states a weakness itself: the model tends to fall into overly long "marathon thinking" loops, which improves accuracy but costs latency and tokens. GLM-5.3 is slightly ahead on Fullstack tasks (1,625 vs 1,617).

Pricing did not move: $1.40 input, $4.40 output, $0.26 cached input, identical to GLM-5.3. The upgrade is free and adds vision input. These are Z.ai's list prices; third-party hosts such as FriendliAI may discount. The weight release also lagged: the blog said it would open weights after safety hardening, and they reached Hugging Face about three weeks later.

## Implications for Agent Development

The point of this card is not the scores but that trading repeated inference compute for parameters has reached flagship scale. A loop deepens a single forward pass instead of adding more chain-of-thought steps, so the latency and token trade-offs differ from a normal reasoning model and you need to measure them.

- If you build coding agents for frontend, games, 3D or screenshot-based UI debugging: the WebDev ranking and native image/video input are most relevant; A/B it against GLM-5.3 on your own screenshot tasks
- If you self-host: 754B in mxfp8, with SGLang, vLLM, TokenSpeed and Transformers listed as deployment options; the README gives no hardware requirement, so do not assume it fits on one machine
- Not a fit for: latency-tail-sensitive realtime use (Z.ai concedes it can overthink), and decisions that rest only on vendor self-reports without independent numbers; before launch, run your own task set and watch tokens and turns per task

## Takeaway

I assumed a flagship upgrade meant more parameters or heavier post-training. GLM-5.4 gets there with no extra parameters and no price increase by letting the same layers run twice. For this kind of model, judge by cost and tokens per task, not by per-million-token price, because the price did not change at all.

## References

- [GLM-5.4: Toward Generalized Coding with Our First Loop Transformer (Z.ai Blog: architecture, loop design, limitations, open-weights note)](https://z.ai/blog/glm-5.4)
- [GLM-5.4 · Z.AI Developer Document (model code, 1M context, 128K max output, input modalities)](https://docs.z.ai/guides/llm/GLM-5.4)
- [Pricing · Z.AI Developer Document (GLM-5.4 and GLM-5.3 prices)](https://docs.z.ai/guides/overview/pricing)
- [zai-org/GLM-5.4 · Hugging Face (weights, deployment frameworks, license field; repo initial commit 2026-12-23)](https://huggingface.co/zai-org/GLM-5.4)
- [GLM-5.3 or GLM-5.4? Choosing the Right Model for your Agents (FriendliAI, citing Artificial Analysis and Arena figures)](https://friendli.ai/blog/glm-5.3-or-glm-5.4)
- [Model Card | GLM-5.3 (predecessor, zh-TW)](/posts/daily/2026-08-25-model-zhipu-glm-5-3)
- [Model Card | GLM-5.3-Flash (same family, zh-TW)](/posts/daily/2026-08-28-model-zhipu-glm-5-3-flash)

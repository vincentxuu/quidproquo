---
title: "Model Card: Nemotron 3.5 Decision 8B"
date: 2026-12-17
category: daily
type: digest
tags: [ai-agent, model-release, daily, nvidia, model-family-nemotron]
lang: en
description: "NVIDIA releases Nemotron 3.5 Decision 8B, its first open-weight decision model: 8.49B parameters, about 18 ms median latency, Artificial Analysis Decision Index of 66, and open recipes to post-train on your own data"
tldr: "Nemotron 3.5 Decision 8B: announced 2026-12-15, 8.49B parameters, 128K input limit, OpenMDW-1.1 license. Independent leaderboard maintainers score it 66 on the Artificial Analysis Decision Index (NVFP4, throughput mode), with about 18 ms median latency on an RTX PRO 6000 in the Hugging Face Decision Index. Results are as reported by NVIDIA; post-training is the main selling point."
series:
  name: "AI Model Tracker"
  order: 133
glossary:
  - term: "Nemotron"
    def: "NVIDIA's open-weight model family. The 3.5 generation adds a decision model that returns option probabilities instead of text."
---

> :globe: [中文版](/posts/daily/2026-12-17-model-nvidia-nemotron-3-5-decision-8b)

## Model Info

| Item | Value |
|---|---|
| Model ID | `nvidia/NVIDIA-Nemotron-3.5-Decision-8B-NVFP4` (recommended) / `nvidia/NVIDIA-Nemotron-3.5-Decision-8B-BF16`; NIM and API Catalog name is `nemotron-3.5-decision-8b` |
| Vendor | NVIDIA |
| Parameters | 8.49B (Ministral 3 dense Transformer with bidirectional attention) |
| Context window | 131,072 tokens per read (state, instructions, candidate options, and template tokens combined) |
| Input price (USD/1M tokens) | No official API price (open weights, self-hosted; I did not find third-party hosted prices such as OpenRouter's) |
| Output price (USD/1M tokens) | No official API price (output is a JSON decision, probabilities, and scores, not text) |
| Open source | Yes (OpenMDW License 1.1) |
| Release date | 2026-12-15 |
| Announcement | [NVIDIA Technical Blog](https://developer.nvidia.com/blog/nvidia-nemotron-3-5-decision-brings-fast-accurate-decisions-to-ai-agents/) |
| HuggingFace | [nvidia/NVIDIA-Nemotron-3.5-Decision-8B-BF16](https://huggingface.co/nvidia/NVIDIA-Nemotron-3.5-Decision-8B-BF16), [NVFP4](https://huggingface.co/nvidia/NVIDIA-Nemotron-3.5-Decision-8B-NVFP4) |
| Family | Nemotron 3.5 (fine-tuned from Nemotron-Labs-Diffusion-8B) |

## Highlights

- **Probabilities, not prose.** You give it a state, a question, and options. The model reads all three at once and returns a probability or score for each option, so your code does not have to parse an answer out of a paragraph.
- **Two switchable modes.** Fast (throughput) mode encodes the state once and answers several questions in one pass. Accurate mode rereads the state with each question, which helps on long inputs. The model card warns that accuracy can drop in throughput mode.
- **Speed.** On the Hugging Face Decision Index, median latency is about 18 ms per decision on one RTX PRO 6000. NVIDIA says that is the lowest in the 5-10B parameter class.
- **Post-trainable.** NVIDIA publishes open fine-tuning recipes for NeMo AutoModel and PyTorch. Docusign's clause-classification F1 rose from 66.5 to 82.2, and WRITER's lead-scoring metric rose from 55.0 to 72.0. Each partner used its own data and metric, so the numbers are not comparable across tasks.

## Benchmarks

| Benchmark | Score | Previous gen | Competitor |
|---|---|---|---|
| Artificial Analysis Decision Index v2.1 | 66 | None (NVIDIA's first decision model) | Gemini Decision 2 79; Liquid d1.3-ultra 76; Perplexity Decider v1.3 70; TypeSafe Jev 1.14 66 (all cited from Google's table) |
| Decision Index 0.4.1 (HF), Full score | 56.53 | None | Same-table competitor scores not captured |
| When2Call (AA component) | 95% accuracy | None | Liquid d1.3-ultra 92.9% (Google's table) |
| AA-Omniscience-Decision v1.1 (AA component) | 57 points, 11% accuracy | None | Not captured |

:warning: Both indexes come from the Hugging Face Decision Index maintainers and Artificial Analysis evaluating the NVFP4 checkpoint in throughput mode. The model card says they do not represent BF16 performance, and the two indexes score differently. The When2Call comparison pairs numbers from different tables, so the test conditions may not match.

## Versus the Previous Generation and Competitors

NVIDIA has no earlier decision model, so the main comparison is Google's Gemini Decision 2 (79) alongside Gemini Decision 1 and TypeSafe Jev 1.14 (both 66). On the Decision Index alone, Nemotron 3.5 Decision ties Decision 1 and Jev 1.14 and sits below Decision 2. It does not win on top-end accuracy.

Its advantage is the deployment shape: 8B open weights that run on your own GPUs and can be post-trained on your own labels. NVIDIA is not aiming for first place. The pitch is the fastest model in the 5-10B class, and it is customizable. In a Thoughtworks banking-assistant test, it caught 59 of 66 hidden prompt injections and all 72 sensitive-data cases. The checks took 0.48 seconds per message, against 14.2 seconds for Nemotron 3.5 Lightning reasoning through the same checks (a partner test as relayed by NVIDIA).

There is no official API price. Your cost is GPUs and operations. That differs from Gemini Decision 2's hosted $0.10 / $0 pricing: hosting saves operations work, while self-hosting keeps data in your hands and allows customization.

## What It Means for Agent Development

This is the first mainstream decision model you can deploy and modify yourself. Security checks, routing, and triage in an agent loop all have fixed options, which fits it well.

- If you build agent security gates: have it judge whether a tool call meets policy before it runs, and send low-confidence cases to a larger model or a person. The Thoughtworks test shows latency can stay under a second.
- If you build internal triage or review: collect your own labeled data and post-train with the official recipe. Docusign's LoRA experiment suggests a small amount of data can help noticeably.
- If your data cannot leave your own machines: open weights can run on your own GPUs.
- Poor fit: cases that need the highest accuracy and can accept hosting, where Gemini Decision 2 scores higher. It is also unsuited to tasks that need generated text or reasoning chains.

## Takeaway

The difference between decision models is shifting from who scores highest to where the model can run. Google offers hosted, zero-output billing. NVIDIA offers open weights and post-training. The two models launched the same day and sit 13 points apart, but the choice will come down to whether your data can leave the building and whether you need to customize, not just the leaderboard.

## References

- [NVIDIA Technical Blog: Nemotron 3.5 Decision Brings Fast, Accurate Decisions to AI Agents (official announcement)](https://developer.nvidia.com/blog/nvidia-nemotron-3-5-decision-brings-fast-accurate-decisions-to-ai-agents/)
- [Hugging Face: NVIDIA-Nemotron-3.5-Decision-8B-BF16 model card (parameters, license, benchmarks)](https://huggingface.co/nvidia/NVIDIA-Nemotron-3.5-Decision-8B-BF16)
- [Hugging Face: NVIDIA-Nemotron-3.5-Decision-8B-NVFP4](https://huggingface.co/nvidia/NVIDIA-Nemotron-3.5-Decision-8B-NVFP4)
- [NVIDIA NeMo AutoModel: Nemotron 3.5 Decision post-training recipe](https://docs.nvidia.com/nemo/automodel/recipes-e2e-examples/nemotron-3-5-decision)
- [MLQ.ai: Gemini Decision 2 launch report (competitor Decision Index figures)](https://mlq.ai/news/google-deepmind-releases-gemini-decision-2-at-120-170ms-latency-scoring-79-on-artificial-analysis-index/)

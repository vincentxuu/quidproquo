---
title: "Model Card: Ling-3.3-flash"
date: 2026-12-27
category: daily
type: digest
tags: [ai-agent, model-release, daily, inclusionai, model-family-ling]
lang: en
description: "Ant Group's inclusionAI open-sources Ling-3.3-flash — same 560B / 25B-active size, but a 7:1 linear-plus-sparse attention stack lifts the Intelligence Index from 30 to 41; strong at agent automation, weak at coding"
tldr: "Ling-3.3-flash (inclusionAI/Ling-3.3-flash): 560B total parameters, 25B active, native 1M context, MIT license, official API at 2.20 RMB input / 8.80 RMB output per 1M tokens. The Artificial Analysis Intelligence Index rises from 30 to 41, with AutomationBench-AA at 78.7 and Terminal-Bench 4.1 at 61.1, but FrontierCode-AA 2.0 is only 23.9, last among the nine models in the official comparison. Good for workflow automation, not a primary coding model."
series:
  name: "AI Model Tracker"
  order: 151
glossary:
  - term: "Ling"
    def: "An open large language model family from Ant Group's inclusionAI team; the Flash line is a 560B-scale mixture-of-experts (MoE) model"
  - term: "KDA (Kimi Delta Attention)"
    def: "A linear-attention layer that keeps a fixed-size recurrent state instead of a KV cache that grows with sequence length"
---

> :globe: [中文版](/posts/daily/2026-12-27-model-inclusionai-ling-3-3-flash)

## Model Info

| Item | Value |
|---|---|
| Model ID | `inclusionAI/Ling-3.3-flash` (Hugging Face); speculative-decoding draft model `inclusionAI/Ling-3.3-flash-dspark` |
| Vendor | inclusionAI (Ant Group) |
| Parameters | 560B total, 25B active per token (564.5B in safetensors; Block-FP8 weights are about 567 GB) |
| Context Window | 1,000,000 tokens (native 1M; the previous generation used 262,144 extended with YaRN) |
| Input price | Official API 2.20 RMB / 1M tokens; OpenRouter and ZenMux $0.35 / 1M tokens |
| Output price | Official API 8.80 RMB / 1M tokens; OpenRouter and ZenMux $1.40 / 1M tokens |
| Cache read price | Official 0.22 RMB / 1M tokens; OpenRouter and ZenMux $0.035 / 1M tokens |
| Open source | Yes (MIT) |
| Release date | 2026-12-24 (weights on Hugging Face); official blog dated 2026-12-26 |
| Official announcement | [Open-sourcing Ling-3.3-flash for more efficient AI agents](https://developer.ant-ling.com/en/blogs/ling-3.3-flash) |
| HuggingFace | [inclusionAI/Ling-3.3-flash](https://huggingface.co/inclusionAI/Ling-3.3-flash) |
| Family | Ling (Flash line: 3.1 → 3.2 → 3.3) |

Inputs are text, images and video; output is text. The README recommends `temperature=1.0`, `top_p=0.95`, `top_k=20`. Thinking is on by default and can be turned off per request with `chat_template_kwargs: {"enable_thinking": false}`.

## Highlights

- **Same size, much higher scores**: like Ling-3.2-flash it is 560B with 25B active, yet the Artificial Analysis Intelligence Index v5.1.1 goes from 30 to 41 (+11).
- **Workflow automation**: AutomationBench-AA v1.5 rises from 54.5% to 78.7% (+24.2 points); Terminal-Bench 4.1 rises from 35.4% to 61.1%.
- **Fewer hallucinations**: the AA-Omniscience hallucination rate drops from 34.7% to 20.8% (40% relative), while accuracy edges up from 31.8% to 34.0%.
- **Fewer tokens per task**: inclusionAI reports average output per task falling from 267,000 to 195,000 tokens (-27%), and peak throughput on 128K–256K-input code generation is 2.75x the previous model on the same hardware under the same latency limits.

## Benchmarks

| Benchmark | Ling-3.3-flash | Ling-3.2-flash | Reference |
|---|---|---|---|
| AutomationBench-AA v1.5 | 78.7 | 54.5 | Gemini 4 Neon 89.3, DeepSeek-V4.1-Flash-1214 75.8 |
| Terminal-Bench 4.1 | 61.1 | 35.4 | Kimi K3.1 Pro 69.2, Gemini 4 Neon 65.2 |
| AA-Omniscience hallucination rate (lower is better) | 20.8% | 34.7% | GLM-5.4 11.9%, Gemini 4 Neon 14.4% |
| FrontierCode-AA 2.0 | 23.9 | 17.4 | Claude Opus 5.5 46.9, GPT 6.2 Sol 44.4 |
| HLE Diamond | 37.1 | 18.5 | n/a |

Sourcing and trust: the 35-metric comparison table is published by inclusionAI itself, and nine of those metrics (including AutomationBench-AA, Terminal-Bench 4.1 and AA-Omniscience) were measured independently by Artificial Analysis. The competitor figures above come from Artificial Analysis data as compiled by Neurohive; the rest, such as HLE Diamond, are self-reported. The official table leaves out newer models: per the Artificial Analysis leaderboard cited by Neurohive, Claude Opus 5.6 scores 91.8 on AutomationBench-AA and GPT-6.3 Astra 82.4.

Where the sources disagree: for Ling-3.2-flash on AutomationBench-AA the README says 64.4 while the blog and Artificial Analysis say 54.5; this table uses 54.5 (both on v1.5). For Terminal-Bench-Science 0.1 the previous score is 19.1% in the README and 19.5% in the blog, so this card does not lean on that metric.

## Versus the previous generation and competitors

**The biggest gain over the previous generation is on agent tasks.** Terminal-Bench 4.1 goes from 35.4% to 61.1% and AutomationBench-AA gains 24 points, nearly doubling in both cases at the same model size. inclusionAI credits three things: expanded mid-training (extending the training context to 1M), large-scale reinforcement learning (shorter outputs per task) and the 7:1 hybrid attention stack, but it does not break out how much each contributed.

**Against competitors it wins on automation and hallucination rate and loses on coding and breadth of knowledge.** On AutomationBench-AA it beats DeepSeek-V4.1-Flash-1214 (75.8), Qwen4-Max, GPT 6.2 Sol and Claude Opus 5.5, and trails only Gemini 4 Neon. Its 23.9 on FrontierCode-AA 2.0 is the lowest of the nine models in the official table (Claude Opus 5.5 scores 46.9). Factual accuracy of 34.0% is also below most rivals (Gemini 4 Neon: 60.5%); its strength is answering wrongly less often, not knowing more.

**Pricing**: the official API is somewhat dearer than Ling-3.2-flash (input 2.00 → 2.20 RMB, output 6.00 → 8.80 RMB), but cache read falls from 0.40 to 0.22 RMB. Third-party platforms (OpenRouter, ZenMux) list $0.35 / $1.40. Despite the 27% shorter outputs reported by the vendor, Artificial Analysis measurements show per-task output still above the median, and output costs 4x input, so actual cost depends on your workload.

## What it means for agent development

The architecture is more interesting than the scores. 63 layers of KDA linear attention plus 9 layers of compressed sparse attention (CSA), seven KDA layers for every CSA layer, means only those nine layers accumulate a KV cache. 1M context is more than a spec-sheet number here, because memory pressure on long tasks drops noticeably. But the weights are about 567 GB, and the vendor suggests eight 141GB-class GPUs (H200 / B200) or four GB300, so most teams will call an API rather than self-host.

- If you build workflow-automation agents (multi-step tasks across email, spreadsheets and chat tools): 78.7 on AutomationBench-AA plus a lower hallucination rate puts it second among open models (behind Mistral 5 Flash at 79.3, per Artificial Analysis data cited by Neurohive); worth an A/B test.
- If you need long context and self-hosting: MIT license plus native 1M is one of the few commercially usable options without extrapolation, but confirm you have eight-GPU-class hardware first.
- If you build coding agents: do not make it the primary model. It is last on FrontierCode-AA 2.0, and its 36.7 on SWE-Marathon v1.2 (vendor-run, beating only Qwen4-Max) says the same.
- If you want it to answer factual questions: pair it with retrieval. Accuracy is 34.0%, and answering wrongly less often is not the same as answering correctly.

## Takeaway

The usual intuition is that a stronger model must be a bigger model. This generation of Ling keeps the same 560B / 25B size, swaps the attention architecture, extends mid-training and adds reinforcement learning, and the Intelligence Index still jumps from 30 to 41 with 27% fewer output tokens. There is more headroom inside a fixed parameter budget than we assume. Conversely, the gains concentrate in agent automation and barely reach coding, so pick the model by where your task falls.

## References

- [Open-sourcing Ling-3.3-flash for more efficient AI agents (inclusionAI official blog)](https://developer.ant-ling.com/en/blogs/ling-3.3-flash)
- [inclusionAI/Ling-3.3-flash model page and README (Hugging Face)](https://huggingface.co/inclusionAI/Ling-3.3-flash)
- [inclusionAI/Ling-3.3-flash-dspark speculative-decoding draft model (Hugging Face)](https://huggingface.co/inclusionAI/Ling-3.3-flash-dspark)
- [Ling official pricing page (including OpenRouter and ZenMux prices)](https://developer.ant-ling.com/en/docs/models/price/)
- [Ling-3.3-flash: Ant Group's Open Multimodal Agent Model (Neurohive, compiling Artificial Analysis data)](https://neurohive.io/en/news/ling-3-3-flash-inclusionai-open-agent-model/)
- [Ling 3.3 Flash API pricing and specs (APIVALE)](https://apivale.com/blog/ling-3-3-flash-api-pricing-benchmarks-guide/)
- [Ling 3.3 Flash (Artificial Analysis)](https://artificialanalysis.ai/models/ling-3-3-flash)
- [SGLang Ling-3.3-flash Cookbook](https://docs.sglang.io/cookbook/autoregressive/InclusionAI/Ling-3.3-flash)

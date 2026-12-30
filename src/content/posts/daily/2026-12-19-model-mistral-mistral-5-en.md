---
title: "Model Card | Mistral 5 Nano and Flash (NemoChonk)"
date: 2026-12-19
category: daily
type: digest
tags: [ai-agent, model-release, daily, mistral, model-family-mistral]
lang: en
description: "Open-weight MoE models pretrained jointly by Mistral and NVIDIA: Nano (95.2B total, 6.7B active) fits on one H100, Flash (422.1B total, 24.1B active) scores 40.4 on the Artificial Analysis Intelligence Index. Both have 1M context and API output priced at $0.60/M or less."
tldr: "Mistral 5 Nano and Flash shipped as previews on 2026-12-17. Nano has 95.2B total and 6.7B active parameters; Flash has 422.1B total and 24.1B active. Both take text and images with a 1M-token context. API prices per million tokens: Nano $0.105 input / $0.30 output, Flash $0.21 input / $0.60 output. Flash scores 40.4 on the Intelligence Index, nearly level with DeepSeek V4.1 Flash 1214 at 40.6. The license is a modified MIT: companies with over $1 billion in annual revenue, or anyone running a model-hosting service, need a separate commercial license."
series:
  name: "AI Model Tracker"
  order: 134
glossary:
  - term: "Mistral"
    def: "Model family from the French AI company Mistral AI; the 5th generation previews use the codename NemoChonk"
---

> :globe: [中文版](/posts/daily/2026-12-19-model-mistral-mistral-5)

## Model Info

Both models shipped the same day with the same spec template, so they share one card.

| Item | Mistral 5 Nano | Mistral 5 Flash |
|---|---|---|
| Model ID | API: `mistral-5-nano` (third-party reports); HF: `mistralai/NemoChonk-Nano-95B-A7B-Preview` | API: `mistral-5-flash` (third-party reports); HF: `mistralai/NemoChonk-Flash-422B-A24B-Preview` |
| Vendor | Mistral AI (pretrained jointly with NVIDIA via the Nemotron Coalition) | Same |
| Parameters | 95.2B total, 6.7B active (MoE) | 422.1B total, 24.1B active (MoE) |
| Context window | 1M tokens | 1M tokens |
| Modalities | Text and image in, text out | Same |
| Input price (USD/1M tokens) | $0.105 (cached input $0.0125) | $0.21 (cached input $0.025) |
| Output price (USD/1M tokens) | $0.30 | $0.60 |
| Open source | Yes (Mistral 5 Ecosystem Open-Weight License, a modified MIT with revenue and hosting limits) | Same |
| Hardware | 1x H100 or H200 (MXFP4 weights, about 63 GB) | 8x H100, 4x H200, or 2x B200/B300 (weights about 258 GB) |
| Release date | 2026-12-17 (preview) | 2026-12-17 (preview) |
| Announcement | [Mistral 5. Nano and Flash](https://mistral.ai/news/mistral-5/) | Same |
| HuggingFace | [NemoChonk-Nano-95B-A7B-Preview](https://huggingface.co/mistralai/NemoChonk-Nano-95B-A7B-Preview) | [NemoChonk-Flash-422B-A24B-Preview](https://huggingface.co/mistralai/NemoChonk-Flash-422B-A24B-Preview) |
| Family | Mistral 5 | Mistral 5 |

The API model IDs come from third-party reports. The official announcement only says "Mistral 5 Nano/Flash", so check Mistral's docs before wiring them in.

## Highlights

- Flash scores 40.4 on the Artificial Analysis Intelligence Index v5.0.2. DeepSeek V4.1 Flash 1214 (552B total) scores 40.6, so Flash roughly matches it with under 80% of the total parameters.
- Nano activates only 6.7B parameters and scores 35.7, ahead of Inkling 2 Small (30.7) and Qwen4 35B A3B (24.7).
- Both offer adjustable reasoning effort (Low / High / Max, default High), chosen per request.
- Both ship with 3-token MTP speculative decoding; serving uses Mistral's maintained vLLM fork.

## Benchmarks

These numbers are the Artificial Analysis results Mistral lists on its Hugging Face model cards, at Max reasoning effort. We did not run them ourselves.

Flash:

| Benchmark | Flash | Prior / peer | Best competitor |
|---|---|---|---|
| Intelligence Index v5.0.2 | 40.4 | Amazon Ergo 38.0 | DeepSeek V4.1 Flash 1214: 40.6 |
| Terminal-Bench 4.1 | 44.4 | GLM-5.3: 40.9 | DeepSeek V4.1 Flash 1214: 53.0 |
| CritPt v2 Hard | 53.5 | GLM-5.3: 33.5 | Flash is highest (DeepSeek: 42.0) |
| Coding Agent Index v2.1 | 43.1 (Mistral Vibe) | GLM-5.3: 40.1 | DeepSeek V4.1 Flash 1214: 49.0 |
| Cyber Index v1 (preliminary) | 65.0 | GLM-5.3: 36.4 | Flash is highest (DeepSeek V4.1 Flash 1017: 56.8) |

Nano:

| Benchmark | Nano | Comparison | Best competitor |
|---|---|---|---|
| Intelligence Index v5.0.2 | 35.7 | Qwen4 35B A3B: 24.7 | Qwen3.8-Flash-Next 28.2; Inkling 2 Small 30.7 |
| Terminal-Bench 4.1 | 32.8 | Qwen4 35B A3B: 21.2 | Nano is highest |
| AA-Omniscience non-hallucination | 82.4 | Inkling 2 Small: 73.3 | Nano is highest |
| Cyber Index v1 (preliminary) | 64.4 | GLM-5.3-Flash: 49.9 | Nano is highest |

Mistral's internal eval turns 200 merged monorepo PRs, held out from training, into coding tasks. Flash solves 77%; Mistral Large 4 solved 60%. This is an internal test with no external replication.

## Versus Predecessors and Competitors

Against Mistral Large 4 from ten weeks ago, the biggest gain is efficiency. Mistral says Nano beats Large 4 on its internal coding eval while running over 15x faster, and Flash has less than half Large 4's total parameters. These are vendor claims with no public table to recompute from.

Against competitors, Flash's position is clear. It is 0.2 points behind DeepSeek V4.1 Flash 1214 on the Intelligence Index and leads on CritPt (physics reasoning) and GDP.pdf. It still trails DeepSeek on Terminal-Bench 4.1 (44.4 vs 53.0) and the Coding Agent Index (43.1 vs 49.0). For terminal-style agent tasks, DeepSeek remains stronger.

On price, Flash is $0.21/$0.60 and Nano is $0.105/$0.30. Both are preview prices, and Mistral has not said whether they change at general availability. The license matters too: companies with over $1 billion in revenue over any 12 months, or anyone operating a model-hosting service, must sign a separate commercial license. Internal testing and benchmarking are exempt.

## What It Means for Agent Development

Nano is the one to watch. With 6.7B active parameters on a single H100, plus 1M context and image input, it lowers the cost of running a long-context multimodal agent in your own datacenter.

- If you build agents whose data must stay on-premises (security, finance, chip design): Nano's Cyber Index of 64.4 is preliminary, but the single-GPU footprint makes it cheap to test on your own tasks.
- If you build coding agents and need top accuracy: Flash's Coding Agent Index is below DeepSeek V4.1 Flash 1214, so compare on your own tasks first.
- If you run a hosting service or your company earns over $1 billion a year: the license needs a separate deal, so check with legal before choosing it.
- Not a fit: production setups that need a stable release. Both are labeled Preview.

## Takeaway

I assumed "Nano" meant an edge-device model. It is a 95B datacenter model with a small active-parameter count. Judge cost by active parameters and hardware requirements, not by the name. License terms are also becoming a hard selection criterion for open weights, no longer a simple Apache-or-MIT choice.

## References

- [Mistral: Mistral 5. Nano and Flash (official announcement, pricing)](https://mistral.ai/news/mistral-5/)
- [Hugging Face: NemoChonk-Nano-95B-A7B-Preview model card (specs, benchmarks)](https://huggingface.co/mistralai/NemoChonk-Nano-95B-A7B-Preview)
- [Hugging Face: NemoChonk-Flash-422B-A24B-Preview model card (specs, benchmarks)](https://huggingface.co/mistralai/NemoChonk-Flash-422B-A24B-Preview)
- [Hugging Face: Mistral 5 Ecosystem Open-Weight License (full text)](https://huggingface.co/mistralai/NemoChonk-Nano-95B-A7B-Preview/blob/main/LICENSE.md)
- [MLQ.ai: Mistral releases open-weight Mistral 5 Flash and Nano (launch coverage)](https://mlq.ai/news/mistral-releases-open-weight-mistral-5-flash-and-nano-with-1m-token-context)
- [OrcaRouter: Mistral 5 Is Out (source for API model IDs mistral-5-flash / mistral-5-nano)](https://orcarouter.ai/blog/mistral-5-release-nano-flash)

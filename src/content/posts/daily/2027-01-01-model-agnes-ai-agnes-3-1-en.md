---
title: "Model Card | Agnes 3.1 (Flash and Pro)"
date: 2027-01-01
category: daily
type: digest
tags: [ai-agent, model-release, daily, agnes-ai, model-family-agnes]
lang: en
description: "Agnes AI released 3.1 Flash (42B, Apache-2.0) and 3.1 Pro (147B, limited rollout) on the same day, both with 1M-token context; self-run DeepSWE 1.1 scores are 73.45 and 79.6, and Flash costs $0.05 / $0.20"
tldr: "Agnes 3.1 Flash (agnes-3.1-flash): sparse MoE, about 42B total and 4.4B active parameters, 1,048,576-token context, Apache-2.0, API $0.05 input / $0.20 output per 1M tokens. Pro (agnes-3.1-pro): about 147B / 8.3B active, license 'other', API $0.15 / $0.60, limited rollout. All benchmarks are vendor-run: DeepSWE 1.1 is 73.45 (Flash) and 79.6 (Pro), but both trail the best rival on Terminal-Bench 4.1 and GPQA."
series:
  name: "AI Model Tracker"
  order: 154
glossary:
  - term: "Agnes AI"
    def: "A brand of the Singapore startup Sapiens AI that offers text, image and video models through one API"
---

> :globe: [中文版](/posts/daily/2027-01-01-model-agnes-ai-agnes-3-1)

## Model Info

| Item | Flash | Pro |
|---|---|---|
| Model ID | `agnes-3.1-flash` | `agnes-3.1-pro` |
| Vendor | Agnes AI | Agnes AI |
| Parameters | Language model ~42B, ~4.4B active per token; plus a 20B n-gram embedding table (host memory), 0.9B MTP, 0.45B vision encoder | Language model ~147B, ~8.3B active per token; plus a 51B n-gram table and 0.45B vision encoder (~198B in all) |
| Context window | 1,048,576 tokens (max output 65,536) | 1,000,000 tokens (max output 65,536) |
| Input price (USD/1M tokens) | $0.05 (cached $0.0025) | $0.15 (cached $0.003) |
| Output price (USD/1M tokens) | $0.20 | $0.60 |
| Open source | Yes (Apache-2.0) | Weights published, license is `other`; see LICENSE in the repo |
| Release date | 2026-12-31 (HF repo creation date) | 2026-12-31 (HF repo creation date) |
| Announcement | [Agnes 3.1 Flash docs](https://www.agnes-ai.com/en/docs/agnes-31-flash) | [Agnes 3.1 Pro docs](https://www.agnes-ai.com/en/docs/agnes-31-pro) |
| HuggingFace | [Agnes-AI/Agnes-3.1-Flash](https://huggingface.co/Agnes-AI/Agnes-3.1-Flash) | [Agnes-AI/Agnes-3.1-Pro](https://huggingface.co/Agnes-AI/Agnes-3.1-Pro) |
| Family | Agnes 3.x (predecessor: Agnes 3.0 Flash) | Agnes 3.x |

Prices are list prices from the official docs. The Flash page says it is rolling out to eligible accounts and also lists a $0 Angel User Trial price; the Pro page says limited rollout and that Pro is not eligible for the trial price.

## Highlights

- Both are sparse MoE models with hybrid attention: in every group of four layers, three are linear attention (Gated DeltaNet) and one is sparse attention that picks a 2,048-token budget per query, so the KV cache grows slowly at long context.
- Looped depth: Flash shares one set of weights across layers 16–27, running a four-layer block three times with a 1/3 damped update; Pro uses a similar design. The loop is baked into the checkpoint, so ordinary runtimes load it unchanged.
- In the vendor's own DeepSWE 1.1 run, Flash scores 73.45, above GPT-6 Luna (66.6) and Claude Opus 4.8 (59.0) in its table; Pro scores 79.6, above Kimi K3.1 Pro (75.5) and Claude Opus 5.5 (74.2).
- Pro is pitched at 3D generation: training included full "look, code, run tools, verify the render, self-correct" trajectories, so one text prompt can produce a 3D piece that runs live in the browser.

## Benchmarks

| Benchmark | Flash | Pro | Best rival in that table |
|---|---|---|---|
| DeepSWE 1.1 | 73.45 | 79.6 | Flash table: GPT-6 Luna 66.6; Pro table: Kimi K3.1 Pro 75.5 |
| Terminal-Bench 4.1 | 27.87 | 50.8 | Flash table: GLM-5.3 Flash 32.8; Pro table: Kimi K3.1 Pro 68.2 |
| GPQA-Diamond | 85.86 | 94.42 | Flash table: Claude Opus 4.8 92.0; Pro table: GPT-6.3 Astra 96.6 |
| HLE-Diamond | 23.80 | 40.7 | Flash table: GPT-6 Luna 22.2; Pro table: GPT-6.3 Astra 73.9 |
| OfficeQA Pro v2 | 34.40 | 64.44 | Flash table: Claude Opus 4.8 (Genie) 34.4; Pro table: Kimi K3.1 Pro 64.4 |

:warning: Agnes scores come from the vendor's own harness (Flash: temperature 1.0, reasoning effort xhigh). Rival scores come from official releases and public leaderboards, with possibly different prompts, budgets and agent scaffolds; the README itself calls cross-model comparisons indicative. The Flash and Pro tables pick different rivals, so do not compare the two columns directly. The predecessor Agnes 3.0 Flash was measured on a different Artificial Analysis test set and version, so there is no like-for-like earlier score.

## Versus Predecessor and Rivals

The biggest change is the move from a closed API to open weights. The 3.0 Flash production model was closed, with only a differently specced Preview on HF; 3.1 Flash ships full BF16 weights (127.2 GB) under Apache-2.0, and context grows from 512K to about 1M. Pro publishes weights under a non-standard license and offers API access only to some accounts.

Against rivals, the wins are in software-engineering tasks: both rank first on DeepSWE 1.1 (Flash 1 of 5, Pro 1 of 3, where only three models have scores in Pro's row). The losses are terminal work and knowledge: Pro's Terminal-Bench 4.1 is last of six in its table (50.8 against Kimi K3.1 Pro's 68.2), and Flash is last on GPQA-Diamond and τ³-Banking in its table. Flash's AA-Omniscience non-hallucination rate is only 28.02 against Qwen4-35B-A3B's 80.00. In short: high accuracy, but it guesses confidently when wrong.

On price, Flash output rises from Agnes 3.0 Flash's $0.15 to $0.20 while input stays at $0.05. Pro at $0.15 / $0.60 is still far cheaper than closed flagships, but these are list prices and Pro is still limited-rollout.

## What It Means for Agent Development

If you build coding agents or issue-fixing pipelines: the self-run DeepSWE scores are strong enough to try Flash on your own repo. But Terminal-Bench 4.1 is only 27.87 (Flash) and 50.8 (Pro), so do not swap in directly for agents that chain many terminal steps.

If you self-host: Flash BF16 needs about 84 GB of GPU memory plus about 41 GB of host RAM for the n-gram table, which fits one 180 GB card or two 80 GB cards; you need vLLM 0.36 nightly or later and the bundled plugin. Pro needs about 345 GB of GPU memory plus about 100 GB of host RAM, roughly eight 80 GB cards, and you must read the license yourself.

Not a fit: factual Q&A on Flash with no retrieval or verification step. Its low non-hallucination rate means confident wrong answers.

## Takeaway

I assumed a 1M-token context meant long-document work gets easy, but the README says plainly that the number is a configuration limit, not a claim that every length and modality was tested. The real long-context cost is memory: Flash's n-gram table alone takes about 41 GB of host RAM. When a model advertises a context size, ask "was it tested, and how much memory does it need" before asking "how long".

## References

- [Agnes 3.1 Flash official docs: model ID, 1M context, pricing, rollout status](https://www.agnes-ai.com/en/docs/agnes-31-flash)
- [Agnes 3.1 Pro official docs: model ID, pricing, limited rollout](https://www.agnes-ai.com/en/docs/agnes-31-pro)
- [Agnes-AI/Agnes-3.1-Flash (Hugging Face): architecture, benchmarks, hardware, Apache-2.0](https://huggingface.co/Agnes-AI/Agnes-3.1-Flash)
- [Agnes-AI/Agnes-3.1-Pro (Hugging Face): architecture, benchmarks, 3D generation, license](https://huggingface.co/Agnes-AI/Agnes-3.1-Pro)
- [Model Card | Agnes 3.0 Flash: predecessor specs and pricing](/posts/daily/2026-09-13-model-agnes-ai-agnes-3-0-flash-en)

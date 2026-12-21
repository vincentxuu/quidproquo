---
title: "Model Card: Relic-Y2K-20B-Chat"
date: 2026-12-22
category: daily
type: digest
tags: [ai-agent, model-release, daily, general-reasoning, model-family-relic]
lang: en
description: "General Reasoning's open-weight 20B point-in-time model, trained from scratch on pre-2000 text only: Apache 2.0, 131K context, API at $0.10 / $0.30 per 1M tokens"
tldr: "Relic-Y2K-20B-Chat, released 2026-12-17: 20B dense parameters, 131,072 context, Apache 2.0, API at $0.10 input and $0.30 output per 1M tokens. Pre-training text ends 1999-12-31 so forecasts and scientific estimates can be checked against history; GSM8K 79.2 but IFEval 57.5, behind modern 9B models on general ability, all scores self-reported."
series:
  name: "AI Model Tracker"
  order: 145
glossary:
  - term: "point-in-time model"
    def: "A language model trained only on text written before a fixed date, so its predictions about later events can be checked against the historical record"
---

> :globe: [中文版](/posts/daily/2026-12-22-model-general-reasoning-relic-y2k-20b-chat)

## Model Info

| Item | Value |
|---|---|
| Model ID | HF: `GeneralReasoning/Relic-Y2K-20B-Chat` (the GR API model ID is not listed on the official page) |
| Vendor | General Reasoning (GR) |
| Parameters | 20B, dense decoder-only (50 layers; every fifth layer attends globally, the other four use a 1,024-token sliding window) |
| Context Window | 131,072 tokens |
| Input price (USD/1M tokens) | $0.10 (GR API) |
| Output price (USD/1M tokens) | $0.30 (GR API) |
| Open source | Yes (Apache 2.0) |
| Release date | 2026-12-17 |
| Announcement | [Introducing Relic](https://www.gr.inc/releases/relic) |
| HuggingFace | [GeneralReasoning/Relic-Y2K-20B-Chat](https://huggingface.co/GeneralReasoning/Relic-Y2K-20B-Chat) |
| Family | Relic (point-in-time series; Y2K is the first and smallest model) |

## Highlights

- Knowledge cutoff is 1999-12-31: pre-training used one trillion tokens of pre-2000 text (public-domain books, early web, government documents, scientific literature, source code), trained from scratch rather than fine-tuned from a modern model.
- Mid-training used 28.2B tokens, 6.2B of them agentic traces from modern models solving problems in 1999-configured sandboxes (Perl 5.005, C, Pascal), filtered for anachronisms; post-training ran reinforcement learning across 74 environments.
- The post-trained model scores 79.2% on GSM8K versus 17.2% for Llama 3.1 8B Instruct in the same harness, and 0.549 on GR's 1999 in-character chat rubric versus 0.294 for Qwen3.5 9B.
- It reasons inside `<think>` tags before answering and can use GR's BackSearch over an archive of the 1999 web.

## Benchmarks

| Benchmark | Relic-Y2K-20B-Chat | Llama 3.1 8B Instruct | Qwen3.5 9B |
|---|---|---|---|
| GSM8K | 79.2 | 17.2 | 94.8 |
| MATH | 48.2 | 17.5 | 94.2 |
| MMLU | 57.6 | 59.2 | 85.4 |
| IFEval | 57.5 | 78.6 | 91.3 |
| HumanEvalY2K | 20.6 | 31.3 | 66.9 |
| EventForecastY2K (long-term, 2000–2026) | −0.321 | −1.086 | −0.475 |

All numbers are GR's own, run with their agentic harness, prompts and graders; GR states they are not comparable with published figures. The pre-trained base (Relic-Y2K-Base) has its own table: MMLU 54.5, GSM8K 57.1, HumanEval 6.7, with MMLU close to Llama 2 13B (55.3). For forecast scores, 0 means no better than not guessing and negative means worse; all three models are negative. GR also notes that modern models have read about post-2000 events, so their forecasting scores are a reference point, not a fair comparison.

## Versus Predecessors and Competitors

This is the first Relic model, so there is no predecessor. The comparison is against modern small models: it beats Llama 3.1 8B Instruct on math (GSM8K, MATH), roughly ties on MMLU, and loses on instruction following (IFEval 57.5 vs 78.6) and coding (HumanEvalY2K 20.6 vs 31.3); against Qwen3.5 9B it trails across the board. GR's own framing, "close to older Llama models without any 21st century data", is the fair summary.

The selling point is verifiability, not scores. In GR's experiments, asked for the Higgs mass with search enabled, 45% of answers fell in the 106–230 GeV range supported by 1999 evidence and 11% landed within 5 GeV of the measured value. In a solar-neutrino test, only 1 of 5,000 conversations picked the target explanation, and even that hit could have come from the archived search. A third-party write-up also points out that mid-training used modern-model traces, so the cutoff covers pre-training, not the whole pipeline; GR's own probe shows recall of post-2000 events dropping from 7.9% to 2.8% after filtering, not to zero.

At $0.10 / $0.30 the API sits in the cheap small-model range, and the Apache 2.0 weights can be self-hosted. The technical report is due in the new year, so there are no training details to check independently yet.

## What It Means for Agent Development

Relic is not a drop-in replacement for your agent's base model. Its value is in evaluation design:

- If you build forecasting or decision agents and want to know whether a model reasons or recalls: a point-in-time model is a control that has not seen the outcomes. Run the same prompts and tools on a modern model and on Relic and compare.
- If you evaluate research agents: Relic plus the 1999 web archive (BackSearch) gives a reproducible search task whose answers can be checked after the fact.
- If you need a general coding or tool-calling agent: not a fit. IFEval and HumanEvalY2K trail modern 9B models clearly, and its coding knowledge stops at 1999 languages and tools.
- Deployment note: the weights are Qwen3-style but with a different attention schedule, so stock Qwen3 code loads them without error and produces wrong output. Use the bundled `modeling_relic.py` (`trust_remote_code=True`) or the provided SGLang/vLLM packages.

## Takeaway

I used to treat a knowledge cutoff as a flaw: the newer the better. Relic turns it into a feature: a model that has not seen the answer makes predictions that can be checked afterwards. But mid-training used modern-model traces, which shows a "clean cutoff" still has to be verified, not just claimed.

## References

- [General Reasoning: Introducing Relic (official announcement, 2026-12-17)](https://www.gr.inc/releases/relic)
- [Hugging Face: Relic-Y2K-20B-Chat model card (specs, training, benchmarks)](https://huggingface.co/GeneralReasoning/Relic-Y2K-20B-Chat)
- [AI Tech Journal: Relic-Y2K puts an AI model's historical cutoff to the test](https://aitechjournal.org/news/general-reasoning-relic-y2k-ai-historical-forecasting)
- [Emergent: GR releases Relic-Y2K-20B (API price and context)](https://emergent.sh/news/gr-releases-relic-y2k-20b-open-weights-model)

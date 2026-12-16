---
title: "Model Card: Gemini Decision 2"
date: 2026-12-17
category: daily
type: digest
tags: [ai-agent, model-release, daily, google, model-family-gemini]
lang: en
description: "Google ships Gemini Decision 2, its second-generation decision model: same price, 120-170 ms latency, and an Artificial Analysis Decision Index score that rises from 66 to 79 for a tie at the top"
tldr: "Gemini Decision 2 (gemini-decision-2): live 2026-12-15, 256K context, $0.10 input / $0 output per 1M tokens (unchanged), 120-170 ms end-to-end latency. Artificial Analysis Decision Index 79 (up from 66), tied for first with Fastino's GLiDE v1.3. The score comes from Google's announcement table, so treat it as vendor-reported until reproduced."
series:
  name: "AI Model Tracker"
  order: 132
glossary:
  - term: "Decision model"
    def: "A specialized model that scores a fixed set of options with probabilities instead of generating text. Used for yes/no checks, classification, routing, and rubric scoring."
---

> :globe: [中文版](/posts/daily/2026-12-17-model-google-gemini-decision-2)

## Model Info

| Item | Value |
|---|---|
| Model ID | `gemini-decision-2` |
| Vendor | Google (Google DeepMind) |
| Parameters | Not disclosed |
| Context window | 256K tokens per request |
| Input price (USD/1M tokens) | $0.10 |
| Output price (USD/1M tokens) | $0.00 (no output tokens are generated, so none are billed) |
| Open source | No |
| Release date | 2026-12-15 |
| Announcement | [Google Blog: Gemini Decision 2](https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-decision-2/) |
| Family | Gemini Decisions API (continues the Gemini Decision 1 line) |

## Highlights

- **Artificial Analysis Decision Index of 79**, 13 points above Gemini Decision 1's 66, tied for first with Fastino's GLiDE v1.3 (Google's announcement table).
- **End-to-end API latency of 120-170 ms**, which Google says is faster than Gemini Decision 1. A third-party report cites a 123 ms per-question average, against 211 ms for the previous generation.
- **Native multimodal input and 256K context.** Text, images, audio, video, and PDFs can all serve as the shared input, and one request can ask hundreds of yes/no, multiple-choice, or rubric questions about it.
- **Three practical gains.** Rule checks over long documents and conversation logs, image and video judgment (for example, an agent verifying screen state before it clicks), and tool selection and routing for agents.

## Benchmarks

| Benchmark | Gemini Decision 2 | Previous gen (Decision 1) | Competitor |
|---|---|---|---|
| Artificial Analysis Decision Index | 79 | 66 | Liquid d1.3-ultra 76; Perplexity Decider v1.3 70; TypeSafe Jev 1.14 66 |
| LongBench v2 | 64.0% | Not captured from the table | Not captured from the table |
| MMLU-Pro | 82.8% | Not captured from the table | Not captured from the table |
| Video-MME (no subtitles) | 84.0% | Not captured from the table | Not captured from the table |
| When2Call | 91.8% | Not captured from the table | Liquid d1.3-ultra 92.9% |
| RewardBench 2 | 84.0% | Not captured from the table | Liquid d1.3-ultra 85.5% |

:warning: Google's full evaluation table is an image. I only have the figures relayed by a third party (MLQ.ai), so every "previous gen" cell except the Decision Index is marked as not captured instead of guessed. The 79 is the figure in Google's table; I did not find Artificial Analysis's own page to confirm it. Wait for independent reproduction. Also note that Google lists the result as a tie for first, not a clear lead.

## Versus the Previous Generation and Competitors

The biggest gain over the previous generation is accuracy and speed together: the Decision Index goes from 66 to 79 while the price stays at $0.10 / $0. That is a more accurate model at no extra cost. Google says the largest gains are in multi-step reasoning, 256K long context, rubric scoring, multilingual understanding, and native multimodal tasks.

Against competitors, Decision 2 wins on multimodal and long-context work. MLQ.ai's account of the table shows it ahead on LongBench v2, MMLU-Pro, Global-MMLU-Lite (89.4%), MMMU-Pro (70.9%), and Video-MME. It trails on a few text-only suites. Liquid d1.3-ultra is higher on RewardBench 2 (85.5% vs 84.0%) and When2Call (92.9% vs 91.8%), and Perplexity Decider v1.3 leads Amazon ESCI at 62.8%. Overall it is a tie for first on the headline score, with wins and losses on individual tests.

Pricing did not move. At launch, Artificial Analysis placed Decision 1 mid-pack. Decision 2 uses accuracy to reach the top, so competition shifts from price to accuracy and latency.

## What It Means for Agent Development

A decision model takes the fixed-choice steps in an agent away from a generative LLM. Google's announcement lists three agent uses: verifying screen state before a click, deciding when to call a tool or escalate to deeper reasoning, and reranking candidate documents or products in one request.

- If you build a routing layer: turn "which model should handle this request" into a choice question, set a threshold on the confidence score, and escalate low-confidence cases to a larger model or a person.
- If you review documents or calls: run many rules against one PDF or audio file. The shared input is billed once, and audio does not need a speech-to-text step first.
- If you build RAG: rerank candidates in a single request instead of many generative relevance checks.
- Poor fit: tasks that need generated text, multi-turn dialogue, or chains of thought. Gemini for business on Google Cloud is also still in public preview, so assess it yourself before production use.

## Takeaway

Only about a month passed between Decision 1 (November) and Decision 2, with the price unchanged and the score up 13 points. Competition in this category has moved from "does it exist" to "how accurate and how fast." I only saw this score in Google's announcement and a third-party relay, so run it on your own data before adopting it. Decision 1 already showed a gap between vendor-reported and independent results.

## References

- [Google Blog: Gemini Decision 2, a frontier decision model (official announcement)](https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-decision-2/)
- [MLQ.ai: Google DeepMind releases Gemini Decision 2 with 120-170 ms latency (relays the evaluation table)](https://mlq.ai/news/google-deepmind-releases-gemini-decision-2-at-120-170ms-latency-scoring-79-on-artificial-analysis-index/)
- [TokenPost: Google DeepMind Announces Gemini Decision 2 (123 ms vs 211 ms per-question average)](https://www.tokenpost.com/news/technology/76300)
- [Google Developers on X: Gemini Decision 2 launch post](https://x.com/googledevs/status/2132957631488925981)
- [Gemini Decision 1 model card (previous generation, this site)](/posts/daily/2026-11-13-model-google-gemini-decision-1-en)

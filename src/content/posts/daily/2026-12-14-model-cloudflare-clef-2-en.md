---
title: "Model Card: Clef 2 (Cloudflare)"
date: 2026-12-14
category: daily
type: digest
tags: [ai-agent, model-release, daily, cloudflare, model-family-clef]
lang: en
description: "Cloudflare ships Clef 2, its second-generation open decision model: a Qwen4 MoE backbone, up to 32 images per request, the same $0.24/1M input-token price, and MMLU-Pro up from 66.0 to 91.0"
tldr: "Clef 2 (@cf/cloudflare/clef-2): Apache-2.0, 65,536-token context, $0.24/1M input tokens with no output charge; up to 32 images per request (Clef: 4), BFCL 99.4, MMLU-Pro 91.0 (Clef 66.0), PhishNChips 99.8, but ToolRet 65.3 is below Clef's 69.1. All scores are Cloudflare's own."
series:
  name: "AI Model Tracker"
  order: 130
glossary:
  - term: "Clef"
    def: "Cloudflare's open decision-model family. It generates no text; one forward pass returns a probability for every option of every typed question."
---

> :globe: [中文版](/posts/daily/2026-12-14-model-cloudflare-clef-2)

## Model Info

| Item | Value |
|---|---|
| Model ID | `@cf/cloudflare/clef-2` (Hugging Face: `Cloudflare/clef-2`; set the `model` field to `clef-2` when calling) |
| Vendor | Cloudflare (Workers AI) |
| Parameters | Not disclosed by Cloudflare; backbone is Qwen/Qwen4-35B-A3B (MoE, with vision encoder) plus a joint schema head |
| Context window | 65,536 tokens (Workers AI) |
| Input price (USD/1M tokens) | $0.24 |
| Output price (USD/1M tokens) | Not charged (the model returns probabilities, not text) |
| Open source | Yes (Apache-2.0) |
| Release date | 2026-12-11 (Hugging Face repo created 12-08) |
| Announcement | [Cloudflare Changelog: Introducing Clef 2](https://developers.cloudflare.com/changelog/post/2026-12-11-clef-2-workers-ai/) |
| Hugging Face | [Cloudflare/clef-2](https://huggingface.co/Cloudflare/clef-2) |
| Family | Clef, second generation (first generation: [model card: Clef](/posts/daily/2026-10-03-model-cloudflare-clef) (zh-TW only)) |

## Highlights

- **New backbone.** The first Clef was post-trained from Qwen3.8-27B. Clef 2 moves to a Qwen4-35B-A3B MoE backbone plus a joint schema head. One forward pass yields a logit for each allowed option of each question. There is no free-text generation and no output parsing.
- **Images per request go from 4 to 32.** One request can carry a whole set of product photos, document pages or screenshots and ask questions across them. For one answer per image, Cloudflare suggests at most 12 images per request. Clef 2 takes no audio or video; use Clef-omni for those.
- **Large jumps on reasoning.** MMLU-Pro 91.0 (Clef 66.0), MuSR 94.9 (83.8), When2Call 96.7 (72.5). On classification, PhishNChips 99.8 (79.4) and Amazon ESCI 72.9 (57.4).
- **Faster.** Cloudflare quotes about 100 ms for a typical request. On the eight benchmarks with the longest inputs, Clef 2 is 1.9x to 2.7x faster than Clef (ToolRet median 677 ms vs 1,802 ms).

## Benchmarks

| Benchmark | Clef 2 | Clef | Best competitor |
|---|---|---|---|
| BFCL (case exact) | 99.4 | 98.5 | Clef-flash 98.8; Baseten Bison 1 98.1 |
| MMLU-Pro (accuracy) | 91.0 | 66.0 | Jev 1.14 82.1 |
| When2Call (accuracy) | 96.7 | 72.5 | Baseten Bison 1 94.0 |
| PhishNChips (accuracy) | 99.8 | 79.4 | Baseten Bison 1 98.1 |
| ToolRet (nDCG@10) | 65.3 | 69.1 | Baseten Bison 1 72.9 |
| Home appliances (case exact) | 87.5 | 80.7 | Baseten Bison 1 100.0 |

:warning: All numbers are Cloudflare's own. Clef 2 was scored on each benchmark's public test set; other models' scores come from publicly reported results, except Jev 1.14 on the workflow evals, which Cloudflare ran with TypeSafe's open-source harness. No independent replication exists yet. In the table above, ToolRet is lost to both Clef and Baseten Bison 1, and Home appliances to Baseten Bison 1's 100.0.

## Versus the Previous Generation and Competitors

Against Clef, the biggest gains are in reasoning and classification: MMLU-Pro is up 25 points and PhishNChips up 20.4. That fixes the first generation's weak spot. Clef lost to Jev on multi-step reasoning benchmarks such as BBH and MMLU-Pro. On Cloudflare's 12-benchmark shortlist, Clef 2 now scores above Jev 1.14 on every one. Two scores moved the other way: ToolRet fell from 69.1 to 65.3 and BRIGHT from 47.5 to 47.2, so tool retrieval and retrieval-style tasks did not improve with the rest.

Against other decision models, Clef 2 is first on 9 of the 12. It loses ToolRet and Home appliances to Baseten Bison 1 and BRIGHT to Perplexity Decider v1.3. Cloudflare also compared it with decision models from OpenAI, Microsoft and Google using the Decision Score, which rewards correct answers and penalizes confident mistakes. Clef 2 scores 99.5 on When2Call, 95.2 on EvalSafe-O*NET and 60.1 on HLE, against 79.5, 85.2 and 42.6 for OpenAI GPT-6 Luna (Decisions). On TypeSafe's workflow evals it wins three of four workflows, but its customer-service exact-action score of 74.5 is below Clef's 76.3 and Jev 1.14's 78.3.

Pricing does not change: $0.24 per 1M input tokens, free output, and the same 64-question limit. Accuracy and speed improve at no extra cost. Migrating from Clef means changing the model ID to `@cf/cloudflare/clef-2` and setting `model` to `clef-2`.

## What It Means for Agent Development

A decision model is still a routing and judgment layer inside an agent, not a replacement for a generative LLM. Clef 2 widens what that layer can take in.

- If you build product review, document compliance or screenshot checks: ask all 32 images in one call instead of one call per image. For per-image answers, keep batches to 12 or fewer.
- If your agent must decide whether to call a tool: When2Call 96.7 and BFCL 99.4 are top scores in this comparison. Put it in front of the tool call as a gate; its output is a probability, so code can branch on a threshold.
- If your bottleneck is retrieving from a large tool catalog (picking candidates from hundreds of tools): ToolRet is lower than the first generation, and Baseten Bison 1's 72.9 is higher. Do not swap models on BFCL alone.
- Not a fit: audio or video input (use Clef-omni), free-text answers, or purchasing decisions that treat vendor numbers as final. Measure on your own data first.

## Takeaway

I expected a backbone swap to improve everything. Clef 2's tables show reasoning and classification jumping while tool retrieval slips slightly. For decision models, read version upgrades benchmark by benchmark; "most accurate" in the headline is not enough.

## References

- [Cloudflare Changelog: Introducing Clef 2: our most accurate decision model, now on Workers AI](https://developers.cloudflare.com/changelog/post/2026-12-11-clef-2-workers-ai/)
- [Cloudflare Workers AI docs: clef-2 model page (context window, pricing)](https://developers.cloudflare.com/workers-ai/models/clef-2/)
- [Hugging Face: Cloudflare/clef-2 (model card, backbone, license, Decision Index comparison)](https://huggingface.co/Cloudflare/clef-2)
- [Cloudflare Blog: Introducing Clef (first generation)](https://blog.cloudflare.com/clef-decision-models/)
- [Model card: Clef (Cloudflare)](/posts/daily/2026-10-03-model-cloudflare-clef) (zh-TW only)

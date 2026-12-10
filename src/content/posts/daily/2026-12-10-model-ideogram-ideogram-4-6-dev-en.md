---
title: "Model Card | Ideogram 4.6 Dev"
date: 2026-12-10
category: daily
type: digest
tags: [ai-agent, model-release, daily, ideogram, model-family-ideogram]
lang: en
description: "Ideogram 4.6 Dev is a 9.3B open-weights image editing model (flow-matching transformer): one sentence changes one thing and keeps the rest, 12-step generation with no classifier-free guidance, quantized weights fit a single 24 GB GPU. Weights under a Non-Commercial agreement, free for businesses under $1M a year; code Apache-2.0"
tldr: "Ideogram 4.6 Dev is the 9.3B open-weights image editing model Ideogram released on December 9: prompts are encoded by Qwen3-VL-8B-Instruct (hidden states from 13 intermediate layers are joined per token), generation is 12-step flow matching, reference images share one sequence with text and output, and the quantized weights fit a single 24 GB GPU. On Rapidata's multi-step edit leaderboard (Dec 8) the #1 entry is the hosted Precise Edit mode — the official page itself notes the Dev weights will score differently."
series:
  name: "AI Model Tracker"
  order: 126
glossary:
  - term: "Ideogram"
    def: "An image-generation company known for text rendering and image editing; the 4.x generation focuses on precise multi-step edits"
---

> :globe: [中文版](/posts/daily/2026-12-10-model-ideogram-ideogram-4-6-dev)

## Model information

| Item | Value |
|---|---|
| Model ID | `ideogram-ai/Ideogram-4.6-dev` (Hugging Face) |
| Vendor | Ideogram |
| Parameters | 9.3B |
| Context window | N/A (image model; reference images up to 20,480 tokens) |
| Input pricing (USD/1M tokens) | N/A (open weights, self-hosted; hosted 4.6 API pricing not found on the official page) |
| Output pricing (USD/1M tokens) | N/A |
| Open weights | Yes (weights under the Ideogram 4.6 Non-Commercial agreement, free under $1M annual revenue; code Apache-2.0) |
| Release date | 2026-12-09 |
| Official announcement | [Ideogram: Ideogram 4.6 Dev](https://ideogram.ai/models/4.6-dev) |
| HuggingFace | [ideogram-ai/Ideogram-4.6-dev](https://huggingface.co/ideogram-ai/Ideogram-4.6-dev) (plus an official ComfyUI repackaging, published 2026-12-07) |
| Family | Ideogram 4.6 |

## Capability highlights

- **One sentence changes one thing, the rest stays**: the official pitch is precise editing — describe one change ("change the coat to deep green, keep everything else the same") and the model makes only that change, preserving composition and the rest of the pixels. That is the foundation of multi-step editing workflows (restyle, re-pose and re-light the same image in sequence).
- **Text encoder taps intermediate layers**: prompts are read by Qwen3-VL-8B-Instruct, and hidden states from 13 intermediate layers of the text encoder are joined into each text token, so every token carries both wording and meaning. The architecture is a flow-matching transformer with 34 single-stream layers.
- **12 steps, no classifier-free guidance**: generation repeats 12 steps from noise to finished image with no CFG, keeping the inference path short. Resolution goes up to 4096 × 4096, sides 256–8,192 in multiples of 16, aspect ratios up to 6:1.
- **Reference images share the sequence**: several reference images, text and the output share one sequence (reference images up to 20,480 tokens), so an edit can be conditioned on multiple references at once.
- **Runs on one GPU**: bf16, fp8 and nf4 quantized weights are provided, and the whole model fits on a single 24 GB GPU. `run_inference.py` does an edit in one command, with images and prompts staying on your machine. The built-in Magic Prompt rewrites your prompt with a local model that needs no API key; `--no-magic-prompt` sends your wording exactly as written.

## Benchmark performance

The leaderboard cited on the official page is Rapidata's Multi-step Image Edit (2026-12-08):

| Benchmark | Score | Previous generation | Strongest competitor |
|---|---|---|---|
| Rapidata Multi-step Image Edit (relative score) | 1,818 ±29 (hosted 4.6 Precise Edit) | Ideogram 4.5: 1,799 ±27 (hosted) | Seedream 5.5: 1,729 ±26 |

**Important caveat**: the #1 entry is the hosted Ideogram 4.6 Precise Edit mode, and the official page states that this mode adds systems not present in the open release, so 4.6 Dev's actual scores will differ. What the table supports is only "the 4.6 family leads the multi-step editing board," not "the open weights are the leaderboard topper."

## Comparison with the previous generation and competitors

The biggest step over the previous generation (4.5) is the editing-precision positioning: 4.6 shifts the pitch from generation to multi-step editing. On the board the lead is small (1,818 vs 1,799, with ±29 and ±27 error bars overlapping); the real differentiation is the product form — full weights open, single-GPU capable, runnable offline locally — which hosted APIs cannot offer.

Against competitors: Seedream 5.5, FLUX 3 Image and Nano Banana 3 all sit in the same multi-step editing top five, but mostly as hosted services. Among the top five, 4.6 Dev is one of the few with fully open weights (FLUX 3.1 Image ranks sixth on the same board). Licensing is the practical gate: the weights ship under a Non-Commercial agreement, teams over $1M annual revenue need a separate license, and only the code is Apache-2.0 — check the weights agreement before any commercial use, not just the repo's code license.

## Significance for agent development

For agents, image editing matters not as "generate a pretty picture" but as controllability: one natural-language instruction, one localized change, everything else preserved — exactly tool-call semantics: explicit parameters, predictable results, composable multi-step iteration. Teams building design agents (marketing assets, poster iteration, e-commerce retouching) can decompose editing into a chain of auditable tool calls instead of regenerating the whole image each time and hoping the composition survived.

If you are building an agent product: wire 4.6 Dev in as a local editing engine — single 24 GB GPU, no API-key dependency, pixels never leave the machine, which helps where client materials are privacy-sensitive. But the Precise Edit leaderboard result does not belong to these weights; validate quality on representative cases yourself before promising it to clients. Pure generation from scratch works too, but it is not this release's focus.

## What I learned today

I used to assume open image models compete on "whose pictures are prettier." This release moves the axis to "whose edits are more controllable": a multi-step editing leaderboard, change-one-thing-keep-the-rest, reference images sharing the sequence. For agents, controllability beats generation — a tool does not need to be stunning, it needs to be predictable.

## References

- [Ideogram official: Ideogram 4.6 Dev (9.3B, architecture, licensing and the Rapidata board)](https://ideogram.ai/models/4.6-dev)
- [Hugging Face: ideogram-ai/Ideogram-4.6-dev (weights and license)](https://huggingface.co/ideogram-ai/Ideogram-4.6-dev)
- [Hugging Face: ideogram-ai/Ideogram-4.6-dev-Comfy (official ComfyUI repackaging)](https://huggingface.co/ideogram-ai/Ideogram-4.6-dev-Comfy)
- [Rapidata: Multi-step Image Edit Leaderboard](https://www.benchmark.ai/multi-step-image-edit)

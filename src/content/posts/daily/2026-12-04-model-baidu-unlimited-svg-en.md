---
title: "Model Card: Baidu Unlimited-SVG"
date: 2026-12-04
category: daily
type: digest
tags: [ai-agent, model-release, daily, baidu, model-family-unlimited-svg]
lang: en
description: "Baidu quietly uploaded Unlimited-SVG and only announced it 14 hours later — 3.3B parameters, ~0.5B active, compressing a 2048×2048 image into 1024 vision tokens before redrawing it as a grouped SVG, with zero published benchmarks so far"
tldr: "Baidu Unlimited-SVG: a 3.3B-total-parameter MoE model (64 routed experts + 2 shared experts, 6 routed experts active per token, ~0.5B active total) with a 32,768-token context, MIT licensed, announced 2026-12-01 (the weights were quietly uploaded about 14 hours earlier). It compresses a 2048×2048 image into 1024 vision tokens, then generates a semantically grouped SVG (the official demo has 19 <g> elements, 16 of them named). Baidu claims it stays real-time past 10,000 SVG tokens, but there's no technical report, no benchmark of any kind, no throughput numbers, no training-data disclosure, and no third-party reproduction as of this post."
series:
  name: "AI Model Tracker"
  order: 120
glossary:
  - term: "Unlimited SVG"
    def: "An open-weights vision-language model released by Baidu that redraws images as semantically grouped, editable SVG vector code; its visual-compression front end is built on DeepSeek-OCR"
  - term: "DeepSeek-OCR"
    def: "A document-recognition technique from DeepSeek built around DeepEncoder, which compresses a high-resolution image into very few vision tokens before a language model decodes it; Unlimited-SVG reuses this compression design directly"
---

> :globe: [中文版](/posts/daily/2026-12-04-model-baidu-unlimited-svg)

## Model Details

| Field | Value |
|---|---|
| Model ID | `baidu/Unlimited-SVG` |
| Vendor | Baidu |
| Parameters | 3.3B total (Hub reports 3,336,106,240) / ~0.5B active (MoE: 64 routed experts + 2 shared experts, 6 routed experts active per token) |
| Context Window | 32,768 tokens (set in `config.json`, matching the `--max-model-len 32768` used in Baidu's own vLLM serving example; no separate training or recommended-use limit is documented) |
| Input Price (USD/1M tokens) | Not applicable (open-weights, local-inference only — no official API, no metered playground, no pricing page) |
| Output Price (USD/1M tokens) | Not applicable (same as above) |
| Open Source | Yes (MIT for both code and weights; no gating, no acceptable-use policy attached) |
| Release Date | 2026-12-01 (announced by Baidu's official X account `@Baidu_Inc` at 02:43 UTC; the code and weights had already been quietly pushed to Hugging Face under the same repo name about 14 hours earlier) |
| Official Announcement | [Unlimited SVG Works project page](https://unlimited-svg.github.io/) |
| HuggingFace | [baidu/Unlimited-SVG](https://huggingface.co/baidu/Unlimited-SVG) |
| Family | Unlimited SVG (a standalone Baidu project, not an extension of the ERNIE line; architecture is a DeepSeek-VL2 multimodal wrapper around a DeepSeek-V2-style MoE, with a 129,280-token vocabulary inherited from the DeepSeek lineage) |

## Capability Highlights

- Visual-prefix compression: using a DeepEncoder derived from DeepSeek-OCR, it compresses a full 2048×2048 image into just 1,024 vision tokens, sharply shortening the visual prefix the decoder has to work through
- Sparse activation: 6 of 64 routed experts fire per token (plus 2 always-on shared experts), which Baidu converts to roughly 0.5B active parameters, and it claims this stays "real-time" past 10,000 generated SVG tokens — though no tokens-per-second figure or test hardware has been published
- Output comes with semantic grouping rather than a flat pile of paths: the official demo is a night-street-scene SVG (728×486 viewBox, 353 paths, 19 `<g>` groups, 16 of them named — e.g. `curved-glass-towers`, `traffic-and-vehicles`, `light-trails`) — evidence the model decides "this cluster is a glass tower, that one is a streetlight" before it writes anything out
- The project page directly name-checks GPT-6.2 Astra, Claude Fable 5.2, and Gemini 4 Argon, claiming this level of image-to-SVG projection "has so far been within reach only of frontier models" and is now done with 0.5B active parameters — that's Baidu's own positioning statement, not a benchmark score

```flow-diagram
{
  "title": "Unlimited-SVG's two-sided squeeze: compress the input hard, then decode with sparse activation",
  "lang": "en",
  "width": 760,
  "height": 200,
  "nodes": [
    {"id": "img", "label": "2048×2048\nimage", "x": 90, "y": 100, "w": 120},
    {"id": "enc", "label": "DeepEncoder\n→1024 tokens", "x": 310, "y": 100, "shape": "chip", "w": 170},
    {"id": "dec", "label": "MoE decoder\n~0.5B active", "x": 540, "y": 100, "shape": "chip", "w": 170, "tone": "accent"},
    {"id": "svg", "label": "Grouped\nSVG", "x": 700, "y": 100, "w": 110}
  ],
  "edges": [
    {"from": "img", "to": "enc", "step": 1},
    {"from": "enc", "to": "dec", "step": 2},
    {"from": "dec", "to": "svg", "step": 3}
  ],
  "steps": [
    "The original 2048×2048 image goes into DeepEncoder",
    "DeepEncoder compresses it to 1,024 vision tokens and passes them to the MoE decoder",
    "6 of 64 routed experts plus 2 shared experts decode it, about 0.5B active parameters, outputting a semantically grouped SVG"
  ]
}
```

## Benchmark Results

:warning: As of this post, Baidu has published **no benchmark of any kind, no technical report, no throughput numbers, and no training-data disclosure**. The "Paper & Citation" section of the project page still just says "Technical report coming soon." The table below lists the spec numbers that are publicly stated on the official model card and project page — they are specs, not capability scores, and cannot be compared directly to other models' benchmark results:

| Item | Value | Note |
|---|---|---|
| Visual-prefix compression ratio | 2048×2048 image → 1,024 vision tokens | Official claim, reusing the DeepSeek-OCR DeepEncoder design |
| Active parameters | ~0.5B per token | 6-of-64 routed experts + 2 shared experts, consistent with `config.json` |
| Claimed generation length | "Real-time past 10,000 SVG tokens" | Official wording; no tokens/sec figure, no hardware spec, no repeat-loop failure rate given |
| Accuracy / structural evaluation | None | No benchmark for SVG structure, path accuracy, or rendered visual similarity; no third-party reproduction, no independent speed test |

## Comparison with Prior Versions and Competitors

There's no prior version to compare — this is the first project Baidu has shipped under this name. The comparison with competitors currently sits at the level of a positioning statement only: the project page lists GPT-6.2 Astra, Claude Fable 5.2, and Gemini 4 Argon as reference points, claiming these closed frontier models were previously the only systems able to do "full-scene redrawing into structured SVG," and that Unlimited-SVG does the same with far fewer active parameters. But that comparison list is the authors' own framing — neither the model card nor the project page attaches any score that turns it into a measured result, and it should be read separately from the technical evaluation above.

Architecturally, Unlimited-SVG continues DeepSeek-OCR's visual-compression approach (DeepEncoder squeezing a high-resolution image into very few vision tokens), paired with a DeepSeek-V2-style MoE decoder; the vocabulary is also inherited directly from the DeepSeek family. Compared with a conventional VLM that needs a full sequence of visual tokens, this "compress the input hard, then activate sparsely on decode" combination is the technical precondition that makes very long SVG generation feasible at all — though that precondition itself has no independent speed measurement behind it either.

## What This Means for Agent Development

Turning screenshots, scanned diagrams, or whiteboard photos into semantically grouped, editable vector graphics has long been an open-weights gap in document-automation and UI/UX tooling. Unlimited-SVG is currently one of the few open-weights models claiming "full-scene redrawing" rather than simple logo vectorization.

- If you're building a document-conversion or chart-digitization agent: right now this is a "test it on your own images first" situation — there's no published structural-accuracy or rendering-similarity number to extrapolate from, and the model card itself admits a failure mode in its temperature guidance ("natural scenes at low temperature tend to produce repeating loops")
- If you're building a vision-grounding agent that needs precise geometric positioning: SVG output carries coordinates and group semantics, which in theory suits verifiable spatial reasoning better than plain-text descriptions — but there's only one official curated example to go on, and that example was already swapped out once on the day of the announcement, so the sample size is essentially zero
- Not a fit for: any production pipeline that needs a throughput or SLA guarantee upfront — there's no API, no pricing, and Baidu's own vLLM recipe requires manually editing module-level constants in an already-installed library file just to get it running. This is a research-grade release, not a supported product

## Today's Takeaway

This release is a reminder that the blanks on a model card are themselves a signal: no technical report, no throughput numbers, no third-party evaluation don't mean the model lacks capability — they mean there's currently no shortcut to answering "can this go into production," short of running a hundred of your own images through it. The more an announcement reads like a launch event — name-checking frontier models directly — the more those unfilled blanks are worth taking seriously.

## References

- [Unlimited SVG Works official project page](https://unlimited-svg.github.io/)
- [baidu/Unlimited-SVG · Hugging Face model card](https://huggingface.co/baidu/Unlimited-SVG)
- [baidu/Unlimited-SVG · GitHub README](https://github.com/baidu/Unlimited-SVG)
- [ERNIE Unlimited SVG: now officially out, still no benchmarks (OrcaRouter, with a line-by-line config.json review) (in Mandarin)](https://www.orcarouter.ai/zh-TW/blog/unlimited-svg-quiet-baidu-release)
- [Unlimited-SVG: Baidu Raster-to-SVG Model (explainx.ai)](https://explainx.ai/blog/baidu-unlimited-svg-image-to-svg-moe-december-2026)
- [Baidu's Unlimited SVG Turns Any Image Into Editable Vector Code (AlphaSignal)](https://alphasignal.ai/news/baidu-s-unlimited-svg-turns-any-image-into-editable-vector-code)

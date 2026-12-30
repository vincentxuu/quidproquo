---
title: "Model Card | FLUNG 8B"
date: 2026-12-06
category: daily
type: digest
tags: [ai-agent, model-release, daily, black-forest-labs, model-family-flung]
lang: en
description: "Black Forest Labs, the team behind the FLUX image models, steps outside image generation with its first language model, FLUNG 8B — it brings flow matching to text generation, denoising a 128-token block in parallel, with distillation reaching up to 13x speedups. It's research-only, though, and the training sequence length tops out at 5,120 tokens"
tldr: "FLUNG 8B: Black Forest Labs' first language model, using flow matching to denoise a 128-token block in parallel instead of writing one token at a time — the default sampler produces 4.8 tokens per forward pass, and distillation reaches up to 13x speedups. It matches or beats LLaDA-8B and Dream-7B, trained on 2x to 18x more data, on GSM8K and MATH, but trails clearly on code generation, trains on sequences no longer than 5,120 tokens, and is licensed CC BY-NC 4.0 for non-commercial research only."
series:
  name: "AI Model Tracker"
  order: 122
glossary:
  - term: "Language Flow Model"
    def: "A language model trained with flow matching — the continuous-time generative technique behind image models like FLUX. Instead of writing text one token at a time, it treats a whole block of tokens as a noisy signal and refines the entire block together over several steps"
---

> :globe: [中文版](/posts/daily/2026-12-06-model-black-forest-labs-flung-8b)

## Model Info

| Field | Value |
|---|---|
| Model ID | `black-forest-labs/flung-8b` (Hugging Face; a research release with no commercial API) |
| Vendor | Black Forest Labs (the team behind the FLUX image models, co-founded by former Stability AI core members including Robin Rombach) |
| Parameters | 7.9B (9.0B including embeddings) |
| Context Window | Trained on sequences up to 5,120 tokens (pre-trained at 2,048 tokens, extended to 5,120 during mid-training; no further length extrapolation) |
| Input Pricing (USD/1M tokens) | No official API; released free under CC BY-NC 4.0 for non-commercial research only |
| Output Pricing (USD/1M tokens) | Same as above — no official API, not licensed for commercial use |
| Open Source | Yes (CC BY-NC 4.0; commercial use and production deployment are prohibited) |
| Release Date | 2026-12-04 |
| Official Announcement | [BFL Research: FLUNG](https://bfl.ai/research/flung), [arXiv:2612.06003](https://arxiv.org/abs/2612.06003) |
| HuggingFace | [black-forest-labs/flung-8b](https://huggingface.co/black-forest-labs/flung-8b) |
| Family | FLUNG (Black Forest Labs' first language model, bringing the flow matching behind FLUX's image generation into text) |

## Capability Highlights

- Instead of generating tokens one at a time, FLUNG treats a 128-token block as a single unit to denoise in parallel: the default sampler produces 4.8 tokens per forward pass on average, and 6.5 tokens with 32 steps plus early stopping — within 2 points of full 64-step denoising on every benchmark
- A controlled comparison at 1B scale (identical data, tokenizer and training budget) shows that under aggressive parallel decoding (few steps), flow matching degrades less than discrete diffusion trained on the same objective as LLaDA, holding generation quality better
- Distillation (guidance distillation followed by flow-map step distillation) reaches speedups of up to 13x over the full model
- Trained on only 1T tokens of open-source data, it matches or beats LLaDA-8B and Dream-7B — trained on 2.3x and 18x more data respectively — on GSM8K and MATH

## Benchmark Results

| Benchmark | FLUNG 8B (1T tokens) | LLaDA-8B (2.3T tokens) | Dream-7B (18.6T tokens) |
|---|---|---|---|
| GSM8K (4-shot) | 74.2 | 70.3 | 77.2 |
| MATH (4-shot) | 39.7 | 31.4 | 39.6 |
| HumanEval (0-shot) | 41.5 | 35.4 | 57.9 |
| MBPP (4-shot) | 35.6 | 40.0 | 56.2 |

These are the paper's Table 1 numbers for the pre-trained-only models (before chat/instruction fine-tuning). FLUNG, LLaDA-8B and Dream-7B are all discrete diffusion or flow models; Dream-7B is initialized from Qwen2.5, which was itself pre-trained on 18T tokens, so it starts from a stronger base than the other two.

## Comparison with Previous Generation / Competitors

This is Black Forest Labs' first language model, so there's no previous generation to compare against — the relevant peers are other non-autoregressive models, LLaDA-8B and Dream-7B. FLUNG matches or beats LLaDA-8B on GSM8K and MATH while using far less training data (1T vs. 2.3T), but trails Dream-7B clearly on code generation (HumanEval, MBPP); the paper itself notes that Dream starts from a Qwen2.5 checkpoint already pre-trained on 18T tokens, so that comparison isn't apples to apples.

The paper is also direct about a bigger caveat: in the same controlled 1B-scale comparison (same data, tokenizer, training budget), a standard autoregressive model leads every diffusion or flow model on all seven tasks tested. In other words, FLUNG's pitch isn't "better quality" — it's "loses less quality than discrete diffusion under aggressive parallel decoding." That's a technical trade of some quality for decoding parallelism, not a new state-of-the-art language model. It isn't a commercial product either: CC BY-NC 4.0 restricts it to non-commercial research, and there's no official API to compare pricing against.

## Implications for Agent Development

If you care about inference latency and parallel throughput: FLUNG demonstrates that flow matching holds up better than discrete diffusion under aggressive parallel decoding. It's worth watching whether Black Forest Labs or other teams scale this approach up to something commercially usable — but this particular 8B model is a CC BY-NC 4.0 research release, not something you can ship in a product today.

If you're building an agent that needs long context (RAG, long-document analysis, multi-turn memory): FLUNG trains on sequences up to only 5,120 tokens, a fraction of the million-token context windows common in mainstream open models — it's not a fit for these use cases.

Not a fit: any scenario that needs high-precision code generation (it trails Dream-7B clearly on HumanEval and MBPP); any commercial or production deployment (the license prohibits it); and any scenario that needs long context.

## Today's Takeaway

I'd assumed there were only two ways to speed up LLM inference: quantization/distillation (which doesn't change how generation works) and discrete diffusion (denoising a whole span at once, often at a real quality cost). FLUNG points to a third path — taking the flow matching already proven in image models like FLUX and applying it directly to text, where it holds up better than discrete diffusion under the same push for parallel decoding. It's a reminder that a generative technique validated in one modality doesn't stay confined to it; methods from image and video generation are now flowing back into text generation.

## References

- [BFL Research: FLUNG — Towards Training Your Language Flow Model from Scratch](https://bfl.ai/research/flung)
- [Hugging Face: black-forest-labs/flung-8b](https://huggingface.co/black-forest-labs/flung-8b)
- [arXiv:2612.06003 — Towards Training Your Language Flow Model from Scratch](https://arxiv.org/abs/2612.06003)
- [Reddit r/StableDiffusion thread: Black Forest Labs released their first LLM "FLUNG-8b"](https://www.reddit.com/r/StableDiffusion/comments/1ycvrw2/black_forest_labs_released_there_first_llm_flung8b/)
- [explainx.ai: FLUNG 8B overview](https://explainx.ai/blog/black-forest-labs-flung-8b-language-flow-model-december-2026)

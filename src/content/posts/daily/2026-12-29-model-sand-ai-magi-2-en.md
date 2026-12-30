---
title: "Model Card: MAGI-2"
date: 2026-12-29
category: daily
type: digest
tags: [ai-agent, model-release, daily, sand-ai, video-generation, model-family-magi]
lang: en
description: "Sand.ai open-sources the MAGI-2 base model: a 482B-parameter joint audio-video MoE (about 27B active per token) that samples in 16 steps without CFG, but needs eight ~240GB GPUs and a separate license for commercial use"
tldr: "MAGI-2 (sand-ai/MAGI-2): 482B total parameters, about 27B active per token, generates video and stereo audio in one pass. The open release outputs 540p or 720p at 25 or 12.5 fps, 16 sampling steps, no CFG. The MAGI Model Community License v1.0 allows free non-commercial use, requires a separate license for commercial use and bans training other models on its outputs. Inference needs eight GPUs with about 240GB each, so most teams will use a hosted API such as fal."
series:
  name: "AI Model Tracker"
  order: 152
glossary:
  - term: "MAGI"
    def: "Sand.ai's audio-video generation model family; MAGI-2 uses a single diffusion transformer with Multi-Head Latent MoE to generate video and sound together"
  - term: "Multi-Head Latent MoE"
    def: "A mixture-of-experts design that splits each token into several heads, each with its own router and expert pool, so cross-device communication does not grow with top-k"
---

> :globe: [中文版](/posts/daily/2026-12-29-model-sand-ai-magi-2)

## Model Info

| Item | Value |
|---|---|
| Model ID | HF: `sand-ai/MAGI-2` (diffusion transformer weights); fal endpoints `sand-ai/magi-2/text-to-video`, `image-to-video`, `reference-to-video` |
| Vendor | Sand.ai |
| Parameters | HF card: 482B total, about 27B active per token; the launch post says 480B and about 28B active; roughly 4T pre-training tokens |
| Context window | Not applicable (video generation; video, audio and text tokens share one sequence) |
| Input price (USD/1M tokens) | Not applicable |
| Output price (USD/1M tokens) | Not applicable (fal bills per generated second; see each endpoint page. The sources I read give no figure.) |
| Open source | Yes (MAGI Model Community License v1.0: free non-commercial, separate license for commercial use) |
| Release date | 2026-11-24 (flagship launch, hosted); 2026-12-28 (base-model weights open-sourced, UTC) |
| Announcement | [MAGI-2: A 480B Frontier Video Generation Model](https://sand.ai/blog/magi-2/) |
| HuggingFace | [sand-ai/MAGI-2](https://huggingface.co/sand-ai/MAGI-2) |
| Family | MAGI (MAGI-2 Preview shipped in August 2026: about 114B total, about 6B active) |

Today's event is the weights release, not a first launch. Sand.ai shipped the hosted model on November 24 and announced the open base model on X on December 28, with GitHub and Hugging Face links. The specs differ between the two. The launch post describes 30 seconds at 1080p and 25 fps, which is the base model plus a 1080p upscaler. The HF repository holds the base diffusion transformer, which outputs 540p or 720p at 25 or 12.5 fps; its component list has no 1080p upscaler.

## Highlights

- **Video and sound in one pass**: video, audio and text tokens sit in one sequence on a shared timeline, so dialogue (with lip-sync), ambient sound and music come from the same backbone rather than being dubbed afterwards.
- **Three input modes**: text-to-video (T2V), text plus first frame (I2V), and text plus reference images, videos and audio (R2V). The hosted version accepts up to 20 references (10 images, 5 videos, 5 audio clips).
- **Short sampling**: 16 denoising steps with no classifier-free guidance, which the official X post lists as a headline feature.
- **4x scale-up**: from about 114B total (about 6B active) in Preview to the 480B class, with roughly 3x the pre-training data. Sand.ai self-reports the four-task average Elo on Artificial Analysis Video Arena v2.1 rising from 998.5 to 1150.3 (+151.8).

## Benchmarks

| Benchmark | MAGI-2 | Predecessor (MAGI-2 Preview) | Best competitor |
|---|---|---|---|
| AA Video Arena v2.1 four-task average Elo (I2V, I2V-Silent, T2V-Silent, T2V) | 1150.3 | 998.5 | None (no competitor scores in the launch post or in the sources I found) |
| Sampling steps | 16, no CFG | n/a | n/a |
| 10 s, 720p, 25 fps on 8x B300 (vLLM-Omni, BF16) | about 113 s (FlashInfer BF16); about 112 s with NVFP4 experts | n/a | n/a |

The Elo figure is self-reported in Sand.ai's launch post, and I did not cross-check it on the Artificial Analysis site. It compares MAGI-2 only with its own Preview and gives no ranking against other video models, so the table cannot answer whether it is the best. The speed numbers come from one timed run per configuration by the vLLM team, who say not to read the 1.78-second gap as a stable speedup.

## Versus the Predecessor and Competitors

**The biggest gain over Preview is scale and data.** Total parameters grew from about 114B to the 480B class, active parameters from about 6B to about 28B, and training data about 3x. Sand.ai says this removed many low-level structural failures (extra fingers, motion collapse) during pre-training, so post-training could focus on lighting and materials. It also admits a cost. After fine-tuning on a few thousand curated clips, the visual reasoning (sudoku, mazes), implicit story completion and cross-lingual dialogue seen in pre-training became harder to elicit. They compare this to the alignment tax in LLMs.

**I could not compare it with competitors this time.** The launch post gives no rankings against other models, and I found no independent side-by-side tests. What is clear is the engineering bet. Multi-Head Latent MoE splits each token into 16 heads, each choosing 8 of 256 experts, so a token activates 128 of 4,096 experts in a layer, and cross-GPU traffic does not grow with top-k. The goal is multi-node throughput, not just image quality.

**Pricing.** Open weights have no per-token price. The hosted version on fal is billed per generated second with no minimum; the exact rate is on each endpoint page, and I did not capture a number, so I do not state one. For self-hosting, the cost is the hardware, covered next.

## What It Means for Agent Development

For an agent, MAGI-2 is a heavy tool, not a model you run casually. The HF repository says inference needs eight GPUs with about 240GB of memory each: about 146GB of BF16 weights per card and a peak near 195GB, so 80GB and 141GB cards cannot hold it. vLLM-Omni added day-0 support and showed routed experts quantized to NVFP4 cutting peak memory per GPU on 8x B300 from 173.42 GiB to 89.41 GiB (-48.4%) with almost no change in generation time. The RGB error rose from 1.44 to 7.23, and they did not score audio or lip-sync.

- If you are building a media-content agent (short clips, ads, storyboard previews): call MAGI-2 as a hosted endpoint such as fal. Let the agent write timeline-aware prompts (the official prompt guide puts camera, action and sound on one timeline) instead of running an eight-GPU cluster.
- If you plan to self-host: read the license first. Non-commercial use is free. Any for-profit use, internal evaluation included, needs a separate written license. Weights and outputs cannot be used to train, fine-tune or distill other models, which rules out generating synthetic data for your own video model.
- Poor fit: interactive scenarios needing fast responses (10 seconds of video takes about two minutes on 8x B300) and anything needing 1080p (the open repository tops out at 720p; the 1080p upscaler is in the hosted version).

## Takeaway

I assumed "open source" meant usable commercially and distillable. MAGI-2's weights are public, but the license blocks commercial use and distillation, and the hardware bar is eight 240GB-class GPUs. What opened up is access for research and non-commercial work, not production use. When reading an open-model card, check the license and minimum hardware before the scores.

## References

- [MAGI-2: A 480B Frontier Video Generation Model (Sand.ai launch post, 2026-11-24)](https://sand.ai/blog/magi-2/)
- [sand-ai/MAGI-2 model page and README (Hugging Face): specs, hardware, license](https://huggingface.co/sand-ai/MAGI-2)
- [Sand.ai official X post: MAGI-2 base model open-sourced (2026-12-28)](https://x.com/SandAI_HQ/status/2137579376325886436)
- [MAGI-2 on vLLM-Omni: Day-0 Support for OpenSource Largest MoE Diffusion Model (vLLM blog, 2026-12-29)](https://vllm.ai/blog/2026-12-29-magi2-day0)
- [Magi 2 on fal: endpoints and per-second billing](https://fal.ai/magi-2)
- [Sand.ai website](https://sand.ai/)

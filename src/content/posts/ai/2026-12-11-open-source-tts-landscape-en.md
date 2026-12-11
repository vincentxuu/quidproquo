---
title: "The 2026 Open-Source TTS Landscape: Fish S2, CosyVoice, IndexTTS, and OmniVoice"
date: 2026-12-11
type: deep-dive
category: ai
tags: [tts, text-to-speech, voice-cloning, open-source]
lang: en
tldr: "Open-source Chinese TTS now tops out at Fish Audio S2 (0.54% CER on the SEED Chinese leaderboard), but the Mac reality is a different table: MLX-proven models are Qwen3, VoxCPM2, and Breeze; VoxCPM2 and CosyVoice carry Apache 2.0, while IndexTTS has a revenue threshold in its Chinese license — check licensing before downloading."
description: "Part 7 of the Chinese Voice Generation series: the 2026 open-source TTS landscape across benchmarks, licensing, and Apple Silicon feasibility, ending with the one untested MLX candidate worth trying next."
series:
  name: "Chinese Voice Generation"
  order: 6
draft: false
---

> :globe: [中文版](/posts/ai/2026-12-11-open-source-tts-landscape)

[Part 3](/posts/ai/2026-12-11-voice-cloning-tone-errors-en) rejected two local cloning models by ear, even though their leaderboard scores look excellent. This part puts the 2026 open-source field on one map: benchmark ceilings first, then the three reality checks — licensing, platform, and Taiwan Mandarin — leaving the candidates actually worth running on a Mac.

## Benchmarks first, then discount them

The top of the SEED-TTS-Eval Chinese zero-shot leaderboard (2026 aggregation):

| Model | CER% | Speaker similarity | Weights |
|---|---|---|---|
| Fish Audio S2 (4B) | 0.54 | — | Open |
| MiniMax-Speech (cloud) | 0.83 | 78.3 | Proprietary |
| OmniVoice (0.8B) | 0.84 | 77.7 | Open |
| CosyVoice 3.5 | 0.87 | 79.7 | Proprietary release |
| VoxCPM (0.6B) | 0.93 | 77.2 | Open |
| VoxCPM2 (2B) | 0.97 | 79.5 | Open |

Mind how this table is measured: CER is ASR transcription error. We tested VoxCPM2 ourselves — 0.97% on this leaderboard, yet by ear it said 工程咖 and 亮出來 (part 3). **A leaderboard number is a capability ceiling, not a pronunciation grade.** On this site, the ear-based tone pack decides; benchmarks only shortlist.

## Six contenders, positioned

| Model | Strength | License | Mac reality |
|---|---|---|---|
| Fish Audio S2 | Multi-speaker multi-turn generation, inline natural-language control tags like `[laugh]`, top benchmark | Weights open (check the repo license) | GPU-server oriented (SGLang engine); the cloud API is its practical surface |
| CosyVoice 2/3 | Most mature Chinese ecosystem, streaming latency, dialects (Cantonese, Sichuanese) | Apache 2.0 | CUDA-centric; untested on Mac |
| IndexTTS2 | Fine emotion and duration control, strong zero-shot similarity reports | Chinese license sets a revenue threshold (RMB 100M annual revenue), not the Apache 2.0 on the English pages | MLX weights incompatible with mlx-audio in our test (missing xvector parameters); needs the separate mlx-indextts2 runtime; upstream is PyTorch |
| VoxCPM2 | 30 languages, 48 kHz output, cloning plus design | Apache 2.0 (weights and code) | ✓ Runs on MLX — but failed the ear test (part 3) |
| OmniVoice | Small 0.8B multilingual cloner | Open | MLX weights exist and are small — **the next candidate worth testing** (untested) |
| Kokoro-82M | Tiny preset voices, no cloning | Apache 2.0 | ✓ MLX-supported; Chinese voices unverified here |

Lightweights round out the field: Spark-TTS (0.5B, cloning plus design), Piper (CPU presets incl. Chinese, mechanical sound), MeloTTS (Chinese-native PyTorch). Their shared trait is "it runs", not "it pronounces correctly".

## Licensing is part of selection

The easiest column to skip is the one that can block shipping. Published comparisons flag three practical differences:

- **VoxCPM2 and CosyVoice are Apache 2.0 end to end** (weights and code) — the cheapest path to commercial release.
- **The Chinese IndexTTS license sets a revenue threshold**, an order of magnitude below the figure quoted on English pages. If your company is anywhere near it, pick another model.
- **Fish S2's weights are open, but its ecosystem is cloud-shaped**: self-hosting means a GPU server (the official engine is SGLang-based), so most users meet it as a metered API instead.

## Mac reality: two different tables

| Path | Verified running here | Unverified or incompatible |
|---|---|---|
| mlx-audio (MLX) | Qwen3-TTS, VoxCPM2, Breeze-TTS-2, Kokoro (library built-ins) | IndexTTS-2-fp16 weights vs. the library's model class (missing xvector parameters) |
| PyTorch on MPS | Theoretically possible (F5-TTS, MeloTTS, etc.) | No measured record here; speed and stability unknown |
| CUDA-first upstream | CosyVoice, Fish Speech, IndexTTS2 | Needs an NVIDIA GPU; Mac users rent cloud GPU time (one hands-on tester documents idle-mode tricks around ¥0.1/hour on AutoDL) |

Our rule: **if a week of MLX testing cannot answer the question, do not rent a GPU yet.** OmniVoice is currently the only candidate that is MLX-ready, small, highly ranked, and still untested by us.

## What to test next, in order

All judged by the same tone pack, with CER as a secondary signal only:

1. **OmniVoice (MLX)**: download, run the pack, reject on ear failure without further tuning.
2. **IndexTTS2 (mlx-indextts2 runtime)**: verify Chinese tones first, emotion control second; read the Chinese license, not the English summary page.
3. **Kokoro Chinese presets**: test whether "tiny and fast" is acceptable for internal memo audio.

## The bottom line

Open-source TTS capability in 2026 is genuinely high (Fish S2 and CosyVoice 3 lead the Chinese benchmarks), but "capability ceiling" and "pronounces Chinese correctly on your Mac tonight" are different claims. Select in this order: license first, platform second, benchmark last — then spend one coffee's worth of time downloading only what survives all three gates.

## References

- [SEED-TTS-Eval Chinese voice-cloning leaderboard](https://www.sota2.com/research/sota/voice-cloning-on-seed-tts-eval-zh-test)
- [Fish Audio S2 technical report](https://arxiv.org/abs/2603.08823)
- [Five open-source voice cloning solutions tested in 2026: IndexTTS-2, CosyVoice, GPT-SoVITS, Fish Speech, VoxCPM](https://liudon.com/en/posts/voice-cloning-solution-comparison/)
- [CosyVoice vs IndexTTS vs VoxCPM: licensing and selection](https://www.francisokafor.com/tools/compare/cosyvoice-vs-indextts-vs-voxcpm)
- [Why zero-shot cloning mispronounces Chinese (previous part)](/posts/ai/2026-12-11-voice-cloning-tone-errors-en)

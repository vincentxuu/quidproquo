---
title: "Reference Quality Caps Your Clone: Measuring Muffle, Nasality, and Dragging Tails"
date: 2026-12-11
type: deep-dive
category: ai
tags: [tts, voice-cloning, speech-recognition]
lang: en
tldr: "A phone recording carries about 1/60th of the 4–8 kHz energy of a studio-synthesized voice, and cloning cuts another 40% of the 1–4 kHz presence while pushing the nasal band to 63%. A 400 Hz cut plus presence EQ restores the recording's own balance (nasal band back to 52%) but cannot invent missing harmonics."
description: "Part 4 of the Chinese Voice Generation series: spectral measurements explaining why cloned audio sounds muffled, nasal, and dragged at the tail, tested fixes (segment selection, EQ, denoising), and a re-recording checklist you can run tonight."
series:
  name: "Chinese Voice Generation"
  order: 3
draft: false
---

> :globe: [中文版](/posts/ai/2026-12-11-reference-audio-quality)

Part 2 concluded that [zero-shot clones mispronounce tones](/posts/ai/2026-12-11-voice-cloning-tone-errors). This part asks a different question: even when the words are right, why does cloned audio sound muffled, nasal, and dragged at the tail? We measured the spectrum of the same files, and the answer has three layers — the recording itself, the cloning model's smoothing, and the ceiling of post-processing.

## How it was measured

Each file was cut into 50 ms frames and averaged into one spectrum, then compared on three numbers: **nasal-band share** (energy at 200–650 Hz as a share of 0–12 kHz), **presence density** (mean power density at 1–4 kHz and at 4–8 kHz), and **noise gap** (median frame level minus the quietest decile, in dB; larger means less background noise). Cross-file comparisons first resample everything to 24 kHz, or band edges alone fabricate differences.

## Where the muffle comes from: born short, then cut again

| Audio | 1–4 kHz density | 4–8 kHz density | Nasal-band share |
|---|---|---|---|
| Phone recording (reference excerpt) | 0.21 | 0.002 | 52.7% |
| VoxCPM2 clone | 0.13 | 0.003 | 63.2% |
| Gemini female voice (reference) | 0.31 | 0.120 | 51.1% |
| Gemini male voice (reference) | 0.19 | 0.027 | 47.5% |

Two stories share one table:

1. **Born short.** The recording's 4–8 kHz density is about 1/60th of the Gemini female voice. The phone was far from the mouth, the room absorbed the highs, or AAC bandwidth ran out — all three point the same way: those harmonics are not in the reference to begin with. Extracting the excerpt straight from the original m4a (skipping the 16 kHz conversion) gives the identical spectrum, ruling conversion in or out.
2. **Cut again.** Cloning removed another ~40% of the 1–4 kHz presence (0.21 → 0.13) and pushed the nasal band from 52.7% to 63.2%. The model's spectrum concentrates even more energy in the low mids — which is exactly what "muffled and nasal" sounds like.

## The dragging tail is energy, not duration

"Dragged endings" sounds like a duration problem, so we checked two duration measures: word timestamps put the clone's median word length at 160 ms, identical to the Gemini reference sentences, and onset rise times (20 ms) and decay times (125–145 ms median) sit in the same range as Gemini's (102–120 ms). **The dragging sensation comes from overweighted nasal codas (-n/-ng)**: when the nasal band at syllable tails is too heavy, sound feels like it lingers in the nose instead of ending. Slowing audio 15% with atempo adds a little smearing on top, but measurements put it as a secondary factor.

## What three fixes actually bought

| Fix | Measured effect | Cost |
|---|---|---|
| Pick the best-SNR segment as reference (12 s windows scored by gap minus clipping penalty) | Clone noise gap 23.5 dB (vs 14–20 dB from average segments), CER 4.4% — best of the batch | You must scan the whole recording first; not every sentence gets a good window |
| EQ applied to the output: −3.5 dB at 400 Hz, +5 dB presence at 3.5 kHz, +5 dB shelf at 7.5 kHz | Nasal share 63.2% → 51.7% (back to the recording's own level), presence density ×4.5, CER unchanged (5.1%) | Above 8 kHz stays empty — EQ cannot invent missing harmonics, and pushing harder mostly amplifies hiss |
| Denoise the reference first (ffmpeg afftdn + loudnorm), then clone | Reference gap improved to 29.6 dB, but clone gap did not (18.2 dB) and CER got worse (7.3% → 9.6%) | Denoising artifacts ride into the reference; the generator adds its own noise floor anyway. Net negative |

Read together: segment selection works, EQ works (up to the recording's own ceiling), pre-denoising does not. The generator's own noise floor and spectral smoothing are properties of the model; post-processing can only rebalance what the output already contains.

## Tonight's re-recording checklist

If you are heading toward fine-tuning or cloning, record the reference this way — ten minutes total:

1. Phone 15–20 cm from your mouth, using the built-in recorder. Do not record across a desk.
2. Record 10 seconds of room tone first and check it: keep peaks at −6 dB or below (our memo clipped at −0.5 dB in places).
3. Read complete sentences containing the tricky words (量詞, 重試, 審核, 作業, 測量, 重複) at your normal speaking pace — not word-by-word dictation speed.
4. Measure the three numbers before any generation: noise gap ≥ 25 dB, peak ≤ −3 dB, and a 4–8 kHz density at least comparable to your previous attempt. Miss two of three: re-record instead of burning generation time on a bad reference.

## The bottom line

Muffle is decided by the recording, nasality by the clone, and dragging tails by band balance — three symptoms, three different fixes. EQ is the cheapest rescue and it genuinely works, restoring a clone to "how the original recording actually sounded". It cannot reach studio level. That ceiling is why the next part switches strategies entirely: instead of fighting a reference recording's limits, design a voice whose source was never limited.

## References

- [Why zero-shot cloning mispronounces Chinese (previous part)](/posts/ai/2026-12-11-voice-cloning-tone-errors-en)
- [ffmpeg audio filters documentation (afftdn, loudnorm)](https://ffmpeg.org/ffmpeg-filters.html)
- [Gemini TTS documentation (comparison voices)](https://ai.google.dev/gemini-api/docs/speech-generation)

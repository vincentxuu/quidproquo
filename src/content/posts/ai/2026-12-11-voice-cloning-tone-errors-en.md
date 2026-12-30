---
title: "Why Zero-Shot Cloning Mispronounces Chinese: Three Reference Tests"
date: 2026-12-11
type: deep-dive
category: ai
tags: [voice-cloning, tts, text-to-speech, speech-recognition]
lang: en
tldr: "Zero-shot clones match the timbre but miss the tones: VoxCPM2 cloned from a phone recording scored 3.7% CER yet says 工程咖, 亮出來, and 從事 where the script says 工程課, 量出來, and 重試. Preset and designed voices passed the same eight-sentence tone pack cleanly."
description: "Part 3 of the Chinese Voice Generation series: zero-shot cloning tests of VoxCPM2 and Qwen3-TTS from three reference sources, why ASR CER cannot catch tone errors, and a runnable ear-based verification method."
series:
  name: "Chinese Voice Generation"
  order: 2
draft: false
---

> :globe: [中文版](/posts/ai/2026-12-11-voice-cloning-tone-errors)

Part 1 separated the directions: [ASR turns speech into text, TTS turns text into speech](/posts/ai/2026-12-11-asr-tts-first). This part covers the most common misjudgment — cloning a voice from a recording. It sounds like the speaker. The words come out wrong.

The verdict first: **zero-shot cloning with VoxCPM2 and Qwen3-TTS mispronounced tones from every reference we tried — our own phone recording, a Gemini-designed voice recording, and a NotebookLM host excerpt. The same sentences spoken by the Edge preset voice and by a Gemini designed voice passed 8/8 by ear.** The problem is not whose voice the reference is; it is how the cloning model pronounces new text.

## Three reference sources, one failure mode

We ran the same procedure three times: take a 12-second reference clip, synthesize one fixed test script, then check every word by ear. ASR CER is listed for reference only — it is not the grade.

| Reference clip | Clone model | CER | What your ear actually hears |
|---|---|---|---|
| Own phone recording (excerpted from a 61-minute memo) | VoxCPM2 | 3.7% | 工程**咖**, 量→**亮**出來, 重試→**從事** |
| Same recording | Qwen3-TTS Base | 4.4% | Stanford **纪念**, LangChain→**LearnTrain**, DSPy→DSP |
| NotebookLM male host excerpt | VoxCPM2 | 4.4% | 工程**咖**, 作業→作又, 開了→寫了 |

The same sentences rendered with [edge-tts](https://github.com/rany2/edge-tts) HsiaoChen plus a lexicon, and with a Gemini designed voice, passed all eight sentences. The gap is not timbre; it is where pronunciation knowledge comes from. Preset and designed voices learned their pronunciation during training. A 12-second reference teaches a clone mostly timbre and pace — **the tones of new words still come from the model's own guessing.**

## Why CER did not catch it

Take the VoxCPM2 output: the transcript reads "量出來" as "**亮出來**" and "重試" as "**從事**". The errors are in the transcript, and CER did count them — the total is just 3.7%, which reads like a minor blemish. Your ear grades differently: a wrong tone is a wrong word, not a 96% pass.

Official benchmarks have the same blind spot. VoxCPM2 sits at 0.97% CER on the SEED-TTS-Eval Chinese leaderboard, but that number is ASR transcription error, not pronunciation accuracy. **Benchmarks answer "can ASR guess it back", not "does it sound right to a listener".**

## Two cloning mechanisms, two failure shapes

- **ICL continuation (Qwen3 Base)**: the reference audio and its transcript become the opening of a conversation the model continues. Words that appear in the reference may be copied correctly; words that do not — 量, 重試 — get guessed. It can also leak: generation sometimes repeats the tail of the reference text at the start (we heard an extra "先了解一下" glued to the front).
- **Speaker embedding (VoxCPM2)**: a speaker vector is extracted from the reference; pronunciation comes entirely from the model. Timbre matches and pace is controllable (5.0 characters/second in our test, more natural than Qwen3's 6.9), but tone knowledge is the model's own inventory — wrong inventory, wrong tones, whoever supplied the reference.

The common thread: **a reference recording teaches how the words in it were pronounced. It does not teach the tones of words in your next script.**

## When cloning is worth trying

Cloning is not useless; using it for finished Chinese narration is. It is worth trying when:

- The target language is the reference language and is high-resource (English cloning has far fewer tone traps than Chinese four tones plus neutral tone plus polyphones).
- The use tolerates wrong words (personal memos, prototypes), or a human will proofread every line.
- The reference itself is clean: close-miked, no clipping. Our phone reference was not — its 4–8 kHz energy was about 1/60th of a studio-synthesized voice, so consonant cues were missing before cloning even started (measured in part 3).

## How to verify any clone model

A same-evening version you can copy:

1. Prepare eight tone-test sentences containing the usual traps (量詞, 重試, 審核, 作業, 測量, 重複). Record yourself reading them as the reference standard.
2. Generate each sentence with every candidate model from the same reference clip; name files by sentence number.
3. Listen file by file and mark only "which word was mispronounced". Do not read the ASR transcript first; it will mislead you.
4. Eight clean sentences earn a timbre comparison. More than two wrong sentences: reject the model, and do not spend time on EQ or post-processing to rescue it.

## Limits and findings

- These results cover the local MLX builds of VoxCPM2 and Qwen3-TTS Base. Cloud-GPU originals (CosyVoice, Fish Speech) are outside this test; their benchmark numbers are mapped in part 6.
- The reference was mono phone audio (AAC at 48 kHz), a bandwidth-poor starting point. The conclusion is "poor reference plus zero-shot cloning gives unreliable tones", not "every reference must fail".
- Cloning NotebookLM hosts raises a licensing problem (Google's preset voices). This was a technical test only; do not ship with it.

## The bottom line

Cloning answers "who does it sound like", not "does it say the words right". For finished Chinese narration, pick a voice whose pronunciation is already correct (preset or designed), then argue about timbre. Reverse the order and no CER on earth will save you at the listening check.

## References

- [SEED-TTS-Eval Chinese voice-cloning leaderboard](https://www.sota2.com/research/sota/voice-cloning-on-seed-tts-eval-zh-test)
- [Five open-source voice cloning solutions tested in 2026: IndexTTS-2, CosyVoice, GPT-SoVITS, Fish Speech, VoxCPM](https://liudon.com/en/posts/voice-cloning-solution-comparison/)
- [CosyVoice vs IndexTTS vs VoxCPM: licensing and selection](https://www.francisokafor.com/tools/compare/cosyvoice-vs-indextts-vs-voxcpm)
- [ASR vs TTS: direction, CER, and our local test](/posts/ai/2026-12-11-asr-tts-first-en)

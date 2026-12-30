---
title: "Choosing a Chinese Voice: Nine Routes, Tone Tests, and Free Tiers"
date: 2026-12-11
type: deep-dive
category: ai
tags: [tts, text-to-speech, speech-recognition, voice-cloning, gemini, notebooklm]
lang: en
tldr: "There are nine routes to Chinese voice: Edge plus a lexicon for free volume production, Gemini designed voices for finished narration, and NotebookLM for fast summaries. Verify pronunciation by ear with an eight-sentence tone pack, not with ASR CER."
description: "Overview of the Chinese Voice Generation series: a map of nine voice routes with a cost-effectiveness verdict, and a tone test pack that checks pronunciation by ear instead of trusting ASR error rates."
series:
  name: "Chinese Voice Generation"
  order: 0
draft: false
---

> :globe: [中文版](/posts/ai/2026-12-11-chinese-voice-generation-overview)

The easiest way to waste time on Chinese voice work is picking the route that *sounds* closest. Clone your own phone recording, clone a podcast host, clone anything — the timbre matches, but the tones come out wrong: "工程課" (engineering course) spoken as "工程咖", "量出來" (measure out) spoken as "亮出來".

This series walks all nine routes and grades them with one yardstick: eight fixed tone-test sentences (量詞, 重試, 審核, 作業, 測量, 重複…), listened to by ear, word by word. The verdict up front: **free volume production runs on Edge plus a lexicon, finished narration runs on Gemini designed voices, and fast summaries run on NotebookLM. Zero-shot cloning failed the ear test from every reference source we tried.**

## Three different jobs

"Make Chinese voice" is three different jobs with three different scorecards:

- **Solo narration** (course guides, audiobooks): correct pronunciation first, liked timbre second, naturalness third.
- **Two-host dialogue** (podcast-style summaries): pronunciation plus turn-taking — independent clips spliced together pause in the wrong places.
- **Fast summaries** (drop in documents, get one audio file): controllability matters least; speed and zero setup matter most.

Our [Stanford CS329Z Lecture 01 guide](/posts/ai/2026-09-09-stanford-cs329z-lecture-01-compound-ai-systems) exists in all three forms from the same source: an 11-minute solo narration in Kore, a 25-minute two-host NotebookLM podcast, and a 3-minute Edge dialogue — same lecture, same facts, three products.

## The nine-route map

| Route | Representative | Cost | Pronunciation evidence | Best for |
|---|---|---|---|---|
| Free production | [edge-tts](https://github.com/rany2/edge-tts) HsiaoChen + lexicon | Free, unlimited | 8/8 tone sentences correct by ear | Daily narration, volume |
| Designed voices | [Gemini TTS](https://ai.google.dev/gemini-api/docs/speech-generation) voice design | Free tier: 10 requests/day/model | 8/8 correct, timbre customizable | Finished narration, dialogue |
| Native two-speaker | Gemini multi-speaker mode | One request per whole dialogue | Same as designed voices | Podcast-style dialogue |
| Preset voices | Gemini prebuilt (Kore, etc.) | Same quota | Narration approved by ear; no tone pack yet | Quick specified timbre |
| Hosted generator | [NotebookLM](https://notebooklm.google.com) Audio Overview | Free-tier generation limits | Taiwan Mandarin lexicon verified | Fast summaries, zero setup |
| Local presets | Qwen3 CustomVoice, Breeze, Kokoro | Free, offline | Mainland accent or wrong tones (ear-verified) | Not for finished Chinese |
| Local cloning | VoxCPM2, Qwen3 Base | Free, offline (MLX) | Failed by ear from three reference sources | Not recommended |
| Fine-tune your own | GPT-SoVITS and similar training | High upfront (GPU + clean recording) | Not yet tested on this site | When only your voice will do |
| Paid cloud APIs | Fish Audio, MiniMax, Azure, ElevenLabs | Per-character billing | Strong benchmarks, untested here | When free quota runs out |

Read top-down: stop at the first route that satisfies the requirement. Don't spend quota on what the free tier already solves.

## Verify pronunciation with a tone pack

Don't verify speech with ASR error rate (CER). ASR language models correct what they hear into plausible text — measure "量" (liàng) and the transcript writes "亮"; wrong tones disappear in transcription. In our tests, cloned audio scoring 2.9–4.4% CER was wrong word by word when listened to.

Use eight fixed sentences instead, listened to word by word:

```text
請把這個量詞重試一次。      ← 量 liàng, 重試 chóng
請審核這份作業。            ← 審核 shěn hé, 作業 zuò yè
測量結果不符合預期。        ← 測量 liàng, 結果 guǒ
重複的錯誤會造成問題。      ← 重複 chóng, not zhòng
```

Feed the same pack to every candidate voice and mark each wrong word. 8/8 clean is a pass. One or two misses separate "unlucky word" from "systematically wrong model" — clones failed systematically; Edge and the designed Gemini voice scored zero or near-zero.

## Spend quota where it counts

The Gemini free tier allows **10 requests per day per model** (flash and lite are separate pools; both reset at 16:00 Taiwan time). How you spend them matters more than the limit:

- Synthesizing a 3-minute dialogue line by line costs 10 requests — a full day's quota.
- Native two-speaker mode generates the same dialogue in one request.
- Batching (several segments per request, split back by silence) is how our explainer-video pipeline produced 36 beats within quota.

Edge and local models cost no quota; their ceiling is timbre and pronunciation. NotebookLM generation limits depend on the account plan; Google does not publish a fixed number, so check your own account.

## How I would choose

1. **You need usable Chinese narration tonight**: Edge HsiaoChen plus a lexicon, line-by-line synthesis with automatic ASR checks. Fix wrong words in the lexicon, not by switching models.
2. **The timbre has to be one you like, and you need dialogue**: design a voice from a text description (designing costs no synthesis quota), then generate with native two-speaker mode. Verify with the tone pack.
3. **You just want to hear a document explained**: drop it into NotebookLM, select Traditional Chinese (Taiwan), and listen to the exported MP3.
4. **You want your own voice cloned**: record one to two minutes clean and close to the mic first, then talk about fine-tuning. Zero-shot cloning from old phone recordings cannot recover the tones.

The next eight parts follow this order: ASR vs TTS first (part 1), why cloning fails (part 2), where muffled and nasal reference audio hits its ceiling (part 3), designed voices and two-speaker mode (part 4), the free production line (part 5), the 2026 open-source landscape (part 6), NotebookLM and its alternatives (part 7), and fine-tuning your own voice (part 8).

## Limits and findings

- Number formatting inflates CER: a script that says "175 顆" is spoken as "一百七十五顆" — fully correct, but CER counts it as errors. Normalize numbers to their spoken form before comparing transcripts.
- Phone recordings have a bandwidth ceiling: in our measurements the 4–8 kHz energy was about 1/60th of a studio-synthesized voice. EQ and denoising can restore the recording's own brightness, but cannot invent missing harmonics.
- Licensing differs: the Chinese IndexTTS license sets a revenue threshold (RMB 100 million annual revenue), unlike the Apache 2.0 label on its English pages. Read the license in your language before shipping.
- Paid cloud APIs (Fish Audio, MiniMax, Azure, ElevenLabs) are untested on this site; the table above is a map, not a recommendation. Run the tone pack before paying.

## The bottom line

The cost of making a voice is not money; it is verification. Three free routes actually work (Edge, Gemini quota, NotebookLM). Expensive routes (paid APIs, fine-tuning) should wait until they solve a problem you actually have. And never outsource the pronunciation check to CER — three minutes with your own ears beats any benchmark table.

## References

- [Cohere Transcribe 2: open-weight speech recognition](https://cohere.com/blog/transcribe-2)
- [Gemini TTS documentation (single- and multi-speaker)](https://ai.google.dev/gemini-api/docs/speech-generation)
- [Fish Audio S2 technical report](https://arxiv.org/abs/2603.08823)
- [SEED-TTS-Eval Chinese leaderboard](https://www.sota2.com/research/sota/voice-cloning-on-seed-tts-eval-zh-test)
- [Five open-source voice cloning solutions tested in 2026: IndexTTS-2, CosyVoice, GPT-SoVITS, Fish Speech, VoxCPM](https://liudon.com/en/posts/voice-cloning-solution-comparison/)
- [Stanford CS329Z Lecture 01 guide](/posts/ai/2026-09-09-stanford-cs329z-lecture-01-compound-ai-systems)
- [OpenClaw tools: TTS and media tools](/posts/ai/2026-03-28-openclaw-tools-tts-pdf-lobster)

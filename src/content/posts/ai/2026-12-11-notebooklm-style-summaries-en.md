---
title: "NotebookLM-Style Summaries: Hosted Generators, Alternatives, and Building Your Own"
date: 2026-12-11
type: deep-dive
category: ai
tags: [notebooklm, tts, text-to-speech, gemini]
lang: en
tldr: "A NotebookLM-style summary turns documents into a two-host podcast: our lecture-01 export runs 25 minutes of Taiwan-accented dialogue (程式, 軟體, 行事曆) at about 5.6 characters per second. Hosted alternatives add script editing, voice choice, and publishing rights; open-source Open Notebook makes the whole pipeline self-hostable."
description: "Part 8 of the Chinese Voice Generation series: dissecting a real NotebookLM Chinese course-summary export, mapping hosted alternatives and open-source self-hosted options, and where Chinese support is verified versus assumed."
series:
  name: "Chinese Voice Generation"
  order: 7
draft: false
---

> :globe: [中文版](/posts/ai/2026-12-11-notebooklm-style-summaries)

The subject of this part is a 25-minute MP3: Stanford CS329Z course materials uploaded to [NotebookLM](https://notebooklm.google.com) (Google's source-grounded research tool), language set to Traditional Chinese (Taiwan), exported as a two-host podcast. Its difference from everything earlier in this series is the product shape: **you write no script, choose no voice, and touch no synthesis parameters — the system turns your documents into dialogue and performs it.**

## lecture-01, dissected

- **Specs**: 25.3 minutes, 44.1 kHz mono MP3 at 48 kbps, roughly 8,500 spoken characters at about 5.6 characters per second.
- **Form**: a male–female host pair trading lines with reactions ("對吼", "我靠，這 Agent 完全沒有職場生存法則啊") — not two monologues spliced together.
- **Language**: consistently Taiwan lexicon — 程式, 軟體專案, 行事曆, 人資, 週報 — with none of the mainland variants (軟件/視頻/信息).
- **Content arc**: a research hook (AI-assisted homework at full marks vs closed-book exams collapsing) → why memory modules still matter when context windows grow (cost, "loss in the middle") → a privacy case (a calendar entry leaked into a weekly report) → alignment side effects (sycophancy). Same lecture as our [CS329Z Lecture 01 guide](/posts/ai/2026-09-09-stanford-cs329z-lecture-01-compound-ai-systems), opposite narrative order: the Kore narration walks the slides in sequence; this one cuts in from a story hook.

That write-then-perform-as-dialogue generation is the same mechanism as Gemini's native two-speaker mode from the previous part: both voices generated in one context, so pauses and reactions connect.

## The alternatives map

| Class | Product | What it adds over NotebookLM | Chinese status |
|---|---|---|---|
| Hosted | Podcastify | Document-to-episode publishing, script editing | English-first, not tested |
| Hosted | Jellypod | Line-by-line script edits, pronunciation and pause control, custom/cloned voices, publishing to your own RSS feed; can import an Audio Overview and rebuild it in your voices | English-first, not tested |
| Hosted | Wondercraft | Branded shows, timeline editing | English-first, not tested |
| Hosted | ElevenLabs Studio | Document-to-programme control led by voice quality | English-first, not tested |
| Hosted | AudioPod / 1Bit AI | Voice choice, script preview before generation, show notes | English-first, not tested |
| Self-hosted | Open Notebook | Open source (MIT): sources/notes → scripted conversation for 1–4 speakers → TTS; 18+ AI providers, local-model support | Chinese achievable via providers such as Gemini; assembly required |
| Self-hosted | Podcastfy | Python library: text/URL/PDF → script JSON → TTS audio | You wire the TTS endpoint yourself |

NotebookLM's known limits frame the whole category: fixed hosts, uneditable scripts, no voice choice, and no commercial-use license on the free tier. Nearly every alternative sells exactly those four holes filled.

## Make one yourself: NotebookLM in five minutes

1. **Create a notebook and add sources**: upload PDFs, paste web links, or paste text directly. Generation is grounded only in these sources, so source quality decides summary quality.
2. **Studio → Audio Overview → Customize**: the "Brief" format is a roughly two-minute solo short — use it first to audition the overall accent. For a full two-host deep dive like lecture-01, pick the default deep-dive format (length varies with source size, typically ten-plus minutes).
3. **Write a focus prompt** (optional): e.g. "focus on the gap between model capability and system reliability, using the course's tool-calling examples". Leave it blank and the system free-associates.
4. **Set the language to Traditional Chinese (Taiwan)**: this is the setting verified on lecture-01, with Taiwan lexicon throughout (程式, 軟體, 行事曆). Other language settings follow those languages' conventions instead.
5. **Generate and preview in the panel**: previous versions stay listed, so you can compare takes after tweaking the prompt.
6. **Download the MP3** from the audio card's menu (lecture-01 exported as 44.1 kHz mono, 48 kbps). Then two checks before it counts as done: scan a full transcript for Taiwan lexicon markers, and ear-verify tones with the tone pack from the series overview.

## How to choose

1. **Just understand a document quickly**: use NotebookLM directly. The Traditional Chinese (Taiwan) setting produced verified Taiwan Mandarin in our test, with zero setup.
2. **You need editable scripts, chosen voices, and publishing rights**: hosted alternatives (Jellypod, Podcastify) — but verify zh-TW support with a tone pack first; their public pages are English-first and make no Taiwan-Mandarin promise.
3. **You need full control (your voices, your pipeline)**: Open Notebook, or the self-built route from part 4 (LLM-written two-host script → Gemini native two-speaker generation → ASR check). The cost is quota and maintenance.

## Limits and findings

- lecture-01 is a single sample: its Taiwan-accent verdict covers this generation (prompt language set to Taiwan Traditional Chinese). Our earlier accent A/B study found the current Gemini TTS generation mostly ignores language-code settings and follows the voice — so do not generalize one export to all NotebookLM Chinese output.
- Hosted-alternative comparisons mostly come from vendors themselves (Podcastify's comparison page carries a disclosure). Feature lists are usable; rankings need a discount.
- Self-hosted frameworks guarantee nothing about accent: Open Notebook's Chinese output is only as Taiwan as the LLM and TTS providers you plug in. That is the structural difference — NotebookLM is a finished product, Open Notebook is a kit.

## The bottom line

A NotebookLM-style summary is outsourced production: you trade control (no voice choice, no script edits) for zero setup and genuinely conversational delivery. It is unbeatable for "drop in documents, get audio"; the moment wording must be verified word by word, the self-built two-speaker pipeline is the right tool. Keep the two in separate lanes.

## References

- [NotebookLM official site](https://notebooklm.google.com)
- [NotebookLM alternatives compared (Podcastify, with disclosure)](https://podcastify.io/blog/notebooklm-alternatives)
- [Jellypod: NotebookLM alternatives for publishable audio](https://www.jellypod.com/blog/best-notebooklm-alternatives)
- [Open Notebook documentation (podcast generation)](https://github.com/lfnovo/open-notebook/blob/main/docs/2-CORE-CONCEPTS/podcasts-explained.md)
- [Stanford CS329Z Lecture 01 guide](/posts/ai/2026-09-09-stanford-cs329z-lecture-01-compound-ai-systems-en)
- [Designed voices and two-speaker mode (previous part)](/posts/ai/2026-12-11-gemini-designed-voices-dialogue-en)

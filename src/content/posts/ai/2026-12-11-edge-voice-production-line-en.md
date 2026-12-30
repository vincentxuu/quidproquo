---
title: "The Free Production Line: Edge Voices, a Lexicon, and Automatic Checks"
date: 2026-12-11
type: deep-dive
category: ai
tags: [tts, speech-recognition, text-to-speech]
lang: en
tldr: "Free volume production needs no quota: Edge's HsiaoChen passed the eight-sentence tone pack cleanly, a lexicon respells DSPy, RAG, and six polyphonic words into speakable forms before synthesis, and captions are restored to the original text automatically."
description: "Part 6 of the Chinese Voice Generation series: the free Edge production line — lexicon design for English terms and polyphonic Chinese characters, caption restoration, pitch and rate limits, and wiring ASR checks into the pipeline."
series:
  name: "Chinese Voice Generation"
  order: 5
draft: false
---

> :globe: [中文版](/posts/ai/2026-12-11-edge-voice-production-line)

The first choice for volume Chinese narration is not the strongest model; it is the pipeline that **costs no quota, has verified pronunciation, and can regenerate instantly when something breaks**. Ours runs [edge-tts](https://github.com/rany2/edge-tts) with the Taiwan female voice HsiaoChen, a lexicon, and an [ASR](/posts/ai/2026-12-11-asr-tts-first-en) check as the safety net. Designed voices from the previous part are for finished pieces; this part is the line that ships every day.

## The lexicon: two kinds of respelling

A lexicon is a substitution table applied only to the text sent to TTS; captions keep the original wording. Two entry types:

**English terms become speakable forms:**

| Original | Sent to TTS as | Why |
|---|---|---|
| DSPy | `D S P Y` | Read together it becomes an English-sounding guess |
| RAG | `Rag` | All-caps invites guesses like "ride" |
| chat-completion | `Chat Completion` | The hyphen breaks word segmentation |
| CS329Z | `CS 三二九 Z` | Mixed letters and digits need letter-by-letter delivery |

**Polyphonic characters swap to a same-sound character (same tone, different glyph):**

| Original | Respelling | Error it fixes |
|---|---|---|
| 教什麼 | 交什麼 | jiāo, not jiào |
| 量出來 | 良出來 | liáng, not liàng |
| 重試 | 蟲試 | chóng, not zhòng |
| 審核 | 審合 | hé, not hàn |

Caption restoration is regex-based: synthesis records which words were substituted, and when sentence-boundary marks come back, the same-sound glyphs are swapped back to the original text. Captions and audio stay in sync; viewers never see the respelling.

## Shape of the line

```bash
# Solo narration (Edge, default voice HsiaoChen)
python tools/tts.py solo script.md out --lang zh --engine edge --asr-check

# Two-host dialogue (A = HsiaoYu at -8 Hz, B = HsiaoChen)
python tools/tts.py dialogue script.txt out --lang zh --engine edge --asr-check
```

Each line passes through the lexicon before synthesis, boundary marks are restored to the original text, and segments are joined with fixed pauses (0.45 s for narration, 0.3 s for dialogue, 0.25 s for shorts — chosen by listening, not guessing). With `--asr-check`, the finished file is transcribed and compared against its captions; CER above 10% prints a warning. That is a regression alarm (a line suddenly came out garbled), not a pronunciation proof — ear-based tone packs remain the judge, as part 1 established.

## How far pitch and rate go

Edge exposes two knobs: pitch (a per-voice setting; our dialogue A's HsiaoYu sits at −8 Hz to separate it from B) and rate (`--rate`, e.g. 10% slower). We generated five variants and listened: original, −12 Hz, −24 Hz, −12 Hz with −10% rate, and +8 Hz with +5% rate. Pitch only shifts perceived age — it does not change who the voice is — and beyond roughly ±24 Hz it starts to sound fake. The listener kept the original pitch. On this line, knobs exist to separate dialogue speakers, not to make an ordinary voice sound better.

Not touching the knobs is also a decision: HsiaoChen already passed the tone pack, and any pitch processing risks clarity. Fewer parameters, fewer failure modes.

## Verifying a new lexicon entry

The lexicon is a living file; every entry passes the same gate:

1. Add the entry (changes pronunciation only, never the caption text).
2. Generate a short clip containing the word and listen word by word — before looking at any transcript.
3. Re-run the tone pack to confirm no neighboring words broke.
4. Archive the clip next to the lexicon entry; the next person to touch that word starts from evidence.

## Limits and findings

- Caption restoration is regex matching: if the same-sound glyph legitimately occurs elsewhere in the sentence, it can be swapped back incorrectly. Choose respellings that avoid common characters, or narrow the match with lookarounds on neighboring characters.
- Edge is a free, unofficial endpoint; its long-term availability is outside our control. The pipeline keeps voice names in one settings table, so switching endpoints later means editing that table only.
- The ASR check produces false alarms from formatting (Arabic numerals vs spoken forms, single-letter variables like 甲乙丙). When CER trips the threshold, read the transcript before regenerating — do not re-record on warning alone.

## The bottom line

The free line's value is not that it is free; it is that it is auditable. The lexicon gives every bad word a recorded fix, the automatic check catches regressions before shipping, and the fewest possible parameters keep the line boringly stable. Designed voices are for finished pieces; this line carries the daily volume.

## References

- [edge-tts (Microsoft Edge speech synthesis library)](https://github.com/rany2/edge-tts)
- [ASR vs TTS: direction, CER, and our local test](/posts/ai/2026-12-11-asr-tts-first-en)
- [Choosing a Chinese voice: series overview](/posts/ai/2026-12-11-chinese-voice-generation-overview-en)
- [OpenClaw tools: TTS and media tools](/posts/ai/2026-03-28-openclaw-tools-tts-pdf-lobster)

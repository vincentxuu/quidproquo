---
title: "ASR vs TTS: Direction, CER, and a Local Cohere Transcribe 2 Test"
date: 2026-12-11
type: deep-dive
category: ai
tags: [speech-recognition, tts, text-to-speech, cohere]
lang: en
tldr: "ASR turns speech into text and TTS turns text into speech, so their error rates do not transfer: CER measures how well ASR can guess, not whether TTS pronounced correctly. Locally on an M3 Pro, Cohere Transcribe 2 transcribed a 61-minute recording in 94 seconds, at 1.0% CER on three human Mandarin samples."
description: "Part 2 of the Chinese Voice Generation series: the opposite directions of ASR and TTS, what CER does and does not measure, and a local Mac test of Cohere Transcribe 2 including installation, accuracy, speed, and a chunking bug."
series:
  name: "Chinese Voice Generation"
  order: 1
draft: false
---

> :globe: [中文版](/posts/ai/2026-12-11-asr-tts-first)

Before making a voice, separate two opposite jobs: **ASR (Automatic Speech Recognition) turns speech into text; TTS (Text-to-Speech) turns text into speech.** The directions are opposite, and so are the error metrics. Our first mistake in this round of experiments was treating an ASR score as proof of TTS pronunciation: cloned audio scored 2.9% CER and was still wrong word by word when listened to.

```flow-diagram
{
  "title": "One spoken turn: sound in, text in the middle, sound out",
  "lang": "en",
  "width": 560,
  "height": 590,
  "nodes": [
    {"id": "speaker", "label": "Speaker\n(microphone)", "x": 280, "y": 55, "shape": "box", "w": 170},
    {"id": "asr", "label": "ASR\nspeech recognition", "x": 280, "y": 175, "shape": "box", "w": 190, "tone": "accent"},
    {"id": "llm", "label": "LLM\nunderstand + reply", "x": 280, "y": 295, "shape": "box", "w": 190},
    {"id": "tts", "label": "TTS\ntext-to-speech", "x": 280, "y": 415, "shape": "box", "w": 170},
    {"id": "listener", "label": "Listener\n(player)", "x": 280, "y": 535, "shape": "box", "w": 160}
  ],
  "edges": [
    {"from": "speaker", "to": "asr", "step": 1, "label": "speaks"},
    {"from": "asr", "to": "llm", "step": 2, "label": "text"},
    {"from": "llm", "to": "tts", "step": 3, "label": "reply text"},
    {"from": "tts", "to": "listener", "step": 4, "label": "plays audio"}
  ],
  "steps": [
    "The speaker talks into the microphone; audio comes in as a waveform",
    "ASR converts the waveform to text; word choices can change here",
    "The LLM reads the text and produces a reply",
    "TTS speaks the reply as a waveform for the listener"
  ]
}
```

## What CER measures, and what it cannot

Chinese ASR is usually scored with **CER (character error rate)**: edit distance between transcript and reference, per character. English uses WER (word error rate). Scored this way, [Cohere Transcribe 2](https://cohere.com/blog/transcribe-2) rated our Chinese TTS samples beautifully — which only proves the ASR could guess its way back to the script, not that the TTS pronounced it correctly. Two reasons:

1. **ASR corrects what it hears.** Its language model rewrites ambiguous audio into plausible text: measure "量" (liàng) spoken with the wrong tone comes back as "亮"; "重試" (retry) mispronounced comes back as "從事". The score stays low.
2. **Formatting inflates it.** A script that says "175 顆" is naturally spoken as "一百七十五顆"; character-by-character comparison counts that as a block of errors. One test beat scored 36% CER while being completely correct.

Use CER to compare ASR systems or as a regression check. To verify TTS pronunciation, listen word by word (the tone pack method is in the series overview).

## Cohere Transcribe 2 on a Mac

[Cohere Transcribe 2](https://huggingface.co/CohereLabs/cohere-transcribe-2.0) is an open-weight ASR release from December 2026: a 2B main model and a 450M Nano, Apache 2.0, trained on 14 languages including Mandarin. We ran the official `transformers` path on an M3 Pro Mac with 36 GB RAM (Python 3.11+, and `transformers` from git main):

```bash
uv venv --python=3.12 .venv
source .venv/bin/activate
uv pip install "transformers[torch,audio] @ git+https://github.com/huggingface/transformers"
```

```python
from transformers import AutoModelForSpeechSeq2Seq, AutoProcessor

model_id = "CohereLabs/cohere-transcribe-2.0"  # or the 450M -nano
processor = AutoProcessor.from_pretrained(model_id)
model = AutoModelForSpeechSeq2Seq.from_pretrained(model_id, device_map="auto")  # MPS on Apple Silicon
inputs = processor.apply_transcription_request("recording.m4a", language="zh")
outputs = model.generate(**inputs.to(model.device, dtype=model.dtype))
kw = {"audio_chunk_index": inputs["audio_chunk_index"]} if "audio_chunk_index" in inputs else {}
text = processor.decode(outputs, skip_special_tokens=True, **kw)[0]
```

Results (three human-read Mandarin samples from FLEURS, 105 characters): Nano at 5.7% CER, the 2B model at 1.0%. A 61-minute Taiwan-accented voice memo transcribed in 94 seconds on the 2B model (about 39× real time) — after fixing a real bug: audio longer than 35 seconds is chunked automatically, and a decode call missing `audio_chunk_index` returns only the first chunk. The first run of that recording produced 193 characters instead of 19,056.

Know the output shape too: the model writes mostly **Simplified Chinese** (keeping Arabic numerals and English terms like "prompt engineering" intact). Official limitations matter more: **no speaker diarization** — multi-speaker audio comes back as one mixed transcript — and no keyword boosting for custom vocabulary.

## How to use it

- For clips under four seconds, pass `language="zh"` explicitly; auto-detection is unreliable that short.
- If you need per-speaker transcripts, Transcribe 2 cannot help — diarize first, or accept a mixed transcript.
- Use CER downstream only as a stability check on transcription ("did the output change?"), never as proof that any TTS pronounced correctly.

## Limits and findings

- Discount the headline numbers: Cohere reports the lowest English WER among open models (4.39%), but that is English benchmarks. Our Chinese evidence is three samples; 1.0% CER does not transfer to Taiwan accents, multi-speaker meetings, or noisy rooms — the 61-minute memo still contained light-syllable misrecognitions like "第一間面試" heard as "第一間面什麼".
- Mac feasibility: the 2B model runs comfortably in 36 GB with MPS, and Nano is faster. Intel Macs fall back to CPU with Nano only; use the cloud there. An MLX conversion (`mlx-community/cohere-transcribe-2.0-bf16`) is the other Apple Silicon path, not tested in this round.

## The bottom line

ASR is a ruler, not a judge: it measures how well text can be guessed back, not whether words were pronounced right. Once the directions are clear, pronunciation checking falls back to your ears — which is the subject of the next part: how a cloned voice can sound like the speaker and still say the wrong words, proven in three minutes of listening.

## References

- [Cohere Transcribe 2 announcement](https://cohere.com/blog/transcribe-2)
- [Cohere Transcribe 2 model card and usage](https://huggingface.co/CohereLabs/cohere-transcribe-2.0)
- [Cohere Transcribe documentation (including diarization limits)](https://docs.cohere.com/docs/transcribe)
- [MLX conversion of Cohere Transcribe 2](https://huggingface.co/mlx-community/cohere-transcribe-2.0-bf16)
- [Stanford CS329Z Lecture 01 guide](/posts/ai/2026-09-09-stanford-cs329z-lecture-01-compound-ai-systems-en)

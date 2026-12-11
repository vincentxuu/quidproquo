---
title: "Designed Voices and Two-Speaker Mode: Gemini Voice Design in Practice"
date: 2026-12-11
type: deep-dive
category: ai
tags: [tts, gemini, text-to-speech, notebooklm]
lang: en
tldr: "A designed voice is created from a text description and stays usable by ID; native two-speaker mode generates a whole dialogue in one request, cutting a ten-turn conversation from a full day's quota (10 requests) to one. Our designed test-clear-male voice passed the eight-sentence tone pack cleanly."
description: "Part 5 of the Chinese Voice Generation series: how Gemini voice design works, the model-field pitfall in the design call, native multi-speaker request format, and quota economics for dialogue production."
series:
  name: "Chinese Voice Generation"
  order: 4
draft: false
---

> :globe: [中文版](/posts/ai/2026-12-11-gemini-designed-voices-dialogue)

[Part 3](/posts/ai/2026-12-11-voice-cloning-tone-errors-en) showed that zero-shot cloning cannot rescue pronunciation. This part is the working alternative: **design a new voice from a text description instead of cloning anyone's recording.** The model supplies the pronunciation knowledge; the description supplies the timbre. Our test-clear-male (_a clear-voiced Taiwanese man in his mid-thirties, precise articulation, moderate pace, crisp endings_) passed all eight tone-test sentences and is now the default Gemini voice in our pipeline.

## Designing a voice takes one sentence

A Gemini prompted voice is created with a single API call: name, gender, language (`zh-TW`), and a description. The API returns a persistent voice ID plus a short preview clip; after that, any text can be synthesized in that voice. We wrapped it in our CLI:

```bash
python tools/gemini_tts.py design "test-clear-male" male \
  "一位35歲左右的台灣男聲，聲音清晰明亮、咬字精確、語速適中、尾音俐落不拖，自然親切的解說口吻" \
  --lang zh-TW --out preview.wav
# returns a voice id such as voice_4mrwmgo07lil
```

One pitfall is worth knowing before you start: if the design call carries a `model` field pointing at the lite model, the API rejects it ("does not support Prompted Voice Design") and the error message itself gives the fix — **omit `model` and use the default voice-creation model; the resulting voice can then be used with any TTS model.** Our `design_voice` helper now omits the field. Another measured fact: **design calls do not consume synthesis quota** — we created this voice while both flash and lite synthesis quotas were exhausted.

Descriptions decide the outcome. "A pleasant female voice" yields a random voice; "female, around thirty, clear and bright, precise articulation, moderate pace" yields something you can verify item by item. Our four earlier designed voices (tw-male-casual, tw-male-calm, tw-female-bright, tw-female-calm) were each generated this way and kept only after passing the tone pack.

## Native two-speaker mode: the whole dialogue in one request

The Gemini API generates multi-speaker audio natively: `speech_config` becomes an object (instead of the single-speaker array), each speaker gets a label and a voice, and every turn carries a `speech_metadata` annotation naming the speaker and an optional style. This is the same mechanism behind NotebookLM-style continuous conversation — both voices generated in one context, so turn-taking prosody connects instead of being spliced together.

```python
resp = _request("POST", "interactions", {
    "model": MODEL,
    "input": [{"type": "user_input", "content": [
        {"type": "text", "text": turn_text, "annotations": [
            {"type": "speech_metadata", "speaker": "A", "style": "calm and clear"}]},
        # ... remaining turns
    ]}],
    "response_format": {"type": "audio"},
    "generation_config": {"speech_config": {"speakers": [
        {"speaker": "A", "voice": "voice_4mrwmgo07lil"},
        {"speaker": "B", "voice": "voice_ib6cs9rn8phv"},
    ]}},
})
```

We wrapped this as a `dialogue` subcommand (script lines prefixed `A:`/`B:`), with the automatic ASR check attached. Verification status at writing time: single-speaker synthesis with designed voices is fully tested (the tone pack ran this way); the two-speaker generator is implemented and syntax-checked, and its first end-to-end generation is pending the daily quota reset — see Limits.

## Quota economics: a 10× difference

The Gemini free tier allows **10 requests per day per model** (flash and lite are separate pools, reset at 16:00 Taiwan time). The same three-minute dialogue costs very differently by method:

| Method | Requests | Share of a day's quota |
|---|---|---|
| Line-by-line single-speaker synthesis (10 turns) | 10 | 100% of one model-day |
| Native two-speaker mode (one request) | 1 | 10% |
| Batched beats (several segments per request, split by silence; solo narration) | ~2 (at 7 beats per request) | 20% |

The rule: **compress request count first (two-speaker mode, batching), then spend what remains on line-level fixes.** Designing voices costs no synthesis quota, so build candidates on exhausted days and synthesize after the reset.

## How to use it

1. Write the description with verifiable attributes only: age band, gender, articulation, pace, ending shape — never "pleasant" alone.
2. Check the preview against the description item by item; redesign by editing the description. Design iterations are free.
3. Before registering a voice ID as a pipeline default, run the eight-sentence tone pack (method in the series overview).
4. Mark dialogue turns `A:`/`B:` and generate the whole segment in one request; run the automatic ASR check afterwards as a regression test (CER watches for drift; it does not prove pronunciation).

## Limits and findings

- At writing time, end-to-end two-speaker generation had not yet been verified (first attempt post-reset is the verification). The request format follows the official documentation; the remaining risk is how faithfully the model follows Chinese turn labels, with line-by-line synthesis as the fallback.
- Quota counts requests, not characters: one long script per request is the most efficient use, but request payloads have practical ceilings — our explainer-video pipeline keeps chunks around two to three minutes.
- Designed voices are persistent assets inside one account/project: IDs do not transfer across accounts. Archive the ID together with its description (we keep a `voices.txt` registry).

## The bottom line

Voice design splits the two problems cloning tangled together: the description controls who it sounds like, the model guarantees how it pronounces, and native two-speaker mode cuts the quota cost by tenfold. Within a free tier, this is currently the only route that passes both the ear test and the budget.

## References

- [Gemini TTS documentation: single-speaker, multi-speaker, and voice design](https://ai.google.dev/gemini-api/docs/speech-generation)
- [Multi-speaker voice configuration (Cloud Text-to-Speech)](https://docs.cloud.google.com/text-to-speech/docs/reference/rest/Shared.Types/MultiSpeakerVoiceConfig)
- [Why zero-shot cloning mispronounces Chinese (previous part)](/posts/ai/2026-12-11-voice-cloning-tone-errors-en)
- [Choosing a Chinese voice: series overview](/posts/ai/2026-12-11-chinese-voice-generation-overview-en)

---
title: "Pricing Watch｜OpenAI retires tts-1, tts-1-hd and gpt-4o-mini-tts on Jan 6, 2027, and the replacement runs on the Realtime API"
date: 2026-12-22
category: daily
type: digest
tags: [ai-agent, pricing, daily, openai]
lang: en
description: "OpenAI's deprecations page schedules the three text-to-speech models behind /v1/audio/speech for shutdown on 2027-01-06. The recommended replacement, gpt-realtime-2.1-mini, is not a drop-in for the speech endpoint, and only 15 days remain"
tldr: "OpenAI shuts down tts-1, tts-1-hd and gpt-4o-mini-tts on 2027-01-06. The recommended replacement, gpt-realtime-2.1-mini, runs on the Realtime API, so this is a change of call pattern, not just a model ID. Anyone on /v1/audio/speech needs to migrate and re-estimate voice costs now."
series:
  name: "AI Pricing Watch"
  order: 57
---

> :globe: [中文版](/posts/daily/2026-12-22-pricing-openai-tts-models-sunset)

## Summary of the change

OpenAI's deprecations page schedules the three text-to-speech models behind `/v1/audio/speech` for shutdown on 2027-01-06: `tts-1`, `tts-1-hd`, and `gpt-4o-mini-tts` with its two dated snapshots. The notice date was 2026-10-01, which leaves 15 days. The price is not the hard part. The recommended replacement, `gpt-realtime-2.1-mini`, runs on the Realtime API and cannot be dropped into the existing speech endpoint. This is a migration of call pattern, not a one-line model ID swap.

## Before and after

No new unit price was announced. What changes is availability and the billing unit.

| Item | Old | New | Change | Effective |
|---|---|---|---|---|
| `tts-1` | $15.00/1M characters | Retired, use `gpt-realtime-2.1-mini` | Removed | 2027-01-06 |
| `tts-1-hd` | $30.00/1M characters | Retired, use `gpt-realtime-2.1-mini` | Removed | 2027-01-06 |
| `gpt-4o-mini-tts` text input | $0.60/1M tokens | Retired, use `gpt-realtime-2.1-mini` | Removed | 2027-01-06 |
| `gpt-4o-mini-tts` audio output | $12.00/1M tokens | Retired, use `gpt-realtime-2.1-mini` | Removed | 2027-01-06 |
| `gpt-realtime-2.1-mini` audio in/out | n/a (new replacement) | $10.00/$20.00 per 1M tokens, cached input $0.30 | New pricing | Current |
| `gpt-realtime-2.1-mini` text in/out | n/a (new replacement) | $0.60/$2.40 per 1M tokens | New pricing | Current |

A second batch of Realtime and audio models (`gpt-realtime`, `gpt-realtime-mini`, `gpt-audio`, `gpt-audio-mini` and others) retires on 2027-01-20, with `gpt-realtime-2.1`, `gpt-realtime-2.1-mini` or `gpt-audio-1.5` as replacements.

## Cost estimate

OpenAI does not publish a per-minute figure for `gpt-realtime-2.1-mini`, so only the old pricing can be computed with certainty. The new cost has to be measured.

**Scenario**: a support agent producing 10,000 spoken replies per day, averaging 600 characters each, over 30 days, so 180M characters per month.

| | `tts-1` | `tts-1-hd` | New replacement |
|---|---|---|---|
| Monthly cost | $2,700 | $5,400 | Cannot be derived from public prices |

The replacement bills per audio token, and the official pages give no fixed conversion from characters to audio output tokens. Run about 100 real replies before switching, read the audio output token count from the usage report, and multiply by $20.00 per 1M tokens to get your own monthly figure.

## What it means for developers and teams

### Who is hit hardest

Nobody benefits on price. Teams that treat speech synthesis as a plain text-in, audio-out HTTP call are affected most, for example voice replies in support, audio content, and notification playback. They now face a protocol change, not only a model change.

### Competitive picture

OpenAI is folding speech synthesis into the Realtime product line, and single-purpose speech model IDs are disappearing. Azure OpenAI runs on a different calendar: `tts` 001, `tts-hd` 001 and `gpt-4o-mini-tts` 2025-03-20 retire on 2027-01-20, `gpt-4o-mini-tts` 2025-12-15 on 2027-06-15, with Azure Text to speech listed among the options. The same model can live five months longer on Azure than on OpenAI direct, so check which endpoint you actually call.

### What to do

- If you call OpenAI's `/v1/audio/speech` directly: migrate before January 6. OpenAI's speech guide states that `gpt-realtime-2.1-mini` is not a supported model for that endpoint.
- If you go through Azure OpenAI: open the deployment details and read the model and version, because deployment names can be custom and the version decides between January 20 and June 15.
- If you need word-for-word reading: OpenAI warns that Realtime speech may not match your text exactly, so compare the full recording against the source text instead of assuming equivalence.
- If you want to keep a plain speech-synthesis call: the official page lists no same-endpoint replacement, so check availability and pricing of other voice vendors before committing.

## Time-sensitive notice

**Shutdown dates**: 2027-01-06 (`tts-1`, `tts-1-hd`, `gpt-4o-mini-tts` and snapshots); 2027-01-20 (second batch of Realtime and audio models). Migrate to `gpt-realtime-2.1-mini` on the Realtime API before then. Migration guide: [OpenAI speech guide](https://developers.openai.com/api/docs/guides/text-to-speech).

## Takeaway

I used to read "model retired" as "change the model name and rerun the tests." Here the replacement lives on a different endpoint, so the call protocol and the billing unit (characters become audio tokens) both change. The old bill can be computed in a minute, and the new one needs a measurement. When reading a retirement notice, check the date, and also check whether the replacement is a drop-in.

## References

- [OpenAI Developers: Deprecations (tts-1, tts-1-hd, gpt-4o-mini-tts shut down 2027-01-06, replaced by gpt-realtime-2.1-mini)](https://developers.openai.com/api/docs/deprecations)
- [OpenAI Developers: API Pricing (unit prices for tts-1, tts-1-hd, gpt-4o-mini-tts and gpt-realtime-2.1-mini)](https://developers.openai.com/api/docs/pricing)
- [TTS Compared: Discontinued AI Voice and TTS Tools 2026 Tracker (OpenAI and Azure calendars, replacement is not a drop-in)](https://ttscompared.com/discontinued-ai-voice-tools/)

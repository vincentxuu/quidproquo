---
title: "Fine-Tuning Your Own Voice: The GPT-SoVITS Route and Recording Specs"
date: 2026-12-11
type: deep-dive
category: ai
tags: [tts, voice-cloning, text-to-speech]
lang: en
tldr: "When zero-shot cloning cannot fix pronunciation, fine-tuning is the only route that learns your tones: GPT-SoVITS advertises few-shot tuning from one minute of data with built-in slicing, ASR, and labeling tools, but warns that Mac GPU training quality is significantly lower — and this site has not run it yet."
description: "Final part of the Chinese Voice Generation series: fine-tuning your own voice with GPT-SoVITS — official few-shot claims, dataset preparation, the Mac-versus-cloud-GPU reality, and verification with held-out tone sentences."
series:
  name: "Chinese Voice Generation"
  order: 8
draft: false
---

> :globe: [中文版](/posts/ai/2026-12-11-finetune-your-own-voice)

[Part 3](/posts/ai/2026-12-11-voice-cloning-tone-errors-en) showed zero-shot cloning cannot fix pronunciation: the model learns timbre from a reference clip and guesses the tones of new words. One route remains — **fine-tuning**: train on your own recordings so the model writes "how each word is pronounced" into its weights. This is the final part of the series, with the evidence status stated up front: **this site has not run a fine-tune yet.** The workflow below comes from the [GPT-SoVITS](https://github.com/RVC-Boss/GPT-SoVITS) repository and our recording measurements from earlier parts; verification reuses the same tone pack.

## What fine-tuning actually learns

GPT-SoVITS pairs a GPT model (text → speech tokens) with a SoVITS vocoder (tokens → waveform). The project advertises two modes:

- **Zero-shot**: a 5-second sample, instant synthesis — the route part 3 rejected.
- **Few-shot fine-tuning**: officially, "just 1 minute of training data" improves voice similarity and realism. The crucial difference: during tuning, the model internalizes the text-to-pronunciation mapping of your training clips.

That is exactly the piece zero-shot lacks. If your recordings say 量 as liàng and 重試 as chóng, a fine-tuned model carries those readings into new sentences instead of guessing.

## Data: slice, label, hold out

The official WebUI training flow is six steps in order: enter the audio path → slice into small chunks → denoise (optional) → ASR transcription → proofread the transcripts → open the training tab. The training-set format is a `.list` file, one record per line:

```text
vocal_path|speaker_name|language|text
e.g. /data/voice/001.wav|xiaoxu|zh|請把這個量詞重試一次。
```

Recording specs tighten the checklist from [part 4](/posts/ai/2026-12-11-reference-audio-quality-en):

1. **Coverage before duration**: the script should deliberately include the tricky word types (polyphones, English terms, numbers) instead of one long natural monologue. The marketed "1 minute" is a runnable floor, not a quality guarantee — our recommendation is 5–10 minutes of consistent material before the first training run.
2. **Hold out the verification set**: record the eight tone-pack sentences for acceptance testing and keep them out of the training data, or you will measure memorization instead of generalization.
3. **Proofreading is mandatory**: ASR transcripts silently "correct" tones (part 1's lesson). Training labels copied from ASR output teach the model ASR's guessing habits. Proofread every line's characters and readings by ear.

## Platform reality: Mac vs cloud GPU

The official macOS install notes are blunt: **models trained with GPUs on Macs come out significantly lower in quality than on other devices**, so the macOS installer currently defaults to CPU (with an MPS option). Official inference numbers put M4 CPU at RTF ≈ 0.526 — slower than real time, fine for verification, unsuitable for volume.

Two practical routes:

- **Local Mac**: installs and runs end-to-end for pipeline rehearsal, with discounted training quality and speed. Treat it as a dress rehearsal.
- **Cloud GPU**: the serious training path. Hands-on testers use Korean-style GPU rentals (AutoDL and similar), loading dependencies and weights in cheap no-GPU mode first, then switching to GPU mode for training. Training time scales with data and epochs; this site has no measured figure to quote, so measure on your first run.

## Verification: same tone pack, held-out sentences

After tuning, grade with the identical eight sentences, kept out of training:

1. Listen word by word on sentences the model never saw in training (量詞 in a new sentence, 重試 before a new verb).
2. Target 8/8 clean. With one or two misses, check whether those word types were missing from the training script and record more of them — retrain on coverage before touching hyperparameters.
3. Timbre similarity is judged last. Pronunciation first, always in that order (the series overview's rule).

## Licensing boundary

Fine-tune only your own voice: your recordings, your model, clean chain of rights. Training on someone else's voice — Edge, Gemini presets, NotebookLM hosts — builds a derived model from a provider's voice asset and carries the same terms risk as cloning it in part 3; fine-tuning does not exempt it. Before commercial use, read the licenses of the GPT-SoVITS repository and of each pretrained weight set separately; they are independent documents.

## Limits and findings

- **Not yet implemented here**: everything above the verification step is procedure and vendor documentation, not a measured result from this site. The "tested" labels in earlier parts do not apply to this one.
- The official "1 minute" claim is graded on similarity and realism; no published per-word tone accuracy backs it. Our 5–10 minute coverage recommendation is extrapolated from part 4's measurements, not a vendor number.
- Small datasets overfit: one or two minutes of uniform material can memorize a delivery template and make new sentences stiff. Coverage of word types beats raw minutes.

## The bottom line

Nine routes later, fine-tuning is the only path that learns your tone system — and the most expensive one, taken last for good reason: clean recordings first (part 4's specs), a verification pack second (the overview's method), training third. The series' closing rule still holds: the cost of making a voice is not money, it is verification. Fine-tuning merely changes what you verify — from a vendor's model to one you trained yourself.

## References

- [GPT-SoVITS official repository (features, installation, dataset format, fine-tuning flow)](https://github.com/RVC-Boss/GPT-SoVITS)
- [Why zero-shot cloning mispronounces Chinese (part 3)](/posts/ai/2026-12-11-voice-cloning-tone-errors-en)
- [Reference quality: muffle, nasality, and dragging tails (part 4)](/posts/ai/2026-12-11-reference-audio-quality-en)
- [Choosing a Chinese voice: series overview](/posts/ai/2026-12-11-chinese-voice-generation-overview-en)

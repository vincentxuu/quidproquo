---
title: "Model Card | MOBIUS-1 Flash"
date: 2026-12-31
category: daily
type: digest
tags: [ai-agent, model-release, daily, vllm-sr, model-family-mobius]
lang: en
description: "The vLLM Semantic Router team (AMD SR Team) open-sources MOBIUS-1 Flash, a 9B loop-transformer decision model that reruns its middle 12 layers, writes no free text, and answers choice, yes/no, score, extract and verify questions; 93.1% on Decision Bench in the authors' own run"
tldr: "MOBIUS-1 Flash (vllm-sr/mobius-1-flash): Apache-2.0, about 8.4B parameters, a loop transformer whose middle 12 of 32 layers run twice (44 layers of effective depth). It answers up to 4,096 questions from one read, each with a confidence. Authors' own Decision Bench run: 93.1% (997 of 1,071), calibration error 0.02. All numbers are self-run; the official boards have not listed it yet. BF16 is about 15.7 GiB, INT4 about 6.4 GiB."
series:
  name: "AI Model Tracker"
  order: 153
glossary:
  - term: "MOBIUS"
    def: "A decision-model family from the vLLM Semantic Router team: a loop transformer that reads an input once and answers many structured questions, each with a confidence"
  - term: "Loop Transformer"
    def: "An architecture that reruns a few middle layers with the same weights, trading extra passes for depth without adding parameters"
---

> :globe: [中文版](/posts/daily/2026-12-31-model-vllm-sr-mobius-1-flash)

## Model info

| Item | Value |
|---|---|
| Model ID | `vllm-sr/mobius-1-flash` (BF16 reference); quantized `vllm-sr/mobius-1-flash-FP8`, `vllm-sr/mobius-1-flash-INT4` |
| Vendor | vLLM Semantic Router project (README credits The AMD SR Team) |
| Parameters | Called 9B by the authors; about 7.94B in the safetensors count on HF, 8.39B loaded per the docs page; Qwen3.5 text backbone plus a vision encoder |
| Context window | 262,144 tokens (`max_position_embeddings` in `config.json`; the README does not advertise it) |
| Input price (USD/1M tokens) | Not applicable (self-hosted weights, no official hosted API price) |
| Output price (USD/1M tokens) | Not applicable (the model writes no text; output tokens are 0) |
| Open source | Yes (Apache-2.0) |
| Release date | 2026-12-28 (HF repo creation, UTC; no separate announcement date) |
| Official announcement | [MOBIUS-1 Flash docs page (vLLM Semantic Router)](https://vllm-sr.ai/docs/model-runtime/supported-models/mobius/mobius-1-flash) |
| HuggingFace | [vllm-sr/mobius-1-flash](https://huggingface.co/vllm-sr/mobius-1-flash) |
| Family | MOBIUS (the 30B flagship [MOBIUS-1](https://huggingface.co/vllm-sr/mobius-1) landed on 2026-12-22; Flash is the small one) |

This is not a chat model. MOBIUS-1 Flash is a "decision model": you give it text, an image, a video or a PDF plus a set of structured questions, and it returns an answer and a probability for each. The README's sample shows `output_tokens: 0` because answers come from a readout head on the last layer, not from token-by-token generation.

## Highlights

- **Depth by rerunning, not by growing**: the middle 12 layers of the 32-layer model (three loops of 4 layers) each run twice with the same weights, for 44 layers of effective depth (4 prelude, 12 looped twice, 16 coda) and no extra parameters.
- **One read, many answers**: 64 questions about one text take 222 ms (4.5 s asked one by one); one request takes up to 4,096 questions in about 8.3 s. The figures are the authors' own, FP8 on one AMD Instinct MI325X, a text of about 2,000 tokens.
- **It says how sure it is**: on Decision Bench the model says about 92% and is right 93% of the time, a calibration error of 0.02. On text by other authors it says 83% and is right 78% (error 0.06).
- **Nine question types**: Choice, Yes/No and Score read every modality; Extract, Span, Verify and Relation read text and PDF; Box reads images and video; Track reads video. The last six are extensions on a frozen core, and the authors say loading them leaves the core's answers identical "down to the last bit".
- **Fits a small card**: BF16 15.7 GiB (24 GB card), FP8 9.2 GiB (16 GB), INT4 6.4 GiB (12 GB).

## Benchmarks

| Benchmark | MOBIUS-1 Flash (9B) | Family flagship MOBIUS-1 (30B) | Competitors / peers |
|---|---|---|---|
| Decision Bench (1,071 questions, BF16) | 93.1% (997) | 95.1% (1,019) | Claude Sonnet 5 92.6%, GPT-5.6 Luna 92.6%, GLM-5.3-Flash 92.3%, Claude Haiku 4.5 90.6% (the board's own numbers, bench-v4, 2026-12-25) |
| Jev Decision Index (37 public benchmarks, guess-corrected) | 71.5 | 73.5 | Nemotron-3.5-Decision-8B 70.6, Meteor 9B 70.5, Jev 1.16 64.6 |
| Sealed questions (kept until weights froze) | 72.0 | n/a | Nemotron-3.5-Decision-8B 71.1 |
| Authors' 15-kind decision test | 78.5 | n/a | best of 38 open models under 10B: 68.3 |

**Every Flash number here is a run by the vLLM-SR team.** The Decision Bench and Jev scores come from the boards' own tools run in BF16, and EVALUATION.md says the boards' scores "are added when they are published", so the official boards do not list Flash yet. The comparison rows are the boards' own; same-size open models were rerun by the team. Quantized Decision Bench scores: FP8 92.8%, INT4 92.3%.

## Versus the flagship and competitors

**The pitch is value, not first place.** On Decision Bench, Flash's 93.1% is above the board's Claude Sonnet 5 (92.6%) and GPT-5.6 Luna (92.6%), but below the family flagship MOBIUS-1 (95.1%), Microsoft Decision 1.1 (95.0%) and Gemini Decision 2 (94.6%). So at a size that fits a 12 GB card it beats general-purpose large models, while still trailing larger specialist decision models at the top. The gaps are one to two points and self-run, so do not read them as a stable ranking.

**Wins and losses are uneven.** Of the 37 Jev benchmarks, Flash does well on language and tool items (BFCL 98.4, BANKING77 94.5, HoVer 90.5) and lags where deep reasoning or knowledge matters: GPQA Diamond 49.0 (Jev 1.16: 75.5), MMLU-Pro 70.2 (Jev 1.16: 84.9), GSM8K 78.9 (30B flagship: 91.7). That fits the design: nothing is written out, and the second pass adds only some depth.

**Pricing:** none. These are weights, not an API. The cost is the GPU. The team serves it through vLLM Semantic Router's engine mode (`vllm-sr serve`); the docs list AMD Instinct MI300X and MI325X (gfx942) as the verified hardware, and native vLLM, SGLang, Ollama, llama.cpp and Transformers support is listed in the README as "next".

## What it means for agent development

Flash fits the **routing and gating layer** of an agent, not the reasoning layer. Reading once and answering 64 questions matches the small judgments an agent loop makes every turn: which tool should take this request, does it need a human, does this output have support in its source, is there PII. Doing these by generating text with a large model is slow and costly; this takes about 70 ms by the authors' own headline claim.

- If you build support or ticket-routing agents: ask "which team, is there a deadline, how angry" in one call, set thresholds on the probabilities, auto-pass what clears them and send the rest to a person. That is exactly what the confidence output is for.
- If you build RAG or hallucination-sensitive agents: the Verify type checks an answer against its source and returns which parts are unsupported; Span can find PII. These are extension types that the docs say are available only through the System One API, not routing rules, so confirm your deployment path first.
- Not a fit: tasks that need written reasoning (it generates no text), cases that need the last points of accuracy (the authors themselves point to the 30B flagship), and production on non-AMD stacks (verified hardware lists only MI300X and MI325X; other framework support is still coming). Quantized versions match the BF16 answers 99 times in 100, not 100.

## Takeaway

I assumed better judgment needs longer reasoning or a bigger model. MOBIUS takes a third route: no reasoning, no extra parameters, just rerun the middle layers once and read probabilities directly. It is a reminder that many small decisions inside an agent do not need generated text; they need a cheap, fast classifier that can say how sure it is. But before you trust it, remember the 93.1% has so far only been run by its authors.

## References

- [vllm-sr/mobius-1-flash model page and README (Hugging Face): architecture, features, sizes, usage, license](https://huggingface.co/vllm-sr/mobius-1-flash)
- [MOBIUS-1 Flash EVALUATION.md: full Decision Bench, Jev Decision Index and calibration tables and methods](https://huggingface.co/vllm-sr/mobius-1-flash/raw/main/EVALUATION.md)
- [MOBIUS-1 Flash config.json: max_position_embeddings 262144, 32-layer setup](https://huggingface.co/vllm-sr/mobius-1-flash/raw/main/config.json)
- [MOBIUS-1 Flash docs page (vLLM Semantic Router): 8.39B parameters, memory needs, question-type support, verified hardware](https://vllm-sr.ai/docs/model-runtime/supported-models/mobius/mobius-1-flash)
- [vllm-sr/mobius-1 (30B flagship) model page (Hugging Face)](https://huggingface.co/vllm-sr/mobius-1)
- [Decision Bench leaderboard](https://decisionbench.ai)
- [vLLM Semantic Router (GitHub): native-support tracking issue and engine-mode serving](https://github.com/vllm-project/semantic-router/issues/10366)

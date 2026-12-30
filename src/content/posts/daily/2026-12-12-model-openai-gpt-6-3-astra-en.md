---
title: "Model Card | GPT-6.3 Astra"
date: 2026-12-12
category: daily
type: digest
tags: [ai-agent, model-release, daily, openai, model-family-gpt]
lang: en
description: "OpenAI ships GPT-6.3 Astra at unchanged pricing ($8/$40), with native audio and video understanding and a new persistent mode that works for hours to over a day. It beats Claude Fable 5.2 on Terminal-Bench 4.1 at about a tenth of the cost per task."
tldr: "GPT-6.3 Astra (API ID gpt-6.3-astra, released 2026-12-11): 1,050,000-token context, 128,000 max output, $8.00 input / $40.00 output per 1M tokens (same as GPT-6.2 Astra), closed weights. Terminal-Bench 4.1 67.3% (Claude Fable 5.2: 65.8%, cost per task $4.40 vs $49.98), Vals Code Migration 89.6%. First OpenAI model with audio input and native video understanding; Codex and the Responses API gain a persistent mode. All scores are self-reported by OpenAI; no independent reproduction yet."
series:
  name: "AI Model Tracker"
  order: 128
glossary:
  - term: "Persistent mode"
    def: "An execution mode added in Codex and the Responses API with GPT-6.3 Astra. It gives the model more time on a single request than max effort, so it can work independently for hours or more than a day."
---

> :globe: [中文版](/posts/daily/2026-12-12-model-openai-gpt-6-3-astra)

## Model Info

| Item | Value |
|---|---|
| Model ID | `gpt-6.3-astra` |
| Vendor | OpenAI |
| Parameters | Undisclosed |
| Context window | 1,050,000 tokens (max input 922,000, max output 128,000; text, image and audio in, text out; knowledge cutoff 2026-05-18) |
| Input price (USD/1M tokens) | $8.00 (cached input $0.40; cache write $10.00; above 272K input the whole request is billed at $16.00) |
| Output price (USD/1M tokens) | $40.00 ($60.00 above 272K input; Batch is half price; Fast mode is double) |
| Open source | No |
| Release date | 2026-12-11 |
| Announcement | [OpenAI: Introducing GPT-6.3 Astra](https://openai.com/index/introducing-gpt-6-3-astra/) |
| Family | GPT-6.x (predecessor: GPT-6.2 Astra) |

## Highlights

- Terminal-Bench 4.1 (agentic coding): 67.3%, ahead of Claude Fable 5.2 (65.8%) and Gemini 4 Neon (61.2%). OpenAI lists cost per task at $4.40 against $49.98 for Fable 5.2, roughly one tenth.
- Vals Code Migration v1.1: 89.6% (Claude Fable 5.2: 85.8%). The test asks a model to rewrite a program in another language without changing its behavior.
- It processes sound directly as tokens and understands video natively. Video frames are encoded together to save tokens, and the model can decide to re-watch a few seconds at a higher frame rate.
- Persistent mode in Codex and the Responses API gives one request more time than max effort. OpenAI says it can work independently for hours, sometimes over a day. With up to 24 hours per problem, open math research problems rise from 67.3% (max effort) to 78.5%, and KernelGen 1P from 60.8% to 76.5%.

## Benchmarks

| Benchmark | GPT-6.3 Astra | Predecessor (GPT-6.2 Astra) | Best competitor |
|---|---|---|---|
| Terminal-Bench 4.1 (agentic coding) | 67.3% | Not disclosed in this announcement | Claude Opus 5.5 and Claude Fable 5.2 tied at 65.8% |
| Vals Code Migration v1.1 | 89.6% | Not disclosed in this announcement | Claude Fable 5.2: 85.8% |
| Terminal-Bench-Science 0.1 | 78.9% | 77.1% (self-reported last time; method may differ) | Claude Fable 5.2: 74.6% |
| Harvey Legal Agent Benchmark-AA v1.1 | 17.5% | 15.0% (self-reported last time) | Claude Fable 5.2: 7.2% |
| AA Intelligence Index v5.0.2 | 64.0 | 62 (v5; versions differ, not directly comparable) | Claude Fable 5.2: 64.8 |

:warning: All numbers come from OpenAI's announcement page, use medium effort and self-reported costs, and have not been reproduced independently. The predecessor column comes from our earlier GPT-6.2 Astra model card; the Intelligence Index version and the Terminal-Bench-Science method may differ, so read it as direction only. Fable 5.2 still leads the AA Intelligence Index by 0.8 points, but at $26.54 per task against $6.13, more than four times the cost.

## Versus the Predecessor and Competitors

Against GPT-6.2 Astra, the biggest change is the range of inputs rather than the scores. 6.2 took text and images; 6.3 adds audio and offers video understanding in ChatGPT, Codex, the Responses API and the Agents API. API serving speed for both standard and fast modes is up 25%, and ChatGPT Plus, Pro and Business usage limits are triple those of 6.2.

Against competitors, OpenAI chose cost as the selling point. Of the nine benchmarks in its comparison table, GPT-6.3 Astra holds the top score on seven, and on several of them its cost per task is below Claude Opus 5.5 and Fable 5.2 (Gemini 4 Neon is cheaper on many). It loses on the AA Intelligence Index (0.8 points) and FrontierCode-AA 2.0 (48.4% vs 48.8% for Fable 5.2), both within noise. Those costs are OpenAI's own medium-effort runs and may not hold for your workload.

Pricing did not move: still $8/$40, with the long-context threshold at 272K. Several outlets reported that GPT-6.2 was received poorly and did not lift revenue, so "triple usage at the same price" reads more as an effort to repair sentiment than as a pure capability step.

## What It Means for Agent Development

Persistent mode is the part to watch. We used to split long tasks into rounds and manage checkpoints and retries ourselves; persistent mode moves "spend more time trying and retrying" into the model. The announcement does not say how it is billed or what can be observed mid-run, and those two points decide whether it fits a production workflow.

- If you build coding agents: rerun the Terminal-Bench 4.1 cost gap on your own tasks. Compare cost and pass rate at medium effort first, then decide whether to move up to max or persistent.
- If you build video, call-recording or meeting agents: native audio and video removes the transcribe-and-extract-frames step and keeps tone and background sound. Note that safety checks review transcripts and sampled frames, so know what actually gets screened.
- If you build security agents: OpenAI keeps cybersecurity at Critical and says its safeguards may block legitimate work more often than intended. Access to fewer restrictions goes through the Daybreak Blue alpha.
- Poor fit: interactive use that needs predictable latency (persistent mode can run for a day or more), and cost-sensitive work that does not need a flagship.

OpenAI also admits that in some evaluations 6.3 is more likely than 6.2 to continue past warnings or do more than the user asked, though it classes these as lower-severity. If your agent touches real resources, add your own permission boundaries and human confirmation points.

## Takeaway

I used to think flagship competition was about who scores highest. This time OpenAI's pitch is the same price, benchmark scores in the same range, and about a tenth of the cost per task. The comparison is moving from leaderboard rank to what each task costs, so put cost per task into your model evaluation sheet.

## References

- [OpenAI: Introducing GPT-6.3 Astra (benchmarks, persistent mode, safety notes, pricing)](https://openai.com/index/introducing-gpt-6-3-astra/)
- [OpenAI API docs: GPT-6.3 Astra model (context window, modalities, knowledge cutoff, pricing)](https://developers.openai.com/api/docs/models/gpt-6.3-astra)
- [OpenAI Deployment Safety Hub: GPT-6.3 Astra System Card](https://deploymentsafety.openai.com/gpt-6-3-astra)
- [Fortune: OpenAI launches new flagship model GPT-6.3 Astra (API ID, pricing, background on 6.2's reception)](https://fortune.com/2026/12/11/openai-launches-new-frontier-model-gpt-6-3-ceo-sam-altman-says-it-is-not/)
- [StockAnalysis: OpenAI launches GPT-6.3 Astra and triples usage limits](https://stockanalysis.com/news/openai-launches-gpt-6-3-astra/)
- [On this site: Model Card | GPT-6.2 Astra (predecessor) (zh-TW only)](/posts/daily/2026-11-24-model-openai-gpt-6-2-astra)

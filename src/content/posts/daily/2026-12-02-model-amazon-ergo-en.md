---
title: "Model Card: Amazon Ergo"
date: 2026-12-02
category: daily
type: digest
tags: [ai-agent, model-release, daily, amazon, model-family-ergo]
lang: en
description: "Amazon ships its first open-weights frontier model, Ergo — 1.1T parameters (55B active), 1M context, $1/$3 per million tokens — and benchmarks it against the open-weights leader Kimi K3.1 Pro instead of its own closed flagships"
tldr: "Amazon Ergo: a 1.1T-total/55B-active MoE model with a 1M-token context window, priced at $1 input / $3 output per 1M tokens, open-weights and free for commercial use. On Amazon's internal held-out FMR-Bench AI SWE eval it scores 65.4 versus open-weights leader Kimi K3.1 Pro's 58.6, and it's 50% faster and 10% cheaper per task — but on the public DeepSWE benchmark it still trails Kimi K3.1 Pro (74.2% vs 77.9%) and lags well behind Amazon's own closed flagships Opus 5.5 (85.3) and GPT-6 Astra (80.8)."
series:
  name: "AI Model Tracker"
  order: 119
glossary:
  - term: "Ergo"
    def: "Amazon Frontier Model Research's (FMR) open-weights frontier model family; the first release targets software engineering and agentic workflows"
---

> :globe: [中文版](/posts/daily/2026-12-02-model-amazon-ergo)

## Model Details

| Field | Value |
|---|---|
| Model ID | `Amazon-FMR/Ergo` |
| Vendor | Amazon (Amazon Frontier Model Research, FMR) |
| Parameters | 1.1T total, 55B active (MoE; 256 routed experts + 1 shared expert, 8 routed experts active per token) |
| Context Window | 1,000,000 tokens (128,000-token max output) |
| Input Price (USD/1M tokens) | $1.00 (cached input: $0.03) |
| Output Price (USD/1M tokens) | $3.00 |
| Open Source | Yes (Amazon Ergo Open-Weights License; free, commercial use allowed, subject to an acceptable-use policy) |
| Release Date | 2026-12-01 |
| Official Announcement | [Amazon News: Introducing Amazon Ergo](https://www.aboutamazon.com/amazon-ergo) |
| HuggingFace | [Amazon-FMR/Ergo](https://huggingface.co/Amazon-FMR/Ergo) (MXFP4; MXFP8 and BF16 variants also available) |
| Family | Amazon Ergo 1.0 (Amazon's first open-weights frontier model) |

## Capability Highlights

- On Amazon's own held-out FMR-Bench "AI SWE" eval, Ergo scores 65.4 pass@1 — the highest among open-weights models, ahead of the open-weights leader Kimi K3.1 Pro's 58.6
- On Amazon Bedrock (Trainium3 chips), Ergo generates 400+ output tokens per second — Amazon says over twice as fast as comparable models — and reaches 2,200 tokens per second in a limited-preview "Turbo mode" on the newly announced Trainium3SR chip (pricing not yet announced)
- Amazon claims its base model's training compute efficiency is 19.6x that of Kimi K2 Base on code and 5.9x on documents, reaching a lower loss with far less training compute than rivals
- Open weights can be self-hosted with vLLM or SGLang, and Ergo already works as a backend model inside third-party coding-agent tools including Claude Code, Codex, OpenCode, and Kiro

## Benchmark Results

| Benchmark | Ergo | Open-weights leader: Kimi K3.1 Pro | Amazon's own closed flagships (current gen) |
|---|---|---|---|
| FMR-Bench AI SWE (held-out, internal) | 65.4 | 58.6 | Opus 5.5: 85.3 / GPT-6 Astra: 80.8 |
| DeepSWE pass@1 (public) | 74.2% | 77.9% (best open-weights) | Opus 5.5: 71.3% / GPT-6 Astra: 71.2% |
| FrontierSWE v2 (public) | 31.5% (#1 U.S. open-weights) | 29.3% | — |
| Terminal-Bench 4.0 pass@1 (public) | 46.2% | 63.3% (best open-weights) | GPT-6 Astra: 58.3% |
| Terminal-Bench Science 0.1 pass@1 (public) | 21.3% | 35.7% (best open-weights) | GPT-6 Astra: 67.9% / Opus 5.5: 61.2% |

FMR-Bench AI SWE is Amazon's own internal held-out eval (its data is excluded from training); the rest are publicly checkable leaderboards. On DeepSWE, Terminal-Bench 4.0, and Terminal-Bench Science 0.1, Ergo is not the top open-weights model — Kimi K3.1 Pro leads all three. FrontierSWE v2 is the only public leaderboard where Ergo ranks first among open-weights models. All numbers are from Amazon's comparison tables in its December 1, 2026 announcement.

## Versus the Prior Generation and Competitors

Amazon's framing choice here is deliberate: rather than measure itself against the current flagships from Claude, GPT, or Gemini, it benchmarks directly against Kimi K3.1 Pro, today's open-weights coding leader. On the three publicly verifiable leaderboards — DeepSWE, Terminal-Bench 4.0, and Terminal-Bench Science 0.1 — Ergo still trails Kimi K3.1 Pro. The only public leaderboard where it wins is FrontierSWE v2 (31.5% vs. 29.3%), plus its own internally designed, data-undisclosed held-out eval, FMR-Bench AI SWE (65.4 vs. 58.6). That means the claim of "best coding performance among open-weights models" currently holds only on Amazon's own test; no independently reproducible public benchmark has yet put Ergo in first place.

Speed and cost are where Ergo's differentiation actually holds up. On the same set of AI SWE tasks, Ergo averages 14.3 minutes and $1.41 per task, versus Kimi K3.1 Pro's 21.7 minutes and $1.58 — 50% faster and 10% cheaper. Against Amazon's own closed models, Ergo still trails the current flagships Opus 5.5 (85.3 on FMR-Bench) and GPT-6 Astra (80.8) by 15–20 points, but it has caught up to — and in some cases surpassed — the previous generation of closed models, GPT-5.5 (55.3) and Opus 4.8 (40.8). Amazon's own announcement is explicit that this is "the first step on our path to safe frontier intelligence" — a starting point, not an end state.

## What This Means for Agent Development

If you're building a coding agent that needs high-concurrency, latency- and cost-sensitive inference: Ergo's 400+ tokens/second on Bedrock combined with $1/$3 pricing, plus drop-in support inside Claude Code, Codex, and Kiro, makes it one of the few options that pairs open weights with low latency and low cost. It's a good fit for high-frequency, multi-turn tool-calling automation, or as a cost-efficient fallback layer behind a heavier closed model.

If you're building long-running enterprise automation rather than pure coding tasks: the use cases Amazon showcased — three-way invoice matching, triaging a weekend's backlog of support email — show a model that explores, verifies, and closes out an ambiguous task on its own. That "hand it a fuzzy goal and let it finish, verifying itself" pattern is closer to what real agent workflows need than simple question-answering.

Not a fit: any task that requires reading images, screenshots, or other visual input — this release of Ergo is text-only — or scenarios that need top-tier quality on the first attempt. Ergo "always reasons," so even simple tasks burn extra tokens and take longer, and its first-attempt accuracy still trails the strongest closed models. For long-running agentic work, let it test and verify its own output before treating the task as done.

## Takeaway

Amazon chose not to challenge Claude, GPT, or Gemini's current flagships head-on; instead it swapped in the open-weights leader Kimi K3.1 Pro as its comparison point and led with "50% faster, 10% cheaper" rather than "highest score" — a different pitch than the usual "we're now #1" launch narrative. Worth noting: Amazon's own numbers admit Ergo trails Kimi K3.1 Pro on most public benchmarks, taking the lead only on one public leaderboard and its own internally run held-out eval. When reading a "best among open-weights models" claim, check which leaderboard it is, whose data it used, and whether the number is a publicly reproducible score or a vendor-run held-out result before taking it at face value.

## References

- [Amazon News: Introducing Amazon Ergo](https://www.aboutamazon.com/amazon-ergo)
- [Amazon-FMR/Ergo-bf16 model card (Hugging Face)](https://huggingface.co/Amazon-FMR/Ergo-bf16)
- [Amazon Bedrock: Ergo user guide](https://docs.aws.amazon.com/bedrock/latest/userguide/model-card-amazon-ergo-1-0.html)
- [AWS re:Invent 2026: AI innovations, AWS news and launches](https://www.aboutamazon.com/news/aws/aws-re-invent-2026-ai-news-updates)

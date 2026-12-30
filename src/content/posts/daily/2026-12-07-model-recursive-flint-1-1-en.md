---
title: "Model Card | Recursive Flint 1.1"
date: 2026-12-07
category: daily
type: digest
tags: [ai-agent, model-release, daily, recursive, model-family-flint]
lang: en
description: "Six weeks after Flint, Recursive ships 1.1 — the same 40B MoE pretrained base with only post-training redone: Terminal-Bench 2.1 rises from 54.9% to 64.5%, tool-call errors across harnesses drop to 0.4% or less, and 4-bit quantization costs just 1.2 points"
tldr: "Flint 1.1: the same open-weight MoE coding model (Apache 2.0, 39.8B total, about 2.5B active parameters) as October's Flint, sharing its pretrained base with only post-training redone. Self-reported Terminal-Bench 2.1 64.5% (previous 54.9%), SWE-bench Verified 76.6% (previous 74.2%), MCP-Atlas filtered 66.8%, and tool-call errors of 0.4% or less across six coding-agent harnesses. There is no official paid API; OpenRouter and Vercel AI Gateway offer free endpoints."
series:
  name: "AI Model Tracker"
  order: 123
glossary:
  - term: "Flint"
    def: "Recursive's open-weight MoE coding model family, 39.8B total and about 2.5B active parameters, positioned as a coding-agent backbone that runs on one high-end GPU or a large-memory laptop"
  - term: "MCP-Atlas"
    def: "A benchmark of tasks solved by calling real tools through MCP; Flint 1.1's score covers a 407-task subset of the 500 tasks after removing broken ones"
---

> :globe: [中文版](/posts/daily/2026-12-07-model-recursive-flint-1-1)

## Model Info

| Field | Value |
|---|---|
| Model ID | `RecursiveSI/flint-v1.1` (OpenRouter: `recursive/flint-v1.1:free`; Vercel AI Gateway: `recursive/flint-v1.1`) |
| Vendor | Recursive |
| Parameters | 39.8B total / about 2.5B active (including the output head; MoE with 256 routed experts per layer, 6 selected per token, plus 1 shared expert) |
| Context Window | 262,144 tokens (prompt and output share it) |
| Input price (USD/1M tokens) | $0.00 (OpenRouter free endpoint; no official paid API, open weights can be self-hosted) |
| Output price (USD/1M tokens) | $0.00 (same) |
| Open source | Yes (Apache 2.0) |
| Release date | 2026-12-02 |
| Official announcement | [Recursive's LinkedIn launch post](https://www.linkedin.com/posts/recursive-si_flint-11-is-out-reliable-tool-calling-activity-7533946151373352960-jvS7) (we found no standalone official blog page; detailed numbers are on the Hugging Face model card) |
| HuggingFace | [RecursiveSI/flint-v1.1](https://huggingface.co/RecursiveSI/flint-v1.1) |
| Family | Flint (1.1 is the second release; the predecessor Flint shipped 2026-10-21) |

## Highlights

- Terminal-Bench 2.1 reaches 64.5%, 9.6 points above Flint's 54.9%; SWE-bench Verified is 76.6% (previous 74.2%) and SWE-bench Pro v2 is 91.5% (previous 89.7%)
- Cross-harness stability is the theme: across Pi, Mini-SWE-Agent (default and renamed arguments), Claude Code, Cline, and Codex, 200 coding tasks each, the solve rate stays within 91.0%–93.5% and unexecutable tool-call errors are 0.4% or less
- MCP-Atlas (filtered subset) 66.8%; a Recursive research lead said on LinkedIn that this is 22% above 1.0
- 4-bit NVFP4 quantization (simulated in BF16) lowers the six-harness average solve rate only from 92.0% to 90.8%, versus 81.6% to 78.2% for the predecessor; Recursive says the new quantization recipe was designed by its Eureka Machine and cuts quantization error by more than half

## Benchmark Results

| Benchmark | Flint 1.1 | Previous (Flint) | Best competitor |
|---|---|---|---|
| Terminal-Bench 2.1 | 64.5% | 54.9% | Model card shows competitors only in a chart, not in text |
| SWE-bench Verified | 76.6% | 74.2% | Same |
| SWE-bench Pro v2 | 91.5% | 89.7% | Same |
| MCP-Atlas (filtered, pass@0.75) | 66.8% | Officially about 22% lower (no exact figure) | Same |
| IFEval | 96.2% | Not listed | Same |

:warning: All figures are self-reported by Recursive with no external replication. Settings are temperature 1.0, top-p 0.95, top-k 20; Terminal-Bench 2.1 uses Terminus 2 (solutions obtained through web retrieval count as failures), SWE-bench uses mini-swe-agent, and most items report mean pass@1 over 5 attempts. Previous-version scores come from the October announcement, and the two evaluations may not use identical harnesses or settings, so treat the gaps as directional.

## Versus the Predecessor and Competitors

The key point is that there was no new pretraining run. The model card states Flint 1.1 uses the same pretrained base as Flint and is only newly post-trained. Parameter count, architecture, and context are unchanged from October; everything that moved is behavioral — less overthinking, fewer malformed tool calls, and fewer failures when the harness changes. Recursive frames it as a targeted fix after user feedback that 1.0 thought too long and made too many tool-call errors in some harnesses.

For competitors, the text of the model card gives no same-protocol rival scores, only comparison charts, and we do not quote numbers read off images. What is certain is that it remains text-only, with no multimodal input, and its 262,144-token context is far below million-token closed models.

Pricing is unchanged: Recursive has no public paid API, while OpenRouter and Vercel AI Gateway offer free endpoints (Vercel says it replaces the earlier `recursive/flint-v1`). A third-party report says some hosts may retain data for 30 days to improve their models; we saw that only in a secondary source, so check each host's terms before production use.

## What It Means for Agent Development

The selling point of 1.1 is not a higher score but behavior that stays the same when you swap the agent shell. In practice, coding agents often break when tool names or argument formats differ, and this release treats that as the main optimization target, publishing a six-harness comparison.

- If you build a local or self-hosted coding agent: worth retesting. One B300 or H200 GPU is enough (BF16 weights are about 80 GB) and the official SGLang kit is provided. On the Mac side, a third-party report says M4/M5 with 48GB+ of memory can run quantized builds, but we did not find that on the official model card, so verify by testing.
- If you wire up MCP servers: the MCP-Atlas gain is the headline, but it is a score on a subset after removing 93 broken tasks, so it cannot be compared directly with full-leaderboard numbers for other models.
- Not a fit: long-context, multimodal, or vendor-SLA scenarios. The model card also warns that long reasoning can exhaust the output budget before an answer finishes; for hard problems keep at least 32,768 output tokens and preserve `reasoning_content` in conversation history.

## Takeaway

Most people equate a model update with a bigger or retrained model. Flint 1.1 shows another path: leave the base alone and use post-training plus a better quantization recipe to cut down the two things that hurt agents most — tool-call errors and breakage when the harness changes. For anyone self-hosting a coding agent, the first thing to check on the next upgrade is the cross-harness error rate, not the single best leaderboard number.

## References

- [RecursiveSI/flint-v1.1 · Hugging Face](https://huggingface.co/RecursiveSI/flint-v1.1)
- [Recursive's LinkedIn launch post for Flint 1.1](https://www.linkedin.com/posts/recursive-si_flint-11-is-out-reliable-tool-calling-activity-7533946151373352960-jvS7)
- [Josh Tobin on LinkedIn: Flint 1.1 improvements and numbers](https://www.linkedin.com/feed/update/urn:li:activity:7533945437892890624)
- [Vercel Changelog: Flint v1.1 now available on AI Gateway for free](https://vercel.com/changelog/flint-v1-1-now-available-on-ai-gateway-for-free)
- [OpenRouter: Flint 1.1 (free)](https://openrouter.ai/recursive/flint-v1.1:free)
- [Model Card: Recursive Flint (predecessor, 2026-10-22)](/posts/daily/2026-10-22-model-recursive-flint-en)

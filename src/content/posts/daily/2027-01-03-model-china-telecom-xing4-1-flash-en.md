---
title: "Model Card: Xing4.1-Flash"
date: 2027-01-03
category: daily
type: digest
tags: [ai-agent, model-release, daily, china-telecom, model-family-xing]
lang: en
description: "China Telecom open-sources Xing4.1-Flash: 285B total parameters, 17B active per token, native 1M context, Apache-2.0, trained on 8,192 Ascend 910C chips. Self-reported SWE-Bench ProMax of 65.6 beats GLM-5.3 at 61.8."
tldr: "Xing4.1-Flash is an open-weight MoE model from China Telecom's XingChen-AGI, released in late December: 285B total parameters, 17B active, native 1M context, Apache-2.0, trained end to end on 8,192 Ascend 910C chips with MindSpore. Vendor-run scores show SWE-Bench ProMax 65.6 (GLM-5.3: 61.8) and CyberGym 89.8, but it trails the comparison models slightly on DeepSWE, MMLU-Pro and IMOAnswerBench. No hosted API pricing is published, and BF16 weights need about 8x80 GB."
series:
  name: "AI Model Tracker"
  order: 156
glossary:
  - term: "Xing"
    def: "Large language model family from China Telecom Artificial Intelligence Technology, formerly TeleChat. Xing4.1 is an upgrade of the Xing4 series."
  - term: "IndexShare"
    def: "A mechanism where several adjacent layers share one set of sparse-attention Top-K indices. Xing4.1-Flash shares one set per 4 layers, cutting indexer runs by 75%."
---

> :globe: [中文版](/posts/daily/2027-01-03-model-china-telecom-xing4-1-flash)

## Model Info

| Item | Value |
|---|---|
| Model ID | `XingChen-AGI/Xing4.1-Flash` |
| Vendor | China Telecom Artificial Intelligence Technology |
| Parameters | 285B sparse MoE, 17B active per token |
| Context window | 1M tokens (native) |
| Input price (USD/1M tokens) | Not published (weights only, no hosted API pricing) |
| Output price (USD/1M tokens) | Not published (same) |
| Open source | Yes (Apache-2.0) |
| Release date | 2026-12-30 (HuggingFace repo creation date) |
| Announcement | [GitHub: XingChen-AGI/Xing4.1-Flash](https://github.com/XingChen-AGI/Xing4.1-Flash) |
| HuggingFace | [XingChen-AGI/Xing4.1-Flash](https://huggingface.co/XingChen-AGI/Xing4.1-Flash) |
| Family | Xing series (formerly TeleChat; previous card: Xing4.0-29B-A4B) |

## Highlights

- Trained entirely on 8,192 Ascend 910C chips with MindSpore. The vendor says the model was designed around the 910C's strong matrix compute and constrained vector compute, not ported from an existing design.
- The attention stack is MLA + DSA + IndexShare. One set of Top-K indices is shared every 4 layers, so the indexer runs 75% less often within a group. That buys long-sequence efficiency at 1M native context.
- A wide, shallow network (45 layers, hidden size 4096) raises arithmetic intensity for matrix multiplies. A custom vocabulary tuned for agent and code data improves token compression by 16% on agent text and 23% on code.
- Vendor-run scores: SWE-Bench ProMax 65.6, SWE-Bench Science 56.3, CyberGym 89.8. The vendor also claims compatibility with Codex, OpenCode, Pi, Claude Code and WorkBuddy harnesses.

## Benchmarks

| Benchmark | Xing4.1-Flash | DeepSeek-V4.1-Flash-1017 | GLM-5.3 |
|---|---|---|---|
| SWE-Bench ProMax (internal) | 65.6 | 45 | 61.8 |
| SWE-Bench Science (internal) | 56.3 | 30 | 42.9 |
| Terminal-Bench 4.1 (AA leaderboard) | 50 | 32.3 | 40.9 |
| DeepSWE v1.1 | 73.5 | 74.3 | 66.9 |
| CyberGym | 89.8 | 84.8 | 82.8 |
| Toolathlon | 78.09 | 77.14 | 73 |
| MMLU-Pro | 86.8 | 87.8 | 88 |
| IMOAnswerBench-Verified | 94 | 95.25 | 75.25 |

Only rows marked "AA leaderboard" come from the public Artificial Analysis leaderboard. Everything else is the vendor's internal evaluation and awaits independent replication. The DeepSeek column is the 1017 build, not the mid-December 1214 build. Some DeepSWE and Toolathlon comparison scores come straight from the other vendors' reports, so harness and settings may differ.

## Versus Predecessor and Competitors

Against the previous Xing card, Xing4.0-29B-A4B, scale jumps from 29B total and 4B active to 285B total and 17B active, and context grows from 256K to 1M. The two cards use different benchmark versions, so scores can't be subtracted. What carries over is the positioning: 4.0 showed Ascend could train a small model, and 4.1 pushes the same approach to a flagship-class MoE.

Against the two comparison models, Xing4.1-Flash wins on agent and coding work. On SWE-Bench ProMax it leads GLM-5.3 by 3.8 points and DeepSeek-V4.1-Flash-1017 by 20.6. It loses on general knowledge and math: 1.2 points behind GLM-5.3 on MMLU-Pro, 1.25 behind DeepSeek on IMOAnswerBench, and 0.8 behind on DeepSWE. Those gaps are mostly within noise, but "leads across the board" would be wrong.

There is no pricing story: only weights are released, so you host it yourself.

## What It Means for Agent Development

Apache-2.0 weights mean commercial use and modification are allowed, which matters most to teams self-hosting a coding agent. But at 285B total parameters, BF16 weights alone need about 8x80 GB, and the official serving example uses `--tensor-parallel-size 8`. A 1M context needs more on top.

- If you build coding or security-automation agents: check the self-reported SWE-Bench ProMax and CyberGym numbers on your own task set. Run a few dozen tasks with the same harness before switching.
- If you deploy on non-NVIDIA hardware: the vendor provides a vLLM-Ascend guide and a vLLM plugin. SGLang support is still a PR (#63234), so you build from source.
- Poor fit: small teams without 8-GPU-class hardware, and workloads that lean on general knowledge or math, where it does not lead.

## Takeaway

I assumed domestic-chip training was a "look, it runs" demo. Xing4.1-Flash reads differently: because the 910C is tight on vector compute, the team chose a wide, shallow network and IndexShare to cut indexer cost. The model is bending to fit the chip, the reverse of the old "design the model, then find hardware" order.

## References

- [XingChen-AGI/Xing4.1-Flash (HuggingFace model page and README)](https://huggingface.co/XingChen-AGI/Xing4.1-Flash)
- [XingChen-AGI/Xing4.1-Flash (GitHub)](https://github.com/XingChen-AGI/Xing4.1-Flash)
- [Technical report (HuggingFace Papers 2611.22115)](https://huggingface.co/papers/2611.22115)
- [xing4-vllm-plugin (vLLM plugin)](https://github.com/XingChen-AGI/xing4-vllm-plugin)
- [SGLang PR #63234 (Xing4.1 support)](https://github.com/sgl-project/sglang/pull/63234)
- [GLM-5.3 technical report (Z.ai)](https://z.ai/blog/glm-5.3)
- [Model Card: Xing4.0-29B-A4B](/posts/daily/2026-09-18-model-china-telecom-xing4-0-29b-a4b-en)

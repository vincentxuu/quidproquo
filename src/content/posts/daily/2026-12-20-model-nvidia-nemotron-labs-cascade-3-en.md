---
title: "Model Card: Nemotron-Labs Cascade-3 30B-A3B"
date: 2026-12-20
category: daily
type: digest
tags: [ai-agent, model-release, daily, nvidia, model-family-nemotron]
lang: en
description: "NVIDIA's open-weight 30B MoE coding-agent model Cascade-3 activates only about 3B parameters, scores 85.3 on Terminal Bench 2.1 and 75.7 on SWE Verified, and was trained on nearly 1M agent environments and tasks"
tldr: "Nemotron-Labs Cascade-3-30B-A3B, announced 2026-12-18: about 31.6B total and 3B active parameters, OpenMDW 1.1 license, 1,048,576-token config limit. NVIDIA's own results: Terminal Bench 2.1 at 85.3, SWE Verified at 75.7, Tau3 at 72.9, trained on nearly 1M coding-agent environments and tasks. No official API price; the technical report is not out yet."
series:
  name: "AI Model Tracker"
  order: 143
glossary:
  - term: "Cascade RL"
    def: "The staged reinforcement-learning recipe of NVIDIA's Nemotron-Cascade series; Cascade-3 pairs it with multi-domain on-policy distillation (MOPD)."
---

> :globe: [中文版](/posts/daily/2026-12-20-model-nvidia-nemotron-labs-cascade-3)

## Model Info

| Item | Value |
|---|---|
| Model ID | `nvidia/Nemotron-Labs-Cascade-3-30B-A3B` (the vLLM example serves it as `nemotron-cascade-3`) |
| Vendor | NVIDIA |
| Parameters | 31,577,937,344 (about 30B, from the checkpoint index); about 3B active |
| Context window | 1,048,576 tokens (the model config limit; the official vLLM example starts with this value) |
| Input price (USD/1M tokens) | No official API price (open weights, self-hosted; I found no third-party hosted price) |
| Output price (USD/1M tokens) | No official API price (same) |
| Open source | Yes (OpenMDW License 1.1) |
| Release date | 2026-12-18 |
| Announcement | [NVIDIA Nemotron: Cascade-3 blog](https://research.nvidia.com/labs/nemotron/nemotron-cascade-3/) |
| Hugging Face | [nvidia/Nemotron-Labs-Cascade-3-30B-A3B](https://huggingface.co/nvidia/Nemotron-Labs-Cascade-3-30B-A3B) |
| Family | Nemotron (Cascade series; post-trained from NVIDIA-Nemotron-3-Nano-30B-A3B-Base, the same base as Nemotron-Cascade 2) |

The architecture mixes Mamba, MoE and attention: of 52 layers, 23 are Mamba, 23 are MoE and 6 are attention. Each token picks 6 of 128 routed experts, plus 1 shared expert.

## Highlights

- **Built for coding agents**: NVIDIA calls it best-in-class for its size, with 85.3 on Terminal Bench 2.1, 75.7 on SWE Verified and 55.6 on NL2Repo
- **Environment scale**: training used nearly 1M environments and tasks across software engineering, terminal use, front-end coding, cybersecurity and 3D creation
- **Training method**: Cascade RL plus multi-domain on-policy distillation (MOPD); details wait for the technical report NVIDIA says is coming
- **Works with common agent harnesses**: the model card lists mini-swe-agent, Claude Code, OpenCode and OpenHands; it has thinking and non-thinking modes (`enable_thinking`), and the vLLM example uses the `qwen3_coder` tool parser

## Benchmarks

| Benchmark | Cascade-3 | Predecessor | Competitors (same table) |
|---|---|---|---|
| Terminal Bench 2.1 | 85.3 | None (card omits Cascade 2) | Qwen4 35B-A3B 85.7; Qwen3.8 27B 73.0 |
| SWE Verified | 75.7 | None | Inkling2 Mini 26B-A5B (loop) 79.2; Muse Glimmer-30B 76.0 |
| SWE Pro V1 | 59.4 | None | Qwen3.8 27B 61.7 |
| NL2Repo | 55.6 | None | Qwen4 35B-A3B 51.7 |
| Tau3 | 72.9 | None | Qwen3.8 27B 75.5 |
| HLE (no tools) | 15.4 | None | Qwen3.8 27B 30.0 |

All numbers are NVIDIA's own, run with mini-swe-agent 2.1.0 / 2.4.6 and Claude Code 2.1.332 at temperature 1.0 and top_p 0.95. A dash for a competitor means the official report has no score, not zero. Terminal Bench has several versions (2.1, 4.0, 4.1); scores do not compare across versions.

## Versus predecessor and competitors

The model card gives no Cascade-2 numbers, so I could not find how much it improved. It keeps the same base and training line, shifting emphasis from math and competitions toward coding agents.

Against the competitors in the same table, it is close or ahead on Terminal Bench 2.1 (85.3 vs Qwen4's 85.7) and NL2Repo (55.6 vs 51.7), and behind on SWE Verified (Inkling2 Mini scores 79.2). Its clearest losses are knowledge and reasoning: HLE without tools is 15.4 against Qwen3.8 27B's 30.0, and LiveCodeBench v6 is 84.2 against 90.3. It is tuned for acting inside environments, not as a generalist.

There is no API price, so cost means GPUs and operations. A 3B-active MoE is cheaper per token to serve than a 27B dense model, but memory must still hold the full ~31.6B weights.

## What it means for agent builders

Hitting 85 on Terminal Bench with 3B active parameters shows a self-hosted small model can now finish whole terminal tasks. NVIDIA also states support for Claude Code and OpenHands harnesses, so swapping models need not mean rewriting the harness.

- If you run a self-hosted coding agent: start it on one GPU with vLLM, connect OpenHands or mini-swe-agent, and test on your own tasks rather than trusting table scores
- If you do CI repair or code review that must stay in-house: open weights and the OpenMDW license help, but read the license yourself before commercial use
- If your agent needs broad factual knowledge or long reasoning chains: HLE at 15.4 warns this is not its strength; let it execute and leave planning to a larger model
- Not a fit: teams with no GPU budget who need a hosted API; with no technical report yet, training data and contamination checks cannot be verified

## Takeaway

I assumed coding-agent skill came mostly from model size. This card argues it comes from environment count: nearly 1M verifiable tasks let a 3B-active model keep pace with larger rivals. All of it is NVIDIA's own testing, so it counts only after the technical report and outside reproduction.

## References

- [NVIDIA Nemotron: Nemotron-Labs Cascade-3 blog (official announcement, 2026-12-18)](https://research.nvidia.com/labs/nemotron/nemotron-cascade-3/)
- [Hugging Face: Nemotron-Labs-Cascade-3-30B-A3B model card (architecture, benchmarks, license, vLLM setup)](https://huggingface.co/nvidia/Nemotron-Labs-Cascade-3-30B-A3B)
- [Hugging Face: NVIDIA-Nemotron-3-Nano-30B-A3B-Base-BF16 (base model)](https://huggingface.co/nvidia/NVIDIA-Nemotron-3-Nano-30B-A3B-Base-BF16)
- [OpenMDW License Agreement 1.1](https://openmdw.ai/license/1-1/)

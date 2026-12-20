---
title: "Benchmark Watch | CursorBench 4.1: GPT-6.3 Astra Takes Official #1, Neon Drops to Second"
date: 2026-12-20
category: daily
type: digest
tags: [ai-agent, benchmark, daily, cursorbench, gpt-6-3-astra]
lang: en
description: "CursorBench 4.1 official leaderboard (released 11-18, confirmed by BenchLM on 12-18): GPT-6.3 Astra Max at 67.7% takes #1, displacing Gemini 4 Neon (65.4%) — the first change at #1 since 4.1 became the official current version"
tldr: "CursorBench 4.1 official board: GPT-6.3 Astra Max 67.7% first, Gemini 4 Neon 65.4% second, GPT-6.2 Astra Max 65.2% third; former #1 Neon is unseated, 2.3-point gap; SWE-bench Verified and Arena Agent Index both unchanged"
series:
  name: "AI Benchmark Watch"
  order: 16
---

> :globe: [中文版](/posts/daily/2026-12-20-benchmark-cursorbench-4-1-gpt-6-3-astra)

## Summary

The official CursorBench 4.1 leaderboard saw a #1 change today: OpenAI's GPT-6.3 Astra Max takes first place at 67.7%, displacing previous leader Gemini 4 Neon (65.4%, now second), with GPT-6.2 Astra Max entering at third (65.2%). Former #1 Gemini 4 Carbon (61.5%) falls from second to ninth, out of the top five. This is the first time #1 has changed since CursorBench 4.1 became the official current version on 11-18, and the first time an OpenAI model has topped this Cursor-owned benchmark. SWE-bench Verified and the Arena Agent Index — the other two leaderboards this series tracks — are unchanged from the previous snapshot.

## Ranking Changes

### CursorBench 4.1 (Cursor official board, independently recorded by BenchLM) — 2026-12-20

| Rank | Model / Agent | Score | Previous score (2026-11-22 snapshot) | Change |
|---|---|---|---|---|
| 1 | GPT-6.3 Astra Max | 67.7% | Not listed | NEW — takes #1 |
| 2 | Gemini 4 Neon (Extra High) | 65.4% | 65.4% (1) | ↓1 |
| 3 | GPT-6.2 Astra Max | 65.2% | Not listed | NEW |
| 4 | GPT-6.3 Astra Extra High | 64.4% | Not listed | NEW |
| 5 | Gemini 4 Neon (High) | 63.7% | Not listed | NEW |

Source: [CursorBench — Cursor official page](https://cursor.com/en-US/cursorbench) · [CursorBench — BenchLM official tracking board](https://benchlm.ai/benchmarks/cursorbench) · Snapshot date: 2026-12-20 · CursorBench 4.1 released 2026-11-18; scores are the highest published effort tier for each model as recorded on Cursor's official page and BenchLM · CursorBench is Cursor's own first-party benchmark, not an independent third-party test — see "Methodology"

The other three steady-tracked leaderboards showed no change: SWE-bench Verified's top five match the previous snapshot exactly (79.2% / 79.2% / 78.8% / 77.4% / 76.8%); the Arena Agent Index top three are unchanged (Fable 5.2 1431 / GPT-6.3 Astra 1385 / Opus 5.5 1361); Artificial Analysis's Coding Agent Index keeps Copilot Fusion (max) first at 60.1, same order as the prior snapshot.

## What This Shake-Up Means

### The technical angle

GPT-6.3 Astra's #1 spot comes on the back of the CursorBench 4.1 task-set upgrade: the 11-18 release revised "instruction-following" tasks and extended the agent's execution time limit, favoring models with long context and multi-turn tool use. GPT-6.3 Astra Max at 67.7% edges out Neon's 65.4% by 2.3 points, and two more Astra variants (GPT-6.2 Astra Max 65.2%, GPT-6.3 Astra Extra High 64.4%) also land in the top five — showing OpenAI's Astra series has a systematic edge on "ambiguous, multi-file, real Cursor session" long-horizon agent tasks. Meanwhile Neon's four effort tiers on 4.1 show clear diminishing returns: Low 45.5%/$1.26, Medium 57.7%/$3.07, High 63.7%/$6.54, Extra High 65.4%/$10.67 — the last step spends 63% more for just 1.7 points.

### The methodology angle

Two caveats apply to this shake-up. First, CursorBench is Cursor's own first-party benchmark — scores come from Cursor's official page and BenchLM's independent recording, not a fully independent third-party test. Unlike SWE-bench Verified's human-validated ground truth, "official" here means the benchmark owner itself has adopted the score. Second, 4.0 and 4.1 use different task sets, and BenchLM's own version-comparison note says scores "aren't comparable; only the direction of rank movement is a fair read." So Neon holding 65.4% while dropping from #1 to #2 isn't regression — it's a new baseline on a different task set. Readers should not compare 67.7% directly against 4.0's 60.x%.

### The industry angle

The most important signal here is that #1 changed on Cursor's own benchmark — the board closest to actual Cursor usage. An OpenAI model topping it means that, in the "real multi-file editing" scenario Cursor users care about most, the Astra series has edged ahead of Google Neon. For teams choosing coding-agent models, the concrete takeaway is "check which leaderboard, and who confirmed it": the same model can rank very differently across boards (Neon has long held second or third on Arena and Artificial Analysis, yet debuted at #1 on this new 4.1 board before being unseated today). Prioritize the benchmark closest to your own development workflow over any single aggregate ranking.

## Today's Takeaway

When #1 changes on a benchmark, verify "who recorded it and on which task set" before concluding. The 2.3-point gap between 67.7% and 65.4% is essentially a recalibration on the new 4.1 task set — not a single-model capability leap. The score itself is easier to misread than who confirmed it.

## References

- [CursorBench — Cursor official page](https://cursor.com/en-US/cursorbench)
- [CursorBench — BenchLM official tracking board](https://benchlm.ai/benchmarks/cursorbench)
- [CursorBench Leaderboard & Scores — BenchLM (December 2026)](https://benchlm.ai/benchmarks/cursorbench)
- [CursorBench 4.1 task set released — Cursor blog (November 18, 2026)](https://cursor.com/blog/cursorbench)
- [AI Coding Benchmark Leaderboards Compared (December 2026)](https://www.javascripthacker.com/blog/combined-ai-coding-leaderboard-cursorbench-deepswe)
- [SWE-bench leaderboards data — GitHub](https://github.com/SWE-bench/swe-bench.github.io/blob/master/data/leaderboards.json)
- [Arena Leaderboard Dataset — Hugging Face](https://huggingface.co/datasets/lmarena-ai/leaderboard-dataset)
- [AI Coding Agent Benchmarks & Leaderboard — Artificial Analysis](https://artificialanalysis.ai/agents/coding-agents)
- [Benchmark Watch | CursorBench Goes Official on 4.1: Gemini 4 Neon Confirmed #1, Carbon Drops to Second](/posts/daily/2026-11-22-benchmark-cursorbench-4-1-neon-en)

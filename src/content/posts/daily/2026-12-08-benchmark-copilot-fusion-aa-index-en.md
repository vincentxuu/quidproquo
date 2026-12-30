---
title: "Benchmark Shift | Copilot Fusion Tops the Coding Agent Index; GPT-6.2 Astra Takes Second on CursorBench 4.1"
date: 2026-12-08
category: daily
type: digest
tags: [ai-agent, benchmark, daily, copilot-fusion, cursorbench]
lang: en
description: "GitHub Copilot Fusion (Max) takes first on the Artificial Analysis Coding Agent Index with 60.1 at $4.13 per task; on the official CursorBench 4.1 board, GPT-6.2 Astra (65.2%) sits second, 0.2 points behind Gemini 4 Neon."
tldr: "The Artificial Analysis Coding Agent Index has a new leader: GitHub Copilot Fusion (Max) at 60.1, ahead of the previous leader Antigravity CLI + Gemini 4 Neon at 58.6. It is a multi-model router, its lead comes mostly from Terminal-Bench, and a third-party roundup says GitHub paid for the test. GPT-6.2 Astra (65.2%) is now second on CursorBench 4.1; SWE-bench Verified is unchanged."
series:
  name: "AI Benchmark Watch"
  order: 13
---

> :globe: [中文版](/posts/daily/2026-12-08-benchmark-copilot-fusion-aa-index)

## Summary of the shift

Today the top of the Artificial Analysis (AA) Coding Agent Index is not a single model but GitHub Copilot Fusion (Max): 60.1 points at $4.13 per task. The previous leader, Antigravity CLI + Gemini 4 Neon (xhigh) at 58.6, drops to second. GitHub announced it in an [official blog post](https://blog.github.com/ai-and-ml/copilot-fusion-1-among-coding-agents-at-one-third-the-cost/) on December 7. The other change is on the official CursorBench 4.1 board: GPT-6.2 Astra (Max) holds second at 65.2%, only 0.2 points behind Gemini 4 Neon, and Gemini 4 Carbon (61.5%) moves down a slot. SWE-bench Verified and Arena Agent show no change that meets the trigger rules.

## Ranking changes

### Artificial Analysis Coding Agent Index — 2026-12-08

| Rank | Agent + model | Score | Previous | Change |
|---|---|---|---|---|
| 1 | GitHub Copilot · Copilot Fusion (max) | 60.1 | Not in last snapshot | NEW, takes first |
| 2 | Antigravity CLI · Gemini 4 Neon (xhigh) | 58.6 | 58.6 (1st) | ↓1 |
| 3 | Claude Code · Claude Fable 5.2 (xhigh) | 58.5 | 58.5 (2nd) | ↓1 |
| 4 | Devin Fusion CLI · Claude Opus 5.5 (max) + GPT-6 Luna (high) | 58.4 | 58.4 (3rd) | ↓1 |
| 5 | Claude Code · Claude Fable 5.2 (high) | 58.2 | Not in previous top 3 | — |

Source: [BenchLM mirror (AA Coding Agents)](https://benchlm.ai/benchmarks/aacodingagents) · [Artificial Analysis](https://artificialanalysis.ai/agents/coding-agents) · Snapshot date: 2026-12-08 · Apart from Copilot Fusion, every score matches the 12-06 snapshot.

### CursorBench 4.1 — 2026-12-08

| Rank | Model | Score | Previous snapshot | Change |
|---|---|---|---|---|
| 1 | Gemini 4 Neon (Extra High) | 65.4% | 65.4% (1st) | — |
| 2 | GPT-6.2 Astra (Max) | 65.2% | Not in previous top 5 | NEW, enters top 3 |
| 3 | Gemini 4 Carbon (High) | 61.5% | 61.5% (2nd) | ↓1 |
| 4 | Gemini 4 Hydrogen (Extra High) | 61.4% | 61.4% (3rd) | ↓1 |
| 5 | Claude Fable 5.2 (Max) | 61.3% | 61.3% (4th) | ↓1 |

Source: [Cursor's official CursorBench page](https://cursor.com/cursorbench) · [BenchLM CursorBench](https://benchlm.ai/benchmarks/cursorbench) · Snapshot date: 2026-12-08. We could not confirm when BenchLM added the GPT-6.2 Astra row. Cursor's own page already shows it in second, so treat it as "first recorded in this series" rather than "listed today."

Boards below the trigger threshold: SWE-bench Verified's top five (79.2 / 79.2 / 78.8 / 77.4 / 76.8) match the previous snapshot exactly. The BenchLM mirror of Arena Agent now shows the December 4 board with the same top-five order; scores moved by single-digit Elo (Claude Opus 5.5 Max 1351 to 1348, Gemini 4 Neon 1313 to 1314), under the filter threshold.

## Analysis: what this shake-up means

### Technical

Copilot Fusion does not train a stronger model. On every turn it decides which models to use, how they work together, and how hard each should think. According to GitHub's blog it has three workflows: Single (one model handles the turn), Cascade (an efficient model works first, a read-only judge scores it 1 to 5, a score of 3 or higher is accepted, otherwise a stronger model repairs it), and Critique (one model drafts, up to three models from other families critique, and the original model revises). The Max level opens more than 150 plan combinations, including the strongest models at the highest reasoning effort. GitHub does not say which models it actually uses.

The point of the design is cost. GitHub's own numbers: Fusion Max costs $4.13 per task, Claude Code + Fable 5.2 (xhigh) $15.47, Devin Fusion $8.75, Antigravity CLI + Neon $6.86. Similar scores at one-quarter to one-half the cost is the informative part of this result; the 1.5-point lead is a small margin.

### Methodology

Several caveats apply. First, AA measures the whole system of agent plus model. Fusion is a router, not a model, so it is not the same kind of row as the others, and comparing scores directly needs care. Second, a third-party roundup, Token-to-Everything, says GitHub paid AA to run this test and that a third of the index's tasks are unpublished, so outsiders cannot reproduce it. That is a single secondary source, and we found no matching disclosure on the AA or GitHub pages, so treat it as unconfirmed. Third, the same roundup says the lead comes almost entirely from Terminal-Bench (GitHub's blog gives 71.2%), while FrontierCode 2.0 (about 46%) and SWE-Atlas QnA (about 63%) are not the best among the top four. Fourth, Fusion disappeared from the AA page in mid-November and reappeared on December 4 at its current score, so this is a re-entry, not a steady climb. Apart from GitHub's own figures, all of this is secondhand; treat it as leads.

### Industry

For teams choosing a tool, the cost column matters most. If your workload is long, verifiable terminal tasks, a routing agent may deliver similar quality for much less. For multi-turn conversational work, GitHub itself writes that no workflow beat the best single model. Availability matters too: per Token-to-Everything, Fusion Max is limited to Pro+, Max, Business and Enterprise plans, so Free, student and Pro users cannot select the top configuration, and model fees are 30% off through the end of December. That is secondhand, so check GitHub's plan page before paying.

CursorBench is simpler. Gemini 4 Neon and GPT-6.2 Astra are 0.2 points apart, which is a tie at this sample size, but costs differ: on Cursor's page Neon Extra High is $10.67 per task and Astra Max is $8.12, and Astra's High and Extra High runs (62.8%, 63.1%) are also in the top six rows. Anthropic's best, Fable 5.2 Max, is 61.3% at $48.11 per task, eighth row.

## Takeaway

I used to assume every row on a coding-agent leaderboard was a model. Now the leader is a router that decides which model to call on each turn, and what it wins on is mostly cost, not peak ability. From here, the first question on any such board is whether a row is a model, a harness, or a router, and the next is the cost column next to the score.

## References

- [Copilot Fusion: #1 among coding agents, at one-third the cost — GitHub Blog](https://blog.github.com/ai-and-ml/copilot-fusion-1-among-coding-agents-at-one-third-the-cost/)
- [GitHub Copilot: Coding Agent Index Score, Performance & Price — Artificial Analysis](https://artificialanalysis.ai/agents/coding-agents/copilot-cli)
- [Coding Agents — Artificial Analysis](https://artificialanalysis.ai/agents/coding-agents)
- [AA Coding Agents Leaderboard — BenchLM](https://benchlm.ai/benchmarks/aacodingagents)
- [Harness leaderboard: Copilot Fusion tops the AA index — Token-to-Everything (in Mandarin)](https://www.token2x.com/harness-leaderboard-2026-11-30/)
- [CursorBench 4.1 — Cursor](https://cursor.com/cursorbench)
- [CursorBench — BenchLM](https://benchlm.ai/benchmarks/cursorbench)
- [Arena Agent Leaderboard — BenchLM](https://benchlm.ai/benchmarks/arena-agent)
- [SWE-bench leaderboards data — GitHub](https://github.com/SWE-bench/swe-bench.github.io/blob/master/data/leaderboards.json)
- [Benchmark Shift | CursorBench 4.1 goes official: Gemini 4 Neon takes certified first](/posts/daily/2026-11-22-benchmark-cursorbench-4-1-neon-en)

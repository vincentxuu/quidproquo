---
title: "Benchmark Shifts | GPT-6.3 Astra Tops CursorBench 4.1, Perplexity CLI Ties AA Coding Agent Index #1"
date: 2026-12-21
category: daily
type: digest
tags: [ai-agent, benchmark, daily, cursorbench, perplexity-cli, gpt-6-3-astra]
lang: en
description: "OpenAI's GPT-6.3 Astra (Max) takes #1 on CursorBench 4.1 at 67.7%, ahead of Gemini 4 Neon by 2.3 points; meanwhile Perplexity CLI pairs Gemini 4 Carbon with a Claude Opus 5.5 critic to score 60.2 (rounded to 60 by Artificial Analysis), tying Copilot Fusion at 2.6x the cost per task."
tldr: "Two tracked coding-agent leaderboards flipped at the top: GPT-6.3 Astra (Max) took #1 on CursorBench 4.1 at 67.7% ($11.36/task), and Perplexity CLI paired Gemini 4 Carbon with a Claude Opus 5.5 critic to hit 60.2 (AA rounds to 60) on the AA Coding Agent Index, tying GitHub Copilot Fusion at $10.92 vs $4.13 per task."
series:
  name: "AI Benchmark Watch"
  order: 16
---

> :globe: [中文版](/posts/daily/2026-12-21-benchmark-multi)

## Summary of Changes

Two regularly tracked coding-agent leaderboards changed hands at the top this week. On the official CursorBench 4.1 board (`cursor.com/cursorbench`), OpenAI's GPT-6.3 Astra (Max) climbed to #1 at 67.7%, beating previous leader Gemini 4 Neon (Extra High, 65.4%) by 2.3 percentage points and pushing Claude Fable 5.2 (Max, 61.3%) out of the unique-model top five. Meanwhile, Artificial Analysis (AA) added Perplexity's new Perplexity CLI on December 17, 2026: running Gemini 4 Carbon (high) as the coder and Claude Opus 5.5 (max) as a reviewer, it scored 60.2 on the AA Coding Agent Index v2.1 (rounded to 60 by AA), tying previous leader GitHub Copilot Fusion (60.1, rounded to 60) at $10.92 per task—about 2.6× Copilot Fusion's $4.13. SWE-bench Verified, Arena Agent Index, and Code Arena WebDev showed no ranking changes that met our trigger criteria.

## Ranking Changes

### CursorBench 4.1 — 2026-12-21

Listed by each unique model's highest-effort configuration to match this series' snapshot format (Cursor's official page reports all 95 model-and-effort configurations):

| Rank | Model (Max Effort) | Score | Avg Cost / Task | Avg Tokens / Steps | Previous Snapshot | Change |
|---|---|---|---|---|---|---|
| 1 | GPT-6.3 Astra (Max) | 67.7% | $11.36 | 57,249 / 86 | Unranked | NEW, #1 |
| 2 | Gemini 4 Neon (Extra High) | 65.4% | $10.67 | 136,273 / 73 | 65.4% (#1) | ↓1 |
| 3 | GPT-6.2 Astra (Max) | 65.2% | $8.12 | 44,536 / 80 | 65.2% (#2) | ↓1 |
| 4 | Gemini 4 Carbon (High) | 61.5% | $8.52 | 114,518 / 97 | 61.5% (#3) | ↓1 |
| 5 | Gemini 4 Hydrogen (Extra High) | 61.4% | $8.09 | 205,981 / 113 | 61.4% (#4) | ↓1 |

Dropped out of top five: Claude Fable 5.2 (Max) remains at 61.3% ($48.11/task, 541,003 tokens, 295 steps), now #6 among unique models (row #11 in the raw table).

Sources: [Cursor Official CursorBench 4.1](https://cursor.com/cursorbench) · [BenchLM Mirror](https://benchlm.ai/benchmarks/cursorbench) · [BenchLeader Mirror (result dated 2026-12-11)](https://www.benchleader.com/benchmarks/cursorbench) · Snapshot date: 2026-12-21

```diagram
title: CursorBench 4.1 top five: GPT-6.3 Astra pulls ahead on score and efficiency
desc: Scatter plot of average cost per task versus CursorBench 4.1 score. GPT-6.3 Astra's five effort tiers form a steep curve culminating at 67.7% for $11.36; Claude Fable 5.2 Max (61.3%, $48.11) falls far off the right edge.
caption: Source: cursor.com/cursorbench (2026-12-21). Y-axis starts at 40% (not 0%); x = 80 + USD × 38, y = 312 − (score − 40) × 8.4. Claude Fable 5.2 Max (61.3%, $48.11) lies off-scale to the right.
---
<svg viewBox="0 0 640 376">
  <line class="dg-grid" x1="80" y1="228" x2="574" y2="228"/>
  <line class="dg-grid" x1="80" y1="144" x2="574" y2="144"/>
  <line class="dg-grid" x1="80" y1="60" x2="574" y2="60"/>
  <path class="dg-axis" d="M80 60V312H574"/>
  <text class="dg-small" x="70" y="312" text-anchor="end" dominant-baseline="central">40%</text>
  <text class="dg-small" x="70" y="228" text-anchor="end" dominant-baseline="central">50%</text>
  <text class="dg-small" x="70" y="144" text-anchor="end" dominant-baseline="central">60%</text>
  <text class="dg-small" x="70" y="60" text-anchor="end" dominant-baseline="central">70%</text>
  <text class="dg-small" x="80" y="328" text-anchor="middle" dominant-baseline="central">$0</text>
  <text class="dg-small" x="194" y="328" text-anchor="middle" dominant-baseline="central">$3</text>
  <text class="dg-small" x="308" y="328" text-anchor="middle" dominant-baseline="central">$6</text>
  <text class="dg-small" x="422" y="328" text-anchor="middle" dominant-baseline="central">$9</text>
  <text class="dg-small" x="536" y="328" text-anchor="middle" dominant-baseline="central">$12</text>
  <text class="dg-sub" x="80" y="34" dominant-baseline="central">Score (%)</text>
  <text class="dg-sub" x="574" y="352" text-anchor="end" dominant-baseline="central">Avg cost per task (USD)</text>

  <polyline class="dg-plot-line dg-plot-line--thin dg-c-accent" points="107,274 151,173 242,126 327,107 512,79"/>

  <circle class="dg-point dg-point--hollow dg-c-accent" cx="107" cy="274" r="4"/>
  <circle class="dg-point dg-point--hollow dg-c-accent" cx="151" cy="173" r="4"/>
  <circle class="dg-point dg-point--hollow dg-c-accent" cx="242" cy="126" r="4"/>
  <circle class="dg-point dg-point--hollow dg-c-accent" cx="327" cy="107" r="4"/>
  <circle class="dg-point dg-c-accent" cx="512" cy="79" r="6"/>

  <circle class="dg-point dg-c-muted" cx="486" cy="99" r="5"/>
  <circle class="dg-point dg-c-muted" cx="389" cy="100" r="5"/>
  <circle class="dg-point dg-c-muted" cx="404" cy="131" r="5"/>
  <circle class="dg-point dg-c-muted" cx="387" cy="132" r="5"/>

  <text class="dg-label dg-text--accent" x="512" y="54" text-anchor="middle" dominant-baseline="central">GPT-6.3 Astra Max 67.7%</text>
  <text class="dg-small" x="116" y="274" dominant-baseline="central">Low 44.5%</text>
  <text class="dg-small" x="160" y="173" dominant-baseline="central">Med 56.5%</text>
  <text class="dg-small" x="234" y="114" text-anchor="end" dominant-baseline="central">High 62.1%</text>
  <text class="dg-small" x="318" y="92" text-anchor="end" dominant-baseline="central">xHigh 64.4%</text>

  <text class="dg-small" x="378" y="102" text-anchor="end" dominant-baseline="central">6.2 Astra</text>
  <text class="dg-small" x="496" y="102" dominant-baseline="central">Neon xH</text>
  <text class="dg-small" x="396" y="152" text-anchor="middle" dominant-baseline="central">Carbon / Hydrogen</text>
</svg>
```

### Artificial Analysis Coding Agent Index v2.1 — Added 2026-12-17

| Rank | Agent + Model Setup | Index Score | Previous Snapshot | Change |
|---|---|---|---|---|
| 1 | Perplexity CLI · Gemini 4 Carbon (high) + Claude Opus 5.5 critic (max) | 60.2 (AA rounds to 60) | Unranked | NEW, tied #1 |
| 2 | GitHub Copilot · Copilot Fusion (max) | 60.1 (AA rounds to 60) | 60.1 (#1) | ↓1 (tied rounded) |
| 3 | Antigravity CLI · Gemini 4 Neon (xhigh) | 58.6 | 58.6 (#2) | ↓1 |
| 4 | Claude Code · Claude Fable 5.2 (xhigh) | 58.5 | 58.5 (#3) | ↓1 |
| 5 | Devin Fusion CLI · Claude Opus 5.5 (max) + GPT-6 Luna (high) | 58.4 | 58.4 (#4) | ↓1 |

Sources: [Artificial Analysis Article (2026-12-17)](https://artificialanalysis.ai/articles/perplexity-cli-ties-github-copilot-fusion-to-lead-the-coding-agent-index) · [AA Coding Agents Leaderboard](https://artificialanalysis.ai/agents/coding-agents?routers=true) · [i10x Breakdown](https://i10x.ai/news/perplexity-for-engineering-coding-agent-index-cost-per-task-plans) · [Sulat Hands-On Review](https://news.sulat.com/2026/12/18/perplexity-for-engineering/) · Snapshot date: 2026-12-21

```diagram
title: Same score (60), 2.6x cost gap for Perplexity CLI
desc: Horizontal bar chart of cost per task across four setups published by Artificial Analysis. GitHub Copilot Fusion Max reaches 60 at $4.13 per task, while Perplexity CLI reaches 60 at $10.92, including $2.79 for its Claude Opus 5.5 critic.
caption: Source: Artificial Analysis (2026-12-17). Scale: x = 224 + USD × 24, starting at $0. Parentheses show AA's rounded index score.
---
<svg viewBox="0 0 640 328">
  <text class="dg-small" x="224" y="28" dominant-baseline="central">Avg cost per task (USD); parentheses show AA score</text>
  <line class="dg-grid" x1="344" y1="48" x2="344" y2="256"/>
  <line class="dg-grid" x1="464" y1="48" x2="464" y2="256"/>
  <line class="dg-axis" x1="224" y1="48" x2="224" y2="256"/>
  <line class="dg-axis" x1="224" y1="256" x2="560" y2="256"/>
  <text class="dg-small" x="224" y="274" text-anchor="middle" dominant-baseline="central">$0</text>
  <text class="dg-small" x="344" y="274" text-anchor="middle" dominant-baseline="central">$5</text>
  <text class="dg-small" x="464" y="274" text-anchor="middle" dominant-baseline="central">$10</text>

  <text class="dg-sub" x="212" y="72" text-anchor="end" dominant-baseline="central">Copilot Fusion (60)</text>
  <rect class="dg-bar dg-bar--soft dg-c-muted" x="224" y="60" width="99" height="24"/>
  <text class="dg-sub" x="332" y="72" dominant-baseline="central">$4.13</text>

  <text class="dg-label dg-text--accent" x="212" y="120" text-anchor="end" dominant-baseline="central">Perplexity CLI (60)</text>
  <rect class="dg-bar dg-c-s1" x="224" y="108" width="195" height="24"/>
  <rect class="dg-bar dg-c-accent" x="419" y="108" width="67" height="24"/>
  <text class="dg-label dg-text--accent" x="494" y="120" dominant-baseline="central">$10.92</text>
  <text class="dg-small dg-text--accent" x="452" y="148" text-anchor="middle" dominant-baseline="central">critic $2.79</text>

  <text class="dg-sub" x="212" y="180" text-anchor="end" dominant-baseline="central">Antigravity · Carbon (55)</text>
  <rect class="dg-bar dg-bar--soft dg-c-muted" x="224" y="168" width="234" height="24"/>
  <text class="dg-sub" x="466" y="180" dominant-baseline="central">$9.75</text>

  <text class="dg-sub" x="212" y="228" text-anchor="end" dominant-baseline="central">Claude Code · Opus 5.5 (58)</text>
  <rect class="dg-bar dg-bar--soft dg-c-muted" x="224" y="216" width="303" height="24"/>
  <text class="dg-sub" x="535" y="228" dominant-baseline="central">$12.61</text>

  <line class="dg-rule" x1="20" y1="288" x2="620" y2="288"/>
  <text class="dg-tag" x="20" y="310" dominant-baseline="central">LEGEND</text>
  <rect class="dg-swatch dg-c-s1" x="88" y="303" width="14" height="14" rx="2"/>
  <text class="dg-small" x="110" y="310" dominant-baseline="central">Base coder ($8.13)</text>
  <rect class="dg-swatch dg-c-accent" x="240" y="303" width="14" height="14" rx="2"/>
  <text class="dg-small" x="262" y="310" dominant-baseline="central">Opus 5.5 critic ($2.79)</text>
  <rect class="dg-bar dg-bar--soft dg-c-muted" x="424" y="303" width="14" height="14" rx="2"/>
  <text class="dg-small" x="446" y="310" dominant-baseline="central">Other baselines</text>
</svg>
```

Other monitored boards (no trigger met):

- **SWE-bench Verified**: Parsed directly from [`leaderboards.json`](https://raw.githubusercontent.com/SWE-bench/swe-bench.github.io/master/data/leaderboards.json); top five unchanged at 79.2% / 79.2% / 78.8% / 77.4% / 76.8% (three-way tie).
- **Arena Agent Index** (12-18 board via [BenchLeader](https://www.benchleader.com/benchmarks/lmarena_agent_index)): Top five order unchanged—Claude Fable 5.2 (max) 1,448.4, GPT-6.3 Astra (max) 1,395.8, Claude Opus 5.5 (max) 1,377.6, Gemini 4 Neon (xhigh) 1,342.1, Gemini 4 Carbon (high) 1,314.3.
- **Code Arena WebDev** (12-18 board via [BenchLeader](https://www.benchleader.com/benchmarks/lmarena_webdev)): GPT-6.3 Astra (max) still #1 at 1,942 (−8.9 this week, covered in series order 14), followed by Claude Opus 5.5 (max) 1,819 and Claude Fable 5.2 (xhigh) 1,818.

## Analysis: What This Shakeup Means

### Technical

The two new leaders reflect two distinct strategies pushing coding-agent scores forward right now.

**Strategy one: token efficiency and instruction following in a single model.** CursorBench 4.1 evaluates agents on ambiguous, multi-file tasks from real Cursor sessions. GPT-6.3 Astra Max leads Gemini 4 Neon Extra High by 2.3 points while using less than half the tokens (57,249 vs 136,273). Compared with Claude Fable 5.2 Max (61.3%, 541,003 tokens, 295 steps, $48.11), Astra Max uses roughly 9.5× fewer tokens at 4.2× lower cost. Per [OpenAI's launch announcement](https://openai.com/index/introducing-gpt-6-3-astra/), `gpt-6.3-astra` API pricing matches GPT-6.2 Astra ($8 input / $0.40 cached input / $40 output per million tokens), so its +2.5-point gain over GPT-6.2 Astra Max (67.7% vs 65.2%) comes purely from reasoning quality and tool-use efficiency. Its five effort tiers scale smoothly from Medium (56.5%, $1.86) to Max (67.7%, $11.36).

**Strategy two: heterogeneous writer-plus-critic orchestration.** Perplexity CLI does not ship a new base model; instead, Gemini 4 Carbon (high) writes code and Claude Opus 5.5 (max) reviews it. On AA's sub-benchmarks, the pair scores 46% on FrontierCode-AA 2.0 (+8 points over Carbon alone at 38%, trailing only Claude Fable 5.2 in Claude Code at 49%), 68% on Terminal-Bench 4.1 (+3 points), and 67% on SWE-Atlas-QnA-AA (+3 points). Adding the critic adds 12% to task cost ($9.75 → $10.92, with the critic accounting for $2.79) for +5 index points, outperforming either model in its vendor's own harness (Claude Code + Opus 5.5 at 58, Antigravity CLI + Carbon at 55).

### Methodology

:warning: Read the fine print before trusting either headline rank at face value.

1. **Two rounding conventions on AA's Index.** Perplexity's [launch post](https://www.perplexity.ai/hub/blog/introducing-perplexity-for-engineering) reports 60.2, 0.1 ahead of Copilot Fusion's 60.1. Artificial Analysis rounds both to 60 and explicitly calls it a tie. Across 322 tasks (three runs each), a 0.1-point edge sits well inside noise—calling it a tie is more honest. Likewise, Perplexity's claim of 21% lower API cost than Codex and 28% lower than Claude Code on Terminal-Bench 4.1 compares a *single model* inside its harness against vendor harnesses, not the two-model critic setup behind the 60.2 headline.
2. **Cloud architecture and migration gaps.** According to [Sulat's hands-on test](https://news.sulat.com/2026/12/18/perplexity-for-engineering/), the agent loop always runs in Perplexity's cloud while only shell commands and file edits execute locally or on remote devices. In cloud-only execution, `AGENTS.md`, `CLAUDE.md`, and repo skills do not load, and local stdio MCP servers, hooks, and subagent definitions are unsupported. Importing Claude Code skills drops `allowed-tools` restrictions, so teams migrating should re-audit permissions.
3. **Mirror discrepancies require checking primary sources.** [BenchLeader](https://www.benchleader.com/benchmarks/cursorbench) (58 configs) omitted GPT-6.2 Astra from its table, producing a different top five than Cursor's official page (95 configs) and [BenchLM](https://benchlm.ai/benchmarks/cursorbench), both of which list GPT-6.2 Astra Max at 65.2% (#3). This report uses Cursor's official board as ground truth.

### Industry

Taken together, these two flips make the current trade-off unmistakable: **frontier scores are converging, so cost per task and execution environment now decide who wins real adoption.**

- On AA's Index, **Copilot Fusion ($4.13) matches Perplexity CLI ($10.92) at 2.6× lower cost per task**. Fusion dynamically routes models per turn, whereas Perplexity CLI sells a fixed writer-plus-critic pipeline alongside cross-device continuity and persistent cloud Teammates. Both weaken single-vendor harness lock-in, but on very different unit economics.
- On CursorBench 4.1, OpenAI kept API rates flat while tripling usage limits on ChatGPT Plus, Pro, and Business versus GPT-6.2 Astra and speeding up serving by 25%. Astra beats Gemini 4 Neon at the high end (67.7% / $11.36 vs 65.4% / $10.67) and places its High tier (62.1% / $4.27) inside the top eight rows overall, putting sharp cost-efficiency pressure on Anthropic's flagship models.

## Key Takeaway

When a multi-model harness beats single models, it is tempting to assume adding a reviewer model is always worth it. Placing AA's Index alongside CursorBench reveals a three-way cost race instead: fixed writer-plus-critic review ($10.92), dynamic turn-by-turn routing ($4.13), and single models dramatically cutting token spend (GPT-6.3 Astra Max at 57K tokens per task). Every time a new #1 appears, ask not just who scored highest, but how many tokens and extra orchestration layers it took to get there.

## References

- [CursorBench 4.1 Official Leaderboard — Cursor](https://cursor.com/cursorbench)
- [CursorBench Mirror — BenchLM](https://benchlm.ai/benchmarks/cursorbench)
- [CursorBench Mirror — BenchLeader](https://www.benchleader.com/benchmarks/cursorbench)
- [Introducing GPT-6.3 Astra — OpenAI](https://openai.com/index/introducing-gpt-6-3-astra/)
- [Perplexity CLI ties GitHub Copilot Fusion to lead the Artificial Analysis Coding Agent Index — Artificial Analysis](https://artificialanalysis.ai/articles/perplexity-cli-ties-github-copilot-fusion-to-lead-the-coding-agent-index)
- [AI Coding Agent Benchmarks & Leaderboard — Artificial Analysis](https://artificialanalysis.ai/agents/coding-agents?routers=true)
- [Introducing Perplexity for Engineering — Perplexity](https://www.perplexity.ai/hub/blog/introducing-perplexity-for-engineering)
- [Perplexity's coding agent ties for the top score at 2.6 times the cost — i10x](https://i10x.ai/news/perplexity-for-engineering-coding-agent-index-cost-per-task-plans)
- [Perplexity launches a coding agent in its Mac app and CLI — Sulat](https://news.sulat.com/2026/12/18/perplexity-for-engineering/)
- [SWE-bench leaderboards data — GitHub](https://raw.githubusercontent.com/SWE-bench/swe-bench.github.io/master/data/leaderboards.json)
- [LMArena Agent Index — BenchLeader](https://www.benchleader.com/benchmarks/lmarena_agent_index)
- [LMArena WebDev — BenchLeader](https://www.benchleader.com/benchmarks/lmarena_webdev)

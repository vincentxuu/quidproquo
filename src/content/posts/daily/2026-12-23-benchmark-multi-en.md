---
title: "Benchmark Shift | GPT-6.3 Astra Takes CursorBench 4.1, Perplexity CLI Ties AA #1, Opus 5.6 Leads AA Index v5.1"
date: 2026-12-23
category: daily
type: digest
tags: [ai-agent, benchmark, daily, cursorbench, aa-coding-agent, claude-opus-5-6, gpt-6-3-astra]
lang: en
description: "GPT-6.3 Astra (Max) takes #1 on the official CursorBench 4.1 board at 67.7% as Claude Opus 5.6 (Max) debuts at row #5; Perplexity CLI ties GitHub Copilot Fusion at 60 on the AA Coding Agent Index; Opus 5.6 tops AA Intelligence Index v5.1 at 64.8."
tldr: "Three coding and composite benchmarks moved simultaneously: GPT-6.3 Astra (Max) leads CursorBench 4.1 at 67.7% while newly launched Claude Opus 5.6 (Max) debuts at row #5 (63.9%) and tops Artificial Analysis Intelligence Index v5.1 (64.8). On the AA Coding Agent Index, Perplexity CLI pairs Gemini 4 Carbon with a Claude Opus 5.5 critic to tie GitHub Copilot Fusion at 60, at 2.6x the per-task cost."
series:
  name: "AI Benchmark Watch"
  order: 16
---

> :globe: [中文版](/posts/daily/2026-12-23-benchmark-multi)

## Summary of Changes

Three benchmarks tied directly to AI coding agents shifted relative to our 2026-12-22 snapshot, with new leaders or debuts from Tier-1 labs. On the official **CursorBench 4.1** board, OpenAI's **GPT-6.3 Astra (Max)** overtook Gemini 4 Neon to claim #1 at **67.7%**, while Anthropic's **Claude Opus 5.6 (Max)**—released December 21—debuted at row #5 (**63.9%**, #4 by unique model). On the **Artificial Analysis (AA) Coding Agent Index**, **Perplexity CLI** tied GitHub Copilot Fusion (max) for #1 at **60** on December 17 using a two-model critic architecture. And on **AA Intelligence Index v5.1**, **Claude Opus 5.6 (Max)** opened at **64.8** (rounded to 65), while Opus 5.6 and Sonnet 5.6 swept the top two unique-model spots on FrontierCode 2.0 (AA).

The top three on SWE-bench Verified, Arena Agent Index, and Code Arena WebDev stayed unchanged.

## Ranking Changes

### CursorBench 4.1 — 2026-12-23

The table below keeps each model's best reasoning-effort configuration (matching our snapshot schema). Parenthetical notes show the official row number across all 106 configurations on Cursor's board and average cost per task.

| Rank | Model (Best Effort) | Score | Avg Cost / Task | Previous (Rank) | Change |
|---|---|---|---|---|---|
| 1 | GPT-6.3 Astra (Max) | 67.7% | $11.36 | Not listed | NEW, #1 |
| 2 | Gemini 4 Neon (Extra High) | 65.4% | $10.67 | 65.4% (1) | ↓1 |
| 3 | GPT-6.2 Astra (Max) | 65.2% | $8.12 | 65.2% (2) | ↓1 |
| 4 | Claude Opus 5.6 (Max) | 63.9% | $15.62 | Not listed | NEW (row #5) |
| 5 | Gemini 4 Carbon (High) | 61.5% | $8.52 | 61.5% (3) | ↓2 |

Source: [Official CursorBench 4.1 board](https://cursor.com/cursorbench) (106 configurations, fetched 2026-12-23) · Cross-check: [BenchLeader / Epoch AI mirror](https://www.benchleader.com/benchmarks/cursorbench) (58 configurations, data as of 2026-12-22; confirms GPT-6.3 Astra Max at 67.7%, Opus 5.6 not yet mirrored)

Additional context: across all 106 rows, GPT-6.3 Astra (Extra High) holds row #4 at 64.4% ($6.49, 22,159 tokens), cutting cost by 43% versus Max. Claude Opus 5.6 (High) reaches 61.0% for $3.25 (45,108 tokens), whereas Anthropic's previous top entry, Claude Fable 5.2 (Max) at 61.3%, cost $48.11 per task. Claude Sonnet 5.6 (Max) landed at row #17 with 58.9% ($6.24).

### Artificial Analysis Coding Agent Index — Announced 2026-12-17

| Rank | Agent + Model Setup | Score | Avg Cost / Task | Previous (Rank) | Change |
|---|---|---|---|---|---|
| 1 (tie) | GitHub Copilot · Copilot Fusion (max) | 60 | $4.13 | 60.1 (1) | — |
| 1 (tie) | Perplexity CLI (Gemini 4 Carbon high + Opus 5.5 max critic) | 60 | $10.92 | Not listed | NEW, tied #1 |
| 3 | Antigravity CLI · Gemini 4 Neon (xhigh) | 58.6 | $6.86 | 58.6 (2) | ↓1 |
| 4 | Claude Code · Claude Fable 5.2 (xhigh) | 58.5 | $15.47 | 58.5 (3) | ↓1 |

Source: [Artificial Analysis announcement (2026-12-17)](https://artificialanalysis.ai/articles/perplexity-cli-ties-github-copilot-fusion-to-lead-the-coding-agent-index) · [AA Coding Agents leaderboard](https://artificialanalysis.ai/agents/coding-agents) · Ranks 3–4 carried over from our [2026-12-08 snapshot](/posts/daily/2026-12-08-benchmark-copilot-fusion-aa-index-en)

Note: AA also reports single-model baselines for comparison—Claude Opus 5.5 (max) in Claude Code scored **58 at $12.61**, and Gemini 4 Carbon (high) in Antigravity CLI scored **55 at $9.75**.

```diagram
title: Tied at 60 on AA Coding Agents, 2.6x Apart in Cost
desc: Perplexity CLI ties GitHub Copilot Fusion at 60 for $10.92 per task—only 12% above running Gemini 4 Carbon alone, yet 2.6x the $4.13 cost of Copilot Fusion.
caption: Sources: Artificial Analysis (2026-12-17) and our 2026-12-08 snapshot (GitHub Blog). Baseline x = 228, scale 18 px per USD from zero; AA Coding Agent Index score in parentheses.
---
<svg viewBox="0 0 640 312">
  <text class="dg-small" x="228" y="30" dominant-baseline="central">Avg cost per task (USD)</text>
  <line class="dg-grid" x1="318" y1="52" x2="318" y2="260"/>
  <line class="dg-grid" x1="408" y1="52" x2="408" y2="260"/>
  <line class="dg-grid" x1="498" y1="52" x2="498" y2="260"/>

  <g class="dg-c-muted">
    <rect class="dg-bar dg-bar--soft" x="228" y="64" width="74.3" height="22"/>
    <rect class="dg-bar dg-bar--soft" x="228" y="98" width="123.5" height="22"/>
    <rect class="dg-bar dg-bar--soft" x="228" y="132" width="175.5" height="22"/>
    <rect class="dg-bar dg-bar--soft" x="228" y="200" width="227.0" height="22"/>
    <rect class="dg-bar dg-bar--soft" x="228" y="234" width="278.5" height="22"/>
  </g>
  <rect class="dg-bar dg-c-accent" x="228" y="166" width="196.6" height="22"/>
  <line class="dg-axis" x1="228" y1="52" x2="228" y2="260"/>

  <text class="dg-small" x="228" y="280" text-anchor="middle" dominant-baseline="central">0</text>
  <text class="dg-small" x="318" y="280" text-anchor="middle" dominant-baseline="central">5</text>
  <text class="dg-small" x="408" y="280" text-anchor="middle" dominant-baseline="central">10</text>
  <text class="dg-small" x="498" y="280" text-anchor="middle" dominant-baseline="central">15</text>

  <text class="dg-sub" x="218" y="75" text-anchor="end" dominant-baseline="central">Copilot Fusion (max)</text>
  <text class="dg-sub" x="218" y="109" text-anchor="end" dominant-baseline="central">Antigravity · Neon</text>
  <text class="dg-sub" x="218" y="143" text-anchor="end" dominant-baseline="central">Gemini 4 Carbon solo</text>
  <text class="dg-label dg-text--accent" x="218" y="177" text-anchor="end" dominant-baseline="central">Perplexity CLI (new)</text>
  <text class="dg-sub" x="218" y="211" text-anchor="end" dominant-baseline="central">Claude Code · Opus 5.5</text>
  <text class="dg-sub" x="218" y="245" text-anchor="end" dominant-baseline="central">Claude Code · Fable 5.2</text>

  <text class="dg-sub" x="310" y="75" dominant-baseline="central">$4.13 (60)</text>
  <text class="dg-sub" x="360" y="109" dominant-baseline="central">$6.86 (58.6)</text>
  <text class="dg-sub" x="412" y="143" dominant-baseline="central">$9.75 (55)</text>
  <text class="dg-label dg-text--accent" x="433" y="177" dominant-baseline="central">$10.92 (60)</text>
  <text class="dg-sub" x="463" y="211" dominant-baseline="central">$12.61 (58)</text>
  <text class="dg-sub" x="515" y="245" dominant-baseline="central">$15.47 (58.5)</text>
</svg>
```

### AA Intelligence Index v5.1 & FrontierCode 2.0 (AA) — 2026-12-21 Results (Reference)

On December 18, Artificial Analysis updated its composite index to v5.1 (replacing CritPt v2 hard with FrontierPhysics; scores dropped roughly 3 points and are not directly comparable to v5.0 or v4.3.2). The top five unique models as of December 22:

| Rank | Model (Best Effort) | AA Index v5.1 | FrontierCode 2.0 (AA) Best |
|---|---|---|---|
| 1 | Claude Opus 5.6 | 64.8 (max) | 54.4% (low; xhigh 53.2%) |
| 2 | Claude Fable 5.2 | 61.6 (max) | 49.1% (high) |
| 3 | GPT-6.3 Astra | 61.5 (max) | 48.4% (max) |
| 4 | Claude Sonnet 5.6 | 59.1 (max) | 52.4% (high) |
| 5 | Gemini 4 Neon | 59.1 (xhigh) | 44.4% (xhigh) |

Sources: [AA Intelligence Index v5.1 — BenchLeader](https://www.benchleader.com/benchmarks/aa_intelligence_index_v5) (110 settings) · [FrontierCode 2.0 (AA) — BenchLeader](https://www.benchleader.com/benchmarks/aa_frontiercode_20) (213 settings) · [Anthropic launch post](https://www.anthropic.com/claude-opus-5-6-and-sonnet-5-6)

### Unchanged Watchlist Boards (Checked 2026-12-23)

- **SWE-bench Verified**: Direct fetch of official [`leaderboards.json`](https://github.com/SWE-bench/swe-bench.github.io/blob/master/data/leaderboards.json) shows the newest entry is still dated 2026-02-26; top 5 remain `79.2 / 79.2 / 78.8 / 77.4 / 76.8`.
- **Arena Agent Index (Dec 21 board)**: [BenchLeader mirror](https://www.benchleader.com/benchmarks/lmarena_agent_index) (78 settings) shows an unchanged top 3: Claude Fable 5.2 (Max) 1,448.1, GPT-6.3 Astra (Max) 1,395.1, Claude Opus 5.5 (Max) 1,387.9, followed by Gemini 4 Neon (xhigh) 1,337.0 and Gemini 4 Carbon (high) 1,314.3. Open-weight model **Kimi K3.2 Flash (Max)** debuted at #14 (1,244.5).
- **Code Arena WebDev (Dec 21 board)**: [BenchLeader mirror](https://www.benchleader.com/benchmarks/lmarena_webdev) (174 settings) keeps the top 3: GPT-6.3 Astra (Max) 1,940, Claude Opus 5.5 (Max) 1,820, Claude Fable 5.2 (xHigh) 1,817. Kimi K3.2 Flash (Max) entered at #5 (1,776).
- **Terminal-Bench 4.1**: [BenchLeader mirror](https://www.benchleader.com/benchmarks/terminal_bench) (74 settings) lists Copilot Fusion (max) 71.2%, GPT-6.3 Astra (max) 68.2%, Claude Opus 5.5 (max) 65.8%, Claude Fable 5.2 (max) 65.8%, Gemini 4 Carbon (high) 64.5%. Anthropic self-reports Opus 5.6 at **73.0%**, not yet on tbench.ai's verified board.
- **MorphLLM Leaderboard**: Deprecated (`null`).

## Analysis: What This Shuffle Signals

### Technical

Two clear patterns show up across all three boards: **single-model token efficiency** and **two-model critic routing**.

On CursorBench 4.1, GPT-6.3 Astra (Max) reached 67.7% using **57,249 tokens** across 86 steps. Gemini 4 Neon (Extra High) needed 136,273 tokens (2.4x) for 65.4%, and Claude Opus 5.6 (Max) used **281,635 tokens** (4.9x) for 63.9%. That flips the intuition built from list prices: Opus 5.6 kept Opus 5.5's $4 / $20 per-million-token pricing, yet at Max effort on CursorBench its volume of thinking and tool tokens pushed actual cost ($15.62) above GPT-6.3 Astra ($11.36), whose token list price is higher. By contrast, on AA Intelligence Index v5.1, Opus 5.6 at **low** effort hits **58.7** for **$1.42 per task**, beating Opus 5.5 (max) at 55 for **$12.22**.

On the architecture side, Perplexity CLI made a clean gain without training a new model. It runs Gemini 4 Carbon (high) as the primary worker and attaches Claude Opus 5.5 (max) as a code critic. The critic accounts for roughly a quarter of the $10.92 bill ($2.79), lifting total cost by only 12% over Carbon solo ($9.75) while jumping **+8 points** on FrontierCode-AA 2.0 (38% to 46%) and +3 points on both Terminal-Bench 4.1 and SWE-Atlas-QnA-AA—beating either model alone in its own harness. It shares the same engineering thesis as GitHub Copilot Fusion's dynamic router, trading Fusion's $4.13 cost floor for a simpler, fixed two-model loop.

### Methodology

:warning: **Separate lab-reported tables, independent suites, and crowdsourced arenas—and watch Opus 5.6's regressions and safeguard fallbacks.**

1. **Independent runs vs. launch tables**: Anthropic's launch table reports **73.0%** for Opus 5.6 on Terminal-Bench 4.1, and puts Opus 5.6 slightly ahead of GPT-6.3 Astra on Terminal-Bench-Science (79.3% vs. 78.9%). As [PulpBrief noted](https://pulpbrief.com/brief/claude-opus-5-6-sonnet-5-6?s=33822d14), Artificial Analysis's independent run reverses that ordering on science (78% vs. 83%). Sub-one-point gaps in launch tables should not drive adoption decisions. Similarly, on FrontierCode 2.0 (AA), Opus 5.6 **low** (54.4%) outscored **max** (50.9%), a sign of non-trivial variance across effort levels.
2. **Regressions buried in the system card**: Drawing on Anthropic's 276-page System Card (§8.14–8.15), PulpBrief highlighted three non-coding drops from 5.5 to 5.6: GDPval-AA v2.1 fell from 1,866 to 1,766 Elo for Opus (−100) and 1,838 to 1,801 for Sonnet; AA-Briefcase v1.1 dropped 1,789 to 1,758 (Opus) and 1,804 to 1,733 (Sonnet); and PhysicianBench dropped 68.8% to 57.8% (Opus) and 63.5% to 53.9% (Sonnet). Anthropic partially attributes the clinical decline to overcaution—deferring orders rather than executing them.
3. **Fallback classifiers affect real engineering tasks**: Anthropic estimates fewer than 0.5% of general sessions trigger classifiers. Yet according to [dev.to citing System Card p. 224](https://dev.to/axrisi/claude-opus-56-safeguards-tokenizer-blocks-api-fallbacks-mitnc-16fe), **15.2% of Opus 5.6 requests** on Terminal-Bench 4.1 triggered fallbacks (affecting 13.5% of trials), while 10 Sonnet 5.6 trials (1.5%) stopped and failed. Crucially, Anthropic's API docs warn that fallback models **cannot read the declined model's thinking blocks**, silently dropping them without returning an error. Long-horizon coding agents can lose prior reasoning state mid-run.
4. **Harness comparability**: CursorBench holds Cursor's harness constant; AA Coding Agent Index mixes single models, a fixed critic pair (Perplexity CLI), and a dynamic router (Copilot Fusion). One measures "best model inside Cursor," the other measures "best packaged coding system."

### Industry

For teams picking models and building coding agents today:

- **Peak coding scores with lean token budgets**: GPT-6.3 Astra leads both CursorBench 4.1 and Arena WebDev with the tightest token usage. For everyday work, Extra High (64.4% / $6.49) is a far better default than Max (67.7% / $11.36).
- **Adopting Claude Opus 5.6**: Start at **low or medium** effort and benchmark your own workload—on AA's suite, low already clears Opus 5.5 max. Check operational constraints before migrating: thinking is always on, self-serve API usage carries 30-day retention without exemption, and classifiers cover biology, cybersecurity, cryptography, and LLM pretraining. For office documents and long reports, run A/B checks against 5.5 first.
- **Replicating the critic pattern**: Perplexity CLI validates a simple recipe any engineering team can build without a proprietary router—pair a fast worker model with a strong read-only critic, budgeting roughly 25% extra for review to gain significant merge-quality uplift.

## Key Takeaway

Reading launch tables makes it tempting to multiply list token price by a model's peak Max score. Today's CursorBench 4.1 and AA results broke that shortcut twice: the same per-token price on Opus 5.6 spanned from $1.42 to $15.62 per task depending on harness and effort—**token efficiency and effort tuning drive the real bill**. And allocating a quarter of task spend to a read-only critic model now ties the top dynamic router on a major independent index, turning multi-model review from a research idea into a practical baseline.

## References

- [CursorBench 4.1 Official Leaderboard — Cursor](https://cursor.com/cursorbench)
- [CursorBench Mirror (Epoch AI data) — BenchLeader](https://www.benchleader.com/benchmarks/cursorbench)
- [Perplexity CLI ties GitHub Copilot Fusion to lead the Artificial Analysis Coding Agent Index — Artificial Analysis](https://artificialanalysis.ai/articles/perplexity-cli-ties-github-copilot-fusion-to-lead-the-coding-agent-index)
- [Coding Agents Index — Artificial Analysis](https://artificialanalysis.ai/agents/coding-agents)
- [Introducing Claude Opus 5.6 and Claude Sonnet 5.6 — Anthropic](https://www.anthropic.com/claude-opus-5-6-and-sonnet-5-6)
- [AA Intelligence Index v5.1 — BenchLeader](https://www.benchleader.com/benchmarks/aa_intelligence_index_v5)
- [FrontierCode 2.0 (AA) — BenchLeader](https://www.benchleader.com/benchmarks/aa_frontiercode_20)
- [Claude Opus 5.6 and Sonnet 5.6: Benchmarks, Price, Limits — PulpBrief](https://pulpbrief.com/brief/claude-opus-5-6-sonnet-5-6?s=33822d14)
- [Claude Opus 5.6 Safeguards: Tokenizer Blocks, API Fallbacks & MITNC — dev.to](https://dev.to/axrisi/claude-opus-56-safeguards-tokenizer-blocks-api-fallbacks-mitnc-16fe)
- [LMArena Agent Index — BenchLeader](https://www.benchleader.com/benchmarks/lmarena_agent_index)
- [LMArena WebDev — BenchLeader](https://www.benchleader.com/benchmarks/lmarena_webdev)
- [Terminal-Bench 4.1 — BenchLeader](https://www.benchleader.com/benchmarks/terminal_bench)
- [SWE-bench Official leaderboards.json — GitHub](https://github.com/SWE-bench/swe-bench.github.io/blob/master/data/leaderboards.json)
- [Benchmark Shift: Copilot Fusion Leads AA Coding Agent Index (2026-12-08)](/posts/daily/2026-12-08-benchmark-copilot-fusion-aa-index-en)
- [Benchmark Shift: GPT-6.3 Astra Debuts #2 on Agent Arena Index (2026-12-14)](/posts/daily/2026-12-14-benchmark-agent-arena-gpt-6-3-astra-en)

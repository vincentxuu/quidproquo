---
title: "Benchmark 異動｜Copilot Fusion 登上 Coding Agent Index 第一，CursorBench 4.1 第二名換成 GPT-6.2 Astra"
date: 2026-12-08
category: daily
type: digest
tags: [ai-agent, benchmark, daily, copilot-fusion, cursorbench]
lang: zh-TW
description: "GitHub Copilot Fusion（Max）以 60.1 分登上 Artificial Analysis Coding Agent Index 第一，每任務 $4.13；同日 CursorBench 4.1 官方榜的第二名是 GPT-6.2 Astra（65.2%），只落後 Gemini 4 Neon 0.2 個百分點"
tldr: "Artificial Analysis Coding Agent Index 第一名易主：GitHub Copilot Fusion（Max）60.1 分，超過原冠軍 Antigravity CLI + Gemini 4 Neon 的 58.6；這是由多模型路由組成的 agent，領先主要來自 Terminal-Bench，而且據第三方整理，這筆測試由 GitHub 出資委託。CursorBench 4.1 第二名換成 GPT-6.2 Astra（65.2%），SWE-bench Verified 無異動。"
series:
  name: "AI Benchmark Watch"
  order: 13
---

> :globe: [English version](/posts/daily/2026-12-08-benchmark-copilot-fusion-aa-index-en)

## 異動摘要

Artificial Analysis（AA）的 Coding Agent Index 今天的第一名不是單一模型，而是 GitHub Copilot Fusion（Max 檔）：60.1 分，每任務 $4.13，前次快照的第一名 Antigravity CLI + Gemini 4 Neon（xhigh）58.6 分退居第二。GitHub 在 12 月 7 日發了[官方部落格](https://blog.github.com/ai-and-ml/copilot-fusion-1-among-coding-agents-at-one-third-the-cost/)自己宣布這件事。另一個變動在 CursorBench 4.1 官方榜：GPT-6.2 Astra（Max）以 65.2% 站上第二，與第一名 Gemini 4 Neon 只差 0.2 個百分點，原本第二名的 Gemini 4 Carbon（61.5%）往後挪一位。SWE-bench Verified 與 Arena Agent 沒有達到觸發條件的變動。

## 排名變化

### Artificial Analysis Coding Agent Index — 2026-12-08

| 排名 | Agent + 模型 | 分數 | 前次分數 | 變化 |
|---|---|---|---|---|
| 1 | GitHub Copilot · Copilot Fusion（max） | 60.1 | 前次快照未列 | NEW，登頂 |
| 2 | Antigravity CLI · Gemini 4 Neon（xhigh） | 58.6 | 58.6（第 1） | ↓1 |
| 3 | Claude Code · Claude Fable 5.2（xhigh） | 58.5 | 58.5（第 2） | ↓1 |
| 4 | Devin Fusion CLI · Claude Opus 5.5（max）+ GPT-6 Luna（high） | 58.4 | 58.4（第 3） | ↓1 |
| 5 | Claude Code · Claude Fable 5.2（high） | 58.2 | 前次未列入前三 | — |

來源：[BenchLM 鏡像（AA Coding Agents）](https://benchlm.ai/benchmarks/aacodingagents) · [Artificial Analysis](https://artificialanalysis.ai/agents/coding-agents) · 快照日期：2026-12-08 · 除 Copilot Fusion 外，其餘各列分數與 12-06 快照逐項相同

### CursorBench 4.1 — 2026-12-08

| 排名 | 模型 | 分數 | 前次快照 | 變化 |
|---|---|---|---|---|
| 1 | Gemini 4 Neon（Extra High） | 65.4% | 65.4%（第 1） | — |
| 2 | GPT-6.2 Astra（Max） | 65.2% | 前次前五未列 | NEW，進入前三 |
| 3 | Gemini 4 Carbon（High） | 61.5% | 61.5%（第 2） | ↓1 |
| 4 | Gemini 4 Hydrogen（Extra High） | 61.4% | 61.4%（第 3） | ↓1 |
| 5 | Claude Fable 5.2（Max） | 61.3% | 61.3%（第 4） | ↓1 |

來源：[Cursor 官方 CursorBench 頁面](https://cursor.com/cursorbench) · [BenchLM CursorBench](https://benchlm.ai/benchmarks/cursorbench) · 快照日期：2026-12-08。我們無法確認 GPT-6.2 Astra 這一列是 BenchLM 何時補上的，Cursor 官方頁面上它是第二名，所以這裡把它視為「本系列首次記錄」，而不是「今天才上榜」。

沒達觸發條件的榜單：SWE-bench Verified 前五名（79.2／79.2／78.8／77.4／76.8）與前次逐項相同。Arena Agent 的 BenchLM 鏡像已更新到 12-04 的 board，前五名順序不變，分數僅在個位數 Elo 內浮動（Claude Opus 5.5 Max 由 1351 變 1348，Gemini 4 Neon 由 1313 變 1314），低於篩選門檻。

## 分析：這次洗牌代表什麼

### 技術面

Copilot Fusion 的做法不是訓練更強的模型，而是每一輪對話動態決定用哪些模型、怎麼組合、思考多久。依 GitHub 部落格的說明，它有三種工作流：Single（一個模型處理）、Cascade（效率模型先做，唯讀評審打 1 到 5 分，3 分以上收下，否則交給更強的模型修）、Critique（一個模型起草，最多三個不同家族的模型批評，再由原模型修訂）。Max 檔開放超過 150 種計畫組合，包括最強模型配最高推理強度。GitHub 沒有公開具體用了哪些模型。

這個設計的重點在成本：GitHub 自己的資料是 Fusion Max 每任務 $4.13，Claude Code + Fable 5.2（xhigh）是 $15.47，Devin Fusion 是 $8.75，Antigravity CLI + Neon 是 $6.86。分數相近、成本差一到三倍，這是這次登頂真正有資訊量的部分，名次差 1.5 分則屬於小差距。

### 方法論面

這次要多打幾個問號。第一，AA 的指數量測的是「agent 加模型」的整套系統，Fusion 是路由器，不是模型，和其他列不是同一種東西，直接比分數要小心。第二，第三方整理站 Token-to-Everything 指出，這筆成績是 GitHub 出資委託 AA 測試的，而且指數三分之一的任務集未公開、外人無法複跑；這是單一二手來源，我們沒有在 AA 或 GitHub 的頁面上看到對應的揭露文字，只能列為待確認。第三，同一篇整理指出領先幾乎全來自 Terminal-Bench 一項（GitHub 官方部落格給 71.2%），FrontierCode 2.0 約 46%、SWE-Atlas 問答約 63%，在這兩項上它不是前四名最高的。第四，它在 AA 頁面上曾在 11 月中旬後消失、12 月 4 日才以現在的分數重新出現，所以「登頂」是一次重新入榜，不是連續上升。以上除 GitHub 官方數字外，都屬二手整理，請當線索看。

### 產業面

對選型的團隊來說，真正該看的是成本欄：如果你的工作負載偏長流程、可驗證的終端任務，路由式 agent 在同樣品質下可能便宜很多；如果是偏對話式、多輪互動的任務，GitHub 自己也寫了沒有任何工作流勝過最好的單一模型。可用性也要看：據 Token-to-Everything 整理，Fusion Max 只開給 Pro+、Max、Business、Enterprise 方案，免費、學生與 Pro 選不到登頂配置，12 月底前模型費還有 7 折，這些是二手資訊，付費前請對照 GitHub 官方方案頁。

CursorBench 這邊的訊號比較單純：Gemini 4 Neon 與 GPT-6.2 Astra 差 0.2 個百分點，在這個題數下實質上是並列；但成本差很多，Cursor 官方頁面上 Neon Extra High 每任務 $10.67，Astra Max 是 $8.12，Astra 的 High 與 Extra High（62.8%、63.1%）也都在前六內。Anthropic 最高的 Fable 5.2 Max 以 61.3% 排第八列、每任務 $48.11。

## 今日收穫

以前看 coding agent 榜單，預設每一列是一個模型；現在榜首是一個決定「這一輪該叫哪個模型」的路由器，而且它贏的主要是成本，不是單點能力。之後看這類榜單，第一眼該先分清「這一列是模型、是 harness，還是路由器」，再看分數旁邊的成本欄。

## 參考資料

- [Copilot Fusion: #1 among coding agents, at one-third the cost — GitHub Blog](https://blog.github.com/ai-and-ml/copilot-fusion-1-among-coding-agents-at-one-third-the-cost/)
- [GitHub Copilot: Coding Agent Index Score, Performance & Price — Artificial Analysis](https://artificialanalysis.ai/agents/coding-agents/copilot-cli)
- [Coding Agents — Artificial Analysis](https://artificialanalysis.ai/agents/coding-agents)
- [AA Coding Agents Leaderboard — BenchLM](https://benchlm.ai/benchmarks/aacodingagents)
- [Harness 榜單：Copilot Fusion 登頂 AA 指數 — Token-to-Everything](https://www.token2x.com/harness-leaderboard-2026-11-30/)
- [CursorBench 4.1 — Cursor](https://cursor.com/cursorbench)
- [CursorBench — BenchLM](https://benchlm.ai/benchmarks/cursorbench)
- [Arena Agent Leaderboard — BenchLM](https://benchlm.ai/benchmarks/arena-agent)
- [SWE-bench leaderboards data — GitHub](https://github.com/SWE-bench/swe-bench.github.io/blob/master/data/leaderboards.json)
- [Benchmark 異動｜CursorBench 轉正 4.1：Gemini 4 Neon 拿下官方榜認證第一](/posts/daily/2026-11-22-benchmark-cursorbench-4-1-neon)

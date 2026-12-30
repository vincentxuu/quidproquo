---
title: "Benchmark 異動｜CursorBench 4.1 易主 GPT-6.3 Astra，Perplexity CLI 並列 AA 榜首，Opus 5.6 首登 AA 綜合第一"
date: 2026-12-23
category: daily
type: digest
tags: [ai-agent, benchmark, daily, cursorbench, aa-coding-agent, claude-opus-5-6, gpt-6-3-astra]
lang: zh-TW
description: "CursorBench 4.1 官方榜由 GPT-6.3 Astra（Max）以 67.7% 登頂，Claude Opus 5.6（Max）首度進榜排全表第五；AA Coding Agent Index 由 Perplexity CLI 以 60 分與 Copilot Fusion 並列第一；Opus 5.6 同時拿下 AA Intelligence Index v5.1 第一（64.8）。"
tldr: "三大 coding 與綜合榜同時洗牌：GPT-6.3 Astra（Max）以 67.7% 拿下 CursorBench 4.1 第一，新發布的 Claude Opus 5.6（Max）空降全表第五（63.9%）並以 64.8 登上 Artificial Analysis Intelligence Index v5.1 榜首；Perplexity CLI 則以 Gemini 4 Carbon 加 Claude Opus 5.5 審查者的雙模型架構，在 AA Coding Agent Index 以 60 分並列 GitHub Copilot Fusion 第一，但每任務成本高出 2.6 倍。"
series:
  name: "AI Benchmark Watch"
  order: 16
---

> :globe: [English version](/posts/daily/2026-12-23-benchmark-multi-en)

## 異動摘要

三個與 AI coding agent 直接相關的排行榜出現顯著洗牌，與本站 2026-12-22 快照相比都有新冠軍或新進榜的 A1 廠商模型。第一是 **CursorBench 4.1 官方榜**：OpenAI 的 **GPT-6.3 Astra（Max）** 以 **67.7%** 取代 Gemini 4 Neon 登頂，Anthropic 12 月 21 日剛發布的 **Claude Opus 5.6（Max）** 也以 **63.9%** 首度進榜，排在全表第 5 列（不重複模型第 4）。第二是 **Artificial Analysis（AA）Coding Agent Index**：**Perplexity CLI** 在 12 月 17 日靠著雙模型審查架構拿到 **60 分**，與 GitHub Copilot Fusion（max）並列第一。第三是 **AA Intelligence Index v5.1**：**Claude Opus 5.6（Max）** 拿到 **64.8 分**（四捨五入顯示 65），並在子榜 FrontierCode 2.0（AA）佔據前兩名（Opus 5.6 與 Sonnet 5.6）。

SWE-bench Verified、Arena Agent Index 與 Code Arena WebDev 的前三名順序則未出現變動。

## 排名變化

### CursorBench 4.1 — 2026-12-23

下表依「每個模型最佳推理檔位」整理（與本站快照口徑一致），括號內為 Cursor 官方榜單（共 106 個配置）的實際列次與每任務平均成本。

| 排名 | 模型（最佳檔位） | 分數 | 每任務成本 | 前次分數（名次） | 變化 |
|---|---|---|---|---|---|
| 1 | GPT-6.3 Astra（Max） | 67.7% | $11.36 | 新上榜 | NEW，登頂 |
| 2 | Gemini 4 Neon（Extra High） | 65.4% | $10.67 | 65.4%（1） | ↓1 |
| 3 | GPT-6.2 Astra（Max） | 65.2% | $8.12 | 65.2%（2） | ↓1 |
| 4 | Claude Opus 5.6（Max） | 63.9% | $15.62 | 新上榜 | NEW（全表第 5） |
| 5 | Gemini 4 Carbon（High） | 61.5% | $8.52 | 61.5%（3） | ↓2 |

來源：[Cursor 官方 CursorBench 4.1](https://cursor.com/cursorbench)（106 個配置，2026-12-23 抓取）· 交叉比對：[BenchLeader／Epoch AI 鏡像](https://www.benchleader.com/benchmarks/cursorbench)（58 個配置，資料日 2026-12-22，確認 GPT-6.3 Astra Max 67.7% 登頂，Opus 5.6 尚未同步到鏡像）

補充細節：若看 Cursor 官方 106 列全表，第 4 列是 GPT-6.3 Astra（Extra High）64.4%（$6.49，22,159 tokens），比 Max 省下 43% 成本；Claude Opus 5.6（High）61.0% 只花 $3.25（45,108 tokens），而前一代 Anthropic 最高的 Claude Fable 5.2（Max）61.3% 成本高達 $48.11。同日進榜的 Claude Sonnet 5.6（Max）以 58.9%（$6.24）排全表第 17。

### Artificial Analysis Coding Agent Index — 2026-12-17 公告

| 排名 | Agent + 模型組合 | 分數 | 每任務成本 | 前次分數（名次） | 變化 |
|---|---|---|---|---|---|
| 1（並列） | GitHub Copilot · Copilot Fusion（max） | 60 | $4.13 | 60.1（1） | — |
| 1（並列） | Perplexity CLI（Gemini 4 Carbon high + Opus 5.5 max 審查） | 60 | $10.92 | 新上榜 | NEW，並列第一 |
| 3 | Antigravity CLI · Gemini 4 Neon（xhigh） | 58.6 | $6.86 | 58.6（2） | ↓1 |
| 4 | Claude Code · Claude Fable 5.2（xhigh） | 58.5 | $15.47 | 58.5（3） | ↓1 |

來源：[Artificial Analysis 公告（2026-12-17）](https://artificialanalysis.ai/articles/perplexity-cli-ties-github-copilot-fusion-to-lead-the-coding-agent-index) · [AA Coding Agents 排行榜](https://artificialanalysis.ai/agents/coding-agents) · 第 3–4 名分數與成本沿用本站 [2026-12-08 快照](/posts/daily/2026-12-08-benchmark-copilot-fusion-aa-index)

註：AA 公告另列出兩個基準單跑數字作為對照——Claude Opus 5.5（max）在 Claude Code 為 **58 分／$12.61**，Gemini 4 Carbon（high）在 Antigravity CLI 為 **55 分／$9.75**。

```diagram
title: 同為 60 分的 AA 榜首，兩種路由架構成本差 2.6 倍
desc: Perplexity CLI 以每任務 10.92 美元並列第一，只比單跑 Gemini 4 Carbon 貴 12%，卻是 GitHub Copilot Fusion（4.13 美元）的 2.6 倍。
caption: 資料來源：Artificial Analysis（2026-12-17）與本站 2026-12-08 記錄（GitHub Blog）。橫軸基線 x = 228，每美元 18 單位（寬度 = 美元 × 18），從 0 起算；括號內為 AA Coding Agent Index 分數。
---
<svg viewBox="0 0 640 312">
  <text class="dg-small" x="228" y="30" dominant-baseline="central">每任務平均成本（USD）</text>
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
  <text class="dg-sub" x="218" y="143" text-anchor="end" dominant-baseline="central">Gemini 4 Carbon 單跑</text>
  <text class="dg-label dg-text--accent" x="218" y="177" text-anchor="end" dominant-baseline="central">Perplexity CLI (新)</text>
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

### AA Intelligence Index v5.1 與 FrontierCode 2.0 (AA) — 2026-12-21 結果（參考榜）

Artificial Analysis 在 12 月 18 日把綜合指數升版至 v5.1（以 FrontierPhysics 取代 CritPt v2 hard，整體分數約下降 3 分，與 v5.0／v4.3.2 不可直接比較）。以下為 12 月 22 日抓取的最新前五（不重複模型）：

| 排名 | 模型（最佳檔位） | AA Index v5.1 | FrontierCode 2.0 (AA) 最佳成績 |
|---|---|---|---|
| 1 | Claude Opus 5.6 | 64.8（max） | 54.4%（low；xhigh 53.2%） |
| 2 | Claude Fable 5.2 | 61.6（max） | 49.1%（high） |
| 3 | GPT-6.3 Astra | 61.5（max） | 48.4%（max） |
| 4 | Claude Sonnet 5.6 | 59.1（max） | 52.4%（high） |
| 5 | Gemini 4 Neon | 59.1（xhigh） | 44.4%（xhigh） |

來源：[AA Intelligence Index v5.1 — BenchLeader](https://www.benchleader.com/benchmarks/aa_intelligence_index_v5)（110 個配置）· [FrontierCode 2.0 (AA) — BenchLeader](https://www.benchleader.com/benchmarks/aa_frontiercode_20)（213 個配置）· [Anthropic 官方發布頁](https://www.anthropic.com/claude-opus-5-6-and-sonnet-5-6)

### 未觸發異動的監控榜單（2026-12-23 核對）

- **SWE-bench Verified**：以 `curl` 直連官方 [`leaderboards.json`](https://github.com/SWE-bench/swe-bench.github.io/blob/master/data/leaderboards.json)，最新條目日期仍為 2026-02-26，前 5 名維持 `79.2 / 79.2 / 78.8 / 77.4 / 76.8`。
- **Arena Agent Index（12-21 board）**：[BenchLeader 鏡像](https://www.benchleader.com/benchmarks/lmarena_agent_index)（78 個配置）前三名不變，分別為 Claude Fable 5.2（Max）1,448.1、GPT-6.3 Astra（Max）1,395.1、Claude Opus 5.5（Max）1,387.9；第 4 Gemini 4 Neon（xhigh）1,337.0、第 5 Gemini 4 Carbon（high）1,314.3。開源權重模型 **Kimi K3.2 Flash（Max）** 以 1,244.5 首度進榜第 14。
- **Code Arena WebDev（12-21 board）**：[BenchLeader 鏡像](https://www.benchleader.com/benchmarks/lmarena_webdev)（174 個配置）前三名維持 GPT-6.3 Astra（Max）1,940、Claude Opus 5.5（Max）1,820、Claude Fable 5.2（xHigh）1,817；Kimi K3.2 Flash（Max）以 1,776 新進第 5。
- **Terminal-Bench 4.1**：[BenchLeader 鏡像](https://www.benchleader.com/benchmarks/terminal_bench)（74 個配置）前五為 Copilot Fusion（max）71.2%、GPT-6.3 Astra（max）68.2%、Claude Opus 5.5（max）65.8%、Claude Fable 5.2（max）65.8%、Gemini 4 Carbon（high）64.5%。Opus 5.6 在 Anthropic 發布表自報 **73.0%**，但尚未出現在 tbench.ai 的獨立驗證榜。
- **MorphLLM Leaderboard**：已停用（維持 `null`）。

## 分析：這次洗牌代表什麼

### 技術面

三個榜單同時呈現兩股技術路線：**單體模型效率跳升**與**雙模型審查（critic）架構定型**。

先看單體模型：CursorBench 4.1 上 GPT-6.3 Astra（Max）只用 **57,249 tokens**、86 步就拿到 67.7%；相比之下，Gemini 4 Neon（Extra High）用 136,273 tokens（2.4 倍）拿 65.4%，Claude Opus 5.6（Max）用了 **281,635 tokens**（4.9 倍）拿 63.9%。這代表每任務成本不再只取決於每百萬 token 單價——Opus 5.6 維持與 5.5 相同的 $4／$20 單價，但 Max 檔位在 CursorBench 吃掉大量思考與工具呼叫 token，實際花費（$15.62）比單價高兩倍的 GPT-6.3 Astra（$11.36）還貴；反過來在 AA Intelligence Index v5.1 與 FrontierCode 2.0 上，Opus 5.6 在 low／medium 檔位大幅省 token，因此 Opus 5.6（low）在 AA 綜合指數以 **$1.42／任務**拿到 **58.7 分**，贏過 Opus 5.5（max）的 **$12.22／任務**（55 分）。

再看多模型路由：Perplexity CLI 的分數跳躍很乾脆——它沒有改動模型權重，預設讓 Gemini 4 Carbon（high）主跑，只加一個 Claude Opus 5.5（max）當「唯讀審查者」檢查程式碼。審查者佔了總成本 $10.92 的四分之一（$2.79），整體只比 Carbon 單跑（$9.75）貴 12%，卻把 FrontierCode-AA 2.0 從 38% 拉到 **46%**（+8 個百分點），Terminal-Bench 4.1 與 SWE-Atlas-QnA-AA 各加 3 個百分點，總分直接反超兩顆模型各自單跑的成績。這和 12 月初 GitHub Copilot Fusion（動態在 Single／Cascade／Critique 間切換）是同一套工程思路，但 Perplexity 選了固定且可解釋的雙模型審查，犧牲了 Fusion 那種 $4.13 的極致低價。

### 方法論面

:warning: **區分「廠商自報」「單一獨立測評」與「社群榜單」，以及注意 Opus 5.6 的退步項與安全分類器干擾。**

1. **獨立測評 vs 廠商自報**：Opus 5.6 在 Terminal-Bench 4.1 的 **73.0%** 來自 Anthropic 發布表與 System Card；而 [PulpBrief 整理的交叉對照](https://pulpbrief.com/brief/claude-opus-5-6-sonnet-5-6?s=33822d14)指出，在 Terminal-Bench-Science 上 Anthropic 自報 Opus 5.6 領先 GPT-6.3 Astra（79.3% 對 78.9%），AA 獨立實測卻是 Opus 5.6 **落後**（78% 對 83%）。不到 1 個百分點的自報差距不該當成選型依據。另外，FrontierCode 2.0（AA）與 Cognition 官方跑的 FrontierCode 2.0 Main（Opus 5.6 Xhigh 自報 57.6%）跑法與分數分布不同，甚至在 AA 榜上出現 **Opus 5.6 low（54.4%）高於 max（50.9%）** 的反轉，反映任務變異度仍不小。
2. **隱藏在 System Card 裡的退步項**：根據 Anthropic 276 頁 System Card（經 PulpBrief 整理，§8.14–8.15），Opus 5.6 與 Sonnet 5.6 在至少三項非純程式的辦公室／臨床基準上**低於 5.5**：GDPval-AA v2.1（文件、簡報與試算表）Opus 由 1,866 掉到 1,766 Elo（−100），Sonnet 由 1,838 掉到 1,801；AA-Briefcase v1.1（長專案）Opus 1,789 → 1,758、Sonnet 1,804 → 1,733；PhysicianBench 通過率 Opus 68.8% → 57.8%、Sonnet 63.5% → 53.9%。Anthropic 將臨床退步部分歸因於「過度謹慎」——模型更常建議或延後處方而非直接執行。
3. **安全降級（fallback）會扭曲工程與評估體驗**：Anthropic 在發布頁稱不到 0.5% 的一般對話會觸發分類器，但據 [dev.to 引述 System Card 第 224 頁](https://dev.to/axrisi/claude-opus-56-safeguards-tokenizer-blocks-api-fallbacks-mitnc-16fe)，在 Terminal-Bench 4.1 這類前沿工程任務上，**15.2% 的 Opus 5.6 請求觸發降級**（影響 13.5% 的 trial），Sonnet 5.6 甚至有 10 個 trial（1.5%）直接被中止判失敗。更關鍵的是，Claude API 檔案明寫：當啟用 fallback 時，被降級的舊模型**讀不到新模型的 thinking blocks，API 會靜默丟棄且不報錯**。對長流程 coding agent 來說，這代表任務中途可能無聲失去先前的推理脈絡。
4. **Harness 差異**：CursorBench 固定用 Cursor 自己的 agent harness，而 AA Coding Agent Index 把單模型、雙模型審查（Perplexity CLI）與動態路由器（Copilot Fusion）放在同一張表比較，三者回答的是不同問題——前者測「放進 Cursor 哪顆模型好用」，後者測「開箱即用的整套工具哪個強」。

### 產業面

對 Agent 開發者與選型團隊而言，今天的三組數字給了很務實的分工建議：

- **要極致程式任務分數與低 token 消耗**：GPT-6.3 Astra 在 CursorBench 4.1 與 Arena WebDev 仍是雙冠，且 token 用量明顯最克制；若預設用 Extra High（64.4%／$6.49）比 Max（67.7%／$11.36）更適合日常開發。
- **想導入 Opus 5.6**：別預設全開 Max，先從 **low／medium** 檔位開始測自己的任務（AA 實測 low 檔位就已勝過 Opus 5.5 max）；另外要評估「永遠開啟思考模式」、自助方案 30 天資料保留、以及數學／密碼學／生物／LLM 預訓練等關鍵字誤擋降級的風險。辦公室文件與長報告類工作流則建議先做 A/B，不要直接升級取代 5.5。
- **如果打算自建多模型審查架構**：Perplexity CLI 證明了「中階快模型實作 + 頂級模型唯讀審查」只多花 12% 成本就能拉高 8 個百分點的 FrontierCode 表現，這是不依賴廠商路由器也能立刻複製的工程模式。

## 今日收穫

過去看到新模型發布，很容易直接拿「Max 檔位最高分」與「每百萬 token 單價」心算誰划算。但今天的 CursorBench 4.1 與 AA 實測把這個直覺推翻了兩次：第一，同單價的 Opus 5.6 在不同 harness 與檔位下，實際花費可以從 $1.42 跳到 $15.62，**真正決定帳單的是 token 效率與思考檔位，不是價目表**；第二，用 25% 的預算掛一個獨立模型的唯讀審查者，已經能穩定打贏任何單一模型各自單跑——多模型協作不再只是概念，而是已經出現在榜單並列的基準線。

## 參考資料

- [CursorBench 4.1 官方排行榜 — Cursor](https://cursor.com/cursorbench)
- [CursorBench 鏡像（Epoch AI 資料）— BenchLeader](https://www.benchleader.com/benchmarks/cursorbench)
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
- [SWE-bench 官方 leaderboards.json — GitHub](https://github.com/SWE-bench/swe-bench.github.io/blob/master/data/leaderboards.json)
- [Benchmark 異動｜Copilot Fusion 登上 Coding Agent Index 第一（2026-12-08）](/posts/daily/2026-12-08-benchmark-copilot-fusion-aa-index)
- [Benchmark 異動｜Agent Arena Index：GPT-6.3 Astra 空降第二（2026-12-14）](/posts/daily/2026-12-14-benchmark-agent-arena-gpt-6-3-astra)

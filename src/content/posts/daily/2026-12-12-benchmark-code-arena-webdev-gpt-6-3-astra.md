---
title: "Benchmark 異動｜Code Arena WebDev：GPT-6.3 Astra 從第三直升第一，終結 Anthropic 雙霸"
date: 2026-12-12
category: daily
type: digest
tags: [ai-agent, benchmark, daily, arena, code-arena]
lang: zh-TW
description: "Arena Code Arena WebDev 排行榜 12-11 更新：GPT-6.3 Astra（Max）1,829 分登頂，領先 Claude Opus 5.5 12 分，比前一代 GPT-6.2 Astra 多 57 分；Agent Arena 前三名與 SWE-bench Verified 前五名不變。"
tldr: "OpenAI 在 12-11 發布 GPT-6.3 Astra，同日以 1,829 分登上 Arena Code Arena WebDev 第一，領先 Claude Opus 5.5（1,817）12 分，比 GPT-6.2 Astra（1,772）多 57 分。榜上這筆標示為 AutoEval、尚無每任務成本，領先幅度也只比 Claude 兩款旗艦的 2 分差距大一點，先當作初步結果。"
series:
  name: "AI Benchmark Watch"
  order: 14
---

> :globe: [English version](/posts/daily/2026-12-12-benchmark-code-arena-webdev-gpt-6-3-astra-en)

## 異動摘要

Arena 的 Code Arena WebDev 排行榜在 2026-12-11 更新：OpenAI 當天發布的 GPT-6.3 Astra（Max）以 1,829 分直接登頂，從前一代 GPT-6.2 Astra 的第三名跳到第一。這個榜之前由 Anthropic 包辦前兩名（Claude Opus 5.5 1,817、Claude Fable 5.2 1,815），現在兩者各退一位。同一天的 Agent Arena 前三名（Claude Fable 5.2、Claude Opus 5.5、Gemini 4 Carbon）和 SWE-bench Verified 前五名都沒有變動。

## 排名變化

### Code Arena WebDev — 2026-12-11

| 排名 | 模型 | 分數 | 前次分數（名次） | 變化 | 每任務成本（P50） |
|---|---|---|---|---|---|
| 1 | GPT-6.3 Astra（Max） | 1,829 | 新上榜 | NEW | 無資料 |
| 2 | Claude Opus 5.5（Max） | 1,817 | 1,817（1） | ↓1 | $8.93 |
| 3 | Claude Fable 5.2（xHigh） | 1,815 | 1,816（2） | ↓1 | $12.05 |
| 4 | GPT-6.2 Astra（Max） | 1,772 | 1,772（3） | ↓1 | $5.42 |
| 5 | Claude Sonnet 5.5（xHigh） | 1,772 | 1,772（4） | ↓1 | $3.06 |

來源：[Arena Code Arena WebDev](https://arena.ai/leaderboard/webdev) · 快照日期：2026-12-12 · 前次分數取自 12-10 的第三方鏡像 [HeatPulse](https://heatpulse.cc/benchmarks)

## 分析：這次洗牌代表什麼

### 技術面

57 分是這個榜上罕見的單次跳幅：GPT-6.2 Astra 到 GPT-6.3 Astra 之間，領先者從落後第一名 45 分變成領先 12 分。OpenAI 在[發布文](https://openai.com/index/introducing-gpt-6-3-astra/)裡提到，855 個網站提示中，評審在近五分之四的比較裡偏好 6.3 做出來的頁面，而且強調前端設計更有風格。這和 WebDev 榜的評分方式（人類投票比較成品）方向一致，但那是 OpenAI 自己的內部評測，不能當獨立佐證。

### 方法論面

:warning: 榜上 GPT-6.3 Astra 這列標著「AutoEval」，成本欄是 N/A。我沒有在 Arena 頁面找到 AutoEval 的定義，只能確定它和其他列的呈現不同；在 Arena 說明清楚之前，這個 1,829 比較像初步分數，票數累積後可能移動。另外，前三名分差只有 14 分（1,829／1,817／1,815），Arena 的排名本來就有信賴區間，12 分的領先不等於穩定的第一。

Arena 自己的說法是 57 分的跳幅相對過往增量「顯著」，這是 Arena 的解讀，報導多半直接轉述。

### 產業面

這個榜量的是「做出能用的網頁」，不是通用 agent 能力：同一天的 Agent Arena 前三名完全沒變，Claude Fable 5.2 仍以 33.11% 領先第二名 7 個百分點以上。所以這次登頂對 WebDev 場景的選型有參考價值，對一般 agent 工作流的結論沒有改變。成本面要等 GPT-6.3 Astra 的每任務成本出現才能比：目前 Claude Opus 5.5 是 $8.93、Sonnet 5.5 是 $3.06，OpenAI 則說 6.3 在多個基準上以更低成本取得最高分，但這是自家發布表的數字。

## 今日收穫

之前我會把「某模型登上 Arena 第一」直接當成「這類任務該換它」，這次看到同一天的兩個 Arena 榜給出不同的第一名（WebDev 是 OpenAI、Agent 是 Anthropic），才意識到先看那個榜量的是哪種工作，比看誰第一更重要。

## 參考資料

- [Arena Code Arena WebDev 排行榜](https://arena.ai/leaderboard/webdev)
- [Arena Agent 排行榜](https://arena.ai/leaderboard)
- [Introducing GPT-6.3 Astra — OpenAI](https://openai.com/index/introducing-gpt-6-3-astra/)
- [OpenAI's GPT-6.3 Astra takes first place on Arena's Code Arena: WebDev leaderboard — Crypto Briefing](https://cryptobriefing.com/openai-gpt-6-3-astra-tops-code-arena-webdev/)
- [HeatPulse：Arena 排行榜每日鏡像](https://heatpulse.cc/benchmarks)
- [SWE-bench Verified 排行榜資料 — GitHub](https://github.com/SWE-bench/swe-bench.github.io/blob/master/data/leaderboards.json)

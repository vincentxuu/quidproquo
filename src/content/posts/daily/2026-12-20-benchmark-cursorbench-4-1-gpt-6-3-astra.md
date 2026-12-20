---
title: "Benchmark 異動｜CursorBench 4.1：GPT-6.3 Astra 拿下官方榜第一，Neon 退居第二"
date: 2026-12-20
category: daily
type: digest
tags: [ai-agent, benchmark, daily, cursorbench, gpt-6-3-astra]
lang: zh-TW
description: "CursorBench 4.1 官方榜（Cursor 發布 11-18，BenchLM 12-18 確認）GPT-6.3 Astra Max 以 67.7% 登頂，取代 Gemini 4 Neon（65.4%）成為第一；舊冠軍 Gemini 4 Carbon 退出前五；這是 4.1 轉正式以來第 1 名易主"
tldr: "CursorBench 4.1 官方榜：GPT-6.3 Astra Max 67.7% 第一，Gemini 4 Neon 65.4% 第二，GPT-6.2 Astra Max 65.2% 第三；舊第一 Neon 被擠下來，分數差距 2.3 個百分點；SWE-bench Verified 與 Arena Agent Index 均無異動"
series:
  name: "AI Benchmark Watch"
  order: 16
---

> :globe: [English version](/posts/daily/2026-12-20-benchmark-cursorbench-4-1-gpt-6-3-astra-en)

## 異動摘要

CursorBench 4.1 的官方追蹤榜今天發生第 1 名易主：OpenAI GPT-6.3 Astra Max 以 67.7% 拿下第一，取代此前的榜首 Gemini 4 Neon（65.4%，降至第二），GPT-6.2 Astra Max 以 65.2% 新進第三。舊冠軍 Gemini 4 Carbon（61.5%）從第二名退到第九名，掉出前五。這是 CursorBench 4.1 於 11-18 轉正為官方 current 版本以來，第 1 名第一次易主，也是首次有 OpenAI 模型登上這個 Cursor 自家 benchmark 的榜首。SWE-bench Verified 與 Arena Agent Index 兩個常態追蹤榜單與前次快照相同，無異動。

## 排名變化

### CursorBench 4.1（Cursor 官方榜，BenchLM 獨立收錄）— 2026-12-20

| 排名 | 模型/Agent | 分數 | 前次分數（2026-11-22 快照） | 變化 |
|---|---|---|---|---|
| 1 | GPT-6.3 Astra Max | 67.7% | 不適用（未上榜） | NEW｜登頂 |
| 2 | Gemini 4 Neon（Extra High） | 65.4% | 65.4%（1） | ↓1 |
| 3 | GPT-6.2 Astra Max | 65.2% | 不適用（未上榜） | NEW |
| 4 | GPT-6.3 Astra Extra High | 64.4% | 不適用（未上榜） | NEW |
| 5 | Gemini 4 Neon（High） | 63.7% | 不適用（未上榜） | NEW |

來源：[CursorBench — Cursor 官方頁面](https://cursor.com/en-US/cursorbench) · [CursorBench — BenchLM 官方追蹤榜](https://benchlm.ai/benchmarks/cursorbench) · 快照日期：2026-12-20 · CursorBench 4.1 於 2026-11-18 發布；分數為 Cursor 官方頁面與 BenchLM 收錄的最高已公布效力層級；CursorBench 是 Cursor 第一自家的 benchmark，非獨立第三方測試，請參閱「方法論面」

其餘三個常態追蹤榜單無異動：SWE-bench Verified 前 5 名與快照逐位元相同（79.2％／79.2％／78.8％／77.4％／76.8％）；Arena Agent Index 前 3 名與快照相同（Fable 5.2 1431／GPT-6.3 Astra 1385／Opus 5.5 1361）；Artificial Analysis Coding Agent Index 維持 Copilot Fusion（max）第一（60.1），與前次快照同一順位。

## 分析：這次洗牌代表什麼

### 技術面

GPT-6.3 Astra 登頂的直接推手是 CursorBench 4.1 的任務集升級：11-18 版本修改了「指令遵循」題目並拉長了 agent 執行時間上限，使長脈衝、多輪工具呼叫的模型佔上風。GPT-6.3 Astra Max 67.7% 比舊 #1 Neon 的 65.4% 高出 2.3 個百分點，且 GPT-6.2 Astra Max（65.2%）與 GPT-6.3 Astra Extra High（64.4%）也都擠進前五，顯示 OpenAI 的 Astra 系列在「模糊、多檔案、真實 Cursor session」這類長脈衝 agent 任務上有系統性優勢。與此同時，Neon 在 4.1 版上的四個效力層級呈邊際遞減（Low 45.5%／$1.26、Medium 57.7%／$3.07、High 63.7%／$6.54、Extra High 65.4%／$10.67），最後一級多花 63% 成本只多拿 1.7 個百分點——成本效益邊界已明顯收斂。

### 方法論面

這次異動要附兩個標注。第一，CursorBench 是 Cursor 自己開發、自己運行的第一方 benchmark，分數來自 Cursor 官方頁面與 BenchLM 的獨立收錄，並非完全獨立第三方測試；與 SWE-bench Verified 的人工驗證 ground truth 不同，這裡的「官方」指的是基準擁有者自己收錄。第二，4.0 與 4.1 任務集不同，BenchLM 也特別註明「分數不可比較，只看名次移動方向」，所以「Neon 65.4% 不變卻從第 1 降到第 2」不是模型退步，而是換了一套題目後的新基準點。讀者不應將 67.7% 與 4.0 版的 60.x% 直接對比。

### 產業面

這次洗牌最重要的訊號是「第一名易主發生在 Cursor 自家 benchmark 上」：CursorBench 最貼近 Cursor 實際使用情境，OpenAI 模型登頂意味著在 Cursor 使用者最關心的「真實多檔案編輯」場景，Astra 系列已超越 Google Neon。對正在做 coding agent 選型的團隊，具體啟示是「看哪個榜、看誰收錄」：同一模型在不同 benchmark 上名次差距可達好幾位（Neon 在 Arena／AA 榜上長期緊貼第二、第三，在 CursorBench 4.1 才從缺席空降第一再被擠下來），選模型時應優先參考最貼近自家開發流程的 benchmark，而非單一綜合排名。

## 今日收穫

benchmark 第一名易主時，優先確認「誰收錄、什麼任務集」再下結論：這次 67.7% 對 65.4% 的 2.3 點差，本質上是 4.1 新題集下的重新定錨，而非單一模型能力的斷层跳躍；分數本身比「誰被誰認證」更容易被誤讀。

## 參考資料

- [CursorBench — Cursor 官方頁面](https://cursor.com/en-US/cursorbench)
- [CursorBench — BenchLM 官方追蹤榜](https://benchlm.ai/benchmarks/cursorbench)
- [CursorBench Leaderboard & Scores — BenchLM (December 2026)](https://benchlm.ai/benchmarks/cursorbench)
- [CursorBench 4.1 task set released — Cursor blog (November 18, 2026)](https://cursor.com/blog/cursorbench)
- [AI Coding Benchmark Leaderboards Compared (December 2026)](https://www.javascripthacker.com/blog/combined-ai-coding-leaderboard-cursorbench-deepswe)
- [SWE-bench leaderboards data — GitHub](https://github.com/SWE-bench/swe-bench.github.io/blob/master/data/leaderboards.json)
- [Arena Leaderboard Dataset — Hugging Face](https://huggingface.co/datasets/lmarena-ai/leaderboard-dataset)
- [AI Coding Agent Benchmarks & Leaderboard — Artificial Analysis](https://artificialanalysis.ai/agents/coding-agents)
- [Benchmark 異動｜CursorBench 轉正 4.1：Gemini 4 Neon 拿下官方榜認證第一，Carbon 退居第二](/posts/daily/2026-11-22-benchmark-cursorbench-4-1-neon)

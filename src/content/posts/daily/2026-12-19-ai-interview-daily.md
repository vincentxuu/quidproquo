---
title: "AI Engineer 面試日練 — 2026-12-19：Paper Reading"
date: 2026-12-19
category: daily
type: digest
tags: [ai-engineer-interview, daily, paper-reading]
lang: zh-TW
description: "星期六主題 Paper Reading：讀 What Do Additional Agents Buy?，練習回答「這個流程該不該拆成多 Agent」，以及怎麼在面試中講一篇對照實驗論文。"
tldr: "這篇論文把單一 Agent 和多 Agent 放在同樣的算力預算下比，在 Sonnet 5 與 Gemini 3.8 Flash 上，調好的單一 Agent 追平或勝過每個多 Agent，成本最多低三倍；多 Agent 只在較舊的模型上才贏。面試時要講清楚比較的公平條件，並點出結論只限於所測的模型與基準。"
series:
  name: "AI Engineer 面試日練"
  order: 122
---

> :globe: [English version](/posts/daily/2026-12-19-ai-interview-daily-en)

## 今日主題

星期六是論文日。面試官常問「最近讀過什麼有意思的論文？」，重點不是背數字，而是 30 秒內講出：問題、核心想法、跟既有做法差在哪、限制。今天讀的是 [What Do Additional Agents Buy? A Controlled Comparison of Single- & Multi-Agent Systems](https://arxiv.org/abs/2612.28759)（2026 年 12 月 17 日上傳，preprint），它直接回答 Agent 面試最常見的架構題：這個流程值不值得拆成多個 Agent。

## 核心概念速記

### 多 Agent 的三個常見賣點

多 Agent 通常被認為有三種好處：專門化的工作流、各自獨立的 context window、以及更多的測試時算力（test-time compute）。論文的出發點是：這些好處，一個調好的單一 Agent 能不能也拿到？面試時先把賣點拆開講，比直接說「多 Agent 比較好」或「比較差」更有說服力。

### 公平比較：同樣的算力預算

過去的比較常讓多 Agent 同時多花算力，或拿沒調過的單 Agent 當對手，所以贏的原因說不清楚。這篇讓優化器分別為兩種架構搜尋設計，並讓單 Agent 在同樣的測試時算力下跑同一份工作流。這是評論任何對照實驗的第一個問題：兩邊的預算一樣嗎？

### 主要結果：新模型上單 Agent 不輸

在最新的兩個模型（Sonnet 5 與 Gemini 3.8 Flash）上，單 Agent 在所有測試基準都追平或超過多 Agent，通常成本更低（最多便宜三倍），中位延遲最多低三倍。而且當優化器兩種都能建時，它兩邊都探索，但最後多半回傳單 Agent，因為單 Agent 候選分數最高。

### 例外：舊模型上多 Agent 才贏

多 Agent 只在較舊或較弱的模型（Sonnet 4.6、Qwen3-235B）上贏過最佳單 Agent。作者的解釋是：全新的 subagent context 能抵銷長軌跡上的提早停手或準確率停滯。換句話說，多 Agent 的價值是補模型的短板，模型變強後這個價值會縮水。

### 實務預設

論文的建議是：在現代模型上先優化單一 Agent，只有在對照實驗證明有幫助時才加 Agent。面試時可以把它講成一條工程原則：架構複雜度要用量測換來，不是預設送的。

## 今日練習題

### 題目

「我們的客服流程現在是『規劃、執行、審查』三個 Agent。你覺得該維持，還是合併成一個？請用一篇你讀過的論文支撐你的看法。」

**來源**：自擬（常見於 AI 團隊 onsite 的架構與 research taste 環節）　**難度**：中等　**環節**：onsite

### 拆解思路

1. **先釐清問題**：問用的是哪個模型、任務多長、現在的成本與延遲、有沒有人量過三個 Agent 各自的貢獻。
2. **建立框架**：把多 Agent 的好處拆成工作流、獨立 context、額外算力三項，逐項問「單 Agent 能不能拿到」。
3. **深入核心**：關鍵 trade-off 是拆分帶來的增益對上成本與延遲；用論文的做法設計對照：同一份工作流放進單一 context，給同樣的呼叫預算。
4. **收尾**：給出可執行的實驗與判準，並說明什麼結果會讓你維持三個 Agent。

### 範例回答（面試時可以這樣講）

> **論文結論**：最近讀到 What Do Additional Agents Buy?，作者用優化器分別調單 Agent 與多 Agent，並讓單 Agent 在同樣的算力下跑同一份工作流。在 Sonnet 5 與 Gemini 3.8 Flash 上，單 Agent 追平或勝過所有多 Agent，成本最多低三倍、延遲最多低三倍；多 Agent 只在較舊的 Sonnet 4.6 與 Qwen3-235B 上贏。
>
> **對我們流程的意思**：「規劃、執行、審查」這種流程，很可能是流程本身有用，而不是分開 context 有用。我會先把三個步驟塞進同一個 context，給同樣的呼叫預算，量一次解決率、成本和 P50 延遲。如果單 Agent 持平，就合併；如果任務很長、模型常提早停手，獨立 context 可能還有價值，就保留並用續跑機制做對照。
>
> **限制**：這是 preprint，結論只限所測的模型與基準，我們的任務和模型不一定落在同一側，所以我會先用自己的資料複測，再做決定。

### 自我核對清單

用這張表檢查你的回答有沒有漏掉關鍵點：

| 核對項目 | 有提到？ |
|---------|---------|
| 說清楚問題：多 Agent 的增益是來自工作流、獨立 context，還是額外算力 | |
| 講出公平比較的條件：同樣的測試時算力、兩邊都調過 | |
| 引用具體結果：新模型上單 Agent 追平或勝過，成本與延遲最多低三倍 | |
| 提到例外：舊模型或長軌跡提早停手時，多 Agent 才贏 | |
| 點出限制：preprint、只限所測模型與基準、尚待外部複現 | |
| 加分：提出在自家流程上做單一 context 對照的具體實驗 | |

## 延伸閱讀

- [What Do Additional Agents Buy?（arXiv 摘要頁）](https://arxiv.org/abs/2612.28759) — 確認版本、作者與完整摘要。
- [alphaxiv 討論頁](https://www.alphaxiv.org/abs/2612.28759) — 看社群對實驗設計的提問。

## 參考資料

- [What Do Additional Agents Buy? A Controlled Comparison of Single- & Multi-Agent Systems](https://arxiv.org/abs/2612.28759) — 摘要中的對照設計、模型、成本與延遲結果、舊模型例外與實務預設。
- [AI Agent Arxiv Digest — 2026-12-19](/posts/daily/2026-12-19-ai-agent-arxiv-digest) — 同一篇論文的編輯判斷與限制整理。

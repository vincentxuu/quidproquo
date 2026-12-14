---
title: "AI Engineer 面試日練 — 2026-12-15：Deep Learning & NLP"
date: 2026-12-15
category: daily
type: digest
tags: [ai-engineer-interview, daily, deep-learning]
lang: zh-TW
description: "星期二主題 Deep Learning & NLP：練習講清楚 LoRA 為什麼只訓練兩個小矩陣就能微調大模型，rank 與 alpha 怎麼選，以及它和全參數微調在「學得多」與「忘得少」之間的取捨。"
tldr: "LoRA 凍結原權重，只訓練低秩更新 BA，B 初始為零所以訓練從原模型出發，合併後推論零額外延遲。面試要能講出 alpha/r 縮放的用意，以及 LoRA 學得少、忘得少，低 rank 在 continued pretraining 上明顯輸給全參數微調。"
series:
  name: "AI Engineer 面試日練"
  order: 118
---

> :globe: [English version](/posts/daily/2026-12-15-ai-interview-daily-en)

## 今日主題

星期二固定練 Deep Learning & NLP。這幾週練過 RoPE、KV cache、MoE router 和 pre-norm，都是模型內部結構。今天換到「怎麼把現成模型調成自己要的樣子」：LoRA 微調。

微調題幾乎每個 NLP／LLM 面試都會出現，而且面試官很少停在「LoRA 是低秩分解」這一句。他們會追問：為什麼 B 要初始化成零？alpha 是做什麼的？什麼情況下不該用 LoRA？能把這幾題接起來講，就是 phone screen 到 onsite 都用得上的一段回答。

## 核心概念速記

### 低秩更新：只學 ΔW = BA

全參數微調要為每個權重存梯度和 Adam 狀態。LoRA 的做法是凍結原權重 W0，另外學一個低秩更新，前向變成 h = W0x + BAx，其中 B 是 d×r、A 是 r×k，r 遠小於 d。以 d = 4096、r = 16 為例，一個矩陣從約 1,678 萬個參數變成約 13 萬個，不到 1%。LoRA 論文報告在 GPT-3 175B 上可減少 1 萬倍可訓練參數、約 3 倍 GPU 記憶體。

### 初始化與 alpha/r 縮放

論文的做法是 A 用隨機高斯初始化、B 初始化為零，所以訓練開始時 ΔW 等於零，模型行為和原模型完全一致，不會一開始就被隨機擾動打壞。更新量再乘上 alpha/r。論文的理由是：這樣改變 r 時不必大幅重調超參數，而且用 Adam 時，調 alpha 大致等於調學習率。

### 合併權重，推論零額外延遲

部署時可以把 BA 直接加回 W0，推論結構和原模型一樣，這是它相對於 adapter 層的主要優勢（adapter 在短序列、小 batch 的線上場景，論文量到最高超過 30% 的延遲增加）。代價是合併後同一個 batch 很難混用不同任務的 LoRA；要混用就得不合併、動態選模組，吃掉一些延遲。

### 學得少，也忘得少

Databricks 與 Columbia 團隊的「LoRA Learns Less and Forgets Less」在程式與數學兩個領域比較 LoRA 和全參數微調：標準低 rank 設定下，LoRA 在目標領域明顯輸給全參數微調，尤其是 continued pretraining；但它保留原模型在領域外任務的表現較好，抗遺忘效果也比 weight decay、dropout 強。他們還發現全參數微調學到的擾動 rank 比常見 LoRA 設定高 10 到 100 倍。

### 超參數很敏感

同一篇論文的建議：target module 選全部 transformer 模組，不要只選 attention（增益主要來自 MLP）；LoRA 的最佳學習率大約比全參數微調高一個數量級，實驗中落在 5e-5 到 5e-4；高 rank 時 alpha 設 2r 比預設更穩。這些是該論文特定模型與資料集上的結果，面試時要講成「起點」，不是定律。

## 今日練習題

### 題目

你們有一個 7B 開源模型，要適配公司內部的客服語氣與工單格式，約 3 萬筆指令資料，單張 80GB GPU。你會用全參數微調還是 LoRA？如果用 LoRA，rank、alpha、target module 和學習率怎麼定？上線後怎麼確認沒有把通用能力調壞？

**來源**：自擬（依本週搜尋到的 NLP／fine-tuning 面試題整理）　**難度**：中等　**環節**：onsite

### 拆解思路

1. **先釐清問題**：目標是改風格與格式，還是注入新知識？資料量與品質如何？要同時服務幾個任務或客戶？延遲與記憶體預算多少？
2. **建立框架**：用「目標領域要學多少」對「原能力要保留多少」兩端衡量。改風格、格式屬於偏淺的適配，LoRA 通常夠；要灌大量新領域知識，低 rank LoRA 容易吃虧。
3. **深入核心**：記憶體上，全參數微調要存權重、梯度和 Adam 兩份動量，7B 模型在單卡 80GB 上很吃緊；LoRA 只需為小矩陣存優化器狀態。品質上，rank、target module 和學習率要掃，不能沿用全參數微調的學習率。
4. **收尾**：講驗證方式——除了目標任務指標，一定要留一組通用能力回歸集，並規劃 rank 往上調或退回全參數微調的觸發條件。

### 範例回答（面試時可以這樣講）

> **先判斷任務性質。** 客服語氣和工單格式是風格與格式的適配，不是要灌大量新知識，3 萬筆指令資料也不算大，所以我會先走 LoRA。另一個原因是資源：7B 全參數微調要存梯度和 Adam 動量，單卡 80GB 很緊，LoRA 只訓練小矩陣，記憶體壓力小很多，也方便之後為不同客戶各存一份小檔。
>
> **設定上我從保守起點開始掃。** target module 選全部線性層，不只 attention；rank 先試 16 和 64；alpha 先設 2r；學習率從 1e-4 左右開始，往上下各掃一個量級，因為 LoRA 對學習率比全參數微調敏感，最佳值通常也高一個量級。B 初始化為零這點我不會動，這樣訓練起點就是原模型。
>
> **驗證與退路。** 除了工單格式正確率和人工評分，我會留一組通用能力回歸集，確認沒退步。如果目標指標卡住、拉高 rank 也沒改善，就代表任務需要的更新不是低秩的，再考慮全參數微調。上線時把 LoRA 合併回權重，推論延遲和原模型一樣。

### 自我核對清單

用這張表檢查你的回答有沒有漏掉關鍵點：

| 核對項目 | 有提到？ |
|---------|---------|
| 先判斷任務是風格適配還是知識注入，決定 LoRA 或全參數 | |
| 記憶體論證：梯度與優化器狀態只留在小矩陣 | |
| B 初始為零、alpha/r 縮放的用意 | |
| target module 選全部、學習率要單獨掃 | |
| 通用能力回歸集與抗遺忘驗證 | |
| 加分項：合併後零延遲，與多任務混批的限制 | |

## 延伸閱讀

- [LoRA: Low-Rank Adaptation of Large Language Models](https://arxiv.org/abs/2106.09685) — 原論文，初始化、alpha/r 縮放與合併推論都在第 4 節。
- [LoRA Learns Less and Forgets Less](https://arxiv.org/abs/2405.09673) — 目前最完整的 LoRA 對全參數微調比較，附超參數建議。
- [94 Fine-Tuning Interview Questions and Answers (2026)](https://techprep.app/blog/fine-tuning-interview-questions) — 微調面試題清單，可拿來自測。

## 參考資料

- [LoRA: Low-Rank Adaptation of Large Language Models（arXiv 2106.09685）](https://arxiv.org/abs/2106.09685) — 低秩更新、B 初始為零、alpha/r 縮放、合併後無額外延遲、1 萬倍參數與 3 倍記憶體的數字。
- [LoRA Learns Less and Forgets Less（arXiv 2405.09673）](https://arxiv.org/abs/2405.09673) — 學得少忘得少、rank 10 到 100 倍差距、target module 與學習率建議。
- [NLP Interview Questions and Answers (2026) — OctoHires](https://octohires.com/blog/nlp-interview-questions) — 「微調小模型還是用 LLM API」的情境題框架。
- [94 Fine-Tuning Interview Questions and Answers (2026) — TechPrep](https://techprep.app/blog/fine-tuning-interview-questions) — 本週搜尋到的微調面試題主題（僅搜尋摘要，未讀全文）。

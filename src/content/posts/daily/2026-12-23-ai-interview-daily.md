---
title: "AI Engineer 面試日練 — 2026-12-23：ML System Design"
date: 2026-12-23
category: daily
type: digest
tags: [ai-engineer-interview, daily, system-design]
lang: zh-TW
description: "星期三主題 ML System Design：這週聚焦新模型怎麼安全上線，練習講清楚 shadow、A/B 測試、canary 與回滾各自解決什麼問題，以及延遲預算怎麼拆。"
tldr: "新模型上線要分階段驗證：shadow 驗證預測有沒有壞、A/B 測試驗證有沒有商業價值、canary 逐步放量並隨時能回滾。面試時再補上延遲預算怎麼逐段拆，就能把「部署」講成完整的服務架構。"
series:
  name: "AI Engineer 面試日練"
  order: 126
---

> :globe: [English version](/posts/daily/2026-12-23-ai-interview-daily-en)

## 今日主題

星期三固定練 ML System Design。前幾週練過 feature store 與監控，今天往部署那一側走：模型訓練完、離線指標也過了，怎麼讓它安全地碰到真實流量。

多數資料指出，ML system design 回合要求你把服務與部署當成一段獨立的設計，不能只丟一句「放在 API 後面」。能把 shadow、A/B 測試、canary、回滾與延遲預算串成一條線，在 45 分鐘的回合裡就能把「Serving 與部署」這一塊講穩。

## 核心概念速記

### Shadow deployment：先看預測，不影響使用者

shadow 是讓新模型和舊模型同時收到線上請求，但只有舊模型的結果會回給使用者，新模型的預測只記錄下來比對。好處是零風險，可以在真實輸入分布上檢查預測分布、延遲和錯誤率。代價是服務成本接近翻倍，而且拿不到使用者對新預測的真實反應，所以它驗證的是「有沒有壞」，不是「有沒有比較好」。

### A/B 測試：驗證有沒有商業價值

A/B 測試把流量分成對照組與實驗組，對照組繼續看舊模型，實驗組看新模型，再比較 CTR、停留時間這類商業指標，並且要有統計顯著性才算數。面試時要記得補兩件事：同一個使用者不能在實驗期間來回看到兩個版本，以及除了主要指標，還要設 guardrail 指標，避免只拉高點擊卻傷害多樣性之類的副作用。

### Canary 與回滾：逐步放量，隨時退得回去

canary 是先把新模型放給一小部分流量（常見說法是 1% 到 5%），觀察沒有退化再逐步放大，例如 24 小時內從 5% 爬到 100%。它和 A/B 測試的目的不同：A/B 回答「值不值得上」，canary 回答「放大之後系統撐不撐得住」。回滾要在設計時就備好：保留前一版模型與版本標記，退化時只改路由就能退回，不需要重新訓練。

### 延遲預算：每一段都要有數字

面試官很在意你能不能把整體延遲拆成幾段。常見拆法是：請求進 API gateway、到模型服務、從線上 feature store 取特徵（約 10 毫秒內）、推論（約 50 毫秒內），總共抓在 100 毫秒上下並留餘裕給其他元件。這個拆法也直接影響選型：如果預算很緊，簡單、快的模型加上好特徵，往往比大模型更站得住腳。

## 今日練習題

### 題目

你的團隊訓練好新版推薦排序模型，離線 AUC 比線上版本高 1.5%。請設計它上線的流程：怎麼驗證、怎麼放量、出問題怎麼退，並說明整條服務路徑的延遲預算怎麼分配。

**來源**：自擬，題型參考 DataInterview 的 ML system design 框架與 Deep-ML 的「Compare shadow deployment, canary, A/B rollout, and rollback」　**難度**：中等　**環節**：system design

### 拆解思路

1. **先釐清問題**：線上延遲預算多少？流量規模（QPS）？主要商業指標與 guardrail 指標是什麼？上一版模型能不能立刻切回？
2. **建立框架**：把上線拆成三道關卡：shadow（沒壞）、A/B 測試（有價值）、canary（撐得住），每道關卡有明確的通過條件。
3. **深入核心**：每道關卡的 trade-off：shadow 的成本與看不到使用者反應、A/B 的樣本量與實驗時長、canary 的放量節奏與自動回滾條件。
4. **收尾**：強調回滾是設計的一部分，並說明出事後要能回頭追查到底是資料、模型還是服務出了問題。

### 範例回答（面試時可以這樣講）

> **先定範圍**：我先確認延遲預算，假設整條路徑要在 100 毫秒內。我會拆成：feature store 取特徵約 10 毫秒、模型推論約 50 毫秒，其餘留給 gateway 與排序後處理。新模型如果推論時間超出這個預算，離線 AUC 再高也不能直接上線。
>
> **再講三道關卡**：第一關是 shadow，新舊模型同時吃線上請求，只有舊模型回傳結果。我比對預測分布、p99 延遲和錯誤率，通過條件是沒有異常的分布位移、延遲在預算內。它的成本是服務資源接近兩倍，所以只跑幾天，而且看不到使用者反應。第二關是 A/B 測試，對照組看舊模型、實驗組看新模型，同一個使用者固定在同一組，主要指標看 CTR 與停留時間，同時設內容多樣性當 guardrail，要統計顯著才往下走。第三關是 canary，從 5% 流量開始，在 24 小時內逐步放到 100%，每一階段監控延遲、錯誤率與業務指標。
>
> **最後講回滾**：我會保留前一版模型與版本標記，路由層用設定檔切換，任一關卡指標退化就自動退回，不需要重新訓練。回滾之後再用 shadow 時記錄的預測與特徵回頭追查是資料、模型還是服務的問題。

### 自我核對清單

用這張表檢查你的回答有沒有漏掉關鍵點：

| 核對項目 | 有提到？ |
|---------|---------|
| shadow 的用途與代價（零風險但成本高、看不到使用者反應） | |
| A/B 測試的對照設計、統計顯著性與 guardrail 指標 | |
| canary 的放量節奏與自動回滾條件 | |
| 延遲預算逐段拆分，並與模型選型連動 | |
| 模型版本標記與可立即切回的路由 | |
| 加分：區分 A/B 與 canary 的目的，並說明上線後的監控與重訓觸發條件 | |

## 延伸閱讀

- [The ML System Design Interview Framework（DataInterview）](https://www.datainterview.com/courses/machine-learning-system-design/playbook-framework) — 完整回合的時間分配，以及 Serving 階段該提的部署與回滾重點。
- [ML System Design (General) Interview Prep（Deep-ML）](https://www.deep-ml.com/interview-prep/ml-system-design-general) — 題庫包含「比較 shadow、canary、A/B rollout 與回滾」和「拆解 100 毫秒內的服務延遲」。
- [ML Model Serving Architecture（PracHub）](https://prachub.com/concepts/ml-model-serving-architecture) — 說明這類面試在考你能否把模型變成可靠、低延遲的產品能力。

## 參考資料

- [The ML System Design Interview Framework](https://www.datainterview.com/courses/machine-learning-system-design/playbook-framework) — shadow 與 canary 的說明、A/B 測試後 5% 到 100% 的 24 小時放量範例、延遲預算拆分與回滾觸發條件。
- [ML System Design (General) Interview Prep: Questions, Process & Study Plan](https://www.deep-ml.com/interview-prep/ml-system-design-general) — 部署模式比較題與延遲預算拆解題。
- [ML Model Serving Architecture — Tech Interview Concept](https://prachub.com/concepts/ml-model-serving-architecture) — 服務架構題的考察重點。
- [Machine Learning System Design Interview Guides（CalibreOS）](https://www.calibreos.com/learn/mlsd) — 模型評估與監控中的 shadow mode、champion-challenger、canary 與回滾。

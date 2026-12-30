---
title: "AI Engineer 面試日練 — 2026-12-16：ML System Design"
date: 2026-12-16
category: daily
type: digest
tags: [ai-engineer-interview, daily, system-design]
lang: zh-TW
description: "星期三主題 ML System Design：用一題設計 feature store 的題目，練習講清楚 point-in-time join、離線與線上兩條讀取路徑，以及 training-serving skew 和 drift 要怎麼監控。"
tldr: "feature store 的核心是同一份特徵定義同時供應訓練與線上推論，訓練時用 point-in-time join 避免拿到未來資料。面試要能分清 training-serving skew 和 drift，並說出沒有標籤時怎麼分層監控。"
series:
  name: "AI Engineer 面試日練"
  order: 119
---

> :globe: [English version](/posts/daily/2026-12-16-ai-interview-daily-en)

## 今日主題

星期三固定練 ML System Design。上週三練的是檢索與排序的漏斗，今天往資料那一側走：模型上線之後，訓練看到的特徵和線上看到的特徵，怎麼確保是同一件事。

ML system design 回合常常不是考你選哪個模型，而是考你有沒有想到資料管線會悄悄壞掉。能把 feature store、point-in-time join、skew 與 drift 監控接成一條線講完，在 45 分鐘的 system design 回合裡就能撐住「資料與監控」這兩塊最容易被追問的部分。

## 核心概念速記

### 為什麼需要 feature store

沒有 feature store 時，常見情況是訓練用 notebook 裡的 SQL 算「近 30 天訂單數」，線上服務又用另一種語言重寫一次。兩份實作慢慢走樣，模型在線上看到的數字和訓練時不一樣，準確率下降卻不會有任何錯誤訊息。feature store 的做法是特徵只定義一次、登錄在 registry，訓練和推論都從同一份定義取值。面試時可以順帶提它的第二個好處：不同團隊不用重複造同樣的特徵。

### Point-in-time join：不要拿到未來

假設標籤的時間是 3 月 10 日，卻把「近 30 天客服工單數」用今天的值去 join，特徵就包含了 3 月 10 日之後才發生的工單，其中一些正是後來流失的使用者所寫。模型離線漂亮、上線崩壞。point-in-time join 的規則是：對每一列標籤，取事件時間不晚於該列時間的最新特徵值，而且要在 TTL 以內，超過就視為缺值。進階一點要再提：只限制事件時間時，事後回填或修正的值仍可能漏進訓練資料，要加上建立時間的過濾。

### 離線與線上兩條讀取路徑

典型架構是一份定義、兩個儲存。批次與串流運算把特徵寫進離線儲存（欄式資料表）供訓練做歷史回溯，同時把最新值寫進線上的 key-value 儲存（例如 Redis 或 Cassandra 這類）供毫秒級查詢。新鮮度分三層：批次特徵（終身消費額）每天或每小時重算；串流特徵（過去 10 分鐘點擊數）幾秒內寫入；請求時特徵（使用者與店家的距離）在請求當下算，這一類要把同一個函式同時放進訓練管線和服務。

### Training-serving skew 與 drift 是兩件事

Google 的 Rules of Machine Learning 把 skew 歸成三個來源：訓練與服務對資料的處理方式不同、訓練到服務之間資料本身變了、模型與系統之間的回饋迴圈。對策是 Rule 29：把服務時實際用到的特徵記到 log，訓練時直接用這份 log。drift 則是上線後輸入分布（covariate shift）、結果比例（label shift）或輸入與標籤的關係（concept drift）改變。講錯名詞是常見失分點：同一筆樣本在訓練與服務算出不同值，是工程錯誤，不是 drift。

### 標籤晚到時怎麼監控

貸款違約、退款這類標籤要幾週才回來，監控要按訊號到達的速度分層：資料品質檢查（空值、範圍、特徵覆蓋率）幾分鐘內就能報；輸入與預測分布的 drift 幾小時；代理指標（點擊、提早還款）幾天；真正的準確率與商業影響最後才到。Rule 10 的警告值得引用：有團隊的某張 join 表停更了六個月，只是把表刷新就讓安裝率提升 2%，這類 silent failure 不會報錯，只會慢慢變差。

## 今日練習題

### 題目

請為一個每秒兩萬個排序請求的推薦系統設計 feature store。訓練團隊抱怨離線指標很好、上線後效果很差，你怎麼確保訓練與線上用的是同一組特徵，並且在出問題時能發現？

**來源**：自擬，題型參考 Natively 的「Design a Feature Store」與 data drift 題庫　**難度**：進階　**環節**：system design

### 拆解思路

1. **先釐清問題**：特徵是批次、串流還是請求時算？線上讀取的延遲預算（例如整批 p99 約 10 毫秒）？標籤多久回來？現在的「離線好、線上差」到底是 skew、leakage 還是 drift？
2. **建立框架**：定義與 registry、運算、儲存、消費者四層；主線是「一份定義，兩條讀取路徑」。
3. **深入核心**：point-in-time join 與 TTL、回填時的 created timestamp 過濾、線上儲存的容量與 key 設計，以及 skew 與 drift 各自的偵測方法。
4. **收尾**：講清楚警報要觸發什麼動作，例如先驗證資料品質、確認影響、再決定回滾或重訓，而不是「drift 就重訓」。

```flow-diagram
{
  "title": "一份特徵定義，兩條讀取路徑",
  "lang": "zh-TW",
  "width": 600,
  "height": 470,
  "nodes": [
    {"id": "def", "label": "特徵定義\nRegistry", "x": 300, "y": 50, "w": 160, "h": 64, "tone": "accent"},
    {"id": "off", "label": "離線儲存\n欄式資料表", "x": 140, "y": 200, "w": 150, "h": 64},
    {"id": "on", "label": "線上儲存\nKey-value", "x": 460, "y": 200, "w": 150, "h": 64},
    {"id": "train", "label": "訓練\nPoint-in-time join", "x": 140, "y": 360, "w": 170, "h": 64},
    {"id": "serve", "label": "線上推論\n毫秒級查詢", "x": 460, "y": 360, "w": 150, "h": 64}
  ],
  "edges": [
    {"from": "def", "to": "off", "step": 1, "via": [[140, 50]]},
    {"from": "def", "to": "on", "step": 1, "via": [[460, 50]]},
    {"from": "off", "to": "train", "step": 2},
    {"from": "on", "to": "serve", "step": 2}
  ],
  "steps": [
    "特徵只在 registry 定義一次，批次與串流運算依這份定義，同時寫入離線與線上兩個儲存。",
    "訓練從離線儲存做 point-in-time join 取得歷史特徵；線上推論從 key-value 儲存取最新值，兩邊的特徵來自同一份定義。"
  ],
  "caption": "簡化示意：省略串流運算、請求時特徵與監控，重點是定義只有一份。"
}
```

### 範例回答（面試時可以這樣講）

> **先定範圍與診斷**：我先問「離線好、線上差」是從什麼時候開始的。如果上線第一天就差，我會優先懷疑 training-serving skew 或訓練資料洩漏；如果是慢慢變差，才是 drift。接著我會抽一批線上請求，把服務時實際用到的特徵記到 log，再拿同一筆樣本用訓練管線重算，兩邊不一致就是工程錯誤。
>
> **再講架構**：我會做一個 feature store，工程師用程式碼定義特徵並登錄到 registry，訓練與服務都只讀這份定義。批次特徵在倉儲每日或每小時算好，物化到線上 key-value 儲存；串流特徵由事件流做視窗聚合，幾秒內寫入線上並同時寫進離線；請求時特徵則把同一個函式放進訓練與服務。訓練資料用 point-in-time join，每列標籤只取事件時間不晚於它、且在 TTL 內的值，並加 created timestamp 過濾避免事後回填的值漏進來。容量上，假設一億使用者、每人 50 個數值特徵，原始資料約 40 GB，含 key 和索引約三倍、再三副本，放進一個中等的記憶體叢集沒問題；同一實體的特徵放在一起，一次 multi-get 讀回。
>
> **最後講監控**：資料品質（空值、特徵覆蓋率）幾分鐘內報警，輸入與預測分布 drift 用 PSI 或 JS divergence 並且依特徵重要度加權，代理指標看點擊，真正的標籤晚到再回頭驗證。警報觸發的動作是先查管線有沒有壞、確認對指標有影響，再決定回滾或重訓，而不是一有 drift 就重訓。

### 自我核對清單

用這張表檢查你的回答有沒有漏掉關鍵點：

| 核對項目 | 有提到？ |
|---------|---------|
| 特徵只定義一次，訓練與服務共用（避免兩份實作走樣） | |
| Point-in-time join、TTL，以及回填的 created timestamp 問題 | |
| 離線與線上兩個儲存，以及批次、串流、請求時三種新鮮度 | |
| 區分 skew（工程錯誤）與 drift（世界改變），並記錄服務時特徵 | |
| 標籤晚到時的分層監控與警報要觸發的動作 | |
| 加分：容量估算、以特徵重要度加權 drift 警報 | |

## 延伸閱讀

- [Design a Feature Store（Natively）](https://heynatively.com/system-design/feature-store) — 今天架構、point-in-time join 範例與容量估算的主要來源。
- [Data Drift Interview Questions: Model Monitoring（Natively）](https://heynatively.com/interview-questions/data-drift) — 各種 shift 的名詞對照與 KS、PSI、JS 的使用情境。
- [Rules of Machine Learning（Google）](https://developers.google.com/machine-learning/guides/rules-of-ml) — Rule 10、29、37 是 skew 與 silent failure 題的標準引用。

## 參考資料

- [Design a Feature Store](https://heynatively.com/system-design/feature-store) — registry、離線與線上儲存、point-in-time join 與 TTL、created timestamp 過濾、三種新鮮度與容量估算。
- [Data Drift Interview Questions: Model Monitoring](https://heynatively.com/interview-questions/data-drift) — covariate、label、concept drift 與 skew 的區別，標籤晚到時的分層監控與處理步驟。
- [Rules of Machine Learning](https://developers.google.com/machine-learning/guides/rules-of-ml) — skew 的三個來源、Rule 10 silent failure、Rule 29 記錄服務時特徵、Rule 37 量測 skew。
- [Machine Learning System Design Interview: Complete Guide (2026)](https://dev.to/gowthampotureddi/machine-learning-system-design-interview-complete-guide-2026-gmk) — ML system design 回合的固定框架，以及 A/B 測試與 guardrail 指標。
- [ML System Design Interview Questions (Updated 2026)](https://prachub.com/categories/ml-system-design) — 這類題目常考的 pipeline、feature store 與 drift 偵測範圍。

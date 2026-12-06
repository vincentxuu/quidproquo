---
title: "AI Engineer 面試日練 — 2026-12-04：Coding"
date: 2026-12-04
category: daily
type: digest
tags: [ai-engineer-interview, daily, coding]
lang: zh-TW
description: "星期五主題 Coding：在 NumPy 裡不寫一行 Python for 迴圈，算出一批多模態軌跡預測的 minADE 跟 minFDE，同時處理每個場景有效時間步長度不一樣的 ground truth。"
tldr: "這題真正篩的是把『對每條候選軌跡只取最接近真實未來的那一個』跟『不同場景有效時間步長度不同』兩個條件同時轉成 broadcasting、mask 跟 argmax 的能力，不是會不會呼叫 np.linalg.norm；minADE/minFDE 只在候選夠多樣時才公平，它評的是『有沒有一個模式猜對』，不是模型對未來機率分佈判斷得準不準。"
series:
  name: "AI Engineer 面試日練"
  order: 107
---

> :globe: [English version](/posts/daily/2026-12-04-ai-interview-daily-en)

## 今日主題

星期五固定練 Coding，範圍收在 ML 味最重的那一類實作題——batch inference、tokenizer、data processing、numpy。這類題目考的不是會不會呼叫某個函式庫，是知不知道函式庫底下在做什麼，以及看到「批次維度長度不一樣」這種髒資料時，能不能把直覺的迴圈寫法轉成張量運算。

今天挑的題目是感知／預測團隊常問的向量化實作題：給一批場景的多模態軌跡預測結果，算出 minADE 跟 minFDE，而且不能用 Python for 迴圈。這題同時考「NumPy broadcasting 寫得乾不乾淨」跟「知不知道這個指標在評什麼」兩層——迴圈寫得出來只是及格線，講得出 minADE/minFDE 為什麼要對 K 個候選取 min、以及這個指標跟下游 planner 真正要的東西有什麼落差，才是這題真正在篩的東西。

## 核心概念速記

### minADE／minFDE：多模態預測只罰「最接近的那一個」錯

單一軌跡的 ADE（Average Displacement Error）是預測軌跡跟真實軌跡在每個時間步的 L2 距離取平均，FDE（Final Displacement Error）只看最後一個時間步的距離。多模態模型不會只吐一條軌跡，會吐 K 條候選（想像路口前的車，直走、左轉、右轉都是合理的未來），用單一條預測去跟真實未來比對，會不公平地懲罰模型猜中其他合理可能性。於是標準做法是對 K 條候選取 min：minADE = min_k ADE_k，minFDE = min_k FDE_k——只要 K 條裡有一條夠接近真實未來，模型就不被罰其他候選猜錯。Argoverse 報 minADE₆／minFDE₆（6 個模式），nuScenes 報 minADE₅／minFDE₅（5 個模式），都是同一個邏輯。

### NumPy 向量化的核心思路：用 broadcasting 把三層迴圈變成一次張量運算

直覺寫法是三層迴圈：對每個場景、每個候選、每個時間步算距離。向量化的做法是把形狀對齊，讓 NumPy 自己把迴圈搬到底層的 C 實作裡。`pred` 形狀 `(B, K, T, 2)`，`gt` 形狀 `(B, T, 2)`——把 `gt` 在 K 這個維度上 broadcast 成 `(B, 1, T, 2)`，跟 `pred` 直接相減，自動展開成 `(B, K, T, 2)` 的位移向量，再對最後一軸取 L2 範數，一次拿到 `(B, K, T)` 的逐步距離。整段運算裡沒有一行 Python 層級的迴圈，三個維度全部交給 broadcasting 處理。

### 處理長度不同的 ground truth：乘 0 再除以有效步數，不是篩選後重新拼陣列

真實的運動預測資料裡，不是每個場景在每個未來時間步都有有效的 ground truth——agent 可能提早離開感測範圍、被遮蔽、或是軌跡在中途就被判定結束。這種情況會帶一個 `valid_mask`，形狀 `(B, T)`，標出哪些時間步可信。問題是每個場景的有效步數都不一樣，如果用 boolean indexing 把無效步「篩掉」，篩完每個場景的陣列長度不同，根本沒辦法疊成一個規則的 batch 張量，向量化就斷在這裡。正確做法是反過來：不篩選、不丟棄，把無效步的距離乘上 0，加總後除以該場景真正的有效步數（`valid_mask.sum(axis=-1)`，記得夾住除以 0 的邊界情況），這樣張量形狀全程不變，只是分母跟著每個場景浮動。FDE 的「最後一步」同理不能寫死成 index `-1`，要用反轉後的 mask 做 `argmax` 找出每個場景最後一個有效時間步的位置。

### 這個指標只是 offline 訓練指標，跟下游 planner 真正要的東西有落差

minADE/minFDE 評的是「K 條候選裡最接近真實未來的那一條有多準」，這能督促模型的候選集合要覆蓋得到真實發生的未來，但它不要求模型知道「哪一條候選比較可能發生」——一個把機率都亂分、但碰巧某條候選猜對位置的模型，minADE 一樣會很低。規劃模組（planner）要做安全攸關的決策時，需要的是校準過的每個模式機率（像 Brier-minFDE 額外把 `(1-p)²` 加進分數，懲罰機率沒校準好的模型），不是「反正有一條猜對就好」。面試被追問到這裡時，主動點出這個落差，比停在「numpy 寫對了」更接近面試官想看到的系統理解。

```flow-diagram
{
  "title": "minADE／minFDE 的向量化計算",
  "lang": "zh-TW",
  "width": 560,
  "height": 620,
  "nodes": [
    {"id": "input", "label": "輸入：pred (B,K,T,2)\ngt (B,T,2)、valid_mask (B,T)", "x": 280, "y": 60, "w": 380, "h": 70},
    {"id": "dist", "label": "broadcasting 相減 + L2 範數\n→ 逐步距離 dist (B,K,T)", "x": 280, "y": 200, "w": 380, "h": 70},
    {"id": "adefde", "label": "套用 valid_mask：\n加總除以有效步數 → ADE (B,K)\n反轉 mask 做 argmax 取最後有效步 → FDE (B,K)", "x": 280, "y": 360, "w": 420, "h": 100, "tone": "accent"},
    {"id": "min", "label": "對 K 取 min\n→ minADE、minFDE (B,)", "x": 280, "y": 530, "w": 380, "h": 70}
  ],
  "edges": [
    {"from": "input", "to": "dist", "step": 1},
    {"from": "dist", "to": "adefde", "step": 2},
    {"from": "adefde", "to": "min", "step": 3}
  ],
  "steps": [
    "先用 broadcasting 把 gt 沿著 K 這個維度展開，跟 K 條候選軌跡的每個時間步直接相減、取 L2 範數，一次得到形狀 (B,K,T) 的逐步距離，不用對 B、K、T 寫任何 for 迴圈。",
    "把這個距離乘上 valid_mask 再除以每個場景的有效步數，算出 ADE；FDE 則是把 valid_mask 反轉後用 argmax 找出每個場景最後一個有效時間步的位置，直接索引出該步的距離，兩者都是沿著 T 軸的張量運算，一樣不寫迴圈。",
    "ADE 跟 FDE 都還是 (B,K) 的形狀，最後對 K 這個維度取 min，得到每個場景的 minADE 跟 minFDE，形狀 (B,)——多模態預測只要其中一個候選夠接近真實未來，就不罰其他候選的失準。"
  ],
  "caption": "簡化示意：省略不同場景 K 值不同、多 agent 聯合預測（joint prediction）的情況，重點是「算距離、套 mask 算 ADE/FDE、對 K 取 min」三段運算全程不需要 Python 迴圈。"
}
```

## 今日練習題

### 題目

給定一批場景的多模態軌跡預測結果 `pred`，形狀 `(B, K, T, 2)`（B 個場景、每個場景 K 條候選未來軌跡、每條軌跡 T 個時間步、2 維座標），對應的 ground truth `gt`，形狀 `(B, T, 2)`，以及每個時間步是否有效的 `valid_mask`，形狀 `(B, T)`（1 代表該步的 ground truth 可信，0 代表該 agent 在這一步已經離開感測範圍或被遮蔽）。用 NumPy 算出整個 batch 的 minADE 跟 minFDE，對 B、K、T 三個維度都不准寫 Python for 迴圈。

**來源**：Waymo（自動駕駛感知／預測團隊的 onsite coding round，題型偏向 numerical/vectorised），出自公開整理的公司別面試題庫（Outcome School 維護，2026 年持續更新）　**難度**：進階　**環節**：onsite coding round

### 拆解思路

1. **先釐清問題**：面試時該問的 clarifying questions——K 是固定值還是每個場景不同（通常固定，由模型的 decoder 頭數決定）；`valid_mask` 有沒有可能整條場景都是 0（agent 一出現就消失的 edge case，除以有效步數前要處理除以 0）；FDE 的「final」指的是固定的 index `-1`，還是「這個場景最後一個 valid 的時間步」（兩種定義在不同資料集都出現過，要先問清楚，Waymo 式的設定通常是後者）；距離度量是不是就是 L2。
2. **建立框架**：把問題拆成三層張量運算——(a) 用 broadcasting 算出每個候選、每個時間步的位移距離 `(B,K,T)`；(b) 用 `valid_mask` 做「乘 0 再除以有效步數」得到每個候選的 ADE，用反轉 mask 的 `argmax` 取最後 valid 步算出 FDE，兩者都是 `(B,K)`；(c) 對 K 這個軸取 `min`，拿到 `(B,)` 的 minADE 跟 minFDE。全程只用 reshape、broadcasting、沿軸的 sum／min／argmax，不寫任何 for。
3. **深入核心**：技術上最關鍵的 trade-off 在兩處。第一，mask 必須「乘進去再除以有效步數」而不是用 boolean indexing 篩選——因為每個場景的有效步數不同，篩選後長度不一致，沒辦法疊回規則的 batch 張量，只有「乘 0、沿軸加總、除以 count」這種寫法才能保持向量化。第二，FDE 取「最後一個 valid 的時間步」而不是寫死 index `-1`，要靠對反轉後的 mask 做 `argmax`，從「第一個 1」反查回原始順序裡「最後一個 1」的位置，這一步最容易在白板上卡住。
4. **收尾**：強調這題篩的是「看到 batch 維度跟每個場景長度不一樣，還能不能把迴圈想法轉成張量運算」，不是會不會呼叫 `np.linalg.norm`；收尾時主動點出 minADE/minFDE 只是 offline 訓練指標，跟下游 planner 真正需要的「每個模式的校準機率」是兩件事，展現理解這題在感知—預測—規劃 pipeline 裡的位置，而不只是把題目寫完就停下來。

### 範例回答（面試時可以這樣講）

> 我會先把這題拆成「算距離」跟「套 mask」兩段分開講，因為卡關通常就卡在這兩段中間。**算距離那一層**：把 `gt` 從 `(B,T,2)` 用 `reshape` 或直接依賴 broadcasting 展開成 `(B,1,T,2)`，跟 `pred` 的 `(B,K,T,2)` 直接相減，NumPy 會自動把 K 這個維度複製給每個場景，再對最後一軸取 L2 範數，一次拿到 `(B,K,T)` 的逐步距離——這一步沒有任何 Python 層級的迴圈，三個維度都交給底層處理。
>
> **套 mask 那一層**是這題真正的鑑別度所在。我不會用 boolean indexing 去篩掉無效步，因為每個場景篩完的長度不一樣，根本疊不回一個張量；我會把距離乘上 `valid_mask`（broadcast 到 K 這個維度），對 T 軸加總，再除以 `valid_mask.sum(axis=-1)` 算出的每場景有效步數，算出 ADE。FDE 比較刁鑽：如果直接取 index `-1`，有些場景在最後一步根本沒有有效 ground truth，我會把 mask 沿 T 軸反轉，用 `argmax` 找出第一個 1 出現的位置，反推回原始順序裡最後一個 valid 步的 index，再用這個 index 去取距離。最後兩個 `(B,K)` 的張量都對 K 軸取 `min`，得到 `(B,)` 的 minADE 跟 minFDE。多模態取 min 是因為真實未來本身就有不確定性，只要 K 條候選裡有一條猜中，就不該罰其他候選猜錯——但我會補一句，這個指標不要求模型知道「哪條候選比較可能」，真正要上車做決策的 planner，還需要每個模式校準過的機率，這是 minADE/minFDE 本身評不到的地方。

### 自我核對清單

用這張表檢查你的回答有沒有漏掉關鍵點：

| 核對項目 | 有提到？ |
|---------|---------|
| 講清楚 minADE/minFDE 是對 K 個候選取 min，不是對單一預測算 ADE/FDE | |
| broadcasting 怎麼把 `(B,T,2)` 的 gt 展開去跟 `(B,K,T,2)` 的 pred 相減，一次得到 `(B,K,T)` 距離 | |
| mask 要用「乘 0 再除以有效步數」而不是 boolean indexing 篩選（篩選會破壞 batch 的規則形狀） | |
| FDE 的「最後一步」要用反轉 mask 的 argmax 找，不能寫死 index -1 | |
| 有提到除以有效步數前要處理「整條場景都無效」的除以 0 邊界情況 | |
| 加分項：主動點出 minADE/minFDE 是 offline 指標，跟下游 planner 需要的校準機率有落差 | |

## 延伸閱讀

- [AI Engineering Interview Questions Company Wise — GitHub](https://github.com/pallavi-shekhar/ai-engineering-interview-questions-company-wise) — 今天這題出自其中的 Waymo 區塊，同一份題庫還收了 OpenAI、Anthropic、NVIDIA、Tesla 等 35 家公司的真實面試題，練完這題可以照公司繼續挑
- [ad-metrics: TRAJECTORY_PREDICTION.md — GitHub](https://github.com/naurril/ad-metrics/blob/main/docs/TRAJECTORY_PREDICTION.md) — minADE/minFDE 的可執行實作參考，附 Argoverse（minADE₆/minFDE₆）、nuScenes（minADE₅/minFDE₅）等標準 benchmark 的模式數設定
- [Towards trustworthy multi-modal motion prediction — arXiv](https://arxiv.org/html/2210.16144v2) — 把 Miss Rate、Brier-minADE/minFDE、scene-level 指標排在一起比較，想知道 minADE/minFDE 之外還有哪些指標在評什麼，看這篇

## 參考資料

- [AI Engineering Interview Questions Company Wise — GitHub](https://github.com/pallavi-shekhar/ai-engineering-interview-questions-company-wise) — 對應今日 Coding 主題「今日練習題」的題型來源，Waymo 區塊標明這是 Software Engineer（perception, prediction, planning）等角色的 coding round，Coding and Data Structures 收錄「In NumPy, compute minADE and minFDE for multi-modal trajectory predictions with variable-length ground truth. No Python loops.」
- [Interaction Prediction — Waymo Open Dataset](https://waymo.com/open/challenges/2021/interaction-prediction) — 對應「minADE／minFDE：多模態預測只罰『最接近的那一個』錯」一節，minADE／minFDE 的官方公式與定義出自此頁
- [ad-metrics: TRAJECTORY_PREDICTION.md — GitHub](https://github.com/naurril/ad-metrics/blob/main/docs/TRAJECTORY_PREDICTION.md) — 對應「NumPy 向量化的核心思路」與「處理長度不同的 ground truth」兩節，`(K,T,2)` 的張量形狀與 Argoverse／nuScenes 的模式數設定出自此文件
- [Towards trustworthy multi-modal motion prediction — arXiv](https://arxiv.org/html/2210.16144v2) — 對應「這個指標只是 offline 訓練指標」一節，Brier-minADE/minFDE 把機率校準 `(1-p)²` 加進分數的定義出自此文

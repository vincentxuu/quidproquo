---
title: "AI Engineer 面試日練 — 2026-12-21：ML Fundamentals"
date: 2026-12-21
category: daily
type: digest
tags: [ai-engineer-interview, daily, machine-learning]
lang: zh-TW
description: "星期一主題 ML Fundamentals：從「批次大小放大 8 倍，學習率要怎麼調」出發，練習講清楚 mini-batch 梯度的變異數怎麼隨批次縮小，以及線性縮放規則和 warmup 各自解決什麼。"
tldr: "批次大小放大 B 倍，梯度估計的標準差只降到 1/√B，算力卻付 B 倍。SGD 常用線性縮放規則把學習率一起放大 B 倍，並搭配 warmup 撐過訓練初期；這條規則是針對 SGD 提出的，換成 Adam 要重新搜尋。"
series:
  name: "AI Engineer 面試日練"
  order: 124
---

> :globe: [English version](/posts/daily/2026-12-21-ai-interview-daily-en)

## 今日主題

星期一固定練 ML Fundamentals。上週一練了 L2 正則化和 AdamW，今天留在優化這一塊，但換個角度：批次大小。

Natively 12 月 12 日更新的 Gradient Descent 題庫，把「批次大小乘以 8 會怎樣」列為常見追問。PracHub 上有一道 MLE 題問得更直接：批次大小怎麼影響梯度估計的變異數。這類題目多半出現在 phone screen，測你有沒有把「平均」和「學習率」連成一條因果鏈。

## 核心概念速記

### mini-batch 梯度是逐筆梯度的平均

把 mini-batch 梯度寫成 B 筆逐筆梯度的平均，變異數就是單筆變異數除以 B，標準差則是除以 √B。前提是樣本彼此獨立。如果同一批裡有很多筆來自同一個使用者，等於樣本相關，降噪的效果會比 √B 差。

### 報酬遞減：算力線性增加，噪音只開根號下降

批次放大 4 倍，算力付 4 倍，梯度標準差只減半。這是為什麼批次不能無限放大：超過某個點之後，多花的算力幾乎換不到更準的方向。

### 線性縮放規則

Goyal 等人 2017 年的論文提出：批次乘以 k，學習率也乘以 k。他們報告在 ImageNet 上，批次到 8192 張仍沒有損失準確率，並在 256 張 GPU 上一小時訓完 ResNet-50。直覺是：批次大了，每步更準，所以可以走更大步。

### warmup 處理訓練初期

學習率放大後，一開始權重還很隨機，大步長容易發散。warmup 讓學習率從小值逐步爬升到目標值。Natively 的 loss 曲線對照表也把「loss 早期變成 NaN」的第一個處方列為降學習率並加 warmup。

### 大批次可能泛化較差

常見說法是小批次的梯度噪音有隱性正則化效果，大批次少了這層噪音，加上固定 epoch 下更新次數變少。緩解方式是上面的縮放加 warmup。「尖銳與平坦極小值」的解釋有它的限制，面試時別講得太肯定。

## 今日練習題

### 題目

你把 mini-batch 從 256 放大到 2048，訓練速度變快，但最終驗證表現下降了。你會怎麼診斷與處理？

**來源**：自擬（依 PracHub 與 Natively 的批次大小追問題型改寫）　**難度**：中等　**環節**：phone screen

### 拆解思路

1. **先釐清問題**：優化器是 SGD 還是 Adam？學習率有沒有跟著調？epoch 數是固定的嗎？訓練 loss 也變差，還是只有驗證變差？
2. **建立框架**：把問題分成「優化問題」（訓練 loss 追不上）和「泛化問題」（訓練 loss 一樣、驗證變差）兩類，處方不同。
3. **深入核心**：批次放大 8 倍但學習率沒變，等於步長相對偏小，固定 epoch 下更新次數又少了 8 倍，所以很可能只是欠訓練。
4. **收尾**：給出具體動作，並說明 Adam 不能直接照搬 SGD 的規則。

### 範例回答（面試時可以這樣講）

> **先看症狀**：我會先比較兩次訓練的訓練 loss。如果大批次的訓練 loss 也比較高，那是優化問題，不是泛化問題。
>
> **再講機制**：批次放大 8 倍，梯度噪音降低，但固定 epoch 下更新次數少 8 倍。如果學習率沒跟著調，模型等於走得又少又小步。SGD 的話，我會先套線性縮放規則，把學習率乘以 8，並加 warmup，避免初期發散。
>
> **最後講處理**：如果用的是 Adam，這條規則不是為它設計的，我會把學習率當成要重新搜尋的超參數，用一個短的學習率範圍測試找範圍。如果訓練 loss 追上了、驗證還是差，才懷疑泛化，再考慮加正則化或縮小批次。

### 自我核對清單

用這張表檢查你的回答有沒有漏掉關鍵點：

| 核對項目 | 有提到？ |
|---------|---------|
| 先分辨是優化問題還是泛化問題 | |
| 說出梯度標準差隨 √B 下降 | |
| 提到固定 epoch 下更新次數變少 | |
| 說出線性縮放規則並搭配 warmup | |
| 指出該規則針對 SGD，Adam 要重新調 | |
| 加分：樣本相關時降噪效果比 √B 差 | |

## 延伸閱讀

- [Gradient Descent Interview Questions — Natively](https://heynatively.com/interview-questions/gradient-descent) — 手算更新規則、批次大小追問、loss 曲線診斷表。
- [How does the batch size affect the variance of the gradient estimate? — PracHub](https://prachub.com/interview-questions/how-does-the-batch-size-affect-the-variance-of-the-gradient-estimate) — 今天練習題的追問來源，列出評分要點與四個後續問題。
- [Accurate, Large Minibatch SGD: Training ImageNet in 1 Hour — arXiv](https://arxiv.org/abs/1706.02677) — 線性縮放規則與 warmup 的原始論文。

## 參考資料

- [Gradient Descent Interview Questions — Natively](https://heynatively.com/interview-questions/gradient-descent) — 對應 ML Fundamentals 的批次大小、學習率、「批次乘以 8」的追問、線性縮放規則與 loss 曲線處方。
- [How does the batch size affect the variance of the gradient estimate? — PracHub](https://prachub.com/interview-questions/how-does-the-batch-size-affect-the-variance-of-the-gradient-estimate) — 對應 mini-batch 梯度估計的變異數、批次大小與學習率、樣本相關時的追問（頁面只列評分要點，變異數 1/B 的推導是依標準統計結果補述）。
- [Accurate, Large Minibatch SGD: Training ImageNet in 1 Hour — Goyal et al.](https://arxiv.org/abs/1706.02677) — 對應線性縮放規則、批次 8192、256 GPU 一小時的數字（讀的是 arXiv 摘要頁，未讀全文）。

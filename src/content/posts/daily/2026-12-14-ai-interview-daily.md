---
title: "AI Engineer 面試日練 — 2026-12-14：ML Fundamentals"
date: 2026-12-14
category: daily
type: digest
tags: [ai-engineer-interview, daily, machine-learning]
lang: zh-TW
description: "星期一主題 ML Fundamentals：從「Adam 加了 weight decay 卻沒效果」出發，練習講清楚 L2 正則化和 weight decay 在自適應優化器裡為什麼不是同一件事，以及 AdamW 修了什麼。"
tldr: "對 SGD 來說 L2 正則化和 weight decay 等價，對 Adam 不等價：L2 項會被二階動差除掉，歷史梯度大的參數幾乎不衰減。AdamW 把衰減直接作用在權重上，面試要能講出這個差異並說明換了之後要重新調衰減係數。"
series:
  name: "AI Engineer 面試日練"
  order: 117
---

> :globe: [English version](/posts/daily/2026-12-14-ai-interview-daily-en)

## 今日主題

星期一固定練 ML Fundamentals。前幾週練過 bias-variance、評估指標、資料洩漏、機率校準，上週一練了損失函數。今天接著往訓練端走：正則化跟優化器怎麼互相影響。

近期的面試題庫（例如 Natively 12 月 12 日更新的 Overfitting 與 Gradient Descent 兩頁）都把「weight decay 是不是就是 L2」當成追問，因為它能一次測出你懂不懂正則化、懂不懂 Adam，也能看你會不會把兩個概念混為一談。這類問題常出現在 phone screen 的口頭問答。

## 核心概念速記

### L1 給零，L2 只縮小

L1 的懲罰斜率不管權重多小都是常數，弱特徵會被一路推到零，所以它同時是特徵選擇。L2 的斜率隨權重變小，權重會縮小但很少剛好是零。貝氏的講法是：L2 對應高斯先驗，L1 對應拉普拉斯先驗。

### 懲罰項之前要先標準化特徵

懲罰作用在係數大小上，而係數大小取決於單位。scikit-learn 文件舉的例子是旅行時間（小時）和距離（公尺）：沒標準化的話，Ridge 會把小時的係數壓得更重，即使兩者同樣重要。

### 正則化是用一點偏差換掉更多變異

講 bias-variance 時別只說「正則化防止 overfitting」。更精確的說法是：它刻意引入一點偏差，換取更大幅度的變異下降。選強度靠 cross-validation，不是憑感覺。

### 對 SGD，L2 和 weight decay 等價；對 Adam 不等價

SGD 下兩者在調整過學習率之後是同一件事。Adam 會把梯度除以二階動差的平方根，如果 L2 項混在梯度裡，它也會被一起除掉：歷史梯度大的參數，衰減反而最弱，跟你想要的相反。

### AdamW 把衰減拆出來

AdamW 在梯度更新之外，另外直接對權重做衰減。Loshchilov 與 Hutter 的論文（2017 年 11 月首次發表）報告這能改善 Adam 的泛化，而且最佳的衰減值比較不依賴學習率。PyTorch 的 AdamW 預設 weight decay 是 1e-2。

## 今日練習題

### 題目

你在訓練一個模型時把 Adam 的 `weight_decay` 調大，驗證集表現卻幾乎沒變。可能的原因是什麼？你會怎麼處理？

**來源**：自擬（依 Natively 題庫的追問題型改寫）　**難度**：中等　**環節**：phone screen

### 拆解思路

1. **先釐清問題**：用的是 `Adam` 還是 `AdamW`？框架的 weight decay 是加進梯度（L2），還是直接作用在權重？有沒有同時用 BatchNorm、bias 這類通常不該衰減的參數？
2. **建立框架**：先確認問題是不是真的過擬合（看訓練與驗證曲線的差距），再談正則化機制；不要一上來就調超參數。
3. **深入核心**：說明 L2 項進了梯度之後會被二階動差除掉，所以衰減強度因參數而異，而且和學習率纏在一起。
4. **收尾**：給出具體動作，並承認換優化器後衰減值要重新搜尋。

### 範例回答（面試時可以這樣講）

> **先確認症狀**：我會先看訓練和驗證曲線，確定是不是真的過擬合。如果驗證損失沒有隨訓練上升，那 weight decay 沒效果可能只是因為它本來就沒在解決問題。
>
> **再講機制**：如果確定是過擬合，我會懷疑 weight decay 被當成 L2 項加進了梯度。Adam 會把梯度除以二階動差的平方根，所以歷史梯度大的參數，衰減幾乎被除光，我調大係數也只是改變了很小一部分參數的行為。
>
> **最後講處理**：我會換成 AdamW，讓衰減直接作用在權重上，然後重新搜尋衰減值，因為兩種做法的最佳值不一樣。同時我會把 bias 跟 normalization 的參數排除在衰減之外，並用 early stopping 當輔助，監控驗證指標、設 patience，最後還原驗證分數最好的 checkpoint。

### 自我核對清單

用這張表檢查你的回答有沒有漏掉關鍵點：

| 核對項目 | 有提到？ |
|---------|---------|
| 先確認是不是真的過擬合，再談正則化 | |
| 說明 L2 和 weight decay 只在 SGD 下等價 | |
| 解釋 Adam 把 L2 梯度除以二階動差的機制 | |
| 指出換 AdamW 後要重新調衰減值 | |
| 提到 bias 與 normalization 參數通常不衰減 | |
| 加分：early stopping 要看驗證指標並還原最佳 checkpoint | |

## 延伸閱讀

- [Overfitting & Regularization Interview Questions — Natively](https://heynatively.com/interview-questions/overfitting-and-regularization) — 從診斷到 L1/L2、dropout、AdamW、double descent 的題庫，今天的追問題型來自這頁。
- [Gradient Descent Interview Questions — Natively](https://heynatively.com/interview-questions/gradient-descent) — 手算更新規則、momentum、Adam 偏差修正與 AdamW，附讀 loss 曲線的對照表。
- [Decoupled Weight Decay Regularization — arXiv](https://arxiv.org/abs/1711.05101) — AdamW 的原始論文。

## 參考資料

- [Overfitting & Regularization Interview Questions — Natively](https://heynatively.com/interview-questions/overfitting-and-regularization) — 對應 ML Fundamentals 面試的正則化主題：L1／L2 差異、特徵標準化、「weight decay 是否等於 L2」的追問，以及 early stopping 的做法。
- [Gradient Descent Interview Questions — Natively](https://heynatively.com/interview-questions/gradient-descent) — 對應 Adam 的動差、偏差修正與 PyTorch AdamW 預設值（weight decay 1e-2）。
- [Decoupled Weight Decay Regularization — Loshchilov and Hutter](https://arxiv.org/abs/1711.05101) — 對應「L2 與 weight decay 在 Adam 不等價」與 AdamW 的設計；摘要證實「把衰減與損失梯度步驟脫鉤」、改善 Adam 泛化、衰減係數較不依賴學習率（讀的是 arXiv 摘要頁，未讀全文）。

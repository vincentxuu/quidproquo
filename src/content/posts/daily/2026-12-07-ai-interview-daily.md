---
title: "AI Engineer 面試日練 — 2026-12-07：ML Fundamentals"
date: 2026-12-07
category: daily
type: digest
tags: [ai-engineer-interview, daily, machine-learning]
lang: zh-TW
description: "星期一主題 ML Fundamentals：從「分類為什麼用 cross-entropy 而不是 MSE」出發，練習把損失函數的選擇講成梯度行為的判斷，而不是背一句「這是慣例」。"
tldr: "Sigmoid 加 MSE 在模型信心十足卻答錯時梯度會被 p(1-p) 壓到接近零，cross-entropy 的 log 剛好把這個因子消掉，梯度變成 p 減 y；面試要能用一個數字例子推給面試官看。"
series:
  name: "AI Engineer 面試日練"
  order: 110
---

> :globe: [English version](/posts/daily/2026-12-07-ai-interview-daily-en)

## 今日主題

星期一固定練 ML Fundamentals。前幾個星期一練過 bias-variance、評估指標、資料洩漏跟機率校準，今天換到更底層的一題：損失函數。DeepMind 這類公司的 ML 知識面試，候選人回報常是一小時的口頭問答，內容圍繞 optimization、regularization、loss function 跟 transformer（來源是第三方面試指南彙整的候選人回報，不是官方公告）。「為什麼分類用 cross-entropy 不用 MSE」是這一區最經典的追問，能不能自己推一遍梯度，直接區分「背過」跟「懂」。

## 核心概念速記

### Loss 的值跟 loss 的梯度是兩回事

Optimizer 更新參數靠的是梯度，不是 loss 數值。所以評估一個損失函數合不合用，要看它在「模型最需要被修正」的時候，給出的梯度夠不夠大。面試時先把這句話講出來，等於先把判斷標準立好。

### Cross-entropy 就是 negative log-likelihood

Cross-entropy 衡量的是「觀察到的標籤，在模型預測的分布下有多不可能」。二元情況是 `-[y log p + (1-y) log(1-p)]`，多類別則是 `-log p_c`，c 是正確類別。模型給正確答案的機率越小，懲罰成長得越快而且沒有上限：正例預測 0.9，loss 約 0.105；預測 0.01，約 4.605；預測 0.000001，約 13.816。

### Sigmoid 加 MSE：信心十足答錯時梯度消失

用半平方誤差 `1/2 (p-y)²` 配 sigmoid，對 logit 的梯度是 `(p-y)·p(1-p)`，多出來的 `p(1-p)` 來自 sigmoid 的導數，在 p 接近 0 或 1 時趨近於零。同一個詐欺樣本，真實標籤 y=1，模型只給 p=0.01：MSE 梯度約 -0.0098，cross-entropy 梯度是 -0.99，差了約一百倍。模型錯得越離譜、越有信心，MSE 給的修正訊號反而越小。

### 對 softmax 或 sigmoid 輸出，cross-entropy 的梯度就是「預測減目標」

Cross-entropy 對 logit 的梯度化簡成 `p - y`，多類別是預測機率向量減 one-hot 標籤，沒有任何額外的飽和因子。要講清楚的細節：不是 cross-entropy 讓 sigmoid 不再飽和，而是 log 剛好把 sigmoid 的導數約掉。損失函數跟輸出層的非線性要成對選，換掉其中一個，這個約分就不成立。

### MSE 不是「錯」，只是不適合當分類的預設

在機率上做 MSE 就是 Brier score，是合法的機率評分規則，理想最小值同樣落在真實機率。所以回答別說「MSE 不能用」，要說它的優化形狀比較差、對信心十足的錯誤懲罰有上限（半平方誤差最大只有 0.5），訓練通常比較慢也比較不穩。

## 今日練習題

### 題目

你的二元分類器輸出層是 sigmoid，同事用 MSE 當 loss，訓練到後段 loss 幾乎不動，但驗證集上還有一堆信心十足卻答錯的樣本。請解釋可能的原因，並建議怎麼改。

**來源**：自擬（根據 datarekha、systemdesign.academy 等面試題庫常見題型改寫）　**難度**：中等　**環節**：phone screen

### 拆解思路

1. **先釐清問題**：輸出層是 sigmoid 還是直接輸出機率？標籤是否不平衡？loss 停滯的同時，錯誤樣本的 logit 絕對值是不是很大？
2. **建立框架**：先區分「loss 數值」跟「梯度大小」，再把梯度沿著鏈式法則拆成「機率誤差」乘「sigmoid 導數」兩項。
3. **深入核心**：用一個具體數字（p=0.01、y=1）算出 MSE 梯度只有 -0.0098，cross-entropy 是 -0.99，說明飽和區的樣本被「卡住」；再補一句 cross-entropy 是 Bernoulli 模型的最大似然目標。
4. **收尾**：給可執行的修法，並提醒實作上直接用接受 logit 的 loss，避免先 sigmoid 再取 log 的數值問題。

### 範例回答（面試時可以這樣講）

> **先講原因**：我懷疑是 sigmoid 加 MSE 造成的梯度飽和。對 logit 的梯度是 `(p-y)·p(1-p)`，後面那項在 p 靠近 0 或 1 的時候趨近於零。所以一個模型給 y=1 的樣本只預測 0.01 的時候，機率誤差有 -0.99，但乘上 p(1-p) 之後梯度只剩約 -0.0098，優化器幾乎沒有收到修正訊號，loss 看起來就卡住了，驗證集上那批信心十足答錯的樣本也就一直留在那裡。
>
> **再講修法**：把 loss 換成 binary cross-entropy。它對 logit 的梯度化簡成 `p - y`，同一個樣本的梯度是 -0.99，不會被 sigmoid 的導數壓掉。實作上我會用接受 logit 的版本，例如 PyTorch 的 `BCEWithLogitsLoss`，把 sigmoid 跟 log 合在一起算，避免 p 接近 0 時 log 爆掉。如果類別不平衡，再加 pos_weight 或調整取樣。
>
> **最後講驗證**：換 loss 之後我會看兩件事，一是錯誤樣本的梯度範數有沒有回到正常量級，二是驗證集上的 recall 跟校準有沒有改善。也要誠實說，如果資料本身標籤雜訊很大，cross-entropy 對離群的錯標籤比較敏感，可能要加 label smoothing。

### 自我核對清單

用這張表檢查你的回答有沒有漏掉關鍵點：

| 核對項目 | 有提到？ |
|---------|---------|
| 區分 loss 數值跟梯度，並指出 optimizer 用的是梯度 | |
| 寫出 sigmoid 加 MSE 的梯度含 p(1-p) 因子 | |
| 用具體數字比較兩種梯度（約 -0.0098 對 -0.99） | |
| 說明 cross-entropy 的 log 約掉飽和因子，梯度是 p 減 y | |
| 指出 MSE 不是不合法（Brier score），只是優化行為較差 | |
| 加分：用接受 logit 的 loss 避免數值不穩，並提到標籤雜訊與 label smoothing | |

## 延伸閱讀

- [Why use cross-entropy loss instead of MSE for classification? — datarekha](https://datarekha.com/interview/deep-learning/cross-entropy-vs-mse/) — 用 p=0.01 的詐欺樣本逐步推導兩種梯度，今天的數字例子就是照這篇驗算的。
- [Cross-Entropy | AI Wiki](https://aiwiki.ai/wiki/cross-entropy) — 一張表對照 cross-entropy 跟 MSE 在梯度、凸性與離群值敏感度的差異。
- [Squared error vs. cross-entropy — CS7150 課堂 demo](https://cs7150.github.io/classdemos/demos/objectives/output-loss.html) — 可以拖動 logit 直接看兩種 loss 的梯度，也說明兩者各對應 Gaussian 與 Bernoulli 的似然。

## 參考資料

- [Why use cross-entropy loss instead of MSE for classification? — datarekha](https://datarekha.com/interview/deep-learning/cross-entropy-vs-mse/) — 對應「Sigmoid 加 MSE」與「cross-entropy 梯度是 p 減 y」兩節的公式與 p=0.01 數字，loss 對照值（0.105、4.605、13.816）也出自此文。
- [Cross-Entropy | AI Wiki](https://aiwiki.ai/wiki/cross-entropy) — 對應 cross-entropy 在 sigmoid、softmax 輸出下不會因飽和而梯度消失的說明。
- [Squared error vs. cross-entropy — CS7150](https://cs7150.github.io/classdemos/demos/objectives/output-loss.html) — 對應兩種損失分別是 Gaussian、Bernoulli 負對數似然的說法。
- [Google DeepMind Machine Learning Engineer Interview Guide — datainterview.com](https://www.datainterview.com/blog/google-deepmind-machine-learning-engineer-interview) — 對應主題段「ML 知識面試圍繞 optimization、regularization、loss function」的候選人回報（搜尋結果摘要，頁面抓取被 Vercel 擋下，未讀到全文）。

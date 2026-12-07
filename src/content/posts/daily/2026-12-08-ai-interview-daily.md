---
title: "AI Engineer 面試日練 — 2026-12-08：Deep Learning & NLP"
date: 2026-12-08
category: daily
type: digest
tags: [ai-engineer-interview, daily, deep-learning]
lang: zh-TW
description: "星期二主題 Deep Learning & NLP：練習把 pre-norm 與 post-norm 的差別講成梯度怎麼走過殘差路徑，再帶到 RMSNorm 少做了什麼。"
tldr: "Post-norm 讓殘差路徑上的梯度每層都要穿過一次 normalization，層數一深就縮小，所以需要 warmup；pre-norm 把 norm 放進分支內，跳接路徑保持原樣，但最後要多加一個 final norm；RMSNorm 只拿掉減平均這一步。"
series:
  name: "AI Engineer 面試日練"
  order: 111
---

> :globe: [English version](/posts/daily/2026-12-08-ai-interview-daily-en)

## 今日主題

星期二固定練 Deep Learning & NLP。前幾個星期二練過 LoRA、attention 推導、RoPE、KV cache 跟 MoE，今天換到每個 transformer block 都有、卻常被一句「放前面比較穩」帶過的設計：normalization 放在哪裡，以及 LayerNorm 為什麼在新模型裡常被 RMSNorm 取代。面試官愛從這題追問，因為它同時考你懂不懂殘差路徑的梯度，跟會不會設計一個小實驗驗證自己的說法。

## 核心概念速記

### 兩種放法：差在 norm 在不在跳接路徑上

Post-norm 是 `LN(x + sublayer(x))`，原始 Transformer 論文採用的就是這種。Pre-norm 是 `x + sublayer(LN(x))`，norm 放進分支內部。形狀一樣，但訓練行為不同，不能說「只是計算順序換了」。

### Post-norm 的梯度每層都要過一次 norm

Post-norm 的殘差加完之後馬上 normalize，所以往回傳的梯度每一層都得穿過一次 norm。層數一深，傳到底層的梯度就縮小，訓練通常得靠 learning rate warmup 才撐得過去。Pre-norm 的跳接路徑不經過 norm，梯度可以直接回到 embedding，深的堆疊不用那麼多暖機技巧。

### Pre-norm 要多一個 final norm

Pre-norm 的殘差流本身沒有被 normalize，一路加下來的尺度沒有上限。所以輸出層之前要補一個 final norm。這是面試很常見的追問，答不出來通常代表只背了結論。

### RMSNorm 只是少做一步

LayerNorm 先減平均、再除以標準差；RMSNorm 不減平均，直接除以 root mean square。少一個運算，實務上穩定度不輸 LayerNorm，所以不少新的 LLM 改用它。回答時別說「RMSNorm 需要均值才穩」，它就是刻意拿掉均值的。

### Dropout 別放在跳接路徑上

要放就放在 attention 輸出、MLP 第二個線性層之後，在殘差相加之前。放在跳接路徑本身會破壞「加上原值」這個恆等映射，深層的梯度就不好走了。

## 今日練習題

### 題目

原始 Transformer 把 LayerNorm 放在殘差相加之後，大多數近年的模型改放在子層之前。請解釋這個改動為什麼重要，你會怎麼在一個下午內用實驗證明，以及 RMSNorm 又改了什麼？

**來源**：aiengineeringfromscratch.com 面試題庫（本文依其題目改寫）　**難度**：中等　**環節**：onsite

### 拆解思路

1. **先釐清問題**：模型多深？有沒有用 warmup？問題是「為什麼」還是要你寫實作？
2. **建立框架**：把兩種放法寫成兩條式子，標出跳接路徑上有沒有 norm。
3. **深入核心**：梯度往回傳時，post-norm 每層都穿過一次 norm，pre-norm 的跳接路徑不穿；代價是殘差流尺度不受控，所以要 final norm。
4. **收尾**：用實驗收尾，而不是用權威收尾：同樣初始化疊 12 層兩種版本，各做一次 backward，印出 embedding 處的梯度範數。

### 範例回答（面試時可以這樣講）

> **先講差別**：原始論文是 post-norm，`LN(x + sublayer(x))`；現在多數模型是 pre-norm，`x + sublayer(LN(x))`。差別在跳接路徑上有沒有 norm。Post-norm 的梯度往回傳時，每一層都要穿過一次 normalization，所以層數深了以後底層梯度會縮小，通常要靠 warmup 才訓練得起來。Pre-norm 的跳接路徑是乾淨的，梯度能直接回到 embedding。
>
> **再講代價與驗證**：pre-norm 的殘差流沒被 normalize，所以輸出層前要加 final norm。要驗證的話，我會建一個帶 `pre_ln` 開關的 12 層小模型，兩種版本用相同的初始化和輸入，各跑一次 backward，比較 embedding 處的梯度範數；我預期 pre-norm 的比較大，但這要以實測為準。
>
> **最後講 RMSNorm**：它只是不減平均、直接除以 RMS，少一個運算，實務上穩定度跟 LayerNorm 差不多。如果有人想保留 LayerNorm，我會要求在他們自己的訓練上量到品質或穩定度的差異再決定。

### 自我核對清單

用這張表檢查你的回答有沒有漏掉關鍵點：

| 核對項目 | 有提到？ |
|---------|---------|
| 寫出兩種放法的式子，指出差在跳接路徑 | |
| 梯度每層穿過 norm 與 warmup 的關係 | |
| pre-norm 需要 final norm 的原因 | |
| 用「同初始化、看 embedding 梯度範數」的實驗驗證 | |
| RMSNorm 拿掉的是減平均，不是別的 | |
| 加分：dropout 不放在跳接路徑上 | |

## 延伸閱讀

- [Why the norm moved in front of the sublayer](https://aiengineeringfromscratch.com/interviews/transformers/pre-norm-vs-post-norm) — 本題的原始題目與追問，附常見錯誤答法。
- [Deep Learning Interview Questions with Answers (TensorTonic)](https://www.tensortonic.com/guides/deep-learning-interview-questions) — 從 backprop、normalization 到 RNN 的常見題與短答，適合口頭複習。

## 參考資料

- [Why the norm moved in front of the sublayer](https://aiengineeringfromscratch.com/interviews/transformers/pre-norm-vs-post-norm) — pre-norm 與 post-norm 的式子、梯度說法、final norm、RMSNorm、dropout 位置與實驗做法。
- [Deep Learning Interview Questions with Answers](https://www.tensortonic.com/guides/deep-learning-interview-questions) — LayerNorm 與 batch normalization 的差異、transformer 面試常從 attention 與 layer normalization 問起。

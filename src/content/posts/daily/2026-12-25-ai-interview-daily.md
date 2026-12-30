---
title: "AI Engineer 面試日練 — 2026-12-25：Coding"
date: 2026-12-25
category: daily
type: digest
tags: [ai-engineer-interview, daily, coding]
lang: zh-TW
description: "星期五主題 Coding：用 NumPy 寫 causal attention 與 KV cache 的單步解碼，練習數值穩定的 softmax、遮罩順序、shape 口述，以及怎麼自己驗證答案。"
tldr: "ML coding 面試考的是把已知數學寫成正確、向量化的程式：softmax 先減最大值、遮罩要在 softmax 之前填負無限大、每個陣列的 shape 邊寫邊說。寫完用「完整 attention 和逐步 KV cache 結果一致」自我驗證。"
series:
  name: "AI Engineer 面試日練"
  order: 128
---

> :globe: [English version](/posts/daily/2026-12-25-ai-interview-daily-en)

## 今日主題

星期五固定練 Coding。ML coding 輪通常 45 到 60 分鐘，要你用 Python 和 NumPy 從頭寫出一個模型、一層或一個指標。TensorTonic 的整理指出，這和 LeetCode 不一樣：題目的第一句話就告訴你方法是什麼，真正在比的是 shape 對不對、數值細節有沒有顧到、你能不能邊寫邊講數學。

今天挑 Transformer 類題目裡最常見的一組：帶 causal mask 的 scaled dot-product attention，再接一個 KV cache 的單步解碼。Hack2Hire 的 ML 專案題庫同樣列了 Transformer decoder block、KV cache 和 BPE tokenizer，可見這類題很穩定。

## 核心概念速記

### 數值穩定的 softmax

先把每一列減掉該列最大值再取 exp，結果不變，但 exp 不會溢位。面試官常直接問「logit 是 1000 會怎樣」。記得用 `keepdims=True`，除法才會逐列廣播。

### attention 的三個細節

分數要除以 √d，不然維度大時 softmax 會飽和。遮罩要在 softmax 之前把未來位置填成負無限大，填在之後就只是把機率歸零，每列總和不再是 1。softmax 的軸是 key 那一軸，也就是最後一軸。

### 為什麼 memory 是序列長度的平方

分數矩陣是 T × T。被問到時直接說這一點，再補一句：長序列要靠分塊計算避免把整張矩陣放進記憶體。

### KV cache 的單步解碼

生成第 t 個 token 時，過去每個位置的 K、V 不會變，所以存起來，只算新 token 的 q、k、v，把新的 k、v 接在 cache 後面。每一步只是一個 q 對 t 個 key，成本跟目前長度成正比。cache 本身不需要遮罩，因為裡面只有過去。

### 邊寫邊說 shape

每寫一行就口述一次，例如「q 是 T 乘 d，k 轉置後 d 乘 T，分數 T 乘 T」。TensorTonic 的指南把這列為成本最低的加分動作。

## 今日練習題

### 題目

用 NumPy 實作單頭的 causal self-attention，輸入 q、k、v 的 shape 都是 (T, d)。接著再寫一個 `decode_step`，用 KV cache 一次處理一個 token，並說明你怎麼確認兩個版本一致。

**來源**：自擬（依 TensorTonic 的 ML coding 題型與 Hack2Hire 的 KV cache 題型整理）　**難度**：中等　**環節**：onsite（coding 輪）

### 拆解思路

1. **先釐清問題**：單頭還是多頭？要不要 batch 維度？允許用迴圈嗎？輸入有沒有 padding？先把範圍講定，再動手。
2. **建立框架**：拆成三個小函式：stable softmax、完整 attention、decode step。先寫 softmax，後面兩個都會用到。
3. **深入核心**：兩個容易被追問的點。一是遮罩要在 softmax 之前；二是 decode step 不需要遮罩，因為 cache 裡只有過去。
4. **收尾**：用一個測試收束：把同一組 q、k、v 逐步餵進 decode step，結果應該和完整 attention 的每一列一致。

### 範例回答（面試時可以這樣講）

> **先寫 softmax。** 我會先減最大值再取 exp，並用 keepdims 讓除法逐列廣播。這樣 logit 是 1000 也不會溢位，我會當場試 `[1000, 1001]` 給你看。
>
> **再寫完整 attention。** q 是 T 乘 d，分數是 q 乘 k 轉置再除以根號 d，shape 是 T 乘 T。我用下三角矩陣當遮罩，未來位置在 softmax 之前填負無限大，所以每一列的機率仍然加總為 1，最後乘 v 得到 T 乘 d。記憶體是 T 平方，序列很長時我會提分塊計算。
>
> **最後是 decode step。** 輸入新 token 的 q、k、v 和既有的 cache，先把新 k、v 接在 cache 後面，再用 q 對整個 cache 算分數、softmax、加權 v。這裡不用遮罩。驗證方式是把完整版和逐步版的輸出逐列比對，我自己跑過，兩者一致。

```python
import numpy as np

def softmax(x, axis=-1):
    x = x - x.max(axis=axis, keepdims=True)
    e = np.exp(x)
    return e / e.sum(axis=axis, keepdims=True)

def causal_attention(q, k, v):
    T, d = q.shape
    s = q @ k.T / np.sqrt(d)
    s = np.where(np.tril(np.ones((T, T), bool)), s, -np.inf)
    return softmax(s) @ v

def decode_step(q_t, k_cache, v_cache, k_t, v_t):
    k_cache = np.concatenate([k_cache, k_t[None]], 0)
    v_cache = np.concatenate([v_cache, v_t[None]], 0)
    w = softmax(k_cache @ q_t / np.sqrt(q_t.shape[0]))
    return w @ v_cache, k_cache, v_cache
```

### 自我核對清單

用這張表檢查你的回答有沒有漏掉關鍵點：

| 核對項目 | 有提到？ |
|---------|---------|
| softmax 先減最大值，並用 keepdims | |
| 分數除以 √d | |
| 遮罩在 softmax 之前填負無限大 | |
| 口述每個陣列的 shape | |
| decode step 不需要遮罩，成本隨長度線性成長 | |
| 加分項：用完整版對照逐步版自我驗證，並提到分塊計算 | |

## 延伸閱讀

- [ML Coding Interview Questions: 20 to Implement From Scratch（TensorTonic）](https://www.tensortonic.com/guides/ml-coding-interview-questions) — 20 題從頭實作題，每題列出面試官在檢查什麼。
- [ML Project Coding Interview Questions（Hack2Hire）](https://www.hack2hire.com/question-bank/questions/ml-project-coding) — PyTorch 小專案題庫，含 KV cache、BPE tokenizer 與除錯題。

## 參考資料

- [ML Coding Interview Questions: 20 to Implement From Scratch（TensorTonic）](https://www.tensortonic.com/guides/ml-coding-interview-questions) — 對應 ML coding 面試輪的形式、數值穩定的 softmax、causal attention、KV cache 單步解碼的檢查重點，以及邊寫邊說 shape 的建議。
- [ML Project Coding Interview Questions（Hack2Hire）](https://www.hack2hire.com/question-bank/questions/ml-project-coding) — AI Engineer 面試日練（2026-12-25）對應 ML coding 面試的 Transformer decoder block、KV cache、BPE tokenizer 題型清單。

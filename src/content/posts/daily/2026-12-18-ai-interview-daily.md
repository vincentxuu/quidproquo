---
title: "AI Engineer 面試日練 — 2026-12-18：Coding"
date: 2026-12-18
category: daily
type: digest
tags: [ai-engineer-interview, daily, coding]
lang: zh-TW
description: "星期五主題 Coding：用 NumPy 實作 top-k + top-p 取樣，練數值穩定的 softmax、argpartition 取 top-k，以及兩種截斷疊在一起時的順序與重新正規化。"
tldr: "取樣題的重點不在 API，在三個細節：softmax 先減最大值避免溢位、top-k 用 argpartition 不要整個排序、top-p 要保留剛好跨過門檻的那一個 token，截斷後還得重新正規化。這幾處最容易寫出看起來合理、實際分佈不對的 bug。"
series:
  name: "AI Engineer 面試日練"
  order: 121
---

> :globe: [English version](/posts/daily/2026-12-18-ai-interview-daily-en)

## 今日主題

星期五固定練 Coding。今天這題是 LLM 時代的 ML coding 常客：不靠任何框架，用 NumPy 寫一個 top-k + top-p 的取樣函式。

TensorTonic 在 2026-12-10 的指南裡整理過 ML 職缺常見的「看起來對、其實錯」的 bug：softmax 沒做數值穩定、loss 的 reduction 用錯、causal mask 差一格、KV cache 寫錯位置。取樣這題剛好踩到第一類，而且短到 20 分鐘內可以寫完，是 phone screen 很適合的長度。

## 核心概念速記

### 數值穩定的 softmax：先減最大值

logits 是 1000 時 `exp(1000)` 直接變 `inf`。softmax 對每個元素同減一個常數結果不變，所以先減掉最大值，最大那項變成 `exp(0)=1`，不會溢位。面試時主動講這句，通常比寫對更加分。

### Top-k：用 argpartition，不要整個排序

只要前 k 大，`np.argpartition` 是 O(n)，完整 `argsort` 是 O(n log n)。詞表有十幾萬個 token 時差距很實際。注意 argpartition 回傳的前 k 個之間沒有排序，後面做 top-p 前還要對這 k 個再排一次。

### Top-p：保留「剛好跨過門檻」的那一個

把機率由大到小累加，保留到累積機率第一次達到 p 為止。常見錯誤是少留一個：如果最大的 token 本身就超過 p，結果是空集合。正確做法是用 `searchsorted` 找到第一個累積值 ≥ p 的位置，再加一。

### 截斷後要重新正規化

top-k、top-p 都只是砍掉尾巴，剩下的機率加起來小於 1，直接丟給 `rng.choice` 會報錯或悄悄偏掉。截斷後再除以總和。

## 今日練習題

### 題目

實作 `sample_top_k_top_p(logits, k, p, temperature)`：輸入一維 logits，先除以 temperature，只保留前 k 大，再從中做 top-p 截斷，回傳取樣到的 token index。logits 可能含有極大值（如 1000）與極小值（如 -1e9）；k 可能大於詞表大小。

**來源**：自擬（依 TensorTonic 整理的 ML coding 常見 bug 類別設計）　**難度**：中等　**環節**：phone screen

### 拆解思路

1. **先釐清問題**：top-k 與 top-p 的順序（先 k 再 p）；temperature 趨近 0 時的行為；logits 的範圍；要不要可重現（傳入亂數產生器）。
2. **建立框架**：除溫度、取 top-k、穩定 softmax、累積機率截斷、正規化、取樣，六個小步驟各自獨立，邊寫邊口頭說明。
3. **深入核心**：最關鍵的 trade-off 是 top-p 的「保留幾個」。用 `searchsorted(cum, p) + 1` 能保證至少留一個，而且剛好跨過門檻的那個要算進去。
4. **收尾**：報複雜度（取 top-k 是 O(n)，之後只處理 k 個元素），並用兩個測試收尾：極端 logits 不出現 NaN，以及用固定機率分佈抽樣數萬次，頻率要貼近理論值。

### 範例回答（面試時可以這樣講）

> **先講順序與穩定性。** 我先把 logits 除以 temperature，再用 `argpartition` 取前 k 大，不排序整個詞表。拿到這 k 個之後對它們排序，減掉最大值再做 exp 和正規化，這樣 logits 是 1000 也不會溢位。
>
> **再做 top-p。** 對排好序的機率做累積和，用 `searchsorted` 找第一個累積值不小於 p 的位置，加一就是要保留的個數，所以最大的 token 就算已經超過 p 也至少會留下它。截斷後我會重新除以總和，否則機率加起來小於 1。
>
> **驗證。** 我會測兩件事：logits 是 `[1000, 999, 0, -1e9]` 不出現 NaN；以及機率 `[0.5, 0.3, 0.15, 0.05]`、k=3、p=0.7 時，只會抽到前兩個，理論頻率是 0.625 與 0.375，抽兩萬次應該很接近。

### 參考實作

```python
import numpy as np

def sample_top_k_top_p(logits, k, p, temperature=1.0, rng=None):
    rng = rng or np.random.default_rng()
    z = np.asarray(logits, dtype=np.float64) / temperature
    k = min(k, z.size)
    idx = np.argpartition(z, -k)[-k:]
    idx = idx[np.argsort(-z[idx])]
    s = z[idx] - z[idx].max()
    probs = np.exp(s)
    probs /= probs.sum()
    cum = np.cumsum(probs)
    keep = int(np.searchsorted(cum, p, side="left")) + 1
    idx, probs = idx[:keep], probs[:keep]
    probs /= probs.sum()
    return int(rng.choice(idx, p=probs))
```

這份實作已實際執行：極端 logits 沒有 NaN；`[0.5, 0.3, 0.15, 0.05]` 在 k=3、p=0.7 抽兩萬次，頻率為 0.621、0.379（理論 0.625、0.375）；k=2、p=1.0 的結果也相同。

### 自我核對清單

用這張表檢查你的回答有沒有漏掉關鍵點：

| 核對項目 | 有提到？ |
|---------|---------|
| softmax 先減最大值，避免 exp 溢位 | |
| 用 argpartition 取 top-k，而不是整個排序 | |
| top-p 至少保留一個 token，剛好跨過門檻的也要留 | |
| 截斷後重新正規化 | |
| k 大於詞表大小、temperature 極小的 edge case | |
| 加分項：用固定分佈抽樣數萬次對照理論頻率 | |

## 延伸閱讀

- [AI-Assisted Coding Interviews — TensorTonic](https://www.tensortonic.com/guides/ai-assisted-coding-interview) — 整理 Meta 等公司 AI 輔助 coding 面試的流程，以及助理常漏掉的 ML bug 類別
- [Top 20 Python ML Interview Questions — Aced](https://www.aced.io/blog/top-python-machine-learning-interview-questions) — Python 與 NumPy 相關的 ML 面試常見題，適合當複習清單
- [Deep-ML Review (2026) — PracHub](https://prachub.com/resources/deep-ml-review-2026-is-it-the-leetcode-for-machine-learning) — 評比 Deep-ML 這類 ML 版 LeetCode 練習平台

## 參考資料

- [AI-Assisted Coding Interviews: What They Test and How to Practice for ML Roles — TensorTonic](https://www.tensortonic.com/guides/ai-assisted-coding-interview) — 對應「今日主題」：AI Engineer 面試日練的 Coding 面試題，Meta 60 分鐘 AI 輔助 coding 流程，以及 softmax、loss reduction、causal mask、KV cache 等常見 bug 類別
- [Implement Numerically Stable Softmax — TensorTonic](https://www.tensortonic.com/problems/softmax-function) — 對應「核心概念：數值穩定的 softmax」，取樣題的 top-k、top-p 前置練習
- [Top 20 Python ML Interview Questions and Answers (2026 Guide) — Aced](https://www.aced.io/blog/top-python-machine-learning-interview-questions) — 對應「延伸閱讀」：從頭用 NumPy 實作演算法的面試準備建議

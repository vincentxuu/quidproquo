---
title: "AI Engineer 面試日練 — 2026-12-11：Coding"
date: 2026-12-11
category: daily
type: digest
tags: [ai-engineer-interview, daily, coding]
lang: zh-TW
description: "星期五主題 Coding：Meta ML Engineer onsite 的一題——兩個用 run-length 壓縮存放的向量，在不展開成十億個元素的前提下算出內積，練雙指標合併區段與整數溢位的處理。"
tldr: "兩個 run-length 編碼向量的內積，不要展開成陣列：用兩個指標，每次取兩邊剩餘長度的較小值當一段，把值相乘再乘上這段長度，時間 O(m+n)、空間 O(1)。面試官真正在看的是區段邊界沒對齊時的推進邏輯，以及結果超過 32 位元的溢位意識。"
series:
  name: "AI Engineer 面試日練"
  order: 114
---

> :globe: [English version](/posts/daily/2026-12-11-ai-interview-daily-en)

## 今日主題

星期五固定練 Coding，範圍是 ML 味最重的實作題。今天這題不用 NumPy，考的是另一種 ML 工程師很常碰到的情境：特徵或 mask 本來就很稀疏、很多連續重複值，儲存時用 run-length 壓縮，運算時卻不能先展開，因為展開後可能有十億個元素。

這題在 onsite 的位置通常是「看你能不能在壓縮表示上直接算」。寫得出展開再相乘的暴力解只是起點，能說清楚為什麼兩邊的區段邊界對不齊也不用慌，才是這題在篩的東西。

## 核心概念速記

### Run-length 編碼：用 [值, 長度] 換記憶體

一段 `[4, 4, 4, 4, 5, 5, 5, 5]` 存成 `[[4, 4], [5, 4]]`。面試時先講清楚代價：重複越長省越多，但隨機存取第 i 個元素要掃過前面的區段，所以所有運算都該設計成順著區段走一遍，而不是反覆索引。

### 雙指標合併：每一步吃掉「較短的那一段」

兩個向量的區段邊界不會對齊。做法是各維護一個指標，以及目前這個區段還剩幾個元素。每一輪取兩邊剩餘長度的較小值 `step`，這 `step` 個位置上兩邊的值都是常數，貢獻就是 `a值 × b值 × step`。算完把兩邊剩餘長度都減掉 `step`，剩餘變 0 的那一邊換下一個區段。每個區段只會被吃掉一次，所以是 O(m + n)。

### 複雜度要跟輸入規模對上

題目的限制是區段數最多 10^5、向量總長最多 10^9。展開的暴力解時間跟空間都是 O(總長)，在十億規模直接出局；雙指標解只跟區段數有關，空間只多幾個變數。面試時用這組數字說明「為什麼不能展開」，比單說「比較有效率」有說服力。

### 整數溢位：結果會超過 32 位元

單一位置的乘積最大 10^6，乘上長度 10^9，結果可到 10^15，遠超過 `2^31 - 1`。Python 的整數沒有上限不會出事，但面試官常會要你講：用 Java 或 C++ 要用 `long`，而且 `a值 × b值 × step` 在相乘前就要先轉成 64 位元，否則中間結果已經溢位。

### 不要假設區段是最大化的

題目明講相鄰區段可以有相同的值，也就是 `[[2, 3], [2, 2]]` 是合法輸入。雙指標解法不受影響，因為它從不依賴「相鄰區段值不同」這個假設。如果你的解法先靠合併相鄰同值區段才跑得對，要主動說出來。

## 今日練習題

### 題目

兩個向量用 run-length 形式存放：每個區段是 `[value, length]`，向量是依序串接所有區段。兩個向量展開後長度相同，但區段邊界不一定對齊。實作 `rle_dot_product(a_runs, b_runs)`，回傳兩個向量的內積，不准把向量展開。限制：區段數各最多 10^5、`length` 最多 10^9、`value` 介於 -1000 到 1000。

**來源**：Meta ML Engineer onsite（PracHub 題庫，2026-11-24 上架）　**難度**：中等　**環節**：onsite coding

### 拆解思路

1. **先釐清問題**：問兩個向量的總長是否保證相同（題目保證）；區段長度會不會是 0（不會，至少 1）；相鄰區段值能不能相同（可以）；回傳型別要多大（會超過 32 位元）。
2. **建立框架**：不展開，改成「同時走兩條區段串列」。需要的狀態只有兩個指標，加上目前兩個區段各自還剩多少長度。
3. **深入核心**：每一輪取 `step = min(ra, rb)`，把 `a值 × b值 × step` 加進答案，兩邊剩餘長度都減 `step`，歸零的一邊換下一段。最容易寫錯的是歸零後換段的邊界：換到最後一段之後不能再讀下一個元素，要先檢查指標有沒有走出範圍。
4. **收尾**：報複雜度 O(m + n) 時間、O(1) 額外空間；補一句如果在 Java 或 C++ 要用 64 位元整數；最後用題目的範例手動走一遍，確認結果是 79。

### 範例回答（面試時可以這樣講）

> **先講為什麼不能展開。** 向量總長最多 10^9，展開要十億個元素，時間跟記憶體都不可行，所以我會直接在 run-length 表示上算。這題的難點是兩個向量的區段邊界不一定對齊，所以我用兩個指標，各自追蹤目前區段還剩多少元素。
>
> **每一輪取剩餘長度較小的那個當 step。** 這 step 個位置上，兩邊的值都是常數，所以貢獻就是兩個值相乘再乘 step。算完兩邊的剩餘長度都減掉 step，剩餘變 0 的那一邊就移到下一個區段。拿題目範例走一遍：a 是 `[[4,4],[5,4]]`，b 是 `[[1,2],[2,3],[3,3]]`，四步的貢獻分別是 8、16、10、45，加起來是 79。
>
> **邊界跟型別。** 每個區段只被吃掉一次，所以時間 O(m + n)，空間 O(1)。相鄰區段值相同、區段邊界剛好對齊，這兩種情況這個寫法都不用特別處理。結果最大 10^15，Python 沒問題，換成 Java 或 C++ 要用 `long`，而且在相乘之前就要轉型，不然中間結果會先溢位。我會再用隨機產生的小輸入，跟展開後的暴力解互相比對，確認沒有漏掉邊界。

### 參考實作

```python
def rle_dot_product(a_runs, b_runs):
    i = j = 0
    ra, rb = a_runs[0][1], b_runs[0][1]
    total = 0
    while i < len(a_runs) and j < len(b_runs):
        step = min(ra, rb)
        total += a_runs[i][0] * b_runs[j][0] * step
        ra -= step
        rb -= step
        if ra == 0:
            i += 1
            if i < len(a_runs):
                ra = a_runs[i][1]
        if rb == 0:
            j += 1
            if j < len(b_runs):
                rb = b_runs[j][1]
    return total
```

這份實作已用 3000 組隨機小輸入對照展開後的暴力解，並確認題目三個範例的結果分別是 79、-9、-10^15。

### 自我核對清單

用這張表檢查你的回答有沒有漏掉關鍵點：

| 核對項目 | 有提到？ |
|---------|---------|
| 說明為什麼不能展開（總長 10^9） | |
| 雙指標加「目前區段剩餘長度」，每輪取較小值當 step | |
| 時間 O(m + n)、空間 O(1) | |
| 結果超過 32 位元，Java／C++ 要 64 位元並先轉型再相乘 | |
| 相鄰區段值相同、邊界剛好對齊都不用特別處理 | |
| 加分項：用隨機小輸入對照暴力解驗證 | |

## 延伸閱讀

- [Dot Product of Run-Length Encoded Vectors — PracHub](https://prachub.com/coding-questions/dot-product-of-run-length-encoded-vectors-with-long-repeated-runs) — 今天這題的原始題目與完整範例，可以直接拿去練
- [ML coding interview questions — VisaBacked](https://visabacked.com/interview-prep/ml-coding-interview-questions) — 另一批「從頭實作」的 ML coding 題清單（AUC、NDCG@k、reservoir sampling），列出面試官評分的幾個面向
- [Top 20 Python ML Interview Questions — Aced](https://www.aced.io/blog/top-python-machine-learning-interview-questions) — Python 與 NumPy 相關的 ML 面試常見題，適合當複習清單

## 參考資料

- [Dot Product of Run-Length Encoded Vectors with Long Repeated Runs — PracHub](https://prachub.com/coding-questions/dot-product-of-run-length-encoded-vectors-with-long-repeated-runs) — 對應「今日練習題」：題目敘述、限制、三個範例與 Meta ML Engineer onsite 來源
- [ML coding interview questions (implement it from scratch) — VisaBacked](https://visabacked.com/interview-prep/ml-coding-interview-questions) — 對應「今日主題」：ML coding round 常考從頭實作演算法、指標或資料轉換，評分重點含數值細心與在小例子上測試
- [Machine Learning Engineer Interview Questions — PracHub](https://prachub.com/positions/machine-learning-engineer) — 對應題目的搜尋來源，列出該題為 2026-11-24 上架的 Coding & Algorithms 題

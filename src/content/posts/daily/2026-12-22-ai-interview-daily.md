---
title: "AI Engineer 面試日練 — 2026-12-22：Deep Learning & NLP"
date: 2026-12-22
category: daily
type: digest
tags: [ai-engineer-interview, daily, deep-learning]
lang: zh-TW
description: "星期二主題 Deep Learning & NLP：練習回答「新模型的詞表大小怎麼選」，把 tokenizer 的 BPE 合併、byte-level 設計，和詞表在 embedding 參數與序列長度之間的取捨講清楚。"
tldr: "詞表大小是在序列長度和參數量之間取捨：詞表越大，同一段文字需要的 token 越少，但 embedding 與輸出層的參數變多，罕見 token 也訓練不足。GPT-2 的 50,257 個詞表，光 embedding 表就約 3,860 萬參數，約佔最小模型 1.17 億參數的三分之一。"
series:
  name: "AI Engineer 面試日練"
  order: 125
---

> :globe: [English version](/posts/daily/2026-12-22-ai-interview-daily-en)

## 今日主題

星期二固定練 Deep Learning & NLP。前兩個星期二練了 LoRA 和 pre-norm／post-norm，今天回到更底層的一環：tokenizer。

Natively 在 12 月 12 日更新的 Tokenization 題庫，把「幫新模型選詞表大小」列成典型情境題；TensorTonic 同週的 BPE 指南也用同一條線串起合併規則、byte-level 設計和詞表大小。這類題多半出現在 phone screen 或 LLM 基礎輪，面試官想聽的是你能不能把「詞表」和「成本、context、參數量」連起來，而不是只背 BPE 的步驟。

## 核心概念速記

### 為什麼用 subword，而不是 word 或 character

Word-level 詞表一定要設上限，上限外的名字、複合詞、錯字都變成未知 token。Character-level 沒有未知字，但序列會長好幾倍，而 attention 的成本跟序列長度綁在一起。Subword 介於兩者之間：常見字維持一個 token，罕見字拆成模型已經學過的小片段。

### BPE 怎麼長出詞表

BPE 是由下往上：從基本符號開始，反覆把最常相鄰出現的一對合併成新符號，直到詞表達到目標大小。詞表大小等於基本符號數加上合併次數。WordPiece 也是由下往上，但合併的是「一起出現的頻率，高於各自單獨出現所預期」的組合（BERT 系用它）；Unigram 則相反，從大量候選開始往下砍（T5 用它）。

### byte-level BPE：永遠不會有未知 token

Byte-level BPE 在 UTF-8 位元組上做合併，基本詞表固定是 256 個位元組值，任何語言、emoji 都能編碼。GPT-2 的 50,257 個詞表就是 256 個位元組、5 萬次合併，再加一個 end-of-text 標記。GPT-2 論文提到，若用 Unicode 字元當基本單位，光基本詞表就超過 13 萬個符號。

### 詞表大小：序列長度對上參數量

詞表變大，同一段文字的 token 數變少，context 能裝更多內容，attention 計算也省。代價有三：embedding 表變大（詞表大小乘以模型寬度）、輸出層 softmax 每一步要算整個詞表，以及罕見 token 看到的樣本太少，embedding 訓練不足。

### 數字要能心算

GPT-2 最小模型寬度 768，embedding 表是 50,257 × 768，約 3,860 萬參數，約佔論文列出的 1.17 億總參數三分之一；輸出層若不和 embedding 共用權重，再加一份。小模型用大詞表很吃虧，大模型這項成本就被稀釋。

## 今日練習題

### 題目

你要從頭預訓練一個中型模型，資料是英文、程式碼，加上另外五種語言（其中包含印地語這類非拉丁字母語言）。詞表大小你會怎麼決定？之後如果想新增幾個特殊 token，要注意什麼？

**來源**：自擬（依 Natively 與 TensorTonic 的 tokenization 題型整理）　**難度**：中等　**環節**：phone screen

### 拆解思路

1. **先釐清問題**：模型多大？多語言比例如何？目標是省推論成本，還是壓縮 context？tokenizer 之後能不能再改？
2. **建立框架**：把詞表大小拆成兩邊的帳——序列長度（成本與 context）和參數量（embedding 加輸出層），再補上「罕見 token 訓練不足」這個隱性成本。
3. **深入核心**：多語言資料如果詞表太小，非拉丁字母語言會被切得很碎。TensorTonic 實測同一句印地語，GPT-2 詞表要 37 個 token，cl100k_base 要 27 個，o200k_base 只要 11 個；同一句英文三者都是 7 個。
4. **收尾**：用實驗定案——在你自己的語料上，用不同詞表大小量「每千字平均 token 數」，並確認各語言的壓縮率落差。

### 範例回答（面試時可以這樣講）

> **先算帳。** 詞表大小是序列長度和參數量的取捨。詞表大，同樣文字 token 變少，推論更便宜、context 更能裝；但 embedding 表是詞表乘以寬度，輸出層每個位置還要算整個詞表。像 GPT-2 小模型，5 萬詞表在 768 寬度下，embedding 就約 3,860 萬參數，約佔總量三分之一，所以模型小的時候我會偏保守。
>
> **多語言是決定性因素。** 這個模型有五種其他語言，包含非拉丁字母，詞表太小的話它們會被切得很碎，成本和有效 context 都吃虧。我會用 byte-level BPE，避免未知 token，然後在自己的語料上掃幾個詞表大小，量每種語言的平均 token 數，挑壓縮率在各語言之間比較平均、又不讓 embedding 佔比失控的那個點，不會直接抄別人的數字。
>
> **新增 token 的坑。** 新 token 在 embedding 和輸出層會多出沒訓練過的列，不微調它們就沒有意義。如果用 LoRA，還要把 embedding 和輸出層設成可訓練或一併儲存，不然新 token 永遠學不到東西。

### 自我核對清單

用這張表檢查你的回答有沒有漏掉關鍵點：

| 核對項目 | 有提到？ |
|---------|---------|
| 詞表大小是序列長度與參數量的取捨 | |
| 用「詞表 × 寬度」做 embedding 參數的具體估算 | |
| 多語言資料決定詞表要多大、非拉丁語言壓縮率差 | |
| byte-level BPE 避免未知 token | |
| 在自己語料上實測每千字 token 數，而非抄現成數字 | |
| 加分項：新增 token 的 embedding 列未訓練，LoRA 要額外處理 | |

## 延伸閱讀

- [Byte Pair Encoding Explained（TensorTonic）](https://www.tensortonic.com/guides/byte-pair-encoding) — 從合併迴圈到 GPT-2 tokenizer，附詞表大小的實測 token 數。
- [Tokenization Interview Questions for LLMs（Natively）](https://heynatively.com/interview-questions/tokenization) — BPE、WordPiece、Unigram、SentencePiece 的比較與詞表算術。
- [55 Fine-Tuning LLM Interview Questions and Answers for 2026（CloudSoftSol）](https://cloudsoftsol.com/blog/fine-tuning-llm-interview-questions/) — 新增 token 與 LoRA 的處理在這裡有一題。

## 參考資料

- [Byte Pair Encoding Explained：BPE tokenizer 與詞表大小（TensorTonic）](https://www.tensortonic.com/guides/byte-pair-encoding) — byte-level BPE、GPT-2 的 50,257 詞表、embedding 約 3,860 萬參數、印地語 37／27／11 個 token 的實測。
- [Tokenization Interview Questions for LLMs：Deep Learning & NLP 詞表題（Natively）](https://heynatively.com/interview-questions/tokenization) — BPE、WordPiece、Unigram 比較與詞表大小的取捨。
- [55 Fine-Tuning LLM Interview Questions and Answers for 2026（CloudSoftSol）](https://cloudsoftsol.com/blog/fine-tuning-llm-interview-questions/) — 新增 token 會讓 embedding 與輸出層多出未訓練的列（僅讀搜尋摘要）。

---
title: "模型卡｜River-1-Base"
date: 2027-01-02
category: daily
type: digest
tags: [ai-agent, model-release, daily, river-ai, model-family-river]
lang: zh-TW
description: "River AI 釋出 River-1-Base——2.66T 總參數、每 token 只啟用 52.8B、原生 1M context 的開放權重基底模型，作者自測 SWE-bench Verified Func 59.91%，高於 33T token 訓練的 DeepSeek-V4-Pro-Base（44.40%）"
tldr: "River-1-Base 是 River AI 12 月 31 日開放權重的基底模型（非對話版）：2.66T 總參數、52.8B 啟用（稀疏度 50.4 倍）、原生 1,048,576 token context、15.42T token 訓練，River Open Model License 允許商用但衍生模型名稱要帶 River。廠商自測在 SWE-bench Verified Func、MATH、GPQA Diamond 都贏 DeepSeek-V4-Pro-Base，但事實問答（SimpleQA、TriviaQA）落後，目前沒有公開推論定價。"
series:
  name: "AI Model Tracker"
  order: 155
glossary:
  - term: "River"
    def: "River AI 的開放權重模型家族，River-1-Base 為第二代預訓練基底模型"
  - term: "Engram"
    def: "以 n-gram 雜湊查表提供條件記憶的稀疏化元件，表格可放在主機記憶體而不佔 GPU 記憶體"
---

> :globe: [English version](/posts/daily/2027-01-02-model-river-ai-river-1-base-en)

## 模型資訊

| 項目 | 值 |
|---|---|
| Model ID | `riverai-org/River-1-Base`（Hugging Face repo；官方頁未列 API 模型 ID） |
| 廠商 | River AI Inc. |
| 參數量 | 2.66T 總參數，每 token 啟用 52.8B（非 embedding 的 matmul 參數，稀疏度 50.4 倍）；其中 Engram 記憶表約 235B |
| Context Window | 1,048,576 tokens（原生 1M） |
| Input 定價 (USD/1M tokens) | 未公開（定價頁的價格由 JavaScript 載入，抓取時沒有數字） |
| Output 定價 (USD/1M tokens) | 未公開（同上） |
| 開源 | 是（River Open Model License：可商用、微調、蒸餾與再散布，衍生模型名稱必須含「River」） |
| 發布日 | 2026-12-31 |
| 官方公告 | [River AI Blog：Introducing River-1-Base](https://river.ai/river-1-base) |
| HuggingFace | [riverai-org/River-1-Base](https://huggingface.co/riverai-org/River-1-Base) |
| 家族 | River 1.x |

這是預訓練基底 checkpoint，不是指令微調或對話模型；README 要求用原始的文件或程式碼接續提示，並明確補上 BOS token（ID 128000）。

## 能力亮點

- 架構是 62 層全部都走 Latent MoE：每層 1,536 個路由專家、每 token 選 16 個，另有 2 個共享專家；官方說稀疏度 50.4 倍，是公開自回歸基底模型中最高。
- 注意力採 3:1 混合：46 層滑動視窗（視窗 2,048）加 16 層全域 MLA，讓 1M context 的 KV 記憶體只由 16 層全域層承擔。
- 用 15.42T token、估計 4.88 × 10^24 FLOPs 訓練，廠商稱由 4 人團隊在約 60 天內、2,304 張 GB300 上完成，MFU 為 57.3%。
- 基底模型比較中，SWE-bench Verified Func（執行版）達 59.91%，比 33T token 訓練的 DeepSeek-V4-Pro-Base 高 15.52 個百分點。

## Benchmark 表現

| Benchmark | River-1-Base | River-0-Base（前代） | 競品：DeepSeek-V4-Pro-Base |
|---|---|---|---|
| SWE-bench Verified Func（執行，n=232） | 59.91% | 43.97% | 44.40% |
| MATH 4-shot | 82.18% | 75.58% | 71.24% |
| GPQA Diamond Base（n=198） | 57.07% | 48.48% | 51.52% |
| MMLU-Pro 5-shot | 74.34% | 73.19% | 71.98% |
| LongBench-v2 256K（全部，n=503） | 50.50% | 未測 | 47.71% |

以上全部是 River AI 自測，採貪婪解碼與同一套評測框架，尚無外部複現。比較對象只有 DeepSeek-V4-Pro-Base 和自家前代，沒有跟 Kimi、Qwen 等其他開放權重基底模型並列。官方自承在 SimpleQA、TriviaQA 這類封閉書本的事實問答上落後 DeepSeek-V4-Pro-Base，表中沒有列出這兩項分數。

## 與前代/競品比較

跟前代 River-0-Base（23.35B 啟用、6.50T token）比，進步最大的是程式工程：SWE-bench Verified Func 從 43.97% 到 59.91%（+15.94pp），MATH 從 75.58% 到 82.18%（+6.60pp）。MMLU-Pro 只多 1.15pp，說明這次的訓練預算明顯偏向程式、數理與長文件，而不是廣泛的知識覆蓋。

跟 DeepSeek-V4-Pro-Base 比，River-1-Base 只用不到一半的訓練 token（15.42T 對 33T）就在列出的程式、數學與長 context 項目上領先，其中 LongBench-v2 超過 256K 的長文件子集差距最大（58.33% 對 45.83%，+12.50pp）。但輸在事實問答與非英文網頁知識，官方也在限制段落明說這是取捨。另一個要留意的是「dormant」問題：前 20 層仍有 25.5% 的 SwiGLU 單元沒被啟用，作者把它留給後訓練和下一輪訓練。

定價方面沒有可比數字：這次是權重釋出，River API 的重點是拿開放權重做 SFT、強化學習與蒸餾，推論和訓練依 token 計費，但定價頁載入時沒有顯示價格。

## 對 Agent 開發的意義

最直接的訊號是「基底模型的程式工程能力還在快速上升」。SWE-bench Verified Func 近 60% 是基底模型、沒經過指令微調或強化學習的分數，這代表拿它做後訓練的起點，Agent 的上限可能比現有開放權重基底再高一截。

- 如果你在做 coding agent 並打算自己後訓練：River-1-Base 是值得評估的起點，授權允許商用與蒸餾，只要衍生模型名稱帶 River。
- 如果你在做需要超長 context 的 Agent（整個 repo、長文件）：原生 1M context 加上 256K 長文件的成績是賣點，但要先自己在你的資料上測。
- 不適合：想直接拿來聊天或呼叫工具的場景，這是基底模型，沒有對話格式；也不適合小團隊自架，官方估計 NVFP4／MXFP8 封裝後仍需約 1.71 TiB GPU 記憶體（EP16），另有約 437 GiB 的 Engram 表要放主機記憶體。事實問答為主的 Agent 也先避開，官方承認這是弱項。

## 今日收穫

我原本把「啟用參數少」等同於「好部署」。River-1-Base 的啟用參數只有 52.8B，但總參數 2.66T、權重檔約 5.32 TB（BF16），光是載入就要 16 卡以上的叢集。稀疏度省的是每個 token 的算力，不是記憶體；看到這類模型，先算總權重大小，再看啟用參數。

## 參考資料

- [Introducing River-1-Base（River AI 官方公告）：架構、訓練、benchmark、授權與限制](https://river.ai/river-1-base)
- [riverai-org/River-1-Base（Hugging Face）：規格、checkpoint 格式、服務需求、授權](https://huggingface.co/riverai-org/River-1-Base)
- [River AI Pricing：推論與訓練計價頁（價格由 JavaScript 載入）](https://river.ai/pricing)

---
title: "模型卡｜Gemini Decision 2"
date: 2026-12-17
category: daily
type: digest
tags: [ai-agent, model-release, daily, google, model-family-gemini]
lang: zh-TW
description: "Google 推出第二代決策模型 Gemini Decision 2：價格不變、延遲降到 120–170ms、Artificial Analysis Decision Index 從 66 升到 79 並列第一"
tldr: "Gemini Decision 2（gemini-decision-2）：2026-12-15 上線，256K context、input $0.10／output $0 per 1M tokens 與前代相同，端到端延遲 120–170ms。Artificial Analysis Decision Index 79 分（前代 66），與 Fastino GLiDE v1.3 並列第一；分數出自 Google 公告表，需留意是否為官方自測。"
series:
  name: "AI Model Tracker"
  order: 132
glossary:
  - term: "決策模型（Decision Model）"
    def: "一種只對固定選項打機率分數、不逐字生成文字的專用模型，用於是非判斷、分類路由、評分等有限選項任務"
---

> :globe: [English version](/posts/daily/2026-12-17-model-google-gemini-decision-2-en)

## 模型資訊

| 項目 | 值 |
|---|---|
| Model ID | `gemini-decision-2` |
| 廠商 | Google（Google DeepMind） |
| 參數量 | 未公開 |
| Context Window | 256K tokens（單次請求） |
| Input 定價 (USD/1M tokens) | $0.10 |
| Output 定價 (USD/1M tokens) | $0.00（不產生輸出 token，故不計費） |
| 開源 | 否 |
| 發布日 | 2026-12-15 |
| 官方公告 | [Google Blog：Gemini Decision 2](https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-decision-2/) |
| 家族 | Gemini Decisions API（承接 Gemini Decision 1 的決策模型線） |

## 能力亮點

- **Artificial Analysis Decision Index 79 分**，比 Gemini Decision 1 的 66 分高 13 分，與 Fastino 的 GLiDE v1.3 並列第一（Google 公告表）
- **端到端 API 延遲降到 120–170ms**，官方說比 Gemini Decision 1 更快；第三方報導引用的平均值為每題 123ms（前代 211ms）
- **原生多模態與 256K 長上下文**：文字、圖片、音訊、影片、PDF 都能當共用輸入，一次請求可對同一份輸入問數百題是非、選擇或評分題
- **三項實用改進**：長文件與對話紀錄的規則檢查、圖片與影片判斷（例如 agent 點擊前先確認畫面狀態）、agent 的工具選擇與路由

## Benchmark 表現

| Benchmark | Gemini Decision 2 | 前代 Gemini Decision 1 | 競品 |
|---|---|---|---|
| Artificial Analysis Decision Index | 79 | 66 | Liquid d1.3-ultra 76；Perplexity Decider v1.3 70；TypeSafe Jev 1.14 66 |
| LongBench v2 | 64.0% | 公告表未逐欄取得 | 公告表未逐欄取得 |
| MMLU-Pro | 82.8% | 公告表未逐欄取得 | 公告表未逐欄取得 |
| Video-MME（無字幕） | 84.0% | 公告表未逐欄取得 | 公告表未逐欄取得 |
| When2Call | 91.8% | 公告表未逐欄取得 | Liquid d1.3-ultra 92.9% |
| RewardBench 2 | 84.0% | 公告表未逐欄取得 | Liquid d1.3-ultra 85.5% |

:warning: Google 公告的完整評測表是圖片，我只拿到第三方（MLQ.ai）轉述的欄位，因此「前代」欄中除 Decision Index 以外都標為未取得，沒有補猜。Decision Index 的 79 分是 Google 公告表引用的數字，我沒有查到 Artificial Analysis 自己的頁面確認，等外部複現。另外 Google 公告列出的是「並列第一」，不是單獨領先。

## 與前代/競品比較

比前代進步最大的是準確度與速度同時往上：Decision Index 66 → 79，而價格完全沒動（$0.10／$0）。這等於在不加價的前提下換了一個更準的模型。Google 公告指出最大的進步在多步推理、256K 長上下文、rubric 評分、多語言與原生多模態。

跟競品比，贏在多模態與長上下文：MLQ.ai 轉述的公告表顯示 Decision 2 在 LongBench v2、MMLU-Pro、Global-MMLU-Lite（89.4%）、MMMU-Pro（70.9%）、Video-MME 領先。輸在幾個純文字專項：Liquid d1.3-ultra 在 RewardBench 2（85.5% 對 84.0%）和 When2Call（92.9% 對 91.8%）較高，Perplexity Decider v1.3 在 Amazon ESCI 以 62.8% 領先。整體是「總分並列第一，單項各有勝負」。

定價策略是維持不動。前代發布時，Artificial Analysis 曾把 Decision 1 排在中位，現在 Decision 2 靠準確度把排名拉到頂端，競爭點從價格移到準確度與延遲。

## 對 Agent 開發的意義

決策模型把 agent 裡「有限選項判斷」的節點從生成式 LLM 手上拿走。Google 公告提到的 agent 用法有三種：點擊前驗證畫面狀態、判斷何時呼叫工具或升級到更深的推理、以及把候選文件或商品在單次請求裡重排。

- 如果你在做路由層：把「這個請求交給哪個模型」改成 choice 題，用信心分數設門檻，低信心就升級到大模型或轉人工
- 如果你在做文件或通話審查：一份 PDF、一段音訊對上多條規則，共用輸入只計費一次，音訊不必先過語音轉文字
- 如果你在做 RAG：用單次請求重排候選文件，取代多次生成式相關性判斷
- 不適合：需要產生文字、多輪對話或思考鏈的任務；另外 Google Cloud 端的 Gemini for business 目前是 public preview，正式環境要自己評估

## 今日收穫

決策模型從 11 月首發到 12 月第二代只隔約一個月，價格不動、分數升 13 分，說明這個類別的競爭已經從「有沒有」進到「準不準、多快」。要注意的是這個分數我只在 Google 公告與第三方轉述裡看到，採用前仍要用自己的資料跑一次，因為上一代 Decision 1 就出現過官方評測與獨立評測落差。

## 參考資料

- [Google Blog：Gemini Decision 2 — A frontier decision model（官方公告）](https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-decision-2/)
- [MLQ.ai：Google DeepMind releases Gemini Decision 2 with 120-170 ms latency（轉述公告評測表）](https://mlq.ai/news/google-deepmind-releases-gemini-decision-2-at-120-170ms-latency-scoring-79-on-artificial-analysis-index/)
- [TokenPost：Google DeepMind Announces Gemini Decision 2（每題平均延遲 123ms 對 211ms）](https://www.tokenpost.com/news/technology/76300)
- [Google Developers on X：Gemini Decision 2 發布貼文](https://x.com/googledevs/status/2132957631488925981)
- [Gemini Decision 1 模型卡（本站前代）](/posts/daily/2026-11-13-model-google-gemini-decision-1)

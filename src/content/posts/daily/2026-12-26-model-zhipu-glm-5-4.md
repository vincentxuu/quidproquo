---
title: "模型卡｜GLM-5.4"
date: 2026-12-26
category: daily
type: digest
tags: [ai-agent, model-release, daily, zhipu, model-family-glm]
lang: zh-TW
description: "Z.ai 把 GLM-5.4 的權重放上 Hugging Face——首個 Loop Transformer 旗艦，同一組 28 層跑兩遍，約 754B 參數、1M context，API 價格與 GLM-5.3 相同"
tldr: "GLM-5.4（zai-org/GLM-5.4）權重於 2026-12-23 上 Hugging Face：約 754B 參數、1M context、最大輸出 128K，API 每百萬 token 輸入 $1.40、輸出 $4.40，與 GLM-5.3 同價；官方說同一組 28 層迴圈跑兩遍，智力相當於 2T–3T 參數模型。官方沒給數字表，第三方 Artificial Analysis 智力指數 42（GLM-5.3 為 32）。"
series:
  name: "AI Model Tracker"
  order: 150
glossary:
  - term: "Loop Transformer"
    def: "讓一組權重共享的層重複執行多遍、逐步修正隱藏狀態的架構，不增加參數就能加深網路"
  - term: "GLM"
    def: "智譜 Z.ai 的通用語言模型家族，GLM-5 系列主打 Agent 與程式能力"
---

> :globe: [English version](/posts/daily/2026-12-26-model-zhipu-glm-5-4-en)

## 模型資訊

| 項目 | 值 |
|---|---|
| Model ID | `glm-5.4`（Z.ai API）；`zai-org/GLM-5.4`（Hugging Face，權重為 mxfp8） |
| 廠商 | Z.ai（智譜） |
| 參數量 | 約 754B（Hugging Face safetensors 合計 753,985,860,610；活躍參數官方未公開） |
| Context Window | 1M tokens；最大輸出 128K tokens |
| Input 定價 (USD/1M tokens) | $1.40（cached input $0.26） |
| Output 定價 (USD/1M tokens) | $4.40 |
| 開源 | 是（Hugging Face 授權欄標 other，自訂授權，條款本次未讀） |
| 發布日 | 官方 blog 標 2026-11-23；API 於 2026-12-02 開放；權重 2026-12-23 上架 |
| 官方公告 | [Z.ai Blog：GLM-5.4](https://z.ai/blog/glm-5.4) |
| HuggingFace | [zai-org/GLM-5.4](https://huggingface.co/zai-org/GLM-5.4) |
| 家族 | GLM-5.x（前代見 2026-08-25 的 GLM-5.3 模型卡） |

輸入模態為文字、圖片、影片，輸出為文字。這是 GLM 旗艦第一次原生吃圖片與影片。

## 能力亮點

- **第一個 Loop Transformer 旗艦**：把 GLM-5 base 的 28 層拿來跑兩遍，第二遍修正第一遍的結果；不是從頭預訓練，而是用繼續訓練把既有 base 改成迴圈架構。官方說效果相當於 2T–3T 參數的模型，這個說法沒有附對照實驗，視為官方自述
- **三個為了壓部署成本做的改動**：每遍各自有逐 token 的閘門，避免隱藏狀態的尺度爆掉；第二遍重用第一遍選出的稀疏 KV，只多一個滑動視窗的快取；第二遍直接沿用第一遍的稀疏注意力索引，索引成本為零
- **30B 對照實驗**：同架構、同參數量，只多約 10% 總訓練算力，迴圈版在數學、科學推理與長 context 任務進步最大，多數 benchmark 的平均輸出長度少 10–14%。這是官方自己的小模型實驗，數字在圖裡，文字沒給
- **速度**：官方稱離峰最高 200 tokens/s，尖峰 70–80 tokens/s

## Benchmark 表現

官方 blog 與 API 文件沒有放數字表，所以下面都是第三方數字。

| Benchmark | GLM-5.4 | GLM-5.3 | 來源 |
|---|---|---|---|
| Artificial Analysis 智力指數（Max） | 42 | 32 | FriendliAI 引述 Artificial Analysis |
| Terminal-Bench 4.1 | 46.5% | 40.9% | 同上 |
| AutomationBench-AA | 69.4% | 62.2% | 同上 |
| Arena Code Arena WebDev | 1,688（#17／167） | 1,622（#37） | FriendliAI 引述 Arena，12-06 排名 |

:warning: 全部是第三方整理，不是 Z.ai 自測，也尚未看到獨立重現。同一份文章說 GLM-5.4 的 SWE-bench 結果當時還沒出來，Agent Arena Index 排第 33／75，沒有 WebDev 那麼突出。搜尋時另有幾個內容農場站列出 SWE-bench Verified 61.8% 之類的數字，來源不明、彼此矛盾，本卡不採用。

## 與前代/競品比較

跟 GLM-5.3 比，進步方向不同。GLM-5.3 是靠後訓練把 base 推到 Terminal-Bench 2.1 的 88.2；GLM-5.4 是動架構，同樣約 750B 級、同樣 1M context，加上原生視覺。Artificial Analysis 上每題成本差不多（$5.08 對 $5.01），但分數高 10 分，且每題輸出 token 少（79.4k 對 119k），符合官方說的「部分推理移進迴圈深度」。

弱點官方自己寫了：模型容易陷入過長的「馬拉松式思考」，這種反覆自我修正雖然提高準確度，但也拉長延遲與 token 用量。Fullstack 類型任務 GLM-5.3 反而略勝（1,625 對 1,617）。

定價完全沒動：輸入 $1.40、輸出 $4.40、cached input $0.26，跟 GLM-5.3 一樣。等於升級不加價，而且多了視覺輸入。這是官方定價頁數字；第三方平台（如 FriendliAI）可能另有折扣。權重釋出時程也有落差：blog 寫「完成必要的安全強化後再開源」，實際約三週後才上 Hugging Face。

## 對 Agent 開發的意義

這張卡的重點不是分數，而是「用推論時的重複計算換參數」開始進到旗艦等級。對 Agent 來說，迴圈加深的是單次前向的推理深度，不是多寫幾步 chain-of-thought，所以延遲與 token 的取捨跟一般 reasoning 模型不同，要自己量。

- 如果你在做前端、遊戲、3D 或 UI 截圖除錯的 coding Agent：GLM-5.4 的 WebDev 排名與原生圖片、影片輸入最有用，可以拿你自己的截圖任務對 GLM-5.3 跑 A/B
- 如果你要自架：754B 且為 mxfp8 權重，官方列的部署框架有 SGLang、vLLM、TokenSpeed、Transformers；README 沒給硬體需求，先別預設單機放得下
- 不適合：對尾延遲敏感的即時場景（官方承認會想太久），以及只有官方自述、沒有獨立數字就要拍板的決策；上線前至少跑過自己的任務集，並看每題 token 與回合數

## 今日收穫

以為 flagship 升級就是參數更大或後訓練更猛，GLM-5.4 是在不加參數、不加價的前提下，讓同一組層多算一遍。判斷這類模型值不值得換，看每題成本與每題 token，不看每百萬 token 單價，因為單價完全沒變。

## 參考資料

- [GLM-5.4: Toward Generalized Coding with Our First Loop Transformer（Z.ai Blog，架構、迴圈設計、限制、開源說明）](https://z.ai/blog/glm-5.4)
- [GLM-5.4 · Z.AI Developer Document（Model Code、1M context、128K 最大輸出、輸入模態）](https://docs.z.ai/guides/llm/GLM-5.4)
- [Pricing · Z.AI Developer Document（GLM-5.4 與 GLM-5.3 定價）](https://docs.z.ai/guides/overview/pricing)
- [zai-org/GLM-5.4 · Hugging Face（權重、部署框架、授權欄；倉庫 2026-12-23 初始提交）](https://huggingface.co/zai-org/GLM-5.4)
- [GLM-5.3 or GLM-5.4? Choosing the Right Model for your Agents（FriendliAI，引述 Artificial Analysis 與 Arena 數字）](https://friendli.ai/blog/glm-5.3-or-glm-5.4)
- [模型卡｜GLM-5.3（前代）](/posts/daily/2026-08-25-model-zhipu-glm-5-3)
- [模型卡｜GLM-5.3-Flash（同家族前代模型卡）](/posts/daily/2026-08-28-model-zhipu-glm-5-3-flash)

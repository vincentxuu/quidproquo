---
title: "模型卡｜Google MedGemma 2"
date: 2026-12-08
category: daily
type: digest
tags: [ai-agent, model-release, daily, google, model-family-gemma]
lang: zh-TW
description: "Google 把醫療開放模型 MedGemma 換到 Gemma 4 底座，兩種尺寸（26B MoE／E4B），主打原生 tool calling：查 FHIR、寫 Python 算臨床公式、引用來源作答"
tldr: "MedGemma 2 基於 Gemma 4，有 26B MoE（每 token 活躍 4B）與 E4B 兩種尺寸，權重在 Hugging Face 以 Health AI Developer Foundations 條款提供（需同意條款）。Google 自測顯示 AgentEHR F1 比 Gemma 4 的 26B MoE 高 31%（相對）、E4B 超過 2.5 倍，MedCalc-Bench E4B 準確率高 56%；官方明說不可直接用於臨床決策。"
series:
  name: "AI Model Tracker"
  order: 124
glossary:
  - term: "MedGemma"
    def: "Google 的醫療領域開放模型家族，以 Gemma 為底座，提供給健康 AI 開發者在自有基礎設施上微調與部署"
  - term: "FHIR"
    def: "Fast Healthcare Interoperability Resources，醫療資訊交換的標準格式與 API，電子病歷常用它查詢病人資料"
---

> :globe: [English version](/posts/daily/2026-12-08-model-google-medgemma-2-en)

## 模型資訊

| 項目 | 值 |
|---|---|
| Model ID | `google/medgemma-2-26B-A4B-it`、`google/medgemma-2-E4B-it`（Hugging Face repo 名稱；Google 沒有公布付費 API 的模型 ID） |
| 廠商 | Google（Google Research、Google DeepMind 等團隊） |
| 參數量 | 26B MoE（每 token 活躍 4B）；E4B（Effective 4B） |
| Context Window | 官方公告未寫。底座 Gemma 4 26B-A4B 的設定檔為 262,144 tokens，MedGemma 2 是否相同我們沒查到 |
| Input 定價 (USD/1M tokens) | 無官方 API 定價（開放權重，自行部署；Google Cloud Model Garden 上架，定價未公布） |
| Output 定價 (USD/1M tokens) | 同上 |
| 開源 | 是（開放權重，授權為 Health AI Developer Foundations 條款，非 Apache／MIT；HF 上需同意條款才能下載） |
| 發布日 | 2026-12-03（HF repo 建立於 2026-12-01） |
| 官方公告 | [Introducing MedGemma 2（Google Research Blog）](https://research.google/blog/introducing-medgemma-2-our-most-capable-open-model-for-health-ai-developers/) |
| HuggingFace | [google/medgemma-2-26B-A4B-it](https://huggingface.co/google/medgemma-2-26B-A4B-it)、[google/medgemma-2-E4B-it](https://huggingface.co/google/medgemma-2-E4B-it) |
| 家族 | Gemma 4（MedGemma 2 是醫療特化版；前代為 MedGemma 1 與 1.5） |

## 能力亮點

- 原生 tool calling：把 chain-of-thought 和結構化函式呼叫接在一起，模型能判斷何時缺資料、呼叫對的工具、跨多輪處理結果，定位是臨床 agent 的推理與編排核心
- 查病歷：在 AgentEHR（SQL 型電子病歷 benchmark）上，F1 比 Gemma 4 相對高 31%（26B MoE），E4B 超過 2.5 倍；MedAgentBench（虛擬 FHIR 電子病歷）相對準確率高 6%（26B MoE）與 9%（E4B）
- 算臨床公式：用寫 Python 的方式算，交給沙箱執行；MedCalc-Bench-Verified 子集上相對準確率比 Gemma 4 高 10%（26B MoE）與 56%（E4B）
- 引用來源：訓練成根據提供的院內指引或文獻作答並標出引用段落；Google 內部的 grounded 臨床問答 benchmark 上相對準確率高 5%（26B MoE）與 11%（E4B）

## Benchmark 表現

| Benchmark | MedGemma 2 的提升（相對 Gemma 4） | 前代 | 競品最強 |
|---|---|---|---|
| AgentEHR（SQL 電子病歷，F1） | 26B MoE +31%；E4B 超過 2.5 倍 | 對照 Gemma 4 | 公告未列 |
| MedAgentBench（FHIR 電子病歷） | 26B MoE +6%；E4B +9% | 對照 Gemma 4 | 公告未列 |
| MedCalc-Bench-Verified | 26B MoE +10%；E4B +56% | 對照 Gemma 4 | 公告未列 |
| 內部 grounded 臨床問答 | 26B MoE +5%；E4B +11% | 對照 Gemma 4 | 公告未列 |

:warning: 全部是 Google 自測，且只給相對提升的百分比，文字中沒有絕對分數，也沒有跟 MedGemma 1／1.5 或其他廠商模型的同口徑比較（公告只放與 Gemma 4 的長條圖，我們不引用讀圖得來的數字）。最後一列是內部 benchmark，外界無法複現。評測部分使用 Google 寫的輕量 harness，換 harness 結果可能不同。

## 與前代/競品比較

這次的對照基準是 Gemma 4 本身，不是 MedGemma 1.5。所以能確定的是：醫療後訓練相對底座有增益，而且 E4B 的增幅遠大於 26B MoE（AgentEHR 2.5 倍對 31%、MedCalc-Bench 56% 對 10%）。小模型原本在 tool 使用上基準低，進步空間大，這個差距要這樣讀，不代表 E4B 比 26B MoE 強。

跟前代比，最大變化是定位：Google 說 MedGemma 1 和 1.5 偏單純問答，2 開始面向工具工作流。跟競品的關係公告沒有講。第三方整理（我們前一份日報引用）指出它在 benchmark 上不及 Claude Opus 5、GPT-5.6 Sol 等前沿閉源模型，勝在能本地部署，這是二手說法，Google 公告裡沒有這個比較。

授權與成本方面沒有 API 定價可比；成本是硬體：26B MoE 16-bit 約 58 GB 推論記憶體，要單張 80 GB 以上 GPU（A100、H100）；E4B 16-bit 約 18 GB，單張 24 GB GPU 或 24 GB 以上記憶體的 MacBook Pro 可跑；4/8-bit 混合精度的 `.litertlm` 版約 4 到 5 GB，可在手機與桌機跑。

## 對 Agent 開發的意義

多數醫療 AI 的資料不能出院、出 VPC，所以「能在自己機器上跑、又會 tool calling」才是這個模型的價值。它不是通用 agent 模型的替代品，而是讓醫療資料留在本地的 agent 有一個可用的推理核心。

- 如果你在做病歷查詢或臨床資料 agent：先用 AgentEHR 和 MedAgentBench 的測法在自己的 FHIR／SQL schema 上重測。公告的提升是相對 Gemma 4 的數字，別直接當成可上線的準確率
- 如果你在做臨床計算（劑量、風險分數）：Google 的作法是模型寫 Python、由沙箱執行再驗證，不是讓模型心算。這個架構你也應該照做，並保留人工驗證
- 如果你在做離線或行動端應用：E4B 的 `.litertlm` 4-bit 版是主要選項，但只有 Google 自己的評測，實機延遲與準確率要自己量
- 不適合：任何直接影響診斷或治療決定的用途。官方免責聲明寫明輸出不應直接用於臨床診斷、病人管理、治療建議，需要開發者驗證與調整；授權也要先讀 Health AI Developer Foundations 條款與使用限制

## 今日收穫

多數人以為特化模型的賣點是「懂更多醫學知識」，MedGemma 2 的公告幾乎沒談知識測驗，三個主要 benchmark 全是 agent 工作：查病歷、算公式、引用來源。醫療這類高風險領域，特化的重點正在轉向「會不會正確用工具」，而不是「記得多少」。

## 參考資料

- [Introducing MedGemma 2: Our most capable open model for health AI developers（Google Research Blog）](https://research.google/blog/introducing-medgemma-2-our-most-capable-open-model-for-health-ai-developers/)
- [google/medgemma-2-26B-A4B-it · Hugging Face](https://huggingface.co/google/medgemma-2-26B-A4B-it)
- [google/medgemma-2-E4B-it · Hugging Face](https://huggingface.co/google/medgemma-2-E4B-it)
- [google/gemma-4-26B-A4B-it config.json（context 設定參考）](https://huggingface.co/google/gemma-4-26B-A4B-it/blob/main/config.json)
- [Health AI Developer Foundations terms of use](https://developers.google.com/health-ai-developer-foundations/terms)
- [2026-12-04 AI Agent 日報（MedGemma 2 簡介）](/posts/daily/2026-12-04-ai-agent-daily)

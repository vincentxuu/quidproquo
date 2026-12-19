---
title: "模型卡｜Nemotron-Labs Cascade-3 30B-A3B"
date: 2026-12-20
category: daily
type: digest
tags: [ai-agent, model-release, daily, nvidia, model-family-nemotron]
lang: zh-TW
description: "NVIDIA 開放權重的 30B MoE 程式 agent 模型 Cascade-3：只啟用約 3B 參數，Terminal Bench 2.1 拿 85.3、SWE Verified 75.7，靠近 1M 個環境與任務做強化學習"
tldr: "Nemotron-Labs Cascade-3-30B-A3B 於 2026-12-18 公布：總參數約 31.6B、啟用約 3B，OpenMDW 1.1 授權，設定檔上限 1,048,576 tokens。NVIDIA 自測 Terminal Bench 2.1 為 85.3、SWE Verified 為 75.7、Tau3 為 72.9，訓練用了近 100 萬個程式 agent 環境與任務。沒有官方 API 價格，技術報告尚未釋出。"
series:
  name: "AI Model Tracker"
  order: 143
glossary:
  - term: "Cascade RL"
    def: "NVIDIA Nemotron-Cascade 系列採用的分階段強化學習訓練方式，Cascade-3 再搭配多領域 on-policy 蒸餾（MOPD）"
---

> :globe: [English version](/posts/daily/2026-12-20-model-nvidia-nemotron-labs-cascade-3-en)

## 模型資訊

| 項目 | 值 |
|---|---|
| Model ID | `nvidia/Nemotron-Labs-Cascade-3-30B-A3B`（vLLM 範例的 served name 為 `nemotron-cascade-3`） |
| 廠商 | NVIDIA |
| 參數量 | 31,577,937,344（約 30B，來自 checkpoint index）；啟用約 3B |
| Context Window | 1,048,576 tokens（模型設定檔的上限；官方 vLLM 範例以此值啟動） |
| Input 定價 (USD/1M tokens) | 無官方 API 定價（開放權重，自行部署；第三方託管價格我沒有查到） |
| Output 定價 (USD/1M tokens) | 無官方 API 定價（同上） |
| 開源 | 是（OpenMDW License 1.1） |
| 發布日 | 2026-12-18 |
| 官方公告 | [NVIDIA Nemotron：Cascade-3 部落格](https://research.nvidia.com/labs/nemotron/nemotron-cascade-3/) |
| HuggingFace | [nvidia/Nemotron-Labs-Cascade-3-30B-A3B](https://huggingface.co/nvidia/Nemotron-Labs-Cascade-3-30B-A3B) |
| 家族 | Nemotron（Cascade 系列；由 NVIDIA-Nemotron-3-Nano-30B-A3B-Base 後訓練，與 Nemotron-Cascade 2 同一個 base） |

架構是 Mamba、MoE、注意力混合：52 層裡 23 層 Mamba、23 層 MoE、6 層注意力，128 個路由專家每個 token 選 6 個，另有 1 個共享專家。

## 能力亮點

- **程式 agent 為主軸**：NVIDIA 稱它是同級「best-in-class」，Terminal Bench 2.1 達 85.3、SWE Verified 達 75.7、NL2Repo 達 55.6
- **環境規模**：訓練時建了近 100 萬個環境與任務，涵蓋軟體工程、終端機操作、前端、資安與 3D 創作
- **訓練方法**：Cascade RL 加多領域 on-policy 蒸餾（MOPD）；細節要等「即將釋出」的技術報告
- **相容主流 agent 外殼**：模型卡列出支援 mini-swe-agent、Claude Code、OpenCode 與 OpenHands；有思考與非思考兩種模式（`enable_thinking`），vLLM 範例用 `qwen3_coder` 工具解析器

## Benchmark 表現

| Benchmark | Cascade-3 | 前代 | 競品（模型卡同表） |
|---|---|---|---|
| Terminal Bench 2.1 | 85.3 | 無（模型卡未列 Cascade 2） | Qwen4 35B-A3B 85.7；Qwen3.8 27B 73.0 |
| SWE Verified | 75.7 | 無 | Inkling2 Mini 26B-A5B（loop）79.2；Muse Glimmer-30B 76.0 |
| SWE Pro V1 | 59.4 | 無 | Qwen3.8 27B 61.7 |
| NL2Repo | 55.6 | 無 | Qwen4 35B-A3B 51.7 |
| Tau3 | 72.9 | 無 | Qwen3.8 27B 75.5 |
| HLE（無工具） | 15.4 | 無 | Qwen3.8 27B 30.0 |

全部是 NVIDIA 自測，評測用 mini-swe-agent 2.1.0／2.4.6 與 Claude Code 2.1.332，temperature 1.0、top_p 0.95。表中 Qwen4 35B-A3B 在多列顯示 —，是官方報告沒有該分數，不是 0。Terminal Bench 的版本很多（2.1、4.0、4.1），分數不能跨版本比。

## 與前代/競品比較

模型卡沒有列 Cascade-2 的數字，所以「比前代進步多少」我查不到，只能說它延續同一個 base 與訓練路線，重點從數學與競賽轉到程式 agent。

跟同表競品比，它在 Terminal Bench 2.1（85.3 對 Qwen4 的 85.7）與 NL2Repo（55.6 對 51.7）接近或領先，SWE Verified 則落後 Inkling2 Mini 的 79.2。輸得最明顯的是知識與推理：HLE 無工具只有 15.4，Qwen3.8 27B 是 30.0，LiveCodeBench v6 也是 84.2 對 90.3。也就是說，它是針對「在環境裡動手」調出來的，不是全能型。

定價面沒有 API 價格，成本是 GPU 與維運。3B 啟用參數的 MoE 在推論時成本低於 27B 稠密模型，但模型要載入約 31.6B 的權重，記憶體需求要照總參數算。

## 對 Agent 開發的意義

3B 啟用參數做到 Terminal Bench 85 這個水準，代表可以自己部署的小型程式 agent 模型已經能跑完整的終端機任務。官方也明講支援 Claude Code 與 OpenHands 外殼，換模型不必重寫外殼。

- 如果你在做自架程式 agent：可以用 vLLM 單卡啟動，接上 OpenHands 或 mini-swe-agent 試跑，先比對你自己的任務，不要只看表上分數
- 如果你在做需要資料不出機房的 CI 修復或程式碼審查：開放權重加 OpenMDW 授權是賣點，授權條款要自己讀過再用於商業產品
- 如果你的 agent 需要大量事實知識或長鏈推理：HLE 15.4 提醒這不是它的強項，考慮讓它只做執行、規劃交給較大的模型
- 不適合：沒有 GPU 預算、需要託管 API 的團隊；技術報告還沒出，訓練資料與污染檢查無法驗證

## 今日收穫

我原本以為程式 agent 的能力主要靠模型變大，這張卡的主張是靠「環境數量」：近 100 萬個可驗證的任務讓 3B 啟用的模型追上更大的對手。但這些都是 NVIDIA 自測，等技術報告與外部複現才算數。

## 參考資料

- [NVIDIA Nemotron：Nemotron-Labs Cascade-3 部落格（官方公告，2026-12-18）](https://research.nvidia.com/labs/nemotron/nemotron-cascade-3/)
- [Hugging Face：Nemotron-Labs-Cascade-3-30B-A3B 模型卡（架構、Benchmark、授權、vLLM 設定）](https://huggingface.co/nvidia/Nemotron-Labs-Cascade-3-30B-A3B)
- [Hugging Face：NVIDIA-Nemotron-3-Nano-30B-A3B-Base-BF16（base model）](https://huggingface.co/nvidia/NVIDIA-Nemotron-3-Nano-30B-A3B-Base-BF16)
- [OpenMDW License Agreement 1.1](https://openmdw.ai/license/1-1/)

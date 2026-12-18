---
title: "模型卡｜Mistral 5 Nano 與 Flash（NemoChonk）"
date: 2026-12-19
category: daily
type: digest
tags: [ai-agent, model-release, daily, mistral, model-family-mistral]
lang: zh-TW
description: "Mistral 與 NVIDIA 合作預訓練的開放權重 MoE：Nano 95.2B（啟用 6.7B）單張 H100 可跑，Flash 422.1B（啟用 24.1B）在 Artificial Analysis Intelligence Index 拿 40.4 分，兩者都是 1M context、API 價格低於 $0.60/M output"
tldr: "Mistral 5 Nano 與 Flash 於 2026-12-17 以預覽版釋出：Nano 95.2B 總參數、6.7B 啟用，Flash 422.1B 總參數、24.1B 啟用，皆為 1M token context、文字加圖片輸入。API 價格 Nano 輸入 $0.105、輸出 $0.30，Flash 輸入 $0.21、輸出 $0.60（每百萬 token）。Flash 的 Intelligence Index 為 40.4，與 DeepSeek V4.1 Flash 1214 的 40.6 幾乎持平。授權是改過的 MIT，年營收超過 10 億美元或經營模型託管服務者要另簽商業授權。"
series:
  name: "AI Model Tracker"
  order: 134
glossary:
  - term: "Mistral"
    def: "法國 AI 公司 Mistral AI 的模型家族，5 代預覽版以 NemoChonk 為代號"
---

> :globe: [English version](/posts/daily/2026-12-19-model-mistral-mistral-5-en)

## 模型資訊

兩個模型同一天釋出、共用同一份規格框架，所以放在同一張卡。

| 項目 | Mistral 5 Nano | Mistral 5 Flash |
|---|---|---|
| Model ID | API：`mistral-5-nano`（第三方報導）；HF：`mistralai/NemoChonk-Nano-95B-A7B-Preview` | API：`mistral-5-flash`（第三方報導）；HF：`mistralai/NemoChonk-Flash-422B-A24B-Preview` |
| 廠商 | Mistral AI（與 NVIDIA 透過 Nemotron Coalition 共同預訓練） | 同左 |
| 參數量 | 95.2B 總參數、6.7B 啟用（MoE） | 422.1B 總參數、24.1B 啟用（MoE） |
| Context Window | 1M tokens | 1M tokens |
| 模態 | 文字、圖片輸入，文字輸出 | 同左 |
| Input 定價 (USD/1M tokens) | $0.105（快取輸入 $0.0125） | $0.21（快取輸入 $0.025） |
| Output 定價 (USD/1M tokens) | $0.30 | $0.60 |
| 開源 | 是（Mistral 5 Ecosystem Open-Weight License，改過的 MIT，有營收與託管限制） | 同左 |
| 硬體需求 | 1 張 H100 或 H200（MXFP4 權重約 63 GB） | 8 張 H100、4 張 H200，或 2 張 B200／B300（權重約 258 GB） |
| 發布日 | 2026-12-17（預覽） | 2026-12-17（預覽） |
| 官方公告 | [Mistral 5. Nano and Flash](https://mistral.ai/news/mistral-5/) | 同左 |
| HuggingFace | [NemoChonk-Nano-95B-A7B-Preview](https://huggingface.co/mistralai/NemoChonk-Nano-95B-A7B-Preview) | [NemoChonk-Flash-422B-A24B-Preview](https://huggingface.co/mistralai/NemoChonk-Flash-422B-A24B-Preview) |
| 家族 | Mistral 5 | Mistral 5 |

API 的 Model ID 來自第三方報導，官方公告只寫「Mistral 5 Nano／Flash」，下單前請對照 Mistral 文件。

## 能力亮點

- Flash 在 Artificial Analysis Intelligence Index v5.0.2 拿 40.4 分，DeepSeek V4.1 Flash 1214（552B 總參數）是 40.6，Flash 用不到 DeepSeek 八成的總參數追平
- Nano 只啟用 6.7B 參數，Intelligence Index 35.7 分，高於 Inkling 2 Small（30.7）和 Qwen4 35B A3B（24.7）
- 兩者都有可調推理強度（Low／High／Max，預設 High），每個請求自己決定要多快或多準
- 兩者內建 3 token 的 MTP 投機解碼，推理服務用 Mistral 維護的 vLLM fork

## Benchmark 表現

以下數字來自 Mistral 在 Hugging Face 模型卡列出的 Artificial Analysis 評測，推理強度為 Max，不是我們自己跑的結果。

Flash：

| Benchmark | Flash | 前代／同級對照 | 競品最強 |
|---|---|---|---|
| Intelligence Index v5.0.2 | 40.4 | Amazon Ergo 38.0 | DeepSeek V4.1 Flash 1214 40.6 |
| Terminal-Bench 4.1 | 44.4 | GLM-5.3 40.9 | DeepSeek V4.1 Flash 1214 53.0 |
| CritPt v2 Hard | 53.5 | GLM-5.3 33.5 | Flash 最高（DeepSeek 42.0） |
| Coding Agent Index v2.1 | 43.1（Mistral Vibe） | GLM-5.3 40.1 | DeepSeek V4.1 Flash 1214 49.0 |
| Cyber Index v1（預備） | 65.0 | GLM-5.3 36.4 | Flash 最高（DeepSeek V4.1 Flash 1017 為 56.8） |

Nano：

| Benchmark | Nano | 對照 | 競品最強 |
|---|---|---|---|
| Intelligence Index v5.0.2 | 35.7 | Qwen4 35B A3B 24.7 | Qwen3.8-Flash-Next 28.2；Inkling 2 Small 30.7 |
| Terminal-Bench 4.1 | 32.8 | Qwen4 35B A3B 21.2 | Nano 最高 |
| AA-Omniscience 非幻覺率 | 82.4 | Inkling 2 Small 73.3 | Nano 最高 |
| Cyber Index v1（預備） | 64.4 | GLM-5.3-Flash 49.9 | Nano 最高 |

Mistral 自己的內部評測（200 個從 monorepo 取出、未進訓練集的 merged PR 改寫成編碼任務）說 Flash 解 77%、Mistral Large 4 是 60%。這是內部測試，沒有外部複現。

## 與前代/競品比較

跟十週前的 Mistral Large 4 比，進步最明顯的是效率：Mistral 說 Nano 在內部編碼評測上贏過 Large 4，速度快 15 倍以上，Flash 的總參數不到 Large 4 的一半。這些是官方說法，沒有公開可重算的對照表。

跟競品比，Flash 的位置很清楚：Intelligence Index 與 DeepSeek V4.1 Flash 1214 差 0.2 分，在 CritPt（物理推理）和 GDP.pdf 領先，但在 Terminal-Bench 4.1（44.4 對 53.0）和 Coding Agent Index（43.1 對 49.0）仍落後 DeepSeek。要純看終端機型 Agent 任務，DeepSeek 還是較強。

定價上 Flash 是 $0.21／$0.60，Nano 是 $0.105／$0.30，都是預覽期價格，Mistral 沒說正式版會不會調整。授權方面要特別注意：年營收超過 10 億美元、或經營模型託管服務的公司，必須另簽商業授權；內部測試與評測例外。

## 對 Agent 開發的意義

Nano 是這次最值得看的一個。6.7B 啟用參數、單張 H100 就能跑，又有 1M context 和圖片輸入，等於把「長 context 加多模態」的 Agent 放進自己機房的成本壓到很低。

- 如果你在做必須資料不出機房的 Agent（資安、金融、晶片設計）：Nano 的 Cyber Index 64.4 是預備數字，但單 GPU 部署門檻低，值得先在自己的任務上測
- 如果你在做編碼 Agent 且追求最高準確度：Flash 的 Coding Agent Index 低於 DeepSeek V4.1 Flash 1214，先拿自己的任務比過再決定
- 如果你在做託管服務或公司年營收超過 10 億美元：授權要另談，先確認法務再選型
- 不適合：需要穩定正式版的生產環境，兩者都標示 Preview

## 今日收穫

我原本以為「Nano」會是邊緣裝置級的小模型，實際是 95B 的資料中心模型，只是啟用參數小。判斷成本要看啟用參數和硬體需求，不能看名字；而且開放權重的授權條款正在變成選型的一項硬指標，不再只是 Apache 或 MIT 二選一。

## 參考資料

- [Mistral：Mistral 5. Nano and Flash（官方公告、定價）](https://mistral.ai/news/mistral-5/)
- [Hugging Face：NemoChonk-Nano-95B-A7B-Preview 模型卡（規格、Benchmark）](https://huggingface.co/mistralai/NemoChonk-Nano-95B-A7B-Preview)
- [Hugging Face：NemoChonk-Flash-422B-A24B-Preview 模型卡（規格、Benchmark）](https://huggingface.co/mistralai/NemoChonk-Flash-422B-A24B-Preview)
- [Hugging Face：Mistral 5 Ecosystem Open-Weight License（授權全文）](https://huggingface.co/mistralai/NemoChonk-Nano-95B-A7B-Preview/blob/main/LICENSE.md)
- [MLQ.ai：Mistral releases open-weight Mistral 5 Flash and Nano（發佈報導）](https://mlq.ai/news/mistral-releases-open-weight-mistral-5-flash-and-nano-with-1m-token-context)
- [OrcaRouter：Mistral 5 Is Out（API Model ID mistral-5-flash／mistral-5-nano 來源）](https://orcarouter.ai/blog/mistral-5-release-nano-flash)

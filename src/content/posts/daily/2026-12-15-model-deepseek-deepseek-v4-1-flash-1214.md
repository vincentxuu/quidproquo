---
title: "模型卡｜DeepSeek-V4.1-Flash-1214"
date: 2026-12-15
category: daily
type: digest
tags: [ai-agent, model-release, daily, deepseek, model-family-deepseek]
lang: zh-TW
description: "DeepSeek 把 V4.1-Flash 升到 1214 版：價格不動，靠平行工具呼叫縮短端到端時間，Terminal-Bench 4.1 從 39.2 升到 61.1，OSWorld V2.1 達 83.3"
tldr: "DeepSeek-V4.1-Flash-1214（API 名稱 deepseek-flash）：2026-12-14 上線，MIT 開源、1M context、最大輸出 384K，定價不變（尖峰 input $0.30／output $1.20，離峰減半）。Terminal-Bench 4.1 從 1017 版的 39.2 升到 61.1，OSWorld V2.1 從 74.9 升到 83.3，新增電腦操作能力。分數皆為官方自測。"
series:
  name: "AI Model Tracker"
  order: 131
glossary:
  - term: "DeepSeek V4.1"
    def: "DeepSeek 2026 年 9 月推出的模型世代，首發 Flash 版採 Causal Encoder-Decoder 架構，之後以 1017、1214 等日期版本持續更新"
---

> :globe: [English version](/posts/daily/2026-12-15-model-deepseek-deepseek-v4-1-flash-1214-en)

## 模型資訊

| 項目 | 值 |
|---|---|
| Model ID | `deepseek-flash`（API 呼叫用，現在由 DeepSeek-V4.1-Flash-1214 提供；HuggingFace repo 為 `deepseek-ai/DeepSeek-V4.1-Flash-1214`） |
| 廠商 | DeepSeek |
| 參數量 | 本版公告未重述（前代 V4.1-Flash 為 552B 總參數 MoE） |
| Context Window | 1,000,000 tokens（最大輸出 384K） |
| Input 定價 (USD/1M tokens) | 尖峰 $0.30（cache miss）／$0.006（cache hit）；離峰 $0.15／$0.003 |
| Output 定價 (USD/1M tokens) | 尖峰 $1.20；離峰 $0.60 |
| 開源 | 是（MIT） |
| 發布日 | 2026-12-14 |
| 官方公告 | [DeepSeek API Docs：Change Log](https://api-docs.deepseek.com/updates/) |
| HuggingFace | [deepseek-ai/DeepSeek-V4.1-Flash-1214](https://huggingface.co/deepseek-ai/DeepSeek-V4.1-Flash-1214) |
| 家族 | DeepSeek V4.1（前代為 V4.1-Flash-1017） |

## 能力亮點

- Terminal-Bench 4.1 從 1017 版的 39.2 升到 61.1，Terminal-Bench Science 0.1 從 11.3 升到 46.5
- 總輸出長度與 1017 版相近，但改用平行工具呼叫，減少等待工具結果的次數，端到端任務時間明顯縮短
- 電腦操作（Computer Use）大幅進步：OSWorld V2.1 從 74.9 升到 83.3，可在背景讀螢幕、執行一連串操作；支援 DeepSeek Harness、Codex、Claude Code、OpenCode 等框架
- 從零建立完整專案、kernel 撰寫與基礎設施設計能力增強；官方也提到，此版由 NVIDIA 與 Ascend 950DT GPU 共同訓練

## Benchmark 表現

| Benchmark | 1214 | 前代 (1017) | 競品最強 |
|---|---|---|---|
| Terminal-Bench 4.1 | 61.1 | 39.2 | Kimi K3.1 Pro 68.2 |
| Terminal-Bench Science 0.1 | 46.5 | 11.3 | GPT 6.2 Sol 67.1 |
| SWE-sweep | 13.1 | 4.9 | GPT 6.2 Sol 11.6 |
| OSWorld V2.1 | 83.3* | 74.9* | Claude Opus 5.5 87.2* |
| THU-ResearchMath | 65.7 | 42.7 | GPT 6.2 Sol 86.2 |

:warning: 以上為 DeepSeek 自測，尚無獨立複現。程式 agent 分數用 Claude Code harness 跑；OSWorld V2.1 標 * 的分數是在官方離線子集（82 題、無網路）上自跑，未標的取自各家官方報告。THU-ResearchMath 是清華大學的 65 題私有研究級數學題。

## 與前代/競品比較

跟 1017 版比，進步最大的是長流程任務：Terminal-Bench Science 0.1 多 35.2 分，THU-ResearchMath 多 23 分。這兩項在 1017 版都偏弱，1214 版補得最多。

跟競品比，贏在 SWE-sweep（13.1，高於 GPT 6.2 Sol 的 11.6 與 Claude Opus 5.5 的 10.1），Terminal-Bench 4.1 的 61.1 高於 Minimax M4（56.6），但略低於 GPT 6.2 Sol（61.5）、Claude Opus 5.5（66.4）與 Kimi K3.1 Pro（68.2）。輸在研究級數學：65.7 對 GPT 6.2 Sol 的 86.2、Claude Opus 5.5 的 81.3。官方自己也說整體仍落後頂尖閉源模型。

定價沒有變：$0.15/$0.60（離峰）、$0.30/$1.20（尖峰），舊名 `deepseek-v4-flash` 與 `deepseek-v4-flash-vision-exp` 仍可呼叫，但已改由 1214 版服務、按 Flash 計價。等於分數大漲不加價。

## 對 Agent 開發的意義

這次的重點是「時間」而不是單純分數。官方的 Pareto 圖把表現與牆鐘時間放在一起看，平行工具呼叫讓同樣的輸出長度跑得更快。

- 如果你在做 coding agent：工具呼叫彼此獨立時，可以讓模型一次發多個，harness 要能平行執行並一次回傳結果，否則拿不到這個速度
- 如果你在做電腦操作或桌面自動化 agent：OSWorld V2.1 83.3 讓開源權重模型接近 Claude Opus 5.5 的 87.2，可以拿來當低成本的背景執行選項，但要先限縮權限、給明確指示
- 如果你的任務是研究級數學或科學推理：THU-ResearchMath 與 Terminal-Bench Science 都明顯落後 GPT 6.2 Sol，不建議直接換掉
- 不適合：把官方自測數字當成採購依據；先在自己的任務集上量。

## 今日收穫

我原本以為日期版本更新只是小修，這次的官方說明卻把「端到端時間」放進主要訴求。評估 agent 模型時，除了分數與單價，還要看完成一件事要等多久。

## 參考資料

- [DeepSeek API Docs：Change Log（2026-12-14 DeepSeek-V4.1-Flash-1214 Update）](https://api-docs.deepseek.com/updates/)
- [DeepSeek API Docs：Models & Pricing（定價、context、尖峰時段）](https://api-docs.deepseek.com/quick_start/pricing/)
- [Hugging Face：deepseek-ai/DeepSeek-V4.1-Flash-1214（README、benchmark 表、授權）](https://huggingface.co/deepseek-ai/DeepSeek-V4.1-Flash-1214)
- [本站模型卡：DeepSeek-V4.1-Flash](/posts/daily/2026-09-12-model-deepseek-deepseek-v4-1-flash)

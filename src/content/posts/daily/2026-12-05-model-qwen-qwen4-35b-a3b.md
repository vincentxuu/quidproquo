---
title: "模型卡｜Qwen4-35B-A3B"
date: 2026-12-05
category: daily
type: digest
tags: [ai-agent, model-release, daily, qwen, model-family-qwen]
lang: zh-TW
description: "阿里通義千問開放 Qwen4 世代首款開源權重模型 Qwen4-35B-A3B——35B 參數僅約 3B 活躍、1M context、Apache-2.0 授權，DeepSWE 從前代 dense 27B 的 42.2 分跳到 61.8，但 GPQA 反而輸給前代"
tldr: "Qwen4-35B-A3B：35B 總參數僅約 3B 活躍（另加 20.5B N-gram embedding 與 2B MTP head），1M native context、Apache-2.0 開源權重、官方 API 定價尚未公布；對照 dense 版 Qwen3.8-27B，DeepSWE v1.1 從 42.2 分跳到 61.8、Terminal Bench 4.1 從 5.6 分跳到 21.2，但 GPQA 反而從 89.2 分降到 86.9。"
series:
  name: "AI Model Tracker"
  order: 121
glossary:
  - term: "A3B"
    def: "Qwen 系列 MoE 模型的命名慣例：總參數規模後方加 Activated 參數數字，例如 35B-A3B 指 350 億總參數中每個 token 只會啟用約 30 億參數"
---

> :globe: [English version](/posts/daily/2026-12-05-model-qwen-qwen4-35b-a3b-en)

## 模型資訊

| 項目 | 值 |
|---|---|
| Model ID | `Qwen/Qwen4-35B-A3B`（HuggingFace）；QwenCloud API 呼叫名稱 `qwen4-35b-a3b` |
| 廠商 | 阿里巴巴（Alibaba，通義千問 Qwen 團隊） |
| 參數量 | 35B 總參數，約 3B 活躍／token（Hugging Face 官方部落格另標約 3.8B，含 MTP）；另加 20.5B N-gram Embedding 與 2B MTP head，檔案總計約 57B |
| Context Window | 1,048,576 tokens（1M，原生） |
| Input 定價 (USD/1M tokens) | 官方 QwenCloud API 定價尚未公布；第三方託管商（OpenRouter）標準報價最低 $0.04 |
| Output 定價 (USD/1M tokens) | 官方尚未公布；第三方託管商標準報價最低 $0.30 |
| 開源 | 是（Apache-2.0） |
| 發布日 | 2026-12-04 |
| 官方公告 | [Qwen 官方 X 公告](https://x.com/Alibaba_Qwen/status/2128672205282435077)、[Hugging Face 官方部落格](https://huggingface.co/blog/qwen4) |
| HuggingFace | [Qwen/Qwen4-35B-A3B](https://huggingface.co/Qwen/Qwen4-35B-A3B) |
| 家族 | Qwen 4.x（繼 2026-11-16 的閉源旗艦 Qwen4-Max 之後，首款開放權重的 Qwen4 模型，同架構不同開放程度） |

## 能力亮點

- Agentic coding／終端操作大幅進步：Terminal Bench 4.1 從前代 dense 版 Qwen3.8-27B 的 5.6 分跳到 21.2 分（近 4 倍）；DeepSWE v1.1 從 42.2 分跳到 61.8 分
- 用 20.5B 參數的 N-gram embedding table 查表取代部分計算：llama.cpp 預設把這張表留在硬碟（lazy mode），4-bit 量化版因此只需約 21.9GB 記憶體即可運行，遠低於對應 57B 參數檔案的體積
- 2B 參數的 MTP（Multi-Token Prediction）草稿頭可一次猜測多個 token 再由主模型驗證：Hugging Face 官方測試在 Apple M5 用 llama.cpp 4-bit、3 個草稿 token 時生成速度提升約 22%
- vLLM 部署下單一請求可達每秒約 330 token、64 並發請求時伺服器整體可撐住每秒約 2,660 output token

## Benchmark 表現

| Benchmark | Qwen4-35B-A3B | 前代 (Qwen3.8-27B dense) | 競品 |
|---|---|---|---|
| DeepSWE v1.1 | 61.8 | 42.2 | Inkling 2 Mini 48.2 |
| Terminal Bench 4.1 | 21.2 | 5.6 | Inkling 2 Mini 5.6 |
| APEX Agents v1.1 | 59.0 | 47.5 | Inkling 2 Mini 50.9 |
| GPQA | 86.9 | 89.2（Qwen3.8-27B 勝出） | Inkling 2 Mini 86.9（打平） |
| FrontierCode | 16.1 | — | Qwen3.8-Flash-Next（125B）27.1 |

以上均為 Alibaba 官方公告引用的分數：DeepSWE、Terminal Bench 4.1、FrontierCode 等引自 Artificial Analysis，APEX Agents 引自 Mercor leaderboard；GPQA 為 Alibaba 自測。尚無獨立媒體完整複測全部 12 項。

## 與前代/競品比較

跟 dense 版 Qwen3.8-27B 比，Alibaba 官方圖表 12 項測試中贏 10 項、平 1 項（Chartography）、輸 1 項（GPQA，86.9 比 89.2）。進步最大的是 agentic coding：DeepSWE v1.1 多拿 19.6 分、Terminal Bench 4.1 多拿 15.6 分，代表模型在「連續多輪操作終端、修 bug」這類任務上進步明顯，而純知識問答（GPQA）反而退步，暗示這次訓練資源更往 agentic 任務傾斜。

跟同架構但大 3.5 倍的 Qwen3.8-Flash-Next（125B）比，12 項測試打成 6 比 6：Qwen4-35B-A3B 贏在 DeepSWE、NL2Repo（整套專案生成）、AutomationBench、HealthBench Professional、Chartography、VideoIndex，輸在 Terminal Bench、FrontierCode（16.1 比 27.1）與三項「專業工作」測試（Work360、APEX Agents、AA-Briefcase）。Alibaba 說它「以約三分之一的大小打平 Flash-Next」，照這份圖表算是成立——是打平，不是打贏。

定價上，Alibaba 官方 QwenCloud API 定價尚未公布，但開放權重讓第三方（OpenRouter 上的 AkashML、Alibaba Cloud Int.、Prime Intellect 等）當天就能上架，標準報價低至 input $0.04／output $0.30 每百萬 tokens，遠低於同家族旗艦 Qwen4-Max 的 $1.50／$4.50。這也補上一個落差：Qwen3.5、Qwen3.6 都有 35B-A3B 規格，Qwen3.8 這一代卻跳過直接上 125B 的 Flash-Next，Qwen4 把這個「能在家裡跑」的中型規格補回來。

## 對 Agent 開發的意義

如果你在做需要長文件分析、企業知識庫問答的 agent：1M 原生 context window 加 Apache-2.0 可自架，代表不必再透過雲端 API 把整份合約或知識庫送出去，35B-A3B 的規模（4-bit 量化後約 22GB 記憶體）可以直接在自己機器上跑。

如果你在做 coding agent 或需要操作終端機的 agent：Terminal Bench 4.1 的跳幅（5.6→21.2）是這次最大的進步，值得優先評估能不能取代現有用在「多輪 shell 操作＋修 bug」場景的模型。

不適合：需要頂尖學術知識問答的場景（GPQA 反而輸給自家前代 dense 27B 版本）；也不適合要跟真正旗艦等級 agent 比「專業工作流程」（Work360、APEX Agents、AA-Briefcase 三項都輸給 125B 的 Flash-Next），這些場景還是該用 Qwen4-Max 或其他旗艦模型。

## 今日收穫

Qwen3.5、Qwen3.6 都有 35B-A3B 規格，Qwen3.8 這一代卻跳過直接上 125B 的 Flash-Next，一度以為「中型可自架規格」已經被放棄；Qwen4-35B-A3B 把它補回來，而且用的是跟閉源旗艦 Qwen4-Max 完全相同的架構（QSA＋Gated DeltaNet＋N-gram Embedding），只是開放程度與參數規模不同。這打破了「旗艦與開源版本必須走不同技術路線」的預設——開源與否現在更像是商業決策，而非技術能力的天花板。

## 參考資料

- [Qwen 官方 X 公告](https://x.com/Alibaba_Qwen/status/2128672205282435077)
- [Hugging Face 模型卡：Qwen/Qwen4-35B-A3B](https://huggingface.co/Qwen/Qwen4-35B-A3B)
- [Hugging Face 官方部落格：Welcome Qwen 4](https://huggingface.co/blog/qwen4)
- [Qwen4-35B-A3B Is Out — 完整 12 項 benchmark 逐項解讀](https://gnana70.medium.com/qwen4-35b-a3b-is-out-35b-is-back-with-a-20b-n-gram-table-and-a-1m-token-context-3fd12cbd4766)
- [MLQ.ai：Alibaba releases open Qwen4-35B-A3B model that can run on a 24 GB Mac](https://mlq.ai/news/alibaba-releases-open-qwen4-35b-a3b-model-that-can-run-on-a-24-gb-mac)
- [OpenRouter：Qwen4 35B A3B API Pricing & Providers](https://openrouter.ai/qwen/qwen4-35b-a3b)

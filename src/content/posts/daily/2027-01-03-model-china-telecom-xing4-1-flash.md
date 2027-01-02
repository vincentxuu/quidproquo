---
title: "模型卡｜Xing4.1-Flash"
date: 2027-01-03
category: daily
type: digest
tags: [ai-agent, model-release, daily, china-telecom, model-family-xing]
lang: zh-TW
description: "中國電信開源 Xing4.1-Flash——285B 總參數、每 token 啟用 17B、原生 1M context、Apache-2.0，用 8,192 張昇騰 910C 訓練，作者自測 SWE-Bench ProMax 65.6 高於 GLM-5.3 的 61.8"
tldr: "Xing4.1-Flash 是中國電信 XingChen-AGI 12 月底開源的 MoE 模型：285B 總參數、17B 啟用、原生 1M context、Apache-2.0，全程在 8,192 張昇騰 910C＋MindSpore 上訓練。廠商自測 SWE-Bench ProMax 65.6（GLM-5.3 為 61.8）、CyberGym 89.8，但 DeepSWE、MMLU-Pro 與 IMOAnswerBench 略輸對照模型；官方沒有托管 API 定價，BF16 權重約需 8×80 GB。"
series:
  name: "AI Model Tracker"
  order: 156
glossary:
  - term: "Xing"
    def: "中國電信人工智慧科技有限公司開發的大型語言模型家族，前身為 TeleChat，Xing4.1 是 Xing4 系列的升級版"
  - term: "IndexShare"
    def: "讓相鄰多層共用同一組稀疏注意力 Top-K 索引的機制，Xing4.1-Flash 每 4 層共用一組，把索引器的執行次數減少 75%"
---

> :globe: [English version](/posts/daily/2027-01-03-model-china-telecom-xing4-1-flash-en)

## 模型資訊

| 項目 | 值 |
|---|---|
| Model ID | `XingChen-AGI/Xing4.1-Flash` |
| 廠商 | 中國電信人工智慧科技有限公司（China Telecom Artificial Intelligence Technology） |
| 參數量 | 285B 稀疏 MoE，每 token 啟用 17B |
| Context Window | 1M tokens（原生設定） |
| Input 定價 (USD/1M tokens) | 未公開（官方只釋出權重，未列托管 API 定價） |
| Output 定價 (USD/1M tokens) | 未公開（同上） |
| 開源 | 是（Apache-2.0） |
| 發布日 | 2026-12-30（HuggingFace 倉庫建立日） |
| 官方公告 | [GitHub：XingChen-AGI/Xing4.1-Flash](https://github.com/XingChen-AGI/Xing4.1-Flash) |
| HuggingFace | [XingChen-AGI/Xing4.1-Flash](https://huggingface.co/XingChen-AGI/Xing4.1-Flash) |
| 家族 | Xing 系列（前身 TeleChat，前一張卡為 Xing4.0-29B-A4B） |

## 能力亮點

- 訓練全程用 8,192 張昇騰 910C 加 MindSpore 框架，官方說模型是依 910C「矩陣算力強、向量算力相對受限」的特性從頭設計，不是把既有模型搬過去
- 注意力結構是 MLA＋DSA＋IndexShare：每 4 層共用一組 Top-K 索引，索引器在一組內的執行次數少 75%，換來 1M 原生 context 的長序列效率
- 寬而淺的網路（45 層、hidden size 4096）提高矩陣乘法的運算密度；自訂詞表針對 agent 與程式碼語料，壓縮率在 agent 場景提升 16%、程式碼場景提升 23%
- 廠商自測 SWE-Bench ProMax 65.6、SWE-Bench Science 56.3、CyberGym 89.8，並宣稱在 Codex、OpenCode、Pi、Claude Code、WorkBuddy 等主流 agent harness 上相容

## Benchmark 表現

| Benchmark | Xing4.1-Flash | DeepSeek-V4.1-Flash-1017 | GLM-5.3 |
|---|---|---|---|
| SWE-Bench ProMax（內部評測） | 65.6 | 45 | 61.8 |
| SWE-Bench Science（內部評測） | 56.3 | 30 | 42.9 |
| Terminal-Bench 4.1（AA 榜單） | 50 | 32.3 | 40.9 |
| DeepSWE v1.1 | 73.5 | 74.3 | 66.9 |
| CyberGym | 89.8 | 84.8 | 82.8 |
| Toolathlon | 78.09 | 77.14 | 73 |
| MMLU-Pro | 86.8 | 87.8 | 88 |
| IMOAnswerBench-Verified | 94 | 95.25 | 75.25 |

除標注「AA 榜單」的項目來自 Artificial Analysis 公開榜單外，其餘皆為廠商內部評測，需等外部複現。對照模型是 DeepSeek-V4.1-Flash-1017，不是 12 月中的 1214 版；DeepSWE 與 Toolathlon 裡部分對照分數直接取自對方技術報告，harness 與設定不一定相同。

## 與前代/競品比較

跟同廠商前一張卡 Xing4.0-29B-A4B 比，規模從 29B 總參數、4B 啟用拉到 285B、17B 啟用，context 從 256K 升到 1M。兩代用的 benchmark 版本不同，分數不能直接相減，能比的是定位：4.0 證明昇騰能訓出小模型，4.1 把同一套路推到旗艦級 MoE。

跟對照的兩個模型比，Xing4.1-Flash 贏在 agent 與程式碼：SWE-Bench ProMax 領先 GLM-5.3 3.8 分、領先 DeepSeek-V4.1-Flash-1017 20.6 分。輸在通用知識與數學：MMLU-Pro 落後 GLM-5.3 1.2 分，IMOAnswerBench 落後 DeepSeek 1.25 分，DeepSWE 也只差 0.8 分。這些差距多在誤差範圍內，但「全面領先」的說法不成立。

定價上沒有變化可談：官方只釋出權重，沒有列托管 API 價格，想用就得自己部署。

## 對 Agent 開發的意義

權重是 Apache-2.0，可商用、可改，這點對要自架 coding agent 的團隊最實際。但 285B 總參數在 BF16 下光權重就要約 8×80 GB，官方的服務範例用 `--tensor-parallel-size 8`，1M context 還要再加記憶體。

- 如果你在做 coding agent 或資安自動化：SWE-Bench ProMax 與 CyberGym 的自報分數值得拿自己的任務集驗證，先用相同 harness 跑幾十題再決定要不要換
- 如果你要在非 NVIDIA 硬體上部署：官方提供 vLLM-Ascend 部署指南與 vLLM 外掛，SGLang 支援則還在 PR 階段（#63234），要從原始碼編譯
- 不適合：沒有 8 卡級 GPU 的小團隊，以及重視通用知識問答或數學的場景（這兩項沒有領先）

## 今日收穫

以為國產晶片訓練只是「能訓出來」的展示，Xing4.1-Flash 把重點換成架構配合硬體：因為 910C 的向量算力吃緊，才選寬而淺的網路、用 IndexShare 省索引器。模型設計開始反過來遷就晶片特性，這和過去「先設計模型、再找硬體」的順序相反。

## 參考資料

- [XingChen-AGI/Xing4.1-Flash（HuggingFace 模型頁與 README）](https://huggingface.co/XingChen-AGI/Xing4.1-Flash)
- [XingChen-AGI/Xing4.1-Flash（GitHub）](https://github.com/XingChen-AGI/Xing4.1-Flash)
- [技術報告（HuggingFace Papers 2611.22115）](https://huggingface.co/papers/2611.22115)
- [xing4-vllm-plugin（vLLM 外掛）](https://github.com/XingChen-AGI/xing4-vllm-plugin)
- [SGLang PR #63234（Xing4.1 支援）](https://github.com/sgl-project/sglang/pull/63234)
- [GLM-5.3 官方技術報告（Z.ai）](https://z.ai/blog/glm-5.3)
- [模型卡｜Xing4.0-29B-A4B](/posts/daily/2026-09-18-model-china-telecom-xing4-0-29b-a4b)

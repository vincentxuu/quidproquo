---
title: "模型卡｜Muse Glimmer 1.5"
date: 2026-12-21
category: daily
type: digest
tags: [ai-agent, model-release, daily, meta, model-family-muse]
lang: zh-TW
description: "Meta 開放權重的 30B 本機 agent 模型 Glimmer 1.5：Apache 2.0、1M+ context，DeepSWE 74.1、Terminal-Bench 4.1 為 34.9，4-bit 後 32GB 記憶體可放進 1M context"
tldr: "Muse Glimmer 1.5 於 2026-12-18 發布：29.6B dense 參數（含視覺編碼器）、1M+ context、Apache 2.0，沒有官方 API 價格。Meta 自測 DeepSWE v1.1 為 74.1（Qwen4-35B-A3B 為 63.0）、Terminal-Bench 4.1 為 34.9（Qwen4-35B-A3B 為 21.2），Artificial Analysis 智慧指數 34，每題輸出 token 約為 Qwen4-35B-A3B 的三分之一。"
series:
  name: "AI Model Tracker"
  order: 144
glossary:
  - term: "DFlash-2"
    def: "隨 Muse Glimmer 1.5 一起釋出的投機解碼 drafter（約 2.8B 參數），用來加速本機生成"
---

> :globe: [English version](/posts/daily/2026-12-21-model-meta-muse-glimmer-1-5-en)

## 模型資訊

| 項目 | 值 |
|---|---|
| Model ID | `meta-models/Muse-Glimmer-1.5-30B`（另有 INT4、NVFP4 量化版；`muse-inference pull glimmer_1_5`） |
| 廠商 | Meta（Meta Superintelligence Labs） |
| 參數量 | 約 29.6B（dense，含約 1.8B 的視覺編碼器） |
| Context Window | 1M+ tokens |
| Input 定價 (USD/1M tokens) | 無官方 API 定價（開放權重，自行部署；第三方託管價格我沒有查到） |
| Output 定價 (USD/1M tokens) | 無官方 API 定價（同上） |
| 開源 | 是（Apache 2.0） |
| 發布日 | 2026-12-18 |
| 官方公告 | [Meta Research：Muse Glimmer 1.5](https://research.meta.ai/blog/muse-glimmer-1-5) |
| HuggingFace | [meta-models/Muse-Glimmer-1.5-30B](https://huggingface.co/meta-models/Muse-Glimmer-1.5-30B) |
| 家族 | Muse Glimmer（延續 Glimmer 1.0 的架構，8 月發布） |

架構沿用 Glimmer 1.0：52 層 dense Transformer，局部（滑動視窗 2048）與全域注意力以 3:1 交替，GQA 比例 16:1。輸入支援文字、圖片、影片，輸出只有文字，不支援音訊。知識截止日為 2026-02-28。推理強度可選 low、medium、high、xhigh，預設 xhigh。

## 能力亮點

- **agent 與程式能力大幅躍進**：DeepSWE v1.1 達 74.1，Glimmer 1.0 只有 4.4；Terminal-Bench 4.1 達 34.9，前代 0.5。
- **更省 token**：Artificial Analysis 智慧指數 34，每題輸出約 66.2K token；同表的 Qwen4-35B-A3B 指數 25、每題約 205.1K token。
- **本機可跑 1M context**：搭配 4-bit KV cache，權重加 1M KV cache 約 22 GiB，Meta 稱 32GB 記憶體即可放下 1M context。
- **量化損失小**：INT4 平均退化 2.0%、NVFP4 為 1.3%（16 項 benchmark 平均），並附 DFlash-2 投機解碼 drafter。

## Benchmark 表現

| Benchmark | Glimmer 1.5（xhigh） | 前代 Glimmer 1.0（high） | 對照最強（同表） |
|---|---|---|---|
| DeepSWE v1.1 | 74.1 | 4.4 | Qwen4-35B-A3B 63.0 |
| Terminal-Bench 4.1 | 34.9 | 0.5 | Qwen4-35B-A3B 21.2 |
| AutomationBench | 65.0 | 6.8 | Qwen4-35B-A3B 57.9 |
| OSWorld v2.1 | 32.1 | 1.9 | Qwen 3.8-27B 22.4 |
| Screenspot Pro（原始） | 72.6 | 60.4 | Inkling 2 Mini 76.5 |
| AA-Omniscience v1.1 | -5.9 | -32.0 | Qwen4-35B-A3B 2.0 |

以上全部是 Meta 公布的數字，其中標 AA 的項目來自 Artificial Analysis 的評測套件，方法論在 Meta 的評測報告裡，我沒有看到獨立複現。

## 與前代/競品比較

跟 Glimmer 1.0 比，進步最大的是 agent 與終端機任務。前代在 DeepSWE 和 Terminal-Bench 4.1 上幾乎是零分，1.5 則直接超過同表所有對手；模型大小沒變，變的是後訓練與 context 訓練。

跟同級對手比，贏在程式與 agent 類，輸在兩處：Screenspot Pro 輸給 Inkling 2 Mini，知識類的 AA-Omniscience 是 -5.9，低於 Qwen4-35B-A3B 的 2.0。TheNextWeb 的報導也提到它在知識問答上吃力。換句話說，它是工作型模型，不是百科型模型。

定價策略上，它沒有 API 價格，Apache 2.0 讓商用沒有額外授權成本。成本移到硬體：24GB 顯卡可跑 512K context，32GB 的 Mac 或 RTX 5090 可以放進 1M。

## 對 Agent 開發的意義

最直接的影響是「本機 agent 的天花板」往上移。Meta 的數據顯示，30B dense 在 DeepSWE 上超過 35B-A3B MoE，代表單卡就能跑的模型已經可以承擔一部分 coding agent 工作。

- 如果你在做離線或資料不能出境的 coding agent：它是目前最值得先試的選項，Apache 2.0 加 llama.cpp、vLLM、SGLang 都支援，換底層不用改授權。
- 如果你在做 computer use 或 GUI agent：OSWorld v2.1 為 32.1，是同表最高，但絕對值仍低，只適合輔助，不適合無人值守。
- 如果你要做知識密集的問答或 RAG 生成端：AA-Omniscience 為負，要搭配檢索，不要靠模型自己記。

不適合的場景：需要音訊輸入輸出（不支援）、需要低延遲的高併發雲端服務（dense 30B 的每 token 計算量高於 A3B 的 MoE）。另外 HF 頁面寫明上游引擎尚未原生支援，目前要照 GETTING_STARTED 或用 muse-inference 跑。

## 今日收穫

我原本以為本機模型要靠 MoE 才能在消費級顯卡上跑得動 agent 任務。Glimmer 1.5 是 dense 30B，卻在 agent 類 benchmark 贏過 MoE 對手，而且每題少用約三分之二的 token，說明「省 token」現在是和「分數」同等重要的指標。

## 參考資料

- [Meta Research：Muse Glimmer 1.5 官方公告（2026-12-18）](https://research.meta.ai/blog/muse-glimmer-1-5)
- [Hugging Face：Muse-Glimmer-1.5-30B 模型卡（架構、Benchmark、授權）](https://huggingface.co/meta-models/Muse-Glimmer-1.5-30B)
- [Hugging Face：Muse Glimmer 1.5 collection（量化版與 DFlash-2 drafter）](https://huggingface.co/collections/meta-models/muse-glimmer-15)
- [Meta：muse-inference（GitHub，本機推論引擎）](https://github.com/meta-models/muse-inference)
- [TheNextWeb：Meta releases Muse Glimmer 1.5](https://thenextweb.com/news/meta-muse-glimmer-1-5-open-weight-coding-model-single-gpu)

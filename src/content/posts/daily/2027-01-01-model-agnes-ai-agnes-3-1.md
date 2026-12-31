---
title: "模型卡｜Agnes 3.1（Flash 與 Pro）"
date: 2027-01-01
category: daily
type: digest
tags: [ai-agent, model-release, daily, agnes-ai, model-family-agnes]
lang: zh-TW
description: "Agnes AI 同日釋出 3.1 Flash（42B 開源、Apache-2.0）與 3.1 Pro（147B、限量），都有 100 萬 token context，作者自測 DeepSWE 1.1 分別拿 73.45 與 79.6，Flash 定價 $0.05／$0.20"
tldr: "Agnes 3.1 Flash（agnes-3.1-flash）：稀疏 MoE，約 42B 總參數、每 token 啟用約 4.4B，1,048,576 token context，Apache-2.0 開源，API 定價 input $0.05／output $0.20 每 1M tokens；Pro（agnes-3.1-pro）約 147B／8.3B 啟用，授權為 other，API $0.15／$0.60，限量開放。兩者的 benchmark 都是廠商自測，DeepSWE 1.1 為 Flash 73.45、Pro 79.6，但 Terminal-Bench 4.1 與 GPQA 都落後最強對手。"
series:
  name: "AI Model Tracker"
  order: 154
glossary:
  - term: "Agnes AI"
    def: "新加坡新創 Sapiens AI 旗下的商業品牌，以單一 API 提供文字、圖像、影片模型"
---

> :globe: [English version](/posts/daily/2027-01-01-model-agnes-ai-agnes-3-1-en)

## 模型資訊

| 項目 | Flash | Pro |
|---|---|---|
| Model ID | `agnes-3.1-flash` | `agnes-3.1-pro` |
| 廠商 | Agnes AI | Agnes AI |
| 參數量 | 語言模型約 42B，每 token 啟用約 4.4B；另有 20B n-gram 嵌入表（放主機記憶體）、0.9B MTP、0.45B 視覺編碼器 | 語言模型約 147B，每 token 啟用約 8.3B；另有 51B n-gram 嵌入表、0.45B 視覺編碼器（合計約 198B） |
| Context Window | 1,048,576 tokens（最大輸出 65,536） | 1,000,000 tokens（最大輸出 65,536） |
| Input 定價 (USD/1M tokens) | $0.05（快取命中 $0.0025） | $0.15（快取命中 $0.003） |
| Output 定價 (USD/1M tokens) | $0.20 | $0.60 |
| 開源 | 是（Apache-2.0） | 權重公開，但授權為 `other`，條款見 repo 內 LICENSE |
| 發布日 | 2026-12-31（HF repo 建立日） | 2026-12-31（HF repo 建立日） |
| 官方公告 | [Agnes 3.1 Flash 文件](https://www.agnes-ai.com/en/docs/agnes-31-flash) | [Agnes 3.1 Pro 文件](https://www.agnes-ai.com/en/docs/agnes-31-pro) |
| HuggingFace | [Agnes-AI/Agnes-3.1-Flash](https://huggingface.co/Agnes-AI/Agnes-3.1-Flash) | [Agnes-AI/Agnes-3.1-Pro](https://huggingface.co/Agnes-AI/Agnes-3.1-Pro) |
| 家族 | Agnes 3.x（前代為 Agnes 3.0 Flash） | Agnes 3.x |

定價取自官方文件的牌價。Flash 文件寫「正在向符合資格的帳號推出」，另有 $0 的 Angel User Trial 價；Pro 文件寫限量推出，且不適用該試用價。

## 能力亮點

- 兩顆都是稀疏 MoE 加混合注意力：每四層裡三層是線性注意力（Gated DeltaNet）、一層是稀疏注意力，每個查詢只挑 2,048 token 的預算，所以長 context 的 KV cache 成長很慢。
- 「迴圈深度」：Flash 的第 16 到 27 層共用一組權重，一個四層區塊連跑三次，每次輸出乘 1/3 做阻尼；Pro 也用類似設計。迴圈已經寫進 checkpoint，一般 runtime 載入就能跑。
- Flash 在作者自測的 DeepSWE 1.1 拿 73.45，高於表中的 GPT-6 Luna（66.6）和 Claude Opus 4.8（59.0）；Pro 拿 79.6，高於 Kimi K3.1 Pro（75.5）和 Claude Opus 5.5（74.2）。
- Pro 主打 3D 生成：訓練含完整的「看圖、寫程式、執行工具、渲染驗證、自我修正」軌跡，可以一段文字產出在瀏覽器即時執行的 3D 作品。

## Benchmark 表現

| Benchmark | Flash | Pro | 競品最強（該列） |
|---|---|---|---|
| DeepSWE 1.1 | 73.45 | 79.6 | Flash 列：GPT-6 Luna 66.6；Pro 列：Kimi K3.1 Pro 75.5 |
| Terminal-Bench 4.1 | 27.87 | 50.8 | Flash 列：GLM-5.3 Flash 32.8；Pro 列：Kimi K3.1 Pro 68.2 |
| GPQA-Diamond | 85.86 | 94.42 | Flash 列：Claude Opus 4.8 92.0；Pro 列：GPT-6.3 Astra 96.6 |
| HLE-Diamond | 23.80 | 40.7 | Flash 列：GPT-6 Luna 22.2；Pro 列：GPT-6.3 Astra 73.9 |
| OfficeQA Pro v2 | 34.40 | 64.44 | Flash 列：Claude Opus 4.8（Genie）34.4；Pro 列：Kimi K3.1 Pro 64.4 |

:warning: Agnes 的分數都是廠商自己的 harness 跑的（Flash 為 temperature 1.0、reasoning effort xhigh）；對手的分數取自官方公告與公開榜單，提示詞、token 預算和 agent 框架可能不同，README 自己也寫「跨模型比較僅供參考」。Flash 與 Pro 兩張表挑的對手不同，不能把兩欄直接相比。前代 Agnes 3.0 Flash 測的是 Artificial Analysis 的另一組題目與版本，沒有可對照的前代分數。

## 與前代/競品比較

最明顯的變化是「從閉源 API 走向開源權重」。3.0 Flash 的生產版是閉源，HF 上只有規格不同的 Preview；3.1 Flash 直接以 Apache-2.0 放出完整 BF16 權重（127.2 GB），context 也從 512K 提到約 1M。Pro 則是公開權重但授權不是標準開源授權，也只對部分帳號開放 API。

跟競品比，贏的是偏程式工程的題目：兩顆都在 DeepSWE 1.1 排第一（Flash 1/5、Pro 1/3，Pro 那列只有三個模型有分數）。輸的是終端操作和知識類：Pro 的 Terminal-Bench 4.1 在表中六個模型裡排最後（50.8，Kimi K3.1 Pro 為 68.2），Flash 的 GPQA-Diamond 和 τ³-Banking 都在表中墊底；Flash 的 AA-Omniscience 非幻覺率只有 28.02，遠低於 Qwen4-35B-A3B 的 80.00。換句話說，準確率高但愛亂答。

定價方面，Flash 的 output 從 3.0 Flash 的 $0.15 漲到 $0.20，input 持平在 $0.05；Pro 是 $0.15／$0.60，仍比同級閉源旗艦便宜很多，但這是牌價，且 Pro 還在限量階段。

## 對 Agent 開發的意義

如果你在做 coding agent 或修 issue 的場景：DeepSWE 的自測分數很亮眼，值得拿 Flash 跑自己的 repo 比一比。但 Terminal-Bench 4.1 只有 27.87（Flash）和 50.8（Pro），需要長串終端操作的 agent 先別直接換。

如果你要自架：Flash 的 BF16 權重要約 84 GB GPU 記憶體，外加約 41 GB 主機記憶體放 n-gram 表，一張 180 GB 卡或兩張 80 GB 卡能放下；vLLM 要 0.36 nightly 以上並載入隨附外掛。Pro 要約 345 GB GPU 加約 100 GB 主機記憶體，等於八張 80 GB 卡，授權還要自己讀過。

不適合：把「事實問答」直接交給 Flash 的場景。它的非幻覺率低，沒有檢索或驗證步驟就容易講錯又講得很肯定。

## 今日收穫

我原本以為「百萬 token context」代表長文件任務會變輕鬆，但 README 自己寫得很清楚：context 只是設定上限，不代表每種長度和模態組合都測過。真正的長 context 成本其實在記憶體，Flash 光是 n-gram 表就要吃掉約 41 GB 主機記憶體。看到新模型的 context 數字，先問「測過嗎、要多少記憶體」，再問「有多長」。

## 參考資料

- [Agnes 3.1 Flash 官方文件：Model ID、1M context、定價、推出狀態](https://www.agnes-ai.com/en/docs/agnes-31-flash)
- [Agnes 3.1 Pro 官方文件：Model ID、定價、限量推出](https://www.agnes-ai.com/en/docs/agnes-31-pro)
- [Agnes-AI/Agnes-3.1-Flash（Hugging Face）：架構、benchmark、硬體需求、Apache-2.0](https://huggingface.co/Agnes-AI/Agnes-3.1-Flash)
- [Agnes-AI/Agnes-3.1-Pro（Hugging Face）：架構、benchmark、3D 生成、授權](https://huggingface.co/Agnes-AI/Agnes-3.1-Pro)
- [模型卡｜Agnes 3.0 Flash：前代規格與定價](/posts/daily/2026-09-13-model-agnes-ai-agnes-3-0-flash)

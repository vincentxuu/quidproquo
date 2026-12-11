---
title: "模型卡｜Recursive Flint 1.1"
date: 2026-12-07
category: daily
type: digest
tags: [ai-agent, model-release, daily, recursive, model-family-flint]
lang: zh-TW
description: "Recursive 在 Flint 發布六週後推出 1.1 版——沿用同一個 40B MoE 預訓練底座、只重做後訓練，Terminal-Bench 2.1 從 54.9% 升到 64.5%，跨 harness 的 tool-call 錯誤壓到 0.4% 以下，4-bit 量化只掉 1.2 個百分點"
tldr: "Flint 1.1：同樣是 39.8B 總參數、約 2.5B 活躍參數的 MoE 開放權重 coding 模型（Apache 2.0），與 10 月的 Flint 共用預訓練底座，只重做後訓練。自測 Terminal-Bench 2.1 64.5%（前代 54.9%）、SWE-bench Verified 76.6%（前代 74.2%）、MCP-Atlas filtered 66.8%，六個 coding agent harness 的 tool-call 錯誤降到 0.4% 以下；沒有官方付費 API，OpenRouter 與 Vercel AI Gateway 提供免費端點。"
series:
  name: "AI Model Tracker"
  order: 123
glossary:
  - term: "Flint"
    def: "AI 新創 Recursive 的開放權重 MoE coding 模型家族，39.8B 總參數、約 2.5B 活躍參數，定位是能在單張高階 GPU 或大記憶體筆電上跑的 coding agent 底座"
  - term: "MCP-Atlas"
    def: "評測模型透過 MCP 呼叫真實工具完成任務的 benchmark；Flint 1.1 的成績只算 500 題中扣掉壞題後的 407 題子集"
---

> :globe: [English version](/posts/daily/2026-12-07-model-recursive-flint-1-1-en)

## 模型資訊

| 項目 | 值 |
|---|---|
| Model ID | `RecursiveSI/flint-v1.1`（OpenRouter：`recursive/flint-v1.1:free`；Vercel AI Gateway：`recursive/flint-v1.1`） |
| 廠商 | Recursive |
| 參數量 | 39.8B 總參數／約 2.5B 活躍參數（含輸出層；MoE：每層 256 個路由專家，每 token 選 6 個，另有 1 個共用專家） |
| Context Window | 262,144 tokens（prompt 與輸出共用） |
| Input 定價 (USD/1M tokens) | $0.00（OpenRouter 免費端點；官方未提供付費 API，開放權重可自行部署） |
| Output 定價 (USD/1M tokens) | $0.00（同上） |
| 開源 | 是（Apache 2.0） |
| 發布日 | 2026-12-02 |
| 官方公告 | [Recursive 在 LinkedIn 的發布貼文](https://www.linkedin.com/posts/recursive-si_flint-11-is-out-reliable-tool-calling-activity-7533946151373352960-jvS7)（我們沒找到獨立的官方部落格頁，詳細數據見 Hugging Face 模型卡） |
| HuggingFace | [RecursiveSI/flint-v1.1](https://huggingface.co/RecursiveSI/flint-v1.1) |
| 家族 | Flint（1.1 是第二個版本，前代為 2026-10-21 發布的 Flint） |

## 能力亮點

- Terminal-Bench 2.1 達 64.5%，比 Flint 的 54.9% 高 9.6 個百分點；SWE-bench Verified 76.6%（前代 74.2%）、SWE-bench Pro v2 91.5%（前代 89.7%）
- 跨 harness 穩定度是這版主軸：在 Pi、Mini-SWE-Agent（預設與改名參數兩種）、Claude Code、Cline、Codex 六種 harness 上各跑 200 題 coding 任務，解題率落在 91.0%–93.5%，無法執行的 tool call 錯誤 ≤0.4%
- MCP-Atlas（filtered 子集）66.8%；Recursive 的研究主管在 LinkedIn 上說比 1.0 高 22%
- 4-bit NVFP4 量化（以 BF16 模擬）六個 harness 平均解題率只從 92.0% 降到 90.8%，前代同條件是 81.6% 降到 78.2%；官方說新的量化配方由自家 Eureka Machine 設計，量化誤差砍掉一半以上

## Benchmark 表現

| Benchmark | Flint 1.1 | 前代 (Flint) | 競品最強 |
|---|---|---|---|
| Terminal-Bench 2.1 | 64.5% | 54.9% | 模型卡只以圖表呈現，文字未列競品分數 |
| SWE-bench Verified | 76.6% | 74.2% | 同上 |
| SWE-bench Pro v2 | 91.5% | 89.7% | 同上 |
| MCP-Atlas (filtered, pass@0.75) | 66.8% | 官方稱約低 22%（未列具體數字） | 同上 |
| IFEval | 96.2% | 未列 | 同上 |

:warning: 以上全部是 Recursive 自測，沒有外部複現。設定為溫度 1.0、top-p 0.95、top-k 20；Terminal-Bench 2.1 用 Terminus 2（透過網路檢索取得的解法算失敗），SWE-bench 用 mini-swe-agent，多數項目取 5 次嘗試的 pass@1 平均。前代分數取自 10 月發布時的公告，兩次評測的 harness 與設定未必完全相同，差距只能當方向參考。

## 與前代/競品比較

最值得注意的是這次沒有重新預訓練。模型卡寫明 Flint 1.1 與 Flint 使用同一個預訓練底座，只是重新後訓練（post-training）。所以參數量、架構、context 都跟 10 月那版一樣，變動全在行為層：少想一點、少打錯 tool call、換 harness 不容易崩。這是 Recursive 聽完使用者回饋後的針對性修補，官方自己說 1.0 在某些 harness 裡想太久、tool call 錯太多。

跟競品比，模型卡的文字部分沒有給出同口徑的對手分數，只放比較圖，我們不引用讀圖得來的數字。可以確定的是它仍是純文字模型，沒有多模態輸入，context 也停在 262,144 tokens，遠小於百萬級 context 的閉源模型。

定價方面沒有變：Recursive 沒有公開付費 API，OpenRouter 與 Vercel AI Gateway 提供免費端點（Vercel 說它取代原本的 `recursive/flint-v1`）。第三方報導指出部分託管商可能保留資料 30 天以改進模型，這點我們只在二手來源看到，要上生產前請自行查各託管商條款。

## 對 Agent 開發的意義

1.1 的賣點不是更高的分數，而是「換一個 agent 外殼，行為不要變樣」。實務上 coding agent 常因 tool 名稱、參數格式不同而壞掉，這版把這類錯誤當主要優化目標，並公布了六種 harness 的對照。

- 如果你在做本地或自架的 coding agent：值得重測。單張 B300 或 H200 即可跑（BF16 權重約 80 GB），官方提供 SGLang 服務套件；Mac 路線方面，第三方報導 M4/M5 搭 48GB 以上記憶體可跑量化版，但我們沒有在官方模型卡找到這項，請以實測為準。
- 如果你在串 MCP server：MCP-Atlas 的進步是這版最大的賣點，但那是扣掉 93 題壞題後的子集成績，數字不能直接拿去跟其他模型的完整榜單比。
- 不適合：需要長 context、多模態、廠商 SLA 的場景。另外模型卡自己提醒，長推理可能在答案完成前用光輸出預算，困難題建議保留至少 32,768 tokens 的輸出額度，並在對話歷史中保留 `reasoning_content`。

## 今日收穫

多數人把「模型更新」等同「更大或重訓」，Flint 1.1 示範了另一條路：不動底座，只靠後訓練和量化配方，就把 agent 最痛的兩件事——tool call 出錯與換 harness 失靈——明顯壓下來。對自架 coding agent 的人來說，下一次升級該先看的是跨 harness 的錯誤率，而不是單一榜單的最高分。

## 參考資料

- [RecursiveSI/flint-v1.1 · Hugging Face](https://huggingface.co/RecursiveSI/flint-v1.1)
- [Recursive 在 LinkedIn 的 Flint 1.1 發布貼文](https://www.linkedin.com/posts/recursive-si_flint-11-is-out-reliable-tool-calling-activity-7533946151373352960-jvS7)
- [Josh Tobin 在 LinkedIn 的 Flint 1.1 說明（三項改進與數字）](https://www.linkedin.com/feed/update/urn:li:activity:7533945437892890624)
- [Vercel Changelog：Flint v1.1 now available on AI Gateway for free](https://vercel.com/changelog/flint-v1-1-now-available-on-ai-gateway-for-free)
- [OpenRouter：Flint 1.1 (free)](https://openrouter.ai/recursive/flint-v1.1:free)
- [模型卡｜Recursive Flint（前代，2026-10-22）](/posts/daily/2026-10-22-model-recursive-flint)

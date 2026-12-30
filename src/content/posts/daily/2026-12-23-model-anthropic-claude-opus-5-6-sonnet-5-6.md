---
title: "模型卡｜Claude Opus 5.6 與 Sonnet 5.6"
date: 2026-12-23
category: daily
type: digest
tags: [ai-agent, model-release, daily, anthropic, model-family-claude]
lang: zh-TW
description: "Anthropic 發布 Claude Opus 5.6 與 Sonnet 5.6——價格不變（$4/$20、$2/$10）、1M context，FrontierCode 2.0 Main 達 57.6%，並首度對 Sonnet 加上生物安全防護"
tldr: "Claude Opus 5.6（$4/$20）與 Sonnet 5.6（$2/$10）於 2026-12-21 發布，價格與前代相同、context 1M、最大輸出 128K；Opus 5.6 在 FrontierCode 2.0 Main 達 57.6%（Opus 5.5 為 47.3%），Sonnet 5.6 成為 Free 方案預設模型；生物、資安等高風險請求會被分類器轉給較舊模型"
series:
  name: "AI Model Tracker"
  order: 147
glossary:
  - term: "Claude"
    def: "Anthropic 開發的大型語言模型家族，5.6 是 Opus 與 Sonnet 兩個等級的最新版本"
---

> :globe: [English version](/posts/daily/2026-12-23-model-anthropic-claude-opus-5-6-sonnet-5-6-en)

## 模型資訊

| 項目 | Opus 5.6 | Sonnet 5.6 |
|---|---|---|
| Model ID | `claude-opus-5-6`（Bedrock：`global.anthropic.claude-opus-5-6`）| `claude-sonnet-5-6` |
| 廠商 | Anthropic | Anthropic |
| 參數量 | 未公開 | 未公開 |
| Context Window | 1M tokens（最大輸出 128K）| 1M tokens（最大輸出 128K）|
| Input 定價 (USD/1M tokens) | $4.00 | $2.00 |
| Output 定價 (USD/1M tokens) | $20.00 | $10.00 |
| 快取讀取 (USD/1M tokens) | $0.20 | $0.10 |
| 開源 | 否 | 否 |
| 發布日 | 2026-12-21 | 2026-12-21 |
| 官方公告 | [Anthropic：Introducing Claude Opus 5.6 and Claude Sonnet 5.6](https://www.anthropic.com/claude-opus-5-6-and-sonnet-5-6) | 同左 |
| 家族 | Claude 5.x | Claude 5.x |

Opus 5.6 的 model ID 與價格取自 Anthropic API 文件；Sonnet 5.6 的 model ID 與快取價取自第三方整理，官方公告只寫「與 Sonnet 5.5 同價」，Sonnet 5.6 的文件頁我這次沒有讀到。Opus 5.6 的知識截止日是 2026 年 10 月，預設推論強度為 `medium`，思考模式為 adaptive（一律開啟）。

## 能力亮點

- Opus 5.6 在 FrontierCode 2.0 Main 達 57.6%（Xhigh effort），比 Opus 5.5 的 47.3% 高 10.3 個百分點；Sonnet 5.6 為 52.1%，也高於 Opus 5.5
- 視覺與空間能力是這一代主軸：Anthropic 的 jigsaw 實測中，Opus 5.6 五次都在 13–17 分鐘完成，Opus 5.5 一次也沒完成
- Sonnet 5.6 在外部測試者的 540 頁文件稽核中找出 94% 的植入錯誤（Sonnet 5.5 為 65%），並在投影片修改測試中 1,048 處修改全對（Sonnet 5.5 漏 44 處）
- 在 Cyber Verification Program 內，Opus 5.6 找軟體漏洞的能力與 Claude Mythos 5.2 相當甚至更強

## Benchmark 表現

| Benchmark | Opus 5.6 | Sonnet 5.6 | 前代（Opus 5.5／Sonnet 5.5） | 競品最強 |
|---|---|---|---|---|
| FrontierCode 2.0 Main | 57.6% | 52.1% | 47.3%／42.2% | Gemini 4 Neon 46.2% |
| Terminal-Bench 4.1 | 73.0% | 67.9% | 69.2%／68.8% | GPT-6.3 Astra 67.3% |
| AA Intelligence Index v5.1 | 65 | 59 | 55／52 | GPT-6.3 Astra 61 |
| AutomationBench 1.5 | 63.0% | 50.0% | 27.0%／35.0% | Gemini 4 Neon 71.0% |
| BenchCAD 2.1（含工具）| 91.4% | 82.0% | 65.3%／60.9% | 表中無競品分數 |

:warning: 5.6 與競品的數字來自 Anthropic 官方公告的自測表（多數在各模型最高 effort 設定下），其中 AA Intelligence Index 由 Artificial Analysis 計分；Opus 5.5 與 Sonnet 5.5 的欄位取自第三方整理（beerandcode），未逐項對照官方原表。Anthropic 沒有在這次公告列 SWE-bench。

## 與前代/競品比較

跟 Opus 5.5 比，進步最大的是長任務與視覺：FrontierCode 加 10.3 分，AutomationBench 從 27.0% 到 63.0%，BenchCAD 從 65.3% 到 91.4%。Terminal-Bench 4.1 只多 3.8 分，是改善最少的一項。Sonnet 5.6 在 Terminal-Bench 4.1 反而從 68.8% 掉到 67.9%，這是官方表裡看得到的小退步。另有第三方報導指出，在標準單一 1M 視窗設定下，兩個 5.6 的某項長 context 測試分數低於 Opus 5.5，Anthropic 歸因為模型在提交前用完 context；一旦告知剩餘 context，分數就回到 95.4%（Opus 5.6）與 92.6%（Sonnet 5.6）。

跟競品比，Opus 5.6 在官方表的八項百分比測試中領先七項，唯一輸的是 AutomationBench，Gemini 4 Neon 的 71.0% 高於它的 63.0%。定價維持不變：Opus 5.6 的 $4／$20 低於 Claude Fable 5.2 的 $8／$40，而 Sonnet 5.6 的 $2／$10 是 Opus 的一半。Anthropic 表示在 Claude Code 預設強度下，Sonnet 5.6 因為會拉進更多工具，成本比 Sonnet 5.5 多約 10%；成本敏感時可把 effort 調到 Low，仍然比 Sonnet 5.5 強。

## 對 Agent 開發的意義

這次最需要注意的不是分數，而是安全分類器會改變你的呼叫結果。生物、資安、一小塊 LLM 預訓練研究與密碼學相關的請求，分類器多半會把它轉給較舊的模型：Opus 5.6 的生物類請求轉給 Opus 5，Sonnet 5.6 轉給 Sonnet 5.5。這在 API 需要由開發者開啟 fallback 設定，官方也承認目前的防護偏保守，會誤擋一些正當工作。

- 如果你在做資安或生命科學 agent：先確認你的組織是否在 Cyber Verification Program 或 Life Sciences Verification Program 內，否則同一份流程可能在中途被降級到舊模型，輸出品質會不一致
- 如果你在做高量的日常 agent（收信、對表、檢查文件）：Sonnet 5.6 的 $2／$10 加上 94% 的稽核命中率，是這次最划算的選擇；也是 Free 方案的預設模型
- 如果你在做長時間的程式或 3D、前端、視覺類 agent：用 Opus 5.6，Anthropic 示範它能獨立設計電路板與 Blender 場景

不適合的場景：需要最低延遲的即時回應（Opus 的延遲標為 Moderate），以及完全不能被分類器打斷的受限領域流程。

## 今日收穫

我原本把「同價換代」看成單純的隱性降價。這次 Anthropic 同時把生物防護首次套到 Sonnet 等級，代表「同樣的 model ID 在不同類型的請求下可能是不同的模型」。選模型時，除了價格與分數，還要把 fallback 行為也當成介面的一部分來測。

## 參考資料

- [Anthropic：Introducing Claude Opus 5.6 and Claude Sonnet 5.6（官方公告）](https://www.anthropic.com/claude-opus-5-6-and-sonnet-5-6)
- [Claude 文件：Opus 5.6 overview（model ID、價格、能力）](https://platform.claude.com/docs/en/models/opus-5-6/overview)
- [Anthropic：Claude Opus 5.6 與 Sonnet 5.6 System Card](https://www.anthropic.com/document/claude-opus-5-6-sonnet-5-6-system-card)
- [llm-stats：Claude Opus 5.6 and Sonnet 5.6 launch（價格、長 context 測試）](https://llm-stats.com/blog/research/claude-opus-5-6-sonnet-5-6-launch)
- [Beer and Code：Claude Opus 5.6 and Sonnet 5.6 price, benchmarks, migration（前代數字）](https://blog.beerandcode.com.br/en/news/claude-opus-5-6-sonnet-5-6-price-benchmarks)
- [Mac Observer：Anthropic launches Claude Opus 5.6 and Sonnet 5.6](https://macobserver.com/news/anthropic-launches-claude-opus-5-6-and-sonnet-5-6-with-major-coding-and-design-upgrades)

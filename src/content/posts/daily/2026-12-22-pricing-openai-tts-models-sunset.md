---
title: "定價追蹤｜OpenAI tts-1、tts-1-hd、gpt-4o-mini-tts 2027-01-06 停用，替代品要換成 Realtime API"
date: 2026-12-22
category: daily
type: digest
tags: [ai-agent, pricing, daily, openai]
lang: zh-TW
description: "OpenAI 官方 deprecations 頁列出 /v1/audio/speech 的三個語音合成模型 2027-01-06 停用，官方建議改用 Realtime API 的 gpt-realtime-2.1-mini，而它不能直接放進原本的語音合成端點，剩 15 天"
tldr: "OpenAI 的 tts-1、tts-1-hd、gpt-4o-mini-tts 將在 2027-01-06 停用，官方替代品 gpt-realtime-2.1-mini 要走 Realtime API，不是換個模型名稱就能用。還在用 /v1/audio/speech 的產品，現在就要改呼叫方式並重算語音成本。"
series:
  name: "AI Pricing Watch"
  order: 57
---

> :globe: [English version](/posts/daily/2026-12-22-pricing-openai-tts-models-sunset-en)

## 變更摘要

OpenAI 在官方 deprecations 頁把 `/v1/audio/speech` 背後的三個語音合成模型排進 2027-01-06 停用：`tts-1`、`tts-1-hd`，以及 `gpt-4o-mini-tts` 和它的兩個日期快照。通知日是 2026-10-01，距離停用只剩 15 天。這次麻煩的地方不是價格，而是官方建議的替代品 `gpt-realtime-2.1-mini` 要走 Realtime API，不能直接填進原本的語音合成端點。換句話說，這是一次改呼叫方式的遷移，不是換個模型 ID 的小改動。

## 前後對照

這次沒有公告新的單價，變的是可用性與計價單位。

| 項目 | 舊 | 新 | 變化 | 生效日 |
|---|---|---|---|---|
| `tts-1` | $15.00／1M 字元 | 停用，改 `gpt-realtime-2.1-mini` | 下架 | 2027-01-06 |
| `tts-1-hd` | $30.00／1M 字元 | 停用，改 `gpt-realtime-2.1-mini` | 下架 | 2027-01-06 |
| `gpt-4o-mini-tts` 文字輸入 | $0.60／1M tokens | 停用，改 `gpt-realtime-2.1-mini` | 下架 | 2027-01-06 |
| `gpt-4o-mini-tts` 音訊輸出 | $12.00／1M tokens | 停用，改 `gpt-realtime-2.1-mini` | 下架 | 2027-01-06 |
| `gpt-realtime-2.1-mini` 音訊輸入／輸出 | 無（新替代品） | $10.00／$20.00／1M tokens，快取輸入 $0.30 | 新計價 | 現行 |
| `gpt-realtime-2.1-mini` 文字輸入／輸出 | 無（新替代品） | $0.60／$2.40／1M tokens | 新計價 | 現行 |

另外，第二批 Realtime 與 audio 模型（`gpt-realtime`、`gpt-realtime-mini`、`gpt-audio`、`gpt-audio-mini` 等）排在 2027-01-20 停用，官方替代品是 `gpt-realtime-2.1`、`gpt-realtime-2.1-mini` 或 `gpt-audio-1.5`。

## 成本試算

OpenAI 沒有公布 `gpt-realtime-2.1-mini` 每分鐘語音的換算，所以這裡只能對舊定價做確定的計算，新定價要自己量。

**場景**：一個每天產生 10,000 則語音回覆的客服 Agent（平均每則 600 字元）。每月 30 天，共 1.8 億字元。

| | `tts-1` | `tts-1-hd` | 新替代品 |
|---|---|---|---|
| 月成本 | $2,700 | $5,400 | 無法從公開價格換算 |

新替代品按音訊 token 計價，每則回覆會用掉多少音訊輸出 token，官方頁面沒給固定換算。建議做法：切換前用真實的 100 則回覆跑一次，從用量回報取得音訊輸出 token 數，再乘上 $20.00／1M tokens，才是你自己的月成本。

## 對開發者/企業的影響

### 誰最受益

沒有人因價格受益。受影響最大的是把語音合成當成單純的「文字進、音檔出」HTTP 呼叫的產品，例如客服語音回覆、有聲內容、通知播報。他們現在要面對的是換協定，而不只是換模型。

### 競爭格局影響

OpenAI 這次把語音合成併進 Realtime 產品線，單一模型 ID 的語音服務正在消失。Azure OpenAI 的時程不同：`tts` 001、`tts-hd` 001 與 `gpt-4o-mini-tts` 2025-03-20 是 2027-01-20，`gpt-4o-mini-tts` 2025-12-15 是 2027-06-15，替代方案之一是 Azure Text to speech。同一個模型在 OpenAI 直連和 Azure 上壽命差到五個月，選型時要看你實際呼叫的是哪個端點。

### 行動建議

- 如果你直接呼叫 OpenAI 的 `/v1/audio/speech`：1 月 6 日之前一定要改。OpenAI 的 speech 指南說明 `gpt-realtime-2.1-mini` 不是這個端點支援的模型。
- 如果你的呼叫走 Azure OpenAI：先打開部署詳情確認模型與版本，因為部署名稱可以是自訂的，版本決定是 1 月 20 日還是 6 月 15 日。
- 如果你需要一字不差的朗讀：官方提醒，Realtime 產生的語音可能與文字不逐字相符，要把完整錄音與原文比對，不能預設等價。
- 如果你想保留單純的語音合成呼叫：這次官方沒有列出同端點的替代模型，評估其他語音服務前，請先確認它們的可用性與計價。

## 時效提醒（如有促銷/sunset）

**停用日期**：2027-01-06（`tts-1`、`tts-1-hd`、`gpt-4o-mini-tts` 與其快照）；2027-01-20（第二批 Realtime 與 audio 模型）。請在此之前遷移至 `gpt-realtime-2.1-mini`（Realtime API）。遷移指南見 [OpenAI speech 指南](https://developers.openai.com/api/docs/guides/text-to-speech)。

## 今日收穫

以前看到「模型停用」，我會預設換個模型名稱、跑一遍測試就好。這次的替代品不在同一個端點上，改的是呼叫協定與計價單位（字元變成音訊 token），舊帳單算得出來，新帳單要先做實測才算得出來。看停用公告時，除了日期，還要先確認替代品是不是 drop-in。

## 參考資料

- [OpenAI Developers：Deprecations（tts-1、tts-1-hd、gpt-4o-mini-tts 於 2027-01-06 停用，替代為 gpt-realtime-2.1-mini）](https://developers.openai.com/api/docs/deprecations)
- [OpenAI Developers：API Pricing（tts-1、tts-1-hd、gpt-4o-mini-tts 與 gpt-realtime-2.1-mini 單價）](https://developers.openai.com/api/docs/pricing)
- [TTS Compared：Discontinued AI Voice and TTS Tools 2026 Tracker（OpenAI 與 Azure 兩套日期、替代品不是 drop-in）](https://ttscompared.com/discontinued-ai-voice-tools/)

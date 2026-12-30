---
title: "定價追蹤｜Google Vertex AI 幫 Gemini 4 Hydrogen／Neon 的快取寫入訂了價，2027/1/12 起加收 25%"
date: 2026-11-29
category: daily
type: digest
tags: [ai-agent, pricing, daily, google]
lang: zh-TW
description: "Google 在 Gemini Enterprise Agent Platform（Vertex AI）release notes 公告，2027-01-12 起 Gemini 4 Hydrogen／Neon 的快取寫入將以標準 input 價的 1.25 倍收費，Carbon／Argon 不受影響"
tldr: "Google 公告從 2027-01-12 起，Vertex AI 上的 Gemini 4 Hydrogen 與 Neon（含 Neon for cyber）新增明確快取控制（TTL），快取寫入改收標準 input 價的 1.25 倍，之前寫入快取跟一般 input 同價、不加錢。Carbon／Argon 因為只支援隱性快取，不受這次變動影響。這代表 OpenAI、Anthropic、Google 三大廠的 API 快取寫入到時都會收溢價，Google 是最後一個跟進的。"
series:
  name: "AI Pricing Watch"
  order: 43
---

> :globe: [English version](/posts/daily/2026-11-29-pricing-google-vertex-gemini4-cache-write-fee-en)

## 變更摘要

Google 在 Gemini Enterprise Agent Platform（即 Gemini 在 Vertex AI 上的服務）release notes 公告：從 2027-01-12 起，Gemini 4 Hydrogen 與 Gemini 4 Neon（含允許清單限定的 Neon for cyber）開放明確（explicit）快取的 TTL 控制，但快取寫入（cache write）同時改成收費——預設是標準 input 價的 1.25 倍，TTL 設得越長費率還會更高。現狀是寫入快取跟送一般 input token 同價，不另外加錢；這次等於是幫「建立快取」這個動作第一次訂出溢價。值得注意的是 Gemini 4 Carbon 與 Argon 的官方模型頁都寫著只支援隱性（implicit）快取、不支援明確快取，所以這次漲價只影響 Hydrogen／Neon 這兩個較新的型號，Google 當家旗艦 Carbon／Argon 暫時不受影響。這也讓 Google 成為最後一個幫快取寫入加價的主要廠商——OpenAI 和 Anthropic 的 API 早就在收類似的溢價。

## 前後對照

| 項目 | 舊（現狀） | 新（2027-01-12 起） | 變化 | 生效日 |
|---|---|---|---|---|
| Gemini 4 Hydrogen／Neon 快取寫入價 | 等於標準 input 價（不加價） | 標準 input 價 × 1.25（預設，TTL 越長費率可能更高） | ↑25%起 | 2027-01-12 |
| Gemini 4 Hydrogen／Neon 快取讀取（命中） | 標準 input 價的 5%（95% 折扣） | 不變 | — | — |
| 快取控制方式 | 僅隱性快取，無法設 TTL | 新增明確快取，可自訂 TTL（預設到期 60 分鐘，可延長） | 新功能 | 2027-01-12 |
| Gemini 4 Carbon／Argon | 僅支援隱性快取 | 不受這次變動影響 | 不變 | — |

## 成本試算

**場景**：一個 Agent 服務每天開 2,000 個新 session，每個 session 開始時建立一次 50,000 tokens 的快取（放長 system prompt 與工具定義），用 Gemini 4 Hydrogen（標準 input $1.50／1M tokens）。月用量 = 2,000 × 50,000 × 30 = 3,000M tokens 的快取寫入。

| | 現狀（寫入=標準 input 價） | 2027-01-12 起（×1.25） | 月增 |
|---|---|---|---|
| 快取寫入成本/月 | $4,500 | $5,625 | +$1,125（↑25%） |

這張表只算「建立快取」那一筆，快取建好之後重複讀取的費率（標準 input 價的 5%）完全不變。換句話說，session 數越多、但每個 session 內重複讀快取的次數越少（例如每個 session 只問一兩輪就結束），這筆新增成本占比就越高；反之長對話、重複讀快取次數多的工作負載，受影響的比例會小很多。

## 對開發者/企業的影響

### 誰最受益

嚴格說這次沒有人「受益」，只有受影響程度不同。對話輪數少、但每輪都要重新建一次長 context 的場景（例如每次請求都帶一份不同文件做一次性分析）衝擊最大，因為幾乎每筆費用都會被加價 25%；長對話、同一份快取反覆被讀取很多次的 Agent（例如多輪工具呼叫的 coding agent）受影響比例最小，因為讀取（95% 折扣）才是這類工作負載的成本大頭，寫入只占一小部分。

### 競爭格局影響

目前三大廠的快取寫入收費方式：

| 廠商 | 快取寫入是否加價 | 費率 |
|---|---|---|
| OpenAI（GPT-6 系列） | 是（現行） | 30 分鐘快取 ×1.25，12 小時快取 ×2.5 |
| Anthropic（Claude） | 是（現行） | 5 分鐘快取 ×1.25，1 小時快取 ×2 |
| **Google（Gemini 4 Hydrogen／Neon，2027-01-12 起）** | **是（新增）** | **預設 ×1.25，TTL 越長費率可能更高（確切梯度未公布）** |
| Google（Gemini 4 Carbon／Argon） | 否（不支援明確快取） | 維持寫入=標準 input 價 |

Google 這次補上的 1.25 倍預設費率，剛好卡在 OpenAI（1.25x 起）和 Anthropic（1.25x 起）兩家現有的最低檔之間，等於是三家公司終於把「快取寫入」這個動作的最低定價收斂到同一個數字。差別是 Google 用 TTL 連續可調（而不是像 OpenAI／Anthropic 那樣分固定時間檔），理論上可以比對手更精細地按快取存活時間收費，但「越長費率更高」目前只公布了方向，沒公布具體梯度表。

### 行動建議

- 如果你在 Vertex AI 上用 Gemini 4 Hydrogen 或 Neon 建明確快取：先盤點自己的快取建立頻率和平均讀取次數，算出「每個快取平均被讀幾次」，讀取次數低的工作負載會被這次加價影響最明顯。
- 如果你在用 Gemini 4 Carbon 或 Argon：這次變動跟你無關，這兩個型號目前只支援隱性快取，沒有明確快取、也沒有快取寫入加價。
- 不要假設 TTL 越長的梯度費率會跟 OpenAI／Anthropic 的固定檔位（1.25x／2x／2.5x）一樣，Google 目前只公布「預設 1.25x、更長更貴」的方向，沒給實際數字，等官方公布 TTL 梯度表後再重新試算。
- Gemini Developer API（`ai.google.dev`，非 Vertex AI）目前沒有明確快取功能，這次變動只影響 Vertex AI（Gemini Enterprise Agent Platform）這條路徑的使用者。

## 時效提醒（如有促銷/sunset）

:clock: **生效日期**：2027-01-12。Gemini 4 Hydrogen 與 Gemini 4 Neon（含 Neon for cyber）的快取寫入從這天起預設收標準 input 價的 1.25 倍，TTL 越長費率可能更高（確切梯度尚未公布）。在此之前快取寫入維持跟一般 input token 同價。

## 今日收穫

Google 這次公告的寫法跟本系列之前看到的「只給方向、不給數字」是同一套模式——1.25x 是確定的預設值，但「TTL 越長費率更高」這句話沒有附梯度表，使用者現在沒辦法事先算出自己該用多長的 TTL 才划算。更有意思的是範圍切得很細：同樣是 Gemini 4，Carbon／Argon（公司目前主推的旗艦）完全不受影響，只有 Hydrogen／Neon 這兩個明確快取功能較新的型號被加價，說明「漲價」和「補齊功能」這次是綁在一起發生的——使用者拿到了 TTL 自訂的新能力，但代價是寫入費率，兩件事沒辦法分開看。

## 參考資料

- [Gemini Enterprise Agent Platform release notes（Google Cloud 官方）](https://docs.cloud.google.com/gemini-enterprise-agent-platform/release-notes)
- [Context caching overview（Google Cloud 官方文件）](https://docs.cloud.google.com/gemini-enterprise-agent-platform/models/context-cache/context-cache-overview)
- [Gemini 4 Neon 模型頁（Google Cloud 官方）](https://docs.cloud.google.com/gemini-enterprise-agent-platform/models/gemini/4-neon)
- [Gemini 4 Carbon 模型頁（Google Cloud 官方，未列入此次變動）](https://docs.cloud.google.com/gemini-enterprise-agent-platform/models/gemini/4-carbon)
- [Data Studios：AI API pricing this week — OpenAI healthcare models from $2, Claude Opus 4.5 retires](https://www.datastudios.org/post/ai-api-pricing-this-week-openai-healthcare-models-claude-opus-4-5-retirement)

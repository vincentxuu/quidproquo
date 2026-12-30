---
title: "定價追蹤｜Gemini 4 快取寫入 2027-01-12 起加收 1.25 倍，單輪、不重複的請求最吃虧"
date: 2026-12-18
category: daily
type: digest
tags: [ai-agent, pricing, daily, google]
lang: zh-TW
description: "Google 在官方定價頁與快取文件公告，2027-01-12 起 Gemini 4 全系列的快取寫入按基礎輸入價的 1.25 倍計費，快取讀取維持 0.05 倍，換來預設最短 5 分鐘的快取窗口；可在請求層級關閉寫入"
tldr: "Gemini 4 全系列從 2027-01-12 起，寫入快取的 token 改收基礎輸入價的 1.25 倍，讀取仍是 0.05 倍。多輪 Agent 迴圈多半仍划算，單輪、不重複的長 prompt 會多付 25%，可用 cache_control 關閉寫入。"
series:
  name: "AI Pricing Watch"
  order: 55
---

> :globe: [English version](/posts/daily/2026-12-18-pricing-google-gemini-4-cache-write-surcharge-en)

## 變更摘要

Google 在 Gemini API 的定價頁和快取文件加上同一則警告：2027-01-12 起，Gemini 4 全系列的快取寫入按服務層級基礎輸入價的 1.25 倍計費。到目前為止，寫入快取沒有加價。快取讀取不變，仍是基礎輸入價的 0.05 倍（折 95%）。Google 給的交換條件是「更可預測」：寫進快取的內容，預設至少 5 分鐘內都享有 95% 的讀取折扣。

這個變動在 12 月 11 日就進了 Gemini API 更新紀錄，本站先前沒有單獨追蹤。它的重點不在單價，而在計費形狀：過去「快取只會省不會多花」，之後變成「快取是一筆要回本的投資」。多輪 Agent 迴圈會在第二輪就回本，單輪、每次內容都不同的請求則是純加價，除非主動關掉寫入。

## 前後對照

單價表沒變，變的是快取寫入這個計費項目。下表以 Standard 層級、付費方案、每 100 萬 token 計算；寫入價是依官方的 1.25 倍規則換算。

| 項目 | 舊 | 新 | 變化 | 生效日 |
|---|---|---|---|---|
| Gemini 4 Carbon 快取寫入 | $4.00（無加價） | $5.00 | ↑25% | 2027-01-12 |
| Gemini 4 Neon 快取寫入 | $3.00（無加價） | $3.75 | ↑25% | 2027-01-12 |
| Gemini 4 Hydrogen 快取寫入 | $1.50（無加價） | $1.875 | ↑25% | 2027-01-12 |
| 快取讀取（全系列） | 基礎價 × 0.05 | 基礎價 × 0.05 | 不變 | — |
| 快取保存窗口 | 盡力而為 | 預設至少 5 分鐘 | 變保證 | 2027-01-12 |
| Batch API | 免費隱式快取 | 免費隱式快取 | 不變，日後另行公告 | — |
| Gemini 3 與更早的模型 | 不變 | 不變 | 不受影響 | — |

快取只支援隱式模式，預設開啟。不改任何請求內容，符合條件的 prompt 就會自動以 5 分鐘 TTL 寫入快取，並按 1.25 倍計費。快取的門檻是 4,096 個輸入 token，低於這個長度的請求不會進快取，也就不受影響。

## 成本試算

試算用 Gemini 4 Carbon（Standard：輸入 $4.00、輸出 $20.00、快取讀取 $0.20，每 100 萬 token）。假設所有可快取的 token 都會被寫入快取，這是對成本不利的上限情境。

**場景 A：多輪 Agent 迴圈**。每個 session 10 輪，第一輪輸入 20,000 token；之後每輪重送前面累積的 19,000 token（命中快取），再加 1,000 個新 token；每輪輸出 500 token。每天 1,000 個 session，一個月 30,000 個。

| | 舊定價 | 新定價 | 月差 |
|---|---|---|---|
| Input 成本/月 | $4,506 | $5,376 | +$870 |
| Output 成本/月 | $3,000 | $3,000 | $0 |
| **合計** | **$7,506** | **$8,376** | **+$870（↑11.6%）** |

**場景 B：單輪、內容不重複的長 prompt**。每天 10,000 則請求，每則 6,000 input token（超過 4,096 門檻）加 500 output token，一個月 300,000 則。

| | 舊定價 | 新定價（未關寫入） | 新定價（關閉寫入） |
|---|---|---|---|
| Input 成本/月 | $7,200 | $9,000 | $7,200 |
| Output 成本/月 | $3,000 | $3,000 | $3,000 |
| **合計** | **$10,200** | **$12,000（↑17.6%）** | **$10,200** |

場景 A 的加價已經包含 95% 的讀取折扣，所以只漲 11.6%，不是 25%；場景 B 沒有任何命中，寫入加價整個落在帳單上。這兩個數字是依上述假設推算，不是 Google 公布的數字，實際帳單看你的命中率。

## 對開發者/企業的影響

### 誰最受益

沒有人真正「受益」，但多輪對話、coding assistant、Agent 迴圈是受影響最小的一群。Google 文件的說法是，這類工作負載在快取窗口持續刷新時會維持 95% 的讀取折扣。5 分鐘的保證窗口也讓命中率更好預測：以前快取能留多久是盡力而為，以後有下限。

### 競爭格局影響

單價沒動，Gemini 4 三個型號相對其他廠商的位置不變。下表是目前各家主力型號的標準價（每 100 萬 token，美元），出處是 aitokencost.dev 對各家官方定價頁的彙整。

| 模型 | Input | 快取讀取 | Output |
|---|---|---|---|
| Gemini 4 Hydrogen | $1.50 | $0.075 | $7.50 |
| Claude Sonnet 5.5 | $2.00 | $0.10 | $10.00 |
| GPT-6.2 Sol | $2.00 | $0.10 | $10.00 |
| Gemini 4 Neon | $3.00 | $0.15 | $15.00 |
| Gemini 4 Carbon | $4.00 | $0.20 | $20.00 |

我沒有讀到 Anthropic 與 OpenAI 的快取寫入規則，這篇不比較各家的寫入價。這代表一件事：拿快取讀取價比較時，Gemini 4 之後要多算一筆寫入成本，才是同口徑。

### 行動建議

- 如果你在用 Gemini 4 跑多輪 Agent：不用急著改，先看帳單裡實際的快取命中率；命中率高，加價會被讀取折扣吸收
- 如果你在用 Gemini 4 跑單輪、每次內容都不同的長 prompt（批次摘要、一次性分類）：在 1 月 12 日前把 `cache_control` 加進請求並關閉寫入，這樣維持 1.0 倍輸入價。Google 說可以提前加，到 1 月 12 日才生效
- 如果你的流量是離線批次：改走 Batch API，目前不在這次變動範圍內

## 時效提醒

**快取寫入加價生效日**：2027-01-12。到期前不用做任何事就會被計費；要避免就先加上關閉寫入的請求參數。

同一個月還有兩件跟 Google 有關的日期，順手記下：

- **TTS 預覽模型下架**：`gemini-2.5-flash-preview-tts`、`gemini-2.5-pro-preview-tts` 與 `gemini-3.1-flash-tts-preview` 的下架日是 2026-12-18，也就是今天。Google 建議改用 `gemini-3.8-flash-tts` 或 `gemini-3.8-flash-lite-tts`
- **Gemini 3.8 Flash-Lite TTS 促銷價結束**：2026-12-31 前輸入 $0.50（文字）、輸出 $6.00（音訊）；2027-01-01 起分別變成 $1.00 與 $12.00，都是翻倍

## 今日收穫

我原本把「快取」當成純省錢工具：開了就划算，所以只在讀取價上比較各家。這次的改動說明，快取價格可以拆成寫入與讀取兩段，讀取折扣再大，也要看你的 prompt 會不會被重複讀。以後比較快取成本，要先問自己的流量是「重複前綴」還是「一次性長文」。

## 參考資料

- [Context caching - Gemini API（Upcoming Gemini 4 caching and pricing changes）](https://aistudio.google.com/docs/caching#gemini-4-caching-pricing-changes)
- [Gemini Developer API pricing - Gemini API](https://aistudio.google.com/docs/pricing)
- [Google to charge 1.25x for Gemini 4 cache writes from January 12 | MLQ.ai](https://mlq.ai/news/google-to-charge-125x-for-gemini-4-cache-writes-from-january-12/)
- [AI API Price Changes December 2026: Token Price Log | aitokencost.dev](https://aitokencost.dev/ai-api-price-changes/)
- [Gemini API deprecations（TTS 預覽模型下架）](https://aistudio.google.com/docs/deprecations)

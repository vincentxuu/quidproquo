---
title: "定價追蹤｜Gemini 3.8 Flash 與 3.6 Flash 2027-01-01 起價格翻倍，還剩 13 天"
date: 2026-12-19
category: daily
type: digest
tags: [ai-agent, pricing, daily, google]
lang: zh-TW
description: "Google 官方定價頁已列出日期：Gemini 3.8 Flash 與 3.6 Flash 的 input、output、快取、Batch、Flex、Priority 全部在 2027-01-01 起翻倍，Flash 級的低價優勢跟著縮水"
tldr: "Gemini 3.8 Flash 與 3.6 Flash 的標準價從 2027-01-01 起由 $0.75／$3.75 漲到 $1.50／$7.50（每 100 萬 token），Batch、Flex、Priority、快取與 TTS 也一起翻倍。價格追平 Gemini 4 Hydrogen，還在跑 Flash 的 Agent 現在就該重算帳。"
series:
  name: "AI Pricing Watch"
  order: 56
---

> :globe: [English version](/posts/daily/2026-12-19-pricing-google-gemini-3-flash-price-double-en)

## 變更摘要

Gemini API 官方定價頁現在對 Gemini 3.8 Flash 與 3.6 Flash 的每一個價格欄位都寫了兩行：2026 年 12 月 31 日以前一個價，2027 年 1 月 1 日起另一個價，而且新價剛好是舊價的兩倍。標準層、Batch、Flex、Priority、快取讀取與快取保存費都一起翻倍，同頁的 3.8 Flash TTS 與 Flash-Lite TTS 也是。

本站 12 月 11 日提過這件事，當時只有第三方追蹤站的整理，我沒有在 Google 官方頁確認。今天直接讀到官方頁的日期，所以這篇把它當成正式事件追蹤。翻倍之後，3.8 Flash 的 $1.50／$7.50 和 Gemini 4 Hydrogen 的牌價一樣，Flash 級「比旗艦線便宜一截」的定位消失了。

## 前後對照

下表以付費方案、每 100 萬 token 計算，數字讀自 Gemini API 官方定價頁。3.8 Flash 與 3.6 Flash 的牌價相同，所以合併一欄。

| 項目 | 舊 | 新 | 變化 | 生效日 |
|---|---|---|---|---|
| Standard Input | $0.75 | $1.50 | ↑100% | 2027-01-01 |
| Standard Output（含 thinking） | $3.75 | $7.50 | ↑100% | 2027-01-01 |
| Standard 快取讀取 | $0.075 | $0.15 | ↑100% | 2027-01-01 |
| Batch／Flex Input | $0.375 | $0.75 | ↑100% | 2027-01-01 |
| Batch／Flex Output | $1.875 | $3.75 | ↑100% | 2027-01-01 |
| Batch／Flex 快取讀取 | $0.0375 | $0.075 | ↑100% | 2027-01-01 |
| Priority Input | $1.35 | $2.70 | ↑100% | 2027-01-01 |
| Priority Output | $6.75 | $13.50 | ↑100% | 2027-01-01 |
| 快取保存費（每 100 萬 token 每小時） | $0.50 | $1.00 | ↑100% | 2027-01-01 |
| 3.8 Flash TTS：文字 input／音訊 output | $0.50／$9.00 | $1.00／$18.00 | ↑100% | 2027-01-01 |

3.8 Flash 的 Standard 快取讀取欄位，我讀到的官方頁片段被省略；$0.15 這個數字來自第三方追蹤站 aiganak.com，並和官方頁上 Batch 快取價 $0.0375 → $0.075 的比例一致，但這一格我沒有直接在官方頁讀到。3.6 Flash 的 $0.075 → $0.15 則是官方頁直接寫的。

## 成本試算

**場景**：一個每天處理 10,000 則客服對話的 Agent（平均每則 1,500 input tokens + 500 output tokens），用 Gemini 3.8 Flash Standard、不使用快取，一個月 30 天，共 300,000 則。

| | 舊定價 | 新定價 | 月差 |
|---|---|---|---|
| Input 成本/月（4.5 億 token） | $337.50 | $675.00 | +$337.50 |
| Output 成本/月（1.5 億 token） | $562.50 | $1,125.00 | +$562.50 |
| **合計** | **$900.00** | **$1,800.00** | **+$900.00（↑100%）** |

絕對金額不大，但翻倍是整條線性的：流量放大 100 倍，月帳單就是從 $90,000 變 $180,000。這個試算沒有算 thinking token，實際 output 通常更高，漲幅的金額也會跟著放大。

## 對開發者/企業的影響

### 誰最受益

沒有人受益。受影響最大的是「因為便宜才選 Flash」的高流量工作負載：大量分類、抽取、客服分流、批次摘要。這類流量的成本幾乎全是 token 單價，沒有別的槓桿可以吸收。Batch 與 Flex 也一起翻倍，原本靠它們再砍五成的人，折扣的基準價也變了。

### 競爭格局影響

2027-01-01 之後，各家主力型號的標準價（每 100 萬 token，美元）大致如下。其他廠商的數字出自第三方彙整站 satcove.com 的 2026 年 12 月價格表，我沒有逐一對照各家官方頁。

| 模型 | Input | Output | 備註 |
|---|---|---|---|
| Claude Haiku 5.5 | $0.10 | $0.50 | 100K prompt 以內；超過為 $0.50／$2.50 |
| GPT-6 Luna | $0.10 | $0.50 | OpenAI 最低階 |
| GPT-6.1 Terra | $1.00 | $5.00 | OpenAI 中階 |
| **Gemini 3.8 Flash（新價）** | **$1.50** | **$7.50** | 與 Gemini 4 Hydrogen 同價 |
| Gemini 4 Hydrogen | $1.50 | $7.50 | 最低階的 Gemini 4 |
| Claude Sonnet 5.5 | $2.00 | $10.00 | — |
| GPT-6.2 Sol | $2.00 | $10.00 | — |

翻倍之後，3.8 Flash 比 GPT-6.1 Terra 貴 50%，離 Sonnet 5.5 與 GPT-6.2 Sol 只剩 25% 的差距。如果這三者在你的任務上品質差不多，繼續留在 3.8 Flash 的理由就只剩遷移成本。

### 行動建議

- 如果你在用 Gemini 3.8 Flash 或 3.6 Flash 跑大量低複雜度請求：用上面的場景把自己的月流量代進去，在 12 月 31 日前評估 Claude Haiku 5.5、GPT-6 Luna 這類更低價的型號，跑一輪自己的 eval
- 如果你的流量不急：把非即時的工作移到 Batch 或 Flex，單價雖然也翻倍，仍然是 Standard 的一半
- 如果你需要 Flash 級以上的品質：把 3.8 Flash 和 Gemini 4 Hydrogen 擺在一起重跑 eval，兩者之後價格相同，不該再為了省錢選舊的那個
- 在 2027-01-01 前不用做任何事，舊價會維持到 12 月 31 日

## 時效提醒

**價格翻倍生效日**：2027-01-01。12 月 31 日以前仍照舊價計費，新價從 1 月 1 日的請求開始套用。

同頁還有 TTS 一併翻倍：3.8 Flash TTS 的音訊 output 從 $9.00 到 $18.00，3.8 Flash-Lite TTS 從 $6.00 到 $12.00（後者本站 12 月 18 日的文章已經記過）。

## 今日收穫

我之前把「Flash 級」當成一個穩定的價格帶：新世代出來，舊世代就留在原價慢慢退場。這次看到的是另一種走法，舊世代沒被砍也沒下架，而是被直接拉到和較新的低階旗艦同價。Flash 的價格不是定位出來的，是 Google 在決定它想讓你選哪個型號。選型時除了看牌價，也該看它的價格有沒有被標上到期日。

## 參考資料

- [Gemini Developer API pricing - Gemini API（3.8 Flash、3.6 Flash、TTS 的 2026-12-31 與 2027-01-01 兩段價格）](https://aistudio.google.com/docs/pricing)
- [LLM API price changes: OpenAI, Anthropic and Google | aiganak.com（2027-01-01 翻倍的公告紀錄）](https://aiganak.com/llm-price-changes)
- [AI API price changes log (2026) | aitokencost.dev](https://aitokencost.dev/ai-api-price-changes)
- [AI model API prices per million tokens, December 2026 | satcove.com（競品牌價）](https://satcove.com/blog/ai-model-api-prices-per-million-tokens-december-2026)
- [定價追蹤｜Gemini 4 快取寫入 2027-01-12 起加收 1.25 倍](/posts/daily/2026-12-18-pricing-google-gemini-4-cache-write-surcharge)

---
title: "定價追蹤｜Gemini 4 Argon 12/15 停用，請求自動轉到 Carbon，牌價不變但帳單可能變"
date: 2026-12-11
category: daily
type: digest
tags: [ai-agent, pricing, daily, google]
lang: zh-TW
description: "Google 在 2026-12-01 的 Gemini API 更新日誌公告 gemini-4-argon 棄用：12 月 15 日起 AI Studio 不能選，API 請求自動路由到 gemini-4-carbon。兩者牌價相同（$4/$20），但 Carbon 可能花更多思考 token"
tldr: "Google 公告 gemini-4-argon 在 2026-12-15 停用，之後所有 API 請求自動路由到 gemini-4-carbon，牌價都是 $4.00/$20.00 每百萬 token，不用改程式也不會報錯。但 Google 自己提醒 Carbon 在複雜任務可能花更多思考 token，output 帳單與延遲要在 12/15 前用自己的流量實測。"
series:
  name: "AI Pricing Watch"
  order: 53
---

> :globe: [English version](/posts/daily/2026-12-11-pricing-google-gemini-4-argon-deprecation-routing-en)

## 變更摘要

Google 在 2026-12-01 的 Gemini API 更新日誌裡把 `gemini-4-argon` 標為棄用：12 月 15 日起，Argon 不能再在 Google AI Studio 選取，所有打到 `gemini-4-argon` 的 API 請求會自動轉到 `gemini-4-carbon`，按 Carbon 的牌價計費。這跟 OpenAI、Anthropic 的下架不同，Google 這次不是讓舊模型 ID 報錯，而是在伺服器端默默換人。牌價沒變（Standard 都是 $4.00／$20.00），所以帳單上看不出漲價；真正的風險在於換了模型之後，同一個請求花的思考 token 和延遲可能不一樣。

## 前後對照

| 項目 | 舊 | 新 | 變化 | 生效日 |
|---|---|---|---|---|
| gemini-4-argon 狀態 | 可選、可呼叫 | AI Studio 不可選；API 請求路由到 gemini-4-carbon | 棄用 | 2026-12-15 |
| Standard Input | $4.00/1M tokens | $4.00/1M tokens（Carbon 牌價） | 0% | 2026-12-15 |
| Standard Output（含思考 token） | $20.00/1M tokens | $20.00/1M tokens（Carbon 牌價） | 0% | 2026-12-15 |
| Cached Input | $0.20/1M tokens | $0.20/1M tokens | 0% | 2026-12-15 |
| Batch／Flex／Priority | 與 Carbon 相同 | 與 Carbon 相同 | 0% | 2026-12-15 |
| 每次請求的實際 output token | Argon 行為 | Carbon「可能花更多思考 token」 | 官方未量化 | 2026-12-15 |

Google 的原文說 Carbon 與 Argon 共用同一套 API schema 與 rate limit，所以現有整合不會壞。

## 成本試算

牌價相同，所以試算的重點是「Carbon 多花思考 token」的敏感度。Google 沒有給多花多少的數字，下面的比例是我假設的情境，不是官方數據。

**場景**：一個每天處理 10,000 則客服對話的 Agent（平均每則 1,500 input tokens + 500 output tokens），跑在 Standard 等級。月用量為 300,000 則對話，input 450M tokens、output 150M tokens。

| | 路由前（Argon） | Carbon 多 10% output（假設） | Carbon 多 30% output（假設） |
|---|---|---|---|
| Input 成本/月 | $1,800 | $1,800 | $1,800 |
| Output 成本/月 | $3,000 | $3,300 | $3,900 |
| **合計** | **$4,800** | **$5,100（↑6.3%）** | **$5,700（↑18.8%）** |

每多 1% 的 output token，這個場景每月多 $30。

## 對開發者/企業的影響

### 誰最受益

沒有人因為價格受益，這是個「不處理也不會壞，但可能默默變貴」的變動。受影響最大的是把 `thinking_level` 開高、`max_output_tokens` 設得寬鬆的 Agent：這類請求思考量本來就大，換模型後的差異最容易放大。另一頭，只用 AI Studio 手動試 prompt 的人 12/15 之後會發現下拉選單裡沒有 Argon，要自己換。

### 競爭格局影響

Carbon 是 Gemini 4 的主力型號，Argon 退場後 Gemini 4 的產品線收斂成 Hydrogen、Neon、Carbon 三檔。主要模型 Standard 牌價（input／output，每百萬 token）：

| 模型 | Input | Output | 備註 |
|---|---|---|---|
| Gemini 4 Hydrogen | $1.50 | $7.50 | 最低階 |
| Claude Sonnet 5.5 | $2.00 | $10.00 | 同價位中階 |
| GPT-6.2 Sol | $2.00 | $10.00 | 同價位中階 |
| Gemini 4 Neon | $3.00 | $15.00 | Google 建議要更快回應時改用 |
| **Gemini 4 Carbon（Argon 轉入）** | **$4.00** | **$20.00** | 與 Claude Opus 5.5 同價 |
| Claude Opus 5.5 | $4.00 | $20.00 | — |

Google 自己在公告裡同時推了 Neon，理由是回應較快、每輪 token 花費較低。也就是說，如果你原本是因為延遲或成本在意 Argon，Neon 可能比 Carbon 更適合，值得一併比較。

### 行動建議

- 如果你的程式碼寫死 `gemini-4-argon`：12/15 前改成 `gemini-4-carbon`，趁還能並排比較時跑一輪自己的評測，別等到被自動路由。
- 如果你重視延遲和每輪 token 花費：同時試 `gemini-4-neon`（$3／$15），Google 的遷移指南有專章。
- 不管選哪個，都先檢查 `thinking_level`、`max_output_tokens` 和 client timeout：Google 明講這三項要在 12/15 前回顧。
- 用量大的團隊在 12/15 前後各抓一週的 output token 平均值，確認帳單沒有因為路由悄悄上升。

## 時效提醒（如有促銷/sunset）

**停用日期**：2026-12-15。AI Studio 不再能選 `gemini-4-argon`，API 請求自動路由到 `gemini-4-carbon`。Google 的棄用頁在 12/2 之前這一列還寫「尚未公告停用日」，12/15 日期是之後才補上的。請在此之前遷移至 `gemini-4-carbon`（或 `gemini-4-neon`）。遷移指南：Google 的 Gemini 4 Carbon migration guide 與 Gemini 4 Neon migration guide，連結見下方參考資料。

另一個 Google 的相關日期：Gemini 3.8 Flash 與 3.6 Flash 的介紹價預定在 2027-01-01 結束，價格會翻倍（出自第三方價格追蹤站 AI Token Cost 的整理，我沒有在 Google 官方頁面直接確認這一項）。

## 今日收穫

我之前把「模型下架」想成二選一：還能用，或報錯。Google 的做法是第三種：舊 ID 繼續回應，背後換了模型。這對成本追蹤很棘手，因為牌價表一個數字都沒動，變化全藏在每次請求花多少思考 token 裡。以後遇到「自動路由」類的公告，帳單要看實際 token 用量，不是看牌價。

## 參考資料

- [Google AI Studio Docs：Gemini API changelog（2026-12-01 Gemini 4 Argon 棄用與自動路由）](https://ai.google.dev/gemini-api/docs/changelog)
- [Google AI Studio Docs：Deprecations（gemini-4-argon 停用日 2026-12-15、替代 gemini-4-carbon）](https://ai.google.dev/gemini-api/docs/deprecations)
- [Google AI Studio Docs：Pricing（Gemini 4 Carbon／Argon 牌價）](https://ai.google.dev/gemini-api/docs/pricing)
- [AI Signal：Gemini 4 Argon Retires Dec 15: Cost of Moving](https://aisignalhq.com/posts/gemini-4-argon-retires-december-15-2026-cost-of-moving/)
- [AI Token Cost：AI API Token Pricing & Price Changes Log（2026-12-10 更新）](https://aitokencost.dev/ai-api-price-changes/)

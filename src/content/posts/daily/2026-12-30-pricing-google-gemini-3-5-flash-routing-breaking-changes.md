---
title: "定價追蹤｜gemini-3.5-flash 已自動導向 3.6 Flash，帶三項破壞性變更，1/1 起還跟著翻倍計價"
date: 2026-12-30
category: daily
type: digest
tags: [ai-agent, pricing, daily, google]
lang: zh-TW
description: "Google 官方棄用頁寫明 gemini-3.5-flash 已棄用，12/15 起 API 請求自動導向 gemini-3.6-flash：預填 model 回合會回 HTTP 400、temperature／top_p／top_k 被靜默忽略、工具呼叫前要求輸出 XML／YAML 可能變成 MALFORMED_FUNCTION_CALL"
tldr: "Google 的 Gemini API 棄用頁寫明：gemini-3.5-flash 已棄用，端點沒關但自動導向 gemini-3.6-flash，12 月 15 日生效，且帶三項破壞性變更：預填 model 回合回 HTTP 400、取樣參數被靜默忽略、工具呼叫前的原始結構化文字可能觸發 MALFORMED_FUNCTION_CALL。3.6 Flash 的牌價 1 月 1 日起翻倍，仍寫死 3.5 Flash 的程式碼不改一行就會踩到這些變化。"
series:
  name: "AI Pricing Watch"
  order: 58
---

> :globe: [English version](/posts/daily/2026-12-30-pricing-google-gemini-3-5-flash-routing-breaking-changes-en)

## 變更摘要

Google 的 Gemini API 棄用頁現在寫得很直接：`gemini-3.5-flash` 已棄用，在 Google AI Studio 裡選不到，但端點還活著，API 請求會自動導向 `gemini-3.6-flash`，生效日是 2026 年 12 月 15 日。這不是單純換個模型名稱，頁面列出三項破壞性變更，其中兩項不改程式碼就會壞或悄悄變樣。

第三方追蹤站 docswatch 在 12 月 29 日標出這次頁面改寫，並把它列為高影響。我讀到的官方頁沒有標示改寫時間，所以「頁面哪一天改的」這件事只有第三方的說法；生效日 12 月 15 日則是官方頁自己寫的。對還在用舊字串的人，時間壓力來自另一個日期：導向的新模型 3.6 Flash，標準價 1 月 1 日起從 $0.75／$3.75 漲到 $1.50／$7.50。

## 前後對照

下表只放官方頁直接寫到的項目。

| 項目 | 舊 | 新 | 變化 | 生效日 |
|---|---|---|---|---|
| `gemini-3.5-flash` 的請求 | 由 3.5 Flash 處理 | 自動導向 `gemini-3.6-flash` | 模型被換掉 | 2026-12-15 |
| 結尾是 model 回合的請求（含預填、model 後接空 user 回合） | 可送出 | 回 HTTP 400 | 直接失敗 | 2026-12-15 |
| `temperature`、`top_p`（範圍內）與 GenerateContent 的 `top_k` | 生效 | 被靜默忽略 | 輸出分布悄悄改變 | 2026-12-15 |
| 超出範圍的取樣值、Interactions API 的 `top_k` | 依舊行為 | 回 HTTP 400 | 直接失敗 | 2026-12-15 |
| 工具呼叫前要求原始結構化文字（XML、YAML） | 可運作 | 可能觸發 `MALFORMED_FUNCTION_CALL` | 可能失敗 | 2026-12-15 |
| 3.6 Flash Standard Input | $0.75/1M tokens | $1.50/1M tokens | ↑100% | 2027-01-01 |
| 3.6 Flash Standard Output（含 thinking） | $3.75/1M tokens | $7.50/1M tokens | ↑100% | 2027-01-01 |
| 3.6 Flash 快取讀取 | $0.075/1M tokens | $0.15/1M tokens | ↑100% | 2027-01-01 |

要注意的限制：棄用頁對 `gemini-2.5-flash` 與 `gemini-2.5-pro` 都明寫了「依哪個模型的費率計價」，但對 `gemini-3.5-flash` 沒有這句。所以「導向後按 3.6 Flash 牌價計費」是我的推論，不是官方明文。如果你的帳單對這件事敏感，請直接看用量報表的模型欄位確認。

## 成本試算

**場景**：一個每天處理 10,000 則客服對話的 Agent（平均每則 1,500 input tokens + 500 output tokens），一個月 30 天，共 300,000 則，假設導向後按 3.6 Flash 牌價計費、不使用快取。

| | 12 月底牌價 | 2027-01-01 起 | 月差 |
|---|---|---|---|
| Input 成本/月（4.5 億 token） | $337.50 | $675.00 | +$337.50 |
| Output 成本/月（1.5 億 token） | $562.50 | $1,125.00 | +$562.50 |
| **合計** | **$900.00** | **$1,800.00** | **+$900.00（↑100%）** |

這個試算只反映 3.6 Flash 的牌價翻倍，沒有算 3.5 Flash 原本的價格，因為我沒有在官方頁讀到它的現行牌價，不能拿來比較。thinking token 也沒有算進去，實際 output 通常更高。

## 對開發者/企業的影響

### 誰最受益

沒有人從這次變更受益。受影響最大的是兩類程式。第一類是用預填 model 回合「引導」輸出的，例如先塞一個 `{` 逼模型接著吐 JSON；第二類是把 `temperature` 調低來換取穩定輸出的。前者會直接收到 400，後者更麻煩：不報錯、輸出卻變了，要靠評測才抓得到。

### 競爭格局影響

導向後 3.5 Flash 這條線等於和 3.6 Flash 同價位。3.6 Flash 與 3.8 Flash 的牌價相同，1 月 1 日起又和 Gemini 4 Hydrogen 的 $1.50／$7.50 一樣（見本站 12 月 19 日那篇）。同頁價目表裡，`gemini-3.5-flash-lite` 是目前最便宜的 Flash 級選項：

| 模型 | Input | Output | 備註 |
|---|---|---|---|
| gemini-3.5-flash-lite | $0.30 | $2.50 | 官方價目表，不在 1/1 漲價名單 |
| gemini-3.6-flash（2026 年底） | $0.75 | $3.75 | 3.5 Flash 請求的導向目標 |
| gemini-3.6-flash（2027-01-01 起） | $1.50 | $7.50 | 價格翻倍 |

單位為 USD／1M tokens。

### 行動建議

- 如果你的程式還寫死 `gemini-3.5-flash`：現在就把字串明確改成 `gemini-3.6-flash`，並在測試環境重跑一遍，不要讓導向替你換模型。
- 如果你有用預填 model 回合：改成 system instruction 或結構化輸出，Google 的 3.6 migration 文件和棄用頁都是這樣建議。
- 如果你靠 `temperature`、`top_p`、`top_k` 控制穩定度：把它們從請求裡拿掉，改用明確規則的 system instruction，再用評測確認輸出品質沒掉。
- 如果你的 Agent 在工具呼叫前要求模型先寫 XML 或 YAML：看 Google 的「Workarounds for pre-tool text requirements」，並檢查 `MALFORMED_FUNCTION_CALL` 的比例。
- 如果成本是主要考量：用 3.5 Flash-Lite 重跑一次評測，看品質夠不夠；它的 input 只有 3.6 Flash 1 月 1 日後價格的五分之一。

## 時效提醒（如有促銷/sunset）

**生效日期**：2026-12-15（導向與三項破壞性變更，已經生效）；2027-01-01（3.6 Flash 標準價翻倍）。官方頁寫的是「端點仍在、自動導向」，沒有公布 `gemini-3.5-flash` 的停用日，所以現在沒有「最後期限」，只有已經在發生的行為改變。請直接改用 `gemini-3.6-flash`，並參考 [API changes and parameter updates](https://ai.google.dev/gemini-api/docs/whats-new-gemini-3.6#api-changes-and-parameter-updates)。

## 今日收穫

我原本把「端點不會關閉、自動導向」當成對使用者友善的軟著陸。這次的三項變更說明，導向其實是最難除錯的一種遷移：沒有人通知你、請求看起來照常成功，但行為已經換成另一個模型的規則。對正式環境來說，寧可模型明確下架、強迫你改，也好過靜默換掉。

## 參考資料

- [Google AI for Developers：Gemini deprecations（gemini-3.5-flash 棄用、導向 gemini-3.6-flash 與三項破壞性變更）](https://ai.google.dev/gemini-api/docs/deprecations)
- [Google AI for Developers：Gemini API pricing（3.6 Flash 與 3.5 Flash-Lite 單價，3.6 Flash 1/1 起翻倍）](https://ai.google.dev/gemini-api/docs/pricing)
- [Google AI for Developers：What's new in Gemini 3.6（API changes and parameter updates）](https://ai.google.dev/gemini-api/docs/whats-new-gemini-3.6)
- [docswatch：Gemini 3.5 Flash routing now brings three breaking changes（2026-12-29，第三方偵測頁面改寫）](https://docswatch.stevetoth.ai/gemini/gemini-api-deprecations/2026-12-29)
- [本站：定價追蹤｜Gemini 3.8 Flash 與 3.6 Flash 2027-01-01 起價格翻倍](/posts/daily/2026-12-19-pricing-google-gemini-3-flash-price-double)

---
title: "定價追蹤｜Google Gemini 4 Carbon／Argon 促銷價到期，今天起漲一倍"
date: 2026-12-01
category: daily
type: digest
tags: [ai-agent, pricing, daily, google]
lang: zh-TW
description: "Google 官方定價頁確認 Gemini 4 Carbon 與 Argon 的介紹價從 2026-12-01 起恢復正式牌價：input $2→$4、output $10→$20，Batch／Priority 同步雙倍，Neon／Hydrogen 不受影響"
tldr: "Gemini 4 Carbon 與 Argon 的介紹價從今天（2026-12-01）起漲一倍：input $2→$4、output $10→$20，Standard／Batch／Priority 三個等級同步雙倍。漲價後 Carbon／Argon 從原本跟 Claude Sonnet 5.5、GPT-6.2 Sol 同價的中階位置，一口氣跳到跟 Claude Opus 5.5 同價（$4/$20）。Neon、Hydrogen 這兩個較低階的 Gemini 4 型號不受影響。"
series:
  name: "AI Pricing Watch"
  order: 45
---

> :globe: [English version](/posts/daily/2026-12-01-pricing-google-gemini-4-carbon-argon-price-double-en)


## 變更摘要

Google 的 Gemini API 官方定價頁從一開始就寫明 Gemini 4 Carbon 與 Argon 的現行價格只到 2026-11-30，今天（12/1）牌價自動跳到雙倍——input 從 $2 漲到 $4、output 從 $10 漲到 $20，Standard、Batch、Priority 三個等級同步雙倍，連 context caching 也一起漲。這不是突襲式漲價，Google 在兩個型號上線時就把到期日寫進頁面裡，業界也已經追蹤報導了一個多星期；但對還沒調整呼叫邏輯的團隊來說，今天的帳單還是會直接變貴一倍。漲價後 Carbon／Argon 從原本跟 Claude Sonnet 5.5、GPT-6.2 Sol 打平的中階價位，一次跳到跟 Claude Opus 5.5 同一個格子（$4/$20），定位徹底改變。

## 前後對照

| 項目 | 舊（促銷價，至 11/30） | 新（12/1 起） | 變化 | 生效日 |
|---|---|---|---|---|
| Carbon／Argon Standard Input | $2.00/1M tokens | $4.00/1M tokens | ↑100% | 2026-12-01 |
| Carbon／Argon Standard Output | $10.00/1M tokens | $20.00/1M tokens | ↑100% | 2026-12-01 |
| Carbon／Argon Context Caching | $0.10/1M tokens | $0.20/1M tokens | ↑100% | 2026-12-01 |
| Carbon／Argon Batch Input／Output | $1.00／$5.00/1M tokens | $2.00／$10.00/1M tokens | ↑100% | 2026-12-01 |
| Carbon／Argon Flex Input／Output | $1.00／$5.00/1M tokens | $2.00／$10.00/1M tokens | ↑100% | 2026-12-01 |
| Carbon／Argon Priority Input／Output | $3.60／$18.00/1M tokens | $7.20／$36.00/1M tokens | ↑100% | 2026-12-01 |
| Gemini 4 Neon（對照，不受影響） | $3.00／$15.00/1M tokens | 不變 | — | — |
| Gemini 4 Hydrogen（對照，不受影響） | $1.50／$7.50/1M tokens | 不變 | — | — |

## 成本試算

**場景**：一個每天處理 10,000 則客服對話的 Agent（平均每則 1,500 input tokens + 500 output tokens），跑在 Gemini 4 Carbon 或 Argon 的 Standard 等級上。月用量 = 10,000 × 30 天 = 300,000 則對話，input 450M tokens、output 150M tokens。

| | 舊定價（11/30 前） | 新定價（12/1 起） | 月增 |
|---|---|---|---|
| Input 成本/月 | $900 | $1,800 | $900 |
| Output 成本/月 | $1,500 | $3,000 | $1,500 |
| **合計** | **$2,400/月** | **$4,800/月** | **$2,400（↑100%）** |

## 對開發者/企業的影響

### 誰最受益

沒有人受益，這是純粹的漲價。受衝擊最大的是把 Carbon／Argon 當「性價比旗艦」在用的團隊——這兩個型號上線時刻意用促銷價卡在 Claude Sonnet 5.5、GPT-6.2 Sol 的中階價位，吸引的正是想要旗艦等級推理能力、又不想付旗艦等級價格的使用者。這批人今天帳單直接翻倍，受影響程度比本來就付旗艦價的使用者更劇烈（相對漲幅一樣，但原本的「省錢理由」整個消失）。

### 競爭格局影響

漲價後的主要模型價位排名（input／output，USD/1M tokens）：

| 模型 | Input | Output | 備註 |
|---|---|---|---|
| Claude Fable 5.2／Mythos 5.2 | $8.00 | $40.00 | 最貴旗艦 |
| GPT-6.2 Astra | $8.00 | $40.00 | 與 Claude 旗艦同價 |
| **Claude Opus 5.5** | **$4.00** | **$20.00** | — |
| **Gemini 4 Carbon／Argon（新價）** | **$4.00** | **$20.00** | 今天起與 Claude Opus 5.5 同價 |
| Gemini 4 Neon | $3.00 | $15.00 | Google 自家產品線裡現在反而比 Carbon／Argon 便宜 |
| GPT-6.2 Sol | $2.00 | $10.00 | — |
| Claude Sonnet 5.5 | $2.00 | $10.00 | 昨天 Carbon／Argon 還跟它同價 |

漲價前 Carbon／Argon 跟 Claude Sonnet 5.5、GPT-6.2 Sol 擠在同一個 $2/$10 的中階格子；漲價後直接跳到 Claude Opus 5.5 的 $4/$20 格子，等於是把自己從「中階裡最強」重新定位成「旗艦裡較便宜的選項」。順便暴露一個內部排序的奇怪點：Neon 被定位成比 Carbon／Argon 低一階的型號，但漲價後 Neon（$3/$15）反而比 Carbon／Argon（$4/$20）便宜——Google 自家產品線的「能力越高越貴」順序，在這次漲價後出現了錯位。

### 行動建議

- 如果你還在用 Carbon 或 Argon 的 Standard 等級跑量：今天起成本直接翻倍，先確認這筆漲幅有沒有被你的計費或轉嫁機制吃掉，別等到月底帳單才發現。
- 如果你本來是因為「促銷價便宜」才選 Carbon／Argon：現在它跟 Claude Opus 5.5 同價，值得重新跑一次 eval 比較兩邊的實際表現，而不是延用舊的性價比假設。
- 如果你的任務可以降級：Gemini 4 Neon 現在比 Carbon／Argon 便宜 25%，而且沒有時限價格風險（沒有已知的到期日）；先確認 Neon 的能力夠不夠用。
- 如果你用 Batch 或 Flex 跑離峰任務：兩者漲價後價格完全相同（$2/$10），之前靠 Flex 省到的折扣空間在新價下沒有變化，只是基準墊高了一倍。

## 時效提醒（如有促銷/sunset）

:clock: **促銷到期日**：2026-11-30。Gemini 4 Carbon 與 Argon 的介紹價（Standard $2/$10、Batch／Flex $1/$5、Priority $3.6/$18）已到期，從 2026-12-01 起恢復官方牌價（雙倍）。Gemini 3.8 Flash 和 Gemini 3.6 Flash 還有下一波漲價排在 2027-01-01（$0.75/$3.75 → $1.50/$7.50），屬於另一批型號，現在還沒生效。

## 今日收穫

Google 這次的「漲價」其實從兩個型號上線那天就寫在定價頁上了——不是臨時公告，是提前倒數的到期日。但即使時間表完全公開，實際影響力還是要等到今天生效才會被開發者社群大量討論，說明「公開排程的漲價」跟「沒人漲價」在輿論熱度上其實差不多，真正讓人注意到的永遠是生效那一刻的帳單，不是幾週前的公告。另一個意外發現是 Google 自家 Gemini 4 產品線在漲價後出現了定價與能力排序不一致的情況（Neon 比 Carbon／Argon 便宜但官方文件把它定位成較低階型號），這種內部價格梯度的小錯位，通常要等漲價這類事件發生、把舊價格的「剛好卡位」拆掉之後才會顯現出來。

## 參考資料

- [Gemini API Pricing（Google 官方定價頁）](https://ai.google.dev/gemini-api/docs/pricing)
- [Google doubles Gemini 4 Argon and Carbon API prices on December 1](https://deai.org/news/gemini-4-api-price-doubling)
- [Google Doubles Gemini 4 Carbon API Prices From December 1](https://whatsthebigdata.com/ai-news/gemini-4-carbon-api-price-increase)
- [AI model API pricing, Nov 2026: Claude, GPT, Gemini and Grok compared](https://100xfounder.com/ai-model-api-pricing)

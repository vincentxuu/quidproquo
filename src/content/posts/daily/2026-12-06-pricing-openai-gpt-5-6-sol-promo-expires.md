---
title: "定價追蹤｜GPT-5.6 Sol 促銷到期，確認回到原價 $5／$30"
date: 2026-12-06
category: daily
type: digest
tags: [ai-agent, pricing, daily, openai]
lang: zh-TW
description: "OpenAI 官方定價頁確認 GPT-5.6 Sol 的促銷價在 11/30 到期後沒有延長，12/1 起回到促銷前的原價：input $4→$5、output $20→$30、cached input $0.40→$0.50，補上本站 11/15、11/26 兩篇報導一直懸著的答案"
tldr: "GPT-5.6 Sol 的促銷價 11/30 到期後沒有延長，官方定價頁確認新價等於促銷前原價：input $4→$5（↑25%）、output $20→$30（↑50%）、cached input $0.40→$0.50（↑25%）。這個新價只會維持到 12/23——GPT-5.6 Sol 屆時就要全面退役。"
series:
  name: "AI Pricing Watch"
  order: 50
---

> :globe: [English version](/posts/daily/2026-12-06-pricing-openai-gpt-5-6-sol-promo-expires-en)

## 變更摘要

本站 11/15 報導過 GPT-5.6 Sol 的促銷價到期日定在 11/30，但官方當時只給了日期、沒公布到期後的新價；11/26 的報導又追加了一個變數——OpenAI 同時宣布 GPT-5.6 Sol 將於 12/23 全面退役，讓「促銷後會不會漲價」這個問題一度被「反正快要退役了」蓋過去。現在答案揭曉：官方定價頁已經把 `gpt-5.6-sol` 的標準價改回 11/15 報導裡提到的「8 月降價前舊價」——input $5.00、output $30.00、cached input $0.50（USD/1M tokens），不是新的漲價，是促銷結束、牌價回彈。對還在用 GPT-5.6 Sol 跑生產的團隊來說，這筆漲幅是實打實的，而且只會維持 23 天：12/23 這個模型就要從 ChatGPT Chat／Work／Codex 全面停用。

## 前後對照

| 項目 | 舊（促銷價，至 11/30） | 新（標準價，12/1 起） | 變化 | 生效日 |
|---|---|---|---|---|
| GPT-5.6 Sol Input（短文本） | $4.00/1M tokens | $5.00/1M tokens | ↑25% | 2026-12-01 |
| GPT-5.6 Sol Output（短文本） | $20.00/1M tokens | $30.00/1M tokens | ↑50% | 2026-12-01 |
| GPT-5.6 Sol Cached Input（短文本） | $0.40/1M tokens | $0.50/1M tokens | ↑25% | 2026-12-01 |

短文本指 ≤272K input tokens；官方定價頁同時列出長文本（>272K）費率為 input $10.00／output $45.00／cached $1.00，促銷期間官方未公布對應的長文本費率，故不列入前後對照。

## 成本試算

**場景**：一個每天處理 10,000 則客服對話的 Agent（平均每則 1,500 input tokens + 500 output tokens），跑在 GPT-5.6 Sol 短文本等級上。月用量 = 10,000 × 30 天 = 300,000 則對話，input 450M tokens、output 150M tokens。

| | 舊定價（11/30 前） | 新定價（12/1 起） | 月增 |
|---|---|---|---|
| Input 成本/月 | $1,800 | $2,250 | $450 |
| Output 成本/月 | $3,000 | $4,500 | $1,500 |
| **合計** | **$4,800/月** | **$6,750/月** | **$1,950（↑40.6%）** |

## 對開發者/企業的影響

### 誰最受益

沒有人受益，這是促銷結束後的牌價回彈。受衝擊最大的是把 GPT-5.6 Sol 當「性價比選項」留到最後才遷移的團隊——11/26 的報導就提過，官方自己把 GPT-6.2 Sol（$2/$10）列為 GPT-5.6 Sol 的建議替代模型，等於官方一邊讓促銷自然到期、一邊把更便宜的新模型擺在旁邊，沒有打算延長舊模型的優惠。

### 競爭格局影響

漲價後的主要中階模型價位排名（input／output，USD/1M tokens）：

| 模型 | Input | Output | 備註 |
|---|---|---|---|
| Claude Opus 5.5 | $4.00 | $20.00 | — |
| Gemini 4 Argon（12/1 起新價，見本站 12/1 報導） | $4.00 | $20.00 | — |
| **GPT-5.6 Sol（12/1 起新價）** | **$5.00** | **$30.00** | 促銷結束後比 Claude Opus 5.5、Gemini 4 Argon 都貴 |
| Claude Sonnet 5.5 | $2.00 | $10.00 | — |
| GPT-6.2 Sol | $2.00 | $10.00 | 官方建議的 GPT-5.6 Sol 替代模型，12/23 後 Sol 全面退役 |

這張表把 11/26 報導的結論坐實了：促銷結束後的 GPT-5.6 Sol（$5/$30）不只比 GPT-6.2 Sol 貴 150%，甚至比 Claude Opus 5.5、Gemini 4 Argon 這兩個「旗艦級」模型還貴。GPT-5.6 Sol 已經從「中階性價比」直接跌到「全場最貴的中階模型」，沒有任何理由再留在原模型上。

### 行動建議

- 如果你還在用 `gpt-5.6-sol` 跑生產：帳單從 12/1 起已經漲了，先確認預算警示的門檻有沒有跟著更新，不要等月底對帳才發現。
- 如果你還沒遷移：現在換到 `gpt-6.2-sol` 省的不是 11/26 報導算的 50%，是對比新牌價的 60%（$5→$2、$30→$10），而且不用等到 12/23 被強制切換。
- 如果你的預算工具是按「舊促銷價」設的靜態假設：這類假設在促銷到期後很容易悶聲過期，建議把定價源改成定期讀官方 pricing 頁，而不是寫死一次性的數字。

## 時效提醒（如有促銷/sunset）

:clock: **促銷到期日**：2026-11-30（已過期）。GPT-5.6 Sol 的新標準價自 2026-12-01 起生效，等於促銷前原價。

:warning: **停用日期**：2026-12-23。GPT-5.6 Sol 將連同 GPT-5.6 Terra 從 ChatGPT Chat／Work／Codex 全面停用（詳見本站 [11/26 報導](/posts/daily/2026-11-26-pricing-openai-gpt-5-6-sol-terra-retirement)）。這代表新牌價 $5/$30 只會維持約 3 週，之後不管新舊價格都不再適用，直接遷移到 GPT-6.2 Sol 是唯一出路。

## 今日收穫

這次事件把本站 11/15、11/26 兩篇報導懸著的問題一次解決——「促銷到期後的新價是多少」答案不是一個全新的數字，是促銷本身就寫明的「暫時優惠」四個字落地：促銷結束，牌價回到促銷前的原點。追蹤定價變動久了會發現，廠商公布促銷時標的「原價」欄位往往比促銷價本身更值得記下來，因為促銷到期後的新聞熱度通常不如促銷剛上線時高，容易被漏掉——這次要不是 11/15 報導先把舊原價記了下來，這次回彈就只是一個「GPT-5.6 Sol 漲價了」的孤立消息，看不出它其實是回到原點，而不是加碼漲價。

## 參考資料

- [OpenAI：API Pricing（官方定價頁，`gpt-5.6-sol` 標準／Batch 費率，查證於 2026-12-06）](https://developers.openai.com/api/docs/pricing)
- [AI Costs Rise as Labs Call for Limits | December 1, 2026（確認促銷 11/30 到期、新牌價生效，cached input $0.40→$0.50）](https://www.linkedin.com/pulse/ai-costs-rise-labs-call-limits-december-1-2026-glenn-broder-flnve)
- [本系列 11/15：Gemini 4 Carbon／Argon 到期日拍板 12/1 翻倍，GPT-5.6 Sol 促銷 11/30 收官無新價](/posts/daily/2026-11-15-pricing-multi-vendor-pricing-changes)
- [本系列 11/26：OpenAI 12/23 停用 GPT-5.6 Sol／Terra，Codex 遷到 GPT-6.2 Sol 直接省一半](/posts/daily/2026-11-26-pricing-openai-gpt-5-6-sol-terra-retirement)

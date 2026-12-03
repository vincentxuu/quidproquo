---
title: "定價追蹤｜Claude 消費端加購額度 12/7 起設 12 個月到期，台灣使用者不受影響"
date: 2026-12-04
category: daily
type: digest
lang: zh-TW
tags: [ai-agent, pricing, daily, anthropic]
description: "Anthropic 官方條款確認，2026-12-07 起購買的 Claude Pro/Max/Ultra 加購用量額度將在 12 個月後到期，此前永久不過期；OpenAI 與 Google Gemini API 的預付額度早已是 12 個月／1 年到期，台灣與加拿大使用者則明文排除在新規則外"
tldr: "Anthropic 官方條款確認，2026-12-07 起購買的 Claude Pro/Max/Ultra 加購用量額度（usage credits）將在購買後 12 個月到期，12/7 之前買的則永久不過期；OpenAI 和 Google Gemini API 的預付額度早已採 12 個月／1 年到期，Anthropic 這次是補齊最後一塊消費端缺口，而加拿大與台灣使用者明文排除在新規則外。"
series:
  name: "AI Pricing Watch"
  order: 48
---

> :globe: [English version](/posts/daily/2026-12-04-pricing-anthropic-claude-usage-credits-12-month-expiry-en)

## 變更摘要

Anthropic 在官方的 [Consumer Credit Terms](https://www.anthropic.com/legal/consumer-credit-terms) 與 [Claude Help Center](https://support.claude.com/en/articles/12429409-manage-usage-credits-for-paid-claude-plans) 裡補上一條新規則：從 2026 年 12 月 7 日起，Claude Pro／Max／Ultra 使用者買的加購用量額度（usage credits，包含單次購買、折扣 bundle、auto-reload）將在購買後 12 個月到期，過期沒用完的餘額直接從帳戶移除；12/7 之前買的額度則維持原規則，永久不過期。這不是 Anthropic 單方面收緊——OpenAI 的預付 API 額度早就是「買了一年內沒用完就沒收」，Google 的 Gemini API Prepay 額度也是 12 個月到期，Anthropic 其實是三大廠裡最後一個對消費端額度設到期日的，這次等於補齊了最後一塊缺口。真正值得留意的細節藏在但書裡：日本使用者 9/10 起已經是更短的 6 個月到期，而加拿大和台灣使用者被明文排除在到期規則之外，額度永久不會過期。

## 前後對照

| 項目 | 舊規則 | 新規則 | 變化 | 生效日 |
|---|---|---|---|---|
| Pro／Max／Ultra 加購額度到期 | 不過期 | 購買後 12 個月到期 | 新增到期日 | 2026-12-07（當天或之後購買適用） |
| Team／座位制 Enterprise 加購額度 | 12 個月到期（既有規則） | 同左 | 無變化 | 已施行 |
| 日本居民加購額度 | 不過期 | 6 個月到期 | 新增到期日，比一般地區更短 | 2026-09-10（已生效） |
| 加拿大／台灣居民加購額度 | 不過期 | 仍不過期 | 無變化（明文排除） | — |
| 促銷額度（Promotional Credits） | 發放時標示到期日，未標示則發放起一年 | 無變化 | 無變化 | — |

```diagram
title: Claude 消費端加購額度到期政策時間軸
desc: 日本居民的加購額度已從 2026-09-10 起設 6 個月到期；Pro／Max／Ultra 等一般消費端帳戶則從 2026-12-07 起比照設 12 個月到期，第一批額度將在 2027-12-07 開始到期。
caption: 以 2026-09-10 為 x=64 起點，每天 1.18px（x = 64 + 天數 × 1.18）；2026-12-07 為第 88 天、2027-12-07 為第 453 天。日期間距不均，是真實的時間間隔，不是為了排版平均分配。
---
<svg viewBox="0 0 680 300">
  <line class="dg-axis" x1="40" y1="124" x2="640" y2="124"/>
  <text class="dg-small" x="644" y="124" dominant-baseline="central">時間</text>

  <rect class="dg-band dg-band--warn" x="168" y="236" width="432" height="24"/>
  <text class="dg-small dg-text--warn" x="384" y="248" text-anchor="middle" dominant-baseline="central">12 個月到期倒數期（12/7 前已買的額度不受影響）</text>

  <g>
    <line class="dg-rule" x1="64" y1="130" x2="64" y2="172"/>
    <circle class="dg-dot" cx="64" cy="124" r="4"/>
    <text class="dg-label" x="64" y="186" text-anchor="middle" dominant-baseline="central">9/10 日本先行</text>
    <text class="dg-sub" x="64" y="208" text-anchor="middle" dominant-baseline="central">當地額度 6 個月到期</text>
  </g>
  <g>
    <line class="dg-rule" x1="168" y1="76" x2="168" y2="118"/>
    <circle class="dg-dot dg-dot--accent" cx="168" cy="124" r="6"/>
    <text class="dg-label dg-text--accent" x="168" y="40" text-anchor="middle" dominant-baseline="central">12/7 新制生效</text>
    <text class="dg-sub" x="168" y="62" text-anchor="middle" dominant-baseline="central">消費端 12 個月倒數開始</text>
  </g>
  <g>
    <line class="dg-rule" x1="600" y1="130" x2="600" y2="172"/>
    <circle class="dg-dot dg-dot--accent" cx="600" cy="124" r="6"/>
    <text class="dg-label dg-text--accent" x="600" y="186" text-anchor="middle" dominant-baseline="central">2027/12/7 起</text>
    <text class="dg-sub" x="600" y="208" text-anchor="middle" dominant-baseline="central">首批額度開始到期</text>
  </g>
</svg>
```

## 成本試算

這次沒有 $/1M tokens 的價格變動可比，真正的成本藏在「囤起來的折扣額度，第一次有了保存期限」。

**場景**：一個用 Claude Max 方案、重度使用 Claude Code 的個人開發者，為了拿到 [bundle 最高 30% 折扣](https://support.claude.com/en/articles/14246112-buy-usage-bundles)，每月固定買一個 $1,000 bundle（實付 $700）。他的實際用量有波動，平常月份只用掉等值 $600，剩下 $400 累積成緩衝，打算留到年底衝刺案子時用。

| | 12/7 前買入（舊規則） | 12/7 當天或之後買入（新規則） | 差異 |
|---|---|---|---|
| 每月實付（享 30% 折扣） | $700 | $700 | 無差異 |
| 每月未用完的緩衝 | $400，永久保留 | $400，從購買日起 12 個月後到期 | 緩衝多了倒數時限 |
| 連續囤 12 個月的緩衝總額 | $4,800，隨時可用 | $4,800，但第 1 個月買的 $400 在第 13 個月開始到期蒸發 | 最舊的一層最先消失 |
| 到期蒸發風險 | 0 | 緩衝若持續超過 12 個月沒用到，每月蒸發最舊一層 | 新增的純損失 |

這筆帳的重點不是「漲價」——每月實付金額和 30% 折扣都沒變。真正改變的是：過去習慣多買一點、慢慢用的人，現在要記得追蹤每一筆購買各自的到期日，否則最早買的那層可能在你還沒用到之前就先消失。

## 對開發者/企業的影響

### 誰最受衝擊

習慣一次買大額 bundle（享 20–30% 折扣）、但用量波動大、偏好「先囤起來、有需要再用」的個人開發者和小團隊受衝擊最大——過去囤著不用完全沒風險，現在囤超過一年沒用完就是純損失。其次是把 Claude 額度當「預付儲值金」長期放著的使用者，例如幫公司統一採購年度額度、再分批核發給團隊成員，現在要多一層「追蹤每批購買各自到期日」的管理成本。日常用量剛好等於購買量的使用者完全不受影響。

### 競爭格局影響

三大主要 LLM 廠的消費端預付額度到期政策，這次調整後幾乎趨同：

| 廠商 | 預付／加購額度到期規則 | 生效狀態 |
|---|---|---|
| OpenAI（API 預付額度） | 購買後 1 年到期，不可展延 | 已施行多年；2026 年起日本使用者縮短為 180 天 |
| Google（Gemini API Prepay） | 購買後 12 個月到期 | 已施行（2026-03-23 起 Prepay 成為新帳戶預設） |
| Anthropic（Claude 消費端 usage credits） | 購買後 12 個月到期 | 2026-12-07 起（此前永久不過期） |

Anthropic 是三大廠裡最後一個補上消費端到期日的——OpenAI 和 Google 的使用者早就習慣「額度有效期一年」，Anthropic 這次調整比較像是把規則拉齊業界常態，而不是單獨針對自家使用者的收緊。真正的差異化反而出現在地區例外：OpenAI 對日本使用者縮短到 180 天（更嚴格），Anthropic 對日本使用者同樣是 6 個月到期，但同時把加拿大和台灣完全排除在到期規則之外；目前沒看到 OpenAI 或 Google 有對應的地區排除清單，這可能和當地消費者保護法規中對預付儲值消費的強制規範有關。

### 行動建議

- 如果你習慣買大額 bundle 囤著：改成「預估未來 1–2 個月用量再買」，而不是一次買滿月度上限；也可以定期到 Settings > Usage 查每一批額度的到期日——Anthropic 會在到期前發 email 提醒，但別只靠提醒，主動排進日曆查一次。
- 如果你是團隊管理者，統一採購年度額度再分批核發給成員：12/7 後的採購節奏要重新設計，避免核發到個人手上時只剩幾個月就到期。
- 如果你人在台灣或加拿大：這次新規則對你沒有影響，額度依然永久不過期，不用因為這則新聞改變購買習慣。

## 時效提醒

:warning: **生效日**：2026-12-07。該日之前（含當天前）購買的 Claude Pro／Max／Ultra 用量加購額度永久不過期；12/7 當天及之後購買的額度，不管是一次性購買、折扣 bundle 還是 auto-reload，都會在購買後 12 個月到期，過期未用完的餘額直接從帳戶移除，不可展延或退款。查詢自己帳戶每一批額度的到期日：Settings > Usage。日本居民的額度已自 2026-09-10 起改為 6 個月到期；加拿大與台灣居民不受此次新規則影響，額度維持永久不過期。

## 今日收穫

Anthropic 這次補上到期日，表面上看像是對消費者收緊，但放進三大廠的全貌裡看，反而是 Anthropic 一直以來才是異類——OpenAI 和 Google 的預付額度「一年內用不完就沒收」早就是業界預設規則，Anthropic 的 usage credits 永久不過期反而是三家裡唯一的例外，而這個例外持續到 2026-12-07 才結束。追蹤定價變動時容易只看「誰漲價、誰降價」，但像這種「補齊業界常態」的條款調整同樣值得記一筆——它不是哪家廠商主動挑起的競爭動作，而是三大廠的消費端商業條款正在彼此趨同的訊號，比單純的 $/token 漲跌更能看出整個市場的規則正在往哪個方向收斂。

## 參考資料

- [Supplemental Consumer Credit Terms | Anthropic（官方條款，12/7 到期日原文）](https://www.anthropic.com/legal/consumer-credit-terms)
- [Manage usage credits for paid Claude plans | Claude Help Center](https://support.claude.com/en/articles/12429409-manage-usage-credits-for-paid-claude-plans)
- [Buy usage bundles | Claude Help Center（折扣 bundle 金額與月度上限）](https://support.claude.com/en/articles/14246112-buy-usage-bundles)
- [Manage usage credits for Team and seat-based Enterprise plans | Claude Help Center（企業端既有 12 個月到期規則對照）](https://support.anthropic.com/en/articles/12005970-manage-usage-credits-for-team-and-seat-based-enterprise-plans)
- [Setting up and managing prepaid API billing | OpenAI Help Center（OpenAI 對照：預付額度 1 年到期）](https://help.openai.com/en/articles/8264644-setting-up-and-managing-prepaid-api-billing)
- [Billing | Gemini API | Google AI for Developers（Google 對照：Prepay 額度 12 個月到期）](https://ai.google.dev/gemini-api/docs/billing)
- [Claude Usage Credits Now Expire After 12 Months — Emergent（第三方報導交叉驗證，公告時間 11/6）](https://emergent.sh/news/claude-usage-credits-now-expire-after-12)

---
title: "定價追蹤｜Meta Muse Ember 1.1 降價 30%、拿掉長文本加價，12/15 前免費"
date: 2026-12-09
category: daily
type: digest
tags: [ai-agent, pricing, daily, meta, google]
lang: zh-TW
description: "Meta 推出 Muse Ember 1.1，Meta Model API 牌價比 Muse Ember 1.0 低 30%（$0.10/$0.50 → $0.07/$0.35），cached input 砍半，並取消超過 200K input tokens 的長文本加價；12/15 23:59 PT 前免費。同一天到期的還有 Google Lyria RealTime 與 Live Music API 停用"
tldr: "Meta Muse Ember 1.1 的 API 牌價是 input $0.07、output $0.35、cached input $0.002（每 1M tokens），比 Muse Ember 1.0 低 30%，而且不再對超過 200K input tokens 的請求加價；12/15 23:59 PT 前免費。長文件型的 Agent 工作負載省最多，同樣場景月費可以從 $2,790 降到 $651。"
series:
  name: "AI Pricing Watch"
  order: 51
---

> :globe: [English version](/posts/daily/2026-12-09-pricing-meta-muse-ember-1-1-price-cut-en)

## 變更摘要

Meta 在 12/8 推出 Muse Ember 1.1，API 牌價比 Muse Ember 1.0 低 30%，cached input 砍半。比較少人注意的是另一項改動：1.0 對超過 200K input tokens 的請求整筆改收長文本費率（input $0.30、output $1.50），1.1 直接取消這個級距，任何長度都是 $0.07／$0.35。小模型的價格戰打到 $0.10／$0.50 這一檔之後，短文本的單價已經沒什麼空間可砍，Meta 改從長文本下手。對拿小模型當 subagent 讀大量文件的 Agent 來說，這比 30% 的降幅更有感。另外，12/15 23:59 PT 前在 Meta Model API 與 Muse Code 上可以免費使用。

## 前後對照

| 項目 | 舊（Muse Ember 1.0） | 新（Muse Ember 1.1） | 變化 | 生效日 |
|---|---|---|---|---|
| Input（≤200K input tokens） | $0.10/1M tokens | $0.07/1M tokens | ↓30% | 2026-12-08 |
| Output（≤200K input tokens） | $0.50/1M tokens | $0.35/1M tokens | ↓30% | 2026-12-08 |
| Cached Input（≤200K input tokens） | $0.004/1M tokens | $0.002/1M tokens | ↓50% | 2026-12-08 |
| Input（>200K input tokens） | $0.30/1M tokens | $0.07/1M tokens | ↓76.7% | 2026-12-08 |
| Output（>200K input tokens） | $1.50/1M tokens | $0.35/1M tokens | ↓76.7% | 2026-12-08 |
| Cached Input（>200K input tokens） | $0.012/1M tokens | $0.002/1M tokens | ↓83.3% | 2026-12-08 |
| 限時免費 | — | $0 | — | 2026-12-08 至 12-15 23:59 PT |

幾點補充：

- 這是新版本模型的定價，不是 1.0 降價。`muse-ember-1.0` 照舊可用，也維持原價。
- 兩個模型都只有 Standard mode，Meta 的 Contributor mode（拿你的資料訓練模型、換取折扣）不適用 Muse Ember。
- 定價頁目前列的 `muse-ember-1.1` 速率上限是 150 RPM／3M TPM，1.0 是 3,000 RPM／4M TPM，壓測或大批量任務先確認額度夠不夠。
- Meta 定價頁沒有列 Muse Ember 的 Batch 費率，所以表格不列 Batch。

## 成本試算

**場景 A**：一個每天處理 10,000 則客服對話的 Agent（平均每則 1,500 input tokens + 500 output tokens）。月用量 300,000 則對話，input 450M tokens、output 150M tokens，都在 200K 級距以內。

| | 舊定價（1.0） | 新定價（1.1） | 月省 |
|---|---|---|---|
| Input 成本/月 | $45.00 | $31.50 | $13.50 |
| Output 成本/月 | $75.00 | $52.50 | $22.50 |
| **合計** | **$120.00** | **$84.00** | **$36.00（↓30%）** |

短對話場景就是單純的 30%，絕對金額不大。差距拉開的是長文件。

**場景 B**：一個讀合約或程式碼庫的 Agent，每天 1,000 次請求，每次 300K input tokens + 2K output tokens。月用量 input 9,000M tokens、output 60M tokens，1.0 整筆落在長文本費率。

| | 舊定價（1.0，>200K 級距） | 新定價（1.1） | 月省 |
|---|---|---|---|
| Input 成本/月 | $2,700.00 | $630.00 | $2,070.00 |
| Output 成本/月 | $90.00 | $21.00 | $69.00 |
| **合計** | **$2,790.00** | **$651.00** | **$2,139.00（↓76.7%）** |

```diagram
title: 長文件場景下，Muse Ember 1.1 月費只有 1.0 的四分之一
desc: 每天 1,000 次、每次 300K input + 2K output 的長文件工作負載，Muse Ember 1.1 月費 $651，Muse Ember 1.0 因長文本加價為 $2,790，Claude Haiku 5.5 超過 100K 的費率為 $4,650。
caption: 依各家官方定價頁牌價試算（2026-12-09 查證）。月用量 input 9,000M、output 60M tokens。橫條長度 x = 200 + 月費 × 0.08，從 0 起算。Claude Haiku 5.5 超過 100K tokens 的 prompt 適用 $0.50／$2.50 費率。
---
<svg viewBox="0 0 640 250">
  <text class="dg-small" x="200" y="24" dominant-baseline="central">月費（USD）</text>
  <line class="dg-grid" x1="400" y1="44" x2="400" y2="200"/>
  <line class="dg-grid" x1="600" y1="44" x2="600" y2="200"/>
  <text class="dg-small" x="200" y="220" text-anchor="middle" dominant-baseline="central">0</text>
  <text class="dg-small" x="400" y="220" text-anchor="middle" dominant-baseline="central">2,500</text>
  <text class="dg-small" x="600" y="220" text-anchor="middle" dominant-baseline="central">5,000</text>

  <g class="dg-c-muted">
    <rect class="dg-bar dg-bar--soft" x="200" y="104" width="223.2" height="32"/>
    <rect class="dg-bar dg-bar--soft" x="200" y="154" width="372" height="32"/>
  </g>
  <rect class="dg-bar dg-c-accent" x="200" y="54" width="52.1" height="32"/>
  <line class="dg-axis" x1="200" y1="44" x2="200" y2="200"/>

  <text class="dg-label dg-text--accent" x="184" y="70" text-anchor="end" dominant-baseline="central">Muse Ember 1.1</text>
  <text class="dg-sub" x="184" y="120" text-anchor="end" dominant-baseline="central">Muse Ember 1.0</text>
  <text class="dg-sub" x="184" y="170" text-anchor="end" dominant-baseline="central">Claude Haiku 5.5</text>

  <text class="dg-label dg-text--accent" x="264" y="70" dominant-baseline="central">$651</text>
  <text class="dg-sub" x="435" y="120" dominant-baseline="central">$2,790</text>
  <text class="dg-sub" x="582" y="170" dominant-baseline="central">$4,650</text>
</svg>
```

Meta 自己的範例也是同一個方向：在約 675K tokens 的單次請求裡找一張照片，1.1 比 1.0 便宜 77%，第一個回答 12–14 秒出來，1.0 要 49–52 秒。

## 對開發者/企業的影響

### 誰最受益

最受益的是拿小模型當 subagent、一次塞進大量上下文的 Agent：讀長合約、掃整個程式碼庫、整理大批文件或圖片描述。Meta 的定位也是這樣分工：大模型（Muse Wonder）負責規劃，Muse Ember 負責大量執行。這類工作負載原本最容易踩到 1.0 的 200K 門檻，而且 1.0 的長文本費率是整筆計價，不是只算超過的部分，所以只要一跨門檻，整次請求的單價就變成三倍。1.1 拿掉級距，長文件路由不用再為了閃門檻而切塊。

短對話、單次 input 不大的客服或分類任務只拿到 30%，月費本來就低，不值得為了這點差價大改架構。

### 競爭格局影響

小模型價位排名（input／output，USD/1M tokens，2026-12-09 查官方定價頁）：

| 模型 | Input | Output | Cached Input | 長文本 |
|---|---|---|---|---|
| **Muse Ember 1.1** | **$0.07** | **$0.35** | **$0.002** | **不加價** |
| GPT-6 Luna | $0.10 | $0.50 | $0.01 | 另列長文本費率 $0.20／$0.75 |
| Claude Haiku 5.5 | $0.10 | $0.50 | $0.01 | 超過 100K tokens 為 $0.50／$2.50 |
| Muse Ember 1.0 | $0.10 | $0.50 | $0.004 | 超過 200K tokens 為 $0.30／$1.50 |

短文本的牌價，GPT-6 Luna、Claude Haiku 5.5、Muse Ember 1.0 都停在 $0.10／$0.50，Muse Ember 1.1 往下砍到 $0.07／$0.35，在這張表裡最便宜。長文本的落差更大：Haiku 5.5 超過 100K 就是 5 倍單價，Muse Ember 1.1 在任何長度都是同一個價。不過牌價只是一半，各家 tokenizer 算出來的 token 數不同，同一份文件在不同模型上的 token 數也會不一樣，實際成本要用自己的資料量測。

### 行動建議

- 如果你的 subagent 常吃超過 100K–200K tokens 的上下文：Muse Ember 1.1 值得排進這週的 eval，趁 12/15 前免費跑完整組測試，不用付費就能拿到真實帳單估算。
- 如果你在用 Muse Ember 1.0：模型名稱改成 `muse-ember-1.1` 就能拿到新價。但 1.1 的速率上限只有 150 RPM，切換前先確認上限夠不夠，或請 Meta 調高。
- 如果你的工作負載是短對話：差價每月可能只有幾十美元，先把模型品質和延遲比清楚再決定，不要只因為單價低就換。
- 如果你在 Google Cloud、OpenRouter、Vercel 等第三方通路使用：Meta 寫的免費期涵蓋這些通路，但 Google Cloud 註明「視容量而定」，各通路之後的牌價也不一定等於 Meta Model API，以各通路的計費頁為準。

## 時效提醒（如有促銷/sunset）

**促銷到期日**：2026-12-15 23:59 PT（台灣時間 12/16 15:59）。到期後 Muse Ember 1.1 依牌價計費：input $0.07、output $0.35、cached input $0.002（每 1M tokens）。

**同日停用：Google Lyria RealTime**。Gemini API 12/8 的 changelog 公告，`lyria-realtime-exp` 將在 2026-12-15 停用，它是 Live Music API（`BidiGenerateMusic` endpoint）上唯一的模型，所以整個 Live Music API 和 Google GenAI SDK 的 `live.music.connect` 方法會一起下架。請求不會自動轉到其他模型：Live Music session 會以 WebSocket close 錯誤結束，REST 呼叫回 4xx。Google 沒有提供即時串流的替代品，非即時的音樂生成改用 `lyria-3.5` 或 `lyria-3-clip-preview`。從公告到停用只有 7 天，有在用的團隊要在 12/15 前移除相關呼叫。遷移說明：[Generate music with Lyria 3.5](https://ai.google.dev/gemini-api/docs/music-generation)。

## 今日收穫

比較小模型價格，習慣看第一列的 input／output 單價。這次 Meta 真正改的是第二張表：長文本的門檻和級距。Haiku 5.5 在 100K、Muse Ember 1.0 在 200K 都會整筆換成貴好幾倍的費率，而 Agent 的 subagent 正好最常吃長上下文。選小模型時，「超過多少 tokens 會換費率、換了是整筆算還是只算超出的部分」，該跟單價一起看。

## 參考資料

- [Meta：Build for everyday coding and agent workflows with Muse Ember 1.1（官方公告，牌價與 12/15 免費期）](https://dev.meta.ai/resources/blog/build-with-muse-ember-1-1)
- [Meta Model API：Pricing and rate limits（Muse Ember 1.0／1.1 費率、200K 長文本級距、速率上限）](https://dev.meta.ai/docs/pricing-rate-limits)
- [Analytics India Magazine：Meta Releases Muse Ember 1.1 With 30% Lower API Pricing](https://analyticsindiamag.com/ai-news/meta-releases-muse-ember-11-with-30-lower-api-pricing)
- [Yahoo Tech：Meta's Muse Ember 1.1 Cuts Costs, Free Until December 15](https://tech.yahoo.com/ai/meta-ai/articles/metas-muse-ember-1-1-011000838.html)
- [AI Token Cost：AI API Price Changes Log（12/8 Muse Ember 1.1、12/15 Lyria RealTime 停用）](https://aitokencost.dev/ai-api-price-changes/)
- [OpenAI：API Pricing（GPT-6 Luna 費率）](https://developers.openai.com/api/docs/pricing)
- [Anthropic：Claude API Pricing（Claude Haiku 5.5 費率與 100K 長文本級距）](https://platform.claude.com/docs/en/about-claude/pricing)
- [Google：Gemini API Release notes（12/8 Lyria RealTime 停用公告）](https://ai.google.dev/gemini-api/docs/changelog)
- [Google：Gemini deprecations（停用時程）](https://ai.google.dev/gemini-api/docs/deprecations)

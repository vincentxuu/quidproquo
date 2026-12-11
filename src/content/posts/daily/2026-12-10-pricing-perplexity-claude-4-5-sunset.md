---
title: "定價追蹤｜Perplexity 1/22 在 Agent API 下架 Claude Opus/Sonnet 4.5，遷移後反而更便宜"
date: 2026-12-10
category: daily
type: digest
tags: [ai-agent, pricing, daily, anthropic, perplexity]
lang: zh-TW
description: "Perplexity 公告 Claude Opus 4.5 與 Sonnet 4.5 將於 2027-01-22 在其 Agent API 與 Orchestrator API 下架。官方未給替代指定，但同頁現役 5.5 牌價比 4.5 更便宜：Sonnet $3/$15 → $2/$10（↓33%）、Opus $5/$25 → $4/$20（↓20%），遷移後帳單直接下降"
tldr: "Perplexity 的 Agent API 與 Orchestrator API 將在 2027-01-22 下架 anthropic/claude-opus-4-5 與 anthropic/claude-sonnet-4-5。改用同頁現役的 Claude Sonnet 5.5（$2/$10）或 Opus 5.5（$4/$20）都比 4.5 便宜，客服量級試算月省 $1,200。"
series:
  name: "AI Pricing Watch"
  order: 52
---

> :globe: [English version](/posts/daily/2026-12-10-pricing-perplexity-claude-4-5-sunset-en)

## 變更摘要

Perplexity 在官方論壇和文件頁面同步公告：`anthropic/claude-opus-4-5` 與 `anthropic/claude-sonnet-4-5` 將於 2027 年 1 月 22 日在其 Agent API 與 Orchestrator API 下架（sunset），公告沒有指定替代模型，只要求在截止日前改用其他模型。這是「第三方通路下架舊模型」的典型節奏：Anthropic 定價頁對 Sonnet 4.5 標註 retired（Bedrock 除外），Opus 4.5 還沒有 retired 標記，但經手通路 Perplexity 決定在自己的 API 上不再供貨。有意思的是，遷移目標現成的 5.5 世代牌價比 4.5 全線更低，所以這次下架對多數帳單是降價，不像一般 sunset 強迫升級加價。

## 前後對照

舊價為 Anthropic 官方定價頁的 4.5 世代標準價（Batch 在官方頁是五折：Opus 4.5 $2.50／$12.50、Sonnet 4.5 $1.50／$7.50）；新價為 Perplexity Agent API 文件頁現役模型牌價，與 Anthropic 官方 5.5 牌價一致。

| 項目 | 舊（Claude 4.5） | 新（Claude 5.5） | 變化 | 生效日 |
|---|---|---|---|---|
| Claude Opus Input | $5.00/1M tokens | $4.00/1M tokens（Opus 5.5） | ↓20% | 2027-01-22 前遷移 |
| Claude Opus Output | $25.00/1M tokens | $20.00/1M tokens（Opus 5.5） | ↓20% | 2027-01-22 前遷移 |
| Claude Sonnet Input | $3.00/1M tokens | $2.00/1M tokens（Sonnet 5.5） | ↓33.3% | 2027-01-22 前遷移 |
| Claude Sonnet Output | $15.00/1M tokens | $10.00/1M tokens（Sonnet 5.5） | ↓33.3% | 2027-01-22 前遷移 |

## 成本試算

**場景**：一個每天處理 10,000 則客服對話的 Agent（平均每則 1,500 input tokens + 500 output tokens），以 Sonnet 世代遷移為例：

| | 舊定價（Sonnet 4.5） | 新定價（Sonnet 5.5） | 月省 |
|---|---|---|---|
| Input 成本/月 | $1,350.00 | $900.00 | $450.00 |
| Output 成本/月 | $2,250.00 | $1,500.00 | $750.00 |
| **合計** | **$3,600.00** | **$2,400.00** | **$1,200.00（↓33.3%）** |

```diagram
title: 遷移到 5.5 後月費直接下降
desc: 每天 10,000 則客服對話（每則 1,500 input + 500 output tokens）的月費試算：Sonnet 4.5 $3,600 → Sonnet 5.5 $2,400；Opus 4.5 $6,000 → Opus 5.5 $4,800。
caption: 依 Anthropic 官方牌價與 Perplexity Agent API 文件頁牌價試算（2026-12-10 查證）。月用量 input 450M、output 150M tokens。橫條長度 x = 200 + 月費 × 0.06，從 0 起算。
---
<svg viewBox="0 0 640 290">
  <text class="dg-small" x="200" y="24" dominant-baseline="central">月費（USD）</text>
  <line class="dg-grid" x1="350" y1="44" x2="350" y2="240"/>
  <line class="dg-grid" x1="500" y1="44" x2="500" y2="240"/>
  <text class="dg-small" x="200" y="258" text-anchor="middle" dominant-baseline="central">0</text>
  <text class="dg-small" x="350" y="258" text-anchor="middle" dominant-baseline="central">2,500</text>
  <text class="dg-small" x="500" y="258" text-anchor="middle" dominant-baseline="central">5,000</text>

  <g class="dg-c-muted">
    <rect class="dg-bar dg-bar--soft" x="200" y="54" width="216" height="32"/>
    <rect class="dg-bar dg-bar--soft" x="200" y="154" width="360" height="32"/>
  </g>
  <rect class="dg-bar dg-c-accent" x="200" y="104" width="144" height="32"/>
  <rect class="dg-bar dg-c-accent" x="200" y="204" width="288" height="32"/>
  <line class="dg-axis" x1="200" y1="44" x2="200" y2="240"/>

  <text class="dg-sub" x="184" y="70" text-anchor="end" dominant-baseline="central">Claude Sonnet 4.5</text>
  <text class="dg-label dg-text--accent" x="184" y="120" text-anchor="end" dominant-baseline="central">Claude Sonnet 5.5</text>
  <text class="dg-sub" x="184" y="170" text-anchor="end" dominant-baseline="central">Claude Opus 4.5</text>
  <text class="dg-label dg-text--accent" x="184" y="220" text-anchor="end" dominant-baseline="central">Claude Opus 5.5</text>
  <text class="dg-sub" x="428" y="70" dominant-baseline="central">$3,600</text>
  <text class="dg-label dg-text--accent" x="356" y="120" dominant-baseline="central">$2,400</text>
  <text class="dg-sub" x="572" y="170" dominant-baseline="central">$6,000</text>
  <text class="dg-label dg-text--accent" x="500" y="220" dominant-baseline="central">$4,800</text>
</svg>
```

## 對開發者/企業的影響

### 誰最受益

帳單本身受益的是還在 Perplexity 通路上跑 4.5 的人：Sonnet 遷移到 5.5 省 33.3%、Opus 遷移到 5.5 省 20%，同量級試算每月省 $1,200，而且不用額外談價。不過真正的成本在遷移本身：模型 ID 是寫死在程式或設定裡的 `anthropic/claude-sonnet-4-5`，要改 ID、重跑評測確認品質沒有倒退（尤其 prompt_cache 的命中結構和 effort 設定），這些工時通常比省下的價差貴。

### 競爭格局影響

這則公告把「通路下架」和「原廠停產」拆得很清楚。Anthropic 自己的定價頁把 Sonnet 4.5 標為 retired（Bedrock 除外），Opus 4.5 在 Anthropic 頁面甚至沒有 retired 標記。也就是說，模型還活著，不代表你用的那條通路還賣。對台灣團隊的實際意義是：走第三方聚合通路（Perplexity、OpenRouter 這類）時，遷移時間表由通路決定，可能比原廠 EOL 公告更早、也更沒有配套，選型時要把「這條通路的下架節奏」算進去。

同頁也有現成的對照：Perplexity 文件同時提醒 OpenAI 的 `gpt-5`、`gpt-5-mini`、`gpt-5-nano` 將於 2026-12-11 在其通路下架，和 OpenAI 官方 deprecations 頁的日期一致。

### 行動建議

- 盤點寫死的 model ID：搜 codebase 裡的 `claude-opus-4-5`、`claude-sonnet-4-5`，有就排進遷移清單，截止日是 2027-01-22，沒有給小時和時區（公告原文如此），不要壓線。
- 遷移目標不用糾結：同世代往上走即可，Sonnet 用量改 Sonnet 5.5、Opus 改 Opus 5.5，牌價都比舊世代低。需要長時間 agent 工作的才考慮 Fable 5.2（$8/$40），那是另一個價位帶。
- 評測重跑不要省：這應該是我認為最重要的一步。5.5 的 cache 收費倍率和 4.5 不同（Opus 5.5、Sonnet 5.5 的 cache 命中是輸入價的 0.05 倍，其他模型是 0.1 倍），長 context 的 Agent 帳單結構會跟著改變，上線前用自己的流量試算一次。
- 如果你的產品是把 Perplexity 當搜尋工具包在 agent 裡（Agent API 的用法），這次下架的兩個模型是萃取和推理用的 Claude 模型，改名即可；但要順手確認你的呼叫有沒有依賴 4.5 的特定參數行為。

## 時效提醒（如有促銷/sunset）

**停用日期**：2027-01-22。`anthropic/claude-opus-4-5` 與 `anthropic/claude-sonnet-4-5` 在 Perplexity Agent API 與 Orchestrator API 不再可用，請在此之前遷移，公告未給替代模型的官方指定。

**另一個明天到期的 sunset**：OpenAI 的 `gpt-5`、`gpt-5-mini`、`gpt-5-nano`、`gpt-5-pro` 將於 2026-12-11 停用（6 月 11 日已公告，我們在 11/16 的定價追蹤有完整對照），還在用這幾個 ID 的要在今天改完。

## 今日收穫

我以前以為 sunset 都是「被迫升級加價」，這次剛好相反：通路下架舊世代，現役世代因為原廠連續降價反而更便宜。比較值得記的是另一件事：模型在原廠頁面還查得到牌價，不表示每條通路都還在賣。下架時間表有三個時鐘：原廠 EOL、雲端平台、聚合通路，各自獨立，盤點時要三邊都查。

## 參考資料

- [Perplexity Community：Claude Opus 4.5 and Claude Sonnet 4.5 sunset on January 22, 2027（官方公告）](https://community.perplexity.ai/t/claude-opus-4-5-and-claude-sonnet-4-5-sunset-on-january-22-2027/7022)
- [Perplexity Docs：Agent API Models（4.5 下架提醒與 5.5 世代牌價）](https://docs.perplexity.ai/docs/agent-api/models)
- [Anthropic Docs：Pricing（Claude 4.5 世代牌價與 Batch 五折）](https://platform.claude.com/docs/en/about-claude/pricing)
- [OpenAI Developers：Deprecations（gpt-5 家族 2026-12-11 停用日期與替代模型）](https://developers.openai.com/api/docs/deprecations)
- [Data Phoenix：Perplexity sets January 22 cutoff for two Claude 4.5 models on its APIs](https://dataphoenix.info/news/perplexity-claude-4-5-api-cutoff)

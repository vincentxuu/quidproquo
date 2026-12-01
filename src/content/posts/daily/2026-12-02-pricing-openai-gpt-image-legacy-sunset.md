---
title: "定價追蹤｜OpenAI 退役三款舊圖像模型，mini 使用者被迫轉去貴 3～4 倍的 2.6 代"
date: 2026-12-02
category: daily
type: digest
tags: [ai-agent, pricing, daily, openai]
lang: zh-TW
description: "OpenAI 官方 deprecations 頁面確認 gpt-image-1-mini、gpt-image-1.5、chatgpt-image-latest 三款圖像模型於 2026-12-01 停用，三者統一轉入同一個替代模型 gpt-image-2.6，但原本站在低價位的 mini 沒有同價位接棒，單張圖成本漲 2.5～5 倍"
tldr: "OpenAI 在 2026-12-01 停用 gpt-image-1-mini、gpt-image-1.5 與 chatgpt-image-latest 三款圖像模型，官方指定的替代方案統一是 gpt-image-2.6（Sunburst／Flare）。原本走低價位的 mini 使用者沒有同價位可轉，medium 畫質每張圖成本從約 0.011 美元漲到約 0.0435 美元（↑295%）；原本就在 1.5／latest 價位的使用者轉移幾乎無痛，高畫質甚至還小降。"
series:
  name: "AI Pricing Watch"
  order: 46
---

> :globe: [English version](/posts/daily/2026-12-02-pricing-openai-gpt-image-legacy-sunset-en)

## 變更摘要

OpenAI 官方 [API deprecations 頁面](https://platform.openai.com/docs/deprecations)確認，`gpt-image-1-mini`、`gpt-image-1.5`（含 snapshot `gpt-image-1.5-2025-12-16`）與別名 `chatgpt-image-latest` 三款圖像生成模型已於 2026-12-01 停用（shutdown，不是 deprecated，標準 API 已不接受請求），官方給的替代方案是同一句話、同一個目標：`gpt-image-2.6-sunburst` 或 `gpt-image-2.6-flare`。這份公告表面上看起來只是「舊模型退休」，不是漲價公告，但三個退休模型原本站在完全不同的價位——`gpt-image-1.5` 和 `chatgpt-image-latest` 本來就跟 2.6 代同一個價位帶，轉過去幾乎無痛；`gpt-image-1-mini` 卻是三者裡唯一的低價位選項，被迫轉進跟旗艦款同價的 2.6 代後，同一張圖的帳單直接漲了 2.5～5 倍，視畫質設定而定。OpenAI 在 2026-06-02 就已經預告了這個停用日，但沒有同時公告一個同價位的「2.6 mini」接棒，官方 API 裡目前找不到對應 mini 這個價位帶的位置。

## 前後對照

### Standard tier 費率（USD／1M tokens）

| 項目 | 舊 | 新（統一轉入 gpt-image-2.6） | 變化 | 生效日 |
|---|---|---|---|---|
| `gpt-image-1-mini` 文字 Input | $2.00 | $5.00 | ↑150% | 2026-12-01 |
| `gpt-image-1-mini` 圖像 Input（cache） | $2.50（$0.25） | $8.00（$2.00） | ↑220% | 2026-12-01 |
| `gpt-image-1-mini` 圖像 Output | $8.00 | $30.00 | ↑275% | 2026-12-01 |
| `gpt-image-1.5`／`chatgpt-image-latest` 文字 Input（cache） | $5.00（$1.25） | $5.00（$1.25） | 持平 | 2026-12-01 |
| `gpt-image-1.5`／`chatgpt-image-latest` 圖像 Input（cache） | $8.00（$2.00） | $8.00（$2.00） | 持平 | 2026-12-01 |
| `gpt-image-1.5`／`chatgpt-image-latest` 圖像 Output | $32.00 | $30.00 | ↓6% | 2026-12-01 |

### 單張 1024×1024 圖片實際成本（依 OpenAI 官方計算器換算 output token 數）

| 畫質 | `gpt-image-1-mini`（退役前） | `gpt-image-1.5`／`chatgpt-image-latest`（退役前） | 統一轉入 `gpt-image-2.6` | mini 漲幅 | 1.5／latest 漲幅 |
|---|---|---|---|---|---|
| 低 | $0.005 | $0.009 | $0.025 | ↑400% | ↑178% |
| 中 | $0.011 | $0.034 | $0.0435 | ↑295% | ↑28% |
| 高 | $0.036 | $0.053 | $0.053 | ↑47% | 持平 |

```diagram
title: 單張圖成本：舊模型 vs 統一轉入的 gpt-image-2.6
desc: gpt-image-1-mini 在三個畫質層級的漲幅都遠高於 1.5／chatgpt-image-latest，medium 畫質從 0.011 美元漲到 0.0435 美元，漲了快 4 倍。
caption: 數值為 1024×1024 單張圖成本（USD），依 OpenAI 官方定價計算器的 output token 數換算；僅列 gpt-image-1-mini 一側對照，1.5／latest 側數字見前後對照表。換算：基線 y=300，每 0.01 美元 40 單位（y = 300 − 美元 × 4000），縱軸從 0 起。
---
<svg viewBox="0 0 640 340">
  <text class="dg-small" x="64" y="32" dominant-baseline="central">USD／張（1024×1024）</text>
  <line class="dg-grid" x1="72" y1="220" x2="612" y2="220"/>
  <line class="dg-grid" x1="72" y1="140" x2="612" y2="140"/>
  <text class="dg-small" x="64" y="220" text-anchor="end" dominant-baseline="central">0.02</text>
  <text class="dg-small" x="64" y="140" text-anchor="end" dominant-baseline="central">0.04</text>
  <text class="dg-small" x="64" y="300" text-anchor="end" dominant-baseline="central">0</text>
  <line class="dg-axis" x1="72" y1="300" x2="612" y2="300"/>

  <g class="dg-c-s1">
    <rect class="dg-bar" x="90" y="280" width="64" height="20"/>
    <rect class="dg-bar" x="276" y="256" width="64" height="44"/>
    <rect class="dg-bar" x="462" y="156" width="64" height="144"/>
    <text class="dg-sub" x="122" y="266" text-anchor="middle" dominant-baseline="central">0.005</text>
    <text class="dg-sub" x="308" y="242" text-anchor="middle" dominant-baseline="central">0.011</text>
    <text class="dg-sub" x="494" y="142" text-anchor="middle" dominant-baseline="central">0.036</text>
    <text class="dg-sub dg-text--series" x="90" y="96" dominant-baseline="central">舊：gpt-image-1-mini</text>
  </g>
  <g class="dg-c-accent">
    <rect class="dg-bar" x="162" y="200" width="64" height="100"/>
    <rect class="dg-bar" x="348" y="126" width="64" height="174"/>
    <rect class="dg-bar" x="534" y="88" width="64" height="212"/>
    <text class="dg-sub" x="194" y="186" text-anchor="middle" dominant-baseline="central">0.025</text>
    <text class="dg-label dg-text--accent" x="380" y="110" text-anchor="middle" dominant-baseline="central">0.0435</text>
    <text class="dg-sub" x="566" y="74" text-anchor="middle" dominant-baseline="central">0.053</text>
    <text class="dg-label dg-text--series" x="90" y="70" dominant-baseline="central">新：統一轉入 gpt-image-2.6</text>
  </g>

  <text class="dg-small" x="158" y="320" text-anchor="middle" dominant-baseline="central">低畫質</text>
  <text class="dg-small" x="344" y="320" text-anchor="middle" dominant-baseline="central">中畫質</text>
  <text class="dg-small" x="530" y="320" text-anchor="middle" dominant-baseline="central">高畫質</text>
</svg>
```

轉導只對原本就在呼叫這三個模型的既有帳號有意義——`gpt-image-1-mini`、`gpt-image-1.5`、`chatgpt-image-latest` 的 model ID 今天起已經不接受標準 API 請求，不是「逾期自動轉導」，呼叫端要主動改 model 參數才能繼續動作；這點和 Google 11 月 2 日補上的 `gemini-2.5-pro`／`gemini-2.5-flash` 自動轉導（見[本系列 11/4 的報導](/posts/daily/2026-11-04-pricing-google-gemini-2-5-pro-flash-developer-api-sunset)）不同，OpenAI 這次沒有給緩衝期，過了停用日就是直接失敗。

## 成本試算

**場景**：一個每月產出 10,000 張 1024×1024 圖片的產品團隊，分別算「原本用 mini 省錢」與「原本用 1.5／`chatgpt-image-latest` 走品質路線」兩組，統一轉進 `gpt-image-2.6` 後的 medium 畫質月費變化。

| | 舊定價／月 | 新定價／月（統一轉入 2.6） | 月增 |
|---|---|---|---|
| 原 `gpt-image-1-mini`（$0.011／張） | $110 | $435 | +$325（↑295%） |
| 原 `gpt-image-1.5`／`chatgpt-image-latest`（$0.034／張） | $340 | $435 | +$95（↑28%） |

兩組轉移後的月費幾乎打平在 $435 附近——這正是問題所在：mini 存在的理由本來就是「不需要旗艦品質、只要便宜量大」，轉進 2.6 代後這個需求在官方定價表上已經沒有對應位置，沒得選只能多付錢，或是另找便宜模型補這塊缺口。

## 對開發者/企業的影響

### 誰最受益

原本就用 `gpt-image-1.5`／`chatgpt-image-latest` 走品質路線的團隊幾乎無感——高畫質成本持平、中低畫質也只小漲，轉 model 參數就能繼續動作。

### 誰最受害

用 mini 做大量低成本縮圖、草稿、產品預覽的團隊受害最大：這次退役等於拿掉了 OpenAI 原生 API 裡唯一的廉價圖像選項，而且沒有同價位接棒，帳單直接乘以 3～4 倍。

### 競爭格局影響

失去 mini 級選項後，想要便宜圖像生成的團隊得往外找：第三方平台上的開源圖像模型（如 Qwen-Image、FLUX 系列）單張成本普遍落在 $0.003～$0.01 這個區間，比轉進 2.6 代便宜數倍。這次退役等於把「便宜圖生成」這塊市場讓給了非 OpenAI 的選項，跟上個月 [GPT-5.6 Luna input 降 80%](/posts/daily/2026-11-26-pricing-openai-gpt-5-6-sol-terra-retirement) 的文字模型價格戰方向正好相反——圖像這條產品線反而是收斂到單一高價位。

### 行動建議

- 還在呼叫 `gpt-image-1-mini`、`gpt-image-1.5`、`chatgpt-image-latest` 的呼叫端，今天起請求應該已經直接失敗——先確認監控有沒有在報錯，不要等使用者回報才發現。
- 低成本縮圖／草稿用量大的團隊，評估是否真的需要轉進 2.6 代；如果只是要一個「可接受品質、極低成本」的選項，現階段官方 API 裡沒有對應產品，值得同時評估第三方開源圖像模型。
- `gpt-image-1.5`／`chatgpt-image-latest` 使用者轉 2.6 代基本不用重編預算，但低畫質草稿的 token 數在 2.6 代比前代多出 4 倍以上，建議改用 medium 畫質設定，而不是直接沿用舊的低畫質參數。

## 時效提醒

**停用日期**：2026-12-01（已生效）。`gpt-image-1-mini`、`gpt-image-1.5`（含 2025-12-16 snapshot）、`chatgpt-image-latest` 三個模型 ID 已經無法再接受標準 API 請求。遷移指南：官方 deprecations 頁面列出的替代模型是 `gpt-image-2.6-sunburst` 或 `gpt-image-2.6-flare`，建議同時讀 [2.6 代發布公告](/posts/daily/2026-11-07-model-openai-gpt-image-2-6) 確認 GIF／markup／SVG 等新參數是否影響既有呼叫格式。

## 今日收穫

「模型退役」公告不等於「沒有漲價」——這次最貴的不是官方喊出來的新牌價，而是舊的便宜選項直接消失，所有人被迫擠進同一個價位帶。評估一份退役公告划不划算，不能只看替代模型的牌價有沒有變，要看自己原本站在哪個價位，以及退役名單裡還有沒有人跟你同價位；跟上個月 [Anthropic Claude Opus 4.5 退役](/posts/daily/2026-11-28-pricing-anthropic-claude-opus-4-5-retirement) 時官方同時公告「膨脹倍數在 1.25x 處打平」的精確換算比，OpenAI 這次只給了停用日期，沒有給任何換算說明，等於要開發者自己拿計算器把漲幅算出來。

## 參考資料

- [OpenAI API Deprecations（官方文件，三個模型 2026-12-01 停用日期與替代模型）](https://platform.openai.com/docs/deprecations)
- [OpenAI API Pricing（官方定價頁，gpt-image-2.6 現行費率）](https://platform.openai.com/docs/pricing)
- [AI Model Retirements December 2026（第三方彙整 OpenAI／Google 12 月停用時程，交叉確認日期）](https://mean.ceo/tpost/ai-model-retirements-december-2026)
- [GPT Image 2.6 pricing: same rates as 2.5, higher bill（第三方換算 2.6 代各畫質每張成本）](https://weneedai.net/gpt-image-2-6-pricing)
- [A complete guide to GPT image 1 mini pricing（第三方換算 gpt-image-1-mini 各畫質每張成本）](https://www.eesel.ai/blog/gpt-image-1-mini-pricing)

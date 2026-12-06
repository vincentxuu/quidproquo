---
title: "AI Engineer 面試日練 — 2026-12-02：ML System Design"
date: 2026-12-02
category: daily
type: digest
tags: [ai-engineer-interview, daily, system-design]
lang: zh-TW
description: "星期三固定主題 ML System Design：拿 Twilio 大規模 API 流量的 ML pipeline 設計題練習，把 feature store、候選生成＋排序、offline／online 指標跟 drift 監控串成一條完整的系統設計回答。"
tldr: "ML 系統設計面試考的不是模型本身，而是能不能把 feature store、候選生成＋排序、offline／online 指標跟 drift 監控串成一條完整的 pipeline。"
series:
  name: "AI Engineer 面試日練"
  order: 105
---

> :globe: [English version](/posts/daily/2026-12-02-ai-interview-daily-en)

## 今日主題

星期三固定練 ML System Design，這題型跟一般系統設計的差別在於：classic 的服務、資料庫、快取規劃之外，還要疊一層 ML 特有的管線——資料怎麼進來、特徵怎麼算、模型怎麼離線訓練、又怎麼在毫秒級延遲下線上服務，最後怎麼量測跟維護這個系統不要悄悄壞掉。面試官問「設計一個推薦系統」或「設計一個 spam 偵測系統」時，考的不是你能不能背出模型架構，而是你能不能把一個模糊的產品目標拆成一條真正能跑、能維護的管線。今天用 Twilio 一題大規模 API 流量下的 ML pipeline 設計題，把 feature store、serving 架構跟監控串成一條完整的回答。

## 核心概念速記

### 八階段框架：模型只是其中一步，不是全部答案

把任何開放式 ML 設計題都套進同一個順序：先把商業目標轉成 ML 任務跟一個可以量化的指標，再依序談資料、特徵、模型（先有簡單 baseline）、訓練（離線管線、怎麼切分資料、多久重訓一次）、serving（線上還是批次、延遲預算）、評估（離線指標要貼合任務），最後監控（線上指標、漂移偵測）。面試常見的失分點是花太多時間在模型架構，卻沒講資料從哪裡來、label 品質怎麼保證，或完全沒提到上線後怎麼監控——這題考的是整條管線，模型只占八分之一。

### Feature Store：讓訓練看到的特徵跟上線時算的完全一樣

訓練是離線批次跑歷史資料，吃的是吞吐量；serving 是線上請求，吃的是毫秒級延遲——這兩個世界如果對同一個特徵用不同邏輯算（比如訓練時用整天的統計視窗，serving 時用即時視窗），模型上線後看到的輸入會跟訓練時不一樣，品質會悄悄下降，這就是 training/serving skew。Feature Store 的角色就是把同一份特徵定義同時交給離線訓練跟線上 serving——離線端通常是資料倉儲或欄式儲存，線上端是低延遲的 key-value store（像 Redis、DynamoDB），兩邊讀寫同一套定義，從根源上防住這個問題。

### Serving 兩階段：候選生成先篩，排序模型才接手

如果一個系統要在毫秒內從幾百萬個項目裡挑出結果（像推薦、搜尋排序），不可能對整個目錄跑一次重的排序模型。標準做法是分兩段：先用一個便宜、快的候選生成步驟，把目錄從幾百萬篩到幾百個，再用相對昂貴的排序模型只對這幾百個項目算分。但這個模式不是每題都要套——像 spam 偵測這種二元分類任務，延遲預算本身就逼你用一個夠輕量的模型直接對單一訊息判斷，不需要候選生成這一層；要不要分兩段，看的是任務是不是「要在一個大集合裡排序」。

### Offline 指標只是代理，真正的裁決在 online A/B test

訓練階段用 held-out 資料算的離線指標（precision、recall、AUC、NDCG）拿來篩選模型候選，但這些只是代理指標，不保證上線後的真實影響。真正算數的是把候選模型放到 online A/B test 上，看 click-through rate、轉換率這類業務真正關心的線上指標，而且要搭配 guardrail metrics（比如某個模型讓點擊率上升，但同時讓使用者流失率也上升，就該擋下來）。離線指標進步但線上 A/B 沒有對應的提升，是面試官最常拿來追問的情境，答案是「online 結果優先於 offline」。

### Data drift 跟重訓週期：監控是系統設計的一部分，不是收尾才想到

使用者偏好、資料分佈、甚至對手的行為（像 fraud）都會隨時間改變，一個月前訓練好的模型品質會悄悄衰退，這叫 data drift。系統設計要把監控跟重訓排進架構本身：持續記錄預測跟實際結果、監看輸入特徵的分布變化，設定固定排程重訓或是指標跨過某個門檻就觸發重訓。面試官常用「你的離線指標進步了，但上線後成效掉了，接下來怎麼辦」這類追問，考的就是有沒有把監控當成系統的一部分設計進去，而不是模型訓練完就結束。

```diagram
title: 離線訓練與線上 serving 怎麼靠 Feature Store 對齊
desc: 離線訓練管線批次讀歷史資料，線上 serving 要在毫秒內回應；兩邊若用不同邏輯算同一個特徵就會出現 training/serving skew，而 serving 本身又卡在延遲預算上，不能對整個目錄跑重模型。
caption: 簡化示意：真實系統通常還有候選生成這一層，這裡先聚焦 feature store 跟延遲預算這兩個收斂點。
step: 離線訓練管線批次讀歷史資料做特徵工程與訓練
step: Feature Store 把同一份特徵定義同時交給離線訓練與線上 serving；沒有共用定義時，兩邊各算一套，就是 training/serving skew
step: Online Serving 在毫秒級延遲預算下回應請求；延遲預算卡死時，模型沒辦法對整個目錄跑重模型
---
<svg viewBox="0 0 680 220">
  <path class="dg-line" d="M200 56H240" marker-end="url(#arrow)" data-step="2"/>
  <path class="dg-line" d="M420 56H460" marker-end="url(#arrow)" data-step="3"/>

  <path class="dg-line dg-line--warn dg-line--dashed" d="M330 88V140" marker-end="url(#arrow-warn)" data-step="2"/>
  <path class="dg-line dg-line--warn dg-line--dashed" d="M550 88V140" marker-end="url(#arrow-warn)" data-step="3"/>

  <g data-step="1">
    <rect class="dg-box" x="20" y="24" width="180" height="64" rx="6"/>
    <text class="dg-label" x="110" y="47" text-anchor="middle" dominant-baseline="central">離線訓練管線</text>
    <text class="dg-sub" x="110" y="67" text-anchor="middle" dominant-baseline="central">batch 處理歷史資料</text>
  </g>
  <g data-step="2">
    <rect class="dg-box" x="240" y="24" width="180" height="64" rx="6"/>
    <text class="dg-label" x="330" y="47" text-anchor="middle" dominant-baseline="central">Feature Store</text>
    <text class="dg-sub" x="330" y="67" text-anchor="middle" dominant-baseline="central">online/offline 共用</text>
  </g>
  <g data-step="3">
    <rect class="dg-box" x="460" y="24" width="180" height="64" rx="6"/>
    <text class="dg-label" x="550" y="47" text-anchor="middle" dominant-baseline="central">Online Serving</text>
    <text class="dg-sub" x="550" y="67" text-anchor="middle" dominant-baseline="central">低延遲請求路徑</text>
  </g>

  <g data-step="2">
    <rect class="dg-box dg-box--warn" x="240" y="140" width="180" height="64" rx="6"/>
    <text class="dg-label dg-text--warn" x="330" y="163" text-anchor="middle" dominant-baseline="central">沒有共用時</text>
    <text class="dg-sub" x="330" y="183" text-anchor="middle" dominant-baseline="central">兩端算出不同值</text>
  </g>
  <g data-step="3">
    <rect class="dg-box dg-box--warn" x="460" y="140" width="180" height="64" rx="6"/>
    <text class="dg-label dg-text--warn" x="550" y="163" text-anchor="middle" dominant-baseline="central">延遲預算卡死</text>
    <text class="dg-sub" x="550" y="183" text-anchor="middle" dominant-baseline="central">大目錄跑不動</text>
  </g>
</svg>
```

## 今日練習題

### 題目

Twilio 每天處理數十億次的 API 呼叫（簡訊、語音、通話路由等）。如果要在這個規模下設計一套可以持續運作的 ML pipeline，你會怎麼規劃？

**來源**：Twilio ML Engineer 面試準備指南（knok.work，2026-12-01 更新）　**難度**：進階　**環節**：onsite virtual panel（ML system design round）

### 拆解思路

1. **先釐清問題**：先問這套 pipeline 具體服務哪個產品場景（spam 偵測、通話路由、即時轉錄？），延遲預算是多少（inline 攔截要毫秒級，批次分析可以放寬到分鐘級）、label 怎麼來（使用者回報、事後稽核，還是通話是否接通成功這類結構化結果）、現有的 feature store 跟資料基礎設施是什麼樣子。
2. **建立框架**：套用八階段框架一路走：商業目標（攔截 spam、降低詐騙成本）→ ML 任務（二元分類／排序）→ 指標 → 資料 → 特徵 → 模型（先有 baseline，像 gradient boosting）→ 訓練（離線批次、多久重訓）→ serving（inline 低延遲 vs 批次）→ 評估 → 監控。
3. **深入核心**：針對「億級規模」這個限定詞，指出關鍵決策點——用共用 Feature Store 讓簡訊、語音、路由多個產品團隊讀寫同一套帳號層級特徵，避免各自重算造成口徑不一致；依具體任務判斷要不要用候選生成＋排序兩階段，像 spam 這種二元判斷不需要，但智慧客服路由要在多個 agent tier 裡排序就需要；serving 架構要在 batch 預先算好的分數（像每日風險分數）跟即時算的分數之間取捨，取決於新鮮度預算。
4. **收尾**：收尾談監控跟 A/B test——上線後用離線指標篩選候選模型，online A/B test 搭配 guardrail metrics 驗證真實影響，並對輸入特徵分布做 drift 偵測，設定重訓觸發條件。面試官在這題特別愛追問 serving 規模化之後的監控跟容錯，收尾時主動提到才會顯得完整。

### 範例回答（面試時可以這樣講）

> **我會先把「億級規模」這個限定詞拆成延遲跟新鮮度兩條軸，而不是直接衝去談模型**：先問這套 pipeline 具體服務哪個場景——如果是簡訊 spam 攔截，延遲預算是毫秒級、inline 擋在使用者看到訊息之前；如果是帳務風險分析，可能是分鐘到小時級的批次分析。這決定了後面每一個架構決策，不先問清楚就直接設計是最容易被扣分的地方。
>
> **確認完場景之後，我會套八階段框架，但特別把 Feature Store 當成這題的核心**：Twilio 有簡訊、語音、路由多個產品團隊，如果每個團隊各自算一套帳號層級的特徵（像發送頻率、申訴率），很容易出現同一個帳號在不同系統裡被判斷成不同風險等級。我會用一個共用的 Feature Store，離線批次跟線上低延遲 key-value store 讀寫同一份定義，確保跨團隊的特徵口徑一致，也順便解決了 training/serving skew 的問題。
>
> **Serving 架構上我不會預設要上候選生成加排序兩階段**：spam 這種二元判斷用一個輕量模型搭配 feature cache 直接服務就夠快；但如果是智慧客服路由要在多個 agent tier 裡挑最合適的，就需要候選生成先篩再排序。最後我會強調監控：對輸入特徵做 drift 偵測、線上跑 A/B test 搭配 guardrail metrics，確認離線指標的進步真的反映到線上，而不是訓練完就結束。

### 自我核對清單

用這張表檢查你的回答有沒有漏掉關鍵點：

| 核對項目 | 有提到？ |
|---------|---------|
| 有先問清楚具體場景、延遲預算跟 label 來源，不是直接衝去設計 | |
| 有依八階段框架走完，不是只講模型選型 | |
| 有提到用共用 Feature Store 解決跨團隊特徵口徑不一致與 training/serving skew | |
| 有依任務類型判斷要不要用候選生成＋排序兩階段，而非每題都套 | |
| 有收尾講 online A/B test、guardrail metrics 跟 drift 監控／重訓觸發 | |
| 加分：有提到 batch 預先算好 vs 即時算的 serving 取捨，對應新鮮度預算 | |

## 延伸閱讀

- [Machine Learning System Design Interview: Complete Guide (2026) — DEV Community](https://dev.to/gowthampotureddi/machine-learning-system-design-interview-complete-guide-2026-gmk) — 今天核心概念五節的主要出處，把八階段框架、training/serving skew、候選生成＋排序、offline/online 指標講得最完整的一篇免費指南。
- [ML System Design Interview Questions — PracHub](https://prachub.com/categories/ml-system-design) — 445 道來自 OpenAI、Meta、Amazon、Anthropic、Google 的真實 ML system design 考題庫，可依公司跟職位篩選練習。

## 參考資料

- [Machine Learning System Design Interview: Complete Guide (2026) — DEV Community](https://dev.to/gowthampotureddi/machine-learning-system-design-interview-complete-guide-2026-gmk) — 對應「核心概念速記」五節：八階段框架、Feature Store 防 skew、候選生成＋排序、offline/online 指標、drift 監控的概念出處。
- [Twilio Machine Learning Engineer Interview: Questions & Prep (2026) — knok.work](https://knok.work/blog/twilio-machine-learning-engineer-interview.html) — 今日練習題的題目來源，以及面試官重視的追問方向（規模、監控、跨團隊 feature store）。
- [ML System Design Interview Questions — PracHub](https://prachub.com/categories/ml-system-design) — 對應「延伸閱讀」的題庫規模與難度統計，佐證 ML system design 在不同公司面試迴圈裡的比重。

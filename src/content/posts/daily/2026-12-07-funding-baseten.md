---
title: "融資速報｜Baseten Series G $3B"
date: 2026-12-07
category: daily
type: digest
tags: [ai-agent, funding, daily, baseten, ai-inference]
lang: zh-TW
description: "AI 推論平台 Baseten 完成 $3B Series G，估值最高 $30B，半年內翻了一倍多，賭的是企業改用開源模型自己訓練、自己跑 agent"
tldr: "Baseten 完成 $3B Series G，由 Sands Capital 與 Altimeter Capital 領投，分兩個價位成交，估值 $26B 與 $30B，比 6 月的 $13B 高出一倍以上。資金湧向「跑模型」的基礎設施層，而不只是做模型的實驗室。"
series:
  name: "AI Agent Funding"
  order: 175
---

> :globe: [English version](/posts/daily/2026-12-07-funding-baseten-en)

## 融資資訊

| 項目 | 值 |
|---|---|
| 公司 | Baseten（美國，舊金山） |
| 輪次 | Series G |
| 金額 | $3B（分兩個價位成交） |
| 領投 | Sands Capital, Altimeter Capital |
| 跟投 | Battery Ventures, Blackbird, BOND, CapitalG, Conviction, D. E. Shaw Ventures, Diffusion, Durable Capital Partners, General Atlantic, Greylock, IVP, NVIDIA, Sapphire Ventures, Sound Ventures, South Park Commons, Spark Capital, WCM, Wellington Management, 01A 等 |
| 估值 | $26B 與 $30B 兩個價位（6 月 Series F 為 $11B 與 $13B，以 $13B 對 $30B 計約 2.3 倍） |
| 累計融資 | 逾 $5B |
| 成立年份 | 2019 |
| 員工數 | 未揭露 |

## 這家公司做什麼

Baseten 是做 AI 推論（inference）平台的公司，幫企業把模型放到正式環境裡跑，現在也往訓練和 agent 執行延伸。

官方新聞稿把產品拆成三塊：Grid 負責任務路由，Loops 負責用企業自己的資料對開源模型做後訓練（post-training），Sandboxes 負責在隔離環境裡執行 agent。TechCrunch 另外提到它有 AI gateway 和 guardrails。底層是跨 20 多個雲、100 多個叢集的容量管理，公司宣稱 uptime 99.99%，並派駐 forward-deployed engineer 到客戶環境。

公司公開點名的客戶有 Canva、Cognition、Coinbase、Datadog、HubSpot。Cognition 同時是 Baseten 的客戶，也是同一週剛完成 $3B 融資的 agent 公司（見[融資速報｜Cognition](/posts/daily/2026-12-05-funding-cognition)），兩家的資金新聞擠在同一週不是巧合：agent 公司賣得越好，底下的推論用量就越大。

## 這筆融資的信號

### 對 Agent 生態的意義

這輪的敘事重心是「企業從封閉模型轉向開源模型」。CEO Tuhin Srivastava 的說法是，用自家資料訓練、每一輪都持續改進的模型，會變成「durable intelligence」，關鍵在於擁有權。這是公司自己的定位，不是獨立驗證的市場結論。

資金會用在擴充推論平台與運算資源，以及企業銷售和 forward-deployed engineering 團隊。對 agent 生態而言，值得注意的是 Sandboxes 這類「替 agent 準備好執行環境」的產品，已經被放進推論平台的主打清單，而不是獨立的小工具。

### 投資人在賭什麼

領投的 Sands Capital 合夥人 Michael Clarke 稱 Baseten 提供「訓練、推論與 agent 執行的統一平台」，賭的是開源權重生態持續壯大。Altimeter 的 Apoorv Agrawal 則說，企業在多模型、多工具、成本難預測的環境下，需要單一端到端平台，並認為 Baseten 正在變成企業 AI 的關鍵基礎設施。Altimeter 與 Sands 也都參與了 6 月的 Series F，這輪是原班人馬加碼，而且 Altimeter 兩輪都是領投方。

### 值得觀察的數字

- 估值：$13B → $30B，半年內約 2.3 倍；若以較低的 $26B 價位計則為 2 倍
- ARR 自上輪以來成長 3 倍；公司沒有公布絕對數字，所以無法反推估值倍數
- 過去 12 個月 net dollar retention 超過 400%，企業業務季增 6 倍（皆為公司自述，未經第三方驗證）
- 累計融資逾 $5B，其中 6 月 $1.5B 加這輪 $3B 就占了 $4.5B

## Watchlist 狀態

已在 watchlist section A3，追蹤重點建議更新為：Series G $3B、估值 $26B/$30B（取代原本的 $13B），並加上 Loops（後訓練）與 Sandboxes（agent 執行）兩條產品線的後續動向。

## 今日收穫

之前會把「模型公司」和「跑模型的公司」看成兩種生意，後者是前者的配角；但一週內 Cognition 在應用層拿 $3B、Baseten 在推論層也拿 $3B，而且 Cognition 本身就是 Baseten 的客戶，顯示資金正在同時押注 agent 應用和替它們跑模型的那一層。

## 參考資料

- [Inference startup Baseten raises $3B at $30B valuation | TechCrunch](https://techcrunch.com/2026/12/03/inference-startup-baseten-raises-3b-at-30b-valuation)
- [Baseten Raises $3 Billion to Help Companies Build Durable Intelligence | General Atlantic（轉載 Baseten 新聞稿）](https://www.generalatlantic.com/media-article/baseten-raises-3-billion-to-help-companies-build-durable-intelligence)
- [Announcing our Series G | Baseten](https://www.baseten.co/blog/announcing-our-series-g)
- [Baseten raises $3 billion at $30 billion valuation to scale AI inference | Investing.com（轉述 Bloomberg）](https://www.investing.com/news/stock-market-news/baseten-raises-3-billion-at-30-billion-valuation-to-scale-ai-inference--bloomberg-93CH-5065096)

---
title: "融資速報｜LiteLLM Series A $24.7M：開源 AI gateway 從「好用的 proxy」變成企業的花費控制層"
date: 2026-12-12
category: daily
type: digest
tags: [ai-agent, funding, daily, litellm, agent-platform]
lang: zh-TW
description: "開源 AI gateway LiteLLM 完成 $24.7M Series A，Kleiner Perkins 領投；公司稱 ARR 超過 $2,500 萬、12 個月成長 6 倍，並要從追蹤 AI 花費走向主動降低花費"
tldr: "LiteLLM 完成 $24.7M Series A，由 Kleiner Perkins 領投，估值未揭露。公司稱年化營收已超過 $2,500 萬、一年成長 6 倍，投資人賭的是 AI 花費變成企業最大的支出項目之一之後，模型之上的路由、預算與權限控制層會是必備品。"
series:
  name: "AI Agent Funding"
  order: 185
---

> :globe: [English version](/posts/daily/2026-12-12-funding-litellm-en)

這筆融資的公告日是 12 月 8 日，比日報的 48 小時時間窗早了幾天。LiteLLM 是 watchlist 公司（section A4），之前沒有對應的融資速報，所以今天補上。

## 融資資訊

| 項目 | 值 |
|---|---|
| 公司 | LiteLLM（美國，舊金山） |
| 輪次 | Series A（Dealroom 引述 Axios 的說法為 seed 與 Series A 合計） |
| 金額 | $24.7M |
| 領投 | Kleiner Perkins |
| 跟投 | First Harmonic、Y Combinator、Gravity Fund、Pioneer Fund；個人投資人包括 Calvin French-Owen、Shay Banon |
| 估值 | 未揭露 |
| 累計融資 | 未揭露（Kleiner Perkins 的 Aditya Naganath 說，團隊在這輪之前募資不到 $3M） |
| 成立年份 | 2023（公司部落格寫「三年前」寫出第一個 100 行的 Python 檔） |
| 員工數 | 來源未揭露 |

## 這家公司做什麼

LiteLLM 是開源的 AI gateway：放在企業應用程式與各家模型之間，用同一組 API 呼叫超過 140 個模型供應商，並讓公司集中管理誰可以用哪個模型、花了多少錢。

產品可以自架，跑在公司自己的雲端、伺服器，甚至完全不連外網。每個請求依公司設的規則路由（例如最低成本或最快回應），供應商掛掉時自動切到備援。同樣的控制也延伸到 AI agent 和它們用的工具。花費可以依團隊、使用者、應用程式和模型拆開看，涵蓋按 token 計費的 API、自訂合約、AWS Bedrock 這類雲端市集，以及自己的 GPU。

公司在新聞稿裡說，Okta、NASA、NVIDIA、AT&T、Pfizer 都在用；ARR 超過 $2,500 萬，過去 12 個月成長 6 倍；GitHub 超過 6 萬顆星，Docker 累計安裝超過 5 億次。部落格另寫，使用者包含超過半數的財星 500 大企業。AT&T 資料辦公室的 Mark Austin 在新聞稿中說，導入後某些進階 AI 任務（例如寫程式）的成本最多降低 56%。以上數字都是公司自述，沒有第三方稽核。

## 這筆融資的信號

### 對 Agent 生態的意義

資金用在擴編工程與領導團隊，並擴大基礎設施。產品方向從「追蹤花費」轉向「主動降低花費」：投資可觀測性、自動路由與模型評測。CEO Krrish Dholakia 的說法是，最適合某個任務的模型每隔幾週就會換，企業會在上千個 agent 上同時用幾十個模型，所以需要一個地方管理模型、agent 與花費。

部落格把範圍講得更寬：平台團隊現在要提供的不只是 LLM，還有 MCP server、skills 與 memory，同時管理 guardrails、agent tracing 與花費。LiteLLM 想成為公司內部所有 AI 資源的單一入口。這讓它和同一週的 Runlayer（agent 控制層）站在相鄰的位置。

### 投資人在賭什麼

Kleiner Perkins 的 Naganath 在新聞稿裡寫得很直接：兩位創辦人做出一個開發者每月下載數千萬次的工具，在雇用任何業務人員、或募到超過 $3M 之前就做到了；AI 花費會成為企業最大的支出項目之一，LiteLLM 就是讓它可被治理的那一層。這是典型的「開源先擴散、再賣企業版」邏輯，投資人買的是已經在生產環境裡的分發優勢。

這個類別也有可對照的交易。Dealroom 的報導引述 Axios 與市場觀察，稱 Stripe 收購 OpenRouter 的金額超過 $80 億，之後投資人對「讓客戶切換模型」的公司興趣大增。這是二手轉述，我沒有找到 Stripe 或 OpenRouter 的一手公告，所以只當作市場氣氛的參考，不當成事實依據。

### 值得觀察的數字

- ARR 超過 $2,500 萬、一年成長 6 倍：以這輪 $24.7M 的規模看，募資金額約等於一年的營收，是相對保守的稀釋。
- 募資前累計不到 $3M，卻已有上億次下載與財星 500 大的滲透：資本效率是這輪最大的賣點。
- 估值沒有公開：沒辦法計算倍數，這也是這則速報最缺的一塊。

## Watchlist 狀態

LiteLLM 已在 watchlist section A4（多模型 proxy / gateway），目前追蹤重點是「開源多模型 proxy」與下載量。建議更新為：Series A $24.7M（Kleiner Perkins 領投）、ARR 超過 $2,500 萬、往花費最佳化與 agent / MCP 控制層擴張，並與 Portkey、OpenRouter、Runlayer 的定位比較。

## 今日收穫

我之前把 LiteLLM 看成一個方便的開源 proxy 專案。這輪公告顯示，它的商業模式其實是「花費與權限的控制點」：模型切換越頻繁、agent 越多，管帳的人越需要一個不屬於任何模型供應商的地方。不過 ARR 與採用數字都來自公司自己，值得等下一次有第三方數據時再驗證。

## 參考資料

- [LiteLLM 新聞稿：LiteLLM Raises $24.7M Led by Kleiner Perkins to Become the Control Layer for Enterprise AI（PR Newswire）](https://www.prnewswire.com/news-releases/litellm-raises-24-7m-led-by-kleiner-perkins-to-become-the-control-layer-for-enterprise-ai-302960566.html)
- [SiliconANGLE：LiteLLM raises $24.7M to help companies control AI access and spending](https://siliconangle.com/2026/12/09/litellm-raises-24-7m-to-help-companies-control-ai-access-and-spending/)
- [LiteLLM 官方部落格：Series A and Platform Teams](https://docs.litellm.ai/blog/series-a-and-platform-teams)
- [Kleiner Perkins：LiteLLM: The World's Most Popular AI Gateway](https://www.kleinerperkins.com/perspectives/litellm-the-worlds-most-popular-ai-gateway/)
- [Dealroom：LiteLLM raises $24.7M to build open-source AI model routing as investors chase the sector](https://app.dealroom.co/news/feed/litellm-raises-24-7m-to-build-open-source-ai-model-routing-as-investors-chase-the-sector)

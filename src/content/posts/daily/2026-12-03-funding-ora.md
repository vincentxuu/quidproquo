---
title: "融資速報｜Ora 兩輪共 $75M 出 stealth，要把網路重建成給 AI Agent 用的"
date: 2026-12-03
category: daily
type: digest
tags: [ai-agent, funding, daily, ora, agent-web]
lang: zh-TW
description: "以色列新創 Ora 公開種子輪＋A輪共 $75M 融資，由 Sequoia、Index Ventures、Bessemer Venture Partners 領投，估值 $435M，做讓 AI agent 能在既有網站上完成交易的基礎設施"
tldr: "Ora 公開種子輪 $25M（Sequoia、Index Ventures 領投）加 Series A $50M（Bessemer Venture Partners 領投）共 $75M 融資，估值 $435M。它讓 agent 不用網站重建就能在既有介面上找東西、下單、完成交易。這筆錢的信號：VC 在賭「網路本來是給人用的」這個假設正在過期，而重建這層介面是一塊獨立的基礎設施生意。"
series:
  name: "AI Agent Funding"
  order: 165
---

> :globe: [English version](/posts/daily/2026-12-03-funding-ora-en)

## 融資資訊

| 項目 | 值 |
|---|---|
| 公司 | Ora（以色列） |
| 輪次 | Seed + Series A（合併公開） |
| 金額 | $75M（Seed $25M + Series A $50M） |
| 領投 | Sequoia Capital、Index Ventures（Seed，2026 年 9 月）；Bessemer Venture Partners（Series A，2026 年 11 月） |
| 跟投 | Vine Ventures；個人投資人包括 Andrew Ng、Marc Benioff、Dharmesh Shah、Guillermo Rauch、Aravind Srinivas、Yossi Matias、Avishai Abrahami、Harrison Chase |
| 估值 | $435M |
| 累計融資 | $75M |
| 成立年份 | 2026（今年成立） |
| 員工數 | 15 人（以色列） |

## 這家公司做什麼

Ora 是做「讓 AI agent 能在既有網站上完成任務」這層基礎設施的公司——網站本來是設計給人用滑鼠點、用眼睛看的，但愈來愈多使用者改讓 agent 代勞訂房、下單、排行程，而這些網站的介面並不是為 agent 設計的，agent 常常卡在結帳或驗證那一步。

核心產品不要求企業重建網站或產品，而是把既有的內容、工具、導覽和 API 接進一層專門給 agent 用的介面，同時讓企業看到 agent 在哪裡成功、在哪裡卡住。公司引用 Mind2Web 這份研究——涵蓋 136 個真實網站、300 個任務——指出就連當時表現最好的 agent 也只完成了約 61% 的任務，這正是 Ora 想補的落差。兩位創辦人都不是第一次做這塊：CEO Assaf Elovic 做過開源研究 agent GPT Researcher（GitHub 超過 3 萬星），也共同創辦了後來被 Nebius 收購的 Tavily，之前在 monday.com 當過 AI 負責人；CTO Liad Yosef 是 MCP Apps 標準的共同創作者，主持 W3C Agentic Web 工作小組，也是 Model Context Protocol（MCP）指導委員會成員，加入 Ora 前在 Shopify CEO 辦公室主導 agentic commerce 專案。

目前已與 Google、Anthropic、Vercel、MongoDB、Auth0、Stripe 合作，公司表示超過 16 萬家企業用過它的 agent 可達性評分工具，處理過超過 100 億筆 agent 交易；在自己做的對比測試裡，用專門給 agent 的介面比用給人用的介面，任務完成率高 170%、成本低 95%（這組數字是公司自行測試，尚無第三方驗證）。

## 這筆融資的信號

### 對 Agent 生態的意義

Ora 把賭注押在一個具體的時間判斷上：agent 產生的網路流量，未來五年內可能超過人類流量的千倍——這是公司自己的推估，但背後的邏輯是合理的，愈多人把訂房、購物、排程這類日常任務交給 agent，網站端「能不能被 agent 用」就會從加分題變成必答題。這筆錢計劃用於擴大研發團隊、建更多給 agent 用的介面，並和 Google、Anthropic、OpenAI 的研究團隊合作，研究 agent 到底怎麼在網路上發現商家、怎麼選、卡在哪裡。

### 投資人在賭什麼

Bessemer Venture Partners 同一時間也是 agent 行為監控公司 Onyx Security（$113M Series B）的領投方之一——兩筆投資合在一起看，Bessemer 的邏輯像是在賭「agent 要在企業環境裡大規模跑起來，需要一整層新的信任與介面基礎設施」，一個管 agent 在企業內部做了什麼（Onyx），一個管 agent 在外部網站上能不能把事情做完（Ora），卡位的是同一波基礎設施需求的兩端。Sequoia 和 Index 在種子輪就進場，又在 Series A 跟投，說明他們對這個方向的信心沒有隨著輪次推進而降低。

### 值得觀察的數字

- 成立不到一年、15 人團隊，就從種子輪推進到 $435M 估值的 Series A，兩輪之間只隔了兩個月（9 月到 11 月）——這個推進速度在 2026 年的 agent 基礎設施賽道裡偏快，反映的多半是創辦人過去做 Tavily、MCP 的紀錄被直接「兌現」成估值，而不是這輪才建立的客戶基礎。
- 16 萬家企業用過評分工具、處理超過 100 億筆 agent 交易——這個使用規模遠大於公司揭露的「付費客戶」清單（Google、Vercel、MongoDB 等個位數知名品牌），代表評分工具本身可能更像免費導流入口，真正的商業模式還在往下一層的付費基礎設施轉換。
- Mind2Web 的 61% 任務完成率，是目前少數有第三方研究支撐的「agent 在真實網站上到底有多常失敗」的數字，比起多數新創引用的自家測試結果更值得拿來做跨公司比較的基準。

## Watchlist 狀態

Ora 尚未在 watchlist 中。建議加入 section C4（瀏覽器／電腦操控 Agent），但要和同一週另一筆 Kernel 融資（$60M Series B，雲端瀏覽器基礎設施）區分：Kernel 做的是 agent 執行瀏覽器 session 的 runtime 層，Ora 做的是網站端要不要、要怎麼對 agent 開放可達性與標準這一層,兩家是同一個大問題的不同切面，不是直接競爭對手。追蹤重點：agent 網站可達性標準與評分工具，$75M（Seed+A）由 Sequoia、Index Ventures、Bessemer 領投。

## 今日收穫

Ora 和 Kernel 同一週出現、解決的其實是同一個母問題的兩端，這提醒了一件事：「agent 基礎設施」不是一個單一市場,而是正在快速分裂成好幾層——有人做 agent 怎麼跑瀏覽器（Kernel），有人做網站怎麼接受 agent（Ora），有人做 agent 在企業內部怎麼被監控（Onyx Security）。這種分層速度本身就是一個信號：市場還在摸索「agent 用網路」這件事該由誰來標準化,還沒有出現一家公司能把這些層全部吃下來。

## 參考資料

- [Just months old, Israeli AI startup Ora raises $75 million in two funding rounds - CTech (Calcalist)](https://www.calcalistech.com/ctechnews/article/rjwe796j7x)
- [Ora raises $75M to rebuild the web for AI agents - Dealroom News](https://dealroom.co/news/177989-ora-raises-75m-to-rebuild-the-web-for-ai-agents)
- [Ora discloses $75 million to help AI agents use websites and complete transactions - Superpower Daily](https://superpowerdaily.com/posts/ora-discloses-75-million-to-help-ai-agents-use-websites-and-complete-transactions)
- [Ora Raises $75M to Adapt the Internet for Its Most Important New User: The AI Agent - Yahoo Finance (ACCESS Newswire)](https://ca.finance.yahoo.com/news/ora-raises-75m-adapt-internet-130500461.html)

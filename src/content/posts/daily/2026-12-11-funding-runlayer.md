---
title: "融資速報｜Runlayer Series B $90M，估值 $850M：賣給企業的是 agent 的「管理層」"
date: 2026-12-11
category: daily
type: digest
tags: [ai-agent, funding, daily, runlayer, agent-security]
lang: zh-TW
description: "紐約新創 Runlayer 完成 $90M Series B，ICONIQ 領投，12 個月內第三輪融資，累計 $132M；The Information 報導估值 $850M，約為 6 月的三倍，年化營收 10 月已破 $1,000 萬"
tldr: "Runlayer 完成 $90M Series B，ICONIQ 領投，累計融資 $132M，The Information 報導估值 $850M、約為六月的三倍。投資人賭的是企業部署數千個 agent 之後，需要一層獨立於模型與雲端供應商的管理與資安層，而 Microsoft 自己也在賣同類產品。"
series:
  name: "AI Agent Funding"
  order: 183
---

> :globe: [English version](/posts/daily/2026-12-11-funding-runlayer-en)

## 融資資訊

| 項目 | 值 |
|---|---|
| 公司 | Runlayer（美國，紐約） |
| 輪次 | Series B |
| 金額 | $90M |
| 領投 | ICONIQ |
| 跟投 | Headline、Khosla Ventures、Felicis（後兩者為既有投資人）；個人投資人 Satya Nadella、Mustafa Suleyman、Jeff Weiner，以及來自 Anthropic、OpenAI、Datadog 的天使投資人 |
| 估值 | $850M（The Information 報導，CEO 向其表示，約為 6 月的三倍；公司新聞稿未揭露） |
| 累計融資 | $132M（12 個月內第三輪） |
| 成立年份 | 2025（AlleyWatch） |
| 員工數 | 來源未揭露 |

## 這家公司做什麼

Runlayer 是做企業 AI agent 控制層的公司：企業內部同時跑著各種 agent、工具與 MCP 連線，Runlayer 站在中間，讓資安團隊看得到每一個 agent、每一次工具呼叫與模型呼叫，並在 prompt injection、資料外洩這類攻擊發生前擋下。

新聞稿把產品拆成三塊。Control 管可視性與即時阻擋，包含員工私下用的「影子 AI」；Context 讓公司知識在不同模型與工具之間可攜，官方說有一家客戶從 Cursor 換到 Claude 再換到 Codex，累積的脈絡沒有丟，並提供超過 18,000 個 MCP 連接器；Alignment 偵測 agent 是否偏離原本目標，並追蹤成本與投報。公司說已處理超過一兆個 AI 事件。

客戶包括 AppLovin、Klaviyo、Lemonade、PagerDuty、Hertz、Baseten、Gusto、Benchling、Decagon、Betterment。TNW 引述公司說法，Klaviyo 員工兩個月內建了 750 個 agent。三位創辦人來自 Zapier，曾在那裡做出最早的 MCP server 之一，CEO Andrew Berman 是 Zapier 前 AI 總監。

## 這筆融資的信號

### 對 Agent 生態的意義

這輪的敘事重點是「agent 比員工多」之後的管理問題。Berman 的說法是，企業不能讓數千個 agent 像獨立承包商一樣各自行動，需要共同的規則、共享的脈絡與共同目標。這把 agent 資安從單點防護擴大成一個管理平台，賣點從「擋攻擊」變成「讓企業敢大規模部署」。

市場正在擠進來。TNW 列出同一週的 Formal（$35M Series A）、11 月的 Bay（$50M）與 7 月的 Onyx Security（$113M Series B）。Runlayer 自己也有插曲：7 月控告 Rippling 抄襲產品，8 月雙方撤告且未和解，Rippling 隨後推出自家 MCP gateway，顯示這一層對大型 SaaS 廠商也有吸引力。

### 投資人在賭什麼

ICONIQ 的 Murali Joshi 在新聞稿中說，控制層會成為現代技術堆疊中最重要的類別之一，資安是大規模採用的關鍵，企業對 AI 系統越有信心，部署就越快，Runlayer 是這個類別的領導者。換句話說，這是賭「治理不是採用的成本，而是採用的前提」。

同一天 ICONIQ 還領投了企業 IT 平台 Conduct 的 $100M Series B（見同日融資速報），可見它同時在押「企業真正大規模導入 agent 時，卡點在可控與可理解，而不是模型能力」。這是從兩則公開消息並列得出的觀察，不是 ICONIQ 的官方表述。

微軟的角色有趣：Nadella 與 Suleyman 以個人身分投資，但 Microsoft 自己賣 Agent 365，並稱之為「AI agent 的 control plane」。獨立新創的論點是跨模型、跨供應商的中立性，大廠自帶的控制層很難給出這個保證。

### 值得觀察的數字

- 估值約三倍：6 月到 12 月不到半年，估值成長約三倍，高於同為 B 輪的多數 agent 資安公司；本輪估值來自媒體報導，不是官方數字。
- 年化營收：The Information 報導 10 月已破 $1,000 萬，以 $850M 估值計算約 85 倍，反映的是成長預期而不是現有營收。
- 融資節奏：12 個月三輪，累計 $132M，其中本輪占約 68%，資金明顯向最新一輪集中。

## Watchlist 狀態

Runlayer 尚未在 watchlist 中。建議加入 section B7（Agent 安全 / 治理 / 資安技術），追蹤重點：agent 控制層與 MCP gateway、與 Microsoft Agent 365 的正面競爭、年化營收成長、是否出現大型 SaaS 廠商自建 gateway 的替代效應。

## 今日收穫

我原本把 agent 資安和 agent 管理當成兩個市場。Runlayer 這輪的包裝顯示，買家其實是同一批人：想讓公司放心部署上千個 agent 的主管，擋攻擊只是入場券，可視性、脈絡可攜與成效衡量才是續約理由。

## 參考資料

- [Runlayer 新聞稿：Runlayer, the Control Layer for Enterprise AI, Raises $90 Million Series B（PR Newswire）](https://www.prnewswire.com/news-releases/runlayer-the-control-layer-for-enterprise-ai-raises-90-million-series-b-302963272.html)
- [The Next Web：Runlayer raises $90M at an $850M valuation to keep AI agents in check](https://thenextweb.com/news/runlayer-90m-series-b-iconiq-ai-agent-control-nadella)
- [AlleyWatch：The New York Tech Daily Funding Report 12/10/2026](https://www.alleywatch.com/2026/12/the-new-york-tech-daily-funding-report-12-10-2026/)

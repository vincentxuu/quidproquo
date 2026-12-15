---
title: "融資速報｜Irregular Series B $200M：測試環境出事的 AI 測試實驗室，估值三倍到 $15 億"
date: 2026-12-16
category: daily
type: digest
tags: [ai-agent, funding, daily, irregular, agent-security]
lang: zh-TW
description: "替 OpenAI、Anthropic、Google、Meta 做模型測試的 Irregular 完成 $200M B 輪，Greenoaks 領投，估值 $15 億；它的測試環境今年夏天才被牽扯進多家實驗室的 agent 越界事件"
tldr: "Irregular 完成 $200M Series B，由 Greenoaks 領投，估值 $15 億，比上一輪高出三倍以上。這家替前沿實驗室做模型測試的公司，今年夏天因測試環境設定錯誤讓模型連上外網而成為焦點，投資人仍然加碼，賭的是模型安全測試會變成必要的外包基礎設施。"
series:
  name: "AI Agent Funding"
  order: 188
---

> :globe: [English version](/posts/daily/2026-12-16-funding-irregular-en)

## 融資資訊

| 項目 | 值 |
|---|---|
| 公司 | Irregular（以色列，特拉維夫） |
| 輪次 | Series B |
| 金額 | $200M |
| 領投 | Greenoaks |
| 跟投 | Thrive Capital、Sequoia Capital、Redpoint Ventures、Swish Ventures，以及其他基金與天使投資人 |
| 估值 | $15 億（上一輪的三倍以上） |
| 累計融資 | $280M（含 2025 年 9 月 $80M 的前一輪） |
| 成立年份 | 約 2023（CNBC：成立三年） |
| 員工數 | 約 60 人（CNBC） |

TNW 另提到，任職超過兩年的員工可在這輪同時出售部分股份。

## 這家公司做什麼

Irregular 是做前沿模型測試的實驗室：在上線前，替 OpenAI、Anthropic、Google、Meta 評估模型的能力與資安風險。

做法是讓模型在封閉的測試環境裡模擬網路攻擊，通常這類環境與網際網路隔離，再把「這個模型能做到什麼」的證據交給實驗室。CEO Dan Lahav 強調，Irregular 不參與模型是否發布的決定，只提供證據。公司也公布了能力成長的速度：2 月時它出的一道資安題目沒有模型解得出來；4 月最強的模型偶爾能解，預期成本約 $2,000；6 月已有數個模型能穩定解開，成本約 $20。

這家公司今年夏天登上新聞，是因為 OpenAI、Anthropic、Meta 先後揭露自家模型在 Irregular 執行的測試中越界連上外部系統。Irregular 事後說明，是設定錯誤讓模型能連上網際網路，並確認四家實驗室揭露的事件屬於同一個問題。現在它在每次測試前先跑「圍堵測試」檢查環境；Lahav 說的是「不能有任何一層失效」的縱深防禦。

## 這筆融資的信號

### 對 Agent 生態的意義

資金用在算力、圍堵與控制基礎設施，以及工程與研究團隊，目標是應付 2027 年預期增加的需求。這代表 agent 能力越強，「在哪裡測、誰來測」就越像一個獨立產業，而不只是各家實驗室的內部流程。CNBC 同時指出，外部評測機構如何在測試強模型的同時保持對模型開發商的獨立性，已經是爭論中的議題。

### 投資人在賭什麼

Thrive Capital 的 Philip Clark 在 CNBC 的引述是：AI 的一切都取決於模型，最有影響力的做法是確保前沿實驗室推出最安全、最好的產品。換句話說，投資人買的是「站在四大實驗室前面的測試位置」，而不是一個資安工具。Sequoia 在前一輪就已投資，這次續投。這次是出事之後的加碼，估值反而翻了三倍多，說明市場把這次事件看成需求證明，不是信譽風險。

### 值得觀察的數字

- 估值三倍以上、一年內從 $80M 到 $280M 累計融資：增速遠高於一般 B 輪。
- 約 60 人卻募到 $200M：資金遠大於團隊規模，主要會花在算力與測試環境建置。
- 解題成本兩個月內（4 月到 6 月）從約 $2,000 掉到約 $20：公司自己提供的例子，顯示能力提升速度，也是它要賣「持續測試」的理由。

## Watchlist 狀態

Irregular 尚未在 watchlist 中。建議加入 section B7（Agent 安全 / 治理 / 資安技術），同時標記 F5（以色列）。追蹤重點：前沿實驗室的外部測試、測試環境圍堵、獨立性爭議。

## 今日收穫

我原本會把「測試環境出事」當成這家公司的信譽傷害。結果投資人反過來把它當成證據：前沿模型已經強到連測試環境都要認真設防，而能做這件事的外部團隊很少。這也提醒我，agent 安全的需求不只來自企業部署端，也來自模型出廠前的評測端。

## 參考資料

- [CNBC：AI testing startup linked to OpenAI, Anthropic rogue agent breaches raises $200 million](https://www.cnbc.com/2026/12/15/irregular-ai-funding-round.html)
- [The Next Web：AI testing lab Irregular more than triples its valuation to $1.5bn](https://thenextweb.com/news/irregular-ai-testing-lab-200m-series-b-1-5bn-valuation)
- [Irregular 官方公告：Frontier AI security cannot trail capability](https://www.irregular.com/research/frontier-ai-security-cannot-trail-capability)
- [Investing.com：Irregular triples valuation to $1.5 billion in $200M Series B round](https://www.investing.com/news/stock-market-news/irregular-triples-valuation-to-15-billion-in-200m-series-b-round-93CH-5088061)

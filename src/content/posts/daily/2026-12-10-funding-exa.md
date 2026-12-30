---
title: "融資速報｜Exa Series D $500M，估值 $7B：搜尋引擎改名叫「整理全世界資訊」"
date: 2026-12-10
category: daily
type: digest
tags: [ai-agent, funding, daily, exa, agent-platform]
lang: zh-TW
description: "Exa 完成 $500M Series D，估值 $7B，Menlo Ventures 領投；七個月前 Series C 才以 $2.2B 估值募到 $2.5 億。ARR 已破 $1 億，使命從「替 agent 搜網頁」擴張到航班、金融文件、交通與在地商家等非網頁資料"
tldr: "Exa 完成 $500M Series D，Menlo Ventures 領投，估值 $7B，是七個月前 $2.2B 的三倍多。投資人賭的是 agent 的搜尋不該是人類網頁的副產品，而是一門獨立生意：客戶付錢找資料、資料需求決定索引長在哪，Exa 要做 agent 世代的資訊引擎。"
series:
  name: "AI Agent Funding"
  order: 181
---

> :globe: [English version](/posts/daily/2026-12-10-funding-exa-en)

## 融資資訊

| 項目 | 值 |
|---|---|
| 公司 | Exa（美國） |
| 輪次 | Series D |
| 金額 | $500M |
| 領投 | Menlo Ventures |
| 跟投 | 未揭露完整名單（Series C 由 a16z 領投，本輪未確認其是否跟投） |
| 估值 | $7B（Series C 約七個月前為 $2.2B） |
| 累計融資 | 過去七個月至少 $750M（Series C $250M + 本輪 $500M） |
| 成立年份 | 約 2021 年（ChatGPT 上線前約一年），創辦人 Will Bryk 與 Jeff Wang |

## 這家公司做什麼

Exa 是做給 AI agent 的搜尋引擎。創立時的想法很直白：人類的 Google 是按人類瀏覽習慣排序的頁面，agent 需要的是能直接消費的語意檢索結果，所以 Exa 從一開始就把自己定位成「給模型的搜尋」，抓取與組織網路內容，讓 agent 找到需要的資訊再往下做事。

本輪公告的重點是擴張邊界。官方公告說使命從 web 往外推到「整理全世界的資訊」：航班（3,700 萬班定期航班加即時動態）、金融（超過 20 億份金融文件）、以及 Exa Library 裡的交通時刻表、在地商家、即時天氣與運動賽事分數——全部包裝成同一套 Search API 背後的資料源。

客戶與規模是這輪最硬的數字：超過 100 萬名開發者、8,000 家公司在用，包括 Cursor、Cognition、Factory、Legora、Lovable 這類做 agent 產品的公司，以及銀行與對沖基金。Menlo 在投資文中說 Exa 連續三年每年成長超過 10 倍、最近 ARR 破 $100M——這是領投方的說法，但和下一輪估值的跳升程度互相吻合。

## 這筆融資的信號

### 對 Agent 生態的意義

搜尋是 agent 的感官：模型再強，拿不到正確的外部資訊也只能憑訓練資料猜。Exa 這輪錢押的命題是，agent 搜尋會變成一條獨立的供應鏈——有自己的索引、自己的資料採購（航班、金融文件、交通資料都不是開源爬來的）、自己的定價方式。公告裡那句「資訊工具以前靠賣注意力賺錢，Exa 的客戶付錢找資料，需求決定索引往哪長」就是這個意思：搜尋引擎的客戶從廣告主換成 agent 的開發者，誘因結構整個翻轉。

### 投資人在賭什麼

Menlo 合夥人 Matt Murphy 的投資文寫得很直接：「知識工作本質上是資料／搜尋問題，巨大的價值會歸到為 agent 建的搜尋引擎身上。」這是賭基礎設施層：agent 數量暴增時，每個 agent 都要查詢、都要付費，搜尋層抽的是所有 agent 工作流的稅。估值七個月三倍多，賭的不是下一季營收，是這個抽稅位置能不能在競爭者（TC 報導裡點名 Parallel Web Systems 等）追上之前先穩住。

### 值得觀察的數字

- ARR 是否真的破 $100M、以及成長率能不能維持——Menlo 說的「連續三年 10 倍」基期很低，破億之後的增速才是考驗。
- 非網頁資料源的營收占比：航班、金融、Library 若只是公告亮點、實際用量還在網頁搜尋，這輪的 $7B 估值故事就少了一半。
- 客戶集中度：8,000 家公司裡有多少是高用量付費戶，公開數字看不出來。

## Watchlist 狀態

已在 watchlist（section C1，追蹤重點「語意搜尋 API」）。本輪後追蹤重點更新為：非網頁資料源（Flights、Finance、Library）的實際採用，以及 ARR 破億後的成長率。

## 今日收穫

我以前把搜尋 API 歸類在「工具層，誰便宜用誰」。Exa 這輪 $7B 估值提醒的是另一件事：當客戶是 agent，搜尋的產品定義、索引結構、收費對象全部不一樣，這已不是同一個市場的價格戰，而是另一個市場的基礎設施投資。

## 參考資料

- [Exa 官方公告：Exa raises $500M Series D to go beyond the web](https://exa.ai/blog/announcing-series-d)
- [TechCrunch（經 Yahoo Finance 轉載）：AI search startup Exa raises $500M at $7B valuation, a 3x bump in 7 months](https://finance.yahoo.com/technology/ai/articles/ai-search-startup-exa-raises-191123404.html)
- [Menlo Ventures：Search Is Different in the AI Era（領投方投資文）](https://menlovc.com/perspective/search-is-different-in-the-ai-era-our-investment-in-exa/)
- [aifunding.me：Exa 公司頁（$500M、估值 $7B、2026-12-09）](https://aifunding.me/companies/exa)

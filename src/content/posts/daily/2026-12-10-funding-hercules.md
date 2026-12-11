---
title: "融資速報｜Hercules Series A $41M：把 vibe coding 賣給已存在的企業，對手是 Salesforce 和 SAP"
date: 2026-12-10
category: daily
type: digest
tags: [ai-agent, funding, daily, hercules, coding-agent]
lang: zh-TW
description: "Fig 創辦人 Brendan Falk 的新創 Hercules 完成 $41M Series A，General Catalyst 領投、a16z 跟投（另有 2025 年未揭露的 $5M 種子輪），累計 $46M。不做給創業者的玩具 app，專攻製造、營造、物流業的 CRM／ERP／供應鏈系統，競爭對手是 Salesforce、SAP、ServiceNow"
tldr: "Hercules 完成 $41M Series A，General Catalyst 領投，a16z 跟投，累計融資 $46M。創辦人 Brendan Falk 賣掉 Fig 給 Amazon 後在 Amazon Q Developer 做過產品，結論是：vibe coding 的下一個戰場不是做原型網站，而是替已存在的企業用聊天做出正式營運系統，直接挑戰 Salesforce、SAP、ServiceNow。"
series:
  name: "AI Agent Funding"
  order: 180
---

> :globe: [English version](/posts/daily/2026-12-10-funding-hercules-en)

## 融資資訊

| 項目 | 值 |
|---|---|
| 公司 | Hercules（美國，舊金山） |
| 輪次 | Series A |
| 金額 | $41M |
| 領投 | General Catalyst |
| 跟投 | Andreessen Horowitz（2025 年另投未揭露種子輪 $5M） |
| 估值 | 未揭露 |
| 累計融資 | $46M |
| 成立年份 | 2025 年，創辦人 Brendan Falk（Fig 創辦人）與 Grant Gurvis（Fig 創始工程師） |

## 這家公司做什麼

Hercules 是一家把 vibe coding 用在企業正式系統上的新創。市面上的 vibe coding 平台（Lovable、Replit 這類）大多讓個人快速做出網站或原型，Hercules 只做企業會天天用的系統——客戶關係管理（CRM）、企業資源規劃（ERP）、供應鏈管理——而且只打製造、營造、物流、批發這幾個「公司已經存在、系統必須撐營運」的行業。

差異化在底層：Hercules 的託管、身份與存取管理、付款、寄信、檔案儲存、模型連接全部自己蓋，不靠第三方服務拼湊。客戶因此不用逐家開帳號、管理一堆 API 金鑰，應用程式隨時可以匯出程式碼搬去別處跑。Falk 說平台上已有超過一百萬行程式碼、累積一萬次以上 commit 的應用——這是他對 TechCrunch 的說法，用來跟「玩具原型」劃清界線。

具體案例：英國與愛爾蘭的 Komatsu 設備經銷商 McHale Komatsu 把整個 CRM 從 Salesforce 搬過來；葡萄牙貨運公司 Petony Transportes 本來收到外包公司 $230,000、工期八個月的 ERP 報價，改用 Hercules 兩個月上線，之後營收成長 20%（Falk 的說法）。

## 這筆融資的信號

### 對 Agent 生態的意義

這筆錢賭的是「用聊天做企業軟體」這條線的 agent 落地方式：不是把 agent 塞進既有 SaaS 當外掛，而是讓非工程背景的人在對話裡直接把營運系統做出來，連底層基礎設施一起提供。TechCrunch 同篇點出背景板：vibe-coding 新創 Anything、Rocket 才剛宣布結束營業或收攤，市場在淘汰「做玩具」的一群，Hercules 的 $41M 是在這時候投給「不做玩具」的那群。

### 投資人在賭什麼

General Catalyst 和 a16z 共同押注的核心是創辦人紀錄（Falk 賣過 Fig 給 Amazon、做過 Amazon Q Developer 的產品負責人）和客戶選擇：不跟 Lovable、Replit 搶個人使用者，直接對 Salesforce、SAP、ServiceNow 的企業軟體訂閱費開戰。Falk 原話是「我醒來不會想著 Lovable 和 Replit，我想的是怎麼跟 Salesforce、SAP、ServiceNow 競爭」——投資人買的是這個市場定義，不是又一個 app builder。

### 值得觀察的數字

- 客戶續留與擴張：搬一家經銷商的 CRM 是證明，真正的考驗是這些企業系統跑滿一年後的續約率（TechCrunch 未提供）。
- 「百萬行程式碼」應用的比例：多數 vibe coding 客戶做的是小工具，Falk 引用的極端值需要看常態分佈。
- 匯出程式碼的實際發生率：可攜性是賣點，但沒人搬家就只是行銷詞。

## Watchlist 狀態

不在 watchlist。建議加入 section「coding-agent」，理由：把 vibe coding 從原型工具推向企業正式系統的這條路線（自建底層基建、對照 Salesforce/SAP），是 coding agent 進企業軟體的一條明確路徑，值得追蹤其續留率。

## 今日收穫

我以前把 vibe coding 歸類在「個人做 side project 的工具」，預設它碰不到正式營運系統。這輪融資把問題換了：競爭對手名單從 Lovable 變成 Salesforce 和 SAP，戰場就從「快速做原型」變成「誰能撐住一家貨運公司的 ERP」。工具的分類不能只看介面長什麼樣，要看它敢跟誰搶訂閱費。

## 參考資料

- [TechCrunch：Founder who sold Fig to Amazon raises $41M to bring vibe coding to businesses](https://techcrunch.com/2026/12/09/founder-who-sold-fig-to-amazon-raises-41m-to-bring-vibe-coding-to-businesses/)
- [aifunding.me：Hercules 公司頁（Series A、$41M、2026-12-09）](https://aifunding.me/companies/hercules)

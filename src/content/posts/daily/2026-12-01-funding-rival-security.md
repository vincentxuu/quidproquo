---
title: "融資速報｜Rival Security Seed $10M，資安 Agent 第一次玩「不成功不收費」"
date: 2026-12-01
category: daily
type: digest
tags: [ai-agent, funding, daily, rival-security, agent-security]
lang: zh-TW
description: "資安 AI Agent 新創 Rival Security 結束 stealth，完成 $10M 種子輪，由 CRV 領投，用「只為成功的 agent 任務付費」的定價模式切入資安市場"
tldr: "Rival Security 完成 $10M 種子輪，由 CRV 領投，Vercel CEO Guillermo Rauch 等人跟投。它用 100+ 支專用 agent 自動跑資安調查工作，客戶只為成功、高信心的任務結果付費。這筆錢的信號：資安產業正從「幫產品加裝 AI 功能」轉向「原生 agent 架構」，而且用成功付費當作讓客戶信任 agent 的機制。"
series:
  name: "AI Agent Funding"
  order: 159
---

> :globe: [English version](/posts/daily/2026-12-01-funding-rival-security-en)

## 融資資訊

| 項目 | 值 |
|---|---|
| 公司 | Rival Security（美國／以色列，波士頓與特拉維夫雙總部） |
| 輪次 | Seed |
| 金額 | $10M |
| 領投 | CRV |
| 跟投 | Maple Capital、Squared Circle Ventures、Vercel CEO Guillermo Rauch（個人投資） |
| 估值 | 未揭露（種子輪慣例不公開） |
| 累計融資 | $10M（公司首輪機構資金，結束 stealth 後首次對外公開） |
| 成立年份 | 未揭露（剛結束 stealth） |
| 員工數 | 未揭露，正在波士頓、紐約、特拉維夫同步招募 |

## 這家公司做什麼

Rival Security 是用 AI agent 取代資安團隊重複性調查工作的資安公司——它把「漏洞調查」「判斷能不能被利用」「根因分析」「SOC 警報調查」「存取審查」「自動修復」這些過去要資安工程師手動做的事，交給一群專用 agent 去跑。

核心產品是一個「agent harness」：100 多支針對資安情境訓練的專用 agent，疊加組織情境、持久記憶、知識圖譜、系統整合與 agent 協調能力，讓 agent 能調查問題、依證據做判斷、並在企業環境裡執行複雜任務。企業可以直接用現成 agent、客製既有 agent，或找 Rival 的工程師一起建全新的 agent，過程中有專人協助。定價模式是重點：customer 只為「成功、高信心」的 agent 任務結果付費，不是照席位或用量計價。

目前客戶涵蓋美國、加拿大、以色列的大型企業，橫跨金融科技、保險、生物科技與公開軟體公司。公司自己公布的數字是：平台每天跑約 150 萬次專用 agent 任務，成功完成率 98.5%；在漏洞評估與修復、供應鏈攻擊應變、SOC 事件回應、治理風險與法遵（GRC）監控這些工作流程上，幫客戶的資安與開發團隊減少至少 95% 的人工量；agent 目前已經接手客戶環境裡 70% 的資安工作，把回應與修復時間從原本的幾天到幾週，縮短到幾分鐘。

## 這筆融資的信號

### 對 Agent 生態的意義

這輪募資發生在 FBI 針對「Artex」自動化滲透測試框架發出警告之後——Artex 已被用來入侵金融服務、醫療與政府機構。共同創辦人 Omer Horev 的說法是攻守已經不對等：「AI 在駭入這件事上已經變得非常強，它甚至不用去找漏洞，直接自己跑完整個 exploit chain。」便宜的開源模型讓一般駭客也能發動過去只有俄羅斯、中國等級的攻擊者才做得到的攻擊。

Rival 的下注邏輯是：既然攻擊端已經 agent 化，防守端也必須 agent 化才跟得上節奏，而不是在既有產品上加裝幾個 AI 功能。同一個賽道還有 Cogent Security、Armadin 等公司在做類似的事，顯示「agentic defense 對抗 agentic attack」正在變成資安創投的新主題，不是單一家公司的孤例。

### 投資人在賭什麼

CRV 的 James Green 過去押注資安的模式很一致：2023 年領投 Legit Security 的 $40M Series B（應用安全態勢管理，ASPM），當時他直接拿 Wiz 在雲端安全態勢管理（CSPM）的成功類比；同一年也領投身分安全新創 Astrix Security 的 Series A。這次投 Rival，他的說法是「大部分資安公司只是在既有產品上加 AI，Rival 是打造一個專門為資安設計的 agent harness，把難以自建、難以維護的攻防專業知識直接嵌進 agent 裡」——邏輯跟當年押 Legit、Astrix 一樣：找一家能定義新類別的公司，趁早卡位。

### 值得觀察的數字

- 每天 150 萬次 agent 任務、98.5% 成功率——這個量級代表 Rival 已經不是 demo 階段，而是在真實企業環境裡跑量產工作負載。
- 客戶回報人工量減少至少 95%，agent 已接手 70% 資安工作——對比 Elastic《AI Adoption in The SOC Report》裡 89% 資安專業人士認為資安的未來是「自動化工作流程＋人類監督」並存，Rival 的數字顯示這個並存比例已經明顯往 agent 端傾斜。
- 用「只為成功付費」當定價模式，跟客服 agent 公司 Sierra、Zendesk 的 outcome-based pricing 邏輯相同——顯示這個定價模式正從客服這類「結果容易定義」的場景，擴散到資安這類傳統上被認為難以量化成敗的領域。

## Watchlist 狀態

Rival Security 尚未在 watchlist 中。建議加入 section B7（Agent 安全／治理／資安技術），並列入 F5（以色列，因兩位創辦人皆出身以色列軍方網路部隊、特拉維夫為雙總部之一），追蹤重點：資安專用 agent harness，100+ 專用 agent，「只為成功付費」定價模式，$10M Seed 由 CRV 領投。

## 今日收穫

以為「不成功不收費」這種定價模式只會出現在客服這種結果一眼就能判斷對錯的場景（像 Sierra），但 Rival 把它搬進資安——一個傳統上被認為「做了多少事」比「做成什麼結果」更容易衡量的領域。這代表的不只是行銷話術，而是 Rival 對自己 agent 的判斷正確率有足夠信心，才敢把收費跟結果綁死；對客戶來說，這個定價模式本身就是一種「不用自己驗證 agent 判斷對不對」的信任機制。

## 參考資料

- [Rival Security Emerges From Stealth With the First Pay-Per-Success Agent Harness for Cybersecurity - Fortune (press release)](https://fortune.com/press-releases/rival-security-pay-per-success-cybersecurity-agent-harness-2026-11-30)
- [Rival Security raises $10M to charge customers only when its agents succeed - SiliconANGLE](https://siliconangle.com/2026/11/30/rival-security-is-a-10m-security-startup-that-only-charges-customers-when-its-agents-succeed)
- [Israeli-founded Rival Security raises $10 million to automate cybersecurity with AI agents - Ynet](https://www.ynetnews.com/tech-and-digital/article/skrm3esyme)
- [Rival exits stealth with $10M to build defensive AI agent swarms - Dealroom](https://dealroom.co/news/177118-rival-exits-stealth-with-10m-to-build-defensive-ai-agent-swarms)

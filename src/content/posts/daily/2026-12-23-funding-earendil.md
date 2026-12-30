---
title: "融資速報｜Earendil Seed $25M：把開源 agent harness Pi 做成生意"
date: 2026-12-23
category: daily
type: digest
tags: [ai-agent, funding, daily, earendil, agent-framework, open-source]
lang: zh-TW
description: "維也納新創 Earendil 完成 $25M 種子輪，USV、Accel、Balderton 領投，要商業化開源 agent harness Pi，並推出 Pi Roam"
tldr: "Earendil 完成 $25M 種子輪，由 USV、Accel、Balderton 領投，估值未公布。它要靠開源 harness Pi 加上付費的 Radius 基礎設施服務賺錢，賭的是 harness 不必綁死在單一模型廠商。"
series:
  name: "AI Agent Funding"
  order: 200
---

> :globe: [English version](/posts/daily/2026-12-23-funding-earendil-en)

## 融資資訊

| 項目 | 值 |
|---|---|
| 公司 | Earendil Inc.（奧地利，維也納） |
| 輪次 | Seed（公司稱 Series Seed） |
| 金額 | $25M |
| 領投 | Union Square Ventures（USV）、Accel、Balderton Capital |
| 跟投 | 多位天使投資人，包含 Shopify 共同創辦人 Tobi Lütke、Cohere 共同創辦人 Ivan Zhang、OpenClaw 創作者 Peter Steinberger 等 |
| 估值 | 未公布 |
| 累計融資 | 未公布 |
| 成立年份 | 未公布 |
| 員工數 | 未公布 |

這輪金額超過 AI agent 領域種子輪 $10M 的門檻，所以收錄。

## 這家公司做什麼

Earendil 是 Pi 的商業化公司。Pi 是一套開源的 agent harness（包住 LLM、提供工具與上下文的外層程式），作者 Mario Zechner 在 2026 年 4 月帶著 Pi 加入 Earendil。Pi 的設計走極簡路線，靠擴充功能客製。

這次同步發表 Pi Roam：開源的 agentic 作業系統，讓多人遠端建立、分享、共同操控長時間運作的 agent，支援不同角色與權限，可跑在使用者自己控制的硬體上。商業模式是另一項付費服務 Radius，提供推論等基礎設施。

TechCrunch 提到 OpenClaw 是圍繞 Pi 打造的，Databricks 夏天的研究也把 Pi 列為多種 LLM 下表現最好的 harness 之一；Cloudflare 的 Agents SDK 在 2026 年 10 月加入了 Pi harness 支援。

## 這筆融資的訊號

### 對 Agent 生態的意義

harness 之爭的核心是：模型廠商說模型在自己訓練過的 harness 裡表現最好，但 TechCrunch 指出這點還沒被證實。Earendil 押的是另一邊：大型企業可能願意犧牲一點效能，換取彈性與控制權。開源加可自架，就是這個論點的產品形式。

### 投資人在賭什麼

USV 的 Fred Wilson 在 TechCrunch 報導中表示，大公司可能為了彈性與控制權接受效能折損。Dealroom 把這輪放在更大的脈絡：投資人同時押開源 agent 基礎設施與商業工具，並提到 LangChain 據報在 11 月募了 $300M。我沒有查到這三家領投機構各自過去的同類投資，不另作比較。

### 值得觀察的數字

- $25M 種子輪，三家機構共同領投，對只有一個開源專案加一個剛上線付費服務的公司來說規模偏大。
- Pi 與 Claude Code 的成本比較（同模型下成本約一半）出自二手報導轉述，本文沒找到原始評測，不當事實採用。
- 付費服務 Radius 的客戶數與營收沒公布，開源社群能否轉成付費，還沒有證據。

## Watchlist 狀態

Earendil 不在 watchlist。建議加入 section F4（歐洲），並與 B2（Agent 框架 / 編排）交叉標註，追蹤重點：Pi Roam 公測後的採用、Radius 定價、Cloudflare 等平台的整合。

## 今日收穫

以為 harness 只是模型旁邊的薄薄一層，這輪 $25M 顯示有人把它當成可以獨立收費的層。若 harness 真的能跨模型通用，模型廠商的綁定優勢就被稀釋一部分。

## 參考資料

- [Earendil：Announcing Pi Roam & Our Seed Round](https://earendil.com/posts/announcing-roam-and-seed/)
- [TechCrunch：Earendil releases Pi Roam, an open source agentic operating system](https://techcrunch.com/2026/12/21/earendil-releases-pi-roam-an-open-source-agentic-operating-system/)
- [SiliconANGLE：Agent harness developer Earendil raises $25M in seed funding](https://siliconangle.com/2026/12/21/agent-harness-developer-earendil-raises-25m-in-seed-funding/)
- [Dealroom：Earendil raises $25M seed to commercialise open-source AI harness](https://dealroom.co/news/183914-earendil-raises-25m-seed-to-commercialise-open-source-ai-harness/)

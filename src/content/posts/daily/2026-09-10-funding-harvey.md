---
title: "融資速報｜Harvey $550M，估值 $15.5B"
date: 2026-09-10
category: daily
type: digest
tags: [ai-agent, funding, daily, harvey, legal-ai]
lang: zh-TW
description: "法律 AI 新創 Harvey 完成 $550M 新一輪融資，估值衝上 $15.5B，Diffusion 與 Lightspeed 共同領投，同時收購 AI agent 安全新創 Guardrails AI"
tldr: "Harvey 完成 $550M 新一輪融資，由新進投資人 Diffusion 與 Lightspeed 共同領投，估值從 3 月的 $11B 漲到 $15.5B，9 個月內幾乎翻倍。這輪錢一半在買自研模型的底氣，一半在買 Guardrails AI 這種 agent 安全能力——Harvey 正在從「law firm 的 AI 助理」轉型成一家自己養模型、自己管 agent 風險的垂直 AI 公司。"
series:
  name: "AI Agent Funding"
  order: 27
---

> :globe: [English version](/posts/daily/2026-09-10-funding-harvey-en)

## 融資資訊

| 項目 | 值 |
|---|---|
| 公司 | Harvey（美國，舊金山） |
| 輪次 | 未命名輪次（TechCrunch 分析：公司已完成至少 8 輪定價融資，其中兩輪屬 extension round，故本輪可視為 Series F） |
| 金額 | $550M |
| 領投 | Diffusion、Lightspeed Venture Partners（兩者皆為新進投資人） |
| 跟投 | Sequoia、Kleiner Perkins、Andreessen Horowitz、Coatue、Conviction、Elad Gil、Evantic、GIC、Goldman Sachs Alternatives、Verified Capital、WNDR（既有投資人），以及新進投資人 Sapphire Ventures、Whale Rock Capital Management |
| 估值 | $15.5B（3 月時為 $11B，9 個月內漲幅約 41%；再往前 2025 年 12 月時為 $8B） |
| 累計融資 | 超過 $1.55B |
| 成立年份 | 2022 年 |
| 員工數 | 約 860-1,260 人（各資料源估計不一：Revelio Labs 統計 2026 Q1 為 1,261 人，Silicon Valley Investclub 列 860+ 人） |

## 這家公司做什麼

Harvey 是做法律產業垂直 AI 平台的公司——幫律師事務所和企業法務部門處理合約分析、盡職調查、法規遵循、訴訟研究等工作，客戶涵蓋 80% 的 Am Law 100 事務所與 5 家 Fortune 10 企業法務團隊。

核心產品線包括合約與文件分析工具、以及 Vault（企業知識庫整合層）。8 月才發布自家第一個微調模型 Harvey Tenet，用 Moonshot AI 的開源模型 Kimi K3 做後訓練，並由推論供應商 Fireworks 協助（同一家也協助 Cursor 訓練自研模型）。Harvey 同時鼓勵客戶自行採用並後訓練開源模型，走的是「不綁死單一前沿模型商」的路線——這在高度依賴 OpenAI／Anthropic 的法律 AI 賽道裡是相對少見的策略。

客戶數從 3 月的 1,300 家成長到目前超過 3,000 家，年化經常性收入（ARR）已突破 $400M。這輪融資同時完成對 Guardrails AI（AI agent 安全與行為測試平台）的收購——是 Harvey 今年第四筆併購案。

## 這筆融資的信號

### 對 Agent 生態的意義

Harvey 收購 Guardrails AI 這個動作比融資金額本身更值得注意：Harvey 正在把越來越多需要長時間自主運作的 agent 派去處理複雜法律任務，而 Guardrails AI 的角色是幫開發者測試 AI agent 的安全性與行為風險。這代表法律 AI 賽道已經走到「agent 要對客戶的機敏文件和訴訟策略做長時間自主判斷」的階段，安全測試不再是選配，而是併購優先級。這筆錢也將用於招募資深工程團隊，CEO Winston Weinberg 明確表態未來會持續透過併購補齊能力，而非只靠自建。

### 投資人在賭什麼

Diffusion 和 Lightspeed 首次進場就直接領投，Sequoia、a16z、Coatue 等一票既有投資人全數加碼跟投——這種「新舊資方一起加碼」的組合，代表市場對 Harvey 的成長曲線沒有分歧。Sequoia 從 2023 年就投資 Harvey，這輪繼續跟投符合它在垂直產業 AI（法律、Coding）一貫的「早期押人，成長期加碼」打法。值得注意的是，這輪估值漲幅（41%）明顯低於 3 月那輪（$8B → $11B，漲 37.5%，僅隔 3 個月）之前的爆發速度，某種程度反映法律 AI 賽道的估值成長開始從「爆發期」轉向「穩定爬升期」。

### 值得觀察的數字

- ARR 從 3 月時未公開具體數字成長到目前突破 $400M，客戶數同期從 1,300 家增至 3,000 家以上，成長超過 130%
- 估值 $15.5B 對比 ARR $400M+，隱含倍數約 38x——略低於同期 Cognition 的約 53x，但高於典型後期 SaaS 的 15-25x
- 9 個月內完成三輪估值跳升（$8B → $11B → $15.5B），累計漲幅接近 94%，顯示法律 AI 賽道的資本熱度仍未降溫

## Watchlist 狀態

Harvey 已在 watchlist section D4（法律 AI），追蹤重點更新為：$550M 新一輪融資，估值 $15.5B，同步收購 AI agent 安全新創 Guardrails AI，自研模型 Harvey Tenet 上線。

## 今日收穫

Harvey 這輪比金額本身更有意思的是「順手」買下一家 agent 安全新創——當一家公司的核心產品從「AI 輔助律師」進化到「agent 自主處理法律任務」，安全測試能力就從加分項變成不能沒有的基礎設施，這和 Cognition 在 Series E 公告裡同步推出 Devin Security Swarm 是同一個訊號：coding agent 和法律 agent 兩個原本各自發展的賽道，正在同時把「agent 安全」補進自己的產品線，而不是等外部安全新創來提供。

## 參考資料

- [Harvey Raises $550 Million at $15.6 Billion Valuation as Legal AI Demand Surges](https://www.citybiz.co/article/900345/harvey-raises-550-million-at-15-6-billion-valuation-as-legal-ai-demand-surges)
- [Harvey hits $15.5B valuation, months after reaching $11B](https://techcrunch.com/2026/09/09/harvey-hits-15-5b-valuation-months-after-reaching-11b/)
- [Harvey Announces $550M Funding Round, Boosting Valuation to $15.5B](https://www.law.com/legaltechnews/2026/09/09/harvey-announces-550m-funding-round-boosting-valuation-to-155b-)

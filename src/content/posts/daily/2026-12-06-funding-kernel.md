---
title: "融資速報｜KERNEL Series B $60M"
date: 2026-12-06
category: daily
type: digest
tags: [ai-agent, funding, daily, kernel, agent-browser-infra]
lang: zh-TW
description: "Agent 瀏覽器基礎設施公司 KERNEL 完成 $60M Series B，Lightspeed 領投，估值來到 $600M"
tldr: "KERNEL 完成 $60M Series B，由 Lightspeed Venture Partners 領投，估值 $600M。這代表 agent 的戰場從「能不能讀懂網頁」轉向「能不能像人一樣安全地在網頁上完成工作」。"
series:
  name: "AI Agent Funding"
  order: 172
---

> :globe: [English version](/posts/daily/2026-12-06-funding-kernel-en)

## 融資資訊

| 項目 | 值 |
|---|---|
| 公司 | KERNEL（美國，舊金山） |
| 輪次 | Series B |
| 金額 | $60M |
| 領投 | Lightspeed Venture Partners |
| 跟投 | Accel, Y Combinator, Refract.vc, Relational Capital, Jeff Wang, Lenny Rachitsky, Jean-Denis Greze, Calvin French-Owen, Stephen Haney |
| 估值 | $600M |
| 累計融資 | $82M（前一輪 Seed + Series A 合計 $22M） |
| 成立年份 | 2025 |
| 員工數 | ~26 人（公司揭露，分佈於舊金山、紐約、辛辛那提、西雅圖） |

## 這家公司做什麼

KERNEL 是做「agent 專用瀏覽器基礎設施」的公司——讓 AI agent 能像人一樣在網頁上登入、瀏覽、下單、付款，而不需要每家公司自己維護一套伺服器機群去扛瀏覽器自動化的流量和故障。

核心產品是雲端瀏覽器（cloud browsers），針對效能、可靠度和規模設計，內建身分驗證、可觀測性和「代理支付」（agentic payments）。它不綁定特定的 agent 框架或電腦操作模型，而是開源、相容任何主流 agent harness。透過與 Stripe、Adyen、Visa、Shopify 的整合，KERNEL 讓 agent 可以代表使用者完成真正的付款動作，不只是瀏覽資訊。

目前已為超過 4,000 家客戶建立了 2 億個瀏覽器實例，客戶包括 AI 助理公司 Town、搜尋公司 Exa，以及 Vanta、Middesk、Vercel、Framer、Vayo 等。自 2026 年 1 月以來，ARR 每月成長 50%，客戶的瀏覽器使用量已經從每週數百個 session 成長到數百萬個。

## 這筆融資的信號

### 對 Agent 生態的意義

這輪錢計劃投入四個方向：(1) 更深的 agent 身分與認證、更可靠的站點存取、更豐富的可觀測性，以及代理支付基礎設施；(2) 擴大開源生態與整合夥伴，成為「agentic 網路」的可信分發平台；(3) 投入行銷與銷售工程，支援更大型的企業部署；(4) 全面擴編產品、工程、GTM 團隊。這些投入方向顯示 KERNEL 想從「瀏覽器自動化工具」升級為 agent 存取網路的基礎層。

### 投資人在賭什麼

領投的 Lightspeed 合夥人 Anoushka Vaswani 表示，消費端的個人 agent 和企業 agent 已經從「讀懂網頁」進化到「真正完成使用者的工作」，她認為市場還在早期階段。值得注意的是，Lightspeed 同一週也領投了 Agent 安全公司 Aikido Security 的 $370M Series C（見 2026-12-05 funding digest），顯示這家 VC 正同時佈局 agent tech stack 的「執行層」（KERNEL）與「安全層」（Aikido）兩端。

### 值得觀察的數字

- ARR 連續成長 50% MoM（自 2026 年 1 月起），對比多數 Series B 階段公司的典型月成長率（10–20%），KERNEL 的擴張速度明顯更快
- 累計融資從 $22M（Seed + Series A）成長到 $82M，一年內放大 3.7 倍，但估值從未公開揭露 Seed/Series A 輪的數字，因此無法精確算出倍數
- 2 億個瀏覽器實例服務 4,000+ 客戶，平均每戶約 5 萬個瀏覽器 session，顯示客戶已經把 KERNEL 用在生產規模的 agent 工作流，不是試用階段

## Watchlist 狀態

KERNEL 尚未在 watchlist 中。建議加入 section B8（沙箱/執行環境），因為 KERNEL 的核心是 agent 專用的瀏覽器執行環境；其身分驗證與代理支付功能也與 B5（Agent 身分/認證）有重疊，可視為跨兩個 section 的基礎設施公司。

## 今日收穫

KERNEL 這輪揭示了一個轉變：agent 基礎設施的競爭重心已經從「模型能不能理解網頁內容」移到「agent 能不能像人一樣安全地使用現有的網路」——登入、認證、付款這些對人類來說理所當然的動作，對 agent 卻是全新的基礎設施缺口，而這個缺口正在快速被資本填滿。

## 參考資料

- [KERNEL Raises $60M Series B Led by Lightspeed to Build the Best Infrastructure Layer for AI Agents to Use the Internet](https://mediaconnect.com/kernel-raises-60m-series-b-led-by-lightspeed-to-build-the-best-infrastructure-layer-for-ai-agents-to-use-the-internet)（原始新聞稿，Business Wire 發佈）
- [KERNEL Raises $60M Series B Led by Lightspeed to Build the Best Infrastructure Layer for AI Agents to Use the Internet](https://theaiinsider.tech/2026/12/04/kernel-raises-60m-series-b-led-by-lightspeed-to-build-the-best-infrastructure-layer-for-ai-agents-to-use-the-internet)

---
title: "融資速報｜Kernel Series B $60M，給 AI Agent 用的雲端瀏覽器喊到 $600M 估值"
date: 2026-12-02
category: daily
type: digest
tags: [ai-agent, funding, daily, kernel, agent-browser]
lang: zh-TW
description: "雲端瀏覽器基礎設施新創 Kernel 完成 $60M B 輪，由 Lightspeed 領投，估值 $600M，距離上一輪種子+A輪僅一年"
tldr: "Kernel 完成 $60M Series B，由 Lightspeed Venture Partners 領投，估值來到 $600M，距上一輪僅一年。它賣的是給 AI agent 用的雲端瀏覽器——讓 agent 保持登入狀態、繞過反機器人偵測。這筆錢的信號：VC 開始把「agent 要怎麼用瀏覽器」當成獨立的基礎設施層在投資。"
series:
  name: "AI Agent Funding"
  order: 161
---

> :globe: [English version](/posts/daily/2026-12-02-funding-kernel-en)

## 融資資訊

| 項目 | 值 |
|---|---|
| 公司 | Kernel（美國，舊金山） |
| 輪次 | Series B |
| 金額 | $60M |
| 領投 | Lightspeed Venture Partners |
| 跟投 | Accel、Y Combinator、relational capital |
| 估值 | $600M（上一輪種子+A輪未揭露估值） |
| 累計融資 | $82M（含 2025 年 10 月 $22M 種子+A輪合併輪） |
| 成立年份 | 2025 |
| 員工數 | ~24 人（Tracxn，2026 年 10 月統計） |

## 這家公司做什麼

Kernel 是做「給 AI agent 用的雲端瀏覽器」的基礎設施公司——它賣的不是瀏覽器本身，而是讓 agent 在雲端開一個真實的 Chromium 分身去瀏覽網頁，同時處理掉人類開發者不想自己維護的所有麻煩事。

核心產品是 Browsers-as-a-Service：開發者呼叫 API，Kernel 在雲端生出一個瀏覽器實例，宣稱冷啟動在 150 毫秒以內；瀏覽器會保持登入狀態、記住 cookie 和 session，並用常駐代理與反偵測技術繞過網站的機器人偵測機制，讓 agent 不會被誤判成爬蟲擋下來。另外也提供 Managed Auth、Vaults 等憑證管理功能，讓 agent 能用 2FA、SSO 登入帳號,並和 Cloudflare 合作導入 Web Bot Auth、和 Stripe 合作導入 agent 自動付款。

創辦人 Catherine Jue（CEO，前 Cash App 工程主管）在自己的公開貼文中表示，Kernel 目前已經為 4,000 家公司提供超過 2 億次瀏覽器執行,客戶包括 Cash App、Rye 以及多家 YC 背景的新創；公司也與 Anthropic 合作，為 Claude 的 Managed Agents 提供瀏覽器存取能力。

## 這筆融資的信號

### 對 Agent 生態的意義

這是「agent 瀏覽器」這個子領域在一年內的第二輪定價——上一輪（種子+A輪合併 $22M）發生在 2025 年 10 月，這次 B 輪把估值推到 $600M，顯示投資人認為「讓 agent 可靠地使用現有網頁」本身就是一層值得單獨投資的基礎設施，而不只是 agent 框架裡的一個功能模組。Lightspeed 合夥人 Anoushka Vaswani 公開說法是「agentic commerce 市場還在早期」，資金將用於持續擴充瀏覽器技術，包含和 Visa、Stripe 的支付整合。

### 投資人在賭什麼

Lightspeed 近期同時投資多個 agent 基礎設施項目（包括本輪也參與 agent 安全新創 Mint Security 的同一天公告），邏輯是押注「agent 經濟」會需要一整層新的基礎設施——瀏覽器只是其中一層,類似的邏輯也出現在 Lightspeed 對 Mint Security 的投資判斷上。Kernel 跟同類型的 Browserbase（watchlist 已追蹤公司，估值曾達 $300M）直接競爭，但 Kernel 強調自己走開源路線、並以更快的冷啟動時間做差異化。

### 值得觀察的數字

- 估值 $600M，相較上一輪種子+A輪未揭露估值，一年內公開倍數無法精算，但累計融資從 $22M 跳到 $82M，顯示市場對這個賽道的風險偏好正在加速
- 公司自報「2 億次瀏覽器執行、4,000 家客戶」，但這是公司自己公布的數字，未經第三方驗證
- 對比 Browserbase 2025 年 6 月 $300M 估值，Kernel 在成立僅一年多的情況下用 $600M 估值追上甚至超過,顯示這個子領域的估值膨脹速度相當快

## Watchlist 狀態

Kernel 尚未在 watchlist 中。建議加入 section C4（瀏覽器／電腦操控 Agent），與 Browserbase、Skyvern、Multion、Steel 同組追蹤，追蹤重點：雲端瀏覽器基礎設施，$60M Series B，Lightspeed 領投，估值 $600M。

## 今日收穫

Kernel 跟 Browserbase 在同一個賽道上用不到兩年的時間把估值堆到同一個量級，這代表「agent 要怎麼連上現有網頁」不是一個會被大型雲端廠商順手解決的小問題,而是因為每個網站的反機器人機制都不一樣、agent 需要保持登入狀態的場景又高度碎片化，才讓專門公司有空間用基礎設施的定位切進來,而不是被歸類成普通的無頭瀏覽器服務商。

## 參考資料

- [AI browser startup Kernel raises $60M at $600M valuation - Dealroom News](https://dealroom.co/news/177484-ai-browser-startup-kernel-raises-60m-at-600m-valuation)
- [Kernel and Mint Security Raise $95 Million to Bolster AI Agent Infrastructure - The Front Page](https://frnt.com/story/95690/kernel-and-mint-security-raise-95-million-to-bolster-ai-agent-infrastructure)
- [Kernel is Scaling its Browser Infrastructure Platform for AI Agents - Menlo Times](https://www.menlotimes.com/post/kernel-is-scaling-its-browser-infrastructure-platform-for-ai-agents)

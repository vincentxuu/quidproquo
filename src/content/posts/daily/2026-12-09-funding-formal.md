---
title: "融資速報｜Formal Series A $35M"
date: 2026-12-09
category: daily
type: digest
tags: [ai-agent, funding, daily, formal, agent-security]
lang: zh-TW
description: "舊金山資安新創 Formal 完成 $35M Series A，a16z 領投，用網路層代理伺服器替 AI agent 執行最小權限，Cursor 每週約 60 萬個 session 走它"
tldr: "Formal 完成 $35M Series A，由 a16z 領投，估值未揭露，累計融資約 $40M。投資人賭的是 agent 的權限問題要在網路層、在每一筆請求上解決，而不是靠應用程式各自的權限設定。"
series:
  name: "AI Agent Funding"
  order: 178
---

> :globe: [English version](/posts/daily/2026-12-09-funding-formal-en)

## 融資資訊

| 項目 | 值 |
|---|---|
| 公司 | Formal（美國，舊金山） |
| 輪次 | Series A |
| 金額 | $35M |
| 領投 | Andreessen Horowitz（a16z，由合夥人 Zane Lackey 主導） |
| 跟投 | Thrive Capital, Y Combinator, Definition Capital |
| 估值 | 未揭露 |
| 累計融資 | 約 $40M（創辦人向 TechCrunch 的說法；2024 年出 stealth 時的種子輪為 $6.8M，由 Thrive Capital 領投） |
| 成立年份 | 2023（TechCrunch；YC 公司頁標示為 Summer 2020 梯次） |
| 員工數 | 23 人（創辦人向 TechCrunch 的說法） |

## 這家公司做什麼

Formal 是做「網路層最小權限」的資安公司：在人、AI agent 和他們要碰的系統之間放一台可程式化的代理伺服器（proxy），每一筆請求都先過它的政策檢查。

產品由三塊組成：Formal Endpoint 裝在員工電腦、雲端 VM 和 agent 沙箱上，當出站代理，看住往外連的流量；Formal Connector 架在客戶雲端的資料庫、內部 API 前面，當反向代理；Control Plane 集中管理政策。a16z 的投資文章說，它看得懂 Postgres、Snowflake、SSH、Kubernetes、HTTP、MCP 和 LLM 流量的協定內容，所以能做到「查詢可以跑，但把身分證字號遮掉」「回 100 筆不回 100 萬筆」「agent 可以開 PR 但不能 merge」這種細到單一動作的控制。憑證也由 proxy 代為帶入，agent 自己不持有密碼或 API key。

公司說每天處理數十億筆請求，客戶包括 Cursor、Notion、Decagon、Lovable、Granola、EliseAI、Asana、Rillet、Mercury。最具體的案例是 Cursor：雲端 coding agent 原本因為風險太高，碰不到內部系統；導入 Formal 後，agent 的存取範圍綁定發起任務的員工，Cursor 現在用它管理模型權重、訓練資料和基礎設施的存取，每週約 600,000 個 session。這些數字都是公司說法。

```diagram
title: Formal 把權限檢查放在網路上，不放在 agent 身上
desc: 人與 AI agent 的每一筆請求先經過 Formal proxy，依 Control Plane 下發的政策逐筆檢查，再送到資料庫、內部 API 或 MCP 與 LLM 服務。
caption: 依 Formal 新聞稿與 a16z 投資文章整理的簡化示意；proxy 實際分成出站的 Formal Endpoint 與反向代理的 Formal Connector。
---
<svg viewBox="0 0 700 316">
  <path class="dg-line" d="M180 180H216" marker-end="url(#arrow)"/>
  <path class="dg-line dg-line--dashed" d="M304 84V136" marker-end="url(#arrow)"/>
  <path class="dg-line" d="M388 160H412Q420 160 420 152V96Q420 88 428 88H444" marker-end="url(#arrow)"/>
  <path class="dg-line" d="M388 180H444" marker-end="url(#arrow)"/>
  <path class="dg-line" d="M388 200H412Q420 200 420 208V264Q420 272 428 272H444" marker-end="url(#arrow)"/>

  <rect class="dg-box" x="20" y="148" width="160" height="64" rx="6"/>
  <text class="dg-label" x="100" y="170" text-anchor="middle" dominant-baseline="central">人與 AI agent</text>
  <text class="dg-sub" x="100" y="192" text-anchor="middle" dominant-baseline="central">筆電、雲端、沙箱</text>

  <rect class="dg-box" x="220" y="28" width="168" height="56" rx="6"/>
  <text class="dg-label" x="304" y="48" text-anchor="middle" dominant-baseline="central">Control Plane</text>
  <text class="dg-sub" x="304" y="68" text-anchor="middle" dominant-baseline="central">集中管理政策</text>

  <rect class="dg-box dg-box--accent" x="220" y="140" width="168" height="80" rx="6"/>
  <text class="dg-label" x="304" y="170" text-anchor="middle" dominant-baseline="central">Formal proxy</text>
  <text class="dg-sub" x="304" y="192" text-anchor="middle" dominant-baseline="central">每筆請求套政策</text>

  <rect class="dg-box dg-box--store" x="448" y="60" width="232" height="56" rx="6"/>
  <text class="dg-label" x="564" y="80" text-anchor="middle" dominant-baseline="central">資料庫</text>
  <text class="dg-sub" x="564" y="100" text-anchor="middle" dominant-baseline="central">遮罩欄位、限制筆數</text>

  <rect class="dg-box" x="448" y="152" width="232" height="56" rx="6"/>
  <text class="dg-label" x="564" y="172" text-anchor="middle" dominant-baseline="central">內部 API 與基礎設施</text>
  <text class="dg-sub" x="564" y="192" text-anchor="middle" dominant-baseline="central">限制可做的動作</text>

  <rect class="dg-box" x="448" y="244" width="232" height="56" rx="6"/>
  <text class="dg-label" x="564" y="264" text-anchor="middle" dominant-baseline="central">MCP 與 LLM 服務</text>
  <text class="dg-sub" x="564" y="284" text-anchor="middle" dominant-baseline="central">限制可用的工具與技能</text>

  <text class="dg-edge" x="314" y="110" text-anchor="start" dominant-baseline="central">下發政策</text>
  <text class="dg-small" x="304" y="244" text-anchor="middle" dominant-baseline="central">憑證由 proxy 帶入</text>
  <text class="dg-small" x="304" y="264" text-anchor="middle" dominant-baseline="central">agent 不持有密碼</text>
</svg>
```

## 這筆融資的訊號

### 對 Agent 生態的意義

這輪資金會用來擴編工程與業務團隊、加速產品開發，並在紐約開第一個辦公室。比起金額，更值得注意的是它切入的位置：多數 agent 資安產品看的是「agent 說了什麼、想做什麼」，Formal 看的是「這筆請求實際碰到哪些資料」。agent 繼承了發起者的權限，又能在短時間內做上千個動作，原本「權限給寬一點沒關係」的習慣，現在變成實際風險。Formal 的回答是不改應用程式、不改 agent 框架，直接在網路上卡住每一筆請求。

agent 資安這條線最近很擠。TNW 列出的同類融資：Mint Security 上週 $35M（本站見 [融資速報｜Mint Security](/posts/daily/2026-12-02-funding-mint-security)）、Bay 11 月 $50M、Onyx Security 7 月 $113M Series B。

### 投資人在賭什麼

主導這輪的 a16z 合夥人 Zane Lackey 曾任 Etsy 資安長，也是 Signal Sciences 共同創辦人；Signal Sciences 在 2020 年以 $775M 賣給 Fastly。a16z 的投資文章把論點講得很直接：既有的特權存取工具只回答「誰能連線」，資料盤點工具只找出敏感資料在哪，都擋不住資料實際流動；agent 讓「最小權限」從大家口頭同意的原則，變成非做不可的事。

Thrive Capital 則是種子輪領投方、這輪續投。創辦人 Mokhtar Bacha 今年 26 歲，17 歲就進以太坊公司 ConsenSys 工作，後來進 YC；Lackey 對 TechCrunch 說，從加密貨幣一路走到網路資安核心的經歷很少見，而 Formal 還有更多不能公開的客戶。

### 值得觀察的數字

- 單輪規模：種子輪 $6.8M（2024/11）→ Series A $35M，約 5.1 倍；估值兩輪都沒揭露
- 23 人的團隊，客戶名單幾乎是 AI 原生公司的一線名單（Cursor、Notion、Lovable、Decagon），這類客戶對資安供應商挑剔，是比營收數字更難造假的訊號
- Cursor 單一客戶每週約 600,000 個 session、接了超過十種技術，代表 proxy 已經在 coding agent 的正式環境裡，不是試用
- 同類對照：Mint Security 種子加 A 輪共 $35M、Bay $50M、Onyx Series B $113M；Formal 的 $35M 落在這個區間的低端，但它是其中少數能點名大型 AI 原生客戶的

## Watchlist 狀態

Formal 尚未在 watchlist 中。建議加入 section B7（Agent 安全 / 治理 / 資安技術），追蹤重點：網路層最小權限、MCP 與 skill 的存取控制、Cursor 以外的 agent 客戶案例、下一輪是否揭露估值。

## 今日收穫

之前以為 agent 資安的主戰場在模型和 prompt 這一層，例如防 prompt injection、看 agent 的推理過程；Formal 拿到 a16z 的錢，靠的卻是一個 1975 年就有的老原則，加上一台看得懂協定的 proxy。agent 能做的事，最後還是由它碰得到什麼決定。

## 參考資料

- [Formal Raises $35 Million Series A Led by a16z to Secure AI Agents' Access to Enterprise Data | PR Newswire（公司新聞稿）](https://www.prnewswire.com/news-releases/formal-raises-35-million-series-a-led-by-a16z-to-secure-ai-agents-access-to-enterprise-data-302960681.html)
- [A crypto wunderkind raised $35M from a16z, Thrive to solve AI's fundamental cybersecurity problem | TechCrunch](https://techcrunch.com/2026/12/08/a-crypto-wunderkind-raised-35m-from-a16z-thrive-to-solve-ais-fundamental-cybersecurity-problem/)
- [Investing in Formal | Andreessen Horowitz](https://a16z.com/announcement/investing-in-formal/)
- [Formal raises $35M from a16z to limit what AI agents can access | TNW](https://thenextweb.com/news/formal-35m-series-a-a16z-ai-agent-access-controls)
- [Formal Comes Out of Stealth with $6.8M in Funding to Secure the Modern Data Stack | Formal Blog](https://www.formal.ai/blog/formal-out-of-stealth/)
- [Least privilege for a world of agents | Formal Blog](https://www.formal.ai/blog/least-privilege-for-a-world-of-agents/)

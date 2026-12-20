---
title: "AI 日報 — 2026-12-21"
date: 2026-12-21
category: daily
tags: [ai-agent, daily]
lang: zh-TW
description: "Meta 用 WhatsApp 的通路和廣告收入補貼自家 agent，南韓變成免費搶人戰、以色列變成反壟斷案；台灣團隊不要去打免費的通用 agent，要守住有自己資料與權限的垂直位置"
tldr: "Meta 在以色列封鎖第三方 agent Instinct 後被競爭機關逼退，在南韓以邀請送額度搶使用者，同時釋出 Apache 2.0 的 Glimmer 1.5；南韓大廠 agent 全面免費，Pickle 日活一個月內 5.6 倍；mcp-atlassian 在 SSE 加共用憑證後備下被認證繞過；WAICO 首次全會任命秘書長"
draft: false
type: digest
series:
  name: "AI 日報"
  order: 128
---

> :globe: [English version](/posts/daily/2026-12-21-ai-agent-daily-en)

## 一句話判斷

**Agent 的競爭正在從「誰的模型強」變成「誰的通路與補貼撐得久」：Meta 同時在以色列被競爭機關盯上、在南韓靠廣告收入燒錢送額度。台灣團隊不要去打免費的通用 agent，要守住自己有資料與權限的垂直場景。**

## 本期速覽

- **[Meta 與 Instinct](https://www.ynetnews.com/tech-and-digital/article/hkj8ydh11qx)**（ynetnews）：以色列競爭機關介入後，Meta 同意讓第三方 agent Instinct 回到 WhatsApp。你的 agent 若依附在別人的通訊平台上，平台規則改了就是單點風險。
- **[南韓免費 agent 戰](https://en.sedaily.com/business/2026/12/20/ai-agents-enter-chicken-game-as-big-tech-gives-service-away)**（Seoul Economic Daily）：Meta、Google、NAVER 與電信業者都免費送。要做消費端 agent 的團隊，定價假設要先扣掉「對手免費」這個情境。
- **[mcp-atlassian 認證繞過](/posts/daily/2026-12-21-security-mcp-atlassian-sse-auth-bypass)**（站內）：SSE 傳輸加全域憑證後備，連得到的人就能用營運者權限呼叫工具。有自架的人先查版本與設定，升到 0.24.10。
- **[Muse Glimmer 1.5](/posts/daily/2026-12-21-model-meta-muse-glimmer-1-5)**（站內）：Apache 2.0、30B dense 的本機 agent 模型，分數為 Meta 自報。要資料不出境的團隊值得拿自己的任務測。

## 深度分析：通路是 agent 的互補資產，補貼和反壟斷都從這裡長出來

我認為今天三則區域新聞其實在講同一件事：對 agent 來說，真正稀缺的互補資產是通路，不是模型。（框架：互補資產）

以色列的案子最清楚。依 ynetnews 引述 Globes，Meta 先封鎖了 Instinct，隔幾天在以色列推出自家的 Muse；競爭法庭上週三發出暫時禁制令，但禁制令沒有明文要求解除既有限制，Instinct 因此仍被擋，直到 Meta 通知競爭機關願意恢復。報導同時提到歐盟與英國也有針對 Meta 限制第三方 AI 服務的監管行動。機關擔心的，是 Meta 拿 WhatsApp 的主導地位去壓低 AI 市場的競爭者。

南韓則是同一個通路邏輯的另一面：不封鎖，改用補貼。Seoul Economic Daily 報導，Muse 12 月 10 日在南韓上線，邀請朋友的使用者拿到基本每週免費額度 10 倍的 token；Google 免費提供 Gemini agent；SKT、Kakao、KT 12 月 15 日透過政府「AI for All」計畫免費推出服務。Pickle 的日活從一個月前約 30 萬到 12 月 17 日約 168 萬（WiseApp 數據）。成本是真的：該報引 Vals AI 估計，Muse 重度免費使用者的月成本可能超過 $50，並引 WSJ 說 Meta 用核心廣告收入貼補。

兩個事件合起來，證明誰握有通路，誰就能選擇「擋對手」或「補貼自己」，而小團隊兩種都做不到。這也解釋了為什麼 Meta 同時釋出 Apache 2.0 的 Glimmer 1.5：模型開放不傷它，因為它的護城河在通路。

對台灣團隊的意義：免費通用 agent 的價格戰，沒有廣告收入或平台通路的人打不起。要賣的應該是對方拿不到的東西，例如企業內部資料、權限整合與稽核。另外把 agent 掛在單一通訊或平台之上時，先問清楚對方有沒有可能自己做同類產品、規則改了你怎麼退場；這是我的推論，今天的來源沒有直接談台灣平台。

## 今日動態

### 模型與基礎設施

- **[Muse Glimmer 1.5](/posts/daily/2026-12-21-model-meta-muse-glimmer-1-5)**（站內模型卡）：29.6B dense、1M+ context、Apache 2.0；DeepSWE v1.1 為 74.1，Meta 自報，無獨立複現。

### 技術進展

- **[AI Agent Arxiv Digest](/posts/daily/2026-12-21-ai-agent-arxiv-digest)**（站內）：兩篇預印本都在問 Agent 的分數怎麼來：論文指出，Cirrus-Search 讓搜尋結果決定下一輪出什麼題，把 35B 模型推到 BrowseComp 85.6%（作者自測、比較數字多取自他人報告）；FEAL 用實驗室量測資料測 Agent 能否看出數據壞了，最強模型只在 90 組任務中全數答對 15 組。完整可信度與限制看 Digest。
  - **為什麼重要**：要讓 agent 操作設備或做決策的團隊，「該停就停」要當成上線前的獨立檢查項。

### 工具與生態

- **[GitHub Digest](/posts/daily/2026-12-21-ai-agent-github-digest)**（站內）：AG-UI 發布 1.0 並凍結規格，Pydantic AI v2.83.0 把護欄與權限決策寫進追蹤；OpenHack 從 MIT 改為 AGPL-3.0-only。
- **[box-adb](/posts/daily/2026-12-21-tool-box-adb)**（站內）：Rust 寫的 ADB 客戶端，附 30 個 MCP 工具讓 agent 操作 Android 手機；專案才一天，效能數字是作者自測。

### 資安事件

- **[mcp-atlassian CVE-2026-152979](/posts/daily/2026-12-21-security-mcp-atlassian-sse-auth-bypass)**（站內）：CVSS 10 但有條件（SSE 傳輸加 `ALLOW_GLOBAL_CRED_FALLBACK=true`），同批共 17 個 CVE；升到 0.24.10 並輪換 token。

### 法規與治理

- **[WAICO 首次理事會全會](https://global.chinadaily.com.cn/a/202612/20/WS6b27c3dce4b03ebf851a3664.html)**（China Daily 社論）：中國主導、總部在上海的世界人工智慧合作組織 12 月 19 日通過內部規章並任命首任秘書長；王毅提出四項主張。社論未提資金額度與出資條件，實質影響還要看成員與經費。

### 區域動態

- **[以色列：Meta 讓 Instinct 回到 WhatsApp](https://www.ynetnews.com/tech-and-digital/article/hkj8ydh11qx)**（ynetnews／Globes）：雙方預計向競爭法庭提交聯合通知並延長禁制令一年，Meta 仍不同意機關對禁制令的解讀；Instinct 預計數日內恢復。
- **[南韓：大廠 agent 免費搶使用者](https://en.sedaily.com/business/2026/12/20/ai-agents-enter-chicken-game-as-big-tech-gives-service-away)**（Seoul Economic Daily）：該報引 OpenRouter 資料，付費 token 平均單價 1 至 11 月下降 84%、總支出卻成長 8.4 倍；並引 Gartner 對近 1,000 個案例的分析，agentic AI 部署中投報率足夠的不到 10%。
  - **為什麼重要**：單價下降不等於成本下降，agent 一次請求用的 token 多出 24 倍以上（OpenRouter，10 月數據），免費方案很吃資本。

東南亞、印度、歐洲、非洲、拉丁美洲、大洋洲已檢索，未找到 48 小時內有一手來源且與 AI 直接相關的事件，因此省略。

## 關鍵數字

| 項目 | 數字 | 來源 |
|------|------|------|
| Pickle 南韓日活（12 月 17 日） | 1,685,680（一個月前 301,545） | [Seoul Economic Daily](https://en.sedaily.com/business/2026/12/20/ai-agents-enter-chicken-game-as-big-tech-gives-service-away) |
| agent 單次請求平均 token（10 月） | 86,200（人直接請求為 3,500） | 同上（引 OpenRouter） |
| 付費 token 平均單價變化（1–11 月） | −84%，總支出 8.4 倍 | 同上（引 OpenRouter） |
| mcp-atlassian CVE-2026-152979 | CVSS 10（有條件），同批 17 個 CVE | [專案公告](https://github.com/sooperset/mcp-atlassian/security/advisories/GHSA-5j8j-256g-vvp5) |
| Glimmer 1.5 DeepSWE v1.1 | 74.1（Meta 自報） | [Meta Research](https://research.meta.ai/blog/muse-glimmer-1-5) |

## 今日 Digest 一覽

- [AI Agent Arxiv Digest — 2026-12-21](/posts/daily/2026-12-21-ai-agent-arxiv-digest)
- [AI Agent GitHub Digest — 2026-12-21](/posts/daily/2026-12-21-ai-agent-github-digest)
- [模型卡｜Muse Glimmer 1.5](/posts/daily/2026-12-21-model-meta-muse-glimmer-1-5)
- [資安警報｜mcp-atlassian CVE-2026-152979](/posts/daily/2026-12-21-security-mcp-atlassian-sse-auth-bypass)
- [工具推薦｜box-adb](/posts/daily/2026-12-21-tool-box-adb)
- [AI Engineer 面試日練 — 2026-12-21：ML Fundamentals](/posts/daily/2026-12-21-ai-interview-daily)
- [Product Builder 面試日練 — 2026-12-21：Product Sense](/posts/daily/2026-12-21-product-builder-interview-daily)

## 明日關注

- 以色列競爭法庭是否收到聯合通知、Instinct 是否真的在 WhatsApp 恢復運作。
- 南韓免費期能撐多久：Meta 何時從送額度轉向交易佣金，Pickle 這類新創的日活會不會回落。
- mcp-atlassian 之外，其他 MCP server 是否也被查出路徑比對與認證中介層對不上的同類問題。

## 今日收穫

我原本把「開放權重」和「免費 agent」看成兩條互不相干的策略，今天才發現它們可以出自同一家公司的同一個盤算：模型開放，因為真正的收費點是之後的交易佣金與通路。看 agent 產品時，先問誰在付運算成本、打算從哪裡回收，比比較分數更能預測它能免費多久。

## 參考資料

- [Meta backs down, allows rival AI agent back on WhatsApp in Israel — ynetnews](https://www.ynetnews.com/tech-and-digital/article/hkj8ydh11qx)
- [AI Agents Enter 'Chicken Game' as Big Tech Gives Service Away Free — Seoul Economic Daily](https://en.sedaily.com/business/2026/12/20/ai-agents-enter-chicken-game-as-big-tech-gives-service-away)
- [AI should serve interests of all humanity: China Daily editorial](https://global.chinadaily.com.cn/a/202612/20/WS6b27c3dce4b03ebf851a3664.html)
- [Meta Research：Muse Glimmer 1.5](https://research.meta.ai/blog/muse-glimmer-1-5)
- [mcp-atlassian 專案公告 GHSA-5j8j-256g-vvp5](https://github.com/sooperset/mcp-atlassian/security/advisories/GHSA-5j8j-256g-vvp5)
- [GitHub：ag-ui-protocol/ag-ui](https://github.com/ag-ui-protocol/ag-ui)
- [GitHub：bizbox-asia/box-adb](https://github.com/bizbox-asia/box-adb)
- [AI Agent Arxiv Digest — 2026-12-21（站內）](/posts/daily/2026-12-21-ai-agent-arxiv-digest)
- [AI Agent GitHub Digest — 2026-12-21（站內）](/posts/daily/2026-12-21-ai-agent-github-digest)

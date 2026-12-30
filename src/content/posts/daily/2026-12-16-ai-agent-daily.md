---
title: "AI 日報 — 2026-12-16"
date: 2026-12-16
category: daily
tags: [ai-agent, daily]
type: digest
lang: zh-TW
description: "模型選擇正在被收進廠商的產品裡（路由、共用額度、整合介面），中立的調度層則有人用 $180M 押注相反方向：台灣團隊該把「換模型的能力」留在自己手上"
tldr: "OpenAI 推出 Skydive 讓 ChatGPT 看著畫面操作 Mac，Claude Enterprise 的 Auto 模型路由與 ChatGPT 共用額度把模型選擇收進產品；All Purpose 以 $180M 押注中立調度層，Irregular 與 ClickHouse 也各自募得大額資金；AWS HealthOmics MCP server 漏洞與疑似 AI 代理攻擊 Citrix 顯示 agent 的攻擊面在工具鏈；南非、墨西哥、日本 Sakana 也有動作"
draft: false
series:
  name: "AI 日報"
  order: 123
---

> :globe: [English version](/posts/daily/2026-12-16-ai-agent-daily-en)

## 一句話判斷

**廠商正在把「選哪個模型」收進自己的產品（路由、共用額度、整合介面），讓換掉它的成本變高；台灣團隊該做的是把模型切換與權限控管留在自己的閘道層，而不是交給單一平台的預設。**

## 本期速覽

- **[OpenAI Skydive](https://openai.com/index/meet-skydive/)**（OpenAI）：ChatGPT macOS 桌面 app 可即時看畫面並操作電腦，語音或文字都能下指令；先開放給 EEA、英國、瑞士以外的 Pro 使用者與全球 Business Premium。OpenAI 稱速度比既有 computer use 快 10 倍以上（廠商自述）。台灣 Pro 使用者在開放範圍內，先在沒有登入敏感帳號的環境試。
- **[Claude Enterprise Auto 模型路由](https://claude.com/resources/articles/auto-model-router)**（Claude.com）：管理員啟用後，Claude 依每段新對話的第一則訊息在 Haiku 5.5、Sonnet 5.5、Opus 5.5 間挑模型；零資料保留、HIPAA-ready 或自管金鑰的組織不適用。有合規限制的台灣企業要先查自己是否在排除範圍。
- **[AWS HealthOmics MCP server 漏洞](/posts/daily/2026-12-16-security-aws-healthomics-mcp-lint-code-execution)**（站內資安警報）：多放一個 `WDL.py`，agent 代為檢查工作流程時就會執行它。用到這個 MCP server 的團隊升級到 0.1.10。
- **Irregular、All Purpose、ClickHouse 三筆融資**（站內融資速報）：測試、調度、資料層同一天都有大額資金進場。

## 深度分析：模型選擇被收進產品，轉換成本跟著上升

我認為今天最值得串起來看的是「誰握有選模型的決定權」，用轉換成本來看最清楚。

Anthropic 的 Auto 路由讓 Claude 替每段對話挑模型與推理強度，選定後整段維持同一模型以保住 prompt cache。OpenAI 則把 ChatGPT 的 Work 併入一般對話，並讓 Plus、Pro、Business 的 ChatGPT 與 Codex 共用同一份 token 額度。兩家做的事不同，方向一致：使用者不再自己決定「這題用哪個模型、花哪一份額度」，而是由平台代決定。這對使用者是省事，對採購方則是少了一個可比較的單位：當用量、模型與工具綁在同一份額度裡，要拆開評估換一家的成本就變難。

另一邊，All Purpose 成立約四個月、尚無營收，就以 $180M 押注「替每個任務挑模型、工具與人工介入程度」的中立配置層，主張客戶不該綁死單一供應商；日本 Sakana AI 的 Fugu Max v2 也是把開源與閉源模型束在一起、依任務分派的調度模型。這兩者賭的正是平台代選之外還要有一層獨立的調度，換模型的成本才會留在客戶手上。不過兩家目前都沒有第三方數據證明調度層的實際收益，All Purpose 的估值也只來自 WSJ 引述的知情人士。

再加上 Skydive 這類整合介面：它綁在 ChatGPT macOS app 與 Pro、Business Premium 方案上，使用習慣與方案一起鎖進去，同樣是在抬高轉換成本，只是發生在介面層而不是模型層。

對台灣 builder 的意義：如果你的產品或內部流程建在某家的 Enterprise 方案上，現在就該把三件事留在自己手上：模型切換的介面（例如自己的 LLM gateway）、用量與成本的獨立紀錄、以及排除條件的清單（像 Auto 路由不支援零資料保留）。平台代選很方便，但只有在你隨時能換掉它時才是便利，否則就是鎖定。

## 今日動態

### 廠商動態

- **[ChatGPT 合併 Chat 與 Work](https://help.openai.com/en/articles/20001733-bringing-chat-and-work-together-in-chatgpt)**（OpenAI Help Center）：Work（agent 模式）併入一般對話；Plus、Pro、Business 的 ChatGPT 與 Codex 共用同一份 token 額度，Instant 文字對話仍不限量。據 The Decoder，同時恢復自動調整推理強度。日期取自媒體報導，說明頁本身無日期。
  - **為什麼重要**：用量額度共用後，團隊要重新估 Codex 與一般對話互相擠壓的情形。
- **[Nvidia 暫停四款對中國晶片出貨](https://the-decoder.com/nvidia-halts-shipments-of-four-us-compliant-ai-chips-to-china)**（The Decoder 引述路透）：兩名知情人士說 L20、RTX Pro 5000、RTX Pro 6000D 等四款符合美國出口規範的晶片暫停出貨，並取消 RTX Pro 5500 的 12 月出貨；字節、阿里、騰訊合計下單超過 300 萬張、逾 $35B。原因與期間未說明，Nvidia 未公開證實。
  - **為什麼重要**：台灣的伺服器與代工鏈與這批訂單相連，但本站未找到官方說法，先當成待確認的訊號。

### 模型與基礎設施

- **[OpenAI 低資源程式語言評測](https://openai.com/index/low-resource-programming-languages)**（OpenAI）：MultiLangBench 上 GPT-6 Astra 平均通過率 87.4%、GPT-5.6 Sol 為 26.8%；COBOL 遷移評測 GPT-6.1 Sol 低推理力度達 86.6%。皆為 OpenAI 自報，未見第三方複現。

### 技術進展

- **[AI Agent Arxiv Digest](/posts/daily/2026-12-16-ai-agent-arxiv-digest)**（站內）：今天兩篇論文都在檢查 Agent 外圍「看起來守住了」的機制：論文指出，自動後訓練的檢查點能通過發布閘門，卻在沒測過的攻擊上多出 5.4 個百分點違規；另一篇讓 Agent 改 context 時仍保持約 98% 的前綴快取命中。兩篇皆為作者自測的預印本，尚待外部複現。
- **[AI Agent GitHub Digest](/posts/daily/2026-12-16-ai-agent-github-digest)**（站內）：Freefall、localdive 與 DroidPod 都讓 agent 直接操作畫面或裝置，與 Skydive 同一天出現；Claude Code v2.1.347 新增拒絕刪除家目錄的檢查。

### 資安事件

- **[AWS HealthOmics MCP server CVE-2026-142134](/posts/daily/2026-12-16-security-aws-healthomics-mcp-lint-code-execution)**（站內資安警報）：不受控的搜尋路徑讓同名 Python 檔被當成檢查器執行，升級到 0.1.10 或設 `PYTHONSAFEPATH=1`。
- **[疑似 AI 代理利用 Citrix NetScaler SVM 漏洞](https://thehackernews.com/2026/12/suspected-ai-agent-exploits-critical.html)**（The Hacker News）：Defused Cyber 指 CVE-2026-141110（CVSS 9.4，認證繞過）遭利用，攻擊者用 3 個輪替 IP 跑公開 PoC，之後約六小時做偵察與竊取設定。「AI 代理」是 Defused 的推測，尚無獨立驗證；Citrix 已在上週修補。
  - **為什麼重要**：不論是不是 AI，已有修補的漏洞仍是主要入口，先確認 NetScaler SVM 已更新。

### 法規與治理

- **[OpenAI 赴華府推強制安全標準](https://www.cnbc.com/2026/12/15/open-ai-altman-brockman-ai-regulation.html)**（CNBC）：Altman 與 Brockman 向國會與政府提出強制安全標準，並探討成立聯邦 AI 專責機關；參議員 Warner 表示不認為會成真。OpenAI 說無論聯邦是否行動都會與各州合作。
- **[印度 MeitY 傾向沿用既有法律](https://timesofindia.indiatimes.com/technology/aiq/india-weighs-existing-laws-to-regulate-ai-may-avoid-standalone-legislation/articleshow/136729625.cms)**（Times of India）：據 Economic Times 取得的草案，不另立 AI 專法、不要求訓練資料在地化或模型業者發照，考慮要求境外業者指定印度代表；諮詢文件預計 12 月 24 日公布，目前仍是草案。

### 區域動態

- **日本：Sakana AI 推出 Sakana Code**：12 月 15 日公開程式開發 agent 與 Fugu Max v2；核心與 CLI 以 Apache 2.0 釋出，目前提供 macOS 桌面 app 與 macOS／Linux CLI，Fugu Max v2 API 為每百萬 token 輸入 $1.0、輸出 $4.5。基準分數為廠商自述。（[Impress AI Watch](https://ai.watch.impress.co.jp/docs/news/2164954.html)）
- **南非：修訂版國家 AI 政策預計 2027 年 3 月送內閣**：通訊部長 Malatsi 說實施成本、資金與機構分工會在送內閣的草案中處理；那只是核准公開徵詢，不是最終通過。原草案 6 月因含 AI 生成的虛構參考文獻被撤回。（[TechCabal](https://techcabal.com/2026/12/15/sa-ai-policy-march-2027-cabinet-deadline/)）
- **墨西哥：參議院提出《AI 總法》草案**：Zapata Bello 提出規範高風險 AI 系統、強化政府使用透明度的法案，行政部門另宣布 2027 年辦諮詢論壇；目前僅是提案。（[Capital México](https://www.capitalmexico.com.mx/politica/iniciativa-de-ley-sobre-inteligencia-artificial-plantea-reglas-transparencia-y-certeza-juridica-en-mexico/)）
- **新加坡：Sea 在工程團隊推廣 Codex**：OpenAI 內部數據稱 87% 的使用者為週活躍，Sea 共同創辦人說 agent 已進入 CI/CD 流程；屬 OpenAI 自家發布的客戶訪談，數字為廠商自述。（[OpenAI](https://openai.com/index/sea-david-chen)）

本次也檢索了台灣、中國／香港、歐洲、中東與大洋洲：歐洲只有 AI Act 12 月 2 日的透明度義務生效後的法律事務所整理，沒有當日新事件，故未收錄；其他區域沒有找到來源可讀且與 AI 直接相關的合格事件。

### 商業案例 / 融資

- **[Irregular Series B $200M](/posts/daily/2026-12-16-funding-irregular)**（站內融資速報）：Greenoaks 領投，估值 $15 億；替前沿實驗室做模型測試的公司，今年夏天因測試環境設定錯誤被牽扯進 agent 越界事件。
- **[All Purpose $180M](/posts/daily/2026-12-16-funding-all-purpose)**（站內融資速報）：NEA 領投，成立約四個月、尚無營收；WSJ 報導估值略高於 $10 億，公司未公布。
- **[ClickHouse Series E $500M](/posts/daily/2026-12-16-funding-clickhouse)**（站內融資速報）：估值 $250 億，公司主張 agent 讓單一任務觸發數百次查詢。

## 關鍵數字

| 項目 | 數字 | 來源 |
|------|------|------|
| Skydive 相對既有 computer use 的速度 | 10 倍以上（OpenAI 自述） | [OpenAI](https://openai.com/index/meet-skydive/) |
| Irregular 估值 / B 輪 | $15 億 / $200M | [站內融資速報](/posts/daily/2026-12-16-funding-irregular) |
| ClickHouse 估值 / E 輪 | $250 億 / $500M | [站內融資速報](/posts/daily/2026-12-16-funding-clickhouse) |
| Nvidia 對中國訂單（字節、阿里、騰訊） | 300 萬張以上、逾 $35B（知情人士） | [The Decoder](https://the-decoder.com/nvidia-halts-shipments-of-four-us-compliant-ai-chips-to-china) |
| Fugu Max v2 API 價格 | 輸入 $1.0、輸出 $4.5 / 百萬 token | [Impress AI Watch](https://ai.watch.impress.co.jp/docs/news/2164954.html) |

## 今日 Digest 一覽

- [AI Agent Arxiv Digest — 2026-12-16](/posts/daily/2026-12-16-ai-agent-arxiv-digest)
- [AI Agent GitHub Digest — 2026-12-16](/posts/daily/2026-12-16-ai-agent-github-digest)
- [資安警報｜AWS HealthOmics MCP server CVE-2026-142134](/posts/daily/2026-12-16-security-aws-healthomics-mcp-lint-code-execution)
- [融資速報｜Irregular Series B $200M](/posts/daily/2026-12-16-funding-irregular)
- [融資速報｜All Purpose $180M](/posts/daily/2026-12-16-funding-all-purpose)
- [融資速報｜ClickHouse Series E $500M](/posts/daily/2026-12-16-funding-clickhouse)
- [AI Engineer 面試日練 — 2026-12-16：ML System Design](/posts/daily/2026-12-16-ai-interview-daily)
- [Product Builder 面試日練 — 2026-12-16：Strategy & Execution](/posts/daily/2026-12-16-product-builder-interview-daily)

## 明日關注

- Skydive 在台灣 Pro 使用者實測後，權限範圍與螢幕資料處理方式是否有更清楚的說明。
- Claude Auto 路由的排除條件是否擴大，以及 OpenAI 共用額度對 Codex 重度使用者的實際影響。
- 印度 12 月 24 日諮詢文件是否維持「不另立專法」的方向。

## 今日收穫

之前我以為模型選擇是使用者與開發者的自由，今天寫完才發現它正被當成產品功能銷售：越方便的預設，越需要先問「我要換的時候拿得走什麼」。對台灣團隊，這個問題要在簽約前問，而不是上線之後。

## 參考資料

- [Meet Skydive（OpenAI）](https://openai.com/index/meet-skydive/)
- [Introducing a model router for Claude Enterprise（Claude.com）](https://claude.com/resources/articles/auto-model-router)
- [Bringing Chat and Work together in ChatGPT（OpenAI Help Center）](https://help.openai.com/en/articles/20001733-bringing-chat-and-work-together-in-chatgpt)
- [Advancing coding in low-resource programming languages（OpenAI）](https://openai.com/index/low-resource-programming-languages)
- [Nvidia halts shipments of four US-compliant AI chips to China（The Decoder）](https://the-decoder.com/nvidia-halts-shipments-of-four-us-compliant-ai-chips-to-china)
- [Suspected AI Agent Exploits Critical Citrix NetScaler SVM Flaw（The Hacker News）](https://thehackernews.com/2026/12/suspected-ai-agent-exploits-critical.html)
- [OpenAI's Altman, Brockman try to shape DC's AI regulation push（CNBC）](https://www.cnbc.com/2026/12/15/open-ai-altman-brockman-ai-regulation.html)
- [India weighs existing laws to regulate AI（Times of India）](https://timesofindia.indiatimes.com/technology/aiq/india-weighs-existing-laws-to-regulate-ai-may-avoid-standalone-legislation/articleshow/136729625.cms)
- [Sakana Code 公開（Impress AI Watch）](https://ai.watch.impress.co.jp/docs/news/2164954.html)
- [South Africa's AI policy ambitions face a funding question（TechCabal）](https://techcabal.com/2026/12/15/sa-ai-policy-march-2027-cabinet-deadline/)
- [Iniciativa de ley sobre Inteligencia Artificial（Capital México）](https://www.capitalmexico.com.mx/politica/iniciativa-de-ley-sobre-inteligencia-artificial-plantea-reglas-transparencia-y-certeza-juridica-en-mexico/)
- [Sea's View on the Future of Agentic Software Development with Codex（OpenAI）](https://openai.com/index/sea-david-chen)
- [AI Agent Arxiv Digest — 2026-12-16](/posts/daily/2026-12-16-ai-agent-arxiv-digest)
- [AI Agent GitHub Digest — 2026-12-16](/posts/daily/2026-12-16-ai-agent-github-digest)

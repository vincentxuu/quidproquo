---
title: "AI Agent GitHub Digest — 2027-01-01"
date: 2027-01-01
type: digest
category: daily
tags: [ai-agent, github, open-source, daily, security, orchestration, web-scraping]
lang: zh-TW
description: "新年第一天的 trending：agent 開始被派去做滲透測試和長時間任務，也有人把 agent 的任務佇列當成獨立的基礎設施來做；框架 releases 今天沒有新的重大更新"
tldr: "Shannon 是只回報已驗證漏洞的 AI 滲透測試工具；DeerFlow 2.0 把子 agent、記憶和沙箱包成能跑數小時的 harness；Hatchet 用 Postgres 做 agent 的持久化任務佇列；Firecrawl 把網頁資料和資料供應商目錄接給 agent。框架 releases 今天無新的重大更新。"
series:
  name: "AI Agent GitHub Digest"
  order: 139
---

> :globe: [English version](/posts/daily/2027-01-01-ai-agent-github-digest-en)

## 今日亮點

今天 trending 的專案在回答同一個問題：agent 要跑得久、跑得安全，底下得有什麼。Shannon 讓 agent 去打自己的 web app，DeerFlow 和 Hatchet 分別從 harness 和任務佇列兩端處理「跑好幾個小時」。

## Trending Repos

### KeygraphHQ/shannon ★ 55.9k (+178)

[GitHub](https://github.com/KeygraphHQ/shannon)　·　TypeScript（依專案檔推測）　·　AGPL-3.0

- **是什麼**：AI 滲透測試工具，先讀原始碼找出可能的攻擊路徑，再用瀏覽器和命令列工具對執行中的 app 實際利用。
- **為什麼值得看**：它的原則是「沒有成功利用就不報告」，只輸出已驗證的問題，等於把誤報先擋掉；報告可輸出 PDF、Markdown、JSON 和 SARIF 2.1.0，能接進 CI。README 也寫得很直接：只測自己擁有或有書面授權的 app，不要打正式環境，利用過程可能建立使用者、改變狀態，結果仍需人工複核。
- **Tech stack**：Docker 臨時 worker 容器、Node.js 22+、pnpm/Turbo；自備 Anthropic、OpenAI、AWS Bedrock 等金鑰（xAI 目前不支援）
- **上手難度**：中——`npx @keygraph/shannon@latest setup` 就能設定，但完整跑一次約 1 到 1.5 小時，還要付 LLM 費用；也不要拿它掃不信任的程式碼庫（有 prompt injection 風險）。

---

### bytedance/deer-flow ★ 88.2k (+403)

[GitHub](https://github.com/bytedance/deer-flow)　·　Python　·　MIT

- **是什麼**：ByteDance 的開源「super agent harness」，由主 agent 規劃並派工給子 agent，搭配記憶、沙箱和 skills，處理從幾分鐘到幾小時的研究、寫程式、內容製作。
- **為什麼值得看**：2.0 是從頭重寫，和 1.x 的 Deep Research 框架沒有共用程式碼（舊版留在 `1.x` 分支）。重點從「做研究」轉成「給 agent 一個能做完工作的執行環境」：沙箱提供隔離 shell 和檔案工具，長期記憶可選 OpenViking 後端，子 agent 可限制可用工具。
- **Tech stack**：Python 3.12+、Node.js 22+ 與 pnpm、LangGraph / LangChain、Docker、nginx
- **上手難度**：中——`make setup` 後用 Docker 或本機啟動，網頁介面在 localhost:2026。要留意：工具核准預設關閉，Gateway 管理者帳號等於主機上的程式碼執行權限，對外開放前要先讀安全說明。

---

### hatchet-dev/hatchet ★ 8.7k (+22)

[GitHub](https://github.com/hatchet-dev/hatchet)　·　Go　·　MIT

- **是什麼**：背景任務與持久化 workflow 的編排引擎，README 明列 AI agent 是使用情境之一。
- **為什麼值得看**：今天的星數增量最小，但它補的是別人沒顧到的一層：agent 跑幾小時，中途程序掛掉、要等外部事件、要限流時怎麼辦。Hatchet 用 Postgres 當持久層，提供重試、durable sleep、事件等待、cron、優先權排程和多租戶。README 沒有講 agent 專屬功能，這部分是通用任務佇列。
- **Tech stack**：Go 服務、Postgres、OpenTelemetry 與 Prometheus；SDK 支援 Python、TypeScript、Go、Ruby
- **上手難度**：中低——安裝 CLI 後 `hatchet server start`，本機需要 Docker；導入的成本在於把既有 agent 邏輯改寫成 task。

---

### firecrawl/firecrawl ★ 227.2k (+1,192)

[GitHub](https://github.com/firecrawl/firecrawl)　·　TypeScript 為主（頁面未標示）　·　AGPL-3.0（SDK 與部分 UI 元件為 MIT）

- **是什麼**：給 agent 用的網頁資料工具組，提供 Search、Scrape、Crawl、Map、Batch Scrape、Interact 和 Agent，另有 CLI 與 MCP server。
- **為什麼值得看**：README 現在把自己定位成連到網頁與 Alexandria（資料供應商目錄）的「knowledge infrastructure」，不只是爬蟲。新的 Firecrawl Local 是單一執行檔，在本機 scrape、crawl、map，不需資料庫或佇列；但 Search 和 Alexandria 仍走雲端，自架版也沒有 Alexandria。
- **Tech stack**：自架版用 Docker Compose 跑 Redis、PostgreSQL 與瀏覽器服務；Local 版用 Rust/Cargo 安裝
- **上手難度**：低到中——雲端用 API key 或 MCP 即可，自架要自己維運多個元件。

## Notable Releases

今日無重要框架更新。

（確認過的範圍：LangGraph 最新是 12 月 29 日的 `langgraph-checkpoint-postgres 3.3.1`，屬小幅更新；MCP 規格最新穩定版為 2026-07-28，不在窗內。其他框架因 `gh` 只能存取本專案的限制，加上 Firecrawl、Exa 搜尋額度與金鑰失效，這次沒有查到，不代表沒有更新。）

## 今日收穫

之前以為「agent 跑很久」主要是模型的問題，今天三個專案都把它當工程問題：Shannon 用「沒利用成功就不報」控制誤報，DeerFlow 用沙箱和子 agent 切開風險，Hatchet 把中斷重跑交給 Postgres。順帶一提，這三個專案的 README 都在最前面講安全邊界，agent 能做的事越多，這段越不能跳過。

## 參考資料

- [GitHub Trending（今日）](https://github.com/trending?since=daily)——今日新增星數與總星數
- [KeygraphHQ/shannon](https://github.com/KeygraphHQ/shannon)——授權、使用限制、輸出格式與執行方式
- [bytedance/deer-flow](https://github.com/bytedance/deer-flow)——2.0 重寫、沙箱、記憶與安全說明
- [hatchet-dev/hatchet](https://github.com/hatchet-dev/hatchet)——Postgres 持久層與 task 功能
- [firecrawl/firecrawl](https://github.com/firecrawl/firecrawl)——功能、授權、Firecrawl Local 與自架說明
- [LangGraph releases](https://github.com/langchain-ai/langgraph/releases)——checkpoint-postgres 3.3.1
- [MCP releases](https://github.com/modelcontextprotocol/modelcontextprotocol/releases)——2026-07-28 規格版本

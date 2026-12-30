---
title: "AI Agent GitHub Digest — 2026-12-12"
date: 2026-12-12
type: digest
category: daily
tags: [ai-agent, github, open-source, daily, context-engineering, agent-security]
lang: zh-TW
description: "今天榜上的 agent 專案都在處理成本與風險：context-mode 把工具輸出擋在 context 外、Cloudflare 把自家資安稽核流程做成 skill、Weave Router 依 prompt 挑模型"
tldr: "今天 GitHub Trending 的主題是 agent 的成本與風險控管：context-mode 宣稱讓工具輸出佔用的 context 少 99%，Cloudflare 開源多階段資安稽核 skill，Weave Router 則依每個請求挑模型來省錢。框架方面沒有需要立即處理的 breaking change。"
series:
  name: "AI Agent GitHub Digest"
  order: 119
---

> :globe: [English version](/posts/daily/2026-12-12-ai-agent-github-digest-en)

## 今日亮點

今天榜上的 agent 專案有個共同點：都在處理「agent 跑起來之後的帳單與風險」。context-mode 管 context 被工具輸出灌爆、Weave Router 管模型費用、Cloudflare 的 security-audit-skill 管 agent 寫出來的程式有沒有洞。三個都是 plugin、skill 或 proxy 的形式，不用換掉現有的 coding agent 就能接。

## Trending Repos

### mksglu/context-mode ★ 36,712

[GitHub](https://github.com/mksglu/context-mode)　·　JavaScript　·　Elastic License 2.0（source-available，非 OSI 開源）

- **是什麼**：一個本機 plugin，把 coding agent 讀檔、跑指令、抓網頁的輸出放進沙箱和 SQLite 索引，只把 agent 問到的那一段送回 context。
- **為什麼值得看**：多數 context 管理方案是壓縮或摘要，它的做法是「輸出根本不進 context」，agent 需要時再用全文搜尋取回，或寫一小段腳本只印結果。README 宣稱 36 筆 10 KB 以上輸出的中位數縮減 99.4%、一場完整除錯從約 281 KB 縮到約 3 KB，這是作者自己的 benchmark，尚未見獨立重現。授權是 ELv2，不能當成一般 MIT 套件放進商業託管服務；另有獨立收費的 Gateway 服務，plugin 本身免費。
- **Tech stack**：SQLite FTS5、MCP（9 個 tool）、各 agent 的 hook
- **上手難度**：低——透過 npm 安裝，支援 Claude Code、Codex、OpenCode、Gemini CLI 等 11 種 agent。

---

### cloudflare/security-audit-skill ★ 85,116

[GitHub](https://github.com/cloudflare/security-audit-skill)　·　JavaScript　·　MIT

- **是什麼**：一個讓 coding agent 當資安稽核員的 skill：稽核整個 repo、在 CI 針對每次變更對照稽核結果複查，也有六階段、各自隔離的 agent 流程可以在沙箱重現漏洞。
- **為什麼值得看**：它是 Cloudflare 自家漏洞發現流程的單 repo 起點版本。重點設計是每筆 finding 都由第二個獨立 agent 複核，輸出機器可讀，而且預設不執行程式碼，所以報告是「強線索」而非證明。README 給的成本很具體：中型 repo 約 1 至 2.5 小時、17 至 51 美元（effort 設 medium），兩次執行會找到不同的缺陷，建議重要程式碼跑兩次再合併。
- **Tech stack**：Node.js 18+、git、支援 sub-agent 的 harness（OpenCode、Claude Code、Codex、Pi）
- **上手難度**：中——把 skill 目錄複製進 harness 的 skills 資料夾即可，但要先接受它會啟動多個 agent 並花上述費用，執行前它會先問你。

---

### weave-os/router ★ 6,000

[GitHub](https://github.com/weave-os/router)　·　Go　·　Apache-2.0

- **是什麼**：一個相容 Anthropic、OpenAI、Gemini API 的 proxy，每個請求進來由分類器決定走哪個模型。
- **為什麼值得看**：只改 endpoint 就能接 Claude Code、Codex、Copilot 等工具，不必改 agent 程式。官方宣稱成本降 40 至 70%、路由延遲低於 50 ms，這兩個數字是廠商自報，沒看到公開的評測方法。可以用它的託管服務，也能用 Docker 加自己的 provider key 自架；README 的主推是託管版。
- **Tech stack**：Go 1.26+、Postgres、OpenRouter 等 provider key
- **上手難度**：低——`npx @weave-os/router` 設定向導；自架則要 Docker 與 Go 環境。

---

### koala73/worldmonitor ★ 92,901

[GitHub](https://github.com/koala73/worldmonitor)　·　TypeScript　·　AGPL-3.0

- **是什麼**：開源的即時全球情勢儀表板，同時提供 REST API 與 MCP server，涵蓋地緣政治、衝突、航運咽喉點、市場與各國風險。
- **為什麼值得看**：把一個資料密集的儀表板同時做成 agent 可呼叫的 MCP server，是「產品直接附 MCP」的實例。AGPL-3.0 對自架後再對外提供服務的人有開源義務，使用前要看清楚。本次只讀到 Trending 頁的簡介，沒有逐項驗證其功能與資料來源。
- **Tech stack**：TypeScript、REST、MCP
- **上手難度**：中——未實測部署流程。

## Notable Releases

### Claude Code v2.1.346

[Release Notes](https://github.com/anthropics/claude-code/releases)

- **重要變更**：macOS 新增 `sandbox.allowNewRepositories`，開啟後沙箱內的指令可以在專案內 clone 或建立 git repo；新增 `OTEL_LOG_SYSTEM_PROMPTS`，可把自訂與附加的 system prompt 放上 OpenTelemetry trace span（預設關閉）。
- **Breaking Changes**：無，但失敗的 turn 現在會標成 error 狀態，並多了 `error.type` 等欄位。
- **對你的影響**：如果有依 span 狀態做 dashboard 或告警，升級後數字會變，先檢查門檻。

其他框架：Pydantic AI 2.81.0、Mastra 1.43.0、LangGraph 1.3.2 都是常規功能或修補版，沒有 breaking change，不另列。

## 今日收穫

我之前以為降低 agent 成本主要靠換小模型，今天的榜單顯示另外兩條路也在成形：不讓雜訊進 context（context-mode），和每個請求各自挑模型（Weave Router）。兩者的效益數字都來自作者自己，採用前值得用自己的工作負載量一次。

## 參考資料

- [GitHub Trending（今日榜單）](https://github.com/trending?since=daily)
- [GitHub：mksglu/context-mode（README 與 benchmark）](https://github.com/mksglu/context-mode)
- [GitHub：cloudflare/security-audit-skill（稽核流程與成本）](https://github.com/cloudflare/security-audit-skill)
- [GitHub：weave-os/router（proxy 與安裝方式）](https://github.com/weave-os/router)
- [GitHub：koala73/worldmonitor（儀表板與 MCP server）](https://github.com/koala73/worldmonitor)
- [GitHub Release：Claude Code v2.1.346](https://github.com/anthropics/claude-code/releases)
- [GitHub Release：Pydantic AI 2.81.0](https://github.com/pydantic/pydantic-ai/releases)
- [GitHub Release：Mastra 1.43.0](https://github.com/mastra-ai/mastra/releases)
- [GitHub Release：LangGraph 1.3.2](https://github.com/langchain-ai/langgraph/releases)

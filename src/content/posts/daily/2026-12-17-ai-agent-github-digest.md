---
title: "AI Agent GitHub Digest — 2026-12-17"
date: 2026-12-17
type: digest
category: daily
tags: [ai-agent, github, open-source, daily, mcp, agent-security]
lang: zh-TW
description: "桌面語音 agent 的開源替代品持續湧現，同時有人開始補 agent 的身分與權限，也有人讓 agent 免 API key 讀 X"
tldr: "Opensky 把語音桌面 agent 推到 macOS、Windows、Linux 三平台並支援離線模式；AI-IAM 把 agent 當成有權限上限的一級身分，並在 MCP Gateway 稽核工具呼叫。Claude Code v2.1.349 新增訂閱 MCP server 事件的 beta。"
series:
  name: "AI Agent GitHub Digest"
  order: 124
---

> :globe: [English version](/posts/daily/2026-12-17-ai-agent-github-digest-en)

## 今日亮點

昨天的主題是 agent 開始碰螢幕，今天這條線繼續長，另外多了兩個比較少人做的方向：一個是替 agent 設身分與權限邊界，一個是讓 agent 不靠官方 API 讀取社群平台。MCP 這邊，Claude Code 開始讓 MCP server 主動把事件推給 agent，而不只是等 agent 來問。

## Trending Repos

### saadkamal/opensky ★ 2,297（2026-12-14 建立）

[GitHub](https://github.com/saadkamal/opensky)　·　JavaScript　·　MIT

- **是什麼**：跨 macOS、Windows、Linux 的桌面 AI agent，用語音或文字下指令，它會開 app、指出按鈕、點擊、捲動、打字。
- **為什麼值得看**：昨天的 Freefall 只有 macOS，Opensky 一開始就做三平台，README 也把自己定位成同一個閉源產品的開源替代。模型可以選 ChatGPT（透過 Codex）、Gemini Live，或用 Ollama 加 Whisper 完全離線。目前版本是 0.8.0，專案才建立三天，穩定度還要觀察。
- **Tech stack**：桌面 app（JavaScript），語音與視覺模型可換
- **上手難度**：低到中——有各平台安裝檔，離線模式要自己準備 Ollama 與 Whisper。

---

### huizhi-ai/AI-IAM ★ 162（2026-12-16 建立）

[GitHub](https://github.com/huizhi-ai/AI-IAM)　·　Java　·　MIT

- **是什麼**：自架、多租戶的身分與權限平台，把人和 AI agent 都當成主體來管。
- **為什麼值得看**：它處理一個常被忽略的問題：人登入拿到的 token 不該直接拿去呼叫 AI 或 MCP 服務。README 的做法是 audience 隔離（給入口網站用的 token 會被 AI 與 MCP 閘道拒絕，要先做 token exchange 換成範圍更小的 token）、agent 是一級實體並有 `maxScopes` 上限、機器金鑰只限單一用途且以 SHA-256 雜湊存放。內建的 MCP Gateway 會依範圍過濾 `tools/list`，並稽核工具呼叫。
- **Tech stack**：Java 17、Spring Boot 3.5、PostgreSQL、Vue 3、Apache APISIX
- **上手難度**：高——是完整的企業級服務，要自己架資料庫與閘道；適合先讀它的設計當檢查清單。

---

### Jonnyhlkw/muse-xkit ★ 396（2026-12-10 建立）

[GitHub](https://github.com/Jonnyhlkw/muse-xkit)　·　Python　·　MIT

- **是什麼**：讓 AI agent 免費、唯讀地讀 X：不用 API key、不用帳號 cookie，可讀貼文、評論、帳號時間線，也能搜尋與看趨勢。
- **為什麼值得看**：每項功能背後是一串公開管道的回退鏈（FxEmbed、Nitter 公開實例、本機 SearXNG、Exa、RSSHub），一條失效就換下一條，`status` 指令可一次看全部管道的死活。只用 Python 標準函式庫，沒有額外依賴，也提供 MCP 形態。要留意的是它依賴第三方公開管道，穩定度與使用條款都不由你控制。
- **Tech stack**：Python 標準函式庫，MCP
- **上手難度**：低——單一腳本，一條命令一個入口。

## Notable Releases

### Claude Code v2.1.349

[Release Notes](https://github.com/anthropics/claude-code/releases/tag/v2.1.349)

- **重要變更**：新增訂閱 MCP server 事件（Pro、Max、Ultra 的 opt-in beta）；新增內建外掛 Claude Platform，在建置時搜尋 Claude API 文件；MCP server 或 claude.ai connector 在工具呼叫中要求認證時，會跳出登入提示；新增 `CLAUDE_CODE_WEB_SEARCH_MODEL` 選擇網頁搜尋用的模型。
- **Breaking Changes**：release notes 沒有列出；另修了 2.1.347 與 2.1.348 的幾個 regression，例如超過 10,000 字元、含引號 heredoc 的 Bash 指令被誤擋。
- **對你的影響**：用 2.1.347 或 2.1.348 遇到指令莫名被擋或沙箱內 `$PWD` 怪異的人，升級即可；想試 MCP 事件推送的要先開 beta。

### LangGraph 1.3.4

[Release Notes](https://github.com/langchain-ai/langgraph/releases/tag/1.3.4)

- **重要變更**：`invoke()` 與 `stream()` 的 `step_timeout` 標記為棄用；checkpoint 套件升到 4.4.1。
- **Breaking Changes**：無（僅棄用）。
- **對你的影響**：程式裡有傳 `step_timeout` 的，之後要換成其他逾時做法；release notes 沒有說明替代方案，升級前先看 PR #10205。

## 今日收穫

之前以為 agent 的風險主要在「它能做什麼」，今天 AI-IAM 提醒我另一半：人類 session token 被拿去呼叫 agent 工具，本身就是問題。權限邊界從 agent 的行為，延伸到 token 該長什麼樣子。

## 參考資料

- [GitHub Trending（今日榜單）](https://github.com/trending?since=daily)
- [GitHub：saadkamal/opensky（平台、模型選項與離線模式）](https://github.com/saadkamal/opensky)
- [GitHub：huizhi-ai/AI-IAM（audience 隔離、token exchange、MCP Gateway）](https://github.com/huizhi-ai/AI-IAM)
- [GitHub：Jonnyhlkw/muse-xkit（管道回退鏈與指令）](https://github.com/Jonnyhlkw/muse-xkit)
- [GitHub Release：Claude Code v2.1.349](https://github.com/anthropics/claude-code/releases/tag/v2.1.349)
- [GitHub Release：LangGraph 1.3.4](https://github.com/langchain-ai/langgraph/releases/tag/1.3.4)

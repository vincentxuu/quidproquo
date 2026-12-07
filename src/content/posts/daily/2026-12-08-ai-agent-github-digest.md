---
title: "AI Agent GitHub Digest — 2026-12-08"
date: 2026-12-08
type: digest
category: daily
tags: [ai-agent, github, open-source, daily, inference, security, browser-automation]
lang: zh-TW
description: "本機推論引擎、紅隊 agent 和網站轉 CLI 同日上榜；Agno 3.3.1 把 MCP Tasks 與 elicitation 一次補上"
tldr: "今天 trending 的重點是 agent 周邊基礎設施：Magnitude 讓大模型靠 RAM 與 SSD 在一般電腦上跑，OpenCLI 把網站變成 agent 可呼叫的 CLI，Decepticon 是開源紅隊 agent。框架方面 Agno 3.3.1 加入 MCP Tasks 與 elicitation 支援。"
series:
  name: "AI Agent GitHub Digest"
  order: 115
---

> :globe: [English version](/posts/daily/2026-12-08-ai-agent-github-digest-en)

## 今日亮點

今天榜上沒有新的 agent 框架，焦點在 agent 周邊：Magnitude 解決「模型放不進顯卡」，OpenCLI 解決「agent 怎麼穩定操作網站」，Decepticon 則把整套紅隊流程交給 agent。框架這邊 Agno 3.3.1 在 12/7 發版，補上 MCP Tasks 與 elicitation，是 watchlist 裡唯一落在 48 小時窗口內、有功能變動的更新。

## Trending Repos

### magnitudedev/magnitude ★ 11,517 (+1,026)

[GitHub](https://github.com/magnitudedev/magnitude)　·　Rust　·　授權未逐一確認

- **是什麼**：開源推論引擎，把模型分散放在 GPU、RAM 和 SSD，讓一般 Mac 與 PC 也能跑大模型。
- **為什麼值得看**：多數本機推論工具遇到模型比顯存大就卡住。Magnitude 的做法是從 RAM 與 SSD 串流 experts，並針對你的晶片個別編譯最佳化 kernel。裝好後可以一鍵接到 Pi、OpenCode、Hermes、Codex 等 agent。星數增長快，但目前只有 README 的說法，沒看到第三方效能測試，速度與品質取捨要自己實測。
- **Tech stack**：Rust 引擎，支援 Apple Silicon、NVIDIA、AMD、Intel 與純 CPU
- **上手難度**：低——官網提供各平台安裝檔，伺服器環境有 CLI 安裝腳本。

---

### jackwener/OpenCLI ★ 32,095 (+138)

[GitHub](https://github.com/jackwener/OpenCLI)　·　JavaScript　·　授權未逐一確認

- **是什麼**：把任何網站變成 CLI，並讓 agent 透過你已登入的 Chrome 操作頁面。
- **為什麼值得看**：它給 agent 的是固定的 JSON 指令介面，成功回 `{ ok: true, data }`，失敗回帶 code 與 hint 的錯誤，比讓 agent 每次自己摸索網頁穩定。內建 Bilibili、Zhihu、Reddit、HackerNews、Twitter/X 等站的 adapter，沒有 adapter 的網站也能用 `opencli browser` 直接點擊、填表、擷取。最近一版改了 CLI 語法與 JSON 輸出，舊腳本要檢查。
- **Tech stack**：Node.js CLI、Chrome 擴充功能、`opencli-browser` 與 `opencli-adapter-author` 兩個 skill
- **上手難度**：中——要裝 npm 套件與 Chrome 擴充功能，用到登入狀態時也要自己評估權限範圍。

---

### BitterSecurity/Decepticon ★ 8,406 (+751)

[GitHub](https://github.com/BitterSecurity/Decepticon)　·　Python　·　授權未逐一確認

- **是什麼**：開源的自主紅隊 agent，用 Docker Compose 在本機跑完整環境。
- **為什麼值得看**：它不是「跑 nmap 再寫報告」的包裝，預設啟動 LiteLLM、PostgreSQL、Neo4j、LangGraph 與沙箱，BloodHound CE、Sliver C2、Ghidra 這類專項工具按需啟動。也有 MCP server，可從 Claude Code 或 Codex 呼叫。README 註明專案正在改寫成 Rust，桌面版準備中。這是攻擊性工具，只適合在有授權的環境使用。
- **Tech stack**：LangGraph、LiteLLM、PostgreSQL、Neo4j、Docker Compose、MCP
- **上手難度**：中——需要 Docker 與模型 API key，`decepticon onboard` 有互動式設定。

## Notable Releases

### Agno v3.3.1

[Release Notes](https://github.com/agno-agi/agno/releases/tag/v3.3.1)

- **重要變更**：`MCPTools(elicitation_handler=...)` 讓 MCP server 在工具呼叫途中向使用者要補充輸入；`MCPTools(enable_tasks=True)` 讓慢工具以 MCP Tasks 執行，逾時或取消時送出 `tasks/cancel`；`AgentOSAuth` 讓 MCP 客戶端用 Agno 登入。
- **Breaking Changes**：release notes 沒有列出。內建 MCP 登入頁預設改為要求輸入 email，同一 MCP 客戶端的不同人會得到各自的身分；想維持共用身分要設 `require_email=False`。
- **對你的影響**：如果你有 AgentOS 掛 MCP，升級後先確認登入流程，再決定要不要開 Tasks。

---

### langgraph-cli 0.5.0

[Release Notes](https://github.com/langchain-ai/langgraph/releases)

- **重要變更**：12/7 發布的 CLI 小版號升級，變更清單以依賴更新與 Dockerfile 的 Hadolint 警告修正為主。
- **Breaking Changes**：我讀到的變更清單沒有列出，完整內容請看 release 頁面。
- **對你的影響**：只在用 `langgraph` CLI 建置容器時才需要留意，LangGraph 本體沒有新版。

## 今日收穫

之前以為 agent 工具的競爭集中在框架，今天榜上三個 repo 都不是框架：一個管推論資源，一個管網站介面，一個管整套任務環境。Agno 這次更新也是在補 MCP 協定細節。agent 的差異正在往協定與周邊移動，不過這只是單日榜單的觀察，不能當成趨勢結論。

## 參考資料

- [GitHub Trending — daily](https://github.com/trending?since=daily)
- [magnitudedev/magnitude — GitHub](https://github.com/magnitudedev/magnitude)
- [jackwener/OpenCLI — GitHub](https://github.com/jackwener/OpenCLI)
- [BitterSecurity/Decepticon — GitHub](https://github.com/BitterSecurity/Decepticon)
- [Agno v3.3.1 Release Notes](https://github.com/agno-agi/agno/releases/tag/v3.3.1)
- [LangGraph releases](https://github.com/langchain-ai/langgraph/releases)
- [CrewAI releases](https://github.com/crewAIInc/crewAI/releases)
- [Pydantic AI releases](https://github.com/pydantic/pydantic-ai/releases)
- [Mastra releases](https://github.com/mastra-ai/mastra/releases)
- [browser-use releases](https://github.com/browser-use/browser-use/releases)
- [Claude Code releases](https://github.com/anthropics/claude-code/releases)

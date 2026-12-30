---
title: "AI Agent GitHub Digest — 2026-12-01"
date: 2026-12-01
type: digest
category: daily
tags: [ai-agent, github, open-source, daily, agent-ui-protocol, mcp-server, human-in-the-loop]
lang: zh-TW
description: "AG-UI 協定凍結在 1.0、Plannotator 和 n8n 的 Nod 都把「等人核准」做成 server 端規則——agent 生態這幾天同時在補「被看見」這一段"
tldr: "AG-UI Protocol 凍結在 1.0 並獲多數主流 agent 框架採用；Plannotator（15.8k 星）和 n8n 的 Nod（5.6k 星）分別從計畫審核和任務前確認接住 agent 自主行動的風險；新 MCP server DPOLens 讓 coding agent 寫程式前先查合規條款。"
series:
  name: "AI Agent GitHub Digest"
  order: 108
---

> :globe: [English version](/posts/daily/2026-12-01-ai-agent-github-digest-en)

## 今日亮點

今天的主線是「人在環裡」——AG-UI 把 agent 跟前端的溝通協定凍結在 1.0，Plannotator 和 n8n 的 Nod 則分別從「審核計畫」和「派任務前先問一句」接住了 agent 自主行動最怕出包的那一段。

## Trending Repos

### plannotator ★ 15.8k (+1.6k 本週)

[GitHub](https://github.com/backnotprop/plannotator)　·　TypeScript　·　Apache-2.0 / MIT

- **是什麼**：本地瀏覽器審核層，接在 Claude Code、Codex 等 agent 的 plan mode 和 code review 之間，把 agent 的計畫、diff、HTML artifact 攤開來讓你標註、評論，一鍵把回饋送回 agent。
- **為什麼值得看**：多數 agent 工具把「等人核准」做成阻塞對話框；Plannotator 改做成「收件箱」模式——agent 可以先結束當前 turn，你的決定晚點再送回去，還支援 VS Code 嵌入、存成 Obsidian/Notion 筆記、guided review 把大 diff 拆成章節逐段看。
- **Tech Stack**：Bun + 各 agent 的 hook/plugin 系統（Claude Code hooks、Codex 的 Stop hook、OpenCode plugin）+ 本地 HTTP server
- **上手難度**：低——一行 curl 安裝，會自動偵測已裝的 agent 並配好對應的 hook

---

### stitch-skills ★ 14.8k

[GitHub](https://github.com/google-labs-code/stitch-skills)　·　TypeScript　·　Apache-2.0

- **是什麼**：Google Labs 維護的 Agent Skills 函式庫（非正式支援產品），配合 Stitch MCP server，讓 coding agent 直接操作 Stitch 做 UI 設計、把程式碼轉設計稿、再把設計稿轉回 React / React Native / shadcn-ui 元件。
- **為什麼值得看**：遵循 Agent Skills 開放標準，Antigravity、Gemini CLI、Claude Code、Cursor 都吃得下；把一個原本要人開瀏覽器用的設計工具，重新包成一組 agent 可以直接呼叫的技能，是大廠把既有產品 agent 化的具體案例。
- **Tech Stack**：Agent Skills 標準 + Stitch MCP server + React / React Native / shadcn-ui 建置技能
- **上手難度**：中——要先完成 Stitch MCP server 的帳號與設定，再裝對應的 plugin

---

### nod ★ 5.6k

[GitHub](https://github.com/n8n-io/nod)　·　TypeScript　·　Apache-2.0

- **是什麼**：n8n 團隊做的桌面 agent，有自己的沙盒電腦和瀏覽器，專門處理「追發票、會前簡報、取消訂閱」這類得登入真實網站才能做完的瑣事。
- **為什麼值得看**：跟多數聊天型 agent 不同，Nod 的信任機制做在 server 端而不是 prompt 裡——每個會改變網站狀態的步驟都要過規則檢查，provider 金鑰不進 sandbox。官方測試給出 98% 任務完成率、678 次執行裡 0 次不安全動作（226 個 errand，每個跑 3 次）。
- **Tech Stack**：TypeScript + Node.js 24 + Fastify + Pi agent runtime + agent-browser + Composio + Electron
- **上手難度**：中——要跑 Docker 容器，目前支援 macOS 14+／Windows 11 preview／Linux x64 preview

---

### dpolens（新上線 MCP server）

[GitHub](https://github.com/alkhatibdev/dpolens)　·　TypeScript / Python　·　Apache-2.0

- **是什麼**：自架的 MCP server，把 GDPR、UAE PDPL 等法規和公司自己的隱私政策讀成帶版本號、永不改動的條款，讓 coding agent 在寫處理個資的程式碼前能先查到「哪一條規定怎麼寫」並附原文引用。
- **為什麼值得看**：比起「丟 PDF 給 AI 自己判斷」，DPOLens 用 CPU 做語意搜尋，不經 LLM、不用 API key；官方測試顯示裝了 plugin 的 Claude Code 在 36 次碰個資的任務裡，全部都先查過條款才寫 code，45 次不碰個資的任務則一次都沒多查。
- **Tech Stack**：本地語意搜尋（CPU，無 LLM）+ MCP server（4 個工具）+ Docker Compose 自架
- **上手難度**：中——社群版可直接連測（僅公開法規），完整版要自己用 Docker Compose 架設並匯入政策文件

## Notable Releases

### AG-UI Protocol 1.0

[Release Notes](https://docs.ag-ui.com/spec/1.0/changelog)

- **重要變更**：規格凍結成有 JSON Schema 背書的 1.0 版，TypeScript、Python、.NET SDK 都直接從規格生成；定義 31 種事件，涵蓋 run 生命週期、文字訊息、工具呼叫、共享 state、推理過程、subagent 委派；LangChain、CrewAI、Mastra、Pydantic AI、Agno、LlamaIndex、AG2、Claude Agent SDK 等框架都已內建支援。
- **Breaking Changes**：無——1.0 設計成雙向相容，舊的 0.x agent 接新的 1.0 client（反之亦然）都能動，官方附了 migration guide 但多數情況不需要改動。
- **對你的影響**：如果你在用 CopilotKit 或上述任一框架把 agent 接到前端，現在有了凍結的規格可以依賴，不用再擔心協定本身還在變動；還沒接的話，這是「agent 要不要露面到使用者介面」第一次有了框架無關的標準答案。

---

### crewAI 1.15.46

[Release Notes](https://github.com/crewAIInc/crewAI/releases/tag/1.15.46)

- **重要變更**：`crewai login` 加上 refresh token，登入狀態不會動不動就過期；新增 `Flow.install_persistence`，讓 flow 的狀態可以接到自訂後端，不綁死在內建儲存；對話型 agent 現在有型別化的 state，呼叫端可以直接設定列出的 state 欄位。
- **Breaking Changes**：無
- **對你的影響**：如果你的 CrewAI 部署常常因為 session 過期要重新登入，這版直接解掉；自架狀態後端的團隊現在不用再 workaround `Flow` 原本的儲存機制。

## 今日收穫

之前以為「agent 框架」跟「agent 給人看的介面」是兩條分開發展的線——框架忙著比 agent 聰不聰明，介面工具才管人要怎麼盯著它。AG-UI 凍結到 1.0，同時 Plannotator 和 Nod 都把「等人核准」做成 server 端的硬規則而不是 prompt 裡的客氣話，讓我意識到這兩條線其實在往同一個問題收斂：agent 做得越自主，「它什麼時候該停下來讓人看一眼」反而變成要寫進協定、寫進 server 邏輯的正式規格，不能再交給 prompt 自己掰。

## 參考資料

- [AG-UI Protocol — GitHub](https://github.com/ag-ui-protocol/ag-ui)
- [AG-UI 1.0 Changelog](https://docs.ag-ui.com/spec/1.0/changelog)
- [Plannotator — GitHub](https://github.com/backnotprop/plannotator)
- [Google Stitch Design Skills — GitHub](https://github.com/google-labs-code/stitch-skills)
- [n8n Nod — GitHub](https://github.com/n8n-io/nod)
- [DPOLens — GitHub](https://github.com/alkhatibdev/dpolens)
- [crewAI 1.15.46 Release Notes](https://github.com/crewAIInc/crewAI/releases/tag/1.15.46)

---
title: "AI Agent GitHub Digest — 2026-12-07"
date: 2026-12-07
type: digest
category: daily
tags: [ai-agent, github, open-source, daily, mcp, skills, generative-ui]
lang: zh-TW
description: "吳恩達的 OpenWorker 一天 +498 星，一個教 agent 把資料夾當架構的 skill 單日 +2,810 星；框架這邊 48 小時內沒有新版"
tldr: "今天 trending 的主角是「少寫程式碼」：icm-architect 用資料夾結構取代 orchestration 程式、OpenWorker 把桌面 agent 和 Harness SDK 一起開源、OpenUI 讓模型直接串流輸出介面。watchlist 框架在 48 小時內沒有新版。"
series:
  name: "AI Agent GitHub Digest"
  order: 114
---

> :globe: [English version](/posts/daily/2026-12-07-ai-agent-github-digest-en)

## 今日亮點

今天 trending 的幾個 repo 有個共同方向：把原本要靠程式碼 orchestration 的事，換成別的載體。icm-architect 用資料夾結構和 markdown 取代多 agent 框架，OpenUI 用一種緊湊的語言讓模型直接串流輸出介面，OpenWorker 則把桌面應用和 Harness SDK 一起放出來。框架這邊相對安靜，watchlist 裡的 repo 最近一次發版都在 12/4 以前，沒有 48 小時內的新版。

## Trending Repos

### RinDig/icm-architect ★ 7,022 (+2,810)

[GitHub](https://github.com/RinDig/icm-architect)　·　Python　·　MIT

- **是什麼**：一個 agent skill，幫你把任何流程設計成「ICM workspace」，也能把現有資料夾重整成這種結構。
- **為什麼值得看**：它的主張是用編號資料夾決定順序、用目錄層級決定 context 範圍、用 markdown 檔案存狀態，讓單一 agent 在對的時間讀對的檔案，取代多 agent 框架的 orchestration 程式。每一步結束都有檢查點，最後用「walk test」驗證：沒有記憶的 agent 只靠檔案就能定位、行動並回報狀態。方法來自一篇 arXiv 論文。
- **Tech stack**：Agent Skills 格式（`SKILL.md`）、純 markdown、選用的標準函式庫 Python 腳本
- **上手難度**：低——把資料夾放進各家 agent 的 skills 目錄，說一句「ICM this」就能開始，Codex、Gemini CLI、Claude Code、Cursor 都支援。

---

### andrewyng/openworker ★ 21,259 (+498)

[GitHub](https://github.com/andrewyng/openworker)　·　Python　·　MIT

- **是什麼**：吳恩達開源的桌面「AI 同事」應用，加上一套讓你自己做 agent 應用的 Harness SDK。
- **為什麼值得看**：一般 agent repo 只給其中一邊，這個同時給成品與底層。桌面版可接自己的模型金鑰或本機 Ollama，指令能在 NVIDIA OpenShell 沙箱內執行，哪些動作要人核准可以自己設；SDK 則負責 agent loop、工具呼叫、核准、串流和可續跑的 session。目前桌面版是公開 beta，首批專長是資安類同事。
- **Tech stack**：TypeScript SDK（npm `@openworkerai/harness-sdk`）、Rust 引擎、MCP、OpenShell 沙箱
- **上手難度**：低（桌面版下載即用）／中（SDK 要自己整合進應用）

---

### ChromeDevTools/chrome-devtools-mcp ★ 61,267 (+405)

[GitHub](https://github.com/ChromeDevTools/chrome-devtools-mcp)　·　TypeScript　·　Apache-2.0

- **是什麼**：讓 coding agent 直接操作 Chrome DevTools 的 MCP server。
- **為什麼值得看**：這是榜上少數有穩定發版節奏的 MCP server。12/2 的 v1.15.0 新增 agents plugin marketplace 和 Codex plugin manifest，並加上 `--idleTimeout`，閒置後會自動關閉或中斷瀏覽器連線，也會停掉 CLI daemon，解決長時間開著佔資源的老問題。
- **Tech stack**：MCP SDK、Chrome DevTools Protocol、TypeScript
- **上手難度**：低——多數 MCP client 加一段設定即可。

---

### thesysdev/openui ★ 19,043 (+1,055)

[GitHub](https://github.com/thesysdev/openui)　·　TypeScript　·　MIT

- **是什麼**：讓模型用一種專為串流設計的緊湊語言（OpenUI Lang）輸出介面，前端邊收邊渲染。
- **為什麼值得看**：你先定義允許的元件庫，它會從元件庫生成 system prompt，模型只能用這些元件組畫面，不會亂生 HTML。官方說法是比 JSON 少用最多 67% 的 token。核心與框架無關，React、Vue、Svelte、Angular 都有一方 runtime。
- **Tech stack**：OpenUI Lang、React／Vue／Svelte／Angular renderer、CLI 腳手架
- **上手難度**：低——`npx @openuidev/cli@latest create --name genui-chat-app` 可產出可跑的範例。

## Notable Releases

今日無重要框架更新。

watchlist 內 LangGraph 1.2.25（12/1）、Mastra core（12/2）、Agno v3.3.0（12/2）、browser-use 1.0.11（12/2）、Claude Code v2.1.337（12/4）、CrewAI 1.15.50 與 Pydantic AI v2.79.0（12/4）都在 48 小時窗口之外，其中後兩者昨天已收錄。

## 今日收穫

之前以為多 agent 架構的核心是 orchestration 程式，icm-architect 一天暴增近 2,800 星，說明有人把這件事重新定義成「檔案怎麼擺」。這個說法尚待實證，目前只有 repo 自述與作者論文，沒有第三方比較；但如果成立，agent 的「架構」就從程式碼變成可以用資料夾審查的東西。

## 參考資料

- [GitHub Trending — daily](https://github.com/trending?since=daily)
- [RinDig/icm-architect — GitHub](https://github.com/RinDig/icm-architect)
- [Interpretable Context Methodology: Folder Structure as Agent Architecture — arXiv](https://arxiv.org/abs/2603.16021)
- [andrewyng/openworker — GitHub](https://github.com/andrewyng/openworker)
- [ChromeDevTools/chrome-devtools-mcp — GitHub](https://github.com/ChromeDevTools/chrome-devtools-mcp)
- [chrome-devtools-mcp releases](https://github.com/ChromeDevTools/chrome-devtools-mcp/releases)
- [thesysdev/openui — GitHub](https://github.com/thesysdev/openui)
- [LangGraph releases](https://github.com/langchain-ai/langgraph/releases)
- [Mastra releases](https://github.com/mastra-ai/mastra/releases)
- [Agno v3.3.0 Release Notes](https://github.com/agno-agi/agno/releases/tag/v3.3.0)
- [browser-use releases](https://github.com/browser-use/browser-use/releases)
- [Claude Code releases](https://github.com/anthropics/claude-code/releases)

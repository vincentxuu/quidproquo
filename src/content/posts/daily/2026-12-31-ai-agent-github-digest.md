---
title: "AI Agent GitHub Digest — 2026-12-31"
date: 2026-12-31
type: digest
category: daily
tags: [ai-agent, github, open-source, daily, rag, browser-automation, mcp]
lang: zh-TW
description: "今天 trending 的 agent 專案多半在補「基礎設施」：外掛規格、RAG 上下文引擎、給 agent 用的指紋瀏覽器，以及會自己長 skill 的通用 agent；框架 releases 今天沒有新的重大更新"
tldr: "cursor/plugins 把 Cursor 外掛規格與數十個第三方連接器放進同一個 repo；RAGFlow 把 RAG 定位成 agent 的上下文層；Moltskin Browser 是帶 72 個 MCP 工具的指紋瀏覽器；hermes-agent 持續成長。框架 releases 今天無新的重大更新。"
series:
  name: "AI Agent GitHub Digest"
  order: 138
---

> :globe: [English version](/posts/daily/2026-12-31-ai-agent-github-digest-en)

## 今日亮點

昨天的主題是「裝進 agent 的外掛」，今天往下一層走：外掛要有規格（cursor/plugins），agent 要有可查的上下文（RAGFlow），也要有能操作網頁的瀏覽器（Moltskin Browser）。（Agent-Reach、mattpocock/skills、impeccable、agent-wechat 昨天已寫過，今天不重複。）

## Trending Repos

### cursor/plugins ★ 32.3k (+2,631)

[GitHub](https://github.com/cursor/plugins)　·　授權與主要語言以 repo 頁面為準，本文沒讀到

- **是什麼**：Cursor 官方的外掛規格加外掛目錄。每個外掛是 repo 根目錄下的獨立資料夾，用 `.cursor-plugin/plugin.json` 當 manifest，部分外掛同時附 `.claude-plugin/`。
- **為什麼值得看**：我在 11 月 20 日寫過它，當時約 1.7 萬星，現在 3.2 萬，單日還加 2,631。目錄除了 Cursor 自己的外掛（`create-plugin`、`orchestrate`、`cursor-sdk` 等），還有 `third_party/` 底下大量第三方連接器，涵蓋 Gmail、Google Drive、GitHub、Salesforce、Playwright 與不少金融、支付類服務。同一個 manifest 格式，開始有第三方願意照著寫。
- **Tech stack**：JSON manifest 加 JSON schema、驗證腳本與 GitHub Actions
- **上手難度**：低到中——先看 `create-plugin` 能不能產出骨架。要留意第三方描述由各作者自己寫，品質不一，有些連接器牽涉交易或轉帳，裝之前先看它要什麼權限。

---

### infiniflow/ragflow ★ 97.1k (+626)

[GitHub](https://github.com/infiniflow/ragflow)　·　Go　·　Apache-2.0

- **是什麼**：開源 RAG 引擎，README 現在把自己定位成給 LLM 與 agent 用的上下文層，附預建的 agent 範本。
- **為什麼值得看**：README 的新聞列到兩個方向：Agentic Retrieval（多步檢索，分 Low 到 Ultra 四種思考模式），以及 Knowledge Compilation，把文件整理成 Wiki、圖、樹、時間軸，甚至 Skills。另有 RAGFlow plugin，透過 MCP 提供檢索工具。最新 release 是 v1.1.0（12 月 7 日）。這些功能的實際效果我沒有實測，以 README 說法為準。
- **Tech stack**：Go 服務、Python SDK、React 前端；Docker Compose 部署，含 MySQL、MinIO、NATS、Kvrocks，文件引擎用 Elasticsearch 或 Infinity
- **上手難度**：中——建議 4 核心、16 GB 記憶體、50 GB 磁碟，README 寫目前不支援 macOS，容器也沒有 Compose healthcheck，要自己打 `/api/v1/system/healthz` 確認。

---

### yushui2022/Moltskin-Browser ★ 2.7k (+600)

[GitHub](https://github.com/yushui2022/Moltskin-Browser)　·　Python　·　MIT（不含「Moltskin」名稱與標誌）

- **是什麼**：基於修補過的 Chromium 的指紋瀏覽器，每個視窗有獨立 profile、指紋、cookie 與 proxy，主打多帳號操作與給 AI agent 用。
- **為什麼值得看**：它附一個 `moltskin-mcp`，README 說有 72 個工具，涵蓋 profile、proxy、CDP 頁面控制、憑證與排程，並給出 Claude Code、Codex、Cursor 的設定範例，也能接 Playwright、browser-use、Stagehand。不過「41/41 原生能力探測通過」「永久免費」等都是專案自己的說法，我沒有驗證。README 聲明不提供 proxy 或 VPN，也沒有 CAPTCHA 繞過，並要求不得用於違法用途。
- **Tech stack**：patched Chromium、本機 FastAPI daemon（127.0.0.1）、SQLite、Python 3.12 與 Node SDK
- **上手難度**：中——可用 v1.0.21 預建安裝檔，proxy 要自備；這類工具容易碰到各網站的服務條款，用在別人的平台前先確認。

---

### NousResearch/hermes-agent ★ 278k (+779)

[GitHub](https://github.com/NousResearch/hermes-agent)　·　Python 為主　·　MIT（README 標示）

- **是什麼**：Nous Research 的開源通用 agent，有終端介面，也能接 Telegram、Discord、Slack 等訊息管道，另有桌面與行動版。
- **為什麼值得看**：12 月 14 日寫過，當時 27.2 萬星，兩週多後多了約 6k。它的特色是會在完成複雜任務後自己建立 skill，並相容 agentskills.io 標準；記憶用 FTS5 搜尋歷史對話再讓 LLM 摘要。這剛好呼應昨天「skill 要能跨 agent 搬運」的觀察。
- **Tech stack**：Python 加 TypeScript/Node 元件；執行環境可選本機、Docker、SSH、Modal、Daytona、Vercel Sandbox
- **上手難度**：中——安裝是 curl 一行指令，會拉進不少依賴；部分功能要訂閱 Nous Portal，也可自備金鑰。README 提醒 Windows Defender 可能誤判隨附的 `uv.exe`。

## Notable Releases

今日無重要框架更新。

（確認過的範圍：CrewAI 1.15.56（12 月 27 日）與 Pydantic AI 2.85.0（12 月 28 日）昨天已寫；LangGraph 只有 12 月 29 日的 `langgraph-checkpoint-postgres 3.3.1`，屬於小幅更新；Claude Code 最新為 v2.1.358（12 月 24 日），browser-use 為 1.0.12（12 月 8 日），Mastra 為 12 月 18 日，皆在窗外。Agno、Composio、smolagents、LlamaIndex、DSPy、Haystack、MCP specification 的 releases 因 `gh` 存取限制與搜尋額度問題這次沒有查到，這幾個不代表沒有更新。）

## 今日收穫

之前以為 agent 熱門專案是在比誰的 agent 更聰明，今天四個專案卻都在補周邊：外掛要有 manifest、檢索要有上下文層、瀏覽器要有 MCP 入口。比較有意思的是 cursor/plugins 的第三方連接器數量，規格有人跟，才算真的成為生態。

## 參考資料

- [GitHub Trending（今日）](https://github.com/trending?since=daily)——今日新增星數與總星數
- [cursor/plugins](https://github.com/cursor/plugins)——外掛規格、目錄結構與第三方連接器
- [infiniflow/ragflow README](https://github.com/infiniflow/ragflow)——Agentic Retrieval、Knowledge Compilation、部署需求
- [Moltskin-Browser README](https://github.com/yushui2022/Moltskin-Browser)——MCP 工具、安裝與使用聲明
- [NousResearch/hermes-agent README](https://github.com/NousResearch/hermes-agent)——skill 自動建立、記憶與安裝方式
- [CrewAI releases](https://github.com/crewAIInc/crewAI/releases)——1.15.56 發布日期
- [Pydantic AI releases](https://github.com/pydantic/pydantic-ai/releases)——v2.85.0 發布日期
- [LangGraph releases](https://github.com/langchain-ai/langgraph/releases)——checkpoint-postgres 3.3.1
- [Claude Code releases](https://github.com/anthropics/claude-code/releases)——v2.1.358
- [browser-use releases](https://github.com/browser-use/browser-use/releases)——1.0.12
- [Mastra releases](https://github.com/mastra-ai/mastra/releases)——12 月 18 日版本

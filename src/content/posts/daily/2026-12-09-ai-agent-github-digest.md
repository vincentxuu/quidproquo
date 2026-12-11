---
title: "AI Agent GitHub Digest — 2026-12-09"
date: 2026-12-09
type: digest
category: daily
tags: [ai-agent, github, open-source, daily, agent-memory, coding-agent, security]
lang: zh-TW
description: "Hindsight 記憶系統單日再漲 1,563 星，NVlabs 的 nanolize 讓 coding agent 把 repo 重寫成一半大小；Pydantic AI 2.80 一次修掉四個安全漏洞"
tldr: "今天值得看的是 agent 怎麼少讀一點、多記一點：Hindsight 讓 agent 從經驗學習而不只記對話，nanolize 讓 coding agent 把 repo 重寫成更精簡的版本來省 token。框架方面 Pydantic AI 2.80.0 修了四個安全漏洞，用 harness 瀏覽器或 MCP App 的人該盡快升級。"
series:
  name: "AI Agent GitHub Digest"
  order: 116
---

> :globe: [English version](/posts/daily/2026-12-09-ai-agent-github-digest-en)

## 今日亮點

今天榜上兩個 agent 專案都在處理 context 的成本：Hindsight 讓 agent 記住該記的、把經驗整理成可以重用的判斷，nanolize 則從另一頭下手，把程式碼本身縮小，讓 agent 每次讀碼都少花 token。框架這邊，Pydantic AI 2.80.0 的重點不是新功能而是四則安全公告，LangGraph 1.3.0 則停止支援 Python 3.10。

## Trending Repos

### hindsightai/hindsight ★ 67,015 (+1,563)

[GitHub](https://github.com/hindsightai/hindsight)　·　Python　·　MIT

- **是什麼**：給 agent 用的長期記憶系統，主打讓 agent 從經驗學習，不只是回想對話紀錄。
- **為什麼值得看**：我們 9/25 介紹過它（當時在 `vectorize-io` 底下，約 2.8 萬星），現在公司改名 Hindsight AI、repo 搬到 `hindsightai`，星數已經翻倍以上。核心是三個操作：`retain` 存入記憶、`recall` 搜尋記憶、`reflect` 根據記憶產生回答；記憶會再整理成有證據支撐的 observations 與 mental models。每個 memory bank 預設附一個 MCP endpoint，coding agent 也有專用套件，從 git 歷史和過去 session 自動建立每個 repo 的記憶。README 說它在 LongMemEval 拿到最佳成績，並由 Virginia Tech 與 The Washington Post 的研究合作者重現，其他系統的分數則是各家自報。
- **Tech stack**：Python API server、PostgreSQL，支援 25 種以上的 LLM provider，含 Ollama 等本機模型
- **上手難度**：低——一行 `docker run` 就能起 API 與 UI，也有 Python 內嵌模式不需另開 server。

---

### NVlabs/nanolize ★ 642（上線 5 天）

[GitHub](https://github.com/NVlabs/nanolize)　·　Python　·　Apache-2.0

- **是什麼**：NVIDIA 研究團隊的工具，讓你現有的 coding agent 把一個 repo 從頭重寫成精簡版，只保留你勾選的功能。
- **為什麼值得看**：它的出發點是 agent 每次讀、改、跑程式碼都要付 token，程式碼越肥越貴。用法是在 Claude Code、Codex 或 Gemini（Antigravity CLI）裡裝 plugin，指定 repo 後在本機頁面勾選要保留的功能，agent 就在 `nanolize-runs/` 底下另開 branch 重寫，不碰原本的 checkout。官方示範的 23 個 repo 全部通過 1,318 項凍結檢查，token 減少幅度從 deepinfer 的 19.8% 到 llama.cpp 只保留部分功能時的 94.8% 不等。這些數字目前只有團隊自己的 README 與技術報告，還沒看到第三方重現。
- **Tech stack**：Python 3.11+ runtime、Claude Code／Codex／Gemini plugin，也能用 `nanolize serve` 當 MCP server
- **上手難度**：中——要先有登入好的 coding agent，Claude Code 與 Gemini runner 還要裝 bubblewrap，重寫整個 repo 的 token 開銷也要先估。

---

### langbot-app/LangBot ★ 20,364 (+282)

[GitHub](https://github.com/langbot-app/LangBot)　·　Python　·　Apache-2.0

- **是什麼**：把 LLM 與 agent 接到聊天平台的開源機器人平台，一套程式碼支援 Discord、Telegram、Slack、LINE、QQ、企業微信、飛書、釘釘等。
- **為什麼值得看**：多數 agent 框架停在「能跑」，要上到 LINE 或企業微信還得自己處理各平台的 API、權限和限速。LangBot 把這層做成有網頁管理介面的平台，可以直接串 Dify、Coze、n8n 或 Langflow 的 agent，也支援 MCP 與外掛。12/4 的 v4.12.0 加入視覺化工作流與排程任務（都還是 Beta），12/8 的 v4.12.1 讓工作區助手能讀上傳的檔案和圖片。
- **Tech stack**：Python、網頁管理介面、外掛系統，可選 PostgreSQL
- **上手難度**：低——有一行安裝腳本與 Docker Compose；升級要注意 v4.12 系列都有資料庫 migration，官方要求先備份 `data/`。

## Notable Releases

### Pydantic AI v2.80.0

[Release Notes](https://github.com/pydantic/pydantic-ai/releases/tag/v2.80.0)

- **重要變更**：修了四則安全公告，最嚴重的是 high 等級的 CVE-2026-148141：`pydantic-ai-harness` 0.24.0 到 0.79.0 的 `PlaywrightBrowser`／`CDPBrowser` 開啟攻擊者能影響的頁面時，可能被誘導連到 egress policy 擋掉的本機與內網位址並讀到回應；另一則是 MCP App 工具在 capability hook 裡加進參數的伺服端憑證，會被送到聊天前端。功能面新增 `max_tool_concurrency`、`ModelFallback(passes=N)`、`AdaptiveReasoning`（依步驟調整 thinking effort）與 `InContextCompaction`。
- **Breaking Changes**：release notes 的 Compatibility Notes 列了多項行為變更，包括 `KeenableSearch(num_results=)` 改名 `max_results`、`PixeltableToolset.similarity_search(idx=)` 改名 `index_name`，Pax 的 agent 名稱與 Logfire scope 從 `clai2` 改為 `pax`。
- **對你的影響**：有用 harness 瀏覽器、MCP App 或 UI adapter 的人直接升級；1.x 使用者可升 1.107.12，修的是其中檔案 URL 那一則。

---

### LangGraph 1.3.0

[Release Notes](https://github.com/langchain-ai/langgraph/releases/tag/1.3.0)

- **重要變更**：最佳化 `stream_mode=messages` 與 subgraph、v2 串流路徑的效能（只掃新的輸入訊息）；沒有 id 的輸入訊息改由 run id 推導 id；修正 v3 run stream 的取消訊息轉送，以及同步串流佔用 `max_concurrency` worker 的問題。
- **Breaking Changes**：langgraph、prebuilt、SDK 與 CLI 全部停止支援 Python 3.10。
- **對你的影響**：還在 Python 3.10 的專案要先鎖在 1.2.x，或趁這次把執行環境升到 3.11 以上。

## 今日收穫

之前以為省 context 的方法主要在 agent 端：壓縮對話、精簡工具輸出、做記憶檢索。nanolize 的思路反過來，直接把 agent 要讀的程式碼變小。兩條路不衝突，但後者等於把「給人讀的程式碼」和「給 agent 讀的程式碼」分開，這個取捨值得觀察它在真實專案裡維護起來如何。

## 參考資料

- [GitHub Trending — daily](https://github.com/trending?since=daily)
- [hindsightai/hindsight — GitHub](https://github.com/hindsightai/hindsight)
- [Vectorize is now Hindsight AI](https://hindsight.ai/blog/vectorize-is-now-hindsight-ai)
- [NVlabs/nanolize — GitHub](https://github.com/NVlabs/nanolize)
- [nanolize 專案頁](https://nvlabs.github.io/nanolize/)
- [langbot-app/LangBot — GitHub](https://github.com/langbot-app/LangBot)
- [LangBot v4.12.1 Release Notes](https://github.com/langbot-app/LangBot/releases/tag/v4.12.1)
- [Pydantic AI v2.80.0 Release Notes](https://github.com/pydantic/pydantic-ai/releases/tag/v2.80.0)
- [GHSA-7rc6-jpf2-2wcw — Pydantic AI 安全公告](https://github.com/pydantic/pydantic-ai/security/advisories/GHSA-7rc6-jpf2-2wcw)
- [LangGraph 1.3.0 Release Notes](https://github.com/langchain-ai/langgraph/releases/tag/1.3.0)

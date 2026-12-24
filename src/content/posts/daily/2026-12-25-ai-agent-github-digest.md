---
title: "AI Agent GitHub Digest — 2026-12-25"
date: 2026-12-25
type: digest
category: daily
tags: [ai-agent, github, open-source, daily, mcp, agent-security, voice-agent]
lang: zh-TW
description: "今天的新 repo 偏向「讓 agent 更安全、更好查」：開 repo 前先掃風險的 agentaudit、給 agent 查預訓練知識的 MCP 知識庫 pretrain-index、以及用語音操作 Mac 的 Dardo"
tldr: "agentaudit 在你打開陌生 repo 前先掃出會自動執行的設定與有風險的 MCP；pretrain-index 把預訓練技術做成可用 MCP 查詢的知識庫；Dardo 用語音加螢幕操作 Mac。今天沒有需要改程式的框架更新。"
series:
  name: "AI Agent GitHub Digest"
  order: 132
---

> :globe: [English version](/posts/daily/2026-12-25-ai-agent-github-digest-en)

## 今日亮點

今天三個 repo 各補 agent 工作流的一個缺口：打開陌生 repo 前的風險檢查、給 agent 查詢的結構化知識，以及不靠 API 的桌面操作。共同點是都把 MCP 或 agent 設定當成一等公民來處理。

## Trending Repos

### Sudhendra/pretrain-index ★ 1.8k

[GitHub](https://github.com/Sudhendra/pretrain-index)　·　TypeScript　·　CC0 1.0

- **是什麼**：一個以 Markdown 為底的預訓練知識庫，收錄技術規格、里程碑配方、診斷手冊與前沿實驗室的硬體與訓練資料，每個主張都標註證據等級。
- **為什麼值得看**：它不是給人讀的清單，而是給 agent 查的：提供 15 個唯讀 MCP 工具（本機 stdio 或遠端 Streamable HTTP）、REST API 與 `AGENTS.md` 使用指南。要讓 agent 回答「某個訓練技巧有沒有被重現過」，可以直接接上去，不必自己爬論文。
- **Tech stack**：Node.js 22 內建 `node:sqlite` + SQLite FTS5 + Hono + Cloudflare Pages/Workers
- **上手難度**：低——接上遠端 MCP 端點就能查；自己架則需要 Node 22.12 以上。內容正確性要自己抽查，README 只說每個主張有證據等級。

---

### abdelrahmanwesamgad/agentaudit ★ 244

[GitHub](https://github.com/abdelrahmanwesamgad/agentaudit)　·　Rust　·　MIT + Commons Clause

- **是什麼**：唯讀的命令列工具，在你用 VS Code、Cursor 或 AI 編碼 agent 打開 clone 下來的 repo 之前，先掃它的設定檔。
- **為什麼值得看**：agent 工具的設定檔（hooks、MCP server、權限、`.vscode/tasks.json`）本身就能自動執行東西，這是打開陌生 repo 的新風險面。它涵蓋 Claude Code、Codex、Cursor、Windsurf、Gemini、Copilot 的設定，分 HIGH／MEDIUM／LOW 回報，不執行任何東西、不連網、不印出密鑰內容，有 HIGH 就以 exit code 1 結束，可放進 CI。
- **Tech stack**：Rust，無第三方依賴
- **上手難度**：低——`brew install` 或下載預編譯執行檔。注意授權是 MIT 加 Commons Clause（不可販售），v0.1.26 之前是純 MIT。

---

### manurueda/dardo ★ 158

[GitHub](https://github.com/manurueda/dardo)　·　Rust　·　MIT

- **是什麼**：macOS 上的語音加螢幕 agent：你說話，它看螢幕、點擊、打字，並確認動作成功。
- **為什麼值得看**：語音辨識在本機跑，「大腦」可換成 Claude 方案、ChatGPT 方案、本機模型或 API key；寄出、刪除、關閉這類動作會先口頭確認，也能被其他 agent 透過 MCP 呼叫。
- **Tech stack**：Rust + ONNX 語音模型 + Claude Code／Codex CLI 後端
- **上手難度**：中——需要 Apple silicon、macOS 14 以上與付費 Claude 方案；README 自述目前只在一台 Mac 上跑過，Windows 與 Linux 版沒有人在真實桌面驗證過。

## Notable Releases

今日無重要框架更新。我查了 Pydantic AI、Claude Code、LangGraph、Mastra、CrewAI 的 release feed：Pydantic AI v2.84.0（12 月 22 日）昨天已收錄；LangGraph 1.3.6 在 12 月 22 日發佈，內容是 TranscriptChannel 的搜尋文字與訊息遺失修正；Claude Code v2.1.358（12 月 24 日）只改了 Windows 上 Git Bash 的 `rm` 檢查；Mastra 與 CrewAI 最近一筆都在 48 小時以前。

## 今日收穫

之前以為 agent 安全的重點在執行時的沙箱，agentaudit 提醒我，風險早在「打開 repo」那一刻就開始了：設定檔就是會被 agent 讀取並執行的指令。檢查要往前移到 clone 之後、開啟之前。

## 參考資料

- [Sudhendra/pretrain-index](https://github.com/Sudhendra/pretrain-index)：MCP 工具數、授權與技術棧（README 自述）
- [abdelrahmanwesamgad/agentaudit](https://github.com/abdelrahmanwesamgad/agentaudit)：掃描範圍、輸出與授權說明
- [manurueda/dardo](https://github.com/manurueda/dardo)：運作方式、需求與驗證範圍（README 自述）
- [Pydantic AI releases](https://github.com/pydantic/pydantic-ai/releases)：v2.84.0 發佈日期
- [Claude Code releases](https://github.com/anthropics/claude-code/releases)：v2.1.358 變更
- [LangGraph releases](https://github.com/langchain-ai/langgraph/releases)：1.3.6 變更
- [GitHub 搜尋 API：2026-12-18 後建立、topic:ai-agent / topic:mcp 的 repo](https://docs.github.com/en/rest/search/search#search-repositories)：星數與授權欄位來源

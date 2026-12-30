---
title: "AI Agent GitHub Digest — 2026-12-26"
date: 2026-12-26
type: digest
category: daily
tags: [ai-agent, github, open-source, daily, sandbox, agent-skills, agno, smolagents]
lang: zh-TW
description: "今天的趨勢集中在「agent 的周邊基礎建設」：給 AI 寫的程式用的輕量沙箱 Monty、把網站流量變成 API 客戶端的 reverse-api-engineer，以及 Gemini 團隊開出來的 skill 庫"
tldr: "Monty 用 Rust 寫了一個不靠容器的 Python 沙箱，OSS 版從現成 pool 取出不到 1 毫秒；reverse-api-engineer 把瀏覽器流量轉成型別化 API 客戶端；Gemini DemoLab 公開四個 agent skill。框架更新方面，smolagents 1.26.2 的 GradioUI 有 breaking change，Agno 3.3.6 加入 DocsKnowledge 與每回合 context。"
series:
  name: "AI Agent GitHub Digest"
  order: 133
---

> :globe: [English version](/posts/daily/2026-12-26-ai-agent-github-digest-en)

## 今日亮點

今天上榜的三個 repo 都不是 agent 本體，而是 agent 周邊的基礎建設：怎麼安全地跑模型寫的程式、怎麼讓 agent 自己把網站變成 API、怎麼把工作流程包成可重用的 skill。框架這邊也有兩個要注意的 release，其中 smolagents 的 `GradioUI` 有 breaking change。

## Trending Repos

### pydantic/monty ★ 10.1k (+281)

[GitHub](https://github.com/pydantic/monty)　·　Rust　·　MIT

- **是什麼**：用 Rust 寫的 Python 沙箱，專門執行 LLM 產生的程式碼，可當 Python、JavaScript／TypeScript 或 Rust 套件安裝。
- **為什麼值得看**：它不用容器隔離，而是讓沙箱裡根本沒有檔案系統、環境變數與網路，只能透過你傳進去的函式與掛載點碰到主機。README 自述 OSS 版從現成 pool 取出一個沙箱不到 1 毫秒，對照沙箱服務約 1500 毫秒（這是專案自己的數字，沒有獨立驗證）。它也是 Pydantic AI Code Mode 底層用的沙箱。
- **Tech stack**：Rust 核心 + Python／npm／crates.io 綁定
- **上手難度**：低——`uv add pydantic-monty` 即可；但它跑的是 Python 子集（見官方 limitations 文件），不是完整 CPython，LLM 寫的程式用到的函式庫不一定都支援。

---

### kalil0321/reverse-api-engineer ★ 11.2k (+1,522)

[GitHub](https://github.com/kalil0321/reverse-api-engineer)　·　Python　·　MIT

- **是什麼**：給它一個網站和目標（例如「抓出所有 Apple 職缺」），它用瀏覽器擷取網路流量，再讓你設定的模型讀 HAR 檔，產出 Python、TypeScript、Go 等語言的 API 客戶端。
- **為什麼值得看**：以前要自己開 DevTools、複製 cURL、手刻客戶端，這裡由 agent 代勞，也有 skill 讓 Claude Code、Codex、Cursor 等工具直接呼叫它。注意資安面：錄下的流量含有該視窗登入網站的 cookie 與 token，而且是否可以拿來呼叫某網站的非公開 API，要自己看該網站的服務條款。
- **Tech stack**：Python CLI + Playwright／Chrome DevTools MCP 或 Vercel agent-browser
- **上手難度**：中——`uv tool install reverse-api-engineer` 就能裝，但 agent 模式要 Node.js 20.19 以上，連自己的 Chrome 還要開遠端偵錯並手動點允許。

---

### google-gemini/demolab ★ 10.0k (+882)

[GitHub](https://github.com/google-gemini/demolab)　·　JavaScript　·　Apache-2.0

- **是什麼**：Gemini 團隊公開的 agent skill 庫，目前有四個：`deep-research`、`gemini-frontend-design`、`nano-banana-parallax`、`research-visuals`。
- **為什麼值得看**：它示範一個團隊怎麼把「做出好看的前端」和「多 agent 研究」寫成可安裝的 skill，並附上評測數字，例如 README 自述 `deep-research` 在數百次盲測中被評審偏好超過 90%。這些數字是官方自己的評測，方法沒有公開細節，參考就好。安裝走 Vercel skills CLI 或 Context7，不限於 Gemini，其他 coding agent 也能裝。
- **Tech stack**：Markdown skill + Node.js（sharp、Playwright 品質檢查）
- **上手難度**：低——`npx skills add google-gemini/demolab --skill deep-research`；部分 skill 綁定 Gemini 的圖像模型，換成別家模型效果要自己試。

## Notable Releases

### smolagents v1.26.2

[Release Notes](https://github.com/huggingface/smolagents/releases/tag/v1.26.2)

- **重要變更**：`GradioUI` 每個瀏覽器 session 各自擁有一個 agent（獨立的記憶、executor 與上傳資料夾）；`launch()` 預設改為 `share=False`；`mcp` extra 釘在 `mcp<2`，因為 mcpadapt 尚未相容 MCP 2.x。
- **Breaking Changes**：有。`GradioUI` 遇到使用遠端沙箱（E2B、Docker、Modal、Blaxel）或自訂 executor 的 agent 會丟 `ValueError`，因為這類 agent 無法逐 session 複製；`agent.save()` 產生的 `app.py` 也不再有模組層級的 `agent`，改成 `create_agent()`。
- **對你的影響**：如果你用 `GradioUI` 包了遠端沙箱 agent，要改成傳入建立 agent 的函式，例如 `GradioUI(lambda: CodeAgent(..., executor_type="e2b"))`；先前在 `GradioUI(agent)` 之前設好的 `agent.state` 也不會再帶進各 session。

---

### Agno v3.3.6

[Release Notes](https://github.com/agno-agi/agno/releases/tag/v3.3.6)

- **重要變更**：新增 `DocsKnowledge`，從文件站根網址或 `llms.txt` 建索引並提供混合搜尋；`Agent(context=...)`／`Team(context=...)` 讓每回合注入的 context 不進歷史、記憶與壓縮；`@tool(output_schema=...)` 可回傳型別化結果，同一份定義可給 Agent、Team 與 MCP server 用；AgentOS 支援評測套件與背景執行。
- **Breaking Changes**：release notes 沒有標示 breaking change，但 PostgreSQL 的頁面同步現在需要直連或 session-pooled 連線，走交易池的部署要檢查。
- **對你的影響**：用 PostgreSQL 搭配連線池跑 AgentOS 的人，升級前先確認連線模式；其他人可以先試 `context=` 把檢索結果放進當回合 prompt，而不污染歷史。

## 今日收穫

之前以為「跑 AI 寫的程式」只能在容器與輕量 VM 之間選，Monty 這種做法是縮小語言本身：不給檔案、網路與環境變數，只留你明確傳入的函式。它不是萬用沙箱，但 agent 常見的「算一下、轉一下資料」工作，也許根本用不到整個作業系統。

## 參考資料

- [pydantic/monty](https://github.com/pydantic/monty)：沙箱設計、延遲數字與安裝方式（README 自述）、MIT 授權與星數
- [kalil0321/reverse-api-engineer](https://github.com/kalil0321/reverse-api-engineer)：運作流程、支援語言、安裝需求與流量含登入資訊的警語
- [google-gemini/demolab](https://github.com/google-gemini/demolab)：四個 skill、評測數字（官方自述）與安裝方式
- [GitHub Trending（今日）](https://github.com/trending?since=daily)：當日新增星數
- [smolagents v1.26.2](https://github.com/huggingface/smolagents/releases/tag/v1.26.2)：GradioUI breaking change 與依賴釘版
- [Agno v3.3.6](https://github.com/agno-agi/agno/releases/tag/v3.3.6)：新功能與 PostgreSQL 連線變更

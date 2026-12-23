---
title: "AI Agent GitHub Digest — 2026-12-24"
date: 2026-12-24
type: digest
category: daily
tags: [ai-agent, github, open-source, daily, coding-agent, mcp, agent-protocol]
lang: zh-TW
description: "今天的新 repo 有 Rust 編碼 agent harness fcode、讓 agent 用一條連結操作應用程式的 PCP、給 agent 用的 3D 引擎 Bob；Pydantic AI 2.84.0 一次拿掉一批舊參數"
tldr: "fcode 用單一 Rust daemon 與事件日誌同步 CLI、TUI 和桌面版；PCP 讓 agent 只靠一條 HTTPS 連結讀寫應用程式；Pydantic AI v2.84.0 搭配 Harness 1.0，移除多個舊參數別名，升級前要先改呼叫端。"
series:
  name: "AI Agent GitHub Digest"
  order: 131
---

> :globe: [English version](/posts/daily/2026-12-24-ai-agent-github-digest-en)

## 今日亮點

今天的共同點是「讓 agent 少裝東西就能用」：fcode 把編碼 agent 縮成一個原生 Rust 程式，PCP 連 SDK 和外掛都不要、一條連結就能接上，Bob 則是一個 1.16 MB 的單檔 3D 引擎。另一邊 Pydantic AI 跟著 Harness 1.0 清掉一批舊參數，是今天唯一需要動手改程式的更新。

## Trending Repos

### ftooling/fcode ★ 349

[GitHub](https://github.com/ftooling/fcode)　·　Rust　·　AGPL-3.0-or-later

- **是什麼**：原生 Rust 的編碼 agent harness，CLI、終端機 TUI、Tauri 桌面版、MCP、ACP 都接在同一個引擎上。
- **為什麼值得看**：多數編碼 agent 是 Node.js 或 Python 迴圈包著 shell 呼叫；fcode 讓單一 daemon 擁有一份只增不改的 SQLite 日誌，各個介面都對著這份日誌同步。檔案寫入用「行號加雜湊」錨點，檔案在讀取後有變動就拒絕寫入，並在改動前自動存檢查點。內建 `/swarm`，由協調者、規劃者、跨模型家族的審查者與 git worktree 工作者組成。啟動時間、記憶體與每秒編輯數都是 README 自己的數字，我沒有重跑。授權是 AGPL，公司內部導入前要先看條款。
- **Tech stack**：Rust、Ratatui、Tauri v2、SQLite
- **上手難度**：中——能自動抓環境變數裡的金鑰或本機 Ollama，但 swarm 與桌面版需要多花時間熟悉

---

### thom-heinrich/piratecontextprotocol ★ 452

[GitHub](https://github.com/thom-heinrich/piratecontextprotocol)　·　Python　·　MIT

- **是什麼**：Pirate Context Protocol（PCP），讓 AI agent 只靠一般 HTTPS 連結就能讀寫你的應用程式，不需要外掛或 SDK。
- **為什麼值得看**：MCP 要 client 端支援，PCP 的前提是「幾乎所有 agent 都能開連結」。你替每條連結決定唯讀或可寫，第一頁會列出可用的資料與動作。README 自己承認它用 GET 來寫入，這在一般網頁安全觀念裡是反面教材，所以只適合測試資料與可控環境；它另外提供 60 分鐘的免註冊臨時工作區，也能把 MCP server 的讀取結果映射成連結。
- **Tech stack**：Python 3.11+、HTTPS／GET 協定、可選 Docker
- **上手難度**：低——`pcp cockpit` 一個指令就有儀表板，但要自己想清楚連結外洩的後果

---

### Bndrwe/bob ★ 3,405

[GitHub](https://github.com/Bndrwe/bob)　·　Python（依 repo 語言標示）　·　MIT

- **是什麼**：給 AI agent 用的 3D 建模、打光與算圖引擎，單一檔案、沒有相依套件。
- **為什麼值得看**：它的設計重點在回饋：每個零件都回傳精簡檢查（是否封閉實體、有沒有破洞、體積、尺寸、幾乎相碰的零件），agent 可以自己發現並修正錯誤；語言規格 `bob spec` 約 1,000 token。README 宣稱比 Blender 快很多，但那是它自己的 31 個零件測試集，不是通用結論。可當 MCP server 用。
- **Tech stack**：單一靜態執行檔、CPU 路徑追蹤、MCP
- **上手難度**：低——把 README 的安裝提示貼給你的 coding agent 即可；macOS 與 Windows 要透過 Docker 或 WSL

---

### web-casa/divemakeup ★ 1,386

[GitHub](https://github.com/web-casa/divemakeup)　·　Go　·　Apache-2.0

- **是什麼**：用 Go 寫、約 30 MB 的跨平台即時語音與螢幕標註桌面助手，定位成 OpenAI Skydive 的開源替代品。
- **為什麼值得看**：預設唯讀，要讓它真的操作電腦得另外開；模型自備金鑰（Qwen、Gemini Live、OpenAI、Ollama），也支援 MCP。Skydive 類的 computer-use 助手最近一週冒出很多開源複製品，這個的差異是把「預設唯讀」寫進設計文件。專案很新，成熟度我沒有評估。
- **Tech stack**：Go、純 CGO=0 建置
- **上手難度**：中——要自備模型金鑰，並在各作業系統授權螢幕錄製與輔助功能

## Notable Releases

### Pydantic AI v2.84.0

[Release Notes](https://github.com/pydantic/pydantic-ai/releases/tag/v2.84.0)

- **重要變更**：Pydantic AI Harness 與 Pax 1.0 隨此版發布；新增 Claude Opus 5.6 與 Sonnet 5.6 支援；離開某次執行的工具會被記錄並拒絕後續呼叫，壓縮對話後也維持撤回狀態；capability 可用 `CompactionSurvival` 決定哪些紀錄撐過壓縮。
- **Breaking Changes**：有。Harness 1.0 移除舊參數別名，傳舊名稱會直接 `TypeError`，例如 `BoxdSandbox(auto_suspend_timeout=)` 改 `idle_timeout`、`ExaAgent(timeout_ms=)` 改以秒為單位的 `timeout`、`Researcher(subagents=)` 改 `sub_agents`；`DynamicWorkflow.reveal()` 改名 `reveal_permanently()` 且沒有別名；Peers API 重做為 `PeerNetwork`，舊的 `PeerConnection`、`PeerInbox` 會 `ImportError`。
- **對你的影響**：有用 Harness 的人，升級前先搜尋這些舊參數名並改掉，尤其單位從毫秒改為秒、從分鐘改為秒的幾個，不會報錯但數字要自己換算。

## 今日收穫

之前以為「讓 agent 連上東西」的主流路線是 MCP 一統，今天看到 PCP 反過來賭「連結」這個最低公約數，fcode 則賭「一個原生程式」。兩者都在減少 agent 端要裝的東西，代價分別是安全模型更粗，以及授權（AGPL）更嚴。

## 參考資料

- [ftooling/fcode](https://github.com/ftooling/fcode)：架構、/swarm 與效能數字的出處（均為 README 自述）
- [thom-heinrich/piratecontextprotocol](https://github.com/thom-heinrich/piratecontextprotocol)：PCP 的連結與 GET 寫入說明
- [Bndrwe/bob](https://github.com/Bndrwe/bob)：Bob 的功能與基準測試說明
- [web-casa/divemakeup](https://github.com/web-casa/divemakeup)：預設唯讀模式與 BYOK 模型說明
- [Pydantic AI v2.84.0 release notes](https://github.com/pydantic/pydantic-ai/releases/tag/v2.84.0)：功能與 breaking changes 清單
- [GitHub 搜尋 API：2026-12-16 後建立、topic:ai-agent / topic:mcp 的 repo](https://docs.github.com/en/rest/search/search#search-repositories)：星數與授權欄位來源

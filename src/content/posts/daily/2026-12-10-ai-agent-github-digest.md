---
title: "AI Agent GitHub Digest — 2026-12-10"
date: 2026-12-10
type: digest
category: daily
tags: [ai-agent, github, open-source, daily, mcp-server, agent-security]
lang: zh-TW
description: "Blender MCP 一週內兩個專案破千星（一 Rust 一 Windows 擴充套件），GemBridge 讓雲端網頁 AI 直接操作你的本機 repo，mekiki 在 agent 裝套件前先攔下錯拼假包；HKUDS 的 Game-Anything 四天 5,615 星，把學習做成 agent 驅動的遊戲"
tldr: "今天的主旋律是 MCP 的落點從「讀資料」走到「操作環境」：兩個 Blender MCP 專案一週內各破千星，GemBridge 用遠端 MCP + OAuth 2.1 把 Claude／Gemini Web 接回本機 repo 並提供回復點，mekiki 則在 agent 執行安裝指令前先驗證套件真偽。框架方面只有 Mastra 1.89.0 一版重要更新（詳見今天的框架更新）。"
series:
  name: "AI Agent GitHub Digest"
  order: 117
---

> :globe: [English version](/posts/daily/2026-12-10-ai-agent-github-digest-en)

## 今日亮點

MCP 生態這週的增量不在又多接一個資料源，而在操作面：Blender 的建模流程、雲端網頁 AI 操作本機檔案、agent 安裝套件前的守門，全部在這幾天出現可用的開源實作，而且星數動能集中在這類「讓 agent 真的動手」的專案。純讀取型的 MCP server 已經不稀奇，競爭點移到權限、回復與驗證。

## Trending Repos

### HKUDS/Game-Anything ★ 5,615（上線 4 天）

[GitHub](https://github.com/HKUDS/Game-Anything)　·　JavaScript / Python　·　MIT

- **是什麼**：把任何想學的東西變成互動遊戲的學習平台，背後是自稱「Agent 原生遊戲平台」的 AGX，由 HKU 的資料科學社群團隊（HKUDS）開源，主打用決策與情境取代死背測驗。
- **為什麼值得看**：星數動能是今天榜上最強（12/6 建立、517 forks），而且它不是又一個遊戲範例庫——設計核心是把知識嵌進遊戲規則：每個選擇即時回饋、重玩調整策略，agent 負責把主題自動轉成可玩的關卡。它押的是「學習內容的生成與判讀交給 agent」這條線，和一般把 LLM 當聊天助手的教育工具切法不同。功能宣稱以 repo README 為準，尚未看到獨立使用報告。
- **Tech stack**：Node.js 20.10+、Python 3.10+，有 CI 與 GameHub（玩家成品投稿區）
- **上手難度**：低——README 有 Quick Start，但遊戲生成品質仍取決於你接的模型，先用內建範例確認迴圈再說。

---

### EL4CTEO/rust-blender-mcp ★ 1,190（上線 7 天）

[GitHub](https://github.com/EL4CTEO/rust-blender-mcp)　·　Rust　·　Apache-2.0

- **是什麼**：用 Rust 寫的 Blender MCP server，讓模型以型別化的工具呼叫操作 Blender 4.2+ 的建模、材質、UV、烘焙、動畫、渲染與匯出，而不是自己寫 Python 腳本去戳 Blender API。
- **為什麼值得看**：設計點在「交易語意」——21 個型別工具、`batch` 一次可跑最多 200 個操作且全有全無、每個變更是一次 undo、回覆附 scene diff、失敗可 rollback，還能渲染並檢查輸出。同一週另一個 Blender MCP（Meshmuse，1,424 星）走的是內嵌擴充套件路線：住在 Blender 視窗裡的 AI 助手、每次變更前先存 checkpoint，Windows 專用、模型可本機可雲端。兩條路線同週破千星，說明「agent 操作專業軟體」的需求是真的，差別在於一個做 MCP server 給外部 client，另一個把助手直接塞進軟體裡。
- **Tech stack**：Rust、Blender 4.2+、crates.io 與 npm 雙發行
- **上手難度**：中——要先有 Blender 4.2+，MCP client 端接好即可；`batch` 的全有全無語意適合長流程操作。

---

### mingzi206-gh/GemBridge ★ 313（上線 4 天，今日仍在更新）

[GitHub](https://github.com/mingzi206-gh/GemBridge)　·　Python　·　MIT

- **是什麼**：讓雲端網頁 AI（Gemini Web、Claude Web、Meta Muse）透過 HTTPS 直接操作你本機 repo 的遠端 MCP 橋樑：原生 `/mcp`（OAuth 2.1 + Bearer）之外還有非同步任務閘道，變更前自動建快照、按鈕一鍵回滾。
- **為什麼值得看**：雲端網頁 AI 跑在隔離 VM 裡，本來碰不到你的 `localhost`，這類橋樑要解決的是連線可達性與權限邊界——GemBridge 只依賴兩個 Python 套件（starlette、uvicorn）、免自備網域、附 loopback 限定的桌面主控台管理 workspace、權限、checkpoint 與配對碼，還能代理你既有的本機 stdio MCP server。對「在瀏覽器用 Claude Web 寫程式、但檔案在本機」的人，這是目前少數把回復點做進介面的方案。
- **Tech stack**：Python 3.11+、starlette + uvicorn、PyPI 發行（`gembridge`）、uvx 一行啟動
- **上手難度**：中低——兩依賴 + `uvx gembridge up`，但要正確理解 OAuth 配對與 workspace 權限模型再對外開埠。

---

### sahenjp/mekiki ★ 129（上線 6 天）

[GitHub](https://github.com/sahenjp/mekiki)　·　Rust　·　MIT

- **是什麼**：在 AI agent 安裝套件之前先攔下錯拼假包的守門工具：MCP server、CLI 與 Agent Skill 三種形式，`mekiki hook` 接在 agent 的安裝指令前面，偵測到 `lodahs` 這類 typosquat 名稱就以 exit code 2 阻擋。
- **為什麼值得看**：coding agent 自動裝套件是供應鏈攻擊最順的路徑——模型可能讀到惡意 README 就照裝。mekiki 的做法是把驗證放在「執行前」：套件真實存在性與安全性檢查、候選 repo 實數據比較（`mekiki compare`）、lockfile 一次審計（`mekiki audit`），過程中不把你的程式碼與秘密送出去。安裝方式也針對 agent 設計（把一段 prompt 貼給 Claude Code／Codex／Cursor 就能自助設定 hook）。星數不大，但問題選得準：agent 越會自己動手，安裝守門越是必要元件。
- **Tech stack**：Rust、crates.io 發行（`mekiki`）、支援 Claude Code／Codex／Cursor
- **上手難度**：低——`cargo binstall mekiki` 後 `mekiki setup --client claude-code` 與 `--hook`。

## Notable Releases

### Mastra @mastra/core 1.89.0

[Release Notes](https://github.com/mastra-ai/mastra/releases/tag/%40mastra%2Fcore%401.89.0)

- **重要變更**：多伺服器 evented run 的 run-level pinning（模型在 run 啟動時定死，不再中途換模型）、Gateway 額度感知 API `fetchCredits()`、Factory boards 改以 phase 定義行為、build logs 分頁 API、可組態的工具核准卡。
- **Breaking Changes**：六項，集中在 `@mastra/client-js` 的 `boardCatalog()` 回傳形狀、`@mastra/factory` 的 `sourceClosed` 與退役 review 工具、`@mastra/evals` 匯入路徑、playground UI 的 credits slot（詳見今天的[框架更新文章](/posts/daily/2026-12-10-framework-mastra-core-v1.89.0)）。
- **對你的影響**：在用 Mastra 且是多副本部署的話，這版值得升（修的是靜默換模型）；單機使用可直接升，只需處理上述 Factory／UI 的相容點。

## 今日收穫

我以前以為 MCP server 的競爭點是誰的工具多。今天榜上的三個 MCP 專案（Blender 的交易語意、GemBridge 的快照回滾、mekiki 的安裝守門）比的是同一件事的不同側面：agent 能動手之後，回復、權限與驗證才是產品。工具數量已經不是門檻，敢把操作權交出去的設計才是。

## 參考資料

- [GitHub：HKUDS/Game-Anything（README 與 AGX 平台說明）](https://github.com/HKUDS/Game-Anything)
- [GitHub：EL4CTEO/rust-blender-mcp（21 個型別工具與批次交易）](https://github.com/EL4CTEO/rust-blender-mcp)
- [GitHub：liebridunin1973/meshmuse（內嵌 Blender 的 MCP 助手）](https://github.com/liebridunin1973/meshmuse)
- [GitHub：mingzi206-gh/GemBridge（遠端 MCP 橋樑與回滾設計）](https://github.com/mingzi206-gh/GemBridge)
- [GitHub：sahenjp/mekiki（安裝守門 hook 與 lockfile 審計）](https://github.com/sahenjp/mekiki)
- [GitHub Release：Mastra December 9, 2026（@mastra/core@1.89.0）](https://github.com/mastra-ai/mastra/releases/tag/%40mastra%2Fcore%401.89.0)

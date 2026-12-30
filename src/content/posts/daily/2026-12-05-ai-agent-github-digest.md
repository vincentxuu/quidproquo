---
title: "AI Agent GitHub Digest — 2026-12-05"
date: 2026-12-05
type: digest
category: daily
tags: [ai-agent, github, open-source, daily, agent-security, mcp-server, claude-code]
lang: zh-TW
description: "今天 trending 榜上的新面孔有個共同主題：怎麼讓 agent 做得快又不失控——一支掃描器連 agent 自己的設定檔都查，一套專案板把「agent 不能自己結案」寫成硬規則"
tldr: "safe-anything 和 clara 同一週出現，提醒安全破口常常是 agent 的設定檔本身而不是模型被騙；forma 用 1.7MB 的純 Rust 引擎取代 953MB 的 headless Blender 給 agent 用；Claude Code v2.1.336 補齊企業控制台的 base URL 與 IdP 登入設定。"
series:
  name: "AI Agent GitHub Digest"
  order: 112
---

> :globe: [English version](/posts/daily/2026-12-05-ai-agent-github-digest-en)

## 今日亮點

今天幾個新面孔湊在一起，主題意外一致：怎麼讓 agent 做得又快又不失控。safe-anything 掃程式碼之外也掃 agent 自己的設定——`.mcp.json` 裡的密鑰、pipe 到 `sh` 的 hook；clara 把「agent 不能自己把工作標記完成、不能換審核人」寫成硬規則而不是留給 prompt 自律；unprompted 專門攔截 agent 寫網頁時收斂到同一種統計平均審美；forma 則是另一條線——用 1.7MB 的純 Rust 引擎取代 agent 原本要背的 953MB headless Blender。

## Trending Repos

### forma ★7,334（上線僅 2 天）

[GitHub](https://github.com/wrong-nebula/forma)　·　Rust　·　GPL-3.0

- **是什麼**：用純 Rust 重寫一套給 AI agent 用的 headless 3D 建模引擎，取代 agent 原本拿 Python `bpy` 操控 Blender 的做法。
- **為什麼值得看**：作者拿同一組模型跨 9 個 lab 測過：`bpy` 路線要裝 953MB 還要等 1.3 秒冷啟動，forma 原生二進位只有 1.7MB、冷啟動 15 毫秒，MCP tool schema 只佔 900 token。對一次要開很多 agent session 跑 CAD 的場景，省下的是啟動時間和 context 預算，不是單純跑得快。
- **tech stack**：純 Rust 幾何核心 + CLI/WASM + 4 工具 MCP server
- **上手難度**：低——`npx forma-3d` 或 `cargo build --release` 都能跑，不需要 GPU

---

### safe-anything ★1,003（上線 12 天）

[GitHub](https://github.com/erkamyaman/safe-anything)　·　Rust　·　MIT

- **是什麼**：同時掃「你的程式碼」和「你的 AI agent 設定」的安全掃描器——SQL injection、洩漏的密鑰照掃，另外也檢查 `.mcp.json` 裡的 token、hook 裡 pipe 到 `sh` 的 curl、能讀 `~/.ssh` 的 skill。
- **為什麼值得看**：多數靜態分析工具只看程式碼本身，這支把「agent 設定檔可能是攻擊面」當一等公民處理——測資直接拿 OWASP Juice Shop 加一組踩過常見坑的 agent 設定下去跑，1,195 個檔案 0.03 秒找出 67 個問題。
- **tech stack**：100% Rust，110 條規則、9 種語言、15 種 lockfile 格式
- **上手難度**：低——`cargo install safe-anything` 或 `npx safe-anything .`，沒有 config、沒有帳號、不上傳

---

### clara ★835（上線 8 天）

[GitHub](https://github.com/sherwinvishesh/clara)　·　TypeScript　·　Apache-2.0

- **是什麼**：給「人與 coding agent 混編團隊」用的專案管理工具，看板直接是 repo 裡的一堆 Markdown，人用 CLI 或網頁板，agent 走 MCP 認領票、在自己的 git worktree 裡做完再交回審核。
- **為什麼值得看**：它把「agent 不能自己把自己的工作標記完成、不能換審核人」寫成硬規則，而不是留給 prompt 自律；交票時還會自動寫一份這次改了什麼、問了什麼問題的筆記，連到票和程式碼，下一個對話不用重新交代一次。
- **tech stack**：Node 22+、19 個 MCP tool、支援 Jira／Linear／GitHub Issues 等 7 種匯入
- **上手難度**：中——「看板即 Markdown」的概念要適應一下，但沒有 server、沒有資料庫、本機跑完就有

---

### unprompted ★641（上線 5 天）

[GitHub](https://github.com/mocasus/unprompted)　·　JavaScript　·　MIT

- **是什麼**：專門抓「AI 寫的網頁都長一樣」的工具——紫粉漸層、發光光球、四角閃光徽章、三張一模一樣的圓角卡片，用 67 條規則的 filter 剔除，再用 7 種風格範本（含 Tailwind v4／shadcn 版）補上真正的視覺方向。
- **為什麼值得看**：市面上多數「AI 設計系統」只做「給範本」這一半，這個多做了「先過濾掉 agent 的統計平均審美」那一半——它甚至連文案的陳腔濫調（「這不只是個小修補」式的對照句）和沒量過的效能數字都抓。
- **tech stack**：Node.js 零相依 CLI + 5-tool MCP server + Tailwind v4／shadcn exporter
- **上手難度**：低到中——CLI 和 pre-commit hook 直接掛，要客製視覺方向就要寫或抽一份 `DESIGN.md`

## Notable Releases

### Claude Code v2.1.336

[Release Notes](https://github.com/anthropics/claude-code/releases/tag/v2.1.336)

- **重要變更**：由 Anthropic Enterprise Admin Console 管理的機構，現在能從控制台直接套用 hooks 和 status line，幫 Bedrock／Vertex／Foundry 連線指定自訂 base URL，也能透過 identity provider 登入 Bedrock proxy；`/help` 的指令清單加了搜尋；mods 多了 `$.process.open`（長駐子程序）和 `view.isScrolledBack`。
- **Breaking Changes**：無——這批以新增功能與修復為主，沒有列出會改變既有行為的項目。
- **對你的影響**：不是用企業控制台登入的話基本不受影響；如果你在管機構帳號，這批把自訂 base URL 和 IdP 登入選項補齊了，值得盡快升級。

## 今日收穫

之前以為「agent 安全」主要在講 prompt injection 或資料外洩，但 safe-anything 和 clara 同一週出現提醒我：更常見的破口其實是「agent 的設定檔本身」——一個預先核准的 Bash 權限、一支 pipe 到 `sh` 的 hook、一個沒人審的 commit，都比模型被騙更容易被忽略，也更容易被一支掃描器當場抓到。

## 參考資料

- [forma — GitHub](https://github.com/wrong-nebula/forma)
- [safe-anything — GitHub](https://github.com/erkamyaman/safe-anything)
- [clara — GitHub](https://github.com/sherwinvishesh/clara)
- [unprompted — GitHub](https://github.com/mocasus/unprompted)
- [Claude Code v2.1.336 Release Notes](https://github.com/anthropics/claude-code/releases/tag/v2.1.336)

---
title: "工具推薦｜Graphvein — 讓 Coding Agent 不用 grep 就看懂呼叫關係"
date: 2026-12-01
category: daily
type: digest
tags: [ai-agent, tool, daily, mcp-server]
lang: zh-TW
description: "Graphvein 在本機把程式碼庫解析成一份確定性的呼叫關係圖，coding agent 透過唯讀 MCP server 直接查路由、呼叫者與資料表，不經 LLM、不送出程式碼"
tldr: "Graphvein 是一個本機 CLI，把程式碼庫解析成路由、呼叫鏈、資料表的確定性索引，agent 透過唯讀 MCP server 查詢。安裝：go install github.com/graphvein/graphvein/cmd/graphvein@latest。解決了 agent 只能靠 grep 猜呼叫關係、常常猜錯或漏看的問題。"
series:
  name: "AI Tool of the Day"
  order: 95
---

> :globe: [English version](/posts/daily/2026-12-01-tool-graphvein-en)

## 工具資訊

| 項目 | 值 |
|---|---|
| 名稱 | Graphvein |
| 類型 | CLI ／ 唯讀 MCP server（程式碼呼叫關係索引） |
| GitHub | [graphvein/graphvein](https://github.com/graphvein/graphvein) |
| Stars | 2（2026-11-30 查核時，preview v0.2.1，11 月 26 日才在 Hacker News Show HN 公開） |
| 語言 | Go |
| 授權 | Apache-2.0 |
| 安裝 | `go install github.com/graphvein/graphvein/cmd/graphvein@latest`（或下載 release 的單一執行檔） |

## 解決什麼問題

你有沒有讓 coding agent 做過「這個 API 改了回傳格式，前端哪裡會壞」這種問題？多數時候 agent 只能用 grep 在整個 repo 裡搜尋路由字串或函式名，猜哪段程式碼在呼叫它，猜錯了就漏改，猜太廣又把一堆無關結果塞進 context。路由、呼叫者、資料表之間的關係明明是程式碼裡寫死的事實，agent 卻只能用字串比對去逼近。

Graphvein 把這層關係變成一份確定性的圖：`graphvein index` 在本機解析程式碼（支援 Express、FastAPI、Next.js App Router、Go 的 `net/http`／chi／gin、Axum 等路由框架，以及 Prisma、Drizzle、SQLModel、GORM 等 ORM 的資料表定義），存成一份索引；`graphvein mcp` 再把這份索引包成唯讀 MCP server，讓 agent 直接問「誰呼叫這條路由」「這張表被哪些程式碼讀寫」「改這個函式會影響到哪裡」，拿到的是帶著信心標記（精確比對、推論、未知）的結構化答案，不是字串比對的猜測。整個過程不經 LLM、不開對外連線——README 寫得很直白：除了你自己設定要連的資料庫或測試環境，它不送出任何東西。

適合場景：讓 agent 改動 API 前先確認影響範圍、追一條資料從前端一路查到資料表、把前後端拆在兩個 repo 時確認誰在呼叫誰。

```diagram
title: Graphvein 幫 Coding Agent 查呼叫關係
desc: Graphvein 在本機把程式碼庫解析成一份索引，coding agent 透過唯讀的 MCP server 直接查詢路由、呼叫者與資料表，不用 grep 整個 repo，程式碼也不會被送到任何伺服器。
caption: 簡化示意：graphvein serve 開的本機 Web UI、Postgres 索引選項與跨 repo 的 project 模式省略。
---
<svg viewBox="0 0 680 260">
  <path class="dg-line" d="M120 132H140" marker-end="url(#arrow)"/>
  <path class="dg-line" d="M270 132H290" marker-end="url(#arrow)"/>
  <path class="dg-line" d="M400 132H420" marker-end="url(#arrow)"/>
  <path class="dg-line" d="M540 132H560" marker-end="url(#arrow)"/>

  <rect class="dg-box" x="20" y="100" width="100" height="64" rx="6"/>
  <text class="dg-label" x="70" y="122" text-anchor="middle" dominant-baseline="central">你的程式碼庫</text>
  <text class="dg-sub" x="70" y="144" text-anchor="middle" dominant-baseline="central">一或多個 repo</text>

  <rect class="dg-box" x="140" y="100" width="130" height="64" rx="6"/>
  <text class="dg-label" x="205" y="122" text-anchor="middle" dominant-baseline="central">graphvein index</text>
  <text class="dg-sub" x="205" y="144" text-anchor="middle" dominant-baseline="central">本機解析</text>

  <rect class="dg-box dg-box--store" x="290" y="100" width="110" height="64" rx="6"/>
  <text class="dg-label" x="345" y="122" text-anchor="middle" dominant-baseline="central">索引儲存</text>
  <text class="dg-sub" x="345" y="144" text-anchor="middle" dominant-baseline="central">本機 SQLite</text>

  <rect class="dg-box dg-box--accent" x="420" y="100" width="120" height="64" rx="6"/>
  <text class="dg-label" x="480" y="122" text-anchor="middle" dominant-baseline="central">graphvein mcp</text>
  <text class="dg-sub" x="480" y="144" text-anchor="middle" dominant-baseline="central">唯讀，14 工具</text>

  <rect class="dg-box" x="560" y="100" width="100" height="64" rx="6"/>
  <text class="dg-label" x="610" y="122" text-anchor="middle" dominant-baseline="central">Coding Agent</text>
  <text class="dg-sub" x="610" y="144" text-anchor="middle" dominant-baseline="central">Claude Code 等</text>

  <line class="dg-rule" x1="20" y1="196" x2="660" y2="196"/>
  <text class="dg-tag" x="20" y="220" dominant-baseline="central">圖例</text>
  <rect class="dg-box dg-box--accent" x="72" y="212" width="16" height="16" rx="3"/>
  <text class="dg-small" x="96" y="220" dominant-baseline="central">本篇推薦的 MCP server</text>
  <rect class="dg-box dg-box--store" x="300" y="212" width="16" height="16" rx="3"/>
  <text class="dg-small" x="324" y="220" dominant-baseline="central">資料儲存</text>
</svg>
```

## 快速上手

### 安裝

```bash
# 需要 Go 1.21 以上（版本不夠會自動下載所需的 toolchain）
go install github.com/graphvein/graphvein/cmd/graphvein@latest

# 或不想裝 Go：從 release 下載對應系統的執行檔，解壓後加進 PATH
# https://github.com/graphvein/graphvein/releases/latest
graphvein version
```

### 基本用法

```bash
# 在專案根目錄建索引（索引存在使用者層級的 store，不會寫進 repo）
graphvein index

# 問問題：誰呼叫這條路由？
graphvein callers 'GET /api/items' --json

# 開本機 Web UI 瀏覽架構、路由、資料表（僅本機 loopback）
graphvein serve
```

### 接進 Claude Code

```bash
claude mcp add graphvein -- graphvein mcp /path/to/repo
```

或在 repo 根目錄提交一份專案層級的 `.mcp.json`：

```json
{
  "mcpServers": {
    "graphvein": {
      "command": "graphvein",
      "args": ["mcp", "/path/to/repo"]
    }
  }
}
```

接上之後 agent 會拿到 `callers`、`impact`、`chain`、`table`、`endpoint` 等 14 個唯讀工具，直接查呼叫關係，不用自己 grep。

## 與現有工具的比較

| | Graphvein | 純 grep／ripgrep | LLM 讀完整個 repo 回答 |
|---|---|---|---|
| 答案帶信心標記（精確／推論／未知） | ✓ | ✗ | 部分（會自信地猜錯） |
| 不經 LLM、不開對外連線 | ✓ | ✓ | ✗（通常要送出程式碼） |
| 看得到資料表讀寫關係 | ✓ | 需自己拼字串 | 視 context 塞不塞得下 |
| 跨前後端兩個 repo 連結呼叫鏈 | ✓（project 模式） | ✗ | 視 context 塞不塞得下 |
| 有量化的正確率證據 | ✓（README 附精確率／召回率數字） | — | — |

## 注意事項

- **preview 階段，別當成完整工具**：v0.2.1 還在 preview，README 自己列了「known gaps」——MySQL／SQL Server／CockroachDB 的資料表事實只是對應，沒有像 Postgres 一樣對照真實資料庫目錄驗證過；動態呼叫（例如組字串拼出來的 URL）目前不解析。
- **沒有程式碼簽章**：release 的執行檔沒有簽章，macOS Gatekeeper 跟 Windows SmartScreen 會跳警告；README 附了解除方法（`xattr -d com.apple.quarantine` 或用 `go install` 自己編譯）。
- **只支援特定框架**：路由解析目前覆蓋 Express、FastAPI、Next.js App Router、Go 幾個常見框架與 Axum；不在清單上的框架（例如用自訂 middleware 包裝的路由）可能解析不出來，查詢結果會標成「未知」而不是假裝解析成功。

## 今日收穫

以前以為「讓 agent 看懂程式碼架構」只能靠塞更多 context 或等 agent 自己 grep 幾輪湊出答案，Graphvein 提醒了一件事：呼叫關係本來就是程式碼裡的確定性事實，用解析器一次算出來存成索引，比每次都讓 LLM 重新猜一遍更快、更準，也更省 token。

## 參考資料

- [graphvein/graphvein — GitHub](https://github.com/graphvein/graphvein)
- [Graphvein README：Install 與 MCP 章節](https://github.com/graphvein/graphvein/blob/main/docs/cli/mcp.md)
- [Graphvein 的量化證據：route-to-caller 連結精確率、呼叫綁定、MCP 工具對 benchmark 正確率的影響](https://github.com/graphvein/graphvein/blob/main/docs/evidence/benchmark/results-2026-11-24.md)
- [Show HN: Graphvein – Trace calls to handlers and tables across repos, no LLM](https://news.ycombinator.com/item?id=50656925)
- [Graphvein ships read-only MCP server that traces routes, handlers and tables without an LLM — mcpserverhub.com](https://mcpserverhub.com/blog/graphvein-ships-read-only-mcp-server-that-traces-routes-9f2f32)

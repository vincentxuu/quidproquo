---
title: "工具推薦｜MCPXray — 量出每個 MCP server 吃掉多少 context 的本機分析器"
date: 2026-12-22
category: daily
type: digest
tags: [ai-agent, tool, daily, cli-tool]
lang: zh-TW
description: "MCPXray 掃描 VS Code、Cursor、Claude Code 等用戶端的 MCP 設定，估算每個 server 與每個工具佔用的 token，並檢查明文祕密與重複工具名稱；上線第二天 5 顆星，我只讀過 README、沒有實際執行"
tldr: "MCPXray 是本機的 MCP token 分析器，提供 CLI 與 VS Code 擴充，估算每個 MCP server 的工具 schema 佔掉多少 context，並找出明文祕密與重複的工具名稱。安裝：npx @k1yr5/mcpxray。專案才一天、5 顆星；本篇只讀了 README，沒有實際執行。"
series:
  name: "AI Tool of the Day"
  order: 110
---

> :globe: [English version](/posts/daily/2026-12-22-tool-mcpxray-en)

## 工具資訊

| 項目 | 值 |
|---|---|
| 名稱 | MCPXray（VSForce/mcpxray） |
| 類型 | CLI + VS Code 擴充 |
| GitHub | [VSForce/mcpxray](https://github.com/VSForce/mcpxray) |
| Stars | 5（2026-12-21 建立，上線第二天） |
| 語言 | TypeScript（README 描述有 core、cli、vscode 三個套件） |
| 授權 | MIT（依 README 的授權標示；本次無法用 GitHub API 另行確認） |
| 安裝 | `npx @k1yr5/mcpxray` |

## 解決什麼問題

你的 coding agent 掛了六七個 MCP server，回應卻變慢、也變健忘，你很難說出是哪一個拖累。原因之一是每個啟用中的 server 都會把完整的工具定義（名稱、描述、輸入 schema）放進每一輪的 prompt。README 的說法是，連上 6 到 10 個 server，還沒打字就先用掉 15k 到 50k token。這個數字是作者的估計，我沒有驗證。

MCPXray 先找出本機各用戶端的 MCP 設定檔，再算出每個 server、每個工具佔了多少 token，並對照 128k、200k 或 1M 的 context 視窗。它也會找明文寫在設定檔裡的祕密、跨 server 重複的工具名稱、指向不存在檔案的本機路徑，以及超過 800 token 的肥大工具描述。

適合場景：裝了一堆 MCP 想瘦身、想在分享設定前確認沒有洩漏金鑰，或想依專案切換不同的 server 組合。

## 快速上手

### 安裝

```bash
# 不需要安裝，直接用 npx
npx @k1yr5/mcpxray
```

### 基本用法

```bash
# 預設：唯讀的靜態掃描，不會啟動任何外部行程
npx @k1yr5/mcpxray

# 用 JSON-RPC tools/list 連到各 server，取得精確的工具 schema
npx @k1yr5/mcpxray --live

# 輸出去除路徑與祕密的 SVG 預算卡
npx @k1yr5/mcpxray --live --svg mcp-budget.svg

# 沒有 MCP 設定也能先看範例
npx @k1yr5/mcpxray --demo
```

### 進階用法

```bash
# 指定 context 視窗、指定設定檔、輸出機器可讀的報告
npx @k1yr5/mcpxray --context 1m --config ./.mcp.json --json
```

VS Code 擴充（`k1yr5.mcpxray`）多了一個「Switchboard」：可以逐一開關 server，也能存成命名的 Profile（README 舉例 Minimal、Frontend、Database）。每次改設定都會先留 `.mcpxray.bak` 備份，被關掉的項目搬到 `_disabled_mcpServers` 之類的欄位，設定內容不會遺失。

## 與現有工具的比較

README 沒有提供跟其他工具的對照，下表是依性質整理，不是實測：

| | MCPXray | 12-17 介紹的 mcp-doctor | 自己手動數 token |
|---|---|---|---|
| 主要問題 | token 成本與祕密外洩 | 設定錯誤與握手是否成功 | 無 |
| 逐工具 token 估算 | 有 | 沒有（依該篇所述） | 要自己算 |
| 明文祕密檢查 | 有 | 以該篇內容為準 | 靠肉眼 |
| 開關 server 與 Profile | 有（VS Code） | 無 | 手改 JSON |

兩者互補：mcp-doctor 回答「設定能不能通」，MCPXray 回答「通了之後值不值得」。

## 注意事項

- **`--live` 會啟動你的 MCP server**：預設的靜態掃描不啟動任何行程，但 `--live` 與 VS Code 的 Live X-Ray 會為了取得 schema 啟動各 server，每個有逾時（預設 6000 毫秒）。在不信任的設定檔上先別開。
- **會改你的設定檔**：Switchboard 切換時會直接寫入設定。README 說明會先建立備份，但第一次用先自己另存一份比較穩。
- **專案只有一天**：2026-12-21 才建立，沒有穩定性紀錄。token 數字是估算，不同模型的 tokenizer 不同，拿來比大小可以，不要當帳單。
- **本篇未實測**：以上全部來自 README，我沒有執行過，也沒有檢查它的祕密偵測規則有多完整。

## 今日收穫

我以前把 MCP server 當成「裝了就多一個能力」，沒想過它是每一輪都要付費的固定成本。這個工具把成本攤成逐工具的數字，讓「該不該留這個 server」變成可以討論的事，而不是憑感覺。

## 參考資料

- [GitHub：VSForce/mcpxray（README：功能、快速上手、CLI 選項、安全模型、授權標示）](https://github.com/VSForce/mcpxray)
- [本站：工具推薦 mcp-doctor（2026-12-17）](/posts/daily/2026-12-17-tool-mcp-doctor)

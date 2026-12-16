---
title: "工具推薦｜mcp-doctor — 不用開 Claude 就能檢查 MCP 設定檔與 server 握手的零依賴 CLI"
date: 2026-12-17
category: daily
type: digest
tags: [ai-agent, tool, daily, cli-tool]
lang: zh-TW
description: "mcp-doctor 掃描 Claude Desktop、Cursor、VS Code、Claude Code、Windsurf 的 MCP 設定，靜態找出常見設定錯誤，並可實際跑一次 initialize 與 tools/list 握手；MIT、零依賴，上線第二天 2 顆星，我只讀過原始碼、沒有實際執行"
tldr: "mcp-doctor 是一個零依賴的 Node.js CLI，檢查各家 MCP client 的設定檔，並可用 --probe 對 stdio server 實際跑 initialize 與 tools/list 握手。安裝：git clone 後 npm link（尚未發佈到 npm）。專案才一天、只有一個 commit、2 顆星；本篇只讀了原始碼，沒有實際執行。"
series:
  name: "AI Tool of the Day"
  order: 106
---

> :globe: [English version](/posts/daily/2026-12-17-tool-mcp-doctor-en)

## 工具資訊

| 項目 | 值 |
|---|---|
| 名稱 | mcp-doctor（amadsyed294-sys/mcp-doctor） |
| 類型 | CLI（另匯出 JavaScript API） |
| GitHub | [amadsyed294-sys/mcp-doctor](https://github.com/amadsyed294-sys/mcp-doctor) |
| Stars | 2（2026-12-16 建立，上線第一天） |
| 語言 | JavaScript（Node.js 18 以上，無執行期依賴） |
| 授權 | MIT（LICENSE 檔） |
| 安裝 | `git clone https://github.com/amadsyed294-sys/mcp-doctor.git && cd mcp-doctor && npm link` |

## 解決什麼問題

你把一個 MCP server 加進設定檔，重開 client，工具清單卻是空的。client 通常只告訴你「連不上」，不會說原因：是 `npx` 不在 PATH，是把參數整串塞進了 `command`，是 `GITHUB_TOKEN` 還留著 `YOUR_TOKEN` 這種佔位字串，還是 server 在 stdout 印了 log 把 JSON-RPC 弄壞。

mcp-doctor 把這件事拆成兩層。第一層是靜態檢查：讀設定檔，驗 JSON 語法、`mcpServers` 與 VS Code `servers` 兩種格式、`command` 能不能在 PATH 解析、`command` 裡是不是夾了參數、`cwd` 存不存在、URL 格式、環境變數是否為空、佔位字串或沒展開的 `${TOKEN}`。第二層是動態探測：加上 `--probe`，它會真的把 server 啟動，送出 `initialize`、`notifications/initialized`、`tools/list`，量啟動時間，crash 時抓 stderr，並檢查每個 tool 的 `name`、`description` 與 `inputSchema`；遠端 HTTP/SSE 端點則檢查連不連得到、要不要認證。

適合的場景：自己寫 MCP server 時在 CI 跑一次握手測試（`--json` 輸出、結束碼 0／1／2 固定）；或是換電腦、換 client 後一次檢查所有設定。

## 快速上手

### 安裝

```bash
# 目前沒有發佈到 npm，README 的安裝方式是 clone 後 link
git clone https://github.com/amadsyed294-sys/mcp-doctor.git
cd mcp-doctor
npm link

# 或不 link，直接用 node 跑
node bin/mcp-doctor.js --help
```

### 基本用法

```bash
# 找出本機所有 MCP 設定檔
mcp-doctor discover

# 靜態檢查（沒給路徑就自動探索）
mcp-doctor check

# 靜態檢查 + 實際握手
mcp-doctor check ./.mcp.json --probe

# 直接探測單一 stdio server
mcp-doctor probe node ./my-mcp-server.js
```

README 示範的輸出長這樣（節錄）：

```text
  PASS   filesystem [stdio] npx -y @modelcontextprotocol/server-filesystem .
         Live probe OK: secure-filesystem-server@0.2.0 · 11 tools · 312ms
  WARN   github [stdio] npx -y @modelcontextprotocol/server-github
         ! [PLACEHOLDER_ENV_VALUE] Environment variable "GITHUB_TOKEN" ... looks like a placeholder
```

### 進階用法

```js
import { validateConfigFile, probeStdioServer } from 'mcp-doctor';

const report = validateConfigFile('.mcp.json');
if (report.valid) {
  const probe = await probeStdioServer(report.servers[0], { timeoutMs: 5000 });
  console.log(probe.tools);
}
```

CI 場景用 `mcp-doctor check .mcp.json --probe --json`，依結束碼判斷紅綠。

## 與現有工具的比較

| | mcp-doctor | client 內建的 MCP 狀態頁 | 手動用 MCP Inspector |
|---|---|---|---|
| 跨 client 一次掃描 | ✓（5 種 client 加專案 `.mcp.json`） | ✗（各 client 各看各的） | ✗（一次連一個 server） |
| 開 client 前就能檢查 | ✓ | ✗ | ✓ |
| 靜態設定錯誤提示（佔位字串、args 塞進 command） | ✓ | 多半只顯示失敗 | ✗ |
| 逐一檢查 tool 的 inputSchema | ✓ | ✗ | 可手動看 |
| CI 用的 JSON 輸出與結束碼 | ✓ | ✗ | 依版本而定 |
| 互動式呼叫 tool | ✗ | ✗ | ✓ |

這張表的 mcp-doctor 欄來自 README 與原始碼；另外兩欄是一般性描述，我沒有在同一份設定上實測對照。

## 注意事項

- **我沒有實際執行它**：這次 routine 的環境擋下了執行外部 clone 下來的程式碼，所以本篇的功能與錯誤代碼（例如 `PLACEHOLDER_ENV_VALUE`、`COMMAND_CONTAINS_ARGS`、`PROBE_TIMEOUT`）都是讀 `src/validator.js`、`src/probe.js` 與 README 得到的。倉庫帶有 `node --test` 測試與一個 mock MCP server，自己裝的時候先跑 `npm test`。
- **`--probe` 會執行設定檔裡的指令**：原始碼用 `spawn(server.command, server.args, { env: { ...process.env, ...server.env } })` 啟動 server，並把你目前的環境變數一起傳進去。只對你信任的設定跑 `--probe`，別拿來檢查別人給你的 `.mcp.json`。
- **太新、太小**：2026-12-16 才建立、只有一個 initial commit、2 顆星，版本 0.1.0；介面與錯誤代碼都可能改，也還沒有外部使用者驗證過。
- **只有靜態與握手層**：它不測 tool 呼叫的結果對不對，也不檢查 server 的安全性。

## 今日收穫

我原本把「MCP 接不起來」當成 client 的問題，要重開、看日誌才知道。這個工具的切法提醒我：多數失敗發生在 client 啟動 server 之前——設定本身就有錯——而這一段完全可以不靠 client 驗證。把「設定正確」和「協定正確」拆成兩個可以各自在 CI 跑的檢查，比等 client 報錯更早抓到問題。

## 參考資料

- [GitHub：amadsyed294-sys/mcp-doctor（README：功能、安裝、用法、授權）](https://github.com/amadsyed294-sys/mcp-doctor)
- [mcp-doctor 原始碼：src/validator.js（靜態檢查規則與錯誤代碼）](https://github.com/amadsyed294-sys/mcp-doctor/blob/main/src/validator.js)
- [mcp-doctor 原始碼：src/probe.js（stdio 握手與 tool schema 檢查）](https://github.com/amadsyed294-sys/mcp-doctor/blob/main/src/probe.js)
- [Model Context Protocol 官方文件](https://modelcontextprotocol.io/)

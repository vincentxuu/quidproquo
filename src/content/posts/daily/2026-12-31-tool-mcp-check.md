---
title: "工具推薦｜mcp-check — 把 MCP server 的契約、schema 與 token 預算變成 CI 閘門"
date: 2026-12-31
category: daily
type: digest
tags: [ai-agent, tool, daily, cli-tool]
lang: zh-TW
description: "mcp-check 是 Go 寫的零依賴 CLI，對 MCP server 做握手、schema、metadata 與 token 預算檢查，可選安全 fuzz，輸出 SARIF／JUnit 給 CI；專案才 1 顆星，本篇只讀 README，沒有實際執行"
tldr: "mcp-check 是一個 Go CLI，替 MCP server 做契約測試、schema 驗證、stdout 污染偵測與 token 預算審計，可輸出 SARIF 或 JUnit 接進 CI。安裝：go install github.com/ivaldesb/mcp-check/cmd/mcp-check@latest。專案只有 1 顆星、版本 v0.6.2，本篇只讀 README，沒有實際執行。"
series:
  name: "AI Tool of the Day"
  order: 113
---

> :globe: [English version](/posts/daily/2026-12-31-tool-mcp-check-en)

## 工具資訊

| 項目 | 值 |
|---|---|
| 名稱 | mcp-check（ivaldesb/mcp-check） |
| 類型 | CLI（另附 GitHub Action） |
| GitHub | [ivaldesb/mcp-check](https://github.com/ivaldesb/mcp-check) |
| Stars | 1（2026-12-31 讀到的頁面數字，專案 2026-12-30 才建立） |
| 語言 | Go |
| 授權 | MIT（依 README 與 GitHub 頁面標示） |
| 安裝 | `go install github.com/ivaldesb/mcp-check/cmd/mcp-check@latest` |

## 解決什麼問題

你寫了一個 MCP server，在自己的 Claude Code 上跑得好好的，發給別人卻出事：stdout 混進一行 debug log，JSON-RPC 就壞了；某個工具的 `inputSchema` 少了 `items`，換個客戶端就報錯；工具描述寫得太長，光是載入工具清單就吃掉一大塊 context。這些問題用手動試很難穩定重現，也沒人在 CI 裡擋。

mcp-check 把 MCP server 當黑箱啟動（stdio 或 Streamable HTTP），依序做三段：握手與傳輸檢查、schema／metadata／token 檢查、可選的安全 fuzz。每個發現都有規則編號與嚴重度，用退出碼告訴 CI 過不過。README 自稱是「確定性的 CI 閘門」，不用 LLM，同樣輸入會得到同樣結果。

適合場景：維護自家 MCP server 的人想在 PR 上擋掉格式錯誤，或想量化「這個 server 的工具定義吃多少 token」。它是測 server 的工具，不是替 Agent 挑 server 的工具。

## 快速上手

### 安裝

```bash
# Go 工具鏈
go install github.com/ivaldesb/mcp-check/cmd/mcp-check@latest

# 或安裝腳本（README 標示僅 Linux／macOS；管道安裝前先讀過腳本）
curl -fsSL https://raw.githubusercontent.com/ivaldesb/mcp-check/main/install.sh | sh
```

### 基本用法

```bash
# stdio server：-- 後面接啟動指令
mcp-check -- node dist/index.js
mcp-check --cmd "python3 server.py"

# 遠端 Streamable HTTP server
mcp-check --url https://mcp.example.com/mcp --header "Authorization: Bearer $TOKEN"
```

退出碼：0 通過、1 有發現且達到 `--fail-on` 門檻、2 用法或啟動錯誤。

### 進階用法

```bash
# 開 fuzz，輸出 SARIF 給 GitHub code scanning
mcp-check --fuzz --format sarif --output mcp-check.sarif -- node dist/index.js

# 輸出 JUnit，中等以上才算失敗
mcp-check --format junit --fail-on medium --output mcp-check.xml -- node dist/index.js
```

專案根目錄放 `.mcpcheck.json` 會自動載入，命令列旗標優先：

```json
{
  "max_tokens": 4000,
  "tool_max_tokens": 800,
  "tool_description_max_chars": 500,
  "fail_on": "high",
  "ignore_rules": ["MCP012"],
  "fuzz": false
}
```

GitHub Actions：

```yaml
- name: Check MCP server
  uses: ivaldesb/mcp-check@v0.6.2
  with:
    cmd: "node dist/index.js"
    fuzz: "true"
    format: sarif
    output-file: mcp-check.sarif
```

## 規則一覽（節錄）

| 規則 | 嚴重度 | 偵測什麼 |
|---|---|---|
| MCP002 | high | stdout 出現非 JSON 內容，破壞 JSON-RPC 框架 |
| MCP003 | medium | stdin 關閉後 2 秒內沒有結束 |
| MCP010 | critical／high | 工具名稱重複、`inputSchema` 缺漏，或 `required` 的鍵不在 `properties` |
| MCP016 | high | 陣列屬性沒有有效的 `items` |
| MCP017 | critical／high | metadata 含隱形或雙向 Unicode，或像「忽略先前指示」的覆寫字樣 |
| MCP020 | medium／high | 全部工具 schema 的估算 token 超過預算（超過兩倍升為 high） |
| MCP030 | critical | fuzz 時 server 崩潰、關閉 stdout 或逾時 |
| MCP031 | medium | fuzz 時回內部錯誤或洩漏 stack trace |

預設 token 預算是總量 4000、單一工具 800、描述 500 字元，都能用旗標調整。

## 與現有工具的比較

| | mcp-check | 手動接 Claude Code 試 | 自己寫整合測試 |
|---|---|---|---|
| 不需 LLM、結果可重現 | ✓ | ✗ | ✓ |
| 通用規則（schema、stdout、token） | ✓ | 靠肉眼 | 需自己寫 |
| SARIF／JUnit 輸出 | ✓ | ✗ | 需自己寫 |
| 測你的業務邏輯 | ✗ | ✓ | ✓ |
| 零依賴單一執行檔 | ✓ | — | 看語言 |

和本站 12 月 22 日介紹的 [MCPXray](/posts/daily/2026-12-22-tool-mcpxray) 不同：MCPXray 量的是你已裝的 server 吃掉多少 context；mcp-check 是 server 作者在發版前檢查契約，順帶有 token 預算閘門。

## 注意事項

- **專案非常新**：1 顆星、2026-12-30 建立、版本 v0.6.2，規則編號與旗標在 1.0 前可能變動。README 沒有文件化 MCP007–009 與 MCP019。
- **不是 prompt injection 防火牆**：MCP017 只是靜態 lint，掃隱形字元與少數覆寫字樣，抓不到巧妙的惡意描述，別當成資安審查。
- **fuzz 有副作用風險**：預設只打標了 `readOnlyHint=true` 的工具；`--fuzz-unsafe` 會連破壞性工具一起打，不要對有真實資料的 server 開。
- **安裝腳本只支援 Linux／macOS**，Windows 要用 `go install` 或自己編譯。
- **本篇未實測**：以上來自 README，我沒有執行過，token 估算準不準也沒驗證。

## 今日收穫

MCP server 愈來愈多，但「這個 server 合不合格」多半靠使用者踩雷才知道。mcp-check 的價值不在它多完整（才 v0.6），而在它把 stdout 污染、schema 缺漏、工具定義的 token 成本這幾件本來靠肉眼的事，變成 CI 裡一個退出碼。

## 參考資料

- [GitHub：ivaldesb/mcp-check（README：安裝、用法、規則、token 預算、fuzz、設定檔、GitHub Action）](https://github.com/ivaldesb/mcp-check)
- [mcp-check README 原始檔（規則表與設定範例）](https://raw.githubusercontent.com/ivaldesb/mcp-check/main/README.md)
- [GitHub：MCP server 搜尋結果（2026-12-30 新建的 repo，用於發現候選）](https://github.com/search?q=MCP+server&type=repositories&s=stars&o=desc)
- [本站：工具推薦 MCPXray（2026-12-22）](/posts/daily/2026-12-22-tool-mcpxray)

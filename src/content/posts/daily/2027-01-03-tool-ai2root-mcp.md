---
title: "工具推薦｜ai2root-mcp — 讓 Agent 直接查 AI 元件的 CVE、KEV 與 EPSS"
date: 2027-01-03
category: daily
type: digest
tags: [ai-agent, tool, daily, mcp-server]
lang: zh-TW
description: "ai2root-mcp 是唯讀 MCP server，讓 Agent 查 Ollama、vLLM、LangChain 等 AI 元件的 CVE、CISA KEV、EPSS 與修補狀態；專案剛建立兩天、只有 67 顆星，本篇只讀 README 與 package.json，沒有實際執行"
tldr: "ai2root-mcp 是一個唯讀 MCP server，把 CISA KEV、EPSS 與 CVE 資料對應到 AI 元件，讓 Agent 回答「我用的 Ollama、vLLM 有沒有被已知攻擊的漏洞」。安裝：claude mcp add ai2root -- npx -y github:AI2ROOT/ai2root-mcp。它只做元件層級比對，不檢查你實際裝的版本；專案剛建立、本篇只讀 README，沒有實際執行。"
series:
  name: "AI Tool of the Day"
  order: 115
---

> :globe: [English version](/posts/daily/2027-01-03-tool-ai2root-mcp-en)

## 工具資訊

| 項目 | 值 |
|---|---|
| 名稱 | ai2root-mcp（AI2ROOT/ai2root-mcp） |
| 類型 | MCP server（stdio，全部工具唯讀） |
| GitHub | [AI2ROOT/ai2root-mcp](https://github.com/AI2ROOT/ai2root-mcp) |
| Stars | 67（2027-01-03 讀到的搜尋結果；專案 2027-01-01 才建立） |
| 語言 | JavaScript（ES module，需要 Node.js 18 以上；依 package.json 推斷，GitHub 頁面未顯示語言統計） |
| 授權 | MIT（僅涵蓋 server 程式碼；README 說明漏洞目錄資料、AI2ROOT 名稱與對應／評分邏輯不在此授權內） |
| 版本 | package.json 標示 0.2.1；GitHub Releases 是空的 |
| 安裝 | `claude mcp add ai2root -- npx -y github:AI2ROOT/ai2root-mcp` |

## 解決什麼問題

你在自己的機器或公司內部跑 Ollama、vLLM、n8n，還用 LangChain 寫了幾個 Agent。某天看到新聞說「某某 AI 推論框架出現遠端執行漏洞」，你想知道三件事：這個漏洞有沒有被實際利用、利用的機率多高、我用的元件有沒有修補版。要回答，得自己在 NVD、CISA KEV、FIRST EPSS 三個網站之間來回比對。

ai2root-mcp 把這段工作變成 Agent 可以呼叫的工具。它背後接 AI2ROOT 整理好的目錄，資料來源依 README 為 NVD 與 CVE.org（漏洞紀錄）、CISA KEV（已被實際利用的漏洞清單）、FIRST EPSS（被利用機率）和 OSV（開源套件公告），再由 AI2ROOT 自己把 CVE 對應到「元件」（例如 ollama、vllm、langchain）。你對 Agent 問「Ollama 有哪些漏洞」，它會呼叫工具回傳 CVE、嚴重度、KEV 狀態、EPSS 與修補狀態。

適合場景：維護自架 AI 服務的人，想在週會或部署前快速盤點「我用的這幾個元件，哪些漏洞已經有人在打」。它回答的是「這個元件歷史上有哪些值得注意的 CVE」，不是「你的機器現在有沒有中」。

## 快速上手

### 安裝

```bash
# Claude Code
claude mcp add ai2root -- npx -y github:AI2ROOT/ai2root-mcp
```

Claude Desktop 與 Cursor 則在設定檔的 `mcpServers` 加入同樣的 npx 指令：

```json
{
  "mcpServers": {
    "ai2root": {
      "command": "npx",
      "args": ["-y", "github:AI2ROOT/ai2root-mcp"]
    }
  }
}
```

README 也說 VS Code（`.vscode/mcp.json`，type 用 `stdio`）以及 Windsurf、Continue、Cline 這類 stdio 客戶端都能用同一行指令，Claude Desktop 另有不需要另外裝 Node 的 `.mcpb` 套件。

### 基本用法

Agent 會得到六個唯讀工具：

- `ai2root_catalog_stats`：目錄總量、嚴重度與年份分布、最常出現的 AI 元件
- `ai2root_search_cves`：依關鍵字、嚴重度、是否在 KEV、AI 相關性、年份或元件搜尋
- `ai2root_get_cve`：單一 CVE 的細節，含 KEV、EPSS、CVSS、修補狀態與對應元件
- `ai2root_recent_kev`：最新加入 CISA KEV 的項目，可只看 AI tech stack 相關
- `ai2root_component_cves`：某一個元件 key 對應的 CVE
- `ai2root_scan_components`：一次查最多 5 個元件的 CVE 與 KEV 數量（README 標示免費額度 3 次，之後屬於 Pro）

README 給的提問範例：

```text
Which vulnerabilities affect Ollama?
Compare the KEV exposure for vllm, langchain and n8n.
```

### 進階用法

想改用自架的服務，而不是公開 API，設環境變數 `AI2ROOT_API_BASE` 指到你的實例。README 另外提到把 CVE 文字視為不可信資料，且不會去抓參考連結，這點對「讓 Agent 讀漏洞描述」的情境比較安心，但沒有第三方驗證，仍建議把這個 server 的輸出當作線索而不是結論。

## 與現有工具的比較

| | ai2root-mcp | 手動查 NVD／KEV／EPSS | 一般相依套件掃描（如 OSV-Scanner） |
|---|---|---|---|
| Agent 可直接呼叫 | ✓ | ✗ | 需另外包裝 |
| 彙整 KEV 與 EPSS | ✓ | 需自己交叉比對 | 視工具而定 |
| 以 AI 元件為單位 | ✓（AI2ROOT 自己的對應） | ✗ | ✗（以套件為單位） |
| 檢查你實際安裝的版本 | ✗ | ✗ | ✓ |
| 資料可獨立驗證 | 需回頭對 NVD／KEV | ✓ | ✓ |

重點差別在「粒度」：相依掃描工具告訴你專案裡這個版本有沒有漏洞，ai2root-mcp 告訴你這個元件整體有哪些值得注意的漏洞。前者用在 CI，後者比較像給 Agent 的情報查詢。

## 注意事項

- **只做元件層級比對**：README 明說它不檢查安裝版本、設定或漏洞是否可達。查到 CVE 不代表你受影響，沒查到也不代表安全。
- **對應可能出錯**：README 說 CPE 與 OSV 的對應比只靠摘要文字的對應可靠。遇到重要決策，回 NVD 或廠商公告確認。
- **新專案、無 SLA**：GitHub 頁面只看到 2 筆 commit、Releases 為空，公開 API 可能限流或改版。README 也說明它與 MITRE、NIST、CISA、FIRST、OSV 沒有隸屬關係。
- **部分功能有額度**：`ai2root_scan_components` 免費三次之後標示為 Pro，細節以 README 為準。
- **本篇沒有實際執行**：工具清單與行為都來自 README 與 package.json，輸出品質沒有驗證。

## 今日收穫

以前以為「查 AI 元件有沒有被攻擊的漏洞」得人工在三個網站之間比對；這個專案把它收斂成 Agent 的一次工具呼叫。但它回答的是元件層級的情報，不是你機器的現況，兩者得分開看。

## 參考資料

- [AI2ROOT/ai2root-mcp（GitHub README）](https://github.com/AI2ROOT/ai2root-mcp)：工具清單、安裝方式、資料來源、限制與授權說明
- [ai2root-mcp package.json](https://raw.githubusercontent.com/AI2ROOT/ai2root-mcp/main/package.json)：版本 0.2.1、MIT、Node.js 18 以上、相依套件
- [CISA Known Exploited Vulnerabilities Catalog](https://www.cisa.gov/known-exploited-vulnerabilities-catalog)：KEV 清單本身
- [FIRST EPSS](https://www.first.org/epss/)：EPSS 被利用機率評分
- [OSV](https://osv.dev/)：開源套件漏洞資料庫
- [NVD](https://nvd.nist.gov/)：CVE 記錄與 CVSS

---
title: "工具推薦｜local-delegate-mcp — 把吃 token 的雜活交給本機 LLM，雲端 Agent 只收摘要"
date: 2027-01-01
category: daily
type: digest
tags: [ai-agent, tool, daily, mcp-server]
lang: zh-TW
description: "local-delegate-mcp 是 MCP server，讓 Claude Code、Codex 等雲端 Agent 把讀大檔、寫測試、批次轉換交給本機 OpenAI 相容 LLM；專案才 2 顆星、剛建立一天，本篇只讀 README，沒有實際執行"
tldr: "local-delegate-mcp 是一個 MCP server，讓雲端編碼 Agent 把讀大檔、產生程式碼、審查 diff 這類吃 token 的工作丟給本機 LLM（Ollama、llama.cpp、vLLM 等），雲端只收到簡短結果。安裝：npx -y github:hwsy162122/local-delegate-mcp。專案只有 2 顆星，節省比例是作者自己的估算，本篇只讀 README，沒有實際執行。"
series:
  name: "AI Tool of the Day"
  order: 114
---

> :globe: [English version](/posts/daily/2027-01-01-tool-local-delegate-mcp-en)

## 工具資訊

| 項目 | 值 |
|---|---|
| 名稱 | local-delegate-mcp（hwsy162122/local-delegate-mcp） |
| 類型 | MCP server（另附 CLI 子指令） |
| GitHub | [hwsy162122/local-delegate-mcp](https://github.com/hwsy162122/local-delegate-mcp) |
| Stars | 2（2026-12-31 讀到的頁面數字，專案 2026-12-31 才建立） |
| 語言 | 頁面未顯示語言統計；以 npx 執行，推測為 Node.js |
| 授權 | MIT（依 README 與 GitHub 頁面標示） |
| 安裝 | `npx -y github:hwsy162122/local-delegate-mcp` |

## 解決什麼問題

你用 Claude Code 或 Codex 改一個大專案，請它「幫每個模組補單元測試」或「讀完這 3 個 log 找原因」。真正花 token 的不是推理，而是讀進來的大檔案和寫出去的樣板程式碼，這些內容全部走雲端計費，也塞滿 context。

local-delegate-mcp 的做法是在雲端 Agent 旁邊掛一個 MCP server，背後接你自己跑的本機 LLM（任何 OpenAI 相容端點）。雲端 Agent 只下達「幫我寫這個檔案的測試」這類指令，本機模型負責讀檔、生成、直接寫進磁碟，雲端只收到「已寫入、語法檢查通過」之類的短回報。README 宣稱雲端 token 可省 70–95%，這是作者自己的估算。

適合場景：手上已經有 Ollama、llama.cpp、LM Studio 或 vLLM，而且常做批次、機械性的工作（補測試、批次翻譯文件、定位程式碼、摘要 log）。需要深度推理的決策仍應留在雲端模型。

## 快速上手

### 安裝

先確認本機 LLM 服務已經在跑，再把 server 加進 MCP 客戶端設定（不需要另外 `npm install`，由 npx 直接從 GitHub 拉）：

```json
{
  "mcpServers": {
    "local-delegate": {
      "command": "npx",
      "args": ["-y", "github:hwsy162122/local-delegate-mcp"],
      "env": {
        "LOCAL_LLM_BASE_URL": "http://127.0.0.1:28888",
        "LOCAL_LLM_MODEL": "qwen4",
        "LOCAL_LLM_EFFORT": "low",
        "LOCAL_LLM_MAX_TOKENS": "16384"
      }
    }
  }
}
```

README 另提供 `LOCAL_LLM_PRESET=basalt|ollama|llamacpp|lmstudio|vllm`，用來省掉大部分手動設定。

### 基本用法

重啟客戶端後，用一般語言描述任務即可，README 說不必指定工具名稱。它暴露 8 個工具：

- `local_draft_file`：把程式碼、測試或文件直接寫進磁碟，附語法檢查與可選的測試重試
- `local_summarize_files`：把大檔分流成精簡摘要
- `local_batch_transform`：批次處理多個檔案
- `local_locate_code`：回傳 `path:Lstart-Lend` 位置與關鍵符號
- `local_review_diff`：審查本機 `git diff`
- `local_route_advice`：建議這件事該走本機、雲端或混合
- `local_ask`：一般提問，可附檔案與圖片
- `local_status`：健康狀態、節省量，以及可選的 VRAM 卸載

先用內建的健康檢查確認連線：

```bash
npx -y github:hwsy162122/local-delegate-mcp doctor
```

### 進階用法

`local_draft_file` 可帶 `verifyCmd` 與 `maxRetries`：在本機跑測試，失敗就把輸出餵回本機模型重寫，直到通過或用完次數。另外用 `LOCAL_LLM_ALLOWED_ROOTS` 限制可寫入的目錄：

```json
"env": {
  "LOCAL_LLM_PRESET": "ollama",
  "LOCAL_LLM_ALLOWED_ROOTS": "/home/me/projects/myapp"
}
```

## 與現有工具的比較

| | local-delegate-mcp | 直接用雲端 Agent 做全部 | 把整個 Agent 換成本機模型 |
|---|---|---|---|
| 大檔讀取與樣板生成的雲端 token | 由本機吸收 | 全部計費 | 不用雲端 |
| 保留雲端模型的規劃與推理 | ✓ | ✓ | ✗ |
| 需要自己跑本機 LLM | ✓ | ✗ | ✓ |
| 輸出品質 | 取決於本機模型 | 取決於雲端模型 | 取決於本機模型 |
| 寫檔路徑限制 | 可選（`ALLOWED_ROOTS`） | 依客戶端權限 | 依客戶端權限 |

## 注意事項

- **寫入預設不受沙箱限制**：目錄白名單是選用的。沒設 `LOCAL_LLM_ALLOWED_ROOTS` 時，本機模型可以寫到它能碰到的路徑，建議一開始就設。
- **`verifyCmd` 會在本機執行指令**：它把失敗輸出回饋給模型重試，請只用在你信任的測試指令上。
- **數字都是作者自己的**：約 330.7 tok/s、約 92% 成本節省來自作者的環境與假設的雲端價格；作者在某專案回報首次語法通過 15/17、重試後 17/17。換你的模型和專案，結果會不同。
- **專案很新**：2 顆星、0 fork、13 個 commit，API 與行為可能快速變動。

## 今日收穫

之前把「省 token」想成提示詞瘦身或快取，這個專案把它變成路由問題：哪些工作需要雲端模型的判斷力，哪些只是搬運與樣板，可以交給便宜的本機模型。MCP 讓這種分工不用改 Agent 本身，只要多掛一個 server。

## 參考資料

- [hwsy162122/local-delegate-mcp：GitHub README（安裝、工具清單、設定、授權、限制）](https://github.com/hwsy162122/local-delegate-mcp)
- [GitHub 搜尋：2026-12-31 新建立的 MCP server repo 清單（確認專案建立日與星數）](https://github.com/hwsy162122/local-delegate-mcp)
- [Model Context Protocol 官方網站（MCP 協定背景）](https://modelcontextprotocol.io)

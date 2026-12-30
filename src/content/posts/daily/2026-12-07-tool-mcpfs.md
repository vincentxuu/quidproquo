---
title: "工具推薦｜mcpfs — 把 MCP server 掛成唯讀檔案系統，用 ls、cat 和 shell 指令呼叫工具"
date: 2026-12-07
category: daily
type: digest
tags: [ai-agent, tool, daily, cli-tool]
lang: zh-TW
description: "OpenAI 開源的 Rust 工具，把一個或多個 MCP server 的工具、資源與 skill 掛成 Linux 唯讀檔案系統，讓 Agent 用熟悉的 Unix 指令探索與呼叫"
tldr: "mcpfs 是 OpenAI 開源的 Rust 工具，把 MCP server 掛成唯讀檔案系統，工具變成可執行的 shell 腳本。安裝：cargo build --workspace --locked --release。解決了 Agent 必須把整份 MCP 工具清單塞進 context 才能探索工具的問題。官方標明是 developer demo，尚未可用於正式環境。"
series:
  name: "AI Tool of the Day"
  order: 101
---

> :globe: [English version](/posts/daily/2026-12-07-tool-mcpfs-en)

## 工具資訊

| 項目 | 值 |
|---|---|
| 名稱 | mcpfs |
| 類型 | CLI／FUSE 檔案系統（MCP 用戶端） |
| GitHub | [openai/mcpfs](https://github.com/openai/mcpfs) |
| Stars | 2,432（查核時；2026-12-06 在 Hacker News 被討論） |
| 語言 | Rust |
| 授權 | Apache-2.0 |
| 安裝 | `cargo build --workspace --locked --release`（需要 Linux、Rust、C 編譯器、`pkg-config`、OpenSSL 開發標頭） |

## 解決什麼問題

你是否在 Agent 裡接過好幾個 MCP server？每多接一個，工具清單就多一大塊 schema，Agent 想知道「有哪些工具、哪個適合」，得先把這些描述讀進 context。想看某份資源的內容，又得另外走一套 MCP 呼叫。

mcpfs 的做法是把 MCP server 換成 Agent 本來就很會用的介面：檔案系統。它連上 server 後，把工具掛在 `tools/`、資源掛在 `resources/`、skill 掛在 `skills/`，全部唯讀。資源用 `cat` 之類的 Unix 指令就能開；每個工具是一支可執行的 Bash 腳本，檔頭註解寫著名稱、描述與 schema，加 `--help` 會印出說明，用具名參數或 JSON 就能呼叫。另外有一支 `search`，對掛載時抓到的目錄快照做大小寫不敏感的字面比對，過程不需要再發 MCP 請求。

適合場景：已經會寫 shell、會用 `ls`／`grep` 探索環境的 Agent；需要同時掛多個 MCP server、想用路徑統一管理的情況；或想在 QEMU 虛擬機裡透過 virtio-fs 把 MCP 能力分享給 Linux guest 的實驗。

## 快速上手

### 安裝

```bash
# 在 repo 根目錄、Linux 上建置三個 binary
git clone https://github.com/openai/mcpfs && cd mcpfs
cargo build --workspace --locked --release
# 產出：target/release/mcpfs-fusefs（本機掛載）、mcpfs-virtiofs（VM 後端）、mcpfs（guest helper）
```

本機非特權掛載需要能存取 `/dev/fuse`，以及 FUSE 3 的 `fusermount3`。

### 基本用法

以下是官方 README 的範例，掛載 OpenAI 的公開文件 MCP server：

```bash
mkdir -p /tmp/openai-docs
target/release/mcpfs-fusefs mount https://developers.openai.com/mcp /tmp/openai-docs
# 掛載會在前景執行；另開一個終端機：
ls /tmp/openai-docs/tools
/tmp/openai-docs/tools/search_openai_docs --help
/tmp/openai-docs/tools/search_openai_docs --pretty --query 'Responses API streaming' --limit=1
fusermount3 -u -- /tmp/openai-docs
```

### 進階用法：同時掛多個 server

```bash
mkdir -p /tmp/mcp
target/release/mcpfs-fusefs mount /tmp/mcp \
  --server docs https://developers.openai.com/mcp \
  --server local stdio:// --command /path/to/mcp-server

/tmp/mcp/search --tools 'OpenAPI'   # 搜尋工具名稱與描述
```

多 server 時會有合併後的 `tools/`、`resources/`、`skills/`；兩個 server 有同名工具，路徑會變成 `tools/docs:search` 與 `tools/local:search`。

## 與現有工具的比較

| | mcpfs | 一般 MCP client 直接呼叫 | 自己寫 shell 包裝腳本 |
|---|---|---|---|
| 探索介面 | 檔案系統（`ls`、`cat`、`search`） | 工具清單由 client 提供 | 自行設計 |
| 呼叫方式 | 可執行腳本，具名參數或 JSON | 協定層的 tool call | 自行實作 |
| 同時掛多個 server | ✓（合併檢視，衝突自動加前綴） | 視 client 而定 | 需自行處理 |
| 資源與 skill | 對應成檔案，skill 驗證 SHA-256 | 視 client 而定 | 需自行處理 |
| 平台 | 僅 Linux（FUSE／virtio-fs） | 跨平台 | 跨平台 |
| 成熟度 | 官方稱 developer demo | 較成熟 | 自行維護 |

## 注意事項

- **官方明講不適合正式環境**：README 開頭就寫 mcpfs 是 developer demo，只應搭配信任的 MCP server 使用。掛載時就會立刻處理 server 的目錄，一個慢或有問題的 server 會拖慢同一個掛載上的所有 server 啟動。
- **能執行腳本的人就等於拿到你的憑證**：用 virtio-fs 分享時，能執行掛載工具的 process 可以用後端的 MCP 憑證行動。HTTP bearer token 請走 `https://`，用 `http://` 會明文傳送。
- **有逾時與範圍限制**：MCP 請求五秒沒回應就開始取消，逾時的工具可能已經改了遠端狀態；prompts、sampling、互動式 elicitation 與互動式 OAuth 沒有對應的檔案系統映射；名稱與 schema 要重新掛載才會更新。

## 今日收穫

之前以為「讓 Agent 用 MCP」就是把工具 schema 一次餵給它。mcpfs 換了個想法：Agent 本來就擅長在檔案系統裡找東西，那就把 MCP 的目錄改成它熟悉的樣子，需要時再 `cat`、再執行。這不保證比較省，但它提供了一條「不用把整份清單塞進 context」的路線，值得觀察社群實測。

## 參考資料

- [openai/mcpfs — GitHub](https://github.com/openai/mcpfs)
- [openai/mcpfs LICENSE（Apache-2.0）](https://github.com/openai/mcpfs/blob/main/LICENSE)
- [GitHub REST API：repos/openai/mcpfs（stars、授權、建立日期）](https://api.github.com/repos/openai/mcpfs)
- [OpenAI Docs MCP](https://developers.openai.com/learn/docs-mcp)

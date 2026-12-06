---
title: "工具推薦｜microindex-mcp — 用 AST + 向量索引取代 Agent 的 grep"
date: 2026-12-05
category: daily
type: digest
tags: [ai-agent, tool, daily, mcp-server]
lang: zh-TW
description: "開源 MCP server 把程式碼庫用 Tree-sitter 切成 AST 片段存進本地 LanceDB，讓 Agent 用兩個查詢工具取代逐檔 grep，作者的基準測試顯示能省下六到九成 token"
tldr: "microindex-mcp 是本地 Tree-sitter AST + LanceDB 向量索引的 MCP server，只有 search_code 和 get_code_chunk 兩個工具。安裝：make setup 建環境，make index TARGET=你的專案 把程式碼索引進去即可。解決了 Agent 用 grep 逐檔搜尋、動不動就把整個檔案讀進 context 浪費 token 的問題。"
series:
  name: "AI Tool of the Day"
  order: 99
---

> :globe: [English version](/posts/daily/2026-12-05-tool-microindex-mcp-en)

## 工具資訊

| 項目 | 值 |
|---|---|
| 名稱 | microindex-mcp |
| 類型 | MCP server |
| GitHub | [ingvar-soloma/microindex-mcp](https://github.com/ingvar-soloma/microindex-mcp) |
| Stars | 3（上線不到一天） |
| 語言 | Python |
| 授權 | MIT |
| 安裝 | `make setup && make index TARGET=/path/to/your-project` |

## 解決什麼問題

你是否遇過這種狀況：請 Agent 在大型 repo 裡找一個方法在哪裡被呼叫，它先 `grep -r` 掃出十幾個命中，然後一個個把整份檔案讀進 context——明明只要看其中 20 行，卻把整個幾百行的檔案都塞進去了。檔案越大、命中越多，這一輪探索燒的 token 就越誇張，而且 grep 抓到的是字串出現的位置，不是「這段程式碼的語意邊界」，Agent 經常連著讀到不相干的上下文。

microindex-mcp 的做法是把「搜尋」和「讀取」都換成結構化的版本。索引階段用 Tree-sitter 把程式碼解析成 AST，依函式、類別這種語意邊界切成不超過 1500 字元的片段，再用本地 embedding 模型（預設 `all-MiniLM-L6-v2`，完全離線、不用 API key）把每個片段存進 LanceDB。查詢階段只開放兩個刻意做到最小的 MCP 工具：`search_code` 做語意搜尋，直接回傳最相關的幾個片段（含檔案路徑與起訖行號），`get_code_chunk` 針對已知檔案取回對應的 AST 片段，而不是整份檔案內容。作者在 README 附上的基準測試（`examples/polyglot-mini`，PHP + Vue 3 + Python 混合專案）顯示，比起「grep 全檔讀取」省下約 59%、比起「`rg` + 前後 30 行窗口」省下約 64% 的 token；作者在三個私有生產專案上另外測過，省幅落在 76% 到 99% 之間，規模越大的 repo 省得越多。

適合場景：Agent 要在中大型多語言 repo（目前支援 Python、TS/JS/TSX、PHP、Vue 3 SFC）裡做語意探索，而不是改一兩個檔案的小任務；也適合把 MCP 設成全域共用，一個 server 搭配多個專案各自的 `.lancedb_data`，避免每個專案都重複安裝一套。

## 快速上手

### 安裝

```bash
git clone https://github.com/ingvar-soloma/microindex-mcp.git
cd microindex-mcp

# 1. 建 .venv（有 uv 就用 uv，Linux 預設裝 CPU-only PyTorch，省掉約 2.5GB 的 CUDA wheel）
make setup

# 2. 索引你要用的專案，向量庫會存進該專案的 .lancedb_data/
make index TARGET=/path/to/your-project

# 3.（選用）跑範例基準測試，看 Hit@5、token 節省幅度
make bench
```

索引完記得把 `.lancedb_data/` 加進該專案的 `.gitignore`。

### 基本用法

在 MCP 設定裡註冊成 stdio server：

```json
{
  "mcpServers": {
    "MicroIndex": {
      "command": "/path/to/microindex-mcp/.venv/bin/python",
      "args": ["-u", "/path/to/microindex-mcp/src/mcp_server.py"],
      "env": {
        "PYTHONUNBUFFERED": "1",
        "HF_HUB_OFFLINE": "1",
        "INDEXER_DATA_DIR": "/path/to/your-project/.lancedb_data"
      }
    }
  }
}
```

Agent 之後只會看到兩個工具，拿到的回傳就是帶行號的程式碼片段，不是整份檔案：

```
search_code(query="處理 webhook 重試的邏輯", top_k=5)
→ [1] src/jobs/webhook_retry.py:42-68 (function_definition, score=0.81)
  ...(AST 片段內容)...

get_code_chunk(file_path="src/jobs/webhook_retry.py", node_type="class")
→ 只回傳該檔案裡符合 node_type 的 AST 片段
```

### 進階用法：多專案共用一個 MCP、自動重新索引

註冊一個不帶 `INDEXER_DATA_DIR` 的「全域」server，讓 Agent 自己傳 `project_dir` 參數切換專案，省掉每個專案都要在設定裡多開一個 server：

```
search_code(query="...", project_dir="/path/to/active-repo")
```

想讓索引跟著 commit 自動更新，可以在目標專案加一個 `post-commit` hook（README 附的範例）：

```bash
cat <<'EOF' > .git/hooks/post-commit
#!/usr/bin/env bash
PROJECT_ROOT="$(git rev-parse --show-toplevel)"
HF_HUB_OFFLINE=1 /path/to/microindex-mcp/.venv/bin/python -u -m src.indexer \
  --project "$PROJECT_ROOT" \
  --db-dir "$PROJECT_ROOT/.lancedb_data" >/dev/null 2>&1 &
EOF
chmod +x .git/hooks/post-commit
```

```diagram
title: microindex-mcp 如何用 AST 向量索引取代 grep
desc: 索引階段用 Tree-sitter 把程式碼切塊、轉成向量存進本地 LanceDB；查詢階段 Agent 只透過兩個 MCP 工具拿到相關片段，不用整份讀檔或跑 grep。
caption: 簡化示意，依 ingvar-soloma/microindex-mcp README（2026-12-04）繪製；省略 embedding provider 切換與多語言支援細節。
---
<svg viewBox="0 0 640 344">
  <rect class="dg-zone" x="16" y="16" width="440" height="140" rx="8"/>
  <text class="dg-tag" x="32" y="38" dominant-baseline="central">索引階段（一次性建置）</text>

  <rect class="dg-zone" x="16" y="180" width="440" height="140" rx="8"/>
  <text class="dg-tag" x="32" y="202" dominant-baseline="central">查詢階段（Agent 每次呼叫）</text>

  <path class="dg-line" d="M180 84H240" marker-end="url(#arrow)"/>
  <path class="dg-line" d="M420 84H432Q440 84 440 92V140Q440 148 448 148H464" marker-end="url(#arrow)"/>
  <path class="dg-line dg-line--accent" d="M180 248H240" marker-end="url(#arrow-accent)"/>
  <path class="dg-line" d="M420 248H432Q440 248 440 240V180Q440 172 448 172H464" marker-end="url(#arrow)"/>

  <rect class="dg-box" x="40" y="56" width="140" height="56" rx="6"/>
  <text class="dg-label" x="110" y="76" text-anchor="middle" dominant-baseline="central">你的程式碼</text>
  <text class="dg-sub" x="110" y="96" text-anchor="middle" dominant-baseline="central">Python / TS / PHP / Vue</text>

  <rect class="dg-box" x="240" y="56" width="180" height="56" rx="6"/>
  <text class="dg-label" x="330" y="76" text-anchor="middle" dominant-baseline="central">索引器</text>
  <text class="dg-sub" x="330" y="96" text-anchor="middle" dominant-baseline="central">AST + 向量索引</text>

  <rect class="dg-box dg-box--store" x="464" y="128" width="160" height="64" rx="6"/>
  <text class="dg-label" x="544" y="152" text-anchor="middle" dominant-baseline="central">LanceDB</text>
  <text class="dg-sub" x="544" y="172" text-anchor="middle" dominant-baseline="central">.lancedb_data（本地）</text>

  <rect class="dg-box" x="40" y="220" width="140" height="56" rx="6"/>
  <text class="dg-label" x="110" y="240" text-anchor="middle" dominant-baseline="central">Coding Agent</text>
  <text class="dg-sub" x="110" y="260" text-anchor="middle" dominant-baseline="central">Claude Code / Cursor</text>

  <rect class="dg-box dg-box--accent" x="240" y="220" width="180" height="56" rx="6"/>
  <text class="dg-label" x="330" y="240" text-anchor="middle" dominant-baseline="central">MicroIndex MCP</text>
  <text class="dg-sub" x="330" y="260" text-anchor="middle" dominant-baseline="central">search_code・get_code_chunk</text>

  <text class="dg-edge" x="210" y="72" text-anchor="middle" dominant-baseline="central">解析＋分塊</text>
  <text class="dg-edge" x="210" y="236" text-anchor="middle" dominant-baseline="central">查詢工具</text>
</svg>
```

## 與現有工具的比較

| | microindex-mcp | 純 `grep`/`rg` | codebase-memory-mcp（知識圖譜） | Cursor / Sourcegraph Cody（內建索引） |
|---|---|---|---|---|
| 回傳單位 | AST 片段（函式/類別） | 命中行＋需自行讀全檔 | 知識圖譜節點＋呼叫鏈 | 片段，但不開放協定細節 |
| 本地 embedding、免 API key | ✓（預設 `all-MiniLM-L6-v2`） | 不需要 embedding | 需另外設定 | ✗（綁定各自服務） |
| MCP 工具數 | 2 個（刻意最小） | 0（不是 MCP） | 15 個 | 不開放為獨立 MCP |
| 跨檔案呼叫鏈分析 | ✗（目前只做片段級語意搜尋） | ✗ | ✓（call graph、跨服務呼叫） | 部分支援 |
| 成熟度 | 剛發布，3 顆星 | 系統內建 | 43,000+ 顆星 | 商業產品，已規模化 |

## 注意事項

- **v1.0-lite 承認的準確率上限**：README 老實寫出，純 dense embedding 遇到精確的 `camelCase` 命名、用點分隔的事件名稱（如 `chat.message.sent`），或是被切斷後失去父類別上下文的方法，約有 10–20% 的查詢排不進 top-5。作者下一版 `v2.0-hybrid` 打算加 BM25 混合搜尋來補這塊，現在用的人要知道這個已知限制。
- **索引不會自動跟著改動更新**：預設要手動重跑 `make index`，或照上面「進階用法」自己接 `post-commit` git hook；忘了重新索引，Agent 查到的就是舊版程式碼。
- **剛上線一天、只有 3 顆星**：還沒經過社群實際回饋和 issue 打磨，跟 43,000+ 顆星、已經是知識圖譜路線代表作的 codebase-memory-mcp 相比成熟度差很多，大型團隊導入前建議先在自己的 repo 上跑一次 `make bench-repo` 驗證適不適合。
- **授權文字稍微不標準**：GitHub 的授權自動偵測顯示 `NOASSERTION`（可能是 LICENSE 檔案標準 MIT 條款後面多附了一段「友善署名請求」的文字，干擾了偵測），但該檔案本體就是標準 MIT License 全文，條款上仍是 MIT，只是多了一段不具法律拘束力的署名請求。

## 今日收穫

同一天看到兩種「讓 Agent 省 token」的路線——9 月的 codebase-memory-mcp 用知識圖譜記住跨檔案的呼叫關係，今天的 microindex-mcp 用 AST 加向量做片段級語意搜尋——拼的都不是模型本身,而是「怎麼把程式碼的結構先算好存起來」。grep 之所以貴,不是因為它慢,是因為它沒有結構資訊,只能靠多讀內容來彌補,而這兩套工具的共同邏輯就是用索引時間換查詢時間,讓 Agent 每次探索只拿到真正需要的那幾十行。

## 參考資料

- [ingvar-soloma/microindex-mcp — GitHub](https://github.com/ingvar-soloma/microindex-mcp)
- [Why I Banned AI Agents from Using Grep: AST Indexing, Governance Rules, and 90%+ Token Savings（作者部落格，含完整基準測試方法）](https://ingvarsoloma.dev/writing/ast-indexing-microindex)
- [microindex-mcp LICENSE（MIT）](https://github.com/ingvar-soloma/microindex-mcp/blob/master/LICENSE)
- [codebase-memory-mcp（9 月介紹過的知識圖譜路線）](/posts/daily/2026-09-18-tool-codebase-memory-mcp)

---
title: "工具推薦｜mcp-contract-ci — 在 PR 階段擋下會弄壞 client 的 MCP 工具變更"
date: 2026-12-08
category: daily
type: digest
tags: [ai-agent, tool, daily, cli-tool]
lang: zh-TW
description: "為 MCP server 做契約測試的 CLI 與 GitHub Action：快照 tools/list 的工具名稱與 JSON Schema，變更會弄壞既有 client 時讓 PR 失敗"
tldr: "mcp-contract-ci 是 MCP server 的契約測試工具，把 tools/list 的名稱與 inputSchema、outputSchema 存成快照，PR 一旦移除工具或新增必填欄位就失敗。安裝：pipx install ./mcp-contract-ci。解決了 MCP 工具改名或欄位變動後，已接上的 client 才在線上壞掉的問題。專案 12 月 7 日剛建立，目前是 0.1.0。"
series:
  name: "AI Tool of the Day"
  order: 102
---

> :globe: [English version](/posts/daily/2026-12-08-tool-mcp-contract-ci-en)

## 工具資訊

| 項目 | 值 |
|---|---|
| 名稱 | mcp-contract-ci |
| 類型 | CLI／GitHub Action（MCP server 契約測試） |
| GitHub | [Sh0oya/mcp-contract-ci](https://github.com/Sh0oya/mcp-contract-ci) |
| Stars | 2（2026-12-07 建立，GitHub 搜尋結果） |
| 語言 | Python（3.11 以上） |
| 授權 | MIT |
| 安裝 | `pipx install ./mcp-contract-ci`（clone 後安裝，尚未見 PyPI 發佈） |

## 解決什麼問題

你維護一個 MCP server，某天把工具 `list_projects` 改名成 `projects_list`，或替 `get_weather` 加了一個必填的 `country` 參數。單元測試全綠，因為測試只驗你自己的程式；但每個已經接上這個 server 的 client，下一次呼叫就會失敗。

mcp-contract-ci 把 server 對外的「契約」存成快照，也就是 `tools/list` 回傳的工具名稱、`inputSchema` 與 `outputSchema`。之後每個 PR 都連上 server，抓一次 `tools/list` 與快照比對。移除、改名工具、新增必填欄位、收窄輸入型別，這類會弄壞 client 的變更會讓檢查以 exit code 1 失敗。

它不是 fuzzer，不會自己產生輸入，預設也不呼叫任何工具，所以可以放心跑在有副作用的 server 上。適合已經有人在用的 MCP server 維護者，也適合要追蹤上游 MCP server 是否悄悄變動的使用端。

## 快速上手

### 安裝

```bash
git clone https://github.com/Sh0oya/mcp-contract-ci.git
pipx install ./mcp-contract-ci   # 或：uv tool install ./mcp-contract-ci
```

### 基本用法

在專案放一份 `mcp-contract.yml`，指向你的 server：

```yaml
servers:
  - name: example
    transport: stdio
    command: python
    args: ["-m", "my_mcp_server"]
    snapshot: mcp-contract/example.json
```

```bash
mcp-contract-ci snapshot --write   # 本機產生並寫入快照，之後 commit
mcp-contract-ci check              # 與快照比對；0 通過、1 有破壞性變更、2 無法執行
```

某次變更替 `get_weather` 加了必填的 `country`，README 示範的輸出是：

```console
  BREAKING  get_weather  inputSchema.properties.country: new required property `country`

Result: FAIL (1 breaking, 0 warning(s), 0 info)
```

### 進階用法：接上 GitHub Action

```yaml
# .github/workflows/mcp-contract.yml
on: pull_request
jobs:
  contract:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v7
      - uses: actions/setup-python@v7
        with:
          python-version: "3.12"
      - run: pip install -e .
      - uses: Sh0oya/mcp-contract-ci@main   # 建議改釘審過的 commit SHA
```

破壞性變更會變成 `::error` 註解，警告變成 `::warning`，並在 job summary 附上 Markdown 表格。遠端 server 可用 `transport: http`（Streamable HTTP），header 與環境變數用 `${VAR}` 展開，不必把 token 寫進 YAML。

## 與現有工具的比較

| | mcp-contract-ci | Blofeld 之類的 fuzzer | 自己寫整合測試 |
|---|---|---|---|
| 會產生輸入並呼叫工具 | ✗ | ✓ | 視你怎麼寫 |
| 比對 tools/list 與 schema 快照 | ✓ | ✗ | 需自行實作 |
| 可安全跑在有副作用的 server | ✓（預設不呼叫工具） | 風險較高 | 視測試而定 |
| 方向感知的 schema 比較 | ✓（輸入收窄、輸出放寬都算破壞） | — | 需自行實作 |
| 內建 GitHub Action | ✓ | — | 需自行實作 |

README 也自己說明定位：它是契約測試，不取代完整的 MCP 測試套件或資安稽核。

## 注意事項

- **專案非常新**：12 月 7 日才建立，版本 0.1.0，stars 只有個位數，API 與判定規則還可能改。README 的 PyPI 發佈 workflow 才剛加入，我沒有確認套件是否已上架，安裝請先走 clone。
- **新增工具預設也算破壞**：`on_new_tool` 預設是 `fail`，想放寬要設成 `warn`。描述或標題變動預設只是警告，加 `--strict` 才會失敗。
- **協定版本有限**：支援 2025-06-18 的握手流程，協商 2025-03-26、2024-11-05、2025-11-25 的 server 也可用。只支援 2026-07-28（無 `initialize`）的 server 會以 exit 2 明確報錯，不會誤判通過。舊的 HTTP+SSE 傳輸不支援。
- **CI 裡要有能連上的 server**：stub 或真的啟動指令都行。`snapshot --write` 在 `CI=true` 時會拒絕執行，快照只能在本機更新後 commit。

## 今日收穫

之前以為 MCP server 的相容性靠 semver 和 changelog 就夠了。mcp-contract-ci 提醒一件事：對 Agent 而言，工具名稱和 JSON Schema 就是 API，而這份 API 沒有任何編譯器替你擋下改名或新增必填欄位。把它當成一份可 diff 的快照放進 PR 流程，成本很低，也是少數不必呼叫任何工具就能做的檢查。

## 參考資料

- [Sh0oya/mcp-contract-ci — GitHub（README、pyproject.toml、LICENSE）](https://github.com/Sh0oya/mcp-contract-ci)
- [MCP 規格：Tools（2025-06-18）](https://modelcontextprotocol.io/specification/2025-06-18/server/tools)
- [MCP 規格：Lifecycle（2025-06-18）](https://modelcontextprotocol.io/specification/2025-06-18/basic/lifecycle)
- [MCP 規格：Transports（2025-06-18）](https://modelcontextprotocol.io/specification/2025-06-18/basic/transports)
- [economico/blofeld — GitHub（README 引用的 MCP fuzzer）](https://github.com/economico/blofeld)

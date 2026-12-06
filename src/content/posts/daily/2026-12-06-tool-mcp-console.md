---
title: "工具推薦｜MCP Console — 讓 Agent 在沙箱裡跑 R/Python/SQL，不用每次重開 process"
date: 2026-12-06
category: daily
type: digest
tags: [ai-agent, tool, daily, mcp-server]
lang: zh-TW
description: "Posit（RStudio 的娘家）開源的 MCP server，給 Agent 一個持久、沙箱化的 R/Python/SQL 互動環境，取代每次都要重開 process、重新 load data 的 shell 工具"
tldr: "MCP Console 是 Posit 開源的 MCP server，給 Agent 一個跨輪保留 state 的 R/Python/SQL 沙箱環境，三種語言同進程互通。安裝：uvx mcp-console configure-client claude。解決了 Agent 用 shell 工具跑程式碼時，每次都要重開 process、重新讀資料、重新 import 的浪費。"
series:
  name: "AI Tool of the Day"
  order: 100
---

> :globe: [English version](/posts/daily/2026-12-06-tool-mcp-console-en)

## 工具資訊

| 項目 | 值 |
|---|---|
| 名稱 | MCP Console |
| 類型 | MCP server |
| GitHub | [posit-dev/mcp-console](https://github.com/posit-dev/mcp-console) |
| Stars | 81（查核時；2026-12-04 正式發表部落格文 + Show HN） |
| 語言 | Rust（官方文件載明核心是 standalone binary；另提供 R / Python 整合套件） |
| 授權 | MIT |
| 安裝 | `uvx mcp-console configure-client claude` |

## 解決什麼問題

你是否讓 Agent 透過 shell 工具跑過 Python 或 R 分析？每問一個新問題，它都得重新開一個 process：重新 import 套件、重新讀一次資料、重新跑一遍前面的前處理，才能執行你真正想問的那一行。更麻煩的是，Agent 還得用終端機去猜這段程式碼到底跑完了沒——解析 prompt 符號、等輸出穩定下來，稍微久一點的運算就容易誤判。結果是「多問一個問題」的成本高到大家乾脆少問，一輪探索往往在第二、三個問題前就草草收尾。

MCP Console 把這件事換成持久、有狀態的 session：資料和中間結果留在記憶體裡，下一輪直接接著做，不必重新載入。它把 R、Python、DuckDB 跑在同一個 process 裡，三種語言可以互相存取彼此的物件（SQL 直接查 R 的 data frame、Python 透過 reticulate 拿到同一份資料），不用寫中間檔案來回轉換。執行環境預設套用 OS 層級的沙箱：`read_only` policy 只能讀檔案、不能寫入或連網，`workspace` policy 才開放寫入專案目錄（但排除 `.git`、`.claude` 等敏感路徑）；要裝的套件由另一個獨立權限的沙箱準備，不會因為裝套件就臨時放寬執行環境的網路或寫入權限。每個 session 的過程（程式碼、輸出、圖表、Agent 自己寫的筆記）都會被記錄下來，存成 Markdown 或 Quarto 文件，可以回頭檢查 Agent 到底怎麼做出這個結果的。

適合場景：讓 Agent 做資料探索、EDA、跑統計模型反覆調整，或是需要讓它在無人盯著的情況下跑程式碼，但你不想給它任意寫檔、連網的權限；跨 R/Python 生態系選工具的分析任務也特別省事，不用為了用某個套件就整個換語言重寫。

## 快速上手

### 安裝

```bash
# 需要先裝 uv：https://docs.astral.sh/uv/getting-started/installation/
uvx mcp-console configure-client claude   # 設定 Claude Code
# 或：uvx mcp-console configure-client codex

# 重啟 client 後即可使用。Python 和 SQL 開箱即用；
# 要用 R，得自己另外裝（例如用 rig：rig add release）
```

### 基本用法

連線後，Agent 拿到的是一個可以跨語言互通的 session（官方文件範例）：

```r
# 用 R 讀資料
penguins <- na.omit(palmerpenguins::penguins)
```

```sql
-- 用 SQL 直接查剛剛那個 R data frame（內建 DuckDB）
SELECT species, avg(body_mass_g) AS mean_body_mass_g
FROM penguins
GROUP BY species
ORDER BY species;
```

```python
# 再用 Python 畫圖，拿到的是同一份資料
r.penguins.plot.scatter(x="flipper_length_mm", y="body_mass_g")
```

三段程式碼是同一個 session、同一輪探索裡分三次呼叫，資料不用落地成檔案就能跨語言傳遞。

### 進階用法：放寬成可寫入專案目錄

預設的 `read_only` policy 不能寫檔，要讓 Agent 把分析結果、報表存進專案裡，在專案目錄執行：

```bash
uvx mcp-console config init
```

會產生 `.agents/console/config.yaml`，內容設 `sandbox.profile: workspace`，重啟 client 生效。這個 policy 允許寫入專案目錄本身，但仍然擋掉 `.git`、`.agents`、`.codex`、`.claude` 這類敏感路徑。

```diagram
title: MCP Console 如何用沙箱邊界包住 R/Python/SQL
desc: Agent 透過 MCP 呼叫 Console；Console 在同一個 process 裡跑 R、Python、DuckDB 三種引擎,讓它們互通資料;實際執行程式碼的沙箱與準備套件的沙箱分開設權限,各自對主機檔案系統與網路有不同邊界。
caption: 簡化示意,依 posit-dev/mcp-console README 與官方部落格文（2026-12-04）繪製;省略 R/Python 客製整合與多 session 並行細節。
---
<svg viewBox="0 0 640 340">
  <rect class="dg-zone" x="20" y="16" width="600" height="308" rx="8"/>
  <text class="dg-tag" x="36" y="38" dominant-baseline="central">本機（同一台主機）</text>

  <path class="dg-line" d="M190 90H250" marker-end="url(#arrow)"/>
  <path class="dg-line" d="M345 120V160" marker-end="url(#arrow)"/>
  <path class="dg-line" d="M530 120V160" marker-end="url(#arrow)"/>
  <path class="dg-line" d="M345 220V260" marker-end="url(#arrow)"/>
  <path class="dg-line" d="M530 220V260" marker-end="url(#arrow)"/>

  <rect class="dg-box" x="40" y="60" width="150" height="60" rx="6"/>
  <text class="dg-label" x="115" y="84" text-anchor="middle" dominant-baseline="central">Claude Code</text>
  <text class="dg-sub" x="115" y="104" text-anchor="middle" dominant-baseline="central">／Codex／Pi</text>

  <rect class="dg-box dg-box--accent" x="250" y="60" width="360" height="60" rx="6"/>
  <text class="dg-label" x="430" y="84" text-anchor="middle" dominant-baseline="central">MCP Console daemon</text>
  <text class="dg-sub" x="430" y="104" text-anchor="middle" dominant-baseline="central">R ＋ Python ＋ DuckDB（同一 process）</text>

  <rect class="dg-box" x="260" y="160" width="170" height="60" rx="6"/>
  <text class="dg-label" x="345" y="184" text-anchor="middle" dominant-baseline="central">執行沙箱</text>
  <text class="dg-sub" x="345" y="206" text-anchor="middle" dominant-baseline="central">read_only／workspace</text>

  <rect class="dg-box" x="450" y="160" width="160" height="60" rx="6"/>
  <text class="dg-label" x="530" y="184" text-anchor="middle" dominant-baseline="central">套件沙箱</text>
  <text class="dg-sub" x="530" y="206" text-anchor="middle" dominant-baseline="central">獨立讀寫／網路</text>

  <rect class="dg-box dg-box--ghost" x="260" y="260" width="170" height="56" rx="6"/>
  <text class="dg-label" x="345" y="288" text-anchor="middle" dominant-baseline="central">Session 記錄</text>

  <rect class="dg-box dg-box--store" x="450" y="260" width="160" height="56" rx="6"/>
  <text class="dg-label" x="530" y="282" text-anchor="middle" dominant-baseline="central">主機檔案系統</text>
  <text class="dg-sub" x="530" y="302" text-anchor="middle" dominant-baseline="central">／網路（依權限）</text>

  <text class="dg-edge" x="220" y="84" text-anchor="middle" dominant-baseline="central">MCP 呼叫</text>
</svg>
```

## 與現有工具的比較

| | MCP Console | 直接用 shell 工具跑 Python/R script | Jupyter 核心式 MCP server | E2B Code Interpreter（雲端沙箱） |
|---|---|---|---|---|
| 跨輪保留 state | ✓（物件、DB 狀態留在 session） | ✗（每次重開 process） | ✓（接在 Jupyter kernel 上） | ✓（雲端 sandbox 存續） |
| 本機 OS 層沙箱 | ✓（內建 read_only／workspace 兩種 policy） | ✗（跟 Agent 本身權限一樣大） | 視自架方式而定 | 跑在雲端，非本機 |
| R／Python／SQL 同進程互通 | ✓（DuckDB＋reticulate 橋接，免中間檔） | ✗ | 通常只服務單一 kernel 語言 | 依方案而定，不一定三者皆有 |
| 費用 | 免費、開源（MIT） | 免費 | 免費（需自架） | 依用量付費 |
| 安裝 | `uvx mcp-console configure-client claude` | 不需額外安裝 | 需自架 Jupyter server | 需註冊雲端帳號＋API key |

## 注意事項

- **官方標明是 Development preview**：README 寫明「interfaces may change」，介面和設定檔格式都還在變動中，拿去串進正式 agent pipeline 前要有心理準備之後升級可能要跟著調整。
- **預設的 `read_only` policy 只擋寫入和連網，不擋讀取**：本機這個帳號讀得到的檔案（包含 secrets）Agent 一樣讀得到，要自己額外在設定裡排除敏感路徑；透過 Codex 設定安裝時，Console 預設會「繼承 Codex 本身的權限」，如果 Codex 開了完整存取權，Console 的沙箱形同沒開，這點官方文件有特別提醒。
- **R 和 Windows 不是開箱即用**：Python／SQL 裝好就能跑，R 要自己另外安裝（例如用 rig）；Windows 要跑沙箱化 session 還需要 Windows 11 加上 Microsoft Execution Containers（MXC）功能，不是所有平台都一樣順。

## 今日收穫

這個系列前面介紹過不少「幫 Agent 省 token」的工具，走的都是索引路線——用結構化資料換掉重複讀檔或重複搜尋。MCP Console 省的是另一種重複：不是重複讀程式碼，而是重複「開一個新 process、重新 import、重新把資料讀進記憶體」。思路相通：讓 Agent 能用的環境「記得」上一輪做了什麼，省下的不是搜尋時間，是每次「回到起點」的成本。Posit（RStudio 的娘家）會做這個也不意外——分析工作的本質就是不斷追問下一個問題，把這個迴圈的成本壓低，才是真正好用的工具。

## 參考資料

- [posit-dev/mcp-console — GitHub](https://github.com/posit-dev/mcp-console)
- [Announcing MCP Console — Posit Open Source Blog（2026-12-04）](https://opensource.posit.co/blog/2026-12-04_announcing-mcp-console)
- [Install and connect — MCP Console 文件](https://github.com/posit-dev/mcp-console/blob/main/docs/CLIENTS.md)
- [Sandbox and capabilities — MCP Console 文件](https://github.com/posit-dev/mcp-console/blob/main/docs/SANDBOX.md)
- [MCP Console LICENSE（MIT）](https://github.com/posit-dev/mcp-console/blob/main/LICENSE)

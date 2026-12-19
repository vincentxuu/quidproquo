---
name: coding-cli-radar
description: 手動盤點並追蹤本機已安裝的 coding CLI（claude、codex、omp、opencode、grok、muse、pi、agy 等）的版本、更新、登入狀態與 prompt／工具 schema 變化。當使用者說「檢查 CLI 更新」「盤點手邊 CLI」「coding cli radar」「看看這些 CLI 有什麼變化」或想定期了解已安裝 CLI 時使用。只在使用者手動觸發時執行；不要建立排程或自動背景任務。
---

# Coding CLI Radar

手動觸發的本機 coding CLI 盤點與變化追蹤。資料存在 repo 外：`${CODING_CLI_RADAR_HOME:-~/.local/share/coding-cli-radar}/`。

## 指令

```bash
# 1. 掃描（寫入 snapshot）
node .agents/skills/coding-cli-radar/scripts/radar.mjs scan

# 2. 跟上一份 snapshot 比對
node .agents/skills/coding-cli-radar/scripts/radar.mjs diff

# 3. 選配：動態抓取關源 CLI 的 prompt hash 與 tool 清單（本機 loopback、dummy key、只留摘要）
node .agents/skills/coding-cli-radar/scripts/radar.mjs deep [claude|grok|agy...] [--keep-prompt]
```

- `scan`：偵測 PATH 上的 CLI、版本、安裝方式（npm/brew/bun/native）、登入狀態（只看檔案存在，不讀內容）、資料目錄大小與最後修改時間；對有 npm 套件的查 `npm view <pkg> version` 判斷是否落後。snapshot 檔名 `YYYY-MM-DD.json`（同日重跑加時間戳）。
- `diff`：對最近兩份 snapshot 比版本、latest、auth、路徑、資料目錄大小（變化 ≥ max(50MB, 25%) 才列）。
- `deep`：啟動臨時本機 HTTP server，用 dummy key 把 CLI 的 base URL 指過去，抓一次 request body 的 metadata，存 `${DEEP_DIR}/<cli>.json`（`promptChars`、`promptSha256`、`tools`（名稱/參數名/描述長度）、`toolsHash`、與上次的 `changed`）。預設不存 prompt 全文；`--keep-prompt` 才寫 `<cli>-prompt.md`。裡面的 prompt 與本地設定屬私資料，不要寫進 repo 或 research pool。
  - 目前支援 `claude`（`ANTHROPIC_BASE_URL`）、`grok`（`GROK_AGENT_HOST_MODEL_ENDPOINT`，server 需回 `/models`）、`agy`（`AGY_LLM_GATEWAY_URL` / `GOOGLE_GEMINI_BASE_URL`）。
  - 需要對應 CLI 已登入或可接受 dummy key；失敗只會印 error，不影響 snapshot。

## 執行流程

1. 跑 `radar.mjs scan`，再跑 `radar.mjs diff`。
2. 若使用者要「深入了解」或 diff 顯示有版本／工具變化，再跑 `radar.mjs deep`（可指定 CLI）。
3. 對有變化的 CLI，用官方 changelog／docs 補查（Groundlane web_fetch；URL 見 `references/watchlist.md`），整理：
   - 版本前後、更新了什麼、有沒有 breaking change 或需要重新登入
   - 若 `deep` 顯示 `changed.prompt` 或工具增減，列出具體新增／移除的工具名
4. 輸出精簡 digest 給使用者（表格：CLI、舊→新、重點、建議動作）；需要存檔時由使用者指定位置，不要自動 commit。

## 注意

- 只在使用者明確要求時執行；**不要排程**、不要新增 launchd／cron／GitHub Action。
- `scan` 會跑 `du` 掃大目錄（如 `~/.codex`），可能花幾秒；`deep` 每個 CLI 最多等 25 秒。
- 不讀取 auth 檔內容；`auth` 只記存在與否。
- 已知清單與官方連結見 `references/watchlist.md`；要新增 CLI 時同步更新 `scripts/radar.mjs` 的 `CLIS` 陣列與 watchlist。

產出 CursorBench 4.1 異動報導（中英雙語，series order 16）：GPT-6.3 Astra Max 以 67.7% 登頂並擠下 Gemini 4 Neon Extra High（65.4%），並更新 `src/data/daily-signals/benchmark-snapshot.json`。

- 產出檔案：`src/content/posts/daily/2026-12-20-benchmark-cursorbench-gpt-6-3-astra.md`、`src/content/posts/daily/2026-12-20-benchmark-cursorbench-gpt-6-3-astra-en.md`、`src/data/daily-signals/benchmark-snapshot.json`
- 圖解：已加入 CursorBench 4.1 成本 × 分數散點圖（`dg-*` SVG）；`check:diagram-geometry` 與 `check:diagram-text` 皆 0 錯誤
- `diagram-preview 未跑：無瀏覽器，check:diagram-text 已過`（`/home/runner/.cache/ms-playwright/chromium_headless_shell-1208/chrome-headless-shell-linux64/chrome-headless-shell` 不存在，以 `--skip-if-no-browser` 跳過）
- `toolDegradation`：Groundlane MCP（`web_search`／`web_fetch`／`web_extract`）整體可用，未降級至其他搜尋工具；但 `web_search` 回報 `tavily`／`exa`／`brave` 暫不可用（`you` 部分查詢失敗），實際由 `keenable`／`browserbase`／`you` 合併回傳。`arena.ai/leaderboard/agent` 與 `arena.ai/leaderboard/code/webdev` 被 browser challenge 阻擋，`swebench.com`、`morphllm.com/leaderboard` 與 Hugging Face Open LLM Leaderboard 仍為 JS 空殼頁面，改以 `benchleader.com`、`lmarena.ai/company/leaderboard-changelog` 與 `llmbenchmark.ai` 交叉確認。

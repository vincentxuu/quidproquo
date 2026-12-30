產出 2026-12-20 GitHub Digest（4 repos + 2 releases，中英雙版）。
- toolDegradation：`gh api` 對 watchlist 框架 repo 回 403（不在 session 範圍），curl 被擋；改用 Groundlane web_fetch 讀 releases.atom 與 repo 頁面。Trending 來源用 jastfan/github-trending 每日存檔（web_search 經 keenable）。未逐一檢查全部 13 個框架，只確認 LangGraph、Claude Code、Mastra（Mastra 皆 patch 級，略過）。
- 圖解：無適合段落
- diagram-preview 未跑：新檔沒有 diagram 區塊
- 未跑完整 `pnpm verify`；跑了 check:references／lang-parity／tw／series-order／no-emoji，新檔 0 error。

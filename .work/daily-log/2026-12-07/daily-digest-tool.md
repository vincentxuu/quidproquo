產出工具推薦：mcpfs（openai/mcpfs），把 MCP server 掛成唯讀 FUSE 檔案系統。中英雙版。

候選篩選：GitHub 搜尋 MCP server 新 repo 多為 1–4 星 toy project；改用 web_search 發現 openai/mcpfs（2026-12-06 HN 討論，2,432 stars，Apache-2.0）。gh 對該 repo 回 403（未附加），Stars／授權改用 Groundlane web_fetch 讀 api.github.com 確認；README 以 Groundlane web_fetch 讀取。

圖解：無適合段落（README 以文字與指令為主，未硬畫）。
toolDegradation：gh api 403（repo 未附加）→ Groundlane web_fetch 讀 GitHub API。

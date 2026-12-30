產出 2026-12-03 GitHub Digest（中英雙版）：trending 選 obra/superpowers、cathrynlavery/diagram-design、firecrawl/firecrawl、zhouxiaoka/autoclip；release 選 agno v3.3.0（breaking）、crewAI 1.15.48。

- toolDegradation：Firecrawl Alexandria（github-com provider）用來查 agno/pydantic-ai/crewAI/claude-code/browser-use 的 release 詳情時額度用完（daily MCP credits ran out），改用 Groundlane web_fetch 直接讀各 release 頁面取得完整內容；trending repo 候選的 star 數與每日漲幅改用 `gh api search/repositories` + Groundlane `web_fetch` 讀 `github.com/trending?since=daily`。
- 圖解：無適合段落（近期 github-digest 慣例皆為純文字新聞條列，未畫圖）。
- 讀 release 用的 13 個框架 repo 之前未掛載到本 session，用 `add_repo` 補了 read-only git 存取（僅供排除「可能需要 clone」的備援路徑，實際查詢改走 Firecrawl Alexandria／Groundlane，未真的 clone）。

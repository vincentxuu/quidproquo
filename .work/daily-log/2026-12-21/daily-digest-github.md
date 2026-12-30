產出：2026-12-21 GitHub Digest（4 repos + Pydantic AI v2.83.0），中英雙版。
- toolDegradation：`gh api repos/*/releases` 回 403（session 只授權 quidproquo、gatelane）→ 改用 Groundlane `web_fetch` 讀 `releases.atom`；`curl` 被擋；trending 讀 github.com/trending，star 數用 `gh api search/repositories`。
- 48 小時內框架 release 只有 patch（langgraph 1.3.5、crewAI 1.15.53/54、mastra 1.44.1），僅收 pydantic-ai v2.83.0。claude-code v2.1.353 昨天已收，未重複。
- AG-UI 採用名單為 README 自述，文中已標註未另查證。
- 圖解：無適合段落。diagram-preview 未跑（無 diagram 區塊）。

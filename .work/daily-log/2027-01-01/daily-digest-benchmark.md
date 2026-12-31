# daily-digest-benchmark — 2027-01-01

本次產出：SWE-bench Verified 榜第 1 名易主（華為 Lingxi v2.0 x MiniMax-M2.5 以 81.2% 登頂，前冠軍 Sonar／live-SWE-agent 79.2% 各退一名；Tokfinity InfCode 79.4% 進第 2），觸發發文規則，產出雙語文章 `2027-01-01-benchmark-swe-bench-lingxi.md`／`-en.md`，並更新 `src/data/daily-signals/benchmark-snapshot.json`（series order 20）。

例外紀錄：

- `toolDegradation`：Groundlane MCP 可用（web_fetch／web_extract 正常）；但 `web_search` 底層的 tavily／exa／brave／you 多數時間不可用，Groundlane 自動降級到 keenable public endpoint／browserbase 完成查詢，無需手動降層。
- 官方 SWE-bench leaderboard 無公開整表快照，前五名分數取自官方 `leaderboards.json` 的 `Verified` 子榜；Lingxi 逐 repo 分佈取自提交 PR #432 的 checklist 摘要（官方已合併，提交方自報，已在文中标注）。
- Arena Agent Index／Code Arena WebDev／CursorBench／AA Coding Agent Index：48 小時內無前三名變動或新 SOTA 公告信號，未觸發。
- diagram-preview 未跑：無瀏覽器（Playwright chromium 未安裝），`check:diagram-text` 與 `check:diagram-geometry` 均已 0 error 通過。
- 圖解：文章放 1 張 v1.5→v2.0 機制前後對照 diagram（中英各一，座標相同只換文字）。
- E0 參考查核：infographic-design 的 RE:LAB 本機副本（`~/.claude/skills/infographic-design/library/relab/`、`.work/infodesign-collect/`）在此環境不存在，已按 skill 指示改讀 `references/relab-method.md` 並用 Groundlane 抓 relab.cc／whatthedata.cc 作品內頁確認手法後再畫。

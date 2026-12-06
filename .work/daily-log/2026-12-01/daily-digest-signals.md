產出 `src/data/daily-signals/2026-12-01.json`，36 則信號，涵蓋三層搜尋（廣域主題 9、官方 blog 直讀約 75、社群 3、全球區域矩陣 8）。

例外：
- `toolDegradation`：Groundlane `web_search` 每次呼叫 tavily/brave/you 皆回報 unavailable，自動降級到 keenable 公開端點，未影響結果，不需走下一層 fallback。
- 以下官方來源本次讀不到內容（已改用其他來源交叉確認或判定當日無新文）：`deepmind.google/blog`（瀏覽器渲染回空頁，js_empty_document，重試一次仍空）、`sensetime.com/cn/news`（同樣 js_empty_document）、`bvp.com/atlas`（js_empty_document）、`replit.com/blog`（UPSTREAM_ERROR browser-challenge）、`blog.palantir.com`（challenge_response，僅拿到頁面骨架）、`artificialintelligence-news.com`（202 空內容）。
- 本機 git 偵測到舊的本地 `main` 分支與 `origin/main` 分歧（50 筆未推送的本地 commit vs. 104 筆遠端新 commit，應是容器建立時的分支快取與後續多個 session 推進造成），已將舊分支改名保留為 `main-local-stale-20261130`，另開 `main` 追蹤 `origin/main` 後繼續；未刪除任何 commit。
- 社群層（HN／Reddit）三個查詢皆未命中 48 小時內的合格候選，0 筆為正確結果。
- 已排除一則候選（Alibaba Cloud Linux 4 agent 效能文）因與 `seen-signal-urls.txt` 中既有 URL 完全重複。
- 圖解：本 routine 只產出 JSON 中繼檔，無正文段落，不適用圖解。

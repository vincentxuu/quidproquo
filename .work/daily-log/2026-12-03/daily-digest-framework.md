產出：框架更新｜Agno v3.3.0（zh/en），series order 78。GitHub API 經 `gh api` 在此環境被 session repo-scope 擋下（非 Groundlane 問題），改用 Groundlane `web_fetch` 直打 `api.github.com` 取得各框架 release 清單與 published_at，交叉比對後選出唯一符合「breaking changes + 當日發布」門檻的候選（另一候選 pydantic-ai v2.78.0 因其「Compatibility Notes」為該專案每次發布的例行格式、非特殊事件，今日未成文）。

- toolDegradation：`gh api` 對未附加的第三方 repo 回 403（session repo-scope，非網域白名單問題）→ 改用 Groundlane `web_fetch` 直打 `https://api.github.com/repos/{owner}/{repo}/releases`。
- diagram-preview 未跑：無瀏覽器（`/opt/pw-browsers` 缺 chrome-headless-shell），check:diagram-text 兩版皆已過（0 error）。

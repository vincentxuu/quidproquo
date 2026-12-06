產出 2026-11-30 AI Agent GitHub Digest（中英雙版）：4 個 trending repos（agent-desktop-fleet／100x-engineer-skill／cybedefend／google-trends-for-agent）+ AG2 1.4.0 release。

- GitHub MCP connector 的 repo 存取範圍只含 vincentxuu/quidproquo 與 lanefoundry/gatelane，`gh api repos/{owner}/{repo}/...`（結構化 API 主要方法）對框架 repo 全部回 403；改用 Groundlane `web_fetch` 讀各框架的 `/releases` 與 `/releases.atom` 頁面取得確切發布時間，`gh api search/repositories`（搜尋端點）則不受此限制，可正常用於找候選 repo。toolDegradation：gh api repos/* 403（session 範圍限制）→ Groundlane web_fetch 讀 releases.atom。
- 原本挑選的 es-ine/mcp（INE MCP）已在 2026-11-28 的 daily-digest-tool 文章寫過，換成 meka-im/google-trends-for-agent 補 MCP 類別多樣性。
- Pydantic AI v2.77.0 雖在 48 小時窗內，但已被 2026-11-29 的 digest 寫過，今天只收 AG2 1.4.0 一個 release。
- check:tw 擋到 4 處「技術棧」（A 級用語），已改成 Tech Stack 後重跑確認 0 error。
- 圖解：無適合段落（全文是條列式 repo／release 介紹，無多步驟流程或比較矩陣可畫）。

# daily-digest-framework — 2026-12-10

本機補跑（雲端 routine 因用量上限未執行）。產出 1 篇（中英雙版，order 85）：Mastra @mastra/core v1.89.0（run-level pinning 修多伺服器中途換模型、Gateway fetchCredits、build logs 分頁、六項 breaking changes）。

- 掃描方法：`gh api` 逐一查 12 個追蹤 repo 最新 release（published_at >= 2026-12-09）。
- 淘汰：LangGraph 1.3.1（純 perf patch，1.3.0 昨日已報導）；Claude Code v2.1.341（每日 patch，以修 bug 為主、僅新增 customHeadersHelper 設定，無新 agent 原語，依慣例跳過）；Composio CLI beta、Haystack v3.6.0-rc1（pre-release）；Agno v3.3.2（2026-12-08 21:27Z 發布，屬 12-09 時間窗，昨日補跑未收錄，今日不重複計入窗口）。
- 圖解：1 張 run-pinning 三步流程圖，中英同座標；diagram-preview 中英皆 ✓（首版 EN 副標跨框線，已縮短後重跑通過）。
- check:references 全站 0 error（本支兩檔無 WARN）；check:tw 0 blocking；diagram-text 0 error。

產出：Pydantic AI v2.77.0 框架更新（中英雙版），主軸是 compact_history() hook／request_compaction() 把 compaction 從被動變主動可觸發。

- 掃過 watchlist 12 個追蹤框架（langgraph, crewAI, MCP spec, mastra, pydantic-ai, agno, claude-code, composio, haystack, dspy, smolagents, llama_index），只有 pydantic-ai v2.77.0（2026-11-27 發布）落在過去 24–48 小時窗內且非 prerelease；composio 同窗內的版本是 beta prerelease，依規則跳過。
- gh api 對這些第三方 repo 回 403（session 未 attach，僅限 vincentxuu/quidproquo、lanefoundry/gatelane），改用 Groundlane `web_fetch` 直接打 `api.github.com` 公開端點取得 release 資料，正常取得結果。
- diagram：補一張前後對照圖（compaction 被動 vs 主動觸發），中英版座標一致，第一版 box 高度／間距太窄觸發 check:diagram-text 的 TEXT-OVERLAP／TEXT-CROSSES-BOX-EDGE，已改寬高度與縮短文字修到 0 錯誤。
- diagram-preview 未跑：無瀏覽器（/opt/pw-browsers 缺 chrome-headless-shell），check:diagram-text 已過 0 錯誤。
- check:references／check:lang-parity／check:tw／check:series-order／check:no-emoji 全部跑過，新檔 0 WARN／0 ERROR。

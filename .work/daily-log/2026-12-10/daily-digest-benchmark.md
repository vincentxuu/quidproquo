# daily-digest-benchmark — 2026-12-10

本機補跑（雲端 routine 因用量上限未執行）。今日無 Benchmark 異動，未產出文章；已更新 `src/data/daily-signals/benchmark-snapshot.json`（date 2026-12-10）。

- CursorBench 4.1（benchlm，資料驗證日 12-09）：前三 Gemini 4 Neon 65.4／GPT-6.2 Astra 65.2／Gemini 4 Carbon 61.5，與快照相同。
- AA Coding Agent Index：Copilot Fusion 第一（60.1）為 12-08 已報導事件，本日新聞皆為 GA 後續報導，未觸發。
- SWE-bench 官網與 lmarena.ai 為 JS 頁面，Groundlane 抓不到榜單資料（沿用既有限制，見 Q-023）；新聞面只有 Nanbeige4.3-3B、OpenFrogNano 等單模型自報分數，未進 Verified 前三。
- toolDegradation：Groundlane web_search 部分 provider unavailable（tavily/brave），you/keenable/brave 實際回結果；web_fetch 對 JS 排行榜頁面回空內容，改用 benchlm 鏡像。
- 研究池：先查 ai/evaluation（1 筆命中為 12-09 補跑來源，與本日結論無關）。

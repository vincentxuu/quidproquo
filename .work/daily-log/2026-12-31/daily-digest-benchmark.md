# daily-digest-benchmark — 2026-12-31

今日無 Benchmark 異動，未產出文章（快照 `src/data/daily-signals/benchmark-snapshot.json` 已更新為 2026-12-31 查核結果）。

- Groundlane MCP 成功：web_search 內建 tavily/exa/brave/you 部分時段不可用，自動降級 keenable/browserbase 供應器完成搜尋（依 skill 慣例視為可用，未記 toolDegradation）；web_fetch 正常，但 benchleader `/benchmarks/agent`、`/agent-arena` slug 404，改用 keenable 摘要與 benchlm 鏡像交叉核對。
- SWE-bench Verified：curl 直連官方 leaderboards.json（4.09MB，180 筆），sha256 83cd949a… 與 12-26 起各日查核相同 hash 逐位元一致，前五不變。
- Agent Arena Index（28 Dec board）前五順序不變（Fable 5.2 1440.9／Astra 1394.8／Opus 5.5 1383.4／Opus 5.6 high 1379.8／Sonnet 5.6 1349.4），僅 Elo 微幅漂移。arena.ai Agent Coding Index 即時視圖顯示 Sonnet 5.6 1384 進第 3，屬已報導模型間漂移、無新模型進前 3、第 1 名不變，且未能與第二來源核對列序，未觸發。
- Code Arena WebDev（23 Dec board）前五不變；CursorBench 4.1（benchlm 27 Dec board）前五不變；AA Coding Agent Index 前二不變（AA 官方仍 12-17 並列 60 口徑）；Terminal-Bench 4.1 官方榜與 12-24 已報導一致。
- 48 小時新聞窗：無新 benchmark 發佈或前 3 名變動。
- 圖解：無產出文章，不適用。

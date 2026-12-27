# daily-digest-benchmark 2026-12-28

今日無 Benchmark 異動，未產出文章；已更新 `src/data/daily-signals/benchmark-snapshot.json`（date 與 notes）。

查核結論：
- SWE-bench Verified：curl 直連官方 leaderboards.json，sha256 `83cd949a…` 與前兩日逐位元一致，前五 79.2/79.2/78.8/77.4/76.8 不變。
- Arena Agent Index（benchleader 鏡像，23 Dec board）：前五不變（Fable 5.2 1449／Astra 1395／Opus 5.5 1387.6／Opus 5.6 1364.7／Sonnet 5.6 1340.9）。
- Code Arena WebDev（benchleader，23 Dec board）：前五不變（Astra 1938／Opus 5.6 1853／Opus 5.5 1820／Fable 5.2 1815／Kimi K3.2 Flash 1780）。
- CursorBench 4.1（benchleader，27 Dec 讀取）：前五 67.7/65.4/65.2/63.9/61.5 不變。
- AA Coding Agent Index（benchlm 鏡像 12-27）：Perplexity CLI 60.2 第一、前二不變。
- 搜尋面（web_search 兩組 skill query）無新 SOTA 公告、無新 benchmark 發佈進入觸發條件。

例外：無 toolDegradation（Groundlane MCP 可用，僅其內建 provider 自動降級 keenable/browserbase）；無圖解需求（未產出文章）。

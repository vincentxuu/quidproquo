# daily-digest-benchmark — 2026-12-26

今日無合格 Benchmark 異動，未產出文章。

- toolDegradation：無降級；Groundlane MCP 正常（web_search 內建 tavily/exa/brave 皆不可用，自動降級 you/keenable/browserbase，依 skill 慣例視為可用；web_fetch 直連官方頁正常）。
- 圖解：未產文，無適合段落。
- 查核範圍：SWE-bench Verified（curl 官方 leaderboards.json，409KB 逐位元比對 sha256 無變化，最新條目 2026-02-26，前五 79.2/79.2/78.8/77.4/76.8）、Arena Agent Index 與 Code Arena WebDev（benchleader 鏡像 23 Dec board，前五皆與快照一致）、CursorBench 4.1（benchlm 12-25 board，第一仍 GPT-6.3 Astra 67.7%）、AA Coding Agent Index（benchlm 鏡像 12-25 擷取，Perplexity CLI 60.2／Copilot Fusion 60.1 前二不變）。
- 未觸發：BenchLeader 綜合 Index（週榜 21–27 Dec）Opus 5.6 以 90.5 登頂，屬第三方聚合榜、非 watchlist benchmark，且 AA 口徑登頂已在 12-23 報導。
- benchmark-snapshot.json 已更新（date → 2026-12-26，notes 追加查核結論，各 top5/top3 欄位結構維持）。
- series order 未動（上一位仍為 18）。

---

# daily-digest-benchmark — 2026-12-26（第二次 run，獨立作業）

本日既有榜單全部平盤；觸發「新 benchmark 發佈」，產出 ProgramBench Pro 首發榜雙語報告（AI Benchmark Watch order 19）。

- 產出：src/content/posts/daily/2026-12-26-benchmark-programbench-pro-sonnet-5-5.md（+ -en.md），series order 19。
- toolDegradation：無降級；Groundlane MCP 正常（web_search 內建 tavily/exa/brave 多次不可用，自動降級 you/keenable/browserbase，依 skill 慣例視為可用；web_fetch 正常，benchleader/benchlm 鏡像可抓）。
- 查核範圍：SWE-bench Verified（curl 官方 leaderboards.json，4.0MB，sha256 83cd949a… 與 12-25 查核 hash 一致，逐位元無變化）；Arena Agent Index（benchleader 鏡像 23 Dec board）前五不變；Arena Coding text rating（24 Dec board）第一仍 GPT-6.3 Astra 1584，快照舊欄位為不同口徑，已更新為 24 Dec 數字，無易主；Code Arena WebDev（23 Dec board）前五不變；CursorBench 4.1（benchleader 21 Dec board）第一仍 Astra 67.7%；AA Coding Agent Index 無新第一。
- 觸發：ProgramBench Pro（Einsia AI／Navers Lab + 清大等 11 校，12-23 發佈，arXiv 2612.33947）——新 benchmark 發佈條件；官方榜 Claude Sonnet 5.5 (max) 69.1 第一（GPT-6 Astra 67.4／Opus 5.5 67.2／GPT-6.1 Sol 64.6，其餘 7 模型 <35）。官方自測結果已於文中標注，未見第三方複現。
- benchmark-snapshot.json 已更新：date → 2026-12-26、notes 追加本 run 查核結論、新增 programbench_pro_top5 欄位（首發快照）。
- 圖解：本篇為新榜首發＋分析文，排名表已承載結構資訊，無多步驟流程或前後對照可畫，未加圖（依 common skill「純新聞條列不硬畫」）。
- 註：本 run 與同日另一 benchmark run 獨立作業，未參考其 daily-log 內容；此檔為共用檔案，故以追加區段方式保留雙方紀錄。

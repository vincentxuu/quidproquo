無 Benchmark 異動，未產出文章。

- SWE-bench Verified：curl 直連官方 leaderboards.json（4.09MB、180 筆）sha256 83cd949a… 與 12-26/12-27/12-28 查核相同 hash 逐位元一致，最新條目 2026-02-26，前五 79.2/79.2/78.8/77.4/76.8 不變。
- Arena Agent Index（benchleader，23 Dec board，28 Dec 讀取）前五 Fable 5.2 1449／GPT-6.3 Astra 1395／Opus 5.5 1387.6／Opus 5.6 high 1364.7／Sonnet 5.6 1340.9 不變；Code Arena WebDev（lmarena_webdev，23 Dec board）前五 1938/1853/1820/1815/1780 不變（Kimi K3.2 Flash 進第 5 為 12-23 已報導事件）；Arena Coding text rating（24 Dec board）第 1 名 GPT-6.3 Astra 1584 不變。
- CursorBench 4.1（benchleader＋benchlm，28 Dec board）前五 67.7/65.4/65.2/63.9/61.5 不變；AA Coding Agent Index（benchlm 鏡像 12-28 擷取）Perplexity CLI 60.2／Copilot Fusion 60.1／Claude Code+Opus 5.6 59.8，前二不變；Terminal-Bench 4.1（benchleader，result dated 22 Dec）前五與 12-24 已報導官方榜一致。
- 新聞面 48 小時窗：無新 benchmark 發佈或前 3 名變動。DualEntry 會計 benchmark（12-24，BusinessWire）非 Agent 類且超窗；Senior SWE-bench（arXiv 2612.35119，12-21 提交）超窗；Terminal-Bench-fn（fidian.ai，12-27 X）為第三方研究變體、單一來源未驗證；Grok AA Intelligence 60.0（12-28）為未上榜傳聞、非本 routine 榜單——皆未觸發。
- toolDegradation: 無降級。Groundlane MCP 可用；web_search 內建 tavily/exa/brave/you 部分時段不可用、由 Groundlane 自動降級 keenable/browserbase；benchleader `/benchmarks/code_arena_webdev` 與 `/benchmarks/aa_coding_agents` slug 回 404，改用 keenable 摘要（lmarena_webdev）與 benchlm 鏡像交叉比對。arena.ai／swebench.com 官網頁沿用既有限制未直抓。
- 快照已更新：src/data/daily-signals/benchmark-snapshot.json（date → 2026-12-29，notes 追加當日查核結論；各榜前五欄位數值不變，morphllm_top3 維持 null）。
- diagram-preview 未跑：無新增文章。

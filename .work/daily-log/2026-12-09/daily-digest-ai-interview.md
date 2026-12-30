產出 2026-12-09 AI Engineer 面試日練（ML System Design：長尾商品搜尋的混合檢索，BM25 + two-tower ANN + RRF）中英兩版，series order 112。
- 本機補跑（雲端 routine 因用量上限未執行），於 git worktree branch daily/2026-12-09-backfill 產出
- toolDegradation：無（Groundlane MCP web_search／web_fetch 可用；並行查詢撞 CONCURRENCY_LIMIT，改為逐筆送出後正常；algomaster、dev.to 頁面只抓到前段，引用內容限於已讀部分）
- 圖解：1 張 flow-diagram（兩路檢索並行、RRF 合併、交給 ranker），中英各一
- 英文版直接撰寫，未呼叫 post-translate
- research pool 未寫入（補跑任務限定只改本 routine 產出檔）

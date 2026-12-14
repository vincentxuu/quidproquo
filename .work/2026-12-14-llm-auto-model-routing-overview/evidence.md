# evidence：2026-12-14-llm-auto-model-routing-overview

日期：2026-12-14。同目錄的 `scan.md`、`papers-*.md`、`products-*.md`、`eng.md` 是研究筆記的 deep-read 副本（2026-12-11 抽取），正文的論文數字（LLMRouterBench 31.7%、Misguided 六個商用路由器）、OpenRouter／GitHub 自承原句、Bedrock fallback model 原句、AgentCore fallback 定義都出自那裡；產品相關句子 2026-12-14 已由 `.work/2026-12-14-llm-auto-model-products/recheck-a.md`、`recheck-b.md` 重查。

- ChatGPT 收回時間點（2025-12-11、2026-09-14）：recheck-a 原句。
- Bedrock「fallback model acts as an anchor」：recheck-b §7。
- AgentCore「Fallback applies only to error responses」：recheck-b §8。
- 系列地圖只連已存在的 order 1；其餘 order 不放連結。
- 主圖：flowchart，拒絕路徑（無合格候選、不能重試）都畫到「回明確錯誤」終點；放行路徑到「回應＋決策日誌」。「下一輪 order 6」改成 chip，與其他 order 標記一致。

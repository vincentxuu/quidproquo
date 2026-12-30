產出 AI Tool of the Day #96：RELAI Agent Eval Loop（relai-ai/agent-eval-loop，Apache-2.0，89 stars，Claude Code／Codex plugin，把合併過的 PR 轉成凍結 eval 幫 coding agent 打分並自動改善設定），中英雙版。

- 候選來源：GitHub `gh search repos`（MCP server／model context protocol，過去 24 小時新建）全部 ≤7 stars 且無明顯新聞價值；改用 Groundlane `web_search` 查 Product Hunt 今日發布，選出本篇（對比候選 icons8/hub 因「無提示自動執行」風險偏高、權限疑慮較大未選）。
- 圖解：一張循環圖（讀 PR → 建 eval／凍結 → agent 解題打分 → improve 改善重跑），中英各一；套用 loop.md 模板時發現 data-step 編號沿用模板的 5 步（本篇只有 4 步）會報錯，已修正為 4。
- diagram-preview 未跑：無瀏覽器（executable 不存在），check:diagram-geometry／check:diagram-text 中英版皆已過。
- check:references／check:lang-parity／check:tw（0 blocking）／check:series-order（exit 0，無撞號）／check:no-emoji 皆過。

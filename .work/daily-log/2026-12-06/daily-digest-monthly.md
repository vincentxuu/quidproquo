產出 2026 年 11 月 AI Agent 月報（zh-TW + en），三條主線：自主攻擊 agent 三方獨立證實並連到 Cairn 自主找 0-day 與 MCP 協定層兩起身分驗證漏洞；模型定價表面趨同但 promo 到期／model 退役讓 mini／nano 層實際支出悄悄漲 2-4 倍；Anthropic 完成史上最大 IPO。

例外與備註：
- 獨立 agent 派遣：本次 session 沒有 Task/Agent 等可呼叫的子代理工具，post-verify／post-review 由撰寫者本人不帶初稿結論重新查證完成，非另開獨立 agent session；已在 `.work/reviews/2026-12-06-ai-agent-monthly-2026-11.md` 開頭記錄此限制。
- 查證中發現並修正自己初稿的兩處錯誤（運算支出承諾單位算錯 10 倍、營收成長率引用了可信度較低的二手來源）才定稿，過程見 review 檔 post-verify 節。
- 查證中發現並修正了 11/20 週回顧裡 Anthropic IPO 定價資訊過時（寫成 roadshow 擬定區間而非最終定價），已回頭修正該篇中英文版並附更新紀錄，記入本期「我們寫錯的」。
- 圖解：在主線一加了一張揭露時程時間軸（中英文版座標相同），其餘段落判斷無適合的結構可畫圖。
- diagram-preview：容器無瀏覽器，已 `--skip-if-no-browser` 跳過；`pnpm check:diagram-text` 已過（0 error），圖的 parseDiagram 結構驗證也通過。
- toolDegradation：無，全程使用 Groundlane `web_search`／`web_fetch` 完成研究，未降級到其他 fallback 層。

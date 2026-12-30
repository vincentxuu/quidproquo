產出 2026-12-05 AI Engineer 面試日練（星期六固定主題 Paper Reading）：ViBES（arXiv:2611.39967，Iowa State University，2026-11-29 提交）——有工具呼叫預算限制的 agentic 多模態 RAG，reward 同時算答案正確與 gold evidence recall，中英雙版（series order 108）。練習題模擬面試官問「怎麼把一次性客服 RAG 改成有預算限制的 agentic 版本，reward 怎麼設計」。

- 加權設定：`interview-focus.json` 的 `ai-engineer.weights` 全部為 1，無加權覆寫，照星期六固定排程產出 Paper Reading。
- 圖解：中英雙版各畫一張流程圖（flowchart，手寫 diagram SVG，非 flow-diagram），示意 policy 在預算內判斷「證據夠不夠回答」與「預算用完沒」的決策迴圈；`check:diagram-geometry`／`check:diagram-text` 兩版皆 0 錯誤。
- diagram-preview 未跑：環境瀏覽器版本不符（script 要 `chromium_headless_shell-1208`，環境裝的是 `-1243`），已改用離線的 `check:diagram-geometry` 與 `check:diagram-text` 驗證，皆過。
- `check:references`／`check:lang-parity`／`check:tw`／`check:series-order`／`check:no-emoji` 對新檔案全部通過；`check:series-order` 僅既有系列的「缺號」warn（非撞號），不影響本次。
- 未觸發 fallback 降級：Groundlane `web_search`／`web_fetch` 全程正常，候選論文與延伸閱讀連結（DeepEyes arXiv:2505.14362、MC-Search arXiv:2603.00873）皆已讀取原文確認。

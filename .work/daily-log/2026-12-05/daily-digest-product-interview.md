產出 Technical PM 主題（星期六，order 108）：RFC/ADR 框架 + Twilio rate limit／驗證簡訊衝突練習題，案例用 Twilio Verify 分流架構，中英雙版。

- 加權設定：`interview-focus.json` 的 `product-builder.weights` 全部為 1，照星期預設出題，無加練覆寫。
- 圖解：1 張前後對照圖（驗證簡訊從共用限流拆成獨立路徑），中英各驗證 check:diagram-geometry／check:diagram-text 皆 0 error；diagram-preview 未跑：無瀏覽器（headless shell 執行檔不存在），check:diagram-text 已過。
- 搜尋：Groundlane MCP 可直接呼叫，未降級。

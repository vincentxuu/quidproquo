產出 Product Builder 面試日練 2026-11-30（Product Sense，order 103）：用 Figma 真實面試題「企業客戶 vs 個人設計師功能需求怎麼排優先序」練分群與取捨，點出把 CIRCLES 唸出口反而是扣分訊號，附一張流程圖示意三個候選方向的淘汰與排序邏輯，案例是 Canva 的四維度分群法。中英雙版皆已產出。

- 加權設定：`src/data/interview-focus.json` 的 `product-builder.weights` 全部為預設 1，無加練覆寫，照星期輪替走 Product Sense（週一）。
- 圖解：補了 1 張流程圖（拆解思路第 4 步的方向淘汰與排序邏輯），中英版座標相同只換文字；`check:diagram-geometry`、`check:diagram-text` 皆 0 error。
- diagram-preview 未跑：無瀏覽器（`/opt/pw-browsers` 缺 chrome-headless-shell 執行檔），`check:diagram-text` 已過。
- 其餘 targeted verify（check:references、check:lang-parity、check:tw、check:series-order、check:no-emoji）皆通過；check:tw 僅既有檔案的 WARN（與本次新檔無關）；check:series-order 僅既有的「缺號」WARN，可忽略。

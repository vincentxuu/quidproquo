產出 2026-12-01 Metrics & Analytics 日練（中英雙版），練習題用 KORE1 整理的真實試用註冊 A/B 測試讀數，今日案例用 Robinhood 複合指標方法。

- toolDegradation：Groundlane `web_search` 的 tavily/brave/you provider 都回 unavailable，自動降級到 keenable public endpoint，仍取得可用結果，未需手動換層。
- 畫了 1 張樹狀圖（北極星指標 + 4 個輸入指標），check:diagram-geometry / check:diagram-text 皆 0 錯誤。
- diagram-preview 未跑：無瀏覽器（/opt/pw-browsers 缺 chrome-headless-shell），已用 --skip-if-no-browser 跳過；check:diagram-text 已過。

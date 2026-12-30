產出資安警報：Docker Sandboxes 第二個 CVE（CVE-2026-136998，agent kit 版本置換繞過憑證綁定），中英雙版，series order 93。

- 事件來源：Endor Labs 官方技術分析 + The Hacker News，兩個獨立來源交叉驗證，無單一來源標注需求。
- 圖解：已加 1 張循序圖（攻擊鏈 6 步），中英版座標相同、座標已通過 check:diagram-geometry / check:diagram-text（0 錯誤）。
- diagram-preview 未跑：此沙箱無瀏覽器（`/opt/pw-browsers/chromium_headless_shell-1208` 不存在），check:diagram-text 已過 0 error。
- check:references / check:lang-parity / check:tw（0 blocking）/ check:series-order（0 blocking）/ check:no-emoji 皆已針對全站跑過，新檔案無問題。
- 曾評估的其他候選事件：ServiceNow PromptJack（CVE-2026-18883，indirect prompt injection）與 SAP "Project Granite" GitHub token 竊取——後者的 AI agent 涉入未經 SAP 官方證實（多家媒體皆標注「未確認」），不符合觸發條件，故未採用。

推薦 mcp-sentinel（Jokudneh/mcp-sentinel）——stdio MCP 代理，擋破壞性指令／路徑穿越／金鑰外洩／疑似 prompt injection，中英雙版已發。選案理由：與同日另一篇 Bagel MCP 漏洞日報（prompt injection → SQL 任意讀寫／rsync RCE）主題直接呼應，在「注意事項」誠實標出目前規則表未必覆蓋 Bagel 那兩個具體注入手法。

- 候選比較：Zwony/mcphound（MCP 多身分授權掃描器，BOLA/IDOR）、McFlurry76/ai-security-gate（整合既有掃描器的安全閘門，偏薄包裝）；最終選 mcp-sentinel，因主題呼應度最高且 README 最完整。
- 圖解：1 張循序圖（AI 助理／mcp-sentinel／MCP server 三方，8 步，涵蓋攔截與金鑰遮蔽兩條路徑）。
- diagram-preview 未跑：環境瀏覽器版本（chromium-1243）與專案 Playwright 要求的版本（chromium_headless_shell-1208）不符，`--skip-if-no-browser` 自動跳過；check:diagram-geometry、check:diagram-text 皆 0 錯誤。
- check:references／check:lang-parity／check:tw／check:series-order／check:no-emoji 皆通過，新檔無 WARN、無撞號。

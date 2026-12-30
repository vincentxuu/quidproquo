產出：工具推薦｜mcp-bench（order 94），中英雙版（`2026-11-30-tool-mcp-bench{,-en}.md`）——零 LLM key 的 MCP server CI 分數卡工具，接續昨天 mcp-sentinel 的「裝之前先驗」視角。

例外：
- diagram-preview 未跑：環境內 Playwright 版本（1208）與 /opt/pw-browsers 實際安裝版本（1243）不符，`--skip-if-no-browser` 正常跳過；`check:diagram-geometry`／`check:diagram-text` 中英兩版皆已過（0 error）。
- 另發現並記錄一個真實坑：npm registry 上已有不相關的同名套件 `mcp-bench`（karankraina 發布），官方 README 的 CI 範例 `npx mcp-bench` 會裝錯套件；已在「注意事項」/"Things to Watch" 載明並提供正確安裝法，不算 toolDegradation。

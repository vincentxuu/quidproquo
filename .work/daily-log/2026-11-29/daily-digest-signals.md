產出 30 則信號（src/data/daily-signals/2026-11-29.json），涵蓋北美出口管制、英國國會對 Anthropic 的質詢、美國空軍雲端遭入侵、OpenAI 告 Apple、日韓新台星港等東亞監管動態、印度電信與證交會治理框架，以及台灣/印度資安新創融資。

例外：
- toolDegradation：無（全程使用 Groundlane MCP，未降級到下層 fallback）
- 個別 web_fetch 讀取失敗，改用其他來源互證，未單獨重試：`azure.microsoft.com/en-us/blog/category/ai-machine-learning`（逾時）、`replit.com/blog`（瀏覽器驗證失敗）
- 圖解：無適合段落（本routine 僅產出 JSON，不含文章內文）

# 查證紀錄：設計工具的 AI 功能在做什麼（order 104）

查證日：2026-12-12（全部重新打開官方頁；研究筆記 new-scrolly-slides-tools.md C3 為 2026-12-09 讀取，本次重查並更新）

| # | 主張 | 來源 | 原文摘錄 | 結果 |
|---|---|---|---|---|
| F1 | Flourish Assistant 用自然語言改樣式、標題、來源、版面、檢查無障礙；直接改設定、可復原 | flourish.studio/product/ai-assistant/ | "applies changes directly to your visualization settings, so you can see what changed and undo it if needed" | ✅ |
| F2 | Assistant 不改資料 | helpcenter 16681550872719（頁面標 December 10, 2026 Updated） | "Can the Flourish Assistant change my data? No, ... reads your data to gain context ...; it does not edit your data." | ✅ |
| F3 | 只能復原最近一組改動 | 同上 | "At the moment, you can only undo the most recent set of changes you made with the assistant." | ✅ |
| F4 | 公司帳號預設關閉 AI | 同上 | "AI features are turned off by default" | ✅ |
| F5 | 模型 Claude Haiku；額度每日重置 | 同上 / 產品頁 | "The Assistant is powered by Claude Haiku." "The limits reset daily." | ✅ |
| F6 | 自訂範本不支援 | 產品頁 | "custom templates don't have Assistant support yet" | ✅ |
| F7 | Flourish Connector（MCP）：外部 AI 工具建圖，會整理資料、選範本；發布仍在編輯器；不用 Assistant 額度 | flourish.studio/product/mcp-connector/ | "The Connector prepares the data, selects a Flourish template"; "it may also restructure your data"; "Publishing still happens in the Flourish editor"; "does not use your Flourish Assistant credits" | ✅（help center 介紹頁兩次 browser-challenge 失敗，改用產品頁 FAQ） |
| C1 | Canva Sheets、Magic Charts 依資料建議圖型、Magic Insights 自動找趨勢、Magic Formulas | canva.com/newsroom/news/introducing-canva-sheets/（Canva Create: Uncharted，2025） | "Magic Charts will suggest one based on your dataset"; "Magic Insights scans datasets to automatically surface trends, takeaways" | ✅；新聞稿無準確度說明 |
| C2 | Canva MCP：產生設計、搜尋、編輯、匯出 PDF/PNG/PPTX 等；每位使用者 OAuth；不支援服務帳號；2026-10-27 開放自助接入 | canva.dev/blog/developers/canva-mcp-ga/ | "Canva MCP doesn't support organization-level or service-account authentication."; "report success only after the tool confirms the operation completed" | ✅ |
| G1 | First Draft 用 Figma 自建元件庫拼稿，擅長常見網站／App 樣式；不能用自己的設計系統；2026-05-20 起入口改為 Figma agent | help.figma.com 23955143044247 | "Beginning May 20, 2026, Figma's agent will be the new entry point"; "excel at generating designs that match common design patterns"; "It's not possible to generate designs using your own design system" | ✅ |
| G2 | Figma agent 可連結團隊元件庫；Undo 復原最近一次；Figma Design 內「Create diagrams and data visualizations」標 X，請用 FigJam AI | help.figma.com 37998629035799 | 支援表 "Create diagrams and data visualizations — X — You can create diagrams and visualizations using Figma AI in FigJam" | ✅ |
| G3 | FigJam AI 可做流程圖、甘特圖、組織圖 | help.figma.com 18706554628119 | "Currently, FigJam AI can create flow charts, Gantt charts, and org charts." | ✅ |
| G4 | Figma MCP server 遠端 https://mcp.figma.com/mcp，可寫入畫布（frames、components、variables、auto layout） | developers.figma.com/docs/figma-mcp-server/ | "lets agents write native Figma content back to the canvas" | ✅ |
| D1 | Datawrapper 官方無內建 AI 功能 | datawrapper.de 站內搜尋 "AI"（只找到部落格談 AI 投資與 Dispatch）；pricing 頁功能表無 AI | — | ✅（以 2026-12-12 為準；寫成「到 2026 年 12 月官網沒有」） |
| D2 | 官方 API：每月免費 500 次 Create、1,000 Publish、3,000 Export；只能伺服器端呼叫；token 可選 scope | datawrapper.de/developer/getting-started、pricing | "free for up to 500 Create operations"; "not possible to call the Datawrapper API from the browser" | ✅ |
| D3 | 第三方 MCP（Ben Welsh，palewire），README 自稱 early and experimental | github.com/palewire/datawrapper-mcp；palewi.re 2025-11-03 發布文 | "Status: early and experimental." | ✅ |
| X1 | Gemini 圖像生成語言清單只有 zh-CN；建議先生文字再生圖 | ai.google.dev/gemini-api/docs/image-generation（轉址 aistudio.google.com/docs/image-generation） | "For best performance, use the following languages: EN, ... zh-CN."; "Gemini works best if you first generate the text and then ask for an image with the text." | ✅ |
| P1 | Raiven：LLM 只看 metadata、資料由確定性程式處理，避免 silent data fabrication | arXiv 2604.10008 摘要；研究筆記 C-6 全文摘錄 | "data fabrication is impossible by construction" | ✅ |
| P2 | VisEditBench：渲染回饋把 GPT-4o 通過率從 55.75% 提到 67.99% | ACL Anthology 2026.emnlp-main.1038 摘要 | "improves overall pass rate from 55.75% to 67.99%, demonstrating the importance of render-grounded feedback" | ✅ |

## toolDegradation
- Groundlane web_search 一次 502（Cloudflare）、一次 upstream closed；重試成功。
- Groundlane web_fetch helpcenter.flourish.studio Connector 頁：browser-challenge 兩次失敗（含 render=always）→ 改用官方產品頁 FAQ，內容足以支撐 F7。
- VisEditBench PDF 二進位無法解析 → 用 ACL Anthology 摘要頁。

## 補查（post-verify 階段）
- C1 日期：Canva Create: Uncharted 主題演講 2025-04-10（Canva YouTube、BusinessWire 2025-04-10 新聞稿）；newsroom 文章 2025-05-14 上架。正文寫「2025 年 4 月的 Canva Create」。
- D 段原寫「色盲檢查都由 Datawrapper 自己的程式做」「長條圖從零開始 agent 一樣繞不過去」：API 文件沒有寫明編輯器的色盲警告與軸線限制在 API 建圖時同樣生效 → 刪除，改成只陳述 API 能改的是 Datawrapper 開放的設定。
- 「Ben Welsh 是紐約時報資料記者」：未查證，初稿即刪，只寫「資料記者」。

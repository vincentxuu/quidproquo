推薦 Graphvein（graphvein/graphvein，Apache-2.0，2 stars，preview v0.2.1，11/26 才在 HN Show HN 公開）：唯讀 MCP server，把程式碼庫解析成確定性的路由／呼叫者／資料表索引，agent 不用再靠 grep 猜呼叫關係；README 附量化的 precision/recall 與 benchmark 正確率數字。中英雙版（series order 95）+ 1 張架構圖（codebase → index → store → mcp → agent，中英同座標，英文版因文字較長把 box1/box5 從寬度 100 加到 140、viewBox 由 680 加到 800 才通過 check:diagram-text）。

- diagram-preview 未跑：環境瀏覽器版本（chromium-1243）與腳本預期的 chromium_headless_shell-1208 不符，自動 skip；check:diagram-text 兩版皆已過 0 error。
- 候選篩選：GitHub 24 小時內新建的 "MCP server" repo 多為低星/練習專案；另評估過 sendmcp（Resend 替代方案的 MCP server，開源、README 完整，但部署需 Cloudflare Workers Paid plan + Zero Trust + 手動建 OAuth client，不符合「5 分鐘內裝好試用」，排除）與 Rystic（API 模擬器 MCP，MIT，但功能與 watchlist 既有 mock/test 工具重疊、新聞價值較低）。

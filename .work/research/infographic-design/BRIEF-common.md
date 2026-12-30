# 共同研究規則（每個研究 subagent 都要照做）

背景：quidproquo.cc 要寫一個繁中「資訊圖表設計」系列。前段給想自己做好圖的讀者（研究證據＋編輯部規範），後段給 AI 工程師：怎麼把設計判斷寫成 agent skill。範圍包含：數據圖（編輯部圖表）、概念圖解／懶人包、解說影片畫面、文章主視覺／情境插畫。
站內已有（不要重做，但可對照補正）：`.agents/skills/infographic-design/references/*.md`（FT/BBC/Reuters/Economist/NYT/Datawrapper/Tufte/Cairo/RE:LAB 規則、92 件作品庫）；`src/content/posts/learning/2026-10-13-diagrams-in-teaching-articles.md`（加圖效果量 0.39/0.28、表示法選擇）。

## 研究足夠的五關（每個關鍵主張都要過）
1. 一手來源：讀過正文（論文原文、官方文件、作者原文）。轉述不算。
2. 證據類型：分清「作者主張」與「實證研究」；實證要記樣本、對照組、量什麼（理解/記憶/喜好/速度）、效果大小。
3. 時效：每個子題至少一個 2024 年以後的來源，或用近年研究確認舊結論仍成立。搜尋要另外限定年份（2024、2025、2026）。
4. 反證：主動搜 replication / criticism / limitations / failed / does not / null result。
5. 飽和：換兩三組關鍵字（含中文、近義詞、其他學科用語）再搜，結果都已讀過才停。

## 工具 fallback 鏈（一個壞了就換下一個，不准停）
1. Groundlane MCP：`mcp__claude_ai_Groundlane__web_search` / `web_fetch` / `web_extract`（deferred，先用 ToolSearch "select:mcp__claude_ai_Groundlane__web_search,mcp__claude_ai_Groundlane__web_fetch,mcp__claude_ai_Groundlane__paper_search,mcp__claude_ai_Groundlane__paper_lookup" 載入）
2. Groundlane 直接 HTTP：WebFetch POST https://groundlane.vincent-xu-work.workers.dev/mcp
3. Keenable keyless：GET https://api.keenable.ai/v1/search/public（Header X-Keenable-Title: quidproquo）
4. You.com keyless：GET https://api.you.com/mcp?profile=free
5. 雲端 MCP：Exa、Tavily、linkup、jina（read_url、search_arxiv）、firecrawl
6. 內建 WebFetch、curl（一般瀏覽器 UA）
論文讀不到全文時：arXiv/HTML 版 → 作者個人頁/實驗室 publications → OSF/preprint → Semantic Scholar/CORE → Wayback → 引用它的開放論文。全部試過才可標 ⚪，並列出每個工具＋網址＋失敗原因。
主要來源抓全文時不要帶 query 參數（只回片段）。

## 結案標準
每個來源標 ✅ 讀過全文（附網址＋關鍵原文句）／🟡 只讀摘要（說明為何、試過什麼）／⚪ 確認無公開全文（列出整條鏈的失敗）。「標 🟡 交差」不算完成，能關閉的要關閉。

## 輸出
寫成一個 Markdown 檔（路徑見你的任務），結構：
1. 子題清單
2. 來源表（來源｜年份｜類型：實證/作者主張/規範｜讀取程度｜網址）
3. 每個子題的發現：主張 → 證據（樣本、對照、量什麼、效果）→ 原文引句 → 限制/反證
4. 衝突與未解（列出來，不選邊）
5. 五關自查結果
6. 對系列文的建議：這段可以拆成哪幾篇、每篇聚焦問題、讀者讀完能做什麼
7. toolDegradation 紀錄
檔案寫最終狀態（補搜後回頭更新來源表，不要一輪一輪往後接）。回覆主 session 只給 5 行內摘要＋檔案路徑。不要改 repo 其他檔案，不要 commit。用繁體中文（台灣用語）寫。

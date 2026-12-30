# 精讀子代理共用規格（llm-auto-model-routing 研究）

日期：2026-12-11。全程繁體中文（台灣用語），識別字保留原文。不寫文章、不 commit、不跑測試。

## 抓取工具 fallback 鏈（一個壞了就換下一個，不准停）
先用 ToolSearch 載入要用的 deferred 工具（例：`select:mcp__exa__web_fetch_exa,mcp__exa__web_search_exa,mcp__jina__read_url,mcp__jina__search_arxiv,mcp__tavily__tavily_extract,mcp__tavily__tavily_search,WebFetch,WebSearch`）。
1. Groundlane MCP（本 session 未授權，視為不可用，記一筆即可）
2. Keenable keyless 搜尋：`curl -s -H 'X-Keenable-Title: quidproquo' 'https://api.keenable.ai/v1/search/public?q=...'`
3. You.com keyless：`curl -s 'https://api.you.com/mcp?profile=free'`（可略）
4. Exa：`web_search_exa`／`web_fetch_exa`（幾乎都讀得到，首選讀全文）→ Tavily `tavily_extract` → jina `read_url`（不帶 question 才是全文）→ firecrawl
5. 內建 WebFetch、`curl -L -A 'Mozilla/5.0'`
- arXiv 論文優先讀 HTML 版 `https://arxiv.org/html/<id>`（或 v 版號），不行再 PDF（jina read_url 可解析 PDF）。
- GitHub repo：可用 `gh api repos/<owner>/<repo>`（pushed_at、license、stars）與 `gh api -H "Accept: application/vnd.github.raw" repos/<o>/<r>/contents/README.md`；gh 失敗就用 raw.githubusercontent.com。
- 大檔：存到 scratchpad 檔後用 python3／sed 分段讀完，記錄總長與讀過的區段。

## 讀取程度標記（嚴格）
- ✅ read：整份內容都進到你的輸出（分段讀完也算），附讀取紀錄（總長度、依序讀過的區段起訖）。
- 🟡 partial／abstract：被截斷、只讀前段、只讀摘要、或只用關鍵字抽段。
- 🔎 snippet：只看過搜尋片段。
- 🔴 blocked：整條鏈都試過仍讀不到，逐一列「工具＋網址＋失敗原因」。
素材（使用者提供的報告）是線索不是事實；第三方部落格／廠商比較文只能當線索或標成「廠商自述」。

## 輸出（寫檔，不要只回在對話）
寫到你被指定的 `.work/research/llm-auto-model-routing/deep-read/<group>.md`，每個來源一節：
- 標題、URL、類型（official/paper/docs/repo/blog）、發布或更新日期、讀取日期 2026-12-11、讀取程度符號、讀取紀錄
- 抽取：每個可能被引用的事實／數字——數字一定連同對照條件（資料集、模型組合、門檻、基線），附所在節／表與一句原文引文（英文原文即可）
- 作者自列的限制
- 與摘要或素材說法不一致之處（不能留空，沒有就寫「逐項對過，沒有」）
檔案最後一節「素材主張核對表」：逐條列指定給你的素材主張 → ✅ 一手確認／⚠️ 部分正確（說明差在哪）／❌ 被推翻（附原文）／⚪ 查無一手（列試過的管道）。
再加一節「反證與近年（2024 後）」：你額外搜到的反證、限制、失敗案例、重複驗證，附讀取程度。
另外把每個來源各寫一行 JSON 到 `.work/research/llm-auto-model-routing/deep-read/<group>.sources.jsonl`：
{"url":"","title":"","source_type":"official|paper|docs|repo|media|blog|community","subquestion":"<group>","published":"","read_status":"read|partial|abstract|snippet|blocked","tried":"","reason":""}

最後回覆我 ≤200 字：檔案路徑、讀完幾個來源（各狀態數量）、最重要的 3 個發現、被推翻的素材主張。

# 研究筆記：Claude 訂閱 + OpenCode Go 分層用法（Ultra 降 Max）

- 日期：2026-12-18
- 題目來源：使用者轉述的做法——OpenCode Go $10 + Claude Remote Control；Opus High 做執行計畫與審查、Claude Duet（Fable）做企劃與系統設計、OpenCode 上 DeepSeek V4.1 Flash 當資深工程師、帶 Muse Ember 1.1 做雜活。
- 狀態：查證完成，尚未發文；研究池（research-pool）未匯入。

## 子問題
1. 每個元件是否存在、價格與額度？
2. 「OpenCode Go 接上 Claude Remote Control」技術上怎麼接、哪種接法會壞？
3. Ultra → Max 實際少了什麼？Duet 的 Fable 算不算 Claude 額度？
4. DeepSeek 帶 Ember 這層在 OpenCode 裡做得到嗎？額度怎麼算？
5. 條款風險與實務陷阱？

## 交叉表（只記來源說了什麼）

| 事實 | 來源 | 狀態 |
|---|---|---|
| Max $100：每 5 小時與每週都是 Pro 的 5 倍；Ultra $200：每週 Pro 的 10 倍，已驗證帳號沒有 5 小時上限 | claude.com/pricing；support.claude.com Ultra 文章 | ✅ |
| Max、Ultra 都含 Fable，上限為每週額度的一半；Ultra 另有獨立的 Fable 週上限 | pricing；Ultra 文章 | ✅ |
| Max 每月附 $100 API 額度，Ultra 附 $200；不能拿來抵 Claude Code 互動用量 | pricing；SSD Nodes（二手） | ✅/🟡 |
| Ultra 就是舊的 Max 20x（2026-10 底改名） | Ultra 文章 | ✅ |
| Claude Duet 跟方案其他功能共用用量上限（含 5 小時與每週上限） | Duet 說明文章 | ✅ |
| Duet 預設 Opus 5.5；Max/Ultra 可在設定改成 Fable 5.2，官方只說「上限用得比較快」 | tsukatte-ai（引官方說明截圖，2026-12-11） | 🟡 轉引 |
| Duet 可以開 Claude Code session、在 project 發更新 | Duet 說明文章 | ✅ |
| Remote Control 需要訂閱登入；ANTHROPIC_BASE_URL 指向非 api.anthropic.com（閘道、代理）時無法使用 | code.claude.com/docs/en/remote-control | ✅ |
| OpenCode 官方教 Claude Code 接 Go 的方式就是設 ANTHROPIC_BASE_URL 並先 /logout | opencode.ai/docs/console/harnesses/claude-code | ✅ |
| Go：$10/月，所有付費模型共用一份額度；5 小時上限＝月額度 20%，週上限＝50% | opencode.ai/docs/console/go | ✅ |
| DeepSeek V4.1 Flash 1214 在 Go：$0.15/$0.60 每百萬 token，快取讀 $0.003；平日 UTC 01–04、06–10 價格 ×2；只用它時月額度相當 $100；約 43,300 次/5 小時 | Go models API；console/go 頁 | ✅ |
| DeepSeek 在 Go 要到 Settings › Privacy 把 Regions 設成 Global 才能用；ZDR 合約逐月續約，現行到 2026-12-31 | Go 文件 | ✅ |
| Muse Ember 1.1 在 Go：$0.07/$0.35；只用它時月額度相當 $60；約 41,200 次/5 小時；限區域（Meta 地理政策）；資料保留 30 天、非 ZDR | Go models API；Go 文件 | ✅ |
| Meta 自稱 Ember 1.1 適合當子代理、大模型負責規劃 | Meta 官方 X 貼文 | ✅（廠商自述） |
| OpenCode 子代理可在 frontmatter 指定 `model`，沒指定就繼承父 session | opencode.ai/docs/agents | ✅ |
| Anthropic 禁止把 Claude 訂閱的 OAuth 登入接到第三方 harness | The Register 2026-02；qcode.cc 2026-12 | 🟡 二手，條款原文未重讀 |
| 實務案例：Claude Code 用 `opencode run ... --format json` 在背景派工給 DeepSeek，用 `--session` 回饋審查；24 天 136 個 session、零 rate limit，快取約佔輸入 99% | dev.to Petr Tcoi 2026-12-05 | ✅（單一作者經驗） |
| 社群已有 opencode-subagent-mcp 讓 Claude Code 把子代理丟給 opencode-go 模型 | glama.ai 條目 | 🔎 摘要層級 |

## 推論

- [推論] 「省多少」：帳面上 $200 → $100 + $10，每月省 $90；但 API 額度也從 $200 降到 $100。若你原本會用掉那 $200 API 額度，實際只省 −$10。依據：pricing 頁。
- [推論] 能降級的關鍵不是「Go 很便宜」，而是 Claude 那邊只剩規劃、審查與設計，token 大頭（讀檔、跑測試、改碼的長迴圈）移到 Go。dev.to 案例的數字支持這點：執行端的輸入幾乎都是快取讀取，Go 的 DeepSeek 快取讀價格是 $0.003。
- [推論] 降到 Max 最大的新風險是 **5 小時上限回來了**。Opus High 的規劃與審查是集中爆發的用量；Duet 設定為 Fable（使用者已確認）又跟它搶同一個池子，而且 Fable 還有「每週額度一半」的獨立上限，設計密集的週要留意。
- [推論] 拓撲只能是「Claude Code（訂閱登入，Remote Control 正常）→ 透過 shell/MCP 呼叫 `opencode run`（Go key）→ OpenCode 內 DeepSeek 主代理 → Ember 子代理」。若照 OpenCode 文件把 Claude Code 本身接到 Go，Remote Control 會失效，Opus 也不再走訂閱。
- [推論] Go 是一份共用額度：DeepSeek 和 Ember 不是各自 $100、$60，而是按比例扣同一池。Ember 單價約 DeepSeek 的一半，雜活丟 Ember 主要是讓額度撐更久。
- [推論] 台灣時間平日 09–12、14–18 剛好落在 DeepSeek 雙倍計價時段，白天上班時段額度消耗會是晚上的兩倍。

## 適合／不適合
- 適合：任務能寫成明確規格、結果能用測試或腳本驗收（頁面、翻譯、測試補齊、批次重構）。
- 不適合：規格寫不清的探索型工作、需要大量判斷的除錯；便宜模型會自信地補洞。
- 不適合：機密程式碼想送 Ember（保留 30 天、非 ZDR）；DeepSeek 的 ZDR 是逐月續約。

## 待確認（⚪ / ✉️）
- ⚪ Anthropic 消費者條款原文對「Claude Code 透過 shell 呼叫其他 agent」沒有特別規定；本筆記只確認了「訂閱 OAuth 不得接第三方 harness」這條，且是二手來源轉述。
- ⚪ Muse Ember 的 Meta 地理政策是否涵蓋台灣：未查。
- ✅ 已釐清（使用者 2026-12-18 確認）：「Claude Duet Fable」指在 Duet 設定把模型切成 Fable 5.2。因此企劃與系統設計的用量同時扣 Max 的總週額度與 Fable 上限（每週額度的一半），且跟 Opus High 的規劃、審查共用 5 小時上限。

## 來源
- https://claude.com/pricing
- https://support.claude.com/en/articles/17728952-what-is-the-ultra-plan
- https://support.claude.com/en/articles/17631495-get-started-with-claude-duet
- https://tsukatte-ai.com/claude/claude-duet-model
- https://code.claude.com/docs/en/remote-control
- https://opencode.ai/docs/console/go/
- https://opencode.ai/console/go
- https://opencode.ai/inference/go/v1/models
- https://opencode.ai/docs/console/harnesses/claude-code/
- https://opencode.ai/docs/agents/
- https://deepseek.com/news/deepseek-v4-1-flash
- https://x.com/AIatMeta/status/2130332900449001661
- https://dev.to/petrtcoi/my-hack-claude-thinks-deepseek-in-opencode-does-the-work-8d1
- https://www.theregister.com/software/2026/02/20/anthropic-clarifies-ban-on-third-party-tool-access-to-claude/5014546

## 補充：競品、開源專案與社群做法（2026-12-18）

| 類型 | 項目 | 做法 | 讀取程度 |
|---|---|---|---|
| 開源 | aashahin/claude-opencode-delegate | MCP＋Claude Code plugin，Claude 當 orchestrator，透過 `opencode run` 派工，支援 worktree 隔離、背景任務、session 續接 | ✅ 讀 README 約 12000/14382 字元 |
| 開源 | putuandy/claude-opencode-mcp | 同類 MCP，預設 DeepSeek | 🔎 摘要 |
| 開源 | sebstaq/opencode-subagent-mcp | 同類，預設 opencode-go/deepseek-v4.1-flash | 🔎 摘要 |
| 開源 | sohryuu101/opencode-executor-mcp | `ask_opencode` 工具 | 🔎 摘要 |
| 競品 | JetBrains Junie Eco Mode（2026-10-28） | 貴模型出計畫（約 15 步、唯讀），一次交接給便宜模型（GPT-6 Luna）實作；內部基準成本降 48–57%，解題率變動不到 1 個百分點；Opus 5.5 max 單任務 $4.91→$1.81 | ✅ 全文；廠商自測 |
| 競品 | Meta Muse Code | Wonder/Spark 規劃、Ember 當 worker；官方範例 16 個 Ember 並行處理 10,000 張照片共 $1.33 | 🔎 摘要（廠商自述） |
| 社群 | HN 50919572 | Claude 規劃、派 N 個 DeepSeek Flash 實作、Claude 審查，自稱省很多 Claude 額度；另有人指出 DeepSeek 任務常超過 5 分鐘，Claude 的 5 分鐘 prompt cache 會過期，每輪委派等於整段重寫快取 | ✅ 讀到 6/7 段 |
| 社群 | Reddit r/opencode 1x6umgy「DeepSeek 4.1 Flash implementer subagent that didn't save any Claude usage」 | Opus 5.5 單做 8%，Opus 驅動 DeepSeek 子代理也 8%，驅動 Sonnet 5.5 子代理 4%（5 小時額度）；作者推測 Opus 的編排開銷抵銷了節省 | 🔎 摘要層級，Reddit 擋抓取（Groundlane 人機驗證、Firecrawl 不支援），未讀全文 |
| 社群 | Reddit r/opencode 1xmcdjo、r/DeepSeek 1yeu3zo | Claude 訂閱編排 DeepSeek 的工作流討論 | 🔎 摘要層級，同上 |
| 社群 | YouTube「New DeepSeek Is 33x Cheaper…」（2026-12-16） | 105 個 bug fix：Opus 約 $58，1214 $3.25；Go 內含 $100 DeepSeek 用量，Max 等級的月用量非尖峰時段才放得下，尖峰需要 Go Plus | 🔎 摘要 |
| 社群 | dev.to Petr Tcoi | 已列在上表 | ✅ |

### 這輪補查的推論
- [推論] 證據分歧：廠商自測（Junie）與單人經驗文（HN、dev.to）說有省；Reddit 一則實測說 Claude 用量沒降。分歧的合理解釋是「編排開銷」：每次委派都要寫自足的規格、讀回報告和 diff、跑驗證，若任務小，這些開銷會吃掉省下的實作 token。依據：Junie 設計成「只交接一次」、dev.to 把規格寫到 617 行再一次交付，兩者都避開反覆往返。
- [推論] 使用者做法裡「Opus High 執行計畫」若是逐步監督而非一次交接，較接近 Reddit 那個沒省到的情境。
- [推論] 快取：Claude 端 5 分鐘 prompt cache 在長時間委派後會過期（HN 留言者自述，未獨立驗證）。
- ⚪ Reddit 三則原文與 Muse Code 完整文件未讀；Reddit 試過 Groundlane、Firecrawl，皆失敗。

## 第三輪補查（2026-12-18）：實測數字與地區限制

| 項目 | 發現 | 讀取程度 |
|---|---|---|
| Meta 地理使用政策（2026-12-17 更新） | 受限地區清單（Restricted Territories）沒有台灣；Muse Ember 1.1 屬 Standard Services，沒有模型專屬地區限制（只有 Wonder/Video 有）。透過 Coding Harness 訂閱預設算 Contributor Services | ✅ 全文。⚪ OpenCode Go 頁標「Limited regions」的實際擋法未公布 |
| yuting0624/antigravity-for-claude-code README | 8 個真實 PR 重播，每格 n=2：Claude 逐檔讀規格、再派工，成本是單做的 1.33–1.68 倍；整個任務一次交出去、只靠跑測試驗收，0.58 倍（95% CI 0.39–0.96），大任務 0.43 倍、小任務 1.20 倍；盲測評審給的程式品質低 0.6/5（死碼、重複 helper）；以實際計費的 Gemini 單價，整體節省消失，大任務剩 0.77 倍 | ✅ 讀 8/51 段（關鍵段落），作者自測、樣本小 |
| dev.to Hybrid Assist（70 個實測 session） | 第一版比 Claude 單做貴 19–43%（Claude 不信任結果，重讀整份 log）；修好後大輸入任務省 47–73%；小任務不划算；「把 Claude Code 本身換成免費模型」只通過 1–3/4 個任務、兩次卡死。結論：便宜模型適合當 worker、不適合當 orchestrator | ✅ 全文，作者自測、每格 2–3 次 |
| arXiv 2611.33098 Delegent | Claude Code 當主導、把「查程式、跑測試、搜尋」這類苦工丟給小模型：長程寫碼前沿成本 −67%、搜尋 −59%，品質無損；2B 小模型也省 66%；省下大部分來自一句「主要寫碼留給前沿模型」的短指令 | 🟡 只讀摘要 |
| MakeUseOf 三模型實測（經 Archyde 轉述） | `opusplan`（Opus 規劃、Sonnet 實作）加 `CLAUDE_CODE_SUBAGENT_MODEL=haiku` 與 `..._FORCE=1`：4 次執行、成本約 −42%（$1.29–1.46 → $0.75–0.85）；Opus 輸出 token 約 20,000 → 3,500；Sonnet 有一次無視 CLAUDE.md 自己跑測試；另引述 XDA：`/advisor opus` 每次諮詢都重讀整段對話且沒有快取，可能比單做更貴 | 🟡 二手轉述，原文與官方文件未核對 |

### 這輪推論
- [推論] 三份獨立的自測（antigravity、Hybrid Assist、Reddit 那則）指向同一件事：**逐步往返委派常常不划算，整包交出去加機器驗收才划算**，小任務更是倒貼。
- [推論] Delegent 與使用者的做法分工相反：Delegent 讓便宜模型做「查找、跑測試」，主要寫碼留給貴模型；使用者是讓便宜模型寫碼。兩者省的來源不同，不能直接拿 Delegent 的 67% 套到使用者身上。
- [推論] 若只想省 Claude 額度、不一定要走 OpenCode：把 Claude Code 自己的子代理指定到 Haiku 也是一條路（MakeUseOf），但該結論只有二手來源。
- ⚪ Reddit 三則（r/opencode 1x6umgy、1xmcdjo；r/DeepSeek 1yeu3zo）：Groundlane 遇人機驗證；Firecrawl 不支援；Jina 回「blocked by network security」；Exa、Tavily 的擷取呼叫被權限分類器拒絕，未重試或繞過。維持摘要層級。

# Research: OpenCode Go 怎麼用最好用

- 研究 ID:`opencode-go-usage`(pool:tech / devtools)
- 日期:2026-12-18(接續同日中斷的「Opencode Go 使用指南」session)
- 狀態:蒐集與交叉驗證完成,草稿骨架就緒;未發文。已萃取為 skill `.agents/skills/opencode-go/`(2026-12-18,含即時模型清單腳本與額度診斷流程)
- 證據檔:`.work/research/opencode-go-usage/evidence/`(全文抓取存檔)
- 來源登錄:`.research/2026-12-18-opencode-go-usage.sources.jsonl`
- 搜尋紀錄:`.research/2026-12-18-opencode-go-usage.queries.jsonl`

## 子問題

1. Go 是什麼?方案、計費、升級規則?(Go / Go Plus / Go Teams)
2. 額度怎麼算?各模型 monthly limit、5h/weekly/monthly 三層限制、估計請求數。
3. 在 OpenCode 裡怎麼用最好用?(選模型、variant、compaction、warming、cache、agent 分工)
4. 在 OpenCode 以外怎麼用?(Claude Code、Codex、其他 harness、直接 API)
5. 隱私與地區限制?(ZDR、訓練條款、Global regions)
6. 怎麼監控額度、撞到限制怎麼辦?已知問題與社群反證。

## 來源清單(詳見 sources.jsonl)

官方一手(全文讀):docs/go、inference/go/v1/models(即時 API)、docs/models、agents、compaction、warming、config、skills、cli/tui、cli/commands、cli/config、console/models、console/api/inference、console/harnesses(+claude-code、codex 子頁)。
官方部分:console/go 公開頁(8 模型估計表;完整表在登入區)、docs/providers(精讀 Go+Errors 節)。
一手事件:GitHub issue #54875(官方 support 確認共享額度)、#69287(5h 上限超衝 bug 報告)。
二手(全文讀、逐項對官方核對):replicas.dev Go vs Zen(2026-12-11 驗證)。
社群片段:4 則 Reddit(全文被 bot challenge 擋住)。
本地:opencode models catalog(opencode-go 30 個 chat 模型)、使用者 opencode 設定與 auth(已遮罩)。

## 讀取完整度盤點

| 來源 | 讀到什麼程度 | 阻礙 |
|---|---|---|
| docs/go | ✅ 全文 25,792 字元 | 無 |
| inference/go/v1/models | ✅ 完整 JSON 51,601 字元,37 模型全解析 | 無 |
| console/go 公開頁 | 🟡 未登入部分 1,475 字元(8 模型估計表) | 完整表在登入區;以 replicas 2026-12-11 鏡像交叉核對,8/8 相符 |
| V2 docs 14 頁(models/agents/compaction/warming/tui/config/skills/cli×2/console×4/harnesses×2) | ✅ 全文(len==total,無截斷) | 無 |
| docs/providers | 🟡 全文已抓 45,924 字元,精讀 Go+Errors 節 | 其餘 provider 細節與本題無關,未逐段讀 |
| issue #54875 | ✅ 全文(含官方回覆引用) | 無 |
| issue #69287 | ✅ issue 內文全文 | 未見維護者回覆/修復狀態(頁面抓取當下) |
| replicas.dev | ✅ 全文 11,489 字元 | Terminal-Bench 分數轉引 Artificial Analysis,未回原站核對 |
| Reddit 月一 review(1yhng3s) | 🔴 未讀 | www(bot challenge)、old.reddit(login redirect)、.json API(network block)三管道都試過 |
| 其他 3 則 Reddit | 🔎 搜尋片段 | 同 domain 封鎖;只作方向性參考 |
| Artificial Analysis Terminal-Bench | 🔴 未讀 | 未去拿(二手轉引已標記;發文前若引分數需回原站) |

## 事實交叉表

| 事實 | 來源 1 | 來源 2 | 驗證狀態 |
|---|---|---|---|
| Go $10/月、Go Plus $40/月、Go Teams $20/人/月(1 人即可) | docs/go | replicas(註:舊制 2 人最低,12/11 已改) | ✅ |
| 3/6/12 月期分別省 5%/7.5%/10%;額度仍每月重置 | docs/go billing cycles | replicas | ✅ |
| 升級 Plus/Teams 退還當月未用比例+未開始月份月費 | docs/go | — | ✅ 單一權威一手 |
| 所有付費模型共享同一 allowance;5h=月額度 20%、weekly=50%(週一 00:00 UTC 重置)、monthly=帳單週期重置 | docs/go usage limits | issue #54875 官方 support 回覆 | ✅ |
| 「每模型 monthly limit」= 只用該模型能用多少,不是獨立預算;$1.50/$15 模型與 $6/$60 模型同佔 10% | docs/go | #54875(加權公式:cost÷model limit) | ✅ |
| GLM-5.3 額度 $200/$400/$205;Hy4 flash、DeepSeek V4.1 Flash $100/$200/$105 | models API(12/18) | console/go 公開頁、replicas(12/11) | ✅ 三源一致 |
| Kimi K3.1 Pro $60/$120/$65;Step 5 $60/$180/$65(限時提高,原 $15) | models API | console/go(Step 5 標 New/Limited time)、replicas | ✅ |
| $15 級:Kimi K3、Qwen4 Max、Qwen3.8 Max、GLM-5.4、GPT-6 Luna、GPT-5.6 Luna、Haiku 5.5、Grok 4.7、Gemini 4 Argon、MiMo-V2.6-Pro、MiniMax M4、DeepSeek V4 Pro | models API | replicas 表 | ✅ |
| est. requests/5h(Go):GLM-5.3 2,640、DS Flash 43,300、Hy4 flash 60,700、Kimi K3.1 Pro 588、Step 5 1,700、Haiku 3,850、GPT-6 Luna 4,230 | console/go 公開頁 | replicas 全表 | ✅ 8/8 相符 |
| est./5h 其餘(replicas 鏡像):Qwen4 Max 463、GLM-5.4 198、Grok 4.7 169、Qwen3.8 Max 162、Argon 142、Kimi K3 98 | replicas(12/11) | —(登入區未直接核對) | ⚠️ 二手鏡像,與公開 8 筆同來源方法 |
| DeepSeek 三模型(V4.1 Flash、V4 Pro、Flash-fast)尖峰 ×2:平日 01:00–04:00 與 06:00–10:00 UTC | models API cost.multipliers | replicas(同寫法) | ✅ 一手確認 |
| GPT Luna 系列 >272K context 輸入/輸出加价(如 GPT-6 Luna $0.10→$0.20 in) | models API overrides | console/models pricing 表 | ✅ |
| Console(原 Zen)GLM-5.3 與 DeepSeek V4.1 Flash 目前 60% off($0.56/$1.76、$0.12/$0.48) | console/models pricing | replicas | ✅(折扣截止未公布) |
| Go 額度內請求 cost=0,billing_source=go;每請求回 opencode.allowance | console/api/inference Cost 節 | docs/go | ✅ |
| usage endpoint:/inference/go/v1/usage 回 rolling/weekly/monthly(percent、status、resetsAt) | docs/go | replicas(401 實測) | ✅ |
| 撞限三出路:免費模型、Use balance(Console 餘額 pay-as-you-go)、升級;Teams 預設開 Use balance | docs/go | #54875 官方回覆 | ✅ |
| Go 免費模型:Beam Contributor(訓練你的資料)、Iceman Contributor Free(改善模型)、SubQ Savant 1.4 Free(不訓練但保留審查、自有每日限、4M context) | models API(training/zdr 欄位)+docs/go | replicas 寫「Four」(12/11) | ❌ 數量衝突:API 現為 3 個免費 chat;replicas 較舊,以 API 為準 |
| OpenCode 免費模型約 12 個,只在 OpenCode 內可用,其他 client 403 | console/models free models | harnesses 頁 | ✅ |
| 免費模型不佔 Go allowance | #54875 官方回覆 | docs/go tip | ✅ |
| Claude Code 接 Go:ANTHROPIC_BASE_URL=…/inference/go/anthropic、用 AUTH_TOKEN(非 API_KEY)、先 /logout;官方範例 opus→glm-5.3、sonnet→kimi-k3.1-pro、haiku→hy4-flash | harnesses/claude-code | — | ✅ 單一權威一手 |
| Codex 接 Go:~/.codex/config.toml、wire_api="responses"、base_url=…/inference/go/openai/v1;--profile go 切換 | harnesses/codex | — | ✅ 單一權威一手 |
| 一行設定:npx @opencode/console setup claude-code --go(含 workspace policies/MCP/skills) | harnesses 頁 | claude-code 頁 | ✅ |
| Go 要求穩定 session header(x-opencode-session 或原生 header);validated clients:Hermes≥0.21.6、Claude Code、Codex、ZCode、Pi、jcode≥0.81.6、OpenClaw、Kilo CLI、MiMo Code≥0.1.16;問題 client:Copilot Chat、Kimi Code、DeepSeek Harness(部分路徑) | docs/go validated/known 表 | harnesses Sessions 節 | ✅ |
| root model 不保留 #variant;variant 要在 session/run/agent/command 選 | docs/models Defaults+Caveats | docs/config Model 節 | ✅ |
| subagent 未設 model 時繼承 parent session 模型 | docs/agents Model 節 | — | ✅ |
| compaction:auto 預設開、buffer 15%(至少 16k)、keep 15k;background 預先寫 summary(沒用到也花 token);agents.compaction.model 可換模型 | docs/compaction | docs/config | ✅ |
| warming 預設關;是真實請求,耗 token/額度;interval auto=cache ttl 90% | docs/warming | docs/config | ✅ |
| cache read 遠低於 input(如 DS Flash $0.003 vs $0.15=1/50;GLM-5.3 $0.26 vs $1.4) | models API | console/models | ✅ |
| 隱私:預設擋訓練端點、regions 歐+美;DeepSeek/LongCat 需 Global;Beam 需開訓練;DeepSeek ZDR 合約至 2026-12-31 | docs/go privacy+enable restricted | models API zdr/regions | ✅ |
| decision/embedding 模型以原價計、無 Go 折扣,月限=$10/$40(Teams $15) | docs/go | models API(go:10/40/15) | ✅ |
| 5h 上限在併發 subagent 下超衝 2.83×($8.49/10 分鐘,$15 模型) | issue #69287(2026-12-08 觀察,附 CSV/log) | — | ⚠️ 單一報告,未見官方確認/修復 |
| Plus 推出後 Go 用戶常被 rate limit(容量排擠說法) | Reddit 1wxat8u 片段 | — | ⚠️ unverified 社群觀點 |
| Muse Spark contributor 100 RPM 上限來自 Meta 上游 | Reddit 1wak8y9 片段 | — | ⚠️ unverified(該模型現已不在 Go 清單) |
| Terminal-Bench 4.0:Kimi K3.1 Pro 67.2%、Sonnet 5.5 63.6%、Opus 5.5 59.6%、GLM-5.3 41.9%、DS Flash 33.8% | replicas 轉引 Artificial Analysis | — | 🟡 二手轉引,未回原站;AA 用自己的 agent 測,非 OpenCode |
| Go Plus 額度提升不均:15 模型 ×4、5 模型 ×3、7 模型 ×2(含 GLM-5.3、DS Flash、K3.1 Pro) | replicas 表(與 API 數字一致) | models API 可重算 | ✅(由 API 數字驗算) |

## 我的推論(與上表分開)

| 推論 | 依據 | 可能錯在哪 |
|---|---|---|
| 「最省額度」策略:粗活用高額度模型(GLM-5.3 $200、Hy4 flash/DS Flash $100),難題才用 $15 級旗艦;因為加權=cost÷model limit,$15 模型每 $1 吃掉 6.7% 月額度,$200 模型只吃 0.5% | 共享額度加權公式(#54875+docs) | 各模型實際完成同一任務的 token 成本不同;便宜模型若绕路/重試,總成本可能反超 |
| 台灣使用者平日白天(台北 09–12、14–18=UTC 01–04、06–10)用 DeepSeek 是尖峰 ×2,額度消耗加倍;白天改用 GLM/Hy4/Kimi,DeepSeek 留晚上 | API multipliers+時區換算 | 尖峰定義可能隨時調整;×2 的是計價,allowance 加權是否同步加倍未明文(依 cost 計價邏輯推定會) |
| 把 agents.compaction.model 設成高額度便宜模型(如 hy4-flash)可省旗艦額度 | compaction 文件+額度加權 | summary 品質下降可能讓後續工作變貴;未實測 |
| subagent(explore/掃描類)指定 flash 級模型、主力留旗艦,是額度最佳化槓桿 | agents 繼承規則+額度表 | 同上,品質取捨未實測 |
| warming 對 Go 用戶多半不划算:每次 warming 是真實請求、吃 allowance,預設關就好;除非長時間暫停且 cache 重建成本更高 | warming 文件+allowance 機制 | 未量化比較;長 context 高 cache read 比例時可能划算 |
| Go+Console 雙軌:Go 付固定月費跑開放模型日常,Console 餘額支應 Claude/GPT 旗艦與 GLM/DS 60% off 期間的輕量使用 | 兩邊定價+Use balance | 60% off 截止未公布;雙軌管理成本 |
| 併發 subagent 可能超衝 5h 上限(#69287),短期「多用到」但伴隨不可預測鎖定;重要工作別把額度操到滿 | issue 時間線 | 單一報告,可能已修;超衝方向與幅度不一定重現 |
| $10 Go 對「每天少量、多種模型」夠用;重度單一旗艦(Kimi K3/Qwen4 Max 級)用戶,5h 估計僅 98–463 請求,很快撞限,該直上 Plus 或 Console | est. requests 表+社群片段 | 「請求」大小差異極大,估計僅供量級參考 |

## 草稿骨架(可交 post skill)

### 核心概念
OpenCode Go 是 $10/月的「開放權重 coding 模型訂閱」:官方挑過模型與供應商、談過批量折扣,把穩定存取包成固定月費。它不是獨立產品,是 OpenCode 的一個 provider(opencode-go),完全可選、無鎖定。關鍵心智模型:**所有付費模型共享一個 allowance,每模型的「monthly limit」是加權換算表,不是各自預算**。

### 關鍵設計決定
- 共享額度+模型加權:5h=20%、weekly=50%、monthly=100%;$15 模型的 $1 用量=$60 模型的 $4。鼓勵用高額度模型,旗艦是「加價選項」。
- 三層限制防 burst:5h 滾動窗(首次使用起算)、週一 UTC 重置、帳單月重置。
- 撞限不硬擋:免費模型永遠可用;Use balance 可接 Console 餘額續用(Teams 預設開)。
- 模型清單滾動調整:新模型限時提高額度(Step 5 $15→$60)、deprecated 就下架;API(`/inference/go/v1/models`)是唯一即時真相。
- 只服務 coding agent 流量:要穩定 session header 做路由與 prompt cache;validated clients 白名單。

### 跟替代方案的比較
- **Console(原 Zen)pay-as-you-go**:同模型同 token 價,但 GLM-5.3/DS Flash 目前 60% off——折扣期間輕量用 Console 反而便宜;Console 有 Claude Opus/Sonnet、GPT Sol 等旗艦,Go 沒有。Go 的價值是固定費+高額度開放模型。
- **自帶 API key(BYOK)**:OpenCode 完全支援;Go 適合不想管各家 key/儲值的人。
- **Claude Pro/Max、ChatGPT Plus**:綁自家模型;Go 綁「開放模型+少數平價旗艦」,且可在 Claude Code/Codex 裡用(反過來不行)。

### 適合/不適合
- 適合:每天穩定用開放模型(GLM/Kimi/DS/Hy4)寫 code、想固定帳單、想在多個 agent harness 共用一組訂閱。
- 不適合:非 Claude/GPT 旗艦不可的人(Go 只有 Haiku 5.5、GPT-6 Luna 等平價級);重度併發 agent 農場(5h 窗很容易打到);離線/本地模型派。

### 限制/已知問題
- 額度是共享的,換模型不會繞過限制(#54875 官方確認)。
- 5h 上限在併發下曾超衝 2.83×(#69287,2026-12-08,未確認修復)——鎖定時機可能不準。
- DeepSeek 平日 UTC 01–04/06–10 尖峰 ×2(=台北 09–12/14–18)。
- 免費模型有資料代價:Beam/Iceman 會拿你的 prompt 訓練/改善;SubQ 不訓練但保留審查。私有 code 別用。
- 地區:預設歐+美;DeepSeek/LongCat 要開 Global;Beam 有排除國家清單。
- 免費 chat 模型只能在 OpenCode 內用,其他 harness 403。
- 估計請求數是官方「典型用量」換算,長 conversation 單次請求成本遠高於短請求。

### 取捨總結(「最好用」playbook)
1. **選模型看額度權重,不看單價**:日常 GLM-5.3($200)、Hy4 flash/DS Flash($100);難題 Kimi K3.1 Pro($60);$15 級旗艦當精銳少量用。
2. **台灣時區避開 DeepSeek 尖峰**(平日 09–12/14–18 台北時間 ×2)。
3. **cache 是最大槓桿**:cache read 是 input 的 1/50~1/5;維持穩定 session、別頻繁換模型、長 pause 前先想清楚(warming 預設關,開了會吃額度)。
4. **compaction/subagent 用便宜模型**:`agents.compaction.model`、explore 類 subagent 指到 flash 級;旗艦留給主力推理。
5. **監控**:`opencode stats --cost`、Console Go 頁、`/inference/go/v1/usage`(rolling/weekly/monthly);每請求的 `opencode.allowance` 可程式化追蹤。
6. **撞限 SOP**:換免費模型(注意資料條款)→ 開 Use balance → 等重置(5h 窗從首次使用起算)→ 評估升級 Plus(退未用比例)。
7. **多 harness**:Claude Code 用官方 alias 範例(haiku→hy4-flash 保護背景任務);Codex 用 profile go;一行 `npx @opencode/console setup <harness> --go`。
8. **方案選擇**:輕中度 $10;重度看 Plus 的不均勻加倍(旗舰級 ×4、GLM/DS/K3.1 Pro 只 ×2);團隊 Teams $20/人各自額度。

## 待解問題

- ⚪ Console 登入區完整 est-requests 表:公開頁 8 筆+replicas 全表鏡像已交叉;若要 100% 一手,需使用者登入 Console 核對(✉️ 使用者可自行看 Go subscription 頁)。
- ⚠️ #69287 修復狀態:抓取當下無維護者回覆;發文前可再看 issue。
- 🔴 Reddit 月一 review 全文:三管道封鎖;若需要,使用者登入 Reddit 可讀。
- 🟡 Terminal-Bench 分數:發文若引用,需回 Artificial Analysis 原站核對。
- Step 5 $60 限時額度、GLM/DS Console 60% off 的截止日:官方未公布。
- 尖峰 ×2 是否同步加倍 allowance 加權:文件未明文(推論依 cost 計價邏輯)。
- 本機設定觀察:使用者已連 opencode 帳號(auth type api)、全域 opencode.jsonc 只有 groundlane MCP、無預設 model 設定、quidproquo 無專案 opencode config——「最好用」建議中的預設模型/agent 分工設定目前尚未配置。
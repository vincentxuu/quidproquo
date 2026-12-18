# 模型選擇規則與 snapshot

## 選擇規則(先讀這個,再看表)

1. **划算程度 = 加權,不是單價**。每 $1 用量吃掉的月額度 = `100 ÷ monthly_limit`(%)。再乘上「該模型完成同一任務的實際 token 成本」才是真實比較;便宜模型若绕路重試,總成本可能反超。
2. **角色分工**:
   - 日常主力:最高額度級、coding 品質夠用 → 設 root `model`。
   - 難題精銳:benchmark 最高的 $60 級 → **手動切換**(`/models`、F2),不設預設。
   - 苦工(compaction、explore 掃描、routing/extraction):flash 級或「高額度×低單價」模型 → 寫進 `agents.<id>.model`。
   - 長上下文/長輸出:看 `limit.context`/`limit.output` 與長上下文加價 overrides。
3. **尖峰避坑**:有 `cost.multipliers` 的模型,把 UTC 時段換算成用戶時區再給建議。DeepSeek 三模型平日 UTC 01–04、06–10 ×2 = 台北平日 09–12、14–18。
4. **effort variants 是成本旋鈕**:reasoning effort 越高 output(含 reasoning)越多。苦工用 `#low`/`#minimal`,難題才 `#high`/`#max`。root model 不保留 variant,寫在 agent/command 或 session 選。
5. **隱私篩選**:私有 code 只用 ZDR 且不訓練的模型;會訓練的免費模型(Beam/Iceman)只用於公開/無敏感內容。
6. **subagent 繼承**:未設 model 的 subagent 繼承 parent session 模型——主力切旗艦時苦工跟著變貴,苦工角色要明確指定。

## Snapshot(2026-12-18,models API 即時抓取)

⚠️ 可變事實。給建議前跑 `scripts/go-models.mjs` 重抓;本表只供 orient 與離線參考。
價格單位 $/1M tokens;額度 = Go / Plus / Teams 月限($);est/5h = 官方估計請求數(Go/Plus)。

### 依額度分級(chat 模型)

| 級 | 模型 | in/out | cache read | est/5h(Go) | effort | 備註 |
|---|---|---|---|---|---|---|
| $200/400/205 | glm-5.3 | 1.4/4.4 | 0.26 | 2,640 | low/high/max | 最高額度;TB 41.9%🟡;Console 60% off 中 |
| $100/200/105 | deepseek-v4.1-flash | 0.15/0.6 | 0.003 | 43,300 | low/high/max | 12/14 版;1M ctx/384K out;**尖峰×2**;需 Global;TB 33.8%🟡 |
| $100/200/105 | hy4-flash | 0.07/0.281 | 0.003 | 60,700 | none/high | 全 Go 最高 est 請求數;無 benchmark 資料 |
| $60/120/65 | kimi-k3.1-pro | 2/10 | 0.2 | 588 | low/high/max | TB 67.2%🟡(Go 上最高,贏 Sonnet 5.5 63.6%);難題精銳 |
| $60/180/65 | step-5 | 1/2.7 | 0.1 | 1,700 | low/med/high/xhigh/max | $60 為限時提高(原 $15),截止未公布 |
| $60/180/65 | glm-5.3-flash | 0.15/0.5 | 0.03 | — | low/high/max | 苦工首選之一;同家族品質穩 |
| $60/120/65 | mimo-v2.6-flash | 0.14/0.28 | 0.0028 | — | 無 | 無 reasoning |
| $60/240/65 | longcat-2.5 | 0.3/1.2 | 0.006 | — | 無 | 需 Global;Plus ×4 |
| $60/180/65 | minimax-m3 | 0.3/1.2 | 0.06 | — | none/thinking | Messages API;>512K 加價 |
| $60/180/65 | qwen3.7-plus | 0.4/1.6 | 0.04 | — | 無 | >256K 加價 |
| $60/240/65 | hy4 | 0.834/2.501 | 0.042 | — | none/high | Plus ×4 |
| $60/240/65 | muse-ember-1.1 | 0.07/0.35 | 0.002 | — | minimal→max 六段 | Meta;官方定位 high-volume agent work;1M ctx/270K out;影片+PDF 輸入;**非 ZDR 保留 30 天**;地區限制;12/16 上架無 benchmark;Plus ×4 |
| $30/90/35 | qwen3.8-flash | 0.15/0.47 | 0.016 | — | none/low/med/xhigh | |
| $20/80/25 | minimax-m3.1-flash | 0.15/0.6 | 0.015 | — | low→max | |
| $20/80/25 | deepseek-v4.1-flash-fast | 0.3/1.2 | 0.006 | — | low/high/max | 單價×2、額度級降 5 倍;除非實測速度差很大否則跳過;尖峰×2 |
| $15/60/20 | kimi-k3 | 3/15 | 0.3 | 98🟡 | max only | 1M out;單價最貴級 |
| $15/60/20 | qwen4-max | 1.5/4.5 | 0.075 | 463🟡 | none/low/high/xhigh | |
| $15/60/20 | qwen3.8-max | 2/6 | 0.25 | 162🟡 | none/low/med/xhigh | |
| $15/60/20 | glm-5.4 | 1.4/4.4 | 0.26 | 198🟡 | low/high/max | 12/03 旗艦;vision+PDF |
| $15/60/20 | gpt-6-luna | 0.1/0.5 | 0.01 | 4,230 | none→max | >272K 加價;Responses API |
| $15/60/20 | gpt-5.6-luna | 0.2/1.2 | 0.02 | 2,050🟡 | none→max | >272K 加價 |
| $15/60/20 | claude-haiku-5-5 | 0.1/0.5 | 0.01 | 3,850 | none→max | >100K 加價(Console 表);Messages API |
| $15/60/20 | grok-4.7 | 2/6 | 0.5 | 169🟡 | low/med/high/xhigh | >200K 加價;非 ZDR |
| $15/60/20 | gemini-4-argon | 4/20 | 0.2 | 142🟡 | low/med/high | 非 ZDR 55 天;單價最貴 |
| $15/60/20 | mimo-v2.6-pro | 0.435/0.87 | 0.0036 | 3,260🟡 | 無 | |
| $15/60/20 | minimax-m4 | 0.8/3.1 | 0.05 | 790🟡 | low→max | |
| $15/60/20 | deepseek-v4-pro | 0.66/1.98 | 0.022 | 1,040🟡 | high/max | 尖峰×2;需 Global |

🟡 = est/5h 來自 replicas.dev 2026-12-11 鏡像(二手,與官方公開 8 筆同方法);TB = Terminal-Bench 4.0,replicas 轉引 Artificial Analysis,未回原站核對。
免費 chat:beam-contributor(訓練你的資料)、iceman-contributor-free(改善模型)、subq-savant-1.4-free(不訓練但保留審查、自有每日限、4M ctx、地區限制)。
decision(jev-1.14 等)/embedding(text-embedding-3-small 等):原價計、無折扣,月限 $10/$40/$15;不走 chat 路徑。

### 推薦角色組合(2026-12-18 基準)

| 角色 | 模型 | 理由 |
|---|---|---|
| 日常主力 | glm-5.3 | $200 級,加權最省 |
| 難題精銳 | kimi-k3.1-pro#max | TB 最高;手動切 |
| compaction | glm-5.3-flash | 摘要品質穩 |
| explore/掃描 | muse-ember-1.1#low 或 glm-5.3-flash | Muse 單價最低+effort 微調,但新且非 ZDR;私有 repo 用 GLM flash |
| 夜間/長任務 | deepseek-v4.1-flash | $100 級+384K out;避開平日白天(台北) |
| 純量苦工備援 | hy4-flash | est 60,700/5h 全 Go 最高 |

## 更新 snapshot

跑 `node scripts/go-models.mjs --json` 取得結構化輸出,與本表比對;有差異時更新本表並註明日期。
來源欄位對照:`go.monthly_usage`、`cost.text`、`cost.multipliers`、`capabilities.reasoning.effort`、`limit`、`go.{training,zdr,limited_regions}`。
est/5h 官方值在 Console Go 頁(登入區完整;未登入可見部分模型),二手鏡像標 🟡。
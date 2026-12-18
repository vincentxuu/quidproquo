---
name: opencode-go
description: OpenCode Go 訂閱的最佳用法指南:依共享額度加權選模型、產生 opencode 設定、額度診斷與撞限處理、尖峰計價避坑、Claude Code/Codex 等 harness 接入、用量監控。只要用戶提到 opencode go、Go 訂閱/方案/額度/配額、Go Plus/Go Teams、opencode 選模型或配置優化、Go 被 rate limit/鎖定、想把 Go 用在 Claude Code 或 Codex,或問「opencode 哪個模型划算」「opencode 怎麼配置最省」,就使用本 skill。OpenCode 本身的開發/插件/SDK 問題用 opencode skill;其他 provider 的價格追蹤用 daily-digest-pricing;純模型能力評測不在此限。
---

# OpenCode Go 最佳用法

把「Go 訂閱怎麼用最划算」變成可重複的流程:即時查額度 → 診斷現況 → 給選擇與設定 → 監控回溯。
研究來源:`.research/2026-12-18-opencode-go-usage.md`(26 來源交叉驗證,含官方 issue 確認)。

## 核心心智模型:共享額度 + 模型加權

這是最多人搞錯的一點,先講清楚再給任何建議:

- **所有付費模型共用同一個 allowance**。每模型標示的「monthly limit」**不是獨立預算**,是「整池額度全用在這個模型上能用多少」的換算表。
- 加權公式:`該請求佔月額度比例 = 請求成本 ÷ 該模型的 monthly limit`。
  - $15 級模型(Kimi K3、Qwen4 Max、GLM-5.4、GPT-6 Luna、Haiku 5.5 等):每 $1 用量吃 **6.7%** 月額度。
  - $60 級(GLM-5.3-Flash、Kimi K3.1 Pro、Muse Ember 1.1 等):每 $1 吃 **1.67%**。
  - $200 級(GLM-5.3):每 $1 只吃 **0.5%**。
- 三層限制都是月額度的比例:**5h 滾動窗 = 20%**(首次使用起算 5 小時)、**weekly = 50%**(週一 00:00 UTC 重置)、**monthly = 100%**(帳單週期重置)。
- 推論:**換模型繞不過限制**;省額度的槓桿是「選高 monthly limit 的模型做粗活」,不是「找單價便宜的模型」。單價便宜但 limit 低的模型,加權後反而貴。
- 官方確認來源:GitHub issue #54875(support 回覆全文)。細節與已知問題見 `references/allowance-and-limits.md`。

## 固定流程

### 1. 先抓即時模型清單(必做,不可跳)

價格、額度、模型清單是**可變事實**:Step 5 曾限時 $15→$60、Muse Ember 1.1 在 2026-12-16 才上架、免費模型數量會變。snapshot 只用来 orient,給建議前一律重抓:

```bash
node <本skill目錄>/scripts/go-models.mjs
```

腳本會輸出:依額度分級的模型表、單價、cache read、effort variants、尖峰 multiplier、免費模型與資料條款。
腳本失敗時改用 `curl https://opencode.ai/inference/go/v1/models`(公開、不需 key),或 Groundlane `web_fetch` 同一 URL。
欄位解讀:`go.monthly_usage.{go,go-plus,go-teams}`、`cost.text.{input,output}.price`、`cost.multipliers`(尖峰)、`cost.text.input.overrides`(長上下文加價)、`go.{training,zdr,limited_regions}`。

### 2. 查用戶現況

- 方案:Go($10)/ Plus($40)/ Teams($20/人,各自額度)。升級會退還當月未用比例。
- 設定:`~/.config/opencode/opencode.jsonc`(全域)與專案 `opencode.json(c)`;`opencode debug config` 列來源。
- 用量:`opencode stats --cost --days 7`;精確三層 meter 用 usage endpoint(見 references)。
- 用戶時區:尖峰換算必用(見快速規則 2)。

### 3. 依規則給建議

選擇規則與角色分工見 `references/model-selection.md`。核心:
- 日常主力 = 最高額度級且品質夠用的模型;難題精銳 = 高 benchmark 的 $60 級,**手動切換不設預設**。
- 苦工(compaction、explore 類 subagent)外包給 flash 級或高額度便宜模型。
- 有尖峰 multiplier 的模型,依用戶時區給「什麼時候用」而不是只給「用不用」。

### 4. 經同意才改設定

- 模板:`templates/opencode.jsonc`。**合併**進現存設定,不整份覆蓋;保留用戶既有 MCP、headers、secrets 原值。
- root `model` 不保留 `#variant`(V2 限制);variant 寫在 agent/command 或 session 手動選。
- 改完提醒:設定自動 reload,但進行中的請求與已選模型的 session 不受影響。
- 全域設定在使用者 home 目錄,屬 repo 外變更:先給完整預覽,用戶點頭才寫。

### 5. 監控與回溯

建議用戶一週後跑 `opencode stats --cost --days 7 --models` 比較換模型前後的 allowance 消耗;撞限時的 SOP 見快速規則 5。

## 快速規則

1. **加權先於單價**:比較模型划算程度用 `100 ÷ monthly_limit`(每 $1 吃掉的月額度 %),再乘上該模型完成任務的實際 token 成本。
2. **尖峰換算用戶時區**:DeepSeek 三模型平日 UTC 01:00–04:00、06:00–10:00 ×2。台北 = 平日 09–12、14–18,正好是工作時間;建議白天避開、晚上用。multiplier 以即時 API 為準。
3. **cache 是最大槓桿**:cache read 約 input 的 1/50~1/5。維持穩定 session header、少頻繁換模型。**warming 預設關就好**——它是真實請求會吃額度,除非長暫停且 cache 重建更貴。
4. **苦工換便宜模型**:`agents.compaction.model`、explore 類 subagent 指到 flash 級;subagent 未設 model 時繼承 parent session 模型,所以主力換旗艦時苦工也會跟著變貴,要明確指定。
5. **撞限 SOP**:換免費模型(注意資料條款,私有 code 別用會訓練的)→ Console 開 Use balance 接餘額 → 等重置(5h 窗從首次使用起算)→ 評估升級。免費模型不佔 allowance;免費 chat 模型只能在 OpenCode 內用,其他 harness 403。
6. **多 harness**:Claude Code/Codex 接入與官方 alias 範例見 `references/harnesses.md`;一行設定 `npx @opencode/console setup <harness> --go`。

## 參考資料(站內)

- `references/allowance-and-limits.md` — 額度機制細節、usage endpoint、隱私/地區、已知問題與反證
- `references/model-selection.md` — 2026-12-18 模型 snapshot、選擇規則、snapshot 更新方法
- `references/harnesses.md` — Claude Code/Codex/其他 client 接入、session header 要求
- `templates/opencode.jsonc` — 建議全域設定模板
- 研究筆記與證據:`.research/2026-12-18-opencode-go-usage.md`、`.work/research/opencode-go-usage/evidence/`
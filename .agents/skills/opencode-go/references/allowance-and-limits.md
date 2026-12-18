# 額度機制、監控與已知問題

研究基準日 2026-12-18;可變事實(額度、價格、模型清單)給建議前一律用 `scripts/go-models.mjs` 重抓。

## 共享額度與加權

- 所有付費模型共用一個 allowance。官方確認:GitHub issue #54875 的 support 回覆(全文存於研究證據檔)。
- 每模型「monthly limit」= 整池額度全用在該模型能用多少,**不是獨立預算**。
- 加權:`請求佔月額度比例 = 請求成本 ÷ 模型 monthly limit`。
  - 例:$1.50 用在 $15 級模型 = 10% 月額度;$6 用在 $60 級 = 同樣 10%。
  - 每 $1 用量吃掉的月額度:$15 級 6.7%、$20 級 5%、$30 級 3.3%、$60 級 1.67%、$100 級 1%、$200 級 0.5%。
- 「換模型繞過限制」無效:任何付費模型撞的是同一個池。

## 三層限制

| 層 | 比例 | 窗口 |
|---|---|---|
| 5h rolling | 月額度 20% | 首次使用起算 5 小時;用盡前 `resetsAt` 顯示「現在+5h」 |
| weekly | 月額度 50% | 週一 00:00 UTC 重置 |
| monthly | 100% | 帳單週期每月重置 |

長天期方案(3/6/12 月,省 5/7.5/10%)**不改變額度**,仍每月重置。

### 真實案例(2026-12-18,使用者 Console 截圖)

5h 已用 79%(3h50m 後重設)、weekly 31%(2天9h 後)、monthly 15%(30天22h 後)。
換算:0.79×20%=15.8% ≈ monthly 15% → 該月用量幾乎全在當前 5h 窗;週期剛開始約 2 小時。
教訓:單一重度 session 跑在 $15 級模型(當時為 qwen4-max)2 小時吃掉的月額度,換 $200 級模型約只需 1/13。
診斷口訣:**先把三個 meter 換算成月額度占比,看用量集中在哪一層,再決定是「換模型」「等重置」還是「升級」。**

## 撞限處理

1. 免費模型不佔 allowance,隨時可用(資料條款見下)。
2. Console Go 頁開 **Use balance**:超限後改扣 Console 餘額(pay-as-you-go 價)。Go Teams 預設開。
3. 等重置:5h 窗從首次使用起算;weekly 週一 UTC;monthly 帳單日。
4. 升級 Plus/Teams:退還當月未用比例 + 未開始月份月費。Plus 額度提升不均:部分模型 ×4、部分 ×3、GLM-5.3/DeepSeek Flash/Kimi K3.1 Pro 等只 ×2——升級前先查目標模型的实际倍数。

## 監控

```bash
# 三層 meter(percent / status ok|rate-limited / resetsAt)
curl https://opencode.ai/inference/go/v1/usage -H "Authorization: Bearer <Go key>"

# 本地統計
opencode stats --cost --days 7 --models
```

- 每個 API 回應的 `usage.opencode.allowance` = 該請求計入額度的美元數;`billing_source` = free|balance|go|go-plus|byok;額度內 `cost=0`。
- Console「Go subscription」頁有視覺化 meter(即上述截圖來源)。
- TUI 每 turn 用量:`~/.config/opencode/cli.json` 設 `"debug": { "turn_tokens": true }`。

## 隱私與地區

- Workspace 預設:擋「會拿請求訓練」的付費端點;regions 限歐洲+美國。
- **DeepSeek V4.1 Flash / V4 Pro、LongCat 2.5**:需 Settings › Privacy 開 **Global** regions(中國託管)。看得到模型不代表打得通,先發測試請求。
- **Beam Contributor**:需開「允許訓練端點」;免費代價是拿你的 prompt/completion 訓練;有排除國家清單。
- ZDR(零保留):GLM 全系、Kimi、Qwen、MiMo、MiniMax、Hy4、Step 5、DeepSeek 等;DeepSeek ZDR 合約按月續(研究當時行至 2026-12-31)。
- 非 ZDR:Grok/GPT/Claude/Gemini 30–55 天滥用監控保留;**Muse Ember 1.1 保留 30 天**(不訓練);私有 code 避開非 ZDR 與會訓練的模型。
- 免費模型資料條款:Beam Contributor(訓練)、Iceman Contributor Free(改善模型)、SubQ Savant 1.4 Free(不訓練但保留審查、自有每日限、4M context)。OpenCode 另有約 12 個免費模型,部分會拿資料改善模型——私有 code 一律避開。

## 已知問題與反證

| 問題 | 狀態 | 來源 |
|---|---|---|
| 5h/weekly 上限在併發 subagent 下超衝(單案例 2.83×,$8.49/10分鐘) | 2026-12-08 觀察,issue 未見維護者回覆/修復標記 | GitHub #69287(附 CSV/log) |
| 舊文件「per-model limits」誤導 | 已修:現行文件明寫共享;#54875 為官方確認紀錄 | #54875 |
| Plus 推出後 Go 用戶常被 rate limit(容量排擠說法) | unverified 社群觀點 | Reddit 片段(2026-10) |
| Muse Spark contributor 100 RPM 上游限流 | unverified;該模型已不在 Go 清單 | Reddit 片段(2026-09) |
| DeepSeek 不穩/網路錯誤 | unverified 社群抱怨;供應商 outage 也被提及 | Reddit 片段(2026-10) |

含義:併發 agent 工作把額度操到滿時,鎖定時機可能不準;重要工作留緩衝,別依賴「剛好撞限才停」。

## 方案與計費速查(2026-12-18)

- Go $10/月、Go Plus $40/月、Go Teams $20/人/月(1 人即可,各自額度 = Go + $5/模型)。
- 3/6/12 月期:Go $28.50/$55.50/$108;Plus $114/$222/$432。
- 升級退未用比例;取消用到當期結束;可用 workspace credit 付(續扣失敗有 1/3/7 天重試)。
- decision/embedding 模型以原價計、無 Go 折扣,月限 $10/$40/$15。
- Console(原 Zen)pay-as-you-go:儲值手續費 4.6%+$0.31;研究當時 GLM-5.3 與 DeepSeek V4.1 Flash 60% off(截止未公布)——折扣期間輕量用 Console 比 Go 便宜。
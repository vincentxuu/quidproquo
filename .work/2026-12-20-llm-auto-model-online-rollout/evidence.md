# 查證紀錄：2026-12-20-llm-auto-model-online-rollout（order 7）

正文只寫結果；這裡記查證過程。一手來源快照在 session scratchpad（`o7src/`，2026-12-17 以 curl 抓取官方頁面或 `.md` 版、HTML 轉文字；Ramp 頁需 JS、Netflix 回 403，改用 Exa `web_fetch_exa` 讀全文），重開機會清掉，必要時照下列網址重抓。

## 讀取紀錄（全部 2026-12-17）

| 來源 | 版本／日期 | 讀了哪裡 | 工具 |
|---|---|---|---|
| Cursor〈How Cursor Router chooses the right model for the task〉 https://cursor.com/blog/how-cursor-router-works | 2026-08-06 | 全文（研究筆記當時只有 Exa highlights；動筆前補讀完成） | curl HTML→文字 |
| Grok Build Router docs（docs.grok.com 兩頁 `.md`） | 抓取當天 | 全文；正文未引用（產品說明在 order 1） | curl |
| GitHub Blog〈Copilot Fusion: #1 among coding agents〉 | datePublished 2026-12-07 | 全文；「What we learned」段 | curl |
| TechCrunch 2025-08-08 Altman | 2025-08-08 | 全文（autoswitcher 原句、transparency 承諾） | curl |
| OpenRouter〈Auto Router〉`.md` | 抓取當天 | router metadata 段 | curl |
| OpenRouter〈Jev Router〉`.md` | 抓取當天 | 「Seeing what the router did」欄位表 | curl |
| AWS AgentCore〈Model routing and fallback〉 | 抓取當天 | 全文 | curl |
| Netflix〈State of Routing in Model Serving〉 | 2026-05-01 | 前 18k 字元（Introduction 到 Lightbulb 開頭，含 Switchboard capabilities、Rules、Evolving Challenges） | Exa（curl 403） |
| Databricks〈How we cut our coding agent costs by 50%…Smart Router〉 | datePublished 2026-12-09 | 全文含 FAQ | curl |
| Databricks〈How Databricks rolls out frontier models…Day 1〉 | datePublished 2026-09-28 | 全文 | curl |
| Ramp〈Online Learning for Cost-Efficient LLM Routing〉 | 2026-07-20 | 全文 | Exa（curl 只拿到 JS 殼） |
| MixLLM arXiv 2502.18482 HTML | v1 2025-02-09；NAACL 2025 main | §3 online training、§4.3 Table 1、Limitations | curl |
| PILOT arXiv 2508.21141 HTML | 2025-08-28；EMNLP 2025 Findings | §1、§2.2、§3 實驗設定 | curl |
| ParetoBandit arXiv 2604.00136 HTML | 2026-03-31；單一作者 Annette Taberner-Miller | 摘要、§1、§4.1、結論、Limitations | curl |
| Li et al. arXiv 1003.5956 PDF | WSDM'11 | §3、§3.1 Algorithm 1、§6 | curl＋pdftotext（jina 402） |

## 規劃卡與一手來源不同或要補條件之處（以一手為準，正文已依此寫）

1. **MixLLM「增益 0.5–1.2 個百分點」單位錯、範圍錯。** Table 1 的 Improvement 是相對百分比：80:20 refined 75.54%→76.45% 記 1.21%（絕對 +0.91 個百分點），binary 0.52%（+0.39）；50:50 refined 1.39%（+1.01）、binary 0.53%（+0.39）；30:70 refined 2.22%（+1.55）、binary 1.31%（+0.91）。研究筆記 eng.md 另一處寫「0.5–2.2」也是相對值。正文改寫「約 0.4 到 1.6 個百分點」（絕對值，依切分與回饋類型）。
2. **Ramp「用 Thompson sampling 只處理失敗與延遲」不精確。** Thompson sampling（NIG 先驗）只用在延遲分布；失敗率用 EWMA，只計供應商端失敗；兩者合成 P(bad_outcome) 再乘相對成本排序。路由對象是呼叫端給的候選清單，跨模型與服務等級（flex／standard／priority）。正文照此拆寫。26.3%／−0.09 pp 是「larger set of traffic」實驗；串流版 30% 未寫進正文。
3. **ParetoBandit 6.9× 要補情境。** 原文是「under silent quality degradation…baselines without closed-loop cost control overshoot by up to 6.9×」，不是一般情況。正文寫明是模型品質悄悄下降的實驗；獎勵是 DeepSeek-R1 評審，作者自承 live deployment 是下一步。
4. **Databricks 早期採用者例子出自新模型上線文（Day-1, 2026-09-28），不是路由器文。** 規劃卡寫「比較時固定同一批人**或**重新加權」；原文是兩者都做：先固定同一 cohort 比前一週，仍有偏差（「early adopters were trying harder problems with the new models」），再依單／多輪、有無改檔分層重新加權。正文寫明出處情境與兩步。
5. **Databricks 交叉試驗：「將近 800 名」「opted out of fewer than 2% of sessions」。** 規劃卡「約 800」「退出率 <2%」方向對；正文照原文寫「不到 2% 的 session 選擇退出」。品質量法未公開，正文標註。
6. **GitHub learned router：原文是「lost engagement online, because its reward ignored quota effects」。** 規劃卡寫「在線上輸」；正文寫「使用者參與度下降」。「配額效應」原文沒有展開，正文的解釋寫成名詞說明（使用者有額度時這輪選貴模型會耗掉之後的額度），並明寫「文章沒有展開細節」。
7. **「GitHub 看 churn」**：churn 是 Copilot CLI 一個線上路由實驗的指標（重新檢查任務 vs 每 session 路由一次，churn −10.5%、成本 +7%），不是 GitHub 公開的唯一品質指標。正文標題改「在一個實驗裡看使用者流失」。
8. **AgentCore「不回傳用了哪個目的地，要另外查 log」確認。** 原句「The gateway adds no caller-facing indicator of which destination was used」；「routing logs…attribute the destination that actually served each request and note when the circuit breaker skipped a destination」。✓
9. **OpenRouter metadata**：欄位實際在 Jev Router 頁，`resolved_models`（fallback 順序）、`candidates`（model、effort、tier、estimated_cost；「Estimates are not final billed costs」）、`reason`。規劃卡只寫 candidates／reason，正文補 resolved_models 與預估成本非計費。
10. **Netflix 是傳統 ML 模型服務（推薦、詐欺偵測），不是 LLM 選模。** shadow 定義、canary 流量切分、instant rollback、依使用者 A/B cell 選模都在文中；正文明寫「那是傳統 ML 模型」再類推到 LLM 路由器。
11. **Cursor 動筆前補讀結論**：資料集來自線上流量、含換模型效果；performance＝使用者下一步（moving on 正、correcting 負）；離線兩段（cross-validation＋held-out）後再上線測；「offline analysis still cannot fully capture…」；上線測試抓 token、caching、switching 成本。文章沒有描述 shadow／A/B 的具體設計，正文只引上述。Compass 96%／71% 是 Compass 預測該訊號的能力，不是訊號本身的效度，正文不用。
12. **PILOT arXiv 標題是〈Adaptive LLM Routing under Budget Constraints〉**，PILOT 是演算法名；參考資料照 arXiv 標題寫並括號標 PILOT。
13. **ChatGPT 撤回**：正文只用 Altman 原句（TechCrunch 轉引）與他同段承諾讓使用者更清楚哪個模型在回答（原句「We will make it more transparent about which model is answering a given query」），時間線連到 order 1。

## 正文的設計推論（不是來源主張，正文用推論語氣或寫成建議）

- 日誌欄位表：OpenRouter／AgentCore／order 6 的 `input_transformations` 有一手支撐；「選擇機率」欄位由 Li et al. replay 方法推出（隨機紀錄或已知機率才能從日誌評估新政策）。研究筆記 F2 已記「路由分數、原本選擇」查無一手規範，正文沒有把整張表說成某家的規範。
- 依使用者穩定分流的三個 LLM 特有理由（多回合、訊號層級、體驗一致）是推論；Netflix 只支撐「依使用者 A/B cell 分流」。
- 「bandit 先用在延遲與失敗、品質訊號驗證後才接手」是作者建議，依據是 Ramp 案例與論文模擬回饋的限制。

## 數字與算式（自己重算，python `statistics.NormalDist`）

- 非劣樣本數：z(0.975)=1.960、z(0.8)=0.8416；n = (2.8016)² × 2×0.2×0.8 ÷ 0.02² = 6,279.1 → 正文「約 6,300」，折疊區寫 6,280。
- 實驗組 10%＝200 session／天 → 6,279.1 ÷ 200 = 31.4 天 → 取整 32 天。
- 兩週完成：6,279.1 ÷ 14 = 448.5／天 → 448.5 ÷ 2,000 = 22.4% → 取整 23%（向上取整確保足量；正文寫明取整方式）。
- 假設：兩組真實比例相同、單尾 α＝2.5%、檢定力 80%、session 獨立（正文寫明同一使用者多 session 會使需求變大）。
- 另算（未進正文）：轉人工率 5%、界 1 個百分點時每組約 7,456，比主要指標還多；所以正文把轉人工率當「顯著變差就停」的護欄，不另做非劣檢定。
- MixLLM 絕對值：見第 1 點。
- 篇幅：zh 約 36.6k bytes；orders 0–6 zh 平均 32,976 bytes → 約 1.1 倍（上限 1.5 倍）。

## 寫作判斷

- 範圍卡例子是「shadow 一週，再對 10% 使用者開啟」。樣本數算例顯示 10% 要約 32 天才夠，正文保留 10% 當 canary 起點，A/B 階段調到約 23%，並把這個落差寫成教學點（canary 抓故障、A/B 證明非劣）。
- 主圖：流程圖，五個階段直欄、右側一個「停下」大框，五條「不過」線各自接入（同邊接點間隔 100，符合規則 4）。440 寬；accent 只給 A/B（唯一能回答品質的一步）。逐步播放 6 步。
- bandit 段直覺先行，replay 方法與樣本數公式都放 `<details>` 折疊。
- order 8 只寫純文字；order 0、1、5、6 有連結。

## 未驗證範圍

- Cursor、GitHub、Databricks、Ramp 的線上數字都是廠商自述，無公開資料可重算；Databricks 交叉試驗的品質量法未公開。
- 「randomized crossover 通常指隨機決定先開或先關」是一般用法，Databricks 文沒有寫順序安排。
- Netflix 文只讀前 18k 字元（Lightbulb 後段未讀）；引用的段落都在已讀範圍內。

## 獨立審稿（agy）後的修正（2026-12-17）

- 樣本數改用一般條件 1/n_T + 1/n_C ≤ δ²/((z_a+z_b)² p(1−p))；z 取 1.96 + 0.84 = 2.80，右邊 = 1/3,136（精確 z 0.8416 → 3,139.6，結論不變）。
  - 等組：每組 6,272（python 驗算 6271.99）。
  - 10/90：n_T = 3,136 × 10/9 = 3,484.4 → 3,485；÷200/天 = 17.4 → 18 天（精確 z 3,488 → 17.4 天）。
  - 兩週 28,000：r(1−r) ≥ 0.112 → r = 12.85% → 13%；驗算 n_T = 3,640、n_C = 24,360，1/3640 + 1/24360 = 0.000316 ≤ 1/3136 = 0.000319 ✓。
  - 50/50：4 × 3,136 = 12,544 ÷ 2,000 = 6.27 → 7 天。
  - 舊文「約 32 天／23%／449」是把對照組當成同樣只有 200/天的錯誤算法，已全數移除。
  - canary 三天實驗組 200 × 3 = 600 session。
- Ramp 原文："We combine this with the relative cost of that model, to assign each model option a score. From there, simply sort the list"，原文沒有給合成公式，所以刪掉「乘上」；結果是 "Error rate difference -0.09 pp"，原文沒有給基準錯誤率，負號解讀為路由後錯誤率較低（原文的說法是 "without any degradation"）。
- GitHub 10.5%：原文是 user churn，沒有定義量測期間；正文已把它和 session 中途放棄分開。
- Li et al.：WSDM 2011（arXiv 2010 預印本）；replay 需要均勻隨機紀錄，非均勻紀錄改用 IPS（positivity、變異數、只適用單步決策）。
- Netflix 的 shadow 原文是 "Routing production traffic to a new model version without affecting the user experience, enabling performance comparisons"：新版本會實際執行。正文因此區分只記決策的 shadow 和實際執行的雙跑。
- 配額效應的機制是我的解讀，正文已標明。

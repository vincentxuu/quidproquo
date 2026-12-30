# evidence：order 4 級聯（2026-12-17 文章，查證於 2026-12-16）

文章：`src/content/posts/ai/2026-12-17-llm-auto-model-cascade{,-en}.md`
來源快照（session 暫存）：`/private/tmp/claude-501/s/536970037118/scratchpad/o4src/`
工具：Groundlane 本 session 未授權；一手來源一律 `curl -sL -A 'Mozilla/5.0'` 抓 arXiv HTML／abs、GitHub Docs、GitHub Blog，本地 HTML→文字（`h2t.py`）後讀；ICML 2025 收錄以 OpenReview API 與 icml.cc 虛擬會議頁確認。

## 讀取紀錄（全部 2026-12-16）

| 來源 | 管道 | 程度 | 用途 |
|---|---|---|---|
| FrugalGPT arXiv 2305.05176（只有 v1，2023-05-09）HTML | curl → 42,763 字元 | ✅ 正文全讀（參考文獻略） | §3 cascade 定義（打分函數＋router、門檻 τ_i）、預算限制下最大化期望 reward、Table 1 價格（2023-03）、Table 2 資料集、Table 3、HEADLINES 案例（$6.5＝GPT-4 成本 1/5、GPT-J→J1-L→GPT-4、0.96／0.37、成本 −80%、準確率 +1.5%）、§5 限制、Fig.5 失敗例 |
| AutoMix arXiv 2310.12963 v5（2025-01-19；comments：NeurIPS 2024）HTML | curl → 90,675 字元 | ✅ §1–§6、Limitations、附錄 A、A.3、B；附錄 C.2、E 略讀 | 三步流程、entailment 自驗證、k 次取樣（附錄 B：8 次）、POMDP 三類題目、qasper 不升級例、<1ms、lookup table（附錄 A.3.1）、成本公式 C＝C_SLM＋C_ver＋w·C_LLM 且 C_ver＝C_SLM、相對成本 1:60／100／200、限制「does not include tasks like factual question-answering and commonsense reasoning」；作者單位 CMU、xAI、Google、Google DeepMind、IIT Delhi、USC |
| RouterBench arXiv 2403.12031 v2（2024-03-28）HTML | curl → 62,844 字元 | ✅ §5.2–§5.4、§6、附錄 D 標題 | 級聯 judge 以「perfect knowledge＋ε 翻轉」模擬（g_ε＝1−g 機率 ε）；Fig.5 MMLU／MBPP／GSM8K；「surpass both individual LLMs and the Zero router by a significant margin when … error rate of up to 0.1」；「deteriorate rapidly, particularly when the error rate exceeds 0.2」；「simulated upper limit」 |
| Cascade Routing arXiv 2410.10347 v6（2026-11-26）HTML；v3 HTML 對照 | curl → 113,564 字元 | ✅ §1–§5、§7；附錄只看目錄 | ex-ante／post-hoc 品質估計；「Cascading approaches are only advantageous when the post-hoc quality estimate provides significantly better information than the ex-ante estimate」；cascade routing 定義；SWE-Bench（ground-truth 測試當事後估計）「outperform baseline strategies by up to 14%」、routing 不贏 trivial baseline；poor quality estimation（logprob，Gupta et al. 2024）「narrower margins reaching up to 1.2%」 |
| Cascade Routing 收錄會議 | OpenReview API `api2.openreview.net/notes/search`：venue「ICML 2025」（forum iQm8WrVuzF）；icml.cc virtual 2025 搜尋頁有標題 | ✅ | arXiv abs 頁無 Comments／Journal-ref，所以會議另查 |
| Conformal Cascade arXiv 2607.25018 v3（2026-07-31；v1 07-27）HTML | curl → 99,248 字元 | ✅ §1–§6；附錄只看目錄與 H／J 標題 | conformal set size 當 deferral；N＝16、τ＝0.7；c1＝1、c2＝2.7；18 個選擇題基準、4 個開源家族、72 組；CC Best vs Best Heuristic 49 勝 6 平 17 負（兩邊都以測試集 argmax 挑設定）；n≥200 校準；「Improving over Always-Strong requires … Pr[\|C1\|=1] > c1/c2」；guard rail 1/r≈0.37；Phi/AGI-Eval 從未出現單一答案集合、100% 升級、−4.5 pp；限制：marginal 保證、covariate shift 要重新校準、需有限答案集合 |
| GitHub Docs〈About GitHub Copilot Fusion〉 | curl → 22,200 字元 | ✅ 全文 | 三種 pattern 定義；「Cascade and critique take longer because they include model calls for review」；計費「billed for each model it uses, at that model's standard rate. There's no separate charge」；限制「If Copilot Fusion discards a draft, changes … aren't undone automatically」；文件頁未寫 1–5 分 |
| GitHub Blog〈Copilot Fusion: #1 among coding agents, at one-third the cost〉（article:published_time 2026-12-07T16:54:29Z） | curl → 19,930 字元 | ✅ 全文 | 「a read-only judge scores the result from 1 to 5. A score of 3 or more accepts the draft. Anything lower sends the work to a stronger model to repair」；「Workflows win where tasks are long and verifiable … On multi-turn conversational tasks, no workflow beat the best single model. So Copilot Fusion runs most turns as Single」 |

## 與規劃表／研究筆記不同或要補條件之處（以一手為準）

1. **FrugalGPT Table 3 三個數字一致**（98.3%／73.3%／59.2%），規劃表這次沒有抄錯。補條件：COQA 的最佳單一模型是 GPT-3，不是 GPT-4，規劃表主圖說明只寫「三個資料集達到最佳單一模型準確率時的成本節省」沒錯，但讀者容易以為三根都對照 GPT-4，圖上加註「對照 GPT-3」。
   - 用表中四捨五入後的成本自算：1−0.6/33.1＝98.19%、1−2.6/9.7＝73.20%、1−29.6/72.5＝59.17%；前兩個和表上差 0.1 個百分點，應是表中成本已四捨五入。圖用表上的值。
   - 論文正文寫「range from 50% to 98%」，表內最低是 59.2%，正文不引「50%」。
   - Table 3 把 OVERRULING 拼成「OVERULLING」，文章用 Table 2／正文的正確拼法。
2. **RouterBench 門檻**：規劃表「≤0.1 明顯勝出、>0.2 快速劣化」與原文一致。補條件：judge 是「完美知識＋對稱翻轉錯誤」的模擬上限；圖 5 的三個資料集是 MMLU、MBPP、GSM8K（其餘在附錄 D）。研究筆記 papers-b 已記，正文照寫。
3. **Copilot Fusion**：規劃表「1–5 分、≥3 接受、丟棄草稿不還原檔案」一致。補：1–5 分只在部落格，官方文件只寫「a judge inspects the draft and decides whether to accept it or escalate」；部落格寫低於 3 分是交給更強的模型「repair」（修補），不是重寫。文件另有「billed for each model it uses」，正文用來說明 cascade 升級要付兩個模型。
4. **AutoMix**：研究筆記寫「附錄 B："we generate eight samples per question (temperature = 1)"」；附錄 B 另一段寫「For self-verification, we use temperature=0.7 and draw 8 samples」，兩處溫度不一致。正文只寫取樣 8 次，不寫溫度。
5. **Cascade Routing 收錄會議**：arXiv 頁面沒有寫 ICML；以 OpenReview（venue「ICML 2025」）確認。規劃表寫「ICML'25」正確。
6. **研究筆記 §10 級聯段「2025–2026 cascade 論文只到標題」**：本次補讀 Cascade Routing（全文）與 Conformal Cascade（2607.25018，全文），結論併入正文「近年證據」。另外看到同類候選（未讀正文，不引用）：Compositional Conformal Risk Control for Multi-Stage LLM Cascades（2611.11114）、UCCI（2605.18796）、RouteNLP（2604.23577）。
7. **站上既有文章可能過時（不在本篇範圍，另走 post-update）**：`ai/2026-06-04-agent-resource-rational-decisions` 的 tldr 與正文寫「FrugalGPT cascade 最高省 98% 成本」，沒有標明只在 HEADLINES 一個資料集。

## 數字與算式（自己重算）

- 自我檢查：(1＋1＋0.3×20)／20＝8／20＝40%。
- 同送 30% 給 L 的事前路由：(0.7×1＋0.3×20)／20＝6.7／20＝33.5%；差 1.3 單位＝0.3（被升級者多付的 S）＋1（每題驗證）。
- 損益兩平升級率：2＋20r＝20 → r＝0.9。
- 只算升級部分：0.3×20／20＝30%；30／40＝0.75 → 低估四分之一。
- ε＝0.2 例：錯殺 0.7×0.2＝0.14；放過 0.3×0.2＝0.06；升級率 0.14＋0.24＝0.38；成本 (2＋0.38×20)／20＝9.6／20＝48%。這是用 RouterBench 的對稱翻轉模型套在自設的 70／30 情境，不是論文數字，正文寫「照 RouterBench 的方式」。
- Conformal Cascade：1／2.7＝0.370 → 約 37%（原文「1/r≈0.37」）。
- 圖座標（第二版，440 寬）：長條起點 x＝24，寬＝3.4×節省%：98.3 → 334.2；73.3 → 249.2；59.2 → 201.3（201.28）。數值標籤 x＝24＋寬＋8。

## 寫作判斷（不進正文）

- 主圖原規劃是 640 寬的橫條圖；第一版在手機上縮到 0.75 倍後框內橫捲，98.3% 標籤被切掉。改成 440 寬、類別名放在長條上方，整張縮進手機螢幕。仍是範圍卡指定的長條圖，三根長條；bar.md 說「只有兩三個數字 → 一句話」，但範圍卡指定此圖，且圖上同時呈現對照組差異（GPT-4 vs GPT-3）與任務類型，保留。
- 貫穿例子：範圍卡只要求翻譯與修 bug；加入文件問答，因為 AutoMix 的 context-grounded 自驗證正好對應 RAG，且能回扣 order 3 的「匯出 CSV」例子（AutoMix 的「哪個模型都解不了」）。
- 「100 則樣本分得出 0.05 和 0.3、分不出 0.1 和 0.15」：二項分布粗估，n＝100、p＝0.1 的標準誤約 0.03，95% 區間約 ±0.06，所以 0.1 vs 0.15 會重疊、0.05 vs 0.3 不會。正文只寫結論，細節留 order 5。
- Conformal Cascade 是預印本，正文寫明未經同儕審查，數字只用來說明條件。
- Copilot Fusion 的線上實驗結論（多回合對話沒有工作流贏過單一模型）是廠商自述，正文標明。

## 未驗證範圍

- `pnpm astro check` 未跑（任務限制）。
- Conformal Cascade 附錄（Table 3 各基準接受率、Appendix J 成本比敏感度）沒有逐表讀，正文不引附錄數字。
- Cascade Routing 附錄 D–H 未讀；正文只引 §5 正文數字。
- diagram-preview：repo 的 Playwright 需要的 headless shell 版本本機沒有，沿用 scratchpad `diagram-preview-local.mts`（只改 import 路徑與 `executablePath` 指向已安裝的 chromium_headless_shell-1259），結果 ✓。

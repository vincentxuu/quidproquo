# 審稿紀錄：一個分數的誤差有多大（order 2）

檔案：`src/content/posts/ai/2026-12-30-benchmark-score-error-bars.md`、`-en.md`

## post-verify

方法：每個數字、引文與公式先對抽取紀錄（`C-statistics.md`、`A-methodology.md`），再直接回 arXiv HTML 原文核對（Miller 2024 §2.2、Table 3、Table 4、§5；Madaan et al. 2024 Table 1、Table 7），並用 Python 重算所有自製教學範例（50 次硬幣、N vs SE 速查表、Wilson 20/20 區間、100 題 70% vs 75% 自我檢查）。

🟢 Confirmed（抽取紀錄＋原文或重算一致）
- Bean et al. (2025)：445 篇頂會 benchmark 論文，只有 16.0% 做統計檢定或不確定性估計（`A-methodology.md` §5.6 原文）。
- Miller (2024)：
  - 969 題檢定力例（$\sigma_A^2 = \sigma_B^2 = 0$、$\omega^2 = 1/9$、$\delta = 0.03$、80% 檢定力、$\alpha = 0.05$）；引文「suggest that new evals should contain at least 1,000 questions in order to have good signaling ability.」（arXiv HTML §5 逐字核對）。
  - Table 3 & Table 4：DROP 9,622 題／588 叢集、SE 0.44 → 1.34（3.05 倍）；MGSM 2,500 題／250 叢集、SE 0.86% → 1.62%（1.88 倍）；RACE-H 3,498 題／1,045 叢集、SE 0.46% → 0.51%（1.10 倍）；Eq. 4 叢集 SE 公式逐符號核對一致；點名 Llama 3 閱讀理解 CI 可能過窄（arXiv HTML §2.2）。
  - 配對比較：「paired differences represent a 'free' reduction in estimator variance」；相關 0.5 時變異少 1/3（`C-statistics.md` §4.2）。
  - 調溫度：「In neither case should the sampling temperature be adjusted for the sake of reducing variance in the scores.」（`C-statistics.md` §3.3）。
- Epoch AI：
  - Bayesian ECI（2026-11-04）：GPT-6 Astra 90% 區間 166.2–172.7、Claude Opus 5.5 為 165.8–172.0；差距 90% 區間 −0.9 到 +2.1（約個別區間一半寬）；GPT-6 Astra 較強機率 72%（對 Claude Fable 5.1 為 99%）；引文「We are often much more certain about the gap between two nearby models than their separate intervals suggest.」（`C-statistics.md`）。
  - Benchmarking Hub About/FAQ：GPQA Diamond 與 Mock AIME 跑 16 次、MATH Level 5 跑 8 次、誤差棒為 ±1 SE 依 Miller (2024)（`C-statistics.md`）。
  - ECI `/data`：跨推理強度與供應商取每個 benchmark 最高分（`C-statistics.md`）。
- Wang (2025–2026, arXiv 2512.21326)：
  - 配對總標準誤近似 `SE[A − B] ≈ √(p(1−p)/N)`；HumanEval 164 題 p<0.05 所需差距：非配對 11%、非配對＋平均 8%、配對 8%、配對＋平均 2–4%；CRUXEval T=0.2（資料雜訊為主）vs T=0.8（預測雜訊為主）總雜訊相近；Example 4（每模型一條獨立誤差棒無法同時表示所有兩兩比較）；Example 5（訓練 seed 變異漏掉資料雜訊，不能當統計標準）（`C-statistics.md`）。
- Bowyer, Aitchison, Ivanova (ICML 2025, arXiv 2503.01747)：
  - 80,000 組模擬（真實分數由 Beta(1,1) 均勻抽取）、N=100 名目 95% CLT 實測覆蓋 92.5%；邊界縮成 0 寬或超出 `[0,1]` 在 LangChain 15–20 題評測出現；小樣本簡化版與叢集版 CLT 皆覆蓋不足；建議 Wilson 或 Beta-Bernoulli 貝氏區間與 SciPy 單行呼叫；小型 benchmark 題數（AIME 15、MLE-Bench 75、LiveBench 每類約 55）（`C-statistics.md`）。
- Madaan et al. (2024, arXiv 2406.10229)：
  - 10 個 7B seed 模型、13 個 benchmark；Table 1：COPA (100) 2.15 vs 8.30、HumanEval (164) 1.11 vs 3.98、Hellaswag (10,042) 0.21 vs 0.93、MMLU (14,042) 0.57 vs 0.72（arXiv HTML Table 1 逐列核對）。
  - IRT / tinyBenchmarks 100 題：seed 標準差放大 2 倍以上（Hellaswag 0.21 → 2.06 近 10 倍），ARC-C 在 70 個模型上兩兩排名翻轉 12.17%（arXiv HTML Table 7）。
- HAL (Kapoor et al., 2025)：引文「we were forced to rely on single runs without statistical validation for most evaluations」；附錄排行榜表報 best run（`C-statistics.md`）。
- Terminal-Bench 2.0：89 題；SWE-bench Verified：500 題（OpenAI 官方頁）。
- 自製教學例子重算（Python）：50 次硬幣 P(18..32) = 96.72%；N = 50/100/164/500/1,000/5,000 在 p=0.5 的 SE 與 ±1.96 SE 全數吻合；Wilson 20/20 95% 區間 `[83.9%, 100.0%]`；自我檢查 100 題 70% vs 75%（SE_A = 4.58、SE_B = 4.33、非配對 1.96×SE = ±12.4 分）吻合。

🟠 修正（已改進中英兩版）
- Miller §5 折疊區原漏寫 $\sigma_A^2 = \sigma_B^2 = 0$ 條件：已補上，使 969 題代入可完全重現。
- Madaan IRT 12% 翻轉原未指明是 ARC-C 子集、倍數寫成「2 到 10 倍」：已精確改為「放大 2 倍以上，Hellaswag 甚至放大近 10 倍，ARC-C 上有約 12% 翻轉」（中英同步）。
- Bowyer 92.5% 覆蓋率原未提真實分數均勻抽自 0 到 1：已加註「在均勻分布的真實分數（0 到 1）上」（中英同步）。

🟡 標註
- 外部連結 10 條全數以 `pnpm check:links` 驗證 200 OK（無壞連結）。
- 依本機 18 GB 記憶體規則，未在本機執行 Playwright 瀏覽器截圖（`diagram-preview.ts`）與 `astro check`，留待 CI 完整 `pnpm verify` 驗證；圖表已以 `check-diagram-geometry` 與 `check-diagram-text` 雙重驗證 0 錯誤。

🔴 無。

範圍聲明：本次只檢查了文中已提出的宣告與算式，覆蓋與可讀性交下方 `post-review` 與 `post-polish` 評估。

## post-review

機械檢查（修完後重跑）：`check:tw` 0 blocking / 0 review、`check-process-leak` 0、`check:references` 0 error / 0 warning、`check-no-emoji` 0、`check-diagram-geometry` 2 圖 0 錯誤、`check-diagram-text` 2 圖 0 錯誤、`check-series-order` 0 blocking、`check-lang-parity` 0、`check:links` 10/10 OK；`astro check` 與 `diagram-preview` 依使用者本機記憶體規則交由 CI。

🔴 無。

🟡 已修
- `check:references` 初版對 zh-TW 報 1 條 warning（參考資料多為英文論文標題，與中文標題關鍵詞重疊不足）：已在 `## 參考資料` 每條補上一句中文主題說明，重跑 0 warning。
- 內文首次提及 SWE-bench Verified 原未附連結：已在速查表補上 OpenAI 官方頁 inline 連結並列入參考資料（中英同步）。
- Miller Table 4 表格只寫「同篇文章多題」：併入 Table 3 的總題數／叢集數（如 DROP 9,622 題／588 篇文章），讀感更具體。

🟡 判斷後不改
- `check-post-quality` 對 zh-TW 提示 `tag statistics 沒有在標題或內文出現明顯對應詞`：誤判——本文中文通篇討論「統計」與標準誤，`statistics` 為站上既有 canonical tag，與系列其他 4 個既有 tag（`benchmark`、`llm-evaluation`、`evaluation`、`agent-evaluation`）一致，不另造同義 tag，也不硬塞英文單字進中文散文。
- 不加範本的「整體來說」節：與同系列 order 0、order 1 一致，以「三分鐘判斷流程＋三個今晚動作＋自我檢查＋下一篇銜接」收尾。

🟢 確認過
- 範圍卡逐項對照：擲 50 次硬幣直覺、題目抽樣誤差、標準誤速查表、Miller 1,000 題門檻、clustered SE（DROP 3.05 倍）、配對比較（Miller＋Epoch 一半寬＋Wang 近似）、小樣本 Wilson／貝氏（Bowyer vs Wang 門檻張力）、重跑／調溫度／訓練 seed 三種混淆雜訊（Madaan Table 1 與 IRT 翻轉）、排行榜取最佳 run（HAL／Epoch ECI／私測）、自我檢查 100 題 70% vs 75% 與判準、公式全部收進 `<details>`、連到站內四篇統計導讀，無缺項；未越界講 IRT 數學（留 order 19）或 harness 設定細節（留 order 6）。
- 圖表檢查：新增一張 7 節點決策流程圖（`diagram` flowchart），回答「拿到兩個分數後依哪四關選誤差估計」，雙語版本 `check-diagram-geometry` 與 `check-diagram-text` 均 0 錯誤。

## post-polish

力度 standard、範圍 in-place。保護片段（數字、引文、網址、公式、程式碼、立場強度）未改動。

掃描結果與處理：
- 長句（>60 字）：27 句 → **6 句**（占 86 段約 7%，進綠區）。把開場、Miller、Epoch、Wang、Madaan、排行榜與自我檢查多處超過 80–150 字的複句拆短，改出錯落節奏。
- `check:tw` 改稿後抓到 1 處誤觸（`比對標準誤` 含「對標」子字串）：改成 `比較標準誤`，重跑 0 blocking。
- 但書密度：6/85（7%）→ **3/86（3%）**，綠區。
- 引述區塊：3 處（Miller 1,000 題建議、Epoch 配對結論、Miller 不調溫度建議），皆為作者明確立場原話，在綠區。
- 模板化轉折（`register-scan` 與 `scan-ledger`）：**0 處**。
- 台灣中文高風險用詞（`scan-ledger`）：**0 處**。
- 一般英文術語：10 次 → **5 次**（全為系列主角詞 `benchmark`），其餘一般敘述已改回自然中文（如「考卷」「評測」）。
- 數字密度：拆開開頭「擲 50 次硬幣」段落，將公式數字收在 `<details>` 與對照表中；剩下命中集中在 `<details>` 公式區與必須對照的數據段，不刪真數字。
- 可執行動作：「拿到兩個分數時，三分鐘怎麼判斷」給出決策流程圖與三個今晚即可照做的步驟（找題數 N、心算粗估 SE、追問結構與取分方式）。

回讀：從開頭硬幣直覺讀到自我檢查，節奏流暢、直接對讀者說話，沒有稽核 memo 口吻或過程外洩；各章節標題可單獨讀懂。

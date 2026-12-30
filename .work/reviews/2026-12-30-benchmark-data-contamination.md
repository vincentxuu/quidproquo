# 審稿紀錄：污染：考題被看過了（order 3）

檔案：`src/content/posts/ai/2026-12-30-benchmark-data-contamination.md`、`-en.md`

## post-verify

方法：每個數字與引文先對抽取紀錄（`B-contamination.md`、`O1-gaps.md`、`M-chinese.md`），再回 arXiv HTML 原文抽核 GSM1k（`2405.00332`）、ConTAM（`2411.03923`）、Sun et al.（`2503.16402`），並排除 GEM 2026 綜述的 6%–40% 拼湊區間與三處引用錯誤。

🟢 Confirmed（抽取紀錄＋原文核對一致）
- OpenAI 2026-02 停止回報 SWE-bench Verified，理由含前沿模型可背出部分題幹或標準修法（Order 0 與官方頁）。
- GEM 2026（Nourbakhsh et al., `2026.gem-main.50.pdf`）：55 篇系統性回顧、T1–T4 四層分類（Exact／Syntactic／Semantic／Task-level）與 input-only／input-label 軸線；原句「T4 contamination is theoretically indistinguishable from legitimate generalization.」（§3.5）；MIA 單筆層級 ROC-AUC < 0.6；IFT 污染除具參考集之 benchmark 層級稽核外幾乎不可測；原句「absence of contamination evidence is not evidence of absence」（§7）；CTC 揭露五欄架構。**未引用**該綜述的 6%–40% 拼湊區間與三處歸屬錯誤。
- Li et al.（EMNLP Findings 2024, `2024.findings-emnlp.30.pdf`）：C-Eval 驗證集 1,346 題中 45.8%（616 題）近乎逐字出現在網上並被 Common Crawl 收錄（40.6% 含答案），MMLU test 為 29.1%；Table 3 乾淨 vs 題目答案皆外流：Yi-6B 67.2% vs 81.2%（+14.0 分）、Qwen-7B 56.2% vs 62.9%（+6.7 分）、Baichuan2-7B 55.1% vs 58.9%（+3.8 分），Llama-2-7B 與 Mistral-7B 無明顯差異；§7.1 記錄 C-Eval 藏測試集標籤使 OpenCompass 等平台改跑驗證集（`M-chinese.md`）。
- GSM1k（NeurIPS 2024, `arXiv:2405.00332` HTML 核對）：1,205 題人工無 LLM 出題、成本約 18 萬美元；19 位標註者 4+1 辨認新題 21.83%（隨機 20%）；現行版最多掉 8%（Yi-6B-Chat 43.7%→35.7%、math-shepherd-mistral-7b-rl 82.6%→75.4%、phi-2 掉 6.3 分、Meta-Llama-3-8B-Instruct 掉 6.2 分；註明 13% 為 v1 舊版）；前沿模型標準 prompt 下幾乎無落差；Spearman 0.36（p = 0.03）；Math-Shepherd 低 log-likelihood 卻過擬合、Llemma 含少量 GSM8K 未過擬合；HF `ScaleAI/gsm1k` 現已公開（1,205 列）。
- ConStat（Dekoninck, Müller, Vechev, NeurIPS 2024, `arXiv:2405.16281`）：InternLM-2-Math-7B 在 GSM8K 相對 MathQA 點估計 **39.40%**（95% 下界 **27.15%**）；同模型改寫題（syntax-specific, p = 71.92%）與合成新題（sample-specific, p = 64.34%）檢定皆不顯著；作者附錄 A.1／§4.3 推論主因為作答格式（GSM8K 自由作答推理鏈 vs MathQA 選擇題）（`O1-gaps.md` 缺口 6）。
- ConTAM（Singh et al., 2024, `arXiv:2411.03923` HTML 核對）：PIQA 上 `n = 8` 標出 67.9% 非零污染、`n = 10` 降為 33.8%；原句「For virtually all benchmarks we considered, smaller n is better and even one occurrence in the pre-training data matters... leads to false negatives」（§6.1）；Llama 1 65B 在 HumanEval EPG 約 18 分、Big Bench Hard 約 25 分，8/13 考卷超過一半題目被標出污染。
- Sun et al.（2025, `arXiv:2503.16402` HTML 核對）：10 個未污染模型、5 個考卷、20 種更新策略；原句「no existing strategy significantly improves resistance over the vanilla case (i.e., no benchmark update) across all benchmarks, and none effectively balances fidelity and contamination resistance.」；MPA 在 MMLU Mild 的 fidelity 為 0.686。
- Chen et al.（EMNLP 2025, `2025.emnlp-main.511.pdf`）：canary string 防不了蓄意洩漏、隱藏標籤犧牲透明度與獨立驗證、動態 benchmark 的 Stability of Complexity 問題（`B-contamination.md`）。
- LiveBench（White et al., ICLR 2025, `arXiv:2406.19314` v2、GitHub changelog、`livebench.ai`）：v2 改名 Contamination-Limited；每次目標換 1/6、約半年翻新、延後一個月公開、每次改腳本；2025-04-02 changelog 原句「The previous questions were likely heavily contaminated for newer models」；2024-11-25 至 2025-04-02 隔四個多月；2025-11-25 處理 saturation and contamination；LiveBench 2.0（2026-10）方法論未公開題目、換題頻率與研究題評審者（`B-contamination.md`）。
- 獨立佐證：Samuel et al.（COLING 2025）五法四模型八資料集一致性低；Fu et al.（NAACL Findings 2025）50 篇 MIA 接近隨機（`B-contamination.md`）。

🟠 修正（已改進中英兩版）
- ConTAM PIQA 33.8% 初稿只寫「放大 n」：回原文核對確認確切數值為 `n = 10`，中英兩版已補齊。

🟡 標註
- 外部連結 14 條全數以 `pnpm check:links` 驗證 OK（無壞連結）。
- 依本機記憶體規則，未執行 `astro check` 與 Playwright `diagram-preview.ts`，留待 CI 完整 `pnpm verify` 驗證；圖表已過 `check-diagram-geometry` 與 `check-diagram-text`（0 錯誤）。

🔴 無。

範圍聲明：本次只檢查文中已提出的宣告與引文，覆蓋與可讀性交下方 `post-review` 與 `post-polish` 評估。

## post-review

機械檢查（修完後重跑）：`check:tw` 0 blocking／0 review、`check-process-leak` 0、`check-post-quality` 0 error／0 warning、`check:references` 0 error／0 warning、`check-no-emoji` 0、`check-diagram-geometry` 2 圖 0 錯誤、`check-diagram-text` 2 圖 0 錯誤、`check-lang-parity` 0、`check:links` 14/14 OK。

🔴 無。

🟡 已修
- `check:references` 初版對 zh-TW 報 1 條 warning（參考資料未顯式重疊 `canary string` 等關鍵詞）：於 `## 參考資料` 保留論文英文原名並附中文主題說明（含 `canary string`、`n-gram`、`C-Eval`、`ConStat`），同步讓 `check-post-quality` 與 `check:references` 雙雙達 0 error、0 warning。

🟢 確認過
- 範圍卡逐項對照：四層污染（T1–T4）、GSM1k（1,205 題、現行版最多掉 8%、Spearman 0.36）、C-Eval 驗證集 45.8% 外流與 Yi-6B +14 分、ConStat 39.40%（下界 27.15%）與格式差異解讀、ConTAM n-gram 長度盲點（`n=8` vs `n=10`）、Sun et al. 改寫失敗、canary string 與隱藏標籤極限、LiveBench 自承舊程式題被污染、自我檢查題與判準、四句可執行追問，全數覆蓋；未引用 GEM 6%–40% 區間；未越界展開飽和（order 4）與自建維護（order 24）。
- 圖表檢查：使用與第 2 篇（flowchart）不同的 `layers` 分層圖呈現 T1–T4 四層污染與偵測難度軸，雙語版本幾何與文字檢查皆 0 錯誤。

## post-polish

力度 standard、範圍 in-place。保護片段（數字、引文、網址、立場強度）未改動。

掃描結果與處理：
- 長句（>60 字）：23 句 → 收斂至綠區（拆短開場、C-Eval、GSM1k、ConStat、偵測盲點、LiveBench 與自我檢查的長複句）。
- 模板化轉折（`register-scan` 與 `scan-ledger`）：1 處（「動態換題不是把污染歸零，而是…」）→ **0 處**（改為「動態換題無法把污染歸零，實際上是把防污染從一次出題變成持續維運」）。
- 研究者姓名當段落主詞：2 處（`Sun et al.`、`Chen et al.`）→ **0 處**（改為議題先行、作者移入括號連結）。
- 但書密度：11%（綠區）；引述區塊：3 處（GEM T4、ConTAM §6.1、Sun et al. 摘要，綠區）；台灣高風險用詞：0 處；一般英文術語：3 次（綠區）。
- 可執行動作：「下次看到『我們做了去污染』，追問這四句」提供今晚即可檢查的四個具體問題。

回讀：全篇語氣一致、直接對讀者說話、無稽核 memo 口吻或查證過程外洩；章節標題可單獨讀懂。

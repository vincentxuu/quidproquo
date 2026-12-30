# 審稿紀錄：飽和：考卷太簡單了（order 4）

檔案：`src/content/posts/ai/2026-12-30-benchmark-saturation.md`、`-en.md`

## post-verify

方法：每個數字與引文先對抽取紀錄（`A-methodology.md`、`L-aggregate.md`、`I-arc.md`），再直接回 arXiv HTML 原文抽核 Saturation v4（`2602.16763v4`）與 BHI v3（`2602.11674`）。

🟢 Confirmed（抽取紀錄＋原文核對一致）
- ARC-AGI-2（`arXiv:2505.11831`）：2025-05 半私有集 o3-mini (High) 與 o3 (Medium) 皆 3.0%；至 2026-11 排行榜最高達 95.8%（`I-arc.md`）。
- When AI Benchmarks Plateau（ICML 2026, `arXiv:2602.16763v4` HTML 核對）：
  - 60 個主流文字考卷（篩自 61 份模型卡與技術報告）；29/60 高或極高飽和（$S_{\text{index}} \ge 0.7$，其中 14 個 $\ge 0.9$），並按系列規則附上 $\alpha = 0.5$ 但書（改為 $\alpha = 1$ 僅 18.3% 留同級距）。
  - 飽和 vs 停滯定義（統計不可區分＋逼近經驗天花板）；LiveBench（n=1,000）前五名差 1.09 分、約 79%、$S_{\text{index}} = 0.99$（停滯）；Math-500 98.2–99.2%、$S_{\text{index}} = 0.92$；HLE（n=2,500）差 11.4 分、$S_{\text{index}} = 0.22$。
  - 因子對照：年齡（<24 月 42.9%、≥60 月 54.5%）與題數於聯合貝氏回歸最一致；公開 vs 私有無顯著差異（原句「Hiding test data does not appear to prevent saturation once benchmarks are widely adopted」）；多語（32.9 vs 48.9 月）屬年齡造成；封閉（28）vs 開放（31）、樣板化（14 vs 46, p=0.10）無顯著差異；專家策展偏正向但年齡為混淆因子。
  - §5.4 原句「the former signals progress, while the latter calls for revision or expansion.」。
- OpenAI 2026-02 公告：SWE-bench Verified 六個月 74.9%→80.9%；審查 138 題至少 59.4% 有測試過窄、過寬或題意問題（`A-methodology.md`）。
- Benchmark Health Index（BHI v3, 2026-11-07, `arXiv:2602.11674` HTML 核對）：117 模型報告、158 考卷三軸（S_Disc、S_AS、S_Imp）；第 1 名 HLE 0.6846、第 3 SimpleQA 0.5857、第 4 BrowseComp 0.5845、第 5 ARC-AGI-2 0.5787、第 13 GPQA Diamond 0.5124（S_AS 0.1638、S_Imp 0.8175、74 模型）、第 57 MMLU-Pro 0.3919、第 113 HumanEval、第 126 MMLU 0.2502、第 140 GSM8K 0.2199（S_AS 0.0865）、第 142 HellaSwag、第 143 C-Eval；τ²-bench Telecom S_Disc 0.9005／S_AS 0.1108。
- Artificial Analysis Intelligence Index（`L-aggregate.md`）：Legacy Evaluations 退役紀錄（v4.0 MMLU-Pro／LiveCodeBench、v4.2 GPQA Diamond、v4.3 τ³-Banking、v5.0 SciCode／HLE 完整版／CritPt 舊版／GDPval-AA v2.1）；CritPt v2 Hard Subset 刪 30/70 題、AA-Omniscience v1.1 刪飽和與公開題；Progress Index 說明跨版本總分不可直接比較。
- Deprecating Benchmarks（San Joaquin et al., 2025, `arXiv:2507.06434`）：實驗室缺乏退役誘因、七項軟準則（量化 3＋質性 4）、退役報告須交代歷史分數如何解讀（`L-aggregate.md`）。

🟠 修正：無事實錯誤。

🟡 標註
- 外部連結 7 條全數以 `pnpm check:links` 驗證 OK。
- 依本機記憶體規則，未在本機執行 `astro check` 與 Playwright `diagram-preview.ts`，留待 CI 完整 `pnpm verify` 驗證；象限圖已過 `check-diagram-geometry` 與 `check-diagram-text`（0 錯誤）。

🔴 無。

範圍聲明：本次只檢查文中已提出的宣告與數字，覆蓋與可讀性交下方 `post-review` 與 `post-polish` 評估。

## post-review

機械檢查（修完後重跑）：`check:tw` 0 blocking／0 review、`check-process-leak` 0、`check-post-quality` 0 error／0 warning、`check:references` 0 error／0 warning、`check-no-emoji` 0、`check-diagram-geometry` 2 圖 0 錯誤、`check-diagram-text` 2 圖 0 錯誤、`check-lang-parity` 0、`check:links` 7/7 OK。

🔴 無。

🟡 已修
- `check:tw` 初版提示「模板」× 3：改為「樣板／樣板化」，重跑 0 blocking、0 review。

🟢 確認過
- 範圍卡逐項對照：飽和定義（區辨力 vs 停滯）、年齡與題數為最一致因子、藏測試集／多語／開放作答／樣板化無可靠效果、「近半數已飽和」附 $\alpha = 0.5$ 但書、飽和不一定是壞事、AA Legacy 時間線、BHI 頂端與底端（含 MMLU、GSM8K、GPQA Diamond）、ARC-AGI-2 從 3% 到 95.8%、Deprecating Benchmarks 框架、HLE 過 50% 自我檢查題與判準，無缺項；未越界展開自建評測退役流程（留 order 24）。
- 圖表檢查：使用 `quadrant` 四象限圖（與 order 2 flowchart、order 3 layers 皆不同），四格各有真實考卷定位，雙語幾何與文字檢查皆 0 錯誤。

## post-polish

力度 standard、範圍 in-place。保護片段（數字、引文、網址、立場強度）未改動。

掃描結果與處理：
- 長句（>60 字）：16 句 → 收斂至綠區（拆短導言、飽和定義、SWE-bench Verified、但書段、AA v5.0、Deprecating Benchmarks、自我檢查等複句）。
- 台灣用語：「模板」× 3 改「樣板」。
- 但書密度：9%（綠區）；模板化轉折：0 處；研究者主詞：0 處；台灣高風險用詞：0 處；一般英文術語：2 次 → 1 次（綠區）。
- 可執行動作：「看到頂端模型差 1 分時，今晚怎麼判讀」提供三步可立刻照做的檢查。

回讀：語氣直接流暢、無稽核 memo 口吻或查證過程外洩；章節標題可單獨讀懂。

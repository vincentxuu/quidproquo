# 審稿紀錄：2026-12-30-benchmark-construct-validity（認識 benchmark order 5）

- 對象：`src/content/posts/ai/2026-12-30-benchmark-construct-validity.md`、`src/content/posts/ai/2026-12-30-benchmark-construct-validity-en.md`
- 規劃依據：`.work/series-plans/understanding-benchmarks.md`（order 5 範圍卡）
- 研究依據：`.work/research/understanding-benchmarks/extracts/A-methodology.md`（BetterBench、Bean et al.）、`N-building.md`（HELM）、`P-saturation.md`（Stanford AIMS 教科書、AACL 2026 教程）、`I-arc.md`（Wang et al.）、`Q-harmbench.md`（Stewart, Botter et al.）
- 審稿日期：2026-12-30

## post-verify

所有研究數字、分母口徑與限制均回對精讀抽取紀錄：

| 項目 | 查證結果 | 來源依據 |
|---|---|---|
| 445 篇 LLM benchmark 系統性回顧（從 46,114 篇頂會論文篩出、29 位專家）；78.2% 有定義，其中 47.8% 有爭議（佔全體 37.4%，未定義 21.7%） | ✅ verified | Bean et al.（NeurIPS 2025 D&B，arXiv:2511.04703 §4、Fig. 3） |
| 完整真實任務 < 10%、人造任務 40.7%（獨用 28.5%）、便利抽樣獨用 12.3%＋部分 27.0%、僅 7.0% 只用隨機抽樣、僅 16.0% 做統計檢定、21.1% 要求結構化輸出（8.6% 獨用）、40.7% 獨用 exact match、AIME 數字便於手算例 | ✅ verified | Bean et al.（2025 §4、§5.2–5.3、§5.6） |
| HELM OPT (175B) 在 HellaSwag：0-shot 分選項 79.1% → 5-shot 選擇題 30.2%（降 48.9 個百分點） | ✅ verified | Liang et al.（HELM, TMLR 2023，arXiv:2211.09110 §1.2 第 23 條） |
| 拆離感知與推理：Mini-ARC GPT-4o 8.05% → 20.13%、Bongard-LOGO 62.00% → 73.00%、ACRE LLaVA-1.5 22.00% → 34.50%；單階段約 80%+ 失敗源自感知（已註明用的是簡化版 Mini-ARC 等，非 ARC-AGI-1/2） | ✅ verified | Wang et al.（2025，arXiv:2512.21329 Table 2、Table 5） |
| HarmBench 心理計量稽核：HELM Safety v1.17.0、81 模型 × 398 題；另三組拒答集飽和於 0.92–0.94；1D 2PL 0.470 / 3PL 0.322 → 3D 0.258（五折全勝）；扣掉版權題 2D 0.278 vs 1D 0.293；單分 DIF 13（MH）／17（logistic）→ 3D 降為 1／2 題；版權題反映記憶 | ✅ verified | Stewart, Botter et al.（COLM 2026 Workshop，arXiv:2610.12409 §1、§3–4、Table 1） |
| BetterBench 46 條準則評 24 個考卷：MMLU 5.5（最低）、GPQA 11.0；實作平均 6.2（FM 5.5）；14/24 無統計顯著性或不確定性、17/24 無易重跑腳本；明言不評構念效度 | ✅ verified | Reuel et al.（NeurIPS 2024 D&B，arXiv:2411.12990 §6–7、§9、Table 1） |
| 五類效度證據、高信度不等於高效度、CIV 不會隨加題平均掉；抽樣誤差 vs 規格問題、多卷平均共同成分警告 | ✅ verified | Stanford AIMS 教科書（Ch. 1）、AACL-IJCNLP 2026 教程（§1、§4.1） |

## post-review

- **範圍卡對照**：涵蓋構念效度四層鏈與圖解、AIMS 五類效度證據、445 篇回顧數字、HELM 格式實驗、Wang et al. 感知混淆、AIME 便利抽樣、HarmBench 心理計量稽核與 DIF、BetterBench（MMLU 5.5 vs GPQA 11.0 與不評效度之限制）、AACL 2026「加題縮不小量錯東西」與「多卷平均共同成分」兩條骨架，以及範圍卡指定的 JSON 自我檢查題。
- **圖表檢查**：四階段流程＋雙警告來源 SVG（中英各 1 張），`check:diagram-geometry` 與 `check:diagram-text` 皆 0 錯誤。
- **驗證器結果**：
  - `check:tw`：0 blocking、0 to review。
  - `check-process-leak`、`check-post-quality`、`check-post-references`、`check-no-emoji`、`check-lang-parity`、`check-series-order`、`check-series-plan`、`check:links`（7 個外連全綠）：全部通過。
  - 未本機驗證，以 CI 為準：`astro check` 與 Playwright 圖表截圖（依 18 GB 記憶體規則交給 CI）。

## post-polish

- 初稿跑 `register-scan.sh` 與 `scan-ledger.sh`：模板化轉折 0 處、高風險用詞 0 處、研究者姓名當主詞 0 處，但超過 60 字的長句共 23 句。
- 拆分 16 處長句與複句，長句由 23 句降至 10 句、但書密度降至 8%（4/47 段），保留全部數據、分母與技術名詞原貌；複檢確認模板化轉折 0 處、高風險用詞 0 處。

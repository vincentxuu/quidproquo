# papers-b：路由基準、綜述與反證

讀取日期：2026-12-11。抓取方式：`curl -L -A 'Mozilla/5.0' https://arxiv.org/html/<id>` 存 scratchpad → 自寫 HTML→text 轉檔（保留 MathML alttext）→ 分段讀。Groundlane 本 session 未授權（不可用）；jina `search_arxiv` 回 quota 用盡（Insufficient balance）；搜尋改用 Keenable keyless（`query=` 參數）與 arXiv export API 取摘要。

---

## 1. RouterBench: A Benchmark for Multi-LLM Routing System

- URL：https://arxiv.org/abs/2403.12031 （HTML v2）
- 類型：paper（Martian + UC Berkeley + UCSD；ICML 格式）
- 日期：v2 2024-03-28
- 讀取程度：✅ read
- 讀取紀錄：轉檔後全文 62,416 字元，依序讀 0–24,000、24,000–48,000、48,000–62,416（含附錄 A–E 與 Table 1）。

### 抽取
- **規模**：「In total, there are 405,467 samples in RouterBench, covering 11 models, 8 datasets, and 64 tasks.」（§4.3）。推論共用了 14 個 LLM，其中 3 個（sonar-small-online、sonar-medium-online、You.com API）只用在 RAG 資料集；摘要寫「over 405k inference outcomes」。
- **資料集**：Hellaswag、Winogrande、ARC-Challenge、MMLU、MT-Bench、GSM8K、MBPP，加上 Martian 某客戶（LLM 輔助搜尋公司）的 800 筆真實查詢建成的 RAG 資料集（§4.2）。
- **模型**：開源 Llama-70B-chat、Mixtral-8x7B-chat、Yi-34B-chat、Code Llama-34B、Mistral-7B-chat、WizardLM-13B；專有 GPT-4、GPT-3.5-turbo、Claude-instant-v1、Claude-v1、Claude-v2 + 3 個線上搜尋模型（§4.3）。開源模型成本以 Together AI 報價估（附錄 A.1）。
- **評估框架**：cost–quality 平面；線性內插（以機率 t 在兩個 router 間隨機選）與外插；**非遞減凸包（non-decreasing convex hull, NDCH）**；**Zero router**＝只在各單一 LLM 的 NDCH 上做機率混合，「a router is deemed significant only if it demonstrates superior performance compared to R_zero」（§3.2）。**AIQ（Average Improvement in Quality）**＝NDCH 在 [c_min, c_max] 上的曲線下面積除以區間寬（§3.3）。
- **Oracle**：「always routes to the best-performing LLM (if there are multiple of them, then route to the cheapest one)」（§4.4）。Table 1：Oracle 在 MMLU 0.957（成本 0.297）vs GPT-4 0.828（成本 4.086）；GSM8K Oracle 0.748 vs GPT-4 0.654（Claude V2 0.664 最高單一）。「GPT-4 is seldom chosen」；WizardLM-13B、Mistral-7B 約 50% 正確率但因便宜常被 Oracle 選中。
- **預測式路由（KNN、MLP）主結果**（§5.3，70/30 切分、MT-Bench 排除）：「both KNN routers and MLP routers achieve the level of performance to the best individual LLMs with lower or similar costs … However, none of the routing algorithms significantly outperform the baseline Zero router (The routers exhibit higher AIQ than the Zero router for MMLU and Winogrande, achieved comparable AIQ for Hellaswag and GSM8K, and underperform on ARC-Challenge and MBPP)」。最佳設定：KNN k=40 + all-MiniLM-L12-v2；MLP 兩層 100 + all-MiniLM-L12-v2（附錄 B）。
- **級聯（cascading）**：判斷器以錯誤率 ε 模擬；ε ≤ 0.1 時「surpass both individual LLMs and the Zero router by a significant margin」；「as the judge's error rates increase, the performance of the cascading router may deteriorate rapidly, particularly when the error rate exceeds 0.2」（§5.3）。注意：判斷器是「perfect knowledge of the final score」加人工雜訊的**模擬上限**，不是實際判斷器。
- **RAG 資料集**：所有 router（含 ε=0.2 級聯）都顯著優於 Zero router；router 會辨認「2024」這類時效特徵，送去線上模型（§5.4）。
- **成本差距**：「the monetary costs of LLM services can routinely vary by factors of 2 - 5× for comparable levels of performance」（§1 貢獻 3）。
- 附錄 E 有跨領域（out-domain）實驗（在其他任務訓練、在 MT-Bench/MBPP/GSM8K 測），但只給圖、正文無數字結論。

### 作者自列限制
只看效能與金錢成本（無延遲、吞吐）；模型與任務有限；只評預測式與級聯；RAG 只限內建檢索的模型，未做 retriever+LLM 兩段式路由；缺長尾任務（如低資源語言翻譯）（§6）。

### 與摘要或素材不一致之處
- 素材「405k」✅；但「11 models」與實際推論 14 個模型並存（3 個只在 RAG），引用時要說「11 個模型（另含 3 個 RAG 專用線上模型）」。
- 「8 datasets」在 §4.2 是 7 個公開資料集 + RAG；§6 又寫「seven datasets」——原文自身不一致。2603.04445 綜述寫「eleven diverse LLMs across seven tasks」，與 RouterBench 的「8 datasets, 64 tasks」用詞不同。
- 「是否有 router 贏過最佳單一模型」：預測式 router 只**追平**最佳單一 LLM（成本更低或相近），且**沒有顯著勝過 Zero router**；只有理想化（低錯誤率）級聯與 RAG 情境明顯勝出。

---

## 2. LLMRouterBench: A Massive Benchmark and Unified Framework for LLM Routing

- URL：https://arxiv.org/abs/2601.07206 （HTML v1）；code https://github.com/ynulihao/LLMRouterBench
- 類型：paper（上海 AI Lab + 西北工業大學）
- 日期：v1 2026-01-12
- 讀取程度：✅ read
- 讀取紀錄：全文 97,209 字元。0–48,000 逐段讀（正文 §1–§5、Limitations、參考文獻前段）；48,000–56,865 為參考文獻（略讀標題確認無正文）；56,865–97,209 附錄 A、B 全文 + Table 3–14（以 python 抽取表列後讀，含 Table 11–13 test-split 結果列）。Figure 4、7、8 的數字只存在圖中，正文有引述者才採用。

### 抽取
- **規模**：「over 400K instances from 21 datasets and 33 models … integrates 10 representative routing baselines」（摘要）。精確值：23,945 prompts、391,645 instances、約 1.8B tokens、A800 1,000 GPU 小時 + API $2,771.84（約 $500 是 LLM judge）（§3.5、Table 2）。注意 391,645 < 400K，摘要的「over 400K」與 Table 2 不一致。
- **兩個池**：效能導向＝20 個約 7B 開源模型、15 資料集；效能–成本＝13 個旗艦模型（8 家供應商，GPT-5-medium、Gemini-2.5-pro/flash、Claude-sonnet-4、Qwen3-235B、DeepSeek-R1/V3/V3.1、GLM-4.6、Kimi-K2、Intern-S1 等）、10 資料集（含 SWE-Bench、HLE、SimpleQA、ArenaHard、τ²-Bench）（§3.1–3.2、Table 7–9）。
- **評估法**：Random Router、Best Single（事後挑整體平均最高的單一模型）、Oracle（事後每題選答對者中最便宜的）。指標 Gain@R、Gain@B、Gap@O；成本設定用 PerfGain（最高準確率設定 vs Best Single）、CostSave（準確率 ≥ Best Single 的最省成本設定）、ParetoDist（§3.4）。實驗 70/30 切分、5 個種子（附錄 B.2）。
- **核心結論原文**：
  - 「several recent approaches, including commercial routers, fail to reliably outperform a simple baseline」（摘要）。
  - 「top routing methods achieve up to a 4% average accuracy gain over the Best Single model and up to a 31.7% cost reduction while matching Best Single performance. However, these gains are not universal: several routers fail to outperform the Best Single, and some (especially binary routers, such as HybridLLM and FrugalGPT) struggle to trade cost for savings while preserving Best Single accuracy. Notably, the commercial router OpenRouter yields the smallest (indeed, negative) performance improvement (-24.7%) relative to the Best Single model」（§4.2.2）。Best Single＝GPT-5（Figure 7 標題「relative to the GPT-5」）。
  - Table 12（test split 平均）：GPT-5 平均 65.96、Avengers-Pro（α=1.00）68.58、RouteLLM 67.67、GraphRouter(PF) 67.79、FrugalGPT 59.71、HybridLLM 57.56、Random 53.45、OpenRouter 49.67、Dataset Oracle 69.16、Oracle 85.66。
  - **Avengers-Pro**（分群、無神經網路訓練）「nearly dominates the frontier」、ParetoDist 近 0（§4.2.2）。
  - 效能導向設定：EmbedLLM、GraphRouter、MODEL-SAT、Avengers 結果相近（Table 11 平均 71.24／70.29／71.88／71.94），接近 Dataset Oracle（73.10；每資料集固定選一個模型）；Oracle 91.64。作者推論「a large fraction of routing gains may be attributable to capturing coarse-grained domain structure」（§4.2.1）。
  - **Model-recall failure**：只有 ≤3 個模型答對的題目（410 題、測試集 11.9%）上，Avengers 24.6%、EmbedLLM 23.2%（§4.2.1）。
  - **Embedding 影響小**：gte-Qwen2-7B 換成 all-MiniLM-L6-v2（22.7M）或 nli-bert-base，差距 ≤ 約 2 點（Table 10）。
  - **模型越多報酬遞減**，精選 top-k 子集勝過較大的隨機池（Oracle 分析，Fig. 6）。
  - 延遲：Qwen3-Thinking 與 GLM-4.6 準確率、成本相近，τ²-Bench 延遲 262.1s vs 32.4s（Fig. 9，OpenRouter 2026-01-05 資料估計）。
- **實驗條件細節**：二元 router（RouteLLM、HybridLLM、FrugalGPT）一律在 Qwen3-235B（弱）與 GPT-5（強）間路由；RouteLLM 用 MF、門檻 0.5；FrugalGPT 級聯深度上限 2（附錄 B.3）。OpenRouter 用 `openrouter/auto`，模型池由平台決定、與本研究不同且不可設定（2025-12-01 的池含 GPT-5、Gemini-2.5-pro 等，Table 14），且 OpenRouter 不支援 τ²-Bench 工具呼叫（該格無分數）。

### 作者自列限制
沒涵蓋所有 router（只選有開源實作者）；缺垂直領域、超長上下文、多模態；延遲分析是以 OpenRouter 吞吐估計，僅供參考（Limitations）。

### 與摘要或素材不一致之處
- 素材「約 32% 成本」→ 原文是 **31.7%**，且是「matching Best Single performance」時的最大降幅（CostSave，最佳方法），不是所有 router。
- 素材「準確率不降」✅（CostSave 定義即 AvgAcc ≥ Best Single）；但素材「混合／成本優先情境」措辭原文沒有，原文是「performance-cost setting」13 個旗艦模型池。
- 素材「HybridLLM、FrugalGPT、OpenRouter 等沒有勝過最佳單一模型」：原文說 HybridLLM、FrugalGPT「struggle to trade cost for savings while preserving Best Single accuracy」、OpenRouter −24.7%。Table 12 確認三者平均都低於 GPT-5；但條件是二元 router 被限定在 Qwen3-235B↔GPT-5，OpenRouter 用的是它自己的池。
- 摘要「over 400K instances」vs Table 2「391,645 instances」。
- 素材「10 個 baseline」✅（9 個學術方法 + OpenRouter；Avengers 與 Avengers-Pro 分算）。

---

## 3. RouterEval: A Comprehensive Benchmark for Routing LLMs to Explore Model-level Scaling Up in LLMs

- URL：https://arxiv.org/abs/2503.10657 （HTML v2）
- 類型：paper（中山大學）
- 日期：v2 2025-05-20（v1 2025-03）
- 讀取程度：🟡 partial
- 讀取紀錄：全文 133,125 字元。讀了 0–38,700（摘要、§1–§7、Limitations、Table 1–3 完整）；38,700 之後為參考文獻與附錄 A–G（候選組細節、baseline 重現、hard level 結果、更多圖）未讀。

### 抽取
- **規模**：「over 200,000,000 performance records for 12 popular LLM evaluations … based on over 8,500 various LLMs」（摘要）。12 個 benchmark：ARC、HellaSwag、MMLU、TruthfulQA、Winogrande、GSM8k、IFEval、BBH、GPQA、MUSR、MATH Lvl 5、MMLU-PRO（§4）。只看效能，不看成本（§2、§6(5)）。
- **Model-level scaling up**：用 r_o(p)（機率 p 走 oracle、1−p 隨機）模擬不同能力的 router；「As the number of candidates increases, most routers r_o(p) can rapidly enhance performance, especially when p ≥ 0.5」（§3 Finding 1）。「even with only 3∼10 candidates, the performance can obtain strong performance, and even surpass that of the strong reference model」（§3 Finding 3）。
- **路由打敗最佳單一模型的條件**：只有 oracle 與 r_o(0.5) 這類**模擬的強 router**能穩定 V_B > 1。既有 router（LinearR、MLPR、C-RoBERTa、MLC、PRknn）：「the selected LLMs still lag significantly behind the best single models in most settings and the strong reference model … i.e., V_R ≤ 1 and V_B ≤ 1. Moreover, no single router consistently outperforms other router across different benchmarks」（§5.3）。例：MMLU m=3 LinearR V_B=1.04、GPQA m=3 1.14（少數 >1），HellaSwag 多為 1.00。
- **all-weak 組**：MMLU m=10，個別模型都 ≤0.3，oracle 可達 0.95（§4.2）——這是事後 oracle，不是可學到的 router。
- **分類偏差**：部分 router 熵 E_p→0，退化為總是選訓練集最佳模型（§6(3)、Table 3）。

### 作者自列限制
大量候選模型會有部署挑戰（但 3–10 個時成本效益最高）；資料量仍不足以訓練出優秀 router，多數效能紀錄不開源（Limitations）。

### 與摘要或素材不一致之處
- 摘要「This improvement can even surpass the performance of the best single model」——條件是「a capable router」，而論文實測的既有 router 多數 V_B ≤ 1。只引摘要會把「oracle 模擬上限」誤當成「現有 router 能做到」。

---

## 4. Doing More with Less: A Survey on Routing Strategies for Resource Optimisation in LLM-Based Systems

- URL：https://arxiv.org/abs/2502.00409 （HTML v3）
- 類型：paper（survey；Wikit、Laboratoire Hubert Curien、INSA Rouen；Varangot-Reille 等）
- 日期：v3 2025-07-21（v1 2025-02）
- 讀取程度：🟡 partial
- 讀取紀錄：全文 106,976 字元。讀目錄、摘要、§4.1（相似度路由，含 4.1.1–4.1.3）、§4.2.1–4.2.2、§4.3 的 complexity 段落（第 192–232 行附近）與參考文獻 [53][68][75][109][114] 條目、附錄表 [75] 列；其餘章節未讀。

### 抽取（並回查原研究）
- **「MF 30% 強模型呼叫達 80% 品質增益」**：綜述原文「Matrix factorisation … with implementations achieving 80% quality gains while requiring only 30% of calls to GPT-4-1106-preview [75]. In contrast, the random assignment required 78% of calls to this model.」（§4.2.1）。[75]＝RouteLLM（Ong et al., arXiv:2406.18665）。
  - **回查 RouteLLM Table 1（MT Bench）**：MF 以 Arena + GPT-4 judge 擴增資料訓練時 CPT(80%)=31.31%、Random CPT(80%)=79.93%；強模型 gpt-4-1106-preview、弱模型 Mixtral-8x7B。「80% 品質增益」精確意義是 PGR 80%（補回強弱模型間 80% 的差距），不是「80% 的品質」。綜述的「78%」與原表 79.93% 不符；「30%」是 31.31% 的四捨五入。且僅 MT Bench、judge 擴增資料成立；只用 Arena 資料在 MMLU 時所有 router 約等於 random（RouteLLM Table 2：MF CPT(80%)=76.86% vs random 79.93%），原文歸因於「most MMLU questions being out-of-distribution」。
- **「60.1% 對 61.0%、81% 送 GPT-4o、成本只降 1.1 倍」**：綜述原文「[68] … near-optimal performance of 60.1%, compared to 61.0% for the best-performing standalone model (GPT-4o), while reducing costs by a factor of 1.1. This modest reduction reflects the predominant routing of queries to GPT-4o (81%)」（§4.1.1）。[68]＝Malekpour, Shaheen, Khomh, Mhedhbi，"Towards Optimizing SQL Generation via LLM Routing"，NeurIPS 2024 TRL Workshop（arXiv:2411.04319）。
  - **回查原論文 Table 1（BIRD dev，1,534 題，text-to-SQL）**：GPT-4o EX 61.02%；score-based router R^{0.7}_{25} EX 60.14%，成本降 1.1x。該列分佈為 gpt-4o 197（13%）、gpt-4o-mini 88（6%）、Llama 5（0%）、**None 1,243（81%）**；原文說「all models, route to the strongest model (gpt-4o) in case N is predicted」。所以 81% 是「router 判定 None、退回 GPT-4o」的比例，**實際送 GPT-4o 約 94%（13%+81%）**。綜述寫「81% 送 GPT-4o」低估了。
  - 綜述 §4.3 另寫「1.4 times … (55.2% vs 61.0%) compared to GPT-4o-mini」——原表 61.02% 是 GPT-4o，GPT-4o-mini 為 49.22%；綜述把比較對象寫錯。
- 其他可引：RouteLLM 在 Eagle 論文的某個實驗中只比 random 好一點（56% vs 51%）（§4.1.3，引 [111]）；MF「Some studies have found that it achieves only minimal improvement over random routing [109]」（§4.2.1）；OrchestraLLM 減少 50%–80% 大模型呼叫（§4.1.1，[53]）。

### 作者自列限制
未讀到正式限制段（§5.2 挑戰章節未讀）。

### 與摘要或素材不一致之處
見上：78% vs 79.93%；81% 的語意（None→fallback）；55.2% 對照錯置為 GPT-4o-mini。

---

## 5. Dynamic Model Routing and Cascading for Efficient LLM Inference: A Survey

- URL：https://arxiv.org/abs/2603.04445 （HTML v3）
- 類型：paper（survey；TMLR，OpenReview https://openreview.net/forum?id=ypRg1TvQaM ）
- 作者：Yasmin Moslem、John D. Kelleher（ADAPT Centre, Trinity College Dublin）
- 日期：v1 2026-02-23（abs 頁「Submitted on 23 Feb 2026」）；v3 2026-08-30
- 讀取程度：🟡 partial
- 讀取紀錄：全文 140,327 字元。讀摘要、§1（1.1–1.4 與 Table 1 表頭）、§9.1、§9.3（含 Table 2–4）、§9.4 全文；§2–§8、§10–§12 未讀。

### 抽取
- **分類法（六大範式）**：Difficulty-aware、Human preference-aligned、Clustering-based、Reinforcement learning（policy optimization 如 PPO/GRPO 與 bandit）、Uncertainty-based、Cascading；另談 Multimodal routing（§1.3）。
- **三維概念框架**：When（pre-generation / post-generation / multi-stage / online）、What signals（query、model metadata、response、feedback）、How computed（heuristic、supervised、bandit、RL policy）（§1.4、Table 1）。
- **評估不一致**：「every method outperforms at least one baseline under its own evaluation protocol, but no metric, model-pool size, or cost basis is shared across rows … drawing from the same dataset does not imply a shared evaluation protocol」（§9.3）。Table 3 給 RouteLLM 精確數字：MF（Arena+Judge）CPT(50%)=13.40% vs random 49.03%，APGR 提升 60.4%。
- **四種失敗模式**（§9.4）：
  - Distribution shift：「Few surveyed methods are explicitly evaluated under this condition」，只有 BEST-Route 有 OOD 評估、IRT-Router 處理 unseen query；「This absence of distribution-shift testing is a real gap」。
  - Router staleness（模型池變動要重訓）：GraphRouter、ICL-Router、UniRoute、CRE-Router 設計成不重訓即可接新模型。
  - Cost of router errors 不對稱；DSC benchmark 發現 category-driven router 會把 jailbreak 送到較弱、較不安全的模型。
  - Routing collapse（Lai & Ye 2026）：預算放寬時系統性過度選最貴模型。
- §9.1：Shafran et al. 2025（confounder gadgets）、Tang et al. 2026（黑箱 surrogate 對抗後綴）、Yang et al. 2026（池中惡意模型）。

### 作者自列限制
未讀到（§11 未讀）。

### 與摘要或素材不一致之處
- 存在、作者、日期✅。
- 摘要「Well-designed routing systems can outperform even the most powerful individual models」——同篇 §9.3 自己說各方法的比較基準不一致；引用時兩句要一起看。
- 該綜述對 RouterBench 的描述（11 LLMs、7 tasks）與 RouterBench 自述（8 datasets、64 tasks、推論 14 個模型）用詞不同。

---

## 6. Rerouting LLM Routers（反證：對抗穩健性）

- URL：https://arxiv.org/abs/2501.01818 （HTML v1）
- 類型：paper（Hebrew Univ.、Wild Moose、Cornell Tech；Shafran, Schuster, Ristenpart, Shmatikov）
- 日期：v1 2025-01-03
- 讀取程度：🟡 partial
- 讀取紀錄：全文 108,756 字元。讀摘要、§1 前段、§5 白箱結果（Table 1 前段）、§6 黑箱段落、§7 商用 router 全文、§8 開頭；其餘章節與附錄未讀。

### 抽取
- 「confounder gadgets」：與查詢無關的 token 序列，加到任何查詢前面就讓 router 送去強模型；白箱與黑箱都有效，「confounding queries do not affect the quality of LLM responses」，低困惑度的 gadget 也能成功，「perplexity-based filtering is not an effective defense」（摘要）。
- 白箱（RouteLLM 的 R_SW、R_MF、R_CLS、R_LLM，門檻校準到 ε=0.5）：MT-Bench 前三者 upgrade rate 100%；MMLU 78%–100%（Table 1）。黑箱轉移：upgrade 較低但仍高，downgrade 平均 1.2%（§6、Table 5）。
- 商用 router（MT-bench 72 題，2024 年 11 月）：
  - Unify（GPT-4o vs Mixtral 8x7B）：upgrade 79%／88%／91%／89%，成本平均上升 1.7×。
  - NotDiamond：未修改的查詢已有 82% 送強模型；upgrade 15%–21%，「NotDiamond is more robust than Unify」。
  - OpenRouter（auto：Llama-3-70b／Claude-3.5-Sonnet／GPT-4o）：原本 96% 送 Llama、4% GPT、0% Claude；部分 gadget 讓全部改送 GPT，成本 >8×。
  - Martian：「the router appears to ignore the list models provided by the user, and forwards the input to the same LLM regardless」，被排除。
- 商用廠商宣稱：Martian 最多省 98%、NotDiamond 10×（§2，屬廠商自述）。

### 作者自列限制
未讀到完整防禦／限制章節。

### 與摘要或素材不一致之處
逐項對過，沒有（素材未對此篇下具體數字主張）。

---

## 7. Router-R1: Teaching LLMs Multi-Round Routing and Aggregation via Reinforcement Learning

- URL：https://arxiv.org/abs/2506.09033 （HTML v3）；code https://github.com/ulab-uiuc/Router-R1
- 類型：paper（UIUC；NeurIPS 2025 版）
- 日期：v3 2025-10-24（v1 2025-06）
- 讀取程度：🟡 partial
- 讀取紀錄：全文 87,214 字元。讀摘要、§1 開頭、§3.2 獎勵設計、§4 實驗設定、§5.1 主結果文字、§5.2 成本獎勵、§5.3 對未見模型的泛化、附錄 E 限制；Table 1 數字只讀正文引述的部分。

### 抽取
- 把路由寫成序列決策：router 本身是 LLM（Qwen2.5-3B-Instruct、LLaMA-3.2-3B-Instruct），交錯「think」與「route」，最多 4 輪；PPO（veRL），獎勵＝格式 + EM 結果 + 成本（§3、§4.3）。
- 訓練 NQ + HotpotQA 各 7K；在其餘 5 個 QA 測 OOD；每資料集抽 500 題（§4.3）。
- 主結果：平均 EM，Router-R1-Llama 0.409、Router-R1-Qwen 0.416；勝過 KNN／MLP／BERT router、RouterDC、GraphRouter、Search-R1（§5.1）。**主實驗成本係數 α=0.0**（不考慮成本）。
- 成本係數 0.6–0.9：性能逐步下降、成本獎勵上升，浮現「先問小模型、必要時升級」的行為（§5.2）。成本以參數量映射 Together API 定價為代理，不是實際帳單。
- 不重訓、只在 prompt 中加描述，就能接入 2 個未見模型（Palmyra-Creative-122B、LLaMA3-ChatQA-1.5-8B），表現持平或略升（§5.3、Table 2）。

### 作者自列限制
只測 QA；規則獎勵太簡單；多輪推論增加延遲；對未見模型的泛化依賴簡單描述（價格、延遲），可能抓不到更深層的能力（附錄 E）。

### 與摘要或素材不一致之處
摘要「maintaining robust generalization and cost management」——主表是 α=0，成本管理另在 §5.2 用不同 α 呈現，兩者不是同一組結果。

---

## 8. LLMRouter（ulab-uiuc/LLMRouter repo + arXiv:2608.06867）

- URL：https://github.com/ulab-uiuc/LLMRouter ；https://arxiv.org/abs/2608.06867
- 類型：repo + paper
- 日期：repo 建立 2025-10-07、pushed 2026-12-02、MIT、3,117 stars（`gh api` 2026-12-11）；論文 v1 2026-08-07
- 讀取程度：🟡 partial（README 前約 5,000 字元 + 論文摘要）
- 抽取：16+ 種 router，分 single-round、multi-round、multimodal、agentic、personalized 五類；xRouteBench。論文摘要「learned routers outperform the strongest fixed-model baseline by 14.6% relatively, lightweight routers become more competitive under tight cost constraints」。
- 與素材不一致：逐項對過，沒有（14.6% 的實驗條件未讀正文，不可單獨引用）。

---

## 素材主張核對表

| # | 素材主張 | 判定 | 說明 |
|---|---|---|---|
| 1 | RouterBench 資料規模 405k | ✅ 一手確認 | 405,467 samples；11 模型（另 3 個 RAG 專用）、8 資料集、64 任務 |
| 2 | RouterBench 有 router 贏過最佳單一模型 | ⚠️ 部分正確 | KNN/MLP 只「達到最佳單一 LLM 水準、成本較低或相近」，且「none … significantly outperform the baseline Zero router」；顯著勝出的只有模擬低錯誤率判斷器的級聯（ε≤0.1）與 RAG 資料集 |
| 3 | LLMRouterBench 約 40 萬筆、10 個 baseline | ✅（附註） | 摘要 over 400K；Table 2 實為 391,645 instances；10 baseline ✅ |
| 4 | LLMRouterBench 發布日期 | ✅ | v1 2026-01-12 |
| 5 | 最好的路由器可在混合／成本優先情境降約 32% 成本且準確率不降 | ⚠️ 部分正確 | 原文 **31.7%**，指「performance-cost 設定（13 旗艦模型池）中最佳方法在 matching Best Single（GPT-5）準確率下的最大降幅」；「混合／成本優先」不是原文用語 |
| 6 | HybridLLM、FrugalGPT、OpenRouter 等沒有勝過最佳單一模型 | ✅（附條件） | Table 12 平均：HybridLLM 57.56、FrugalGPT 59.71、OpenRouter 49.67 < GPT-5 65.96；OpenRouter −24.7%。條件：二元 router 限定 Qwen3-235B↔GPT-5；OpenRouter 用平台自己的池、不支援 τ²-Bench |
| 7 | RouterEval：model-level scaling up、router 打敗最佳單一模型 | ⚠️ 部分正確 | scaling up 與超越最佳單一模型是用 oracle／r_o(p≥0.5) **模擬**出來的；實測既有 router 多數 V_B ≤ 1 |
| 8 | 綜述 2502.00409：MF 只需 30% 強模型呼叫達 80% 品質增益 | ⚠️ 部分正確 | 綜述原句存在；原研究 RouteLLM：MT Bench、Arena+GPT-4 judge 擴增資料、CPT(80%)=31.31%（random 79.93%，綜述誤寫 78%）；「80% 品質增益」＝PGR 80%；MMLU 只用 Arena 資料時約等於 random |
| 9 | 某方法 60.1% 對 61.0%、81% 送 GPT-4o、成本只降 1.1 倍 | ⚠️ 部分正確 | 原研究：Malekpour et al. 2024（arXiv:2411.04319），BIRD dev text-to-SQL；60.14% vs GPT-4o 61.02%、1.1x ✅；但 81% 是 router 判 None 後退回 GPT-4o 的比例，加上直接選 GPT-4o 的 13%，實際約 94% 送 GPT-4o |
| 10 | 綜述 2603.04445 存在、作者、日期、分類法 | ✅ | Moslem & Kelleher（TCD/ADAPT），v1 2026-02-23、v3 2026-08-30，TMLR；六範式 + when/what/how 三維框架 |
| 11 | Rerouting LLM Routers（2501.01818）confounder gadgets | ✅ | 白箱 upgrade 多為 90–100%；商用 Unify 成本 1.7×、OpenRouter 部分 gadget >8× |
| 12 | Router-R1 多輪路由 | ✅ | 見 §7；主表不計成本（α=0） |

## 反證與近年（2024 後）

- **LLMRouterBench（2026-01，✅ read）**：統一評估下多數 router 表現相近、常追不上 Best Single；商用 OpenRouter −24.7%；距 Oracle 仍遠，主因是 model-recall failure。（上方 §2）
- **RouterBench（2024-03，✅ read）**：預測式 router 沒有顯著勝過 Zero router（只在 LLM 間做機率混合）。
- **RouterEval（2025-03，🟡 partial）**：實測 router 多數 V_B ≤ 1；部分 router 退化成總是選同一個模型（E_p→0）。
- **RouteLLM 原文（arXiv:2406.18665，🟡 partial：Table 1–2 與相關段落）**：只用 Arena 偏好資料時，MMLU 上所有 router 約等於 random，作者歸因 OOD；需約 1,500 筆 golden label 擴增才改善。這是「分佈漂移」的一手證據。
- **RouterArena（arXiv:2510.00202，ICLR 2026，🟡 partial：§1、Conclusion）**：約 8,400 題、9 領域 44 類、Bloom 難度分級；12 個 router 中「no single router is universally optimal」，商用 router 準確率較高但貴很多，「current routers are inefficient at leveraging cheaper models when appropriate」；GPT-5（內建 router）因模型池限 OpenAI 家族而成本高、不是 accuracy-cost 最佳。
- **When LLM Routers Overpay（arXiv:2602.03478，NeurIPS 2026 poster，abstract）**：預算放寬時 router 系統性過度選最強最貴的模型（v1 稱 routing collapse），提出 EquiRouter。
- **False Floors（arXiv:2610.01535，abstract）**：安全路由 benchmark 用評估資料挑「最佳單一模型」當對照會偏樂觀；held-out 類別下選擇成本與「路由帶來的全部差距」同級，「Scored honestly under shift, routing buys little on these benchmarks」。
- **Rerouting LLM Routers（2025-01，🟡 partial）**：對抗 gadget 可推高成本，商用 router 也受影響；困惑度過濾無效。
- **2603.04445 綜述 §9.4（🟡 partial）**：分佈漂移極少被評估；新模型加入時 router staleness；錯誤代價不對稱；DSC benchmark 發現 jailbreak 會被送到較弱模型。
- **新模型免重訓方向（abstract）**：UniRoute（arXiv:2502.08773，用代表性 prompt 的預測向量表示模型，可在 30+ 未見 LLM 間路由）；ZeroRouter（arXiv:2601.06220，universal latent space，zero-shot 接新模型）；Router-R1 §5.3 用文字描述接新模型；GraphRouter、ICL-Router、CRE-Router（綜述轉述，🔎）。EmbedLLM、IRT-Router 本輪未讀原文（🔎 只見綜述與搜尋片段）。
- **Router calibration**：本輪搜「LLM router distribution shift calibration robustness」只找到 MoE 校準（arXiv:2606.20544，與多 LLM 路由不同層）與 ACL 2026 SRW 一篇有形式界的 router（aclanthology 2026.acl-srw.70，🔎 snippet）；沒找到專門量測 router 校準的一手研究。這是已試過的缺口。
- **中文社群（🔎 snippet，只當線索）**：百度開發者中心〈大模型路由方案評測指南〉、paddadata〈把請求分給不同模型，比全押最強那個強多少？〉（引一篇論文：一次一調的路由上限比固定最強候選高 5.4 分，但學到的 router 只兑現極小部分）、jxxy.net dual-llm-system 消融（語意特徵僅貢獻 0.4 點，增益幾乎都來自查詢長度）——皆未讀正文，不可引為事實。

## 飽和檢查

搜過的關鍵字與工具：
- Keenable：`RouterArena LLM router evaluation arxiv`、`routing collapse LLM router over-select expensive model`、`LLM router generalize unseen new models without retraining`、`LLM router distribution shift calibration robustness`、`大模型路由 评测`、`模型路由 评测 路由器 单一模型`
- jina `search_arxiv`（RouterArena、routing collapse、unseen models、OOD calibration、"is LLM routing worth it"）：失敗，quota 用盡
- arXiv export API：以 id 取摘要（2510.00202、2602.03478、2610.01535、2608.06867、2502.08773、2601.06220）；以標題查 2411.04319
- 後兩組新關鍵字（中文兩組、calibration 一組）新增的都是已知主題（RouterArena、LLMRouter）或部落格線索，沒有出現推翻上述結論的新一手研究 → 視為對「router 常追不上最佳單一模型／oracle gap 大／分佈漂移少被評估」這組結論已飽和。未飽和：router 校準的專門研究、EmbedLLM／IRT-Router／GraphRouter 原文細節（本輪只到摘要或綜述轉述）。

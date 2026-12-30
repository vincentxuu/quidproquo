# E1. AI／LLM 生成與評估資訊圖表（2023–2026）

研究日期：2026-12-09。全文快取（本 session scratchpad，會被清）：`/private/tmp/claude-501/s/118061649498/scratchpad/e1/txt/`。
用語：「Q-ACC／I-ACC」＝逐題正確率／整張全對率；「SRCC」＝Spearman 等級相關；「MAE」＝平均絕對誤差。

---

## 1. 子題清單

| # | 子題 | 這段要回答的問題 |
|---|---|---|
| 1 | LLM 生成圖表／資訊圖的系統與 benchmark | 走程式碼路線（LLM 寫 matplotlib／Vega／SVG）跟走像素路線（文字生圖）各錯在哪？錯誤率多高？ |
| 2 | LLM／VLM 當視覺化評審 | 模型能不能判斷圖好壞？跟人類專家一致到什麼程度？有哪些系統性偏誤？ |
| 3 | 視覺化 linter 與自動檢查 | 哪些設計規則已經能寫成確定性檢查，哪些做不到、為什麼？ |
| 4 | 人機協作做圖：發散 vs 收斂 | 多稿並行有沒有實證？AI 生成的範例會幫忙發散還是造成固著？ |
| 5 | 反證與失敗案例 | AI 生圖的幻覺、評審被誤導圖騙、評審「穩定」不等於「對」 |

---

## 2. 來源表

讀取程度：✅＝全文已下載並讀過相關章節（附原文句）（補查紀錄見 gap-closure.md）。全文都是 arXiv HTML（含數學式 alttext）或 PDF 經 pdftotext 轉出後，用腳本擷取段落再讀。

| # | 來源 | 年份 | 類型 | 讀取 | 網址 |
|---|---|---|---|---|---|
| G1 | Dibia, LIDA | 2023 | 系統＋小型評測 | ✅ | https://arxiv.org/abs/2303.02927 |
| G2 | Tian et al., ChartGPT | 2023/2025 | 系統＋使用者研究 | ✅（摘要＋評測段） | https://arxiv.org/abs/2311.01920 |
| G3 | Wang et al., Data Formulator | 2023 | 系統＋使用者研究（n=10） | ✅ | https://arxiv.org/abs/2309.10094 |
| G4 | Wang et al., Data Formulator 2（CHI'25） | 2024/2025 | 系統＋使用者研究（n=8） | ✅ | https://arxiv.org/abs/2408.16119 |
| G5 | Chen et al., VisEval（VIS'24） | 2024 | Benchmark（實證） | ✅ | https://arxiv.org/abs/2407.00981 |
| G6 | Luo et al., nvBench 2.0 | 2025/2026 | Benchmark（實證） | ✅ | https://arxiv.org/abs/2503.12880 |
| G7 | Yang et al., ChartMimic | 2024/2025 | Benchmark（實證） | ✅ | https://arxiv.org/abs/2406.09961 |
| G8 | Wu et al., Plot2Code | 2024 | Benchmark（實證） | ✅ | https://arxiv.org/abs/2405.07990 |
| G9 | Rahman et al., Text2Vis（EMNLP'25） | 2025 | Benchmark＋人工評分 | ✅ | https://arxiv.org/abs/2507.19969 |
| G10 | PlotCraft | 2025 | Benchmark（實證） | ✅ | https://arxiv.org/abs/2511.00010 |
| G11 | Pang et al., Paper2Poster／PosterAgent | 2025 | Benchmark＋系統 | ✅ | https://arxiv.org/abs/2505.21497 |
| G12 | Zheng et al., PPTAgent／PPTEval | 2025 | 系統＋評測 | ✅ | https://arxiv.org/abs/2501.03936 |
| G13 | Ghosh et al., Infogen（ACL'25） | 2025 | 系統＋benchmark | ✅ | https://arxiv.org/abs/2507.20046 |
| G14 | Peng et al., BizGen（CVPR'25） | 2025 | 文字生圖模型 | ✅（摘要＋評測段） | https://arxiv.org/abs/2503.20672 |
| G15 | Tang et al., IGenBench（ACL'26） | 2026 | Benchmark（實證） | ✅ | https://aclanthology.org/2026.acl-long.1713.pdf |
| G16 | LayerCanvas | 2026 | 文字生圖模型（SVG＋diffusion 混合） | ✅（摘要＋方法） | https://arxiv.org/abs/2610.18763 |
| G17 | EDAgent（Do the Numbers Match the Plot?） | 2026 | 系統＋描述性評測 | ✅（摘要＋討論） | https://arxiv.org/abs/2611.00004 |
| J1 | Bendeck & Stasko, GPT-4 視覺化素養（VIS'24） | 2024 | 實證 | ✅ | https://faculty.cc.gatech.edu/~john.stasko/papers/vis24-llm.pdf |
| J2 | Li et al., MLLM 視覺化素養比較 | 2024 | 實證 | ✅ | https://arxiv.org/abs/2407.10996 |
| J3 | Pandey & Ottley, VLAT／CALVI（EuroVis'25） | 2025 | 實證 | ✅ | https://arxiv.org/abs/2503.16632 |
| J4 | Probing VL literacy（AG-CAM） | 2025 | 實證 | ✅ 全文 https://arxiv.org/pdf/2504.05445 ："ChartGemma… exhibited performance on par with significantly larger closed-source VLMs" | https://arxiv.org/abs/2504.05445 |
| J5 | CVLAT：分開視覺正確和事實正確 | 2026 | 實證（含人類基準 N=30） | ✅（摘要＋實驗設計） | https://arxiv.org/abs/2606.03142 |
| J6 | Xie et al., VisJudge-Bench（ICLR'26） | 2025/2026 | Benchmark（實證） | ✅ | https://arxiv.org/abs/2510.22373 |
| J7 | Bakshi et al., 人類與 LLM 的視覺化偏好對齊 | 2026 | 實證（pilot，n=10） | ✅ | https://arxiv.org/abs/2611.06272 |
| J8 | Pan et al., VIS-Shepherd | 2025 | 評審模型＋人類偏好 | ✅ | https://arxiv.org/abs/2506.13326 |
| J9 | Laskar et al., Judging the Judges（ACL Industry'25） | 2025 | 實證 | ✅（摘要＋方法） | https://arxiv.org/abs/2505.08468 |
| J10 | Kim et al., ChatGPT 給視覺化設計建議 | 2023/2025 | 實證（119 題＋使用者研究） | ✅ | https://arxiv.org/abs/2310.09617 |
| J11 | Koh et al., C2 自動回饋（NAACL'25） | 2024/2025 | 系統＋偏好研究 | ✅（摘要） | https://arxiv.org/abs/2410.18652 |
| L1 | McNutt & Kindlmann, Linting for Visualization | 2018 | 作者主張＋原型 | ✅ | https://www.mcnutt.in/assets/McNutt_Kindlmann_2018.pdf |
| L2 | Moritz et al., Draco（InfoVis'18） | 2018 | 系統（約束式設計知識） | ✅ | https://idl.cs.washington.edu/files/2019-Draco-InfoVis.pdf |
| L3 | Yang et al., Draco 2 | 2023 | 系統 | ✅ | https://arxiv.org/abs/2308.14247 |
| L4 | Zeng et al., Too Many Cooks（Draco＋30 篇知覺研究） | 2023 | 實證分析 | ✅ | https://arxiv.org/abs/2308.14241 |
| L5 | Chen et al., VizLinter（VIS'21） | 2021 | 系統＋使用者研究（n=20） | ✅ | https://arxiv.org/abs/2108.10299 |
| L6 | Elavsky et al., Chartability（EuroVis'22） | 2022 | 規範＋稽核研究 | ✅ | https://www.frank.computer/papers/2022-eurovis-chartability.pdf |
| L7 | Linting is People!（CHI EA'25） | 2025 | 作者主張＋案例 | ✅ | https://arxiv.org/abs/2502.07649 |
| M1 | Lo & Qu, LLM 偵測誤導圖（VIS'24） | 2024 | 實證 | ✅ | https://arxiv.org/abs/2407.17291 |
| M2 | Alexander et al., GPT-4 偵測誤導圖（VIS'24） | 2024 | 實證 | ✅ | https://arxiv.org/abs/2408.12617 |
| M3 | Chen et al., Misleading ChartQA（EMNLP'25） | 2025 | Benchmark | ✅ | https://arxiv.org/abs/2503.18172 |
| M4 | Tonglet et al., Misviz | 2025/2026 | Benchmark＋linter 對照 | ✅ | https://arxiv.org/abs/2508.21675 |
| M5 | Bharti et al., CHARTOM | 2024/2025 | Benchmark（含人類校準） | ✅ | https://arxiv.org/abs/2408.14419 |
| M6 | Wang et al., ChartHal | 2025/2026 | Benchmark | ✅（摘要＋結果） | https://arxiv.org/abs/2509.17481 |
| H1 | Dow et al., Parallel Prototyping（TOCHI） | 2010 | 實證（n=33） | ✅ | https://www.cs.cmu.edu/~spdow/files/PrototypingParallel-TOCHI10.pdf |
| H2 | Murphy et al., 平行 vs 迭代原型（工程設計） | 2022 | 實證（n=46） | ✅ | https://edrl.engr.wisc.edu/wp-content/uploads/sites/142/2022/02/Murphy2022_Article_ComparingParallelAndIterativeP.pdf |
| H3 | Wadinambiarachchi et al., 生成式 AI 與設計固著（CHI'24） | 2024 | 實證（N=60） | ✅ | https://arxiv.org/abs/2403.11164 |
| H4 | Understanding Design Fixation in GenAI | 2025 | 作者主張＋小型實驗 | ✅（摘要＋研究設計） | https://arxiv.org/abs/2502.05870 |
| H5 | Suh et al., Luminate（CHI'24） | 2024 | 系統＋使用者研究（n=14） | ✅ | https://arxiv.org/abs/2310.12953 |
| H6 | Shi et al., CompSketch（CHI EA'25） | 2025 | 系統概念（沒找到正式使用者研究） | ✅ | https://xinyu-shi.github.io/uploads/CompSketch.pdf |
| H7 | Spivak et al., Vibe Analysis（DVS 從業者訪談） | 2026 | 質性實證（18 場訪談） | ✅ | https://arxiv.org/abs/2609.31922 |

沒有收（看到但沒讀）：GeoLinter（2310.13707）、VisRef（ACM MM'25）、PlotGen（WWW'25）、Data storytelling 人機協作訪談（TVCG'25）、IdeationWeb（CHI'25）。這些不影響下面的結論，留給補搜。

---

## 3. 各子題發現

### 子題 1：LLM 生成圖表與資訊圖

**主張 1-1：程式碼路線的「跑得出來」跟「畫對」差很多；畫錯比當掉更常見。**
- 證據：VisEval（G5）用 2,524 個查詢測 LLM 產生 matplotlib／seaborn 圖。GPT-4（matplotlib）：invalid（當掉）3.29%、illegal（跑得出但不符需求：選錯欄、圖例錯）21.44%、通過率 75.27%、品質分 2.89／5。CodeLlama-7B 通過率只有 28.17%。
- 原文：「The charts may be illegal due to conflicts with queries, such as selecting incorrect data columns and plotting inaccurate legends」
- LIDA（G1）報的「visualization error rate 3.5%」量的只是程式能不能編譯執行，不是圖對不對。這兩個數字不能拿來比。
- 限制：VisEval 的查詢來自 nvBench（資料庫查詢型）；不含資訊圖。

**主張 1-2：benchmark 越接近真實任務，分數掉越多。**
- Text2Vis（G9，1,985 題，20+ 圖型）：GPT-4o 直接生成通過率 26%，加上 actor-critic 回饋迴圈到 42%；人工評分的 GPT-4o 最終通過率 30%。
- PlotCraft（G10，1k 題、48 種圖型）：「Strong performance on simple benchmarks does not guarantee success on complex visualization tasks.」錯誤分析第一類是「Severe Element Overlap」。
- nvBench 2.0（G6）：查詢有歧義時，各模型 Recall@1 大約 29–37%，代表一次只給一張圖，會漏掉大部分合理的解讀；precision 卻在 79–99%。也就是說：模型給的那張通常「說得通」，但不是使用者要的那張。

**主張 1-3：照圖重畫（chart-to-code）會幻覺出原圖沒有的文字。**
- ChartMimic（G7，4,800 組）：GPT-4o 平均 82.2；錯誤分析：「hallucinations … lead to the insertion of non-existent text into ground-truth figures and confusion between similar types of charts」。
- Plot2Code（G8）：「most existing MLLMs struggle with visual coding for text-dense plots, heavily relying on textual instruction」。

**主張 1-4：像素路線（文字生圖）做資訊圖，乍看漂亮，但資料和文字常常錯。**
- IGenBench（G15，600 題、30 種資訊圖、10 個 T2I 模型）：最好的 Nanobanana-Pro 逐題正確率 Q-ACC 0.90，但整張全對 I-ACC 只有 0.49；Seedream-4.5、GPT-Image-1.5 從 Q-ACC 0.61／0.55 掉到 I-ACC 0.06／0.12；其他模型 I-ACC 接近 0。「Data Completeness」平均只有 0.21，資料相關維度是所有模型共同的瓶頸。
- 原文：「Generated infographics may appear correct at first glance but contain easily overlooked issues, such as distorted data encoding or incorrect textual content.」作者結論：human verification and post-editing remain necessary。
- Paper2Poster（G11）：GPT-4o 直接出圖的海報視覺相似度最高、perplexity 最差：「although the generated posters may appear visually appealing at first glance, they often contain noisy or incoherent text」。附錄 K 列出 diffusion 模型的三種失敗：文字渲染錯、版面不可預測、字級間距無法控制。
- 限制：IGenBench 用 MLLM 逐題判讀，r>0.8 和人工一致，但評審本身也有誤差（見子題 2）。

**主張 1-5：做得比較好的系統都把結構、文字、資料留在程式／向量層，圖像模型只負責裝飾。**
- LIDA 的 infographer：只用低強度 image-to-image 加風格，「faithful to the general structure of the original visualization, minimizing distorted or irrelevant imagery」。
- PosterAgent（G11）：Parser→Planner（二元樹版面）→Painter–Commenter（執行渲染程式碼，再讓 VLM 看圖改溢出、對齊），開源版本（如 Qwen-2.5 系列）在幾乎所有指標上贏過用 4o 的多代理系統，token 少用 87%。
- PPTAgent（G12）：先分析參考簡報抽出版型和內容 schema，再用「編輯動作」改參考頁，不從零生成。
- Infogen（G13）：先生成 metadata（標題、洞見、各子圖資料），再轉程式碼。
- LayerCanvas（G16）：SVG 保留文字與結構，diffusion 只美化非文字圖層：「text is rendered from preserved vector metadata」。BizGen（G14）則是用 layout 引導 cross-attention 硬做長文渲染，屬於另一條路。
- 這是設計模式歸納（作者主張＋各自 benchmark），沒有一篇直接控制比較「混合式 vs 純像素」對讀者理解的影響。

### 子題 2：LLM／VLM 當評審

**主張 2-1：VLM 看圖讀數已經有用，但讀精確數值、分顏色、看誤導手法都不可靠。**
- Bendeck & Stasko（J1，GPT-4V）：會認趨勢和極值，也懂一些設計原則；但「struggles with simple value retrieval when not provided with the original dataset, lacks the ability to reliably distinguish between colors in charts, and occasionally suffers from hallucination and inconsistency」；顏色問題在堆疊長條圖最明顯。
- Li et al.（J2）：在相關、群集、階層題型上贏過人類基準；在值擷取、圓餅圖、顏色語意聯想上出錯。
- Pandey & Ottley（J3，隨機化試驗＋控制題序）：Claude 在 VLAT 67.9%；但 CALVI（誤導圖判讀）最高只有 30.0%；泡泡圖 18.6–61.4%。
- CVLAT（J5，15 個模型）：VLAT 分數高可能是背出事實，不是真的看圖。人類（N=30）在圖和常識衝突時「overwhelmingly follow the chart」，模型不一定。原文：「high visualization accuracy is not sufficient evidence of faithful visual reasoning」。
- ChartHal（M6）：GPT-5 在圖表幻覺題只有 34.46%，o4-mini 22.79%；問到圖上沒有或和圖矛盾的資訊時特別容易幻覺。

**主張 2-2：VLM 評審跟人類的一致度，取決於問題能不能拆成可檢查的小題。**

| 評審任務 | 一致度 | 來源 |
|---|---|---|
| 可讀性評分（先跑確定性版面檢查，再讓 LLM 打分） | SRCC 0.843（3 位專家；專家兩兩之間 0.782） | VisEval G5 |
| 照圖重畫的相似度 | Pearson 0.70／0.77 | ChartMimic G7 |
| 簡報內容／設計／連貫 | Pearson 平均 0.71 | PPTEval G12 |
| 通過／不通過 | Cohen's κ 0.78（236 樣本） | Text2Vis G9 |
| 資訊圖逐題是／否判讀 | r > 0.8 | IGenBench G15 |
| **整體美感與品質打分（1–5）** | **GPT-5 相關 0.428、MAE 0.553；美感三維度相關只有 0.177–0.408** | VisJudge J6 |
| **儀表板的資料忠實度** | **GPT-5 −0.013、Claude-3.5-Sonnet −0.031（負相關）** | VisJudge J6 |

- 規律：有參考答案、能拆成是／否小題、看功能（資料對不對、字有沒有溢出）的，一致度 0.7–0.85；要整體判斷美感、版面越複雜（單圖 > 多圖 > 儀表板），一致度越低。
- VisEval 的關鍵細節：GPT-4V 判斷文字有沒有溢出畫布的準確度「not sufficiently high to be incorporated into the evaluation framework」（模型會從半個字推回整個字），所以改用模擬瀏覽器量 SVG 元素的邊界框。**0.843 是「確定性檢查＋LLM」組合的分數，不是 VLM 單獨的分數。**

**主張 2-3：VLM 評審有系統性偏誤：分數灌水、分數擠在一起、過度自信、位置和長度偏誤。**
- VisJudge（J6）：「Most models exhibit score inflation with rightward-shifted distributions」；幾個模型分數尖峰都在 4.0，鑑別力不足；Gemini-2.5-Pro 反而偏保守。用 3,090 個標註樣本微調 7B 模型後，相關升到 0.687。
- Bakshi et al.（J7，pilot，10 位懂視覺化的評審，比對 GPT-5、Claude Opus／Sonnet 4.5 等）：「frontier models collapse human subjectivity … into near-deterministic verdicts」；模型的一致度離人類小組大約是校準預測器的 4 倍遠；模型追求「這張圖能不能回答問題」，人追求「認知負擔低、故事有說服力」：「such judges risk filtering out informative, compelling displays」。
- Laskar et al.（J9，13 個開源 LVLM 評審）：和 GPT-4 判斷的一致度從約 80% 到低於 10% 都有；「biases such as positional preference and length bias persist」。
- Kim et al.（J10，VisGuides 論壇 119 題＋使用者研究）：ChatGPT 擅長快速給多種設計選項，但缺乏脈絡理解和批判性回饋；多數參與者偏好跟人類專家討論。

**主張 2-4：「評審很穩定」不等於「評審是對的」。**
- Paper2Poster（G11）附錄 E.6 用 5 次重跑標準差 < 0.024 證明 VLM-as-Judge「robust」。這只證明可重複，沒有證明有效。J7 的結果剛好相反：穩定本身就是問題，模型把人類真實存在的意見分歧壓成單一答案。

**主張 2-5：專用評審模型可以補一部分差距，但訓練資料決定它懂什麼。**
- VIS-Shepherd（J8）：用 2.7k 筆高品質評語微調 7B MLLM，自動評測和人類偏好都接近大模型。評語分兩類：致命缺陷 vs 偏好建議；範例特別指出「just provide preference suggestions while ignores important semantic readability defects」的評語是壞評語。
- C2（J11）：自動回饋後的圖，74% 受訪者強烈偏好、10% 偏好（偏好研究，不是理解測驗）。

### 子題 3：視覺化 linter 與自動檢查

**主張 3-1：linter 的價值是「可設定、可忽略、留在原本工作流程裡」，不是取代設計判斷。**
- McNutt & Kindlmann（L1）：「The set of rules, and their parameter settings, can be configured to taste and selectively ignored as the situation might require.」原型 vislint_mpl 檢查 matplotlib 圖。屬於作者主張＋原型，沒有效果評估。

**主張 3-2：現有 linter 擋得住「圖不合法」，擋不住「圖不好」。**
- VizLinter（L5）：41 條規則，只管會讓圖不合法或渲染錯的構造錯誤，明說排除美感與可讀性：「guidelines regarding perceptual expressiveness or visual encoding effectiveness have not been considered. Due to subjective considerations, there is no clear right or wrong judgment for such errors.」使用者研究 20 人（12 位業界 BI、8 位研究者），平均每張圖 97.7 秒找到並修好錯誤。
- Draco 1／2（L2、L3）：用 Answer Set Programming 把設計知識寫成硬約束（違反就不合法）＋軟約束（違反扣分，權重可從知覺實驗學）。Draco 1 自己提到可以當「visualization spell checker」。
- Too Many Cooks（L4）：把 30 篇知覺研究灌進 Draco。限制：地圖、平行座標等表示不了；自訂色盤這類細節表示不了；任務只分 summary／value 兩類（Zeng & Battle 整理出 10 類）；少數研究會主導推薦結果，其他研究幾乎沒影響。也就是說，約束式知識庫的覆蓋範圍受限於「有人做過、而且能被編碼的實驗」。

**主張 3-3：無障礙檢查只有一部分能自動化。**
- Chartability（L6）引用：「State-of-the art automated compliance checkers only find 57% of accessibility errors」。對比度是最常見的致命失敗（用戶研究中 8 次測試失敗 7 次，87.5%），文字大小次之；對比度需要「a combination of automatic (code-driven) and manual tooling」。

**主張 3-4：誤導圖偵測上，規則式 linter 和 MLLM 各有勝場，取決於能不能拿到軸資訊。**
- Misviz（M4，2,604 張真實圖、12 種誤導手法）：真實圖上 MLLM 較好；合成圖上「linters and image-axis classifiers outperform them」，因為合成圖的軸刻度是很強的特徵。GPT-4.1 的 30 個錯誤，大約一半是誤用誤導定義（例如多條線就判成雙軸），其次是量錯物件大小、讀錯軸資訊；真實圖上 linter 的準確度「depends heavily on the quality of the intermediate OCR step」。
- 「Linting is People!」（L7）：把 X 的 Community Notes 視為人力 linter，處理 linter 無法判斷的脈絡問題。屬於作者主張。

**綜合（我的歸納，標「推測」的地方沒有直接實證）：**

| 能自動化（確定性） | 半自動（VLM＋規則，要人複核） | 目前做不到 |
|---|---|---|
| 程式能否執行；欄位／圖型合法（VizLinter、Draco 硬約束） | 資料完整性：逐題是／否（IGenBench） | 整體美感、構圖平衡（VisJudge 美感相關 < 0.41） |
| 文字溢出、重疊（量 SVG／DOM 邊界框；VisEval） | 誤導手法（Misviz：要 OCR＋軸資訊） | 隱喻選得好不好、故事有沒有說服力（J7） |
| 對比度、字級（Chartability 的自動部分） | 標題和圖是否一致（J1 說 GPT-4 對此有些理解） | 讀者的意見分歧本身（J7） |
| 軸起點、刻度間距不一致（有軸資訊時） | 編碼選擇是否最有效（Draco 軟約束；權重有爭議） | 文化脈絡（VisJudge 作者自己的推測） |

### 子題 4：人機協作做圖：發散 vs 收斂

**主張 4-1：先並行做多稿再收回饋，比一稿一稿改的結果更好、更多樣。**
- Dow et al. 2010（H1）：33 位新手設計師做網路廣告，總時間、稿數、回饋量都固定。平行組（先做多稿才拿回饋）在點擊率、客戶網站停留時間、客戶和廣告專業人士評分全部勝過序列組；獨立評分者判平行組更多樣（30 名評分者×15 組兩兩比較×33 人＝14,850 次判斷）；平行組自評效能提升較多。
- 原文：「Iteration can help people improve ideas. It can also give rise to fixation, continuously refining one option without considering others.」
- Murphy et al. 2022（H2，工程設計競賽，46 位學生，各 23 人）在實體原型上得到同方向結果：設計成功率較高、更自信、焦慮較低、探索較廣；參與者自己沒察覺這些好處。限制：只有 12/26 名參與者有得分；文中引 Neeley et al. 2013 指出實驗組常不照指示做多稿（二手引用，我沒讀 Neeley 原文）。

**主張 4-2：AI 生成的範例可能讓人「更固著」，不一定幫發散。**
- Wadinambiarachchi et al. 2024（H3，N=60 大學生，三組：無輔助／Google 圖片／Midjourney）：Midjourney 組固著較高（貝氏模型 mean=.32，89% CI [.11,.55]，BF=124），點子較少、多樣性和原創性較低；Google 圖片也有害，但較輕（.27）。質性原因：提示詞直接抄 brief、「I would just kind of copy it and then tweak」。
- H4（2025）：生成模型本身也會固著，產出趨同。
- 限制：H3 是素描發想任務，不是資訊圖；參與者是學生。

**主張 4-3：讓 AI「沿著維度」產生多稿，比讓它一次給幾張相似的圖好（系統研究，證據較弱）。**
- Luminate（H5，14 位專業寫作者）：先讓 LLM 產生設計維度，再沿維度產生 40 個回應；作者主張現行介面「guiding users towards rapid convergence on a limited set of ideas」。
- CompSketch（H6）：資訊圖的平行草圖工具，自由畫布上同時探索多種「視覺元素×資料綁定」。屬於 CHI EA 概念論文，沒找到正式使用者實驗。
- 跟子題 1 的 nvBench 2.0 呼應：有歧義時一次只給一張，Recall@1 約三成。

**主張 4-4：從業者已經大量用 LLM，但驗證方式沒有標準。**
- Vibe Analysis（H7，Data Visualization Society 成員，18 場訪談）：LLM 同時用在創意和技術環節；預防錯誤的策略包括先擬計畫（4/18）、提示寫很具體（5/18）、描述資料（4/18）；「verification strategies are common among practitioners, they are far from standardized」。
- Data Formulator 2（G4，8 人）：保留迭代歷史、展示轉換後的資料和程式碼，參與者發展出各自的驗證風格。

### 子題 5：反證與失敗案例（集中整理）

1. **乍看漂亮≠正確**：IGenBench 最好的模型只有 49% 整張全對；Paper2Poster 的 4o-Image 視覺最像、文字最亂。
2. **評審被誤導圖騙**：CHARTOM（M5）：「like humans, LLMs are fooled by manipulations」；倒置 y 軸、操弄 x 軸時，模型在原圖全對、操弄版全錯；預測「多少人會被騙」的 MAE 0.24–0.46。Misleading ChartQA（M3，3,026 題、21 種手法）：多數模型約 40%，最好約 50%。CALVI 最高 30%（J3）。
3. **給定義會變好，但沒有一種提示法通吃**：Alexander et al.（M2）：給誤導手法定義（guided zero-shot）整體最好（AUC 0.821），推理型誤導用 few-shot 較好；Lo & Qu（M1）：檢查項目從 5 擴到 21 時，提示和輸出變長，效能下降。
4. **評審本身的偏誤**：分數灌水、分數擠在 4 分（J6）；過度自信、壓平人類分歧（J7）；位置和長度偏誤（J9）。
5. **看似高分可能是背答案**：CVLAT（J5）。
6. **確定性工具比 VLM 準**：VisEval 放棄用 GPT-4V 判斷文字溢出（G5）。
7. **反方向的證據（支持 AI 評審）**：VisEval 0.843、Text2Vis κ 0.78、IGenBench r>0.8 都說明在「可拆解、有參考答案」的條件下 AI 評審可用；EDAgent（G17）甚至把「畫圖看一下」當成統計結論的驗證步驟，結果是描述性的，沒有對照組。

---

## 4. 衝突與未解（不選邊）

1. **AI 評審可不可信？** 功能型、可拆題的 benchmark 報 0.7–0.85 的一致度（G5、G7、G9、G12、G15）；整體美感型報 0.43 甚至負相關（J6），偏好型報「過度自信」（J7）。差別來自任務設計，但沒有研究在同一批圖上直接比較「拆題」和「整體打分」兩種評審方式。
2. **「專家標註」的定義不一**：VisJudge 先由 603 名 CloudResearch 群眾工作者每張 3 人評分，再由 3 位「有視覺化分析經驗」的專家審核分歧；VisEval 是 3 位專家；J7 是 10 位懂視覺化的使用者。各家的「跟人類一致」是在跟不同人比。
3. **一致性 vs 有效性**：Paper2Poster 把重跑穩定當成評審可靠的證據；J7 認為穩定（決定性的判決）正是失準的表現。
4. **AI 幫發散還是害固著？** Kim et al.（J10）說 ChatGPT 擅長「rapidly generate diverse design options」；Wadinambiarachchi（H3）說 AI 圖讓人點子更少、更固著。前者是文字建議＋使用者自評，後者是圖像範例＋盲評產出，任務和測量不同。
5. **規則式 vs 模型式誤導偵測**：Misviz 顯示資料分佈決定勝負（合成圖 linter 勝、真實圖 MLLM 勝），沒有一般性結論。
6. **Draco 的軟約束權重**：從知覺實驗學權重時，少數研究主導結果（L4），「從實驗學設計知識」本身就帶著實驗文獻的偏差。

---

## 5. 五關自查

| 關 | 結果 |
|---|---|
| 1 一手來源 | 46 個來源裡 44 個 ✅ 讀過全文相關段落並引原文；J4 只讀摘要（與主張關係小）；Neeley 2013 只是二手引用，已在文中標明。 |
| 2 證據類型 | 已分：benchmark／實驗（多數）、系統論文＋小型使用者研究（G3、G4、H5、L5）、作者主張（L1、L7、H6、H4 理論部分）。每個實證都記了樣本、比較對象和測量內容（正確率／一致度／偏好／點擊率）。注意：多數 AI 論文量的是「跟參考答案或評審一致」，**沒有一篇量讀者理解或記憶**。 |
| 3 時效 | 五個子題都有 2024+ 來源：子題 1（IGenBench 2026、LayerCanvas 2026、PlotCraft 2025）、子題 2（VisJudge 2026、J7 2026-11、CVLAT 2026）、子題 3（Misviz 2026 v3、L7 2025）、子題 4（H3 2024、H7 2026）、子題 5（M3 2025、M6 2026）。Dow 2010 用 Murphy 2022＋H3 2024 確認方向仍成立（H3 加了 AI 的反面條件）。 |
| 4 反證 | 主動搜了 misleading／hallucination／judge bias／fixation／replication；收進子題 5 和第 4 節。沒找到 Dow 結果的失敗複製；找到 Neeley 2013 的實驗組不照做問題（二手）。 |
| 5 飽和 | 換過的關鍵字組：NL2VIS／Text2Vis／chart-to-code、infographic／poster／slide generation、visualization literacy／VLAT／CALVI、LLM-as-a-judge visualization／VLM critique／aesthetics、linting／Draco／accessibility、design fixation／parallel prototyping／design space exploration、practitioner interview。後幾輪結果大多已讀過。**沒做**：中文關鍵字（中文學界在這題幾乎沒有一手 benchmark，預期報酬低，但沒實際搜，列為缺口）。 |

---

## 6. 對系列文的建議

這段適合放在系列後段（給 AI 工程師），可以拆成三篇：

**篇 A：AI 畫的資訊圖錯在哪？程式碼路線 vs 文字生圖路線**
- 聚焦問題：要讓 agent 出圖時，該讓模型寫 SVG／程式碼，還是直接生圖？
- 核心證據：VisEval（illegal 21% > invalid 3%）、Text2Vis／PlotCraft（複雜任務分數掉）、IGenBench（Q-ACC 0.90 vs I-ACC 0.49）、Paper2Poster（漂亮但文字亂）、LayerCanvas／PosterAgent 的混合架構。
- 讀者讀完能做：把資料、文字、版面留在程式碼層，圖像模型只做裝飾層；驗收時分開檢查「跑得出」和「畫得對」。

**篇 B：能不能讓 AI 當評審？哪些檢查交給腳本、哪些交給 VLM、哪些只能交給人**
- 聚焦問題：skill 裡的「自我檢查」步驟該怎麼設計？
- 核心證據：第 3 節的三欄表；VisEval 改用邊界框量溢出；VisJudge 的分數灌水和儀表板負相關；J7 的過度自信；CHARTOM／CALVI 被誤導圖騙；Chartability 的 57%。
- 讀者讀完能做：把檢查拆成是／否小題；溢出、對比、字級用確定性腳本量；VLM 只問有參考答案的題（「圖上的數字和資料表一致嗎？」），不要問「這張圖好看嗎？給 1–5 分」；美感與隱喻留給人挑。

**篇 C：先發散再收斂：讓 AI 給你「不一樣的」多稿**
- 聚焦問題：AI 一次生一張就精修，為什麼常常做不好？
- 核心證據：Dow 2010＋Murphy 2022（平行原型）、Wadinambiarachchi 2024（AI 圖造成固著）、Luminate（沿維度生成）、nvBench 2.0（單一答案只覆蓋約三成解讀）、Vibe Analysis（驗證沒標準）。
- 讀者讀完能做：先讓 agent 列出「設計維度」（隱喻、構圖、圖型），每個維度出一張差異明顯的小稿給人挑，挑完才精修；精修階段才跑篇 B 的檢查。這和本站 infographic-design skill 最新改版（先發散再精修、小稿給使用者挑）方向一致，可以引用這段證據補強。

要提醒讀者的共通限制：這批 AI 研究量的幾乎都是「跟參考答案或評審一致」，沒有一篇量讀者看完 AI 圖後的理解或記憶；前段（人類讀者研究）的結論不能直接套到 AI 評審分數上。

---

## 7. toolDegradation 紀錄

| 時間點 | 工具 | 狀況 | 改用 |
|---|---|---|---|
| 開始 | `mcp__claude_ai_Groundlane__paper_search`（Semantic Scholar） | 5 次呼叫都回 `RATE_LIMITED` | arXiv export API（curl，https） |
| 開始 | arXiv API（http） | 第一次用 http＋舊的 id regex，解析不到結果 | 改 https＋regex 後正常 |
| 全程 | `mcp__claude_ai_Groundlane__web_search` | 正常；provider 多數是 exa，tavily 回報 unavailable、brave 偶爾 unavailable | 不需要降級 |
| 全文 | arXiv HTML（curl） | 2504.05445 沒有 HTML 版 | 自動改抓 PDF＋pdftotext |
| 全文 | HTML 轉文字 | 第一版把 `<math>` 整段刪掉，數字不見（例如 Misleading ChartQA 的 40%／50%） | 改用 math 的 alttext 重新轉出全部 HTML |
| 非 arXiv 全文 | 作者頁／ACL Anthology／實驗室 PDF（curl） | 全部成功：Dow、Stasko、IGenBench、McNutt、Chartability、Draco 1、CompSketch、Murphy | — |

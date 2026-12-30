# evidence：AI 畫的資訊圖錯在哪（order 103）

查證日：2026-12-12。全文快取：scratchpad `e1/txt/`（arXiv HTML／PDF 轉文字，2026-12-09 研究時下載）、`dl/raiven.txt`、`dl/visedit.txt`、`dl/strict.txt`；本次逐條 grep 原文重核，不只信研究筆記。

## 逐條核對（正文主張 → 原文）

| 正文主張 | 來源 | 原文／數字 | 結果 |
|---|---|---|---|
| VisEval 兩千多題；GPT-4 matplotlib 當掉約 3%、畫錯約 21% | 2407.00981 Table 2 | 2,524 queries；GPT-4 Matplotlib Invalid 3.29%、Illegal 21.44%、Pass 75.27%；I2「selecting incorrect data columns and plotting inaccurate legends」 | ✓ |
| VisEval 試過 GPT-4V 判溢出，準確度不夠，改量邊界框 | 2407.00981 §layout check | 「GPT-4V's accuracy in this task was not sufficiently high…」「simulating a browser environment… size and position of visualization elements in SVG」 | ✓ |
| LIDA error rate 只量編譯／執行失敗 | 2303.02927 §4.1.1 | 「percentage of generated visualizations that result in code compilation errors」 | ✓ |
| LIDA 低強度改圖維持結構 | 2303.02927 | 「low strength parameter (0.25<strength<0.45)… faithful to the general structure」 | ✓ |
| Text2Vis GPT-4o 直接 26%、加回饋 42%；程式大多能執行 | 2507.19969 | 「87% code execution success… final pass rate of 26%」；「from 26% to 42%」（Answer + Code feedback） | ✓ |
| Raiven 對照組 ChatGPT 5.4／Claude Opus 4.6／Gemini 3.1 Pro；專家用自選工具（Claude Code、Cursor、Antigravity…）；Task 2 資料檔讀不進，工具捏造資料；Cursor 無真實資料、Antigravity 20 分鐘以上；「looked superficially correct…」 | 2604.10008 §benchmark、§user study、§8.3 | 「ChatGPT 5.4, Claude Opus 4.6, and Gemini 3.1 Pro」；「participants used their own preferred LLM-assisted tools… Claude web, Claude Code, Cursor, Antigravity, and Google Colab」；「VTI… several baseline systems failed to parse it… silently substituted fabricated or simulated datasets」；「spent over 20 minutes with Antigravity」；「In most cases, the output looked superficially correct, requiring active verification to detect.」 | ✓（正文寫「科學計算常用的體積資料檔（VTI 格式）」，對應原文「VTI being a standard volumetric data format」） |
| Raiven 模型只看 metadata、確定性編譯器；100 題；偏科學視覺化 | 2604.10008 abstract | 「LLM operates only on dataset metadata… deterministic compiler… D3 or VTK.js」「100-task benchmark」；系統統合 sci／info vis，user study 任務含體積資料 | ✓（「偏科學視覺化」依研究筆記與任務組成） |
| IGenBench 600 題、30 種、6 大類；是非題；Q-ACC／I-ACC 定義 | igenbench.txt | 「600 curated test cases spanning 30 infographic types」「Composition, Trend & Evolution, Categorical Comparison, Deviation & Gap, Correlation & Flow, and Bonus」 | ✓ |
| Nano Banana Pro 0.90／0.49；GPT-Image-1.5 I-ACC 0.12；資料完整度最弱 | igenbench Table 1 | Nanobanana-Pro 0.90/0.49；GPT-Image-1.5 0.55/0.12；Comp. 欄平均 0.21 最低 | ✓ |
| 評審 Gemini 2.5 Pro、與人工高度一致 | igenbench §5.3 | 「Gemini-2.5-Pro… Pearson correlation (r = 0.90)」（100 次 bootstrap、每次 25 題） | ✓（正文寫「抽樣比對」） |
| 受測模型為 2025 年底版本 | igenbench §5.1 | 引用年份皆 2025（Nanobanana-Pro (Google, 2025)、GPT-Image-1.5 (OpenAI Team, 2025)、Seedream 4.5） | ✓ |
| Paper2Poster：4o 生圖視覺最像、文字最亂 | 2505.21497 | 「4o-Image achieves the highest visual similarity, it also records the worst perplexity… noisy or incoherent text」 | ✓ |
| PosterAgent 渲染後 VLM 修；開源版多數指標贏 4o 多代理 | 2505.21497 | 「Painter–Commenter」；「outperform existing 4o-driven multi-agent systems across nearly all metrics」 | ✓ |
| LayerCanvas：SVG 管版面文字，diffusion 只美化非文字層 | 2610.18763 | 「text is rendered from preserved vector metadata」「Text nodes are kept outside the diffusion process entirely」 | ✓ |
| VisEditBench GPT-4o 迴圈 55.75%→67.99% | visedit.txt | 「Built on GPT-4o… from 55.75% to 67.99%」 | ✓（正文寫約 56%／68%） |
| STRICT 中文整體差、測 2025 年初模型 | strict.txt | 「For Chinese, the overall model performance remains poor」；語言 EN/FR/ZH，未區分繁簡 | ✓ |

## 產品／官方文件（2025–2026 一手，2026-12-12 重抓）

| 主張 | 來源 | 工具 | 原文 |
|---|---|---|---|
| Google Nano Banana Pro 限制：小字、拼字；資料圖要 verify | blog.google prompting-tips-nano-banana-pro（2025-11-20） | Groundlane web_fetch ✓ | 「Rendering small text, fine details, and producing accurate spellings may not work perfectly.」「Always verify the factual accuracy of data-driven visuals like diagrams and infographics.」 |
| Gemini 語言清單只有 zh-CN；先生文字再生圖；分層合成時文字另用 HTML／向量 | ai.google.dev/gemini-api/docs/image-generation（轉址到 aistudio.google.com/docs/image-generation） | Groundlane web_fetch ✓ | 「…ko-KR, pt-BR, ru-RU, ua-UA, vi-VN, zh-CN.」「first generate the text and then ask for an image with the text」「Render editable text separately… render HTML or vector text between layers.」 |
| OpenAI 限制：文字位置清晰度、結構化構圖；文件列 GPT-Image-2.5／2.6 | developers.openai.com/api/docs/guides/image-generation（platform.openai.com 轉址） | Groundlane web_fetch ✓ | 「Text Rendering: Although significantly improved, the model can still struggle with precise text placement and clarity.」「Composition Control: … difficulty placing elements precisely in structured or layout-sensitive compositions.」GPT-Image-2.6 Sunburst／Flare；GPT-Image-2.5 costs 段 |

## 程式碼範例
- Vega-Lite v5 schema、`yOffset` 通道（v5 起）、命令列 `vl2svg`（vega-lite 套件 bin）：依官方文件慣例；未在本 session 實跑。

## toolDegradation
| 工具 | 狀況 | 改用 |
|---|---|---|
| Groundlane web_fetch | 三個官方頁都正常（ToolSearch 載入後） | — |
| 論文全文 | 用研究階段 scratchpad 快取重核（arXiv／ACL 原文轉文字），未重新下載 | — |

## 刻意不寫
- 模型選型比價（範圍卡「不講」）；OpenAI 價格段不引用。
- Figma／Flourish／Canva AI 功能（order 104 範圍）。
- VLM 評審一致度細節、VisJudge（order 110）；發散收斂（order 111）。

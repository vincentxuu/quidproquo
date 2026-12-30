# 證據紀錄：字放哪裡：標註與圖例（order 30）

全文檔：scratchpad `segC/dl/stokes22.txt`、`segC/dl/bilingual.txt`（arXiv 2503.14965v1）、`ann/fr.txt`（Franconeri 2021 PDF）、`segC/dl/borkin16.txt`、`segC/dl/m24t6.txt`（Mayer 2024 Table 6）、`ann/bbc.Rmd`（BBC rcookbook 原始檔）。網頁：Nightingale（Forrest 2018 Pt.3）、Simply Statistics（Cox 2012）、Datawrapper 2022 以 Exa `web_fetch_exa` 讀全文（Groundlane MCP 當時 disconnected／connecting，降級）。

## Stokes, Setlur, Cogley, Satyanarayan, Hearst 2022（TVCG，arXiv 2208.01780v3）全文
- 樣本：MTurk 招 512 人，排除後 302 人；美國、英語流利、桌機。
- 刺激：9 張單變量折線圖（改自 Kim et al. 2021），x 軸年份、y 軸領域隨機取自 MassVis；虛構情境（"We also used fictional examples"）。
- 排序 Set A：no-text／title+1 annotation／annotation+（故事式多標註）／all-text 段落。Set B：title-only／title+1／title+2。
- 結果（偏好）："heavily annotated charts were not penalized. In fact, participants preferred the charts with the largest number of textual annotations"。VISUAL 組 annotation+ 平均名次 1.37；all-text 與 no-text 3.21、3.23。42 人（14%）在 Set A 把純文字排第一。
- 沒有量理解正確率：takeaway 是自由填寫後編碼（736 則），量的是 takeaway 的語意層級與是否 match 標註。
- 位置（H3）：L1 放軸旁 vs 標題 match 11.3x；L2 點 vs 標題 2.0x [1.00, 3.98]，原文寫 p = 0.485（與 CI 不一致，疑為 0.0485 筆誤）→ 正文不引這個數字；L3 標題最高（點 0.49x、trend 0.38x）；L4 點 vs 標題 1.9x [1.11, 3.22] p = 0.018 → 正文用這個。
- Guideline 3 原文："Content describing chart axes and encodings should be positioned by a relevant axis. Statistical or numerical information should be positioned by a relevant point. Perceptual content relating to patterns or trends should be positioned in the title. Any external information or context should be positioned by a relevant point."
- Guideline 2：描述軸與編碼的文字不會變成 takeaway；統計與外部脈絡會。Table 1：L1 takeaway 只有 48／736。
- 限制（原文 §6）：只有單變量折線、虛構例子、轉折明顯；文字措辭中性。
- 注意：Arunkumar 2025 討論段把 Stokes 寫成證明「annotation density and semantic content significantly influence comprehension accuracy」，這是誤述；正文不跟。

## Arunkumar, Padilla, Bryan 2025（CHI，arXiv 2503.14965v1）全文
- 樣本：1,096 名資工大學生（UAE 539 英＋阿拉伯語；India 557 英＋泰米爾語），排除後 507／516；學分報酬；約 58 分鐘。摘要的 n=557／539 是招募數。
- 六種圖（長條、圓餅、折線、地圖、散布、熱圖），題材取自 Economist／NYT／BBC，非爭議題。
- 理解量法：五個結論選真，三個對齊標註、兩個干擾項。作者限制："our structured comprehension tasks prioritized text-driven accuracy, potentially biasing results toward text-heavy formats."
- 結果：英文 no-text 與 title-only 正確率最低（平均 0.24），title+2A／3A 平均 0.63，全文字最高。非英語：標註量增加正確率上升，但 title+2A → title+3A 下降；全文字 Tamil 0.81、Arabic 0.86。L1–L4 語意層級對理解無顯著影響。
- 偏好：英文標註 title+3A 最受偏好；Tamil／Arabic 偏好全文字或 no-text，密集的 title+3A 排後。
- 建議 4：複雜圖在圖下／旁附段落摘要。
- 限制：只有兩組語言、大學 STEM 生、阿拉伯文未改右到左版面。中文未測。

## 其他
- Mayer 2024 Table 6：spatial contiguity d=0.82（9 個實驗；Mayer 實驗室中位數）。
- Schroeder & Cenkci 2018：原文付費，只讀到 TUM Clearinghouse 二手摘要（g=0.63，58 比較）→ 正文只說方向相同、只讀到摘要，不放數字。
- Franconeri et al. 2021（PSPI）全文：Fig. 13 直接標註 vs 色彩／形狀圖例；"one study found that people answered questions about data both faster and more accurately when the data were directly labeled in graphs compared with when there was a legend (Lohse, 1993)"；"instead of legends, use direct labels whenever possible"；例外 "if legends provide a way to index data values that labels cannot"。Lohse 1993 為轉引。
- Borkin 2016 全文："the elements that were refixated the most were the legend, table header row (often acting as a title), and title"；"fixated the longest were the paragraph, legend, and header row"。
- Chun 2020：⚪ 只讀到摘要（T&F 付費）："direct labeling offers no advantage over indirect labeling ... annotations on visualizations do no better to enhance comprehension than visualizations without them"。三張 NYT／WaPo／WSJ 新聞圖，樣本數不明。
- Milroy & Poulton 1979：⚪ 只讀摘要，正文不用。
- Li et al. 2025（CHI）✅（seg-D S42，firecrawl ACM PDF）："Data facts that support prior beliefs can exacerbate confirmation bias ... This effect is amplified when data facts are used in combination with visual annotations."（本次未重開全文，沿用 gap-closure 原文句。）
- Cox 2012 訪談：原句 "If you annotate three points in a scatterplot, I'm probably good" 與 "The annotation layer is critical" 核對。
- Datawrapper 2022：原句 "remove the color key and directly label"；"On mobile devices, the space is tighter, so the color key will be shown at the top"；"On mobile screens you can also hide the least important annotations, or move them below the visualization"。
- BBC rcookbook index.Rmd 第 351 行："Remove the legend to become one - it's better to label data directly with text annotations."；指引線 geom_curve colour "#555555"。
- Du Bois：Forrest 2018 Nightingale Pt.3 轉引 Elijah Meeks："Du Bois knows you cannot precisely compare the lengths of those diagonals and spirals, and so he writes the number to go along with them."（圖：City and Rural Population. 1890）。LOC 搜尋 API 被擋，連結用 Nightingale 文章。

## 例圖
- `public/images/posts/2026-12-10-infographic-annotation-legends/{legend-version,direct-label-version}{,-en}.svg`，由 `make-example-svgs.py` 產生，虛構資料。只做資料圖示例，未跑 infographic-design 的發散小稿＋Codex 互評流程。

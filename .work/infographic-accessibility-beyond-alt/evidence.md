# 查證紀錄：替代文字之外（order 31）

2026-12-10。全文下載到 scratchpad 後用 pdftotext／腳本抽句核對。

| 主張 | 來源（讀取） | 原文／核對 |
|---|---|---|
| 30 張新聞圖零 alt、零 desc | Jung 2021 arXiv 2108.03657（全文 PDF） | "we found no alt texts associated with the sampled visualizations (no alt attribute ... nor desc tag ...)" |
| 22 位視障者訪談；四步順序；template | 同上 | "interviewed 22 participants with visual impairments"；"chart type serves as a 'template' ..."；"Jan 3rd to Feb 3rd"；"English cluster ... orange cluster" |
| 2–8 句；超過六句 overwhelming | 同上 | "ranges from 2 to 8 sentences"；"once you get beyond six sentences, it gets to be a lot, and it can be overwhelming and confusing" |
| 不加形容詞 | 同上 | "Avoid decorating data (e.g., only 10%, very large gap) to maintain objectivity" |
| 先短後長 | 同上 | "place a brief description of the visualization first ..." |
| 全部受試者要資料；真表格；排序與表題 | 同上 | "All participants favored having access to the underlying data"；P14 "table navigation commands"；"sorted tables with the sorting criteria explicitly stated"；換欄念欄名 |
| alt 不能逐句讀 | 同上 | P15 "you can't read it sentence by sentence" |
| 只寫 x/y 與配色幾乎沒用；19/30 不要詮釋 | Lundgard 2022 arXiv 2110.04406（全文） | "*only* elaborated on x/y and color-coding are almost useless"；"63%, n=19 ... should not contain an author's subjective interpretations" |
| 約 3,400 則 alt、31% 寫趨勢 | Chintalapati 2022 arXiv 2209.13718（全文） | "nearly 3.4K pieces of valid alt text from 899 papers"；"only 31% contain information about major trends or comparisons" |
| 50 條、14 critical、清單、88%、0 failures、No table 例外、12px、9 年級 | Chartability 工作簿 chartability.github.io/POUR-CAF（HTML 全文） | 逐條 grep 確認 14 條 critical 名稱；"88% of audits failed"；"may be excluded if the chart title, summary, context, or annotations are sufficient"；"not smaller than 9pt/12px"；"reading grade level of 9 or lower"。論文版（EuroVis 2022）當時為 10 critical／45 條，正文以工作簿現行版為準 |
| 12 位低視能者、寧可看圖、圖例建議、全色盲者／user 3 對圖樣的不同看法 | Alcaraz-Martínez 2024（Springer 全文經 r.jina.ai） | "12 users were tested"；"users prefer to solve tasks using the chart, even if it is not accessible, instead of using the data table"；Insight (f)；"I prefer colors than textures or patterns" (user 3)；achromatopsia 受試者覺得圖樣有用 |
| 模擬器抓不到讀圖困難；冗餘編碼缺少時也出錯；18 人訪談 | Hue-Man（Jiang, Arunkumar, Bryan）作者頁 PDF 全文 | "simulations capture directional perceptual shifts but fail to reflect the interpretive breakdowns and emotional work"；"when redundant encoding or layout scaffolding is missing"；97／67+64／18 |
| 台灣男 3.46%、女 0.14%，高雄小一到國一 | Kuo 2023 MDPI（全文經 r.jina.ai，研究筆記原標 🟡，本次補讀全文） | "Grade 1 to Grade 7 school students in Kaohsiung comprised 98,202 male ...  CVD was observed in 3400 males (3.46%) and 132 females (0.14%)" |
| MATCHA 29.17→55.00；LV/ND；缺 y 標籤 0.722 最低；faithfully reproduce；只用 Gemini 2.5 Flash | Kahn 2026 ACL Anthology PDF 全文 | 表格與正文逐字對上；比較條件是 baseline prompt vs optimized prompt＋互動 Q&A，正文已寫明 |
| BBC 前後例、all the information、HTML table、designers must create | BBC GEL Complex images（HTML 全文） | 逐字對上（例文 Scotland >300、Sweden 80、Lithuania 30、UK 75） |
| 兩段式 | W3C WAI Complex Images 教學（HTML） | "a two-part text alternative is required. The first part is the short description ... The second part is the long description" |
| WCAG 1.1.1、1.4.1、1.4.3、1.4.11 | W3C TR WCAG22（HTML） | 1.1.1 "text alternative that serves the equivalent purpose"；1.4.1 "Color is not used as the only visual means"；1.4.3 4.5:1；1.4.11 3:1 Graphical Objects |
| 台灣規範：115-05-29 修正、115-11-30 生效、參考 WCAG 2.2、用語釋義 29、HM1110103E | 行政院公報 PDF（全文）＋law.moda.gov.tw 法規頁（Keenable 搜尋結果全文段） | 生效日在法規頁「修正『網站無障礙規範』，並自中華民國一百十五年十一月三十日生效」；公報 PDF 內附件三列 WCAG 2.2、用語釋義 29 原句、HM1110103E 原句 |

工具：Groundlane MCP 本 session 斷線／連線中（web_search 回 still connecting）→ 改 curl 直接抓 PDF/HTML、Keenable keyless 搜尋、r.jina.ai 讀 Springer 與 MDPI。

未用：Birch 2012（歐洲男性 8%，只讀摘要）— 正文已刪去該對照數字。

# 資訊圖表設計系列：跨篇一致性核對（2026-12-11）

範圍：`src/content/posts/design/2026-12-10-infographic-*.md` 17 篇新稿（中英），order 0、1 只當參照不改。
權威來源：`.work/infographic-<slug>/evidence.md`＋論文導讀篇（order 2、3、5、7）。有爭議的 Saket 2019 另抓 arXiv 1709.08546 全文核對。
抽取方式：腳本以「拉丁姓氏（＋共同作者／等人）＋年份」比對 zh 正文逐句，抽出句中數字與樣本，表在文末；另用 25 字 n-gram 掃跨篇重複段、用標題比對掃〈〉與英文引號內的篇名。

## 發現與修正

### 1. 同一研究跨篇矛盾

| # | 研究 | 矛盾 | 依據 | 修正 |
|---|---|---|---|---|
| 1-1 | Ajani 2021 Declutter and Focus | order 23 寫聚焦版＝強調色＋「結論標題」＋標註；order 19 寫標題改寫在部分圖屬於去雜訊步驟，聚焦版只有強調色＋一句標註 | order 19 evidence.md 第 11 行「研究筆記更正」 | order 23 中英改成「強調色＋一句說出結論的標註」「顏色是和那句標註一起測的」 |
| 1-2 | Saket 2019 | order 5（導讀）寫圓餅只在看相關、看分布落後，列 4 種相當的任務；order 15 寫七種相當、相關／異常／分布三種較差 | 論文原句："comparably as accurate and fast as Bar Chart and Table for Retrieve, Range, Order, Filter, Extremum, Derived and Cluster tasks, it is less accurate for Correlation, Anomalies and Distribution tasks"（arXiv 全文 L754–757） | order 5 中英正文改為七種任務、補「找異常」；對照表該列改為「看相關、找異常、看分布」。order 15 原文正確不動 |
| 1-3 | Kim & Heer 2018 | order 4 寫點大小在彙總任務「反而表現好」；order 5 寫「跟位置差不多好」 | order 5 為導讀 | order 4 中英改為「卻跟位置差不多好」 |

核對後一致、不改：Borkin 2016（33 人／平均 22.9 歲 vs 約 23 歲；標題最常被看與描述）、Kong 2018／2019（77%、80–89% 中立、133 對 68）、Cleveland & McGill 排序文字、Heer & Bostock 重做、Davis 2024、Lee 2026（面積與色相跳出率最高）、Mairena（模糊最醒目、顏色最不醒目）、Stokes 2022（302 人、趨勢放標題）、Kuo 2023（3.46%／0.14%）、Jiang 2025 Hue-Man（18 人訪談）、Katsarava 2025、Zacks & Tversky 1999、Baker 2018（48 篇）。

### 2. 主題篇講了導讀篇的實驗細節

| # | 篇 | 段落 | 修正 |
|---|---|---|---|
| 2-1 | order 4 task-before-form | Saket（180 人）、Kim & Heer（1,920 人、12 種編碼）、Davis（109 人、十三萬筆）的樣本與設計，order 5 已講 | 中英刪樣本數與設計，只留結論；開頭的「系列後面有一篇論文導讀」改成篇名〈「位置比角度準」怎麼量出來的〉，並說明後續研究細節也在那篇 |
| 2-2 | order 15 pie-3d-area | C&M 一句結論後只寫「系列裡有一篇專門的論文導讀」，沒篇名 | 中英補篇名〈「位置比角度準」怎麼量出來的〉 |
| 2-3 | order 24 conclusion-titles | Borkin 2016 一句結論後寫「專講 Borkin 兩篇記憶度論文的導讀」，沒篇名 | 中英補篇名〈好記的圖長什麼樣〉 |
| 2-4 | order 30 annotation-legends | Borkin 2016 一句結論，沒篇名 | 中英補「這項實驗見系列的論文導讀〈好記的圖長什麼樣〉」 |

判斷不算違規：order 24 詳述 Kong 2018／2019、order 30 詳述 Stokes 2022 與 Arunkumar 2025、order 12 詳述 Meyer 1997 與 Katsarava 2025——這些研究沒有論文導讀篇，主題篇就是它們的主場。order 15 的 Saket 兩句（圓餅專屬結論）與 Heer & Bostock 一句保留。

### 3. 跨篇大段重複

| # | 篇 | 重複內容 | 修正 |
|---|---|---|---|
| 3-1 | order 23 color-decisions ↔ order 31 accessibility-beyond-alt | Kuo 2023 盛行率＋Jiang 2025 模擬器研究，兩篇各一整段、內容幾乎相同 | 主場留在 order 23 決定四；order 31 中英壓成兩句結論＋「見系列〈配色的五個決定〉的決定四」 |

n-gram 掃描其餘命中都是參考資料條目、`<details>` 樣板與 SVG 標記，不算重複內容。Kong 2019 在 order 2（一段）與 24（一節）都有，篇幅與角度不同，保留。

### 4. 篇名寫錯（以 frontmatter title 為準）

| # | 出現處 | 原寫法 | 改為 |
|---|---|---|---|
| 4-1 | order 19 ×2、26、27、30 ×2（zh） | 〈標題要寫結論嗎〉 | 〈圖表標題要寫結論嗎〉 |
| 4-2 | order 19 en ×2 | "Should the Title State the Conclusion?" | "Should a Chart Title State the Conclusion?" |
| 4-3 | order 24、27（zh） | 〈投影片標題寫一句結論：assertion–evidence 的證據〉 | 〈投影片標題寫一句結論：assertion–evidence 的實驗、反證與改稿做法〉 |
| 4-4 | order 24 en | "Slide titles as one-sentence conclusions: the evidence for assertion–evidence" | "Write the Slide Title as a Conclusion: The Assertion–Evidence Experiments, the Counter-Evidence, and How to Revise a Deck" |
| 4-5 | order 24、31（zh） | 〈字放哪裡：標註與圖例〉 | 〈字放哪裡：直接標註、圖例、指引線與標註量〉 |
| 4-6 | order 24 en、31 en | "Where text goes: annotations and legends"／"Where the Words Go: Annotations and Legends" | "Where the Words Go: Direct Labels, Legends, Leader Lines and How Much to Annotate" |
| 4-7 | order 5 en | "Write Down the Reader's Judgment, Then Choose the Form" | "Write Down the Reader's Judgment Before Choosing a Form" |
| 4-8 | order 24 en 結尾 | 系列總覽、第 1 篇連到中文版 slug | 改連 `-en` 版 |

這些舊篇名多半沿用規劃表與 order 0 總覽的暫定名；order 0 已上線，依指示未改（總覽 L100–102 仍是舊名，待決定是否另開一次更新）。

## 修改檔案

zh＋en 各一：order 4、5、15、19、23、24、30、31；只改 zh：order 26、27。

## 抽取表（修正後重跑）

| 研究 | 篇（order） | 數字／樣本 | 結論句（節錄） |
|---|---|---|---|
| Borkin 2016 | 1 -click-remember-understand |  | 一項用眼動儀記錄的追蹤研究發現，有標題的圖，標題是最常被描述的元素（[Borkin 等人 2016]）。 |
| Borkin 2016 | 2 -borkin-memorability |  | [Borkin 2016] 結論引了溝通學者 Jean-Luc Doumont 的話：要讓人理解，"we must first get them to pay attention"。 |
| Borkin 2016 | 2 -borkin-memorability |  | 想得起訊息 ／ 說得出主題和一句結論 ／ 自由回想，評描述品質 ／ Borkin 2016；標題、訊息冗餘有利 |
| Borkin 2016 | 2 -borkin-memorability | 0.35 | 這組題目分數和 Borkin 2016 的描述品質，相關只有 0.35，兩種量法抓到的不太是同一件事。 |
| Borkin 2016 | 2 -borkin-memorability | 33 位 | ** 這次換成實驗室（[Borkin 等人 2016]），從劍橋與波士頓當地招募 33 位受試者，平均年齡約 23 歲。 |
| Borkin 2016 | 2 -borkin-memorability | 393 張, 33 人, 2.9, 10 秒, 2 秒, 59%, 46%, 1.90, 1.30, 1 秒, 0.34 | Borkin 2016 ／ 同一批 393 張目標圖＋393 張新圖 ／ 波士頓一帶 33 人，平均 22.9 歲 ／ 記住 10 秒、辨認 2 秒、回想共 20 分鐘 ／ 眼動、辨認、模糊圖上的自由描述 ／ 有標題時 59% 被看、46% 被寫進描述；有標題描述品質 1.90 對 1.30；1 秒記憶分數與描述品質相關 0.34 |
| Borkin 2016 | 24 -conclusion-titles |  | 讀者回憶一張圖時，最常講出來的元素是標題（[Borkin 等人 2016]）。 |
| Borkin 2016 | 30 -annotation-legends |  | 眼動研究也看得到這個成本：[Borkin 等人 2016] 記錄讀者看圖的過程，圖例是被回頭重看最多次的元素之一（這項實驗見系列的論文導讀〈好記的圖長什麼樣〉）。 |
| Cleveland 1984 | 3 -kosara-haroz-replication |  | 視覺化的經典結論裡，被認真重做過的仍是少數；在那份盤點裡，被重做最多次的是 Cleveland 與 McGill 1984 年的圖形感知實驗。 |
| Cleveland 1984 | 4 -task-before-form |  | 它來自 [Cleveland 與 McGill 1984 年的實驗]，受試者判斷「小的是大的幾 %」；[Heer 與 Bostock 2010 年]用線上受試者重做，大致的排序還在。 |
| Cleveland 1984 | 5 -cleveland-mcgill-heer-bostock | 1984 位, 54 人, 51 人 | Cleveland & McGill 1984 位置對角度 ／ 受試者 ／ 54 人參加，51 人納入分析 |
| Cleveland 1984 | 5 -cleveland-mcgill-heer-bostock | 1984 位, 55 人, 51 人 | Cleveland & McGill 1984 位置對長度 ／ 受試者 ／ 55 人參加，51 人納入分析 |
| Cleveland 1984 | 15 -pie-3d-area |  | 反對圓餅的理由，多半追溯到 [Cleveland 與 McGill 1984 年的圖形知覺研究]。 |
| Heer 2010 | 3 -kosara-haroz-replication |  | [Heer 與 Bostock 2010] 就是這樣做的。 |
| Heer 2010 | 4 -task-before-form |  | 它來自 [Cleveland 與 McGill 1984 年的實驗]，受試者判斷「小的是大的幾 %」；[Heer 與 Bostock 2010 年]用線上受試者重做，大致的排序還在。 |
| Heer 2010 | 5 -cleveland-mcgill-heer-bostock |  | Heer & Bostock 2010 圖高與格線 ／ 條件 ／ 圖高 40、80、160、320 像素；格線每 10、20、50、100 單位一條 |
| Heer 2010 | 5 -cleveland-mcgill-heer-bostock | 10 張, 70 個, 50 人, 0.05 | Heer & Bostock 2010 比例判斷 ／ 規格 ／ 380×380 像素；7 種判斷 × 10 張圖 = 70 個任務；每張 50 人；每次判斷 0.05 美元 |
| Heer 2010 | 5 -cleveland-mcgill-heer-bostock | 186 名, 7.77, 42 秒 | Heer & Bostock 2010 成本 ／ 全部實驗 ／ 186 名受試者；花費 367.77 美元，同規模實驗室研究估計 2,190 美元；反應時間中位數 42 秒 |
| Heer 2010 | 15 -pie-3d-area |  | 這跟 [Heer 與 Bostock 2010] 的發現一致：比較矩形面積時，正方形最難判斷，作者推測讀者是拿邊長來代替面積。 |
| Borkin 2013 | 0 -design-series-intro |  | - 延伸：Borkin 2013／2016 的記憶度研究、Kosara & Haroz 2018 談「研究顯示」能信幾分 |
| Borkin 2013 | 1 -click-remember-understand |  | 系列接下來會先讀 Borkin 2013 與 2016 兩篇記憶度論文的實驗細節，再談「研究顯示」這四個字能信幾分，然後才進入怎麼選圖。 |
| Borkin 2013 | 1 -click-remember-understand |  | 談圖表記憶最常被引用的是 [Borkin 等人 2013 年的記憶度研究]。 |
| Borkin 2013 | 2 -borkin-memorability |  | ** 研究團隊（[Borkin 等人 2013]）從政府與世界組織報告、新聞媒體、資訊圖表網站 Visual.ly、科學期刊爬了幾千張真實的圖，留下單一面板的圖建成圖庫。 |
| Borkin 2013 | 2 -borkin-memorability |  | 」這句話常追溯到 Michelle Borkin 等人 2013 年發表在 IEEE 視覺化年會的論文〈[What Makes a Visualization Memorable?]〉。 |
| Borkin 2013 | 2 -borkin-memorability | 1 秒 | 和 Borkin 2013 放在一起看，重疊的是物件和多顏色：這兩項讓圖在 1 秒內好認，也讓讀者把圖當成一張圖像，而不是一份資料。 |
| Borkin 2013 | 2 -borkin-memorability | 1 秒, 2 秒 | 認得 ／ 再看到時知道看過 ／ 1 秒到 2 秒辨認測驗 ／ Borkin 2013；物件、色彩、少見圖型有利 |
| Borkin 2013 | 2 -borkin-memorability | 5,693 張, 2,070 張, 410 張, 17 張, 261 人, 1 秒, 1.4 秒, 55%, 67.5%, 53.6%, 0.81 | Borkin 2013 ／ 爬 5,693 張，2,070 張單一面板，410 張目標圖（剔除 17 張長寬比過大） ／ MTurk 261 人，16–66 歲 ／ 1 秒，間隔 1.4 秒 ／ 辨認重複出現的圖 ／ 平均命中率 55%（場景照片 67.5%、人臉 53.6%）；兩半受試者排名相關 0.81 |
| Kong 2019 | 1 -click-remember-understand |  | 有實驗故意讓標題和圖講不同的事（[Kong、Liu 與 Karahalios 2019]）。 |
| Kong 2019 | 2 -borkin-memorability |  | [Kong、Liu 與 Karahalios 2019] 故意讓標題和圖講不同的事：例如圖強調美國軍費的金額一路上升，標題卻寫軍費佔 GDP 的比例在下降。 |
| Kong 2019 | 2 -borkin-memorability |  | 後來的 Kong 2019 和 VisRecall 也都看到標題的影響力。 |
| Kong 2019 | 24 -conclusion-titles |  | 隔年同一組研究者把偏差加大（[Kong、Liu 與 Karahalios 2019]）。 |
| Ajani 2021 | 19 -focus-over-declutter |  | [Ajani 等人 2021 年的 Declutter and Focus]（[TVCG]）用的六張圖改編自 Cole Nussbaumer Knaflic 的《Storytelling with Data》，Knaflic 本人也是共同作者。 |
| Ajani 2021 | 23 -color-decisions |  | [Ajani 等人 2021] 比較雜亂版、去雜訊版、去雜訊加聚焦版。 |
| Arunkumar 2023 | 1 -click-remember-understand |  | 讀者會把一張圖當成「圖像」或「資訊」來記（[Arunkumar 等人 2023]）。 |
| Arunkumar 2023 | 2 -borkin-memorability |  | [Arunkumar 等人 2023] 換了一個角度。 |
| Franconeri 2021 | 19 -focus-over-declutter |  | [Franconeri 等人 2021 年的綜述]整理之後的結論是：去雜訊能不能讓人覺得比較好看，證據好壞參半；能不能讓人讀得更快更準，幾乎沒有證據。 |
| Franconeri 2021 | 30 -annotation-legends |  | Franconeri 等人 2021 年的[資料視覺化溝通綜述]用一張示範圖說明這個成本。 |
| Jiang 2025 | 23 -color-decisions | 18 人 | [Jiang 等人 2025 的 Hue-Man 研究]讓正常色覺者看模擬版、讓確診的色覺異常者看原版，再訪談 18 人。 |
| Jiang 2025 | 31 -accessibility-beyond-alt |  | 很多人會用色盲模擬器檢查配色，但模擬器抓得到「顏色往哪個方向偏」，抓不到真實讀者讀圖時卡住的地方（[Jiang、Arunkumar 與 Bryan 2025]）。 |
| Katsarava 2025 | 4 -task-before-form |  | ** 讀者要判斷趨勢時，[Katsarava 與 Gaschler 2025] 的實驗發現圖和表的正確率沒有顯著差別，但看圖的人答得較快，也比較有信心。 |
| Katsarava 2025 | 4 -task-before-form |  | 看趨勢 ／ 折線，線尾標名稱 ／ 分組長條、原始表格 ／ 長條被讀成個別比較（Zacks & Tversky 1999）；表格較慢（Katsarava 2025） |
| Katsarava 2025 | 12 -when-to-use-tables |  | ### Katsarava & Gaschler 2025：判斷走向，圖較快、較有把握 |
| Kuo 2023 | 23 -color-decisions | 3.46%, 0.14% | [Kuo 等人 2023] 分析高雄國小到國一學生的色覺篩檢，男生紅綠色覺異常的比例是 3.46%，女生 0.14%。 |
| Kuo 2023 | 31 -accessibility-beyond-alt | 30 人, 1 人 | 台灣男性大約每 30 人有 1 人分不清紅綠（[Kuo 等人 2023]），讀者以男性為主的技術文章，紅綠配色的圖幾乎一定有人讀不出來。 |
| Saket 2019 | 4 -task-before-form |  | ** [Saket、Endert 與 Demiralp 2019] 比較表格、長條、折線、散佈圖、圓餅在十種任務上的表現。 |
| Saket 2019 | 4 -task-before-form |  | 找異常 ／ 點圖或散佈圖 ／ 長表格 ／ 散佈圖找異常又準又快（Saket 2019）；長表格要逐列掃 |
| Saket 2019 | 4 -task-before-form |  | 讀值：某一個是多少 ／ 表格，或在圖上直接標數字 ／ 沒標數字的折線 ／ 從折線讀單點精確值最吃虧（Saket 2019） |
| Saket 2019 | 15 -pie-3d-area |  | [Saket、Endert 與 Demiralp 2019] 讓受試者用五種圖做十種任務，結果是看任務。 |
| Saket 2019 | 15 -pie-3d-area |  | 部分占整體時圓餅、甜甜圈、長條一樣準 ／ :green-circle: 有實驗，而且多篇方向一致（Hill 2025、Bailey 與 Gleicher 2025、Saket 等人 2019）；Hill 的樣本小且都是同一個碩士班 |
| Stokes 2022 | 24 -conclusion-titles |  | 圖只有一個明顯重點，你要讀者帶走它（報告、技術文章配圖） ／ 結論句：寫出變數、方向，最好有一個數字 ／ 「新版 API 的 p95 延遲從 420 降到 180 毫秒」 ／ Stokes 2022：趨勢放標題最常被帶走；Wanzer 2021：讀者較省力 |
| Stokes 2022 | 24 -conclusion-titles |  | 描述趨勢的那一句放在標題時，最常出現在讀者寫下的重點裡；描述座標軸的那一句放在標題，很少被寫成重點（[Stokes 等人 2022]）。 |
| Stokes 2022 | 30 -annotation-legends |  | 那個研究（Stokes 2022）量的是偏好排名，沒有量答題正確率。 |
| Stokes 2022 | 30 -annotation-legends | 302 名, 9 張 | [Stokes 等人 2022] 請 302 名美國線上受試者看 9 張虛構的折線圖，每張圖的標題或標註寫了不同層次的內容，看完再寫下自己記住的重點。 |
| Academy 2025 | 32 -misleading-chart-regulation |  | [Prosperi Academy（2025）] ／ 投資教學 app 廣告：帳戶餘額不斷往上跳的畫面與圖 ／ 業者說那是模擬資料，但廣告沒說清楚是虛構的；畫面裡只有賺錢的交易，沒有賠錢的 |
| Alcaraz-Martínez 2024 | 31 -accessibility-beyond-alt | 12 位 | [Alcaraz-Martínez 等人 2024 年]請 12 位低視能者用兩種版本做同樣的讀圖任務。 |
| Angerbauer 2022 | 23 -color-decisions | 60% | [Angerbauer 等人 2022] 把上千張視覺化論文的圖模擬成四種色覺異常，請群眾評分，約 60% 被評為可讀。 |
| Arunkumar 2025 | 30 -annotation-legends |  | 測了正確率的是 [Arunkumar、Padilla 與 Bryan 2025]。 |
| BDET 2020 | 13 -table-typesetting |  | - Li, N., Huang, J., Cheng, G., & Du, Z. (2020). [Research on the Influence of Information Alignment on the Performance of Human-Computer Interaction]. BDET 2020, ACM. |
| BELIV 2018 | 3 -kosara-haroz-replication |  | - Kosara, R., & Haroz, S. (2018). [Skipping the Replication Crisis in Visualization: Threats to Study Validity and How to Address Them]. *BELIV 2018*（IEEE VIS workshop）,  |
| BELIV 2024 | 3 -kosara-haroz-replication |  | - Besançon, L., Nosek, B. A., Haven, T., Meyer, M., Dunne, C., & Ghoniem, M. (2024). [Merits and Limits of Preregistration for Visualization Research]. *BELIV 2024*. |
| BELIV 2024 | 3 -kosara-haroz-replication |  | - Isenberg, T. (2024). [The State of Reproducibility Stamps for Visualization Research Papers]. *BELIV 2024*.（談程式碼能否重現論文結果，與重做人類受試實驗是不同層次） |
| Bae 2014 | 19 -focus-over-declutter |  | ** [Bae 與 Watson 2014 年]請受試者看一張有多層分組的圖，再用資料夾把自己看到的層級重建出來。 |
| Bailey 2025 | 15 -pie-3d-area |  | [Bailey 與 Gleicher 2025] 比較圓餅和百分比堆疊長條，兩種圖型之間沒有顯著差異。 |
| Bailey 2025 | 15 -pie-3d-area |  | 部分占整體時圓餅、甜甜圈、長條一樣準 ／ :green-circle: 有實驗，而且多篇方向一致（Hill 2025、Bailey 與 Gleicher 2025、Saket 等人 2019）；Hill 的樣本小且都是同一個碩士班 |
| Baker 2018 | 26 -assertion-evidence-slides | 48 個 | [Baker 等人 2018 年的統合分析]整合了 48 個研究，比較「用 PowerPoint 教」和「傳統教法」。 |
| Bateman 2010 | 3 -kosara-haroz-replication |  | ** Bateman 等人 2010 年的〈[Useful Junk?]〉發現加插畫的圖表比較好記。 |
| Bateman 2010 | 3 -kosara-haroz-replication |  | **情境一：** 一篇設計文章寫「研究證明，加上插圖的圖表讓人記得更久」，連到 Bateman 2010。 |
| Bateman 2010 | 3 -kosara-haroz-replication |  | 只有一個研究，可能是統計僥倖或做法造成的 ／ Bateman 2010「加插畫的圖表更好記」，別的團隊四次重做只部分成立；其中一次改成受試者自己用線上表單作答，描述與回憶的差異都不顯著 ／ 寫成「一個研究發現」，不寫成規則 |
| Bearfield 2023 | 19 -focus-over-declutter |  | ** [Xiong Bearfield 等人 2023 年]請讀者看分組長條圖，寫下第一個想到的結論。 |
| BitMEX 2019 | 32 -misleading-chart-regulation |  | [BitMEX（2019）] ／ 全國性報紙跨頁廣告：比特幣十年價格，縱軸用對數刻度 ／ 對數刻度本身是正當的畫法，但一般報紙讀者沒有專業知識、圖旁也沒解釋，會把 2017 年初約 1,000 美元衝到 14,000、到 2019 年初又跌回 4,000 的劇烈波動，讀成高點之後的溫和下滑 |
| Bland 2024 | 26 -assertion-evidence-slides |  | [Bland 等人 2024] 照多媒體學習原則重做一所醫學院的藥理課投影片：用圖示和流程圖取代文字、相關比較放同一張、整套課程配色一致。 |
| Buljan 2018 | 1 -click-remember-understand |  | - **理解**：克羅埃西亞一組研究者做了三個平行試驗，比較資訊圖表和文字版研究摘要（[Buljan 等人 2018]）。 |
| Bullion 2017 | 32 -misleading-chart-regulation | 29.7% | [Direct Bullion（2017）] ／ 黃金商電視廣告：「2016 年漲 29.7%」，配一條一路向上的折線 ／ 29.7% 有資料支持，成立的是那條線：金價 7 月就見頂回落，線卻一直往上。 |
| Burns 2021 | 15 -pie-3d-area |  | [Burns 等人 2021] 比較用重複圖示計數的版本和用幾何面積的版本，讀者擷取資訊和產生洞見的準確度整體沒有差異。 |
| CAIB 2003 | 27 -tufte-powerpoint-columbia |  | CAIB 2003 ／ 用投影片取代技術報告；資訊在層級間流失 ／ 決策要有書面技術報告 |
| Chapman 2019 | 1 -click-remember-understand |  | 一本外科期刊把新論文隨機分成三種推文方式（[Chapman 等人 2019]）。 |
| Chintalapati 2022 | 31 -accessibility-beyond-alt | 31% | [Chintalapati 等人 2022 年]分析 HCI 論文裡約 3,400 則替代文字，只有 31% 提到主要趨勢或比較。 |
| Chun 2020 | 30 -annotation-legends |  | Chun 2020 拿三家美國大報的三張新聞圖做線上實驗，[結論是直接標註沒有比圖例好]。 |
| Crameri 2020 | 23 -color-decisions | 8% | 常見的「8%」是 [Crameri 等人 2020] 這類文章引用的全球估計，Kuo 等人在文中指出它接近白人男性的比例。 |
| Datawrapper 2019 | 4 -task-before-form |  | 查自己那一列 ／ 可排序、可搜尋的表格 ／ 任何圖 ／ 讀者只看自己那一列（Datawrapper 2019） |
| Davis 2024 | 4 -task-before-form |  | [Davis 等人 2024] 重做 Cleveland 與 McGill 的比較任務、替每個人分別估計，發現有些人的準確度排序和經典排序明顯不同。 |
| Doumont 2005 | 27 -tufte-powerpoint-columbia |  | **[Doumont 2005]**（《Technical Communication》期刊）。 |
| Enders 2008 | 13 -table-typesetting | 1,200 名 | Enders 2008 研究三（同上文） ／ 約 1,200 名澳洲成人看六種樣式，排出最好讀的 ／ 單色隔列斑馬紋最多人選第一，也最少人選最差；兩色交替意見分歧 |
| Enders 2008 | 13 -table-typesetting | 15 秒, 8 題, 3 題 | [Enders 2008 研究二] ／ 每題限 15 秒、表格較長可能要捲動，比較素面、加線、斑馬紋 ／ 8 題裡 3 題斑馬紋正確率較高，其餘沒差 |
| Enders 2008 | 13 -table-typesetting | 6 題, 1 題 | [Enders 2008 研究一] ／ 線上查表回答 6 題，不限時 ／ 正確率沒差；只有 1 題斑馬紋明顯較快；最多人偏好斑馬紋 |
| Farkas 2006 | 27 -tufte-powerpoint-columbia |  | **[Farkas 2006]**（《Information Design Journal》）。 |
| Garner 2011 | 26 -assertion-evidence-slides |  | [Garner 等人 2011]（研討會論文） ／ 55 對 56 ／ 約一半有圖，沒有動畫 ／ 申論題總分不顯著；隔週的選擇題，作者挑出三題合計才顯著 |
| Garner 2013 | 26 -assertion-evidence-slides |  | [Garner 與 Alley 2013 年的論文]把兩種投影片並排定義： |
| Garner 2013 | 26 -assertion-evidence-slides |  | 他們建議把時間花在照多媒體學習原則設計投影片，舉的例子正是 Garner 與 Alley 2013。 |
| Garner 2013 | 26 -assertion-evidence-slides | 64%, 0.8, 0.9 | [Garner 與 Alley 2013]（期刊論文） ／ 51 對 59 ／ 64% 有圖，沒有動畫 ／ 申論題與一週多後的測驗，效果量都在 0.8 到 0.9（Cohen's d），依慣例算是大的差距 |
| Gelman 2002 | 12 -when-to-use-tables |  | Gelman 等人 2002 建議，同時需要精確值和關係時，把數值當成標籤寫在圖上。 |
| Gelman 2002 | 12 -when-to-use-tables |  | [Gelman 等人 2002 年的論文]轉述了 Meyer 等人 1999 年後續論文的看法：資料太小、題目沒有用到圖把資料組織起來的優勢，所以表格占了便宜。 |
| Gelman 2011 | 12 -when-to-use-tables |  | ## Gelman 2011 是反諷，別引錯 |
| Gillan 1994 | 19 -focus-over-declutter |  | 也有的發現刪掉刻度讓人算平均略快，刪掉其他元素反而變慢（Gillan 與 Richman 1994）。 |
| Group 2005 | 27 -tufte-powerpoint-columbia |  | Return to Flight Task Group 2005（Tufte 轉引） ／ 決策理由只存在投影片和電子郵件裡 ／ 投影片可以用來報告，正式文件要另外寫 |
| Harrison 2015 | 1 -click-remember-understand |  | 請受試者替資訊圖表的吸引力評分，讀者在 500 毫秒內就形成穩定的判斷，主要看色彩和視覺複雜度（[Harrison 等人 2015]）。 |
| Harrower 2003 | 23 -color-decisions |  | ColorBrewer 自己也說明，它的色盲標示是依理論和一位紅綠色覺異常者的評估做的，作者希望有更完整的測試（[Harrower 與 Brewer 2003]）。 |
| Healey 2012 | 19 -focus-over-declutter |  | ** [Healey 與 Enns 2012 年的綜述]整理：在一大群元素裡，只靠一個特徵（顏色不同、大小不同）就分得出的目標，約 200–250 毫秒內就能找到。 |
| Hill 2025 | 15 -pie-3d-area |  | [Hill 與 Imokhai 2025] 給受試者看兩個大小不同的圖形，問「A 是 100，B 是多少」，再從答案推回他們用的是高度還是面積。 |
| Hill 2025 | 15 -pie-3d-area |  | 排序或比較接近的值時長條較好 ／ :green-circle: 有實驗（Hill 2025，作者說與更早的排序研究一致） |
| Hill 2025 | 15 -pie-3d-area |  | 部分占整體時圓餅、甜甜圈、長條一樣準 ／ :green-circle: 有實驗，而且多篇方向一致（Hill 2025、Bailey 與 Gleicher 2025、Saket 等人 2019）；Hill 的樣本小且都是同一個碩士班 |
| Hill 2025 | 15 -pie-3d-area |  | 面積與人形圖示有一半讀者看高度 ／ :green-circle: 有實驗（Hill 與 Imokhai 2025），目前只有這一篇 |
| Hill 2025 | 15 -pie-3d-area | 3 個 | Hill 2025 發現，問「A 和 B 哪塊比較大」而兩塊只差不到 3 個百分點時，讀者用長條答得明顯比圓餅和甜甜圈精確。 |
| Hill 2025 | 15 -pie-3d-area | 42 名 | [Hill 2025〈Are pie charts evil?〉]找了 42 名商業分析碩士生，用眼動儀記錄他們讀長條、圓餅、甜甜圈。 |
| Inbar 2007 | 19 -focus-over-declutter |  | 同一篇綜述轉引的研究裡，有的發現受試者反而偏好比較不極簡的版本（Inbar 等人 2007）。 |
| Ji 2024 | 13 -table-typesetting |  | [Ji、Perin、Nacenta 2024] ／ 實驗室眼動追蹤，四種任務 ／ 查單一格的值、比較兩列的比例差，斑馬紋都較快，幅度約一成；找最大值沒幫助 |
| Kahn 2026 | 31 -accessibility-beyond-alt |  | [Kahn 等人 2026 年的 MATCHA] 請螢幕閱讀器使用者（自認低視能或神經多樣，不是全盲）讀 AI 產生的圖表摘要再答題。 |
| Kaplan 2011 | 27 -tufte-powerpoint-columbia |  | **[Kaplan 2011]**（《Organization Science》）。 |
| Kim 2018 | 4 -task-before-form |  | ** [Kim 與 Heer 2018] 發現，用顏色區分類別的散佈圖，比較個別資料點時表現好；類別一多、要比較各類平均時就表現差。 |
| Kim 2018 | 4 -task-before-form |  | 看整體：各類平均或分布 ／ 先算好平均再畫，或每類一小張圖 ／ 類別很多、只靠顏色區分的散佈圖 ／ 類別一多，讀者看不出各類平均（Kim & Heer 2018） |
| Kim 2021 | 24 -conclusion-titles |  | 你要講的重點在圖上不顯眼 ／ 先改圖：裁切範圍、加強調色、加標註，讓它變顯眼，再寫結論 ／ 把 2009 年的小凹陷放大成主角，再寫「2009 年遊客數下滑」 ／ Kim 2021：說明文字講不顯眼的特徵，讀者會照圖 |
| Kim 2021 | 24 -conclusion-titles |  | 另一個實驗的結果方向不同（[Kim、Setlur 與 Agrawala 2021]）。 |
| Kim 2021 | 24 -conclusion-titles |  | 結論需要圖外資訊（原因、政策、預測） ／ 標題只寫圖上看得到的；原因放副標或內文，並標出處 ／ 主標「B 方案 3 月起加速」，副標「同月推出學生價（見內文）」 ／ Kim 2021：補背景會加強說明文字的效果，所以更要說清楚哪些是圖外資訊 |
| Kim 2021 | 24 -conclusion-titles |  | 讀者是來查數字的（儀表板、對照表、附錄） ／ 主題名詞 ／ 「各縣市 2026 年每月用電量」 ／ 查值不需要引導；Kim 2021 也發現只描述座標軸的文字不影響讀者帶走的重點 |
| Kim 2023 | 1 -click-remember-understand |  | 有資料重點、資料標籤和文字圖例的縮圖，較能吸引讀者點開（[Kim 等人 2023]）。 |
| Kong 2018 | 24 -conclusion-titles |  | Kong 等人 2018 年的實驗挑了兩張爭議題材的圖：各國接收敘利亞難民的人數與占人口比例、美國五十年來的國防預算。 |
| Kong 2018 | 24 -conclusion-titles |  | 」 ／ Kong 2018、2019 的設計建議；未經實驗 |
| Kong 2018 | 24 -conclusion-titles | 200 人 | 圖上有兩個方向相反的事實（兩個變數、兩個指標） ／ 結論句把兩邊都寫進去；寫不下就用主標寫一邊、副標寫另一邊 ／ 「A 仍領先，B 八個月追到只差 200 人」 ／ Kong 2018：只挑一邊的標題會帶偏讀者 |
| Kosara 2016 | 15 -pie-3d-area |  | [Kosara 與 Skau 2016] 測了資訊圖表上常見的四種變形：把一塊拉出來（爆開）、把一塊的半徑放大、壓成橢圓、裁成方形。 |
| Kosara 2016 | 15 -pie-3d-area |  | 爆開、壓扁、方形圓餅會增加誤差 ／ :green-circle: 有實驗（Kosara 與 Skau 2016），作者說他們用的變形幅度不大，實際效果可能更強 |
| Kosara 2018 | 0 -design-series-intro |  | - 延伸：Borkin 2013／2016 的記憶度研究、Kosara & Haroz 2018 談「研究顯示」能信幾分 |
| Kwon 2021 | 24 -conclusion-titles |  | 結果最後幾天還在加速的疫情，看起來反而在趨緩（[Kwon 等人 2021]）。 |
| Lee 2026 | 19 -focus-over-declutter |  | Mairena 等人量到顏色最不醒目、模糊最醒目；[Lee 等人 2026 年]卻量到色相和面積的跳出率最高，並建議要讓東西跳出來時優先用色相，而不是明度或飽和度。 |
| Li 2018 | 2 -borkin-memorability |  | 俄亥俄州立大學的研究者用同一套記憶遊戲，測科學論文裡的 3D 模擬、醫學影像這類圖（[Li & Chen 2018]）。 |
| Li 2018 | 2 -borkin-memorability | 50 張, 228 張, 677 人, 1 秒, 0.69 | Li & Chen 2018 ／ Borkin 圖庫 50 張＋科學視覺化 228 張 ／ MTurk 677 人 ／ 1 秒 ／ 同 2013 ／ 與 Borkin 排名相關 0.69；顏色多、雜亂的科學圖較難記 |
| Li 2020 | 13 -table-typesetting | 16 名 | 找得到的直接實驗只有一個：[Li 等人 2020 年]在中國國防科技大學做的介面研究，受試者是 16 名男性。 |
| Li 2025 | 30 -annotation-legends |  | [Li 等人 2025] 發現，圖上寫出的資料事實如果符合讀者原本的立場，會加深確認偏誤。 |
| Lim 2026 | 24 -conclusion-titles |  | ** Lim 2026 是短論文，標題字數和語氣沒有拆開操弄，只能當方向參考。 |
| Lim 2026 | 24 -conclusion-titles | 50 張 | 2026 年一篇短論文用《紐約時報》和《華爾街日報》的 50 張新聞折線圖做測試（[Lim 等人 2026]）。 |
| Lin 2013 | 23 -color-decisions |  | [Lin 等人 2013] 請受試者讀長條圖、比較各類大小，類別是水果蔬菜或品牌、飲料。 |
| Liu 2018 | 23 -color-decisions |  | [Liu 與 Heer 2018] 請受試者比較色階上三個顏色，判斷哪一個和參考色的數值比較近。 |
| Lohse 1993 | 30 -annotation-legends |  | 綜述轉引 Lohse 1993 的實驗：資料直接標註時，受試者答題比對照圖例時更快也更準。 |
| Mackinlay 1986 | 0 -design-series-intro |  | - 延伸：Mackinlay 1986 APT、Wilke《Fundamentals of Data Visualization》、Datawrapper 與 Flourish、消失的圖表團隊 |
| Mamedica 2026 | 32 -misleading-chart-regulation |  | [Mamedica（2026）] ／ 醫療大麻診所官網：「第二年平均診所費」長條圖，自家 £0、對手數百英鎊 ／ 其中一個 £0 方案只限學生、退伍軍人或領補助的人申請；第一年費用和附加服務不同卻沒說；圖沒有寫資料來源與算法，消費者無法自己查核 |
| Mayer 2024 | 30 -annotation-legends | 9 個, 0.82 | Richard Mayer 2024 年的回顧整理了自己實驗室 9 個實驗，[中位數效果量 d=0.82]，在他列的原則裡屬於大的。 |
| McGill 1984 | 5 -cleveland-mcgill-heer-bostock |  | 這條規則出自兩位貝爾實驗室統計學家 William Cleveland 與 Robert McGill，1984 年刊在《美國統計學會期刊》（JASA）的論文〈[Graphical Perception]〉。 |
| Meyer 1997 | 12 -when-to-use-tables |  | ### Meyer 1997：五種任務，表格都比較快 |
| Meyer 1997 | 12 -when-to-use-tables |  | 作者直說，這個結果和 Meyer 1997 等「表格較好或沒差別」的研究不相容。 |
| Meyer 1999 | 12 -when-to-use-tables |  | [Gelman 等人 2002 年的論文]轉述了 Meyer 等人 1999 年後續論文的看法：資料太小、題目沒有用到圖把資料組織起來的優勢，所以表格占了便宜。 |
| OZCHI 2007 | 13 -table-typesetting |  | - Enders, J. (2008). [Zebra Striping: Does it Really Help?] *A List Apart*.（同一研究的論文版發表於 OZCHI 2007） |
| Quadri 2022 | 4 -task-before-form |  | ** [Quadri 與 Rosen 2022] 整理 1980 年以來依任務分類的感知研究，寫得很直接：沒有一種視覺化適合所有情況。 |
| Reda 2021 | 23 -color-decisions |  | [Reda 與 Szafir 2021] 測的是另一種任務：四張色彩圖裡有一張來自不同的資料模型，請受試者把它找出來。 |
| Remshard 2023 | 13 -table-typesetting |  | Remshard 與 Queenborough 2023 年把各家準則整理成檢查表，再去數生態與演化期刊實際刊出的表格。 |
| Schloss 2025 | 23 -color-decisions |  | 讀者預設「深色＝多」：[Schloss 2025 的綜述]整理的實驗中，圖例寫「越深代表越多」時，讀者判斷得比較快。 |
| Schoenlein 2026 | 23 -color-decisions |  | [Schoenlein 等人 2026] 整理先前的實驗指出，這背後還有「越不透明＝越多」的預期，而背景決定哪一端看起來比較不透明。 |
| Schroeder 2018 | 30 -annotation-legends |  | 數字來自同一個實驗室，可能偏高；獨立的統合分析（Schroeder & Cenkci 2018，原文付費，只讀到摘要）方向相同。 |
| Schwabish 2020 | 13 -table-typesetting |  | 做表格的建議，網路上最常被轉貼的是經濟學家 Jonathan Schwabish 2020 年的〈[Ten Guidelines for Better Tables]〉。 |
| Sharif 2021 | 31 -accessibility-beyond-alt |  | 站內那篇整理過 [Sharif 等人 2021 年]的實驗：圖有附資料表時，螢幕閱讀器使用者的答題正確率高很多，代價是花比較多時間。 |
| Shibuya 2022 | 1 -click-remember-understand |  | 比較台灣各區的分析發現，口罩地圖用得多的區域，搶購減少（[Shibuya 等人 2022]）。 |
| Siegrist 1996 | 15 -pie-3d-area |  | 3D 圓餅較不準 ／ :green-circle: 有實驗，但本文是經 Saket 等人轉述 Siegrist 1996 |
| Siegrist 1996 | 15 -pie-3d-area |  | Saket 等人在論文裡轉述了 Siegrist 1996 的實驗：3D 長條跟平面長條的準確度沒有顯著差異，只是比較慢。 |
| Skau 2016 | 15 -pie-3d-area |  | [Skau 與 Kosara 2016] 把圓餅拆開：只留弧長、只留角度、只留面積，各做成一種圖讓線上受試者讀數值。 |
| Skau 2016 | 15 -pie-3d-area |  | 讀圓餅不主要靠角度；甜甜圈和圓餅一樣準 ／ :green-circle: 有實驗（Skau 與 Kosara 2016，線上受試者） |
| Statistics 2012 | 30 -annotation-legends |  | - Simply Statistics (2012). [Interview with Amanda Cox, Graphics Editor at the New York Times]. *Simply Statistics*. |
| Szafir 2018 | 23 -color-decisions | 461 人 | [Szafir 2018] 用 461 人量到，能察覺的最小色差大致和標記粗細成反比。 |
| Togetter 2021 | 4 -task-before-form |  | - Togetter (2021). [「見やすくなった」「なにもわからん」政府が出すポンチ絵を「わかりやすく」手直しした資料へ賛否両論]。 |
| Togetter 2021 | 4 -task-before-form |  | 反對的一方指出，行政文件的首要目標是不留誤解空間，刪掉的字對某些讀者有利害關係（[Togetter 2021]、[はてな 2023]）。 |
| Trypke 2023 | 26 -assertion-evidence-slides | 63 個 | [Trypke 等人 2023 年的文獻回顧]整理了 63 個研究。 |
| Tseng 2023 | 23 -color-decisions |  | [Tseng 等人 2023 年的實驗]請受試者在彩色散佈圖裡找出平均值最高的一類，類別數從 2 類到 10 類。 |
| Tufte 1983 | 19 -focus-over-declutter |  | 「刪掉不承載資料的東西」最有名的版本來自 Edward Tufte 1983 年的 [The Visual Display of Quantitative Information]。 |
| Tufte 2006 | 27 -tufte-powerpoint-columbia |  | Tufte 2006 ／ PowerPoint 這個工具與它的認知風格 ／ 幾乎所有工程與科學溝通都改用文書軟體 |
| VisRecall 2022 | 2 -borkin-memorability | 200 張, 305 人, 10 秒, 20 秒, 83%, 49%, 66% | VisRecall 2022 ／ MASSVIS 200 張（排除資訊圖表） ／ MTurk 305 人 ／ 10 秒與 20 秒 ／ 辨認＋五類選擇題 ／ 辨認 83%、答對 49%；標題題 66% |
| VisRecall 2022 | 2 -borkin-memorability | 83%, 49% | 看得懂 ／ 答得出趨勢、極值、數值 ／ 有標準答案的題目 ／ VisRecall 2022；認得 83%，答對 49% |
| Wall 2025 | 30 -annotation-legends |  | - Li, Davidson, Xiong Bearfield, & Wall (2025). [Confirmation Bias: The Double-Edged Sword of Data Facts in Visual Data Communication]. CHI 2025. |
| Wang 2022 | 2 -borkin-memorability |  | 斯圖加特大學的 [VisRecall]（Wang 等人 2022）把「回想」改成考題。 |
| Wanzer 2021 | 24 -conclusion-titles |  | 圖只有一個明顯重點，你要讀者帶走它（報告、技術文章配圖） ／ 結論句：寫出變數、方向，最好有一個數字 ／ 「新版 API 的 p95 延遲從 420 降到 180 毫秒」 ／ Stokes 2022：趨勢放標題最常被帶走；Wanzer 2021：讀者較省力 |
| Wanzer 2021 | 24 -conclusion-titles | 238 人 | 一項 238 人的線上實驗直接比較了兩種標題（[Wanzer 等人 2021]）。 |
| Wiederich 2024 | 15 -pie-3d-area |  | 近年 [Wiederich 與 VanderPlas 2024] 測可旋轉的 3D 長條與 3D 列印長條，也沒有發現顯著較差，但他們沒有測報告常見的固定視角 3D 圖。 |
| Wolfe 2012 | 26 -assertion-evidence-slides | 9.8, 9.2, 3.5 | [Wolfe、Alley 與 Garner 2012]（研討會論文） ／ 48 對 52 ／ 講 MRI 的每張都放了和 assertion–evidence 組同樣設計的圖，條列逐條出現 ／ 申論題 9.8 對 9.2 分（滿分 23.5），不顯著 |
| Wu 2023 | 31 -accessibility-beyond-alt |  | - Kuo, Tsao, & Wu (2023). [Prevalence of Congenital Color Vision Deficiency in Southern Taiwan]. International Journal of Molecular Sciences. |
| Zacks 1998 | 15 -pie-3d-area |  | 3D 長條代價不大 ／ :green-circle: 有實驗（Zacks 等人 1998）；近年新研究沒測固定視角 |
| Zacks 1998 | 15 -pie-3d-area |  | [Zacks 等人 1998] 發現加上透視深度確實降低準確度，但讓讀者稍等片刻再作答，差距就縮小了。 |
| Zacks 1999 | 4 -task-before-form |  | [Zacks 與 Tversky 1999] 的實驗發現，同樣兩個數字，畫成折線，讀者會描述成趨勢（「隨著 X 增加，Y 下降」）；畫成長條，讀者會描述成比較（「A 比 B 大」）。 |
| Zacks 1999 | 4 -task-before-form |  | 看趨勢 ／ 折線，線尾標名稱 ／ 分組長條、原始表格 ／ 長條被讀成個別比較（Zacks & Tversky 1999）；表格較慢（Katsarava 2025） |

## 第三批（2026-12-11，17 篇）

### 研究筆記更正（正文已照一手來源寫；筆記本身未改）
- Brewer & Pickle 2002「約 28%」：實為比較題答對率 43%→72%，單張圖題目沒有改善（order 42）
- seg-D「BBC #dddddd 只用在啞鈴圖」：原文另有依條件替長條上色的範例（order 37）
- facet-orgs「The Pudding 不收只由 AI agent 產生的投稿」：2026-09～10 才加入，11 月暫停收件（order 80，網頁存檔 13 版比對）
- Hullman 2015「平均誤差超過 36 個百分點」：限誤差線與小提琴圖（order 46）
- Yang 2024：量的是信任，不是理解；範圍卡「文字摘要一樣有效」改寫為「一樣受信任」（order 46）
- facet-orgs「Flourish 被收購時 44 人併入」：查無一手來源，未寫（order 106）
- SCMP「研究最多占一半時間」：原文 sometimes up to half（order 97）
- ETtoday 報導「核四公投」：2025 年公投是核三，原影片逐字稿取不到，正文改寫成「之後處理公投題目時」（order 78）

### 規劃表
- order 39 範圍卡「接 26」改「接 37」（舊編號殘留）；全表「前置」欄已檢查，無往後引用

### 跨篇補充
- order 94 RE:LAB：Tal & Wansink 2016 查無撤稿，補 Cornell 2018 學術不當聲明
- order 87、97、80 流程圖節點超過 9：87、97 併成每列一框；80 的「否」出口改為無框文字

### 跨篇一致性核對（agent 報告 scratchpad/crosscheck3.md，13 項＋1 邊界）— 已修
- ft-visual-data：Borkin 2016「標題被看得最久」→「最常被看、最常被寫出來」（最久是說明段、圖例、表頭；標題最久只在辨識階段）；Ajani 列改連 focus-over-declutter
- newsroom-rules-evidence：Tse「數據沒有公開」→ 投影片沒附數字，85% 是 Aisch 2017 公開的按鈕點擊率，連 nyt-graphics；Burn-Murdoch 職稱改首席資料記者
- nyt-graphics：人數改為 2013 約 30／2014 底約 40／2016 三十五出頭（口徑不同）；tldr 補年份
- relab：「有完整交代」改「重做的經過見」（kosara 篇未談 Wansink）；Tal & Wansink 參考資料補 2014 線上先行
- datawrapper-flourish：Archie Tse 職稱拿掉（2016 時為副總監）
- twreporter：Sigma 譯名統一「資料新聞獎」；RE:LAB 補連結
- 未寫篇目改未來式：disappearing（order 103）、countable（48）、datawrapper（104）、map-classification（43）
- 3blue1brown-manim：Kurzgesagt 補連結
- 邊界案例未改：conclusion-titles 重述 Kong 2019 條件（Kong 不是論文導讀主論文；保留）
- 同批互相引用與總覽清單：腳本補 77 處篇名連結＋總覽 31 處（含前兩批遺留的未連結篇名）

## 第四批（2026-12-12）

範圍：第四批 19 篇彼此、以及對已上線 36 篇。依據以論文導讀篇與各篇 `.work/<slug>/evidence.md` 為準；本輪沒有需要回原文才能裁決的衝突（衝突的一方都已有導讀篇的全文紀錄），所以沒有新增網頁抓取。

### (a) 說法不一致 — 已修
- **Bateman 四次重做的長期記憶**：icons-pictographs 寫「研究者在場、口頭作答的兩次大致重現原結果」。依 bateman-useful-junk 與其 evidence（Syeda 2023 Study 2 長期只有價值訊息顯著，其他三題不顯著；只有 Study 4 大致重現「兩三週後較好」），改為「別的團隊四次重做只在一次裡大致重現」。改：icons-pictographs（zh/en）
- **The Pudding 時程**：studio-newsroom-workflow 表格寫「一篇通常幾個月」，the-pudding 原文是外稿（7,200 美元委託）通常要花幾個月。改成「外稿一篇通常幾個月」。改：studio-newsroom-workflow（zh/en）

核對後一致、未改：Larkin & Simon（計算模型、非受試者實驗）、Heijstek 2011（47 人、多數非英語母語、正確率與時間無顯著差）、Segel & Heer（58 件、七類）、Boy 2015（三個田野實驗、探索時間約一半）、Shao 2024（103 人、單一重點題較快、查值不較快）、Hullman 2013（42 件、73 位碩士生、平行結構幫記順序不幫比較題）、Mackinlay 引 Cleveland & McGill 排名、Draco 2018／Draco 2、VisEval（GPT-4V 判溢出不準→改量邊界框）、VisEditBench（約 56%→68%）、Raiven（讀不進資料就捏造）、Flourish Assistant（Claude／Claude Haiku）、Flourish 2022-02 併入 Canva、studio 表格裡 NYT／SCMP／報導者／RE:LAB 的流程與各組織篇一致。

### (b) 主題篇重複論文導讀的實驗細節 — 已修（一句結論＋連導讀）
- icons-pictographs：Bateman 實驗（Holmes 圖、四題、結果、Few 兩點批評、四次重做逐項）四段 → 一段結論＋連 bateman-useful-junk；後段「Bateman 的實驗請讀者口頭描述⋯⋯」改成回指。順帶刪掉 Tufte 1990 鑽石圖那句（只為介紹實驗而存在）。
- explainer-panels：Boy 2015、Shao 2024 的實驗設計與數字 → 各一句結論，並連 segel-heer-narrative（該導讀有完整交代）。
- boxes-lines-arrows：Larkin & Simon 的模擬方法（滑輪題、幾何題）→ 一句「用電腦模擬，不是受試者實驗」＋連 larkin-simon-diagrams。
- 邊界未改：boxes-lines-arrows 的 Heijstek 段、scroll-click-static 的 McKenna 列、explainer-panels 的 Hullman／Wang 段——這些不是導讀篇的主論文（比照第三批 Kong 2019 的處理）。

### (c) 未寫篇寫成已發佈／規劃句 — 已修
- countable-probability：「系列有一篇 Gigerenzer《機率陷阱》的書籍導讀會專門談」（未寫）→ 刪句（zh/en）
- map-classification-breaks：「系列之後會在〈Monmonier《How to Lie with Maps》〉導讀」（未寫）→ 刪句（zh/en）
- minard-nightingale-playfair：「系列裡談⋯⋯Bertin 的視覺變數那兩篇」（Bertin 未寫）→ 只留已上線的〈先寫讀者要做的判斷，再選形式〉並連結（zh/en）
- click-remember-understand：三處「留給系列裡專講 Borkin 的導讀」「系列後面有一篇專門談」「系列接下來會先讀⋯⋯」→ 改成連到已上線的 borkin-memorability、conclusion-titles、kosara-haroz-replication、task-before-form（zh/en）
- datawrapper-flourish、disappearing-graphics-teams：「系列之後會在〈⋯〉」→ 第四批已上線，改連結（zh/en）
- design-tool-ai：「系列另一篇〈AI 畫的資訊圖錯在哪〉專門整理」→ 連結（zh/en）
- 第四批 19 篇本身 grep「之後會／後面會／系列接下來／這篇先」無命中。

### (d) 篇名與實際 title 不符 — 已修
- datawrapper-flourish〈設計工具的 AI 功能在做什麼〉→〈設計工具的 AI 改了什麼〉；design-tool-ai-en "What AI-drawn infographics get wrong" → "Where AI-Made Infographics Go Wrong"
- 總覽第五～八段清單：〈裝飾不是原罪：圖示與象形圖〉〈圖示看得懂嗎：辨識度、標籤⋯⋯〉〈解說影片的畫面〉〈手機與中文：字級、版面、排版〉〈資訊設計工作室與編輯部怎麼做一張圖〉〈設計工具的 AI 功能在做什麼〉→ 改照實際 title（可取冒號前）；閱讀路線段「標題要寫結論嗎」「手機與中文」同步改。總覽 en 的清單與閱讀路線段裡第一批篇名（Write down the reader's judgment first…、Make the point stand out、Clicked, remembered, understood…）一併改成實際 en title。
- 總覽第五段「延伸」漏列 Larkin & Simon 論文導讀（論文導讀 8 篇的其中一篇），補上。

### 順帶修的格式錯誤
- 第三批補連結腳本留下的巢狀連結 `[〈[篇名](url)〉](url)`，共 12 處：map-classification-breaks 3、nyt-graphics 2＋en 2、simpleinfo-shasha77 2＋en 1、minard-nightingale-playfair 1＋en 1。改回 `〈[篇名](url)〉`。

### 補連結數（每處中英各一，下面以「處」計一組）
- 第四批內：22 處（icons→bateman、icon-comprehension；explainer-panels→segel；boxes→larkin；larkin→boxes；bateman→icons；icon-comprehension→icons；illustration-metaphor→icons；segel→explainer-panels、scroll-click-static；mobile-cjk→explainer-video；explainer-video→mobile-cjk；mackinlay→four-kinds；four-kinds→relab、mackinlay、ai-infographic-errors、site-case、diverge；ai-design-sameness→diverge；site-case→diverge；diverge→ai-design-sameness；design-tool-ai→ai-infographic-errors）
- 舊篇指向第四批：10 處（click-remember→boxes、datawrapper→design-tool-ai、disappearing→ai-infographic-errors、cleveland→mackinlay、kosara→bateman、scmp→icons、newsroom-rules→boxes、3blue1brown→ai-infographic-errors、our-world-in-data→ai-infographic-errors、borkin→bateman）
- 總覽：第四批 19 篇全部連上（zh、en 各 19 條，含補列的 Larkin 導讀）
- 舊篇之間（順帶）：click-remember 規劃句改連結 4 條、minard→task-before-form、misleading-chart-regulation zh→pie-3d-area；en 版缺、zh 版已有的 11 條補齊（borkin→kosara、countable→error-bars、pie／task／zacks→cleveland、tufte→assertion-evidence、tufte→conclusion-titles、conclusion-titles→assertion-evidence、map 兩篇互連、nyt→newsroom-rules）。補完後 zh／en 每篇的系列連結集合一致（linkdiff 0 差異）。

## 第五批（2026-12-12）

範圍：第五批 13 篇經典導讀彼此、以及對已上線 55 篇。方法：腳本抽出人名／研究／事件關鍵字（Tufte、挑戰者號、Robertson、Zikmund-Fisher、ISO 9186、Kurzgesagt、3Blue1Brown、OWID、Bateman、Heer、Bostock、Ajani、Kosara、Lupi、Meeks、Victor、Guo、Schneider、Lien & Wu、Shibuya、Kindersley、中村功等）在 68 篇的出現位置，逐句對照；依據以論文導讀篇、各篇 `.work/<slug>/evidence.md` 為準。本輪衝突都能由 evidence 或導讀篇裁決，沒有新增網頁抓取。

### (a) 說法不一致 — 已修
- **2014 服貿懶人包的圖文版是誰做的**：simpleinfo-shasha77 寫「網友 killbonra 的筆記圖文版」。依 taiwan-2014-explainers 與其 evidence（E3 聯合新聞網、PTT 原文轉錄）：killbonra 寫晚會筆記，QAOa 改編成 4 張圖文。改成「網友 QAOa 根據 killbonra 晚會筆記改編的圖文版」。改：simpleinfo-shasha77（zh/en）
- **法國超市 1/17 的主詞**（冷讀抓到，屬同篇內不一致）：nutrition-front-of-pack 開頭寫「表現最好的那一種……約 1/17」，正文與 evidence E1 是四種平均 17 倍、Nutri-Score 18.6 倍。開頭改「四種標示的效果平均只剩約 1/17」。改：nutrition-front-of-pack（zh/en）
- **旺報「500 萬」的引申**：taiwan-2014-explainers 寫「等於假設這些人全部會被取代」，evidence E17 旺報原文只說是開放產業勞動人口加總；刪掉引申。改：taiwan-2014-explainers（zh/en）

核對後一致、未改：Kindersley 247／Kinneir 240 ft、三種字差不到 3%、同面積讓大寫高出至少 25%（public-symbols ↔ road-sign-typefaces）；DOT 研究的 60%／85% 門檻與 ISO 9186 的 66–67%、ANSI 85%（public-symbols ↔ icon-comprehension，是不同研究的不同門檻）；Lien & Wu 925 則、讚數有差分享數沒差、Shibuya 效果只在大學畢業率高的區域（taiwan-2020 ↔ click-remember-understand）；中村功 2007 的 74.1% 對 55%（public-symbols ↔ click-remember-understand）；Ajani 2021 去雜訊無顯著差、加聚焦才有效（dataviz-manifestos ↔ focus-over-declutter、color-decisions、ft-visual-data）；颱風潛勢圖第 70 百分位、約七成（hurricane ↔ countable-probability）；Bateman 的結論方向（explainer-video-classics ↔ bateman-useful-junk）；Tufte 的挑戰者號散佈圖只在 snow-cholera-challenger 出現，tufte-powerpoint-columbia 只談哥倫比亞號，無衝突。Guo（beck 是 Zhan Guo 2011；explainer-video-classics 是 Philip Guo 2014）、Schneider（2018 統合分析 vs 2023 白板實驗）、Brehmer（2019 範圍圖 vs 2020 手機動畫）是不同論文，不是衝突。

### (b) 經典篇重複別篇的實驗細節 — 已修（一句結論＋連過去）
- public-symbols「英國路標」一節：RRL 跑道實驗的地點、247／240 英尺、25% 字高 → 一段結論（差不到 3%、研究者說沒有明顯優勢、同面積讓大寫占便宜、靠委員會不是靠實驗）＋連 road-sign-typefaces（該篇是這個實驗的導讀）。
- public-symbols「喜歡的畫面，跟看完會做的事」：中村功 2007 的 8 種畫面、347 人、74.1%／55.0% → 一句結論＋連 click-remember-understand（第一批已講過這個實驗）。
- 邊界未改：taiwan-2020-pandemic-graphics 的 Lien & Wu、Shibuya 細節——它是這兩份研究的導讀本家，click-remember-understand 只引結論，方向正確。

### (c) 未寫篇寫成已發佈／規劃句 — 已修
- countable-probability：「系列之後會有一篇〈颶風錐與颱風潛勢圖〉專門談」（en：A later post in this series… will cover）→ 已上線，改成連結（zh/en）。
- 第五批 13 篇 grep「系列之後／後面會／這篇先／later in this series／will cover」：無指向未寫篇（書籍導讀）的句子。public-symbols「後面會用到」指的是同篇後文，保留。冷讀改稿時順帶把 taiwan-2014 的「這篇是系列裡的台灣經典導讀」「把這件事放回系列的問題」改掉。

### (d) 篇名與實際 title 不符 — 已修
- 腳本比對全系列 68 篇 zh／en 所有 `〈[篇名](連結)〉`、`"[Title](link)"`：zh 0 處不符；en 14 處，全是大小寫、引號（'Research Shows'、'Position Beats Angle'、'Useful Junk?' 應為雙引號）、`\"` 跳脫或逗號被包進連結文字。改：annotation-legends-en（2）、borkin-memorability-en、scmp-graphics-en、larkin-simon-diagrams-en、road-sign-typefaces-en、explainer-video-classics-en、pie-3d-area-en、task-before-form-en、zacks-tversky-bars-lines-en、focus-over-declutter-en、table-typesetting-en、error-bars-misread-en、when-to-use-tables-en。修完複跑 0 處。

### 冷讀改稿（步驟 0，記錄在各篇 .work/reviews）
- hurricane-cone-typhoon 8 處、nutrition-front-of-pack 9 處、taiwan-2014-explainers 8 處（zh；en 同步，個別原句自然的不動）。

### 補連結數（每處中英各一，以「處」計一組）
- 第五批內：2 處（public-symbols → road-sign-typefaces；public-symbols → click-remember-understand，取代刪掉的實驗細節）。其餘第五批提到的同系列篇名，原稿第一次出現處都已有連結；腳本複查 13 篇×2 語言，無未連結的篇名或主題關鍵字。
- 舊篇指向第五批：6 處（countable-probability → hurricane-cone-typhoon；click-remember-understand → taiwan-2020-pandemic-graphics；task-before-form → dataviz-manifestos；icon-comprehension → public-symbols；segel-heer-narrative → rosling-bubbles；simpleinfo-shasha77 → taiwan-2014-explainers）
- 總覽：第五批 13 篇全部連上（zh、en 各 13 條，延伸清單第四、五、六、七段；原本沒列的 Snow、公共圖記號、營養標示、檢驗報告與登機證、解說影片經典、路標字體 6 篇依規劃表 order 補進所屬段落）。另外「做懶人包與影片」路線補 3 條（服貿、簡訊設計、2020 防疫圖卡）、偏誤段補 3 條（颶風預報圖、路標字體、倫敦地鐵圖）。
- 補完後 zh／en 每篇的系列連結集合一致（linkdiff 0 差異）；`\[〈\[` 0 處。

## 第六批（2026-12-14）

範圍：第六批 5 篇書籍導讀（neurath-isotype、dear-data、data-sketches、data-feminism、wilke-fundamentals）彼此、以及對已上線 68 篇。方法同第五批：腳本抽出人名／研究／數字關鍵字（Tufte、data-ink／資料墨水、Lupi、Data Humanism、peak infographics、Isotype、Neurath、Arntz、Haroz 2015、Burns 2021、Bateman／Syeda、Borkin、Wilke、Correll、Skau & Kosara、Franconeri 2021、D'Ignazio、Boy／Morais／Dhawka、Periscopic、Bremer、Wu、Bigelow、Dow、Peck、McCandless、Meeks 等）在 73 篇 zh／en 的出現位置，逐句對照；依據以各篇 `.work/<slug>/evidence.md`、`.work/infographic-<slug>/evidence.md` 與論文導讀篇為準。本輪衝突都能由 evidence 或導讀篇裁決，沒有新增網頁抓取。

### (a) 說法不一致 — 已修
- **Bateman 重做「長期記憶優勢在哪一版消失」**：data-feminism、wilke-fundamentals 寫「在線上版消失」。依 bateman-useful-junk（論文導讀本家）重做表：四次重做全部在線上做（研究 2、4 是 Zoom 視訊），優勢消失的是「線上表單版」（研究 1）；該篇 tldr 與 wilke evidence 第 45 行也寫「線上表單版」。改成「線上表單版」／online-form version。改：data-feminism（zh/en）、wilke-fundamentals（zh/en）
- **Lupi 的「pictograms and a few big numbers」**：dear-data tldr 寫「兩個圖示加一個大數字」，正文引文與 dataviz-manifestos 引文都是 a few big numbers。tldr 改「幾個大數字」（en：a few big numbers）。改：dear-data（zh/en）
- dataviz-manifestos 的小節標題也寫「反對兩個圖示加一個大數字」（en：pictograms and a big number），屬意譯；改標題會動錨點，未改，記錄在此。

核對後一致、未改：Haroz 2015 的五項結果（疊圖示只在每列四五個以內較好記、範圍到 10／15 好處消失；背景圖誤差約大 45%＝「將近一半」；類別名稱換圖示記錯更多；象形圖最先被點開；雙圖記憶誤差略小）neurath-isotype ↔ icons-pictographs ↔ neurath evidence Exp1–5；Burns 2021 準確度整體無差（neurath-isotype ↔ pie-3d-area，pie evidence 原句）；Neurath 1925 維也納（icons-pictographs ↔ neurath-isotype）；Dear Data 2014 秋起一年、52 週、第 1 週看時間（dear-data ↔ data-sketches ↔ dataviz-manifestos）；Lupi「慢下來」只有作者推論、沒量過讀者（dear-data ↔ dataviz-manifestos）；Boy 2017「效果非常相似」、Morais 2021「至多很小」、Dhawka 2022 同質小人（data-feminism ↔ illustration-metaphor ↔ dataviz-manifestos，兩份 evidence 原句）；Correll 2020 折線也被截斷誇大、斷軸記號救不回來（wilke-fundamentals ↔ newsroom-rules-evidence ↔ ft-visual-data）；Skau & Kosara 2016 角度最不重要（wilke-fundamentals ↔ pie-3d-area）；Tufte 1983、data-ink ratio「within reason」（wilke-fundamentals ↔ focus-over-declutter ↔ tufte-powerpoint-columbia ↔ bateman-useful-junk）；Franconeri 2021 去雜訊證據（wilke ↔ focus-over-declutter）；Dow 2010 平行組較好（data-sketches ↔ diverge-then-converge）；Periscopic 2025 結束營業（data-feminism ↔ disappearing-graphics-teams）；Polygraph 與 The Pudding（data-sketches ↔ the-pudding）。Bigelow（data-sketches 的 Bigelow 2014 設計師研究 vs mobile-cjk-type 的 Legge & Bigelow 2011 字體回顧）、Wu（Shirley Wu vs Lan、Wu & Cao 2023 vs Lien & Wu）、Peck（dear-data 的 Peck 2019 只出現在 rosling-bubbles 參考資料，不同引用）是不同人或不同論文，不是衝突。

### (b) 書籍篇重複別篇的細節 — 已修（一句結論＋連過去）
- dear-data「Lupi 的 Data Humanism」一段：PRINT 原文引文、「把設計當化妝／也承認讓讀者熟悉新圖表語言」與 dataviz-manifestos（宣言導讀本家）重複 → 縮成一句（副標＋批評＋四個方向）＋連 dataviz-manifestos，保留本篇獨有的「宣言主張 vs 明信片」對照表（zh/en）。
- 邊界未改：
  - neurath-isotype 的 Haroz 2015 對照表：實驗方法已交給 icons-pictographs（「實驗怎麼做的…有完整介紹」）；表格是「Neurath 規則 ↔ 結果」的逐條對照，加上後面「兩條要修正」的論證，是本書篇獨有的角度，數字只有「將近一半」一個，保留。
  - data-feminism 的 Boy 2017／Morais 2021 段：illustration-metaphor 也只是引結論，沒有一篇是這兩個實驗的導讀本家；data-feminism 用它來修正書中「情緒化的圖讓人學得更多」，保留，補連結到 illustration-metaphor。
  - wilke-fundamentals 的 Correll 2020 段：已寫「實驗細節在 newsroom-rules-evidence 有更完整的說明」；本篇獨有的是「讀者讀對數字仍被帶偏 → bad 不比 wrong 輕」的論證，保留。
  - Bateman 在 data-feminism、wilke-fundamentals 都只一句結論＋連 bateman-useful-junk，方向正確。

### (c) 未寫篇寫成已發佈／規劃句
- 5 篇 grep「系列之後／後面會／之後會／未發佈／撰寫中／later in this series／will cover／forthcoming」：0 處。5 篇中所有不帶連結的〈…〉都是書名、章名或作品名，沒有指向未寫篇。提到的未寫書籍（McCandless《Information is Beautiful》、Cairo 序文）只寫書名、沒有連結。
- 舊 68 篇：指向這 5 本書的地方都是純文字（總覽「Neurath 與 Isotype」「Wilke《Fundamentals…》」、pie-3d-area 的 Isotype、icons-pictographs 的 Neurath、dataviz-manifestos 的 Dear Data），沒有「之後會寫」句；全部改成連結，見 (e)。

### (d) 篇名與實際 title 不符 — 已修
- 腳本比對全系列 73 篇 zh／en 所有 `〈[篇名](連結)〉`、`"[Title](link)"`、`“[Title](link)”`（允許在 `：`、`，`、`?` 等斷點截短）：zh 0 處；en 2 處，都在 neurath-isotype-en：`How 'Position Beats Angle' Was Measured` 單引號 → 改成雙引號，與實際 title 及站上其他 6 處寫法一致。修完複跑 0 處。

### 補連結數（每處中英各一，以「處」計一組）
- 第六批內：6 處（neurath-isotype → public-symbols〔Arntz 影響公共場所圖記號〕；data-sketches → dear-data、the-pudding；data-feminism → illustration-metaphor〔anthropographics〕；wilke-fundamentals → color-decisions〔Okabe–Ito 與色覺〕、diverge-then-converge〔ugly 列「出兩三張小稿讓人挑」〕）。其餘提到的同系列篇名，原稿第一次出現處都已有連結；腳本複查 5 篇×2 語言，無未連結的篇名或主題關鍵字。
- 舊篇指向第六批：3 處（pie-3d-area → neurath-isotype；icons-pictographs → neurath-isotype；dataviz-manifestos → dear-data）。
- 總覽：第六批 5 篇全部連上（zh、en 各 5 條）。第五段延伸：「Neurath 與 Isotype」改成連結；McCandless（order 65，未寫，保留純文字）後補 Dear Data（66）、Data Sketches（67）；韓國動線（69）後補 Data Feminism（70）。第八段延伸：Wilke（109）改成連結。
- 連結格式沿用站上慣例：en 連到 `/posts/design/<slug>-en`（不加 `/en/` 前綴；全系列 483 個 en 內部連結都是這個格式）。
- 補完後 zh／en 每篇的系列連結集合一致（linkdiff 0 差異）；`\[〈\[` 0 處；所有系列連結指到的檔案都存在、都在 written-posts.txt 內。

### 驗證
- `pnpm check:references`：0 error（218 warning 都是全站既有的「參考資料可能不足」，本輪改的 9 篇 zh 沒有出現在 warning 清單）。
- `pnpm check:tw`（改過的 9 個 zh 檔：neurath-isotype、dear-data、data-sketches、data-feminism、wilke-fundamentals、pie-3d-area、icons-pictographs、dataviz-manifestos、design-series-intro）：0 blocking、0 to review。
- 未 commit。kosara-haroz-replication（zh/en）在本輪開始前已有別的 session 的未提交改動，本輪沒有碰。

## 第七批（2026-12-15）

範圍：第七批 9 篇單章書籍導讀（cairo-how-charts-lie、cairo-functional-art、cairo-truthful-art、tufte-beautiful-evidence、presentation-zen、spiegelhalter-uncertainty、christiansen-science-graphics、lupton-thinking-with-type、kirk-dataviz-handbook）彼此、以及對已上線 73 篇（全系列 82 篇）。方法同第六批：腳本抽出人名／研究／數字關鍵字（Cairo 三本書與五個特質、Tufte／data-ink／sparkline／走勢小圖／PowerPoint／挑戰者號、Kidd & Castano、Garner／Alley／Trypke／Baker、Spiegelhalter／van der Bles／Gustafson、誤差線／區間／信賴區間、Bringhurst 行長、clreq、Munzner、Kirk、Burns 2021、Bateman 重做、Harrison 2015、Cleveland 任務、Aisch／Tse、visual abstract 試驗、seductive details、Pandey／Rho／截斷軸等）在 82 篇 zh／en 的出現位置，逐句對照；依據以各篇 `.work/<slug>/evidence.md`、`.work/infographic-<slug>/evidence.md` 與論文導讀篇為準。另抓 functional-art 官方樣章 PDF（pdftotext）核對專訪名單一處。

### (a) 說法不一致 — 已修
- **Bateman 重做「長期記憶優勢在哪一版消失」**：cairo-functional-art 寫「在線上版消失」，與第六批已統一的說法不同。依 bateman-useful-junk（本家）tldr 改成「線上表單版」／online-form version。改：cairo-functional-art（zh/en）
- **Cleveland & McGill 後續研究換了什麼任務**：cairo-functional-art 寫「任務換成找最大值或看趨勢，排序就會變」；cleveland-mcgill-heer-bostock（本家）列的是找最大值、比平均、看相關，沒有「看趨勢」。改成「找最大值或看相關」／judging correlation。改：cairo-functional-art（zh/en）
- **Cairo 五個特質的第五項譯名**：cairo-functional-art 寫「有啟發」，cairo-truthful-art（五特質本家，tldr、表格、打分卡）全篇用「讓人更明白」。改成「讓人更明白」；en 兩篇都是 enlightening，不用改。改：cairo-functional-art（zh）

核對後一致、未改：Cairo 生平（邁阿密大學、El Mundo／Época、2012 → 2016 順序）三篇一致；「真實排第一、Functional Art 先出是順序反了」functional-art ↔ truthful-art 與兩份 evidence 一致；functional-art「書中專訪過的 Gregor Aisch」查官方樣章索引（Aisch, Gregor, 326–341，Part IV Profiles）成立，「重要內容不要藏在點擊之後」與 nyt-graphics、scroll-click-static 的 Aisch 2017 更正一致；Burns 等 2021（Cairo 共同作者，functional-art evidence 第 46 行）讀取準確度無差 functional-art ↔ neurath-isotype ↔ pie-3d-area；Bateman 重做「最穩定是讀出立場」kirk ↔ bateman-useful-junk；Harrison 2015 半秒形成好不好看判斷 truthful-art ↔ click-remember-understand ↔ illustration-metaphor ↔ 總覽；Wilke ugly／bad／wrong 對應 truthful-art ↔ wilke-fundamentals；Wilke 推薦書目對 Truthful Art 的評語（truthful evidence 第 63 行原句）；Kidd & Castano 2013 五個實驗只有實驗 1 用非小說、2018 三次預先登記重做「一次成功、兩次無法判斷」（truthful evidence 第 64–65 行，只有本篇提到）；Tufte 生平與 PowerPoint 章（beautiful-evidence「大部分是 2003 年小冊」、Engelhardt 指的史達林閱兵照）↔ tufte-powerpoint-columbia；走勢小圖每列各用自己的 y 軸 beautiful-evidence ↔ when-to-use-tables；截斷軸「放大印象但不太讀錯數字」how-charts-lie（Pandey／Rho）↔ newsroom-rules-evidence、wilke-fundamentals（Correll 2020）↔ datawrapper-flourish（Pandey 2015）；Trypke 2023 63 個研究、Baker 2018 48 個研究 presentation-zen ↔ assertion-evidence-slides；seductive details「扣分比早期估計小、一直留在畫面上的扣比較多」presentation-zen ↔ christiansen ↔ illustration-metaphor；visual abstract 外科期刊與 JAMA 隨機試驗、互動多來自醫療人員 christiansen ↔ click-remember-understand；Larkin「記號要另外學的圖幫不上忙」christiansen ↔ larkin-simon-diagrams；箭頭讀成運作 christiansen、beautiful-evidence ↔ boxes-lines-arrows；clreq 中西間距不多於四分之一字、手機字高約 2.3 公釐 lupton ↔ mobile-cjk-type；NYT 2016 起少做互動 kirk ↔ nyt-graphics；捲動／點擊實驗理解多半打平 kirk ↔ scroll-click-static；誤差線、信賴區間、區間帶的用法 how-charts-lie、truthful-art、spiegelhalter ↔ error-bars-misread ↔ countable-probability（countable-probability 的「文字摘要一樣受信任」與 spiegelhalter 的「加數字範圍不傷信任」量的是不同問題，不衝突）。Spiegelhalter、van der Bles、Gustafson、Lisnic、Seeing Data、Munzner 巢狀模型、Bringhurst 行長只出現在本批各自一篇，沒有可對照的別篇。Bauer（beautiful-evidence 的 Bauer 2010 臨床實驗 vs larkin-simon-diagrams 的 Bauer）是不同研究，不是衝突。

### (b) 書籍篇重複別篇的細節 — 已修（一句結論＋連過去）
- presentation-zen「後來的研究支持哪些」：Alley 團隊三個實驗的本家是 assertion-evidence-slides（主題篇，三實驗對照表）。刪掉重複的 Wolfe 2012 分數（滿分 23.5、9.8 對 9.2）與 Garner 2011 的 69% 對 39%，各縮成一句結論（「兩組分數很接近」「條列組記得明顯比較多」）；同段已有「三次實驗的細節見〈投影片標題寫一句結論〉」的連結（zh/en）。
- 邊界未改：
  - presentation-zen 的 Trypke 2023、Baker 2018 各只一句結論，是用來把《簡報禪》的主張分成「有證據／美學」的論證，保留。
  - how-charts-lie 的 Pandey 2015、Rho 2024 倒置軸實驗：站上沒有以這兩個實驗為本家的篇（datawrapper-flourish 只引一句 Pandey 結論），保留，並在結尾補連到 newsroom-rules-evidence 的截斷軸實驗。
  - beautiful-evidence 的 Bauer、Torsvik、Goffin、christiansen 的圖表摘要原始研究、spiegelhalter 的 van der Bles／BBC 實驗、kirk 的 Seeing Data：都只出現在本篇，本篇就是本家。
  - functional-art 與 truthful-art 對 Cleveland、Bateman、Borkin、Burns、捲動點擊的後續研究都已是一句結論＋連結。

### (c) 未寫篇寫成已發佈／規劃句
- 9 篇 grep「系列之後／後面會／之後會／未發佈／撰寫中／另一篇／later in this series／will cover／forthcoming」：只有 functional-art「導論還有一個主張，後面會用到」（指同篇後文）與 how-charts-lie「系列另一篇〈地圖上的面積不是人〉」（已連結、已上線），都不是規劃句。9 篇沒有任何指向未寫篇的連結（links.py 的 UNWRITTEN 0）；提到的未寫書（Munzner、Bringhurst《The Elements of Typographic Style》、Duarte《slide:ology》、Made to Stick、Tufte 其他三本）只寫書名。
- 舊 73 篇：指向這 9 本的地方只有總覽的延伸清單（「Cairo 三本書」「Tufte 的三本書」「Spiegelhalter」「Lupton《Thinking with Type》」，純文字、沒有「之後會寫」句），以及 3 篇談走勢小圖的段落；全部改成連結，見 (e)。

### (d) 篇名與實際 title 不符 — 已修
- 腳本比對全系列 82 篇 zh／en 所有 `〈[篇名](連結)〉`、`"[Title](link)"`、`“[Title](link)”`（允許在 `：`、`，`、`?` 等斷點截短），修前 2 處：
  - kirk-dataviz-handbook（zh）：`〈[系列總覽]〉` → `〈[資訊圖表設計：系列總覽]〉`，與站上其他 3 處一致。
  - christiansen-science-graphics-en：Larkin 篇名裡的論文名用了單引號 `'Why a Diagram is (Sometimes) Worth Ten Thousand Words'`。正文那處外層已是雙引號，改用冒號前的短標題 "[When a Diagram Saves Effort]"（與其他篇引用此篇的寫法一致）；參考資料那處改成雙引號，與實際 title 相同。
- 修完複跑 0 處。

### 補連結數（每處中英各一，以「處」計一組）
- 第七批內：12 處。同批互連 2 處（functional-art → truthful-art；truthful-art → functional-art）。連到已上線篇 10 處：how-charts-lie → our-world-in-data、newsroom-rules-evidence〔截斷軸其他實驗〕；functional-art → neurath-isotype〔Neurath 首次出現〕、rosling-bubbles、nyt-graphics〔Grimwade 舉的紐約時報互動圖〕、pie-3d-area〔用功能刪圖型那步〕；truthful-art → wilke-fundamentals〔Wilke 首次出現〕；spiegelhalter → pie-3d-area〔圓餅圖為什麼難比較〕；kirk → datawrapper-flourish、click-remember-understand〔被點開、被記住、被看懂〕。其餘 9 篇裡提到的同系列篇名，原稿第一次出現處都已有連結。其他 7 篇之間彼此沒有互相提到，不硬加。
- 舊篇指向第七批：3 處，都連到 tufte-beautiful-evidence（when-to-use-tables 的走勢小圖、table-typesetting 規範表第 10 列的走勢小圖、lab-reports-boarding-passes 的 Nightingale 提案「小折線」／sparkline）。
- 總覽：第七批 9 篇全部連上（zh、en 各 9 條）。第二段延伸：「Cairo 三本書」拆成三條連結（16、17、18）。第三段延伸：「Tufte 的三本書」改成 Tufte《VDQI》與《Envisioning Information》（20、21，未寫，純文字），PowerPoint 與哥倫比亞號（27）後補 Tufte《Beautiful Evidence》（28）、Reynolds《簡報禪》與 Duarte《slide:ology》（29）。第四段延伸：「Spiegelhalter」改成連結（45）。第五段延伸：Larkin（52）前補 Christiansen（51）。第七段延伸：「Lupton《Thinking with Type》」改成連結（90）；Kirk（99）補在路標字體之後、Beck 地鐵圖（100）之前。
- 連結格式沿用站上慣例：en 連到 `/posts/design/<slug>-en`（不加 `/en/` 前綴）。
- 補完後 zh／en 每篇的系列連結集合一致（linkdiff 0 差異）；`\[〈\[` 0 處；所有系列連結指到的檔案都存在、都在 written-posts.txt 內。

### 驗證
- `pnpm check:references`：0 error（218 warning 都是全站既有的「參考資料可能不足」，本輪改的檔案沒有出現在 warning 清單）。
- `pnpm check:tw`（改過的 10 個 zh 檔：cairo-how-charts-lie、cairo-functional-art、cairo-truthful-art、presentation-zen、spiegelhalter-uncertainty、kirk-dataviz-handbook、when-to-use-tables、table-typesetting、lab-reports-boarding-passes、design-series-intro）：0 blocking、0 to review。
- 未 commit。kosara-haroz-replication（zh/en）在本輪開始前已有別的 session 的未提交改動，本輪沒有碰。

## 第八批與第九批（2026-12-19）

範圍：第八批 15 篇、第九批 16 篇，共 31 本書的二手材料導讀（皆中英兩篇），補齊系列 order 0–112 共 113 篇。

### (a) 說法不一致與前後矛盾 — 已修
- **Ajani 2021 聚焦組合**：Kosslyn 篇原寫「結論標題、強調色與標註」，依 Knaflic 篇與 focus-over-declutter 核對的全文改成「強調色與一句同色標註」，並修正對應 evidence；Knaflic 篇同步說明部分圖的標題改寫屬去雜訊步驟。改：kosslyn-graph-design（zh/en）、evidence。
- **Skau 2015 重複句**：Tufte《VDQI》中文版同一段出現兩次「唯一例外」；刪掉重複句，並把表格「chartjunk 都該刪」補上原文 within reason 但書，免得和正文矛盾。改：tufte-visual-display（zh）。
- **Tufte《Visual Explanations》挑戰者號資料**：末段「工程師只看有 O 形環問題的飛行」改成「當晚手上只有少數帶問題的飛行資料；Tufte 事後圖也延續這個框架」，避免與前文「當晚拿不到資料」衝突。改：tufte-visual-explanations（zh/en）。
- **Tversky「後來的研究」**：Heijstek 2011 早於書的 2019 年出版；標題改成「其他研究」，內文補「有些早於本書出版」，並把「全部思考」統一為「所有抽象思考」。改：tversky-mind-in-motion（zh/en）。
- **Meirelles 結構數**：把「上面六個欄位／six rows」改成「上面列出的六類結構」，修正表格欄數對不上。改：meirelles-design-for-information（zh/en）。
- **Gigerenzer 算術**：7/77 約 9%、8/107 約 7.5%；原寫「一成一」「稍多於百分之八」，中英都改。改：gigerenzer-risk-savvy（zh/en）。
- **Schwabish 改圖順序**：統一「先設灰並拿掉無關格線，加聚焦後再檢查搶眼元素」，消除與「最後才刪」的矛盾；「它的位置是」改成「它是一本」。改：schwabish-better-dataviz（zh/en）。
- **Smith 未讀章節與測試步驟**：移除「第 14 章」斷言改依公開書評；把先遮標題又檢查標題影響的矛盾改成先看完整圖再遮標題的兩段測試。改：smith-how-charts-work（zh/en）。
- **Knaflic 結尾**：「做完這六步就有一張對照表」改成「把建議套用到自己的一張圖上」。改：knaflic-storytelling-with-data（zh）。
- **其他小修**：Monmonier 白色謊言加白話、人數面量圖說明與標題；Huff 年份／補充數／半附加數字；Lima 雙重否定、弧線圖統一與試讀任務；Minto 人稱與譯法、補課堂研究非對照實驗；McCloud「就會卡住」改「可能會」；Munzner 檢查題改成「適合這個任務的通道」；Yau 探索段與反駁「讓資料說話」統一；Mayer「保留」歧義；Mccandless 顏色代表用途；Sato「分懂」白話；日本図解書「同年」改 2020、受測者改讀者；Rosling 移除殘留「〔table：五問〕」標記。

### (b) 補連結與總覽
- 系列總覽 zh／en 的每段延伸補上第八、九批 31 篇，並順手補齊 4 篇既有未連上的條目（Zacks & Tversky、誰在管誤導圖表、Tufte《Visual Explanations》、The Pudding）；兩版各 113 篇全部有連結。
- 新 31 篇只連既有第一到七批；中英每篇站內系列連結集合一致（linkdiff 0），`check-series-plan` 綠，所有系列連結指向存在的檔案。
- 中英互連連結檢查修正 2 處：mccandless-information-beautiful、tufte-visual-display 的 en 版多出的站內連結已補到中文版。

### (c) 冷讀
- 每篇自做冷讀後，主 session 另以 Codex 對 31 篇 zh 渲染正文各做一次獨立冷讀，回答存在 `.work/research/infographic-design/codex-cold/ans/<slug>.md`，摘要與已修項目記在各篇 `.work/reviews/2026-12-10-infographic-<slug>.md` 的「Codex 獨立冷讀」。
- 冷讀抓到的算術、矛盾、規劃語氣與人稱問題已直接改稿，中英同步。

### 驗證
- `pnpm verify`：all green（astro check、lint、check:references、check:post-quality、check:tw、check:series-order、check:series-plan、check:lang-parity、diagram geometry/text、no-emoji、skills-sync 等全過）。
- 未 commit；工作區其他既有未提交改動沒有碰。

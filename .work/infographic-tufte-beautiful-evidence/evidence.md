# 查證紀錄：Tufte《Beautiful Evidence》（order 28，slug tufte-beautiful-evidence）

日期：2026-12-15。工具：Groundlane web_fetch／web_search（主）、curl（Wayback 與官網圖檔、PDF）、pdftotext、Read（逐頁看草稿頁面圖）。

## 讀了哪些正文（書的部分）

書是全頁排版的圖檔，草稿頁全部下載後逐頁讀圖。

| 章 | 來源 | 讀了什麼 | 備註 |
|---|---|---|---|
| Sparklines: Intense, Simple, Word-Sized Graphics | Ask E.T. 修訂版草稿 thread msg_id=0001OR（2004-05-27 貼出）；Wayback 20050527080555；頁面圖從官網 /wp-content/uploads/bboard/images/0001OS-*.gif/jpg 取得（17 張） | 草稿第 3–19 頁全部 | 官網現存的 notebook 頁只剩定義與後來補的例子，寫「See Beautiful Evidence, 46-63」。初版草稿 msg_id=0001Eb（2004-02-19）有 9 張頁面圖，只讀了討論串文字（Eytan Adar 對疊放走勢小圖的質疑、Tufte 回覆 wordlike、bumps chart 討論），頁面以修訂版為準 |
| Links and Causal Arrows: Ambiguity in Action | https://www.edwardtufte.com/notebook/links-causal-arrows-networks/（datePublished 2004-08-12） | 前 9 張頁面圖＝草稿第 8–15 頁（Barr 封面、Barr 段落、地圖線型圖例、Teilhardina 分支圖兩頁、Feynman 圖兩頁、SARS 兩頁）；其餘 10 張是留言附圖 | Engelhardt 引定稿 p.70 原句 "arrows, links, and other connectors should become more articulate, more differentiated, less generic." |
| Corrupt Techniques in Evidence Presentations | https://www.edwardtufte.com/notebook/corrupt-techniques-in-evidence-presentations/（datePublished 2005-01-13） | 9 張頁面圖：卷首引文頁、章首頁、Effects Without Causes（頁 4–5）、Cherry-Picking（頁 6–9）、Punning（頁 13）；另 2 張是留言附圖（WSJ Laffer 圖等） | 官網頁首寫明 "a draft of a Beautiful Evidence chapter (which is 16 pages long in the published book)"。草稿章名副標是 "Effects Without Causes, Cherry-Picking, Punning, Chartjunk"；定稿章名依 Few／Engelhardt 是 "Corruption in Evidence Presentations…"。草稿第 2 段寫 "These 3 chapters"——草稿時期這部分原本是三章 |
| The Cognitive Style of PowerPoint | https://www.edwardtufte.com/notebook/powerpoint-does-rocket-science-and-better-techniques-for-technical-reports/（2005-09-06） | 只確認 Tufte 留言（2006-04-25）"This essay is also a chapter in Beautiful Evidence." | 內容由系列另一篇（tufte-powerpoint-columbia）處理，本篇只放一段＋連結 |

沒有公開正文、只透過書評知道的章：Mapped Pictures、Words, Numbers, Images—Together、The Fundamental Principles of Analytical Design、Sculptural Pedestals、Landscape Sculptures。正文提到時一律寫「依 Engelhardt／Few 的書評」。

## 書的核心主張（1a）

- 官網書頁 https://www.edwardtufte.com/book/beautiful-evidence/ ：「Evidence is evidence, whether words, numbers, images, diagrams, still or moving.」「Beautiful Evidence is about how seeing turns into showing… provides analytical tools for assessing the credibility of evidence presentations.」頁面 meta 寫 2006、214 Pages（書評多寫 213 pp.，正文不寫頁數）。
- 定稿導言 p.9（Few 轉引）："Making an evidence presentation is a moral act as well as an intellectual activity… consumers of presentations should insist that presenters be held intellectually and ethically responsible for what they show and tell. Thus consuming a presentation is also an intellectual and a moral activity."
- 草稿章首（corrupt）原句："Making a presentation is a moral act as well as an intellectual activity." → 草稿與定稿字句不同，正文提醒讀者引用以紙本為準。
- 走勢小圖章草稿 p.17："It is all evidence, after all."
- Tufte 身分：官網 About 頁 "statistician and artist, and Professor Emeritus of Political Science, Statistics, and Computer Science at Yale University."
- 出版時間：Few 2006-08-08 書評「In July, 2006 … finally became available」。

## 走勢小圖章（草稿逐頁重點）

- p.3 血糖演進：glucose 128 → 前方加「最近 80 次讀數」的線 → 最後一點與數字同用紅色 → 灰帶表示正常範圍 → 疊 4 個指標（glucose 128、respiration 16、temperature 99.2、WBC 8,800）。定義："small, high-resolution graphics embedded in a context of words, numbers, images. Sparklines are data-intense, design-simple, word-sized graphics."
- p.4 wordlike：11 點字的一個字母有 20–100 個可辨細節；6–7 字母的單字 100–700 個。兩檔基金各 250 天。
- p.5 應嵌在文字和表格；「writing with data graphics」；Galileo 1613《Istoria e dimostrazioni intorno alle macchie solari》把土星的形狀直接畫進句子。
- p.6 二元變數：棒球勝負 whisker；Orioles 161 場；主客場加橫線；紅色＝完封；整組 3,852 個數字。
- p.7 Powsner & Tufte 病人 17 年門診與住院；小鼠神經元、小鼠活動（Nature 2003）。
- p.8 歐元匯率：紅＝最舊與最新、藍＝年度高低；"reduces recency bias"；14 個字寬；表格 24 個數字 vs 走勢小圖約 14,000 個數字（readable from 1 to 2 significant digits）。
- p.9 NYT 2003-08-10 十檔熱門基金表；走勢小圖版資料區只比原表大 21%，多出約 2,500 個數字的概略樣貌；PIMCO 是唯一債券基金，走勢和其餘 9 檔不同。每欄 160 條、每頁 400,000 個額外數字。
- p.10–11 散佈圖邊緣分布、劍橋划船 bumps chart（12 季、3,252 場）。
- p.12–15 瑞士地圖、Dürer 1514 版畫、EEG、Marey 1868、人類 7 號染色體；"About 5% of the graphics currently published in Nature and Science … sparkline-like intensities"。
- p.16 長寬比：引 Cleveland 的 45° 規則（banking）；太陽黑子兩圖；實務建議：先用字高允許的最大高度，再調水平長度讓平均斜率接近 45°。財經走勢小圖 5:1、整季棒球 20:1、DNA 約 300:1。
- p.17 去量化（Dequantification）：無刻度，靠灰帶、連到數字、旁邊標起訖高低值；"most sparklines will be quantified largely by the surrounding context"。製作：當時建議 InDesign/Illustrator＋統計軟體；批評「依資料型態分軟體」。
- p.18 視覺雜訊：二元走勢小圖的白縫、摩爾紋；外框造成的負空間；四色印刷的網點；"Do the prominent visual effects convey relevant content?"
- p.19 解析度：紙 >1,200 dpi，當時螢幕低；"data densities 5 to 500 times those of conventional statistical graphics and tables"。

## Tufte 自己後來的提醒（官網 notebook，sparkline-theory-and-practice）

- 「Diluting Perceptual Cluster/Streak Bias」：人看隨機資料也會看到連勝、趨勢；做法是把同一季勝負依整體戰績與主客場加權打亂產生 10 條隨機序列，和真實那條並排，「Hard to see the difference between real and random.」
- 「General idea = max[data], min[design]」「Should have design minimization, not data minimization.」

## 初版草稿討論串（msg_id=0001Eb，Wayback 20050305160041）

- Eytan Adar（2004-03-03）：疊放的走勢小圖各自壓縮到字高，基準不見，+/-100 在 500 和在 5000 上意義不同，可能造成不該有的比較。
- Tufte 回覆名稱：「The key word here is 'wordlike'」。

## 箭頭章（草稿 p.8–15）

- Barr 1936《Cubism and Abstract Art》封面：45 年、80 個字、51 個箭頭；「what exactly do the arrows mean?」；沒有箭頭也是主張（為何 Futurism 只有 1 支箭頭射出、Modern Architecture 一支都沒有）。
- 地圖：三份圖例分別區分 34、15、17 種線（新加坡、日本、甘比亞）。
- Teilhardina asiatica 分支圖（Nature 2004）：33 棵一樣精簡的樹取共識；指數報到 4 位有效數字；頭骨 "54.97" million years "suspiciously precise"。
- Feynman 圖：1949 首張圖所有線同粗細是設計錯誤；1983 電子磁矩用 900 張圖、10 萬項算到 12 位有效數字。
- SARS 擴散圖（Guan et al., Lancet 2004）：好做法五點——聚焦因果、多種來源與層級、標註連線（虛線＝不確定路徑）、標註名詞、設計精簡（組織圖不必用方框）、可信度（作者、期刊、資金）。

## 證據腐敗章（草稿 p.3–9、13）

- 章首："Making a presentation is a moral act…"；消費者端："consuming a presentation is an intellectual activity and a moral act."；"open mind but not an empty head"。
- Effects without causes：9/11 委員會報告 p.265 一段 5 個被動動詞、3 個主動動詞的主詞是含糊的 "domestic agencies"；條列式：HBR 1998（Shaw, Brown, Bromiley）3M 案例——三個目標可對應三種因果模型。建議：把因果模型畫成箭頭圖。
- Cherry-picking：Chalmers 等門靜脈分流手術 53 篇研究——6 篇隨機對照試驗中 0 篇「明顯熱衷」，47 篇設計差的有 34 篇明顯熱衷（72%）。Tufte 自己 1978 年《Political Control of the Economy》248 個 t 統計量的分布。每季財報剛好打敗預估一分錢。
- 模型搜尋：k 個變數有 2^k−1 種模型，10^5 到 10^8 個配適模型；過度配適。
- Recognize／Ask 各三點：(1) 結論是不是證據建構過程的產物？(2) 偏好的觀點有沒有壞了分析？(3) 決定有多依賴這份報告？
- Punning（p.13）：significance、confidence 等統計詞的日常意義被拿來借光。

## 書評（晚期作品的評價）

- Stephen Few，〈Beautiful Evidence: A Journey through the Mind of Edward Tufte〉，Perceptual Edge，2006-08-08（PDF 全文讀）：最喜歡走勢小圖章，"brilliant, practical, and necessary"；全書像一系列散文、例子偏歷史、最後兩章雕塑離題；PowerPoint 章沒交代 2,000 張投影片怎麼抽樣、28 本範本書是哪些；不同意「除了小報廣告都要用專業統計軟體」(p.153)；反對 Tufte 把文字和圖完全不分（文字是循序讀、圖是平行看）。
- Yuri Engelhardt，Information Design Journal 15(2), 2007, pp.190–193（作者網站全文讀）：Tufte 把前四章中的三章草稿貼上 Ask E.T. 收意見，認為這讓那幾章更成熟；第 1–5 章（pp.1–139）比第 6–9 章（pp.140–209）有用；「running out of focus」；指出 Tufte 自己也用 "blatant rhetorical ploys"（p.141），如用「3 planets」證明原則跨文化、拿史達林閱兵照比 PowerPoint；Mapped pictures：給照片加比例尺、標籤、比較與疊圖，"it will be useful to show viewers both the unmapped and the mapped images"（p.45）；六項分析設計原則（Minard 章）。
- 另見但未用：Sherman Dorn 2007 部落格、Larry O'Brien 2006 部落格（只讀搜尋摘要，不列參考資料）；Laura Perini（Isis 2007）、Colin Tapper（2007）只見書目資訊。

## 後來的實驗（全文讀）

- Bauer, Guerlain, Brown 2010, JAMIA 17(4):416–424（PMC2995657）：12 名醫師、小兒加護病房 4 位病人、走勢小圖版 vs 表格、放聲思考。圖較快（3.6 vs 4.4 分鐘）；37% 的解讀在兩種版面間不一致；圖較能看出範圍內的趨勢，「obscured small deviations from normal」；設計檢討："The current size obscures slightly abnormal values"。
- Torsvik, Lillebo, Mikkelsen 2012（2013 刊）, JAMIA 20(2):325–331（PMC3638193）：20 名醫學生、4 種呈現（表格、絕對多線圖、走勢小圖、相對多線圖）、4 種病人。走勢小圖版「較少被判為超出參考範圍」（相對其他三種都顯著）；作者解釋走勢小圖每個檢驗的解析度最低，稍微超出時線貼在灰帶邊上看不出；表格用紅字標超出值最醒目。長期、多次檢驗時線圖約快一倍；簡單病例表格就夠。偏好：複雜病例 20 人中 16 人選走勢小圖。結論："none of the visualization techniques appeared to be ideal in all settings"。
- Goffin, Bezerianos, Willett, Isenberg 2015, CHI EA（作者 PDF）：12 名視覺化／HCI 博士生；放在字上、字右、可點開或不放，讀句時間差不到半秒；文字和小圖說法互相矛盾時，37% 發現矛盾；沒發現的人答案多取自小圖（45%）而不是句子（17%）。只是單句、小樣本。

## 工具

- Google 試算表 SPARKLINE：https://support.google.com/docs/answer/3093289 ，選項 charttype（line／bar／column／winloss）、ymin／ymax、color、firstcolor／lastcolor 等。
- Microsoft 走勢圖說明頁連結 404（support.microsoft.com 舊網址），未寫 Excel。

## 正文刻意不寫

- 「sparkline 由 Tufte 發明」：Tufte 2016 sparkline 歷史頁列出幾百年來的類似圖；正文只寫「他命名並系統整理」——依修訂版草稿與官網定義頁。
- Nature/Science 5% 的說法：Tufte 自述，沒有方法，正文不用。

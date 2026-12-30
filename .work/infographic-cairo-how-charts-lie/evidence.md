# 查證紀錄：Cairo《How Charts Lie》導讀（order 16）

查核日期：2026-12-15。正文只根據出版社公開的導論與 Marketplace 摘錄寫書的內容；第 2–6 章只引章名。

## 讀到的書本正文

| 材料 | 取得方式 | 範圍 |
|---|---|---|
| 導論 PDF（Dropbox，作者部落格 2019-10-08 公告 Norton 同意公開） | curl `?dl=1` 下載 → pdftotext；23 頁（書名頁、推薦語、購書頁＋導論正文 pp.1–19） | 全文讀完 |
| Marketplace 書摘（2019-11-19，「Used with permission of the publisher」） | Groundlane web_fetch 403（CloudFront）→ firecrawl_scrape 成功 | 全文讀完；未標章節，正文不指派章號 |
| 繁中版目錄 | 天瓏書店頁（Groundlane browser-challenge 失敗 → firecrawl 成功） | 只用章名 |
| 英文目錄交叉 | Groundlane web_search 摘要（Lords Library 目錄、ICPL、LAPL、SWD 社群）；ICPL 本頁 429、Lords 頁 challenge 失敗 | 只當交叉確認，未列參考資料 |

沒用：archive.org 借閱本、Google Books、盜版站。

## 導論逐條對原文（pdftotext 行文）

- Trump 2017-04-27 與三位 Reuters 記者；引語 "Here, you can take that, that's the final map of the numbers. It's pretty good, right? The red is obviously us." ✓
- "Roughly, 80% of the map's surface is red"；Trump 46.1%、Clinton 48.2% ✓
- Posobiec《Citizens for Trump》封面；建議改名 Counties for Trump ✓
- 自由派泡泡圖只畫贏家票；選舉人票 304／227 ✓
- 作者 "I've spent the last two decades making charts and teaching others"；"Originally from Spain" ✓
- Krugman：SOTU 2018-01-30 之後的專欄；"a few recent bobbles"；圖到 2014；"FBI already had solid stats for 2016 and a preliminary estimate for 2017"；2015–2017 上升 ✓；"never attribute to malice what could be more easily explained by absentmindedness, rashness, or sloppiness" ✓（正文改寫為中文意譯）
- 酒吧殺手：8 other people + you = 9，殺手殺 50，平均 5 ✓
- Fox 2012-07；35% → 39.6%；"most conspicuous trick in the book"；"There are many others that are far less easy to spot" ✓。重畫圖縱軸刻度 34%–40%（正文只寫「不從 0 起算」）
- "Even if a chart is correctly designed, it may still deceive us because we don't know how to read it correctly" ✓（中文意譯）
- Pew 2015-09-10 調查，"roughly 4 out of 10 people in the survey (37%) couldn't interpret it correctly" ✓；Pew short read 2015-09-16：63% 選對 ✓
- Columbia（Adriana Arcia）"more than 100 people"；"But a whole pineapple?" ✓
- NYU 2014 說服力研究（正文未用）
- Steve King 2018-02 推文 "16.74 times"；表；生態謬誤；確認偏誤 ✓
- "Charts may lie in multiple ways: ..." 逐字 ✓；"Very often, charts lie to us because we are prone to lying to ourselves." 逐字 ✓
- Balchin 1950 年代創 graphicacy；1972 演講 ✓
- "By becoming a better chart reader, you may also become a better chart designer." ✓
- 結尾 "spot the lies but also recognize the truths in good charts" ✓

## Marketplace 摘錄

- 30 人公司；男女人數相同；three-fifths 女性薪水高於同職級男性；男性平均較高（$65,583 vs $63,583）✓
- BBC 2018-02-22 Barclays "up to 43.5% less"；同職級薪資接近；女性多在基層 ✓
- "I've made most of the mistakes I call out in this book" ✓

## 書籍資訊

- Norton 書頁（firecrawl；Groundlane 只回殼）：256 pages；"University of Miami"；"an updated afterword on the graphics of the COVID-19 pandemic" ✓
- 繁中：商周 2020，洪夏天譯，ISBN 9789864779222（國資圖書目、天瓏）✓
- Pew short read（Groundlane）：Cairo 引語 "Visualizations should be read. They are like a piece of text." ✓

## Lisnic et al. 2023（作者版 PDF，sci.utah.edu，curl＋pdftotext，全文讀完）

- 抽樣：2020-05-15 至 2021-09-06 COVID 推文；英文、含圖、非轉推；Naive Bayes＋Inception V3 篩選 → 80,400 → 隨機 33,808 → 人工剔除 → 9,958 ✓
- 4 位標註者對 400 則評「多騙人」，Krippendorff α 0.243（正文只寫「幾乎無法達成共識」）✓
- 誤導定義：opinion tweet＋reasoning error ✓
- 中立 84.5%（8,419）✓
- 設計違規 12%；有/無推論錯誤 11%/13%；與立場無關（χ² p=0.36）✓；COVID-skeptic 87% 無違規 ✓
- 違規種類：dual axis 5.4%、area/volume 5.0%、truncated 1.2%、inverted 0.6% ✓
- 推論錯誤 RE1–RE7 與例子（瑞典、2020/2021 夏季、1 in 23、15%、烏拉圭、冰島/奈及利亞 >200 倍檢測、CDC Barnstable）✓；incorrect reading 最少 ✓
- 儀表板截圖占 COVID-skeptic 圖 >40%；opinion tweets 58% 為可信來源截圖 ✓
- vulnerable visualizations 定義 ✓
- 兩個解釋（花較長時間、資訊仍在可被揭穿）✓
- Lo et al. 57% ✓
- 設計建議：CDC 圖加族群接種率；小字註記改成依地區變化、反映在曲線上 ✓
- 限制：英文 Twitter COVID；只抓文字中明講的誤讀；第一作者一人標全量（兩位作者 200 則樣本迭代定稿）✓

## Pandey et al. 2015（ACM PDF，firecrawl pdf parser，全文）

- MTurk；倒置軸實驗 80 人 → 78 有效；control 40 人 39 對（97.5%）；deceptive 38 人 7 對、30 錯、1 不確定 ✓
- 刺激物：虛構城鎮安全飲用水、majority ethnic group、line-area chart；正確「improved」✓
- 截斷長條：Likert 1–5，deceptive 2.77 vs control 1.45，p<0.001 ✓（正文只寫「覺得差距比較大」）

## Rho et al. 2024（作者 PDF pages.cs.wisc.edu；eScholarship curl 回空檔）

- 78 名大學生，排除 10 → 68 ✓；14 種、112 張、受試者內 ✓；指導影片要求快速讀圖 ✓
- 倒置 y 軸折線 0.970 → 0.165（表 2），OR≈7.144，第二（manipulated x OR≈15.4）✓
- 截斷 y 軸（線 1.508、長條 1.439）"negligible"；compressed、pictorial bars 不顯著 ✓
- 「potentially surpassing the impact of 3D effects」✓
- 限制：大學生；題型不同 ✓
- 參考文獻含 Cairo (2019) How Charts Lie ✓

## Skepchick 2014-04-17（firecrawl；Groundlane browser 失敗）

- Chan 推文 2014-04-15 "I prefer to show deaths in negative terms (inverted). It's a preference really, can be shown either way." ✓；靈感圖為伊拉克圖（visualisingdata IRAQ.jpg），滴血效果 ✓
- Stand Your Ground 2005 ✓

## 工具降級紀錄（toolDegradation）

- Marketplace：Groundlane 403 → firecrawl ✓
- Norton：Groundlane 只回 header → firecrawl ✓
- Skepchick、天瓏：Groundlane browser 失敗 → firecrawl ✓
- ACM fullHtml：curl 遇 Cloudflare → 改作者版 PDF（Lisnic）、firecrawl PDF（Pandey）
- eScholarship PDF：curl 空檔 → 作者網站 PDF
- ICPL/Lords 目錄頁：429／challenge；改用繁中目錄（天瓏）為正文依據

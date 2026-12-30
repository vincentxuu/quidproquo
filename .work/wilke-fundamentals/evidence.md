# Evidence：Wilke《Fundamentals of Data Visualization》導讀（infographic-wilke-fundamentals）

日期：2026-12-14。

## 書的正文怎麼讀

- 授權公開全文：https://clauswilke.com/dataviz/（作者首頁註明 CC BY-NC-ND 4.0；網站是「complete author manuscript before final copy-editing」）。
- 原始碼快照：`git clone --depth 1 https://github.com/clauswilke/dataviz`，HEAD 153c1bbe5ed113c44156c355a662f765e5595212（2020-08-19）。用 awk 去掉 R chunk 後讀正文。
- 逐字讀完：index、Preface、Ch.1 Introduction、Ch.17 proportional ink、Ch.19 color pitfalls（主要段落）、Ch.23 balance data/context、Ch.24 small axis labels、Ch.26 no 3D、Ch.29 telling a story（主要段落）、Annotated bibliography。
- 讀相關段：Ch.3（Nonlinear axes＋linear-log-scales 圖的程式碼，確認第 4 格 stamp_wrong 的軸標題是 log10(x)）、Ch.7（titanic-ages-dens-negative 圖說）、Ch.10（A case for pie charts）、Ch.11（Nested proportions gone wrong）、Ch.22（Figure titles and captions 開頭）。
- 線上版對照：Groundlane web_fetch introduction.html，ugly/bad/wrong 三條定義與圖 1.1 圖說與原始碼一致。
- 章節順序與編號：`_bookdown_final.yml`；與繁中版目錄（博客來／華通書坊頁）一致（第十七章 比例墨水原理、第二十三章 平衡資料和上下文、第二十四章 使用較大的軸標籤）。

## 蓋章數量（正文「bad 約四十、ugly 二十多、wrong 4」）

`grep -oh "stamp_[a-z]*" *.Rmd | sort | uniq -c`：stamp_bad 42、stamp_ugly 24、stamp_wrong 4、stamp_phantom 2。
wrong 四處：introduction.Rmd（ugly-bad-wrong-examples 第 4 格）、coordinate_systems_axes.Rmd:232（log 軸標題）、nested_proportions.Rmd:128（bridges pie 135%）、visualizing_distributions_I.Rmd（titanic-ages-dens-negative）。
限制：這是原始碼裡的呼叫次數，一次呼叫通常是一張圖或一格；紙本可能略有出入，所以正文寫「約」並說明是線上版原稿。

## 逐條原文

- 核心主張：Ch.1 第一段 "Data visualization is part art and part science. The challenge is to get the art right without getting the science wrong and vice versa." 設計師 "play fast and loose with the data"。
- Preface："please don't take anything I say as gospel"；"ear"／"eye"；"I do not discuss code or programming techniques anywhere in this book"；書來自 "working with students and postdocs in my laboratory on thousands of data visualizations"。
- Ch.1：三部結構；照 message 分章；"I believe that only statisticians find this organization helpful"；只談靜態圖；三級定義逐字；圖 1.1 圖說（A=3,B=5,C=4；bad 各自 y 軸；wrong 無 y 軸、看起來 1,3,2）；"ugly rating is more subjective"、"boundary between ugly and bad is somewhat fluid"；未標記的圖 "at least acceptable…could be printed as is"。
- Ch.11：bridges pie "slices add up to 135%"；side-by-side bars "not technically wrong…labeled it 'bad'"，讀者可能以為五種橋。
- Ch.17：比例墨水原則引 Bergstrom & West 2016；Hawaii bars 從 $50,000 起（stamp_bad）；FB 股價 "y-axis range…would be questionable even without the shading"；"Bars on a log scale represent ratios and must always start at 1, and bars on a linear scale represent amounts and must always start at 0"；對數軸數量改用點；pie "we are typically not judging the angles"、"human perception primarily judges distances and not areas"。
  - 注意：Wilke 說人主要判斷距離、不擅長面積；正文只寫「讀圓餅時我們看的多半是面積，不是角度」，與 Ch.17 "the dominant visual property we notice is the size of the areas of each pie wedge" 一致。
- Ch.19：popgrowth 彩虹長條 stamp_ugly；Texas rainbow map stamp_bad；Okabe–Ito 八色表。
- Ch.23：Tufte data-ink 定義與 "Maximize the data–ink ratio, within reason"（Wilke 加強調）；"neither elegant nor easy to decipher"；Titanic 小圖 "more like a piece of modern art"；白格線 "I'm of two minds"，引 Haroz et al. 2015。
- Ch.24："If you take away only one single lesson from this book, make it this one"；三種版本的 bad/ugly；縮到印刷大小或走到房間另一頭看。
- Ch.10："A case for pie charts"；第 8 屆聯邦議院 CDU/CSU 243、SPD 214、FDP 39（SPD+FDP=253）。
- Ch.29：Bateman 2010、Borgo 2012；isotype 圖示。
- Bibliography：Historical texts 說明 "influential at the time…similar material can now be found elsewhere or in more modern form"；Tufte VDQI 評語逐字（"numerous recommendations that have not stood the test of time…excessively minimalistic"）；VDQI "introduced concepts such as chart junk, data-to-ink ratio, and sparklines"（正文只寫資料墨水比與 chartjunk，sparkline 的出處有爭議，不寫）。

## 作者與版本

- clauswilke.com（Groundlane web_fetch）：Professor of Integrative Biology, UT Austin；cowplot、ggridges、ggtext；ggplot2 regular contributor；"In 2019, Wilke published the book"。
- 繁中版：博客來 0010853444（403 擋機器人，內容由 Groundlane web_search/Exa 取得）、天瓏、華通、TAAZE：《資料視覺化：製作充滿說服力的資訊圖表》，張雅芳譯，歐萊禮，2020-03-31，384 頁。

## 後續研究

- Correll, Bertini & Franconeri 2020（arXiv 1907.02035 abs＋HTML v2，Groundlane）：Exp1 "no robust difference in the impact of truncation on bar charts and line charts"；Exp2 斷軸記號；Discussion "This qualitative bias occurs in both line charts and bar charts, as well as in bar charts that visually indicate either broken axes or the continuation of bars"；Conclusion "even when participants make accurate reports of the numbers they observe"。
- Franconeri et al. 2021：沿用站上〈讓重點跳出來〉的已核對寫法（研究筆記 cross-check.md 第 96 列）。
- Skau & Kosara 2016：沿用站上〈圓餅、3D 與面積圖示錯在哪〉已核對寫法（seg-A S11 ✅）。
- Bateman 2010 四次重做：沿用站上〈裝飾圖表比較好記嗎〉tldr（2023 年重做四次、長期記憶優勢在線上表單版消失）。
- VizLinter（arXiv 2108.10299 PDF，curl＋pdftotext）：41 rules；"basic construction errors"；"Due to subjective considerations, there is no clear right or wrong judgment for such errors" 逐字。
- McNutt & Kindlmann 2018（mcnutt.in PDF，curl＋pdftotext）："can be configured to taste and selectively ignored"；spell checker 類比；"only seeks to improve the visualization the user is already building"。場地：C4PGV（VisGuides）workshop，PDF 也掛在 c4pgv.dbvis.de。

## 反證搜尋

- Groundlane web_search「Wilke "ugly, bad, and wrong" figures critique taxonomy visualization」：只找到書評與一般誤導圖分類，沒有專門檢驗或批評三分法的研究。
  - Bebeau 2019 書評（Numeracy 12(2)，digitalcommons 摘要頁，Groundlane）：正面評價，提到 good/bad/wrong/ugly 標記；記錄英文版首發 2019-03-15。PDF 版 curl 拿到的是 HTML 擋頁，Groundlane 對 PDF 回 browser error；摘要已足夠（沒有用在正文）。
  - Nguyen, Jung & Gupta 2021（Visual Computing for Industry, Biomedicine, and Art）：PMC 與 doi 皆 403／CAPTCHA，改用 Europe PMC fullTextXML 讀到全文；只引用 Wilke 當彩虹色階的例子來源，沒有討論三分法。
  - Bresciani & Eppler 2015 誤導圖分類（認知／情緒／社會風險）：只讀到摘要，分類軸不同，沒有用在正文。
- 正文因此寫「沒有人專門拿實驗檢驗三分法本身」，以 linter 的分界當後續發展。
- 對 Wilke 的立場（反極簡、截斷軸屬知覺問題）找到的研究都是支持方向；「刪到哪裡剛好」沒有實驗界線，正文已寫明。

## 圖

- 決策流程圖中英兩版：`pnpm exec tsx scripts/diagram-preview.ts` 全部 ✓；看過淺色桌面、深色桌面、淺色手機截圖。英文第一格原字貼邊，改成 "If broken, can readers / still get the numbers?"。手機寬度下圖會橫向捲動（與系列其他 640 寬的圖相同）。

## 2026-12-19 圖表改版

文章原 `diagram` 框線流程圖改為 `infographic-design` 獨立 SVG（`public/images/posts/2026-12-10-infographic-wilke-fundamentals/rule-levels.svg` 與英文版 `rule-levels-en.svg`），內容依原第 115–123 行與第 167–171 行表格，無新增數據。渲染與盲選紀錄見 `.work/article-trial-20261219/wilke/`。

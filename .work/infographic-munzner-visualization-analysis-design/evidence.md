# 查證紀錄：Munzner《Visualization Analysis and Design》二手材料導讀

文章：
- `src/content/posts/design/2026-12-10-infographic-munzner-visualization-analysis-design.md`
- `src/content/posts/design/2026-12-10-infographic-munzner-visualization-analysis-design-en.md`

查核日期：2026-12-19（所有今日重新打開的頁面以 curl 短逾時抓取，PDF 以 pdftotext 取全文；研究筆記已標 ✅ 的來源沿用筆記原文核對）。

## 1. 材料類型與讀取範圍

這篇是二手材料導讀，沒有讀全書正文。書的正文沒有公開（`books-public-text.md`：❌；作者公開 113 張圖解與涵蓋全書的投影片，但不是正文）。文章開頭第二段已明講。

### 今日實際打開並讀完的來源

| # | 來源 | 類型 | 讀取程度 | 網址 | 筆記／關鍵原文 |
|---|---|---|---|---|---|
| S1 | Munzner, VAD 官方網站 | 作者自建書目頁（出版、圖解、影片、投影片、勘誤、課程使用、訪談／書評連結） | ✅ 全文（HTML 30,806 bytes） | https://www.cs.ubc.ca/~tmm/vadbook/ | `Last update` 頁尾顯示 `Jul 21 2025`；列出 2014 一版、`Figures: 113 total. All diagrams in PDF format for download. Free to use with attribution (CC-BY-4.0 license).`、`6.5 hrs total InfoVis@UBC YouTube playlist of 22 segments covering entire book from October 2021`、2025 Jan UBC 課程與多校用書清單、勘誤 `All errors noted so far in first edition` |
| S2 | Munzner, 圖解下載頁 | 作者公開圖解與授權 | ✅ 全文 | https://www.cs.ubc.ca/~tmm/vadbook/figures.html | `Diagram figures on this page are released under the Creative Commons Attribution 4.0 International license (CC BY 4.0), to be credited as "Visualization Analysis and Design. Tamara Munzner, with illustrations by Eamonn Maguire. A K Peters Visualization Series, CRC Press, 2014."` |
| S3 | Munzner, CPSC 547 Day 5「Marks and Channels」投影片（2017-01-17） | 作者公開課程講義 | ✅ 全文（PDF→text，268 行） | https://www.cs.ubc.ca/~tmm/courses/547-17/slides/marks.pdf | 第 4 頁通道表；第 6 頁 `marks – geometric primitives (points lines areas)`、`channels – control appearance of marks`；第 9 頁 `effectiveness principle – encode most important attributes with highest ranked channels`、`expressiveness principle – match channel and data characteristics`；第 12 頁 Cleveland & McGill 結果與 Heer & Bostock 2010 群眾外包結果圖 |
| S4 | Munzner,〈A Nested Model for Visualization Design and Validation〉IEEE TVCG 15(6):921–928, 2009 | 作者論文（親述模型與限制） | ✅ 全文（PDF→text，628 行） | http://www.cs.ubc.ca/labs/imager/tr/2009/NestedModel/NestedModel.pdf | 摘要四層與 `an upstream error inevitably cascades to all downstream levels`；引言四個 threats（wrong problem / wrong abstraction / wrong encoding-interaction / wrong algorithm）；§3 立即與下游驗證；`validation rather than evaluation`；§2.3 `this design process is rarely strictly linear`；§3.4 目標使用者做自己的工作；引言 `We conjecture that many past visualization designers did carry out these steps`；§7 `A clear limitation of this model is that it errs on the side of oversimplifying the situation.`、`the reductionist assumption that complex sensemaking tasks can be broken down into low-level components is unlikely to be completely true`、`by no means the only way` |
| S5 | Routledge 書籍頁 | 出版社書介、目錄、書評、版本資訊 | ✅ 全文（HTML 177,202 bytes） | https://www.routledge.com/Visualization-Analysis-and-Design/Munzner/p/book/9781466508910 | 書介：`breaks down visualization design according to three questions...`；`1st Edition`、`Copyright 2015`、`428 Pages`；Beatriz Sousa Santos 書評 `The nested model that unifies design and evaluation is particularly enlightening`；Chris North、Jarke van Wijk、Remco Chang 等書評 |
| S6 | Michael Gleicher,〈The Nested Model(s): A Reader's Guide〉VisSnacks（頁尾 2026-10-24） | 威斯康辛大學課程網站獨立導讀（二手） | ✅ 全文 | http://pages.graphics.cs.wisc.edu/VisSnacks/papers/nested-model | 三份官方來源（2009 論文、2014 書 Ch4、Meyer et al. 2015）；書 Ch4 詞彙 domain situation / task and data abstraction / idiom / algorithm；`what/why` 與 `how` 對應；blocks、angles of attack；`the book leaves these out. I think the caveat is worth keeping.`；Gleicher 版本 Scenario/Abstraction/Design/Details 與 8 個檢查點；`The recipe is not the model.`；`model was built for evaluating visualization research`；GenAI disclosure（Claude 起草、Mike 大幅修訂） |
| S7 | Michael Gleicher,〈Munzner: Visualization Analysis and Design〉VisSnacks 教材說明（頁尾 2024-08-24） | 課程指定教材評論（二手） | ✅ 全文 | http://pages.graphics.cs.wisc.edu/VisSnacks/resources/munzner | `closest thing to a "primary textbook"`；`graduate-level computer science textbook`；`limited use as a reference book, and it doesn't talk about practical issues at all`；`totally avoids the discussion of how to do implementation`；`leaves out (perception, implementation, specific designs...)`；`She tends to over-emphasize her own work... strong and specific viewpoint` |
| S8 | SFU CMPT 733 Lecture 7a | 他校公開講義（獨立對照） | ✅ PDF 取出目標段 | https://sfu-db.github.io/bigdata-cmpt733/Lectures/lec7a.pdf | `Expressiveness principle – Match channel characteristics and data type`；`Effectiveness principle – Encode important attributes with higher ranked channels [T. Munzner, 2014]` |

### 由研究筆記已標 ✅ 的來源沿用（今日未重抓全文，引用內容與筆記原文一致）

| # | 來源 | 類型 | 筆記 | 引用內容 |
|---|---|---|---|---|
| S9 | Franconeri et al., The Science of Visual Data Communication: What Works (PSPI 2021) | 實證綜述 | `seg-D-practice-concept.md` S20 ✅（並見 S19 反證欄） | 「排名只量『讀值精確度』，S20 指出看整體統計（平均、極值）時視覺系統快得多，任務不同排名不同」 |
| S10 | Lee, Park, Chang, Seo, Revisiting Channel Effectiveness (IEEE TVCG 2026) | 實證 | `seg-A-perception.md` S6 ✅ | 2026 crowdsourced 各任務約 105–150 人；七種通道在準確度、可分辨度、可分離度、跳出度四種任務上排名大幅變動；`length shows only moderate detection effectiveness despite top-tier accuracy, while area achieves the highest detection rates despite poor quantitative accuracy`；`prioritizing hue over luminance or saturation for highlighting when pop-out is the goal` |
| S11 | 站內研究筆記 facet-books / 規劃表 | 書目現況 | `.work/research/infographic-design/facet-books.md` B7、`.work/series-plans/infographic-design.md` Order 9 範圍卡 | 無第二版、無繁中譯本、OpenAlex 2,347（只當相對參考，未進正文） |

未使用：archive.org 借閱本、Google Books 片段、課程自行上傳的書章 PDF、Datawrapper Etherpad 書評（`notes.datawrapper.de/p/bookclub-munzner` 為 JS Etherpad，curl 僅取得工具列 HTML，未讀到內容，未使用）。

## 2. 主張與來源對照（兩份獨立來源才寫成「書主張」）

| 文章中主張 | 來源 1（作者方） | 來源 2（獨立） | 判定 |
|---|---|---|---|
| 書以 what、why、how 三問題拆解視覺化設計 | S5 出版社書介原句 | S6 Gleicher 導讀「整本書圍繞 what/why 與 how 這幾個問題組織」 | 兩源對上 |
| 2009 nested model 四層、上層輸出是下層輸入、外層錯往內傳 | S4 摘要與 §2、Fig.1 | S6 導讀整理、S5 Santos 書評提到 nested model | 兩源對上 |
| 表達力配型態、有效性把重要屬性放高排名通道 | S3 投影片第 9 頁 | S8 SFU 講義原樣引用並註明 Munzner 2014 | 兩源對上 |
| 通道分組與量值通道排名（共同刻度位置 → … → 體積）、mark/channel 定義 | S3 第 4、6、8、9 頁 | S9、S10 研究筆記均以這組通道為比較對象（seg-A S6、seg-D S19） | 作者講義直接引用 |
| 排名依據 Cleveland & McGill 與 Heer & Bostock 2010 | S3 第 12 頁與延伸閱讀 | 站內 order 5 導讀（Cleveland & McGill 1984／Heer & Bostock 2010 原文）與 seg-D S19 註記 | 兩源對上 |
| 書中第 4 章詞彙改為 domain situation / task and data abstraction / idiom / algorithm、加 blocks 與 angles of attack | 只有 S6 二手導讀 | — | 文中明寫「Gleicher 的導讀整理」「Gleicher 轉述的書中詞彙，不是這篇從正文抄來的」 |
| 書章未保留 2009 論文限制自述 | S4 論文有該段 | S6 指出書章未保留 | 寫成 Gleicher 的比對意見 |
| 作者自承模型 oversimplify、化約假設未必成立、非唯一做法 | S4 §7 原文 | — | 直接引自論文，不稱書中第 N 章 |
| 113 張圖解、CC BY 4.0、指定掛名字串 | S1 官網 | S2 圖解下載頁 | 兩頁同為作者官網，文中直接寫「書籍官網／圖解下載頁」 |
| 無第二版、官網 2025-07 最後更新 | S1 官網頁尾與勘誤 | S5 Routledge `1st Edition` | 兩源對上 |
| 22 段課程影片（2021 錄製）、投影片公開 | S1 官網 | — | 單一作者官網直接陳述，文中未加效果宣稱 |
| 無繁中譯本 | 研究筆記 facet-books B7 | — | 單一研究筆記，低風險書目事實 |
| 後續研究把排名縮回讀精確值、任務依賴 | S9 回顧 | S10 2026 實驗、order 5 導讀 | 兩研究筆記皆 ✅ |
| Gleicher 對書的定位與批評（研究所教科書、不談實務／實作、略過知覺、作者觀點強） | S7 原文 | — | 具名二手評論，文中寫明是 Gleicher 的教材說明 |
| 整書框架是作者主張；通道排名有實驗基礎 | S4 用 conjecture、S5 無實驗宣稱 | seg-D §3.2 Munzner 列「框架是作者主張；通道排名建立在 Cleveland & McGill、Heer & Bostock 等實驗上」 | 自製例子（五家門市營收）文中明確標示不是書中範例 |

## 3. 衝突與未解

1. 出版年：作者官網寫 2014，Routledge 頁面寫 `Copyright 2015`。文章寫 2014（依作者官網與書目慣例），未提版權年。
2. S6 VisSnacks 導讀頁面有 GenAI disclosure（Claude 起草、Gleicher 大幅修訂），它是大學教師的二手教學整理，不是原始出版品；文中凡引用書中詞彙／未保留限制段，都明寫是 Gleicher 的整理。
3. 書本正文未讀；章節細節（blocks、angles of attack、書中四層詞彙）只有 S6 這個二手來源，文章已照 BRIEF-batch-9 規則歸因。
4. Datawrapper 書評筆記為 Etherpad 動態頁，抓不到正文，未列來源；不影響主張（已有 S5、S6、S7 三份獨立評論）。

## 4. 工具紀錄（toolDegradation）

- 第一次批次用 Groundlane web_fetch 3 個 URL 時被中斷（`Tool execution interrupted`）；後續改用 curl 短逾時（15–25 秒）直接抓公開頁面與 PDF，全部成功，未再卡住。
- Groundlane web_search 正常（用於找 VisSnacks）、Routledge 頁面、圖解頁；搜尋片段（如 SIGGRAPH 2025 course abstract）只當線索，未讀全文的頁面未列進參考資料。
- `pdftotext`（poppler）抽取 S3、S4、S8 文字層成功。
- `pnpm check:references` 初次全站跑出 1 個其他文章的 error（平行批次正在改檔），稍後重跑為 0 error、本文無警告。

## 5. 範圍卡自查

範圍卡要求：what-why-how；expressiveness／effectiveness；nested model；書無二版；圖 CC-BY。全部寫進正文與中英兩版，沒有縮小範圍。範圍卡聚焦問題「what-why-how 怎麼把選圖變成可檢查的步驟？」由三欄表、兩條編碼原則、四層驗證與今晚動作回答。

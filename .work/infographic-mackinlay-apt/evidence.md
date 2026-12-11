# 查證紀錄：Mackinlay 1986 APT 導讀（2026-12-12）

## 工具鏈
- Groundlane document_parse 讀 APT PDF：OUTPUT_LIMIT（上游 byte limit）兩次 → 改 curl 下載同一 URL，pdftotext 取文字層（13,040 字），第 125 頁（Fig. 14/15）用 pdftoppm 轉圖逐格核對排名。
- Show Me PDF：curl 與 Groundlane web_fetch 都是 403（Akamai）→ Exa web_fetch_exa 讀到全文（含 §7 評估）。toolDegradation：Groundlane→Exa。
- 其餘（McColeman 2021、Draco 1/2、Too Many Cooks、Voyager、CompassQL）curl 下載 PDF + pdftotext，全文 grep。
- Groundlane web_fetch：Tableau Show Me 說明頁、IEEE VIS ToT 頁、Best Paper 頁、arXiv 2602.20084 摘要、Esri Press Bertin 書頁。

## APT 原文（ACM TOG 5(2):110–141，PDF：iihm.imag.fr Grenoble 課程鏡像，全文讀完）
- 作者單位：Stanford；現址 Xerox PARC；ONR 補助；指導教授 Michael Genesereth（致謝）。
- 目標：application-independent presentation tool，自動設計 2-D 靜態圖（bar charts, scatter plots, connected graphs）。兩個問題：設計準則的形式化、產生多樣設計。
- 核心假設 p.117："graphical presentations are sentences of graphical languages"。
- 範例：1979 汽車資料 Price/Mileage；不省略車名 → 標籤散佈圖遮點 → 對齊長條圖（Fig.7）。
- 輸入組合數 p.116："For two binary relations, there are over 17,000 possibilities"；四個二元關係 "over 21 billion"。
- Expressiveness p.119："encodes all the facts in the set, encodes only the facts in the set"。p.117："Expressing additional information is potentially dangerous because it may not be correct."
- Theorem 1：one-to-many 關係無法用單軸位置表達。Fig.11 Nation 長條 → 長度暗示排序（"as if the USA cars were longer or better"）；Fig.12 plot chart 正確。
- Effectiveness p.124："there does not yet exist an empirically verified theory of human perceptual capabilities … Therefore, one must conjecture a theory of effectiveness"；"This section describes such a conjectural theory."
- 只看準確度 p.118："This paper concentrates on generating designs that can be accurately interpreted. Dealing with multiple, perhaps conflicting, effectiveness criteria is beyond the scope"。
- C&M："they have some experimental evidence that supports the basic properties of this ranking"；Fig.14 caption "empirically verified the basic properties"。
- 延伸 p.124："Although this extension was developed using existing psychophysical results and various analyses of the different perceptual tasks, it has not been empirically verified [16]"。顏色在量化排名底部，卻很適合名目（引 Ware & Beatty）。
- Fig.15（看圖核對）：Quantitative: Position, Length, Angle, Slope, Area, Volume, Density, Color Saturation, Color Hue, (Texture, Connection, Containment, Shape 灰底不適用)。Ordinal: Position, Density, Color Saturation, Color Hue, Texture, Connection, Containment, Length, Angle, Slope, Area, Volume, (Shape 灰)。Nominal: Position, Color Hue, Texture, Connection, Containment, Density, Color Saturation, Shape, Length, Angle, Slope, Area, Volume。
- Fig.16 面積分析：量化中等，順序要拉開級距（只編三天），名目會被讀成順序。
- Principle of Importance Ordering："Encode more important information more effectively."
- 組合代數：Bertin 詞彙（marks/positional/temporal/retinal），primitive languages（Fig.22），三個運算子（double-axes、single-axis、mark composition），Principle of Composition "Compose two designs by merging parts that encode the same information"。靈感：課程先修＋時程圖（Fig.19）。
- 實作 §8：partition/selection/composition，depth-first + backtracking；Residue；Symbolics LISP Machine、MRS；"designs are typically generated in 1-2 minutes"；"The logic program is about 200 rules, and the rendering system is about 60 pages of LISP code"；未實作 orientation、texture、line charts、maps、misc。
- Bar chart rule Fig.29：Cardinality(r) < 20（"too many bars make the presentation difficult to read"）。
- §9 媒體：彩色→散佈圖（Fig.30）；單色→四個對齊長條（Fig.31）；saturation 被拒因 "five levels of gray blend together"。
- 應用可指定 primitive 覆寫排名；"presentation graphics and human perceptual abilities are not yet well understood"。
- 無使用者實驗：全文沒有 user study／評估節。

## Show Me（Mackinlay, Hanrahan, Stolte, IEEE TVCG 13(6) 2007）— Exa 全文
- VizQL "based upon Bertin and the algebra that was used in APT"。
- "the design of effective graphical presentations also requires knowledge of the task, which is almost always inaccessible inside the user's head"。
- Show Me 2005-10 進 Tableau v1.5。排名："The rankings have been crafted to default Show Me to designs that embody best practices [Bertin, Few, Tufte]"。
- 評估 §7：非正式回饋 + UI log：約 10 位使用者、17 user ids、1,062 個 log（2006-05-30～2007-04-28）。Automatic Marks：8,248 次 shelf 變動、560 次改 mark type → "6.8% error rate"；Add to Sheet 43/3,921 = 1.1%；Show Me 220/3,921 = 5.6%。
- "Predictability is likely to be a general problem for the usability of automatic presentation functionality."
- 結論："before you add automatic presentation, you should focus on making the user experience effective."
- Tableau 現行說明頁（help.tableau.com buildauto_showme）：選欄位後 Show Me 以橘框標出建議圖型；date + measure → 建議 line。

## 後續
- Voyager 2015（Wongsuphasawat…Mackinlay, Heer）：Compass "applies prior work by Cleveland [8] and Mackinlay [24] to rank the effectiveness of each visual channel based on a variable's data type"。IEEE VIS 2025 InfoVis 10 年 Test-of-Time（ieeevis.org 頁核對）。
- CompassQL 2016：APT "only recommends the top result"。
- Draco 2018（IEEE VIS 2018 InfoVis Best Paper，ieeevis.org 核對）：re-implement APT（Draco-APT）與 CompassQL；"APT uses a ranking of encoding channels by data type informed by human-subjects studies"（未提未驗證）；Draco-Learn 用 Kim et al.、Saket et al. 實驗資料學權重，"Draco-Learn outperforms Draco-CQL within the restricted design space covered by the experimental data"；"visualization spell checker"。
- Draco 2（arXiv 2308.14247）：Kim & Heer 資料的圖對，與 Draco 1 排序一致 86%；"even slight weight changes to the knowledge base can lead to very different results"；不一致時 Draco 2 的選擇與受試者一致。
- Too Many Cooks（Zeng et al. arXiv 2308.14241）：baseline = Draco-APT（用 APT 規則訓練），再各加一篇共 30 篇知覺論文；"certain studies can dominate Draco's recommendations, whereas others may have little influence"；地圖、平行座標無法用 Draco 表示。
- McColeman, Yang, Brady, Franconeri 2021（TVCG 28(1) 2022）：49 名受試者、28,602 個回答；看完立刻憑記憶重畫 2/4/8 個值；"The ranking did not hold, even for reproductions of only 2 marks"；"Other factors besides channel choice had an order of magnitude more influence on performance"；引言："This ranking is organized by either expert judgment [50=Mackinlay] or operationalized by a particular task."
- Sinnona et al. 2026（arXiv 2602.20084，只讀摘要）：約 2,000 份 Vega-Lite 規格＋300 多張真實圖；"frontier models tend to be more effective at correcting violations than at detecting them reliably"。正文只寫這一句結論，標「摘要」。
- Lee 2026、Saket 2019、Kim & Heer 2018：已在 order 5 篇講，本篇只連結。

## 未用／排除
- 「APT 排名進了各家 LLM 提示詞」（facet-papers 摘要句）：沒找到具體一手例子，正文不寫。
- Munzner 通道排名沿用 APT：未讀 VAD 原章，正文不寫。
- 引用數：不同資料庫差大，正文不寫。

## 補查（反證搜尋，2026-12-12）
- 原稿寫「順序與名目兩欄至今沒有直接重測」→ 搜到反例，改寫。
- Taieb-Maimon et al. 2022 IJHCI（doi 10.1080/10447318.2022.2118009）：doi 頁 403 CAPTCHA；OpenAlex（Groundlane paper_search）與 BGU 研究入口只有摘要；無公開全文（已試：Groundlane web_fetch、paper_search、web_search 找副本）。摘要："Consistent with Mackinlay ranking … for all data types, position visualization outperformed size and color saturation visualizations on all measures"。正文標「只讀到摘要」。
- Zeng, Xie, Gouzoulis, Battle 2021 arXiv 2109.01271（Groundlane 讀 HTML 相關段）："Mackinlay later extended the ranking to include ordinal and nominal data"；§VI-B1 "there exist numerous visualization designs in the space that remained unexplored"；Kim et al.、Saket et al. 測過部分三種資料型態的組合。

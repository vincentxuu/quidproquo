# evidence：圖表標題要寫結論嗎（order 24）

全文下載到 scratchpad（o24/dl/，pdftotext 後用腳本抽段落），2026-12-10 讀。

| 來源 | 讀取 | 用到的原文句／數字 |
|---|---|---|
| Kong, Liu, Karahalios 2018 CHI（hidykong.com/papers/Kong-CHI18.pdf） | 全文（方法、Exp 2 結果、討論、限制、結論） | Exp 2 N=104；"of the messages coded as slanted 77% matched the slant of the title"；neutral 80%/80%/89%（χ²=3.896, p=0.42）；"nearly half of the respondents (44 out of 104) ... simply presented statistics"；R34/R16 引句；R48 "the title was not important enough to save to memory. graph more important."；"a slanted title only mentioning a data variable may be the most dangerous as it appears to be most neutral"；結論 "many participants wrote slanted titles that matched their attitude even when explicitly instructed to write neutral titles"；國防預算兩標題原文見 Fig.1 caption；態度改變不顯著 |
| Kong, Liu, Karahalios 2019 CHI（hidykong.com/papers/Kong-CHI19-titles.pdf） | 全文 | 每條件 100 人；miscued / contradictory；Table 1 topic 105/93、title 68/64、vis 27/41；"133 out of 398" vs "68 out of 398"；neutral 72–87%；偏見感只在 military 顯著（χ²=6.915, p=0.03）；三元件 credibility 都降、title 掉最多；limitations "we did not have a baseline condition where the title and the visualization were aligned"；"one could be as effective in transforming the message ... by altering the text description as altering the visualization itself" |
| Kim, Setlur, Agrawala 2021 CHI（arXiv 2101.08235） | 全文 | 43 張折線圖、2,168 人；caption 放圖下方、模板句；"when the caption describes a low-prominence chart feature, readers rely on the chart and report a higher-prominence feature as the takeaway"；basic caption vs no caption 無差異（p=0.815/0.127）；external info 提高（Z=2.273/2.032）；Fig 8 2009 遊客、2008 金融海嘯例 |
| Wanzer et al. 2021 EPP 84:101896 | 全文（firecrawl 取 Scribd 副本，含 Table 1–3、討論、限制）；先前筆記只讀到前 4 頁，本次補齊 | 240 招募、238 分析；2×2×3；mental effort 3.95 vs 3.35（1–9）、F=4.81*；accuracy 63.15 vs 63.93 ns；aesthetics F=4.28*；credibility ns；title×graph 對 perceived effectiveness 交互作用 F=5.95*；"the use of informative titles does not seem to unintentionally bias users"；MTurk "more politically liberal, educated, and younger" |
| Borkin et al. 2016 TVCG | 全文（6.2.1 Titles） | "titles were the element most likely to be described if present"；政府類 top 85%/59% vs bottom 62%/46%。主題篇只引一句，細節留論文導讀 |
| Stokes et al. 2022（arXiv 2208.01780） | 全文相關段 | 302 人；L3 takeaway 在 title 位置最常被 match；L1 在 title 較少；Guideline 3 原文 |
| Lim et al. 2026（arXiv 2609.17485） | 全文（短論文） | NYT/WSJ 50 張；招 47 人、有效 42；high word count 88.9%（8/9）、affective 50.0%（6/12）；salient structure 句 |
| Kwon et al. 2021 ESM 108（PMC7930526） | 方法、結果、誤用段 | 首爾累計圖 x 軸 14、20、1 天；87 張折線中 14 張不等距 |

## 判斷／推論（正文已標示）
- 問題句標題：無實驗；由 Kong 2018 設計建議（延遲顯示標題、讀者自寫標題）推出，正文寫明「未經實驗」。
- Kim 與 Kong 的差異解釋（位置、題材、句型）是作者整理，正文寫成條件比較。

## 未用
- Chun 2020、Milroy 1979（付費、只摘要，屬標註篇）。
- 亞洲報紙稽核中的「70% 只讀出數字」：測的是報導文字層級不是標題，未用。

## toolDegradation
Groundlane MCP 斷線；論文 PDF 走 curl 直抓（作者頁、arXiv、olivalab、PMC 均成功）；Wanzer 走 firecrawl scrape（Scribd）。Crossref API 核 Wanzer DOI。

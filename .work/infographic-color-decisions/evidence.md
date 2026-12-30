# evidence：infographic-color-decisions（order 23）

全文以 curl＋pdftotext（或 firecrawl／HTML 抽文字）存 scratchpad 後 grep 原文句核對。Groundlane MCP 斷線，降級：curl → firecrawl → jina（toolDegradation）。

| 主張 | 來源 | 原文／核對 |
|---|---|---|
| 2→10 類答對率 96.4%→86.6%，>7 類仍高 | Tseng 2023 arXiv 2303.15583 | "accuracy rate decreases ... from 96.4% to 86.6%"；"performance remained relatively high even for more than seven categories"；95 招募、排除 4 → 91；任務：找平均最高的類別 |
| 主觀覺得變難 | 同上 | "while the task may feel significantly more difficult as the number of categories increases" |
| Set3 <7 類、Cat10 更多類 | 同上 | "SFSO Parties or ColorBrewer Set3 ... less than seven categories and D3 Cat10 for larger numbers" |
| 20 色盤、色相最好、亮度有貢獻 | Tseng 2024 arXiv 2404.03787 | "hue-based categorical palettes are most effective ... relies on more than hue variance" |
| 色差與標記粗細成反比，461 人 | Szafir 2018 | "varies inversely with the thickness of a mark"；"461 total participants" |
| 經濟學人 >4 類重想、「其他」用灰 | Economist style guide v1.2 PDF | "any more than 4 categories is probably too many and you should have a rethink"；"Use grey for 'other' / 'dont know' etc" |
| Datawrapper 先全灰、視線順序、降飽和／不透明 | datawrapper.de/blog/emphasize-with-color-in-data-visualizations | 目錄 "02 Make everything gray"；"People look first at the highest-contrast, most saturated color ... Then at the grays"；"04 Use the same hue ... desaturate"、opacity 段 |
| Ajani 聚焦含獨特顏色＋標題＋標註，提升故事相關結論 | Ajani 2021 par.nsf.gov 10350268 | "highlighting a subset of relevant data values with a unique color"；"2.96 fold"（正文不放數字，留給 order 19） |
| 顏色最不醒目、模糊最醒目 | Mairena et al. | "blur/focus was most prominent, and colour least prominent, with size in between depending on magnitude"；年份與會議未確定，參考資料不寫 |
| 彩虹讀值最差、viridis 最準 | Liu & Heer 2018 | "a naïve rainbow colormap performs the worst"；"Viridis excels in accuracy while jet is the most error-prone"；任務 triplet comparison |
| 彩虹在推論任務有優勢、無假特徵 | Reda & Szafir 2021（firecrawl PDF） | lineup 四張找 oddball；"participants were more accurate when viewing colormaps that cross a variety of uniquely nameable colors"；"no evidence that color categorization would lead observers to infer false data features" |
| 深色＝多、圖例符合時較快 | Schloss 2025 綜述 | "response times were faster when the legend specified that darker colors represented greater magnitude (dark-is-more bias)" |
| 深色背景、淡出色階淺端被讀成多 | Schoenlein 2026 PMC12929228（轉述 Schloss 2019） | "when ... the background is dark ... the opaque-is-more bias tends to cancel out or override the dark-is-more bias, leading to inferences that lighter colors are mapped to larger magnitude"；"background color has little to no effect when colors ... do not appear to vary in opacity" |
| 台灣男 3.46%、女 0.14% | Kuo 2023 MDPI 全文（升級為 ✅） | Grade 1–7 高雄學生，三年，98,202 男／91,381 女，Ishihara；"may be as high as 8% in White males" |
| 8% 全球估計 | Crameri 2020 | "worldwide 0.5% of women and 8% of men" |
| 約 60% 可讀、別只靠色盤 | Angerbauer 2022 | 1,710 images、"about 60 % of the images were rated accessible"；"Don't rely on accessible color choices only" |
| 模擬抓不到讀圖困難 | Hue-Man（Jiang, Arunkumar, Bryan） | "simulations capture directional perceptual shifts but fail to reflect the interpretive breakdowns"；"redundant encoding or layout scaffolding is missing" |
| ColorBrewer 色盲標示依理論＋一人評估 | Harrower & Brewer 2003 | "evaluation of the schemes by an individual with red-green colour impairment, although we would like to see more thorough testing"（筆記的 "approximate evaluations" 在 OCR 文字中找不到，改用此句） |
| 語意色加速、具體類別最大 | Lin 2013 | "t(126) = −2.24"；"resonant assignments helped most for the concrete, non-arbitrary categories"；長條圖、水果蔬菜／品牌飲料 |
| 台股紅漲綠跌 | Yahoo 奇摩股市服務中心 SLN35897 | 「台股市場紅色代表股票上漲，綠色代表股票下跌」 |
| WCAG 1.4.1、1.4.11 3:1 | W3C Understanding 頁 | "Color is not the only way of distinguishing information"；"contrast ratio of at least 3:1 against adjacent color(s)" |
| 台灣規範 2026-11-30 生效、WCAG 2.2 | 行政院公報 PDF（new-a11y A-10 ✅，本輪未重抓） | 沿用研究筆記 |

## 工具（2026-12-10／11 官方頁核對）
- ColorBrewer 2.0：選項 Number of data classes 3–12、sequential/diverging/qualitative、Only show: colorblind safe / print friendly / photocopy safe（firecrawl 渲染）
- viridis（CRAN）：Version 0.6.5，Published 2024-01-29
- matplotlib：預設 colormap 為 viridis（2.0 預設樣式變更頁）；目前 PyPI 3.11.2
- Chrome DevTools：Rendering 分頁 Emulate vision deficiencies（Blurred vision、Reduced contrast、Protanopia、Deuteranopia、Tritanopia、Achromatopsia）；What's New in DevTools (Chrome 83) 首次推出
- Color Oracle：Version 1.3, May 5, 2018；Windows／macOS／Linux；全螢幕濾鏡
- Sim Daltonism：iOS 用相機、Mac 濾螢幕區域；open source
- Coblis：計算在本機完成，不上傳

## 例圖
- 腳本 `.work/infographic-color-decisions/make.py`、`pal.py`；matplotlib tab10 前 n 色；Machado 2009 嚴重度 1.0 矩陣（作者頁核對 0.367322… / 0.152286…），套在線性 sRGB；撞色＝CIELAB ΔE76 < 15（自訂門檻，圖註已寫）
- 結果：3 類 綠 0／紅 1；6 類 2／2；10 類 4／3

## 沒用的
- Economist〈Mistakes, we've drawn a few〉（降不透明度強調）：medium 頁 curl、firecrawl（proxy error）、jina（timeout）都抓不到，本篇不用
- Birch 2012（只讀摘要）：改用 Kuo 2023 全文與 Crameri

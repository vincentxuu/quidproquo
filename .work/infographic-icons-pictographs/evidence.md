# 查證紀錄：裝飾不是原罪（order 59）

文章：`src/content/posts/design/2026-12-10-infographic-icons-pictographs.md`（＋ `-en.md`）
例圖：`public/images/posts/2026-12-10-infographic-icons-pictographs/{plain,illustration,rounded}{,-en}.svg`（虛構資料：業務 12、行政 8、研發 5 箱）
查核日：2026-12-12

## toolDegradation

- Groundlane `web_fetch` 對 PDF 回原始位元組（Skau PDF > 2 MB 被截斷）；`document_parse` 回 OUTPUT_LIMIT。
- 改用 curl 下載公開 PDF → `pdftotext` 全文（存 scratchpad `p59/`），逐段讀。
- Andry 2021（uu.nl）下載逾時，未讀，未引用。Borgo 2012（philpapers）回 HTML，未讀，未引用。Burns 2021 本輪未重讀，已從本文移除（只在〈圓餅〉篇引用）。
- Tufte 書頁 curl 回 403，Groundlane web_fetch 200（書目頁，正常）。

## 全文讀過的來源與核對句

| 來源 | 讀取 | 用到的主張 | 原文 |
|---|---|---|---|
| Skau, Harrison & Kosara 2015 EuroVis | 全文 pdftotext | 6 種變形、每次只改一處、約 100 位 MTurk、兩種題目 | "We recruited 100 participants through Amazon's Mechanical Turk"；"by only one criterion at a time"；題目 "what is the value of A?" / "what percentage is B of A?" |
| 同上 | | 比較兩根：除 extended 外全部較差；圓頂也顯著 | "All adaptations except the extended embellishment performed significantly worse than the baseline on relative judgements. Even small changes, for example the rounded bar, produced a significantly higher error rate." |
| 同上 | | 面積平方最差 | relative: quadratic m = 2.33（其他 1.59–1.86） |
| 同上 | | 讀單值只有 quadratic 顯著較差；capped 單值同 baseline、比較較差 | "only quadratic bars ... performed significantly worse than the baseline"；"End caps ... not advisable for tasks that involve comparing bars, but are fine (and perhaps better) for absolute judgements" |
| 同上 | | 往零線下延伸 OK，前提不同顏色 | "seem to be fine to use, assuming the portion that extends is a visibly different color" |
| 同上 | | 作者建議 | "It is advisable to stay away from creating triangular bar charts ... inadvisable to scale chart elements on two axes simultaneously" |
| 同上 | | 頂端水平線解釋 | "users indeed rely on strong lines at the ends of bars to mentally extend the bar end to the value axis" |
| 同上 | | 一般工具做得到 | "they can be created using standard tools"；來源 Visual.ly |
| 同上 | | 每圖三根長條 | "The charts display three values each" |
| Haroz, Kosara & Franconeri 2015 CHI | 全文 | 圖示 vs 方塊無差 | "using pictographs instead of simple shapes led to no difference in error rates" |
| 同上 | | 疊放較好記，只在小數量 | "the benefits of stacking disappearing with higher values"；subitizing 4–5 |
| 同上 | | 背景圖誤差大 45%、較慢 | "45% larger error in the 'superfluous' chart type condition"；Exp4 "only the superfluous condition was significantly different" |
| 同上 | | 背景圖同類別 | "a background image of the same category as the data but irrelevant to the dataset" |
| 同上 | | 圖示當軸標籤誤差較高 | "using pictographs as X-axis labels resulted in more error for every type of chart" |
| 同上 | | 記兩張圖時圖示較準 | Exp3 1-back："pictograph charts led to slightly less error" |
| 同上 | | 縮圖網格中最先被點開 | Exp5 "ISOTYPE charts are best at initially engaging subjects" |
| 同上 | | 限制：任務短而抽象 | "the present work uses short and abstracted tasks" |
| 同上 | | 數值範圍 | Exp1 1–5，Exp2 至 3–15 |
| Bateman et al. 2010 CHI | 全文 | 20 人、Holmes 書中 14 張、灰階素圖、四題 | "Twenty participants"；"fourteen charts from Nigel Holmes' book"；"Bar and line charts were framed by a black box, and all used grayscale" |
| 同上 | | 結果 | subject/categories/trend 無差；value message p=.003；long-term recall 四項顯著；偏好 χ2 |
| 同上 | | 作者保留 | "we are cautious about recommending that all charts be produced in this style" |
| 同上 | | Tufte p.59 轉引 | "…it's wrong to distort the data measures—the ink locating values of numbers—in order to make an editorial comment or fit a decorative scheme" (p.59, [22]) |
| 同上 | | 無時間限制 | "they could examine for as long as they needed" |
| Few 2011 | 全文 | Tufte chartjunk 定義（引原書 p.107） | "over-busy grid lines and excess ticks, redundant representations of the simplest data, the debris of computer plotting" |
| 同上 | | Tufte 1990 批評 Holmes 鑽石圖 | 引 Envisioning Information p.34–35："a thigh-graph with a fishnet-stocking grid" |
| 同上 | | 插畫支持訊息、數值附帶 | "the embellishments do in fact support the message"；"The values contained in the graph are incidental" |
| 同上 | | 素圖設計差 | "The plain charts used in this study were in fact plain ugly"；"bar outlines only ... enclosing the chart as a whole in a border of equal salience" |
| Syeda et al. 2023 OSF | 全文 | Northeastern、四次重做 | 作者單位 Northeastern University |
| 同上 | | 同步（Zoom、口頭）的 2、4 較貼近原結果 | "the synchronous studies conducted over Zoom (i.e., Study 2 and 4) reproduced the same results" |
| 同上 | | Study 1（Google Forms）長期回憶四題皆不顯著 | "Study 1 found no significant differences in longterm recall scores ... for all four questions" |
| 同上 | | Study 3 主題描述素圖較好 | "subject description scores were significantly lower for embellished charts" |
| 同上 | | 喜好與訊息最一致 | "charts with visual embellishments convey value messages better"；三次重做偏好一致 |
| Wikipedia: Isotype | 讀相關段落 | 1925 年起維也納、Neurath；第一條規則 | "between 1925 and 1934"；"greater quantities are not represented by an enlarged pictogram but by a greater number of the same-sized pictogram" |
| Tufte 書頁 | 書目頁 | 書名、1983 | edwardtufte.com |

## 作者歸納（正文已標明）

- 兩題判準是三篇研究的歸納，正文寫明「不是某一篇論文的結論」。
- 「讀者要讀準數字時連相關插畫也先拿掉」寫成作者主張（「我會」），依據是 Bateman 未要求精確讀值、無時間限制。
- 小圓角未被 Skau 測試，正文寫明。

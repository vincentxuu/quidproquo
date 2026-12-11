# 查證紀錄：編輯部的規則，哪些有證據（order 37）

查證日期：2026-12-11。原文快照抓在 session scratchpad（不入庫），逐字引句記在下面。

## 編輯部原文

| 主張 | 來源 | 讀取方式 | 原文 |
|---|---|---|---|
| FT 長條（Column）從 0 | FT Visual Vocabulary README（GitHub raw） | curl 全文 | Magnitude > Column: "The standard way to compare the size of things. Must always start at 0 on the axis" |
| FT 棒棒糖圖不必從 0 | 同上 | 同上 | Lollipop: "does not HAVE to start at zero (but preferable)" |
| FT 折線段沒有從 0 要求，延伸閱讀列 ONS／Quartz／Vox「不必從 0」 | 同上 | 同上 | Change over Time > Line 段列 "Does the axis have to start at zero? (Part 1 – line charts)"、"It's OK not to start your y-axis at zero"、"Shut up about the y-axis. It should't always start at zero" |
| FT Burn-Murdoch：灰線裡一條紅線、直接標在線上、Minimize distraction. Maximize contrast. | GIJN 2025-06-20 講座整理（二手轉述） | Exa web_fetch 全文 | "a line of red in a sea of grey lines will immediately stand out"；"he moved the labels directly onto the lines"；"Secondary countries faded into grey" |
| GIJN 轉述「最成功的版本是敘事標題＋多標註」 | 同上 | 同上 | "The most successful version was the chart with a strong narrative title and multiple explanatory annotations."（底層 Stokes 2022 量的是偏好排名，見系列〈字放哪裡〉） |
| Z 形閱讀順序出處未給 | 同上 | 同上 | "Another study quoted by Burn-Murdoch used eye-tracking ... 'Z' shape"，未給論文名 |
| BBC cookbook 建議拿掉圖例、直接標註 | bbc/rcookbook index.Rmd | curl 全文 | "Remove the legend to become one - it's better to label data directly with text annotations." |
| BBC bbplot 預設保留圖例在上方 | bbc/bbplot R/bbc_style.R | curl 全文 | `legend.position = "top"`；cookbook 也寫 "The legend's default position is at the top of your plot." |
| BBC #dddddd：只是範例程式 | rcookbook index.Rmd | grep 全文 | 出現兩處：dumbbell 連接線 `geom_dumbbell(colour = "#dddddd"`；〈Colour bars conditionally〉一節示範 `ifelse()` 語法 `fill=ifelse(bar_df$country == "Mauritius", "#1380A1", "#dddddd")`。沒有「其餘一律 #dddddd」的規則句。**更正研究筆記 seg-D**：筆記寫 #dddddd 只出現在 dumbbell，實際有第二處（條件上色範例）。結論不變：是語法示範，不是規範。 |
| BBC 來源寫左下、標題靠左 | 同上 | 同上 | "source text that you want to appear at the bottom left corner"；"left-aligns the title and subtitle as is standard for BBC graphics" |
| Economist 類別超過 4 個要重想；其他用灰 | Economist chart style guide v1.2（2017 PDF） | curl＋pdftotext | "any more than 4 categories is probably too many and you should have a rethink"；"Use grey for 'other'" |
| Economist 降不透明度強調；Corbyn 截斷長條；Gagnon 33% | Sarah Leo, Mistakes, we've drawn a few（2019-03-27） | Groundlane web_fetch 逾時 → Exa web_fetch 全文 | "I have changed the opacity of those that aren't labelled"；"a change of colour often implies a categorical change"；Corbyn 例 "we show Mr Corbyn's bar in its entirety"；"aim for leaving at least 33% of the plot area free under a line chart that doesn't start at zero" |
| Reuters 公開的是元件程式碼 | reuters-graphics/graphics-components | gh search code | `d64000` 在 src/components/Theme/themes/light.js；`minRatio` 在 themes/common.js |
| Reuters 香港 7/1 自行計數 227,000，畫出在哪數、何時數、每 15 分鐘 | Reuters 2019-07-05（前段）、IIB Awards 頁、visualizing.jp 2026-11-04、OJA 2020 | Exa web_fetch／web_search | 主辦 550,000、警方 190,000、民研 260,000（Reuters 前段）；"visualises the 227,000 protesters"（IIB）；"where it counted with a map and photos, when with a timetable of dots, and the result with a bar chart of 15-minute estimates"（visualizing.jp）；OJA："The team deployed to elevated positions along the route" |
| NYT Cox：標三個點、字要點出模式 | Simply Statistics 2012 訪談 | curl 全文 | "If you annotate three points in a scatterplot, I'm probably good"；"and not merely say 'Here is some data.'" |
| NYT Tse：tooltip 假設沒人看 | Malofiej 2016 投影片 PDF | curl＋pdftotext | "If you make a tooltip or rollover, assume no one will ever see it. If content is important for readers to see, don't hide it."；前頁 "readers weren't getting to all of the content" |
| Datawrapper 先全部設灰 | Emphasize with color（2023-07-24, Lisa Charlotte Muth） | Groundlane web_fetch＋curl | "I actually recommend graying out all your colorful categories first" |
| Datawrapper 直接標註＋手機例外 | Text in data visualizations | curl 全文 | "remove the color key and directly label your categories ... by default for line charts, pie charts, and donut charts on desktop devices. On mobile devices, the space is tighter, so the color key will be shown at the top." |
| C4 每張圖要有圖例、標題寫圖型與範圍 | c4model.com/diagrams/notation | curl 全文 | "all diagrams should have a key/legend to make the notation explicit"；"Every diagram should have a title describing the diagram type and scope" |
| 日本 fbicenter：去框線，要圍就用底色 | fbicenter 2024 | curl 全文 | "①図形の枠線をなくす"；"要素を囲みたい時は、背景を塗りつぶす方法がおすすめ" |
| 日高由美子：囲み是三大零件之一 | SoftBank News 2023 | curl 全文 | "覚えるのは「囲み」「矢印」「人」の3つパーツだけ！" |

## 研究

| 主張 | 來源 | 讀取 | 原文／數字 |
|---|---|---|---|
| 直接標註比圖例快又準（Lohse 1993 轉引）；能用就不要圖例 | Franconeri et al. 2021 PSPI | curl＋pdftotext 全文 | "people answered questions about data both faster and more accurately when the data were directly labeled ... instead of legends, use direct labels whenever possible" |
| 去雜訊對客觀表現幾乎沒證據 | 同上 | 同上 | "only mixed evidence that this practice improves aesthetic ratings and little evidence that the prescription affects objective performance" |
| 截斷長條誇大；加斷軸提示仍誇大；長條與折線沒有顯著差別；依有意義效果大小決定 | Correll, Bertini, Franconeri 2020（CHI，arXiv 1907.02035） | curl＋pdftotext 全文 | 摘要 "persistent across visualizations designs, even for designs with explicit visual cues"；實驗一 40 人，F(2,76)=89；圖說 "Neither the visual design (bar or line chart) nor the method of soliciting ... produced significant differences"；"designers consider the scale of the meaningful effect sizes" |
| 聚焦（灰底＋強調色＋標註）提高回憶中的故事結論 | Ajani 2021 | 系列〈讓重點跳出來〉已逐項核對全文；本篇只引一句結論＋連結 | — |

## 未用／降級
- Groundlane web_fetch：Economist Medium DEADLINE_EXCEEDED；GIJN 300 秒無回應 → 改 Exa web_fetch_exa。
- Reuters 2019-07-05 原文 Exa 只回前段（到 "This year, Reuters took its own s"）；227,000 與畫法改由 IIB 頁、visualizing.jp、OJA 佐證。

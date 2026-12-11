# 查證紀錄：手機與中文（order 89，infographic-mobile-cjk-type）

查核日：2026-12-12。工具鏈：Groundlane web_fetch（clreq、Netflix 成功；PMC 403／reCAPTCHA、PubMed 203 空頁）→ Exa web_fetch_exa（PMC 兩篇、ACM、arXiv、HAL、ODU PDF、Netflix 全文成功）；教育部手冊頁為 Big5，Groundlane 回傳亂碼，改 curl + iconv 讀原文。toolDegradation：PMC／PubMed／教育部頁。

| 來源 | 讀取範圍 | 逐字或數字 |
|---|---|---|
| Legge & Bigelow 2011（JOV，PMC3428264） | 摘要＋前段方法（Exa） | 「fluent range extends over a factor of 10 in angular print size (x-height) from approximately 0.2° to 2°. Assuming a standard reading distance of 40 cm … 1.4 mm (4 points) and 14 mm (40 points)」；換算式 Angular size (deg) = 57.3 × size / distance；Shieh & Lee 2007 偏好距離電子紙與螢幕約 50 cm、書本 36 cm（轉引） |
| Wang, Lin, Guo 2019（Brain & Behavior，PMC6456801） | 摘要＋方法＋結果（Exa） | 30 名研究生（溫州醫科大學，平均 25.1 歲）、RSVP、40 cm、宋體 vs Times New Roman；中文字大小以整字外框高、英文以 x-height；臨界字級 24.2 ± 2.8 vs 20.7 ± 1.0 arcmin；最高速度 259.5 字/分 vs 135.7 詞/分 |
| Bababekova 等 2011（Optom Vis Sci 88(7)） | 只讀到摘要（Medscape MEDLINE 摘要） | 簡訊 n=129 平均 36.2 cm（17.5–58.0）；網頁 n=100 平均 32.2 cm（19–60）；字級平均 1.1 M 與 0.8 M |
| Kim, Moritz, Hullman 2021（EuroVis，arXiv 2104.07724） | 摘要＋1–3.1 節（Exa） | 378 組大小螢幕成對、76 種策略；example：remove annotations、externalize annotations、transpose axes、serialize label-marks；density–message trade-off；19 位作者問卷 11 位先做大螢幕版，排名最重要為 maintaining takeaways |
| Brehmer 等 2019（TVCG，HAL） | 摘要＋引言（Exa） | 87 crowd workers 用自己手機；linear 比 radial 快、錯誤率差異少；受試者普遍偏好 linear |
| Prakash 等 2024（TVCG 31(1)） | 摘要＋引言（Exa） | 訪談 14 名低視能者：放大後失去連結資料點與軸標籤的上下文；可用性研究 26 人 |
| W3C clreq（Group Note Draft） | 6.1.1、6.3.2、6.3.3、3.x 標點位置段（Groundlane question） | 基本處理禁則原文（「這是最推薦的方法」）；「none 不處理…常見於台灣香港等地報刊」；「臺灣的很多印刷品都採用不調整的風格」；點號「港台的排版位於字面正中」；「漢字與西文字母、數字間使用不多於四分之一個漢字寬的字距或空白。但西文、數字出現在行首或行尾時，則毋須加入空白」；中文點號前後、夾注內側不加；U+0020 寬度隨字體變 |
| 教育部《重訂標點符號手冊》修訂版 引號頁 | 全頁（curl+iconv） | 「前後符號各占一個字的位置」；「通常先用單引號，如果有需要，單引號內再用雙引號」；「引用西文時，依照西文標點符號用法」 |
| Netflix Chinese (Traditional) Timed Text Style Guide | I.1–I.14 全文（Exa） | 16 字／行；最多兩行；成人 9 字／秒、兒童 7；只用全形標點（雙人對話連字號與縮寫句點除外）；行尾不加 、，或句號；不用任何句號；引號「」不加空格、內層『』；數字半形；字型 SimHei 佔位；SDH 可放寬到 18 字、11 字／秒 |
| Alebri, Rakotondravony, Harrison 2024（IEEE VIS short） | 全文 PDF（Exa） | 7 家媒體、51 篇、128 張；有軸的 57 張；類別資料 81% y 軸在右；數值 x 軸 58% LTR（其中 85% 主流媒體）、33% 全鏡像（84% 獨立媒體）；同篇內不一致；「not best practices」句在筆記中（本次未重讀到該句，正文未引） |
| Gorelik & Sulieman 2025（ACM TAP） | 方法＋結果＋結論全文（Exa） | 142 人（英 45、希 86、阿 11）；刻意拿掉 x 軸標記；以 LTR 為正解；方向無關題英文組錯誤勝算 0.041、RTL 0.020；斜率題英文 0.043、RTL 0.279（約 1/4）；結論「roughly fourfold」，建議加箭頭或 begin/end 標示；方便抽樣、阿拉伯組年輕、無軸標為最壞情境 |
| Dobres 等 2016（Displays 41） | 摘要＋引言（Exa） | 5 款簡中字體、一瞥判讀；最易讀 MT YingHei 比最難讀快 33.1%；粗體較易讀；黑字白底較白字黑底易讀 |

## 自行換算（正文表格）

視角 24.2 arcmin = 0.4033°。字高 = 距離 × 0.4033 / 57.3：
- 32 cm → 2.25 mm（約 2.3 mm）
- 50 cm → 3.52 mm（約 3.5 mm）
- 8 m → 56.3 mm（約 5.6 cm）
這是 Wang 2019 的平均臨界值套到其他距離，論文沒有算；正文寫成「換算」並說明是下限。

## 沒用／只當限制

- Huang 2019 繁中手機字級（162 人）、2021 簡中手機研究：⚪ 只有摘要，正文只用一句「結果方向不一」帶過並標只讀到摘要 → 最後決定不寫，避免以摘要當依據。
- 中文圖表標籤可讀性：研究筆記判定研究空白（seg-A、seg-C 皆換過中英關鍵字），正文寫成限制。
- Goldenberg 2026 🟡 摘要，不用。

# 編輯部圖表規範（具體規則與數值）

2026-12-07 研究整理，2026-12-19 依站內「資訊圖表設計」系列校正。標「二手」的是只讀到轉述，原文在付費牆或沒有公開。規則旁 `[實驗]`／`[共識]`／`[主張]` 是證據等級：編輯部規則大多是共識，不是每條都有實驗。規則衝突時先看讀者任務：一次掃過用直接標註，反覆查、符號多的技術圖可留圖例；長條從 0（折線不必）。

## Financial Times
來源：https://github.com/Financial-Times/chart-doctor ；Burn-Murdoch 演講轉述 https://gijn.org/stories/data-visualization-storytelling-tips-john-burn-murdoch （二手）
- [實驗／共識] 標題寫結論句；圖上用箭頭指到資料點的標註。Stokes 2022（302 人）量到讀者偏好「敘述標題＋多個標註」，也不懲罰大量標註，但那是偏好與 takeaway，不是理解正確率；Ajani 2021 的聚焦實驗則是強調色＋一句同色標註提升寫出結論的機率。結論標題會帶風向、不提高答題正確率，只有一個明顯重點才寫結論，爭議題用問題式標題。
- [實驗部分] 讀者花最多時間看標題（Borkin 2016 眼動只證實這點，未證實標題→軸→資料的 Z 形順序）；事後回憶常跟著標題走。
- 不用圖例，名稱直接標在線尾。
- 一條紅線在一片灰線裡會立刻跳出來：Minimize distraction, maximize contrast。
- [共識] 先用 Visual Vocabulary 的 9 類決定「要講什麼關係」，再選圖；長條一定從 0 開始（僅 column/bar；折線不要求，Economist 建議資料下方至少留 33% 空白）。

## BBC（bbplot）
來源：https://github.com/bbc/bbplot 、https://github.com/bbc/rcookbook
- 字級比例：標題 28 粗、副標 22、軸 18、來源 16（約 1.56 : 1.22 : 1 : 0.9）。文字 #222222，不用純黑。
- 只留一個方向的格線（#cbcbcb）；不要軸標題、刻度、背景色；零基線 1pt #333333。
- 標題、副標、來源全部靠左；左下寫「Source:」。
- 不用圖例，直接標註；標註字 #555555、不加框；指引線 0.5、中灰、微彎。
- 沒有「其餘 #dddddd」這條硬規則；#dddddd 在 BBC 原始碼只出現在 dumbbell 圖連接線。單一強調色＋其餘灰是 Datawrapper 與 Knaflic 的通則（見下）。

## The Economist
來源：樣式指南 v1.2 鏡像 https://sa.ipaa.org.au/wp-content/uploads/2026/02/Economist-CHARTstyleguide_20170505.pdf ；https://medium.economist.com/mistakes-weve-drawn-a-few-8cdd8a42d368
- 字級差距小（9.5／8／7／6.5pt），層次靠字重和灰度。
- 格線 0.4pt，只有零基線黑色。
- 類別超過 4 個就重想；「其他」用灰；重點 1–2 個。
- 想多強調幾個點，降其他點的不透明度，不要換顏色——換顏色會被讀成換類別。
- 小尺寸版本砍掉格線與刻度。

## Reuters Graphics
來源：https://github.com/reuters-graphics/graphics-components 、https://visualisingdata.com/2016/06/six-questions-simon-scarr
- [共識，原始碼] 主文字 #404040、強調 #d64000（graphics-components `light.js`）；#666666 只出現在舊 `reuters-graphics/style`，不要當現行 tokens。
- 字級比例：小螢幕 1.125、大螢幕 1.25。
- 一直問「這個真的需要嗎？」；完稿前給沒背景的人看，不解說，看他能不能自己抓到重點。
- 範例 Beirut blast：https://www.reuters.com/graphics/LEBANON-SECURITY/BLAST/nmopalewrva/ ——抽象數量換成按比例的圖形，跟熟悉的參照物並排，直接標名稱與數值，一格一個結論。

## The New York Times
來源：Archie Tse 投影片 https://raw.githubusercontent.com/archietse/malofiej-2016/master/tse-malofiej-2016-slides.pdf ；Amanda Cox 訪談 https://simplystats.github.io/2012/06/01/interview-with-amanda-cox-graphics-editor-at-the-new
- 圖上的字要點出模式或解讀，不是「這是一些資料」。
- 標出三個範例點，就能教會觀眾讀這張圖。
- 圖要能單獨成立，去掉行話；重要內容不藏在 hover 裡。

## The Pudding
來源：https://pudding.cool/process/responsive-scrollytelling 、https://pudding.cool/process/how-to-make-dope-shit-part-2/
- 先做最小尺寸版本，逼自己只留骨幹。
- 每一步能單獨看懂就做成靜態；只有轉場本身有意義才做動態。
- 先畫靜態草稿確認訊息傳得到，再寫程式。

## Datawrapper
來源：https://www.datawrapper.de/blog/emphasize-with-color-in-data-visualizations 、/colors-for-data-vis-style-guides 、/text-in-data-visualizations 、/fonts-for-data-visualization
- 先全部設灰，只把要講的那幾筆上色。
- 非資料元素用多階灰，格線比軸標籤淺；灰要帶色溫、跟底色調和。
- 字級只用兩級，粗體只給標題和關鍵字；不用細字重、不用窄體。
- 數字用等寬等高字形（lining + tabular）。
- 標籤放線尾、跟線同色；當作比較脈絡的資料畫灰。

## Observable Plot（預設值原始碼）
- 非資料元素都用同一個前景色，只靠不透明度分層；格線為前景色 10%、線寬 1，預設不畫。
- 壓在圖形上的文字加一圈背景色描邊（寬 3）。

## Flourish
來源：https://flourish.studio/blog/color-in-data-visualization 、/introducing-annotations/
- 一張圖不超過 6–8 色；主角強色、其他灰。
- 長條由大排到小；貼線標籤取代圖例；標註只放轉折點。
- 軸文字 APCA 對比 Lc 60 以上。

## Tufte
來源：https://www.edwardtufte.com/notebook/sparkline-theory-and-practice-edward-tufte/ ；Envisioning Information 第 4 章 https://blogs.ischool.berkeley.edu/i247s12/files/2012/01/EnvisioningInformationChap4.pdf
- 不用外框，靠對齊形成看不見的網格。
- 顏色只連到特定意義；強調要克制。
- Small multiples：每格尺度、顏色、線寬相同，放在同一畫面。
- 極簡是手段不是目標：軸線與適度裝飾有時幫助理解（https://www.performancemagazine.org/data-ink-ratio-minimalism-data-visualization ）。

## Alberto Cairo
來源：The Truthful Art 第 2 章（五特質，2016；站上系列導讀）、The Functional Art 樣章 https://ptgmedia.pearsoncmg.com/images/9780321834737/samplepages/0321834739.pdf
- [主張] 好圖五特質：真實（Truthful）、實用（Functional）、美（Beautiful）、有洞見（Insightful）、啟發（Enlightening）；沒有實驗檢驗，當檢查清單。
- [主張] 線太多時只強調少數幾條，其他改淺灰：你藏起來的跟你秀出來的一樣重要（出自 The Functional Art 樣章）。

## Dona Wong（WSJ Guide，二手）
來源：https://www.ataccama.com/blog/top-10-takeaways-from-wsj-guide-to-information-graphics
- 長條從 0 起，條寬約為間距 2 倍，最多約 5 條。
- 折線最多 4 條，用線寬與深淺區分，不用虛線。
- 粗體斜體擇一；禁止 3D 與陰影。

## 概念圖（非數據）
- Stripe 資金流圖：淡灰色塊分區、框線幾乎看不見；同類物件固定同色；箭頭從具體欄位出發；底部一行算式寫結論。https://b.stripecdn.com/docs-statics-srv/assets/destination_charge_app_fee.c9ef81298155b38f986df02d0efa9167.png
- Cloudflare 部落格（Steven Raden 繪）：端點是「圖示＋下方標籤」不加框；標籤寫在箭頭上下；左側時間軸配大括號分段；整張只有一個強調框。https://sraden.com/work/blog-graphics.html
- C4 model／Ilograph：每條線只代表一個方向且要有具體標籤；沒標籤的箭頭幾乎都是錯的；一張圖不混不同抽象層級。https://c4model.com/diagrams/notation 、https://www.ilograph.com/blog/posts/diagram-mistakes/
- Apple keynote：一張只講一個想法，大字、大圖、極少字。
- NN/g：分組可用背景色（共同區域），邊框越多越亂；圖示一律配可見文字標籤。
- [共識・衝突] 一次掃過的圖用直接標註；反覆查、符號多的技術圖可留圖例（C4 說每張圖都要圖例，與新聞圖表相反，取捨看讀者要不要反覆查）。https://www.nngroup.com/articles/common-region/ 、https://www.nngroup.com/articles/icon-usability/

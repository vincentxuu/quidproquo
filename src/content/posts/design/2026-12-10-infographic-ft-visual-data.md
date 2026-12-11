---
title: "FT 的圖表醫生怎麼改圖：Visual Vocabulary、Chart Doctor 專欄與開源範本，哪些規則有證據"
date: 2026-12-10
category: design
type: deep-dive
tags: [visualization, infographic, journalism, reading-guide]
lang: zh-TW
series:
  name: "資訊圖表設計"
  order: 39
tldr: "FT 圖表團隊公開了按九種資料關係排的選圖海報（有繁中版）、2016–2019 年的改圖專欄與 GitHub 範本；其中長條從 0、灰底配一個強調色有實驗撐著，九類分法與「先看標題再看軸」的閱讀順序沒有。改圖照專欄的七步走：圖能不能自己站得住、刻度找有意義的基準、轉向讓字好讀、補回脈絡、顏色只給重點、標註說出結論、技術細節放副標。"
description: "整理《金融時報》（FT）視覺與資料新聞團隊公開的規範與工具：Visual Vocabulary 海報的九類關係與每類的使用提醒、Chart Doctor 專欄的 UNESCO 改圖與 COVID 圖改版、chart-doctor 與範本 repo 的內容，逐條對照哪些規則有實驗支持，並談 2020 年對數座標的爭議，最後給一套可以套用在自己圖上的改圖步驟。"
---

> :globe: [English version](/posts/design/2026-12-10-infographic-ft-visual-data-en)

2020 年 3 月，《金融時報》（Financial Times，以下簡稱 FT）的 John Burn-Murdoch 畫了一張圖：每個國家一條線，橫軸是確診滿 100 例後的天數，縱軸是累計確診數。他後來在 [Eye 雜誌的訪談](https://www.eyemagazine.com/feature/article/conversation-with-john-burn-murdoch)裡回憶，這張圖原本只打算放在疫情追蹤頁上。結果它在社群媒體上的反應太大，團隊才意識到「資料視覺化就是這場疫情的語言」。

很多人知道這張圖，比較少人知道它背後的團隊公開了不少自己的做法。一張依資料關係排列的選圖海報，一個每次拿一張爛圖示範怎麼改的專欄，還有幾個放範本的 GitHub repo。海報和 repo 都免費，海報還有繁體中文版，也被做成 Tableau、Power BI 的版本，在商業報表圈流傳；專欄全文則要註冊 FT 帳號才能讀。

這篇整理 FT 公開了什麼、日常怎麼用、哪些規則有實驗撐著、哪些只是編輯部的經驗，以及一個至今還有爭議的設計決定。讀完你可以照 FT 專欄裡的步驟，修一張自己手上的圖。

## 這個團隊是誰

FT 的圖表與資料報導由視覺與資料新聞部（Visual and Data Journalism）負責，主管是 [Alan Smith](https://www.ft.com/alan-smith)。他進 FT 之前在英國國家統計局（ONS）管數位內容，曾因對官方統計的貢獻獲頒 OBE 勳章；[2015 年加入 FT 當資料視覺化編輯，2019 年起任現職](https://linkedin.com/in/alan-smith-obe-37385935)。

Smith 後來把 FT 的做法寫成《How Charts Work》（2022），繁中版是商周出版的《金融時報首席專家的資料視覺化聖經》。

Burn-Murdoch 2013 年進 FT，疫情期間以追蹤圖出名，現在是首席資料記者，每週寫「Data Points」專欄（[GIJN 2025](https://gijn.org/stories/data-visualization-storytelling-tips-john-burn-murdoch/)）。

他在 2021 年的 Eye 訪談裡描述過當時團隊的分工：約 20 人，一半是開發者、設計師和統計人員。另一半又分三群：替紙本與網路快速出圖的、做大型互動與客製地圖的，以及像他這樣自己找資料、畫圖、也寫稿的人（[Eye 2021](https://www.eyemagazine.com/feature/article/conversation-with-john-burn-murdoch)）。

同一篇訪談講了兩件跟「規範」有關的事。第一，FT 有一份「持續修訂的圖表樣式指南」，圖幾乎都用 D3 範本產生，先決定是折線還是直條，再把資料灌進去。第二，他們把報社的標題編輯請進團隊，一起改圖表標題。這份內部樣式指南沒有公開；外人看得到的，是下面三樣。

| 公開的東西 | 時間 | 內容 | 適合拿來做什麼 |
|---|---|---|---|
| [Visual Vocabulary](https://github.com/Financial-Times/chart-doctor/tree/main/visual-vocabulary) 海報 | 2016 起，多語版陸續加入 | 九類資料關係、每類幾種圖型與一句使用提醒 | 選圖：先決定要講哪種關係，再挑候選圖型 |
| [Chart Doctor](https://www.ft.com/chart-doctor) 專欄 | 2016–2019 | 每篇一個主題，常拿一張真實的圖示範怎麼改 | 改圖：照著步驟修自己的圖 |
| [chart-doctor](https://github.com/Financial-Times/chart-doctor) 與 [visual-vocabulary-templates](https://github.com/ft-interactive/visual-vocabulary-templates) repo | 2016、2017 起 | 海報 PDF、每類圖型的延伸閱讀、D3 範本 | 查每種圖的參考資料；需要時拿範本改 |

## Visual Vocabulary：先決定要講哪種關係

Visual Vocabulary 是一張大海報，把幾十種圖型按「你想讓讀者看到哪種關係」分成九欄。照繁中版的譯名，前四欄是離散差異（Deviation，例如各國比某個基準高或低多少）、相關性（Correlation）、排序（Ranking）、分佈（Distribution）。後五欄是隨時間變化（Change over Time）、量的比較（Magnitude）、部分和整體的關係（Part-to-whole）、地理空間（Spatial）、流向（Flow）。

它的靈感來自經濟學家 Jon Schwabish 與設計師 Severino Ribecca 的 [Graphic Continuum](https://policyviz.com/2014/09/09/graphic-continuum/)。Smith 在 [2016 年的專欄](https://www.ft.com/content/304419ec-63a3-11e6-8310-ecf0bddad227)交代了動機：Pew 研究中心的調查發現，[只有 63% 的美國成人讀得懂散布圖](https://www.pewresearch.org/short-reads/2015/09/16/the-art-and-science-of-the-scatterplot/)。那要不要乾脆不用散布圖？他的答案是不要，因為同一年 FT 發的推文裡，表現最好的正是一張脫歐公投的散布圖。他選擇教整個編輯部認得更多種圖，這張海報因此成了 FT 全編輯部訓練課的核心。[README](https://github.com/Financial-Times/chart-doctor/blob/main/visual-vocabulary/README.md) 說得很直接：它要教的是「認出什麼時候該在文字旁邊用一張圖」，怎麼畫圖不在範圍內。

海報最有用的不是圖型縮圖，是每一欄開頭那句提醒。幾條值得記住的：

- **相關性**：除非你另外說明，多數讀者會以為你畫的兩個變數有因果關係。
- **量的比較**：通常比的是「數出來的量」（桶、元、人），不是算出來的比率或百分比。直條圖的軸一定要從 0 開始，因為讀者是拿長條的長度比大小，截掉一段，長度就不成比例；棒棒糖圖不一定要從 0 開始，但最好是。
- **部分和整體的關係**：如果讀者只在意各部分的大小，改用量的比較那一欄的圖。
- **地理空間**：除了標示位置的地圖，只有在精確位置或地理分布比其他一切都重要時才用。面量圖（依行政區塗色的地圖）要用比率，例如各縣市每十萬人的病例數，不要用總數。

這張海報有英文、日文、繁中、簡中、法文、西班牙文、德文版，另有給學校用的版本（[GitHub 提交紀錄](https://github.com/Financial-Times/chart-doctor/commits/main/visual-vocabulary)）。海報內容以 CC BY-SA 4.0 授權，可以改作，但要標示出處並用同樣授權分享。社群也做過 [Tableau 版](https://www.tableau.com/blog/what-i-learned-recreating-financial-times-visual-vocabulary-tableau-94516)與 [Power BI 版](https://sqljason.com/2018/12/financial-times-visual-vocabulary-power-bi-edition.html)，每種圖都有能操作的範例。

**日常怎麼用。** 先寫下你要讀者看完說出的那一句話，看句子的動詞落在哪一欄：「A 比 B 多」是量的比較，「X 越高、Y 也越高」是相關性，「今年掉到第五名」是排序。在那一欄裡挑兩三個候選圖型，讀那一欄的提醒，再決定。這個「先寫判斷、再選形式」的做法，在〈[先寫讀者要做的判斷，再選形式](/posts/design/2026-12-10-infographic-task-before-form)〉有完整的對照表。

## Chart Doctor 專欄：一張圖怎麼改

Chart Doctor 是 Smith 主筆、偶爾與同事合寫的專欄，[專欄頁](https://www.ft.com/chart-doctor)上的文章從 2016 年 5 月到 2019 年 3 月。

主題很雜：選舉地圖、為什麼 FT 很少做可點選的互動圖、馬賽克圖怎麼用、怎麼把資料變成聲音。最實用的是 2017 年 11 月那篇〈[Data visualisation mistakes — and how to avoid them](https://www.ft.com/content/3b59f690-d129-11e7-b781-794ce08b24dc)〉，它把一張爛圖一步一步改好，每一步都說了理由。（FT 文章要註冊或訂閱才能讀全文。）

### UNESCO 那張圖：七步改完

2014 年，聯合國教科文組織（UNESCO）請 Smith 檢視亞太地區教育報告裡的圖。他挑出其中一張：各國小學入學率的「性別平等指數」，1 代表男女入學機會相等，低於 1 代表女孩較少入學。原圖是一排鮮紅色的直條，國名斜著擺，中間有一塊沒有說明的灰色區域。Smith 的改法是：

1. **先問圖能不能自己站得住。** 讀者不看報告正文，能不能看懂這張圖？原圖不行：灰色區塊是什麼沒寫，國名要歪著頭讀，滿版的飽和紅色像「全大寫在吼叫」。
2. **刻度找有意義的基準。** 原圖縱軸從 0.82 畫到 1.12，Smith 說理由只有一個：那是軟體的預設值。1 代表男女入學機會相同，所以改用 1 當比較基準，高於 1 往一邊長、低於 1 往另一邊長。
3. **轉向，讓字好讀。** 直條改成橫條，國名就能橫著寫。軸的上方加一行簡單的字，說明往左是男孩入學較多、往右是女孩入學較多。
4. **把被藏起來的脈絡放回來。** 那塊灰色其實是 UNESCO 的達標範圍。少了它，讀者不知道哪些國家算好、哪些算差。
5. **顏色只給重點。** 只替沒達標的國家上色。沒達標有兩種方向，女孩吃虧和男孩吃虧，就用兩種顏色，其他國家一律灰。
6. **用標註說出結論。** 在圖上直接寫出重點，讀者不用自己推。
7. **標題寫給一般讀者，技術細節往下放。** 指標的正式名稱、資料來源都重要，但不是讀者第一眼該看到的，放副標和註腳。

改完之後，原本幾乎看不出來的巴基斯坦，成了整張圖的主角：女孩的入學機會比男孩差最多的，就是它。Smith 也提醒，很多圖改不成這樣，所以報告裡的圖要「少而好」（fewer but better）。圖負責回答「是什麼」「有多少」，正文才有餘力回答「為什麼」「所以呢」。

### COVID 那張圖：資料不動，只改文字與顏色

Burn-Murdoch 在一場線上講座裡，重演了 2020 年那張疫情追蹤圖的改版過程（[GIJN 2025 年整理](https://gijn.org/stories/data-visualization-storytelling-tips-john-burn-murdoch/)）。起因是同事寄信問：其他國家跟義大利比起來怎麼樣？

第一版用 R 的 ggplot2 畫，技術上回答了這個問題，但他認為一般人看不懂。接下來的幾版：

- **標題直接回答問題**：多數國家走在同一條路上，少數國家壓住了擴散。
- **拿掉圖例**：讀者原本要在色塊圖例和線條之間來回對照，改成把國名直接標在線尾。
- **顏色分組**：東亞國家用藍色、義大利用黑色、英美各用一個醒目的顏色，其他國家退成灰色。
- **加標註**：畫一條「每兩天翻倍」的參考線，再標出幾個國家開始封城的時間點。

他強調，這幾版的資料和圖的骨架一點都沒變，變的只有文字、顏色、標籤與標註。這也是他整理出的原則：「Minimize distraction. Maximize contrast.」（把干擾降到最低，把對比拉到最高。）一片灰線裡的一條紅線會立刻跳出來；每條線都不同顏色，就沒有一條跳得出來。

## 開源 repo 裡有什麼

[Financial-Times/chart-doctor](https://github.com/Financial-Times/chart-doctor) 裡最有用的是 [Visual Vocabulary 的 README](https://github.com/Financial-Times/chart-doctor/blob/main/visual-vocabulary/README.md)。海報上每一種圖都附了延伸閱讀，包括 Cleveland 與 McGill 的知覺實驗、相關的 Chart Doctor 專欄，以及「軸線一定要從 0 開始嗎」這類爭論。例如「隨時間變化」那一類，就列了三篇主張折線圖不必從 0 開始的文章。

[visual-vocabulary-templates](https://github.com/ft-interactive/visual-vocabulary-templates) 是 D3 範本，README 說它們只是「靜態圖的起點，之後還要進 Illustrator 修」，2021 年以後只剩維護性更新。所以這些 repo 適合當參考書。想照 FT 的規則出圖，比較實際的做法是把規則搬進自己工具（Excel、Datawrapper、matplotlib）的預設樣式。

## FT 的規則，哪些有實驗撐著

FT 自己強調重視研究。Burn-Murdoch 說團隊會花很多時間讀「什麼讓資料視覺化有效」的學術研究（[FT 專訪](https://professional.ft.com/en-gb/blog/data-visualisation-ft-what-makes-it-unique/)）。那麼把他們公開講過的規則逐條對回研究，結果是這樣：

| FT 的規則 | 出處 | 研究怎麼說 | 判定 |
|---|---|---|---|
| 直條圖從 0 開始（棒棒糖圖、折線圖不要求） | Visual Vocabulary | [Correll 等人 2020](https://arxiv.org/pdf/1907.02035)：截斷縱軸會讓讀者高估差距，就算畫了截斷記號也一樣 | 有實驗支持 |
| 灰底配一個強調色 | Burn-Murdoch 講座 | [Ajani 等人 2021](https://par.nsf.gov/servlets/purl/10350268)：用顏色突顯重點、再加結論標註，讀者事後更常寫出圖要講的結論；只刪雜訊沒有這個效果 | 有實驗支持，見〈[讓重點跳出來：聚焦勝過去雜訊](/posts/design/2026-12-10-infographic-focus-over-declutter)〉 |
| 直接標註，不用圖例 | Burn-Murdoch 講座、COVID 改版 | [Franconeri 等人 2021 的綜述](https://faculty.sites.iastate.edu/tesfatsi/archive/tesfatsi/ScienceOfVisualDataCommunication.FranconeriEtAl2021.pdf)：在圖例和資料之間來回對照會拖慢閱讀 | 有實驗支持，見〈[字放哪裡](/posts/design/2026-12-10-infographic-annotation-legends)〉 |
| 結論標題加多則標註，比極簡版好 | Burn-Murdoch 講座 | [Stokes 等人 2022](https://arxiv.org/pdf/2208.01780)：讀者最「喜歡」標註最多的版本；量的是偏好與讀者帶走的重點，沒有量答題正確率 | 偏好有證據，「更看得懂」還沒有 |
| 讀者依序看標題、座標軸、資料（Z 形） | Burn-Murdoch 講座 | [Borkin 等人 2016](http://olivalab.mit.edu/Papers/07192646.pdf)：標題是最常被看、也最常被寫出來的元素；但常被看不等於先看，論文也沒有報告「標題→軸→資料」的順序 | 「標題最常被看」有證據，閱讀順序沒有 |
| 用九類關係選圖 | Visual Vocabulary | 沒有實驗比較過「照九類選圖」與其他選法的效果 | 教學用的分類，不是實驗結論 |

最後一列 Smith 自己也承認。他在介紹 Graphic Continuum 時寫道，任何分類法都有把圖表設計講得過度簡化、過度規定的風險。他認為重點在別處：讓人知道圖表有一套可以學的「文法」。作曲家也是先學音階，才知道什麼時候可以打破它（[2016 專欄](https://www.ft.com/content/304419ec-63a3-11e6-8310-ecf0bddad227)）。

這張表可以這樣用。長條從 0、灰底配一個強調色、直接標註，這三條放心照做。標註可以多下，但要拿理解題測，不能只問讀者喜不喜歡。閱讀順序與九類分法當成工作習慣，不要當成「研究證明」去說服別人。想先決定週報標題要不要直接寫結論，可以讀〈[圖表標題要寫結論嗎](/posts/design/2026-12-10-infographic-conclusion-titles)〉；想看標題被注視多久的眼動數據，在〈[好記的圖長什麼樣](/posts/design/2026-12-10-infographic-borkin-memorability)〉。

## 至今還有爭議的一張圖：對數座標

FT 那張疫情追蹤圖的縱軸是對數座標：每一格刻度是前一格的 10 倍，所以等比例成長的資料會畫成一條直線。這在當時引來不少質疑。

Burn-Murdoch 在 [2020 年 3 月的影片](https://www.ft.com/video/9a72a9d4-8db1-4615-8333-4b73ae3ddff8)裡回應了幾個最常被問的問題。為什麼用對數座標？病毒是指數擴散，畫在對數軸上就是直線。讀者能看出「確診數每兩到四天翻倍」是多數國家共通的路徑，也能看出自己的國家幾天後會走到哪裡。這樣會不會讓人低估嚴重性？他說目的是讓人知道嚴重，但不要恐慌。為什麼不除以人口？因為除了以後斜率不變，只是線上下移，大國看起來沒那麼糟、小國看起來更糟。新聞裡大家聽到的也是人數。他也說明，縱軸標籤後來從「累計病例數」改成「累計檢驗陽性數」，因為各國確診多少，很大一部分取決於驗了多少人。

反方的證據來自同年發表在《Health Economics》的實驗。[Romano 等人 2020](https://pmc.ncbi.nlm.nih.gov/articles/PMC7461444/) 讓美國成人看同一份 COVID 死亡資料的線性版或對數版，看對數版的人對疫情發展的理解較不準、預測較不準，政策偏好也不同。作者建議媒體預設用線性座標。

兩邊其實在回答不同的問題。Romano 測的是「讀者能不能讀出疫情現在有多嚴重、接下來會怎樣」，FT 那張圖要讀者做的是「比較各國的成長速度」。這正好示範了 Visual Vocabulary 的第一步：先講清楚要讀者做什麼判斷，刻度跟著判斷走。如果你的讀者是一般大眾，又非用對數軸不可，至少在標題或標註裡寫出讀法（例如「斜率越陡，翻倍越快」），並準備一張線性版給只想知道「現在多少」的讀者。

## 照抄 FT 之前要知道的事

- **內部樣式指南沒有公開。** 你認得出來的 FT 風格（鮭魚粉底色、字體、間距）來自內部規範與範本，公開的是選圖與改圖的原則。
- **專欄停在 2019 年。** 2020 年以後的做法散在講座、訪談與 Burn-Murdoch 的專欄裡，沒有系統整理。
- **證據多來自英語讀者。** 上表引用的實驗以英語受試者為主，都沒有測過中文讀者；中文讀者看標註、圖例的習慣是否相同，還不知道。
- **FT 的圖是畫給財經讀者的。** 團隊在財經資料上本來就慣用對數座標（[Eye 2021](https://www.eyemagazine.com/feature/article/conversation-with-john-burn-murdoch)）。對數座標、離散差異這類圖拿去給一般讀者，要多一步說明。

## 動手：用 FT 的步驟修一張自己的圖

挑一張你最近做的圖（週報、簡報、儀表板都行），照 UNESCO 那篇的順序走一遍。每一步都有一個能當場回答的問題：

| 步驟 | 問自己 | 常見的改法 |
|---|---|---|
| 1. 能不能自己站得住 | 把圖單獨傳給一個沒看過報告的同事，他看得懂嗎？ | 補上缺的說明，或決定這張圖不放 |
| 2. 刻度 | 縱軸的起點是我選的，還是軟體預設的？ | 直條圖從 0；有意義的基準（目標值、100%、平等線）就以它為中線 |
| 3. 方向 | 類別名稱有沒有歪著或被截斷？ | 直條改橫條，名稱橫著寫；用一行字說明長條往兩邊各代表什麼 |
| 4. 脈絡 | 讀者知道什麼算好、什麼算差嗎？ | 加上目標線、平均線或去年同期 |
| 5. 顏色 | 有幾種顏色？每種顏色都有理由嗎？ | 其他全部灰，只把重點上色 |
| 6. 標註 | 讀者要自己推出結論，還是圖上就寫了？ | 在資料旁邊寫一句結論，圖例改成直接標註 |
| 7. 標題 | 標題是在描述座標軸，還是在說發現？ | 標題寫發現，指標定義、來源放副標或註腳 |

改完之後，把新版單獨傳給一位沒看過的同事，問他「這張圖在說什麼？你從圖上哪裡看出來？」他的回答要跟你一開始寫下的那句話一致，理由也要指對地方，才算改好。做到第一步就發現這張圖站不住的時候，也可以照 Smith 說的「少而好」，把它刪掉。

## 參考資料

- Financial Times. [Visual Vocabulary README 與海報 PDF（含繁中版）](https://github.com/Financial-Times/chart-doctor/tree/main/visual-vocabulary). GitHub, 2016–2024.
- Financial Times. [chart-doctor repository](https://github.com/Financial-Times/chart-doctor). GitHub.
- Financial Times. [visual-vocabulary-templates](https://github.com/ft-interactive/visual-vocabulary-templates). GitHub.
- Smith, A. (2016). [Simple techniques for bridging the graphics language gap](https://www.ft.com/content/304419ec-63a3-11e6-8310-ecf0bddad227). *Financial Times*, Chart Doctor.
- Smith, A. (2017). [Data visualisation mistakes — and how to avoid them](https://www.ft.com/content/3b59f690-d129-11e7-b781-794ce08b24dc). *Financial Times*, Chart Doctor.
- Financial Times. [The Chart Doctor 專欄頁](https://www.ft.com/chart-doctor).
- Financial Times. [Alan Smith 作者頁](https://www.ft.com/alan-smith).
- Alan Smith OBE. [LinkedIn 個人頁](https://linkedin.com/in/alan-smith-obe-37385935).
- Walters, J. L. (2021). [Conversation with John Burn-Murdoch](https://www.eyemagazine.com/feature/article/conversation-with-john-burn-murdoch). *Eye Magazine*.
- Financial Times (2021 前後). [Data visualisation at the FT: what makes it unique](https://professional.ft.com/en-gb/blog/data-visualisation-ft-what-makes-it-unique/). FT Professional.
- Duggal, H. (2025). [From Data to Storytelling: Concept and Design Tips from the Financial Times' John Burn-Murdoch](https://gijn.org/stories/data-visualization-storytelling-tips-john-burn-murdoch/). GIJN.
- Financial Times (2020). [Coronavirus trajectory tracker explained](https://www.ft.com/video/9a72a9d4-8db1-4615-8333-4b73ae3ddff8)（影片與逐字稿）.
- Goo, S. K. (2015). [The art and science of the scatterplot](https://www.pewresearch.org/short-reads/2015/09/16/the-art-and-science-of-the-scatterplot/). Pew Research Center.
- Schwabish, J., & Ribecca, S. (2014). [The Graphic Continuum](https://policyviz.com/2014/09/09/graphic-continuum/). PolicyViz.
- Kriebel, A. (2018). [What I learned from recreating the Financial Times' Visual Vocabulary in Tableau](https://www.tableau.com/blog/what-i-learned-recreating-financial-times-visual-vocabulary-tableau-94516). Tableau Blog.
- Thomas, J. (2018). [Financial Times Visual Vocabulary: Power BI Edition](https://sqljason.com/2018/12/financial-times-visual-vocabulary-power-bi-edition.html).
- Correll, M., Bertini, E., & Franconeri, S. (2020). [Truncating the Y-Axis: Threat or Menace?](https://arxiv.org/pdf/1907.02035) *CHI 2020*.
- Ajani, K., Lee, E., Xiong, C., Knaflic, C. N., Kemper, W., & Franconeri, S. (2021). [Declutter and Focus: Empirically Evaluating Design Guidelines for Effective Data Communication](https://par.nsf.gov/servlets/purl/10350268). *IEEE TVCG*.
- Stokes, C., Setlur, V., Cogley, B., Satyanarayan, A., & Hearst, M. A. (2022). [Striking a Balance: Reader Takeaways and Preferences when Integrating Text and Charts](https://arxiv.org/pdf/2208.01780). *IEEE TVCG*.
- Franconeri, S. L., Padilla, L. M., Shah, P., Zacks, J. M., & Hullman, J. (2021). [The Science of Visual Data Communication: What Works](https://faculty.sites.iastate.edu/tesfatsi/archive/tesfatsi/ScienceOfVisualDataCommunication.FranconeriEtAl2021.pdf). *Psychological Science in the Public Interest*.
- Borkin, M. A., et al. (2016). [Beyond Memorability: Visualization Recognition and Recall](http://olivalab.mit.edu/Papers/07192646.pdf). *IEEE TVCG*.
- Romano, A., Sotis, C., Dominioni, G., & Guidi, S. (2020). [The scale of COVID-19 graphs affects understanding, attitudes, and policy preferences](https://pmc.ncbi.nlm.nih.gov/articles/PMC7461444/). *Health Economics*, 29(11).

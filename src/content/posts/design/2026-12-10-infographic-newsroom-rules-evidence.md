---
title: "編輯部的規則，哪些有證據：直接標註、灰底強調、長條從 0 可以放心照做，圖例和框要看情境"
date: 2026-12-10
category: design
type: guide
tags: [visualization, infographic, journalism, design]
lang: zh-TW
series:
  name: "資訊圖表設計"
  order: 37
tldr: "FT、BBC、Economist、Reuters、NYT、Datawrapper 公開的圖表規則裡，大家都同意又有實驗撐腰的只有三條：直接標註取代圖例、其餘設灰只留一個強調色、長條圖從 0 開始。類別不超過四個、重要內容不藏在滑鼠移過才出現的提示框裡這類規則大家都同意，但沒有實驗；圖例要不要、框要不要、折線要不要從 0，各家說法彼此衝突，要看讀者和場合。"
description: "回到 FT Visual Vocabulary、BBC R cookbook、Economist 樣式指南、Reuters 元件庫、NYT 編輯訪談與 Datawrapper 部落格原文，把編輯部圖表規則分成三欄：都同意且有實驗、都同意但沒實驗、彼此衝突；附三個常見誤傳（BBC #dddddd、FT 從 0、FT 多標註實驗）和一張分店滿意度長條圖逐條改寫。"
---

> :globe: [English version](/posts/design/2026-12-10-infographic-newsroom-rules-evidence-en)

想把圖做好，最快的路通常是抄大報。FT、BBC、《經濟學人》、路透社、《紐約時報》都公開過自己的做圖規則，Datawrapper 的部落格也寫了一整套。問題是這些規則能不能直接照做？哪些背後有實驗，哪些只是一家報社的習慣？

把六家的原文逐條讀過，再拿去對研究，結果可以分成三欄：

1. **都同意，也有實驗支持**：直接標註取代圖例、其餘設灰只留一個強調色、長條圖從 0 開始。這三條可以當預設。
2. **都同意，但沒有實驗**：類別少、交代來源、重要內容不藏在提示框裡。照做不吃虧，只是別說成「研究證明」。
3. **彼此衝突**：圖例、框、折線要不要從 0、標題寫什麼。這幾條要先看讀者是誰、圖用在哪裡。

這裡的「都同意」是指有談到這條的幾家說法一致、沒有一家反對，不是六家都寫了這條。

讀完你會拿到一張可以放心照做的短清單，也會知道哪幾條規則該先問情境。實驗細節都在各自的專文裡，下面只引結論並附連結；第一次讀這個系列，可以先看[資訊圖表設計：系列總覽](/posts/design/2026-12-10-infographic-design-series-intro)。

## 六家公開了什麼

先說清楚比對的材料。六家公開的東西形式差很多，有的是規則清單，有的只是程式碼裡的預設值：

| 編輯部 | 公開材料 | 性質 |
|---|---|---|
| 英國《金融時報》（FT） | [Visual Vocabulary](https://github.com/Financial-Times/chart-doctor/blob/main/visual-vocabulary/README.md) 選圖表，加上首席資料記者 John Burn-Murdoch 的[講座整理](https://gijn.org/stories/data-visualization-storytelling-tips-john-burn-murdoch/) | 選圖指南＋二手轉述 |
| BBC | [R cookbook](https://github.com/bbc/rcookbook/blob/master/index.Rmd) 與 [bbplot 套件](https://github.com/bbc/bbplot) | 做圖教學與程式預設值 |
| 《經濟學人》 | [2017 年圖表樣式指南](https://sa.ipaa.org.au/wp-content/uploads/2026/02/Economist-CHARTstyleguide_20170505.pdf)，加上視覺記者 Sarah Leo 的[錯誤回顧](https://medium.economist.com/mistakes-weve-drawn-a-few-8cdd8a42d368) | 樣式規範＋案例 |
| 路透社 | [graphics-components 元件庫](https://github.com/reuters-graphics/graphics-components) | 顏色、字級等程式設定 |
| 《紐約時報》 | 圖表編輯 Amanda Cox 的[訪談](https://simplystats.github.io/2012/06/01/interview-with-amanda-cox-graphics-editor-at-the-new/)、Archie Tse 的 [Malofiej 2016 投影片](https://raw.githubusercontent.com/archietse/malofiej-2016/master/tse-malofiej-2016-slides.pdf) | 編輯的經驗談 |
| Datawrapper | [用顏色強調](https://www.datawrapper.de/blog/emphasize-with-color-in-data-visualizations)、[圖上的文字](https://www.datawrapper.de/blog/text-in-data-visualizations)等部落格文章 | 工具商的做法建議 |

路透社公開的幾乎都是字色、強調色、字級比例這類樣式設定，談不上「怎麼讓讀者看懂」的規則，所以後面比對規則時很少引用它。字級幾點、格線多粗這類樣式，各家本來就不同，目的是讓自家的圖長得一致，不在比較範圍內。

## 第一欄：都同意，也有實驗

### 直接標註，不用圖例

FT 的 Burn-Murdoch 在講座裡示範過：初版疫情曲線圖要讀者在圖例和線之間來回對照，改版把國名直接寫在線上。BBC cookbook 寫「拿掉圖例，直接用文字標註資料比較好」。Datawrapper 也說要拿掉色彩圖例、直接標類別。

研究面，[Franconeri 等人 2021 年的綜述](https://faculty.sites.iastate.edu/tesfatsi/archive/tesfatsi/ScienceOfVisualDataCommunication.FranconeriEtAl2021.pdf)轉引一個 1993 年的實驗：資料直接標註時，受試者答題比對照圖例時更快也更準。綜述的建議是「能用直接標註，就不要用圖例」。反證與例外整理在〈[字放哪裡：直接標註、圖例、指引線與標註量](/posts/design/2026-12-10-infographic-annotation-legends)〉。

### 其餘設灰，只留一個強調色

Burn-Murdoch 講座整理裡的說法是：一片灰線裡的一條紅線，馬上就會跳出來。Datawrapper 建議先把所有彩色類別都改灰，再替重點上色。《經濟學人》則是降低沒標名字那些點的不透明度，不換顏色，因為「換顏色常會被讀成換了一個類別」。

這條也有實驗。圖上同時有一個強調色、一句標註和結論標題時，讀者事後比較常寫出作者想講的結論。只刪格線和邊框，沒有這個效果。實驗是幾樣一起加，分不出只把其他改灰、只上一個顏色各自有多少效果。實驗設計與限制見〈[讓重點跳出來：聚焦勝過去雜訊，一個重點、一個強調色、其餘灰](/posts/design/2026-12-10-infographic-focus-over-declutter)〉。

### 長條圖從 0 開始

FT 的 Visual Vocabulary 在比大小那一類寫明：直條圖「軸一定要從 0 開始」。《經濟學人》的錯誤回顧第一個案例，就是一張截斷的長條圖，把工黨黨魁 Corbyn 的臉書按讚數畫小了，改版把他的長條完整畫出來。

[Correll、Bertini 與 Franconeri 2020 年的實驗](https://arxiv.org/pdf/1907.02035)證實截斷會讓讀者覺得差距更大。畫上斷軸記號、漸層這類「這裡被截斷了」的提示，也救不回來。這條可以照做，但要注意：同一個實驗裡，折線圖被截斷後也一樣讓讀者覺得差距變大，程度跟長條圖差不多，統計上分不出高低。折線要不要從 0，見第三欄。

## 第二欄：都同意，但沒有實驗

這幾條各家方向一致，找不到直接檢驗它們的實驗。照做不吃虧，只是要知道它們是經驗，不是研究結論。

- **類別少一點**：《經濟學人》的樣式指南寫「超過 4 個類別大概就太多，該重想」，「其他」類用灰色。日本的圖解教學也常建議顏色控制在 2 到 4 色，例如[福岡情報ビジネスセンター的圖解規則](https://fbicenter.co.jp/blog/20240523_figure-point)。數字各家不同，方向一致。
- **重要內容不藏在提示框裡**：《紐約時報》的 Tse 在 2016 年的投影片寫，做了滑鼠移過才出現的提示框，就「假設沒有人會看到」。投影片寫的依據是讀者沒有點完互動內容，沒附數字。常被附上的 85%，是他的同事 Gregor Aisch 2017 年公開的一個按鈕點擊率，量的不是讀者有沒有看圖，經過見〈[紐約時報圖表部怎麼做圖](/posts/design/2026-12-10-infographic-nyt-graphics)〉。
- **圖上的字要點出值得看的地方**：Cox 說圖上的字要講出值得看的趨勢或差異，「不是只說『這裡有一些資料』」；散布圖上標三個點，她就看得懂了。FT 的講座整理也說，加幾句標註很有用。這些都是編輯經驗；讀者喜歡多標註的研究量的是偏好，不是讀得準不準。
- **交代數字從哪來**：BBC 的範本把「Source:」固定放在左下角。數字有爭議時，路透社做得更多：2019 年香港七一遊行，主辦方估的人數是警方的近三倍，路透社派人到沿路高處自己數。他們把在哪裡數、什麼時段數、每個時段數到多少都畫出來，[最後的估計是 22.7 萬人](https://www.informationisbeautifulawards.com/showcase/4106-mass-movement)（[路透社原文](https://www.reuters.com/article/uk-hongkong-extradition-crowdsize/mass-movement-counting-marchers-in-hong-kong-idUKKCN1TZ15A/)）。把方法畫出來能不能提高讀者的信任，沒找到實驗。

## 第三欄：彼此衝突，要看情境

| 議題 | 一方 | 另一方 | 怎麼判斷 |
|---|---|---|---|
| 圖例 | FT、BBC cookbook、Datawrapper：直接標註 | BBC 自己的 bbplot 預設把圖例放上方；Datawrapper 手機版也把圖例移到上方；軟體架構圖的 [C4 model](https://c4model.com/diagrams/notation) 要求「每張圖都要有圖例」 | 讀者看一次就走，直接標註；要反覆查、符號很多的技術圖，留圖例 |
| 框 | 同一份日本圖解規則：拿掉圖形的框線，要圍起來就改用底色 | 圖解講師日高由美子把「圍起來」列為[三個基本零件](https://www.softbank.jp/sbnews/entry/20230523_02)之一；C4 圖本身就是框加線 | 框會被讀成「同一組」，要分組才框；只是想讓字看起來整齊，用底色或留白 |
| 折線從 0 | FT 只要求直條從 0，折線那段反而列了三篇「不必從 0」的文章 | 《經濟學人》的回顧引用一個經驗值：折線不從 0 時，繪圖區（座標軸圍起來的範圍）至少留三分之一在資料線下方空著 | Correll 的實驗發現折線一樣會被截斷誇大；他們建議依「多大的變化才算有意義」決定軸的範圍 |
| 標題 | 編輯部：寫結論 | C4：寫圖的類型和範圍 | 結論標題省力，也會把讀者帶偏，見〈[圖表標題要寫結論嗎：省力好記，也會把讀者帶偏](/posts/design/2026-12-10-infographic-conclusion-titles)〉 |

圖例和框的衝突，背後多半是讀者不同。新聞圖是看一次就走，技術文件是反覆查。可惜這個猜想也沒有直接比較的研究，「概念圖有框和沒框哪個好懂」同樣沒找到實驗；框在概念圖裡通常被讀成什麼，見〈[框、線、箭頭不是裝飾](/posts/design/2026-12-10-infographic-boxes-lines-arrows)〉。

## 原文核對出的三個誤傳

這些規則被轉述久了，有幾條掛錯名字或說過頭：

1. **「BBC 規定強調之外一律用 #dddddd 淺灰」**：BBC cookbook 裡 #dddddd 出現兩次。一次是啞鈴圖的連接線；另一次在「依條件替長條上色」那一節，用一根藍、其餘 #dddddd 示範語法。兩處都是範例程式，沒有寫成規則。「先全部設灰」是 Datawrapper 的建議。
2. **「FT 說軸一定要從 0」**：FT 只對直條圖這樣說，棒棒糖圖寫「不一定要從 0（但最好從 0）」，折線則沒有這個要求。
3. **「FT 的實驗證明，多標註的圖效果最好」**：講座整理寫的是「最成功的版本是敘事標題加多則標註」。這個說法背後的研究量的是讀者喜歡哪一版的排名，沒有量讀得準不準。同一篇整理裡「讀者照 Z 字形先看標題、再看軸、最後看資料」的眼動研究，也沒有給出處。

## 例子：一張圖逐條套用

下面是一張虛構的分店滿意度圖，常見的「軟體預設」做法：五種顏色、右邊一塊圖例、數值軸從 80 開始、沒有來源。

<img src="/images/posts/2026-12-10-infographic-newsroom-rules-evidence/before.svg" alt="改寫前的直條圖。標題「2026 各分店顧客滿意度」，五根不同顏色的直條，縱軸從 80 到 90，名稱放在右邊的圖例。高雄店的直條看起來只有台北店的三分之一高。沒有資料來源。" width="640" height="420">

照三欄逐條改：

| 規則 | 屬於哪一欄 | 這張圖怎麼改 |
|---|---|---|
| 長條從 0 | 第一欄 | 軸改成 0 到 100。原本看起來差三倍，其實只差 6 分 |
| 直接標註 | 第一欄 | 拿掉圖例，店名寫在長條左邊 |
| 其餘設灰、一個強調色 | 第一欄 | 這張圖要在店長會議上談高雄店，高雄上紅色，其他四家灰色 |
| 類別少 | 第二欄 | 五家店超過 4 個，但只有一個顏色，讀者不用記色塊，可以不拆 |
| 交代來源 | 第二欄 | 左下角加一行資料來源 |
| 標題寫什麼 | 第三欄 | 開會要討論高雄店，寫結論句；如果是給各店自己查分數的月報，寫中性標題比較好 |
| 要不要加框 | 第三欄 | 單張數據圖沒有要分組的東西，不加 |

<img src="/images/posts/2026-12-10-infographic-newsroom-rules-evidence/after.svg" alt="改寫後的橫向長條圖。標題「高雄店滿意度最低，比台北店少 6 分」，副標寫滿分 100、虛構資料。五根長條從 0 開始，台北 89、新竹 88、台中 87、台南 86 是灰色，高雄 83 是紅色，旁邊紅字「比台北店低 6 分」。左下角寫資料來源。" width="640" height="420">

改完之後，「高雄最低」還看得出來，但不再像出了大事。這正是這張圖該讓讀者帶走的分寸。

## 可以放心照做的短清單

拿一張你最近做的圖，照順序檢查：

1. **長條圖的數值軸從 0 開始。** 想放大小差異，就改用點圖或直接寫差值，不要截斷長條。
2. **拿掉圖例，名字寫在線尾或長條旁。** 例外：顏色代表連續數值、手機窄版放不下、要反覆查閱的技術圖。
3. **全部設灰，只替一個重點上色。** 寫不出那一個重點，就先別上色。
4. **把類別壓到四個左右，其餘併成灰色的「其他」。** 這條是經驗值，有理由多放就多放。
5. **左下角寫來源；數字有爭議時，寫出怎麼算的。**
6. **標題和框先問情境。** 看一次就走的圖，標題寫結論、少用框；要反覆查的圖，標題寫範圍、需要分組才框。

## 自我檢查：五條建議放哪一欄

下面五條常見建議，各屬於哪一欄？

1. 「圖例拖慢閱讀，改成直接標註。」
2. 「一張圖不要超過四種顏色。」
3. 「長條圖截斷時，畫上斷軸記號就沒問題。」
4. 「折線圖也一定要從 0 開始。」
5. 「概念圖的每個元件都要用框圍起來。」

<details>
<summary>參考答案</summary>

1. **第一欄**。FT、BBC cookbook、Datawrapper 都這樣做，也有實驗：直接標註答題更快更準。例外是連續色階、手機窄版與要反覆查的技術圖。
2. **第二欄**。《經濟學人》寫超過 4 個類別該重想，日本圖解實務常說 2 到 4 色，方向一致，但沒有實驗定出這個數字。
3. **說法本身被實驗推翻**。「長條從 0」在第一欄；Correll 的實驗發現，畫上斷軸提示，誇大效果還在。
4. **第三欄**。FT 不要求折線從 0，《經濟學人》給的是留白經驗值。實驗顯示折線一樣會被截斷誇大，所以軸的範圍要依「多大的變化才有意義」來定，沒有一體適用的規則。
5. **第三欄**。日本圖解講師把「圍起來」當基本零件、C4 圖本身就是框，另一派建議拿掉框線改用底色。框會被讀成同一組，只在真的要分組時用。

</details>

## 參考資料

- [Financial Times, Visual Vocabulary README（GitHub）](https://github.com/Financial-Times/chart-doctor/blob/main/visual-vocabulary/README.md)
- [GIJN, From Data to Storytelling: Concept and Design Tips from the Financial Times' John Burn-Murdoch（2025）](https://gijn.org/stories/data-visualization-storytelling-tips-john-burn-murdoch/)
- [BBC Visual and Data Journalism, R cookbook（index.Rmd）](https://github.com/bbc/rcookbook/blob/master/index.Rmd)
- [BBC, bbplot（bbc_style.R）](https://github.com/bbc/bbplot/blob/master/R/bbc_style.R)
- [The Economist, Chart style guide v1.2（2017）](https://sa.ipaa.org.au/wp-content/uploads/2026/02/Economist-CHARTstyleguide_20170505.pdf)
- [Sarah Leo, Mistakes, we've drawn a few（The Economist, 2019）](https://medium.economist.com/mistakes-weve-drawn-a-few-8cdd8a42d368)
- [Reuters Graphics, graphics-components](https://github.com/reuters-graphics/graphics-components)
- [Reuters, Mass movement: counting marchers in Hong Kong（2019）](https://www.reuters.com/article/uk-hongkong-extradition-crowdsize/mass-movement-counting-marchers-in-hong-kong-idUKKCN1TZ15A/)
- [Information is Beautiful Awards, Mass Movement by Reuters](https://www.informationisbeautifulawards.com/showcase/4106-mass-movement)
- [Simply Statistics, Interview with Amanda Cox（2012）](https://simplystats.github.io/2012/06/01/interview-with-amanda-cox-graphics-editor-at-the-new/)
- [Archie Tse, Why We Are Doing Fewer Interactives（Malofiej 2016 投影片）](https://raw.githubusercontent.com/archietse/malofiej-2016/master/tse-malofiej-2016-slides.pdf)
- [Datawrapper, Emphasize what you want readers to see with color（2023）](https://www.datawrapper.de/blog/emphasize-with-color-in-data-visualizations)
- [Datawrapper, Text in data visualizations](https://www.datawrapper.de/blog/text-in-data-visualizations)
- [C4 model, Notation](https://c4model.com/diagrams/notation)
- [福岡情報ビジネスセンター，図解デザインの作り方（日文）](https://fbicenter.co.jp/blog/20240523_figure-point)
- [SoftBank News，日高由美子談図解（日文）](https://www.softbank.jp/sbnews/entry/20230523_02)
- [Franconeri et al., The Science of Visual Data Communication: What Works（Psychological Science in the Public Interest, 2021）](https://faculty.sites.iastate.edu/tesfatsi/archive/tesfatsi/ScienceOfVisualDataCommunication.FranconeriEtAl2021.pdf)
- [Correll, Bertini & Franconeri, Truncating the Y-Axis: Threat or Menace?（CHI 2020）](https://arxiv.org/pdf/1907.02035)
- [字放哪裡：直接標註、圖例、指引線與標註量](/posts/design/2026-12-10-infographic-annotation-legends)
- [讓重點跳出來：聚焦勝過去雜訊，一個重點、一個強調色、其餘灰](/posts/design/2026-12-10-infographic-focus-over-declutter)
- [圖表標題要寫結論嗎：省力好記，也會把讀者帶偏](/posts/design/2026-12-10-infographic-conclusion-titles)

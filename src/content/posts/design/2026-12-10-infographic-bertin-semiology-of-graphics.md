---
title: "視覺變數是誰定的：Bertin《圖形符號學》的七個變數、對照表，與後來的實驗改了哪幾格"
date: 2026-12-10
category: design
type: deep-dive
tags: [visualization, infographic, reading-guide, book, design]
lang: zh-TW
series:
  name: "資訊圖表設計"
  order: 8
tldr: "Bertin 把圖面上的變化分成七個視覺變數，主張變數的層級要對得上資料（類別、順序、數量）和讀者的問題（挑出一類、看整體、排高低、估比例）。他沒有替變數排準確度；後來的實驗只補上「估算比例時，位置比長度、角度準」這一塊，而且換了任務或換了讀者，排名就會鬆動。"
description: "導讀 Jacques Bertin《圖形符號學》（Sémiologie graphique）：七個視覺變數與資料層級、知覺性質的對照表，書的「層級至少相等」原則，Cleveland & McGill 1984 與 Heer & Bostock 2010 量出的排名，以及 Saket 2019、Kim & Heer 2018、Davis 2024、Lee 2026 對任務與個人差異的修正。依 Esri Press 官方樣章、Bertin 遺產回顧與實驗論文整理，沒有讀全書。"
---

> :globe: [English version](/posts/design/2026-12-10-infographic-bertin-semiology-of-graphics-en)

1967 年，法國製圖學家 [Jacques Bertin](https://pages.graphics.cs.wisc.edu/765-22/pages/books/bertin/) 出版[《圖形符號學》](https://www.esri.com/content/dam/esrisites/en-us/esri-press/book-pages/sample-page/semiology-graphics-diagrams-networks-maps.pdf)（Sémiologie graphique，1983 年英譯為 Semiology of Graphics，後來由 Esri Press 重印）。這本書從製圖實務出發，想把圖上的記號變成一組可以檢查的規則。他最常被引用的是七個「視覺變數」：位置、大小、形狀、方向、色相、明度、紋理。他還有一條原則：每個變數能表達的資料層級不同，圖上用的變數至少要跟資料屬於同一層。今天教科書、地圖指南和自動選圖程式裡還看得到這七個詞。做簡報時「類別用顏色分、數字用長度比」的直覺，整理方式多半可以追到這裡。

這篇沒有讀全書，只讀到 Esri Press 官方公開的樣章。樣章約全書 6%，是 1983 年英譯本第一部分的〈資訊的分析〉，加上作者寫在書裡的規則與例子。視覺變數的完整章節沒有公開。七個變數的定義與性質對照，另外用兩份獨立整理互相核對：[Axis Maps 的地圖學指南](https://www.axismaps.com/guide/visual-variables)與 [Roth 的百科條目](https://geography.wisc.edu/cartography/projects/publications/Roth_2015_EG.pdf)。我也對照了地圖史學者 [Edney 的評論](https://www.mappingasprocess.net/blog/2021/8/20/some-thoughts-on-jacques-bertins-cartographic-semiology) 和 [Kruchten 的重製紀錄](https://nicolas.kruchten.com/semiology_of_graphics/)。書的主張至少兩份來源對得上才寫成「Bertin 主張」，只有一份時會寫明是誰的整理。後來修正的段落讀 [Cleveland & McGill](https://www.statsclass.com/dsci310/Notes/Cleveland_McGill_EPT.pdf)、[Heer & Bostock](https://idl.cs.washington.edu/files/2010-MTurk-CHI.pdf) 與近年的任務和個人差異實驗全文；批評讀 [Ziemkiewicz 與 Kosara](https://eagereyes.org/blog/2010/beyond-bertin) 與 [Masure](https://doi.org/10.5194/ica-abs-1-242-2019)。只談書的核心主張與引起的討論，不談章節細節。

這本書談的是圖形符號學，這篇只取其中對做圖最有用的一塊：視覺變數與「適合哪種判斷」的對照表，以及後來的實驗改了哪些格子。讀完你能拿這張表檢查圖上的每個編碼，先問資料是類別、順序還是數量。再問讀者要挑出一類、把幾類看成同組、排出高低，還是估算比例。你也會知道哪幾格已經被實驗改寫，哪幾格只是被說得比實驗更滿。Bertin 給的是「資料層級對不對」的檢查表，不是「哪個變數最準」的排行榜。排行榜是後來的人另外量出來的，而且只對某些任務成立。

## 先分析資訊，再決定用哪個視覺變數

書的開頭就把順序定死。官方樣章第一頁先要求定義資訊的成分：

> A rigorous definition of the components of the information, specifying their number, length, and level, must precede any graphic construction.

意思是，任何圖形構造之前，要先講清楚成分有幾個、有多長、屬於哪一層級。

Bertin 把一份資訊拆成「不變項」（invariant）與「成分」（components）。不變項是所有資料共有的固定前提；成分是會變的量。他舉例，巴黎證交所某支股票的走勢，不變項是「巴黎證交所、現金交割、收盤價、以新法郎計」，成分是法郎數量與日期。兩個成分就用平面的兩個維度；要同時比較兩支股票，就多一個成分，圖上得多用一個大小或紋理。

接著是三個組織層級，也是後面那張表的骨架。質性（qualitative，又稱名目）的類別沒有普遍順序，可以任意重排，彼此等距。有序（ordered）的類別有大家都同意的高低，也等距。數量（quantitative）才看得出「這是兩倍、一半、四倍」。書上對變數的要求寫得很直接：

> The visual variables must have a level of organization at least equal to that of the components which they represent.
>
> An order will not be perceptible if the variable is not ordered; a ratio will not be perceptible if the variable is not quantitative.

變數的層級至少要跟它所代表的成分一樣高。變數本身沒有順序，讀者就看不出順序。變數本身不能表現比例，讀者就讀不出比例。

## 七個變數，四種性質：Bertin 的對照表

依 Roth 與 Axis Maps 的整理，Bertin 列出的七個變數是位置、大小、形狀、方向、色相、明度、紋理。法文原詞比較接近「網膜變數」（retinal variables），意思是這些差異是眼睛直接看到的，不用先想懂才看出來；中文多半譯成視覺變數。顏色在 Bertin 手裡不是一格，拆成色相（紅、藍、綠）與明度（深、淺）。位置比較特別：它佔據平面，另外六個是在平面上變化的網膜變數。

Bertin 用四個性質判斷一個變數能做什麼，這四個性質對應讀者會做的四種判斷：

- **選擇性（selective）：** 能不能立刻把某一類從整張圖挑出來？讀者的問題是「紅色的都在哪裡？」
- **聯想性（associative）：** 不同樣式放在一起時，還能不能看成同一組。大小與明度會讓大的、深的跳出來，干擾其他元素，Bertin 稱為解離（dissociative）。Axis Maps 轉引他的說法：聯想變數不會改變記號的可見度，解離變數則會。讀者的問題是「把這些類別合起來，整體分布在哪？」
- **有序（ordered）：** 不用查圖例，能不能一眼排出高低？
- **定量（quantitative）：** 能不能估出數值的比例，回答「差幾倍」？

| 視覺變數 | 能表達的資料層級 | 選擇性：挑出一類 | 聯想性：看成同組 | 有序：排高低 | 定量：估比例 |
|---|---|---|---|---|---|
| 位置 | 類別、順序、數量 | ✓ | ✓ | ✓ | ✓ |
| 大小 | 類別、順序、數量 | ✓ | ✗（會改變可見度） | ✓ | ✓ |
| 明度 | 類別、順序 | ✓ | ✗（會改變可見度） | ✓ | ✗ |
| 紋理 | 類別、順序 | ✓ | ✓ | ✓ | ✗ |
| 色相 | 類別 | ✓ | ✓ | ✗ | ✗ |
| 方向 | 類別 | ✓ | ✓ | ✗ | ✗ |
| 形狀 | 類別 | ✗ | ✓ | ✗ | ✗ |

這張表依 Roth（2015）與 Axis Maps 兩份整理重組，不是從書中原表逐格抄出。怎麼讀：位置與大小可以表達數量；明度、紋理只到順序；色相、方向、形狀只到類別。選擇性欄只有形狀打叉（Axis Maps 補充：方向用在面積上也不具選擇性）；聯想性欄大小與明度打叉；定量欄只有位置和大小打勾。紋理的有序性兩份整理有出入：Roth 列為有序，Axis Maps 沒有把它列進有序的例子；實際拿紋理排高低前，先確認讀者排得出來。七個變數的清單也不是凍結的，後續地圖學者又補上飽和度、排列、清晰度、解析度、透明度。

Bertin 自己提醒，量化只是近似。Axis Maps 轉引他的提醒：量化感知是準確的近似，但不是精確的測量。位置與大小能讓讀者估數量，不等於讀得準。這句話正好接上後來的實驗。

## 這本書怎麼說：先合乎邏輯，再談美感

Bertin 的寫法像一本規格書。書裡反覆出現同一個句型：這份資訊有幾個成分，圖就必須用幾個視覺變數。每個成分都要在圖名與圖例裡交代。他分「外部識別」與「內部識別」：前者讓讀者知道不變項與成分是什麼，後者讓讀者知道哪個視覺變數代表哪個成分。官方樣章裡從頭到尾沒有受試者、誤差或實驗。例子都是拿一份資料示範哪種構造讀得出來、哪種要翻好幾張圖才拼得起來。他的判準是邏輯與閱讀順序。樣章也說，版面要先當成閱讀與比較的科學問題來處理，之後才輪到美感。

後來的回顧把這個立場說得更白。地圖史學者 Matthew Edney 指出，Bertin 的「符號學」處理的是記號之間的組合規則（語法）。他要求一張圖只有一個讀法，不談記號的意思如何被詮釋，也不談讀者的社會脈絡。法國土魯斯大學的 Anthony Masure 在大會摘要裡批評，這套系統追求的是「效率」：讀得快、讀得對，代價是精確。它先把資訊簡化，美感被壓在效率與邏輯規則底下。兩個批評指向同一件事：書的強項在層級配對的邏輯檢查；讀者實際上讀得多準、讀得多快，書裡沒有量。

## 後來的實驗改了哪些格子

Bertin 的表問的是「這個變數能不能表達這種資料、這種知覺層級」。Cleveland 與 McGill 在 1984 年問的是另一個問題。他們想知道：讀者要估出精確比例時，哪一種編碼讀得最準？他們沒有拿 Bertin 的表去測，而是替「準確度」另外排了一張榜。這張榜後來常被當成 Bertin 的延伸，其實兩張表管的是不同的事。

兩人的論文〈[Graphical Perception](https://www.statsclass.com/dsci310/Notes/Cleveland_McGill_EPT.pdf)〉先列出十種基本視覺判斷。接著依心理物理學文獻「假設」由準到不準的順序。心理物理學研究人怎麼感知長短、大小、明暗等差異。順序裡最準的是共同刻度上的位置，再來是不對齊刻度上的位置、長度與方向與角度、面積。排最後的是體積、曲率，以及明暗與色彩飽和度。排序是假設，不是實驗結果：兩個實驗只檢驗了其中兩段。受試者約 50 人一組，題目是「小的那個是大的幾 %」。他們讀分組長條與堆疊長條（位置對長度），以及讀圓餅與長條（角度對位置）。結果是位置的誤差明顯小於長度，角度的誤差約是位置的 1.96 倍。兩人自己寫明，嚴格說只能主張結果適用於實驗中用到的少數幾種圖。實驗室結果能不能搬到真實世界？他們的說法是「我們沒有證明，只是看起來合理」。實驗細節與後來的重做，見系列〈[「位置比角度準」怎麼量出來的](/posts/design/2026-12-10-infographic-cleveland-mcgill-heer-bostock)〉。

2010 年，史丹佛的 Jeffrey Heer 與 Michael Bostock 把實驗搬到線上重做，想確認付費的網路受試者能不能重現實驗室結果。長條那幾種判斷的排序大致重現，位置仍然顯著勝過長度；面積比角度差，兩者又都比位置差。但理論預期「角度也該比長度差」這一點，資料沒有支持。也就是說，常被引用的「位置 > 長度 > 角度」裡，長度跟角度之間那一格到 2010 年仍沒有實驗撐腰。他們另外發現，比較兩個矩形面積時，長寬一樣的正方形最難讀；作者推測讀者拿邊長當面積的代理。

2010 年之後的研究把問題從「哪個變數準」推到「讀者要做什麼任務、資料長什麼樣、讀者是誰」：

- **換任務。** [Saket、Endert 與 Demiralp](https://arxiv.org/abs/1709.08546)（2019）比較表格、長條、折線、散佈圖、圓餅五種圖與十種任務，結論是效果隨任務顯著不同。圓餅在讀值、找極值、排序、篩選、找群集等七種任務上跟長條、表格一樣準、一樣快，到了看相關與分布才落後。
- **換要看的是單點還是整體。** [Kim 與 Heer](https://idl.cs.washington.edu/files/2018-TaskDataEffectiveness-EuroVis.pdf)（2018）比較十二種編碼、四種任務：用顏色分類的散佈圖在比單點時表現好，類別一多、要比較各類平均時就變差。用大小表示主要數值，在彙總任務跟用位置差不多好；但第二個變數用大小時，反而干擾讀者從位置讀主要數值。
- **換成要一眼跳出。** [Lee 等](https://hcil.snu.ac.kr/cms/uploads/Revisiting_Channel_Effectiveness_d6e6bb01a8.pdf)（2026）拿掉座標軸與框線，直接比較七種通道在四種任務上的表現。長度估數值時排名前段，要「一眼看出」時只算中等。面積估數值不準，跳出效果卻最好。作者提醒，面積的跳出優勢可能有一部分來自實驗用的圖形本身比較醒目。

把 Bertin 的表和後來的實驗並排，修正過的地方大致如下：

| Bertin 的分類或常被引用的說法 | 後來的實驗 | 修正後的用法 |
|---|---|---|
| 資料層級配對：類別配質性變數、順序配有序變數、數量配位置或大小 | 實驗沒有直接推翻；Mackinlay 把它寫成程式可檢查的「表達力」規則 | 照用。先檢查層級：無序變數畫不出順序，沒有定量能力的變數讀不出比例 |
| 變數之間沒有準確度差別 | Cleveland & McGill 1984：估算比例時，共同刻度上的位置準過長度與角度 | 只在「讀精確比例」補上排名：可行的變數裡選位置 |
| 「位置 > 長度 > 角度 > 面積」這條常被引用的排名 | Heer & Bostock 2010：長度仍輸位置、面積仍輸角度，但角度沒有比長度差 | 「長度 > 角度」沒有實驗支持；Cleveland & McGill 當年也沒量到這一格 |
| 同一種變數適合所有任務 | Saket 2019、Kim & Heer 2018、Lee 2026：換任務結果變；顏色在彙總任務會變差；面積跳出好但讀值差 | 先寫讀者要做的判斷再選變數；只看估值的準確度會選錯 |
| 排名對所有讀者都成立 | Davis 等 2024：不少人穩定地用別種圖較準；McColeman 等 2021：連重畫少量點都排名不成立；Kay 與 Heer 2016：只能給部分排序 | 排名是群體平均；用幾個人試讀，不要當個人定律 |
| 七個變數的清單與「定量只有位置和大小」 | 後續地圖學者補了飽和度、排列等；但「哪些變數能定量」的實驗修正主要仍是位置與大小之間的準確度差 | 清單是起點；用時講清楚是哪個變數、讀者要拿它做什麼 |

[Kim 與 Heer](https://idl.cs.washington.edu/files/2018-TaskDataEffectiveness-EuroVis.pdf) 那組實驗對「類別用顏色」特別有提醒作用：本身沒有順序的類別配色相，符合 Bertin 的規則。可是一旦讀者要比較的變成各類平均，散開的顏色反而讓彙總變難。規則沒有被推翻，它只回答到「這個變數能不能表達這個欄位」，沒有回答「讀者接下來要拿它做什麼推論」。

個人差異的實驗則動搖了「一條排名給所有人」。[Davis 等](https://mucollective.northwestern.edu/files/2022-perception-individual-differences.pdf)（2024）重做 Cleveland 與 McGill 的比較任務，替每個人分別估計。約兩成到四分之一的人穩定地用別種圖比較準，完整符合「長條第一、圓餅第二」標準順序的人不到四成。作者說個人之間的差異可以大過圖種之間的平均差。[McColeman 等](https://arxiv.org/abs/2107.11367)（2021）讓受試者憑記憶重畫剛剛看到的點，發現排名在只重畫兩個點時就不成立，值的數量與大小對表現的影響大一個數量級。[Kay 與 Heer](https://www.mjskay.com/papers/infovis2015-ranking-correlation.pdf)（2016）重新分析相關性判斷資料，主張排名只能給部分排序，散佈圖的特別之處在個體差異小又精準。

除了實驗，還有對整套看法的批評。[Ziemkiewicz 與 Kosara](https://eagereyes.org/blog/2010/beyond-bertin)（2010）在〈Beyond Bertin〉指出，以記號為中心的模型只看單一視覺變數怎麼編碼，忽略了讀者怎麼讀整體結構。實驗裡樹狀圖與節點連線圖的隱喻搭配、甚至看似無關的設計變動，都會改變讀者的解讀。他們主張需要一套處理結構的理論補上。[Masure](https://doi.org/10.5194/ica-abs-1-242-2019)（2019）則從設計與文化分析的角度批評，這套以效率為先的系統把精確與美感壓在後面，今天的資料視覺化常重演同樣的傾向。這兩篇是立場與評論，不是重做實驗；它們提醒的是 Bertin 的表只管單一編碼，不管整張圖的結構、文字與讀者脈絡。

## 這本書為什麼留下來，今天還值不值得讀

《圖形符號學》在製圖學界不是一開始就受歡迎。Edney 整理的回顧說它起初反應冷淡，後來才在學術製圖社群傳開；最持久的主張就是視覺變數。1990 年代有人統計國際製圖年鑑的引用，說它與 Robinson 的《Elements of Cartography》並列被引用最多。2019 年，一份製圖學期刊還為它出了五十週年特刊。Edney 自己的評價比較保留。他認為這本書在國際製圖學的發展上像一件孤立的時代作品。真正影響地圖設計研究轉向地理視覺化的，是他後來在 1977 年出的另一本手冊。

書也不好讀。威斯康辛大學的資料視覺化課程把 Bertin 的書列為參考，沒有列進指定閱讀。課程說他的想法有趣，很多後人重新發明。可是他的寫法非常形式化、從法文翻過來、當年靠手繪又沒什麼顏色可用。Kruchten 的重製紀錄指出，書中最精彩的是〈The Graphic Problem〉那一節。那一節用同一份法國行政區就業資料排出上百種圖，等於用手工示範整個設計空間。他認為這套把視覺變數對到資料變數的寫法，後來經 Wilkinson 的《The Grammar of Graphics》走進繪圖工具。

今天的答案可以分成兩半。拿來當檢查表，值得。先問資料是類別、順序還是數量。再問讀者要挑出一類、把幾類看成同組、排高低，還是估比例。然後對表檢查：有沒有拿無序的變數表達順序，有沒有拿沒有定量能力的變數表達倍數。這部分是邏輯檢查，不靠實驗也成立。拿來當「哪個變數最準」的定律，不值得。Bertin 沒有量過讀者的準確度。後來的實驗只在估算比例這類任務上量出位置比長度與角度準。換了任務、資料或讀者，排名就會鬆動。需要讀完整本的場合很少；把官方樣章的分析步驟和後人整理的變數表讀懂，已經抓到這本書對今天做圖最有用的一層。

## 對「讀者要做什麼判斷」這個問題，這本書補上一層

系列反覆問：讀者要做什麼判斷？Bertin 的答案先問兩件事。第一，這個欄位屬哪一層：類別、順序還是數量。第二，讀者要問哪種問題：挑出一類（選擇性）、看成同組（聯想性）、排高低（有序），或估倍數（定量）。寫下這兩件事，再選沒有顛倒層級的視覺變數，還沒畫圖就擋掉一批注定讀錯的圖。例如用深淺表示沒有高低之分的產業別，或用色相表示要估算倍數的營收。

這本書還教會一件分界：層級配對是邏輯問題，準確度排名是實驗問題。前者在 Bertin 手裡已經完整。Mackinlay 在 1986 年的 APT 論文裡把它寫成「表達力」規則。他又把 Cleveland & McGill 的排序當「有效性」排名。這個做法見系列〈[把選圖準則寫成程式：Mackinlay 1986 APT 的表達力、有效性，與一張沒驗證過的排名](/posts/design/2026-12-10-infographic-mackinlay-apt)〉。後者從 1984 年才開始量，而且只量了部分任務。今天做圖，把兩者分開記。先用 Bertin 的表檢查層級與讀者的問法。再用實驗修正的格子決定要不要用位置、要不要找三個人試讀。最後才輪到顏色、字級與版面。

如果你的圖要讀者做的是讀值、比大小、看趨勢、找異常，系列〈[先寫讀者要做的判斷，再選形式](/posts/design/2026-12-10-infographic-task-before-form)〉已把六種判斷配好形式。選完形式後，再用這篇的 Bertin 表逐個編碼檢查一次。

## 今晚就能做的事

1. 打開你最近做的一張圖，把圖上的編碼逐一列出來：位置、長度或大小、形狀、方向、色相、明度、紋理。在旁邊寫下它代表的欄位屬於類別、順序還是數量，對照上面的表，先換掉顛倒的配法，例如用明度或大小畫沒有順序的類別。
2. 在同一張紙上寫下讀者要做的判斷：挑出某一類在哪、把幾類合起來看整體、排高低，還是估比例。檢查變數的四個性質。要讓讀者挑出一類，別用形狀。要把類別合起來看整體，別用大小或明度，因為大的、深的會跳出來。要估比例，用共同刻度上的位置。
3. 如果讀者要估比例或比較精確差距，把要比較的東西放到同一條刻度上並排在一起，不要交給角度或面積。圖做完，找三個沒看過圖的人只給十秒，問你寫下的那一句判斷問題；答得不準，先換變數，再調顏色與字。

## 自我檢查

下面三個情境，各判斷 Bertin 的表與後來的實驗怎麼說。

**情境一：** 七個部門用七種色相畫成一張散佈圖，主管只想一眼看出「行銷部的人都集中在哪個象限」。

<details>
<summary>參考答案</summary>

色相有選擇性也有聯想性，可表達類別，Bertin 的表會說可以。但要留意主管接下來要做什麼。若只是找「行銷部在哪」，色相挑得出來。若變成比較各部門的平均位置，類別一多，用顏色分類的散佈圖在彙總任務會變差（Kim & Heer 2018）。後者改成每個部門一小張圖或先算好平均再排長條。

</details>

**情境二：** 用深淺（明度）表示五個地區今年的成長率，讀者要回答「A 地區是 B 地區的幾倍」。

<details>
<summary>參考答案</summary>

不合。明度只有順序，沒有定量能力，讀者排得出深淺高低，卻讀不出倍數。改成共同刻度上的位置，或至少用長度（大小）；估算比例時，位置又比長度準（Cleveland & McGill 1984）。

</details>

**情境三：** 六類商品用六種形狀標在長條旁，讀者要一眼看出「哪一類的總量最大」。

<details>
<summary>參考答案</summary>

形狀不具選擇性，讀者很難在整張圖上立刻把某一類全部挑出來。要讓讀者一眼挑出一類，改用色相直接標在長條上，或直接依大小排序分組；形狀適合的是每個圖示要單獨辨認的情境。

</details>

還沒看過系列總覽的話，可以先看[系列總覽](/posts/design/2026-12-10-infographic-design-series-intro)。想知道為什麼類別色也不是越多越好，可以看系列〈[配色的五個決定](/posts/design/2026-12-10-infographic-color-decisions)〉。

## 附表：主要研究的樣本與結果

正文只留讀者做判斷用得上的數字，其餘實驗規格列在這裡。

| 研究 | 樣本與做法 | 結果（與條件） |
|---|---|---|
| Cleveland & McGill 1984（位置對長度） | 55 人參加、51 人納入；50 張紙本圖；問「小的是大的幾 %」 | 長度誤差是位置的 1.4 到 2.5 倍；兩根長條水平相距 0、2.8、5.6 公分時誤差上升 |
| Cleveland & McGill 1984（角度對位置） | 54 人參加、51 人納入；10 組數字各畫圓餅與長條 | 角度與位置的對數誤差平均差 0.97，2 的 0.97 次方約 1.96（95% 區間 0.79 到 1.15） |
| Heer & Bostock 2010（重做） | 線上每張圖 50 人；7 種判斷；新加圓餅角度與泡泡面積 | 位置仍顯著勝長度；面積比角度差；角度與長度的差異未達支持「角度較差」 |
| Heer & Bostock 2010（矩形與版面） | 矩形面積與 treemap；圖高 40 至 320 像素；格線間距 10 至 100 單位 | 長寬比 1:1 誤差最大；圖高 80 像素以上幫助不大；格線間距至少 8 像素 |
| Saket、Endert 與 Demiralp 2019 | 180 人；表格、長條、折線、散佈圖、圓餅 5 種圖 × 10 種任務；資料點 5 到 34 個 | 效果隨任務顯著不同；圓餅在 7 種任務與長條、表格相當；長條整體最快最準 |
| Kim & Heer 2018 | 1,920 人；12 種三變數編碼 × 4 種任務 × 24 種資料分布 | 顏色分類散佈圖比單點好、比各類平均差；大小做主要數值在彙總任務與位置相當；大小做第二變數干擾位置讀取 |
| Davis 等 2024 | 109 人、130,800 次判斷；重做 Cleveland & McGill 的比較任務 | 約 20% 到 25% 的人穩定用別種圖較準；符合標準排序者不到 40%；對多數人長條約準 2 個百分點 |
| Lee 等 2026 | 約 105 人完成；7 種通道 × 4 種任務 | 長度估值準、偵測中等；面積偵測最好但估值差；作者提醒面積的跳出優勢可能部分來自刺激本身 |
| McColeman 等 2021 | 49 人；憑記憶重現 2、4 或 8 個值 | 排名不成立；數值數量等其他因素影響大一個數量級；小值被系統性高估 |
| Kay & Heer 2016 | 二次分析 Harrison 等 1,687 人的相關性判斷 | 只能給部分排序；散佈圖個體差異小、精準度高 |

## 參考資料

- Bertin, J. (2010). [Semiology of Graphics: Diagrams, Networks, Maps（Esri Press 官方樣章）](https://www.esri.com/content/dam/esrisites/en-us/esri-press/book-pages/sample-page/semiology-graphics-diagrams-networks-maps.pdf). Esri Press.（原書 *Sémiologie graphique*, 1967；英譯本 1983, University of Wisconsin Press）
- [Axis Maps. Visual Variables](https://www.axismaps.com/guide/visual-variables). Cartography Guide.
- Roth, R. E. (2015). [Visual Variables](https://geography.wisc.edu/cartography/projects/publications/Roth_2015_EG.pdf). University of Wisconsin–Madison.
- Edney, M. H. (2021). [Some Thoughts on Jacques Bertin's "[Carto]graphic Semiology"](https://www.mappingasprocess.net/blog/2021/8/20/some-thoughts-on-jacques-bertins-cartographic-semiology). Mapping as Process.
- Gleicher, M. (2022). [Bertin's Books (Semiology of Graphics)](https://pages.graphics.cs.wisc.edu/765-22/pages/books/bertin/). CS765 Data Visualization, University of Wisconsin–Madison.
- Kruchten, N. (2020). [Remaking Figures from Bertin's Semiology of Graphics](https://nicolas.kruchten.com/semiology_of_graphics/).
- Masure, A. (2019). [From Semiology of Graphics to Cultural Analytics: flaws in the mathematization of visible](https://doi.org/10.5194/ica-abs-1-242-2019). Abstracts of the ICA, 1, 242.
- Ziemkiewicz, C., & Kosara, R. (2010). [Beyond Bertin: Seeing the Forest despite the Trees](https://eagereyes.org/blog/2010/beyond-bertin). IEEE Computer Graphics and Applications, 30(5), 7–11.
- Cleveland, W. S., & McGill, R. (1984). [Graphical Perception: Theory, Experimentation, and Application to the Development of Graphical Methods](https://www.statsclass.com/dsci310/Notes/Cleveland_McGill_EPT.pdf). Journal of the American Statistical Association, 79(387), 531–554.
- Heer, J., & Bostock, M. (2010). [Crowdsourcing Graphical Perception: Using Mechanical Turk to Assess Visualization Design](https://idl.cs.washington.edu/files/2010-MTurk-CHI.pdf). ACM CHI 2010.
- Saket, B., Endert, A., & Demiralp, Ç. (2019). [Task-Based Effectiveness of Basic Visualizations](https://arxiv.org/abs/1709.08546). IEEE TVCG.
- Kim, Y., & Heer, J. (2018). [Assessing Effects of Task and Data Distribution on the Effectiveness of Visual Encodings](https://idl.cs.washington.edu/files/2018-TaskDataEffectiveness-EuroVis.pdf). Computer Graphics Forum, 37(3).
- Davis, R., Pu, X., Ding, Y., Hall, B. D., Bonilla, K., Feng, M., Kay, M., & Harrison, L. (2024). [The Risks of Ranking: Revisiting Graphical Perception to Model Individual Differences in Visualization Performance](https://mucollective.northwestern.edu/files/2022-perception-individual-differences.pdf). IEEE TVCG, 30(3), 1756–1771.
- Lee, S., Park, S., Chang, M., & Seo, J. (2026). [Revisiting Channel Effectiveness: A Multi-Dimensional Evaluation with Primitive Visual Stimuli](https://hcil.snu.ac.kr/cms/uploads/Revisiting_Channel_Effectiveness_d6e6bb01a8.pdf). IEEE TVCG.
- McColeman, C. M., Yang, L., Brady, T. F., & Franconeri, S. (2021). [Rethinking the Ranks of Visual Channels](https://arxiv.org/abs/2107.11367). IEEE TVCG.
- Kay, M., & Heer, J. (2016). [Beyond Weber's Law: A Second Look at Ranking Visual Encodings](https://www.mjskay.com/papers/infovis2015-ranking-correlation.pdf). IEEE TVCG.

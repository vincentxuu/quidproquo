---
title: "走勢小圖（sparkline）該怎麼用：Tufte《Beautiful Evidence》的字大小圖、會說話的箭頭、證據檢查，與臨床實驗找到的盲點"
date: 2026-12-10
category: design
type: deep-dive
tags: [visualization, infographic, reading-guide, book, tables, health]
lang: zh-TW
series:
  name: "資訊圖表設計"
  order: 28
tldr: "Tufte 把走勢小圖定義成嵌在文字和表格裡、跟字一樣大的資料圖：一條線配上灰色的正常範圍帶和最新數字，一眼看完整段歷史。兩個臨床實驗發現它讓醫師判讀趨勢比較快，卻更容易漏掉剛好超出正常範圍的值。看趨勢用走勢小圖，要判斷有沒有過門檻，旁邊的數字和紅字標示照樣留著。"
description: "導讀 Edward Tufte 2006 年《Beautiful Evidence》作者公開在官網的出版前草稿：走勢小圖一章的定義、例子與長寬比、外框、刻度的做法，箭頭與連線一章對 Barr 藝術史圖與 SARS 傳播圖的分析，報告造假手法一章教讀者查的問題；再對照 Few 與 Engelhardt 的書評，以及 Bauer 2010、Torsvik 2012、Goffin 2015 三個實驗。"
---

> :globe: [English version](/posts/design/2026-12-10-infographic-tufte-beautiful-evidence-en)

[Edward Tufte](https://www.edwardtufte.com/about/) 是統計學家，也是耶魯大學政治學、統計與電腦科學的榮譽教授。他的書都由自己的出版社 Graphics Press 出版。《[Beautiful Evidence](https://www.edwardtufte.com/book/beautiful-evidence/)》是他談資料呈現的第四本，2006 年 7 月出版。前三本主要談怎麼把資料畫好，這一本多問了一件事：看的人怎麼判斷一份圖表、一份報告可不可信。「sparkline」這個詞就是在這本書裡正式定下來的，本站跟著台灣常見的說法，叫它「走勢小圖」。

這本書沒有官方試閱，這篇讀的是 Tufte 2004 到 2005 年自己貼在官網、請讀者挑錯的三章草稿：[走勢小圖](https://web.archive.org/web/20050527080555/http://www.edwardtufte.com:80/bboard/q-and-a-fetch-msg?msg_id=0001OR&topic_id=1)、[連線與箭頭](https://www.edwardtufte.com/notebook/links-causal-arrows-networks/)、[報告裡的造假手法](https://www.edwardtufte.com/notebook/corrupt-techniques-in-evidence-presentations/)。草稿和紙本的字句會有出入。例如講「拿證據出來講也是品德問題」的那句話，草稿寫「Making a presentation」，定稿改成「Making an evidence presentation」，要引用時以紙本為準。沒有公開的幾章，下面只引書評的描述。

讀完你能做三件事。第一，在表格或一段文字裡放走勢小圖，而且放對。第二，知道它在哪種判斷上會害讀者看漏。第三，拿到一份帶箭頭的流程圖或一份結論漂亮的報告時，知道先問哪幾個問題。

## Tufte 的主張：文字、數字、圖都是證據

官網的書介第二段就是全書主張：

> Evidence is evidence, whether words, numbers, images, diagrams, still or moving.

證據不管是一段文字、一串數字還是一張圖，讀的人要做的事都一樣：看懂它、從它推出結論，再判斷它可不可靠。所以這本書一半在教怎麼把證據擺給人看，走勢小圖就是他提出的新做法；另一半在教讀的人怎麼檢查別人擺出來的證據。依資料視覺化顧問 Stephen Few [2006 年書評](https://www.perceptualedge.com/articles/b-eye/beautiful_evidence.pdf)的轉引，定稿導言把話說得很重：拿證據出來講，不只是技術活，也是品德問題。聽的人有權要求講者，為自己秀出來、說出口的東西負責。

## 走勢小圖是什麼：從「血糖 128」開始

走勢小圖這一章的開頭是一個醫療例子，一步步加上去：

1. 病歷上最常見的資料長這樣：**glucose 128**，一個名詞加一個數字。
2. 單一數字放進脈絡才有意義。在它前面畫一條線，是這位病人最近 80 次的血糖讀數。這條線沒有刻度，你看得出它上上下下，卻讀不出任何一點是多少，Tufte 說這條線「被去量化」了。唯一確定的是，線最右邊那一點就是旁邊的 128。
3. 線的最後一點和數字 128 都用紅色，把兩者綁在一起。
4. 在線後面加一條灰色帶子，代表血糖的正常範圍。線冒出灰帶上方就是偏高，掉到下面就是偏低。
5. 同樣格式往下疊：血糖、呼吸、體溫、白血球四列。他說這樣疊下去，可以放進幾百個變數、幾千筆測量，並排比較也很快。

做完這五步，他下定義：走勢小圖是「嵌在文字、數字、圖像脈絡裡的小而高解析度的圖」，資料密集、設計簡單、跟字一樣大。這裡的「高解析度」不是指螢幕像素，是指一小塊地方能塞進多少筆資料：一條字那麼寬的線，就裝得下 80 次讀數。

用文字字元模擬，大概是這個樣子（示意資料，不是真的病歷）：

| 只有數字 | 加上走勢小圖 |
|---|---|
| 血糖 128 | ▂▃▂▄▃▂▃▅▃▆ 血糖 128 |
| 呼吸 16 | ▃▃▃▃▇▃▃▃▃▃ 呼吸 16 |

為什麼要跟字一樣大？Tufte 拿字體比喻。一個 11 點的字母就藏了幾十個看得出的細節，熟練的人看幾個字母就認得出字型；讀者讀一個字，是先抓整體形狀、再看局部細節。他主張資料圖也可以做到這種細緻程度，讀的方式也跟讀字一樣，只是慢一點、仔細一點。有讀者問這東西為什麼叫 sparkline，他回答重點在「wordlike」，像字。

### 書裡的幾個例子

- **基金表格**：他拿《紐約時報》一張 10 檔熱門共同基金的報酬表，在每一列前面加上整年每日淨值的走勢小圖。原表看不出的事一眼就出來：10 檔裡只有 PIMCO 是債券基金，它的線和其他 9 檔股票基金完全不同。其他 9 檔的線幾乎一樣：有幾檔在追同一個指數，而且所有基金每天都被同樣的新聞和經濟事件推著走。
- **匯率**：歐元匯率的走勢小圖旁邊放四個數字，起點和終點用紅色、全年最低和最高用藍色，數字顏色對應線上的點。他也主張整年的走勢可以減少「近因偏誤」，也就是太看重最近幾天的變動。
- **棒球勝負**：只有兩種結果的資料用短直線表示，贏往上、輸往下，一季 161 場排成一行。主場比賽底下多一條橫線，完封的場次改成紅色。六支球隊疊起來，就是一張整季戰績比較表。
- **伽利略的土星**：1613 年伽利略描述土星的形狀時，直接把一個小圖畫進句子裡，當成句子的一部分。Tufte 把它當成「用圖寫作」的典範。

### 他自己寫下的四條做法

章末有一節講實際製作，比前面的例子更值得帶走：

- **長寬比**：同一條資料，拉高或壓扁，形狀就完全不同。他引 William Cleveland 的建議：讓線上升和下降的斜坡平均大約 45 度，變化最容易看出來。不用真的量角度，用眼睛看就好：線像一排尖刺，就把它拉寬；線幾乎是平的，就把它拉高。Tufte 的說法是讓線呈現起伏不平的輪廓，不要像尖刺，也不要像平地。在試算表裡，拉寬欄寬、拉高列高就是在調這個比例。
- **刻度**：走勢小圖通常沒有座標軸，要靠周圍的脈絡補上：灰色正常範圍帶、旁邊的最新數字、起點終點與最高最低值。他也承認，要直接在線上標數字也可以，只是會失去像字的感覺。
- **不要加框**：他示範了一排加了粗框的走勢小圖，畫面上最搶眼的變成框和框之間的空白。他給的檢查問題是：「畫面上最顯眼的視覺效果，傳達的是相關內容嗎？」
- **線條間距**：只有兩種結果的那種短直線，排太密會出現摩爾紋（細線條互相干擾造成的閃爍感）。把線變細、降低和背景的對比就能改善。

## 實驗發現：判讀趨勢比較快，剛好超標的值容易漏看

Tufte 用精選的例子說明走勢小圖的好處，沒有拿讀者測過。最早認真測它的，正好是他開頭用的醫療情境。

**[Bauer、Guerlain、Brown 2010](https://pmc.ncbi.nlm.nih.gov/articles/PMC2995657/)**（《Journal of the American Medical Informatics Association》）。維吉尼亞大學的團隊替小兒加護病房設計了一個以走勢小圖為主的檢驗數據畫面。他們請 12 位醫師分別用它和傳統表格判讀 4 位病人的檢驗結果，一邊看一邊說出想法。用走勢小圖的版本比較快（平均 3.6 分鐘對 4.4 分鐘）。但同一份資料換一種畫面，有超過三分之一的解讀不一樣。走勢小圖比較容易看出整段落在正常範圍內的趨勢；稍微超出正常值的數字，在表格裡比較容易被發現。作者在設計檢討裡寫：目前的尺寸讓輕微異常的值看不出來，可是放大又會失去走勢小圖最大的好處，也就是一個畫面放得下很多資料。

**[Torsvik、Lillebo、Mikkelsen 2012](https://pmc.ncbi.nlm.nih.gov/articles/PMC3638193/)**（同一份期刊）。挪威科技大學請 20 位醫學生，用表格、走勢小圖（每條有灰色的參考範圍帶，但不顯示數字）和兩種多線圖判讀 4 種病人的檢驗數據。走勢小圖版和其中一種多線圖判得最快；病例複雜時，20 人裡有 16 人最喜歡走勢小圖。可是同一份資料在兩種畫面的判讀不一致時，走勢小圖那一邊更常被判成「在參考範圍內」，和其他三種畫面比都是如此。作者的解釋跟 Bauer 一致：走勢小圖分給每個檢驗的高度最小，數值稍微超出時，線就貼在灰帶邊上；表格把超出值印成紅字，一眼就看到。他們的結論是沒有一種畫面在所有情況都最好：簡單、短期的病例，表格就夠了；長期追蹤很多次檢驗時，線圖比較好。

**[Goffin 等 2015](https://petra.isenberg.cc/publications/papers/Goffin_2015_ETE.pdf)**（CHI 延伸摘要）。法國 Inria 團隊測的是走勢小圖放在句子裡會不會干擾閱讀。12 位視覺化領域的博士生讀單句，小圖放在字上方、字右邊、點了才出現或根本不放，讀句子的時間差不到半秒。比較值得注意的是另一個條件：句子說「逐年上升」，小圖卻是往下。沒發現矛盾的人，多數照小圖回答，而不是照句子。這是很小的樣本，只讀單句，但它提醒一件事：文字和小圖講不同的話時，讀者會信小圖。

還有一個限制，Tufte 的論壇讀者在初版草稿貼出時就提過：每條走勢小圖都壓在同一個字高裡，各自用自己的上下限。在 500 上下跳 100 和在 5,000 上下跳 100，畫出來可能一樣陡，疊在一起就會讓人做出不該做的比較。站上〈[什麼時候該用表格，不要畫圖](/posts/design/2026-12-10-infographic-when-to-use-tables)〉也談過這一點。

Tufte 自己後來在官網的[走勢小圖頁面](https://www.edwardtufte.com/notebook/sparkline-theory-and-practice-edward-tufte/)加了另一個提醒：人看隨機資料也會看出連勝和趨勢。他的做法是依整季戰績和主客場比例，隨機產生十條假的勝負序列，和真的那條並排，結果「很難分出哪條是真的」。走勢小圖把一整段歷史壓成一個形狀，也讓人更容易替雜訊編故事。

## 看趨勢還是看門檻：先決定讀者要判斷什麼

兩個臨床實驗都看到，長期趨勢用走勢小圖看比一整排數字快。至於「走勢小圖跟字一樣好讀」「資料越密越好」，是 Tufte 自己的主張，沒有人拿讀者驗證過。實驗還找到他沒提到的代價：讀者要判斷的是「有沒有超過門檻」時，走勢小圖反而讓人更容易看漏。

所以先問讀者要做哪一種判斷，再決定放什麼：

| 讀者要判斷 | 放什麼 |
|---|---|
| 整段的走向、形狀、轉折 | 走勢小圖 |
| 某個值有沒有超過門檻 | 數字，超出時用顏色或符號標出 |
| 兩者都要 | 走勢小圖加正常範圍帶，旁邊放最新數字並標出超標 |
| 不同列之間比大小 | 所有列用同一組上下限，或乾脆改用一般的折線圖 |

Tufte 的血糖例子有線、灰帶，也有最新數字。Torsvik 實驗裡的走勢小圖有灰帶、沒有數字，剛好超標的值就被漏看了。所以第三種做法裡，數字和超標標示是不能省的那一半。

## 線和箭頭要說清楚自己代表什麼

〈Links and Causal Arrows〉的草稿從一張藝術史名圖開始。1936 年，紐約現代藝術博物館館長 Alfred Barr 替展覽「Cubism and Abstract Art」畫了目錄封面。縱軸是 1890 到 1935 年，各個畫派排在上面，用 51 支箭頭連起來，表示誰影響了誰。

Tufte 先稱讚它，再問：「這些箭頭到底是什麼意思？」每支箭頭都在說一件事：影響存在、有方向、發生在某個時間。沒畫的箭頭也在說話：未來主義為什麼只射出一支箭頭？現代建築為什麼一支都沒有？同樣的問題適用在所有用線和箭頭的圖：流程圖、組織圖、專案時程。

他拿地圖當對照。地圖的圖例常常區分幾十種線，國道、鐵路、行政界線、等高線各有各的樣子；他舉的三份地圖圖例，分別有 34、15、17 種線。大多數流程圖卻是所有箭頭都長一樣，就算它們代表的關係完全不同。阿姆斯特丹大學的 Yuri Engelhardt 在《Information Design Journal》寫過[書評](https://www.yuriweb.com/tufte/)。依他的引用，定稿把結論寫成一句：箭頭、連線和其他連接符號，應該說得更清楚、分得更細、更不籠統。

草稿裡的正面例子是 2004 年刊在《Lancet》的 SARS 傳播圖。它從香港的 1 號病人開始，用大約 20 支箭頭追蹤病毒怎麼從廣東經香港傳到越南、新加坡、加拿大。Tufte 從這張圖整理出幾條做法：

- **每支箭頭只代表一件事**：在這張圖裡，就是一次傳染。
- **不確定的連線畫成虛線**：證據不足的傳播路線和確定的分開畫。
- **線和名詞都加註**：箭頭旁邊寫「前往越南」「入住法國醫院」，病人名稱旁邊寫病毒株編號和旅行經過。
- **不要框**：他順手把一張「助理院長」組織圖拿掉所有方框，只留字和位置，省下的空間拿來寫每個職位等於幾個教職員。
- **交代來源**：作者是誰、刊在哪、誰出錢，都是讀者判斷這張圖可不可信的依據。

他也拿一張《Nature》論文裡的演化樹當反面例子，提醒另一件事：圖說上的數字寫得很精確，不代表背後的資料真的那麼準。

站上〈[框、線、箭頭不是裝飾](/posts/design/2026-12-10-infographic-boxes-lines-arrows)〉談過讀者實際怎麼讀箭頭：箭頭常被讀成「運作」或「因果」。Tufte 的要求是同一件事反過來說：既然讀者會這樣讀，畫的人就要讓每一種線只代表一種關係，並在圖例或線旁寫出來。

## 拿到一份報告時先查什麼

這一章的草稿標題是〈Corrupt Techniques in Evidence Presentations〉，講的是報告和簡報裡常見的造假與誤導手法，而且從讀的人這一邊寫。他要讀者保持開放，「but not an empty head」（但腦袋不能是空的）。用了花招的講者，結論也可能是對的；花招的害處之一，是連真話都變得沒人信。

**只講結果，不講是誰做的。**他舉《9/11 委員會報告》的一段：國內機關沒有動員、邊境沒有加強、民眾沒有被警告。整段幾乎都是被動句，沒有一句說清楚是誰沒做。條列式投影片也有同樣的問題。他引《哈佛商業評論》1998 年的 3M 案例：一份五年計畫列了三個目標，提高市占率、提高利潤、每年推出十項新產品。這三條可以對應三種完全不同的因果：市占帶動利潤再帶動研發，或研發同時帶動市占和利潤，或先賺到錢再拿去買市占。條列本身不說是哪一種。他的建議是讀者自己畫出箭頭圖，「做講者一開始就該做的事」。

**只挑對自己有利的資料。**結果好得不像真的，就該起疑。他引用循證醫學先驅 Thomas Chalmers 的整理。53 篇評估門靜脈分流手術（治療食道靜脈出血）的論文裡，只有 6 篇是隨機對照試驗，也就是把病人隨機分到治療組和對照組，避免挑病人。這 6 篇沒有一篇大力推薦這種手術；其餘 47 篇裡，有 34 篇大力推薦。研究設計越鬆，越容易得出作者想要的結論。

**拿專業詞沾光。**「顯著」「信心」這些統計詞有嚴格的技術意義，日常意義卻大得多。統計上顯著，只代表在一堆假設下結果不太像是偶然，不代表效果大到重要。

章末他給讀者三個問題。結論是不是被整理資料的方式做出來的？作者想要的答案有沒有左右分析？我的決定有多依賴這份報告？換成一份營運報告，可以具體查這幾件事：

1. **資料範圍是誰定的。**比較期間從哪天開始、排除了哪些門市或通路、有沒有「異常值已剔除」這種一筆帶過的說明。換一個起點，結論還成立嗎？
2. **算法是不是看了結果才改。**指標定義、分母、分群方式跟上一期一樣嗎？如果改了，用舊算法結果會怎樣？
3. **句子裡有沒有主詞。**「成長放緩」「轉換率未達預期」是誰的哪個決定造成的？找不到主詞，就自己把因果畫出來。

## Tufte 的證據，是他自己挑的例子

回頭看 Tufte 自己的寫法，主張也是靠他精選的例子撐起來。伽利略的句子、劍橋划船比賽的排名圖、瑞士地形圖、杜勒的版畫，都美得驚人，但都是作者挑的。他算資料密度，說走勢小圖的資料密度是一般統計圖表和表格的 5 到 500 倍；他沒有讓讀者用走勢小圖和表格做同一個判斷，比比看誰比較準。兩位書評者正好用他教的方法檢查他。

Few 說走勢小圖是他最喜歡的一章，稱它「brilliant, practical, and necessary」。他自己在儀表板設計裡也已經推了兩年。但他也指出，PowerPoint 那章宣稱分析了 2,000 張投影片和 28 本範本書，卻沒交代樣本怎麼來、是哪幾本書。這正是 Tufte 在同一本書裡要求別人做到的事。他也不同意 Tufte 把文字和圖完全一視同仁：文字要一個字一個字讀，圖可以一眼看完，兩者的長處本來就不同。

Engelhardt 的書評更直接。他說 Tufte 自己也用了他所批評的「明顯的修辭花招」，例如拿史達林閱兵的照片比喻 PowerPoint。他也認為對做資訊設計的人來說，前五章比後四章有用，整本書「running out of focus」。他給了一個正面的觀察：前幾章先把草稿貼上網、收讀者意見，這讓那幾章比較成熟。

## 這本書今天值不值得讀

走勢小圖現在到處都是。[Google 試算表的 SPARKLINE 函數](https://support.google.com/docs/answer/3093289)能在一格裡畫出折線、直條或勝負圖。直條和勝負圖還能替第一個、最後一個、最高、最低的值各設顏色，跟 Tufte 匯率例子的做法很像。Tufte 的走勢小圖頁面也收了 Apple Watch 和 Twitter 後台的例子。它流傳開來，靠的是一個好記的名字、一組漂亮的例子，以及做起來真的很省空間。

值得讀的是走勢小圖那一章，長寬比、刻度、外框、線條間距這些做法都很具體，草稿在網路上就看得到。箭頭那一章對畫流程圖和架構圖的人一樣有用。PowerPoint 那一章大部分是他 2003 年的小冊，見〈[PowerPoint 讓人變笨嗎](/posts/design/2026-12-10-infographic-tufte-powerpoint-columbia)〉。照片標註、雕塑等幾章沒有公開，兩位書評者都認為雕塑兩章離主題很遠。

## 今晚可以做的事

找一張你手上每列有 12 期以上數字的表格，例如各產品的月營收、各頁面的週流量，在 Google 試算表做三件事：

1. **加走勢小圖。**在每列最前面插一欄，輸入 `=SPARKLINE(B2:M2)`，往下複製。線看起來像一排尖刺，就把那一欄拉寬；幾乎是平的，就把列高拉高。看一眼有沒有哪一列的形狀跟其他列明顯不同，那就是 Tufte 基金表裡的 PIMCO。
2. **決定要不要共用刻度。**如果各列的單位相同，你也希望讀者比較大小，就讓每一列用同一組上下限。公式改成 `=SPARKLINE(B2:M2,{"ymin",0;"ymax",500})`，500 換成整張表的最大值。如果只想看各自的走向，就保留預設，並在表頭寫一句「各列刻度不同，只比形狀」。
3. **最新數字留著，超標的標紅。**走勢小圖後面保留最新一期的數字。如果有門檻（目標、警戒值），用條件格式把超過門檻的數字標紅。最後讀一遍表格旁邊的文字說明：文字說「上升」的地方，線是不是真的往上走？

## 參考資料

- Tufte, E. R. (2006). [Beautiful Evidence](https://www.edwardtufte.com/book/beautiful-evidence/). Graphics Press.（官網書頁）
- Tufte, E. R. (2004). [Sparklines—revised chapter for Beautiful Evidence](https://web.archive.org/web/20050527080555/http://www.edwardtufte.com:80/bboard/q-and-a-fetch-msg?msg_id=0001OR&topic_id=1)（出版前草稿，Internet Archive 存檔；初版草稿與讀者討論見[這裡](https://web.archive.org/web/20050305160041/http://www.edwardtufte.com/bboard/q-and-a-fetch-msg?msg_id=0001Eb&topic_id=1)）
- Tufte, E. R. [Sparkline theory and practice](https://www.edwardtufte.com/notebook/sparkline-theory-and-practice-edward-tufte/). Edward Tufte 官網。
- Tufte, E. R. (2004). [Links and causal arrows](https://www.edwardtufte.com/notebook/links-causal-arrows-networks/)（出版前草稿）. Edward Tufte 官網。
- Tufte, E. R. (2005). [Corrupt techniques in evidence presentations](https://www.edwardtufte.com/notebook/corrupt-techniques-in-evidence-presentations/)（出版前草稿）. Edward Tufte 官網。
- Tufte, E. R. (2005). [PowerPoint does rocket science—and better techniques for technical reports](https://www.edwardtufte.com/notebook/powerpoint-does-rocket-science-and-better-techniques-for-technical-reports/). Edward Tufte 官網。
- Few, S. (2006). [Beautiful Evidence: A journey through the mind of Edward Tufte](https://www.perceptualedge.com/articles/b-eye/beautiful_evidence.pdf). Perceptual Edge.
- Engelhardt, Y. (2007). [A review of Edward Tufte's 'Beautiful Evidence'](https://www.yuriweb.com/tufte/). *Information Design Journal*, 15(2), 190–193.
- Bauer, D. T., Guerlain, S., & Brown, P. J. (2010). [The design and evaluation of a graphical display for laboratory data](https://pmc.ncbi.nlm.nih.gov/articles/PMC2995657/). *Journal of the American Medical Informatics Association*, 17(4), 416–424.
- Torsvik, T., Lillebo, B., & Mikkelsen, G. (2013). [Presentation of clinical laboratory results: an experimental comparison of four visualization techniques](https://pmc.ncbi.nlm.nih.gov/articles/PMC3638193/). *Journal of the American Medical Informatics Association*, 20(2), 325–331.（2012 年線上刊出）
- Goffin, P., Bezerianos, A., Willett, W., & Isenberg, P. (2015). [Exploring the effect of word-scale visualizations on reading behavior](https://petra.isenberg.cc/publications/papers/Goffin_2015_ETE.pdf). *CHI '15 Extended Abstracts*.
- Google. [SPARKLINE](https://support.google.com/docs/answer/3093289). Google 文件編輯器說明中心。

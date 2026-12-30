---
title: "好圖要先真實：Cairo《The Truthful Art》的五個特質，與第 4 章的假說、變數、研究類型和不確定性"
date: 2026-12-10
category: design
type: deep-dive
tags: [visualization, infographic, reading-guide, book, statistics, journalism]
lang: zh-TW
series:
  name: "資訊圖表設計"
  order: 18
tldr: "Cairo 認為好圖依序要真實、有功能、美、有洞見、讓人更明白，排第一的真實大多在畫圖前就決定：資料量的是不是你以為的東西、研究類型准不准你說因果、差距有沒有落在誤差範圍內。替一張圖打分時，先修真實這一項，再談好不好看。"
description: "導讀 Alberto Cairo 2016 年的《The Truthful Art》（繁中版《視覺設計大師的數據溝通聖經》）出版社公開的序言與第 4 章：好圖五個特質的順序、Miami-Dade 學校資料的散佈圖、好猜想的三個條件、變數尺度、橫斷與縱貫研究和對照實驗各能下什麼結論、抽樣誤差，以及書評與重做研究補了什麼。"
---

> :globe: [English version](/posts/design/2026-12-10-infographic-cairo-truthful-art-en)

[Alberto Cairo](http://www.thefunctionalart.com/) 是邁阿密大學傳播學院的視覺新聞講座教授，之前在西班牙和巴西的報社、雜誌當了多年資訊圖表主管。2012 年他出了《[The Functional Art](/posts/design/2026-12-10-infographic-cairo-functional-art)》，談圖表怎麼設計。2016 年接著出《[The Truthful Art: Data, Charts, and Maps for Communication](https://www.peachpit.com/store/truthful-art-data-charts-and-maps-for-communication-9780133440546)》。這本約 400 頁，談做圖的人得先懂的研究方法與統計。他在致謝裡提到，當年啟發他的書是 Philip Meyer 的《Precision Journalism》。他想把這本寫成「新世紀的《Precision Journalism》」。繁體中文版是旗標 2022 年出版的《[視覺設計大師的數據溝通聖經](https://www.books.com.tw/products/0010925958)》（涂瑋瑛、李偉誠譯）。

這篇讀的是出版社公開的[官方樣章](https://ptgmedia.pearsoncmg.com/images/9780321934079/samplepages/9780321934079.pdf)，內容有完整目錄、序言〈It All Begins with a Spark〉和第 4 章〈Of Conjectures and Uncertainty〉全文。Peachpit 也把[第 4 章開頭刊在網站上](https://www.peachpit.com/articles/article.aspx?p=2485154)。講「好圖五個特質」的第 2 章沒有公開，所以五個特質的說法，這篇改用 Cairo 自己在訪談和部落格公開講過的話。第 4 章談的就是書名裡的「真實」。五個特質裡 Cairo 把真實排第一，這一章教做圖之前怎麼判斷資料能不能信。序言則示範了他做一張圖的起點。

讀完你能做兩件事：用五個特質替一張圖打分，找出最弱的一項；再用第 4 章整理出的六個問題，在動手畫之前檢查這張圖的「真實」站不站得住。

## Cairo 想證明什麼：真實排第一，而且多半在畫圖前決定

書出版時，Cairo 在 [Visualoop 的訪談](https://infogram.com/blog/interview-alberto-cairo-and-the-truthful-art/)裡把主張講得很直接。好的視覺化通常是真實的、有功能的、美的、有洞見的，「因此」讓人更明白。其中追求真實「凌駕一切，排在任何事之前」（"striving to be truthful is paramount. It comes before anything else."）。他也說，《The Functional Art》先出其實順序反了，應該先有這本。

第 4 章一開頭就說，要做到真實，得先學會研究的語言：

> To become a visualization designer, it is advisable to get acquainted with the language of research.

他在同一頁的註腳裡補了一句給記者和設計師：如果你完全不會評估、處理資料和證據，你要寫（設計）什麼？

從目錄看，全書四部的分量也說明了重心在哪。第一部「基礎」兩章，介紹視覺化與五個特質。第二部「真實」兩章，講認知偏誤和研究方法。第三部「功能」七章，只有第 5 章專講圖表設計原則；其餘六章依序是平均數與全距、分布、時間序列、相關、地圖和不確定性，一邊教統計一邊教怎麼畫。第四部「實作」一章，介紹各領域的作品。統計學者 Kaiser Fung 在[書評](https://web.archive.org/web/20230320221902/https://junkcharts.typepad.com/junk_charts/2016/04/book-review-the-truthful-art-by-alberto-cairo-and-the-enduring-problem-of-statistical-illiteracy.html)裡說，這是「一本書的價錢買兩本」：一本講分析思考，中間穿插一本講圖像設計的小書。

## 五個特質：作者自己怎麼解釋

2017 年 Cairo 上美國統計學會參與製作的 podcast《[Stats + Stories](https://statsandstories.net/media1/2018/8/2/visualization-and-reporting-goals-truth-function-beauty-insight-enlightenment-and-morality-stats-stories-episode-42)》。主持人問五個特質哪個最重要，他回答「排這個順序是有原因的」，再逐項解釋。下表照他當天的說法整理，第三欄是把這句話改寫成打分時要問的問題：

| 特質 | Cairo 在訪談裡的說法 | 打分時問 |
|---|---|---|
| 真實（truthful） | 建立在好資料上：要讀資料的說明與產生方法，確認量的是你以為的東西，沒有錯誤 | 資料來源和量法我說得出來嗎？圖上的結論資料撐得住嗎？ |
| 有功能（functional） | 清楚，把資訊正確傳達出去 | 讀者要做的判斷（比大小、看趨勢）在這張圖上做得到、做得對嗎？ |
| 美（beautiful） | 優雅、設計得好：字體、顏色、構圖，科學家和統計學者常常忽略這一項 | 版面、字、顏色會讓目標讀者願意停下來看嗎？ |
| 有洞見（insightful） | 要有意義，讓你看到原本看不到、而且值得知道的東西 | 拿掉這張圖，讀者會少知道什麼？ |
| 讓人更明白（enlightening） | 前面都做到的結果：讀者因此更有見識 | 讀者看完，對這件事的看法會更接近事實嗎？ |

「有洞見」和「讓人更明白」聽起來很像，差別在於：前者看圖揭露了什麼，後者看讀者最後帶走的理解對不對。拿第 4 章的虛構資料舉例：一張散佈圖畫出「越常上 Twitter 的作家寫得越少」，這個模式原本看不出來，有洞見可以給 2 分。但如果標題寫成「上 Twitter 讓人寫不出字」，讀者帶走的是資料撐不住的因果，讓人更明白只能給 0 分。所以「讓人更明白」是前四項都做到之後的結果，打分時它通常跟著真實那一項一起掉分。另外，他在同一集節目裡說想再加第六項「道德」：這兩年看到太多誤導的圖，有些是故意的。

這五項是 Cairo 從編輯部經驗歸納的框架，順序是他的優先順序，沒有實驗量過。他原本想把五項各寫成一部，寫到一半發現一本裝不下，所以這本只深入真實與功能（見他 2014 年的[部落格](http://thefunctionalart.blogspot.com/2014/09/a-truthful-art.html)）。

### 哪一項最常被犧牲

照 Cairo 公開講過的話，不同的人丟掉的項目不一樣。記者和設計師丟的是真實。他在 Visualoop 訪談說，寫完第一本書後才意識到同行多麼缺乏思考方法，媒體上每天都看得到這類錯誤，他自己也犯過。第 4 章也說，他二十年來看到許多設計師和記者「沒來由地害怕科學和數學」。科學家和統計學者丟的是美，這是他在 Stats + Stories 裡直接點名的。

## 序言：一張散佈圖長出一串問題

序言講的是 Cairo 自己的一個週末計畫。2014 年秋假，他為了學 R 和 Tableau，從邁阿密-戴德郡公立學校的網站下載了全郡學校的成績表。表格一校一列，共 461 列，欄位是各校閱讀和數學達標學生的百分比。

他先做排名和長條圖，沒看出什麼。接著畫散佈圖，一個點是一所學校，橫軸閱讀、縱軸數學，兩者明顯一起升降。再把同一張圖按九個學區拆成九張並排的小圖，差異就跑出來了：第 3、7、8 學區多數學校不錯，第 1、2 學區明顯落後。他再疊上人口普查的家戶所得地圖，表現最差的兩個學區正好涵蓋幾個低收入社區。

圖畫到這裡，Cairo 沒有下結論，而是列出一串問題：

- 教育差會讓人日後薪水低嗎？還是低所得家庭的孩子一入學就處在劣勢，拉低了學校分數？
- 有沒有其他變數同時影響學校表現和所得？
- 那幾所遠離群體的離群學校是怎麼回事？
- 這幾年的分數變化，是教育品質真的變了，還是量法改了？

他在便利貼程式裡寫給自己：「找教育專家，問他們。聯絡經營學區網站的人。」

這個序言示範的是全書的工作順序：圖是採訪的起點，畫出一個模式之後，要先追問它從哪來，才能決定圖上要寫什麼。

## 第 4 章：真實從一個好猜想開始

第 4 章把「追問」整理成科學研究的流程。Cairo 說，科學是一種看世界的立場，任何人都能採取。理想化的流程有五步：

1. 對一個現象好奇，提出猜想。
2. 把猜想寫成可以檢驗的假說。
3. 量測，得到資料。
4. 根據證據下結論：假說可能被推翻，也可能暫時站得住。
5. 經過反覆檢驗與同行審查，一組相關的假說才成為理論。

Cairo 說這是一個迴圈，好答案會帶出更多好問題。

### 好猜想的三個條件

1. **合理**：在既有知識下說得通。他的反例是「運動畫刊封面詛咒」：運動員上了《Sports Illustrated》封面後表現常會下滑。更簡單的解釋是，會上封面的人正處在生涯高峰，之後往自己的平均水準回落的機率比繼續往上高，再加上年齡增長。這叫「趨中迴歸」：一次極端的數值之後，下一次通常比較接近平均。
2. **可以檢驗，也可以被推翻**：他引羅素的茶壺比喻，一個沒有任何證據能推翻的說法，不能算好猜想。
3. **難以改動**：猜想裡每個環節都扣著現象本身，拿掉任何一個，整個說法就站不住。他舉傳染病為例。說病來自神父身上的負能量，換成精靈或亡魂也一樣說得通，所以是壞猜想。說病原經由飛沫在擁擠的地方傳播，每個環節都扣在一起，就算最後被證明是錯的，仍是好猜想。

第 2 條和第 3 條看起來矛盾，其實是同一件事的兩面。一個可以隨意換零件的猜想，遇到反證就換個說法繼續成立，等於永遠推不翻。難以改動的猜想沒有這條退路：證據打掉其中一環，整個說法就倒，所以它才真的能被檢驗。「難以改動」指的是不能為了配合結果臨時改說法，不是不准被推翻。

### 變數：先問量的是不是你以為的東西

把「用 Twitter 太久會讓作家寫得比較少」寫成假說，就得定義兩個變數：解釋變數（每天用 Twitter 的時間）和結果變數（每天寫的字數）。Cairo 要讀者對任何來源都問一句：研究定義的變數和量法，反映得了作者想分析的現實嗎？

他接著介紹變數的四種尺度，說明這會決定後面選什麼圖：

| 尺度 | 例子 | 能說什麼 |
|---|---|---|
| 名目 | 性別、城市、支持的政黨 | 只能分類，編號 0、1 不代表大小 |
| 順序 | 國家的 GDP 排名、「非常快樂」到「非常不快樂」 | 知道先後，不知道差多少 |
| 等距 | 華氏溫度、IQ | 能加減，不能說「兩倍」：IQ 140 不是 IQ 70 的兩倍聰明 |
| 比率 | 體重、身高、速度 | 有真正的零點，可以說「兩倍快」 |

「真正的零點」指的是零代表「完全沒有」。體重 0 公斤就是沒有重量，所以 6 呎可以說是 3 呎的兩倍高。華氏 0 度只是刻度上人為選的一個位置，不代表沒有溫度，比它更冷的天氣很常見，所以華氏 10 度不是 5 度的「兩倍熱」。

### 研究類型決定結論能下多強

這一節是第 4 章對做圖的人最直接有用的部分。Cairo 用一份虛構的資料（他在圖說裡提醒「這全是假資料」），示範同一個問題用不同研究設計做，能下的結論不一樣。下表整理自他的註腳：

| 研究類型 | 怎麼做 | 最多能說 | 不能說 |
|---|---|---|---|
| 橫斷研究 | 只在一個時間點收資料，例如今天問 30 位作家朋友 | 「少用 Twitter 的那類人，也是寫比較多的那類人」 | 時間上的變化、因果 |
| 縱貫研究 | 長時間追蹤同一群人 | 「開始少用 Twitter 的那類人，也是開始寫比較多的那類人」 | 因果 |
| 對照實驗 | 分成實驗組與對照組，只讓一組接受要測的條件 | 「不論你是哪種人，少用 Twitter 就會寫比較多」 | 這群人裡有多少本來就偏好寫作或上網 |

他說：「科學很難！」做圖的人可以把這張表直接當成寫標題的界線：資料來自橫斷研究，標題就只能寫「相關」，不能寫「導致」。

同一節還有三個提醒：

- **樣本怎麼來的**：作家朋友不能代表所有作家。對非隨機抽樣的研究要保持懷疑；媒體的線上投票連自家讀者的意見都代表不了，只聽到對這題特別有感的人。
- **混淆變數與潛在變數**：如果他的朋友剛好都很宅、本來就常上網，「宅度」就會扭曲結果。知道有這個因素、把它放進分析，叫混淆變數；根本不知道它存在，叫潛在變數，更危險。照 Cairo 的定義，關鍵在有沒有放進分析。你知道某個因素可能有影響、手上卻沒有資料，它一樣沒被控制住，結果跟潛在變數一樣會被扭曲。差別是你至少能在圖說裡寫明這個限制。讀研究時要問：作者有沒有認真找出潛在變數？
- **不要只讀摘要**：做以實驗為根據的圖時，要查期刊有沒有同行審查、讀方法一節，看不懂就去問同領域的研究者。

他舉的例子是 2013 年 10 月 Kidd 與 Castano 在《Science》發表的[研究](https://www.science.org/doi/10.1126/science.1239918)。其中一個實驗讓受試者讀一篇短文，有的拿到文學小說，有的拿到非小說；讀文學小說的人，事後辨識臉部情緒的表現比較好。媒體馬上下標「讀小說讓人更有同理心」。Cairo 說研究看起來扎實，但留下關鍵問題：兩組讀的是什麼？如果拿《梅岡城故事》對比皮凱提的《二十一世紀資本論》，結果幾乎可以預期。換成一本動人的報導文學呢？「文學性」量得出來嗎？

原論文其實答了這個問題的一半：五個實驗裡只有第一個拿非小說當對照，另外四個比的是大眾小說。Cairo 擔心的「文學性非小說」那一組，論文確實沒有測。

### 資料一定有雜訊，不確定性可以畫出來

第 4 章最後一節的開場白是：「關於資料有一個小祕密：它永遠有雜訊、永遠不確定。」

Cairo 用自己量體重說明。他在運動減重，有一天量到 192 磅，隔天卻是 194 磅。他固定每天早上 6:45 量了一個多月，下降趨勢要連看五、六天以上才看得出來，只看兩三天會把雜訊當成訊號。

抽樣也一樣。隨機抽 1,000 人調查政治立場，得到 51.8% 保守派；換一批人再抽，數字就會差一點。所以研究者不會只報一個數字，會說在一定的信心水準下，誤差約正負 3 個百分點。信心水準的白話是：用同樣的方法重抽很多次，大約有幾成的範圍會蓋到真正的值，Cairo 說通常取 95%。他用 Adrian Raftery 的世界人口預測圖示範怎麼畫：預測線外面包著兩層色帶，深的是 80%、淺的是 95% 的範圍，離現在越遠帶子越寬。

## Cairo 的寫法：用自己的生活當例子

這兩章讀起來不像教科書。例子幾乎都來自作者自己：搬家後查學區、上 Twitter 太久寫不出字、量體重量到罵髒話、用跳森巴舞「治好」孩子感冒來解釋趨中迴歸。統計名詞第一次出現時，他常常先講例子再給名字。資料視覺化顧問 Steve Wexler 在[書評](https://www.datarevelations.com/truthful-art/)裡形容讀這本書像「一門很棒的大學入門課，由一位很棒的教授來教」，也說它每個主題都不深入，要靠每章末的「延伸閱讀」。

## 書評與後來的研究補了什麼

**Kidd 與 Castano 的研究後來不穩。** Cairo 2016 年說那份研究「看起來扎實」。之後幾個團隊照樣重做，結果不一。原作者 2018 年發表了[三次預先登記（實驗前先公開分析計畫）的重做](https://emanuelecastano.org/wp-content/uploads/2018/08/2018KiddCastano_SPPS.pdf)，一次成功，兩次結果無法判斷。他們也整理了其他團隊的重做：有的沒做出效果，有的做出跟原研究差不多的小效果。原作者的結論是，這個效果偏小，要大樣本和嚴格控制才測得穩。這正好延伸 Cairo 的建議：除了讀方法、問專家，還要問「有沒有人重做過」。視覺化研究為什麼很少被重做，見〈[「研究顯示」能信幾分](/posts/design/2026-12-10-infographic-kosara-haroz-replication)〉。

**統計怎麼教，Kaiser Fung 有不同意見。** 他稱讚第 3、4 章，但認為全書教統計仍是「教公式」的老路，例如把假設檢定寫成一步步的操作手冊。他覺得記者真正需要的是分辨期刊論文可不可信的能力。他也舉第 11 章的例子：西班牙《El País》把落在誤差範圍內的民調差距下成「加泰隆尼亞民意轉向反獨立」。他說自己以前把這種事當成統計文盲，現在認為是倫理問題，因為記者知道誤差範圍，只是選擇忽略，平手的結果不好寫成新聞。Cairo 隔年在 Stats + Stories 想加的第六項「道德」，方向跟這段評論一致。

**「美」的那一項，後來的實驗量得比較細。** Cairo 把美定義成讓目標讀者願意看。系列裡的實驗顯示，讀者在[半秒內就對一張資訊圖好不好看形成判斷](/posts/design/2026-12-10-infographic-click-remember-understand)，而[好記的圖不一定好懂](/posts/design/2026-12-10-infographic-borkin-memorability)。所以「美」要跟「有功能」分開打分，不能拿喜好代替理解。

**誤差範圍畫出來，讀者也常讀錯。** Cairo 教的是把不確定性畫成色帶或誤差線；但讀者對誤差線的誤讀很普遍，見〈[誤差線為什麼常被讀錯](/posts/design/2026-12-10-infographic-error-bars-misread)〉與〈[把機率畫成可以數的東西](/posts/design/2026-12-10-infographic-countable-probability)〉。畫出來是第一步，讀者讀不讀得懂要另外驗收。

## 這本書今天還值不值得讀

值得，前提是你缺的是研究方法和統計直覺，不是軟體操作。[Claus Wilke](/posts/design/2026-12-10-infographic-wilke-fundamentals) 在《Fundamentals of Data Visualization》的[推薦書目](https://clauswilke.com/dataviz/bibliography.html)裡稱它是「全方位的優秀入門，特別適合記者」。他說書中涵蓋分布、趨勢、不確定性與地圖，也順帶介紹母體、樣本、信心水準這些統計基礎。

要知道的限制有三個。第一，統計各章是入門程度，Fung 和 Wexler 都說它不深，要繼續讀章末書單。第二，書在 2016 年出版，書中的作品和提到的軟體停在當時。第三，它不教工具操作，作者把軟體教學放在部落格。想直接查「這種資料用哪種圖」，要看第 5 章以後的各章，這篇沒有涵蓋。

## 做圖流程往前加一步：先確認資料撐得住標題

這個系列談的是怎麼做出讀者看得懂、而且有證據撐腰的圖，流程從「定目標」開始。Cairo 提醒的是更前面的一步：目標再清楚、圖再好懂，資料撐不住標題，整張圖就是錯的。

可以拿 Wilke 的三級分法對照：圖「錯」（數學上錯、讀不出正確數字）大致對應真實沒做到，「壞」（會讓人讀錯）對應有功能沒做到，「醜」對應美沒做到。Cairo 多了兩項 Wilke 不評的問題：這張圖有沒有揭露值得知道的事，讀者有沒有因此更明白。Wilke 的分法見〈[醜、壞、錯三種圖怎麼分](/posts/design/2026-12-10-infographic-wilke-fundamentals)〉。

## 打分卡與畫圖前的六個問題

**五特質打分卡。** 每項給 0（沒做到）、1（部分）、2（做到），用上面表格第三欄的問題來判。分數最低的那一項就是要先修的；兩項同分時，依 Cairo 的順序先修排前面的。真實那一項是 0 時，先別調顏色和字體，美化一張撐不住的圖只會讓它更有說服力。

**真實這一項，畫之前問六題**（整理自第 4 章與序言）：

1. **跟什麼比？** 這是 Cairo 在前一章教的經驗法則，第 4 章開頭重提：跟誰、哪裡、什麼時候比？
2. **量的是不是你以為的東西？** 讀資料的定義與量法，例如「達標率」的標準這幾年有沒有改過。
3. **這種研究能支持多強的結論？** 橫斷研究只能寫「相關」，標題不能寫「導致」。
4. **樣本怎麼來的？** 自願填答的線上投票，不能寫成「民眾認為」。
5. **有沒有沒放進來的變數？** 像學區成績背後的家戶所得。
6. **差距在誤差範圍內嗎？** 在範圍內就寫「差不多」，並把範圍畫出來。估算方法見下一段。

**誤差範圍怎麼估。** 以轉換率從 3% 變成 3.2% 為例，關鍵是每組有多少人。兩個比例相減的差，95% 誤差範圍約是 1.96 × √(p₁(1−p₁)/n₁ + p₂(1−p₂)/n₂)。兩組各 1 萬名訪客時，算出來約正負 0.5 個百分點，0.2 個百分點的差距落在範圍內，只能說「差不多」；要讓 0.2 個百分點的差距跑出範圍，每組大約要 6 萬名訪客。不想手算，用任何一個 A/B 測試的顯著性計算器輸入兩組人數與轉換數即可。誤差線和信賴區間各代表什麼，見〈[誤差線為什麼常被讀錯](/posts/design/2026-12-10-infographic-error-bars-misread)〉。

**今晚就能做的事：** 打開你最近做的一張圖，把標題念一遍，對著上面六題逐一回答。答不出或答「不准」的那一題，就改標題的用字（「導致」改成「相關」、「領先」改成「在誤差範圍內」）或補一條色帶，然後再用打分卡給五個特質各打一次分。

## 參考資料

- [The Truthful Art 官方樣章 PDF（目錄、序言、第 4 章、索引）](https://ptgmedia.pearsoncmg.com/images/9780321934079/samplepages/9780321934079.pdf)，Pearson／New Riders
- [Of Conjectures and Uncertainty（第 4 章開頭）](https://www.peachpit.com/articles/article.aspx?p=2485154)，Peachpit，2016
- [The Truthful Art 書籍頁](https://www.peachpit.com/store/truthful-art-data-charts-and-maps-for-communication-9780133440546)，Peachpit
- [視覺設計大師的數據溝通聖經（繁中版）](https://www.books.com.tw/products/0010925958)，旗標，2022
- [Visualization And Reporting Goals: Truth, Function, Beauty, Insight, Enlightenment And Morality](https://statsandstories.net/media1/2018/8/2/visualization-and-reporting-goals-truth-function-beauty-insight-enlightenment-and-morality-stats-stories-episode-42)，Stats + Stories 第 42 集逐字稿，2017
- [Interview: Alberto Cairo and The Truthful Art](https://infogram.com/blog/interview-alberto-cairo-and-the-truthful-art/)，Visualoop 訪談（Infogram 轉載），2016
- [A truthful art](http://thefunctionalart.blogspot.com/2014/09/a-truthful-art.html)，Alberto Cairo 部落格，2014
- [Book review: The Truthful Art by Alberto Cairo, and the Enduring Problem of Statistical Illiteracy](https://web.archive.org/web/20230320221902/https://junkcharts.typepad.com/junk_charts/2016/04/book-review-the-truthful-art-by-alberto-cairo-and-the-enduring-problem-of-statistical-illiteracy.html)，Kaiser Fung，Junk Charts，2016（Wayback 封存）
- [Some thoughts on Alberto Cairo's "The Truthful Art"](https://www.datarevelations.com/truthful-art/)，Steve Wexler，Data Revelations，2016
- [Fundamentals of Data Visualization：推薦書目](https://clauswilke.com/dataviz/bibliography.html)，Claus O. Wilke
- [Reading Literary Fiction Improves Theory of Mind](https://www.science.org/doi/10.1126/science.1239918)，Kidd & Castano，Science，2013
- [Reading Literary Fiction and Theory of Mind: Three Preregistered Replications and Extensions of Kidd and Castano (2013)](https://emanuelecastano.org/wp-content/uploads/2018/08/2018KiddCastano_SPPS.pdf)，Kidd & Castano，Social Psychological and Personality Science，2018

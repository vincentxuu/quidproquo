---
title: "統計書教人防騙，作者為什麼替菸草業寫續集：Huff《How to Lie with Statistics》、象形圖的兩倍與八倍，和沒出版的《How to Lie with Smoking Statistics》"
date: 2026-12-10
category: design
type: deep-dive
tags: [visualization, infographic, reading-guide, statistics, misinformation, ethics, books]
lang: zh-TW
series:
  name: "資訊圖表設計"
  order: 33
tldr: "Huff 1954 年的《How to Lie with Statistics》用短篇章和漫畫教讀者反問統計數字；象形圖那課的算法是：資料寫兩倍，二維圖示長寬一起放大就變成四倍，立體圖示三個方向都放大則是八倍。他 1960 年代收菸草業的錢寫《How to Lie with Smoking Statistics》、到參議院作證，續集最後沒出版；檔案能證明他收了錢、也接受選題安排，他自稱是把書裡的警訊拿來檢查吸菸研究，他的動機沒有定論。"
description: "從出版社公開的繁中版目錄與前言、1950 年代書評、Huff 的公開文章與國會聲明，以及 Reinhart、Gelman、Steele 的檔案調查與 2026 年實驗，整理《How to Lie with Statistics》的核心主張、象形圖面積與體積的倍數陷阱、截斷軸，和他替菸草業寫未出版續集的經過與仍無定論的動機。"
---

> :globe: [English version](/posts/design/2026-12-10-infographic-huff-how-to-lie-en)

1954 年，美國自由撰稿人、前雜誌編輯 Darrell Huff（赫夫）出版了《[How to Lie with Statistics](https://wwnorton.com/books/How-to-Lie-with-Statistics/)》，由 Irving Geis 畫漫畫插圖。他用一個又一個好笑的美國廣告、新聞與課堂例子，教讀者反問統計數字：樣本怎麼抽、平均是哪一種。他也問圖的縱軸從哪裡開始、百分比換了什麼分母。出版那年，《紐約時報》在兩週內登了兩篇書評；到 2005 年，統計學者 [J. Michael Steele](https://doi.org/10.1214/088342305000000205) 統計英文版已賣出超過 50 萬冊。

這本書最出名的一堂課是象形圖（用錢袋、小人等圖示代表數量）：資料寫的是兩倍，圖上的錢袋可能讓你看成四倍，立體的甚至八倍。另一堂課是截斷的縱軸。還有一個較少人知道的故事。1960 年代中期，Huff 受菸草業聘用，到美國參議院商業委員會作證，質疑衛生局長的吸菸致癌報告。他隨後寫了續集《How to Lie with Smoking Statistics》，出版社談到要發行平裝本，書卻在 1968 年底停了下來，從未出版。

這篇導讀沒有讀《How to Lie with Statistics》全書。這本書沒有授權的公開全文。材料來自出版社公開的繁中版目錄與前言摘錄、1950 年代的書評、Huff 自己的文章與國會聲明，以及後來的檔案調查與實驗研究。主要來源是 [Alex Reinhart](https://refsmmat.com/articles/smoking-statistics.html) 與 [Andrew Gelman](https://sites.stat.columbia.edu/gelman/research/published/ChanceEthics4.pdf) 的調查、[J. Michael Steele](https://doi.org/10.1214/088342305000000205) 與 [Caroline Jarrett](https://www.effortmark.co.uk/review-lie-statistics/) 的評論、Huff 的國會聲明，以及 [Wijnker 等人的實驗](https://pmc.ncbi.nlm.nih.gov/articles/PMC12885246/)。所以只談書的核心主張與它引起的討論，不談章節細節。讀完你能做兩件事：看到象形圖時，量出它到底把數字放大了幾倍；聽到「相關不等於因果」時，先問說這句話的人想擋下什麼結論。

## 書的主張：用來騙人的初級讀本，也是自衛手冊

2024 年繁中版出版社公開的前言摘錄，把書的用途講得很直白。它看起來像一本詐欺指南。但就像退休竊賊寫的回憶錄，作者說「真正的罪犯早就已經知道這些技巧了」；誠實的人得學會這些技巧，用來自衛。（[樂金文化版書頁](https://cite.com.tw/book?id=99088)）

Huff 在 1954 年 8 月替《紐約時報》寫了〈[How to Spot Statistical Jokers](https://www.nytimes.com/1954/08/22/archives/how-to-spot-statistical-jokers-averages-and-percentages-may-look.html)〉。副標把同一件事換句話說：平均數和百分比看起來很精確，但小心，它們未必如此。英文原文是 "Averages and percentages may look precise, but beware: they ain't necessarily so."

所以書的核心主張是：統計數字不必造假就能誤導人，老實的讀者得懂這些招數用來自衛。挑一個有偏差的樣本、換一種平均、藏起幾個小數字，都能讓數字說出不同的話。把縱軸裁掉、把圖示放大、把半套數字說成全套、把先後當成因果，也能讓正確的數字指向錯誤的結論。讀者不需要先學更深的數學，只要知道這些手法怎麼運作，然後反問。

## 書裡的統計把戲：從樣本、平均到截斷軸

書從抽樣開始。[Kirkus 當年的書評](https://kirkusreviews.com/book-reviews/a/darrell-huff/how-to-lie-with-statistics)就點名〈The Sample with the Built-in Bias〉等章名，說這些標題就畫出了這本書的樣子。樣本本身有偏差，再怎麼分析也救不回來。接著是「平均」：2005 年舊譯目錄把第二章小結寫成「沒說清楚的『平均』，幾乎沒有任何意義。」同一個社區的薪水，用平均數或中位數算，可以差出好幾倍（[Caroline Jarrett 的書評摘要](https://www.effortmark.co.uk/review-lie-statistics/)）。

再往下，書一章一章示範幾種手法。藏起該列的數字、把小到沒有意義的差距說成「顯著」、把縱軸下半截裁掉讓小成長變成陡升。還有用圖畫的面積與體積放大差距、把不相干的數字硬接在一起（半附加數字，把兩個來源不同、沒有關係的數字並列成一句）、把先後當成因果，以及換分母、把百分比說成百分點。

這些手法之所以有效，常常在於讀者只看結論，不看數字怎麼來。所以書最後一章〈How to Talk Back to a Statistic〉把反駁整理成五個問題（[Steele 2005](https://doi.org/10.1214/088342305000000205) 的整理）。問題是：誰說的？他怎麼知道？少了什麼？有沒有換了題目？這樣說合理嗎？這五問後來變成統計識讀課程的固定教材。它也是這本書五十年後還有人讀的主要原因之一。

## 象形圖：嘴裡說兩倍，腦中留下八倍

書裡的象形圖一章，是後來所有資料視覺化（data visualization）「圖示放大騙人」討論的源頭。例子是兩個錢袋，其中一個代表的金額是另一個的兩倍。如果第二個錢袋畫成兩倍高，寬也跟著兩倍，它在紙上占的面積就是四倍。如果錢袋是有厚度的立體圖，長、寬、高都兩倍，體積就是八倍。2005 年舊譯目錄在〈象形圖〉底下寫著：「在嘴裡說著『兩倍』的同時，我在你腦袋裡留下的卻是『八倍』」。2024 年新譯目錄在同一章底下寫「『八倍效果』的立體化圖像」（[天下文化版書頁](https://bookzone.cwgv.com.tw/book/BWS069)）。

| 圖示怎麼畫 | 資料是兩倍時 | 讀者感受到的面積或體積 |
|---|---|---|
| 長條只加高，寬不變 | 高度 2 倍 | 2 倍 |
| 二維圖示長寬一起放大 | 高、寬各 2 倍 | 面積 4 倍 |
| 立體圖示長寬高一起放大 | 三個方向各 2 倍 | 體積 8 倍 |

要按面積畫，二維圖示的邊長只能放大資料倍數的平方根：資料是兩倍，邊長約放大 1.41 倍。按體積畫，邊長只能放大立方根，約 1.26 倍。更常見的錯誤是像書裡那頭長大的牛。Steele 稱為「crescive cow」的牛圖，牛隻數量變多，圖上的牛卻越畫越大；讀者匆匆一看，可能以為牛本身變大了，而不只是牛變多了。

這種放大不是只有好笑。讀者用面積和體積去感受大小，標籤上的數字卻是另一回事；兩者之間的倍數差就是誤導的空間。截斷軸是另一種版本：折線圖的縱軸從零以上的某個數開始，一小段成長就被畫成陡升。把單位或每一格的距離改掉，斜率的感覺也跟著變。Huff 在〈The Gee-Whiz Graph〉一章示範的就是這招，Jarrett 說那是全書她最喜歡的一章，用四頁示範怎麼拆解一張折線圖。今天做圖的通則仍然是：長條圖用長度表示數值，軸要從 0 開始；折線圖的起點可以不是 0，但要讓讀者一眼看到起點在哪、為什麼選它。

## 為什麼替菸草業寫續集：檔案能證明什麼

1964 年，美國衛生局長發布《Smoking and Health》報告，結論是吸菸大幅促成死亡（"cigarette smoking contributes substantially to mortality"）。菸草業組成菸草學會（Tobacco Institute）反擊。其中一條戰線是主張衛生局長的結論建立在糟糕的統計上，而「只是統計」的報告不能證明因果（[Reinhart](https://refsmmat.com/files/papers/huff.pdf)）。同年，他們雇用 Huff 寫一本給國會委員會和業界律師看的小冊子，原本的題目是〈The Holes in the Case Against Smoking〉。1965 年，Huff 到參議院商業委員會作證，提出他所謂的八個主要警訊（[UCSF 產業文件圖書館保存的聲明](https://www.industrydocuments.ucsf.edu/docs/kkhk0056)）。這份聲明先替自己辯護。儘管書名那樣，《How to Lie with Statistics》並非教人說謊的入門書（not a primer in deception）。它提醒讀者看哪些警訊，免得得出資料不支持的結論。接著他說，檢視吸菸與健康的文獻，他找到八個主要警訊，第一個就是流行病學研究的抽樣偏差。

他的這些警訊，跟他書裡教讀者反問的問題幾乎是同一套。警訊包括樣本偏差、樣本太小、過度精確的小數、統計顯著性、半附加數字、資料怎麼分類。還有大家說就對的群體壓力（bandwagon effect）、把相關當因果。差別在選題與用途：這次的檢查對象換成衛生局長整理給國會的致癌證據，不再是牙膏廣告。參議員 Maurine Neuberger 在聽證會上拿鸛鳥送子、中國男性乳癌之類的例子追問。Huff 回答：「They seem to me the same.」（在我看來一樣；Reinhart 引聽證紀錄）

聽證看似成功。他把小冊子擴寫成《How to Lie with Smoking Statistics》，和菸草業請來協調國會作證與法律防禦的律師 Edwin Jacob 書信往來。Jacob 對大綱給意見，引導他選對產業有用的題目，費用從業界的特別帳戶支出。到 1968 年，麥克米倫出版社願意出書，計畫印行 10 萬本平裝本，菸草學會也準備協助宣傳（Reinhart）。他前後拿到約 1 萬美元。跟出版社談合約時，他要求精裝版和更好的版稅，沒有提到自己已經收了菸草業的錢（同前）。

檔案能證明的部分很具體：他拿了錢，接受律師選題與改稿的安排，替產業到國會作證，也向出版社隱瞞了這層關係。動機則有幾種讀法，沒有一種被檔案坐實。[Gelman 2012 年讀完檔案後寫](https://sites.stat.columbia.edu/gelman/research/published/ChanceEthics4.pdf)，他沒有理由認為 Huff 在聽證會上故意說謊。Gelman 說，Huff「可能只是拿鸛鳥和嬰兒的研究去類比吸菸研究，把自己也騙過去了」。但 1965 年 12 月的一場產業會議紀錄，又讓他覺得 Huff 可能把自己當成在替一個已經定好的結論生產說帖（talking points）。Gelman 的結論是：Huff 究竟想不想出版這本書，大概永遠不會知道。

另一種讀法把懷疑和酬勞的因果反過來。英國《金融時報》專欄作家 Tim Harford 2015 年寫，很難分清楚是懷疑先來、才招來諮詢費，還是諮詢費造成了懷疑。他寫：「我們可能永遠不會知道」（[原文](https://timharford.com/2015/04/cigarettes-damn-cigarettes-and-statistics/)）。Huff 在 1969 年的書面聲明裡仍用同一套說法。醫學統計很容易失真，且「多半出於意外，少出於故意」；他關心的是統計被誤用與誤解（[UCSF 文件](https://www.industrydocuments.ucsf.edu/docs/sxjb0019)）。後來的帳目還列出他繼續替國會作證的酬勞（Reinhart 2014）。這些都支持他至少把自己看成在「檢查壞統計」；至於這個自我定位是不是自我安慰，檔案沒有答案。

書為什麼沒出版，檔案同樣沒有定論。Reinhart 列出幾個可能。菸草學會在 1968 年假中立文章的事件曝光後信用受損、公關公司 Tiderock 退出、法規已經勢在必行、律師擔心宣傳這本書會踩到不實廣告。公關公司還在信裡嫌書稿「needs drastic editing」（需要大幅刪改）。Gelman 則猜 Huff 可能察覺出版會毀掉自己的名聲，乾脆讓它流產。Reinhart 對這個猜測有保留：倒數幾個月前，Huff 還在替精裝版和更高版稅力爭。無論原因是什麼，續集沒出版，反而讓《How to Lie with Statistics》沒有被連累。Gelman 說 Huff 是「dodged a bullet」（閃過一顆子彈）。

值得注意的是，2005 年 Steele 的五十週年回顧完全沒提這段菸草工作。2012 年 Gelman 的專欄才把它帶進統計圈，2014 年 Reinhart 再把整批檔案拼出來。

## 書怎麼寫：漫畫、短句，和一個沒學過統計的雜誌編輯

Steele 2005 年的回顧指出，Huff 拿的是新聞與社會學學位，做過《Look》《Better Homes and Gardens》《Liberty》編輯。他 1946 年起靠自由寫作維生，沒有受過正式統計訓練。他寫過大量實用的「怎麼做」文章和十幾本書，從攝影、蓋房子到如何省菜錢都有。Huff 是雜誌人，寫的幾乎都是給一般人的日常題材。Steele 說，這本統計書會由一個沒受過正式訓練的人寫出來有點諷刺，但也有跡可循：他的寫作訓練是溝通，而且什麼都想自己動手做。

書的寫法也真的是雜誌文章的節奏：短章、大量對話式的「你可以這樣做」、一幅接一幅 Irving Geis 的漫畫。Kirkus 當年的書評說它是「給天真的人武裝起來對抗統計世界的詭計」的書，隨手可用。Jarrett 後來寫，它跟她讀過的其他統計書比起來，「witty，或者說是相較之下很爆笑」。Steele 引用 Geis 的話說，如果書名叫《統計學入門》，大概只能賣幾百本、一兩年就沒了；取了這個書名，它從 1954 年一直賣到現在。

作者自己後來怎麼看這本書，值得對照。1954 年他在《紐約時報》的標題說它是教你辨認「統計老千」；1965 年在參議院，他強調書不是教人說謊。同一個作者，一邊示範怎麼用圖表誤導人，一邊說這只是為了讓一般人看懂誤導怎麼發生。書的設計就是先讓你當一次被騙的人，再給你五個問題。但要記得，示範者本人也知道怎麼把同一套懷疑轉過來，拿去質疑不利於自己客戶的研究。

## 後來的研究：把戲是真的，更正一次不夠

《How to Lie with Statistics》是從例子堆出來的論證，不是實驗。它說明這些手法存在，沒有量它們多常用、能讓讀者錯多少。後來的實驗補上了這一塊。

2026 年，荷蘭 Utrecht 應用科學大學、Leiden 大學與 Amsterdam UMC 的團隊在《PLOS One》發表實驗（[Wijnker 等](https://pmc.ncbi.nlm.nih.gov/articles/PMC12885246/)）。他們用虛構的資料做了二十幾張圖，請 130 位職業教育背景的年輕人評估兩類資料的差距。結果對上兩招：截斷縱軸的長條圖、只按高度放大圖示的面積圖，整體都讓讀者把差距看得比實際大。3D 圓餅圖在這組樣本與題目裡沒有顯著效果。換句話說，Huff 指出的前兩種手法，過了七十年還有效；第三種提醒我們，不是每一種立體圖都一樣騙。

更正有效嗎？研究給受試者看修正版圖表：當下，讀者感受到的差距平均拉回 10 分（量表滿分 100 分）。但給他們看新的同類誤導圖時，學習效果小得多；圖表素養測驗分數高的人，也沒有明顯更能抵抗誤導。把顏色與裝飾拿掉的清理版，和保留原設計的修正版，效果沒有顯著差異。限制也要說清楚：樣本是荷蘭職業教育背景的年輕人，圖是虛構的、資料在 2023 年收集，只測三種圖表、只看一次更正。它支持「截斷軸和放大圖示會誤導人、更正有用但有限」，沒有檢驗 Huff 的五個問題在現實裡有沒有用。

另一個方向是把問題從一張圖移到整段討論。2023 年一項分析社群平台上約一萬則疫情圖表貼文的研究發現，違反常見設計規範的圖只占少數。社群上的錯誤資訊（misinformation）主要來自推論錯誤、挑資料或改題目。細節見系列另一篇〈[誤導的圖多半是做壞的，還是被讀錯的：Cairo《How Charts Lie》導論、9,958 則疫情推文與倒置 y 軸實驗](/posts/design/2026-12-10-infographic-cairo-how-charts-lie)〉。

還有一項更正來自 Huff 自己未出版的續集。Reinhart 逐章讀完菸草業檔案裡的手稿後指出，Huff 在示範統計顯著性時把 p 值的意思弄反了。p 值是在「治療沒效」的假設下，看到這麼好或更好結果的機率；它不等於「治療有效的機率」。Huff 卻寫，如果六個病人都活下來，「勝算（odds）有 63 比 1，治療真的有效」。在另一章，他又把 5% 顯著水準錯讀成兩組死亡率真的不同的勝算。他重複犯了好幾次，審查手稿的芝加哥大學統計教授 K. A. Brownlee 也沒抓到，還稱讚手稿夠格由 Macmillan 出版。Brownlee 是菸草業付錢的顧問（Reinhart）。那本書的圖表例子仍然站得住，但續集的手稿提醒我們：能列出別人的警訊，不代表自己不會掉進統計推論的陷阱。

## 今天還值不值得讀：把作者與續集一起放進書裡

值得讀，但要帶著三個補充讀。第一，這本書是上個世紀中葉美國的新聞與廣告案例集，很多物價、薪水、廣告例子已經過時。舊譯的譯者鄭惟厚在譯序裡就看到 1924 年薪水的例子，懷疑書是否過時，讀完的結論是招式仍適用（[天下文化書頁](https://bookzone.cwgv.com.tw/book/BWS069)）。第二，它教你的主要是懷疑，不是辨認好統計。2025 年原本推薦此書的問卷設計顧問 Caroline Jarrett 公開收回推薦。理由是 Huff 替菸草業辯護的經歷，以及這本書太容易讓人變成「什麼都不信」；反疫苗運動後來也借用過菸草業的懷疑戰術。她建議讀者改看《The Tiger That Isn't》或聽 BBC 的 More or Less（[Jarrett](https://www.effortmark.co.uk/avoid-how-to-lie-with-statistics/)）。

第三個補充是把「相關不等於因果」放回它的來源。Huff 在書裡教這個原則沒有錯；但菸草業正是用它要求絕對的實驗證明，讓公共衛生研究永遠不夠格。Harford 2015 年的評論提醒：相關不能單獨證明因果，可是要求絕對證明也太苛刻。要看劑量反應（抽得越多風險越高）、時間順序（先抽菸，多年後才得病）、不同來源的研究是否指向同一方向。這也是今天讀 Huff 最該補上的一頁。

台灣讀者想找中文版，2024 年樂金文化的《統計操控的真相與謊言》仍在賣，譯者是聞翊均。2005 年天下文化的《別讓統計數字騙了你》由鄭惟厚翻譯，出版社網站已標絕版。兩本都是同一本英文書的不同譯本，章節標題不同；這篇引用的是出版社目錄上的章名、題解與舊譯序。不想讓版稅進作者繼承人口袋的人，Jarrett 也建議讀免費的線上教材或替代書。

## 懷疑是工具，不是結論

這個系列一直問：一條圖表規則從哪裡來，是作者主張、編輯部共識，還是實驗證據？Huff 屬於最早把常見手法集結成書的作者主張一端。他的例子來自報紙、廣告和他個人的搜集，沒有實驗，沒有樣本，說服力來自好笑和熟悉。後來的研究替他補了兩招的實驗證據（截斷軸、按比例放大的象形圖），也提醒我們這些視覺把戲不是今天社群誤導的主要形式。作者本人則示範了同一套懷疑可以被拿去替菸草業服務。

所以讀完這本書能帶走的判斷方法，是把它最後一章的五個問題，加上今天的一問。五個問題（Steele 2005 整理，繁中版目錄也有）：

| 問題 | 白話檢查 |
|---|---|
| 是誰說的？ | 說話的人、機構和利益關係；有沒有拿錢或代言 |
| 他怎麼知道？ | 樣本怎麼抽、多大、對照組是什麼 |
| 少了什麼？ | 原始數字、分母、基準、沒被畫出來的資料 |
| 有沒有換了題目？ | 原本的數字和後面的結論是不是同一件事 |
| 這樣說合理嗎？ | 數字的量級、時間順序與常識檢查 |

再加上一問：**當有人說「相關不等於因果」時，他想擋下什麼結論？**

如果說話的人只對某一類研究要求隨機實驗，對自己有利的說法卻不要求，那句話就是在當武器用，不是在教方法。反過來，如果你自己看到一張漂亮的圖，先問這些問題，再決定要不要相信。

## 今晚就能做：量一張象形圖的長與寬

挑一張你在社群、新聞或公司簡報裡看到的圖，裡面有重複的圖示——人形、錢袋、房子、車子、杯子都算。下面三步，十分鐘內做完：

- 截圖，量出兩個同類圖示的高度。如果寬度也跟著變，把寬度也量下來。
- 算法：高度比 × 寬度比 = 面積比。若兩個圖示是高、寬都一起放大的二維圖，數字說兩倍，面積就是四倍；如果是有厚度的立體圖示，三個方向都放大，就是八倍。把算出來的倍數和圖上標的數字並排寫在便條紙上，差距就出來了。
- 再看縱軸：最下面一條線是不是 0？長條圖不從 0 起，長度比就不能直接拿來比；折線圖起點不是 0 時，看圖說有沒有交代為什麼。

你要自己畫圖示時，最省事的做法是用同樣大小的圖示排成一排（一個代表固定數量），或用素長條。二維圖示一定要用面積表示數量時，記得邊長只放大資料倍數的平方根（資料兩倍，邊長約 1.41 倍）。系列另一篇〈[圓餅、3D 與面積圖示錯在哪：部分占整體、排序、變形與高度](/posts/design/2026-12-10-infographic-pie-3d-area)〉有更多換圖的證據。〈[裝飾不是原罪：插畫放旁邊、長條不改形、圖示當資料單位](/posts/design/2026-12-10-infographic-icons-pictographs)〉則講圖示什麼時候可以當資料單位。

最後，如果你要在會議上反駁一張圖，帶走一句話就好：**先量倍數，再談看法。**

## 參考資料

- [W. W. Norton：How to Lie with Statistics 書頁](https://wwnorton.com/books/How-to-Lie-with-Statistics/)
- [樂金文化：《統計操控的真相與謊言》書頁（2024 繁中版目錄、前言摘錄）](https://cite.com.tw/book?id=99088)
- [天下文化：《別讓統計數字騙了你》書頁（2005 繁中版目錄、譯序）](https://bookzone.cwgv.com.tw/book/BWS069)
- [Darrell Huff, "How to Spot Statistical Jokers", The New York Times, 1954-08-22](https://www.nytimes.com/1954/08/22/archives/how-to-spot-statistical-jokers-averages-and-percentages-may-look.html)
- [Kirkus Reviews: How to Lie with Statistics](https://kirkusreviews.com/book-reviews/a/darrell-huff/how-to-lie-with-statistics)
- [J. Michael Steele, "Darrell Huff and Fifty Years of How to Lie with Statistics", Statistical Science 20(3), 2005](https://doi.org/10.1214/088342305000000205)
- [Alex Reinhart, "Huff and puff", Significance 11(4), 2014（preprint PDF）](https://refsmmat.com/files/papers/huff.pdf)
- [Alex Reinhart, "The history of 'How to Lie with Smoking Statistics'"（UCSF 檔案連結整理）](https://refsmmat.com/articles/smoking-statistics.html)
- [UCSF Industry Documents Library: Statement by Darrell Huff, 1965-03](https://www.industrydocuments.ucsf.edu/docs/kkhk0056)
- [UCSF Industry Documents Library: I Am Darrell Huff, of Carmel, California, 1969](https://www.industrydocuments.ucsf.edu/docs/sxjb0019)
- [Andrew Gelman, "Statistics for Cigarette Sellers", Chance 25(3), 2012](https://sites.stat.columbia.edu/gelman/research/published/ChanceEthics4.pdf)
- [Tim Harford, "Cigarettes, damn cigarettes and statistics", 2015（原刊 Financial Times）](https://timharford.com/2015/04/cigarettes-damn-cigarettes-and-statistics/)
- [Caroline Jarrett, book review: How to Lie with Statistics, 2011](https://www.effortmark.co.uk/review-lie-statistics/)
- [Caroline Jarrett, "Why I no longer recommend 'How to lie with statistics'", 2025](https://www.effortmark.co.uk/avoid-how-to-lie-with-statistics/)
- [Winnifred Wijnker et al., "Debunking misleading graphs effectively", PLOS One, 2026](https://pmc.ncbi.nlm.nih.gov/articles/PMC12885246/)

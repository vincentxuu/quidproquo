---
title: "漂亮的資訊圖換到了什麼：McCandless《Information is Beautiful》與設計界的批評"
date: 2026-12-10
category: design
type: deep-dive
tags: [visualization, infographic, reading-guide, book, design]
lang: zh-TW
series:
  name: "資訊圖表設計"
  order: 65
tldr: "McCandless 的《Information is Beautiful》替 2010 年代的資訊圖表熱潮開了門，作者說他的目標是讓人看見事實之間的關係與對照；資料視覺化顧問 Few 批評那些圖讓比較變困難、常不準確，設計師 Lupi 則宣布業界已走到「資訊圖表的高峰」。兩邊其實講得通：漂亮的圖真的能換到注意力與記憶，但要讓人看懂，形式得幫讀者比較，資料出處也得說清楚。"
description: "《Information is Beautiful》的二手材料導讀：作者本人的 TED 演講、官網與官方試讀本怎麼說這本書的主張，Stephen Few 對 Mountains Out of Molehills、Billion Pound-O-Gram 的批評與重畫，Giorgia Lupi 的「peak infographics」宣言，幾篇書評看到的資料與出處問題，以及檢查一張漂亮資訊圖的三個問題。"
---

> :globe: [English version](/posts/design/2026-12-10-infographic-mccandless-information-beautiful-en)

2009 年，英國設計師大衛·麥坎德利斯（David McCandless）出版《Information is Beautiful》（美國版書名《The Visual Miscellaneum》）。他把各國軍費、疾病致死率、不同文化裡顏色的意思畫成一頁頁彩色圖版。隔年他在 [TED 談「資料是新的土壤」](https://www.ted.com/talks/david_mccandless_the_beauty_of_data_visualization)，演講累積超過四百萬次播放；他的網站與作品，也成了 2010 年代「資訊圖表熱」最常被指認的起點。

**這篇二手材料導讀沒有讀過全書。** 這本書沒有公開正文，以下根據幾類公開材料寫成。作者本人的材料包括 TED 演講全文、官網的〈What Makes A Good Data Visualization?〉與官方試讀本。批評方面有資料視覺化顧問 Stephen Few 的部落格批評與效果評估文章，以及設計師 Giorgia Lupi 在 PRINT 雜誌發表的〈Data Humanism〉。另外也讀了幾篇書評（FlowingData、SmartData Collective、Backreaction、Caffeine Creative），還有 BBC Newsnight 辯論與 2014 年 Vox 專訪的報導。因此只談這本書的核心主張與它引起的討論，不談章節編排與逐頁內容。

讀完你能用三個問題檢查任何一張漂亮的資訊圖。第一，它讓哪一步變容易、哪一步變難。第二，它的結論有沒有資料撐著。第三，它換到的是被點開、被記住，還是被看懂。這條線正是[資訊圖表設計：系列總覽](/posts/design/2026-12-10-infographic-design-series-intro)與〈[被點開、被記住、被看懂是三件事](/posts/design/2026-12-10-infographic-click-remember-understand)〉在問的。

## 作者說這本書在做什麼

麥坎德利斯在[官方試讀本](https://infobeautiful2.s3.amazonaws.com/IIB_Sampler_Dec2016.pdf)開頭寫得很直接：

> This book is really about the relationship between facts: the context, the connections, the contrasts. That's often what makes information and data meaningful - and visually interesting, approachable, and beautiful.

他把書的主題放在事實與事實之間的關係：脈絡、連結、對照。2010 年的 [TED 演講](https://www.ted.com/talks/david_mccandless_the_beauty_of_data_visualization)裡，他把視覺化定義成「讓我們看見重要的模式與連結」，再把資訊設計得說出故事或只留下重點。接著他自己補了一句：「做不到的時候，視覺化的資訊至少可以看起來很酷。」這句話後來常被批評者拿出來講，卻也是這本書的坦白：好看本來就是他要的效果之一。

2015 年他在官網發表〈[What Makes A Good Data Visualization?](https://informationisbeautiful.net/visualizations/what-makes-a-good-data-visualization/)〉，主張一張好圖不能少了四件事：資訊、故事、目標（功能）、視覺形式。缺了故事，結果是「無聊」；有視覺、資訊、故事卻不考慮功能，結果是「無用」。他同時聲明這只是自己邊畫邊想的整理，不是一套系統。

把作者本人的說法和獨立書評放在一起，可以說**書主張**：把散落的事實放進同一個視覺空間，讓讀者看見它們的脈絡與對比。這麼一來，資料才會變得有意義、有吸引力、也好接近。[FlowingData 的書評](https://flowingdata.com/2009/11/16/review-the-visual-miscellaneum-by-david-mccandless)說這是約一百張專為書畫的原創圖版，非常雜。Smart Data Collective 的書評說，它最讓人驚喜的是讓人對事實之間的關係發出驚嘆。Artefact 雜誌的報導也說他「用資料說故事」。三個描述都指向同一個目標。

## 書的做法：找一組數字互相對照

FlowingData 的書評描述，書裡大概有一百張專為書畫的圖。前後頁可以從全球暖化的科學共識對比懷疑派，翻一頁變成獨裁者的太太；很多資料取自維基百科與其他開放資料。書評者 Nathan Yau 認為不少圖「是設計實驗，放進 Tufte 的書裡可能不夠格」，但他自己讀得很開心。

最能說明這個做法的是書裡兩張跨頁。**Billion-Dollar-O-Gram** 把新聞報導裡的金額畫成大小不一的方塊，方塊依金額縮放。顏色代表錢的用途：紫色是打仗、紅色是捐出去、綠色是賺錢（[TED 演講裡的說明](https://www.ted.com/talks/david_mccandless_the_beauty_of_data_visualization)）。他從各新聞報導抓下數字，有些關係一眼就跳出來。石油輸出國組織的年收入是大大一塊，氣候變遷基金在角落只是個小點；非洲欠西方的債務是另一塊，金融危機的規模又是好大一塊。試讀本的跨頁底下列了資料來源：MSNBC、《衛報》、《華盛頓郵報》、富比士、聯合國毒品與犯罪問題辦公室與 BBC。同一張圖後來在《衛報》推出英國版的「Billion Pound-O-Gram」，Few 批評的正是那一版。

另一張是 **Mountains Out of Molehills**，把媒體報導過的各種恐慌畫成一條條山脈。TED 演講裡他說，山的高度是媒體報導這些恐懼的強度。豬流感、禽流感、SARS、千禧蟲、小行星撞地球、殺人黃蜂各有山峰。他最得意的是找出藏在資料裡的模式。電玩暴力的恐懼每年都有兩個高峰：一個在十一月（聖誕檔新遊戲上市），四月那個高峰出現於 1999 年校園槍擊案之後。還有一個所有恐懼都突然一起消失的缺口，起點是 2001 年九月。他說自己像「資料偵探」，喜歡找這種只有畫出來才看得見的模式。他也做沒有數值的故事圖。例如《Colours in Cultures》蒐集不同文化裡顏色的意涵，或把政治光譜畫成概念關係圖。他形容那是「用眼睛的語言，搭上文字與概念的語言，兩套語言同時說話」。

做法上他並不排斥苦工。TED 演講裡他展示一張營養補充品的圖，團隊從 PubMed 抓了約千篇研究、分級整理，花掉一個月只填滿兩頁書；他把這叫「知識壓縮」。2014 年他對 [Vox](https://www.vox.com/2014/12/26/7446733/data-visualization) 談續集的製作流程（不是這本 2009 年的書）。大約九成是從一個問題或念頭開始，而不是從一份資料開始；清理資料占掉約八成時間。設計只占相對小的一部分，文字常常最後才放上去。這個順序，剛好對應他把「故事」放在四要素之一的位置。

這本書的影響有多大？2014 年 Artefact 雜誌報導他在倫敦傳播學院的演講。現場學生被問到誰讀過他的書，約八成人舉手。主持人、設計講師 Sarah Temple 說，麥坎德利斯僅憑這本暢銷書，就被公認把資訊設計帶回大眾視野。連最反對他的人也替他的影響力背書。Few 在 2015 年的文章裡寫，說麥坎德利斯影響了最多人把圖做得吸睛，卻難讀又常不準。兩邊對他的作品受歡迎沒有爭議，分歧在這種做法該不該學。

## Few 的批評：眼睛得多花力氣，圖還是漂亮

[Stephen Few 在 2011 年的部落格文章](http://www.perceptualedge.com/blog?p=935)回應 Teradata 一場活動：該公司主管稱讚麥坎德利斯的演講，說他做的事正是分析該走的方向。Few 寫道，他的不滿來自麥坎德利斯的實際做法「做不到他宣稱的事」。麥坎德利斯說自己盡量拿掉不相關的資訊、看到核心；Few 反過來說，你得先找到能呈現相關資訊的辦法，才談得上拿掉無關的。他認為麥坎德利斯很少選眼睛與大腦容易精確讀出的形式，而是選表面好看的東西：一大堆圓、漩渦和鮮豔顏色。他也認為那些圖的訊息用一兩句話就講得完。圖只是把簡單的事講得輕鬆熱鬧，邀請讀者淺淺接受，而不是深入看資料。

Few 舉的兩個例子就是上一節那類圖。在 Mountains Out of Molehills，讀者得先猜出每座山代表什麼，再來根本沒辦法比較數值（[原文](http://www.perceptualedge.com/blog?p=935)）。[另一篇文章](https://www.perceptualedge.com/blog?p=1030)專門重畫英國版的 Billion Pound-O-Gram。方塊圖讓我們用面積比大小，而人對面積的比例判斷本來就不準；這些方塊的排列又沒有照類別、也沒有照大小順序。連相鄰的兩塊都不好比，例如「英國國防預算赤字」和它正下方的「非洲積欠西方的全部債務」，不看標籤只能亂猜。他改成一張橫條圖：所有長條共用同一條起點線、由大到小排序，再加一條黑色垂直線標出預算赤字的位置，讀者一眼就能比出誰比誰大。他也指出原圖的用色問題：代表同一類的綠色方塊深淺不一，有些顏色比別的顏色更搶眼，原本沒有理由這樣做。

Few 沒有否認那張圖吸引人。他寫，有些人可能覺得它比較有吸引力，但那只是在娛樂層次上吸引人，「不是能鼓勵或支持認真思考資訊的那種吸引」。2015 年，[Few 為文討論 Alberto Cairo 邀請麥坎德利斯到邁阿密大學演講一事](https://www.perceptualedge.com/blog/?p=2154)。他寫：「今天做資料視覺化的人裡面，就屬麥坎德利斯影響最多人把圖設計得吸睛、卻難讀又常常不準。」他又說自己的學生與讀者常抱怨，老闆和客戶在職場上要的「吸睛糖衣」（eye candy）勝過把有用的資訊好好呈現。這些人並指名麥坎德利斯是問題的來源。他自己也承認，他的批評比 Cairo 更激烈。

2017 年，Few 在〈[Data Visualization Effectiveness Profile](https://www.perceptualedge.com/articles/visual_business_intelligence/data_visualization_effectiveness_profile.pdf)〉用一張自訂的評估表評多張知名圖表。輪到 Billion Pound-O-Gram，他寫那張方塊圖「讓比較變得不必要地困難，數值也沒有被準確呈現」。他又說它當年大概是很多人第一次看到方塊圖，新鮮感提供了不少投入感，「卻相對很少讓人認真投入資料」。要說清楚的是，這是他依自己的清單做的專家評分，不是找讀者來比的實驗。他的論點建立在知覺原理（面積比長度難比）、他用來重畫的替代方案，加上讀者與學生的職場回饋。這些都值得聽，但不能當成「實驗證明麥坎德利斯的圖都很糟」。

與 Few 同方向的還有設計圈的其他聲音。設計部落格 [Ministry of Type](https://ministryoftype.co.uk/words/charting_information)同意他的批評，但不想把矛頭全指向麥坎德利斯一個人。這類作品受歡迎，是因為它用容易親近、好看、好玩的方式呈現資料裡的相關（有時只是巧合）；錯的是把它當成圖形分析的典範。作者說麥坎德利斯的作品常常很美，也確實建立在資訊上，可是「很少對資料提出深入的洞見」。他還半開玩笑地說，該有人做一本《Analysis is Beautiful》。再早一點，2010 年設計師 Neville Brody 與麥坎德利斯一同上 BBC Newsnight 辯論資訊該不該變漂亮。據 Artefact 報導，Brody 擔心資訊圖會讓人覺得自己「變聰明了」，卻無助於做認真的決定。Artefact 的記者也認為，把資訊漂亮化可能讓政治訊息失去政治性，這個顧慮有道理。

## Lupi 宣布「資訊圖表的高峰」

2017 年，設計師 Giorgia Lupi 在 PRINT 雜誌發表〈[Data Humanism](https://www.printmag.com/article/data-humanism-future-of-data-visualization/)〉。副標第一句就說「我們已經走到資訊圖表的高峰」，接著問讀者準備好迎接接下來的事了沒。（"We've reached peak infographics. Are you ready for what comes next?"）。她沒有點名麥坎德利斯，批評的是 2010 年代大量出現的廉價行銷資訊圖與那股熱潮的第一波。她的說法很重：視覺設計常被拿來當成「重要複雜議題的化妝修補」，假裝議題比實際上簡單。她說讓這波熱潮紅起來的最大矛盾，是宣稱「幾個圖示和幾個大數字天生有本事『簡化複雜性』」。

她指控的是簡化的傲慢：世界上的現象本質上複雜、多面、難以掌握。為什麼要把它們講笨了，再拿來做重要決定或傳遞訊息？但她沒有全盤否定這波熱潮。她寫，第一波雖然淺，卻「成功地讓更多人熟悉新的名詞與視覺語言」。因此現在是時候迎接第二波了：擁抱複雜、離開標準圖表形式、把脈絡帶進來，並記得資料本身有缺陷。她主張的手法是放慢閱讀、把資料連回人與生活，就像她後來與 Stefanie Posavec 合作的手繪明信片計畫《Dear Data》。這篇宣言的完整論點與它自己的證據邊界，同系列〈[資料視覺化宣言怎麼讀](/posts/design/2026-12-10-infographic-dataviz-manifestos)〉有詳細拆解。放在這裡看，它代表設計圈另一種批評角度：Few 擔心的是讀者比不準，Lupi 擔心的是複雜被磨掉、資料背後的人不見了。

## 書評另外抓到的：資料與出處夠不夠

除了形式與簡化，幾篇書評也對資料本身提出疑問。[SmartData Collective 的書評](https://www.smartdatacollective.com/review-information-beautiful-david-mccandless/)指出，這本書幾乎沒有解釋圖表怎麼讀，也沒有討論結論與推論，像一本只能翻的美術畫冊。它舉了幾個例子。書開頭的跨頁把各種支出拿來和金融危機成本對照，卻沒說這些國防預算是怎麼選的、是不是最大的幾個、占了全部多少。左右派政治光譜那張圖裡有些句子，看不出是作者的意見、還是底部所列來源的共識。英國強暴案的報案、起訴、定罪用重疊圓圈畫。圖意看起來卻變成起訴包含了沒報案的案件，定罪只來自沒報案的案件；評者說他讀不懂。引用 Google Insights 的趨勢圖沒有縱軸標籤與單位，而 Google 自己早說明趨勢線只表示搜尋熱度的相對比例，不能讀成絕對搜尋量。還有白字放在黃底上、圖例用一排相近顏色，對比和辨識都不好。

設計工作室 [Caffeine Creative](https://www.caffeinecreative.co.uk/information-is-beautiful)的書評也說，來源有時有點「晃」，幾個細節錯誤或略有缺漏。不過它仍然推薦這本書，理由是整本都是一個人做的，成果值得肯定。[物理學家 Sabine Hossenfelder 在 Backreaction 的書評](http://backreaction.blogspot.com/2013/08/book-review-information-is-beautiful-by-david-mccandless.html)評論 2012 年的新版。她說麥坎德利斯的圖是少見的乾淨、整齊、設計良好，這本書其實是網站作品的印刷版，適合放在咖啡桌上翻。但有些圖「相當無用，或似乎建立在讓我存疑的資料或資料詮釋上」。她認為整本書偏重設計，而不是科學。這些都是個別讀者的閱讀經驗，不是系統性的查核。2012 年的改版自稱「全面修訂、重算、重新構想」（試讀本最後），我們也沒有逐頁比對兩版。不過它們指出的事和 Few 的批評互相補位：一本以「關係」為主角的書，讀者更需要知道這些關係是從哪組資料、怎麼選出來的。

## 今天還值得讀嗎：注意力是真的，看懂要另外爭取

回到系列的核心問題：一張好看的圖到底換到了什麼？同系列〈[被點開、被記住、被看懂是三件事](/posts/design/2026-12-10-infographic-click-remember-understand)〉整理了讀者實驗。圖卡確實比較容易被點開、被喜歡，但理解題與實際行為常常和純文字差不多。好記的圖常常是因為顏色和認得出的事物才好記，而且讀者事後回想起來的往往是標題（見〈[好記的圖長什麼樣：Borkin 2013／2016 記憶度實驗、眼動追蹤與標題，以及記得住不等於看得懂](/posts/design/2026-12-10-infographic-borkin-memorability)〉）。放回麥坎德利斯身上，他的賭注在「被點開、被記住」這一欄是贏的。TED 演講數百萬人看過，一本書讓八成學生舉手，連批評他多年的 Few 都承認他的影響力。他真正被質疑的是下一個問題。當方塊的面積難比、重疊的圓圈意思相反、資料從哪裡來沒說清楚時，這張漂亮圖到底幫讀者看懂了什麼？

所以這本書值得這樣讀：把它當成一本「同一個世界可以用多少種視覺問句去問」的點子庫。它也像一份教材，教你漂亮的圖會在哪裡失手。不要把它當成圖表方法的教科書。它原本就沒有要教你比較面積和長度、選座標軸或交代資料篩選。這部分要留在[插畫與隱喻](/posts/design/2026-12-10-infographic-illustration-metaphor)與[圖示怎麼當資料單位](/posts/design/2026-12-10-infographic-icons-pictographs)這類文章處理。它的判準也很簡單：如果一張圖被抽掉裝飾、改成共用基準線的橫條圖之後，故事還站得住，那它本來就是好資料。如果故事靠的是困難的比較和沒說明的來源才成立，你看到的就只是漂亮。

## 三個問題，和今晚就能做的一件事

下次看到一張讓你「哇」一聲的資訊圖，先別急著分享，照順序問三題：

1. **遮住圖上數字，比得出來嗎？** 找圖裡兩個大小差不多或相鄰的項目，把標籤遮住，計時看自己多久能比出誰大。若非得讀數字才能比，這個形式在幫視覺加分，卻在幫比較扣分（Few 對 Billion Pound-O-Gram 的測試方式）。
2. **圖上那句結論，資料撐得住嗎？** 用一句話說出它想證明什麼，再找它的來源、年份、分母與「為什麼挑這些項目」。書評對這本書的疑問，多半就卡在選樣與圖說太省。
3. **它想讓你做什麼？** 想被轉發、被記住一個關係，還是真的照著比較做決定？目標不同，該用的圖形就不同。要精確比較，就回到共用基準線的長條圖與散點圖。

今晚就能做的一個動作：挑一張你很喜歡、想放進簡報的漂亮資訊圖。把圖上所有數字遮住，請同事或家人十秒內各寫下「你覺得最大的兩項是哪兩個」。再把它換成同一組資料的普通長條圖重測一次。如果兩次答案差很多，你剛好抓到這篇文章的重點：漂亮換到的是停下來，看懂還得靠形式與資料自己爭取。


## 參考資料

- [David McCandless, "The beauty of data visualization"（TEDGlobal 2010）](https://www.ted.com/talks/david_mccandless_the_beauty_of_data_visualization)
- [David McCandless, "What Makes A Good Data Visualization?"（Information is Beautiful）](https://informationisbeautiful.net/visualizations/what-makes-a-good-data-visualization/)
- [Information is Beautiful 官方試讀本（PDF）](https://infobeautiful2.s3.amazonaws.com/IIB_Sampler_Dec2016.pdf)
- [Stephen Few, "Teradata, David McCandless, and yet another detour for analytics"（Perceptual Edge，2011-04-15）](http://www.perceptualedge.com/blog?p=935)
- [Stephen Few, "The Billion Pound-O-Gram Redesigned"（Perceptual Edge，2011）](https://www.perceptualedge.com/blog?p=1030)
- [Stephen Few, "What Is the Best Response to Bad Practices?"（Perceptual Edge，2015-10-28）](https://www.perceptualedge.com/blog/?p=2154)
- [Stephen Few, "Data Visualization Effectiveness Profile"（Perceptual Edge，2017，PDF）](https://www.perceptualedge.com/articles/visual_business_intelligence/data_visualization_effectiveness_profile.pdf)
- [Giorgia Lupi, "Data Humanism: The Revolutionary Future of Data Visualization"（PRINT，2017-01-30）](https://www.printmag.com/article/data-humanism-future-of-data-visualization/)
- [Nathan Yau, "Review: The Visual Miscellaneum by David McCandless"（FlowingData，2009-11-16）](https://flowingdata.com/2009/11/16/review-the-visual-miscellaneum-by-david-mccandless)
- [Ministry of Type, "Charting Information"](https://ministryoftype.co.uk/words/charting_information)
- [Sabine Hossenfelder, "Book Review: 'Information is Beautiful' by David McCandless"（Backreaction，2013-08-12）](http://backreaction.blogspot.com/2013/08/book-review-information-is-beautiful-by-david-mccandless.html)
- [Smart Data Collective, "Book Review: Information is Beautiful by David McCandless"（2013-12-30）](https://www.smartdatacollective.com/review-information-beautiful-david-mccandless/)
- [Caffeine Creative, "Information Is Beautiful"](https://www.caffeinecreative.co.uk/information-is-beautiful)
- [Bianca Pascall, "Should information be beautiful?"（Artefact，2014-11-24）](https://www.artefactmagazine.com/2014/11/24/should-information-be-beautiful)
- [Joseph Stromberg, "How David McCandless makes beautiful visualizations that go viral over and over"（Vox，2014-12-26）](https://www.vox.com/2014/12/26/7446733/data-visualization)

---
title: "「形式追隨功能」用在圖表是什麼意思：Cairo《The Functional Art》的功能限制形式、視覺化輪，與他後來把「真實」排到第一"
date: 2026-12-10
category: design
type: deep-dive
tags: [visualization, infographic, reading-guide, book, journalism]
lang: zh-TW
series:
  name: "資訊圖表設計"
  order: 17
tldr: "Cairo 把「形式追隨功能」改成「功能限制形式」：先寫下讀者拿這張圖要完成什麼事，這件事會刪掉一批不適合的圖型，但不會替你選出唯一的答案；剩下的選擇看讀者是誰，用視覺化輪的六條軸來權衡。他自己承認這些經驗法則沒有科學驗證，四年後又把「真實」排在「功能」之前：先確定資料和推論站得住，再談好不好用、好不好看。"
description: "導讀 Alberto Cairo 2012 年的《The Functional Art》，讀官方公開的導論、第 1 章、第 4 章大部分與 John Grimwade 專訪：圖是工具、功能限制形式、視覺化輪六條軸與三條經驗法則、同一本書裡 Grimwade 的反方意見、後來的實驗支持和修正了哪些，以及 Cairo 在《The Truthful Art》和《The Art of Insight》草稿裡怎麼改口。"
---

> :globe: [English version](/posts/design/2026-12-10-infographic-cairo-functional-art-en)

做圖的人常卡在同一個地方：主管要「好看一點」，讀者要「一眼看懂」，兩邊拉扯時不知道該聽誰的。資料視覺化作者 [Alberto Cairo](https://www.albertocairo.com/) 的第一本英文書《[The Functional Art](https://www.peachpit.com/store/functional-art-an-introduction-to-information-graphics-9780321834737)》（2012）給了一個順序。先決定讀者要拿這張圖做什麼，這件事會刪掉一批不合用的圖；剩下的選擇，再看讀者是誰，決定要多少裝飾、放多少資料。

Cairo 是新聞圖表出身，在西班牙《El Mundo》成立過互動圖表部門，也在巴西週刊《Época》做過圖表，後來到大學教書，這本書就是為課堂寫的。這篇讀的是官方公開的導論、第 1 章、第 4 章大部分和第一篇人物專訪（出版社[樣章 PDF](https://ptgmedia.pearsoncmg.com/images/9780321834737/samplepages/0321834739.pdf)與 Peachpit 刊出的[第 4 章](https://www.peachpit.com/articles/article.aspx?p=1945331)），約佔全書五分之一到四分之一。第 2、3 章沒有公開，所以「功能限制形式」和「視覺化輪」改引作者的公開談話與書評。台灣沒有繁體中文版，簡體中文版叫《[不只是美](https://book.douban.com/subject/26289656/)》。

讀完你能做一件事：替手上的圖寫一句「讀者拿它要做什麼」，用這句話刪掉不合用的圖型，再決定要多少裝飾、多少密度。

## Cairo 想證明什麼：先看得懂，再談好不好看

導論裡有一句話，幾乎就是全書的主張：

> The first goal of an infographic is not to be beautiful just for the sake of eye appeal, but, above all, to be understandable first, and beautiful after that; or to be beautiful thanks to its exquisite functionality.

一張圖要先讓人看懂，美排在後面；最好的情況是它的美就來自好用。他寫這句話有現實背景：在巴西的新聞室，記者和設計師把圖表叫作「arte」（藝術），常說「我們來做一件藝術品吧」。他認為這個叫法讓人把花俏擺在內容前面，把資訊圖表當成插畫，也讓傳統記者把圖當成讓版面輕鬆一點的裝飾。

書名就是他的回答。記者可以向小說借技巧，但不會讓報導變成小說；圖表也可以向藝術借手法，但它首先要有用，是「a functional art」。

導論還有一個主張，後面會用到。有些人把資訊圖表和資料視覺化分成兩件事：前者由設計者把故事講好，後者給讀者工具自己找故事。Cairo 認為兩者在同一條光譜上，一端是「呈現」，一端是「探索」。任何一張圖都同時在呈現、也讓人探索，只是比重不同。

## 圖是一種工具：從一本暢銷書裡的一張圖說起

第 1 章用一個例子說明「工具」是什麼意思。Cairo 讀了 Matt Ridley 的暢銷書《The Rational Optimist》。書裡有一章主張，富國的生育率近年微幅回升，窮國一路下降，最後全世界會收斂到每位婦女生 2.1 個孩子左右。這是很需要圖來支撐的論點，整章卻只有一張全球人口成長率的折線。Cairo 說這張圖「簡單清楚，但不足以支撐作者的主張」：全球平均只有一條線，看不出富國和窮國各自往哪走。

他自己去聯合國網站下載各國生育率，用免費的試算表軟體畫圖。只畫西班牙和瑞典兩條線時，一眼就看得出西班牙 1970 年後掉得很快。把一百多個國家全畫上去，就成了他說的「一盤彩色義大利麵」，什麼都看不出來。他的解法是把大多數國家改成淺灰色留在背景，只替幾個富國和窮國上色。他說，在資訊圖表裡，藏起來的東西和秀出來的一樣重要。灰線沒有刪掉，因為它們合起來還看得出整體往下走。

接著他畫了兩張散佈圖檢查 Ridley 說的原因。圖上每個點是一個國家，橫軸是生育率，縱軸分別是平均所得和中學生裡女生的比例。點大致從左上排到右下：越往右（孩子生得越多），點越低（所得越低、女生上學越少）。這只說明兩件事一起變動，不能證明誰造成誰，Cairo 的結論也只是 Ridley 的說法「看來有些根據」。整件事他說花了三四個小時。他想對寫評論的記者說的是：你不把資料畫給讀者看、讓他們自己查，他們憑什麼相信你？

所以「功能」在他的用法裡，指的是讀者拿這張圖要完成的事。Ridley 那張圖不醜，也沒畫錯，問題是它做不到讀者需要的事：檢查作者的主張。第 1 章最後把話講白：每一張資訊圖表都是一件工具，「目的是幫讀者完成某些任務」。所以它的美來自工程師「仔細而克制的調整」，不是畫家自由的自我表達。

## 「形式追隨功能」到他手上變成「功能限制形式」

「形式追隨功能」（form follows function）是建築和工業設計的老口號，第 2 章用一整章處理它。這一章沒有公開，但 Cairo 在[出版社的 podcast 訪談](https://www.peachpit.com/articles/article.aspx?p=1951176)裡講過重點：

> I don't usually say that function determines the form a graphic should adopt … but I usually say that function constrains the variety of forms that the data can adopt.

他舉的例子是：要讓讀者準確比較美國各州的失業率，用長條圖比用泡泡圖好，因為人比較長短，比比較面積大小準。重點在「限制」兩個字。功能不會替你選出唯一正確的圖，只會先刪掉做不到這件事的圖；剩下的長條圖、點圖、排序過的表格，再看讀者和場合挑。

[Robert Kosara](https://eagereyes.org/blog/2012/review-alberto-cairo-functional-art) 在 2012 年的書評裡說，這本書如果只能帶走一件事，就帶走「功能限制形式」這個講法。

## 視覺化輪：同一份資料，可以落在兩端

功能刪掉一批圖之後，剩下的怎麼選？Cairo 的工具是「視覺化輪」（visualization wheel）：六條軸，每條軸兩端是一組相反的取向，替一張圖在每條軸上找位置。下圖拿第 1 章的生育率例子當示意，看同一份資料落在輪子兩端時長什麼樣。

```diagram
title: 同一份生育率資料，放在視覺化輪的兩端
desc: 左邊是裝飾那端：一條全球平均的下降線、一個大字和一塊插圖區，只講「在下降」一件事。右邊是功能那端：每個國家一條線，大多數改成灰色當背景，只替西班牙和瑞典上色，讀者可以比較兩國、也看得到整體趨勢。
caption: 示意圖，不是真實資料。右邊的畫法來自書中第 1 章的生育率例子。
---
<svg viewBox="0 0 640 336">
  <line class="dg-rule" x1="320" y1="16" x2="320" y2="320"/>

  <text class="dg-heading" x="164" y="30" text-anchor="middle" dominant-baseline="central">裝飾那端</text>
  <text class="dg-sub" x="164" y="54" text-anchor="middle" dominant-baseline="central">一條平均線、大字、插圖</text>
  <rect class="dg-box dg-box--ghost" x="36" y="76" width="104" height="60" rx="6"/>
  <text class="dg-sub" x="88" y="106" text-anchor="middle" dominant-baseline="central">插圖</text>
  <text class="dg-big" x="230" y="106" text-anchor="middle" dominant-baseline="central">下降中</text>
  <line class="dg-axis" x1="36" y1="290" x2="296" y2="290"/>
  <g class="dg-c-s1">
    <polyline class="dg-plot-line" points="40,160 90,172 140,190 190,210 240,228 290,242"/>
    <text class="dg-sub dg-text--series" x="290" y="266" text-anchor="end" dominant-baseline="central">全球平均</text>
  </g>
  <text class="dg-small" x="164" y="314" text-anchor="middle" dominant-baseline="central">單維、輕量、裝飾多</text>

  <text class="dg-heading" x="476" y="30" text-anchor="middle" dominant-baseline="central">功能那端</text>
  <text class="dg-sub" x="476" y="54" text-anchor="middle" dominant-baseline="central">每國一條線，灰底襯兩國</text>
  <line class="dg-axis" x1="344" y1="290" x2="560" y2="290"/>
  <g class="dg-c-muted">
    <polyline class="dg-plot-line dg-plot-line--thin" points="344,110 386,130 428,170 470,210 512,240 554,260"/>
    <polyline class="dg-plot-line dg-plot-line--thin" points="344,90 386,100 428,140 470,190 512,230 554,255"/>
    <polyline class="dg-plot-line dg-plot-line--thin" points="344,150 386,160 428,180 470,215 512,245 554,262"/>
    <polyline class="dg-plot-line dg-plot-line--thin" points="344,130 386,150 428,200 470,230 512,250 554,258"/>
    <polyline class="dg-plot-line dg-plot-line--thin" points="344,170 386,175 428,190 470,220 512,238 554,250"/>
    <polyline class="dg-plot-line dg-plot-line--thin" points="344,100 386,125 428,160 470,200 512,235 554,265"/>
  </g>
  <g class="dg-c-s1">
    <polyline class="dg-plot-line" points="344,230 386,240 428,245 470,250 512,248 554,244"/>
    <text class="dg-sub dg-text--series" x="566" y="240" dominant-baseline="central">瑞典</text>
  </g>
  <g class="dg-c-accent">
    <polyline class="dg-plot-line" points="344,205 386,200 428,198 470,240 512,275 554,272"/>
    <text class="dg-sub dg-text--series" x="566" y="274" dominant-baseline="central">西班牙</text>
  </g>
  <text class="dg-small" x="452" y="314" text-anchor="middle" dominant-baseline="central">多維、密集、抽象</text>
</svg>
```

六條軸的名稱來自目錄，各軸的意思依第 4 章的用法說明：

| 軸 | 問的是 | 一端 | 另一端 |
|---|---|---|---|
| 抽象－具象 | 用什麼畫 | 長條、點、線這類符號 | 插畫、人形圖示 |
| 功能－裝飾 | 版面給誰 | 給資料和說明 | 給特效和插圖 |
| 密集－輕量 | 放多少資料 | 很多國家、很多年 | 一兩個數字 |
| 多維－單維 | 能看出幾種關係 | 可以比國家、看趨勢、找例外 | 只講一件事 |
| 原創－熟悉 | 圖型本身新不新 | 雷達圖這類少見的圖 | 長條、折線這類看慣的圖 |
| 新穎－重複 | 圖上每樣東西是不是新資訊 | 每個元素都在講新的資料 | 有一部分在重複或解釋，例如讀法說明、圖例 |

最後兩條容易混。「原創－熟悉」問的是圖型：讀者看沒看過這種圖。「新穎－重複」問的是內容：圖上有多少東西是新資料，多少是幫讀者讀懂的說明。第 4 章正是把兩條綁在一起用：圖型越原創，就要放越多重複和說明。

第 4 章開頭的兩張圖，也落在輪子兩端。一張是 Cairo 虛構的玩具公司營收圖：一條營收線，外面包滿鮮豔的特效，畫面塞得很滿，但只講一件事：營收怎麼變。另一張是一組散佈圖，資料取自《The Spirit Level》，畫各國所得不平等和青少女懷孕、兇殺率這類指標的關係；外觀樸素、高度抽象，資料量大。他說後者比較好，理由不在風格。營收圖「把太多版面和設計者的時間，花在不能幫讀者看懂數字的東西上」，那些空間本來可以拿來比較競爭對手，或解釋營收為什麼大起大落。他也坦白，做營收圖時他假設讀者對沒包裝的資訊沒興趣，做散佈圖時則假設讀者本來就關心不平等。圖該落在輪子哪裡，取決於你怎麼看待讀者。

## 他自己的三條經驗法則

第 4 章後半示範 Cairo 怎麼用這個輪子。他先講明，這些是憑直覺和經驗定的個人規則，「別期待它們有任何科學效度」。

**第一條：比直覺再多放一點資料，然後分層。** 他的原話是把圖往「密集」和「多維」那端推至少 10%，書裡沒說怎麼算，實際做法就是比你直覺的份量多放一層讀者用得到的東西。以營收圖來說，可以在旁邊加上競爭對手或整體市場那條線，讓讀者看得出這家公司是跟著大環境走，還是自己出了問題。他這樣建議，是因為編輯台常低估讀者，「我們的讀者不讀複雜的圖」這類話他聽過太多次。多放的資料要分層：最外層是摘要，例如一段導言、平均值、最醒目的數字，告訴讀者怎麼讀；裡面放更多資料；最後安排讀的順序。他舉《Época》統計巴西眾議員電話費的互動圖為例。大標題、總金額和花最多的前十名在最外層，想看自己那一州或某一位議員，再往下點。

**第二條：先定結構，再加裝飾。** 他批評《GOOD》雜誌一張〈開車讓你變胖〉的地圖。圖上每州放一個胖瘦不同的小人，好看又好玩；但要找出肥胖率最高的州，得一州一州去記。他說這張圖「全是呈現」，幫不了讀者探索，改用長條圖比較、或用散佈圖看開車和肥胖的關係可能更好。他不反對人形圖示，說 [Neurath](/posts/design/2026-12-10-infographic-neurath-isotype) 那種圖示看讀者和刊物「完全可以接受」；他提醒的是，走具象路線容易把資料講得太幼稚，把讀者當成不夠聰明的人。

**第三條：圖型越少見，說明要越多。** 他支持偶爾試新圖型，因為這能讓讀者認得更多種圖。他寫書時說，十年前散佈圖和斜率圖在媒體上很少見，現在幾乎和長條圖一樣普遍。條件是附上讀法。《Época》在 2010 年巴西總統大選後用了一張雷達圖，新聞室有人戲稱它「星座圖」：每條半徑是一個州，依地圖上的位置排列，三條色線是三位候選人的得票率。正因為圖型少見，圖旁寫了一整段怎麼讀。

三條規則有同一條底線，第 4 章的說法是：圖要把訊息講清楚，不是把訊息講簡單。他的反例是一張巨大的 3D 圖表，縮成三分之一也不會少掉任何重要的東西；吸引目光之後，它傳達的訊息一行字就講得完。

美在這個順序裡的位置也很清楚。巴西一家雜誌集團的圖表總監 Luiz Iria 說，他希望讀者一翻頁，圖表就像爆炸一樣跳出來。Cairo 同意每個做圖的人都想要這種效果，但讓讀者眼睛一亮的東西因人而異，大眾科普雜誌的風格搬到《經濟學人》就不對。他也寫到美的另一個好處：有意義的美讓人心情好、比較有耐心學怎麼讀，也幫助記憶。

## 同一本書裡的反方：讀者不是資料分析師

書末十篇人物專訪約佔全書三分之一。第一篇訪的是《Condé Nast Traveler》雜誌的圖表總監 John Grimwade，他的意見和「多放資料、讓讀者探索」形成對照：

> Many visualization designers try to transform the user into an editor. … Not all readers are data analysts!

他看到很多互動圖做了一堆泡泡、篩選器和拉桿，期待讀者自己找出故事。他喜歡的做法是先把基本事實依序講完，再讓想深入的人自己探索，例如 [Hans Rosling 的演講](/posts/design/2026-12-10-infographic-rosling-bubbles)和[《紐約時報》的互動圖](/posts/design/2026-12-10-infographic-nyt-graphics)。《紐約時報》會在互動圖前面加一層說明，設計師叫它「註解層」（annotation layer）。少了這一層，圖再漂亮，讀者也只會問「這到底告訴我什麼？」

兩人其實沒有對立。Cairo 的分層也是先給摘要，只是他更在意後面幾層；Grimwade 提醒的是，多數讀者停在第一層，所以第一層要自己講得完。他還給了一個做法：先用鉛筆畫草圖定結構，不要一開始就在繪圖軟體裡畫一個框、把大插圖放中間，再讓其他東西繞著它排。

## 後來的實驗支持哪些、修正哪些

書裡這些主張，後來有幾條被實驗檢驗過：

- **長條比泡泡準。** 有證據，但有條件。[Cleveland & McGill 的排序實驗](/posts/design/2026-12-10-infographic-cleveland-mcgill-heer-bostock)與後來的重做都顯示，讀者要估出精確比例時，位置和長度比面積準；任務換成找最大值或看相關，排序就會變。Cairo 的「比較各州失業率」正好在成立的範圍內。
- **美能幫助記憶。** 只對一半。[Bateman 2010 的插畫圖表實驗](/posts/design/2026-12-10-infographic-bateman-useful-junk)發現插畫版事後記得比較多；2023 年別的團隊重做四次，長期記憶的優勢在線上表單版消失了。[Borkin 的記憶度研究](/posts/design/2026-12-10-infographic-borkin-memorability)則顯示，好記不等於看得懂。美排在功能之後這個順序沒被推翻，「美幫助記憶」要打折。
- **讓讀者往下探索。** 讀者多半不會去點。[捲動、點擊和靜態圖的比較](/posts/design/2026-12-10-infographic-scroll-click-static)整理了這方面的實驗和點擊紀錄；書中專訪過的 Gregor Aisch 後來也提醒，重要內容不要藏在點擊之後。這比較接近 Grimwade：最外層要自己講得完。
- **具象會把資料講得太幼稚。** Cairo 自己是 2021 年一篇人形圖示實驗的共同作者。[Burns 等人](/posts/design/2026-12-10-infographic-neurath-isotype)比較人形圖示版和幾何形狀版的資訊圖表，讀者讀數字、看出結論的準確度沒有差別。這個實驗量的是讀得準不準，不是讀者會不會覺得被小看；至少在讀取準確度上，人形圖示不會讓資料變難讀。

「多放 10%」和三層結構，作者自己說沒有科學效度，目前也沒有實驗直接檢驗過。

## Cairo 後來把「真實」排在前面

四年後出版的《[The Truthful Art](/posts/design/2026-12-10-infographic-cairo-truthful-art)》裡，Cairo 列出好圖的五個特質：真實、有功能、美、有洞見、讓人更明白（見他 2014 年的[部落格](http://thefunctionalart.blogspot.com/2014/09/a-truthful-art.html)）。2016 年[受訪時](https://infogram.com/blog/interview-alberto-cairo-and-the-truthful-art/)他說，講真實的書本來應該先寫，追求真實「比什麼都重要」：媒體上每天都有推論錯誤，「這些錯我自己每一個都犯過」。2022 年他在下一本書的[草稿](http://thefunctionalart.blogspot.com/2022/11/idealism-and-pragmatism-in-visualization.html)裡再往前走一步：清楚、有效率不是圖本身的性質，要看「真實的人能不能讀懂、學到東西或覺得享受」。

對做圖的人來說，這兩點加在一起就是：功能之前還有一關，資料和推論要站得住；功能之後的選擇，以讀者實際讀不讀得懂為準。

## 這本書今天還值不值得讀

值得讀，可以先讀免費的部分。導論、第 1 章和第 4 章大部分都公開，全書的主張和用法都在裡面；想知道「功能」指什麼，看第 1 章 Ridley 的例子就夠了。

它的時代痕跡也很明顯。Kosara 的書評指出例子多半是印刷圖表，互動的案例停在 2010 年前後。書末十篇專訪是 Kosara 特別推薦的部分：Grimwade、《國家地理》、《紐約時報》等團隊都附上草稿和過程，他認為做圖的過程在這一行一向很少被重視。公開的只有 Grimwade 一篇，其他要買書才讀得到。

視覺化輪最適合當成討論用的詞彙。設計者和編輯爭論「這張圖太花」「這張圖太硬」時，可以改說「裝飾放太多了」「資料放太少了」。Cairo 說過這些法則沒有科學效度，所以輪子上的位置是設計者的判斷，不是量出來的數字。

## 先寫功能，再決定要多美

做一張圖之前，要先決定它是要被點開、被記住還是被看懂（見[系列總覽](/posts/design/2026-12-10-infographic-design-series-intro)與〈[被點開、被記住、被看懂是三件事](/posts/design/2026-12-10-infographic-click-remember-understand)〉）。決定之後，照 Cairo 的做法可以排成五步：

1. **寫一句功能。** 用動詞寫讀者拿這張圖要做什麼：「比較各州失業率高低」「檢查生育率是不是在收斂」「找到自己那一州的議員」。寫不出動詞，就還沒到選圖的時候。
2. **用功能刪圖型。** 做不到這件事的圖先刪掉。要比高低，就刪掉靠面積或角度表示大小的圖，像圓餅圖、甜甜圈圖、泡泡圖（見〈[圓餅、3D 與面積圖示錯在哪](/posts/design/2026-12-10-infographic-pie-3d-area)〉）；要看兩個數字的關係，就刪掉一州一個小圖示的地圖。剩下的不只一種，這是正常的。
3. **依讀者決定裝飾和資料量。** 讀者是誰、在哪裡讀，決定要放多少裝飾、多少資料、用不用少見的圖型。把你對讀者的假設寫下來，就像 Cairo 坦白營收圖和散佈圖背後的假設不同。
4. **第一層自己要講得完。** 不管後面有幾層，最外層的標題、數字、標註要能單獨回答第 1 步那句話。
5. **最後才加美。** 每加一個裝飾，問它佔掉的空間能不能拿來多講一件事；圖型越少見，說明寫越多。

在這之前還有 Cairo 後來補上的那一關：資料和推論站得住嗎？Ridley 那張圖的問題，換個角度看也是這一關：一條全球平均線，撐不起作者講的那件事。

## 今晚就能做的事

打開你最近做的一張圖，在旁邊寫一句「讀者拿它要＿＿＿」，空格只能填動詞開頭的一句話，例如「找出哪個月流失率最高」。接著問兩個問題：這張圖做得到這件事嗎？圖上哪一塊不是在幫讀者做這件事？做不到就換圖型；有一塊沒在幫忙，就縮小或刪掉，把空出來的位置寫一句標註。

## 參考資料

- Cairo, A. (2012). *The Functional Art: An Introduction to Information Graphics and Visualization*. New Riders. [官方樣章 PDF](https://ptgmedia.pearsoncmg.com/images/9780321834737/samplepages/0321834739.pdf)（目錄、導論、第 1 章、Profile 1 John Grimwade）
- Cairo, A. (2012-10-03). [The Infographics Complexity Challenge: Presentation and Exploration](https://www.peachpit.com/articles/article.aspx?p=1945331)（Peachpit 刊出的第 4 章大部分）
- Cairo, A., & Aldrich-Ruenzel, N. (2012-10-16). [Author Talk: Alberto Cairo on the Functional Art of Infographics (Podcast Transcript)](https://www.peachpit.com/articles/article.aspx?p=1951176)
- Cairo, A. (2012-10-26). [Read more pages of "The Functional Art" for free](http://thefunctionalart.blogspot.com/2012/10/read-more-pages-of-functional-art-for.html)
- Cairo, A. (2014-09). [A Truthful Art](http://thefunctionalart.blogspot.com/2014/09/a-truthful-art.html)
- Veloso, T. (2016). [Interview: Alberto Cairo and The Truthful Art](https://infogram.com/blog/interview-alberto-cairo-and-the-truthful-art/)（Infogram 轉載 Visualoop 訪談）
- Cairo, A. (2022-11-28). [Idealism and pragmatism in visualization](http://thefunctionalart.blogspot.com/2022/11/idealism-and-pragmatism-in-visualization.html)（《The Art of Insight》早期草稿）
- Kosara, R. (2012-10-09). [Review: Alberto Cairo, The Functional Art](https://eagereyes.org/blog/2012/review-alberto-cairo-functional-art). eagereyes.
- Few, S. (2012-09-27). [Here at Last, "The Functional Art"](https://www.perceptualedge.com/blog/?p=1356). Perceptual Edge.
- [《不只是美：信息图表设计原理与经典案例》書目](https://book.douban.com/subject/26289656/)（簡體中文版，罗辉、李丽华译，人民邮电出版社 2014）
- 站上相關文章：[資訊圖表設計：系列總覽](/posts/design/2026-12-10-infographic-design-series-intro)、[被點開、被記住、被看懂是三件事](/posts/design/2026-12-10-infographic-click-remember-understand)、[「位置比角度準」怎麼量出來的](/posts/design/2026-12-10-infographic-cleveland-mcgill-heer-bostock)、[裝飾圖表比較好記嗎](/posts/design/2026-12-10-infographic-bateman-useful-junk)、[好記的圖長什麼樣](/posts/design/2026-12-10-infographic-borkin-memorability)、[捲動、點擊，還是一張靜態圖](/posts/design/2026-12-10-infographic-scroll-click-static)、[象形圖為什麼是一排小人](/posts/design/2026-12-10-infographic-neurath-isotype)

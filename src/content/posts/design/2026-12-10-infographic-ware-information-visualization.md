---
title: "設計規則背後的視覺科學要懂到哪裡：Ware《Information Visualization》的視覺查詢、前注意、顏色通道與模式感知，加上 4 版 2020 更新了什麼"
date: 2026-12-10
category: design
type: deep-dive
tags: [visualization, infographic, reading-guide, book, cognition, color]
lang: zh-TW
series:
  name: "資訊圖表設計"
  order: 10
tldr: "Ware 把設計規則接回視覺科學：讀者帶著一個視覺查詢在看圖，前注意特徵決定哪個記號先跳出來，亮度通道承載形狀、色相負責分區，模式感知讓成群與結構浮現。4 版 2020 新增「Designing for Perception」一章並更新地圖導航、模式感知與學得特徵階層；設計師要懂的是用這幾個機制預測讀者先看到什麼、能不能讀出模式，不必從頭讀完整本神經科學。"
description: "導讀 Colin Ware 的《Information Visualization: Perception for Design》（2000 初版、2020 四版）：視覺查詢、前注意與視覺顯著性、顏色通道與色階、模式感知、4 版新增的設計章節與更新重點，對照 Brooks 書評與後來的視覺化研究，整理設計師該讀到什麼程度。"
---

> :globe: [English version](/posts/design/2026-12-10-infographic-ware-information-visualization-en)

Colin Ware 是新罕布夏大學（University of New Hampshire）資料視覺化研究實驗室主任。他取得多倫多大學知覺心理學博士，也有滑鐵盧大學電腦科學碩士。他發表過大量論文，長年投入海洋測繪的三維視覺化；他的洋流視覺化作品也曾在美國史密森尼自然史博物館展出。2000 年他在 Morgan Kaufmann 出版《[Information Visualization: Perception for Design](https://shop.elsevier.com/books/information-visualization/ware/978-0-12-812875-6)》。這本書的野心寫在副標題裡：把視覺心理學整理成設計資訊顯示時可以遵循的原則，而非一本美感指南。2020 年的第 4 版由 Elsevier 出版。

這篇沒有讀全書。二手材料導讀只談書的核心主張與它引起的討論，不假裝讀過每一章。主要根據四類公開材料。第一，Ware 本人公開的論文、演講資料與網站。論文有[視覺查詢論文](https://scholars.unh.edu/ccom/163/)、[單變量地圖色階的實驗](https://vislab-ccom.unh.edu/pdfs/ColorSequences.pdf)與合寫的[彩虹色階評論](https://doi.org/10.1109/MCG.2023.3246111)。演講有[英屬哥倫比亞大學的介紹](https://www.cs.ubc.ca/sites/default/files/events/20130307_pwias_talk_colin_ware_-_low_res..pdf)，另外有 [Visual Thinking Design Patterns 網站](https://vislab-ccom.unh.edu/VTDP_web_pages/VTDP_HomePage.html)。第二，出版社公開的[二版試閱檔](https://api.pageplace.de/preview/DT0400.9780080478494_A23516753/preview-9780080478494_A23516753.pdf)與[四版書頁](https://www.educate.elsevier.com/book/details/9780128128756)。第三，Terrence Brooks 的[初版書評](http://faculty.washington.edu/tabrooks/Documents/wareReview.htm)。第四，系列研究筆記裡已讀過全文的後續視覺化研究。以下聚焦與設計最直接相關的三個機制：前注意與視覺顯著性、顏色通道、模式感知，以及四版更新了哪些地方。

讀完你能做的一件事，是用視覺查詢、前注意特徵、亮度與色相通道、模式感知這幾個概念，說出自己為什麼這樣排版、配色、強調。你也會知道什麼時候該翻書查原理，什麼時候該回到後來的實驗；因為這本書是整理與推導，不是每一條都做過實驗。

## 這本書的主張：先講眼睛怎麼工作，再談圖要怎麼畫

出版社公開的第 2 版試閱前言把全書的寫法講得很白：每一章都是先描述人類視覺的某個面向，再把它應用到視覺化的一個問題上。作者原話是「the pattern for each chapter is first to describe some aspect of human vision and then to apply this information to some problem in visualization」。他又說讀者可以照需要跳章查，缺的背景再查索引。這句話也解釋了這本書為什麼厚：它同時是一本視覺科學導論和一本設計手冊。

另一個獨立來源也對得上同一件事。Brooks 的第 1 版書評說，Ware 最大的貢獻是「suggesting strategies for effective information presentation based on empirical results」。意思是從實證結果推導出有效的資訊呈現策略。他認為這本書整理了太多領域，從眼睛的構造、前注意處理、色彩到統計圖、地圖、流程圖與三維導覽。最精彩的部分則是 Ware 把研究文獻彙整成一條條設計建議。這篇導讀引用的就是這個核心主張：設計規則要有知覺層面的理由，而理由要能被後來的實驗檢驗。

第 4 版出版社簡介也延續同一個方向。它說新版讓「perceptual lessons」更容易套到設計決策上，並新增一章 Designing for Perception。這一章專門搭起個別知覺原則與實際設計決定之間的橋。換句話說，到了第 4 版，Ware 自己也知道讀者的困難不在缺少原則，而在不知道手上這個設計決定該對應哪一條、該怎麼取捨。

## 視覺查詢：讀者不是先看完整張圖，是帶著問題去找答案

Ware 在 2005 年的論文裡把核心模型講得很直接。他指出，我們腦中並沒有世界的完整視覺模型。從一次注視到下一個注視，我們保留的東西很少。所謂看到豐富的細節，靠的是眼睛快速移動、隨時取樣。接著是整篇最重要的一句：「What we see at any given instant in time is determined by what we are trying to accomplish.」他舉的例子很日常：要走過人群時，你看到的是空隙；要找朋友時，你看到的是臉。他因此把看的過程描述成一串「視覺查詢」：大腦針對手上的任務形成一個視覺查詢，再執行視覺搜尋來回答它。

這個模型在後來的演講與網站裡變成更具體的工具。2013 年演講介紹把「視覺思考演算法」定義成一種用簡單虛擬碼描述人與電腦對話的方式。目的是支援「該用哪種視覺化方法」的設計決定。兩個核心元件是視覺查詢與「認知動作」（epistemic actions，為了取得更多資訊而做的動作，例如縮放、篩選、把游標移過去）。Ware 的 [Visual Thinking Design Patterns 網站](https://vislab-ccom.unh.edu/VTDP_web_pages/VTDP_HomePage.html)說，這套模式從第 3 版的視覺思考演算法發展而來。它用來描述互動資料視覺化被當成認知工具時，人與機器一起跑的是什麼流程。網站並把流程的第一步寫成：先看任務是什麼、資料有什麼，再把任務和資料對到有效的視覺化技巧。

放到做圖上，設計的起點要先問「讀者帶著什麼視覺查詢進來」，再問「這份資料可以畫成什麼圖」。一張彰化雨量站的地圖，有人看圖是為了找「我家附近今天會不會下大雨」，有人是想比較整週哪一天最濕。同一個畫面要回答的查詢不同，該讓什麼先跳出來、要保留哪些標籤，就跟著不同。這也跟系列另一篇〈[先寫讀者要做的判斷，再選形式](/posts/design/2026-12-10-infographic-task-before-form)〉接得上：先寫出查詢，再選形式與強調手法。

## 前注意、顏色通道、模式感知：三種機制與它們對應的設計動作

前注意與視覺顯著性是這本書最常被引用的部分。第 2 版試閱前言說，視覺注意像探照燈，而大腦把看到的影像並行拆成顏色、形狀、運動等元素。前注意處理的理論被拿來處理「怎麼讓一個資料物件和其他物件區分開」這個關鍵問題。這個理論也用來決定哪些東西該被看成同一組、哪些該被分開。應用包含快速理解的顯示、資訊編碼、用紋理編碼資料、符號設計等。Brooks 的書評也把前注意處理列為書中強項，說 Ware 把研究文獻整理成關於視覺干擾與前注意特徵的建議。這套說法的設計動作很具體。要讓某個記號或模式一眼跳出來，就讓它在一種前注意特徵上和周圍不同。如果目標必須同時靠顏色與形狀才分得出來，讀者就得多花時間一個一個找。

Brooks 稱第 1 版的顏色章為全書最令人印象深刻的一章。第 2 版前言說，顏色章從受器與三色視覺講起，談對立過程理論。顏色章也把亮度與色度（luminance and chrominance）連到色彩編碼、地圖的假彩色色階、離散資料配色。Ware 自己 1988 年那篇色階論文把問題拆成兩種地圖資訊：度量資訊是每個點的量值，形式資訊是表面的形狀與結構。他的理論預測光譜式色階適合傳達量值，因為同時對比的效果較小。大腦偏好經由亮度通道取得形狀資訊，所以灰階適合傳達形式，讀值則較弱。實驗測試五種色階後發現，同時對比確實是讀圖的大錯源，形式假設則只得到部分支持。這告訴設計師一件事：顏色不是一個通道，亮度和色相各管不同工作。要讓形狀與高低起伏被看見，亮度階調不能亂跳；色相則適合把類別分區。

模式感知則是從「元素」走到「結構」。第 2 版前言描述，視覺系統會把世界切成不同區域、找出連結、結構與典型物件。這些過程再轉成資訊顯示的設計原則；應用的例子包含讓資料中的模式能被看見、版面配置、節點連線圖和分層顯示。第 4 版出版社簡介也說，新版更新了模式感知的神經科學與地圖導航的認知神經科學。它也納入「學得特徵的階層」（hierarchy of learned patterns）。這部分對設計的意義是：讀者通常先看到一整片形狀、群組或趨勢，再回頭細看每個數字。如果圖上的紋理、間距或分層讓該浮現的模式散掉，讀者就得用注意力硬拼。Brooks 的書評提到 Ware 與 Tufte 關於 chartjunk 的對話。Tufte 認為紋理可能是多餘裝飾；Ware 則從知覺立場指出紋理讓一個平面成為可辨識的表面，不能一概當成垃圾。這段分歧正好說明這本書的立場：裝飾與資訊的分界，要看那個視覺特徵有沒有幫讀者看到結構。

| 機制 | 書的核心說法（依公開材料整理） | 設計時問自己 |
|---|---|---|
| 前注意與視覺顯著性 | 視覺系統並行拆出顏色、形狀、運動等特徵；前注意處理決定哪個物件先被區分出來 | 讀者要一眼找到的目標，是不是只靠一種特徵就和周圍不同？ |
| 顏色通道 | 亮度與色度是不同通道；亮度承載形狀與形式，色相適合分區與類別編碼 | 把圖轉成灰階後，形狀和重點還在嗎？色覺障礙讀者還分得開嗎？ |
| 模式感知 | 視覺系統會分段、找連結、形成典型物件；紋理與分層能讓結構浮現 | 讀者先看到的整體形狀，是不是我要他看到的模式？ |

## 後來的研究補了什麼：機制留下來，具體規則被修正

Ware 的模型很有解釋力。後來的視覺化研究讓幾個地方變得更細，也更提醒讀者不要把書裡的清單當成不可變的定律。

**「前注意」不是完全不用注意力。** [Healey 與 Enns 2012 年的綜述](http://web.archive.org/web/2020/http://www.csc.ncsu.edu/faculty/healey/download/tvcg.12a.pdf)回顧這個詞的用法後寫道，現在知道注意力在視覺早期階段就扮演關鍵角色。「preattentive」仍被沿用，因為它直覺地抓到快速與容易的意思。他們把大約 200 到 250 毫秒內能在大範圍多元素顯示中完成的任務視為前注意。他們也指出，需要組合多個特徵的目標（conjunction target）不能前注意地偵測，讀者必須做費時的序列搜尋。這跟 Ware 的實務建議一致：要跳出就靠單一特徵。理由要說準：某些簡單特徵的搜尋又快又並行，並不表示視覺前注意完全不需要注意力。

**哪種強調最醒目，沒有固定排名。** 近年的眼動研究顯示，模糊與對比（blur/focus）最顯眼，顏色反而最不顯眼（[Mairena 等人的研究](https://hci.usask.ca/wp-content/cache/mendeley-file-cache/668cb985-b192-30ca-84de-31114a9bce59.pdf)）。[Lee 等 2026 年的研究](https://hcil.snu.ac.kr/cms/uploads/Revisiting_Channel_Effectiveness_d6e6bb01a8.pdf)則發現色相與面積的跳出率最高。[Amzir 2025 年手錶顯示的實驗](https://elib.uni-stuttgart.de/server/api/core/bitstreams/e193f75f-d3ed-4ce7-8ef8-f4308e15e403/content)又顯示運動與顏色最好、面積最差。這些結果彼此衝突，可能因為強度設定、圖型、曝光時間不同。實務上的教訓是：Ware 提供的是特徵清單與機制，不是「顏色一定比大小有效」的排名；強調效果有強度曲線，要自己測。

**顏色通道的結論被保留下來，色階與類別色的規則則改了。** [Liu 與 Heer 2018 年](https://idl.cs.washington.edu/files/2018-QuantitativeColor-CHI.pdf)發現讀數值時樸素的彩虹色階表現最差，viridis 最準。[Reda 與 Szafir 2021 年](https://scholarworks.indianapolis.iu.edu/bitstream/1805/28432/1/Reda2020Rainbows.pdf)則發現跨越多種可命名顏色的色階，在需要辨識區段的推論任務上反而有優勢。最值得注意的是 Ware 自己也加入這場修正。他與 Stone、Szafir 在[2023 年的文章](https://repository.library.noaa.gov/view/noaa/58953/noaa_58953_DS1.pdf)坦承「experimental evidence on the rainbow's utility is mixed」。反方三個理由（亮度不單調、知覺不均勻、把資料切出不真實的色帶）仍然成立，尤其是經典彩虹與色覺障礙者使用時最糟。他們也指出很多問題可以用更好的設計減輕，某些任務下色相帶來的分區反而有幫助。他寫道「many of the problems with rainbows can be mitigated through better design」。

**類別色與色覺障礙沒有單一通則。** [Tseng 等人的實驗](https://arxiv.org/pdf/2303.15583)顯示散佈圖的類別色準確率隨類別數從 96.4% 降到 86.6%；超過七類時表現仍相對高，色盤排名也會隨類別數變動。

色覺障礙的統計也提醒設計不能只靠色相。[Crameri 等人關於科學色彩誤用的文章](https://www.nature.com/articles/s41467-020-19160-7.pdf)指出約 8% 男性、0.5% 女性有色覺缺陷。這些都支持 Ware 的通道區分，卻不支持把「類別色不超過幾種」「彩虹一律禁用」當成沒有條件的鐵律。

**模式與色彩還受讀者先備知識影響。** [Schloss 2025 年的綜述](https://par.nsf.gov/servlets/purl/10648638)整理知覺與認知基礎時提到，讀者有「深色代表更多」的預設，也受顏色語意聯想影響。這補上了 Ware 以視覺通道為主的解釋。第 4 版提到更新「學得特徵的階層」，也反映同樣方向：專家看圖會把熟悉的模式當成一個整體，新手卻還在找單一元素。對設計者的意思是，同一張圖給專家和一般讀者看，前注意的單位可能不同。

## 2020 年 4 版改了什麼，今天值不值得讀

第 4 版目錄有十二章。依 Bookcurl 書店的目錄，前半依序是資料視覺化科學基礎、環境與光學、亮度對比與顏色。接著是視覺顯著性與找資訊、靜態與動態模式、空間知覺。後半是視覺物件與資料物件、用圖像敘事與解釋、與視覺化互動、視覺思考過程，最後是新增的第十二章「Designing for Perception」。附錄還包含 Guidelines。出版社簡介列出的更新重點有三塊：地圖與導航的認知神經科學、模式感知的神經科學、學得特徵的階層。簡介同時強調新版更方便把知覺原則套到設計決定，並有超過四百張全彩插圖。

和 2000 年初版相比，書長到 560 頁，中間經過兩次改版；第 4 版主要是把研究更新與設計橋接補齊。

今天值不值得讀？值得，方式要對。Brooks 2000 年的書評就提醒，這本書在前段章節從光的物理、眼睛構造講起。對想直接拿去用的讀者來說，有些科學段落公式直接冒出來，沒有給一般讀者足夠的鋪陳，可能讀得很吃力。他認為最適合的方式其實是把它當查閱用的參考書，需要哪個知覺原則再去翻那一章。到了第 4 版，這個定位更明顯。五百多頁的份量不適合從第一頁背到最後一頁，分章查詢卻很好用。想改配色查顏色章與色階原則，想讓重點跳出查視覺顯著性章，想調版面與分組查模式感知章。想知道整個設計流程怎麼對到視覺思考，查最後的設計章與模式網站。

另外要記得三個閱讀限制。第一，這是一本英文教科書，沒有查到繁中譯本，書裡談的實驗也以視覺科學與心理物理學為主，不是商業圖表暢銷書。第二，書是作者整理與推導的結果，有實證傳統撐腰，書齡卻跨了二十年。具體規則的效力要看後來的重做與修正，像彩虹色階、類別色上限、強調效果排名都已不是一句話可以定案。第三，它教的是機制與原理，而不是一份能直接丟給工具的檢查清單；要寫進團隊規範或 agent skill，還得把每個主張標上證據強弱。

## 回答系列的問題：設計師要懂到哪裡才算夠

這個系列一直問同一件事：一條設計規則背後是實驗、業界共識，還是作者主張？Ware 這本書補的是「為什麼」這一層。他的答案是，設計師不必自己去做視覺神經科學；至少要懂到能預測讀者的視覺查詢怎麼跑。要預測什麼？什麼特徵會先跳出來、讀者會把哪些東西看成一組、亮度與色相各自能不能承載他要讀的形狀與類別。還有，哪些結構會在模式感知裡浮現。懂了這些，你就能反過來檢查自己的設計決定，而不是說「我覺得這樣比較好」。這也是〈[「位置比角度準」怎麼量出來的](/posts/design/2026-12-10-infographic-cleveland-mcgill-heer-bostock)〉之外另一條路：重點在問讀者的眼睛在找什麼、哪個機制讓答案好找，不在替通道排準確度。

對要寫 agent skill 的人來說，這本書給的是「附理由的規則」的範例，而非可以直接抄的規則表。像「重要目標用一種前注意特徵和周圍拉開差距」、「形狀同時靠亮度分開」與「縮成小圖仍看得出模式」。這些都能寫成檢查問題，也能附上用哪個知覺機制解釋。至於「彩虹一律禁用」「類別色最多七種」這種結論，就要回到 2018 到 2026 的研究看條件。系列另一篇〈[讓重點跳出來：聚焦勝過去雜訊](/posts/design/2026-12-10-infographic-focus-over-declutter)〉和〈[配色的五個決定](/posts/design/2026-12-10-infographic-color-decisions)〉處理的是相同問題在實證上的結果。Ware 的書則讓你理解那些結果為什麼會出現。

## 今晚就能做的事

挑一張你最近做的圖，先不要改它，做三個小檢查。

第一，替它寫出一個視覺查詢：用一句話寫「讀者進來最想找什麼」。例如「想知道哪一區的成長率最高」或「想知道這家公司哪一年開始虧損」。寫完後把圖縮小或瞇眼看一秒，問自己：那個答案的形狀或記號有沒有在第一眼就和旁邊分開。如果沒有，是因為它必須靠兩種特徵一起才認得出來嗎？那就把它改成單一特徵的差異，或直接加上標籤與指引。

第二，把圖轉成灰階再看一次。如果原本靠色相分開的類別或重點，在灰階裡糊在一起，表示亮度通道沒幫上忙；用不同的明度、形狀或直接標籤補上。這一步同時幫你看見色覺障礙讀者會遇到什麼。

第三，把你要強調的那個模式用一句話說出來，然後檢查整張圖的紋理、框線與分層有沒有把它切碎或淹沒。如果讀者先看到的是背景紋理而不是你要的趨勢，就把背景的視覺顯著性降下來。

最後，如果你正把一條圖表規則寫進自己的檢查清單或 agent skill，在規則旁邊加一行「知覺理由」。再標上「有實驗」「作者主張」或「後來的重做有爭議」。說得出理由，你才知道什麼時候可以例外。

## 參考資料

- [Colin Ware, *Information Visualization: Perception for Design*, 4th ed.（Elsevier，2020；書目與簡介）](https://shop.elsevier.com/books/information-visualization/ware/978-0-12-812875-6)
- [Elsevier Educate：Information Visualization, Edition 4 書頁（新增章節與全彩插圖說明）](https://www.educate.elsevier.com/book/details/9780128128756)
- [University of New Hampshire Scholars Repository：Information Visualization: Perception for Design, 4th ed. 書目紀錄](https://scholars.unh.edu/ccom/1624)
- [Books 書店：Information Visualization 第 4 版目錄](https://bookcurl.com/products/information-visualization-9780128128756)
- [出版社公開的第 2 版試閱檔（含前言與各章導覽）](https://api.pageplace.de/preview/DT0400.9780080478494_A23516753/preview-9780080478494_A23516753.pdf)
- [Colin Ware, Visual Queries: The Foundation of Visual Thinking（2005）](https://scholars.unh.edu/ccom/163/)
- [Colin Ware, Visual Queries: The Foundation of Visual Thinking（公開 PDF）](https://iwm-tuebingen.de/workshops/visual_artifacts/downloads/abstracts/ware.pdf)
- [Colin Ware, Color Sequences for Univariate Maps: Theory, Experiments, and Principles（IEEE CG&A，1988）](https://vislab-ccom.unh.edu/pdfs/ColorSequences.pdf)
- [Colin Ware, Visual Thinking Algorithms（UBC 演講介紹，2013）](https://www.cs.ubc.ca/sites/default/files/events/20130307_pwias_talk_colin_ware_-_low_res..pdf)
- [Visual Thinking Design Patterns 網站（Colin Ware）](https://vislab-ccom.unh.edu/VTDP_web_pages/VTDP_HomePage.html)
- [Ware, Stone, Szafir & Rhyne, Rainbow Colormaps Are Not All Bad（IEEE CG&A，2023）](https://repository.library.noaa.gov/view/noaa/58953/noaa_58953_DS1.pdf)
- [Terrence A. Brooks, Book review: Information visualization: Perception for design, by Colin Ware（JASIS，2000）](http://faculty.washington.edu/tabrooks/Documents/wareReview.htm)
- [Healey & Enns, Attention and Visual Memory in Visualization and Computer Graphics（IEEE TVCG，2012）](http://web.archive.org/web/2020/http://www.csc.ncsu.edu/faculty/healey/download/tvcg.12a.pdf)
- [Mairena, Dechant, Gutwin & Cockburn, A Baseline Study of Emphasis Effects in Information Visualization](https://hci.usask.ca/wp-content/cache/mendeley-file-cache/668cb985-b192-30ca-84de-31114a9bce59.pdf)
- [Lee, Park, Chang & Seo, Revisiting Channel Effectiveness（IEEE TVCG，2026）](https://hcil.snu.ac.kr/cms/uploads/Revisiting_Channel_Effectiveness_d6e6bb01a8.pdf)
- [Amzir, Assessing the Use of Pre-attentive Visual Variables for Micro Visualization while in Motion（學士論文，2025）](https://elib.uni-stuttgart.de/server/api/core/bitstreams/e193f75f-d3ed-4ce7-8ef8-f4308e15e403/content)
- [Liu & Heer, Somewhere Over the Rainbow: Quantitative Color Encodings（CHI，2018）](https://idl.cs.washington.edu/files/2018-QuantitativeColor-CHI.pdf)
- [Reda & Szafir, Rainbows Revisited（IEEE TVCG，2021）](https://scholarworks.indianapolis.iu.edu/bitstream/1805/28432/1/Reda2020Rainbows.pdf)
- [Tseng, Quadri, Wang & Szafir, Measuring Categorical Perception in Color-Coded Scatterplots（CHI，2023）](https://arxiv.org/pdf/2303.15583)
- [Crameri, Shephard & Heron, The misuse of colour in science communication（Nature Communications，2020）](https://www.nature.com/articles/s41467-020-19160-7.pdf)
- [Schloss, Perceptual and Cognitive Foundations of Information Visualization（Annual Review of Vision Science，2025）](https://par.nsf.gov/servlets/purl/10648638)
- [系列文章：先寫讀者要做的判斷，再選形式](/posts/design/2026-12-10-infographic-task-before-form)
- [系列文章：「位置比角度準」怎麼量出來的](/posts/design/2026-12-10-infographic-cleveland-mcgill-heer-bostock)
- [系列文章：讓重點跳出來：聚焦勝過去雜訊](/posts/design/2026-12-10-infographic-focus-over-declutter)
- [系列文章：配色的五個決定](/posts/design/2026-12-10-infographic-color-decisions)

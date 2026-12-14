---
title: "象形圖為什麼是一排小人：Neurath《International Picture Language》的規則、transformer 的工作，與 IZOSTAT 和民國統計圖"
date: 2026-12-10
category: design
type: deep-dive
tags: [infographic, visualization, reading-guide, history, statistics]
lang: zh-TW
series:
  name: "資訊圖表設計"
  order: 61
tldr: "Isotype 的核心規則是一個圖示代表固定數量、數量多就多排幾個，不放大圖示，2015 年的實驗支持這條，但疊圖示的好處只在每列四五個以內。更值得學的是 Neurath 設的 transformer：先決定圖要講哪一句、捨掉什麼，再交給設計；蘇聯 IZOSTAT 用同一套方法只報成就，說明這一步也最容易被濫用。"
description: "導讀 Otto Neurath 1936 年用 Basic English 寫的《International Picture Language》與 1930 年《Gesellschaft und Wirtschaft》的方法說明：維也納社會經濟博物館、一個圖示代表固定數量、不用面積、國家固定順序、七種顏色，以及把專家資料轉成圖的 transformer。再對照 Haroz 2015 的象形圖實驗、蘇聯 IZOSTAT 1931–1940 的轉向、民國山西 1919–1931 的統計圖，整理成檢查象形圖的三個步驟。"
---

> :globe: [English version](/posts/design/2026-12-10-infographic-neurath-isotype-en)

懶人包裡常見一排排的小人、汽車、硬幣，每個代表「一萬人」「一百萬輛」。這種畫法有一個起點。1925 年，經濟學家 [Otto Neurath](https://en.wikipedia.org/wiki/Otto_Neurath)（1882–1945）在維也納市政府支持下開了一間「社會與經濟博物館」（Gesellschafts- und Wirtschaftsmuseum in Wien）。當時的維也納由社會民主黨執政，史稱「[紅色維也納](https://en.wikipedia.org/wiki/Red_Vienna)」。博物館要做的事，[據設計史學者 Christopher Burke 的整理](https://centaur.reading.ac.uk/16340/1/IDJ-Burke2010.pdf)，包括跟市民解釋市稅花到哪裡去了：新建的公宅、結核病防治、各種福利。觀眾是工人和學生，很多人讀不下統計表。

1934 年紅色維也納結束、博物館關閉，Neurath 的團隊被迫流亡，轉到荷蘭海牙。1936 年他出了一本一百多頁的小書《[International Picture Language: The First Rules of Isotype](https://archive.org/details/internationalpic00neur)》，副標就是「Isotype 的第一批規則」。Isotype 是 International System Of TYpographic Picture Education 的縮寫，也是這套方法從此以後的名字；之前叫「維也納圖像統計法」。整本書用只有 850 個詞的 [Basic English](https://en.wikipedia.org/wiki/Basic_English) 寫成，句子很簡單，現在讀起來有點怪，但規則寫得很直白。

下面的引文都來自這本書，以及 1930 年圖冊《[Gesellschaft und Wirtschaft](https://www.digital.wienbibliothek.at/wbrobv/2295773)》（社會與經濟）卷末的兩頁方法說明。兩本都已進入公有領域，可以免費線上讀。你會拿到兩樣東西。一是一套檢查象形圖的規則；二是一個問題的答案：請別人（或 agent）把資料畫成圖時，「決定要講哪一句」該由誰負責。

## Neurath 自己說這本書要證明什麼

全書最常被引用的一句在[第 18 頁](https://archive.org/details/internationalpic00neur)，用大寫印著：

> WORDS MAKE DIVISION, PICTURES MAKE CONNECTION.

這句後來常被簡化成「文字分化，圖像團結」，拿來主張圖比文字好。Neurath 自己在前後幾頁就把範圍收回來。他寫，圖像語言「沒辦法自己把故事講完，要靠一般語言的文字幫忙」。它「不跟一般語言競爭，只在很窄的範圍裡幫忙」（第 16–20 頁）。所以他的主張比口號小得多：**數量的比較、事物之間的關係，用一套固定規則畫成圖，任何國家、任何教育程度的人都能先看懂大概。**

第二個主張藏在第 8 頁，也是這本書今天最值得讀的地方：

> Turning the statements of science into pictures is frequently a delicate business, and it is not the work of a man of science or of a designer.

把科學的陳述變成圖，不是科學家的工作，也不是設計師的工作。這一步他取了專門的名字，叫 transformation（轉換）。

## Isotype 的規則：一個圖示代表固定數量

![荷蘭一面照 Isotype 規則做的磁磚圖表：紅色人形每個代表 100 人，平底船、拖船每個代表 2 艘，數量多就多排幾個同樣大小的圖示](https://upload.wikimedia.org/wikipedia/commons/thumb/6/63/Isotype-neurath.jpg/960px-Isotype-neurath.jpg)

*照 Isotype 規則做的圖表：一個人形＝100 人、一艘船＝2 艘。照片：Gastev，[Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Isotype-neurath.jpg)，CC BY 2.0。*

書裡寫的是「number fact pictures」（數量圖）的第一條規則（[第 73 頁](https://archive.org/details/internationalpic00neur)）：

> A sign is representative of a certain amount of things ; a greater number of signs is representative of a greater amount of things.

一個圖示代表固定的數量，數量多就多放幾個圖示。他反對的是當時書上常見的畫法：一個高的人站在一個矮的人旁邊，代表兩國人口。讀者該比高度、寬度，還是要想成身體、比體重？圖沒有回答。他挖苦說，畫這張圖的人自己也知道，所以「在旁邊另外寫上了數字！」（第 74 頁）。

同樣的理由，Isotype 不用大小不同的正方形和圓。眼睛看得出一條線是另一條的三倍長，但「完全沒辦法這麼準地比較面積」，只看得出哪個大（[第 91 頁](https://archive.org/details/internationalpic00neur)）。這個判斷在半世紀後有了實驗，見〈[「位置比角度準」怎麼量出來的](/posts/design/2026-12-10-infographic-cleveland-mcgill-heer-bostock)〉。

其他規則都繞著「讓讀者一眼看出一句話」打轉：

- **一眼、兩眼、三眼。** 「第一眼看到最重要的事，第二眼看到次要的，第三眼看到細節，第四眼什麼也沒有。」換成可以檢查的說法：讓沒看過的人先看幾秒，他應該說得出主要結論。多給一點時間，他會找到次要的比較和細節；再看下去，就不該還冒出新東西。如果他一直找到新東西，表示圖塞太多（[第 27 頁](https://archive.org/details/internationalpic00neur)）。
- **單位取整數，圖示不要太多。** 〈世界人口〉一張用一個人形代表 1 億人，全圖約 20 個人形，分類通常不超過五、六種（第 78 頁）。圖的排法要讓一句好記的話跳出來，例如「三分之一是白人，三分之一是黃種人，其他都比較少」，所以排成三行。
- **國家照地圖固定順序排，不照大小排。** 這條跟今天多數圖表建議相反。Neurath 的理由是，照大小排的話，每張圖看起來都一樣，都是由多排到少的一道斜坡（原文 a falling amount），讀者記住的只有國名順序。地區順序固定之後，每種商品會有自己認得出來的形狀，他稱為「臉」（第 84–85 頁）。他舉布料當例子：棉的圖示集中在北美那一列，麻集中在蘇聯，天然絲幾乎全在遠東，人造絲分在北美和歐洲。看熟地區順序之後，只看圖示堆在哪幾列，就認得出是哪一種布料。
- **顏色只有七種，黑白影印也要看得懂**（第 42–45 頁）。
- **圖示像字母。** 要簡單到能排成一行、看一整排也不會累；「人」這個圖示不代表某個特定的人（第 32–33 頁）。圖示可以組合：煤放在工人胸前是礦工，咖啡放在船上是出口，只畫外框的船是進口（第 52–57 頁）。

![Neurath 書中的路標提案：左頁是方形牌與三角警告牌，右頁畫出牌子在靠右行駛改成靠左行駛的路段要放在哪裡](https://upload.wikimedia.org/wikipedia/commons/thumb/d/da/Basic_by_Isotype.jpg/960px-Basic_by_Isotype.jpg)

*書中第 38–39 頁的圖 10、11：在靠右改靠左行駛的地方，用圖示提醒不懂當地語言的駕駛。照片：V&A 展出書頁，[Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Basic_by_Isotype.jpg)，公有領域。*

Isotype 也不只畫統計。書裡有旅館電梯、郵局窗口、電話亭的說明圖，上面這組路標也是。統計圖是它最有系統、也最常被模仿的一部分。

## transformer：夾在專家和設計師之間的人

把資料轉成圖的那個人，Neurath 的團隊叫他 transformer（轉換者）。第 31 頁列了做一張 Isotype 圖要哪些人：科學家、「教師（transformator）」，以及懂設計、上色、印刷、裱貼的人。書前的說明寫得更具體：Marie Reidemeister「整理材料、做轉換」，[Gerd Arntz](https://en.wikipedia.org/wiki/Gerd_Arntz) 等人設計圖示、畫圖（第 10 頁）。Reidemeister 1941 年嫁給 Neurath，成為 [Marie Neurath](https://en.wikipedia.org/wiki/Marie_Neurath)。[Burke 指出](https://centaur.reading.ac.uk/16340/1/IDJ-Burke2010.pdf)，從頭到尾主要的 transformer 都是她；Neurath 1945 年過世後，她繼續主持 Isotype 研究所到 1972 年退休。

transformer 做什麼？1936 年的書說得簡短。做圖的人只挑讀者需要學到的資料，「目的不是把所有事實講完」（it is not his purpose to give a full account of all the facts）。也因此，有些科學家反對這套方法，覺得它不夠嚴謹，會壞了自己學科的規矩（第 29 頁）。[1930 年圖冊](https://www.digital.wienbibliothek.at/wbrobv/2295773)的方法說明比較具體，列了好幾件得靠人判斷的事：

- **補缺。** 統計總有空白，畫成圖就得用估計填上；各國的統計方式不同，例如蘇聯把家庭主婦算進就業人口，要先調整才能放在一起比。
- **取整數。** 「取整數不能自動做。」舉個例子：一個圖示代表 100 萬，A 地 140 萬、B 地 140 萬，各自四捨五入都是 1 個圖示，合計 280 萬卻該畫 3 個。分項畫對，總數就錯；總數畫對，就得讓其中一地多一個。圖冊裡糖的進口和出口畫得不一樣多，就是為了保住分項。
- **合併。** 太小的量和相近的類別併在一起，免得被省略。

Neurath 1931 年另一篇文章說得更直接，維也納法「不是一台機器，把一串數字丟進去就出來數量圖」（[Burke 轉引](https://centaur.reading.ac.uk/16340/1/IDJ-Burke2010.pdf)）。Burke 說 transformer 是「替讀者把關的人」（trustee of the public）。專家想放進每個細節，讀者只需要看懂大致的樣子，transformer 站在讀者這邊取捨。設計學者 Pia Pedersen 研究過 Marie Neurath 的草稿。她[引 Marie Neurath 1974 年的說法](https://dl.designresearchsociety.org/drs-conference-papers/drs2012/researchpapers/109/)，把轉換定義成「抽取、排列、簡化」三步。她也指出，圖要講的那句話在轉換的過程中才成形，所以轉換的目的「不是用圖示裝飾圖表」。她在 [2017 年的文章](https://journals.uc.edu/index.php/vl/article/view/5935)摘要裡指出，這份工作常被模仿成「畫一排小人」。

## 書拿什麼支撐這些規則

這本書是規則書，不是研究報告。支撐規則的有三種東西：

1. **推理。** 大小不同的人形不知道要比哪個維度，面積比不出倍數，折線把兩個年份之間沒有意義的點也畫出來（第 99–103 頁）。這些推理大多站得住。
2. **一個查不到怎麼測的數字。** 書末〈Some Views on Isotype〉引一位德國高中心理學教師的測試：用 Isotype 圖，記住的東西是用其他圖的「兩倍半」（[第 112 頁](https://archive.org/details/internationalpic00neur)）。受試者是誰、比的是哪些圖、怎麼測，書裡都沒寫。
3. **教師與學生的反應。** 「連進度慢的班也醒過來了」，「要不是這些圖，我根本不會走進這間博物館」。這些證明圖能吸引人，不能證明讀得對。

Neurath 也承認界線：圖示「跟所有古老的圖像文字一樣，都受它的時代限制」（[第 106 頁](https://archive.org/details/internationalpic00neur)）。這句話今天讀來很準。書中〈世界人口〉用白、紅、黑、棕、黃五色畫五個人種，還把社會發展分成綠、藍、紅三個「階段」（第 45–49 頁）。這是 1930 年代歐洲的分類，今天照抄會出問題。

## 2015 年的實驗支持哪幾條

八十年後，[Haroz、Kosara 與 Franconeri 2015](https://kosara.net/papers/2015/Haroz-CHI-2015.pdf) 在 CHI 發表五個實驗，正好可以拿來對照 Neurath 的規則。實驗怎麼做的，〈[裝飾不是原罪](/posts/design/2026-12-10-infographic-icons-pictographs)〉有完整介紹；下表把結果逐條放到 Neurath 的規則旁邊：

| Neurath 的規則或主張 | Haroz 等人 2015 的結果 |
|---|---|
| 數量用多排幾個圖示表示 | 疊成一個個的版本比一整根長條好記，但只在每一列（每個類別）疊四五個圖示以內；一列疊到 10、15 個，這個好處就消失了 |
| 圖片比數字吸引人 | 在文字與圖表的縮圖裡，象形圖最先被點開 |
| 圖能留在記憶裡 | 讀者要同時記兩張圖時，象形圖版誤差略小 |
| 圖示可以替代文字標籤，讓讀者不依賴語言 | 把軸上的類別名稱換成圖示，記錯得更多；作者建議類別名稱用文字 |
| 只放跟資料有關的東西 | 長條後面加一張同主題的背景圖，誤差大了將近一半 |

兩條要修正。第一，Neurath 的〈世界人口〉全圖約 20 個人形分成三行，平均一行就有六個以上，已經超出「一眼數得出來」的範圍。重複圖示在這種規模還是比放大圖示清楚，但「好記」的好處要打折。第二，他想讓圖示取代文字標籤的那部分，實驗不支持；這也符合他自己說的「圖要靠文字幫忙」。作者也提醒，這些實驗的任務「短而抽象」，每張圖只有三根長條。

另一份 [Burns 等人 2021](https://groups.cs.umass.edu/hci-vis/wp-content/uploads/sites/33/2021/06/DesigningWithPictos_TVCG21.pdf) 的實驗，拿整張資訊圖表比較象形圖版和幾何形狀版，讀者讀數字、看出結論的準確度整體沒有差別。兩篇加起來，Isotype 的第一條規則可以放心用：圖示代表數量、重複不放大，不會讓讀者讀錯。

## 同一套方法被拿去報喜：蘇聯 IZOSTAT

1931 年，Neurath 受邀到莫斯科協助成立「全蘇圖像統計研究所」，簡稱 IZOSTAT。[Reading 大學的 Isotype Revisited 計畫](https://isotyperevisited.org/2012/08/picturing-soviet-progress.php)寫明它的主要任務：把蘇聯「宣稱的」經濟與社會成就傳達給大眾。[同年 9 月](https://artsjournal.spbu.ru/article/download/1675/1502/2882)，蘇聯人民委員會決議要求各機關採用「Neurath 博士的系統」。Arntz 等人花了幾個月在莫斯科訓練當地人、簡化圖示，參與出版了慶祝十月革命十五週年、第一個五年計畫「四年完成」的整套圖表。

俄國設計史學者 [Laptev 2013 年的研究](https://artsjournal.spbu.ru/article/download/1675/1502/2882)把這段寫得更細。Neurath 到之前，蘇聯已經有自己的圖像統計明信片。它們用圖畫當背景，結果背景跟數字打架；內容上，「負面的部分被抹掉，只強調成功和成就」。1934 年合作破裂，1935 年 Neurath 和 Arntz 離開，維也納法被定調為「資產階級統計的失敗改編」。之後的風格轉向裝飾：象形圖變成斯達漢諾夫模範工人大幅人像旁的小配件，數字又被加回圖上。Laptev 的評語是，用圖比較數量的效果「明顯變差」。IZOSTAT 運作到 1940 年。

這段歷史有兩層。第一層是規則被丟掉，圖變得難比。這跟 Haroz 實驗裡的背景圖是同一件事，只是 Laptev 的判斷來自設計史家的眼光，沒有讀者資料。第二層更重要：**就算規則全都照做，選題本身也能說謊。** 只挑成長的項目畫、把下降的項目省略，每張圖仍然可以完全符合 Isotype 的規則。transformer 決定「要講哪一句、捨掉什麼」的那份權力，正是宣傳最需要的。Neurath 在書裡寫過，做一張圖「比寫一句話責任更重，因為圖的效果更大、留得更久」（[第 15 頁](https://archive.org/details/internationalpic00neur)）。

## 同時代的中文統計圖：統計不是給人民下結論用的

蘇聯的例子是選題偏向成就；山西的例子更直接，圖從一開始就不打算讓讀者自己判斷。[Bréard 等人 2025 年的研究](https://journals.univie.ac.at/index.php/jeacs/article/view/9373)讀了軍閥閻錫山治下的山西。山西從 1919 年起每年出版人口統計，畫了大量圓餅圖和長條圖；格式一直在變，有的長條圖連數字都沒畫對。閻錫山在序言裡說，出版統計是為了「用民政治」；作者的結論是，這些統計「不是讓人民自己下結論用的」。

Neurath 的立場正好相反。他晚年寫，專家能報告研究結果，卻「不能替我們做決定」，所以每個人都需要看得懂的圖（[Burke 轉引](https://centaur.reading.ac.uk/16340/1/IDJ-Burke2010.pdf)）。放到你自己做圖時，就是一個問題：讀者看完這張圖，有沒有足夠的資料自己下判斷，還是只能接受你的結論？

## 這本書今天還值得讀嗎

值得，而且成本很低：全書一百多頁，Basic English 很好讀，公有領域掃描本可以直接下載。時間少的話，讀第 27–33 頁（主要原則與圖示）和第 73–103 頁（數量圖的規則）就夠了。要讀的不是「人形要怎麼畫」，Arntz 的圖示風格今天到處都是；要讀的是 Neurath 怎麼一條一條講出每個決定的理由。

要跳過或帶著警覺讀的部分：人種配色與社會發展階段（1930 年代的世界觀），以及「國際圖像語言」的大願景。後者在公共標誌上部分實現了，Arntz 的圖示後來影響了交通與公共場所的圖記號（見〈[公共圖記號是誰發明、怎麼選出來的](/posts/design/2026-12-10-infographic-public-symbols)〉），但 Neurath 自己也說圖示會過時。想深入 transformer 的人，可以找《[The Transformer: Principles of Making Isotype Charts](https://hyphenpress.co.uk/products/books/978-0-907259-40-4/)》（Hyphen Press，2009）。這本書由 Marie Neurath 與 Robin Kinross 合著，收錄她晚年寫的轉換原則。

## 哪些判斷能交給規則，哪些要人先決定

這個系列一直在問兩件事：怎麼做出讀者看得懂的圖，以及哪些判斷能交給規則或 agent。Isotype 一百年前就把畫法的規則和轉換的判斷分開了。

畫法的規則可以寫成檢查：一個圖示代表固定數量、不放大圖示、單位取整數、分類不超過五六種、黑白也看得懂。這些今天可以交給程式或 lint 驗收。

轉換的判斷不行。補哪些缺、怎麼取整數、要讓哪一句話先跳出來、捨掉什麼，1930 年的圖冊就寫明「不能自動做」。這不表示不能用 AI，而是人要先把這幾件事決定好，再交出去：

- 這張圖要講的那一句話；
- 用哪份資料、哪個年份，缺的地方怎麼估；
- 一個圖示代表多少，取整數可以差多少；
- 哪些項目可以合併或省略，省略的要不要在圖說交代。

決定好之後，排版、畫圖示、套顏色、跑規則檢查，可以交給 agent。最後再由人看一次省略的部分。〈[把設計判斷拆成四種](/posts/design/2026-12-10-infographic-four-kinds-of-judgment)〉把這類判斷歸到「只能人來挑」的那一類。IZOSTAT 說明了理由：轉換這一步出錯時，圖可以畫得很漂亮、規則全過，讀者卻只看到被挑過的那一半。

## 用抽取、排列、簡化檢查你的象形圖

照 Pedersen 整理的三步，再加上 IZOSTAT 的教訓，可以變成四題：

1. **抽取：這張圖要讓讀者第一眼看到哪一句？** 寫成一句完整的話，例如「三分之二的新增病例在北部」。寫不出來，就還沒輪到畫圖。
2. **排列：一個圖示代表多少？** 取整數，數量用個數表示，不放大圖示。總數控制在讀者願意數的範圍；要讀者記住精確比較的，每組最好在五個以內。順序要有理由：讀者會跨好幾張圖比較，就固定順序；只看這一張的排名，就照大小排。
3. **簡化：拿掉圖示以外的東西，圖還成立嗎？** 背景插圖、裝飾用的圖示先刪。類別名稱用文字，不要只放圖示。轉成黑白再看一次。
4. **捨掉了什麼：被省略的資料，會讓結論反過來嗎？** 列出你合併、取整數、沒放進來的項目。如果讀者看到它們會改變判斷，就要放回來，或在圖說寫一句。

今晚可以做的事：找一張你做過（或請 AI 做過）的象形圖，在旁邊寫下第 1 題的那一句話。再把圖轉成黑白、遮掉圖示以外的裝飾，看那句話還在不在。最後用一行字寫下你省略了什麼。

## 參考資料

- Neurath, O. (1936). [*International Picture Language: The First Rules of Isotype*](https://archive.org/details/internationalpic00neur). London: Kegan Paul.（Duke University Libraries 公有領域掃描本）
- Neurath, O. (1930). [*Gesellschaft und Wirtschaft: Bildstatistisches Elementarwerk*](https://www.digital.wienbibliothek.at/wbrobv/2295773). Leipzig: Bibliographisches Institut.（維也納市立圖書館數位化本；本文讀〈Zur Einführung〉與〈Zur Darstellungsart〉兩頁）
- Burke, C. (2009). [Isotype: representing social facts pictorially](https://centaur.reading.ac.uk/16340/1/IDJ-Burke2010.pdf). *Information Design Journal*, 17(3), 211–223.
- Pedersen, P. (2012). [Visualizing Transformation](https://dl.designresearchsociety.org/drs-conference-papers/drs2012/researchpapers/109/). *DRS 2012*.（摘要）
- Pedersen, P. (2017). [Behind Isotype Charts: The Design of Number-Fact Pictures](https://journals.uc.edu/index.php/vl/article/view/5935). *Visible Language*.（摘要）
- Neurath, M., & Kinross, R. (2009). [*The Transformer: Principles of Making Isotype Charts*](https://hyphenpress.co.uk/products/books/978-0-907259-40-4/). London: Hyphen Press.
- Haroz, S., Kosara, R., & Franconeri, S. (2015). [ISOTYPE Visualization: Working Memory, Performance, and Engagement with Pictographs](https://kosara.net/papers/2015/Haroz-CHI-2015.pdf). *CHI 2015*.
- Burns, A., Xiong, C., Franconeri, S., Cairo, A., & Mahyar, N. (2021). [Designing with Pictographs: Envision Topics without Sacrificing Understanding](https://groups.cs.umass.edu/hci-vis/wp-content/uploads/sites/33/2021/06/DesigningWithPictos_TVCG21.pdf). *IEEE TVCG*.
- University of Reading. [Picturing Soviet progress](https://isotyperevisited.org/2012/08/picturing-soviet-progress.php). *Isotype Revisited*.
- Лаптев, В. В. (2013). [Советская информационная графика 1930-х годов](https://artsjournal.spbu.ru/article/download/1675/1502/2882). *Вестник СПбГУ*, Сер. 15, Вып. 1.（俄文）
- Bréard, A., Christ, S., & Tang, L. (2025). [Turning Society into Graphs: Early 20th Century Statistical Undertakings in Shanxi Province](https://journals.univie.ac.at/index.php/jeacs/article/view/9373). *Journal of the European Association for Chinese Studies*, 6.
- 站內：〈[裝飾不是原罪](/posts/design/2026-12-10-infographic-icons-pictographs)〉、〈[「位置比角度準」怎麼量出來的](/posts/design/2026-12-10-infographic-cleveland-mcgill-heer-bostock)〉、〈[把設計判斷拆成四種](/posts/design/2026-12-10-infographic-four-kinds-of-judgment)〉

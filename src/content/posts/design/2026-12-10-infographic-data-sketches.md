---
title: "Data Sketches 怎麼把一張圖從資料做到成品：Bremer 與 Wu 的 24 個專案、先摸資料再畫草圖，與每一步的取捨紀錄"
date: 2026-12-10
category: design
type: deep-dive
tags: [visualization, infographic, reading-guide, workflow]
lang: zh-TW
series:
  name: "資訊圖表設計"
  order: 67
tldr: "Bremer 與 Wu 約好一年做 12 個主題、每人各做一件，實際做了三年多。24 篇過程長文反覆出現同一個教訓：先把原始資料畫出來看，再畫草圖；草圖只定形狀，細節用真資料在程式裡定。Bigelow 等人 2014 年觀察設計師，也看到「憑想像畫草圖、資料一進來就得重做」的同一個坑。做下一張圖時，替它寫一份取捨紀錄：資料長怎樣、哪個假設被真資料推翻、砍掉什麼、花了多久、誰看過。"
description: "《Data Sketches》（Nadieh Bremer、Shirley Wu，2021）導讀：兩位視覺化設計師 2016 到 2019 年的 24 個實驗專案怎麼從找資料、畫草圖做到程式成品；Royal Constellations 與 Four Years of Vacations 兩個完整案例；書裡反覆出現的五個做法；和《Dear Data》的對照；Bigelow 2014、Walny 2015 兩篇研究看到的設計流程；以及一份可以照抄的取捨紀錄。"
---

> :globe: [English version](/posts/design/2026-12-10-infographic-data-sketches-en)

《[Data Sketches](https://www.routledge.com/Data-Sketches-A-journey-of-imagination-exploration-and-beautiful-data-visualizations/Bremer-Wu/p/book/9780367000080)》是兩位資料視覺化設計師的合作紀錄。Nadieh Bremer 是荷蘭人，天文系畢業，當過資料科學家，後來轉做視覺化設計。Shirley Wu 原本在舊金山當前端工程師，工作中接觸到 D3.js（在瀏覽器裡用資料畫圖的 JavaScript 函式庫），從此迷上這一行。兩人在波士頓的視覺化研討會 OpenVis Conf 認識，2016 年夏天約好一起做一個副業計畫。規則是選 12 個主題，每人每個主題做一件視覺化。資料自己找，設計自己做，程式從頭寫，並且把整個過程寫出來。

計畫在 [datasketch.es](https://www.datasketch.es/) 上線，最後一件作品在 2019 年底完成。2021 年集結成書，由 A K Peters/CRC Press 出版，收在 Tamara Munzner 主編的視覺化叢書裡，Alberto Cairo 寫序。

24 個專案的作者長文都免費放在官網，官網也公開了試閱本（書的前言、Cairo 序文與部分章節）。每篇長文開頭都註明，它和書裡的版本不完全相同：書裡的文字修得比較精簡，補了解說和圖，另外把教訓整理成獨立段落。下面引的原文以官網版本為準，講到書的結構時以試閱本為準。

讀這本書的理由很實際。講資訊圖表的文章多半在講規則：選什麼圖、用什麼顏色、標題怎麼寫。規則決定預設值，但從一份試算表到一張成品，中間還有幾十個規則管不到的決定。這本書把那些決定一個一個寫出來，包括失敗的版本和花掉的時數。讀完你可以照著它的順序，把一個視覺化從資料做到成品，並把每一步的取捨記下來給別人看。

## 這本書要證明什麼

兩位作者在書的前言裡交代了計畫的規則：

> 12 months, 12 topics, 12 projects each. We would gather our own data, create our own design, and code our visualizations from scratch, while also documenting the whole process.
> ——《Data Sketches》前言〈Data Sketches, or "Shirley & Nadieh's Awesome Collaboration Marathon"〉

她們說，上線後收到最多的回饋是關於過程：大家喜歡看幕後，覺得那些長文很有教學價值。書的定位也由此而來。作者說這本書「既是在記錄這 24 件作品，也是在記錄技術和個人的成長」。整本書要讓讀者看見：一件特別的視覺化是一連串可以寫下來、可以學的步驟，其中很多步是走錯再退回來的。

Cairo 在序文〈Orthodoxy & Eccentricity〉裡，把這本書放進資料視覺化的歷史來看。他說資料視覺化從 1970 年代起被一種共識主導：清楚勝過好玩，簡單勝過裝飾，客觀勝過個人表達。他稱兩位作者是「wondrous eccentrics」（奇妙的怪人），說這個計畫可能是一種新取向最早的代表：獨特最重要，範本和慣例要存疑。不過他也寫明，如果做圖是為了分析資料、找出重點，或幫人做決定，以清楚為先、照標準圖型做「仍然是好建議」。

## 24 個專案怎麼做：兩個完整案例

12 個主題依序是電影、奧運、旅行、總統與王室、書、音樂、懷舊、自然、文化、社群、神話與傳說、無畏。每篇長文都照「資料、草圖、程式」三段寫，書裡再加上一段反思。兩位作者的風格差很多。Bremer 偏好用 R 整理資料，2017 年起每件作品都記時數；Wu 多半用 JavaScript 處理資料，作品互動性高，常把專案當成學新技術的機會。

先看兩個從頭走到尾的案例，再整理它們共通的做法。

### Royal Constellations：差點放棄的網路圖

2016 年 10 月的主題是「總統與王室」。Wu 選了歐巴馬夫婦。Bremer 對美國總統沒感覺，改做歐洲王室。王室之間通婚頻繁，她想知道現任的君主們彼此到底是多近的親戚。她的過程記在〈[Royal Constellations](https://www.datasketch.es/project/royal-constellations)〉。

**資料**。她找到一份 1992 年的王室族譜檔，格式是族譜專用的 GEDCOM。檔案缺了近代的成員，她想標出的幾位人物（例如義大利末代國王）也常在幾代前就斷掉，只好手動補了約 150 人。接著用 R 把族譜轉成「節點加連線」的格式，讓 D3 的力導向佈局能讀。這種佈局把每個人當成互相拉扯的點，讓有關係的人自然靠在一起。

**草圖**。這次她沒有在紙上畫草圖，因為她不知道資料會長成什麼樣的網路，所以直接用程式試。第一版整張網路撐爆了畫布，加大引力後又縮成一團毛線球。她想用出生年份替點上色，卻發現大約四成的人沒有出生年，只好寫一支小程式，從配偶、子女、父母的年份推估。做到這裡，她沮喪到連截圖都懶得截，想過整個放棄，改用別的資料。

轉折來自設計，不是資料。她先把 12 位現任君主畫大，沿垂直方向平均排開。那些連在一起的點讓她想到星座，於是改成深色背景、黃色發光的點。再依每個人和最近一位君主的距離調整透明度，離得越遠越淡。整張圖突然有了結構。之後她把圖轉了 90 度改成直向捲動，並刪掉推估出生年早於西元 1000 年的人。

**程式**。互動做兩件事：滑過一個人，顯示他往上往下六代內連到哪些君主；點兩個人，顯示兩人之間最短的親屬路徑。她的習慣是先用最笨的寫法確認效果值得做，再優化。滑鼠互動的配色從藍到白到紅。她承認多數人會覺得不直覺，但這是刻意的：星星最熱的是藍色、最冷的是紅色，她是天文背景，而且「我做這些專案首先是給自己的實驗」。

她只用了一半的時間就完成，因為接著要去度假三週。結尾列了「如果再多兩週」要做的事：改用畫得比較快的 canvas 繪圖、加搜尋、把網路壓得更扁。

### Four Years of Vacations：先畫草圖、資料不配合

主題「旅行」那個月，Wu 想把自己四年來旅行拍的照片做成圖，過程記在〈[Four Years of Vacations in 20,000 Colors](https://www.datasketch.es/project/four-years-of-vacations-in-20-000-colors)〉。她先把約 800 張照片縮小、取出每張的五個主色，再畫了兩個草圖：一個把顏色排進冰淇淋圖示裡，一個像夜晚串起的燈泡。

草圖畫得很完整，套上真資料卻完全不像樣。她寫：

> This is essentially what happens when I sketch before actually exploring the data. [...] Important lesson learned: always explore the data first.
> ——〈Four Years of Vacations in 20,000 Colors〉code 段

她最後改成放射狀的排法：每趟旅行排成一圈，照片的顏色依拍攝時間沿著圓周排下去，像時鐘的指針從頂端繞一圈，時間決定顏色落在圓上哪個角度。這篇還記下一個時間分配：到這一步為止的程式只花了一天。接下來補每趟旅行的背景資料（住哪、和誰去、喜歡什麼），設計這些資訊怎麼呈現、做互動說明，又花了三天。

之後幾個月，她的長文一再回到這次教訓。做歐巴馬那件〈[Putting Emojis on the President's Face](https://www.datasketch.es/project/putting-emojis-on-the-presidents-face)〉時，她寫「我學到上個月的教訓」，畫草圖前先把手上每一種資料清點一遍：有幾筆、各有哪些欄位、哪裡缺。她因此發現歐巴馬夫婦上了 44 次節目，能拿到截圖的影片卻只有 29 支，這個落差後來成了作品要交代的一段。做哈利波特同人小說那件〈[The Most Popular of Them All](https://www.datasketch.es/project/the-most-popular-of-them-all)〉時，她說自己從「九月那次災難般的教訓」以後，每個月都先把蒐集到的資料全部寫下來。寫完再列出想問資料的問題。

## 書裡反覆出現的五個做法

24 篇長文主題各異，下面五件事卻一再出現。每一條都附上它在哪篇長文裡出現，方便你回去讀原文。

| 做法 | 長文裡怎麼發生的 |
|---|---|
| 先摸資料，再畫草圖 | Wu 的旅行照片那件草圖套不上資料（〈Four Years of Vacations〉）；她分析 Hamilton 歌詞時，先在素描本上標完所有重複的樂句才開始建資料（〈[Every Line in Hamilton](https://www.datasketch.es/project/an-interactive-visualization-of-every-line-in-hamilton)〉） |
| 草圖只定形狀，細節用真資料在程式裡定 | Bremer 說七龍珠那件的草圖「只是把抽象的形狀放到紙上」，所有設計都等到用真資料寫程式時才定（〈[All Fights from Dragon Ball Z](https://www.datasketch.es/project/dragon-ball-z)〉）；奧運那件她寫，用程式畫圖的好處是，一片羽毛畫對了，五千多面獎牌就會一次全部畫出來。資料裡那些「真希望它不在那裡」的問題這時才浮現，紙上草圖或靜態設計稿永遠看不到（〈[Olympic Feathers](https://www.datasketch.es/project/olympic-feathers)〉） |
| 記時數、設上限 | 七龍珠那件做了約 75 小時，她決定下一件砍半；下一件〈[Marble Butterflies](https://www.datasketch.es/project/marble-butterflies)〉設定 20 小時上限，計時器跳到 19 小時 45 分就收尾 |
| 找人看，願意砍 | 奧運那件的同事看了截圖，委婉表示羽毛尖端的設計行不通，她把整段程式註解掉，雖然專案名就叫羽毛；Wu 做社群調查那件時，朋友建議有挫折的人往下沉、沒挫折的往上浮，用畫面本身表達「被壓著」的感覺（〈[655 Frustrations](https://www.datasketch.es/project/655-frustrations-doing-data-visualization)〉） |
| 做完比做好重要 | Wu 的跳水那件成果不滿意，她引 Bremer 給她的建議：重點不是完美，是做出東西；有些月份做得好，有些做得差，都沒關係（〈[dive fractals](https://www.datasketch.es/project/dive-fractals)〉） |

砍掉的東西也有記錄。Bremer 的〈[Cardcaptor Sakura](https://www.datasketch.es/project/cardcaptor-sakura)〉總共花了 86 小時。她逐項列出沒用上的部分：漩渦狀的連線、印刷網點效果、一個幾乎看不到的頁面版型、一個瀏覽器 bug 的繞路解法。加起來約占總時數三分之一。她寫：「（資料視覺化）設計有時就是這樣，花了好幾個小時的東西，最後沒進成品。」

## 和《Dear Data》對照

讀這本書很難不想到《[Dear Data](http://www.dear-data.com/theproject)》（本系列的導讀見〈[《Dear Data》想反對什麼](/posts/design/2026-12-10-infographic-dear-data)〉）。Giorgia Lupi 和 Stefanie Posavec 一個住紐約、一個住倫敦，2014 到 2015 年間每週蒐集一種自己生活的資料，手繪在明信片上寄給對方，持續 52 週。Bremer 和 Wu 也是一個在阿姆斯特丹、一個在舊金山，也是同一個主題兩人各做一件，也都從自己有感情的題目出發。

差別在媒材和公開的東西：

| | 《Dear Data》 | 《Data Sketches》 |
|---|---|---|
| 媒材 | 紙筆，明信片大小 | 程式，多數是網頁互動 |
| 資料 | 自己一週的生活紀錄 | 多半是公開資料或爬來的資料，少數是個人資料（照片、旅行紀錄） |
| 節奏 | 每週一張 | 原定每月一件，實際拖成三年多 |
| 公開什麼 | 成品，加背面的圖例 | 成品，加資料、草圖、程式到反思的完整過程 |
| 想讓人看到的 | 資料可以很個人、很慢 | 一件特別的作品是怎麼一步步做出來的 |

兩個計畫都把資料當成認識自己和朋友的方式，但《Dear Data》交出的是成品本身，《Data Sketches》交出的是過程。前者教你「資料可以這樣畫」，後者教你「從資料到這張圖，中間發生了什麼」。

## 一年變三年：卡住的時候她們怎麼做

前言說計畫是「12 個月」，實際做了三年多，前言自己也承認「原本一年的計畫變成了三年」。Bremer 在她最後完成的〈[Figures in the Sky](https://www.datasketch.es/project/figures-in-the-sky)〉開頭寫，前 10 件大約做了十個半月，最後兩件卻花了一整年。「自己找資料、從頭寫程式」的規則也有彈性：好幾件同時是委託案，例如 Hamilton 那件是資料視覺化工作室 Polygraph 的委託稿，後來刊在 [The Pudding](https://pudding.cool/2017/03/hamilton/)（這個媒體怎麼選題，見〈[The Pudding 怎麼選題](/posts/design/2026-12-10-infographic-the-pudding)〉）。

拖最久的幾件，卡住的都是選題，不是技術。長文記下了她們怎麼脫困：

- **換一個場合找靈感，給自己時限**。Bremer 原本想做灰姑娘的各種版本、迪士尼，都沒有下文。她在巴黎的研討會聽完演講後，在回阿姆斯特丹的火車上給自己三小時找資料，找到開源星象軟體 Stellarium 收錄的約 25 種文化的星座資料，才定下題目。
- **把模糊的問題換成現成的清單**。Wu 想做「被遺忘的傳奇女性」，卻不知道怎麼定義「最重要」的女性，是看維基百科瀏覽數還是頁面長度。後來她改用一份明確的名單：歷屆女性諾貝爾獎得主。資料用試算表整理，幾個小時就好（〈[Legends](https://www.datasketch.es/project/legends)〉）。
- **接一個有截止日的邀約**。同一件作品，她答應參加 WebGL 主題的年度降臨曆活動 Christmas Experiments，說截止日會逼她做完。
- **先放下，等生活給答案**。〈[Send Me Love](https://www.datasketch.es/project/send-me-love)〉的花朵版面卡了好幾週，她先去做別的案子。直到在東京看櫻花時想到：花本來就長在樹枝上，樹枝又是電腦早就會畫的碎形。改成花開在樹枝上之後，版面問題才解開。
- **承認做不出來，換題**。Wu 的最後一件〈[One Amongst Many](https://www.datasketch.es/project/one-amongst-many)〉之前，她花了兩年想用 Taylor Swift 的作品做一件，圖做了不少，卻想不出要講什麼故事。最後她換成手上正在做的作品：在紐約大學互動電信學程（ITP，一個結合藝術與科技的碩士學程）駐村時，和兩位夥伴做的實體裝置。

## 研究看到的設計流程

這本書是兩位作者的經驗，不是研究。不過有兩篇研究觀察過設計師怎麼用資料做圖，看到的現象和長文很接近。

[Bigelow 等人 2014 年的研究](https://sci.utah.edu/~vdl/papers/2014_avi_reflections.pdf)觀察和訪談了 15 位設計師，有的在實驗室裡拿研究者準備的資料做資訊圖表，有的在黑客松團隊裡工作。他們觀察到的設計師，一開始都先畫草圖，而且草圖上的資料點是依「資料大概會長這樣」的想像畫的。這些想像常常是錯的。有一位設計師誤解了一筆資料，後來整個設計重做。研究者在資料裡故意放了兩個極端值，沒有探索資料的兩位學生直到結束都沒發現。設計師會一直修顏色、字型這類非資料的元素，資料怎麼對應到圖形卻幾乎不動，直到某個假設被真資料推翻。一位教設計的受訪者說，學生總想很快跳到解法，「很難讓他們明白，做視覺化的時間大部分是花在資料上」。

這和 Wu 的旅行照片那件幾乎一模一樣。差別在解法。Bigelow 的研究是為了改進設計工具，結論是工具應該讓設計師更早看到真資料。Data Sketches 的兩位作者會寫程式，她們的解法是直接用程式畫草圖。

[Walny 等人 2015 年的研究](http://sheelaghcarpendale.ca/innovis/uploads/Publications/Publications/Walny2015_DataSketches.pdf)請 22 位從新手到專家的參與者，用色鉛筆手繪同一份小資料：各種行為在不同場合（例如約會、在廁所）有多恰當的平均評分。畫完再寫下從資料看到了什麼。研究者分析 35 張草圖後發現兩類人寫出的觀察和問題比較深。一類把資料畫成小故事，用火柴人演出各種場合；一類替資料加上表格裡沒有的分類，例如把行為分成「比較耗體力」和「比較不耗體力」兩組再比較。作者自己強調這是探索性研究，樣本小，不能推廣，也分不出是畫圖讓人想得深，還是想得深的人比較會畫。

至於「多做幾張草稿再挑」有沒有用，設計研究有實驗：[Dow 等人 2010 年的平行原型實驗](https://www.cs.cmu.edu/~spdow/files/PrototypingParallel-TOCHI10.pdf)發現，先做好幾張再拿回饋的那組，成品比做一張改一張的那組好，見〈[先發散，再收斂](/posts/design/2026-12-10-infographic-diverge-then-converge)〉。從長文看，兩位作者多半是一個點子做到底；Wu 的旅行那件同時畫了兩個方向，套上真資料後兩個都沒留下。

還有一件事沒人量過：這 24 件作品的讀者看懂了多少。長文裡偶爾有人看過的紀錄，例如 Wu 在 d3.unconf 聚會上把 Hamilton 的開場動畫給幾個人看、Cairo 勸她別用泡泡圓餅混合圖以免讀者混淆，但長文裡沒有記錄任何讀者測試。這符合作品的定位，Bremer 自己說她做的是給一小群同好的作品。也正因此，這本書教的是「怎麼做出來」，不是「怎麼確定讀者看懂」。

## 這本書今天還值得讀嗎

技術細節會過期。長文裡用的 D3 v4、Vue 和幾個網頁 3D 繪圖函式庫，現在都有新版或替代品，照抄程式意義不大。書的前言也說，出書的理由之一就是網路上的東西終究會壞掉，需要一份存檔。

會留下來的是過程本身。市面上講視覺化的書，多數只給成品和規則；少有書像這本，把一件作品從選題、找資料、失敗的草圖、卡住的 bug、砍掉的版本到最後花了幾小時，全部寫出來，而且是兩個人做 24 次。官網的長文免費，想知道自己會不會喜歡這本書，先讀兩篇就知道。書比長文多了整理過的教訓和大量圖片，適合想做客製化、個人或藝術取向作品的人。如果你主要做新聞圖表或儀表板，Cairo 序文裡那句提醒仍然成立：目的若是讓人做決定，先照標準圖型做。

## 規則管不到的決定，可以寫下來

選圖、配色、寫標題都有規則可查：這種比較用長條，這種重點用強調色。Data Sketches 讓人看到規則之間的空隙：先探資料還是先畫草圖、哪個點子該砍、花多少時間算夠、誰來看。這些決定沒有規則可以查，但可以被記錄。兩位作者的長文就是一份份取捨紀錄，有了紀錄，別人才能檢查你的判斷，下一個專案也能重用。

做出來也不等於讀者看懂。Data Sketches 的作品多半是給同好探索的，沒有驗收。你的圖如果是要讓讀者讀懂一件事，就要在取捨紀錄後面補上讀者測試，做法見〈[資訊圖表設計：系列總覽](/posts/design/2026-12-10-infographic-design-series-intro)〉裡的驗收方式。

## 今晚就能做的事

把下一張要做的圖，照 Data Sketches 的工作流程走一遍，並開一個文字檔當取捨紀錄：

1. **先畫原始資料**。不想設計，用最快的工具（試算表的預設圖表，或 Wu 推薦的 Vega-Lite 這類圖表函式庫）。數值欄（金額、次數、分數）各畫一張直方圖，看分布和極端值；日期欄依日期數筆數，看有沒有斷掉的時段；類別欄（地區、產品）數每一類有幾筆。姓名、訂單編號這類欄位不用畫，只查有沒有重複或空白。在紀錄寫一行：哪裡和你預期的不一樣。
2. **再畫草圖**。在紙上畫兩到三個不同方向，每個只畫形狀，不畫細節。紀錄寫下每個方向想回答的問題。
3. **用真資料做第一版**。紀錄寫下哪個草圖的假設被真資料推翻了。
4. **砍東西時寫下來**。砍掉什麼、為什麼、花了多久。
5. **給一個人看**。先別問好不好看，請他用一句話說出這張圖在講什麼。他說的和你想講的那句結論意思一樣，才算看懂。紀錄寫下他怎麼說、你改了什麼、沒改什麼。

做完回頭看這份紀錄，花最多時間的那一步，通常就是下一張圖最該提早處理的地方。

## 參考資料

- Bremer, N., & Wu, S. (2021). [Data Sketches: A journey of imagination, exploration, and beautiful data visualizations](https://www.routledge.com/Data-Sketches-A-journey-of-imagination-exploration-and-beautiful-data-visualizations/Bremer-Wu/p/book/9780367000080). A K Peters/CRC Press.
- Bremer, N., & Wu, S. [Data Sketches 官網](https://www.datasketch.es/)（24 個專案的作者長文）；[書籍頁與試閱本](https://www.datasketch.es/book)（前言、Cairo 序文〈Orthodoxy & Eccentricity〉與部分章節）。
- 本文引用的長文：[Royal Constellations](https://www.datasketch.es/project/royal-constellations)、[Four Years of Vacations in 20,000 Colors](https://www.datasketch.es/project/four-years-of-vacations-in-20-000-colors)、[An Interactive Visualization of Every Line in Hamilton](https://www.datasketch.es/project/an-interactive-visualization-of-every-line-in-hamilton)、[All Fights from Dragon Ball Z](https://www.datasketch.es/project/dragon-ball-z)、[Olympic Feathers](https://www.datasketch.es/project/olympic-feathers)、[Marble Butterflies](https://www.datasketch.es/project/marble-butterflies)、[655 Frustrations Doing Data Visualization](https://www.datasketch.es/project/655-frustrations-doing-data-visualization)、[dive fractals](https://www.datasketch.es/project/dive-fractals)、[Cardcaptor Sakura](https://www.datasketch.es/project/cardcaptor-sakura)、[Figures in the Sky](https://www.datasketch.es/project/figures-in-the-sky)、[One Amongst Many](https://www.datasketch.es/project/one-amongst-many)、[Beautiful in English](https://www.datasketch.es/project/beautiful-in-english)、[Explore Adventure](https://www.datasketch.es/project/explore-adventure)、[Send Me Love](https://www.datasketch.es/project/send-me-love)、[Putting Emojis on the President's Face](https://www.datasketch.es/project/putting-emojis-on-the-presidents-face)、[The Most Popular of Them All](https://www.datasketch.es/project/the-most-popular-of-them-all)。
- Lupi, G., & Posavec, S. [Dear Data: The Project](http://www.dear-data.com/theproject).
- Bigelow, A., Drucker, S., Fisher, D., & Meyer, M. (2014). [Reflections on How Designers Design with Data](https://sci.utah.edu/~vdl/papers/2014_avi_reflections.pdf). *AVI 2014*. [doi:10.1145/2598153.2598175](https://doi.org/10.1145/2598153.2598175)
- Walny, J., Huron, S., & Carpendale, S. (2015). [An Exploratory Study of Data Sketching for Visual Representation](http://sheelaghcarpendale.ca/innovis/uploads/Publications/Publications/Walny2015_DataSketches.pdf). *Computer Graphics Forum*, 34(3). [doi:10.1111/cgf.12635](https://doi.org/10.1111/cgf.12635)
- Dow, S. P., et al. (2010). [Parallel Prototyping Leads to Better Design Results, More Divergence, and Increased Self-Efficacy](https://www.cs.cmu.edu/~spdow/files/PrototypingParallel-TOCHI10.pdf). *ACM TOCHI*.

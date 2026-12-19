---
title: "從資料到成品圖的工作流程：Yau《Visualize This》2 版的工具選擇、2024 年改版，與哪些步驟能交給 agent"
date: 2026-12-10
category: design
type: deep-dive
tags: [visualization, infographic, reading-guide, book, workflow, agent-skills]
lang: zh-TW
series:
  name: "資訊圖表設計"
  order: 105
tldr: "《Visualize This》第 2 版（Wiley，2024）的流程是資料優先：先問資料問題、檢查資料，再依目的、讀者與裝置選圖；工具混用 R、Python、Illustrator、網頁與點選式工具，沒有單一最佳解。2024 年版換掉 Flash 等過時工具與全部範例，補上手機版型；交給 agent 的可以是資料檢查、探索圖與版面草稿，問題、取捨與定稿要自己留著。"
description: "導讀 Nathan Yau《Visualize This》第 2 版（Wiley，2024）。這篇沒有讀全書，根據 Wiley 官方第 1 章試讀樣章、書的官方網站、Yau 的 FlowingData 文章與訪談、出版社書介與書評，整理書的資料優先流程、混合工具組、第 2 版相對 2011 版的更新、對規則派的反彈，以及把工作流程拆給 agent 的分工表。"
---

> :globe: [English version](/posts/design/2026-12-10-infographic-yau-visualize-this-en)

[Nathan Yau](https://flowingdata.com/about-nathan/) 是統計學博士，研究重點是把資料視覺化說給非專業的人聽。他從 2007 年開始經營部落格 [FlowingData](https://flowingdata.com/)，寫分析、做圖表，也曾到《紐約時報》圖表組暑期實習。十多年前，Wiley 出版他的《[Visualize This](https://www.wiley.com/en-us/Visualize+This:+The+FlowingData+Guide+to+Design,+Visualization,+and+Statistics,+2nd+Edition-p-9781394214860)》。那是他還在讀研究所時寫的操作指南，照著「當時的自己需要什麼」來寫。2024 年，他推出改寫的第 2 版。書的定位很單純：帶著讀者把一份真實資料，一步一步做成可以發布的圖表。

這篇沒有讀完整本書。我實際讀到的公開正文只有兩份：Wiley 官方釋出的第 1 章試讀樣章，以及出版社試讀本裡的目錄與導論。其餘根據[書的官方網站](https://book.flowingdata.com/)、Yau 在 FlowingData 的改版貼文與舊文、PolicyViz 與 Storybench 訪談、出版社書介。評論方面讀了 Alberto Cairo、Alexander Loth 和幾位 2011 年書評者的文章。所以下面只談書的核心主張、公開可見的流程與它引起的討論，不逐一談第 2 章以後的範例與程式碼。

讀完你能做兩件事。第一，替手上一份資料選一套工具，照「問資料問題、清理與檢查、探索、選圖與設計、發布」的工作流程（workflow）走完。第二，把每一步拆成「可以交給 agent」與「要自己拍板」兩欄；文末的分工表可以直接抄。

## Yau 想證明什麼：先有資料問題，才有圖表

官方網站把全書的起點寫得很白：有人主張把資料丟進軟體，照資料類型做幾個機械式的決定，就能得到好圖。Yau 說，[這幾乎從來不會照你想要的方式運作](https://book.flowingdata.com/)。書的順序反過來，先從資料開始，對資料提問、弄懂資料，再來做值得做的圖表。Wiley 的書介用同樣的字眼，說這是一套「data-first」的做法：資料不會自己說話，圖表如果沒有建立在對資料的理解上，價值很低。

這個立場不是第 2 版才出現。2011 年 1 版上市前，Yau 在 FlowingData 寫過：

> You don't find a tool, and then go look for data that you can plug in. It's the other way around. You get your data, decide what you initially want to know about it, and then pick the tool that's right for the job.
> ——Yau，〈[Visualize This: Preview](https://flowingdata.com/2011/06/17/visualize-this-preview/)〉（2011）

導論裡，他把自己的做法說成一個循環：用資料回答問題、把答案畫出來、再問更多問題，一直重複到沒有問題為止。同一段也先打了預防針：這是他看資料視覺化的方式，「it isn't the only way to do things」，讀者學完機制後，要練成自己的流程和判斷。這句話決定了這本書的性質：它是一本實作指南，不是嚴謹的研究回顧，也不是只能照抄的規準手冊。

## 公開試讀的第 1 章怎麼走一遍

第 1 章〈Telling Stories with Data〉在 Wiley 官方樣章裡完整公開，共 20 頁，分四段：More than Numbers、Ask Questions About the Data、Design、Wrapping Up。這 20 頁等於全書的縮圖。

**圖表要說哪一種故事**。他把別人做得好、自己會喜歡的視覺化分成四類：統計上有資訊、有趣、能引起感受，以及同時做到好幾件的 compelling。書裡用英文把它們寫成 statistically informative、entertaining、emotional、compelling。例子包括重製 1874 年美國人口普查的 Statistical Atlas、啤酒廠公路旅行路線，以及用十萬筆快樂時刻做的 HappyDB 圖。Hans Rosling 的氣泡動畫也在他舉的例子裡。他要說的是：視覺化不只用來找效率最高的答案。如果只追求最準、最快，大部分時候畫長條圖、甚至直接看表格就好，但他不想只走那條路。

**先對資料提問**。他把提問分成三塊：

- **驗資料**：樣本能不能代表母體、缺值為什麼那麼多、離群值是量測錯誤還是真的特別、計算有沒有出錯、資料跟你原本的預期合不合。他寫「numbers don't always mean truth」，資料的收集方式、由誰收集、收了什麼，都會讓資料帶著主觀。
- **探索**：從日常的好奇開始，例如收入怎麼分布、自己算不算老、該不該換工作。他建議問更具體的問題，例如隨著時間怎麼變、這些東西怎麼相關、哪一組跟哪一組不同。他也問什麼最常見、什麼最突出、正不正常。
- **溝通**：讀者是誰、想凸顯什麼、哪些細節要解釋、哪些可以一句帶過、這張圖的目的是什麼。

樣章裡有一句直接反駁「讓資料自己說話」：

> Some might tell you to just let the data speak, as if you could plug a dataset into your favorite charting software and a magical, visual tale comes out. If that were the case, we could end the book here, but as of this writing, there's still more to the process.
> ——《Visualize This》第 2 版第 1 章（Wiley 官方試讀樣章）

**設計是為了讓讀者看到重點**。第 1 章後段把設計拆成目的、讀者、裝置、清楚與洞察、取捨。他先澄清一個常見誤會：有人把視覺化裡的設計當成「把圖弄漂亮」。在他看來，這種說法不是不懂，就是對視覺化的理解太窄。好看的圖代表有人在乎資料。設計的功能是告訴讀者該看哪裡；最好的時候，讀者不必花你分析的那些小時，就能理解並感受到一份資料。

他用了幾組對照。同一份美國時間使用調查（American Time Use Survey）可以做成一張看作息高峰的摘要圖。它也可以模擬 1,000 個人的一天做成動畫；目的不同，設計就不同。同一份資料可以是「總覽」也可以是「看細節」；讀者可能在演講廳後排、在手機上滑社群媒體，也可能只有你老闆或你自己。裝置也是一個設計條件：他在 2 版裡寫，自己發布前通常至少做兩個版本的圖，在瀏覽器裡測不同尺寸。

到了選圖，他說 FlowingData 上列了 60 多種圖表類型，但條件篩一篩，很少只剩唯一選項。目標是誠實又清楚地顯示資料的模式：幾何與顏色用對、解釋讀者可能不懂的編碼、用標籤給數字脈絡。第 1 章收尾的句子是整本書的流程摘要：先問一個問題，用批判的眼睛探索資料，弄清楚圖表的目的和讀者是誰。

### 九章的骨架：照資料類型與目的排

官方目錄顯示第 2 版共九章。它先說故事、選工具、處理資料，接著按時間、類別、關係、空間四種資料分章，最後談視覺化分析與有目的的設計。第二章從工具箱談到點選、程式、地圖、插畫、小工具與紙筆，最後教讀者挑選。第三章從找資料開始，一路寫到載入、格式化、處理與抽樣資料的彙總。第八章談視覺化分析，從總覽、看細節到引導結論；第九章談有目的的設計。

章節照資料類型與你想看的東西排，不照工具排。這個選擇在十多年前的書評就被指出來：書裡的例子分佈在時間、類別、關係、空間等資料問題上，同一種資料可能用不同工具解決。後面的章節與程式碼我沒有讀，以上只依官方目錄、公開試讀章節和書評能對到的範圍寫。書的資料與程式碼放在 [book.flowingdata.com/vt2](https://book.flowingdata.com/vt2)。

## 工具怎麼選：混合工具箱，沒有一套打天下

官方網站的〈Building a Toolset〉一節說，大家愛吵哪一種工具最好：哪個程式語言、哪套圖表軟體、哪種視覺化方法。Yau 的答案很直接：用最適合你情況的工具。這可能是混合多種工具，也可能是一套工具做到底。他自己用的是 R、Python、Illustrator 和網頁開發工具的組合，但其他實作者可能有最適合他們的另一套。

2024 年的訪談把這個分工說得更具體。PolicyViz 主持人 Jon Schwabish 問他怎麼從資料走到圖，Yau 說互動「always way on the tail end of my process」，不會一開始就做。他先用 R 分析和探索，R 是他的「thinking language」。找到值得呈現的東西，再決定要不要做成互動；要做的話，才把清好的資料送進 JavaScript、CSS 和 HTML。靜態圖則往往是先在 R 裡畫出底稿，再進 Illustrator 調顏色、字、標籤和版面，因為他想即時看到實際長什麼樣、能怎麼匯出。

依 Yau 的出版日貼文，第 2 版介紹的工具包括點選式工具 Datawrapper、RAWGraphs，以及 Adobe Illustrator。程式方面有 R、Python 與 HTML/CSS/JavaScript。Wiley 的書介則說，這一版更新了 R 套件、Python 套件、JavaScript 函式庫、插畫軟體與點選式應用。可以整理成這張表：

| 工具 | 書與作者怎麼定位 | 誰適合從這裡開始 |
|---|---|---|
| 點選式工具（Datawrapper、RAWGraphs） | 第 2 版新增的入口，目錄列在 Point-and-Click Visualization 下；不用先寫程式就能做出圖表 | 想先看到成品、確認自己要什麼的人 |
| R、Python | 清資料、分析、探索與畫底稿；Yau 把 R 當成思考資料的語言，2 版也更新了套件與範例 | 手上資料量大、需要重跑與比對模式的人 |
| Adobe Illustrator | 最後修整：標籤、文字、顏色、版面與匯出；2024 年書評者 Loth 提醒它要付費、有學習曲線，也有 Inkscape 等替代 | 圖要印刷、或對版面細節要求高的人 |
| 網頁（HTML/CSS/JavaScript） | 互動與動畫；Yau 把它放在流程尾端，靜態與互動是兩條不同的路 | 要做網頁互動或動畫的人 |
| 小工具與紙筆 | 目錄另列 Small Visualization Tools 與 Pencil and Paper 兩節；這兩節內文我沒讀到 | 想要低成本發想或先手繪草圖的人 |

作者沒有指定讀者非用哪一種工具不可。他在 2020 年 Storybench 訪談說自己偏好「比較工具中立」的做法，不用一種工具吃到底。同一次訪談也說，遇到某個工具做不到他想做的事，就再找新工具補進來，工具箱會慢慢長大。實際讀這本書時，比較省力的方式是先選一條主線，例如「R 或 Python 做分析和底稿，再加一個修整工具」，其餘工具當備援。

工具會退流行，這件事這本書自己就是例子。第一版花了將近一整章講 Flash 與 ActionScript，網頁互動則用 D3 的前身 Protovis。十多年後這兩個都已退出主流，新版因此換成現在的 R、Python、JavaScript 生態與點選式工具。2011 年的書評者 Robert Kosara 也批評過，書的廣度太大，沒有程式背景的人每章換一套工具會很難吸收。他還說當時作者幾乎沒提 Tableau 這類商業工具。新版把 Datawrapper、RAWGraphs 這類點選式工具放進來，對不想一開始就寫程式的人多了一個入口。不過全書仍橫跨程式、修圖與網頁，讀者還是得自己選一條路走。

## 2024 年第 2 版改了什麼

Yau 的出版日貼文直接說，這是一本跟原本不同的書。新的軟體、新的例子、新的方法，來自又累積十多年的分析與做圖經驗，以及整個領域的變化。他在 PolicyViz 訪談說，原本只打算做一個「很簡單的更新」。後來變成換掉所有例子、重寫幾乎所有文字，「基本上是一本全新的書」；留下來的是他從 2011 年就成形的那套流程根幹。Alberto Cairo 的電子報也說，第 2 版是「a different beast」，例子、軟體、程式碼全變了。語氣和主題都更連貫；不變的是 Yau 像坐在旁邊陪你做圖的友善聲音。Wiley 則稱它是「completely updated, full-color second edition」。

具體的更新可以分成幾塊：

- **工具整組換新**。1 版的 Flash／ActionScript 與 Protovis 退場。2 版換成 Datawrapper、RAWGraphs 這兩個新工具。Adobe Illustrator、R、Python 與 HTML/CSS/JavaScript 仍保留，但更新了套件與軟體範例。書的技術編輯由資料視覺化設計師 Jan Willem Tulp 擔任，確認範例程式與軟體操作跑得通。
- **重點從探索移到溝通**。Yau 在導論回顧，十多年前寫 1 版時，視覺化實務的設計規範更嚴格，像「資料墨水比例」這類規則。當時視覺化的目的也窄，多半是分析和量化洞察。他自己在第 1 版寫的是一本探索資料的入門指南。第 2 版把重心放到「making charts to communicate」；導論說新版提供全新的例子、解釋與指引，重點是做出能溝通的圖。
- **範例全部重做**。書的官方網站說 2 版用了新的工具、資料集、方法、資源與例子。公開試讀章節裡，他重製 1874 年美國統計圖集，把同一份平均餘命資料畫成 25 種圖。他也用同一份時間使用資料做成摘要圖與動畫，並示範社群媒體圖的桌面與手機版。
- **把手機與裝置放進來**。Yau 說寫 1 版時幾乎不用考慮手機，現在設計要考慮行動裝置。第 1 章「Devices」一節寫他在發布前會至少做兩個版本，並在瀏覽器測不同尺寸。目錄也多了一章「Analyzing Data Visually」，從總覽、探索細節到引導結論。
- **章序與章名調整**。第一版的章序從說故事、處理資料、選工具，走到時間、比例、關係、差異、空間關係，最後是有目的的設計。第二版先把選工具移到處理資料前面，再把後面的資料章改成時間、類別、關係、空間四章，最後是視覺化分析與有目的的設計。結構相近，但順序和切法有動。

還有一個實務差別：第一版有簡中譯本《鲜活的数据：数据可视化指南》，由向怡寧翻譯、人民郵電出版社出版。第二版目前沒有查到中文譯本（2026-12 查）。Yau 在訪談裡被問到該買哪一版時說得很乾脆：不要買舊版，買新版，因為工具已經不一樣，新版有用得多。

## 規則派的反彈：清單是起點，不是蓋章

Yau 在第 2 版裡對規則的態度，值得單獨拉出來看。他在 2024 年出版日貼文回憶 2010 年的氣氛：一張圖只要沒勾到清單上的幾格，很多人就把它當垃圾。他補了一句「Not very nice.」導論也說，十多年前大家傾向遵守更嚴格的設計指引，例如資料與墨水的比例。當時視覺化的目的也比現在窄。

第 1 章的「Trade-offs」一節把話說白：

> A lot of visualization design advice would have you believe that there is a fixed set of rules that every chart should follow. Some people act as if there is a checklist, and the visualization is classified as unsuccessful or misleading if there are any missing boxes. However, in practice, professionals don't work through a checklist or pontificate about the placement of every single element on a chart... The goal isn't to follow a certain set of magical rules. The goal is to make the best thing you can with what you have.
> ——《Visualize This》第 2 版第 1 章（Wiley 官方試讀樣章）

他接著列了實務上的限制：回答原始問題的資料可能拿不到、某個點子在有限時間或平台上做不到、團隊沒有某種理解資料的技能。每張圖都有取捨，專業做法是在限制裡做出最好的東西。訪談裡他也回憶《紐約時報》圖表組開會時，大家直接討論「怎樣最好」，沒有逐條挑錯；因為當下有技術、人力與資料的取捨。

不過，Yau 並不是反對所有規則。他自己在 2010 年寫過〈[7 Basic Rules for Making Charts and Graphs](https://flowingdata.com/2010/07/22/7-basic-rules-for-making-charts-and-graphs/)〉。七條是檢查資料、解釋編碼、標軸、標單位、檢查幾何、附上資料來源、考慮讀者。其中一條提醒，圓的大小要用面積而非直徑。文章開頭就說這七條「有轉圜空間」，比較像一個框架，不是硬性規則；結尾也說每條都能為特殊情況打破。新版第 1 章講「清楚與洞察」時，仍然要求幾何與顏色用對、解釋編碼、用標籤給數字脈絡。差別在於，他把規則放在最後當檢查，而不是放在最前面當選圖程式。

這也跟系列前面整理的證據對得上。有些編輯部規則可以用實驗支持，例如長條從 0 起、直接標註、灰底強調。有些則要看情境，例如圖例和框線。見〈[編輯部的規則，哪些有證據](/posts/design/2026-12-10-infographic-newsroom-rules-evidence)〉。也可以看〈[讓重點跳出來](/posts/design/2026-12-10-infographic-focus-over-declutter)〉。Yau 的反彈比較像提醒：規則是新手的地板與老手的除錯清單，設計的決定要從問題、資料、讀者與限制長出來。

## 書評看到什麼，研究又補了什麼

- **寫法：第一人稱、例子驅動、圖很多**。Yau 在 2011 年的預覽說書裡「幾乎每一頁都有圖」，全彩。同年 Simply Statistics 訪談說，他寫的是當時的自己需要的書：講什麼是好圖的書很多，講「到底怎麼做」的很少。storytelling with data 的書評說它第一人稱、好讀，資料與連結都公開，讀者可以跟著做。Cairo 在 2024 年則說，那種像坐在資深設計師旁邊看他一邊工作一邊分享技巧的感覺沒變。
- **不是理論書，偏重怎麼做**。Visualising Data 的 Andy Kirk 2011 年書評說，這本書實務多於理論，「less about the why and more about the what, how and when」，適合願意學程式的人。Graphic Sociology 2012 年的書評整理出書裡反覆的流程：先用 R 或 Python 把資料畫出來找模式，再進 Illustrator 修整與標註。書評也提到 Yau 說整理資料常占他一半以上時間，但書裡沒有多談清理的苦工。
- **批評集中在廣度與取捨**。Robert Kosara 在 Science 的書評附註說，書很完整，聚焦在呈現與說故事。他認為廣度太大，沒有計算背景的人每章換工具時會吸收不良；他也失望作者幾乎沒談 Tableau。Graphic Sociology 則嫌它較少用同一份資料示範不同類型的圖。2024 年 Alexander Loth 的書評說，這本書值得當資料工作者的必讀。他也提醒 Illustrator 的價格與學習曲線高；想從原始資料一路深入複雜清潔、分析流程的人，可能覺得範例不夠深。Loth 說，再深下去書會變得太厚、偏離重點。

至於後來的研究修正了什麼，要先說清楚：這本書是實作指南，裡面沒有對照實驗，也沒有宣稱「照這個流程走就一定會做出更好的圖」。能對照的是個別做法。設計研究裡，Bigelow 等人 2014 年的研究觀察一群設計師，看到不少人先憑想像畫草圖，真實資料一進來就卡住或重做。這支持 Yau 一再叮嚀的「先摸資料、先問資料問題」。站上〈[Data Sketches 怎麼把一張圖從資料做到成品](/posts/design/2026-12-10-infographic-data-sketches)〉整理了那篇研究和後續的草圖研究。另一方面，規則的證據強弱不一，要看是哪一條。Yau 的「取捨說」是實作者對職場現實的觀察，不能拿來當作所有規則都可不理的藉口。至於工具，之後又出現新的 AI 工具與 agent 工作流，這本書沒有涵蓋；它處理的是人怎麼親手把資料做成圖。

## 這本書今天還值不值得讀

Yau 自己在 PolicyViz 訪談裡說，這本書是給「知道視覺化是什麼、但不知道怎麼做」的人。放在今天，它仍然適合三種讀者。第一種是想學一套從資料到成品圖完整流程的新手；第二種是用程式做分析、但想補設計與溝通的人。第三種想知道一位資深實作者怎麼在工具與取捨之間做決定。它不是統計教科書，也不是設計理論書；想要統計深度或只想找一套工具用到尾的人，讀起來會不對味。Alexander Loth 也提到，若不做印刷或細部版面，Illustrator 不一定要照書用同一套。

版本建議很簡單：讀第二版，不讀第一版。第二版只有英文版（截至 2026 年底沒有查到中文譯本）；Wiley 頁面標的是 2024 年出版、384 頁。第一版雖有簡中譯本《鲜活的数据：数据可视化指南》，但工具與範例已過時。買之前可以先讀 Wiley 官方公開的試讀章節，看它一步一步、第一人稱的寫法合不合你。書的官方網站也說可以整本讀完，也可以先跳到跟手上資料類型相關的那一章。書裡沒有 AI 或 agent 的內容，下面那張分工表是我把它的流程套到今天的工具上，不是 Yau 的主張。

## 它回答了系列的問題：規則之外，還有流程

系列一直問的是：一張好圖是怎麼被做出來的、哪些規則是證據、哪些只是共識或作者主張。Yau 這本書補上的是規則到成品之間那一段。前面的文章談過〈[先寫讀者要做的判斷，再選形式](/posts/design/2026-12-10-infographic-task-before-form)〉。也談過碰資料前要先定情境與目的，見〈[碰資料之前要先定哪些事](/posts/design/2026-12-10-infographic-kirk-dataviz-handbook)〉。Yau 從另一個方向回答同一件事：圖表的形式由對資料的提問、讀者是誰、在什麼裝置上看，以及當下的限制一層一層決定。資料類型只是其中一個線索。

對要寫 agent skill 的人來說，這本書最有用的是它的順序。規則可以寫成最後輸出的檢查清單。流程裡有幾個問題需要人拍板：要問什麼、這個離群值是真的還是錯的、這個目的該犧牲哪個細節、這張圖要讓誰第一眼看到什麼。系列談 agent 分工的〈[把設計判斷拆成四種](/posts/design/2026-12-10-infographic-four-kinds-of-judgment)〉把判斷拆成腳本、知識、範例與人。Yau 的流程剛好可以標出這四種判斷各落在哪一步。

## 把流程拆給 agent：哪些交出去，哪些自己留著

下面這張表是把 Yau 公開可見的流程套到 agent 分工上，不是書的主張。書裡沒有談 AI，工具也是給人操作的；但照著它的步驟拆，就會發現哪些工作可以批次、比對、重跑，哪些只能由人做決定。

| 步驟 | Yau 的做法（公開材料） | 可以交給 agent | 留在自己手上 |
|---|---|---|---|
| 1. 問問題、定目的 | 從日常好奇出發；先問資料問題，再決定要跟誰溝通什麼（第 1 章 Exploration／Communication） | 依欄位與資料字典列出可查的問題，標出哪些需要外部資料才答得出來 | 選一個值得回答的問題，決定讀者是誰、這張圖要讓他做什麼 |
| 2. 檢查資料 | 檢查樣本、缺值、離群值是真的還是錯的、計算有沒有錯（第 1 章 Verification） | 寫腳本算缺值、重複、範圍與分組；列出異常列與資料品質摘要 | 判斷離群值是資料特性還是錯誤、資料可不可比、能不能用 |
| 3. 探索 | 快速、不求修飾的探索圖，在 R 裡一邊畫一邊問下一個問題，先看資料呈現什麼模式 | 批次產出探索圖與切面，列出模式候選與反例 | 看圖決定哪個發現值得追，哪個是假象或已知現象 |
| 4. 選圖與草稿 | 同一份資料有多種畫法；依目的、讀者、裝置決定 | 依任務列 3–5 個形式候選與草稿，標出各自的取捨 | 依目的選一個，說明為什麼砍掉其他 |
| 5. 做圖與設計 | 程式或工具完成底稿；設計引導視覺焦點；桌機與手機至少兩個版本 | 產出程式碼、版面與雙尺寸版本、初版標註與替代文字 | 定強調重點、標註措辭、配色與犧牲哪些細節；在實機上看 |
| 6. 檢查與發布 | 用幾何、標籤、單位、來源、讀者等基本規則檢查（Yau 2010 的七條） | 跑檢查清單、比對圖上的數字與原始資料、檢查連結與無障礙 | 最後通讀、向來源確認、決定要不要發布與怎麼回應讀者 |

交接的原則可以寫成一句：把能重跑、能比對、能列選項的交出去；把定義問題、判斷真假、決定取捨的留給人。這和系列談〈[AI 畫的資訊圖錯在哪](/posts/design/2026-12-10-infographic-ai-infographic-errors)〉與〈[先發散，再收斂](/posts/design/2026-12-10-infographic-diverge-then-converge)〉的教訓一致：程式層可以幫你跑很多輪，挑與定仍要是人。

## 今晚就能做的事

挑一份你手上已經有的資料，不用等新專案，照下面走一次：

1. 在紙上或記事本寫一句問題和一個讀者。例如：「要讓沒看過這份資料的同事，一分鐘內看出哪兩個月掉最多」。
2. 把資料丟給 agent，先只做檢查、不要畫圖。可以這樣下指令：「檢查這份 CSV 的缺值、重複、離群值、單位與時間範圍，列出你認為可能是輸入錯誤的列，先不要畫圖。」
3. 檢查完，請 agent 用同一份資料出三張探索圖，或自己用 R、Python 畫；選一個發現，寫成一句話。
4. 依目的選一種工具做成正式圖。要做互動就照 Yau 的順序，等靜態圖成立再進 JavaScript；要修版面就用程式產底稿，再進 Illustrator 或同類向量工具改標註與文字。
5. 發布前用 2010 年那七條掃一遍，再做桌機與手機兩個尺寸；找一個人看，問他第一眼看到什麼。
6. 最後在筆記寫三行「我交給 agent 的」和三行「我自己決定的」，下次做同類圖可以直接沿用。

## 參考資料

- [Visualize This: The FlowingData Guide to Design, Visualization, and Statistics, 2nd Edition — Wiley](https://www.wiley.com/en-us/Visualize+This:+The+FlowingData+Guide+to+Design,+Visualization,+and+Statistics,+2nd+Edition-p-9781394214860)
- [Visualize This, Second Edition — 書的官方網站](https://book.flowingdata.com/)
- [Visualize This 第 2 版第 1 章試讀樣章（Wiley 官方 PDF）](https://media.wiley.com/product_data/excerpt/63/13942148/1394214863-8.pdf)
- [Visualize This 第 2 版試讀本：導論與目錄（e-bookshelf PDF）](https://content.e-bookshelf.de/media/reading/L-23986341-745964033d.pdf)
- [Visualize This: Publication Day, Fourteen Years Later — FlowingData（2024-05-29）](https://flowingdata.com/2024/05/29/visualize-this-publication-day-fourteen-years-later)
- [Visualize This, Second Edition: Updating a Visualization Guide for My Past Self — FlowingData（2024-04-12）](https://flowingdata.com/2024/04/12/visualize-this-second-edition-updating-a-visualization-guide-for-my-past-self)
- [Visualize This (2nd ed.): Finding the Best Visualization Tools — FlowingData（2024-05-17）](https://flowingdata.com/2024/05/17/visualize-this-2nd-ed-finding-the-best-visualization-tools)
- [Visualize This: Preview — FlowingData（2011-06-17）](https://flowingdata.com/2011/06/17/visualize-this-preview/)
- [Visualize This: Brainstorming Book Ideas — FlowingData（2011-06-03）](https://flowingdata.com/2011/06/03/visualize-this-brainstorming-book-ideas/)
- [7 Basic Rules for Making Charts and Graphs — FlowingData（2010-07-22）](https://flowingdata.com/2010/07/22/7-basic-rules-for-making-charts-and-graphs/)
- [Visualize This 第 1 版書頁 — FlowingData](https://flowingdata.com/visualize-this/)
- [Episode #262: Nathan Yau — PolicyViz Podcast（2024-05-29，含逐字稿）](https://policyviz.com/podcast/episode-262-nathan-yau/)
- [How FlowingData's Nathan Yau thinks about data stories — Storybench（2020-08-17）](https://www.storybench.org/how-flowingdatas-nathan-yau-thinks-about-data-stories)
- [Interview with Nathan Yau of FlowingData — Simply Statistics（2011-12-16）](https://simplystatistics.org/posts/2011-12-16-interview-with-nathan-yau-of-flowingdata/)
- [Nathan Yau's friendly voice — The Art of Insight（Alberto Cairo，2024-05-29）](https://theartofinsight.substack.com/p/nathan-yaus-friendly-voice)
- [#datamustread: Visualize This, 2nd Edition — Alexander Loth（2024-06-01）](https://alexloth.com/datamustread-visualize-this-the-flowingdata-guide-to-design-visualization-and-statistics-2nd-edition-by-nathan-yau/)
- [Book review – Visualize This, by Nathan Yau — Visualising Data（2011-08-02）](https://visualisingdata.com/2011/08/book-review-visualize-this-by-nathan-yau/)
- [My review of Visualize This and Visual Complexity for Science magazine — eagereyes（2012-01-05）](https://eagereyes.org/blog/2012/review-visualize-visual-complexity-science-magazine)
- [visualize this — storytelling with data（2011-09）](https://www.storytellingwithdata.com/blog/2011/09/visualize-this)
- [Visualize This | book review — Graphic Sociology（2012-11-08）](https://thesocietypages.org/graphicsociology/2012/11/08/visualize-this-book-review/)
- [《鲜活的数据：数据可视化指南》— 豆瓣（簡中第 1 版，向怡宁譯，人民郵電出版社，2012）](https://book.douban.com/subject/19952397/)

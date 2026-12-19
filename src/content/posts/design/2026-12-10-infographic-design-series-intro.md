---
title: "資訊圖表設計：系列總覽"
date: 2026-12-10
category: design
type: guide
tags: [infographic, visualization, series, intro]
lang: zh-TW
description: "「資訊圖表設計」系列總覽：做一張圖的六步流程（定目標、選形式、定重點、寫字、刪、驗收），八段各在流程哪一步、五種篇目怎麼讀、證據三色標示、四條閱讀路線，以及這批研究的偏誤。"
tldr: "做一張圖先決定它要被點開、被記住還是被看懂，再依序選形式、定重點、寫字、刪、驗收；三個目標要用不同的圖和不同的驗收方式。研究最一致的幾條：好看與看懂分開量；經典規則多半有條件；聚焦比去雜訊有效；健康資訊的懶人包在隨機試驗裡多半沒贏過文字；AI 出圖要把資料和文字留在程式層。證據幾乎都來自英語讀者，中文圖表標籤沒有直接研究。"
series:
  name: "資訊圖表設計"
  order: 0
draft: false
---

> :globe: [English version](/posts/design/2026-12-10-infographic-design-series-intro-en)

「資訊圖表設計」系列共 113 篇，談怎麼把數字和概念做成讀者看得懂的圖。數據圖、懶人包、概念圖、解說影片的畫面都包含在內，每條規則都標出它背後有多少證據。前七段寫給自己動手做圖的人，第八段寫給要讓 AI 出圖的工程師。這篇總覽說明整個流程、各段在講什麼，以及該從哪裡讀起。

## 同一份資料，三張不同的圖

假設你手上有一份資料：某個新 AI 模型在五項評測（benchmark）上的分數，旁邊有三個對手模型的分數。你要把它做成圖。

先別急著開工具。這份資料至少可以做成三張完全不同的圖，取決於你要它做什麼：

| 目標 | 讀者在哪裡看到 | 圖長什麼樣 | 怎麼知道做成了 |
|---|---|---|---|
| 被點開 | 社群動態牆，手機縮圖，滑過去不到一秒 | 一個大數字加一句結論（「程式題第一」），模型名稱、品牌色，沒有座標軸 | 點擊率、停留時間 |
| 被記住 | 簡報的一頁、文章的封面圖，看幾秒就翻過去 | 標題就是訊息，畫面只放一個辨識度高的元素，例如把領先最多的那一項放大 | 隔天問讀者，他說得出那句結論 |
| 被看懂 | 技術文章正文，讀者會停下來讀 | 五項評測各一列的點圖（每個分數畫成一個點），對手灰色、新模型一個強調色，分數與差距直接標在點旁邊，註明測試條件 | 問讀者「哪一項輸給對手、差多少」，他答得對 |

三張都是「好圖」，但沒有一張能同時做到三件事。第一張拿去技術文章，讀者看不出它在哪些項目輸；第三張放進動態牆，沒有人會停下來。研究也是把這三件事分開量的。一組大型線上實驗發現，讀者在[前 500 毫秒就對一張資訊圖的好不好看形成穩定判斷](https://valt.cs.tufts.edu/pdf/harrison2015infographic.pdf)。這個判斷主要看色彩和畫面複雜度。受試者每張只看半秒，實驗量的是喜不喜歡，沒有量看不看得懂。

這個系列就從這一步開始：動手前先寫下這張圖的目標。

## 做一張圖的六步

整個系列可以收成六個依序的決定。每一步都有一個要先回答的問題：

1. **定目標**：這張圖要被點開、被記住，還是被看懂？讀者會在哪裡、花多少時間看它？（要讀者照著做，例如去打疫苗，是第四種目標，第 1 篇會一起談。）
2. **選形式**：讀者要做什麼判斷？讀一個值、比大小、看趨勢、找異常，還是懂一個機制？哪種形式最適合那個判斷？還是根本不該畫圖，用表格或一句話就好？
3. **定重點**：讀者第一眼該看哪裡？用一個強調色、位置或大小把它拉出來，其他退成灰。
4. **寫字**：標題要不要寫結論、標註放哪裡、圖例要不要留、手機上字夠不夠大、中文與英數怎麼混排。
5. **刪**：重點定好之後，哪些東西沒在幫忙？裝飾有沒有改動到表示數字的長度、位置或面積？跟訊息相不相關？
6. **驗收**：用跟目標相符的方式檢查。被看懂的圖要問讀者問題，不是問他喜不喜歡；看不到圖的讀者也要拿得到重點；誤導的地方要在發布前抓出來。

「刪」排在「定重點」後面是刻意的。先決定要讓讀者看到什麼，再看哪些東西擋路；反過來先刪格線、刪邊框，畫面會變乾淨，但重點不會因此浮出來。

### 拿你手上的圖對一次

找一張你最近做的圖，從第一步問起，停在第一個答不出來的地方：

- 說不出它要被點開、記住還是看懂 → 卡在定目標。
- 說不出讀者看完要做什麼判斷 → 卡在選形式。
- 遮住標題，第一眼落點不是你要的那個數字 → 卡在定重點。
- 標題只是主題（「各模型分數」）、讀者要來回對圖例 → 卡在寫字。
- 有一個元素拿掉後訊息不變，你卻說不出它為什麼在 → 卡在刪。
- 你只問過同事「好不好看」 → 卡在驗收。

卡在哪一步，就從下面對應的段落開始讀。

## 八段，各在流程的哪一步

系列共 113 篇，分成八段。前七段寫給要自己做圖的人：工程師、PM、內容作者、行銷人，不需要設計背景。第八段寫給要讓 agent 出圖或審圖的 AI 工程師。

| 段 | 主要對應的步驟 |
|---|---|
| 一、開始之前 | 定目標；以及怎麼判斷一條「研究顯示」 |
| 二、選形式 | 選形式 |
| 三、重點、顏色、字 | 定重點、寫字、刪，部分驗收（無障礙、誤導） |
| 四、地圖與不確定性 | 選形式與定重點，用在地圖和機率資料 |
| 五、概念圖、圖示、插畫 | 選形式（沒有數字的圖）、刪（裝飾留不留） |
| 六、一串畫面與影片 | 選形式（靜態、捲動、影片）、寫字（旁白與字幕） |
| 七、讀者條件與工作流程 | 寫字（手機與中文）、驗收（誰看過才能發布） |
| 八、做成 agent skill | 六步全部，重點在驗收能不能交給程式 |

### 一、開始之前

這一段回答：一張圖的目標有哪幾種，研究分別量到什麼；以及看到「研究顯示」時，該信幾分。第 1 篇也談第四種目標「讓人照做」，量的是接種率這類實際行為。

- [被點開、被記住、被看懂是三件事](/posts/design/2026-12-10-infographic-click-remember-understand)
- 延伸：[Borkin 2013／2016 的記憶度研究](/posts/design/2026-12-10-infographic-borkin-memorability)、[Kosara & Haroz 2018 談「研究顯示」能信幾分](/posts/design/2026-12-10-infographic-kosara-haroz-replication)

### 二、選形式

這一段回答：同一份資料該畫成什麼，什麼時候不用畫。經典的「位置比角度準」從哪裡來、在什麼任務下成立，被奉為經典的圖今天的讀者還讀不讀得懂。

- [先寫讀者要做的判斷，再選形式](/posts/design/2026-12-10-infographic-task-before-form)
- [什麼時候該用表格，不要畫圖](/posts/design/2026-12-10-infographic-when-to-use-tables)
- [表格排版：對齊、數字字型、斑馬紋的證據](/posts/design/2026-12-10-infographic-table-typesetting)
- [圓餅、3D 與面積圖示錯在哪](/posts/design/2026-12-10-infographic-pie-3d-area)
- 延伸：[Cleveland & McGill 的排序實驗](/posts/design/2026-12-10-infographic-cleveland-mcgill-heer-bostock)、[Cleveland《The Elements of Graphing Data》](/posts/design/2026-12-10-infographic-cleveland-elements-of-graphing-data)、[Zacks & Tversky 的長條與折線實驗](/posts/design/2026-12-10-infographic-zacks-tversky-bars-lines)、[Bertin《圖形符號學》](/posts/design/2026-12-10-infographic-bertin-semiology-of-graphics)、[Munzner《Visualization Analysis and Design》](/posts/design/2026-12-10-infographic-munzner-visualization-analysis-design)、[Ware《Information Visualization》](/posts/design/2026-12-10-infographic-ware-information-visualization)、[Few《Show Me the Numbers》](/posts/design/2026-12-10-infographic-few-show-me-the-numbers)、[Minard 與 Nightingale 重考](/posts/design/2026-12-10-infographic-minard-nightingale-playfair)、[Cairo《How Charts Lie》](/posts/design/2026-12-10-infographic-cairo-how-charts-lie)、[Cairo《The Functional Art》](/posts/design/2026-12-10-infographic-cairo-functional-art)、[Cairo《The Truthful Art》](/posts/design/2026-12-10-infographic-cairo-truthful-art)

### 三、重點、顏色、字

這一段回答：怎麼讓讀者先看到對的地方，顏色怎麼選，標題和標註怎麼寫。後半談看不到圖的讀者，以及哪些編輯部規則有證據、哪些只是習慣。

- [讓重點跳出來：聚焦勝過去雜訊](/posts/design/2026-12-10-infographic-focus-over-declutter)
- [配色的五個決定（含色盲）](/posts/design/2026-12-10-infographic-color-decisions)
- [圖表標題要寫結論嗎](/posts/design/2026-12-10-infographic-conclusion-titles)
- [投影片標題寫一句結論：assertion–evidence 的實驗、反證與改稿做法](/posts/design/2026-12-10-infographic-assertion-evidence-slides)
- [字放哪裡：直接標註、圖例、指引線與標註量](/posts/design/2026-12-10-infographic-annotation-legends)
- [替代文字之外：讓看不到圖的人也讀到重點](/posts/design/2026-12-10-infographic-accessibility-beyond-alt)
- [編輯部的規則，哪些有證據](/posts/design/2026-12-10-infographic-newsroom-rules-evidence)
- 延伸：[Tufte《The Visual Display of Quantitative Information》](/posts/design/2026-12-10-infographic-tufte-visual-display) 與 [《Envisioning Information》](/posts/design/2026-12-10-infographic-tufte-envisioning-information)、[Knaflic《Storytelling with Data》](/posts/design/2026-12-10-infographic-knaflic-storytelling-with-data)、[Minto《金字塔原理》](/posts/design/2026-12-10-infographic-minto-pyramid)、[Huff《How to Lie with Statistics》](/posts/design/2026-12-10-infographic-huff-how-to-lie)、[Wong《WSJ Guide to Information Graphics》](/posts/design/2026-12-10-infographic-wong-wsj-guide)、[Smith《How Charts Work》](/posts/design/2026-12-10-infographic-smith-how-charts-work)、[Schwabish《Better Data Visualizations》](/posts/design/2026-12-10-infographic-schwabish-better-dataviz)、[Kosslyn《Graph Design for the Eye and Mind》](/posts/design/2026-12-10-infographic-kosslyn-graph-design)、[誰在管誤導圖表](/posts/design/2026-12-10-infographic-misleading-chart-regulation)、[PowerPoint 與哥倫比亞號](/posts/design/2026-12-10-infographic-tufte-powerpoint-columbia)、[Tufte《Beautiful Evidence》與走勢小圖](/posts/design/2026-12-10-infographic-tufte-beautiful-evidence)、[Reynolds《簡報禪》與 Duarte《slide:ology》](/posts/design/2026-12-10-infographic-presentation-zen)、[FT](/posts/design/2026-12-10-infographic-ft-visual-data) 與 [NYT](/posts/design/2026-12-10-infographic-nyt-graphics) 的圖表團隊

### 四、地圖與不確定性

這一段回答：地圖上的面積為什麼會騙人、分級怎麼選，誤差線與機率怎麼畫，讀者才不會把「可能」讀成「確定」。

- [地圖上的面積不是人：面量圖、卡托圖、點圖](/posts/design/2026-12-10-infographic-map-area-not-people)
- [分級決定結論：同一份空污資料為什麼一邊黃一邊紫](/posts/design/2026-12-10-infographic-map-classification-breaks)
- [誤差線為什麼常被讀錯](/posts/design/2026-12-10-infographic-error-bars-misread)
- [把機率畫成可以數的東西](/posts/design/2026-12-10-infographic-countable-probability)
- 延伸：[Monmonier《How to Lie with Maps》](/posts/design/2026-12-10-infographic-monmonier-lie-with-maps)、[Spiegelhalter 談不確定性](/posts/design/2026-12-10-infographic-spiegelhalter-uncertainty)、[Gigerenzer《Risk Savvy》](/posts/design/2026-12-10-infographic-gigerenzer-risk-savvy)、[颶風錐與颱風潛勢圖](/posts/design/2026-12-10-infographic-hurricane-cone-typhoon)、[Our World in Data](/posts/design/2026-12-10-infographic-our-world-in-data)

### 五、概念圖、圖示、插畫

這一段回答：沒有數字的圖怎麼畫。框、線、箭頭各有什麼意思，裝飾和插畫什麼時候幫忙、什麼時候擋路，圖示讀者第一次看得懂嗎。

- [框、線、箭頭不是裝飾](/posts/design/2026-12-10-infographic-boxes-lines-arrows)
- [裝飾不是原罪：插畫放旁邊、長條不改形、圖示當資料單位](/posts/design/2026-12-10-infographic-icons-pictographs)
- [圖示看得懂嗎：辨識度、文字標籤與理解度測試](/posts/design/2026-12-10-infographic-icon-comprehension)
- [插畫、隱喻與主視覺](/posts/design/2026-12-10-infographic-illustration-metaphor)
- 延伸：[Christiansen《Building Science Graphics》](/posts/design/2026-12-10-infographic-christiansen-science-graphics)、[Larkin & Simon 1987 談圖什麼時候比文字省力](/posts/design/2026-12-10-infographic-larkin-simon-diagrams)、[Tversky《Mind in Motion》](/posts/design/2026-12-10-infographic-tversky-mind-in-motion)、[Meirelles《Design for Information》](/posts/design/2026-12-10-infographic-meirelles-design-for-information)、[Lima《Visual Complexity》與《The Book of Trees》](/posts/design/2026-12-10-infographic-lima-trees-networks)、[Roam《The Back of the Napkin》](/posts/design/2026-12-10-infographic-roam-back-of-napkin)、[Bateman〈Useful Junk?〉與四次重做](/posts/design/2026-12-10-infographic-bateman-useful-junk)、[Snow 霍亂地圖與挑戰者號](/posts/design/2026-12-10-infographic-snow-cholera-challenger)、[Tufte《Visual Explanations》](/posts/design/2026-12-10-infographic-tufte-visual-explanations)、[Neurath 與 Isotype](/posts/design/2026-12-10-infographic-neurath-isotype)、[公共圖記號是誰發明、怎麼選出來的](/posts/design/2026-12-10-infographic-public-symbols)、[McCandless《Information is Beautiful》與它受到的批評](/posts/design/2026-12-10-infographic-mccandless-information-beautiful)、[Lupi 與 Posavec《Dear Data》](/posts/design/2026-12-10-infographic-dear-data)、[Bremer 與 Wu《Data Sketches》](/posts/design/2026-12-10-infographic-data-sketches)、[2020 防疫圖卡：總柴與口罩地圖](/posts/design/2026-12-10-infographic-taiwan-2020-pandemic-graphics)、[韓國確診者動線與中國健康碼](/posts/design/2026-12-10-infographic-korea-routes-health-code)、[D'Ignazio 與 Klein《Data Feminism》](/posts/design/2026-12-10-infographic-data-feminism)、[營養標示與包裝正面標示](/posts/design/2026-12-10-infographic-nutrition-front-of-pack)、[檢驗報告與登機證怎麼畫](/posts/design/2026-12-10-infographic-lab-reports-boarding-passes)

### 六、一串畫面與影片

這一段回答：從一張圖變成一串畫面之後，順序怎麼排、要不要做成捲動或影片、旁白要不要上字。

- [懶人包與多格畫面怎麼排](/posts/design/2026-12-10-infographic-explainer-panels)
- [捲動、點擊，還是一張靜態圖](/posts/design/2026-12-10-infographic-scroll-click-static)
- [解說影片的畫面怎麼做](/posts/design/2026-12-10-infographic-explainer-video-frames)
- 延伸：[Segel & Heer 的資料故事七種結構](/posts/design/2026-12-10-infographic-segel-heer-narrative)、[Wurman《資訊焦慮》](/posts/design/2026-12-10-infographic-wurman-information-anxiety)、[McCloud《Understanding Comics》](/posts/design/2026-12-10-infographic-mccloud-understanding-comics)、[2014 服貿懶人包](/posts/design/2026-12-10-infographic-taiwan-2014-explainers)、[The Pudding 怎麼選題](/posts/design/2026-12-10-infographic-the-pudding)、[簡訊設計與志祺七七](/posts/design/2026-12-10-infographic-simpleinfo-shasha77)、[Mayer《Multimedia Learning》](/posts/design/2026-12-10-infographic-mayer-multimedia-learning)、[佐藤雅彦《新しい分かり方》](/posts/design/2026-12-10-infographic-sato-new-wakari-kata)、[解說影片經典：Powers of Ten、白板動畫、Khan、Veritasium](/posts/design/2026-12-10-infographic-explainer-video-classics)、[Rosling 的動畫氣泡圖](/posts/design/2026-12-10-infographic-rosling-bubbles)、[Rosling《Factfulness》](/posts/design/2026-12-10-infographic-rosling-factfulness)、[Kurzgesagt](/posts/design/2026-12-10-infographic-kurzgesagt)、[3Blue1Brown](/posts/design/2026-12-10-infographic-3blue1brown-manim)

### 七、讀者條件與工作流程

這一段回答：同一張圖在手機、投影、字幕上要改什麼，中文排版有哪些規則。後半看一張圖從題目到發布，各家工作室與編輯部在哪裡設檢查點。

- [手機與中文版面的圖怎麼改](/posts/design/2026-12-10-infographic-mobile-cjk-type)
- [工作室與編輯部怎麼做一張圖](/posts/design/2026-12-10-infographic-studio-newsroom-workflow)
- 延伸：[Lupton《Thinking with Type》](/posts/design/2026-12-10-infographic-lupton-thinking-with-type)、[《字型散步 Next》](/posts/design/2026-12-10-infographic-font-walk-next)、[日本図解書：木村博之與櫻田潤](/posts/design/2026-12-10-infographic-japan-zukai-books)、[RE:LAB](/posts/design/2026-12-10-infographic-relab)、[RE:LAB《人人都能上手的資訊圖表設計術》](/posts/design/2026-12-10-infographic-relab-infographic-book)、[報導者](/posts/design/2026-12-10-infographic-twreporter)、[SCMP](/posts/design/2026-12-10-infographic-scmp-graphics)、[路標字體：英國 Transport 與美國 Clearview](/posts/design/2026-12-10-infographic-road-sign-typefaces)、[Kirk《Data Visualisation》的需求單](/posts/design/2026-12-10-infographic-kirk-dataviz-handbook)、[Beck 地鐵圖](/posts/design/2026-12-10-infographic-beck-tube-map)、[資料視覺化宣言怎麼讀](/posts/design/2026-12-10-infographic-dataviz-manifestos)

### 八、做成 agent skill

這一段回答：把前七段的判斷交給 agent 時，哪些能寫成程式檢查、哪些要給範例、哪些只能留給人。這一段假設你已經知道 agent skill 是什麼；不熟的先讀站上的 [Agent Skills：讓 AI 代理像資深工程師一樣工作的技能框架](/posts/ai/2026-04-10-agent-skills-engineering-workflows)。

- [AI 畫的資訊圖錯在哪](/posts/design/2026-12-10-infographic-ai-infographic-errors)
- [設計工具的 AI 改了什麼](/posts/design/2026-12-10-infographic-design-tool-ai)
- [為什麼 AI 做的設計都長一樣](/posts/design/2026-12-10-infographic-ai-design-sameness)
- [把設計判斷拆成四種：腳本、知識、範例、人](/posts/design/2026-12-10-infographic-four-kinds-of-judgment)
- [先發散，再收斂](/posts/design/2026-12-10-infographic-diverge-then-converge)
- 本站個案：[關卡全過，成品卻輸了](/posts/design/2026-12-10-infographic-site-case-gates-passed)
- 延伸：[Mackinlay 1986 APT](/posts/design/2026-12-10-infographic-mackinlay-apt)、[Yau《Visualize This》2 版](/posts/design/2026-12-10-infographic-yau-visualize-this)、[Wilke《Fundamentals of Data Visualization》](/posts/design/2026-12-10-infographic-wilke-fundamentals)、[Datawrapper 與 Flourish](/posts/design/2026-12-10-infographic-datawrapper-flourish)、[消失的圖表團隊](/posts/design/2026-12-10-infographic-disappearing-graphics-teams)

## 五種篇目怎麼讀

113 篇由五種篇目交錯組成。主題篇給規則與證據，其他四種是「深入一層」，放在它回答的那篇主題篇後面，只假設你讀過那篇。

| 種類 | 篇數 | 讀它得到什麼 |
|---|---|---|
| 主題篇 | 32 | 一個問題、研究怎麼說、今晚能做的動作 |
| 書籍導讀 | 45 | 書是誰在什麼時候為什麼寫的、核心主張、後來的研究修正了什麼、今天還值不值得讀 |
| 論文導讀 | 8 | 當時的問題、實驗怎麼做、量到什麼、後來的重做或反駁 |
| 經典導讀 | 16 | 一件作品、文章、影片或產品當時做了什麼，後來怎麼被傳，證據怎麼修正它 |
| 組織篇 | 12 | 一個團隊公開的流程與檢查點，你能搬走哪一張檢查表 |

時間少的話，先讀前五篇：這篇總覽、[被點開、被記住、被看懂是三件事](/posts/design/2026-12-10-infographic-click-remember-understand)、[Borkin](/posts/design/2026-12-10-infographic-borkin-memorability)、[Kosara & Haroz](/posts/design/2026-12-10-infographic-kosara-haroz-replication)，以及〈[先寫讀者要做的判斷，再選形式](/posts/design/2026-12-10-infographic-task-before-form)〉。讀完這幾篇之後，各段可以各自跳讀。

## 證據的三種標示

每篇講到一條規則時，會標出它的證據屬於哪一種：

- :green-circle: **有實驗**：有讀者實驗量過，最好有人重做過。這種也要看條件：樣本是誰、量的是理解還是喜好。
- :yellow-circle: **編輯部共識**：好幾家編輯部或設計規範都這樣寫，但沒有找到直接的讀者實驗。可以當預設值，遇到衝突時優先讓位給實驗。
- :orange-circle: **作者主張**：一本書或一位作者的看法，常常很有道理，但沒有人測過。

三種標示是這個系列自己的分法。標成「有實驗」的研究，還要再看它能信幾分。問法參考 [Kosara 與 Haroz 整理的視覺化研究效度問題](https://kosara.net/papers/2018/Kosara-BELIV-2018.pdf)，濃縮成三題：有人重做過嗎？樣本是誰？量的是理解還是喜好？

## 四條閱讀路線

不用從頭讀到尾。照你手上的工作挑一條：

**只讀主題篇。** 跳過所有導讀和組織篇，按順序讀上面八段每段「延伸」以外的篇名，連同這篇共 32 篇。每篇主題篇都會在文中連到它背後的書和論文，想深入時再點。

**做數據圖。** 適合寫技術文章配圖、做報表和簡報的人。讀一、二、三段的主題篇，再加上「誤差線為什麼常被讀錯」與「手機與中文版面的圖怎麼改」。要深入，優先讀 Cleveland & McGill、Cairo《How Charts Lie》、Knaflic《Storytelling with Data》、Schwabish《Better Data Visualizations》。

**做懶人包與影片。** 適合做社群圖卡、懶人包、解說影片的人。先讀「被點開、被記住、被看懂是三件事」「先寫讀者要做的判斷，再選形式」「讓重點跳出來」「圖表標題要寫結論嗎」。接著讀第五段與第六段的主題篇，最後讀「手機與中文版面的圖怎麼改」。導讀優先讀[服貿懶人包](/posts/design/2026-12-10-infographic-taiwan-2014-explainers)、[簡訊設計與志祺七七](/posts/design/2026-12-10-infographic-simpleinfo-shasha77)、Mayer《Multimedia Learning》、[2020 防疫圖卡](/posts/design/2026-12-10-infographic-taiwan-2020-pandemic-graphics)。

**讓 agent 出圖。** 適合要寫出圖或審圖 skill 的 AI 工程師。先讀第一段，包含 Borkin 與 Kosara & Haroz 兩篇論文導讀。再讀「先寫讀者要做的判斷，再選形式」「讓重點跳出來」「框、線、箭頭不是裝飾」，知道 agent 要做的判斷是什麼。最後讀第八段全部。

## 讀完整個系列會知道的事

1. **好看、被記住、被看懂要分開做、分開驗收。** Borkin 等人在記憶度研究裡自己寫明：[「更好記的視覺化不一定更好懂」](https://vis.csail.mit.edu/classes/6.859/readings/pdfs/Borkin-WhatMakesAVisualizationMemorable.pdf)。標題和圖講的不一致時，讀者的[回憶通常跟著標題走](https://zcliu.cs.umd.edu/vistitles/degree-of-misalignment-CHI19.pdf)，記住的是標題那句話，不一定是資料。
2. **經典規則多半有條件。** 「長條比圓餅準」在要排出大小順序時成立；只問「這塊占全部多少」時，[圓餅、甜甜圈、長條一樣準](https://journals.sagepub.com/doi/full/10.1177/14738716241259432)。照規則做之前，先確認你的讀者要做的是哪一種判斷。
3. **聚焦比去雜訊有效。** 一組對照實驗裡，[只把圖清乾淨，讀者寫出的結論沒有比雜亂版好](https://par.nsf.gov/servlets/purl/10350268)；加上結論標題、單一強調色與標註，寫出與故事相關結論的機率才明顯提高。
4. **裝飾看它有沒有參與資料，懶人包不要預設有效。** [只有本身就在表示資料的象形圖有益或至少無害](https://kosara.net/papers/2015/Haroz-CHI-2015.pdf)，多餘的圖示會讓人分心。健康傳播的隨機試驗多半是「不輸文字也沒贏」。例如一個兩萬多人的試驗裡，[醫師寄給病人的資訊圖沒有提高流感疫苗接種率，跟一般照護組差不到一個百分點](https://pmc.ncbi.nlm.nih.gov/articles/PMC12351418/)。
5. **讓 AI 出圖，資料和文字要留在程式或 SVG 層。** 文字生圖模型做資訊圖時，[表現最好的模型逐題檢查多半正確，整張全對卻不到一半](https://aclanthology.org/2026.acl-long.1713.pdf)。常見的錯是長條高度跟數字對不上、字寫錯，作者的結論是成品還要人工檢查和修改。哪些檢查能交給程式、哪些要留給人，是第八段的主題。

## 這批研究的偏誤

讀這個系列時，要記得證據從哪裡來：

- **語言**：實證幾乎都來自英語讀者。中文圖表上的標籤好不好讀，中文讀者怎麼看結論式標題和標註，目前都沒有直接研究。系列裡談中文排版時，依據是 [W3C 的中文排版需求](https://www.w3.org/TR/clreq/)這類規範，不是讀者實驗。
- **受試者**：多數是大學生和線上受試平台的參與者，做的是短而抽象的任務。健康傳播的隨機試驗是少數在真實場景量的。
- **時間**：經典研究集中在 1984 到 2016 年。每個子題都補了 2024 年以後的研究，但記憶度還沒有近年的嚴謹重做。
- **地區**：有讀者實驗的經典集中在英美，例如[颶風預報圖](/posts/design/2026-12-10-infographic-hurricane-cone-typhoon)、[路標字體](/posts/design/2026-12-10-infographic-road-sign-typefaces)、[倫敦地鐵圖](/posts/design/2026-12-10-infographic-beck-tube-map)。非英語圈的做法只找到台灣的 RE:LAB 與日本的図解書，韓國和中國大陸沒有找到可用的一手方法論。
- **AI 段**：研究量的是模型輸出跟參考答案或評審的一致程度，還沒有一篇量讀者看了 AI 做的圖之後懂了多少。
- **本站個案**：第八段最後一篇記錄本站 skill 的四輪盲測，每輪一位評審、一張圖、題目不同，是個案，不是實驗。

所以碰到中文長圖、手機直式懶人包這類情況，系列給的建議多半是從英語研究推過來的。拿去用時，最好自己找三五位目標讀者，問他們一個跟圖內容有關的問題，看答不答得對。

## 站上相關文章

「教學文章怎麼寫」系列有三篇碰到圖，談的是教學文章要不要放圖、放哪種，可以跟這個系列互補：

- [教學文章什麼時候該畫圖：流程、樹、逐步執行與比較各用哪種表示法](/posts/learning/2026-10-13-diagrams-in-teaching-articles)
- [教學文章要不要做可操作的圖](/posts/learning/2026-10-14-interactive-figures-in-teaching-articles)
- [教學文章誰讀不到：WCAG 對圖、程式碼、公式與影片的要求](/posts/learning/2026-10-14-accessibility-in-teaching-articles)

## 自我檢查

下面三張圖用的是開頭那份評測分數。各自是為哪個目標設計的？

- **圖 A**：深色背景，正中間一個很大的「92.4」，下面一行字「程式題第一」，右下角模型標誌。沒有其他數字。
- **圖 B**：五列橫向點圖，四個模型各一種點，新模型是唯一有顏色的，其他灰色。每個點旁標分數，標題寫「五項裡贏三項，數學與長文輸給對手 2 到 4 分」，圖下註明測試設定。
- **圖 C**：標題「它會寫程式，但不擅長算數」，畫面是一個機器人手拿鍵盤、旁邊一個打叉的計算機，角落用小字列出兩項分數。

<details>
<summary>答案與判準</summary>

- **圖 A：被點開。** 只有一個數字和一句話，縮圖上一秒看得完；但讀者無法從它判斷模型在哪裡輸。驗收看點擊與停留。
- **圖 B：被看懂。** 讀者能回答「哪一項輸、差多少」，強調色只給一個模型，標註直接放在點旁邊，還交代了測試條件。驗收要問讀者問題。
- **圖 C：被記住。** 標題就是訊息，插畫把它變成一個好記的畫面；但插畫沒有參與資料，讀者記住的是那句話。驗收是隔天問讀者記得什麼，同時檢查那句話有沒有把結論說過頭。

判準：看它預期讀者停留多久、讀者看完能不能回答一個關於資料的具體問題、它的驗收方式是什麼。三張都可以是好圖，錯的是把圖 A 放進技術文章，或把圖 B 當社群縮圖。

</details>

## 參考資料

- [Harrison, Reinecke & Chang (2015). Infographic Aesthetics: Designing for the First Impression. CHI](https://valt.cs.tufts.edu/pdf/harrison2015infographic.pdf)：1,278 人每張只看 500 毫秒，就對資訊圖好不好看形成穩定判斷。
- [Borkin et al. (2013). What Makes a Visualization Memorable? IEEE InfoVis](https://vis.csail.mit.edu/classes/6.859/readings/pdfs/Borkin-WhatMakesAVisualizationMemorable.pdf)：記憶度實驗，作者明言好記不等於好懂。
- [Kong, Liu & Karahalios (2019). Trust and Recall of Information across Varying Degrees of Title-Visualization Misalignment. CHI](https://zcliu.cs.umd.edu/vistitles/degree-of-misalignment-CHI19.pdf)：回憶跟著標題走。
- [Hill (2025). Are pie charts evil? Information Visualization](https://journals.sagepub.com/doi/full/10.1177/14738716241259432)：圓餅、甜甜圈、長條在部分占整體判斷上一樣準。
- [Ajani et al. (2022，2021 線上刊出). Declutter and Focus: Empirically Evaluating Design Guidelines for Effective Data Communication. IEEE TVCG](https://par.nsf.gov/servlets/purl/10350268)：去雜訊與聚焦的對照實驗。
- [Haroz, Kosara & Franconeri (2015). ISOTYPE Visualization: Working Memory, Performance, and Engagement with Pictographs. CHI](https://kosara.net/papers/2015/Haroz-CHI-2015.pdf)：參與資料編碼的象形圖才有幫助。
- [Szilagyi et al. (2025). Video and Infographic Messages From Primary Care Physicians and Influenza Vaccination Rates: A Randomized Clinical Trial. JAMA Network Open](https://pmc.ncbi.nlm.nih.gov/articles/PMC12351418/)：資訊圖與影片訊息對接種率的隨機試驗。
- [Tang et al. (2026). IGenBench. ACL](https://aclanthology.org/2026.acl-long.1713.pdf)：文字生圖模型做資訊圖的正確率評測，最好的模型整張全對率 0.49。
- [Kosara & Haroz (2018). Skipping the Replication Crisis in Visualization. BELIV](https://kosara.net/papers/2018/Kosara-BELIV-2018.pdf)：視覺化研究的效度威脅與重做。
- [W3C. Requirements for Chinese Text Layout（中文排版需求）](https://www.w3.org/TR/clreq/)：中文排版規範。

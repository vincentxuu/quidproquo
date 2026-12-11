---
title: "把選圖準則寫成程式：Mackinlay 1986 APT 的表達力、有效性，與一張沒驗證過的排名"
date: 2026-12-10
category: design
type: deep-dive
tags: [visualization, infographic, reading-guide, paper-reading, agent-skills, automation]
lang: zh-TW
series:
  name: "資訊圖表設計"
  order: 102
tldr: "APT 用兩條準則自動選圖：表達力（圖要表達資料的全部事實，也只表達這些事實）可以用邏輯檢查；有效性靠一張知覺排名，其中順序與名目資料的部分作者自己寫明沒有實測過。這張排名後來進了 Tableau Show Me、Voyager、Draco，2021 年的重測發現它在憑記憶重畫時就不成立。把規則寫進 skill 前，先標它是邏輯推得出、有實驗，還是作者推測。"
description: "導讀 Jock Mackinlay 1986 年的 APT 論文：圖是圖形語言的句子、表達力與有效性兩條準則、組合代數與 200 條規則的實作，作者自承未驗證的通道排名，以及 Show Me、Voyager、Draco 怎麼沿用、McColeman 2021 怎麼重測。"
---

> :globe: [English version](/posts/design/2026-12-10-infographic-mackinlay-apt-en)

1986 年，史丹佛的博士生 Jock Mackinlay 在《ACM Transactions on Graphics》發表〈[Automating the Design of Graphical Presentations of Relational Information](https://iihm.imag.fr/blanch/teaching/infovis/readings/1986-Mackinlay-Automating_Graphical_Presentations_Design.pdf)〉。他寫了一個叫 APT（A Presentation Tool）的程式。給它一份資料表和「哪個欄位比較重要」，它自己決定要畫散佈圖、長條圖還是網路圖，再把圖畫出來。更早已有系統會在圓餅、長條、折線三種圖之間挑一種，但規則直接寫死在繪圖程式裡。APT 把選圖背後的準則抽出來，寫成獨立、可以改的規則，再用它們組合出各種圖。

今天讓 AI 出圖的人，做的是同一件事：把設計判斷寫成提示詞、skill 或檢查規則。APT 是選圖自動化這條路的起點，而且作者在論文裡寫得很誠實。哪些規則是邏輯推出來的，哪些有實驗，哪些是他自己推測、還沒測過，他都分開交代了。後來四十年，這個分界在一次次沿用中慢慢消失。

APT 的準則後來被 Tableau、華盛頓大學的推薦系統沿用，2021 年又有人重測它的排名。把這段來龍去脈看完，你就能做一件事：把一份選圖規則逐條標上「邏輯推得出／有實驗／作者推測」，再決定哪些可以寫成硬性檢查。

## 論文要解決什麼

Mackinlay 在引言描述的處境，跟今天很像：寫應用程式的人得事先想好每一種資料要怎麼畫，而且要懂圖像設計，畫出來的圖才會好讀。他的解法是做一個「呈現工具」，應用程式只要把資料交出去，圖怎麼畫由工具負責。

要做到這件事，他說有兩個問題沒解決：

1. 設計準則要寫成程式能用的形式。
2. 工具要能產生夠多種設計，才接得住各種輸入。

第二個問題有多大，他算了一下。只看兩個二元關係，例如「每台車的價格」和「每台車的油耗」。光是欄位型態、函數關係、共用欄位的組合，就有[超過 17,000 種](https://iihm.imag.fr/blanch/teaching/infovis/readings/1986-Mackinlay-Automating_Graphical_Presentations_Design.pdf)可能的輸入。預先列一張「什麼資料配什麼圖」的清單，列不完。

整篇論文的基本假設寫在第 4 節："graphical presentations are sentences of graphical languages"。圖是圖形語言裡的句子，跟程式語言一樣有語法和語意。把「長條圖」定義成一種語言之後，就能問兩件事。第一，這種語言說得出這份資料嗎？第二，說得出的語言裡，哪一種讀者讀得最準？前者叫表達力（expressiveness），後者叫有效性（effectiveness）。

## 表達力：全部的事實，而且只有這些事實

表達力的定義只有兩個條件。要說某種圖形語言表達得出一組事實，這種語言裡得找得到一張圖（一個句子），同時滿足：

> (1) encodes all the facts in the set,
> (2) encodes only the facts in the set.

第一條很直覺：資料有的，圖要畫得出來。Mackinlay 用一個小定理示範：如果一台車對應到好幾個價格（一對多），就不能只用「在一條軸上的位置」來畫。這種畫法的慣例是每台車一個點，點在軸上的位置就是價格；一台車有兩個價格，那個點就得同時待在軸上兩個地方。Mackinlay 也說明，如果改成每一筆「車款＋價格」各畫一個點，定理就不成立。只是這種慣例比較少見，讀者通常會假設一個點代表一台車。

第二條比較容易被忽略：圖不能多說資料沒有的事。他舉的例子是 1979 年各款車的產地。把產地（美國、日本、德國、法國、瑞典）畫成橫向長條，長條有長有短，讀者自然會讀成某種排序，「好像美國車比較長、比較好」。可是產地沒有順序。所以長條圖對這份資料不具表達力，該改用只畫點、不畫長度的點圖。論文原話是："Expressing additional information is potentially dangerous because it may not be correct."

這一半的規則有個特點：**它們不需要讀者實驗**。只要定義清楚「長條圖的長度代表大小順序」，就能用邏輯證明「名目資料不能用長度畫」。Mackinlay 把每種基本圖形語言能表達哪些資料型態整理成表。例如單軸位置只能表達「一個值對一個值」的函數關係；大小與飽和度不該用在名目資料上，因為「很可能被讀成有順序」。

## 有效性：一張推測出來的排名

能表達同一份資料的圖通常不只一種。價格和油耗可以畫成一般的散佈圖，也可以讓油耗留在橫軸、價格改用圓點面積表示。哪個比較好？

Mackinlay 先把「好」縮小到一件事：讀者能不能讀得準。速度、視覺衝擊、製作成本都不管，他寫明多個準則互相衝突的情況「超出這份研究的範圍」。

接著他寫下整篇最關鍵的一段（第 6 節）：

> there does not yet exist an empirically verified theory of human perceptual capabilities that can be used to prove theorems about the effectiveness of graphical languages. Therefore, one must conjecture a theory of effectiveness …

沒有經過實驗驗證的知覺理論可以拿來證明哪種圖比較有效，所以只能「推測」一套。這套推測的核心，是 Cleveland 與 McGill 1984 年的排名：位置最準，其次是長度、角度與斜率、面積、體積，最後是顏色與密度。那個排名怎麼量出來、後來怎麼被修正，見系列〈[「位置比角度準」怎麼量出來的](/posts/design/2026-12-10-infographic-cleveland-mcgill-heer-bostock)〉。Mackinlay 對它的描述也很克制：Cleveland 與 McGill 有「一些」實驗證據支持排名的「基本性質」。

問題是 Cleveland 與 McGill 只處理數量資料。APT 還要畫順序資料（好、普通、差）和名目資料（產地）。顏色在數量排名裡墊底，用來區分類別卻很有效。所以 Mackinlay 把排名延伸成三欄：

| 數量（quantitative） | 順序（ordinal） | 名目（nominal） |
|---|---|---|
| 位置 | 位置 | 位置 |
| 長度 | 密度 | 色相 |
| 角度 | 飽和度 | 紋理 |
| 斜率 | 色相 | 連線 |
| 面積 | 紋理 | 包含 |
| 體積 | 連線 | 密度 |
| 密度 | 包含 | 飽和度 |
| 飽和度 | 長度 | 形狀 |
| 色相 | 角度 | 長度 |
| （紋理、連線、包含、形狀不適用） | 斜率 | 角度 |
| | 面積 | 斜率 |
| | 體積 | 面積 |
| | （形狀不適用） | 體積 |

資料來源：Mackinlay（1986）圖 15，依原圖由上到下排列，上面比較準。色相是紅、黃、藍這種不同的顏色；飽和度是同一個顏色鮮豔或灰淡的程度；密度是填色的深淺。

延伸的依據是既有的心理物理學結果，加上他自己對每種知覺任務的分析。以面積為例。拿來表示數量，判斷有點誤差也只會差一點，算中等。拿來表示星期一到星期三這種順序，級距要拉得夠開才不會混淆。拿來表示鳥的種類，讀者容易把大小讀成排序，所以排得低。

然後是那句話：

> Although this extension was developed using existing psychophysical results and various analyses of the different perceptual tasks, it has not been empirically verified.

右邊兩欄，作者自己寫明沒有實測過。

排名只能比「用了不同知覺任務」的兩張圖。如果兩張候選圖用的任務一樣，排名就分不出高下。例如兩張都是用位置加圓點面積的散佈圖，差別只在重量放面積、價格放位置，還是反過來。Mackinlay 補了一條原則："Encode more important information more effectively."：比較重要的欄位，分到比較準的通道（位置、長度、顏色這些用來表示資料的視覺屬性）。所以 APT 的輸入是一串有先後的欄位，排前面的先挑位置。

## 組合：用 Bertin 的詞彙拼出各種圖

有了兩條準則，還要有東西讓它們篩選。Mackinlay 沒有列一張圖表清單，而是借用法國製圖學家 Jacques Bertin《[Semiology of Graphics](https://www.esri.com/en-us/esri-press/browse/semiology-of-graphics-diagrams-networks-maps)》的詞彙。圖由點、線、面這些標記組成，靠標記的位置和「視網膜性質」表示資料。視網膜性質指顏色、形狀、大小、飽和度、紋理、方向，不管標記放在哪裡，眼睛都分得出來。

他把這些手法拆成幾類基本圖形語言，包括單軸位置、兩軸位置（長條、折線、點圖）、視網膜性質、地圖、連線圖（樹、網路）。再定三種組合方式：

- **兩軸都相同就疊起來**：兩個城市同一個月的臭氧量，疊在同一張散佈圖上。
- **一軸相同就並排對齊**：車價長條和油耗長條共用「車款」那一軸，左右並排。
- **標記代表同一批東西就合併**：同一組點，位置表示一個欄位，顏色再表示另一個。

這個想法來自一張課表。他看到一張圖，用連線表示資工系課程的先修關係，同時用垂直位置表示開課學期，兩種平常不會一起出現的手法拼在同一張圖上。他由此想到，很多圖都可以看成幾種基本語言組合出來的。三種組合也有效果高低：合併標記最好，因為物件數不會變多；並排最差，讀者得在兩張圖之間來回看。

## APT 實際怎麼跑

實作在 Symbolics LISP 機器上，設計部分是大約 200 條邏輯規則，繪圖部分約 60 頁 LISP 程式。流程分三步：

1. **切分**：把要畫的欄位切成幾組，每組至少能被一種基本語言表達。重要的欄位先分。
2. **挑選**：每一組用表達力準則篩出候選語言，再用有效性排名排序。
3. **組合**：試著用三種組合方式把各組拼起來；拼不起來就退回上一步，換次一名的選擇。

一張圖通常要 1 到 2 分鐘才設計得出來。論文附了長條圖那條規則的寫法。表達力的條件是：自變數不能是數字，應變數要是數字。有效性的條件是長條要少於 20 根，因為「太多長條會很難讀」。論文只給了這句理由，沒有附實驗，所以照本文最後的分法，這條該標成作者推測。

APT 也會看輸出設備。可以用彩色時，四個汽車欄位畫成一張散佈圖：價格、油耗用位置，維修紀錄用顏色，重量用大小。只能黑白時，維修紀錄沒有顏色可用。飽和度被它的有效性條件刷掉，因為五級灰色會糊在一起；大小已經被重量占走。最後 APT 退回四張並排對齊的長條圖。

論文裡沒有任何使用者實驗。APT 畫出來的圖印在論文裡，當作「這套方法做得到」的展示；有沒有比人選的圖好讀，沒有量。作者在結尾也說，呈現圖形和人的知覺能力「還沒有被充分理解」，所以他選了邏輯規則這種好改的寫法，之後懂得更多再改規則。

## 四十年後，這張排名去了哪裡

### Tableau 的 Show Me：排名來自設計書，評估來自使用紀錄

Mackinlay 後來到 Tableau。2007 年他和 Pat Hanrahan、Chris Stolte 發表〈[Show Me: Automatic Presentation for Visual Analysis](https://www.tableau.com/research/publications/show-me-automatic-presentation-visual-analysis)〉，說明 Tableau 裡自動選圖的功能。Tableau 背後的視覺查詢語言 VizQL，就是以 Bertin 和 APT 的代數為基礎。

Show Me 把 APT 的想法拆成幾個預設值：依欄位型態自動挑標記（有日期就畫折線）、按一下自動加一個欄位、從 14 種圖裡建議一種。哪種圖優先當預設，靠的是一份排名。論文寫這份排名是「依照最佳實務調出來的」，來源是 Bertin、Stephen Few 和 Tufte 的書，不是實驗。

評估方式也值得看。Tableau 收集了大約 10 位熟練使用者近一年的介面操作紀錄，沒有做讀者實驗。自動挑的標記，使用者事後改掉的比例是 6.8%，算是大致挑對。但自動加欄位的指令幾乎沒人用，Show Me 按鈕的使用量也遠少於手動拖欄位。作者自己的結論很實際："Predictability is likely to be a general problem"。熟練的人要的是能預測結果，自動選圖給不了。

這篇論文還寫下 APT 沒處理的那一塊：要設計出有效的圖，得知道讀者要做什麼，而這件事「幾乎總是只在使用者腦袋裡」。Show Me 的解法是不猜任務，讓使用者自己換圖。今天的 [Tableau 說明頁](https://help.tableau.com/current/pro/desktop/en-us/buildauto_showme.htm)仍是同一套：選好欄位，Show Me 用橘框標出建議的圖型。

### Voyager 與 Draco：排名寫進推薦系統

華盛頓大學 Jeffrey Heer 的團隊（Mackinlay 也是共同作者）2015 年做了推薦系統 [Voyager](https://idl.cs.washington.edu/files/2015-Voyager-InfoVis.pdf)，2025 年拿到 [IEEE VIS 十年經典論文獎](https://ieeevis.org/year/2026/info/history/test-of-time-awards/)。它的推薦引擎「依 Cleveland 與 Mackinlay 的研究」，按欄位型態排每個通道的有效性。

2018 年的 [Draco](https://idl.cs.washington.edu/files/2019-Draco-InfoVis.pdf)（當年 [IEEE VIS 最佳論文](https://ieeevis.org/year/2026/info/history/best-paper-awards/)）把設計知識改寫成約束條件，交給求解器找最佳的圖。論文第一個示範就是用 Draco 重寫 APT 的排名。它描述 APT 的方式是：排名「informed by human-subjects studies」，有受試者研究為依據。原文那句「右邊兩欄沒有實測」，到這裡已經看不出來了。

Draco 也往前走了一步：它可以從實驗資料學權重。用 Kim 與 Heer、Saket 等人的知覺實驗資料訓練後，在實驗涵蓋的範圍內，它選的圖比人工調的權重好。但範圍外它沒有資料可學。[Draco 2](https://arxiv.org/abs/2308.14247)（2023）拿 Kim 與 Heer 實驗裡的圖對測新舊兩版，排序一致 86%，作者也提醒「權重稍微改一點，結果就可能很不一樣」。

另一篇〈[Too Many Cooks](https://arxiv.org/abs/2308.14241)〉（2023）把 30 篇知覺研究逐一灌進 Draco，基準模型就是用 APT 規則訓練的。結果是少數幾篇研究主導了推薦，其他幾乎沒有影響；地圖、平行座標這類圖，Draco 的規格根本表示不了。

### 2021 年的重測：換一種讀法，排名就不成立

[McColeman 等人](https://arxiv.org/abs/2107.11367)（2021，IEEE TVCG）在引言直說，這類通道排名不是來自專家判斷（他們引的正是 Mackinlay），就是來自某一種特定任務。他們換了一種更接近真實的讀法：讓 49 名受試者看一張圖，圖馬上消失，再憑記憶把剛才的 2、4 或 8 個值畫回來。比的是長條、折線、熱度圖、泡泡圖、沒對齊的長條，以及用線段角度表示數值的「風向圖」，共六種畫法。

結論寫在摘要："The ranking did not hold, even for reproductions of only 2 marks"。只有兩個值時排名就不成立，值變多時排名又跳來跳去。影響更大的是其他因素，例如值的個數、每個值本身的大小。這些因素的影響，比選哪個通道大了約十倍。

這跟系列〈[「位置比角度準」怎麼量出來的](/posts/design/2026-12-10-infographic-cleveland-mcgill-heer-bostock)〉整理的其他重測（Saket 2019、Kim 與 Heer 2018、Lee 2026）方向一致：排名會隨任務和讀者改變。

那些重測多半在測數量那一欄。APT 自己延伸的順序與名目兩欄，測到的只有零星幾格。[Taieb-Maimon 等人](https://doi.org/10.1080/10447318.2022.2118009)（2022）請分析師在數量、順序、名目三種資料上找異常值。位置在三種資料上都勝過大小和飽和度，跟排名的頂端一致。這份研究找不到公開全文，只讀得到摘要，看不出大小和飽和度誰前誰後。[Zeng 等人](https://arxiv.org/abs/2109.01271)（2021）整理既有的知覺實驗後也指出，設計空間裡還有大量組合沒有被實驗比較過。排名中段那十幾格的先後，到今天大多仍是 1986 年的推測。

### 換成 LLM 當檢查員

2026 年 [Sinnona 等人](https://arxiv.org/abs/2602.20084)把 Draco 的設計原則寫成自然語言，請 LLM 檢查約 2,000 份 Vega-Lite 規格（用 JSON 描述一張圖的格式）有沒有違規。摘要的結論是，目前最強的幾個模型修正違規做得比較好，要可靠地抓出違規反而比較弱。規則從邏輯程式搬到提示詞，「這條規則從哪來、有沒有測過」一樣沒有跟著搬過去。

## 這篇論文今天還值得讀嗎

值得，而且要讀原文，因為原文比後來的引用更謹慎。

建議讀第 5、6 節，大約十頁。第 5 節的表達力準則今天幾乎原封不動可用：名目資料不用長度和大小、不連續的資料不畫成折線、一個點不能同時代表兩個值。它們靠定義和邏輯成立，不會因為換一批受試者就失效。第 6 節要當成一份假設來讀：作者告訴你哪一欄有實驗、哪一欄是推測，這個分法本身就是最值得學的東西。

組合代數與實作那幾節，今天的圖表語法（Vega-Lite、ggplot2）已經做得更完整，可以略讀。

## 把規則交給 agent 時，先分三種來源

把選圖、改圖的判斷交給 agent，要先分清楚哪些能寫成程式檢查、哪些只能當建議、哪些得留給人（完整分法見〈[把設計判斷拆成四種](/posts/design/2026-12-10-infographic-four-kinds-of-judgment)〉）。APT 是最早的一次嘗試，它的規則可以按來源分成三類：

| 規則的來源 | APT 的例子 | 寫成 skill 時 |
|---|---|---|
| 邏輯推得出 | 名目資料不能用長條長度；一對多不能用單軸位置 | 寫成硬性檢查，違反就擋 |
| :green-circle: 有實驗 | 數量資料用位置比面積準（Cleveland 與 McGill，只限讀精確比例） | 寫成預設值，附上實驗條件 |
| :orange-circle: 作者推測 | 順序資料密度排第二、名目資料紋理排第三 | 只當候選排序，標「未驗證」，允許被覆寫 |

Show Me 的預設排名是另一種來源，系列裡標成 :yellow-circle: 編輯部共識：好幾本設計書都這樣寫，但沒有直接的讀者實驗。寫成 skill 時跟作者推測一樣處理。

還有一類 APT 一開始就沒做：讀者要做什麼判斷。Show Me 承認推不出來，所以讓使用者自己選。交給 agent 時，這一題要由人在提示詞裡寫明，例如「讀者要比較兩組平均」，不要讓模型猜。怎麼把判斷寫成一句話，見〈[先寫讀者要做的判斷，再選形式](/posts/design/2026-12-10-infographic-task-before-form)〉。

判斷一條標成「有實驗」的規則能信幾分，可以用〈[「研究顯示」能信幾分](/posts/design/2026-12-10-infographic-kosara-haroz-replication)〉的三個問題：有人重做過嗎？樣本是誰？量的是理解還是喜好？

## 今晚就能做的事

打開你給 agent 的選圖規則，可能是 skill 檔、提示詞或 lint 設定，逐條在行尾加一個標籤：

- `[邏輯]`：從定義就推得出，例如「名目資料不用長度」。
- `[實驗：出處｜條件]`：例如「位置比角度準｜Cleveland & McGill 1984｜讀精確比例」。
- `[未實測]`：找不到實驗，只是作者推測或設計書這樣寫。

標完之後只做一件事：把 `[邏輯]` 的那幾條改成會擋下輸出的檢查，其餘留在建議區。下次有人說「研究顯示某某通道比較好」，先找它屬於哪一欄。

## 參考資料

- Mackinlay, J. (1986). [Automating the Design of Graphical Presentations of Relational Information](https://iihm.imag.fr/blanch/teaching/infovis/readings/1986-Mackinlay-Automating_Graphical_Presentations_Design.pdf). *ACM Transactions on Graphics*, 5(2), 110–141. [doi:10.1145/22949.22950](https://doi.org/10.1145/22949.22950)
- Mackinlay, J., Hanrahan, P., & Stolte, C. (2007). [Show Me: Automatic Presentation for Visual Analysis](https://www.tableau.com/research/publications/show-me-automatic-presentation-visual-analysis). *IEEE TVCG*, 13(6), 1137–1144. [doi:10.1109/TVCG.2007.70594](https://doi.org/10.1109/tvcg.2007.70594)
- Tableau. [Use Show Me to Start a View](https://help.tableau.com/current/pro/desktop/en-us/buildauto_showme.htm). Tableau Desktop 說明文件.
- Bertin, J. [Semiology of Graphics: Diagrams, Networks, Maps](https://www.esri.com/en-us/esri-press/browse/semiology-of-graphics-diagrams-networks-maps). Esri Press（法文原版 1967）.
- Wongsuphasawat, K., Moritz, D., Anand, A., Mackinlay, J., Howe, B., & Heer, J. (2016). [Voyager: Exploratory Analysis via Faceted Browsing of Visualization Recommendations](https://idl.cs.washington.edu/files/2015-Voyager-InfoVis.pdf). *IEEE TVCG*, 22(1).
- Moritz, D., Wang, C., Nelson, G. L., Lin, H., Smith, A. M., Howe, B., & Heer, J. (2019). [Formalizing Visualization Design Knowledge as Constraints: Actionable and Extensible Models in Draco](https://idl.cs.washington.edu/files/2019-Draco-InfoVis.pdf). *IEEE TVCG*, 25(1), 438–448.
- Yang, J., Gyarmati, P. F., Zeng, Z., & Moritz, D. (2023). [Draco 2: An Extensible Platform to Model Visualization Design](https://arxiv.org/abs/2308.14247). arXiv:2308.14247.
- Zeng, Z., Yang, J., Moritz, D., Heer, J., & Battle, L. (2023). [Too Many Cooks: Exploring How Graphical Perception Studies Influence Visualization Recommendations in Draco](https://arxiv.org/abs/2308.14241). arXiv:2308.14241.
- McColeman, C. M., Yang, F., Brady, T. F., & Franconeri, S. (2022). [Rethinking the Ranks of Visual Channels](https://arxiv.org/abs/2107.11367). *IEEE TVCG*, 28(1).
- Taieb-Maimon, M., Ya'akobi, E., Itzhak, N., & Zaltsman, Y. (2022). [Comparing Visual Encodings for the Task of Anomaly Detection](https://doi.org/10.1080/10447318.2022.2118009). *International Journal of Human–Computer Interaction*.（只讀到摘要）
- Zeng, Z., Xie, M., Gouzoulis, M., & Battle, L. (2021). [Are We There Yet? A Review on Existing Perceptual Theory and Experiment Support for Visualization Recommendation Systems](https://arxiv.org/abs/2109.01271). arXiv:2109.01271.
- Sinnona, M., et al. (2026). [Do Large Language Models Understand Data Visualization Principles?](https://arxiv.org/abs/2602.20084) arXiv:2602.20084.
- IEEE VIS. [Test-of-Time Awards](https://ieeevis.org/year/2026/info/history/test-of-time-awards/)、[Best Paper Awards](https://ieeevis.org/year/2026/info/history/best-paper-awards/).

---
title: "讓重點跳出來：聚焦勝過去雜訊，一個重點、一個強調色、其餘灰"
date: 2026-12-10
category: design
type: guide
tags: [visualization, infographic, design]
lang: zh-TW
series:
  name: "資訊圖表設計"
  order: 19
tldr: "只刪格線、邊框和多餘顏色，讀者看完記得的重點跟雜亂版差不多，只是覺得比較專業；把要講的那組資料上一個強調色、其餘改灰，再配一句同色標註，讀者寫出作者想講的結論的機率約是 2.5 到 3 倍。動手順序是先定一個重點、全部設灰、只替重點上色並寫一句標註，最後才決定要刪哪些東西。"
description: "去雜訊與聚焦兩條常見圖表建議的實驗證據：Tufte 的 data-ink 主張、Ajani 等人 2021 年把兩者拆開比較的實驗、強調要用單一特徵且差距夠大、分組靠位置還是靠框的研究衝突，以及同一張技術比較圖的雜亂版、去雜訊版、聚焦版。"
---

> :globe: [English version](/posts/design/2026-12-10-infographic-focus-over-declutter-en)

改圖表最常聽到的建議是「刪」：刪格線、刪邊框、刪背景色、刪 3D、顏色只留一種。刪完的圖確實乾淨，但讀者有沒有因此看到你要他看的東西？

有一個實驗把這件事拆開來測。研究者把同一張圖做成三個版本：雜亂版、去雜訊版、去雜訊再加聚焦的版本，請大學生看 10 秒後憑記憶重畫、寫下結論。[只去雜訊的版本，讀者記得的重點跟雜亂版沒有差別](https://par.nsf.gov/servlets/purl/10350268)。加了強調色與一句標註的版本，讀者寫出作者想講的結論的機率約是其他兩版的 2.5 到 3 倍。

讀完你可以照一個順序改圖：先決定一個重點、全部設灰、只替重點上色並寫一句標註，最後才決定要不要刪東西。

這篇接在〈[先寫讀者要做的判斷，再選形式](/posts/design/2026-12-10-infographic-task-before-form)〉之後：形式選好了，接著要讓讀者在那張圖裡先看到對的地方。如果還沒決定這張圖要被點開、被記住還是被看懂，先讀[被點開、被記住、被看懂是三件事](/posts/design/2026-12-10-infographic-click-remember-understand)。

## 去雜訊的主張從哪來

「刪掉不承載資料的東西」最有名的版本來自 Edward Tufte 1983 年的 [The Visual Display of Quantitative Information](https://archive.org/details/tufte_visual_display_of_quantitative_information_low-res)。他把圖上代表資料的墨水叫 data-ink，主張盡量提高它占全部墨水的比例。口號是「Above all else show the data. Maximize the data-ink ratio. Erase non-data-ink.」

常被省略的是書裡正文的版本，後面多了一個但書：「Maximize the data-ink ratio, *within reason*.」Tufte 自己也寫，這條原則適用於「也許三分之二的統計圖」，其餘的圖並不適合。

後來的研究沒有替「刪」找到多少支持。[Franconeri 等人 2021 年的綜述](https://faculty.sites.iastate.edu/tesfatsi/archive/tesfatsi/ScienceOfVisualDataCommunication.FranconeriEtAl2021.pdf)整理之後的結論是：去雜訊能不能讓人覺得比較好看，證據好壞參半；能不能讓人讀得更快更準，幾乎沒有證據。同一篇綜述轉引的研究裡，有的發現受試者反而偏好比較不極簡的版本（Inbar 等人 2007）。也有的發現刪掉刻度讓人算平均略快，刪掉其他元素反而變慢（Gillan 與 Richman 1994）。

所以「刪」不是錯，只是證據撐不起它當第一步。真正被實驗支持的是另一件事。

## 一個實驗把「刪」和「聚焦」拆開

[Ajani 等人 2021 年的 Declutter and Focus](https://par.nsf.gov/servlets/purl/10350268)（[TVCG](https://doi.org/10.1109/TVCG.2021.3068337)）用的六張圖改編自 Cole Nussbaumer Knaflic 的《Storytelling with Data》，Knaflic 本人也是共同作者。每張圖做三個版本：

| 版本 | 做了什麼 |
|---|---|
| 雜亂版 | 每類一色、格線、粗邊框、背景色、刻度、資料點記號、重複的數字標籤、斜排文字、3D 陰影 |
| 去雜訊版 | 拿掉背景、所有顏色、邊框、格線、刻度；文字改橫排、標題靠左、加留白、圖例改成直接標註 |
| 聚焦版 | 在去雜訊的灰階圖上，替要講的那幾個資料點加一個強調色，再加一句標註說出結論，標註的關鍵字用同一個顏色 |

24 名大學生每人看六張圖，每張 10 秒，然後憑記憶重畫、寫下「這張圖可以得出什麼結論」，最後三個版本並排打分數。

結果分成兩半：

- **只去雜訊**：重畫的內容、寫出的結論都跟雜亂版沒有顯著差別。分數上唯一明顯提高的是「看起來專業」。
- **去雜訊再聚焦**：寫出作者想講的結論的機率，是雜亂版的 2.96 倍、去雜訊版的 2.49 倍；重畫時也比較會畫出被強調的那部分。

最能說明差別的是監獄那張圖。圖上最長的長條是「移民」，作者要講的是兩根都跟毒品有關的長條。看沒有聚焦的兩個版本時，沒有任何人畫出或寫出毒品那個趨勢，約一半的結論寫「移民是入獄的主要原因」。聚焦版有一半的人畫出了毒品那兩根。讀者沒人引導時，會去看最大、最顯眼的東西，不一定是你要講的東西。

同一個實驗也看得出聚焦在哪裡幫助不大。花卉種子那張圖，雜亂版裡本來就有一組很顯眼的分岔線條，恰好就是聚焦版要強調的趨勢，所以聚焦只多了一點效果。你要講的如果已經是圖上最顯眼的形狀，聚焦的作用就小；要講的是不起眼的那部分，才最需要它。

讀這個結果時要記得四件事：

- 受試者是 24 名大學生，作業是看 10 秒後憑記憶回想。作者自己也說，不知道結果能不能推到讀者可以慢慢看的情境。
- 聚焦版同時加了顏色和標註句，實驗分不出各自貢獻多少。作者刻意這樣設計，好讓對比最大。
- 標題改寫成敘事句，在部分圖裡算在「去雜訊」那一步，不是聚焦版才有。標題要不要寫結論是另一個問題，見同系列〈[圖表標題要寫結論嗎](/posts/design/2026-12-10-infographic-conclusion-titles)〉。
- 有些受試者覺得聚焦版「有預設立場」，因而比較不信任它。

## 強調只用一個特徵，差距要夠大

聚焦的第一步是讓那幾個資料點「一眼跳出來」。視覺研究在這裡給了兩條可以直接用的規則。

**一次只靠一個特徵。** [Healey 與 Enns 2012 年的綜述](http://web.archive.org/web/2020/http://www.csc.ncsu.edu/faculty/healey/download/tvcg.12a.pdf)整理：在一大群元素裡，只靠一個特徵（顏色不同、大小不同）就分得出的目標，約 200–250 毫秒內就能找到。要靠兩個特徵組合才分得出來的目標（例如「紅色而且是方形」），就得一個一個找。他們的建議是「最重要的資料屬性要用最顯眼的視覺特徵來呈現」。所以強調的資料點只換一件事，例如其餘都灰、它是紅色。不要讓它同時「比較粗、有點偏橘、外框虛線」，再期待讀者自己合起來看。

**差距要夠大。** [Mairena 等人的強調效果研究](https://hci.usask.ca/wp-content/cache/mendeley-file-cache/668cb985-b192-30ca-84de-31114a9bce59.pdf)用人工散佈圖和 MASSVIS 資料集裡的真實圖表，測顏色、大小、模糊三種強調，發現每一種都是差距越大越醒目，不是「有強調」或「沒強調」兩種狀態。灰色裡放一個淡藍，跟灰色裡放一個飽和的紅，是兩種不同強度的強調。

哪一種特徵最醒目，研究之間不一致。Mairena 等人量到顏色最不醒目、模糊最醒目；[Lee 等人 2026 年](https://hcil.snu.ac.kr/cms/uploads/Revisiting_Channel_Effectiveness_d6e6bb01a8.pdf)卻量到色相和面積的跳出率（一眼就被找到的比例）最高，並建議要讓東西跳出來時優先用色相，而不是明度或飽和度。兩者的圖型、曝光時間、強度設定都不同。對做圖的人來說，結論是：挑一個特徵，把差距拉開，然後自己縮小看一眼確認它真的跳出來，不要以為「有上色」就夠了。

用顏色時，編輯部的做法跟實驗方向一致。[Datawrapper 的配色建議](https://www.datawrapper.de/blog/emphasize-with-color-in-data-visualizations)是先把所有類別設成灰色，再替重要的那個上色。顏色怎麼選、幾種顏色、色盲怎麼處理，見〈[配色的五個決定](/posts/design/2026-12-10-infographic-color-decisions)〉。

## 分組：排在一起，還是框起來

讓讀者「先看到對的地方」的另一半，是決定他先拿哪些東西來比。這裡有兩份研究，結論看起來相反。

**資料圖裡，位置勝過顏色。** [Xiong Bearfield 等人 2023 年](https://arxiv.org/pdf/2310.02076)請讀者看分組長條圖，寫下第一個想到的結論。讀者會先比「一組」再比單根長條，而決定哪些長條算一組的，主要是空間上靠得近，顏色相同的效果比較弱。更要注意的是：讀者一旦用某種方式分好組，就不會再考慮其他分法。所以你要讀者比 A 和 B，就把 A 和 B 排在一起，不要隔開兩根再塗同色。

**概念圖裡，框很有效。** [Bae 與 Watson 2014 年](https://vis.cs.ucdavis.edu/vis2014papers/TVCG/papers/1973_20tvcg12-bae-2346998.pdf)請受試者看一張有多層分組的圖，再用資料夾把自己看到的層級重建出來。結果是多種分組線索互相加強時最好，框（共同區域）特別能傳達結構，單靠對齊效果弱。

兩份研究的材料不同：一個是長條圖，一個是概念結構。目前沒有同一個實驗直接比較資料圖上的「位置」和「框」。實務上可以這樣分：

- 資料圖：要一起比的東西排在一起，不靠顏色把散開的元素綁成一組。
- 概念圖有兩層以上結構時：外層用框，內層用位置或顏色，讓幾種線索指向同一種分法。

這跟「字不要裝在框裡」不衝突：那條講的是標註文字，這裡講的是用框表達「這些東西是一組」。

## 例子：同一張技術比較圖，三個版本

下面用一組虛構資料示範：六個 embedding API 各打 1,000 次請求，量 p95 延遲。你們團隊現在用的是 D，想說服主管換掉它。

**雜亂版。** 每個服務一種顏色、虛線格線、背景色、粗邊框、3D 陰影、斜排標籤、小數點兩位的數字、圖例。

![雜亂版：六根不同顏色的 3D 直條，有格線、背景色、圖例與斜排標籤](/images/posts/2026-12-10-infographic-focus-over-declutter/cluttered.svg)

**去雜訊版。** 拿掉顏色、格線、邊框與 3D，改成橫向長條由大到小排序，數字直接寫在長條尾端。乾淨多了，但這張圖沒有說哪一根是你們用的，也沒有說該看什麼。

![去雜訊版：六根同樣灰色的橫向長條，由大到小排序，尾端標數字](/images/posts/2026-12-10-infographic-focus-over-declutter/decluttered.svg)

**聚焦版。** 只多做三件事：D 改成紅色、其餘改淺灰；D 旁邊寫一句「我們目前用的服務」，用同一個紅色；A 旁邊用灰色補一句換掉能省多少。標題也改成結論句，這一步的利弊留給〈[圖表標題要寫結論嗎](/posts/design/2026-12-10-infographic-conclusion-titles)〉。

![聚焦版：D 的長條為紅色、其餘淺灰，旁邊有同色標註「我們目前用的服務」，標題寫 D 的 p95 延遲是其他五家的兩倍以上](/images/posts/2026-12-10-infographic-focus-over-declutter/focused.svg)

三張圖的差別整理如下：

| | 雜亂版 | 去雜訊版 | 聚焦版 |
|---|---|---|---|
| 讀者先看到什麼 | 顏色最搶眼的幾根、圖例 | 最長的 D | 紅色的 D，以及它是「我們的」 |
| 強調特徵 | 沒有（六種顏色互相抵消） | 沒有（只有長度差） | 只有一個：色相，紅對灰 |
| 讀者帶走的結論 | 不確定 | 「D 最慢」 | 「我們用的 D 最慢，換 A 能省 440 ms」 |

這個例子裡 D 本來就是最長的長條，去雜訊版已經讓它很顯眼，聚焦版多出來的是「這根是我們的」和「該怎麼辦」。如果你要講的是 B 和 C 只差 30 ms、可以互換，那兩根在去雜訊版裡毫不起眼，聚焦就是唯一能讓讀者看到它們的辦法。

## 什麼時候不要聚焦

聚焦等於替讀者選了一個結論，有幾種情況不適合，Ajani 等人自己也列了：

- **你還不知道重點是什麼。** 資料拿去開會是想聽大家看到什麼、一起發想時，先不要上強調色。
- **重點太多。** 一張圖要講四件事，四個強調色會變回雜亂版。拆成四張，或改用表格。Ajani 等人自己論文裡的結果圖就沒有聚焦，因為要講的趨勢太多。
- **讀者會覺得被推銷。** 實驗裡有人說聚焦版「有預設立場」而降低信任。強調的必須是圖上真的看得到的事，標註只說資料支持的話。

## 今晚就能做的事

拿一張你最近做的圖（簡報、技術文件、週報都可以），照這個順序改：

1. **寫一句重點。** 在圖旁邊寫下「讀者看完要記得的一句話」，例如「我們用的 D 最慢」。寫不出來就是上一節第一種情況，先不要聚焦。
2. **全部設灰。** 所有資料先改成同一個中灰。
3. **只替重點上一個顏色。** 那一句話提到的資料點，換成一個飽和的強調色。只換顏色，不要同時加粗、加框、換形狀。
4. **寫一句標註，關鍵字同色。** 放在被強調的資料旁邊，不放在圖例裡。
5. **縮小看一秒。** 把圖縮到手機寬度，或站遠一步看一秒。第一眼看到的如果不是那一句話講的東西，回到第 3 步把差距拉大。
6. **最後才刪。** 這時再看格線、邊框、刻度要不要留。讀者要讀出離座標軸刻度很遠的數值時（例如右上角的點要對回左邊的刻度），淡色格線留著。

## 自我檢查

**一、** 回到上面三張圖，各回答兩題：讀者第一眼會看到什麼？這張圖靠什麼特徵強調？

<details>
<summary>參考答案</summary>

- 雜亂版：第一眼多半落在最高的藍色直條或右邊的圖例；六種顏色都在搶注意力，沒有單一的強調特徵。讀者得自己決定要看哪一根，帶走的結論因人而異。
- 去雜訊版：第一眼是最長的 D；唯一的差異是長度。讀者會讀出「D 最慢」，但不知道 D 是你們在用的，也不知道你希望他做什麼。
- 聚焦版：第一眼是紅色的 D 和旁邊的紅字；強調特徵只有色相（紅對灰），標註的關鍵字用同一個紅色，把資料和結論接在一起。

</details>

**二、** 同事做了一張圖，要強調的長條同時「加粗、改成橘色、加虛線外框」。哪裡可以改？

<details>
<summary>參考答案</summary>

三個特徵疊在一起，讀者不會因此更快看到，反而讓圖變雜。只留一個：其餘長條設灰，要強調的那根用飽和的橘色，拿掉加粗和虛線框。如果縮小看還是不夠跳，把其餘的灰調得更淡，而不是再加第二個特徵。

</details>

**三、** 一張分組長條圖要讓讀者比較「台北店」和「高雄店」的營收，但兩根長條隔在圖的兩端，作者把它們塗成同一個顏色。這樣夠嗎？

<details>
<summary>參考答案</summary>

不夠。長條圖裡，讀者分組主要靠位置，顏色相同的效果比較弱；而且讀者一旦用位置分好組，就不會再想其他分法。把兩根排在一起，再決定要不要上強調色。

</details>

## 參考資料

- [Ajani et al., Declutter and Focus: Empirically Evaluating Design Guidelines for Effective Data Communication（IEEE TVCG, 2021）](https://par.nsf.gov/servlets/purl/10350268)
- [Franconeri et al., The Science of Visual Data Communication: What Works（Psychological Science in the Public Interest, 2021）](https://faculty.sites.iastate.edu/tesfatsi/archive/tesfatsi/ScienceOfVisualDataCommunication.FranconeriEtAl2021.pdf)
- [Tufte, The Visual Display of Quantitative Information（1983，archive.org 掃描本）](https://archive.org/details/tufte_visual_display_of_quantitative_information_low-res)
- [Healey & Enns, Attention and Visual Memory in Visualization and Computer Graphics（IEEE TVCG, 2012）](http://web.archive.org/web/2020/http://www.csc.ncsu.edu/faculty/healey/download/tvcg.12a.pdf)
- [Mairena, Dechant, Gutwin & Cockburn, A Baseline Study of Emphasis Effects in Information Visualization](https://hci.usask.ca/wp-content/cache/mendeley-file-cache/668cb985-b192-30ca-84de-31114a9bce59.pdf)
- [Lee et al., Revisiting Channel Effectiveness: A Multi-Dimensional Evaluation with Primitive Visual Stimuli（IEEE TVCG, 2026）](https://hcil.snu.ac.kr/cms/uploads/Revisiting_Channel_Effectiveness_d6e6bb01a8.pdf)
- [Xiong Bearfield, Stokes, Lovett & Franconeri, What Does the Chart Say? Grouping Cues Guide Viewer Comparisons and Conclusions in Bar Charts（2023）](https://arxiv.org/pdf/2310.02076)
- [Bae & Watson, Reinforcing Visual Grouping Cues to Communicate Complex Informational Structure（IEEE TVCG, 2014）](https://vis.cs.ucdavis.edu/vis2014papers/TVCG/papers/1973_20tvcg12-bae-2346998.pdf)
- [Datawrapper, How to emphasize with color in data visualizations](https://www.datawrapper.de/blog/emphasize-with-color-in-data-visualizations)
- [被點開、被記住、被看懂是三件事](/posts/design/2026-12-10-infographic-click-remember-understand)

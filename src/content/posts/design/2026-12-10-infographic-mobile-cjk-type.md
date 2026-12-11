---
title: "手機與中文版面的圖怎麼改：用視角換算字級、先刪再縮、標點禁則與從右往左讀的時間軸"
date: 2026-12-10
category: design
type: guide
tags: [visualization, infographic, mobile, traditional-chinese, cjk]
lang: zh-TW
series:
  name: "資訊圖表設計"
  order: 89
tldr: "字級用觀看距離換算：中文字在手機約 32 公分的距離下，字高至少 2.3 公釐，低於這個值閱讀速度就開始往下掉。手機版先刪標註、把並排改成上下排，最後才縮字；中文標點不放行首、引號用「」、中英之間的空隙不超過四分之一個字寬；時間軸一律標起訖或箭頭，從右往左讀的讀者才不會把上升看成下降。"
description: "把桌面版資訊圖改成手機版的做法：用視角換算最小字級（Legge 2011、Wang 2019）、378 組大小螢幕圖表的改法（Kim 2021）、clreq 標點禁則與中西混排間距、教育部引號規則、Netflix 繁中字幕每行 16 字每秒 9 字，以及從右往左讀的讀者的時間軸實驗（Gorelik 2025），附中文排版五項檢查。"
---

> :globe: [English version](/posts/design/2026-12-10-infographic-mobile-cjk-type-en)

同一張圖，通常會被三種人看到。坐在電腦前的人，眼睛離螢幕大約半公尺；滑手機的人，把螢幕拿在三十公分左右；坐在會議室後排看投影的人，離布幕可能有八公尺。三種距離下，同樣「12 點」的字，看起來大小差很多。

做圖的人多半只在電腦上看過自己的圖。等到讀者在手機上打開，常見的狀況是：軸上的數字小到要放大、圖例和線離得太遠、中文標籤斷行後，逗號跑到下一行的開頭。這篇處理兩件事：手機上的圖要怎麼改，以及中文字放在圖上時，有哪些排版規則可以照著檢查。字要放在哪裡，系列另有〈[字放哪裡：直接標註、圖例、指引線與標註量](/posts/design/2026-12-10-infographic-annotation-legends)〉專門談，這裡假設你已經決定好要標哪些字。

## 字級的單位是視角，不是點數

眼睛接收到的是字在視網膜上的大小，它由字的實際大小和觀看距離一起決定。所以視覺科學量字級，用的單位是視角：字的高度在眼睛前面張開幾度。換算很簡單：

> 視角（度）≈ 57.3 × 字高 ÷ 觀看距離（兩者用同一個單位）

一篇[視覺科學與字體排印的回顧](https://pmc.ncbi.nlm.nih.gov/articles/PMC3428264/)（Legge 與 Bigelow 2011）整理出英文的「流暢閱讀範圍」：小寫 x 的高度只要有 0.2° 以上，讀者就能用最快的速度讀，40 公分外大約是 1.4 公釐。低於這個下限，閱讀速度會很快掉下來。

中文字有自己的數字。一項 [2019 年的中文閱讀實驗](https://pmc.ncbi.nlm.nih.gov/articles/PMC6456801/)（Wang 等人）請研究生用一字接一字快速閃過的方式讀中文和英文，字一步步縮小，找出閱讀速度開始下滑的「臨界字級」。中文的平均臨界值是 24.2 角分，大約 0.4°（1° 等於 60 角分）。

同一批人讀英文時，臨界值比中文小一些。但兩邊量法不同：中文量整個字的外框高度，英文只量小寫 x 的高度。中文字本來就把字身占滿，同一個字型大小下，中文未必比較吃虧。可以直接拿來用的，是中文那個數字。

把 24.2 角分換到不同距離，就得到中文字高的下限。手機的距離取 [Bababekova 等人 2011 年](https://doi.org/10.1097/OPX.0b013e3182198792)量到的平均值：受試者看網頁時，手機平均拿在 32.2 公分（這篇我們只讀到摘要）。

| 讀者在哪裡看 | 觀看距離 | 中文字高下限（24.2 角分換算） |
|---|---|---|
| 手機 | 約 32 公分 | 約 2.3 公釐 |
| 電腦螢幕 | 約 50 公分 | 約 3.5 公釐 |
| 會議室投影 | 8 公尺 | 約 5.6 公分 |

表裡是讀者速度開始下滑的地方，不是舒適的字級。實驗受試者是視力正常的年輕人，讀的是連續文章。圖上的軸標籤和數字，讀者要做的是找到並認出來，任務不一樣。專門測中文圖表標籤要多大的研究，目前找不到。所以把表當成下限，在它上面留餘裕，年長讀者多的圖再加大。

**今晚就能做：** 把你最近做的一張圖傳到手機，打開到讀者會看到的大小，用尺量圖上最小的那個中文字。量的是整個字的外框高度，跟上面實驗量中文的方式一樣。低於 2.3 公釐，讀者的閱讀速度已經會往下掉，這張圖就該做手機版。剛好高過一點也別放心，表裡的數字只是下限。投影片也一樣：先問場地最後一排離布幕多遠，再用上面的式子算。

## 手機版先刪，再重排，最後才縮字

字太小時，最直覺的修法是整張圖等比例縮小，或把字縮小塞進去。研究和實務都指向另一個順序。

一份 [2021 年的研究](https://arxiv.org/abs/2104.07724)（Kim 等人）比對了 378 組同一張圖的大螢幕版和小螢幕版，多半來自紐約時報與華爾街日報。作者整理出 76 種改法，常見的包括拿掉一部分資料和標註、把標註搬到圖外用編號對應、對調縱軸與橫軸、把並排的圖改成上下排。作者把核心取捨叫做「密度與訊息」：版面變小，每個像素要塞的資訊就變多。刪減能保住可讀性，也可能把原本要讓讀者看到的比較一起刪掉。他們問卷調查的圖表作者，把「保住主要結論」排在最重要的位置。

版面形狀也有實驗。一項[請網路招募的受試者全程用自己手機完成的實驗](https://inria.hal.science/hal-01857469)（Brehmer 等人 2019），請受試者讀氣溫與睡眠時間的範圍圖。直線排列的版本比環狀排列的版本答得快，錯誤率差不多，受試者也普遍偏好直線版。

最後一個理由來自需要放大才看得見的讀者。[低視能者的訪談](https://www.cs.odu.edu/~sampath/publications/conferences/2024/vis_2024_yash.pdf)（Prakash 等人 2024）發現，他們在手機上把圖放大之後只看得到一小塊。資料點和軸上的數字被拆開，得來回拖動才對得起來。標籤離資料越遠，放大後越難對上。

```diagram
title: 手機版的三個改動：刪圖例、改上下排、標註只留一則
desc: 桌面版是兩張並排的小圖、右側一個圖例、下方三則標註；手機版把兩張圖改成上下排，系列名稱改寫在線尾、拿掉圖例，標註只留最重要的一則，另外兩則改寫進圖說。
caption: 示意圖。
---
<svg viewBox="0 0 440 700">
  <text class="dg-heading" x="20" y="24" dominant-baseline="central">桌面版</text>
  <rect class="dg-zone dg-zone--solid" x="20" y="44" width="400" height="152" rx="8"/>
  <text class="dg-label" x="32" y="66" dominant-baseline="central">標題：一句結論</text>
  <rect class="dg-box" x="32" y="84" width="124" height="64" rx="6"/>
  <text class="dg-label" x="94" y="116" text-anchor="middle" dominant-baseline="central">圖 A</text>
  <rect class="dg-box" x="164" y="84" width="124" height="64" rx="6"/>
  <text class="dg-label" x="226" y="116" text-anchor="middle" dominant-baseline="central">圖 B</text>
  <rect class="dg-box dg-box--ghost" x="296" y="84" width="112" height="64" rx="6"/>
  <text class="dg-label" x="352" y="116" text-anchor="middle" dominant-baseline="central">圖例</text>
  <rect class="dg-box" x="32" y="160" width="120" height="28" rx="4"/>
  <text class="dg-sub" x="92" y="174" text-anchor="middle" dominant-baseline="central">標註 1</text>
  <rect class="dg-box dg-box--ghost" x="160" y="160" width="120" height="28" rx="4"/>
  <text class="dg-sub" x="220" y="174" text-anchor="middle" dominant-baseline="central">標註 2</text>
  <rect class="dg-box dg-box--ghost" x="288" y="160" width="120" height="28" rx="4"/>
  <text class="dg-sub" x="348" y="174" text-anchor="middle" dominant-baseline="central">標註 3</text>

  <line class="dg-rule" x1="20" y1="216" x2="420" y2="216"/>
  <text class="dg-heading" x="20" y="240" dominant-baseline="central">手機版</text>
  <rect class="dg-zone dg-zone--solid" x="136" y="256" width="168" height="288" rx="12"/>
  <text class="dg-label" x="148" y="280" dominant-baseline="central">標題：一句結論</text>
  <rect class="dg-box" x="148" y="300" width="144" height="72" rx="6"/>
  <text class="dg-label" x="220" y="324" text-anchor="middle" dominant-baseline="central">圖 A</text>
  <text class="dg-sub" x="220" y="348" text-anchor="middle" dominant-baseline="central">名稱寫在線尾</text>
  <rect class="dg-box" x="148" y="384" width="144" height="72" rx="6"/>
  <text class="dg-label" x="220" y="408" text-anchor="middle" dominant-baseline="central">圖 B</text>
  <text class="dg-sub" x="220" y="432" text-anchor="middle" dominant-baseline="central">名稱寫在線尾</text>
  <rect class="dg-box dg-box--accent" x="148" y="468" width="144" height="32" rx="4"/>
  <text class="dg-sub" x="220" y="484" text-anchor="middle" dominant-baseline="central">標註 1（只留重點）</text>
  <text class="dg-sub" x="148" y="524" dominant-baseline="central">標註 2、3 寫進圖說</text>

  <line class="dg-rule" x1="20" y1="568" x2="420" y2="568"/>
  <text class="dg-label" x="20" y="592" dominant-baseline="central">變更清單</text>
  <g class="dg-badge"><circle cx="32" cy="620" r="10"/><text x="32" y="620" text-anchor="middle" dominant-baseline="central">−</text></g>
  <text class="dg-sub" x="52" y="620" dominant-baseline="central">移除 圖例：系列名稱直接寫在線尾</text>
  <g class="dg-badge"><circle cx="32" cy="648" r="10"/><text x="32" y="648" text-anchor="middle" dominant-baseline="central">↓</text></g>
  <text class="dg-sub" x="52" y="648" dominant-baseline="central">搬移 圖 B：從右邊移到圖 A 下方</text>
  <g class="dg-badge dg-badge--accent"><circle cx="32" cy="676" r="10"/><text x="32" y="676" text-anchor="middle" dominant-baseline="central">−</text></g>
  <text class="dg-sub" x="52" y="676" dominant-baseline="central">刪減 標註：三則留一則，其餘寫進圖說</text>
</svg>
```

照這個順序改：

1. **先刪。** 寫下這張圖要讀者帶走的那一句結論，刪掉和它無關的資料系列、格線、次要標註。標註超過一則，只留支撐結論的那則。
2. **再重排。** 並排的小圖改成上下排；橫向很長的時間軸，考慮只留最近一段；類別很多的直條圖，可以轉成橫條，讓類別名稱有地方寫。
3. **把字貼回資料。** 圖例改成直接寫在線尾；被刪的標註改寫成圖下一兩句話，不要縮成小字擠在圖裡。
4. **最後才調字級。** 做完前三步，字通常已經放得下。還是不夠，再對照上一節的下限縮字，不要低於它。

## 中文標點：哪些不能放在行首

手機版的圖寬度窄，標題和標註常常要換行。自動換行不懂中文禁則，最常見的結果是逗號、句號或下引號跑到第二行開頭。

W3C 的〈[中文排版需求](https://www.w3.org/TR/clreq/)〉（clreq）把行首行尾禁則分成四級，推薦的「基本處理」是：

> 點號（頓號、逗號、句號、冒號、分號、嘆號、問號）、結束引號、結束括號、結束書名號乙式（單雙書名號）、連接號、間隔號、分隔號不能出現在一行的開頭。開始引號、開始括號、開始書名號乙式（單雙書名號）等符號，不能出現在一行的結尾。

同一份文件也記錄了台灣的實際狀況：台港不少報刊完全不處理禁則，很多印刷品也不壓縮標點的寬度，標點占滿一個字。圖不一樣，圖上的字少，一個跑到行首的逗號會非常顯眼。圖上的標題和標註通常只有一兩行，手動斷行就能解決：在詞與詞之間斷，讓標點留在上一行的行尾。

標點的位置也有地區差異。clreq 記錄，台灣與香港的點號放在字面正中，中國大陸放在左下角。標點的位置跟著字型走，所以圖上的中文字型要選繁體中文（台灣）版本，標點才會在正中。

引號照教育部《[重訂標點符號手冊](https://language.moe.gov.tw/001/upload/files/site_content/m0001/hau/h6.htm)》：引號「前後符號各占一個字的位置」，通常先用單引號「」，裡面還要引用時再用雙引號『』。引用英文原文時，照英文的標點用法。圖上的中文引語不要直接用英文的彎引號 “ ”。

## 中英混排：空隙不超過四分之一個字

圖表標籤很常中英數字混在一起：「GDP 成長率」「2026 年」「3.2%」。clreq 的規則是：

> 原則上，漢字與西文字母、數字間使用不多於四分之一個漢字寬的字距或空白。但西文、數字出現在行首或行尾時，則毋須加入空白。

另外兩條細節：中文標點前後的英文與數字不加空白，括號內側也不加。用一般空白鍵打出的空格也可以，但它的寬度隨字型變，有的字型會寬到超過四分之一字。拿不準時，放大後拿旁邊一個中文字比：把字寬分成四等分，空隙比其中一份寬就算超過。

實際操作時，在設計軟體裡把中英之間的空白統一成一種，例如都打一個空白鍵。換字型之後，放大檢查一次寬度。寫網頁的話，CSS 有 [`text-autospace`](https://developer.mozilla.org/en-US/docs/Web/CSS/text-autospace) 可以讓瀏覽器自動補空隙，但要到各家手機瀏覽器上確認有沒有生效。

字型本身也有一個實驗可以參考。[一項簡體中文字型實驗](https://jdobr.es/pdf/Dobres-etal-2016-Displays.pdf)（Dobres 等人 2016）測五款字型在「一瞥」情境下好不好認。字型之間差得不少，最好認的是一款黑體。同一款字型裡，粗體比中等字重好認，白底黑字也比黑底白字好認。滑手機看圖很接近這種一瞥的情境，所以手機版的標籤用黑體、字重偏粗，可以當預設值。這個實驗用的是簡體字，換成繁體字後粗體還清不清楚，要在你的螢幕上實際看過。

## 影片畫面上的字：每行 16 字、每秒 9 字

圖也常被放進解說影片或短影音，這時讀者沒辦法停下來慢慢看（畫面上該放多少字，見〈[解說影片的畫面怎麼做](/posts/design/2026-12-10-infographic-explainer-video-frames)〉）。Netflix 的〈[繁體中文字幕規範](https://partnerhelp.netflixstudios.com/hc/en-us/articles/215994807-Chinese-Traditional-Timed-Text-Style-Guide)〉是一套可以直接借用的數字：

- 每行最多 16 個字，最多兩行。
- 成人節目每秒最多 9 個字，兒童節目每秒最多 7 個字。
- 只用全形標點；行尾不放頓號、逗號或句號，整段字幕不用句號。
- 引號用「」，前後不加空格；數字用半形。

把它換成畫面上的字：一行 16 字的說明，要在畫面上停 2 秒左右；兩行 32 字，至少 3.6 秒。畫面上同時有圖和字時，讀者還要分神看圖，停留時間只能更長。

## 從右往左讀的文字：時間軸要標起訖

中文橫排是左到右，時間軸從左往右走，讀者很少會想錯。阿拉伯文、希伯來文是右到左，時間軸該不該跟著翻，目前沒有共識。

一份[阿拉伯文新聞圖表的分析](https://rakotondravony.com/assets/pdf/alebri2024design.pdf)（Alebri 等人 2024）看了 7 家媒體的 128 張圖。類別資料大多跟著文字方向，把縱軸放右邊。時間序列就分成兩派：主流媒體多半維持左到右，獨立媒體多半整張鏡像，有時同一篇文章裡前後不一致。

這種不一致有代價。[Gorelik 與 Sulieman 2025 年的實驗](https://dl.acm.org/doi/10.1145/3759155)找了 142 名志願者，刻意拿掉橫軸上的所有標記，請受試者判斷一條斜線是上升還是下降（以左到右為正解）。比圓的大小、點的高低這類和方向無關的題目，各組錯得差不多。判斷斜線時，希伯來文與阿拉伯文組錯得明顯比較多，作者估計他們答錯的勝算（答錯與答對的比值）約為英文組的四倍。樣本是透過社群網路找來的志願者，阿拉伯文組只有 11 人，而且拿掉軸標是最壞的情況。作者給的修法很簡單：在橫軸末端加一個箭頭，或標出「起」「訖」。

這條規則也不只幫到從右往左讀的讀者：軸上沒有年份、只有一條線的小圖，任何讀者都得先猜時間從哪一邊開始。

**今晚就能做：** 打開你最常用的折線圖範本，在時間軸兩端標上第一個與最後一個年份，或在右端加一個小箭頭。要翻譯成從右往左書寫的語言時，先決定整篇要不要鏡像，同一篇裡的每張圖都照同一個決定做。

## 中文圖表標籤，還沒有人直接測過

這篇的字級數字來自連續閱讀的實驗，標點與間距來自排版規範，兩者都不是「中文讀者在圖表上讀標籤」的實驗。圖表研究的受試者也幾乎都讀英文。中文標籤要多大、多粗、放多少字讀者才不會漏看，目前沒有直接證據。

所以手機版做完，找兩三個人用自己的手機看五秒，再請他們說出這張圖的結論。說不出來，或者說「字太小」，回到上面第一步。

## 自我檢查：中文排版五項

把一張要上線的圖放到手機上，逐項打勾：

1. **字高：** 最小的中文字在讀者的觀看距離下，有沒有高於 24.2 角分（手機約 2.3 公釐）？
2. **禁則：** 每一行的開頭有沒有逗號、句號、頓號、下引號、下括號？每一行的結尾有沒有上引號、上括號？
3. **引號：** 是不是「」在外、『』在內，而且都是全形？
4. **中英間距：** 中文與英文、數字之間的空隙有沒有超過四分之一個字寬？中文標點旁邊有沒有多打空白？
5. **方向與時間：** 時間軸有沒有起訖或箭頭？放進影片時，每行有沒有超過 16 字、每秒有沒有超過 9 字？

**題一：** 一張桌面版的雙折線圖，寬 900 像素，右邊有圖例，下方有三則標註。手機上軸數字只剩 1.5 公釐高。你會先做哪一件事？

<details>
<summary>參考答案</summary>

先刪，不要先縮字。寫下結論那一句，只留支撐它的那則標註，另外兩則改寫成圖下的文字；拿掉圖例，把兩條線的名稱寫在線尾；軸數字只留頭尾和一兩個中間值。做完再量一次字高，還不到 2.3 公釐才放大字級。

</details>

**題二：** 手機版的標題自動換行後變成「營收連續三季成長」「，主要來自海外」。問題在哪？怎麼改？

<details>
<summary>參考答案</summary>

逗號出現在第二行的開頭，違反行首禁則。圖上的標題很短，手動斷行就好：「營收連續三季成長，」「主要來自海外」，讓逗號留在第一行的行尾；也可以改寫成一行放得下的句子。

</details>

**題三：** 同事說：「中文字比英文難認，所以中文的字級要比英文大一號。」你會怎麼回？

<details>
<summary>參考答案</summary>

Wang 等人 2019 年量到的中文臨界字級確實比英文大（24.2 對 20.7 角分），但中文量的是整個字的高度，英文量的是小寫 x 的高度。同一個字型大小下，中文字本來就比英文小寫字高，所以不能直接推出「要大一號」。比較好的做法是用中文那個數字換算出你的觀看距離下的字高，再實際量。

</details>

## 參考資料

- Legge, G. E., & Bigelow, C. A. (2011). [Does Print Size Matter for Reading? A Review of Findings from Vision Science and Typography](https://pmc.ncbi.nlm.nih.gov/articles/PMC3428264/). *Journal of Vision*, 11(5).
- Wang, C.-X., Lin, N., & Guo, Y.-X. (2019). [Visual requirement for Chinese reading with normal vision](https://pmc.ncbi.nlm.nih.gov/articles/PMC6456801/). *Brain and Behavior*, 9(4), e01216.
- Bababekova, Y., Rosenfield, M., Hue, J. E., & Huang, R. R. (2011). [Font size and viewing distance of handheld smart phones](https://doi.org/10.1097/OPX.0b013e3182198792). *Optometry and Vision Science*, 88(7), 795–797.（只讀到摘要）
- Kim, H., Moritz, D., & Hullman, J. (2021). [Design Patterns and Trade-Offs in Responsive Visualization for Communication](https://arxiv.org/abs/2104.07724). *Computer Graphics Forum*（EuroVis 2021）.
- Brehmer, M., Lee, B., Isenberg, P., & Choe, E. K. (2019). [Visualizing Ranges over Time on Mobile Phones: A Task-Based Crowdsourced Evaluation](https://inria.hal.science/hal-01857469). *IEEE TVCG*, 25(1).
- Prakash, Y., Khan, P. A., Nayak, A. K., Jayarathna, S., Lee, H.-N., & Ashok, V. (2024). [Towards Enhancing Low Vision Usability of Data Charts on Smartphones](https://www.cs.odu.edu/~sampath/publications/conferences/2024/vis_2024_yash.pdf). *IEEE TVCG*, 31(1)（2025 年 1 月號）.
- W3C. [Requirements for Chinese Text Layout 中文排版需求](https://www.w3.org/TR/clreq/)（clreq）. W3C Group Note Draft.
- 教育部國語推行委員會。[《重訂標點符號手冊》修訂版：引號](https://language.moe.gov.tw/001/upload/files/site_content/m0001/hau/h6.htm)。
- Dobres, J., Chahine, N., Reimer, B., Gould, D., & Zhao, N. (2016). [The effects of Chinese typeface design, stroke weight, and contrast polarity on glance based legibility](https://jdobr.es/pdf/Dobres-etal-2016-Displays.pdf). *Displays*, 41, 42–49.
- MDN Web Docs. [text-autospace](https://developer.mozilla.org/en-US/docs/Web/CSS/text-autospace).
- Netflix Partner Help Center. [Chinese (Traditional) Timed Text Style Guide](https://partnerhelp.netflixstudios.com/hc/en-us/articles/215994807-Chinese-Traditional-Timed-Text-Style-Guide).
- Alebri, M., Rakotondravony, N., & Harrison, L. (2024). [Design Patterns in Right-to-Left Visualizations: The Case of Arabic Content](https://rakotondravony.com/assets/pdf/alebri2024design.pdf). IEEE VIS 2024 (short paper).
- Gorelik, B., & Sulieman, N. (2025). [Reading Direction Shapes Data Visualization Perception: Insights from Right-to-Left and Left-to-Right User Studies](https://dl.acm.org/doi/10.1145/3759155). *ACM Transactions on Applied Perception*.

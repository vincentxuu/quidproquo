---
title: "替代文字之外：讓看不到圖的人也讀到重點——描述順序、資料表、色覺與 Chartability 檢查"
date: 2026-12-10
category: design
type: guide
tags: [accessibility, visualization, infographic, color]
lang: zh-TW
series:
  name: "資訊圖表設計"
  order: 31
tldr: "一張數據圖要交出三樣東西：一句短替代文字指向下方說明、一段 3 到 6 句的描述（圖型與主題、軸的範圍、附區間的趨勢、表在哪），和一張排序過的真表格。低視能讀者多半先用殘餘視力看圖，色覺缺陷讀者要的是顏色以外的線索，這兩群人要靠對比、字級與直接標註照顧，不能只丟一張表。"
description: "給做資訊圖表的人：螢幕閱讀器使用者、低視能者、色覺缺陷讀者各需要什麼；圖表描述的寫法順序與長度、兩段式替代文字與台灣 2026 年修正的《網站無障礙規範》、資料表怎麼排、色盲模擬器的盲點、交給 AI 寫描述的風險，以及發圖前跑 Chartability critical 檢查的方法。"
---

> :globe: [English version](/posts/design/2026-12-10-infographic-accessibility-beyond-alt-en)

BBC 的設計規範 [GEL 的〈Complex images〉](https://www.bbc.co.uk/gel/features/complex-images)放了一個改寫前後的例子。原本的替代文字是：

> Graph showing drug death rates across Europe.

改寫後是：

> A bar chart showing the numbers of drug deaths in some European countries. Scotland is much higher than any other country, with more than 300 deaths per million people. Then countries range from Sweden, at about 80, down to Lithuania at about 30. The whole of the UK is just below Sweden and Norway, at about 75.

第一句只告訴讀者「這裡有張圖」。第二段說了圖型、誰最高、數字落在什麼範圍、英國在哪裡，聽完就拿到了明眼讀者一眼看到的重點。

很多圖連第一句都沒有。Jung 等人 2021 年[抽了紐約時報、華盛頓郵報、FiveThirtyEight 的 30 張圖](https://arxiv.org/abs/2108.03657)，沒有一張附替代文字，也沒有 SVG 的 `desc`。這篇講的是第二段該怎麼寫，以及一段文字之外還要給什麼。

站內的[〈教學文章誰讀不到〉](/posts/learning/2026-10-14-accessibility-in-teaching-articles)已經整理過三件事：WCAG 對文章各元件的要求、螢幕閱讀器使用者怎麼讀網頁、Lundgard 與 Satyanarayan 的四層描述模型。這篇只講圖。

## 三種讀者，要的東西不同

「看不到圖」至少是三群人，需要的東西差很多：

| 讀者 | 怎麼讀圖 | 這張圖要附什麼 |
|---|---|---|
| 螢幕閱讀器使用者（多數是全盲） | 聽，一次一句，表格一格一格讀 | 短替代文字、長描述、可以用表格指令瀏覽的真表格 |
| 低視能者 | 放大、靠近、用殘餘視力看 | 高對比、放大不糊的向量圖、夠大的字、位置正常的圖例 |
| 色覺缺陷讀者 | 看得到圖，分不出某些顏色 | 顏色之外再給一種線索：直接標註、形狀、線型 |

```diagram
title: 三種讀者與一張圖要附的東西
desc: 螢幕閱讀器使用者需要短替代文字、長描述和真表格；低視能者需要高對比、向量圖和位置正常的圖例；色覺缺陷讀者需要顏色以外的線索，例如直接標註、形狀與線型。
caption: 三群人的需求不能互相替代：低視能讀者很少用表格，換了配色也幫不上螢幕閱讀器使用者。
---
<svg viewBox="0 0 420 260">
  <path class="dg-line" d="M168 52H204" marker-end="url(#arrow)"/>
  <path class="dg-line" d="M168 130H204" marker-end="url(#arrow)"/>
  <path class="dg-line" d="M168 208H204" marker-end="url(#arrow)"/>
  <g>
    <rect class="dg-box" x="16" y="20" width="152" height="64" rx="6"/>
    <text class="dg-label" x="92" y="43" text-anchor="middle" dominant-baseline="central">螢幕閱讀器</text>
    <text class="dg-sub" x="92" y="64" text-anchor="middle" dominant-baseline="central">用聽的，逐格讀表</text>
  </g>
  <g>
    <rect class="dg-box dg-box--accent" x="208" y="20" width="196" height="64" rx="6"/>
    <text class="dg-label" x="306" y="43" text-anchor="middle" dominant-baseline="central">短 alt＋長描述</text>
    <text class="dg-sub" x="306" y="64" text-anchor="middle" dominant-baseline="central">＋排序過的真表格</text>
  </g>
  <g>
    <rect class="dg-box" x="16" y="98" width="152" height="64" rx="6"/>
    <text class="dg-label" x="92" y="121" text-anchor="middle" dominant-baseline="central">低視能</text>
    <text class="dg-sub" x="92" y="142" text-anchor="middle" dominant-baseline="central">放大，用殘餘視力</text>
  </g>
  <g>
    <rect class="dg-box dg-box--accent" x="208" y="98" width="196" height="64" rx="6"/>
    <text class="dg-label" x="306" y="121" text-anchor="middle" dominant-baseline="central">高對比、向量圖</text>
    <text class="dg-sub" x="306" y="142" text-anchor="middle" dominant-baseline="central">字夠大，圖例就位</text>
  </g>
  <g>
    <rect class="dg-box" x="16" y="176" width="152" height="64" rx="6"/>
    <text class="dg-label" x="92" y="199" text-anchor="middle" dominant-baseline="central">色覺缺陷</text>
    <text class="dg-sub" x="92" y="220" text-anchor="middle" dominant-baseline="central">分不出某些顏色</text>
  </g>
  <g>
    <rect class="dg-box dg-box--accent" x="208" y="176" width="196" height="64" rx="6"/>
    <text class="dg-label" x="306" y="199" text-anchor="middle" dominant-baseline="central">顏色之外的線索</text>
    <text class="dg-sub" x="306" y="220" text-anchor="middle" dominant-baseline="central">直接標註、形狀、線型</text>
  </g>
</svg>
```

## 描述照這個順序寫

Jung 等人先整理了四份既有指引，再請 22 位視障者用自己的螢幕閱讀器聽不同寫法的圖表描述，訪談他們要什麼。從訪談整理出的寫法，照順序是：

1. **圖型與主題放第一句。** 論文的說法是，圖型像一個「範本」，讓讀者先在腦中搭出圖的骨架，後面的資訊才有地方放。
2. **再說軸與範圍。** 橫軸是什麼、縱軸是什麼、數值從多少到多少。
3. **趨勢要附區間。** 論文的例子是寫「1 月 3 日到 2 月 3 日呈上升趨勢」，而不是只寫「呈上升趨勢」。
4. **最後說資料表在哪。** 想自己查數字的人知道去哪裡找。

有三條寫法上的規則，跟順序一樣重要：

- **用資料名稱，不用顏色名稱。** 論文的例子是寫「English 那一群在零以下」，不寫「橙色那一群在零以下」。讀者聽到顏色，還得自己記住哪個顏色代表什麼。
- **不加形容詞。** 指引原文是「Avoid decorating data (e.g., only 10%, very large gap)」。有受試者連「只有」都覺得是作者在下判斷。
- **先短後長。** 先一兩句講完整張圖，再進細節，可以加一句「以下是細節」讓不想聽的人跳過。

長度方面，多數受試者建議 2 到 8 句。有一位說超過六句「會太多、讓人混亂」，所以這篇建議寫 3 到 6 句，放不下的交給表格。

### 不要只寫第一層

Lundgard 與 Satyanarayan 把圖表描述分成四層：圖型與編碼（什麼圖、哪個變數畫成長度或顏色）、統計關係（最大值、平均這類數字）、趨勢與模式（整體往哪走）、脈絡與詮釋（為什麼、代表什麼）（細節見[站內那篇](/posts/learning/2026-10-14-accessibility-in-teaching-articles)）。對寫描述的人，[他們的論文](https://arxiv.org/abs/2110.04406)有兩句最實用的盲人讀者原話。

一句是：「All of the descriptions provided in this survey which *only* elaborated on x/y and color-coding are almost useless.」

只講座標軸和配色的描述幾乎沒用。圖型與軸要寫，但它只是開頭。

另一句是態度：30 位盲人讀者裡 19 位明確表示，描述不該放作者的主觀詮釋。所以第 3 步寫「7 月最高、之後回落」，不寫「暑假效應驚人」。詮釋要寫，就放正文，讓它跟描述分開。

實際作者常缺的正是中間兩層。[Chintalapati 等人 2022 年](https://arxiv.org/abs/2209.13718)分析 HCI 論文裡約 3,400 則替代文字，只有 31% 提到主要趨勢或比較。

### 一個例子

假設一張示意的折線圖：某網站 2025 年每月訪客數。照上面的順序，描述長這樣：

> 這是一張折線圖，顯示某網站 2025 年 1 月到 12 月每個月的訪客數。橫軸是月份，縱軸是訪客數，範圍 0 到 5 萬人。1 月到 2 月持平，約 1.5 萬人。3 月到 7 月持續上升，7 月是全年最高，4.2 萬人。8 月到 12 月回落，12 月是 2.8 萬人，仍高於年初。下方表格依月份列出每月人數。

六句：圖型與主題、軸、三段附區間的趨勢、表在哪。沒有顏色名稱，沒有「暴增」「驚人」。

## 兩段式：短替代文字指向長描述

六句放不進 `alt` 嗎？可以放，但不好用。Jung 的受試者抱怨替代文字只能從頭聽到尾，不能一句一句往回讀。[W3C 的複雜圖片教學](https://www.w3.org/WAI/tutorials/images/complex/)建議的做法是兩段式：第一段是短描述，說這是什麼圖、長描述在哪裡；第二段是長描述，寫圖要傳達的重要資訊。

台灣也是這個做法。數位發展部 2026 年 5 月 29 日修正發布[《網站無障礙規範》](https://law.moda.gov.tw/LawContent.aspx?id=GL000192)，11 月 30 日生效，參考標準改列 [WCAG 2.2](https://www.w3.org/TR/WCAG22/)。規範的用語釋義在解釋「替代文字」時，舉的就是圖表的例子：

> 某個圖表的某張圖片，在圖表後的文字段落中，以文字加以描述，則以圖表的簡短替代文字指出後面有這段描述，即為替代文字的一種可行做法。

人工稽核碼 HM1110103E 也是同一件事：在相鄰處放長描述，並在短描述裡指向它。要注意的是，WCAG 1.1.1 本身只要求「作用相同的文字替代」，兩段式是 W3C 教學與台灣規範給的做法，不是 1.1.1 條文的字句。

寫成網頁是這樣：

```html
<figure>
  <img src="visitors-2025.svg"
       alt="2025 年每月訪客數折線圖，說明與資料表在圖下方。">
  <figcaption>
    這是一張折線圖，顯示某網站 2025 年 1 月到 12 月每個月的訪客數。……
  </figcaption>
</figure>
```

用 Markdown 寫文章的話，`![短描述](圖檔)` 的方括號就是短描述，下一段寫長描述，再接一張 Markdown 表格。長描述放在正文，明眼讀者也讀得到，等於多了一段圖說。

## 表格：給螢幕閱讀器的是真表格

Jung 的受試者全部想要拿到資料，而且要的是 HTML 表格，不是塞在替代文字裡的一串數字。一位受試者抱怨，數字不在真的表格元素裡，他的表格瀏覽指令就用不了。

螢幕閱讀器在真表格裡可以上下左右跳格，每換一欄會先念欄名再念數值。這帶出幾條排法：

- **排序，並在表題寫怎麼排。** 受試者偏好排序過、表題寫明排序依據的表。時間資料依時間排；比大小的圖依數值由大到小排。
- **欄名要短。** 每換一格都會再念一次欄名，「2025 年各月份網站不重複訪客人數」會被念幾十次。單位放進欄名或表題，例如「訪客數（萬人）」。
- **列太多就抽樣，在表題註明。** 例如「每週一筆，完整資料見下載檔」。

站內那篇整理過 [Sharif 等人 2021 年](https://doi.org/10.1145/3441852.3471202)的實驗：圖有附資料表時，螢幕閱讀器使用者的答題正確率高很多，代價是花比較多時間。所以表格和描述要一起給，描述給全貌，表格給細節。

[Chartability](https://chartability.github.io/POUR-CAF/) 的「No table」條允許一個例外：標題、摘要、脈絡或標註已經把圖裡所有相關資訊講完時，可以不附表。一張只有三個數字的圖，描述寫完就夠了。

### 低視能讀者多半不查表

表格對低視能讀者幫助有限。[Alcaraz-Martínez 等人 2024 年](https://link.springer.com/article/10.1007/s10209-024-01111-4)請 12 位低視能者用兩種版本做同樣的讀圖任務。一種是 Excel 預設匯出的圖附文字資料表，一種是用 Highcharts 無障礙模組做的圖。作者的觀察是，就算圖本身不無障礙，受試者多半還是寧可看圖解題，不去查資料表。他們先用殘餘視力看圖，答不出來才查表。他們需要的是看得清楚的圖：

- **對比。** WCAG 1.4.11 要求理解內容所需的圖形部分，對相鄰顏色至少 3:1；文字依 1.4.3 至少 4.5:1。
- **放大不糊。** 用 SVG，或至少輸出 2 倍解析度的圖。
- **圖例放在讀者預期會找的位置，字和顏色跟正文一樣看得清楚。** 這是作者整理出的建議之一。
- **字夠大。** Chartability 的門檻是任何文字不小於 12px（9pt）。

## 顏色：模擬器看得到色差，看不到讀圖困難

台灣男性大約每 30 人有 1 人分不清紅綠（[Kuo 等人 2023](https://www.mdpi.com/1422-0067/24/20/15247)），讀者以男性為主的技術文章，紅綠配色的圖幾乎一定有人讀不出來。很多人會用色盲模擬器檢查配色，但模擬器抓得到「顏色往哪個方向偏」，抓不到真實讀者讀圖時卡住的地方（[Jiang、Arunkumar 與 Bryan 2025](https://chrisbryan.github.io/assets/pdf/jiang2026hueman.pdf)）。盛行率怎麼算、模擬器研究怎麼做，見系列〈[配色的五個決定](/posts/design/2026-12-10-infographic-color-decisions)〉的決定四。

他們也發現，讀圖出問題不只發生在顏色很難分的圖，缺少冗餘編碼或版面輔助時一樣會出問題。所以修法不只換配色：

- **直接標註。** 線的末端寫上名稱，讀者不用拿顏色去對圖例（標註怎麼放，見本系列〈[字放哪裡：直接標註、圖例、指引線與標註量](/posts/design/2026-12-10-infographic-annotation-legends)〉）。
- **再加一種編碼。** 折線用實線、虛線區分，散布圖用不同形狀，長條可以加圖樣。
- **描述與標題不靠顏色。** 這就是 WCAG 1.4.1：顏色不能是傳達資訊的唯一視覺手段。

冗餘編碼是加上去，不是換掉顏色。Alcaraz-Martínez 的受試者裡，一位全色盲者覺得長條加圖樣很有用，另一位受試者卻說「I prefer colors than textures or patterns」。兩種都留著，各取所需。

## 交給 AI 寫描述之前

用 AI 產生圖表描述越來越常見。[Kahn 等人 2026 年的 MATCHA](https://aclanthology.org/2026.nlp4pi-1.24.pdf) 請螢幕閱讀器使用者（自認低視能或神經多樣，不是全盲）讀 AI 產生的圖表摘要再答題。比起用基本提示詞產生的摘要，改良過提示詞、又能追問的版本讓正確率從 29% 提高到 55%。

同一篇也測了圖本身有問題時會怎樣：他們在圖上刻意製造一個缺陷再讓模型摘要，缺 y 軸標籤時，摘要偏離原本的程度最大。作者提醒，模型可能把圖本身的扭曲忠實地傳下去：一張截斷 y 軸、看起來差距很大的圖，摘要也會照著這樣寫。這份研究只用了一個模型（Gemini 2.5 Flash）。

所以讓 AI 寫描述時，順序是：

1. 先修圖：軸標籤、標題、單位都補齊。
2. 把原始資料連同圖一起給模型，要它的數字從資料算，不要從圖上估。
3. 拿上面的四步順序與三條規則檢查輸出，刪掉形容詞與顏色名稱。

## 誰來寫：做圖的人跟圖一起交

BBC GEL 有一條分工規則：「Designers creating complex images must also create a suggested text description to go with their data visualisations」。描述由做圖的人寫，跟圖一起交給編輯。

理由很實際：做圖的人最清楚這張圖要讀者看到什麼。等到上稿前才由別人補，通常只剩「Graph showing……」那一句。在自己的流程裡，可以把「描述＋表格」列為交圖的必要附件，跟原始檔放同一個資料夾。

## 發圖前跑 Chartability 的 critical 檢查

Chartability 是 Elavsky、Bennett 與 Moritz 整理的[圖表無障礙稽核清單](https://www.frank.computer/papers/2022-eurovis-chartability.pdf)，目前的工作簿有 50 條，其中 14 條標為 critical。新手先只跑 critical。14 條裡有 4 條是互動用的（只支援一種輸入方式、沒有互動提示、圖表自訂的按鍵蓋掉螢幕閱讀器原本的按鍵、瀏覽操作太繁瑣），靜態圖可以先略過。剩下 10 條，今晚就能對自己的一張圖跑一次：

| Critical 條目 | 怎麼檢查 |
|---|---|
| Low contrast | 用對比檢查工具：一般文字 4.5:1，圖形與大字 3:1 |
| Content is only visual | 把圖遮住，只讀描述和表格，資訊還在嗎 |
| Small text size | 軸標籤等最小的字不小於 12px |
| Visual presents seizure risk | 有閃爍或動畫才需要查 |
| No explanation for purpose or for how to read | 不常見的圖型，有沒有一句說怎麼讀 |
| No title, summary, or caption | 有標題與摘要嗎 |
| Reading level inappropriate | 描述用的詞，國中生讀得懂嗎（清單的門檻是 9 年級） |
| No table | 有表格嗎；標題與摘要已講完全部資訊才能省 |
| Data density is inappropriate | 元素多到擠在一起，就拆圖或改成表 |
| User style change not respected | 讀者放大字級或改用高對比模式時，圖會不會壞 |

對比最常失敗。工作簿說，作者們做過的稽核裡 88% 沒過這一條。工作簿也提醒，Chartability 零失敗不代表沒有無障礙問題；它抓的是已知的障礙。

## 這些研究的限制

- **量的多是偏好。** Jung 與 Lundgard 量的是讀者想要什麼、覺得什麼有用，沒有量讀完後答題的正確率。上面的寫法順序是讀者的偏好，不是「這樣寫理解率最高」。
- **樣本小。** 低視能那份研究 12 人，色覺那份的訪談 18 人。方向一致，但每一條的強度要打折。
- **英文環境。** 這些研究都在英文螢幕閱讀器上做。中文的數字、單位、全半形標點怎麼被念出來，目前沒有讀者研究；寫完中文描述，用 NVDA 或 VoiceOver 實際聽一次最準。

## 自我檢查

下面是一段替代文字，找出它違反了哪幾條寫法：

> 這張圖顯示各品牌市占率，紅色的 A 牌以驚人的 45% 遙遙領先，藍色和綠色差不多，其他都很小。

<details>
<summary>參考答案</summary>

1. **沒說圖型。** 第一句該說是長條圖、圓餅圖還是其他。
2. **用顏色指涉資料。** 「藍色和綠色」要換成品牌名稱。
3. **加了形容詞。** 「驚人的」「遙遙領先」是作者的判斷，寫成「A 牌最高，45%」就好。
4. **「差不多」「都很小」沒有數字或範圍。** 改成「B 牌與 C 牌都在 20% 左右，其餘 5 個品牌各不到 5%」這類寫法。
5. **沒說資料表在哪。** 最後補一句「各品牌數字見下表」，並附一張依市占率由大到小排序、表題寫明排序方式的表。

</details>

接著拿你最近做的一張圖：

1. 照四步順序寫 3 到 6 句長描述，再寫一句指向它的短替代文字。
2. 附一張排序過的表，表題寫明怎麼排。
3. 用上面的表跑 10 條 critical，記下沒過的條目。

## 參考資料

- Jung, C., Mehta, S., Kulkarni, A., Zhao, Y., & Kim, Y.-S. (2021). [Communicating Visualizations without Visuals: Investigation of Visualization Alternative Text for People with Visual Impairments](https://arxiv.org/abs/2108.03657). IEEE TVCG.
- Lundgard, A., & Satyanarayan, A. (2022). [Accessible Visualization via Natural Language Descriptions: A Four-Level Model of Semantic Content](https://arxiv.org/abs/2110.04406). IEEE TVCG.
- Chintalapati, S. S., Bragg, J., & Wang, L. L. (2022). [A Dataset of Alt Texts from HCI Publications](https://arxiv.org/abs/2209.13718). ASSETS.
- Elavsky, F., Bennett, C., & Moritz, D. (2022). [How Accessible is my Visualization? Evaluating Visualization Accessibility with Chartability](https://www.frank.computer/papers/2022-eurovis-chartability.pdf). EuroVis.
- [Chartability 工作簿（POUR-CAF）](https://chartability.github.io/POUR-CAF/)
- Alcaraz-Martínez, R., et al. (2024). [Enhancing statistical chart accessibility for people with low vision: insights from a user test](https://link.springer.com/article/10.1007/s10209-024-01111-4). Universal Access in the Information Society.
- Jiang, Y., Arunkumar, A., & Bryan, C. (2025). [The Hue-Man Factor](https://chrisbryan.github.io/assets/pdf/jiang2026hueman.pdf). IEEE TVCG.
- Kuo, Tsao, & Wu (2023). [Prevalence of Congenital Color Vision Deficiency in Southern Taiwan](https://www.mdpi.com/1422-0067/24/20/15247). International Journal of Molecular Sciences.
- Kahn, et al. (2026). [MATCHA: LLM-Based Chart Summarization for Screen Reader Users](https://aclanthology.org/2026.nlp4pi-1.24.pdf). NLP4PI Workshop.
- Sharif, A., et al. (2021). [Understanding Screen-Reader Users' Experiences with Online Data Visualizations](https://doi.org/10.1145/3441852.3471202). ASSETS.
- BBC GEL. [Complex images](https://www.bbc.co.uk/gel/features/complex-images)（2024）
- W3C WAI. [Complex Images（Images Tutorial）](https://www.w3.org/WAI/tutorials/images/complex/)
- W3C. [Web Content Accessibility Guidelines (WCAG) 2.2](https://www.w3.org/TR/WCAG22/)：1.1.1、1.4.1、1.4.3、1.4.11
- 數位發展部。[網站無障礙規範（115 年 5 月 29 日修正，115 年 11 月 30 日生效）](https://law.moda.gov.tw/LawContent.aspx?id=GL000192)；[行政院公報全文 PDF](https://gazette.nat.gov.tw/EG_FileManager/eguploadpub/eg032097/ch05/type2/gov87/num11/images/Eg01.pdf)
- 站內：[教學文章誰讀不到：WCAG 對圖、程式碼、公式與影片的要求](/posts/learning/2026-10-14-accessibility-in-teaching-articles)

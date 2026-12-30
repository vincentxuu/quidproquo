---
title: "Datawrapper 與 Flourish：圖表規則怎麼變成工具預設值，被收購後又變了什麼"
date: 2026-12-10
category: design
type: deep-dive
tags: [visualization, infographic, journalism, tools, acquisition, reading-guide]
lang: zh-TW
series:
  name: "資訊圖表設計"
  order: 106
tldr: "Datawrapper 把「長條圖從零開始」做成改不了的設定，每條限制都寫文件說明理由；Flourish 給範本和自由度，規則放在部落格與 AI 助手。2022 年 Flourish 被 Canva 收購後，方案改成綁 Canva 訂閱。把工具預設值當起點，要推翻某個預設值時，先找到它的理由。"
description: "整理新聞圖表工具 Datawrapper 怎麼把長條圖零基線、不加軸標題、不藏資料、色盲檢查做進工具，雙軸圖為什麼 2018 年不做、2026 年又開放；對照 Flourish 的範本路線，以及 2022 年被 Canva 收購後的方案與產品變化。"
---

> :globe: [English version](/posts/design/2026-12-10-infographic-datawrapper-flourish-en)

在 [Datawrapper](https://www.datawrapper.de/) 裡做一張直條圖，想把縱軸從 50 開始，讓差距看起來大一點，你會發現做不到。縱軸只能從零或負數開始。這不是功能還沒做，是刻意的。共同創辦人 Mirko Lorenz 受訪時說，使用者三不五時會要這個功能，[「我們從來沒做，以後也不會做」](https://dirkmjk.nl/en/243/datawrappers-policy-on-bad-graphs)。

Datawrapper 和 [Flourish](https://flourish.studio/) 是新聞編輯部常用的兩套線上圖表工具：貼上資料，選圖型，幾分鐘內拿到一段可以嵌進文章的程式碼。兩者都由做過資料新聞的人創立，對「規則該放在哪裡」的答案卻不同。Datawrapper 把規則做進工具，讓你做不出某些圖；Flourish 給你大量範本和設定，規則寫在部落格裡，最近交給 AI 助手提醒。

這篇整理兩家公司怎麼處理圖表規則，以及 Flourish 2022 年被設計平台 [Canva](https://www.canva.com/) 收購之後，產品和方案改了什麼。讀完你能把工具的預設值當成起點，分辨哪些預設值背後有研究、哪些是編輯判斷，要改的時候知道自己在推翻什麼。

## 兩套工具從哪裡來

**Datawrapper** 誕生在德國。Lorenz 當時在德國報業培訓機構 ABZV 教資料新聞。他在[創立十週年的文章](https://www.datawrapper.de/blog/datawrapper-beta-anniversary)回憶，2012 年編輯部做一張簡單的折線圖或長條圖，圖表組要花好幾個小時。他拿到 ABZV 的初期經費，找人寫出原型，2012 年 2 月公開測試版。開發者 Gregor Aisch 也是共同創辦人，負責產品設計與開發。現在[團隊超過 30 人](https://www.datawrapper.de/about-us)，多數在柏林，共同執行長 David Kokkelink 同樣是共同創辦人。

**Flourish** 來自資料視覺化接案工作室 [Kiln](https://kiln.digital/)。[Duncan Clark](https://duncanclark.net/) 與 Robin Houston 共同創辦，兩人做了多年客製圖表。Clark 在[被收購的公告](https://flourish.studio/blog/flourish-canva/)裡說，他們想把「動畫、互動、敘事」這些原本要寫程式的東西，開放給不會寫程式的人。Flourish 2018 年上線，主打範本：長條圖賽跑、3D 地球、捲動式故事，每種都是一個範本，換上自己的資料就能用。

兩者的使用者有重疊，但出發點不同。Datawrapper 要讓每天趕截稿的記者，快速做出不出錯的長條圖、折線圖和地圖；Flourish 要讓非工程師做出原本要寫程式才做得到的圖。這個差別決定了它們怎麼處理規則。

## Datawrapper：把規則做成「做不到」

Datawrapper 的說明文件和部落格裡，有一類文章專門解釋「為什麼不讓你做某件事」。每篇講一條被做進工具的限制，附上理由和替代做法。

| 你想做的事 | Datawrapper 的處理 | 它給的理由 |
|---|---|---|
| 直條圖、橫條圖的軸從零以上開始 | 最小值不能大於零 | 引用 Pandey 等人 2015 年的實驗：看到截斷軸的讀者，會照誇大後的版本理解訊息 |
| 加縱軸、橫軸標題 | 除了散布圖，都沒有這個選項 | 標題放圖內會壓到資料，放圖外會吃掉手機上的寬度，轉 90 度要讀者歪頭；說明改寫進標題或副標 |
| 用分頁、下拉選單藏資料 | 不提供 | 引紐約時報的 Archie Tse：做了滑鼠移上去才出現的提示，就當作沒人會看到 |
| 問卷的五級量表（非常不同意到非常同意）用發散式堆疊長條：每一列以中線對齊，同意往右、不同意往左 | 2018 年討論後決定不做 | 讀者難以比較中線兩側的長度，還可能把中立意見各算一半到贊成和反對 |

截斷軸那條見[〈Why our column and bar charts start at zero〉](https://www.datawrapper.de/docs/why-our-column-and-bar-charts-start-at-zero)。文件沒有停在「不准」，接著給三個替代：改用點圖、改用折線圖，或直接畫出各根長條之間的差值。點圖沒有填滿的長條，讀者不預期它從零開始。截斷軸畫在年報、廣告、選舉文宣裡分別有沒有人管，見〈[誰在管誤導圖表：年報、廣告裁罰與政治廣告](/posts/design/2026-12-10-infographic-misleading-chart-regulation)〉的[整理](/posts/design/2026-12-10-infographic-misleading-chart-regulation)。

軸標題那條見[〈Why many Datawrapper charts don't include axis labels〉](https://www.datawrapper.de/docs/why-datawrapper-does-not-include-axis-labels-for-many-charts)。理由裡沒有實驗，是空間取捨：手機很窄，寧可留給資料。文件也承認，真的需要時可以把單位接在刻度數字後面，或用文字標註補一行。

不藏資料那條見[〈Our explanatory approach to visualizing data〉](https://www.datawrapper.de/academy/our-explanatory-approach)。Datawrapper 把自己定位成做「解釋型」圖表的工具：作者決定讀者先看到什麼，重要的資訊第一眼就要看得到，不能放在要點開才出現的圖層。

發散式長條那條是部落格長文[〈The case against diverging stacked bars〉](https://www.datawrapper.de/blog/divergingbars)，由 Lisa Charlotte Muth 與 Aisch 合寫。文章開頭先列出他們的前提：讀者最在意的是贊成與反對各占多少；「沒意見」也是資料，不能省略。在這兩個前提下，100% 堆疊長條比較好讀。文章也承認，人口金字塔這種重點在整體形狀的圖，發散式長條就合適。

這四條的證據強度不一樣。截斷軸有實驗撐著；軸標題是版面取捨；不藏資料是新聞編輯部的經驗；發散式長條是先講好前提的論證。它們的共同點是：每一條都寫下了理由，你可以逐條判斷理由適不適用於自己的情況。

## 預設開著的規則：不擋你，但先替你做

另一類規則沒有禁止任何事，而是預設開著，或自動檢查。

- **直接標註**：桌機上的折線圖、圓餅圖、甜甜圈圖，[預設把類別名稱直接標在線尾或扇形旁](https://www.datawrapper.de/blog/text-in-data-visualizations)，不用圖例；手機版空間不夠時，圖例移到圖上方。為什麼直接標註比圖例好讀，見〈[字放哪裡：直接標註、圖例、指引線與標註量](/posts/design/2026-12-10-infographic-annotation-legends)〉。
- **色盲檢查**：2018 年 2 月起，Datawrapper 會[自動比對圖上每一對顏色](https://www.datawrapper.de/blog/colorblind-check)，在三種色覺異常的模擬下分不出來時，圖下方出現警告。Aisch 寫這篇時檢查了最近發佈的約 1,200 張圖，大約 9% 的配色會讓色盲讀者分不清。
- **深色模式與鍵盤操作**：開啟「自動深色模式」後，嵌入的圖會跟著讀者的系統設定換背景，顏色由 Datawrapper 自己寫的[對比演算法](https://www.datawrapper.de/dark-mode)重新算過。2026 年 10 月又加上[完整鍵盤操作](https://www.datawrapper.de/blog/keyboard-navigation-dynamic-font-scaling)，讓螢幕閱讀器使用者能逐點讀到資料。這些功能在〈[替代文字之外：讓看不到圖的人也讀到重點——描述順序、資料表、色覺與 Chartability 檢查](/posts/design/2026-12-10-infographic-accessibility-beyond-alt)〉談的檢查裡，都屬於工具能替你先做掉的部分。

色盲檢查的設計值得學。Aisch 說，色盲友善的工具早就有，問題是大家會忘記用。所以他們沒有多寫一篇配色指南，而是讓工具每次自動檢查。

## 規則也會改：雙軸圖從不做到開放

2018 年 5 月，Muth 寫了[〈Why not to use two axes, and what to use instead〉](https://www.datawrapper.de/blog/dualaxis)，解釋 Datawrapper 為什麼不做雙軸圖。兩條軸的比例可以隨意調，讓兩條線看起來同步漲跌。讀者卻會用讀單軸折線圖的習慣去讀。

2026 年 7 月，這篇文章開頭多了一段更正：他們改變主意了。在某些情況下雙軸圖確實是最好的呈現方式，而且學過怎麼讀的人（例如金融業）不會被誤導，反而覺得很有用。現在 Business 方案的使用者可以做雙軸圖。原文保留，因為一般讀者仍可能把兩條線的高低直接拿來比。他們另外寫了一篇[雙軸圖的使用指南](https://www.datawrapper.de/blog/dual-axis-charts-guide)，講什麼時候適合用、怎麼做才比較不會誤導，例如只在兩組資料單位不同時用。

這次轉向說明一件事：預設值背後的理由，綁著「讀者是誰」。同一張雙軸圖，給一般新聞讀者看可能誤導，給每天看股價和成交量的交易員看是有效率的工具。當 Datawrapper 的使用者也包括金融業這類熟悉雙軸圖的人，規則就跟著讀者重新劃線。開放的範圍只到付費的 Business 方案，免費使用者仍然做不出來。

Datawrapper 2025 年 12 月[改版官網](https://www.datawrapper.de/blog/new-website-launch)，把深色模式、無障礙支援和匯出 PowerPoint 放到最顯眼的位置。匯出 PowerPoint 不是新聞編輯部的需求，是做簡報、寫報告的人要的。

## Flourish：範本與自由度，規則寫在別處

Flourish 的做法幾乎相反。它的[說明中心](https://helpcenter.flourish.studio/hc/en-us/articles/9970876439695-How-do-adjust-the-minimum-and-maximum-of-your-axes)教你在 X 軸、Y 軸設定裡自訂最小值與最大值，文中沒有提到長條圖例外。顏色建議寫在部落格：[〈5 pitfalls to avoid when working with color〉](https://flourish.studio/blog/color-in-data-visualization)建議一張圖不超過 6 到 8 種顏色，重要的上色、其他用灰色。這跟 Datawrapper 的建議一致，差別在 Flourish 不擋，只提醒。

無障礙也一樣。Flourish 的[無障礙頁](https://flourish.studio/accessibility)列出螢幕閱讀器描述、鍵盤操作、自動調整對比的標籤。但它明講，不替整個工具宣稱符合國際網頁無障礙標準 WCAG 的 AA 等級：做出來的圖能不能讓每個人讀，要看使用者怎麼選顏色、怎麼寫標題和標註。工具提供零件，責任在做圖的人。

這不代表 Flourish 不在乎規則。它的使用情境更寬：行銷簡報、選舉開票、捲動式報導都有人用。一條「長條圖不准截斷」的硬限制，在新聞圖表裡很合理，放到一個要服務所有人的範本平台上，就很難一體適用。

## 被 Canva 收購之後變了什麼

2022 年 2 月 2 日，Flourish [宣布加入 Canva](https://flourish.studio/blog/flourish-canva/)。當天的兩項變更是：所有免費使用者都能建立不公開的作品（原本這是付費個人方案的主要功能，個人方案因此不再開放新使用者訂閱），以及推出外掛，讓 Flourish 的互動圖能放進 Canva 的簡報和設計。

之後幾年的方向，從官方公告看得出來：

- **2025 年 4 月：先給資料，工具推薦圖型。** [「Start with data」](https://flourish.studio/blog/start-with-data/)讓使用者先上傳資料，Flourish 用比對演算法建議適合的圖型。以前要先選範本、再放資料；公告說，這對新手像是在猜。同時改版 Canva 裡的 Flourish 外掛，可以直接用 Canva 帳號登入。
- **2025 年 11 月 17 日：新方案改由 Canva 訂閱提供。** [Presenter 方案說明](https://helpcenter.flourish.studio/hc/en-us/articles/14229060854543-Presenter-plan-FAQ)寫明，新的 Presenter 方案只能透過 Canva Business 取得。這天以後建立的新作品，下載圖片要 Presenter 方案；免費版的新作品發佈後，任何人都能複製。另一方面，3D 地球等原本付費的進階範本改為免費。
- **AI 助手。** [Flourish Assistant](https://flourish.studio/product/ai-assistant/) 讓使用者用一句話改樣式、標題、版面，或要它檢查無障礙；每一個改動都直接寫進圖表設定，看得到也能復原。產品頁寫明它建立在 Anthropic 的 Claude 上。設計工具的 AI 功能各改了什麼，見〈[設計工具的 AI 改了什麼](/posts/design/2026-12-10-infographic-design-tool-ai)〉。

收購後 Flourish 沒有關掉，免費版的範本反而變多。改變的是重心：往 Canva 的使用者移動，讓人在做簡報、做報告時順手插入互動圖，付費入口也搬到 Canva。對新聞編輯部來說，實際的影響是方案和授權條件要重新看，例如新作品預設可以被複製。

兩家公司的路線也有交會。Datawrapper 開放雙軸圖、主打 PowerPoint 匯出，也在往做簡報、寫報告的使用者靠近。差別在改的東西：Datawrapper 改的是圖表規則，每次都寫文章交代理由；Flourish 改的多半是方案和入口，理由寫在方案說明的問答裡。

## 怎麼判斷一個預設值有沒有理由

把這兩套工具放在一起看，規則有三種放法：

| 放法 | Datawrapper 的例子 | Flourish 的例子 | 你可以怎麼用 |
|---|---|---|---|
| 做成限制 | 長條圖零基線、不藏資料 | 少見，軸範圍等設定可自訂 | 照做；要推翻時先讀它的理由 |
| 預設開著 | 直接標註、色盲檢查、深色模式對比 | 螢幕閱讀器描述、自動對比標籤 | 保留，除非你能說出關掉的理由 |
| 寫成建議 | 部落格的配色、表格指南 | 部落格的 6–8 色、AI 助手的提醒 | 當參考，跟自己的讀者對照 |

遇到一個預設值，問三件事：

1. **工具有沒有寫理由？** Datawrapper 那幾篇「為什麼不讓你做」的文件就是答案。找不到理由的預設值，改之前在手機和桌機各看一次，確認改完沒有壓到資料或標籤。
2. **理由是研究、經驗，還是前提？** 截斷軸有實驗；軸標題是版面取捨；發散式長條是先講好前提的論證。前提跟你的情況不同時，你有正當理由改。
3. **理由綁著哪一群讀者？** 雙軸圖的轉向說明，同一條規則換一群讀者就會改。你的讀者是一般大眾還是專業人士，決定你該多保守。

## 今晚可以做的事

拿你最近用 Excel、Google 試算表或 matplotlib 做的一張圖，照 Datawrapper 的三條限制和一項自動檢查逐條對：長條圖的軸有沒有從零開始？軸標題能不能改寫進圖的標題或副標？有沒有重要的數字只在滑鼠移上去時才出現？顏色在色盲模擬下分得開嗎（Datawrapper 免註冊就能貼資料試）？

如果你在幫團隊做圖表範本，或寫一份給 AI agent 用的出圖規則，把每條規則標成「限制」「預設」「建議」三種之一，每條附一句理由。哪天要改規則時，你會知道自己在推翻什麼。

## 這兩家公司讓我們多懂了什麼

怎麼讓一張圖被讀對？研究和編輯部規範回答了「該怎麼做」，工具決定這些規則實際上有沒有被遵守。寫在風格指南裡的規則要靠人記得；做進工具的規則，每一張用它做的圖都會自動遵守。Datawrapper 示範了另一件事：把規則做成限制時，同時把理由公開，讀者和使用者才能判斷它何時過時。雙軸圖的轉向說明，規則會跟著讀者和生意一起變；Flourish 被收購後的變化則提醒你，你依賴的工具，方向不一定由你的需求決定。

## 參考資料

- Lorenz, M. (2022). [Celebrating ten years since the Datawrapper beta](https://www.datawrapper.de/blog/datawrapper-beta-anniversary). Datawrapper Blog.
- Datawrapper. [About us](https://www.datawrapper.de/about-us).
- dirkmjk (2016). [Datawrapper's policy on bad graphs](https://dirkmjk.nl/en/243/datawrappers-policy-on-bad-graphs)（引 Mirko Lorenz 受訪談話）.
- Datawrapper Docs. [Why our column and bar charts start at zero (or below)](https://www.datawrapper.de/docs/why-our-column-and-bar-charts-start-at-zero).
- Datawrapper Docs. [Why many Datawrapper charts don't include axis labels](https://www.datawrapper.de/docs/why-datawrapper-does-not-include-axis-labels-for-many-charts).
- Datawrapper Academy. [Our explanatory approach to visualizing data](https://www.datawrapper.de/academy/our-explanatory-approach).
- Muth, L. C., & Aisch, G. (2018). [The case against diverging stacked bars](https://www.datawrapper.de/blog/divergingbars). Datawrapper Blog.
- Muth, L. C. (2022). [What to consider when using text in data visualizations](https://www.datawrapper.de/blog/text-in-data-visualizations). Datawrapper Blog.
- Aisch, G. (2018). [Datawrapper now checks your colors, so you don't have to](https://www.datawrapper.de/blog/colorblind-check). Datawrapper Blog.
- Datawrapper. [Dark mode](https://www.datawrapper.de/dark-mode).
- Levin Schtulberg, E., & Muth, L. C. (2026). [New: Full keyboard navigation and dynamic font scaling](https://www.datawrapper.de/blog/keyboard-navigation-dynamic-font-scaling). Datawrapper Blog.
- Muth, L. C. (2018, edited 2026). [Why not to use two axes, and what to use instead](https://www.datawrapper.de/blog/dualaxis). Datawrapper Blog.
- Muth, L. C. (2026). [What to consider when creating dual-axis charts](https://www.datawrapper.de/blog/dual-axis-charts-guide). Datawrapper Blog.
- Kokkelink, D. (2025). [New: Datawrapper has a new website](https://www.datawrapper.de/blog/new-website-launch). Datawrapper Blog.
- Clark, D. (2022). [Some big news: Flourish is now part of the Canva family](https://flourish.studio/blog/flourish-canva/). Flourish Blog.
- Flourish (2025). [Big news: Two new ways to tell better stories with your data](https://flourish.studio/blog/start-with-data/). Flourish Blog.
- Flourish Help Center. [Presenter plan FAQ](https://helpcenter.flourish.studio/hc/en-us/articles/14229060854543-Presenter-plan-FAQ).
- Flourish Help Center. [How to adjust the minimum and maximum of your axes](https://helpcenter.flourish.studio/hc/en-us/articles/9970876439695-How-do-adjust-the-minimum-and-maximum-of-your-axes).
- Fillis, V., Callejón, M., & Tselova, S. (2023). [5 pitfalls to avoid when working with color in data visualization](https://flourish.studio/blog/color-in-data-visualization). Flourish Blog.
- Flourish. [Accessibility](https://flourish.studio/accessibility).
- Flourish. [Flourish Assistant](https://flourish.studio/product/ai-assistant/).

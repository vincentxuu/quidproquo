---
title: "捲動、點擊，還是一張靜態圖：五個實驗的理解結果、讀者不點也不捲到底，與三選一的判斷"
date: 2026-12-10
category: design
type: guide
tags: [visualization, infographic, journalism, user-research, mobile]
lang: zh-TW
series:
  name: "資訊圖表設計"
  order: 79
tldr: "把捲動式敘事和靜態圖、翻頁、自由探索放在一起比的實驗，理解多半打平；捲動式贏在讀者覺得比較投入，但這類「投入」多半只靠讀者自填問卷。多數讀者不會去點按鈕，也不會捲到底。先問讀者要不要查自己的情況，要就做可操作；再問同一張圖要不要一步步變，要就做捲動觸發；兩個都不是，就做靜態圖，重點寫在標題和標註上。"
description: "整理 2017–2026 年比較捲動式敘事與靜態圖、翻頁投影片、自由探索的實驗，視覺化投入研究的證據品質回顧，讀者捲動深度與停留時間的資料，以及紐約時報與華盛頓郵報從互動圖轉向捲動式的內容分析，最後給一張在靜態、捲動觸發、可操作三者之間選一個的判斷圖。"
---

> :globe: [English version](/posts/design/2026-12-10-infographic-scroll-click-static-en)

手上有一則用圖講的故事，要決定做成什麼樣子，常見的選項有三種：

- **靜態圖**：一張或幾張圖，跟著文字往下排。讀者只要看。
- **捲動觸發**（scrollytelling，捲動式敘事）：圖固定在畫面上，讀者往下捲，旁邊的文字一段段出現，圖跟著換狀態。讀者只要捲。
- **可操作**：讀者要點按鈕、切分頁、拉滑桿、把滑鼠移上去看提示框，才看得到東西。

做捲動式和互動圖很花工，所以值得先知道證據怎麼說。簡短的答案是：捲動式沒有讓人讀得比較懂，好處在讀者覺得比較投入、讀起來比較順；而多數讀者不會去點，也不會捲到底。[被點開、被記住、被看懂是三件事](/posts/design/2026-12-10-infographic-click-remember-understand)，這裡的研究也一樣，有的量理解，有的量投入，結論要分開讀。

## 捲動式讓人更懂嗎：五個實驗多半打平

下表是把捲動式和其他形式放在一起比、而且量了理解的實驗。「打平」指統計上分不出差別，也就是差距小到可能只是抽樣運氣。這不代表兩種一樣好，只是實驗看不出誰比較好。

| 研究 | 比什麼 | 理解 | 主觀感受 |
|---|---|---|---|
| [McKenna 等 2017](https://sci.utah.edu/~vdl/papers/2017_eurovis_narrative-flow.pdf)，240 人 | 翻頁（按下一步）對捲動，加上靜態或動畫轉場 | 打平 | 動畫轉場比較投入；翻頁對捲動分不出差別 |
| [Song 等 2022](https://cartographicperspectives.org/index.php/journal/article/download/1759/2103)，125 人 | 長捲動資訊圖對逐頁切換的投影片 | 記住的細節較多，整體理解打平 | 看投影片的人比較不舒服 |
| [Méndez & Such 2026](https://arxiv.org/pdf/2603.04367)，454 人 | 隱私權政策：純文字、營養標示（仿食品營養標示的固定格式表格）、互動圖、捲動式 | 捲動式和純文字打平，營養標示略勝 | 捲動式較投入、較清楚、負擔較低 |
| [Chen 等 2026](https://arxiv.org/pdf/2607.03023)，25 人 | 視覺化教學：靜態、捲動、聊天機器人 | 打平 | 兩種互動形式投入評分較高 |
| [Agarwal & Anuva 2026](https://sejalagarwal.ca/scroll-or-stroll.pdf)，8 人 | 捲動式對自由探索 | 打平 | 自由探索找資訊較快；捲動式較連貫、好看 |

唯一在「記得多少」上分出勝負的是 Song 等人的研究。看長捲動版的人，記憶題的答對率比看投影片版的高約 6 個百分點。作者的解釋是：長捲動可以隨時往回捲去看地圖，投影片得一頁頁退回去。

這個結果要打折看。兩種形式是分給不同的人看的，而看捲動版的那組，自評對網路和電腦比較有興趣、也比較熟。作者自己也寫，捲動版的優勢可能來自這組人動機較高。

它和 McKenna 的「翻頁對捲動分不出差別」並不矛盾。McKenna 的翻頁版有進度點和回上一步，Song 的投影片沒有快速回看的方式。兩份研究合起來看，卡住讀者的是「能不能隨時回頭看」，捲還是點反而其次。

做互動圖的人可以多看隱私權政策那個實驗的另一個結果。沒有敘事順序、讓讀者自己探索的互動圖，答理解題花的時間最長，比捲動式和純文字多約一分半鐘。答對率卻沒有比較高。

## 「比較投入」要打折：多半是讀者自己填的

上表右欄幾乎都來自問卷：讀完請受試者自評「我很投入」「我覺得清楚」。2026 年有一篇[回顧](https://arxiv.org/pdf/2611.02238)（Solen、Munzner 等人）收了 243 篇談視覺化「投入」的論文。其中有做實驗或調查的論文，77% 用自陳量表，也就是請讀者自己打分。能比較兩種設計的研究，沒有一篇先定義什麼叫投入。作者的結論是：這個領域的研究品質普遍偏低，證據偏弱。

台灣也有類似的結果。一篇[臺大資管碩士論文](https://www.airitilibrary.com/Article/Detail/U0001-0221240730575040)比較旅遊網站的捲動式與一般網頁，讀者自評的臨場感、趣味和想去的意願都較高；我只讀到摘要，它也沒有量理解。

另外兩個限制會影響你怎麼用這些結果。第一，受試者多半是第一次看到捲動式，新鮮感會不會隨看多了消退，沒有研究追蹤。第二，這些實驗都用單一故事和線上招募的受試者，沒有一篇在真實新聞網站上把讀者隨機分到不同版本比較。

所以「捲動式比較投入」是讀者喜歡的證據，還不是讀得比較懂的證據。目標是讓讀者覺得投入、留下好印象，它有用。目標是讓讀者看懂一個數字並做出判斷，靜態圖加清楚的標註不會比較差，而且便宜很多。

## 讀者會點嗎：重要內容不要藏在互動後面

2016 年，紐約時報圖表部的 Archie Tse 在 Malofiej 大會講了〈[Why We Are Doing Fewer Interactives](https://raw.githubusercontent.com/archietse/malofiej-2016/master/tse-malofiej-2016-slides.pdf)〉。投影片說，以前常用分步切換、分頁、滑桿，但讀者沒有看到全部內容，因為「讀者只想往下捲」。他的三條規則，第二條是：

> If you make a tooltip or rollover, assume no one will ever see it. If content is important for readers to see, don't hide it.

常被跟這場演講綁在一起的「85% 的讀者不點互動圖」，投影片上沒有。那是 Gregor Aisch 自己量的一個顯眼按鈕的點擊率。他後來寫〈[In Defense of Interactive Graphics](https://www.vis4.net/blog/in-defense-of-interactive-graphics/)〉更正：那些讀者有看圖，只是沒按按鈕。他的結論是重要內容不要藏在點擊或滑過之後，而按的那一成多讀者也不是沒有人。

這段來龍去脈在〈[紐約時報圖表部怎麼做圖：分工、誰看過才發布、少做互動的三條規則](/posts/design/2026-12-10-infographic-nyt-graphics)〉講過。哪一種互動元件有人用、哪一種幾乎沒人碰，〈[教學文章要不要做可操作的圖：課堂模擬、加上互動的圖、讀者使用率與製作成本](/posts/learning/2026-10-14-interactive-figures-in-teaching-articles)〉整理了點擊紀錄。兩篇的共同結論是：互動可以留給想深挖的人，不點的人也要拿得到重點。

## 讀者也不一定捲到底

捲動式把故事拆成一步步，最後一步常是結論。問題是很多讀者到不了最後一步。

- 眼動研究：[Nielsen Norman Group 2018 年的資料](https://www.nngroup.com/articles/scrolling-and-attention/)，使用者看網頁的時間有 74% 落在前兩個畫面高度內，往下注意力急降。
- 手機新聞：[Pew Research Center 2016 年](https://www.pewresearch.org/journalism/2016/05/05/long-form-reading-shows-signs-of-life-in-our-mobile-news-world/)分析手機上的閱讀紀錄，1,000 個英文字以上的長文，平均投入時間約兩分鐘。
- 分析廠商：[Chartbeat 執行長 2014 年在 TIME 撰文](https://time.com/12933/what-you-think-you-know-about-the-web-is-wrong/)，說他們看的造訪裡有 55% 在頁面上主動停留不到 15 秒。方法是廠商自訂，沒有公開。

這三份量的是一般網頁和新聞，沒有專門量捲動式作品，各家編輯部也沒有公開捲動作品的完讀率。三份指向同一件事：放在前兩個畫面以後的東西，很多人看不到。所以捲動式的結論要在開頭先講一次，最後一步再收尾。

## 編輯部的轉向：從讓人點，到讓人捲

Tse 的投影片後半段寫了部門因此改了什麼：大部分圖改成靜態；寫和編的文字變多；需要動畫時，盡量讓它在讀者往下捲時觸發；互動還是做，但門檻非常高。

後來有人去數了。[Roth 等人](https://cartographicperspectives.org/index.php/journal/article/download/2039/2571)把紐約時報與華盛頓郵報圖表組在 X（當時的 Twitter）上分享的含地圖新聞，分成相隔七年的兩段時間來比。完全沒有互動的新聞比例小幅上升，到了 78%；到後一段，有互動的只比有動畫的多一則。作者寫這「印證了 Tse 的主張」。他們也觀察到捲動式變多，取代的是靜態的圖像報導；逐頁切換的投影片和旁白動畫，則幾乎從編輯部消失。

這份研究數的是兩家報社的產出，沒有量讀者讀得懂多少，也只有兩家、兩個時間點。

把實驗和編輯部的轉向放在一起看：大編輯部選捲動、少做互動，和實驗結果方向一致，但他們的理由是讀者行為與製作成本，不是「捲動讓人更懂」。

## 三選一：先問兩個問題

```diagram
title: 靜態、捲動觸發、可操作，先問兩個問題
desc: 讀者要查自己的情況就做可操作；不用的話，同一張圖需要一步步變化就做捲動觸發；兩者都不是就做靜態圖。
caption: 依本文整理的實驗與編輯部規則歸納；三種形式都要讓不點、不捲到底的讀者拿到重點。
---
<svg viewBox="0 0 440 436">
  <path class="dg-line" d="M124 34V56" marker-end="url(#arrow)"/>
  <path class="dg-line" d="M240 112H260" marker-end="url(#arrow)"/>
  <path class="dg-line" d="M124 164V204" marker-end="url(#arrow)"/>
  <path class="dg-line" d="M240 260H260" marker-end="url(#arrow)"/>
  <path class="dg-line dg-line--accent" d="M124 312V352" marker-end="url(#arrow-accent)"/>

  <circle class="dg-dot" cx="124" cy="28" r="6"/>

  <g>
    <path class="dg-box" d="M124 60L240 112L124 164L8 112Z"/>
    <text class="dg-label" x="124" y="102" text-anchor="middle" dominant-baseline="central">要查自己的情況？</text>
    <text class="dg-sub" x="124" y="124" text-anchor="middle" dominant-baseline="central">自己的縣市、收入、參數</text>
  </g>

  <g>
    <rect class="dg-box" x="264" y="84" width="172" height="56" rx="6"/>
    <text class="dg-label" x="350" y="102" text-anchor="middle" dominant-baseline="central">可操作</text>
    <text class="dg-sub" x="350" y="124" text-anchor="middle" dominant-baseline="central">不點也看得到重點</text>
  </g>

  <g>
    <path class="dg-box" d="M124 208L240 260L124 312L8 260Z"/>
    <text class="dg-label" x="124" y="250" text-anchor="middle" dominant-baseline="central">圖要一步步變？</text>
    <text class="dg-sub" x="124" y="272" text-anchor="middle" dominant-baseline="central">順序、前後對照、放大</text>
  </g>

  <g>
    <rect class="dg-box" x="264" y="232" width="172" height="56" rx="6"/>
    <text class="dg-label" x="350" y="250" text-anchor="middle" dominant-baseline="central">捲動觸發</text>
    <text class="dg-sub" x="350" y="272" text-anchor="middle" dominant-baseline="central">只看文字也懂</text>
  </g>

  <g>
    <rect class="dg-box dg-box--accent" x="40" y="356" width="168" height="56" rx="6"/>
    <text class="dg-label" x="124" y="374" text-anchor="middle" dominant-baseline="central">靜態圖</text>
    <text class="dg-sub" x="124" y="396" text-anchor="middle" dominant-baseline="central">重點寫在標題</text>
  </g>

  <text class="dg-edge" x="250" y="96" text-anchor="middle" dominant-baseline="central">是</text>
  <text class="dg-edge" x="134" y="184" text-anchor="start" dominant-baseline="central">否</text>
  <text class="dg-edge" x="250" y="244" text-anchor="middle" dominant-baseline="central">是</text>
  <text class="dg-edge" x="134" y="332" text-anchor="start" dominant-baseline="central">否</text>
</svg>
```

**第一個問題：讀者要不要拿自己的情況去查？** 例如查自己縣市的數字、輸入自己的收入、調參數看結果。這是互動真正有價值的地方，靜態圖做不到。做的時候守兩件事：預設畫面本身就要講完這則故事的重點，不操作的人也看得懂；提示框裡只放細節，不放結論。

**第二個問題：同一張圖要不要一步步變？** 例如依時間順序加上事件、先看全國再放大到一個城市、同一張圖先畫預測再畫實際。這種時候用捲動觸發，圖固定在原位，讀者不用在幾張分開的圖之間來回對照。代價是三種裡最費工的，Tse 的第三條規則講的就是這件事：要在所有平台上都能動，代價很高。

**兩個都不是，就做靜態圖。** 一張圖回答一個問題，結論寫進標題，關鍵數字直接標在圖上。前面那些實驗裡，靜態版的理解並沒有輸。

不論選哪一種，有兩條共通的規則：重點不能只放在點擊、滑過或最後一步之後；開頭第一個畫面就要讓讀者知道結論。

## 今晚可以做的事

1. **拿一個你做過的互動圖或捲動作品，截下預設畫面或第一個畫面。** 只給這張截圖，請一個沒看過的人說出重點。說不出來，就把結論移進標題或標註。
2. **列出所有藏在提示框、分頁、「看更多」後面的內容。** 逐條問：讀者不知道這條，會不會誤解整張圖？會的，搬到正文或圖上的標註。
3. **捲動作品，把每一步旁邊的文字抄成一份純文字，從頭讀一遍。** 不看圖也讀得通、結論在前兩段，才算過關。
4. **用手機寬度打開一次。** 捲動觸發或互動元件動不了時，至少要看到一張顯示重點的靜態圖。

## 參考資料

- Tse, A. (2016). [Why We Are Doing Fewer Interactives](https://raw.githubusercontent.com/archietse/malofiej-2016/master/tse-malofiej-2016-slides.pdf). Malofiej 大會演講投影片。
- Aisch, G. (2017). [In Defense of Interactive Graphics](https://www.vis4.net/blog/in-defense-of-interactive-graphics/).
- McKenna, S., Henry Riche, N., Lee, B., Boy, J., & Meyer, M. (2017). [Visual Narrative Flow: Exploring Factors Shaping Data Visualization Story Reading Experiences](https://sci.utah.edu/~vdl/papers/2017_eurovis_narrative-flow.pdf). *Computer Graphics Forum (EuroVis)*.
- Song, Z., Roth, R. E., Houtman, L., Prestby, T., Iverson, A., & Gao, S. (2022). [Visual Storytelling with Maps: An Empirical Study on Story Map Themes and Narrative Elements, Visual Storytelling Genres and Tropes, and Individual Audience Differences](https://cartographicperspectives.org/index.php/journal/article/download/1759/2103). *Cartographic Perspectives*, 100.
- Méndez, G. G., & Such, J. (2026). [Scrollytelling as an Alternative Format for Privacy Policies](https://arxiv.org/pdf/2603.04367). CHI '26.
- Chen, E., Shete, A., Anavekar, A., Peiris, R., & Kong, H. (2026). [A Comparative Study of Static, Scrollytelling, and Chatbot Visualization Onboarding Techniques for UX Designers](https://arxiv.org/pdf/2607.03023). arXiv.
- Agarwal, S., & Anuva, S. (2026). [Scroll or Stroll: Evaluating Scrollytelling and Free Exploration for Data Stories](https://sejalagarwal.ca/scroll-or-stroll.pdf).
- Solen, M., Barth, C.-M., O'Brien, H. L., & Munzner, T. (2026). [User Engagement in Visualization: A Scoping Review of 243 Research Articles](https://arxiv.org/pdf/2611.02238). arXiv.
- Roth, R. E., Kelly, M., Baldrica-Franklin, G., Rose, C., Steinberg, J., et al. (2026). [Designing Maps in News Stories: A Longitudinal Visual Content Analysis of Cartographic Design in US Data Journalism](https://cartographicperspectives.org/index.php/journal/article/download/2039/2571). *Cartographic Perspectives*, 109.
- 楊佳真（2024）。[滾動講述網頁設計對遠距臨場感、感知趣味性與造訪意圖的影響](https://www.airitilibrary.com/Article/Detail/U0001-0221240730575040)。臺灣大學資訊管理學系碩士論文（只讀到摘要）。
- Fessenden, T. (2018). [Scrolling and Attention](https://www.nngroup.com/articles/scrolling-and-attention/). Nielsen Norman Group.
- Mitchell, A., Stocking, G., & Matsa, K. E. (2016). [Long-Form Reading Shows Signs of Life in Our Mobile News World](https://www.pewresearch.org/journalism/2016/05/05/long-form-reading-shows-signs-of-life-in-our-mobile-news-world/). Pew Research Center.
- Haile, T. (2014). [What You Think You Know About the Web Is Wrong](https://time.com/12933/what-you-think-you-know-about-the-web-is-wrong/). *TIME*.

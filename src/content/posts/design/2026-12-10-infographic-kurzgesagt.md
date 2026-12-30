---
title: "Kurzgesagt 怎麼查核一支科學動畫：畫面上的三個查核點、公開更正，與一次讓 AI 做研究的測試"
date: 2026-12-10
category: design
type: deep-dive
tags: [infographic, youtube, journalism, hallucination, reading-guide]
lang: zh-TW
series:
  name: "資訊圖表設計"
  order: 87
tldr: "Kurzgesagt 的腳本由查核員逐句拆、兩位專家審，進入畫面後還要在素描後、分鏡定稿後、第一次輸出成片後各跑一輪檢查清單。它公開下架過兩支最紅的影片、改版過一支，三次都不是數字錯，而是把說法簡化到失真；2025 年讓 AI 做研究，約兩成資訊追不到來源。把這三個查核點加上一條規則：每個事實都要追得到出處，刪短後要再查一次，就能當成自己或 agent 的驗收關卡。"
description: "拆解德國科學動畫頻道 Kurzgesagt 公開的製作與查核流程：研究文件、查核員逐句拆稿、兩位專家、逐句來源表，素描後、分鏡定稿後、第一次輸出成片後的三輪 QA；2019 年下架〈Addiction〉等兩支影片、2024 年改版〈The Workout Paradox〉的更正方式；2025 年用 AI 做研究的非正式測試；以及怎麼改寫成自己或 agent 的驗收關卡。"
---

> :globe: [English version](/posts/design/2026-12-10-infographic-kurzgesagt-en)

[Kurzgesagt – In a Nutshell](https://www.youtube.com/@kurzgesagt) 是一個用扁平向量插畫講科學的 YouTube 頻道，背後是一家德國公司。頻道 2013 年從一個[大學作業](https://kurzgesagt.org/who-we-are)開始，現在主頻道有超過兩千萬訂閱，全部加起來有九種語言。它的影片一支大約十分鐘，畫面滿是有表情的細胞和星球。照團隊 2020 年[自己的說法](https://www.youtube.com/watch?v=uFk0mgljtns)，一支影片至少要花 1,200 小時。

做圖的人可以從它學到「在哪裡查錯」，因為它寫得很具體。2023 年，研究主管 Lizzy Steib 在 [Medium 長文](https://medium.com/@Kurzgesagt/how-research-and-factchecking-work-at-kurzgesagt-f5b239188255)公開了整套流程。腳本寫完要經過查核員和專家；進到插畫和動畫之後，編輯團隊還會在三個時間點回來檢查畫面。它也公開認過錯：2019 年下架兩支最紅的影片，2024 年把一支影片改版重上。2025 年，它又公開了讓 AI 幫忙做研究的結果。

讀完你能把這三個查核點，加上一條「每個事實都要追得到出處」，改寫成你自己做解說影片、懶人包，或讓 agent 產圖時的驗收關卡。你也會知道這套流程擋不到哪一種錯。

## 一支影片怎麼做出來

團隊在[官網](https://kurzgesagt.org/what-we-do?visit=videos)把流程分成五個階段：研究、腳本、插畫、配音與動畫、音樂與音效。

研究階段，研究員把一個題目讀到底，整理成一份研究文件，通常約 10 頁。這份文件決定題目能不能做成影片；找不到夠新鮮的角度，題目就砍掉。腳本要改很多稿，定稿約 1,300 字。插畫階段先畫素描，討論每一幕用什麼視覺比喻，再由兩三位插畫師畫出平均約 200 個畫面。配音錄好之後，配音的節奏決定動畫的時間，動畫師再一個場景一個場景手動做出動作。

負責查核的是編輯團隊。2023 年時這個團隊有六名全職：研究主管、兩名事實查核員、兩名研究員兼編劇，以及一名社群編輯。到 2025 年，整個公司[將近 70 名全職員工](https://www.youtube.com/watch?v=_zfN9wnPvU0)。

## 腳本階段：查核員逐句找站不住腳的地方

腳本完成後交給事實查核員。Steib 形容他們的目標「基本上就是把腳本拆掉」，也就是逐句找出哪裡站不住腳。查核員拿到的是沒有任何附註的腳本，從局外人的角度逐句檢查，做四件事：

- 比對多個來源，確認數字或事實是最新、最被普遍接受的版本
- 重算寫稿時隨手估的數字
- 判斷概念是不是簡化或濃縮到會誤導的程度
- 提出修改：改數字、改措辭，或在需要脈絡的地方補一句

接著請外部專家看稿，每支影片通常找兩位；爭議大的題目（例如營養）會刻意找立場不同的專家。團隊的原則是：影片短，一定要簡化，但每一處簡化都要是討論過後的決定。

查核的結果會整理成一份來源表，放在每支影片的說明欄。來源表照影片裡出現的順序，逐句列出用到的論文連結和引文，也寫出計算過程，或說明為什麼在網路上流傳的幾個數字裡選了這一個。一份來源表通常有十幾到三十頁。以 2025 年〈AI Slop〉那支影片的[來源表](https://sites.google.com/view/sources-aislop)為例，每一句旁白底下都是一筆文獻、一段原文引句，還有團隊補的白話說明。

## 畫面階段：素描後、分鏡定稿後、第一次輸出成片後

腳本定稿不代表查核結束。插畫和動畫進行時，編輯團隊會在三個時間點回來，每次跑一輪品質檢查（QA）。三個時間點是：素描階段結束後、分鏡定稿後，以及動畫節奏定好後，第一次輸出成片（render）之後。每一輪至少兩個人、至少兩小時，有疑問先在編輯團隊內部討論，再把意見交給插畫和動畫組。

```diagram
title: Kurzgesagt 的查核點落在製作流程哪裡
desc: 腳本階段由查核員逐句拆稿、兩位專家審稿；之後在素描、分鏡定稿、第一次輸出成片三個階段後各跑一輪 QA；發布時在說明欄附上逐句來源表。
caption: 三輪 QA 用同一份檢查清單的不同版本。資料來源：Steib（2023）。
---
<svg viewBox="0 0 420 330">
  <path class="dg-line" d="M86 64V80" marker-end="url(#arrow)"/>
  <path class="dg-line" d="M86 124V140" marker-end="url(#arrow)"/>
  <path class="dg-line" d="M86 184V200" marker-end="url(#arrow)"/>
  <path class="dg-line" d="M86 244V260" marker-end="url(#arrow)"/>
  <g>
    <rect class="dg-box" x="16" y="20" width="388" height="44" rx="6"/>
    <text class="dg-label" x="86" y="42" text-anchor="middle" dominant-baseline="central">腳本</text>
    <text class="dg-label" x="300" y="34" text-anchor="middle" dominant-baseline="central">查核員逐句拆稿</text>
    <text class="dg-sub" x="300" y="53" text-anchor="middle" dominant-baseline="central">再請兩位專家審</text>
  </g>
  <g>
    <rect class="dg-box dg-box--accent" x="16" y="80" width="388" height="44" rx="6"/>
    <text class="dg-label" x="86" y="102" text-anchor="middle" dominant-baseline="central">素描</text>
    <text class="dg-label" x="300" y="94" text-anchor="middle" dominant-baseline="central">QA 第一輪</text>
    <text class="dg-sub" x="300" y="113" text-anchor="middle" dominant-baseline="central">至少兩人、兩小時</text>
  </g>
  <g>
    <rect class="dg-box dg-box--accent" x="16" y="140" width="388" height="44" rx="6"/>
    <text class="dg-label" x="86" y="162" text-anchor="middle" dominant-baseline="central">分鏡定稿</text>
    <text class="dg-label" x="300" y="154" text-anchor="middle" dominant-baseline="central">QA 第二輪</text>
    <text class="dg-sub" x="300" y="173" text-anchor="middle" dominant-baseline="central">至少兩人、兩小時</text>
  </g>
  <g>
    <rect class="dg-box dg-box--accent" x="16" y="200" width="388" height="44" rx="6"/>
    <text class="dg-label" x="86" y="222" text-anchor="middle" dominant-baseline="central">第一次輸出成片</text>
    <text class="dg-label" x="300" y="214" text-anchor="middle" dominant-baseline="central">QA 第三輪</text>
    <text class="dg-sub" x="300" y="233" text-anchor="middle" dominant-baseline="central">節奏定好後的成片</text>
  </g>
  <g>
    <rect class="dg-box" x="16" y="260" width="388" height="44" rx="6"/>
    <text class="dg-label" x="86" y="282" text-anchor="middle" dominant-baseline="central">發布</text>
    <text class="dg-label" x="300" y="274" text-anchor="middle" dominant-baseline="central">說明欄附來源表</text>
    <text class="dg-sub" x="300" y="293" text-anchor="middle" dominant-baseline="central">逐句列出處與引文</text>
  </g>
</svg>
```

這套 QA 起源於一個錯字：2016 年，團隊在一支影片的最終成片裡發現一個拼錯的字。現在的檢查清單分成視覺、文字排版、內容三類，Steib 舉的項目包括：

- 行星的自轉方向對不對
- 資訊圖的標示是否正確
- 數字在整支影片裡前後一致，而且和來源表對得上

三輪用的是同一份清單的不同版本。Steib 沒有逐項說明哪一輪查哪些項目。

她舉了一個例子，說明畫面要查的不只是數字。細胞和星球有臉、有個性，觀眾知道這是為了好看的創作自由。可是一隻變形蟲如果用牠物理上做不到的方式移動，觀眾可能會當真，所以編輯團隊會要求動畫組改掉。腳本只寫了「變形蟲移動」，錯誤是在畫面上才出現的，只查腳本的話抓不到。

## 錯了怎麼改：2019 年下架兩支，2024 年改版一支

2019 年 3 月，頻道發了一支〈[Can You Trust Kurzgesagt Videos?](https://www.youtube.com/watch?v=JtUAAXe_0VI)〉，先講研究流程，接著宣布下架兩支舊影片：2015 年的難民影片和成癮影片。兩支都是頻道當時最成功的作品，成癮影片在[下架前累積約 1,900 萬次觀看](https://archive.org/details/Addiction_Kurzgesagt)。

```youtube
url: https://www.youtube.com/watch?v=JtUAAXe_0VI
title: Kurzgesagt〈Can You Trust Kurzgesagt Videos?〉（2019-03-03）
start: 156
```

團隊說明了兩支影片各自哪裡出錯。難民影片的腳本「在一個星期天下午寫完」，一週內畫完、做完動畫，選了一個立場就一路講到底。成癮影片改編自 Johann Hari 的書《Chasing the Scream》，只根據一個來源，也沒有找科學家看稿。結果它把「成癮純粹是心理和生活處境造成的」講成唯一的答案。影片裡這句話最直接：

> We simplified an idea so much, that it made a great story, but became distorting.

同一支影片也承諾，會回頭替舊影片補上來源和延伸閱讀。

2024 年 7 月 16 日，頻道發布〈The Workout Paradox〉，主張運動對減重幫助很小。觀眾留言批評，健身教練 Ben Carpenter 也拍了回應影片，認為整支影片很好，只是有些措辭太強。他後來[在 TikTok 說](https://www.tiktok.com/@bdccarpenter/video/7401228974287818017)，頻道私訊他，請他協助修改。頻道隨後在 [LinkedIn 貼文](https://www.linkedin.com/posts/in-a-nutshell-kurzgesagt-gmbh_update-after-reading-your-feedback-and-looking-activity-7218978667278864384-7OIK)開頭補上更新，承認影片「太簡化，也講得不夠清楚」，並說明原因：

> Scripts start out more detailed and then get shortened, and this time we obviously overdid it.

9 月 12 日，[改版影片上線](https://www.linkedin.com/posts/in-a-nutshell-kurzgesagt-gmbh_the-updated-version-of-the-workout-paradox-activity-7240006365253898240-_Ke5)，公告裡特別感謝 Carpenter 協助改版。原版沒有刪除，改成不公開但留著連結；[來源表](https://sites.google.com/view/sources-workoutparadox)開頭附上逐條修改紀錄，標出時間點，藍字是新增或改寫，紅字是刪掉的內容。例如 1 分多鐘處那句「運動是燃燒脂肪的爛方法」，改成「把重點放在運動上，不是可靠的減重方法」。緊接著還加了一段說明：減脂研究比較的族群和量法差很多，個人之間也有差異。

把這三次錯誤放在一起看：沒有一次是數字打錯或標示錯，三次都是整體說法出了問題，選定一個角度，簡化到失真。成癮影片當時沒有找專家看稿；2024 年那支有走完整套流程，刪稿時仍然把必要的但書一起刪掉了。腳本階段的查核員本來就要判斷簡化會不會誤導，這次沒有攔住。照 Steib 舉的項目，畫面階段的 QA 清單查的是數字、標示和畫面跟來源一不一致，沒有提到回頭檢查整體說法。團隊自己的解釋也指向這一步：腳本一開始比較詳細，問題出在刪短的時候。

## 讓 AI 做研究：多數追得到來源，其餘查不到

2025 年 10 月，頻道發布〈[AI Slop Is Destroying The Internet](https://www.youtube.com/watch?v=_zfN9wnPvU0)〉。影片前段先交代自己的基準：腳本由兩三人深入查核，再找一到三位專家，光是查核和整理來源，每支影片就要約 100 小時。

```youtube
url: https://www.youtube.com/watch?v=_zfN9wnPvU0
title: Kurzgesagt〈AI Slop Is Destroying The Internet〉（2025-10-07）
start: 106
```

接著團隊說明他們怎麼試用 AI。為了方便講，他們把幾個月、好幾個專案的經驗，濃縮成一個虛構的題目：一支講棕矮星的影片。他們用各家 AI 的深度研究功能產出幾十頁大綱，看起來很豐富，還附來源連結。逐條查下去，超過八成的資訊能追回維基百科、論文或正規文章；其餘的內容，像是棕矮星上超級風暴的速度，怎麼找都找不到出處。他們把這些內容拿給專家看，專家標出來的正好也是這幾條。

查得到來源的部分也有問題。其中一篇看似由記者撰寫的新聞，讀起來像稍微改寫過的 AI 文字，丟進 AI 文章偵測工具，被判定有 72% 像 AI 寫的。幾週後，他們在另一個新頻道看到一支觀看數幾十萬的棕矮星影片，裡面用了他們標為不可靠或捏造的所有說法。團隊的結論是：下一個做同樣研究的 AI 會找到這支影片的逐字稿，錯誤從此有了「來源」。

這是團隊自述的非正式測試，沒有樣本數，也沒有對照組，「八成」是他們的估計。它能說明的是：AI 給的研究結果，錯誤會混在大量正確資訊裡，只有逐條追到出處才找得出來。團隊最後的立場是把 AI 當成 Illustrator 的「對齊」按鈕這類工具，例如寫動畫程式、當成更快的搜尋；創作和查核仍由人來做。影片最後說：「我們寧可收掉，也不做 AI slop。」

## 改寫成你自己或 agent 的驗收關卡

Kurzgesagt 的流程有三個做法可以直接搬。查核的人只拿到沒有附註的腳本，從局外人的角度看。每一句都對應一筆來源。畫面做出來之後，回頭用同一份清單再查。Steib 沒有逐輪列出查什麼，下表是依各階段的產出排的查法；最後兩列，是從前面三次更正看到的缺口：

| 關卡 | 什麼時候 | 查什麼 | 給 agent 的版本 |
|---|---|---|---|
| 逐句來源 | 腳本或文案定稿 | 每個事實有出處和原文引句；隨手估的數字重算 | 每個事實附網址＋引句，追不到的移到文末清單，不寫進正文 |
| 素描後 | 選好視覺比喻 | 比喻會不會被當成事實（變形蟲那種） | 產圖前先列出每個比喻與它要表達的事實 |
| 分鏡定稿後 | 畫面和文字配好 | 標籤、單位、數字和來源表一致 | 把圖上所有文字抽出來，逐一對來源表 |
| 第一次輸出成片後 | 節奏定好的成品 | 數字前後一致、錯字、字有沒有停留夠久 | 對最終輸出截圖再跑一次同一份清單 |
| 刪短之後 | 每次大幅刪稿 | 刪完之後，整體說法是不是只剩一個立場 | 拿刪前、刪後兩版給另一個模型比對，列出被刪掉的但書 |
| 出錯之後 | 發布後收到更正 | 保留原版、逐條列出改了什麼 | 輸出版本號與修改紀錄，不直接覆蓋 |

這套流程也有擋不到的地方。所有細節都是 Kurzgesagt 的自述，沒有外部稽核；檢查清單本身沒有公開全文，只有 Medium 文裡的截圖和幾個例子。它說明了一個大團隊在哪裡花時間查核，沒有證明這樣做的影片比較好懂。「比較好懂」要另外量，量法見〈[被點開、被記住、被看懂是三件事：互動數、回憶、理解題與行為各量什麼](/posts/design/2026-12-10-infographic-click-remember-understand)〉。

## 今晚可以做的事

1. 打開你最近做的一張懶人包或一段解說影片腳本，開一個兩欄表格：左欄逐句抄下每個事實，右欄貼出處網址和原文一句。右欄填不出來的，先刪掉或改成「目前沒有可靠來源」。
2. 如果你用 agent 做研究或產圖，在指令裡加一條：「每個事實附網址和原文引句；找不到出處的，列在最後一節，不要寫進正文。」再抽五條，自己點開網址核對。
3. 下次把稿子刪短一半以上時，把刪掉的句子另存一份。從裡面找出被刪的「但是」「只在某些情況下」，問自己：少了它們，結論是不是變得比證據還強？

## 參考資料

- Steib, L. (2023). [How research and factchecking work at Kurzgesagt](https://medium.com/@Kurzgesagt/how-research-and-factchecking-work-at-kurzgesagt-f5b239188255). Medium.
- Kurzgesagt. (2020). [How to Make a Kurzgesagt Video in 1200 Hours](https://www.youtube.com/watch?v=uFk0mgljtns). YouTube.
- Kurzgesagt. (2019). [Can You Trust Kurzgesagt Videos?](https://www.youtube.com/watch?v=JtUAAXe_0VI). YouTube.
- Kurzgesagt. (2025). [AI Slop Is Destroying The Internet](https://www.youtube.com/watch?v=_zfN9wnPvU0). YouTube；[來源表](https://sites.google.com/view/sources-aislop)。
- Kurzgesagt. (2024-07-16). [Workout Paradox 更新貼文](https://www.linkedin.com/posts/in-a-nutshell-kurzgesagt-gmbh_update-after-reading-your-feedback-and-looking-activity-7218978667278864384-7OIK). LinkedIn.
- Kurzgesagt. (2024-09-12). [The updated version of The Workout Paradox video is now live](https://www.linkedin.com/posts/in-a-nutshell-kurzgesagt-gmbh_the-updated-version-of-the-workout-paradox-activity-7240006365253898240-_Ke5). LinkedIn.
- Kurzgesagt. (2024). [Sources – Workout Paradox](https://sites.google.com/view/sources-workoutparadox)（含逐條修改紀錄）。
- Carpenter, B. (2024-08-09). [對 Kurzgesagt 更正的回應](https://www.tiktok.com/@bdccarpenter/video/7401228974287818017). TikTok.
- Kurzgesagt. [What we do](https://kurzgesagt.org/what-we-do?visit=videos)；[Who we are](https://kurzgesagt.org/who-we-are)。
- Internet Archive. [Addiction（Kurzgesagt, 2015）](https://archive.org/details/Addiction_Kurzgesagt).

---
title: "懶人包與多格畫面怎麼排：說故事的證據、起承轉合、每格只變一件事與跨格一致"
date: 2026-12-10
category: design
type: guide
tags: [visualization, infographic, learning-science, user-research]
lang: zh-TW
series:
  name: "資訊圖表設計"
  order: 73
tldr: "第一格就寫結論，接著依時間或同一個指標往下排，相鄰兩格只換一個東西，同一個變項在每一格用同一個比例尺、顏色和單位。加故事能讓讀者更準地讀到你給的重點，但不會讓他們更想自己探索；平行結構幫讀者記住順序，比較題沒有因此答得更準。"
description: "一串畫面（懶人包、多格圖卡、投影片）怎麼排：說故事有沒有用的實驗（Boy 2015、Shao 2024、資料漫畫）、Segel & Heer 的七種敘事類型、Hullman 2013 的轉換成本與平行結構實驗、Qu & Hullman 的跨圖一致，以及一份六格懶人包的兩種排法與跨格檢查。"
---

> :globe: [English version](/posts/design/2026-12-10-infographic-explainer-panels-en)

一張圖只要回答一個問題。懶人包、多格圖卡、一組投影片不一樣：讀者一格一格往下滑，每換一格都要重新弄清楚「現在在看什麼、跟上一格差在哪」。做的人多半把力氣花在每一格好不好看，比較少想格與格之間的關係。

動手排之前，先回到系列第一篇的問題。這一串畫面是要讓讀者點開、記住、看懂，還是做出某個行動？（見〈[被點開、被記住、被看懂是三件事](/posts/design/2026-12-10-infographic-click-remember-understand)〉）。下面先看「說故事」到底幫到什麼，再看一串畫面有哪幾種結構、順序怎麼排、格與格之間怎麼保持一致。最後拿一份六格懶人包，比較兩種排法。

## 說故事有用嗎：看你要讀者做什麼

「用說故事的方式呈現資料」是資料新聞與懶人包最常聽到的建議。實驗給的答案分成兩半。

**讀者要自己探索時，故事沒有幫上忙。** [Boy 等人 2015 年](https://inria.hal.science/hal-01133595/file/paper1717.pdf)在法國新聞網站上做的三個田野實驗發現，先看一段引導故事再進探索區的讀者並沒有更投入探索，第一個實驗裡探索時間反而只有對照組的一半左右。

**讀者要讀懂你給的重點時，故事有幫助。** [Shao 等人 2024 年](https://arxiv.org/pdf/2402.12634v2)的實驗裡，單張圖加上結論式標題、強調色與標註之後，讀者答得比較準，只有一個重點的理解題也答得比較快。

這兩個實驗怎麼做、量到什麼，論文導讀〈[資料故事選哪種結構](/posts/design/2026-12-10-infographic-segel-heer-narrative)〉有完整交代。

**讀分格的資料漫畫，讀者平均答得比較準。但說明字離它在講的東西太遠時，漫畫反而答得最差。** Zezhong Wang 等人在實驗室比較資料漫畫、資訊圖與圖文，每位受試者讀三個故事（[CHI 2019](https://www.pure.ed.ac.uk/ws/files/78946952/Data_Comics_Study_CHI_2019_2_.pdf)），漫畫的平均正確率比另外兩種相對高約 23%（約七成對不到六成）。有一題問「黑色虛線代表什麼」，漫畫版答得最差：資訊圖版把說明字直接寫在那條線旁邊，漫畫版沒有特別標出來。另一個實驗拿互動資料漫畫和同內容的純文字比，漫畫組覺得比較投入，回憶與理解也比較好（[Fogwill & Manataki 2024](https://research-repository.st-andrews.ac.uk/handle/10023/30818)）。

合起來看：故事和分格能把讀者帶到你要他看的地方，代價是他比較不會自己去找別的東西。懶人包的目標多半是「讀懂這幾個重點」，所以值得說故事。如果你希望讀者拿資料自己查、自己比，就要另外留探索的入口，別指望開場故事會引他進去。

## 先選結構：作者帶路還是讀者自己走

Edward Segel 和 Jeffrey Heer 分析了 58 件新聞與網站上的資料故事，歸納出七種類型（[Narrative Visualization, TVCG 2010](http://vis.stanford.edu/files/2010-Narrative-InfoVis.pdf)）。這是一份分類，作者沒有做讀者實驗，但拿來檢查「我做的是哪一種」很方便：

| 類型 | 常見樣子 | 對應到懶人包 |
|---|---|---|
| 雜誌式（magazine style） | 文章裡穿插圖 | 長文配圖 |
| 標註圖（annotated chart） | 一張圖加幾則說明 | 單張重點圖卡 |
| 分區海報（partitioned poster） | 一張大圖分成幾區 | 一張長圖懶人包 |
| 流程圖（flow chart） | 箭頭帶著讀者走 | 步驟說明圖 |
| 連環漫畫（comic strip） | 分格依序讀 | 多格圖卡 |
| 投影片（slide show） | 一次一頁 | IG 輪播、簡報 |
| 影片（video） | 時間軸自動播 | 解說影片 |

他們也把這些作品放在一條軸上：一端是作者決定順序、讀者照著走（author-driven），另一端是讀者自己決定看什麼（reader-driven）。常見的折衷是「馬丁尼杯」結構：先用一段作者帶路的敘事（杯腳），講完再把控制權交給讀者探索（杯口）。上一節的 Boy 實驗測的就是這種結構。在第一個實驗裡，讀完杯腳的人在杯口停留得反而更短。

大部分懶人包和圖卡落在作者帶路那一端：讀者只能往下滑或往右翻。這表示順序完全由你決定，下面兩節都在處理這件事。

## 排順序：第一格就給結論

RE:LAB 的懶人包六步，第二步是「安排回答的脈絡：起承轉合要連貫」（見〈[RE:LAB 怎麼做資訊圖表與懶人包](/posts/design/2026-12-10-infographic-relab)〉）。起承轉合放進懶人包，可以這樣排：

- **起：結論與一個數字。** 讀者滑到第二格以前可能就走了，第一格要讓他帶走最重要的那句話。結論式標題的寫法和風險見〈[圖表標題要寫結論嗎](/posts/design/2026-12-10-infographic-conclusion-titles)〉：只寫圖上看得出來的事。
- **承：支撐結論的證據。** 一格一個證據，依時間或依類別排。
- **轉：例外或反例。** 讀者心裡會冒出的「那 X 呢？」放在這裡回答。簡訊設計動筆前會先問「讀者帶著什麼誤解進來」，答案決定哪幾格要多花篇幅（見〈[從懶人包到日更影片](/posts/design/2026-12-10-infographic-simpleinfo-shasha77)〉）。
- **合：讀者要做什麼。** 日期、窗口、下一步。這一格常被截圖轉傳，單獨拿出來也要看得懂。

專業的資料影片也常見類似的展開順序。一份分析拿「鋪陳、起頭、高潮、收尾」四段去拆 50 支資料影片。最常見的組合是先鋪陳、再起頭，接著一或多組「高潮＋收尾」（[Amini et al., CHI 2015](https://hci.cs.umanitoba.ca/assets/publication_files/DataVideoStorytellingCHI2015_Revision_Final.pdf)）。這是在描述專業作品的做法，沒有測過讀者效果。

最常見的反例，是照「作者做事的順序」排：背景、緣由、方法、資料、最後才是結論。這是做的人理解這件事的順序，不是讀者需要的順序。

## 相鄰兩格只變一件事

Jessica Hullman 等人分析 42 件專業的線性敘事作品，記錄相鄰兩張圖之間變了什麼。常見的變化有六種：時間往前、換類別、換指標、總覽到細節、換地區、講因果（[A Deeper Understanding of Sequence in Narrative Visualization, TVCG 2013](https://users.eecs.northwestern.edu/~jhullman/story_sequence_infovis_final.pdf)）。依時間順序排的轉換最常見，大多數作品都用到。

他們把「相鄰兩張圖之間變了幾樣東西」叫做轉換成本：換了類別、指標、時間、細節層級各算一項。接著做了兩個實驗：

1. **讀者偏好低成本的轉換。** 線上受試者看一張起始圖，再從兩張候選圖裡挑哪一張該接在後面。只變一樣東西的那張，明顯比變兩、三樣的更常被選中。同樣只變一樣時，依時間往前走最受偏好，其次是換類別或換指標，「總覽→細節」排最後。
2. **平行結構幫讀者記住順序，比較題沒有答得更準。** 一群碩士生看一組自動播放的六張泡泡圖，每張停幾秒。其中幾組用重複的模式排，例如「全美 1900、全美 2010、東部 1900⋯⋯」，每一對都是同一個地區的新舊兩年。這幾組事後把六張圖排回原順序時，錯得比較少。可是問到「哪兩張圖相比怎樣」的是非題，各組答對率的差距小到可能只是巧合（統計上不顯著），「好不好懂」的自評也沒差。

所以「每格只變一件事」有兩個實際的好處：讀者比較喜歡，也比較能把這一串的順序記回來。它不保證讀者能拿兩格做比較。要讀者比的兩件事，最好放進同一格。

```diagram
title: 相鄰兩格只換一樣東西，讀者不用重讀座標軸
desc: 上排三格只換部門，指標、單位與圖型都不變；下排第二格同時換了部門、指標和圖型，讀者要重新讀一次座標軸與單位才看得懂。
caption: 示意。轉換成本的定義來自 Hullman et al. 2013。
---
<svg viewBox="0 0 640 336">
  <text class="dg-heading" x="20" y="28" dominant-baseline="central">每格只換一個東西</text>
  <path class="dg-line" d="M196 100H224" marker-end="url(#arrow)"/>
  <path class="dg-line" d="M416 100H444" marker-end="url(#arrow)"/>
  <rect class="dg-box" x="20" y="56" width="176" height="88" rx="6"/>
  <text class="dg-label" x="108" y="88" text-anchor="middle" dominant-baseline="central">業務部</text>
  <text class="dg-sub" x="108" y="112" text-anchor="middle" dominant-baseline="central">每人加班時數・折線</text>
  <rect class="dg-box" x="228" y="56" width="188" height="88" rx="6"/>
  <text class="dg-label" x="322" y="88" text-anchor="middle" dominant-baseline="central">工程部</text>
  <text class="dg-sub" x="322" y="112" text-anchor="middle" dominant-baseline="central">每人加班時數・折線</text>
  <rect class="dg-box" x="448" y="56" width="176" height="88" rx="6"/>
  <text class="dg-label" x="536" y="88" text-anchor="middle" dominant-baseline="central">客服部</text>
  <text class="dg-sub" x="536" y="112" text-anchor="middle" dominant-baseline="central">每人加班時數・折線</text>
  <line class="dg-rule" x1="20" y1="168" x2="620" y2="168"/>
  <text class="dg-heading" x="20" y="196" dominant-baseline="central">一格換了三個東西</text>
  <path class="dg-line" d="M196 268H224" marker-end="url(#arrow)"/>
  <path class="dg-line" d="M416 268H444" marker-end="url(#arrow)"/>
  <rect class="dg-box" x="20" y="224" width="176" height="88" rx="6"/>
  <text class="dg-label" x="108" y="256" text-anchor="middle" dominant-baseline="central">業務部</text>
  <text class="dg-sub" x="108" y="280" text-anchor="middle" dominant-baseline="central">每人加班時數・折線</text>
  <rect class="dg-box dg-box--accent" x="228" y="224" width="188" height="88" rx="6"/>
  <text class="dg-label" x="322" y="256" text-anchor="middle" dominant-baseline="central">工程部</text>
  <text class="dg-sub" x="322" y="280" text-anchor="middle" dominant-baseline="central">滿意度百分比・長條</text>
  <rect class="dg-box" x="448" y="224" width="176" height="88" rx="6"/>
  <text class="dg-label" x="536" y="256" text-anchor="middle" dominant-baseline="central">客服部</text>
  <text class="dg-sub" x="536" y="280" text-anchor="middle" dominant-baseline="central">每人加班時數・折線</text>
</svg>
```

## 跨格一致：比例尺、顏色、單位

一串畫面裡，同一個變項出現在好幾格。每一格單獨看都設計得很好，合起來卻可能互相矛盾。這一格業務部是藍色，下一格變成橘色；這一格 y 軸到 40 小時，下一格到 20 小時，看起來一樣高的長條其實差一倍。

Zening Qu 和 Jessica Hullman 指出，現有的設計規則幾乎都只管單張圖。只照這些規則做，會做出每張都有效、彼此卻不一致的一組圖，讀者讀得又慢又容易錯（[Keeping Multiple Views Consistent, TVCG 2018](https://mucollective.northwestern.edu/files/2017-consistency-InfoVis.pdf)）。他們整理出一份檢查清單，核心是兩條：

- **同一個變項，每一格用同一套編碼。** 同一個指標用同一個比例尺範圍，同一個類別用同一個顏色。
- **不同的變項，不要長得一樣。** 兩個不同的指標不要共用同一個顏色，免得讀者以為是同一件事。

他們觀察 10 位 Tableau 使用者把分析做成簡報，也看到大家有時刻意破例。例如兩格的數值範圍差很多，硬用同一個比例尺會留下大片空白、壓扁細節。這種時候至少讓讀者知道：在那一格明寫「注意：這一格的刻度不同」。

一致也有反面。Wang 的資料漫畫實驗裡，受試者抱怨格與格之間重複太多，反而看不出這一格變了什麼。作者建議把變化直接標出來，或先給一張總覽圖當地圖，再一格一格講細節。換句話說，沒變的東西保持一致，變了的東西要用強調色或一句話點出來。顏色怎麼分配強調色與其他顏色，見〈[配色的五個決定](/posts/design/2026-12-10-infographic-color-decisions)〉。

## 範例：一份六格懶人包的兩種排法

假設人資部要跟全公司說明「新排班制度上路半年，加班時數的變化」（數字為示意）。手上有全公司每月加班時數、各部門每人加班時數、員工問卷滿意度。

**排法 A：照作者做事的順序**

| 格 | 內容 | 圖 |
|---|---|---|
| 1 | 為什麼要改排班 | 文字 |
| 2 | 新制度的規則 | 條列 |
| 3 | 員工滿意度 | 長條，百分比 |
| 4 | 業務部每人加班時數 | 折線，y 軸 0–40 小時，業務部藍色 |
| 5 | 各部門加班 | 長條，y 軸 0–20 小時，業務部橘色，單位改成部門總時數 |
| 6 | 結論：全公司每人平均加班少三成 | 大數字 |

**排法 B：起承轉合**

| 格 | 角色 | 內容 | 圖 |
|---|---|---|---|
| 1 | 起 | 新排班上路半年，全公司每人平均加班少三成 | 大數字＋一行說明 |
| 2 | 承 | 全公司每月每人加班時數，從上路那個月開始往下 | 折線，y 軸 0–40 小時，上路月份畫一條虛線 |
| 3 | 承 | 各部門每人加班時數，前後對照 | 同一個 y 軸，各部門固定顏色 |
| 4 | 轉 | 客服部沒有降 | 同一張圖，只把客服部換成強調色，其餘轉灰 |
| 5 | 轉 | 客服部的尖峰在晚上七點後，新班表沒排到 | 時段長條，加一則標註 |
| 6 | 合 | 下個月起客服部試行晚班輪值；有問題找誰 | 文字，單獨截圖也看得懂 |

排法 B 改了三件事。結論從第六格搬到第一格。第二到第四格每次只換一樣東西（時間→部門→強調對象），這三格的比例尺和單位不變。部門顏色在第三格定下，第四格只是把其他部門轉灰。第五格要回答新的問題（尖峰在哪個時段），才換成時段長條。滿意度問卷拿掉了，它跟「加班變化」這個問題無關，可以放到另一份懶人包。

## 今晚就能做：替一份懶人包排序並檢查

拿一份你做過或正在做的懶人包、輪播圖卡或簡報：

1. **寫下目標。** 一行字：讀者看完要記住或做什麼。決定要不要留探索入口。
2. **把每格的標題抄成一欄。** 只看這一欄從上讀到下，像不像一段起承轉合？結論不在第一格就往前搬。
3. **在每兩格之間寫下「變了什麼」。** 寫出兩樣以上的地方，就拆成兩格，或改成只變一樣。
4. **列出每個變項的編碼。** 開一張表：變項、比例尺範圍、顏色、單位，每一格的每個變項各寫一列。同一個變項出現兩種寫法就統一；真的不能統一，在那一格寫明。
5. **標出每格的變化。** 讀者該看的那一處用強調色或一行標註點出來，其餘轉灰。
6. **找人看一次。** 請沒看過的人從頭滑到尾，看完不准回頭，問他記得的結論是什麼、能不能說出第四格和第三格的差別。

## 自我檢查

**題一：** 回到範例的排法 A，找出跨格不一致的地方。

<details>
<summary>參考答案</summary>

至少有三處。第四格業務部是藍色，第五格變成橘色。第四格 y 軸到 40 小時，第五格到 20 小時，兩格的高度沒辦法直接比。第四格是「每人」加班時數，第五格改成「部門總時數」，單位換了卻沒有提醒。另外，第三格到第四格同時換了指標（滿意度→加班）、圖型（長條→折線）和範圍（全公司→業務部），轉換成本很高。

</details>

**題二：** 同事說：「我們加一段開場故事，讀者就會更想點進互動圖自己玩。」你怎麼回？

<details>
<summary>參考答案</summary>

Boy 2015 的三個田野實驗測的正是這件事，加了開場故事的版本，讀者沒有更投入探索，第一個實驗裡探索的時間還更短。故事適合把讀者帶到你要他看的重點。如果目標是讓讀者自己探索，要另外設計入口，例如在探索區直接列出幾個可以自己查的問題，然後實際看讀者有沒有用。

</details>

**題三：** 一份八格的簡報，你用「每格只換一個部門」的平行結構排好了。主管想讓聽眾比較第二格和第七格的兩個部門。要怎麼改？

<details>
<summary>參考答案</summary>

平行結構幫聽眾記住順序，但 Hullman 2013 的實驗裡，比較題的答對率沒有因此提高；兩格隔得越遠，越要靠記憶去比。要比的兩個部門放進同一格，用同一個比例尺並排，必要時另加一格專門做這個比較，再回到原本的順序。

</details>

## 參考資料

- Boy, J., Détienne, F., & Fekete, J.-D. (2015). [Storytelling in Information Visualizations: Does it Engage Users to Explore Data?](https://inria.hal.science/hal-01133595/file/paper1717.pdf) CHI 2015.
- Shao, H., Martinez-Maldonado, R., Echeverria, V., Yan, L., & Gašević, D. (2024). [Data Storytelling in Data Visualisation: Does it Enhance the Efficiency and Effectiveness of Information Retrieval and Insights Comprehension?](https://arxiv.org/pdf/2402.12634v2) CHI 2024.
- Wang, Z., Wang, S., Farinella, M., Murray-Rust, D., Henry Riche, N., & Bach, B. (2019). [Comparing Effectiveness and Engagement of Data Comics and Infographics](https://www.pure.ed.ac.uk/ws/files/78946952/Data_Comics_Study_CHI_2019_2_.pdf). CHI 2019.
- Fogwill, M., & Manataki, A. (2024). [Interactive data comics for communicating medical data to the general public: a study of engagement and ease of understanding](https://research-repository.st-andrews.ac.uk/handle/10023/30818). *Computers & Graphics*, 124.（只讀到摘要）
- Segel, E., & Heer, J. (2010). [Narrative Visualization: Telling Stories with Data](http://vis.stanford.edu/files/2010-Narrative-InfoVis.pdf). *IEEE TVCG*, 16(6).
- Amini, F., Henry Riche, N., Lee, B., Hurter, C., & Irani, P. (2015). [Understanding Data Videos: Looking at Narrative Visualization through the Cinematography Lens](https://hci.cs.umanitoba.ca/assets/publication_files/DataVideoStorytellingCHI2015_Revision_Final.pdf). CHI 2015.
- Hullman, J., Drucker, S., Henry Riche, N., Lee, B., Fisher, D., & Adar, E. (2013). [A Deeper Understanding of Sequence in Narrative Visualization](https://users.eecs.northwestern.edu/~jhullman/story_sequence_infovis_final.pdf). *IEEE TVCG*, 19(12).
- Qu, Z., & Hullman, J. (2018). [Keeping Multiple Views Consistent: Constraints, Validations, and Exceptions in Visualization Authoring](https://mucollective.northwestern.edu/files/2017-consistency-InfoVis.pdf). *IEEE TVCG*, 24(1).

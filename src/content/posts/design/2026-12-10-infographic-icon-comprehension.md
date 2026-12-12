---
title: "圖示看得懂嗎：辨識度、文字標籤與理解度測試"
date: 2026-12-10
category: design
type: guide
tags: [infographic, icons, ux, user-research, visualization]
lang: zh-TW
series:
  name: "資訊圖表設計"
  order: 62
tldr: "圖示第一次被看懂，靠的是圖和意思的距離夠近，不是畫得像；讀者用熟之後，熟悉度才接手。所以第一次出現的圖示一律加字。要知道圖示本身行不行，照 ISO 9186-1 的做法給情境、讓人開放作答、兩個人分類並另記「意思相反」：一般圖示約三分之二答對才算過，安全類要 85%。"
description: "給在懶人包、簡報、文章裡用圖示的人：圖示辨識度由語意距離與熟悉度決定、為什麼第一次出現要加文字標籤、ISO 9186-1 理解度測試的開放作答與五類計分、66–67% 與 85% 兩條門檻，以及用 10 到 20 人做簡化版測試的步驟。例子包括藥品圖示改版重測、廣州醫院標誌與 IKEA 說明書。"
---

> :globe: [English version](/posts/design/2026-12-10-infographic-icon-comprehension-en)

南非一組藥學研究者替藥袋畫了一套「這個藥治什麼」的圖示。其中「發燒」那張，2012 年的版本拿給當地識字不多的病人看，[只有 17.5% 說得出是發燒](https://pmc.ncbi.nlm.nih.gov/articles/PMC10623492/)。團隊改了畫法，2019 年找 90 位病人重測，答對的變成 85.6%。改版後還是有人看錯，答案包括「醫生扶著他發燙的頭」「因為頭痛在幫他禱告」。

設計這個圖示的人當然知道它是「發燒」。問題就在這裡：畫圖的人永遠看得懂自己的圖示，所以自己看不能當驗收。要回答的是三個問題：圖示好不好懂由什麼決定？要不要加字？怎麼用一個下午測出來？

這裡的「圖示」指的是當標籤、按鈕或概念符號用的小圖：懶人包每段開頭的小圖、簡報上代表「成本」「風險」的符號、產品說明裡的功能圖示。把圖示當資料單位，是另一個問題，見〈[裝飾不是原罪](/posts/design/2026-12-10-infographic-icons-pictographs)〉；排成陣列表示機率，見〈[把機率畫成可以數的東西：圖示陣列、quantile dotplot、HOPs 與降雨機率](/posts/design/2026-12-10-infographic-countable-probability)〉。

## 好不好懂，看圖和意思的距離

一般直覺是「畫得越像實物越好懂」。研究結果不太一樣。

英國心理學者 Siné McDougall 與 Sarah Isherwood 做過一系列實驗，讓受試者反覆辨認同一組電腦圖示，看哪些特性預測得了表現。[2009 年那篇](https://link.springer.com/article/10.3758/BRM.41.2.325)的結論是：剛開始接觸時，最能預測表現的是**語意距離**，也就是圖和它代表的功能之間關係有多近，實驗任務是看功能名稱、從一組圖示裡挑出對的那個；受試者表現有高有低，這些差異最多有 55% 可以用語意距離預測，也就是一半多。練習多輪之後，換成讀者對那個功能本身的熟悉度比較重要。[2007 年那篇](https://pubmed.ncbi.nlm.nih.gov/17552310/)說得更直接：具體程度「may not be of primary importance」。

語意距離和「畫得像」是兩回事。2025 年[廣州的醫院標誌研究](https://www.nature.com/articles/s41598-025-20128-0)找了 100 人解讀 42 個醫院標誌，「內科」用聽診器、「外科」用剪刀。受試者認得出聽診器和剪刀，卻連不到科別。圖很具體，離意思卻很遠。研究者的結論是：熟悉度和「圖有沒有準確表達意思」兩項跟正確率最相關，具體程度排在後面。台灣也有類似的結果：[劉與何 2012 年在台灣幾個大型轉運站](https://doi.org/10.1016/j.apergo.2012.02.004)測 39 個指標符號，熟悉度與符號理解最相關。

所以設計時先問「這張圖和這個意思隔了幾步」，而不是「這張圖畫得像不像」：

- **一步**：放大鏡代表搜尋、垃圾桶代表刪除。看到物件就想到動作。
- **兩步以上**：聽診器代表「內科」，要先想到醫生、再想到「不開刀的那一科」。剪刀代表「外科」也一樣。
- **沒有路**：「成本優化」「治理」「韌性」這類抽象詞，畫什麼都要讀者猜。

### 熟悉度會在後面接手

語意距離管的是第一次見面。讀者用熟了，看到就認得，圖和意思近不近反而沒那麼要緊。所以磁碟片還能代表「存檔」：很多人沒用過磁碟片，但用過這個按鈕。

問題是你的讀者熟不熟，取決於他在別處看過什麼。Nielsen Norman Group（NN/g）的 [Aurora Harley 整理](https://www.nngroup.com/articles/icon-usability/)，幾乎人人都認得的只有首頁、列印、放大鏡搜尋這幾個；三條橫線的「漢堡」選單，在不同介面裡有時是主選單、有時是清單。讀者認得一個圖示，是因為在別的地方看過；你要確定他在那裡學到的意思，跟你想表達的是同一個。

## 第一次出現就加字

既然多數圖示要讀者猜，最便宜的解法是旁邊寫字。

[Wiedenbeck 1999 年的實驗](https://doi.org/10.1080/014492999119129)比較同一個程式的三種按鈕：只有文字、只有圖示、圖示加文字。第一次使用時，只有文字和圖示加文字兩組表現最好；只有圖示的那組花的時間和查說明的次數都差很多，到第二次使用才接近其他兩組。易用性的評分，圖示加文字一直最高。

標準組織自己也這樣寫。[ISO 9186-1](https://www.iso.org/standard/59226.html) 的摘要說，目標是做出「不加說明文字也能被正確理解」的符號；做不到時，就要把符號和讀者語言的說明文字放在一起。NN/g 的建議更具體：標籤要一直顯示，不要等滑鼠移過去才出現，因為觸控螢幕沒有滑鼠。

做法：

- **第一次出現的圖示，旁邊一律寫字。** 懶人包第一頁用了「錢袋」代表成本，就在錢袋下面寫「成本」。後面同一份材料重複出現時，可以只留圖示；但如果某一頁可能被單獨截圖轉傳，那一頁的圖示也要加字。
- **字寫意思，不寫圖的名稱。** 寫「搜尋」，不寫「放大鏡」。
- **想超過 5 秒還想不出圖示，就直接用字。** 這是 NN/g 的經驗法則：做圖的人自己都要想很久，讀者更猜不到。

### IKEA 說明書少用字，理由是翻譯與成本

IKEA 的組裝說明書常被當成「好圖不用字」的例子。IKEA 在[朝日新聞 GLOBE+ 2022 年的書面回覆](https://globe.asahi.com/article/14783925)裡說，說明書盡量少用字、改用通用的符號和手勢；理由是每年要做約 1,000 種說明書，要翻成很多語言，少用字才能「維持低價」。這段回覆沒有提到任何理解度測試。

說明書和單一圖示也不一樣。說明書是一連串步驟，每一格畫的是手上那塊板子接下來要怎麼動，讀者對照實物就能檢查自己有沒有看懂。懶人包裡的一個小圖示沒有這種回饋，讀者猜錯了也不知道。拿 IKEA 當「圖示不用加字」的理由，搬錯了例子。

## ISO 9186-1 怎麼測

要知道圖示本身行不行，標準做法是 [ISO 9186-1:2014](https://www.iso.org/standard/59226.html) 的理解度測試。這份標準主要用在[公共標誌](/posts/design/2026-12-10-infographic-public-symbols)與安全標誌（機場、車站、工地），流程可以借來測懶人包的圖示。ISO 官網把它標為「待修訂」，新版草案 ISO/DIS 9186-1 正在審議中，下面寫的是 2014 年版的做法。

1. **每人只看一個版本。** 同一個意思如果有三種畫法，分給三組人，各看一種，避免看過 A 版再看 B 版時已經知道答案。
2. **給情境，不給答案。** 告訴受試者這個符號會出現在哪裡，例如「在機場」「在醫院牆上」。標準偏好用照片呈現情境，但照片不能透露符號的意思。
3. **開放作答。** 問「你覺得這個符號是什麼意思？」，需要時再問「看到它你會怎麼做？」。不給選項。
4. **至少兩個人獨立分類答案。** 對照原本想表達的意思，歸成五類（下表）。
5. **算答對比例，跟門檻比。** 每個版本至少要 50 位受試者，題目順序要打散。

| 類別 | 意思 |
|---|---|
| 1 | 答對 |
| 2a | 答錯 |
| 2b | 答錯，而且理解成相反的意思 |
| 3 | 說「不知道」 |
| 4 | 沒作答 |

五類裡最該照做的是 2b。標準要求把「意思相反」單獨列出來，因為安全標誌被看反比看不懂更危險：讀者把「禁止」讀成「可以」，會照著錯的意思去做。懶人包也一樣，「建議」被讀成「禁止」、「上漲」被讀成「下跌」，比讀者說「不知道」糟。

### 兩條門檻

[格林威治大學 Xie 與 Galea 的方法整理](https://gala.gre.ac.uk/id/eprint/34049/1/34049%20GALEA_Signage_Comprehension_Survey_%28Sup-Info%29_2021.pdf)把常用的兩條門檻寫在一起：

- **一般圖示，不加說明文字：約三分之二答對。** 文獻寫 66%、66.7% 或 67%，指的是同一條線。
- **安全圖示（美國 ANSI Z535.3）：至少 85% 答對，而且「意思相反」不超過 5%。**

門檻在實際研究裡很難過。廣州那份研究的 42 個醫院標誌，年輕組有 32 個過了三分之二，65 歲以上那組只剩 17 個。同一套標誌，換一群人看，結果差一大截。

改版重測可以把圖示推過門檻，但不是每個都推得過。下圖是開頭那個南非研究的結果：

```diagram
title: 同一組用藥圖示改版前後的答對率
desc: 發燒從 18% 升到 86%、便秘從 25% 升到 80%，都越過 67% 門檻；頭暈從 20% 升到 54%，全身痛從 53% 掉到 51%，改版後仍未過門檻。
caption: 資料：Dowse 等人 2023 年論文表 2。空心點是 2012 年舊版（受試者條件略有不同，作者註明不能做統計比較），實心點是 2019 年改版後的 90 人測試；依改版後答對率排序。
---
<svg viewBox="0 0 440 352">
  <text class="dg-sub" x="292" y="28" text-anchor="end" dominant-baseline="central">ISO 67%</text>
  <text class="dg-sub" x="350" y="28" dominant-baseline="central">ANSI 85%</text>
  <text class="dg-sub" x="241" y="56" text-anchor="middle" dominant-baseline="central">舊版</text>
  <text class="dg-sub dg-text--accent" x="363" y="56" text-anchor="middle" dominant-baseline="central">改版後</text>
  <path class="dg-grid" d="M296 68V248M296 272V320"/>
  <path class="dg-grid" d="M346 68V160M346 184V320"/>
  <line class="dg-axis" x1="108" y1="320" x2="388" y2="320"/>
  <text class="dg-sub" x="108" y="336" text-anchor="middle" dominant-baseline="central">0%</text>
  <text class="dg-sub" x="248" y="336" text-anchor="middle" dominant-baseline="central">50%</text>
  <text class="dg-sub" x="388" y="336" text-anchor="middle" dominant-baseline="central">100%</text>

  <line class="dg-axis" x1="241" y1="84" x2="363" y2="84"/>
  <line class="dg-axis" x1="157" y1="128" x2="348" y2="128"/>
  <line class="dg-axis" x1="178" y1="172" x2="332" y2="172"/>
  <line class="dg-axis" x1="234" y1="216" x2="307" y2="216"/>
  <line class="dg-axis" x1="164" y1="260" x2="260" y2="260"/>
  <line class="dg-axis" x1="251" y1="304" x2="255" y2="304"/>

  <circle class="dg-point dg-point--hollow dg-c-muted" cx="241" cy="84" r="5"/>
  <circle class="dg-point dg-c-accent" cx="363" cy="84" r="5"/>
  <circle class="dg-point dg-point--hollow dg-c-muted" cx="157" cy="128" r="5"/>
  <circle class="dg-point dg-c-accent" cx="348" cy="128" r="5"/>
  <circle class="dg-point dg-point--hollow dg-c-muted" cx="178" cy="172" r="5"/>
  <circle class="dg-point dg-c-accent" cx="332" cy="172" r="5"/>
  <circle class="dg-point dg-point--hollow dg-c-muted" cx="234" cy="216" r="5"/>
  <circle class="dg-point dg-c-accent" cx="307" cy="216" r="5"/>
  <circle class="dg-point dg-point--hollow dg-c-muted" cx="164" cy="260" r="5"/>
  <circle class="dg-point dg-c-accent" cx="260" cy="260" r="5"/>
  <circle class="dg-point dg-point--hollow dg-c-muted" cx="255" cy="304" r="5"/>
  <circle class="dg-point dg-c-accent" cx="251" cy="304" r="5"/>

  <text class="dg-sub" x="96" y="84" text-anchor="end" dominant-baseline="central">咳嗽</text>
  <text class="dg-sub" x="96" y="128" text-anchor="end" dominant-baseline="central">發燒</text>
  <text class="dg-sub" x="96" y="172" text-anchor="end" dominant-baseline="central">便秘</text>
  <text class="dg-sub" x="96" y="216" text-anchor="end" dominant-baseline="central">胃灼熱</text>
  <text class="dg-sub" x="96" y="260" text-anchor="end" dominant-baseline="central">頭暈</text>
  <text class="dg-sub" x="96" y="304" text-anchor="end" dominant-baseline="central">全身痛</text>

  <text class="dg-sub" x="229" y="84" text-anchor="end" dominant-baseline="central">48%</text>
  <text class="dg-sub dg-text--accent" x="375" y="84" dominant-baseline="central">91%</text>
  <text class="dg-sub" x="145" y="128" text-anchor="end" dominant-baseline="central">18%</text>
  <text class="dg-sub dg-text--accent" x="360" y="128" dominant-baseline="central">86%</text>
  <text class="dg-sub" x="166" y="172" text-anchor="end" dominant-baseline="central">25%</text>
  <text class="dg-sub dg-text--accent" x="344" y="172" dominant-baseline="central">80%</text>
  <text class="dg-sub" x="222" y="216" text-anchor="end" dominant-baseline="central">45%</text>
  <text class="dg-sub dg-text--accent" x="319" y="216" dominant-baseline="central">71%</text>
  <text class="dg-sub" x="152" y="260" text-anchor="end" dominant-baseline="central">20%</text>
  <text class="dg-sub dg-text--accent" x="272" y="260" dominant-baseline="central">54%</text>
  <text class="dg-sub dg-text--accent" x="239" y="304" text-anchor="end" dominant-baseline="central">51%</text>
  <text class="dg-sub" x="267" y="304" dominant-baseline="central">53%</text>
</svg>
```

沒過的兩個，問題都不在線條。頭暈的圖在頭上畫了一圈星星，這是漫畫的慣例，要學過才看得懂，受試者答成耳朵痛、頭癢、壓力大。全身痛很難用一個人的姿勢畫出來，畫在哪個部位，讀者就讀成那個部位痛，作者建議整個重新構思。發燒那張則是另一個提醒：改版後的圖裡寫了英文的「hot」「fever」，但受試者多半英文有限，作者推測他們只能從姿勢猜。讀者讀不懂的字，等於沒加。

## 同一套圖示，換一群人就不同

藥品圖示有很多這類研究，因為看不懂的代價很具體：吃錯藥。

美國藥典（USP）有一套公開的用藥圖示。Dowse 與 Ehlers [2001 年把其中一組帶去南非](https://doi.org/10.1016/s0738-3991(00)00197-x)，跟當地重畫、表達同樣意思的版本比。第一次訪談結束時告訴受試者正確意思，三週後再測：23 個意思裡，當地版有 20 個過了 85%，USP 版只有 11 個。連教過一次都還有差距。同樣的意思，畫給另一個文化的人看，就是另一個圖示。

同一群人裡也有差別。開頭那份 2023 年的研究發現，健康識讀能力低、年紀大、學歷低、不懂英文的受試者，答錯的比例都比較高。廣州的研究也一樣，高齡受試者在難的標誌上更依賴熟悉度。所以「我們辦公室的人都看得懂」不代表讀者看得懂。

藥品圖示也提醒了另一件事：圖示幫的是文字，不是取代文字。[2024 年一份系統性回顧](https://doi.org/10.1016/j.sapharm.2023.11.007)只找到 8 篇隨機對照試驗，多數顯示加圖示讓說明更好懂，但研究設計差異太大，作者說無法下定論。Dowse 2023 那篇的文獻回顧也寫，圖示單獨使用、沒有文字或口頭說明搭配時，最容易被誤解。

## 一個下午做完的簡化版測試

ISO 要每個版本 50 人，懶人包或簡報通常沒有這種資源。下面是縮成 10 到 20 人的版本。它是篩檢，不是驗收：用來抓出明顯看不懂、會被看反的圖示。

**準備（30 分鐘）**

1. 把要測的圖示一個一個單獨截出來，**拿掉旁邊的文字**。測的是圖示本身，有字就測不出來。
2. 每個圖示配一句情境，例如「這是一份介紹勞保的懶人包裡的小圖」。情境只說在哪裡看到，不說意思。
3. 同一個意思有兩種畫法時，分成兩份問卷，每人只看一種；下面說的人數是每份問卷各要這麼多。
4. 用 Google 表單之類的工具，每題一張圖、一個開放文字框，題目順序設成隨機。

**找人（一天內）**

5. 找 10 到 20 位**像你讀者的人**。給長輩看的就找長輩，不要只找同事。NN/g 的建議也是：受試者要來自目標讀者，熟悉那個領域。
6. 問題只問一句：「你覺得這個圖示是什麼意思？」。不要問「你覺得這個圖示是不是代表 X？」，那是在給答案。也不要反過來給文字、要人從幾個圖示裡挑，[NN/g 不建議這樣測](https://www.nngroup.com/articles/icon-testing/)：讀者實際看到的是圖示，不是先看到文字再找圖。

**分類（1 小時）**

7. 你和另一個人各自把每個答案歸進 1、2a、2b、3、4 五類，再對照，意見不同的討論到一致。
8. 「意思相反」（2b）另外記一張清單，連同受試者的原話。

**判斷**

9. 答對三分之二以上（含剛好三分之二）、而且沒有人看反：保留圖示，第一次出現時照樣加字。
10. 答對不到三分之二：先看錯的答案集中在哪裡。如果大家都說成同一個別的意思，代表圖示的語意偏了，重畫；如果答案很分散，代表這個意思沒有好圖可畫，改用文字。
11. 只要有人看反，不論答對比例多高，都要重畫或加字。

人數少的代價是數字不準。15 人裡 10 人答對，剛好三分之二，照第 9 步算是過了；但算 95% 信賴區間會落在四成到八成五之間。白話說：如果找非常多像你讀者的人來測，真正的答對率可能低到四成、也可能高到八成五，15 個人的結果分不出是哪一種；95% 指的是這種算法大約二十次只會有一次沒把真正的答對率包進去。所以小樣本測試只拿來分出「明顯過」「明顯不過」「說不準」三堆；說不準的那堆，加字就好，不用為它多找人。

## 這些研究的限制

- **多數是實驗室。** 受試者坐在螢幕前、專心看一個圖示。實際讀者是在手機上滑過去，條件比實驗室差。
- **ISO 主要用在公共標誌。** 機場標誌和懶人包的小圖示，情境、尺寸、讀者的注意力都不同。把它的流程與門檻搬到資訊圖表，是借用方法，標準本身沒有涵蓋這種用途。
- **五份研究只引用了摘要。** Isherwood 2007、劉與何 2012、Wiedenbeck 1999、Dowse 與 Ehlers 2001、2024 年的藥品圖示回顧都是付費論文，這裡只引摘要寫到的結論；要拿來做重要決定，先讀原文的樣本與實驗條件。
- **圖示風格還沒有定論。** 線框或實心、扁平或擬物哪個好認，目前看到的研究多半只有摘要可讀，結論也不一致。同一套圖示庫內部要不要統一線寬、視角，沒有找到直接的實驗。

## 自我檢查

一份介紹健保的懶人包，用了下面四個圖示，都沒加字。你只有一個下午，會先測哪一個？哪幾個不用測、直接加字？

1. 放大鏡，代表「查詢自己的就醫紀錄」
2. 盾牌，代表「健保涵蓋範圍」
3. 一個人頭上畫一圈星星，代表「副作用」
4. 向下的箭頭，代表「自付額調降」

<details>
<summary>參考答案</summary>

- **先測 4。** 向下箭頭有被看反的風險：讀者可能讀成「保障變少」或「給付減少」。這正是要另外記 2b 的情況。
- **直接加字的是 2 和 3。** 盾牌代表「涵蓋範圍」隔了好幾步（盾牌 → 保護 → 保險 → 給付範圍）；頭上一圈星星是漫畫慣例，南非的研究裡受試者答成耳朵痛、壓力大。這兩個測了大概也過不了，不如省下時間直接寫字，或換成文字。
- **1 可以不測，但仍要加字。** 放大鏡代表搜尋是少數人人都認得的圖示，可是「查詢就醫紀錄」比「搜尋」窄，第一次出現寫上「查就醫紀錄」。

</details>

接著拿你最近做的一份懶人包或簡報：

1. 把裡面的圖示全部列出來，每個寫下它代表的意思，再標「一步」「兩步以上」「沒有路」。
2. 「沒有路」的改成文字，其餘第一次出現的地方加字。
3. 挑一個最重要、又最可能被看反的圖示，找 10 個像讀者的人，用上面的流程測一次。

## 參考資料

- Dowse, R., Okeyo, S., Sikhondze, S., & Khumalo, N. (2023). [Pharmaceutical indication pictograms for low literacy viewers: Health literacy and comprehension](https://pmc.ncbi.nlm.nih.gov/articles/PMC10623492/). *Health SA Gesondheid*, 28.
- Dowse, R., & Ehlers, M. S. (2001). [The evaluation of pharmaceutical pictograms in a low-literate South African population](https://doi.org/10.1016/s0738-3991(00)00197-x). *Patient Education and Counseling*, 45(2).（摘要）
- Ferreira-Alfaya, F. J., Zarzuelo-Romero, M. J., & Cura, Y. (2024). [Pharmaceutical pictograms to improve textual comprehension: A systematic review](https://doi.org/10.1016/j.sapharm.2023.11.007). *Research in Social and Administrative Pharmacy*, 20(2).（摘要）
- McDougall, S., & Isherwood, S. (2009). [What's in a name? The role of graphics, functions, and their interrelationships in icon identification](https://link.springer.com/article/10.3758/BRM.41.2.325). *Behavior Research Methods*, 41(2).
- Isherwood, S. J., McDougall, S. J. P., & Curry, M. B. (2007). [Icon identification in context: The changing role of icon characteristics with user experience](https://pubmed.ncbi.nlm.nih.gov/17552310/). *Human Factors*, 49(3).（摘要）
- Deng, L., Wang, W., & Li, P. (2025). [Effects of age and cognitive features on comprehension of healthcare symbols in hospitals in Guangzhou](https://www.nature.com/articles/s41598-025-20128-0). *Scientific Reports*, 15.
- Liu, Y.-C., & Ho, C.-H. (2012). [The effects of age on symbol comprehension in central rail hubs in Taiwan](https://doi.org/10.1016/j.apergo.2012.02.004). *Applied Ergonomics*, 43(6).（摘要）
- Wiedenbeck, S. (1999). [The use of icons and labels in an end user application program: An empirical study of learning and retention](https://doi.org/10.1080/014492999119129). *Behaviour & Information Technology*, 18(2).（摘要）
- Harley, A. (2014). [Icon Usability](https://www.nngroup.com/articles/icon-usability/). Nielsen Norman Group.
- Harley, A. (2016). [Usability Testing of Icons](https://www.nngroup.com/articles/icon-testing/). Nielsen Norman Group.
- ISO. [ISO 9186-1:2014 Graphical symbols — Test methods — Part 1: Method for testing comprehensibility](https://www.iso.org/standard/59226.html)；[試讀本（前 11 頁）](https://cdn.standards.iteh.ai/samples/59226/10ccdf51569a4aeb87e0b42671a6c0e9/ISO-9186-1-2014.pdf)
- Xie, H., & Galea, E. R. (2021). [A survey based study concerning public comprehension of two component EXIT/NO-EXIT signage concepts: Supporting Information（含 ISO 與 ANSI 理解度測試方法整理）](https://gala.gre.ac.uk/id/eprint/34049/1/34049%20GALEA_Signage_Comprehension_Survey_%28Sup-Info%29_2021.pdf). University of Greenwich.
- 目黒隆行（2022）。[IKEAの組み立て説明書なぜわかりやすい？ イラスト多用、文字少なめ…狙い聞いた](https://globe.asahi.com/article/14783925)。朝日新聞 GLOBE+。

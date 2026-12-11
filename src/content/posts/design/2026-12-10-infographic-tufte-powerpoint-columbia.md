---
title: "PowerPoint 讓人變笨嗎：Tufte〈The Cognitive Style of PowerPoint〉、哥倫比亞號投影片與反駁"
date: 2026-12-10
category: design
type: deep-dive
tags: [visualization, communication, documentation, safety, reading-guide]
lang: zh-TW
series:
  name: "資訊圖表設計"
  order: 27
tldr: "哥倫比亞號事故調查報告批評的是 NASA 拿投影片取代技術報告，Tufte 把它推成「PowerPoint 讓簡報的分析品質變差」；反駁者指出他只細讀最差的一張、沒有拿做得好的投影片比較，教學研究的統合分析也找不到用不用 PowerPoint 的差別。會被轉寄、要留下決策紀錄的內容，寫成完整句子的文件；上台用的投影片，先確認標題和最後一行說的是同一件事。"
description: "導讀 Edward Tufte 2003 年的小冊〈The Cognitive Style of PowerPoint〉：哥倫比亞號那張〈Review of Test Data Indicates Conservatism for Tile Penetration〉投影片怎麼把警訊放在最後一行、事故調查委員會（CAIB）採納了哪一句、Doumont、Farkas、Kaplan 的反駁，以及什麼時候該改發文件。"
---

> :globe: [English version](/posts/design/2026-12-10-infographic-tufte-powerpoint-columbia-en)

2003 年 2 月 1 日，太空梭哥倫比亞號重返大氣層時解體，機上七名太空人罹難。半年後，[哥倫比亞號事故調查委員會](https://s3.amazonaws.com/akamai.netstorage/anon.nasa-global/CAIB/CAIB_lowres_full.pdf)（Columbia Accident Investigation Board，CAIB）出版報告。第 191 頁放了一張 Boeing 工程師做的投影片，旁邊是耶魯大學教授 Edward Tufte 的逐行批註。委員會在同一頁寫下：NASA 普遍拿投影片取代技術報告，是它技術溝通出問題的例證。

Tufte 是《The Visual Display of Quantitative Information》的作者，「資料墨水比」（圖上用來畫資料的墨水，占整張圖墨水的比例）和「圖表垃圾」（chartjunk）這兩個詞都出自他。這張投影片的分析，出自他 2003 年自費出版的小冊《[The Cognitive Style of PowerPoint](https://www.edwardtufte.com/book/the-cognitive-style-of-powerpoint-pitching-out-corrupts-within-ebook/)》，同年《Wired》刊出摘文〈[PowerPoint Is Evil](https://www.wired.com/2003/09/ppt2/)〉。2006 年的第二版補進 2005 年另一個 NASA 審查小組的意見，官網有售電子版；哥倫比亞號那一段另有[免費節錄](https://www.edwardtufte.com/notebook/powerpoint-does-rocket-science-and-better-techniques-for-technical-reports/)。本篇以第二版為準。

讀完你能分清兩個常被混在一起的說法：「投影片取代書面報告」有事故調查的一手證據支持，「PowerPoint 本身讓人變笨」的證據薄得多。你也會知道哪些內容該改發文件，以及一張投影片上台前該先看哪一行。

## Tufte 的主張：PowerPoint 讓嚴肅簡報的分析品質變差

小冊開頭第二段就把論點講完：

> The evidence indicates that PowerPoint, compared to other common presentation tools, reduces the analytical quality of serious presentations of evidence.

他說的「嚴肅簡報」，指聽眾要理解一件事、並判斷講者可不可信的場合，例如工程審查、醫療數據、經營決策。在這種場合，他認為 PowerPoint 的預設做法會造成一串問題。每張投影片裝得下的資訊太少，於是要切成很多張。層層縮排的條列取代了句子。一張接一張的播放，讓人無法並排比較。內建的統計圖範本裝飾多、資料少，整份簡報的語氣像推銷。

他的證據是三類比較：10 個案例、隨機蒐集的投影片樣本，以及非 PowerPoint 簡報的對照組。最常被引用的數字是網路上公開的簡報，[純文字投影片每張中位數 40 個字](https://www.edwardtufte.com/book/the-cognitive-style-of-powerpoint-pitching-out-corrupts-within-ebook/)，大約 8 秒就讀完。

Tufte 也沒有說 PowerPoint 對所有人都有害。他估計最差的一成講者反而被它逼著整理出重點，最好的一成有自己的風格，不太受影響；受害的是中間那八成。

他開的處方很直接：嚴肅的簡報改用文書處理軟體寫成報告。開會時發一張 A3 對折成四頁的講義，大家先安靜讀完，再由講者帶著討論。他的理由是人讀字的速度大約是講者說話的三倍。

## 哥倫比亞號：投影片在事故裡的位置

要判斷 Tufte 的論證，先把事故按時間講清楚。以下時間與細節都來自 CAIB 報告。

1. **發射**：2003 年 1 月 16 日，哥倫比亞號升空。升空約 82 秒時，外部燃料箱上一塊約 760 公克的隔熱泡棉脫落，撞上左翼前緣。前緣由強化碳碳複合材料（RCC）製成，比機腹的隔熱磚脆弱。
2. **評估**：只有一台地面攝影機拍到撞擊的幾格畫面，看不出撞在哪裡、角度多大。工程師組成碎片評估小組，和 Boeing 的分析人員一起用一個叫 Crater 的模型估算損傷。
3. **影像請求被擋下**：第七天（1 月 22 日），三個要求取得機翼在軌影像的請求，都被任務管理團隊撤銷。
4. **那場簡報**：第九天（1 月 24 日），評估小組向任務評估室（Mission Evaluation Room）的主管報告。會議室擠到有人站在走廊上。小組說了很多不確定的地方：不知道撞在哪裡，而且 Crater 被拿來算一塊比它資料庫裡試片大 400 倍的碎片（當時估計是 640 倍）。結論仍是「分析沒有顯示有飛行安全問題」。
5. **再往上傳**：任務評估室主管在任務管理團隊的會議上，把這份正式簡報濃縮成幾句口頭報告。CAIB 寫道，暗示危險的不確定性和假設，就是在這一步從資訊鏈上掉了。
6. **解體**：2 月 1 日重返大氣層，高溫氣體從破洞灌進左翼，機翼結構失效。

CAIB 另外評估過救援方案：如果在第七天以前確認機翼受損，派亞特蘭提斯號升空接人「[challenging but feasible](https://s3.amazonaws.com/akamai.netstorage/anon.nasa-global/CAIB/CAIB_lowres_full.pdf)」（困難但可行）。所以「早點看懂風險能不能救人」在這次事故裡不是空想，這也是那張投影片被放大檢視的原因。

注意順序：影像請求在簡報前兩天就被擋下了，最後一段傳遞是口頭的。投影片是這條鏈上的一環，不是唯一的一環。

## Tufte 怎麼讀那張投影片

Boeing 為這次撞擊做了 3 份報告，共 28 張投影片。Tufte 挑出其中一張細讀，標題是：

**Review Of Test Data Indicates Conservatism for Tile Penetration**

意思大概是「檢視試驗數據後，顯示模型對隔熱磚穿透的預測偏保守」。工程上「保守」指寧可高估損傷，所以這句讀起來像在說「別擔心，模型高估了損傷」。投影片底下有六層縮排、十一個短句。最後一行寫著：

**Volume of ramp is 1920cu in vs 3 cu in for test**

這塊泡棉的體積是 1920 立方英寸，模型用來校正的試片只有 3 立方英寸。換句話說，模型根本沒在這種尺寸上測過，前面那些「偏保守」的結論都不適用。Tufte 建議的標題是「Review of Test Data Indicates Irrelevance of Two Models」（試驗數據顯示兩個模型都不適用）。最重要的警訊，被放在最下層、字最小的那一行。

他還指出幾處細節：

- 「significant」在這張投影片出現 5 次。意思從「在某個無關的校正案例裡測得到」到「嚴重到所有人都會死」都有，沒有一次是統計上的顯著。
- 同一個單位「立方英寸」寫了三種寫法：3cu. In、1920cu in、3 cu in。
- 整張分析談的是隔熱磚，泡棉實際撞到的是機翼前緣的 RCC，分析範圍和真正的問題對不上。

這段細讀最值得帶走的，是 Tufte 給聽眾的兩個問題。講者到底在說什麼？他說的可以信嗎？讀投影片時，先讀最下面一行，再回頭看標題有沒有說同一件事。

接著他把這張投影片推廣到整個工具。他提到同一時期，NASA 基層工程師寫了幾百封討論風險的電子郵件，約九成是用完整句子寫成段落。他拿這點證明工程師不靠條列，也能把問題想清楚。他也引了這些郵件裡的叫法「Boeing PowerPoint Pitch」（Boeing 的 PowerPoint 提案），說推銷文化已經滲進了最嚴肅的工程分析。

## 調查報告實際說了什麼

CAIB 第 191 頁的側欄標題是「Engineering by Viewgraphs」（用投影片做工程），整段採用了 Tufte 的分析，也照錄他的批註。委員會自己的結論是這一句：

> The Board views the endemic use of PowerPoint briefing slides instead of technical papers as an illustration of the problematic methods of technical communication at NASA.

關鍵字是「instead of technical papers」。委員會在調查過程中一再收到投影片，卻拿不到技術報告；它批評的是投影片被當成報告用。第 182 頁拿海軍潛艦計畫和 NASA 對比，說法也一樣：在海軍，簡報與研討會論文都不能取代完整的書面作業。

同一份報告第 201 頁談組織結構時，把投影片放回整條鏈裡看：「Information was lost as it traveled up the hierarchy」（資訊沿著層級往上傳時流失了）。評估小組士氣低落，沒有在簡報裡放一張要求拍攝影像的投影片。他們報告時說明分析不完整、不確定，主管卻把它當成嚴謹的量化結果。標題、排列和條列大小，凸顯的是管理層本來就相信的事。報告摘要列出的事故組織原因，從預算壓力、時程壓力到把太空梭當成已成熟的運輸工具都有，投影片是其中一個例證。

2005 年負責監督太空梭復飛的 Return to Flight Task Group 也看了幾百份 NASA 的投影片。Tufte 在第二版引了他們的報告。報告說，PowerPoint 用來列出討論要點、向一群人展示有限資料，「has its place in the engineering community」（在工程界有它的位置）。但它絕不能取代、甚至不該補充正式文件。

把三份文件放在一起看：

| 文件 | 批評的對象 | 建議 |
|---|---|---|
| CAIB 2003 | 用投影片取代技術報告；資訊在層級間流失 | 決策要有書面技術報告 |
| Return to Flight Task Group 2005（Tufte 轉引） | 決策理由只存在投影片和電子郵件裡 | 投影片可以用來報告，正式文件要另外寫 |
| Tufte 2006 | PowerPoint 這個工具與它的認知風格 | 幾乎所有工程與科學溝通都改用文書軟體 |

Tufte 把兩個審查小組的結論寫成「PowerPoint 不適合用來做工程報告、簡報與文件」。兩份原文都沒有說投影片不適合拿來簡報，Return to Flight 小組還說它在工程界有它的位置；它們反對的是投影片取代文件。這就是本篇要分清的兩件事。

## 反駁：只細讀最差的一張、沒有對照組、忘了講者

小冊出版後，技術溝通領域有幾篇正式回應。

**[Doumont 2005](https://web.mit.edu/5.95/readings/doumont-responds-to-tufte.pdf)**（《Technical Communication》期刊）。作者 Jean-Luc Doumont 是工程背景的簡報講師，回應的是 2003 年初版。他說自己的看法來自在工作坊裡和工程師、科學家逐張討論投影片 150 多次的經驗。他指出三個問題：

- **口頭與書面不分**：投影片是講者說話時給聽眾看的，不是讓人默讀的文件。Tufte 卻把投影片當成整場簡報，好像沒有講者在旁邊說話。
- **把產品、工具和投影設備混在一起**：條列太深、範本太花是做投影片的問題，換一套軟體一樣會發生。逐行揭露的做法也不是 PowerPoint 發明的，透明片時代就有人拿紙遮著一行行往下拉。
- **證據本身有偏**：他的原話是「Out of the three much criticized Boeing reports, only three slides are shown… and only one is analyzed—the worst one」。拿一本醫藥手冊的一頁和一張投影片比資訊量，也不是合適的對照。

Doumont 也同意 Tufte 一部分：投影片是幫聽眾理解的，不是講者的提詞卡；大多數投影片雜訊太多。他認為那張 Boeing 投影片的毛病主要是推理錯、重點沒排好、用字含糊，這些在工程寫作裡一樣常見。

**[Farkas 2006](https://faculty.washington.edu/farkas/dfpubs/Farkas-Toward%20A%20Better%20Understanding%20of%20PowerPoint.pdf)**（《Information Design Journal》）。華盛頓大學的 David Farkas 認為，Tufte 最大的問題是把投影片當成可以獨立閱讀的圖，跟講者的表現切開來談。他也指出，Tufte 表面上在怪 PowerPoint，大部分其實在批評 NASA 的組織文化。Farkas 同意一點：大型表格和資料密集的圖，本來就該用講義或另開檔案給聽眾看。

**[Kaplan 2011](https://utoronto.scholaris.ca/server/api/core/bitstreams/3e7b0b5f-dcd2-400d-a36a-db01af5bdad9/content)**（《Organization Science》）。多倫多大學的 Sarah Kaplan 在一家通訊設備大廠的研發部門待了 8 個月，訪談 80 多次，觀察經理人怎麼用 PowerPoint 制定策略。她發現投影片讓分散各地的人能一起改同一份檔案、拆開重組想法；它也被用來決定哪些想法算數、哪些人被納入討論。她的結論是 PowerPoint「should not be characterized simply as effective or ineffective」（不能簡單說它有效或無效）。她也承認，簡化與政治化確實發生了。她量的是組織怎麼做決定，不是聽眾聽懂多少。

至於「用 PowerPoint 會不會讓人學得比較差」，[一份整合 48 篇研究的統合分析](https://doi.org/10.1016/j.compedu.2018.08.003)比較用 PowerPoint 教學和傳統教學，學生的學習成效平均沒有差別。實驗細節見系列〈[投影片標題寫一句結論：assertion–evidence 的實驗、反證與改稿做法](/posts/design/2026-12-10-infographic-assertion-evidence-slides)〉。

Tufte 在第二版預先回應了一部分批評。他說有些比較是同一群人、同樣內容換不同工具，例如 NASA 工程師寫的技術報告對上投影片，所以不能只怪使用者。他也承認簡報品質的成因是多重的，「Sorting all this out is not possible」，但主張不管怎麼分配責任，建議都一樣：換更好的工具。

## 這篇今天還值得讀哪幾頁

這本小冊流傳下來，靠的是一個少見的組合：一張具體的投影片、七條人命，以及官方調查報告的背書。〈PowerPoint Is Evil〉這種標題也讓它比 Doumont 和 Farkas 的期刊文章傳得更遠。

值得讀的是第 8 到 15 頁的哥倫比亞號細讀。它示範了怎麼拆一張投影片：標題的結論和底層數字對不對得上、模糊的字眼（significant、it）指的是什麼、分析範圍和真正的問題有沒有對齊。這套讀法對任何報告都適用，不限 PowerPoint。

「先發文件、開會先讀」的建議也還活著。Amazon 在 [2017 年致股東信](https://www.aboutamazon.com/news/company-news/2017-letter-to-shareholders)寫道，公司開會不用投影片，改寫敘事式的六頁備忘錄，會議開始先安靜讀完。同一封信也說，這些備忘錄的品質落差很大。換成文件不保證想得清楚，它只是讓沒想清楚的地方比較藏不住。

可以略讀的是史達林閱兵照、林肯蓋茲堡演說的 PowerPoint 惡搞版，以及拿暢銷書每頁字數和投影片比的那張表。它們讓論點更好記，作為證據卻撐不起「工具讓人變笨」這麼強的結論。

## 做圖、做簡報的人能帶走什麼

一張圖或一張投影片怎麼讓讀者讀到對的結論？哥倫比亞號那張投影片給了兩個教訓。

第一，標題就是讀者帶走的結論。這張投影片的標題寫「偏保守」，最後一行卻說模型不適用；忙碌的主管只讀標題，帶走的就是錯的那一句。標題寫成結論時，結論要和頁面上最弱的那筆證據（最可能推翻這個結論的那一行）一致，這是系列〈[圖表標題要寫結論嗎](/posts/design/2026-12-10-infographic-conclusion-titles)〉那篇談的風險在真實事故裡的樣子。

第二，同一張圖放在不同媒介，是不同的東西。有講者在旁邊補充時，投影片只要撐住重點；被轉寄、被存檔、被當成決策依據時，它就是一份文件，要能在沒有講者的情況下自己說清楚。Tufte、CAIB 與反駁者在這一點上其實相去不遠，分歧在於能不能把責任全算到軟體頭上。

## 今晚可以做的事

拿你下一份要交出去的簡報，做三個檢查：

1. **它會被轉寄嗎？** 如果這份檔案會被沒參加會議的人打開，或會被存成決策紀錄，就另外寫一頁用完整句子寫的說明。內容包括結論、根據哪些數字、還不確定什麼、建議誰做什麼。投影片照樣上台用，這一頁附在信件正文裡。
2. **先讀最後一行。** 每張投影片從最下面一行往上讀。問自己：標題說的和這一行一致嗎？最重要的數字或警訊，是不是被放在最小的字裡？不一致就改標題，或把那一行搬到標題。
3. **印成一頁六張。** 照 Doumont 的建議，把投影片以一頁六張印出來看。印出來讀不清楚的字，投到會議室螢幕上也讀不清楚。

## 參考資料

- Tufte, E. R. (2006). [The Cognitive Style of PowerPoint: Pitching Out Corrupts Within](https://www.edwardtufte.com/book/the-cognitive-style-of-powerpoint-pitching-out-corrupts-within-ebook/)（2nd ed.）. Graphics Press.（初版 2003）
- Tufte, E. R. (2003). [PowerPoint Is Evil](https://www.wired.com/2003/09/ppt2/). *Wired*.
- Tufte, E. R. (2005). [PowerPoint Does Rocket Science—and Better Techniques for Technical Reports](https://www.edwardtufte.com/notebook/powerpoint-does-rocket-science-and-better-techniques-for-technical-reports/). Edward Tufte 官網。
- Columbia Accident Investigation Board. (2003). [Report, Volume I](https://s3.amazonaws.com/akamai.netstorage/anon.nasa-global/CAIB/CAIB_lowres_full.pdf). NASA.（第 160、182、191、201 頁；救援評估見第 6.4 節）
- Doumont, J.-L. (2005). [The Cognitive Style of PowerPoint: Slides Are Not All Evil](https://web.mit.edu/5.95/readings/doumont-responds-to-tufte.pdf). *Technical Communication*, 52(1).
- Farkas, D. K. (2006). [Toward a better understanding of PowerPoint deck design](https://faculty.washington.edu/farkas/dfpubs/Farkas-Toward%20A%20Better%20Understanding%20of%20PowerPoint.pdf). *Information Design Journal + Document Design*, 14(2), 162–171.
- Kaplan, S. (2011). [Strategy and PowerPoint: An Inquiry into the Epistemic Culture and Machinery of Strategy Making](https://utoronto.scholaris.ca/server/api/core/bitstreams/3e7b0b5f-dcd2-400d-a36a-db01af5bdad9/content). *Organization Science*, 22(2), 320–346.
- Baker, J. P., Goodboy, A. K., Bowman, N. D., & Wright, A. A. (2018). [Does teaching with PowerPoint increase students' learning? A meta-analysis](https://doi.org/10.1016/j.compedu.2018.08.003). *Computers & Education*, 126, 376–387.
- Bezos, J. (2018). [2017 Letter to Shareholders](https://www.aboutamazon.com/news/company-news/2017-letter-to-shareholders). Amazon.

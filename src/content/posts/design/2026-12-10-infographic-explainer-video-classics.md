---
title: "解說影片好看就學得到嗎：Powers of Ten、RSA 白板動畫、Khan 手寫與 Veritasium 先講錯再更正"
date: 2026-12-10
category: design
type: deep-dive
tags: [visualization, infographic, reading-guide, learning-science, animation, youtube]
lang: zh-TW
series:
  name: "資訊圖表設計"
  order: 83
tldr: "觀眾喜歡、看得久，不等於學得比較多。白板動畫和 Khan 式手寫讓人更愛看、看更久，對學習的幫助小，一部分可能是新鮮感；Powers of Ten 唯一找得到的效果研究只有 22 人、沒有對照組。證據最穩的是 Muller 的博士研究：影片先講出觀眾常見的錯誤想法再更正，進步幅度是只講正確答案版本的兩倍以上，觀眾卻覺得它比較難懂。選影片形式前，先寫三題會考出錯誤想法的題目，看前看後各測一次。"
description: "導讀四件解說影片經典與它們的證據：Eames 夫婦的 Powers of Ten（1977）與 Jones 等人 2007 年的 22 人研究、RSA Animate 白板動畫與 Turkay & Moulton 2016、Schneider 2023、Brosnan & Hasso 2025 的實驗、Khan Academy 手寫風格與 Guo 2014、Lagerstrom 2015 的觀看紀錄分析、Derek Muller 2008 年博士論文的三輪實驗，以及 Clark 1983 對新奇效應的警告。"
---

> :globe: [English version](/posts/design/2026-12-10-infographic-explainer-video-classics-en)

做解說影片的人，多半學過這四件作品的手法。第一件是 Eames 夫婦 1977 年的短片《Powers of Ten》。第二件是英國 RSA 的白板動畫系列 RSA Animate。第三件是 Sal Khan 在數位繪圖板上邊寫邊講的 Khan Academy 影片。第四件是 Derek Muller 在 Veritasium 頻道上「先講錯的，再說為什麼錯」的開場。它們各自代表一種被大量模仿的形式：尺度縮放、邊畫邊講、手寫推導、先講錯再更正。

這篇問的是：觀眾喜歡、看得久，學到的有比較多嗎？四件作品各有研究，但各研究測量的東西不一樣。有的量觀眾看了幾分鐘，有的量喜不喜歡，只有少數用隨機分組和前後測量學習。讀完你能分清一份證據量的是「好看」還是「學到」，選影片形式時知道哪幾種做法有實驗撐腰。

畫面字要不要上、動畫什麼時候用、怎麼切段，在〈[解說影片的畫面怎麼做：畫面字只放關鍵字、動畫只給變化、每段講一件事](/posts/design/2026-12-10-infographic-explainer-video-frames)〉整理過；下面只看這四件經典與它們的證據。

## 這四件經典共同的假設

四件作品背後有同一個假設：講得夠清楚、畫得夠好看，觀眾就會懂。Khan 在 [2011 年的 TED 演講](https://www.ted.com/talks/sal_khan_let_s_use_video_to_reinvent_education/transcript)講他的表弟妹「寧可看 YouTube 上的我，也不要真人的我」，因為影片可以暫停、重播，不用怕問笨問題。這是很真實的優點，但它講的是觀看體驗，不是學習成果。

Muller 是四個人裡唯一拿這個假設做實驗的。他在 2011 年的影片〈[Khan Academy and the Effectiveness of Science Videos](https://www.youtube.com/watch?v=eVtCO84MDj8)〉把博士研究濃縮成一段話：

> 「如果你只呈現正確的資訊，會發生五件事：學生以為自己懂了；他們不會全神貫注；他們沒發現影片講的跟自己原本想的不一樣；他們什麼都沒學到；最麻煩的是，他們對原本的想法更有信心。」（原文："If you just present the correct information five things happen…"）
## Powers of Ten：經典地位很高，證據只有 22 人

《[Powers of Ten](https://www.eamesoffice.com/the-work/powers-of-ten/)》是設計師 Charles 與 Ray Eames 的 9 分鐘短片。開場是芝加哥湖邊一對野餐的男女，畫面一公尺寬。接著每十秒，鏡頭退到十倍遠的地方，一路退到銀河系只剩一個光點。然後快速回到地球，鑽進男人的手、細胞、DNA，最後停在碳原子裡的一顆質子。這部片先有 1968 年的草稿，1977 年才定稿。美國國會圖書館把它列入國家影片登錄（National Film Registry）。

```youtube
url: https://www.youtube.com/watch?v=0fKBhvDjuy0
title: Eames Office《Powers of Ten》（1977）
```

這部片在科學課放了幾十年，但它的教學效果幾乎沒人量過。[Jones 等人 2007 年的研究](https://doi.org/10.1007/s10956-006-9034-2)開頭就寫「its effectiveness is largely unknown」，是目前找得到唯一的效果研究。

研究對象是 22 名七到九年級的女生，參加一所大學兩天的細胞生物夏令營。每個人看片前後各做一次訪談和「尺度卡片排序」：把質子、病毒、人的頭髮、地球直徑等 12 張卡片按大小排好，再貼上 10 的幾次方。所有人都看了影片，沒有不看影片的對照組。

結果有三點值得看：

- **排序有進步，但很小。** 平均分數從 60.09 到 62.59，只多了約 2.5 分。統計檢定說這個小差距不太像碰巧（統計上顯著），但「顯著」只代表不是運氣，不代表進步很大。
- **片中講過的進步，沒講的沒進步。** 質子的標籤正確率進步最多；片中沒出現的國際太空站，正確率從 32% 掉到 27%。
- **老師很喜歡。** 另外 6 位常用這部片的老師全都說它「非常有效」。

作者自己寫得很清楚：「One key question remains unanswered, 'What makes this film a useful learning tool?'」他們也說，要更完整理解尺度，「additional instruction would be needed」。樣本全是對數理有興趣、自願參加夏令營的女生，作者提醒結果要等別人用其他族群重做。

所以這部片能證明的是：看完之後，片中明確講過的東西記得比較牢。它不能證明這部片比老師用同樣十分鐘講尺度更好，因為沒有人做過這個比較。老師「非常有效」的評價，量的是老師的觀感。

## RSA 白板動畫：觀眾比較愛看，學習只多一點

[RSA](https://www.thersa.org/)（皇家藝術、製造與商業促進會）是倫敦的老牌公益組織，常辦公開演講。RSA Animate 的做法是把演講錄音剪成十分鐘左右，交給 Cognitive Media 的 Andrew Park 團隊。影片播著講者的聲音，畫面上一隻手在白板上把內容畫出來。最有名的一支是 Ken Robinson 的〈[Changing Education Paradigms](https://www.youtube.com/watch?v=zDZFcDGpL4U)〉（2010 年 10 月）。後來白板動畫被大量用在教學與線上課程。

白板動畫的研究比 Powers of Ten 多，而且有隨機分組。

**直接拿 RSA Animate 做的實驗。** [Turkay 與 Moulton 2016 年](https://redi.anii.org.uy/jspui/bitstream/20.500.12381/417/1/LINC-Proceedings-2016.pdf)從 RSA 頻道挑了三支：Dan Ariely 講說謊、Roman Krznaric 講同理心、Steven Pinker 講語言。同一段演講做成五種版本：白板動畫、投影片配旁白、演講現場錄影、只有聲音、只有逐字稿。受試者是線上招募的成人，每人隨機看一種，之後回答喜好問題和十題選擇題。

白板動畫在喜好上贏得明顯，五組裡「享受程度」最高。選擇題的差距就小很多。研究拿白板組跟其他四組合起來的平均比，差距統計上顯著。但單看只讀逐字稿的那組，答對 60%，只比白板組的 62% 少 2 個百分點。而讀稿組花的時間少了大約三分之一。同樣的內容印成一頁文字，讀者更快讀完，答對率只差一點。

作者在結論提出兩種解釋。一是看著別人把圖畫出來，讓觀眾有參與感。二是新鮮感：「the whiteboard animation group may have paid attention to lessons because this format is still fairly new」。他們說，還要再研究才能分辨這是持久的好處，還是「a short-lived novelty effect」。

**拆開來看是哪個元素有用。** [Schneider 等人 2023 年](https://pmc.ncbi.nlm.nih.gov/articles/PMC9898452/)在德國一所高中找了 133 名學生，把白板動畫拆成兩個開關。第一個是圖一筆一筆畫出來，還是整張直接出現；第二個是有沒有用故事來講。換兩個主題各做一次，結果一致：一筆一筆畫出來的版本，記憶與應用題都比較好。但如果圖是整張出現，加故事反而讓記憶變差。有用的是「畫的過程跟講解同步」，不是白板或手繪的外觀。

**一週後還剩多少。** [Brosnan 與 Hasso 2025 年](https://doi.org/10.1186/s40561-025-00420-2)用會計入門概念重做，521 人分五組，其中一組什麼都不教，當作基準。白板動畫組當下答對最多，一週後有 379 人回來重測。每個有上課的組都掉了差不多的分數，作者的結論是：「once information is encoded into memory, the initial encoding mechanism appears irrelevant」。白板動畫的優勢在於看完當下記住的比較多，不是記得比較久。他們也注意到，到第三支白板影片時，享受與投入的平均分數往下掉，只是沒到統計顯著。

動畫整體比靜態圖好多少，各研究彙整後的數字在〈[解說影片的畫面怎麼做：畫面字只放關鍵字、動畫只給變化、每段講一件事](/posts/design/2026-12-10-infographic-explainer-video-frames)〉，這裡不重複。

## Khan 手寫：看得比較久，但那是觀看紀錄，不是學習

Sal Khan 原本是波士頓的避險基金分析師，遠距教紐奧良的表弟妹數學，2006 年左右開始把講解放上 YouTube。影片的樣子很固定：看不到人，整個畫面就是數位繪圖板，只聽到他的聲音，看到他邊寫邊算的筆跡。這些影片後來成為非營利組織 [Khan Academy](https://www.khanacademy.org/) 的核心，Khan 在 2011 年 TED 演講時說網站已有約 2,200 支影片。

最常被引用的證據來自 [Guo、Kim 與 Rubin 2014 年](https://up.csail.mit.edu/other-pubs/las2014-pguo-engagement.pdf)。他們分析 edX 四門課、約 690 萬次影片觀看紀錄，比較不同拍法的觀看時間。在解題教學影片裡，Khan 式手寫的觀看時間是投影片或程式碼錄影的 1.5 到 2 倍，看完接著做練習題的比例也比較高。這篇也是「影片不要超過六分鐘」的出處：不管影片多長，觀看時間的中位數最多約六分鐘。

但作者在限制一節寫得很直白：這是「a retrospective study, not a controlled experiment」。他們量的是伺服器紀錄裡的觀看時間，影片開著去滑臉書也算在內。作者明說：「it is important not to draw any conclusions about student learning solely from our findings about video engagement」。在他們的框架裡，投入是學習的必要條件，但不是充分條件。觀看時間長，只代表學習有機會發生。

「六分鐘」後來被當成鐵律。Stanford 的 [Lagerstrom 等人 2015 年](https://peer.asee.org/the-myth-of-the-six-minute-rule-student-engagement-with-online-videos.pdf)看了兩門課的長影片，每支 50 到 75 分鐘。修課學生單次觀看的中位數是 12 到 13 分鐘，但多數人會分幾次把整支影片看完。他們把論文叫做「六分鐘規則的迷思」。Guo 的觀察本身沒錯，錯在把 MOOC 自學者的行為套到所有觀眾身上。

## Veritasium 與 Muller 的博士研究：先講錯，觀眾覺得難懂，卻學得比較多

Derek Muller 在雪梨大學物理系念博士，2008 年完成論文《[Designing Effective Multimedia for Physics Education](https://web.archive.org/web/20210828155640/https://www.sydney.edu.au/science/physics/pdfs/research/super/PhD%28Muller%29.pdf)》，之後開了 [Veritasium](https://www.youtube.com/@veritasium) 頻道。論文的問題很實際：同一段物理內容，拍成什麼樣的影片學生學得最多？

他做了三輪實驗，每輪都是隨機分組，再用測驗比較各組學到多少。

**第一輪：量子穿隧（2005）。** 二年級物理學生隨機分兩組。一組看「講解版」，像準備充分的老師把正確內容講一遍。另一組看「對話版」：一個學生演員說出常見的錯誤想法，助教用提問帶她自己發現矛盾。對話版比較長，因為多講了錯誤想法。

看完後的測驗滿分 14 分，對話版平均 9.1 分，講解版 6.8 分，大約多答對兩題。換成效果量 d 是 0.71，意思是兩組平均差了約 0.7 個標準差，在教育研究裡算中到大。兩個月後重測，對話版仍然領先。

**第二輪：牛頓第一、第二定律（2006）。** 一年級物理學生在網站上隨機看四種版本之一，用標準化的物理概念測驗前後各考一次，最後分析 364 人。四個版本裡要考的物理內容完全一樣：

| 版本 | 長度 | 有沒有講錯誤想法 | 平均進步（滿分 26） |
|---|---|---|---|
| 講解版 | 7:02 | 沒有 | 1.77 |
| 加長講解版（補有趣但不考的內容，拉到跟對話版一樣長） | 11:22 | 沒有 | 2.41 |
| 反駁版（同一位講者說出錯誤想法再反駁） | 9:33 | 有 | 4.41 |
| 對話版 | 11:22 | 有 | 4.77 |

加長講解版是關鍵對照：它跟對話版一樣長，進步卻和講解版差不多。所以對話版贏，不是因為看得比較久，而是因為講了錯誤想法。反駁版只有一個人講，效果跟對話版接近，代表不需要兩個演員，一個人先說「很多人以為……」再說明為什麼不對就夠了。

同一輪還問了學生對自己答案有多少信心。**四組的信心都上升，而且升幅沒有差別。** 只看正確講解的學生，進步不到兩分，卻跟學得最多的組一樣覺得自己更懂了。Muller 在討論章的解釋是：學生沒辦法判斷自己的答案跟影片講的是否一致，信心上升「resulted simply from the experience of seeing some instruction」。

**第三輪（2007）：觀眾怎麼形容這兩種影片。** 這輪加量了「你看片時花了多少心力」。看對話版的學生自評心力較高，後測也較高。訪談時，「simple」與「clear」各出現 7 次，全部來自沒講錯誤想法的組；「confused」出現 5 次，全部來自講了錯誤想法的組。一位看沒講錯誤想法版本的學生說：「It wasn't that hard to pay attention to… because I knew already what she was talking about. So I was listening, but I wasn't really paying utmost attention.」

白板動畫的研究也同時量了喜好和答對率，但兩者方向一致。Muller 的研究是這幾份裡唯一看到兩者方向相反的：覺得清楚的那組學得少，覺得混亂的那組學得多。

Muller 也寫了限制：實驗在真實課程的線上作業裡做，不是實驗室；測驗以選擇題為主；樣本來自一所大學。他認為線上作業環境反而可能低估效果，因為有人可能沒認真看就作答。

2011 年那支影片的數字比論文戲劇化。影片說講解版學生前測 6.0 分、看完只有 6.3 分，對話版則「幾乎加倍到 11 分」。論文的表格裡找不到這組數字，論文報告的講解版平均進步是 1.77 分。方向一樣，但要引用，請引論文。

## 新鮮感：新形式的優勢，通常會隨時間變小

白板動畫研究的作者自己提到新鮮感，這個疑慮有更早的出處。教育心理學者 Richard Clark [1983 年回顧當時的媒體比較研究](https://www.uky.edu/~gmswan3/609/Clark_1983.pdf)，提出一個很有名的比喻：媒體只是載具，對學習成果的影響，不會比「送雜貨的卡車影響我們的營養」更多。

他舉的證據之一，是中學電腦輔助教學的效果會隨研究時間縮水：四週以內的研究效果量約 0.56，超過八週剩 0.2 左右。他的解釋是，學生對新媒體一開始比較用心，熟悉之後這份用心就退了。大學的電腦教學回顧沒看到這個縮水，他推測是因為電腦對大學生沒那麼新奇。Clark 也指出另一個混淆：新媒體常伴隨新的教法或重寫過的內容，效果其實來自教法。

把這兩點放回前面的研究：

- 白板動畫的實驗，每個人只看一到三支，第三支時享受度已經開始往下掉。
- Muller 的對話版贏，是因為內容加了錯誤想法，屬於 Clark 說的「教法」；四個版本的拍攝方式幾乎一樣。

## 為什麼這些經典流傳下來

這四件作品在觀眾端都非常成功。Powers of Ten 在課堂上放了幾十年；RSA Animate 把一場演講濃縮成大家願意轉寄的十分鐘；Khan Academy 從表弟妹的家教變成全球非營利組織。它們被當成「教學有效」的證據流傳，是因為觀眾的反應最容易被看見：觀看數、轉寄、老師說好用、學生說清楚。

學習成果要前後測、要對照組，做的人少，做出來的數字也不好看。Powers of Ten 的研究結論是「學到片中講過的」；白板動畫只比讀逐字稿多答對 2 個百分點；Muller 的論文 2008 年就完成，流傳最廣的卻是那支 8 分鐘的影片版。

它們今天還值得看。Powers of Ten 示範了一個固定節奏（每 10 秒放大 10 倍）怎麼讓抽象的尺度變得可以跟上；RSA Animate 示範了畫的過程跟講解同步；Khan 示範了低成本也能做出讓人想看的影片。值得學的是這些具體手法，不是「做成這種形式就會教得好」。

## 好看和學到，要分開量

這個系列一直在分三件事：被點開、被記住、被看懂（見〈[被點開、被記住、被看懂是三件事：互動數、回憶、理解題與行為各量什麼](/posts/design/2026-12-10-infographic-click-remember-understand)〉）。解說影片的四件經典剛好把這三件事分得很清楚：

| 你看到的說法 | 實際量的是什麼 | 例子 |
|---|---|---|
| 觀眾很喜歡、評價很高 | 主觀感受 | RSA Animate 的享受度、Powers of Ten 的老師評價 |
| 觀眾看得比較久 | 觀看紀錄 | Guo 2014 的 Khan 式手寫 |
| 看完答對比較多 | 看完後記得多少（以選擇題為主） | Turkay & Moulton 2016、Brosnan & Hasso 2025 |
| 隨機分組、前後測、有長度相同的對照 | 學習成果，且排除了「看比較久」 | Muller 2008 第二輪 |

Muller 的研究還多給了一個警訊：觀眾說「很清楚」、信心上升，可能剛好代表影片沒有碰到他原本的錯誤想法。對做資訊圖表的人也一樣，讀者說「一看就懂」，不一定是好消息。

這和〈[裝飾圖表比較好記嗎：Bateman 2010〈Useful Junk?〉的 20 人實驗、Few 的批評與四次重做](/posts/design/2026-12-10-infographic-bateman-useful-junk)〉的結論方向一致：讓人喜歡的設計，幫到的常是好感與記憶，理解不一定跟著提升。

## 選影片形式前可以做的事

1. **先列觀眾最常見的兩三個錯誤想法。** 從留言、課堂提問、搜尋建議裡找。腳本開頭用一句「很多人以為……」說出來，再說為什麼不對。這是四件經典裡證據最強的一招，而且不需要任何動畫預算。
2. **寫三題會考出錯誤想法的選擇題。** 錯誤選項就用你列的錯誤想法。找五個人看片前後各做一次，同時問一句「這支影片清不清楚」。如果大家都說清楚、分數卻沒動，就回頭改腳本。
3. **要用白板或手寫，就讓畫的過程跟旁白同步。** 講到哪裡畫到哪裡，不要先畫好整張再講。有用的是同步，不是白板風格本身。
4. **看到「觀看時間」「完播率」時，把它當成有沒有人看的指標。** 要判斷有沒有學到，還是得出題考。

今晚可以先做第 1 步：打開你下一支影片的腳本，在開頭幾句、正式講解開始之前，加一句「很多人以為……，其實……」。

同類型的解說頻道怎麼查核內容、更正錯誤，見〈[Kurzgesagt 怎麼查核一支科學動畫：畫面上的三個查核點、公開更正，與一次讓 AI 做研究的測試](/posts/design/2026-12-10-infographic-kurzgesagt)〉；用程式畫可重跑的解說動畫，見〈[3Blue1Brown 怎麼用程式畫動畫：manim、可重跑的場景、CLAUDE.md 與 agent 的版面問題](/posts/design/2026-12-10-infographic-3blue1brown-manim)〉。

## 參考資料

- Eames Office. [Powers of Ten and the Relative Size of Things in the Universe](https://www.eamesoffice.com/the-work/powers-of-ten/)（作品頁）；[YouTube 官方影片](https://www.youtube.com/watch?v=0fKBhvDjuy0)。
- Jones, M. G., Taylor, A., Minogue, J., Broadwell, B., Wiebe, E., & Carter, G. (2007). [Understanding scale: Powers of Ten](https://doi.org/10.1007/s10956-006-9034-2). *Journal of Science Education and Technology*, 16(2), 191–202.
- RSA. [RSA ANIMATE: Changing Education Paradigms](https://www.youtube.com/watch?v=zDZFcDGpL4U)（2010）；Ken Robinson, [RSA Animate – Changing Education Paradigms](https://www.sirkenrobinson.com/rsa-animate-changing-education-paradigms/)。
- Turkay, S., & Moulton, S. T. (2016). [The educational impact of whiteboard animations: An experiment using popular social science lessons](https://redi.anii.org.uy/jspui/bitstream/20.500.12381/417/1/LINC-Proceedings-2016.pdf). *Proceedings of the MIT Learning International Networks Consortium (LINC) 2016*, 283–289.
- Schneider, S., Krieglstein, F., Beege, M., & Rey, G. D. (2023). [Successful learning with whiteboard animations – A question of their procedural character or narrative embedding?](https://pmc.ncbi.nlm.nih.gov/articles/PMC9898452/) *Heliyon*, 9(2), e13229.
- Brosnan, M., & Hasso, T. (2025). [The effect of using whiteboard animation in teaching introductory accounting concepts](https://doi.org/10.1186/s40561-025-00420-2). *Smart Learning Environments*.
- Khan, S. (2011). [Let's use video to reinvent education](https://www.ted.com/talks/sal_khan_let_s_use_video_to_reinvent_education/transcript). TED.
- Guo, P. J., Kim, J., & Rubin, R. (2014). [How video production affects student engagement: An empirical study of MOOC videos](https://up.csail.mit.edu/other-pubs/las2014-pguo-engagement.pdf). *Proceedings of L@S 2014*. [DOI](https://doi.org/10.1145/2556325.2566239)
- Lagerstrom, L., Johanes, P., & Ponsukcharoen, U. (2015). [The myth of the six minute rule: Student engagement with online videos](https://peer.asee.org/the-myth-of-the-six-minute-rule-student-engagement-with-online-videos.pdf). *ASEE Annual Conference*.
- Muller, D. A. (2008). [Designing Effective Multimedia for Physics Education](https://web.archive.org/web/20210828155640/https://www.sydney.edu.au/science/physics/pdfs/research/super/PhD%28Muller%29.pdf). 博士論文，University of Sydney。
- Veritasium (2011). [Khan Academy and the Effectiveness of Science Videos](https://www.youtube.com/watch?v=eVtCO84MDj8). YouTube.
- Clark, R. E. (1983). [Reconsidering research on learning from media](https://www.uky.edu/~gmswan3/609/Clark_1983.pdf). *Review of Educational Research*, 53(4), 445–459. [DOI](https://doi.org/10.3102/00346543053004445)

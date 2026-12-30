---
title: "解說影片的畫面怎麼做：畫面字只放關鍵字、動畫只給變化、每段講一件事"
date: 2026-12-10
category: design
type: guide
tags: [visualization, infographic, learning-science, animation]
lang: zh-TW
series:
  name: "資訊圖表設計"
  order: 81
tldr: "畫面上只放三到五個關鍵字，不要把旁白整句搬上去；旁白講到哪個元素，就讓那個元素亮起來；只有要看的東西本身會動、會變的時候才用動畫，進場特效不算；每段只講一件事，段落之間停一下再往下。提示、分段、動畫在獨立統合分析裡的效果量約 0.2 到 0.4，比 Mayer 實驗室自己報的小。"
description: "解說影片畫面的四個決定與證據：旁白配逐字畫面字（redundancy）、提示（signaling）、動畫對靜態圖、分段（segmenting）。比對 Mayer 2024 回顧與 Noetel、Rey、Berney & Bétrancourt、Trypke 等獨立研究，並拆解本站一支 CS329Z 導讀影片的兩個畫面。"
---

> :globe: [English version](/posts/design/2026-12-10-infographic-explainer-video-frames-en)

做解說影片時，每個畫面都要回答三個問題：旁白要不要也打在畫面上？這個畫面要不要動？講到哪裡該換下一段？

先看一個實例。下面是本站替 [Stanford CS329Z 第 1 堂導讀](/posts/ai/2026-09-09-stanford-cs329z-lecture-01-compound-ai-systems)做的試作影片，全片約 11 分鐘，切成 36 段。這一段後半的旁白是：

> 「第 62 頁把可靠性拆三向：同一任務再跑一次，結果穩不穩；換個問法，結論會不會失控；工具逾時，能不能明說未知，不要補出不存在的結果。」

![影片畫面：標題「可靠性拆三向」，下方三列表格寫著一致性／重跑結果穩定嗎？、穩健性／小變動會失控嗎？、可預期的失敗／失敗能辨識、恢復嗎？；畫面底部燒進字幕「工具逾時，能不能明說未知，不要補出不存在的結果」](/images/posts/2026-12-10-infographic-explainer-video-frames/reliability-table.jpg)

*本站 CS329Z 第 1 堂導讀試作影片的一格（約 5:25）。*

觀眾在同一時間收到三份文字：耳朵聽旁白，表格是旁白的改寫，底部字幕是旁白的逐字稿。畫面上沒有一樣東西是旁白沒講的。這篇講怎麼改這種畫面，以及每個做法的證據有多強。

## 先看證據從哪裡來

解說影片的設計規則，多半出自 Richard Mayer 的多媒體學習理論。[Mayer 2024 年的回顧](https://link.springer.com/article/10.1007/s10648-023-09842-1)列了一系列原則，每條附上他與合作者實驗的效果量中位數。效果量（d 或 g）是兩組平均分數差了幾個標準差，習慣上 0.2 算小、0.5 算中、0.8 算大。

問題是這些數字只算 Mayer 實驗室自己的實驗。把別人的研究也收進來的統合分析，數字通常小一截。[Noetel 等人彙整的系統性回顧總覽](https://doi.org/10.3102/00346543211052329)（我讀的是[預印本](https://osf.io/pynzr/download)），提示與分段這兩條的效果量都在 0.3 到 0.45 之間，Mayer 自家報的是 0.7 左右。方向一致，幅度要打折。各研究的數字放在文末附錄。

這篇的建議都以獨立研究為準，Mayer 的數字當成偏樂觀的估計。

## 畫面字：只放關鍵字，不照念旁白

**決定：** 畫面上留三到五個關鍵字（名詞、數字、對比的兩端），完整句子交給旁白。

畫面有圖、有旁白，又把旁白整句打上去，Mayer 叫它「重複」（redundancy）。他實驗室的結果是拿掉這些字的好處很小，[效果量 0.10](https://link.springer.com/article/10.1007/s10648-023-09842-1/tables/6)，而且只在節奏快的教材上成立。換句話說，逐字畫面字的害處很小，但也看不出好處。

只放關鍵字則不同。Mayer 與 Johnson 2008 年發現，把旁白裡的關鍵字嵌進圖裡，記憶測驗的成績比較好。之後 Mayer 改寫了重複原則的定義，[Trypke 等人 2023 年的文獻回顧](https://www.frontiersin.org/journals/psychology/articles/10.3389/fpsyg.2023.1148035/full)整理了這段轉折。常見的解釋是關鍵字也是一種提示，告訴觀眾該看圖上的哪裡。

畫面上沒有圖的時候情況相反。[Adesope 與 Nesbit 2012 年的統合分析](https://doi.org/10.1037/a0026147)（我只讀到摘要與 Noetel 的轉述）發現，在旁白之外加上文字平均有幫助。Noetel 的讀法是：有圖就用聲音講，沒有圖才把字打上螢幕。

[Trypke 等人 2024 年的實驗](https://www.mdpi.com/2227-7102/14/8/872)把兩種重複拆開測：圖和文字講同一件事有幫助，聽到的話和看到的字一模一樣則讓學習變差、負荷變重。這個實驗用的是抽象的邏輯題，不是解說影片，但方向和上面一致。

**字幕怎麼辦。** 燒進畫面的逐字字幕，就是「圖＋旁白＋同一段文字」。聽不到聲音的觀眾、在安靜場所關掉聲音的觀眾都需要字幕，所以不必拿掉，改成可以開關的字幕檔就好；中文字幕每行、每秒放幾個字，見〈[手機與中文版面的圖怎麼改](/posts/design/2026-12-10-infographic-mobile-cjk-type)〉。設計畫面時，預設觀眾沒開字幕，圖本身要撐得起來。

今晚可以做的事：把講稿每一段的旁白貼在左欄，右欄只准寫五個詞以內，寫不下就代表這段要畫圖，或要切成兩段。

## 提示：旁白講到哪裡，畫面就亮到哪裡

**決定：** 每段只有一個強調色。旁白講到哪個元素，就讓那個元素變色、加框或出現箭頭；講完就退回灰色。

提示（signaling）是證據最多的一條。Noetel 轉引 [Schneider 等人 2018 年的統合分析](https://doi.org/10.1016/j.edurev.2017.11.001)（原文我只讀到摘要），效果量 0.43，介於小和中之間。收進來的實驗比較組數，在各條原則裡最多。眼動研究也看到提示讓觀眾多看了跟學習有關的地方。

先備知識的影響，兩篇統合分析結論相反。[Richter 等人 2016 年](https://doi.org/10.1016/j.edurev.2015.12.003)說新手受益較多，Schneider 2018 說先備知識不是重要的調節因素（兩篇都只讀到摘要）。實務上不必為不同觀眾做兩套提示。

提示的時間點要對上旁白：旁白說到「第三關」時亮第三關。Mayer 把這叫時間鄰近（temporal contiguity），對應的話和畫面要同時出現，不要一前一後。這也是靜態圖表的老規則：[一個重點、一個強調色、其餘灰](/posts/design/2026-12-10-infographic-focus-over-declutter)，影片只是把「重點」換成「現在講到的那一個」。

今晚可以做的事：在講稿每個關鍵字後面，標上它在旁白裡出現的那一秒。動畫的變色時間就對齊這個標記。

## 動畫：只給「會變的東西」

**決定：** 要看的東西本身在動、在變（數值隨時間改變、零件怎麼轉、答案一輪輪修正），才用動畫。只是讓方塊滑進來、淡入淡出，不算。上一節講到哪就讓哪裡變色，是提示，不是這裡說的動畫，兩件事分開決定。

動畫對靜態圖，平均只略勝。[Berney 與 Bétrancourt 2016 年的統合分析](https://tecfa.unige.ch/perso/sandra/pdf/Earli2016_berney_betrancourt_FINAL.pdf)整體效果量 0.23，各研究之間差異很大。差異的來源之一：Noetel 轉引 [Höffler 與 Leutner 2007 年](https://doi.org/10.1016/j.learninstruc.2007.09.013)的分析，畫出內容本身怎麼變的動畫有幫助，裝飾性動畫的效果幾乎是零。

什麼叫「畫出內容本身怎麼變」，[Ploetzner 等人 2021 年的實驗](https://link.springer.com/article/10.1007/s11251-021-09541-w)講得很具體。88 名大學生學一組齒輪機構，分成看一張圖、看四張圖、看動畫三組。要認出零件怎麼動，看動畫的組最好；要認出零件的空間位置，看靜態圖的組最好。動畫贏在「變化本身」，靜態圖贏在「結構」。

[Tversky 等人 2002 年的回顧](https://hci.stanford.edu/courses/cs448b/papers/Tversky_AnimationFacilitate_IJHCS02.pdf)提醒另一件事：很多「動畫比較好」的研究，動畫組其實拿到比較多資訊或可以互動，兩組不對等。她也指出兩件事：動畫常常太快、太複雜，看不清楚；人又常把連續的過程理解成一步一步。所以對多數流程來說，分步驟的靜態圖搭配逐步提示就夠了。

本站那支試作影片裡，有一段畫的是一位參與者三輪的答案，一路修正到正確值。這段適合做成動畫，因為觀眾要看的就是答案一輪輪怎麼變。可靠性那段的表格只是三列文字，動起來不會多傳達什麼。

今晚可以做的事：把每個畫面的動畫列出來，逐一問「這個動作代表資料或過程裡的什麼變化？」答不出來的，改成直接出現。

## 切段：每段一件事，段落之間停一下

**決定：** 一段只講一個重點；每換一個主題，留一小段空白，或在影片平台上標章節。

[Rey 等人 2019 年的統合分析](https://maria-wirzberger.de/wp-content/uploads/2019/01/Rey2019_Article_AMeta-analysisOfTheSegmentingE.pdf)發現，分段對記憶與應用都有小到中的效果，也降低了觀眾覺得的負荷。對影片最有用的是由製作者切段、自動往下播的那一組：記憶題效果量 0.42，記憶、應用、負荷、學習時間四項結果都顯著。收進來的例子之一，是每段結束停 3 秒再自動繼續。由觀眾自己按暫停的那組，只在應用題上顯著。

這和 Mayer 的定義有落差。Mayer 的分段原則講的是「由觀眾控制步調」的分段。對一般觀眾來說，製作者先把段落切好、段落之間留白，比期待觀眾自己暫停更可靠。

分段也有代價：分段的教材要花比較多時間學。影片總長會因為停頓變長一點，這是預期內的。

本站試作影片每段之間只隔 0.7 秒，換大段落時（例如從投影片導讀換到第一篇指定閱讀）也一樣。可靠性那段的前半段還在講「長迴圈裡一步錯會傳下去」，後半才講三個面向，一段塞了兩件事。

今晚可以做的事：在講稿每一段開頭寫一句「這段只講：＿＿」，寫出兩件事的就拆開。換主題的地方加一段停頓，並在影片說明欄寫上章節時間。

## 拿本站影片的兩個畫面對照

同一支影片的另一段，講工具呼叫的四道關卡：

![影片畫面：標題「工具呼叫的四道關卡」，四個箭頭形方塊由左到右寫著 Select 選工具、Arguments 填參數、Validate 檢查結構、Execute 真的執行；畫面底部字幕「選對名稱，參數不一定對」](/images/posts/2026-12-10-infographic-explainer-video-frames/tool-call-gates.jpg)

*同一支影片的一格（約 4:47）。*

這個畫面比較接近上面的建議：畫面上只有四組關鍵字，順序由箭頭方向表達，旁白負責講讀檔的例子。可以再改的地方有一個：旁白講的例子（讀檔、路徑）完全不在畫面上，觀眾只能靠耳朵記。在第二關下面加一個小標註「路徑參數」，就把抽象的關卡和具體的例子接起來了。

可靠性那段可以這樣改：

| | 原本 | 改後 |
|---|---|---|
| 切段 | 一段講「錯誤會傳下去」和「可靠性三向」 | 拆兩段，中間留白 |
| 畫面字 | 三列表格，每列是旁白的改寫 | 只留三個詞：一致性、穩健性、可預期的失敗 |
| 圖 | 沒有，只有文字 | 三個詞各配一個小例子：同一題跑三次的三個答案；同義改寫的兩個問法；工具逾時後，左邊寫「未知」、右邊編出一個結果，兩邊對照 |
| 提示 | 沒有 | 旁白講到哪一向，那一組例子變綠，其餘灰 |
| 動畫 | 表格列依序滑入 | 不需要進場動畫；只有提示變色 |
| 字幕 | 燒進畫面 | 改成可開關的字幕檔 |

## 自我檢查

**題一：** 改一個照念旁白的畫面。從你的影片或簡報挑一段，畫面上的字和旁白幾乎一樣。照下面四步改，改完再看一次。

<details>
<summary>參考做法</summary>

1. 把旁白抄下來，圈出三到五個名詞或數字，畫面上只留這些。
2. 問這段在講結構還是變化：結構就畫靜態圖，變化才做動畫。
3. 標出每個關鍵字在旁白裡出現的時間，那時候讓它變色，其餘灰。
4. 寫一句「這段只講：＿＿」；寫出兩件事就拆成兩段，中間留白。

改完的檢查方式：關掉聲音看一次，畫面應該讓人看得出這段在講什麼；只聽聲音不看畫面一次，旁白應該自己說得通。兩種都過，畫面和旁白才是在分工，不是在重複。

</details>

**題二：** 同事說：「字幕本來就是旁白全文，研究說重複有害，所以影片不要加字幕。」你怎麼回？

<details>
<summary>參考答案</summary>

研究看到的害處很小，Mayer 自家實驗也只在節奏快時才成立；而聽不到聲音的觀眾沒有字幕就完全看不懂。做法是字幕做成可以開關的字幕檔，畫面本身不依賴字幕，圖和關鍵字自己要能撐起來。

</details>

**題三：** 一段講「資料庫查詢從 2 秒降到 0.3 秒」的畫面，要不要做動畫？

<details>
<summary>參考答案</summary>

可以做，但只動那根長條：從 2 秒縮到 0.3 秒，讓觀眾看到變化的幅度。標題、軸、標籤直接出現，不需要進場特效。如果這段的重點是「查詢經過哪幾個元件」，那是結構，用靜態圖加逐步提示就夠了。

</details>

## 這些證據的限制

- **教材和受試者。** 統合分析收的多半是大學生在實驗室裡學自然科學的過程圖（例如齒輪怎麼轉）。十分鐘以上、在手機上看的解說影片，沒有直接的研究。
- **中文觀眾。** 沒有研究測過中文畫面字或中文字幕的重複效果。
- **Mayer 的數字偏高。** 只算自家實驗，獨立研究普遍小一截；Noetel 也指出收進來的回顧很少評估原始研究的品質，整個領域的數字可能都偏高。
- **轉引。** 提示、裝飾性動畫、旁白加文字這三項的數字，來自 Noetel 等人整理別人研究時的轉述。原本的統合分析只讀到摘要，沒有逐一核對原文的數字。

## 附錄：各研究的數字

| 原則 | Mayer 實驗室中位數（2024） | 獨立研究 |
|---|---|---|
| 提示 | d = 0.69（16 個實驗） | g = 0.43（Schneider 2018，經 Noetel 轉引） |
| 分段 | d = 0.67（7 個實驗，由觀眾控制步調） | 記憶 d = 0.32、應用 d = 0.36；製作者切段時記憶 d = 0.42、應用 d = 0.35（Rey 2019） |
| 重複（圖＋旁白＋同一段文字） | d = 0.10（12 個實驗，限節奏快的教材） | 旁白上加文字 g = 0.29（Adesope & Nesbit 2012，經 Noetel 轉引；Noetel 據此建議沒有圖時才加字） |
| 動畫對靜態圖 | 未列為原則 | 整體 g = 0.23（Berney & Bétrancourt 2016，61 個研究）；畫出內容變化的動畫 0.40、裝飾性 −0.05（Höffler & Leutner 2007，經 Noetel 轉引） |

Rey 2019 也發現，先備知識高的學習者在記憶題上從分段受益較多，和「新手比較需要支援」的直覺相反；不過高先備知識只有 7 組比較。

## 參考資料

- Mayer, R. E. (2024). [The Past, Present, and Future of the Cognitive Theory of Multimedia Learning](https://link.springer.com/article/10.1007/s10648-023-09842-1). *Educational Psychology Review*, 36.
- Noetel, M., Griffith, S., Delaney, O., Harris, N. R., Sanders, T., Parker, P., del Pozo Cruz, B., & Lonsdale, C. (2022). [Multimedia Design for Learning: An Overview of Reviews With Meta-Meta-Analysis](https://doi.org/10.3102/00346543211052329). *Review of Educational Research*, 92(3).（讀的是 [OSF 預印本](https://osf.io/pynzr/download)）
- Rey, G. D., Beege, M., Nebel, S., Wirzberger, M., Schmitt, T. H., & Schneider, S. (2019). [A Meta-analysis of the Segmenting Effect](https://maria-wirzberger.de/wp-content/uploads/2019/01/Rey2019_Article_AMeta-analysisOfTheSegmentingE.pdf). *Educational Psychology Review*, 31.
- Trypke, M., Stebner, F., & Wirth, J. (2023). [Two types of redundancy in multimedia learning: a literature review](https://www.frontiersin.org/journals/psychology/articles/10.3389/fpsyg.2023.1148035/full). *Frontiers in Psychology*, 14.
- Trypke, M., Stebner, F., & Wirth, J. (2024). [The More, the Better? Exploring the Effects of Modal and Codal Redundancy on Learning and Cognitive Load](https://www.mdpi.com/2227-7102/14/8/872). *Education Sciences*, 14(8).
- Berney, S., & Bétrancourt, M. (2016). [Does animation enhance learning? A meta-analysis](https://tecfa.unige.ch/perso/sandra/pdf/Earli2016_berney_betrancourt_FINAL.pdf). 作者會議稿；期刊版刊於 *Computers & Education*, 101.
- Ploetzner, R., Berney, S., & Bétrancourt, M. (2021). [When learning from animations is more successful than learning from static pictures](https://link.springer.com/article/10.1007/s11251-021-09541-w). *Instructional Science*, 49.
- Tversky, B., Morrison, J. B., & Bétrancourt, M. (2002). [Animation: can it facilitate?](https://hci.stanford.edu/courses/cs448b/papers/Tversky_AnimationFacilitate_IJHCS02.pdf) *International Journal of Human-Computer Studies*, 57.
- Schneider, S., Beege, M., Nebel, S., & Rey, G. D. (2018). [A meta-analysis of how signaling affects learning with media](https://doi.org/10.1016/j.edurev.2017.11.001). *Educational Research Review*, 23.（只讀到摘要）
- Richter, J., Scheiter, K., & Eitel, A. (2016). [Signaling text-picture relations in multimedia learning: A comprehensive meta-analysis](https://doi.org/10.1016/j.edurev.2015.12.003). *Educational Research Review*, 17.（只讀到摘要）
- Adesope, O. O., & Nesbit, J. C. (2012). [Verbal redundancy in multimedia learning environments: A meta-analysis](https://doi.org/10.1037/a0026147). *Journal of Educational Psychology*, 104(1).（只讀到摘要與轉述）
- Höffler, T. N., & Leutner, D. (2007). [Instructional animation versus static pictures: A meta-analysis](https://doi.org/10.1016/j.learninstruc.2007.09.013). *Learning and Instruction*, 17(6).（只讀到摘要與轉述）
- 站內延伸：[讓重點跳出來：聚焦勝過去雜訊，一個重點、一個強調色、其餘灰](/posts/design/2026-12-10-infographic-focus-over-declutter)；[教學文章搭配影片怎麼做：位置、時間連結、片長與自我檢查](/posts/learning/2026-10-13-instructional-video-in-articles)

---
title: "解說畫面的原則哪幾條站得住：Mayer《Multimedia Learning》的 15 條清單、modality 重做與獨立統合分析"
date: 2026-12-10
category: design
type: deep-dive
tags: [infographic, reading-guide, book, learning-science]
lang: zh-TW
series:
  name: "資訊圖表設計"
  order: 82
tldr: "Mayer 用雙通道、有限容量、主動處理三個假設，把他實驗室三十多年的研究整理成 15 條多媒體學習原則；他的效果量偏大，modality 原則在 2011 年兩次重做都沒看到效果，獨立統合分析的效果也小一截。做解說影片先做三件獨立證據較穩的事：把文字放在對應的圖旁邊、旁白與畫面同時出現、用提示標出現在講到哪裡；旁白要不要取代畫面字，當成有條件才成立的選項。"
description: "依 Cambridge University Press 官方公開的《Multimedia Learning》第三版前言與第一章試讀、Mayer 2024 年開放取用回顧、Noetel 等人 2021 年與 Cromley 與 Chen 2025 年兩份獨立統合分析，以及兩篇 2011 年 modality 重做失敗論文的摘要，導讀這本書的核心主張、15 條原則、modality 重做的爭議，並對照 Paivio、Sweller 與 Clark & Mayer。"
---

> :globe: [English version](/posts/design/2026-12-10-infographic-mayer-multimedia-learning-en)

這本書是加州大學聖塔芭芭拉分校心理學教授 Richard E. Mayer 的《Multimedia Learning》。Mayer 長期研究人怎麼從文字和圖片學東西。他把多年實驗整理成「認知多媒體學習理論」（cognitive theory of multimedia learning，CTML）和一系列設計原則。書在 2001 年初版、2009 年第二版，[第三版](https://assets.cambridge.org/97813166/38088/frontmatter/9781316638088_frontmatter.pdf)由 Cambridge University Press 在 2021 年出版。第三版收錄他與合作者多年累積的實驗比較，量的是學習者能不能把學到的東西用到新情境。

這篇沒有讀完整本書。依據的是四類公開材料：出版社授權公開的第三版前言、目錄與[第一章試讀](https://assets.cambridge.org/97813166/38088/excerpt/9781316638088_excerpt.pdf)（約全書 2–3%）。第二類是 Mayer 的[開放取用回顧](https://link.springer.com/article/10.1007/s10648-023-09842-1)。第三類是兩份讀了全文的獨立統合分析：[Noetel 等人的系統性回顧總覽](https://osf.io/pynzr)與 [Cromley 與 Chen 對 Mayer 研究團隊論文的重新統合](https://par.nsf.gov/servlets/purl/10637927)。第四類是兩篇 2011 年 modality 原則重做失敗論文的[摘要](https://repub.eur.nl/pub/74771)和[重複紀錄](https://forrt.org/flora-replication-atlas/doi/10.1024/1010-0652/a000049/)（只讀到摘要與紀錄）。所以下面只談這本書的核心主張、它引出的討論和後來哪些說法被修正，不談章節細節；書裡的句子都引自出版社公開的前言與試讀。

對做解說影片、簡報或教學動畫的人，這本書值得拿來對照的地方很具體。文字和圖片怎麼搭才有用，哪些規則是同一家實驗室反覆看到、換別人重做還成立。讀完你會先做三件在獨立研究裡比較穩的事：把文字放在對應的圖旁邊、讓旁白和畫面同時出現、用提示標出現在講到哪裡。你也會知道為什麼「旁白取代畫面字」這條常見規則不是通則，只是有條件的選項。本站[解說影片的畫面怎麼做](/posts/design/2026-12-10-infographic-explainer-video-frames)已整理四個實務決定，這篇回到那些規則的來源。

## 這本書想證明什麼：文字加圖片比只有文字更能幫人理解

前言開頭就把整本書的命題講完：

> People learn better from words and pictures than from words alone.

出版社公開的試讀本第一章更直接。它把這句話叫「多媒體原則」（multimedia principle），是「這本書要檢驗的指導命題」（the guiding thesis being tested in this book）。Mayer 反對把圖當成「一張圖勝過千言萬語」，也反對「同一份材料講兩遍」的量化理由。他主張的是質性理由：文字和圖片呈現的東西不同，理解發生在學習者把對應的語文表徵和圖像表徵連起來的時候。試讀本舉的例子是汽車煞車系統：文字說「活塞在主缸裡向前推」，動畫同時看到活塞向前推。學習者把兩者對上，才形成比只看文字或只看圖更深的表徵。

這個主張建立在三個假設上。第一，人有一條處理聽覺／語文的通道和一條處理視覺／圖像的通道，兩條分開但會互動（dual channels）。第二，每條通道一次只能處理少量資訊（limited capacity）。第三，有意義的學習要靠學習者主動選取相關資訊、組織成連貫的心理表徵、再和既有知識整合（active processing）。他把學習時的負荷分成三種：與學習無關的額外處理、把材料放進工作記憶的必要處理、把材料想通的生成處理。15 條原則就按這三種處理分組：前五條減少額外處理，接著四條管理必要處理，最後六條促進生成處理。下表是 Mayer 2024 年回顧列出的原則與他實驗室的中位數效果量。

| 原則 | 白話 | 中位數效果量 d（實驗數） |
|---|---|---|
| 1. 一致性（coherence） | 拿掉與學習目標無關的素材 | 0.86（19） |
| 2. 提示（signaling） | 加線索標出重點與組織 | 0.69（16） |
| 3. 重複（redundancy） | 圖加旁白之外再加逐字畫面字，快節奏時沒有好處 | 0.10（12） |
| 4. 空間鄰近（spatial contiguity） | 對應的文字和圖放近一點 | 0.82（9） |
| 5. 時間鄰近（temporal contiguity） | 對應的旁白和畫面同時出現 | 1.31（8） |
| 6. 分段（segmenting） | 切成學習者能自己掌控步調的段落 | 0.67（7） |
| 7. 預先訓練（pretraining） | 先教主要概念的名稱和特徵 | 0.78（10） |
| 8. 模態（modality） | 圖加旁白優於圖加畫面字 | 1.00（19） |
| 9. 多媒體（multimedia） | 文字加圖片優於只有文字 | 1.35（13） |
| 10. 個人化（personalization） | 用對話式語氣取代正式語氣 | 1.00（15） |
| 11. 聲音（voice） | 友善的人聲優於機器聲 | 0.74（7） |
| 12. 影像（image） | 畫面上加講者影像不一定有幫助 | 0.20（7） |
| 13. 具身呈現（embodiment） | 畫面上的講者有較多手勢、表情等 | 0.58（17） |
| 14. 沉浸（immersion） | 用 3D 沉浸式 VR 不一定勝過 2D 桌面 | -0.10（9） |
| 15. 生成活動（generative activity） | 引導學習者做總結、畫圖等活動 | 0.71（44） |

效果量（d 或 g）是兩組平均分數差了幾個標準差，習慣上 0.2 算小、0.5 算中、0.8 算大。這張表要注意兩件事：數字是 Mayer 與合作者實驗的中位數，不是把所有研究放進去的估計。最後幾條原則他自己列出的效果也不大或接近零。

## 作者怎麼說：三十年、一個實驗室的累積

前言交代第三版累積的實驗比較數。第一版 45 項、第二版 93 項、第三版 201 項，全部是「由我和合作者進行的」（carried out by my colleagues and me）。每一項研究都以轉移測驗為主要學習結果。轉移測驗就是給新情境的問題，看學生能不能套用學到的原理，不只問記不記得名詞。第三版新增了具身、沉浸、生成活動三條原則，也把「個別差異」從原則改列為邊界條件。對初學者有效的原則，對已經懂的學習者可能沒效。

前言也自己寫出限制：多數研究仍然是「實驗室裡、以大學生為對象、短期學習後立刻測驗」。作者說下一步要擴大到更長的追蹤、延後測驗和真實教學情境，並替每條原則找出邊界條件。把這段和前面的累積放在一起看，這本書的證據結構就很清楚。它是同一個研究團隊長期累積、內部一致性很高的實驗彙整，不是各地獨立團隊的總集。這讓它適合作為理論與原則的來源，不適合直接當成全部證據的定論。

## 獨立統合分析重算：方向一致，幅度小一截

由其他團隊把多篇研究一起算，數字就比較保守。[Noetel 等人的總覽](https://osf.io/pynzr)收集了多篇系統性回顧，找到 11 條對學習有顯著正效果的原則，整體平均效果量 g=0.38。效果比較大的包括第二語言影片的字幕、時間與空間鄰近、提示。

modality 的獨立統合分析（Noetel 轉引 Reinwein）g=0.38，若統計上校正發表偏誤，降到 g=0.20。Noetel 也提醒，各篇回顧採用的分析方法不一致，總覽的推論要看原始回顧怎麼做。

Cromley 與 Chen 換一個方式重算：他們不只看別人的回顧，而是把 Mayer 三十多年來以他為作者的論文找齊，重新做統合分析。整體 g=0.37；效果量隨著年份略微下降，作者指出 Mayer 早期研究的效果較大。依原則分組，移除誘惑細節、modality、個人化、多媒體原則等效果較大；動畫、遊戲、模擬不太一致；虛擬實境的平均效果小且不顯著。他們也檢查了發表偏誤：漏斗圖不對稱，但認為 Mayer 這麼高產的作者不太像會把陰性結果藏起來。極端大的正向效果多來自早期的小樣本研究。

把兩份獨立分析放在 Mayer 自家數字旁邊，結論可以這樣讀：方向大致一致，幅度要打折。他回顧裡好幾條原則的中位數明顯高於獨立統合分析的整體平均。這不代表他的實驗做錯。同一實驗室、小樣本、實驗室情境的效果，通常比跨研究平均大。文末附錄把主要數字並排。

## modality：兩次重做都沒看到效果

模態原則（modality principle）是這本書裡最常被拿去做簡報、影片的口訣：與其把字打在畫面上，不如用旁白講。Mayer 實驗室的中位數效果量是 1.00（19 項實驗），條件是教材節奏快、由系統控制步調。問題是這個效果換人重做時不穩定。2011 年《Zeitschrift für Pädagogische Psychologie》同一期有兩篇重做論文。

第一篇是 [Tabbers 與 van der Spoel](https://repub.eur.nl/pub/74771)，標題直接寫「雙重重做失敗」。第一個實驗讓 60 名參與者看閃電形成動畫，一組聽旁白、一組讀畫面字。另外半數參與者同時做一個佔用工作記憶中語音迴路的數數任務。如果兩條通道分開，數數任務應該只干擾旁白組。結果兩組受到影響的程度一樣，而且根本沒看到 modality 的主效果。第二個實驗把動畫速度也分成快慢，想測試「畫面字組來不及把字和動畫對起來」的解釋，結果各項依變項都沒有差異。作者的結論是：兩次重做失敗，加上沒有證據支持「不同通道」的解釋，讓這個原則的理論根據和實務用途都受到質疑。

第二篇是 [Lindow 等人](https://doi.org/10.1024/1010-0652/a000049)。他們把 Moreno 與 Mayer 1999 年用過的材料譯成德文重做。第一個實驗把文字和圖片先後呈現，沒有發現 modality 效果。第二個實驗改成同時呈現，還是沒有。作者的建議很直接：文獻裡看似穩定的效果，至少有部分可能來自發表偏誤。重複失敗資料庫也收錄了 Lindow 等人的重做紀錄。

那 modality 到底還能不能用？目前證據互相打架，不該只選一邊。Cromley 與 Chen 在 Mayer 自己的研究團隊裡仍把 modality 列為效果較大的原則之一。Noetel 的獨立總覽也把它列為有穩健證據的正向效果，只是校正發表偏誤後從 0.38 降到 0.20。兩篇直接重做卻沒看到效果。實務上的讀法是把它當有條件的選項：教材由系統控制、節奏快、觀眾是初學者時，旁白可能幫上忙。如果觀眾需要字幕、在安靜環境看、或內容本身要靠畫面字記住，就不必硬套。更穩的做法是替自己的教材做兩版，各問一題需要推理的轉移題，不要只問喜歡哪一版。

## 對照三個名字：Paivio、Sweller、Clark & Mayer

這本書常和三個名字一起出現，各自的角色不同。

**Paivio 提供「雙碼」的源頭。** Mayer 2024 年回顧明說 CTML 建立在 [Paivio 1986 年的雙碼理論](https://dictionary.apa.org/dual-coding-theory)上。雙碼理論講的是記憶表徵。語文材料和心像各自形成編碼，具體詞（像「桌子」「馬」）比抽象詞（像「誠實」）容易記，因為具體詞可以用語文和視覺兩種碼儲存。Mayer 借用的是「兩種表徵可以互相支撐」的想法。CTML 的兩條通道指的則是聽覺／語文與視覺／圖像的處理通道，實驗材料是文字加圖片或旁白加動畫。這和 Paivio 從具體詞記憶優勢出發的證據不同。所以別把 modality 的研究結果說成「Paivio 的雙碼理論證明旁白一定比畫面字好」。他的雙碼理論是這個理論家族的祖先，不是那條實務規則的實驗證據。

**Sweller 提供認知負荷理論，兩套理論互相競爭也互相借用。** [Sweller、van Merriënboer 與 Paas 的 2019 年回顧](https://link.springer.com/article/10.1007/s10648-019-09465-5)說，認知負荷理論從 1980 年代開始，核心是工作記憶一次只能處理少量新資訊。教學設計要降低與學習無關的額外負荷（extraneous load）、管理材料本身帶來的內在負荷（intrinsic load）。他們也修正了「生成負荷」（germane load）的說法。以前把它當成另外加上的負荷，現在改成它只是把工作記憶資源從無關處理轉到與學習直接相關的處理。Mayer 把認知負荷理論稱為影響 CTML 的「競爭理論」之一。CTML 的三種負荷（額外、必要、生成）正好對應，但更專注在文字加圖片的學習。認知負荷理論則是一套更廣的教學設計理論，不是一張多媒體原則清單。兩套理論都接受工作記憶有限，也都用 modality。Sweller 等人還說 Ginns 2005 年的 modality 統合分析「仍值得一讀」，可見同一套理論基礎上的學者，對重做失敗也有不同信心。Noetel 等人的結論是兩套理論的許多主張都得到支持。

**Clark & Mayer 是把原則搬到線上課程的實務版。** Ruth Colvin Clark 與 Mayer 合寫的《[e-Learning and the Science of Instruction](https://www.wiley.com/en-us/e-learning-and-the-science-of-instruction-proven-guidelines-for-consumers-and-designers-of-multimedia-learning-5th-edition-p-9781394177370)》2023 年出到第 5 版。出版社介紹說它給教學設計師、多媒體開發者和課程購買者實證指引，新版加入影片教學、數位遊戲和沉浸式 VR。這篇同樣沒有讀 Clark & Mayer 的正文，只核對出版社簡介與書目。兩本書的分工可這樣理解：《Multimedia Learning》整理理論、實驗和 15 條原則；Clark & Mayer 把同一批原則寫成線上課程的操作指南。要查原則的實驗根據，回 Mayer；要查課程畫面怎麼套，翻 Clark & Mayer。

## 這本書今天還值不值得讀：先做三件事，再談其他原則

值得讀，讀法要調整。它的價值有三個。第一，Mayer 給了這一行一套共同詞彙（空間鄰近、時間鄰近、提示、模態、重複、分段……），之後討論影片畫面幾乎都繞不開這些詞。第二，他把幾乎每條規則都附上實驗，讀者可以追到原始研究。第三，他在前言自己說明效果量的來源和限制，讀者不必把書當成行銷材料。要調整的是把 15 條原則當成「有待打折的假設」，不是每條都同樣穩。做畫面時先做獨立證據較穩的三件事，其餘當加分項。

這也回答了這個系列一直在問的問題：一條設計規則是有實驗、只是共識，還是作者主張。Mayer 這本書給了最清楚的示範，答案是「有實驗，但實驗強度分層」。空間鄰近、時間鄰近、提示這三條，Mayer 自家的中位數高，Noetel 的獨立總覽也把它們列為效果較大的原則。modality 有實驗支持卻換人重做失敗，屬於爭議中的規則。聲音、具身、沉浸、影像等則多是 Mayer 實驗室內的中等或不顯著效果，需要更多獨立重複。下次看到「研究顯示解說影片應該用旁白、畫面只放關鍵字」，可以先反問是哪一條原則。接著問是誰的實驗。再問有沒有獨立統合分析。最後問有沒有重做失敗。

今晚就能做的三個動作：

1. **圖文相鄰。** 挑一張教學畫面，把每個標籤移到它指的那個零件或步驟旁邊，刪掉角落的圖例。如果圖上有一個數字標在分開的列表裡，改成直接標在它對應的圖形旁。
2. **旁白同步。** 把講稿逐句寫下來，每句後面標上它在錄音裡出現的秒數；影片裡對應的元素就在那一刻出現。旁白講「活塞往前推」，畫面才讓活塞往前，不要提前一秒示範完整段。
3. **加提示。** 在講稿每個關鍵詞旁寫上畫面上的對應元素，旁白講到它時讓它變色、加框或出現箭頭，講完退回灰色；一段只留一個強調色。做完再找一個沒看過的人，問一題需要推理的「為什麼」或「如果……會怎樣」，不要只問好不好看。

## 附錄：主要數字對照

| 項目 | Mayer 自家（2024 回顧中位數） | 獨立研究 |
|---|---|---|
| 整體多媒體設計原則 | 各原則中位數約 0.7–1.35 | 統合 11 篇回顧的 808 個效果量：g=0.38（Noetel 等 2021）；重算 Mayer 92 篇論文共 591 個效果量：g=0.37（Cromley & Chen 2025） |
| 模態（modality） | d=1.00（19 項實驗） | Reinwein 2012 統合分析：g=0.38；校正發表偏誤後 g=0.20（k=86；Noetel 轉引）；Tabbers & van der Spoel 2011：兩個實驗沒看到效果（實驗 1 為 60 人、實驗 2 為 70 人）；Lindow 等 2011：兩個實驗沒看到效果 |
| 時間／空間鄰近 | 時間 1.31（8 實驗）；空間 0.82（9 實驗） | 鄰近性整體 g=0.74（k=46；Noetel 轉引 Ginns 2006） |
| 提示（signaling） | 0.69（16 實驗） | g=0.43（k=209；Noetel 轉引 Schneider 等 2018） |
| 分段（segmenting） | 0.67（7 實驗） | 整體 g=0.34（k=123；Noetel 轉引 Rey 等 2019）；由教學者分段 g=0.41、學習者自己分段 g=0.20 |

## 參考資料

- [Cambridge University Press：《Multimedia Learning》第三版前言與目錄（PDF）](https://assets.cambridge.org/97813166/38088/frontmatter/9781316638088_frontmatter.pdf)
- [Cambridge University Press：《Multimedia Learning》第三版第一章試讀（PDF）](https://assets.cambridge.org/97813166/38088/excerpt/9781316638088_excerpt.pdf)
- [Mayer, R. E. (2024). The Past, Present, and Future of the Cognitive Theory of Multimedia Learning. Educational Psychology Review.](https://link.springer.com/article/10.1007/s10648-023-09842-1)
- [Noetel, M., et al. (2021). Multimedia Design for Learning: An Overview of Reviews with Meta-Meta-Analysis. Review of Educational Research.](https://doi.org/10.3102/00346543211052329)（[OSF 預印本全文](https://osf.io/pynzr)）
- [Cromley, J. G., & Chen, R. (2025). A meta-analysis of Richard Mayer's multimedia learning research. Educational Research Review.](https://doi.org/10.1016/j.edurev.2025.100730)（[NSF Public Access Repository 作者稿](https://par.nsf.gov/servlets/purl/10637927)）
- [Tabbers, H. K., & van der Spoel, W. (2011). Where did the Modality Principle in Multimedia Learning Go? Zeitschrift für Pädagogische Psychologie, 25(4), 221–230.](https://doi.org/10.1024/1010-0652/a000047)（[Erasmus University 典藏摘要](https://repub.eur.nl/pub/74771)）
- [Lindow, S., Fuchs, H. M., Fürstenberg, A., Kleber, J., Schweppe, J., & Rummer, R. (2011). On the Robustness of the Modality Effect: Attempting to Replicate a Basic Finding. Zeitschrift für Pädagogische Psychologie, 25(4), 231–243.](https://doi.org/10.1024/1010-0652/a000049)
- [FLoRA Replication Atlas: On the Robustness of the Modality Effect 重複紀錄](https://forrt.org/flora-replication-atlas/doi/10.1024/1010-0652/a000049/)
- [Sweller, J., van Merriënboer, J. J. G., & Paas, F. (2019). Cognitive Architecture and Instructional Design: 20 Years Later. Educational Psychology Review, 31, 261–292.](https://link.springer.com/article/10.1007/s10648-019-09465-5)
- [Wiley：e-Learning and the Science of Instruction, 5th Edition (Clark & Mayer)](https://www.wiley.com/en-us/e-learning-and-the-science-of-instruction-proven-guidelines-for-consumers-and-designers-of-multimedia-learning-5th-edition-p-9781394177370)
- [APA Dictionary of Psychology：dual coding theory](https://dictionary.apa.org/dual-coding-theory)

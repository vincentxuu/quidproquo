---
title: "被點開、被記住、被看懂是三件事：互動數、回憶、理解題與行為各量什麼"
date: 2026-12-10
category: design
type: deep-dive
tags: [visualization, infographic, learning-science, health, user-research]
lang: zh-TW
series:
  name: "資訊圖表設計"
  order: 1
tldr: "懶人包與資訊圖表常拿到更多讚與好評，但在隨機試驗裡，讀者的理解與行為多半跟純文字差不多，被記住的也常是標題而不是資料。動手前先寫下這張圖要被點開、被記住、被看懂還是讓人照做，再用對應的指標驗收：互動數、回憶、理解題、行為。"
description: "資訊圖表的四種目標（點開分享、記住、看懂、照做）各由哪種研究指標量測，證據說了什麼：記憶度研究、標題與回憶、健康傳播隨機試驗、visual abstract、台灣與日本的讀者實驗，以及動手前怎麼寫下目標與驗收方式。"
---

> :globe: [English version](/posts/design/2026-12-10-infographic-click-remember-understand-en)

2020 年疫情初期，衛福部臉書發了很多[配柴犬圖片的防疫貼文](/posts/design/2026-12-10-infographic-taiwan-2020-pandemic-graphics)，後來常被當成「可愛圖卡有效」的例子。一篇分析這個粉專 925 則貼文的研究確實發現，[配動物圖的貼文讚數顯著比純文字多](https://pmc.ncbi.nlm.nih.gov/articles/PMC8127018/)。同一張表也顯示，各種圖型的分享數沒有差異；至於讀者看完有沒有比較懂、有沒有去洗手戴口罩，這份資料沒有量。

再看另一個場景。美國一個醫療體系把 22,233 名病人隨機分成三組：收到醫師錄的影片、收到流感疫苗資訊圖表、照常照護。資訊圖表組和照常照護組的[接種率是 47.5% 對 46.9%](https://pmc.ncbi.nlm.nih.gov/articles/PMC12351418/)，統計上沒有差別。

兩件事都在講「資訊圖表有沒有用」，答案卻相反，因為它們量的是不同的東西。一張圖可以很多人按讚、很多人記得，卻沒有人因此看懂或照做。動手做圖之前，先決定這張圖要達成哪一件事，後面每個選擇（要不要插畫、標題怎麼寫、放多少字）才有判準。

## 四種目標，研究各量什麼

做圖的人常把「效果好」當成一件事。研究至少拆成三種：被點開、被記住、被看懂。公共衛生和防災研究還會量第四種：讀者有沒有照做。四種結果各用不同的量法：

| 目標 | 讀者做了什麼 | 研究怎麼量 | 典型場景 |
|---|---|---|---|
| 被點開、被分享 | 滑到時停下來、點進去、轉貼 | 按讚、分享、點擊、曝光等互動數；或請受試者評「吸不吸引人」 | 社群貼文、文章縮圖 |
| 被記住 | 過一陣子還認得、說得出圖在講什麼 | 辨識測驗（看過沒有）、自由回憶（寫下記得的內容） | 品牌、倡議、課堂開場 |
| 被看懂 | 能正確讀出數字、趨勢或因果 | 理解題答對率：看完圖回答選擇題或是非題 | 技術文件、報告、說明書 |
| 讓人照做 | 去打疫苗、報名參加、躲到桌下 | 實際行為（接種率、招募率），或自陳的行為意圖 | 公共衛生、防災、產品引導 |

讀研究時先看它量的是哪一欄。「研究證明資訊圖表有效」這句話，背後可能只是受試者說它比較好讀，跟理解題答對率是兩回事。

## 記得住不等於看得懂

談圖表記憶最常被引用的是 [Borkin 等人 2013 年的記憶度研究](https://vis.csail.mit.edu/classes/6.859/readings/pdfs/Borkin-WhatMakesAVisualizationMemorable.pdf)。每張圖只給受試者看 1 秒。有顏色、有認得出的物件（人臉、動物、器物）的圖比較好記，常見的長條圖、折線圖反而容易忘。這個結論後來常被轉述成「加插圖讓圖表更有效」。

作者自己在論文裡寫得很清楚：比較好記的圖不一定比較好懂，這個實驗也沒有量理解。實驗設計和後續的 2016 年研究，見論文導讀〈[好記的圖長什麼樣](/posts/design/2026-12-10-infographic-borkin-memorability)〉。

後來的研究開始拆開「記得」和「懂」。讀者會把一張圖當成「圖像」或「資訊」來記（[Arunkumar 等人 2023](https://arxiv.org/pdf/2307.10571)）。被當成圖像記住的圖，讀者評價比較正面，傳達趨勢和訊息的效果卻比較差。決定讀者把它當成資訊的，主要是有沒有座標軸和文字標註，不是插畫。

一張圖能不能被喜歡，也比被看懂快得多。請受試者替資訊圖表的吸引力評分，讀者在 500 毫秒內就形成穩定的判斷，主要看色彩和視覺複雜度（[Harrison 等人 2015](https://valt.cs.tufts.edu/pdf/harrison2015infographic.pdf)）。這時候讀者還沒讀到任何一個數字。

## 讀者記住的常是標題

讀者回憶一張圖時，最常講出來的是標題。一項用眼動儀記錄的追蹤研究發現，有標題的圖，標題是最常被描述的元素（[Borkin 等人 2016](http://olivalab.mit.edu/Papers/07192646.pdf)）。作者因此建議由標題和輔助文字承載圖的訊息。

這也代表標題可以蓋過資料。有實驗故意讓標題和圖講不同的事（[Kong、Liu 與 Karahalios 2019](https://hidykong.com/papers/Kong-CHI19-titles.pdf)）。多數受試者仍覺得圖是公正的，事後回憶的訊息也比較常跟標題一致，而不是跟圖一致。換句話說，你以為讀者記住了資料，他記住的可能是你寫的那一句話。

對做圖的人，這有兩面：想讓人記住一個結論，把它寫進標題最有效；標題寫偏了，圖畫得再準也救不回來。標題該怎麼寫、結論式標題的代價，見〈[圖表標題要寫結論嗎](/posts/design/2026-12-10-infographic-conclusion-titles)〉。

## 懶人包的隨機試驗：多半不輸，也沒贏

健康傳播是少數會用隨機試驗檢驗資訊圖表的領域，因為醫院真的需要病人看懂、照做。目前品質較好的試驗，結論相當一致：資訊圖表沒有比文字差，但也沒有更好。

- **行為**：開頭提到的流感疫苗試驗，資訊圖表組和照常照護組的接種率沒有差別。另一個在臨床試驗招募上的研究 [SWAT 116](https://pmc.ncbi.nlm.nih.gov/articles/PMC13621630/)，把 29 家院所隨機分組，在受試者說明書之外加一張資訊圖表。招募率沒有提高，作者也提醒估計範圍很寬。英國的 [BASIL+ 試驗](https://pmc.ncbi.nlm.nih.gov/articles/PMC12407392/)用一頁資訊圖表，招募與留存一樣沒有改善。
- **理解**：克羅埃西亞一組研究者做了三個平行試驗，比較資訊圖表和文字版研究摘要（[Buljan 等人 2018](https://doi.org/10.1016/j.jclinepi.2017.12.003)）。這篇全文要付費，以下只依摘要：三組受試者（學生、民眾、醫師）的知識測驗都沒有差異，但三組都比較喜歡資訊圖表，覺得更好讀。
- **為什麼「多數研究說有效」**：2024 年一篇[範圍回顧](https://doi.org/10.1080/10410236.2024.2342595)盤點了健康資訊圖表的研究，這篇同樣只讀得到摘要。檢驗成效的研究多半報告有效，作者也指出很多研究的設計或方法交代不夠嚴謹。上面這幾個設計較嚴謹的隨機試驗，結果都是沒差。

讀者喜歡，不會自動變成讀者懂或讀者做。想要後兩者，圖本身得為那件事設計，然後真的去量。

## Visual abstract 的效果在曝光

醫學期刊流行把論文摘要做成一張圖，叫 visual abstract。它的證據剛好落在第一欄「被點開」。

一本外科期刊把新論文隨機分成三種推文方式（[Chapman 等人 2019](https://eprints.whiterose.ac.uk/id/eprint/150748/3/Manuscript_File_R1.pdf)）。visual abstract 拿到的互動明顯比白話摘要多，但幾乎都來自醫療人員，一般民眾很少互動。《JAMA》系列期刊後來也做了[類似的隨機試驗](https://pmc.ncbi.nlm.nih.gov/articles/PMC10599120/)，結果是可點連結的 visual abstract 帶來比較多點擊。作者自己列出的限制是：同一篇論文的三則貼文幾乎同時發出，數字也來自平台報表。

這些試驗量的都是曝光和點擊，沒有量讀者讀完懂了什麼。如果目標是讓同行看到你的論文，visual abstract 有證據；如果目標是讓病人看懂治療選項，它還沒被證明過。

## 台灣與日本的讀者實驗

上面的研究幾乎都是英語讀者。中文和日文讀者也有幾個實驗，結論方向一致。

**最受喜愛的版本，理解最差。** 交大傳播研究所的一項實驗以基因改造作物為題。同一份內容做成四種版本：純文字、靜態資訊圖、動態資訊圖（有旁白和動畫）、互動式資訊圖。840 名大學生和研究生由電腦隨機分到其中一種（[黃子芸、黃惠萍 2018，臺灣傳播學會年會論文全文](http://www.tcataiwan.org/word/HISTORY_PAPER_FILES/2027272018.pdf)，期刊版刊於[《科學教育期刊》](https://doi.org/10.6173/CJSE.201809_26(3).0001)）。動態版的閱讀經驗評分最高，理解測驗得分卻最低，顯著低於純文字；靜態資訊圖和純文字的理解沒有顯著差異。作者的解讀是：影音適合先吸引注意，要讓人看懂還是得靠文字和讓讀者自己控制節奏的互動。

**最受喜愛的版本，不是最能讓人行動的版本。** 日本一項 2007 年的實驗替緊急地震速報做了多種電視畫面，請大學生看完評分（[中村功等](https://www.jstage.jst.go.jp/article/jasdis/5/0/5_40/_article/-char/ja)）。最多人選為「最好」的是地圖上同心圓擴散的版本，大家覺得震度和到達時間很有實感。但問到「看完你會怎麼做」時，結果換了。用圖示直接畫出「躲到桌下」的版本，回答會躲到桌下的人最多（74.1%，同心圓版約 55%）。這裡量的是自陳意圖，還不是實際行為；即使如此，喜歡和照做已經分開了。

**按讚跟行為也分開。** 回到開頭的柴犬貼文：讚數有差，分享數沒差，理解和行為沒有量。同一時期的口罩地圖倒是有行為資料。比較台灣各區的分析發現，口罩地圖用得多的區域，搶購減少（[Shibuya 等人 2022](https://pmc.ncbi.nlm.nih.gov/articles/PMC9584957/)）。但效果集中在大學畢業率高的區域。一張公共資訊圖能改變行為，也可能只改變了本來就會看圖的那群人。

## 這些研究的偏誤

讀這些結論時，要記得研究對象很窄：

- **多數是英語讀者。** 中文讀者的實驗只有少數幾篇，中文標題、中文標註怎麼影響理解，目前幾乎沒有直接研究。
- **多數是線上受試。** 大學生、MTurk 或 Prolific 上的付費受試者，在螢幕前專心看幾秒到幾分鐘。真實讀者是在滑手機時順便看到。
- **隨機試驗集中在健康傳播。** 招募、疫苗、研究摘要這類題材，讀者動機和一般科技文章、產品說明不同。
- **記憶度研究沒有新的嚴謹重做。** Borkin 的實驗之後，還沒有 2024 年以後的研究用同樣嚴謹的方法重做。

所以這些結果最適合拿來提醒「別把一種成效當成另一種」，不適合直接換算成「你的圖加插畫會多記住幾成」。

## 動手前，先寫下目標與驗收方式

每張圖動手前，在檔案名稱旁或設計稿角落寫一行：「這張圖要讓 ___ 在 ___ 的情況下 ___。」例如「讓第一次讀這篇的工程師，在 30 秒內看出哪個模型最便宜」。寫得出來，你就知道該選哪一欄；寫不出來，通常是這張圖想同時做四件事。

接著用下表選驗收方式。驗收不需要研究等級的實驗，找三到五個沒看過的人就夠了：

| 目標 | 做法的方向 | 怎麼驗收（今晚就能做） | 常見的誤判 |
|---|---|---|---|
| 被點開、被分享 | 顏色、人物或動物、一眼可辨的主視覺；縮圖上有資料重點和標籤 | 同一則貼文做兩個縮圖輪流發，看點擊或分享數；或給 5 個人看 1 秒，問「會不會點」 | 把讚數當成讀者看懂了 |
| 被記住 | 結論寫進標題；圖和文字講同一件事；重複關鍵訊息 | 給人看 10 秒，隔天請他寫下記得的內容，對照你想傳的那一句 | 讀者記得插畫，忘了數字 |
| 被看懂 | 座標軸、直接標註、少一點無關裝飾；讓讀者能自己控制節奏 | 事先寫 3 題有標準答案的問題（「哪一年最高？」），看圖後作答，算答對率 | 問「看得懂嗎？」，對方說懂 |
| 讓人照做 | 直接畫出要做的動作（圖示＋短句），放在行動發生的位置 | 問「看完你下一步會做什麼？」，記下答案是不是你要的那個動作；能追蹤實際行為更好 | 最受好評的版本不一定最能讓人動起來 |

兩個目標衝突時，把它們拆給不同的東西。例如社群貼文既要被點開又要被看懂：縮圖負責被點開，點進去之後的圖負責被看懂，各自驗收。

## 自我檢查

下面三個情境，先替每張圖選一個主要目標，再想要怎麼驗收。

**情境一：** 你在 Threads 發一則貼文，介紹一款新出的開源工具，附一張圖。

<details>
<summary>參考答案</summary>

主要目標是**被點開**：讀者在動態牆上滑過，圖要讓他停下來點進原文。驗收看點擊與分享數，或給幾個人看 1 秒問會不會點。圖上仍要放一個看得懂的重點，例如「比原本快 3 倍」加上標籤。有資料重點、資料標籤和文字圖例的縮圖，較能吸引讀者點開（[Kim 等人 2023](https://arxiv.org/pdf/2305.17051)）。但別把讚數當成讀者懂了這個工具。

</details>

**情境二：** 你在公司內部技術文件裡放一張架構圖，說明請求怎麼從 API gateway 流到後端服務，新進工程師要靠它排查問題。

<details>
<summary>參考答案</summary>

主要目標是**被看懂**：讀者要能從圖讀出正確的流向，拿去排查。驗收寫 3 題有標準答案的問題（「請求失敗時會先經過哪個元件？」），請一位新同事看圖作答。不需要吸睛的配色或插畫；標註、箭頭方向和元件名稱是否一致，比好不好看重要（箭頭和框會被讀成什麼，見〈[框、線、箭頭不是裝飾](/posts/design/2026-12-10-infographic-boxes-lines-arrows)〉）。

</details>

**情境三：** 你做一支 3 分鐘的教學影片，教讀者設定雙因素驗證，影片裡有幾個畫面圖解。

<details>
<summary>參考答案</summary>

主要目標是**讓人照做**，其次是**被看懂**：觀眾看完要真的去開啟雙因素驗證。關鍵畫面直接畫出要按的按鈕和步驟順序（像地震速報的「躲到桌下」圖示），而不是只用好看的示意圖講概念。驗收問看完的人「接下來你會按哪裡？」，或追蹤影片後設定頁的完成率。片頭可以有吸睛的畫面，但它的成效要另外量，不能拿來代表教學有效。

</details>

還沒讀過系列總覽的話，可以先看[系列總覽](/posts/design/2026-12-10-infographic-design-series-intro)。想看 Borkin 2013 與 2016 兩篇記憶度論文的實驗細節，讀〈[好記的圖長什麼樣](/posts/design/2026-12-10-infographic-borkin-memorability)〉；「研究顯示」這四個字能信幾分，見〈[「研究顯示」能信幾分](/posts/design/2026-12-10-infographic-kosara-haroz-replication)〉；怎麼選圖，從〈[先寫讀者要做的判斷，再選形式](/posts/design/2026-12-10-infographic-task-before-form)〉開始。站上[教學文章什麼時候該畫圖](/posts/learning/2026-10-13-diagrams-in-teaching-articles)一文，談的是教學情境裡要不要畫圖、畫哪一種，可以和這篇一起讀。

## 參考資料

- Lien, C. Y., & Wu, Y. H. (2021). [Affective communication: a mixed method investigation into COVID-19 outbreak communication using the Taiwanese government Facebook page](https://pmc.ncbi.nlm.nih.gov/articles/PMC8127018/). *Global Health Promotion*, 28(2).
- Szilagyi, P. G., et al. (2025). [Video and Infographic Messages From Primary Care Physicians and Influenza Vaccination Rates: A Randomized Clinical Trial](https://pmc.ncbi.nlm.nih.gov/articles/PMC12351418/). *JAMA Network Open*.
- Borkin, M. A., et al. (2013). [What Makes a Visualization Memorable?](https://vis.csail.mit.edu/classes/6.859/readings/pdfs/Borkin-WhatMakesAVisualizationMemorable.pdf) *IEEE TVCG*.
- Borkin, M. A., Bylinskii, Z., et al. (2016). [Beyond Memorability: Visualization Recognition and Recall](http://olivalab.mit.edu/Papers/07192646.pdf). *IEEE TVCG*.
- Arunkumar, A., Padilla, L., Bae, G.-Y., & Bryan, C. (2023). [Image or Information? Examining the Nature and Impact of Visualization Perceptual Classification](https://arxiv.org/pdf/2307.10571). IEEE VIS.
- Harrison, L., Reinecke, K., & Chang, R. (2015). [Infographic Aesthetics: Designing for the First Impression](https://valt.cs.tufts.edu/pdf/harrison2015infographic.pdf). CHI.
- Kong, H.-K., Liu, Z., & Karahalios, K. (2019). [Trust and Recall of Information across Varying Degrees of Title-Visualization Misalignment](https://hidykong.com/papers/Kong-CHI19-titles.pdf). CHI.
- Arundel, C. E., et al. (2026). [SWAT 116: the effectiveness of an infographic to improve trial recruitment](https://pmc.ncbi.nlm.nih.gov/articles/PMC13621630/). *Trials*.
- Atha, L., et al. (2025). [Investigating the use of a one-page infographic to improve recruitment and retention to the BASIL+ randomised controlled trial](https://pmc.ncbi.nlm.nih.gov/articles/PMC12407392/). *PLoS One*.
- Buljan, I., et al. (2018). [No difference in knowledge obtained from infographic or plain language summary of a Cochrane systematic review: three randomized controlled trials](https://doi.org/10.1016/j.jclinepi.2017.12.003). *Journal of Clinical Epidemiology*.（只讀到摘要）
- Kong, H.-K., Zainab, F., Turner, A. M., Bekemeier, B., & Backonja, U. (2025). [Trends in and Effectiveness of Infographics for Health Communication: A Scoping Review](https://doi.org/10.1080/10410236.2024.2342595). *Health Communication*, 40(2), 222–232（2024 年線上刊出；只讀到摘要）
- Chapman, S. J., et al. (2019). [Randomized controlled trial of plain English and visual abstracts for disseminating surgical research via social media](https://eprints.whiterose.ac.uk/id/eprint/150748/3/Manuscript_File_R1.pdf). *British Journal of Surgery*.
- Trueger, N. S., et al. (2023). [Randomized Clinical Trial Visual Abstract Display and Social Media-Driven Website Traffic](https://pmc.ncbi.nlm.nih.gov/articles/PMC10599120/). *JAMA*.
- Kim, H., et al. (2023). [Towards Visualization Thumbnail Designs That Entice Reading Data-Driven Articles](https://arxiv.org/pdf/2305.17051). *IEEE TVCG*.
- 黃子芸、黃惠萍（2018）。[科學議題資訊圖像對閱聽人之影響](http://www.tcataiwan.org/word/HISTORY_PAPER_FILES/2027272018.pdf)。臺灣傳播學會年會論文；期刊版：黃惠萍（2018）。[科學議題資訊圖像呈現對閱聽人閱讀經驗與閱讀理解之影響](https://doi.org/10.6173/CJSE.201809_26(3).0001)。《科學教育期刊》，26(3)，197–218。
- 中村功等（2007）。[緊急地震速報の各種伝達パタンに対する一般利用者の評価](https://www.jstage.jst.go.jp/article/jasdis/5/0/5_40/_article/-char/ja)。《災害情報》，5。
- Shibuya, Y., et al. (2022). [Do open data impact citizens' behavior? Assessing face mask panic buying behaviors during the Covid-19 pandemic](https://pmc.ncbi.nlm.nih.gov/articles/PMC9584957/). *Scientific Reports*, 12, 17607.

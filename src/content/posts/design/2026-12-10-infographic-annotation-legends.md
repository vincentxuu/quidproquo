---
title: "字放哪裡：直接標註、圖例、指引線與標註量"
date: 2026-12-10
category: design
type: guide
tags: [visualization, infographic, learning-science]
lang: zh-TW
series:
  name: "資訊圖表設計"
  order: 30
tldr: "預設把名稱直接寫在線尾、拿掉圖例；趨勢寫進標題，數字和外部事件貼著對應的資料點。讀者最喜歡標註多的版本，但測理解時，一段完整文字常常答得最準；讀母語（非英語）標註的讀者，標到第三則反而變差，所以標註量要另外測，不能拿喜好代替。"
description: "直接標註、圖例、指引線各自的證據與適用情況：空間鄰近原則、圖例的來回對照成本、Stokes 2022 的偏好與文字位置研究、Arunkumar 2025 的雙語讀者理解實驗，以及把一張圖例圖改成直接標註的步驟。"
---

> :globe: [English version](/posts/design/2026-12-10-infographic-annotation-legends-en)

1900 年巴黎博覽會上，社會學家 W. E. B. Du Bois 和學生手繪了一批統計圖，描繪美國黑人的人口、教育與職業。其中一張〈City and Rural Population. 1890〉把喬治亞州鄉村人口畫成一條紅色長帶，捲成螺旋，城市人口則是旁邊幾條斜線。螺旋和斜線的長度根本沒辦法用眼睛比。Elijah Meeks 評論這張圖時說：Du Bois 知道讀者比不出這些長度，[所以把數字直接寫在旁邊](https://nightingaledvs.com/exploring-the-craft-and-design-of-w-e-b-du-bois-data-visualizations-part-3/)。

一百多年後，做圖的人面對的還是同一組問題：線的名字寫在圖例裡，還是寫在線旁邊？數字要不要寫出來？一張圖要標幾句話？下面先分清三種放字的方式，再看證據各支持到哪裡。最後給一套步驟，把圖例圖改成直接標註。標題本身怎麼寫，系列另有〈[圖表標題要寫結論嗎](/posts/design/2026-12-10-infographic-conclusion-titles)〉專門談；這篇的重點是標題以外、貼在圖上的字。

## 三種放字的方式

| 方式 | 長什麼樣子 | 讀者要做的事 |
|---|---|---|
| 圖例 | 圖外一塊色塊對照表：橘色＝A 方案 | 看線、找色塊、讀名字、再回到線上 |
| 直接標註 | 名字寫在線尾或長條旁，用同一個顏色 | 看線就讀到名字 |
| 說明標註（含指引線） | 一句話貼著某個點或區段，必要時拉一條細線指過去 | 讀一句話，知道這裡為什麼值得看 |

前兩種回答「這是什麼」，第三種回答「這裡發生了什麼」。下面先看前兩種的比較，再看第三種該寫什麼、放哪裡、放多少。

## 字貼近對象：證據最穩的一條

多媒體學習研究有一條「空間鄰近原則」：說明文字放在它描述的圖旁邊，比放在遠處學得好。Richard Mayer 2024 年的回顧整理了自己實驗室 9 個實驗，[中位數效果量 d=0.82](https://link.springer.com/article/10.1007/s10648-023-09842-1)（兩組的平均成績差了約 0.8 個標準差），在他列的原則裡屬於大的。數字來自同一個實驗室，可能偏高；獨立的統合分析（Schroeder & Cenkci 2018，原文付費，只讀到摘要）方向相同。這些實驗用的多半是自然科學的教學圖，不是新聞圖表，但道理相通：讀者的視線來回跑一趟，就要多記一件事。

圖例就是這種來回。Franconeri 等人 2021 年的[資料視覺化溝通文獻回顧](https://faculty.sites.iastate.edu/tesfatsi/archive/tesfatsi/ScienceOfVisualDataCommunication.FranconeriEtAl2021.pdf)用一張示範圖說明這個成本。讀有色彩圖例的圖時，你得一直在圖和圖例之間看來看去；想先把圖例背起來，又會撞到工作記憶的上限。這篇回顧轉引 Lohse 1993 的實驗：資料直接標註時，受試者答題比對照圖例時更快也更準。作者的建議是「能用直接標註，就不要用圖例」。眼動研究也看得到這個成本：[Borkin 等人 2016](http://olivalab.mit.edu/Papers/07192646.pdf) 記錄讀者看圖的過程，圖例是被回頭重看最多次的元素之一（這項實驗見系列的論文導讀〈[好記的圖長什麼樣](/posts/design/2026-12-10-infographic-borkin-memorability)〉）。

也有反證。Chun 2020 拿三家美國大報的三張新聞圖做線上實驗，[結論是直接標註沒有比圖例好](https://doi.org/10.1080/15551393.2020.1749842)。加不加標註，理解也沒差（原文付費，只讀到摘要，看不到樣本數）。所以「直接標註讓讀者更懂」不是鐵律。比較穩的說法是：直接標註至少不會更差，又省掉來回對照的功夫，拿它當預設很划算。

圖例仍然有該用的時候：

- **顏色代表連續數值**：熱圖、分級著色地圖的色階，沒辦法逐格寫字，色階圖例就是唯一的查表方式。Franconeri 的回顧也把「圖例能讓讀者查出標籤查不到的數值」列為例外。
- **手機窄螢幕**：Datawrapper 在桌機上預設把折線圖、圓餅圖的名稱直接標在圖上，[手機版空間不夠時則把色彩圖例放到圖的上方](https://www.datawrapper.de/blog/text-in-data-visualizations)。
- **同一份圖例要服務很多張小圖**：小倍數圖（small multiples：同一種圖按類別或地區拆成一排小圖，軸都一樣）共用一個圖例，比每格都標一次乾淨。

## 什麼字放哪裡

決定要直接標註之後，下一個問題是說明標註該寫什麼、放哪裡。[Stokes 等人 2022](https://arxiv.org/pdf/2208.01780) 請 302 名美國線上受試者看 9 張虛構的折線圖，每張圖的標題或標註寫了不同層次的內容，看完再寫下自己記住的重點。研究者把文字分成四層：

1. 描述座標軸和顏色各代表什麼，例如「2015–2020 年的支持率」
2. 統計數字，例如「最高點」
3. 看得出的趨勢，例如「急跌後緩降」
4. 外部脈絡，例如「總統推出新政策」

結果是不同層次的字，放在不同位置最容易被讀者帶走：

- **趨勢放標題**。寫在標題的趨勢描述，被讀者寫進重點的比例最高。
- **數字和外部脈絡放在對應的資料點旁，加一個圓點標記**。外部脈絡放在資料點旁時，讀者照著寫進重點的機率約是放在標題時的 1.9 倍。
- **軸的說明放在軸旁**。不過這層字本來就很少變成讀者的重點；寫「x 軸是年份」，讀者不會因此記住什麼。

這是作者在論文裡整理的設計準則之一。換成做圖的動作：一句趨勢進標題，一個數字貼著它描述的點，一件外部事件貼著它發生的時間點。下面是同一份虛構資料的兩個版本。

<img src="/images/posts/2026-12-10-infographic-annotation-legends/legend-version.svg" alt="圖例版折線圖。標題是「各方案每月客服工單數」，三條線分別是 A、B、C 方案，名稱放在圖下方的圖例裡。讀者要對照顏色才知道哪條線是哪個方案，也看不出 6 月發生了什麼。" width="640" height="420">

<img src="/images/posts/2026-12-10-infographic-annotation-legends/direct-label-version.svg" alt="直接標註版折線圖。標題改成「說明頁上線後，A 方案工單少了一半」。三條線的名稱用同色字寫在線尾，6 月處有一條虛線標註「6 月上線自助說明頁」，C 方案 12 月的點加上圓點和「12 月 1,240 件，全年最高」。" width="640" height="420">

第二版多了三句話，少了一塊圖例。讀者不用對照顏色，也不用自己猜 6 月那個轉折從哪來。

## 讀者喜歡多字，不等於讀得更準

Stokes 這篇另一個常被引用的結果是：讀者最喜歡標註最多的版本。他們請受試者替同一份資料的幾個版本排名，從只有座標軸、標題加一則標註、到滿是故事標註的圖，再到一整段純文字。不論受試者自認偏好圖還是偏好文字，標註最多的那張圖都排在最前面，只有座標軸的版本排最後。另外有 14% 的人把純文字段落排第一。

要注意它量的是排名，不是答題正確率。這個結果後來常被轉述成「多標註的圖效果最好」，但研究本身沒有測讀者讀得準不準。

測了正確率的是 [Arunkumar、Padilla 與 Bryan 2025](https://arxiv.org/pdf/2503.14965)。他們在阿聯和印度找了一千多名資工系大學生，每個人都會英文，也會阿拉伯文或泰米爾文。受試者看六種圖的英文版和母語版，從長條、圓餅到散布圖、熱圖，看完從五個敘述中選出正確的結論。結果和偏好排名不一致：

- **一段完整文字答得最準**，三種語言都是。
- **英文標註越多越準**：只有標題或完全沒字的版本正確率最低。
- **母語標註到三則反而變差**：泰米爾文和阿拉伯文版從兩則加到三則標註時，正確率下降。
- **偏好分歧**：讀英文版時，受試者最喜歡標註最密的圖；讀母語版時，他們偏好純文字或幾乎沒字的圖。

這個實驗的限制要一起看。正確答案是對著標註內容寫的，作者自己也說這種題型對文字多的版本有利。受試者都是大學資工系學生，阿拉伯文也沒有改成由右到左的版面。中文讀者沒有被測過。

標註還有一個副作用。[Li 等人 2025](https://dl.acm.org/doi/10.1145/3706598.3713831) 發現，圖上寫出的資料事實如果符合讀者原本的立場，會加深確認偏誤。搭配視覺標註時，這個效果更強。標註會讓讀者更相信你指的那個地方，指錯或只挑一邊講，傷害也跟著放大。

## 標多少：三個上限

證據沒有給出「最佳標註數」，但足以定出幾個做圖時能用的上限：

1. **說明標註先抓三則以內**。《紐約時報》圖表編輯 Amanda Cox 說過，[散布圖上標三個點，她就看得懂了](https://simplystats.github.io/2012/06/01/interview-with-amanda-cox-graphics-editor-at-the-new/)，即使她不太會讀散布圖。這是編輯部經驗，不是實驗。Arunkumar 的英文版標到三則時正確率仍在上升，母語版到第三則就下降，所以三則適合當上限，不必當目標。
2. **每則標註都要能變成讀者的重點**。寫之前問：這句話被讀者記住，對他有沒有用？重述座標軸的那種句子，先刪。
3. **標註不是英文時，再少一則，並在圖下附一段文字**。Arunkumar 的建議之一，是複雜圖表在圖下或旁邊附一段完整的文字摘要，不把長說明全塞進圖裡。中文讀者沒被測過，保守的做法是比照母語組：圖上留兩則短標註，完整的解釋寫進圖說。

指引線的畫法照 BBC 的做法就夠用：[BBC 的 R 繪圖手冊](https://github.com/bbc/rcookbook/blob/master/index.Rmd)建議拿掉圖例、直接用文字標註。範例程式裡，標註是灰字白底、不加框，指引線是一條細的灰線，可以帶一點弧度。灰色讓這些字和線退到資料後面。

## 今晚就能做：把一張圖例圖改成直接標註

找一張你最近做的、有圖例的折線圖或長條圖，照順序改：

1. **遮住圖例看一次**。分不出哪條線是什麼，就把名稱寫在線尾，字用線的顏色。線尾擠在一起時，挪開一點再拉短線連回去。
2. **把一句趨勢寫進標題**。只寫圖上看得出來的事，寫法的細節見系列的〈[圖表標題要寫結論嗎](/posts/design/2026-12-10-infographic-conclusion-titles)〉。
3. **挑一個讀者該記住的數字**，在那個點加圓點，把數字和單位寫在旁邊（「1,240 件」，不是只寫「1,240」）。
4. **找一件解釋轉折的外部事件**，在那個時間點拉一條虛線，寫一行字。
5. **數一數說明標註**。超過三則，先刪重述座標軸的那則。中文圖表留兩則，其餘移到圖說。
6. **驗收時把「喜歡」和「讀懂」分開問**。請三個沒看過的人看兩個版本，先問喜歡哪個，再各問三題有標準答案的問題（「哪個方案下降最多？」）。兩種結果分開記，不要拿第一題的答案當第二題的。驗收怎麼設計，見[被點開、被記住、被看懂是三件事](/posts/design/2026-12-10-infographic-click-remember-understand)。

用顏色區分的線，改成直接標註後還有一個好處：色盲讀者不必靠顏色對照圖例。替看不到圖的讀者寫替代文字時，這些標註也是現成的材料，怎麼寫見系列〈[替代文字之外：讓看不到圖的人也讀到重點](/posts/design/2026-12-10-infographic-accessibility-beyond-alt)〉；站上[教學文章的無障礙](/posts/learning/2026-10-14-accessibility-in-teaching-articles)一文也可以一起看。

## 自我檢查

**題一：** 一張熱圖顯示 24 小時 × 7 天的伺服器錯誤數，顏色越深錯誤越多。要不要拿掉色階圖例、改成直接標註？

<details>
<summary>參考答案</summary>

不要拿掉。顏色代表連續數值，168 格不可能逐格寫字，色階圖例是讀者查出數值的唯一方式。可以做的是另外加一兩則說明標註，例如在最深的那一格旁寫「週一 09:00，412 次，部署時段」，把讀者該看的地方指出來。

</details>

**題二：** 一張折線圖有五條線，名稱寫在線尾，另外加了五則說明：「x 軸為月份」「y 軸單位為千元」「最高點」「3 月調漲價格」「整體呈上升」。你會怎麼刪改？

<details>
<summary>參考答案</summary>

「整體呈上升」是趨勢，搬進標題，改寫得具體一點（「3 月調價後營收持續上升」）。「x 軸為月份」「y 軸單位為千元」屬於軸的說明，寫進軸標籤就好，不必占說明標註。「最高點」補上數字和單位，貼著那個點。「3 月調漲價格」留著，貼在 3 月的位置。改完剩兩則說明標註，加一個結論式標題。

</details>

**題三：** 同事說「研究顯示讀者最喜歡標註多的圖，所以標越多越好」。你會怎麼回？

<details>
<summary>參考答案</summary>

那個研究（Stokes 2022）量的是偏好排名，沒有量答題正確率。測了正確率的實驗裡，一段完整文字常常答得最準，非英語的母語標註加到第三則反而變差；這些實驗也都沒有測過中文讀者。所以可以多標，但每則都要對讀者有用，而且要拿理解題實測，不能只問喜不喜歡。

</details>

## 參考資料

- Forrest, J. (2018). [Exploring the Craft and Design of W.E.B. Du Bois' Data Visualizations (Part 3)](https://nightingaledvs.com/exploring-the-craft-and-design-of-w-e-b-du-bois-data-visualizations-part-3/). *Nightingale*.（含 Elijah Meeks 對 Du Bois 螺旋圖的評語）
- Mayer, R. E. (2024). [The Past, Present, and Future of the Cognitive Theory of Multimedia Learning](https://link.springer.com/article/10.1007/s10648-023-09842-1). *Educational Psychology Review*, 36.
- Schroeder, N. L., & Cenkci, A. T. (2018). [Spatial Contiguity and Spatial Split-Attention Effects in Multimedia Learning Environments: a Meta-Analysis](https://doi.org/10.1007/s10648-018-9435-9). *Educational Psychology Review*, 30.（只讀到摘要）
- Franconeri, S. L., Padilla, L. M., Shah, P., Zacks, J. M., & Hullman, J. (2021). [The Science of Visual Data Communication: What Works](https://faculty.sites.iastate.edu/tesfatsi/archive/tesfatsi/ScienceOfVisualDataCommunication.FranconeriEtAl2021.pdf). *Psychological Science in the Public Interest*, 22(3).
- Borkin, M. A., Bylinskii, Z., et al. (2016). [Beyond Memorability: Visualization Recognition and Recall](http://olivalab.mit.edu/Papers/07192646.pdf). *IEEE TVCG*.
- Chun, R. S. (2020). [Giving Guidance to Graphs: Evaluating Annotations of Data Visualizations for the News](https://doi.org/10.1080/15551393.2020.1749842). *Visual Communication Quarterly*, 27(2).（只讀到摘要）
- Muth, L. C. (2022). [What to consider when using text in data visualizations](https://www.datawrapper.de/blog/text-in-data-visualizations). Datawrapper Blog.
- Stokes, C., Setlur, V., Cogley, B., Satyanarayan, A., & Hearst, M. A. (2022). [Striking a Balance: Reader Takeaways and Preferences when Integrating Text and Charts](https://arxiv.org/pdf/2208.01780). *IEEE TVCG*.
- Arunkumar, A., Padilla, L., & Bryan, C. (2025). [Lost in Translation: How Does Bilingualism Shape Reader Preferences for Annotated Charts?](https://arxiv.org/pdf/2503.14965) CHI 2025.
- Li, Davidson, Xiong Bearfield, & Wall (2025). [Confirmation Bias: The Double-Edged Sword of Data Facts in Visual Data Communication](https://dl.acm.org/doi/10.1145/3706598.3713831). CHI 2025.
- Simply Statistics (2012). [Interview with Amanda Cox, Graphics Editor at the New York Times](https://simplystats.github.io/2012/06/01/interview-with-amanda-cox-graphics-editor-at-the-new/). *Simply Statistics*.
- BBC Visual and Data Journalism. [BBC Visual and Data Journalism cookbook for R graphics](https://github.com/bbc/rcookbook/blob/master/index.Rmd). GitHub.

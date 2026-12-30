---
title: "從心理學推出八條圖表原則，哪幾條被實驗證明：Kosslyn《Graph Design for the Eye and Mind》、表徵對應與 2012 年簡報違規調查"
date: 2026-12-10
category: design
type: deep-dive
tags: [infographic, visualization, reading-guide, books, cognition]
lang: zh-TW
series:
  name: "資訊圖表設計"
  order: 38
tldr: "Kosslyn 從知覺與記憶研究推出八條圖表原則，但他 2012 年的三個研究只量違規多常見、多惱人、多少人認得出來，沒有測遵守原則會不會讓人更懂。把八原則當成檢查每條規則在幫哪一道心理關卡的清單，個別做法再去找理解或回憶的實驗。"
description: "導讀 Stephen M. Kosslyn 2006 年《Graph Design for the Eye and Mind》：八條心理學原則的三個階段、2005 年表徵對應原則、2012 年三個簡報研究量了什麼與沒量什麼，以及直接標註、聚焦、文字標註等個別推論後來的實驗證據。"
---

> :globe: [English version](/posts/design/2026-12-10-infographic-kosslyn-graph-design-en)

2006 年，哈佛大學心理學家 Stephen M. Kosslyn 出版《[Graph Design for the Eye and Mind](https://academic.oup.com/book/11432)》（Oxford University Press）。他主張圖表設計不該靠個人品味，要配合人腦處理視覺資訊的方式；書裡提出八條心理學原則，用一組組「Do／Don't」對照圖示範怎麼做。 [Civil Statistician 的書評](https://civilstat.com/2012/11/graph-design-for-the-eye-and-mind-stephen-kosslyn/)把這本書比喻成圖表界的《The Elements of Style》，差別在它的依據是心理學研究而不是個人偏好。書評也說，Kosslyn 的對象是把分析結果講給別人聽的人，不是用圖探索資料的統計學家，也不是追求視覺效果的資料藝術家。

這篇沒有讀全書。全書沒有公開全文，本篇根據四類公開材料來談。第一類是 Kosslyn 自己的 [2012 年 Frontiers in Psychology 論文](https://www.frontiersin.org/journals/psychology/articles/10.3389/fpsyg.2012.00230/full)：三個研究量簡報違規有多常見、多惱人、多少人認得出來。第二類是他與 Christopher F. Chabris 合寫的 [2005 年〈Representational Correspondence as a Basic Principle of Diagram Design〉](https://www.chabris.com/Chabris2005a.pdf)。第三類是 [Civil Statistician 讀完全書的長評](https://civilstat.com/2012/11/graph-design-for-the-eye-and-mind-stephen-kosslyn/)，第四類是 [APA 2009 年對 Kosslyn 的訪談](https://www.apa.org/gradpsych/2009/03/graphics)。所以下文只談書的核心主張與它引起的討論，不談章節細節；需要引書中句時，會註明是書評轉引。

讀完這篇，你可以分辨兩件事：一條「從心理學推出來」的設計原則，跟一條「有實驗證明照做能提升理解」的原則差在哪裡。你也會拿到一份今晚就能用的八原則檢查表，知道每一條在問什麼、證據到哪裡。

## 這本書想證明什麼

書評轉引 Kosslyn 在書中的定義：

> a good graph forces the reader to see the information the designer wanted to convey

意思是好的圖要讓讀者看到設計者想傳達的資訊。這是「為溝通而做的圖」和「為分析而做的圖」的差別。他也區分設計師的工作與這本書的工作：讓圖好看是設計師的事，但不該蓋過圖要傳達的訊息。

[APA 訪談](https://www.apa.org/gradpsych/2009/03/graphics)裡，Kosslyn 把同一主張講成操作建議：每張圖先問「這張圖要幫讀者回答哪個問題」，只放跟這個問題有關的資料。他提醒別把有趣但無關的比較塞進來。他也說「特定資料會傾向特定畫法」：圓餅圖適合部分占整體，長條圖適合個別數值，折線圖適合趨勢和交互作用。橫軸放自變項、縱軸放依變項這類研究慣例也要遵守。

書評說，整本書用八條心理學原則、成對的 Don't／Do 例子與研究引用來撐這個立場。Kosslyn 也沒有把圓餅圖一筆抹掉，書裡說明什麼時候適合、怎麼用得好。這裡的主張很清楚：圖表規則來自認知機制，不靠美學偏好。

## 八條原則：圖要通過的三道心理關卡

Kosslyn 在 2012 年論文把八條原則分成三組。這三組對應觀眾看簡報的三個階段：先編碼（看到），放進工作記憶（整合），再連結長期記憶（讀出意義）。同一套分類也適合檢查圖表：一張圖要先看得清楚、不能在腦中塞太多東西、還要讓讀者用已有的知識解讀。以下名稱與定義整理自這篇論文；他在文中註明這套分類引自他另一本談簡報的書，再拿它檢查簡報。

| 階段 | 原則 | 原則在說什麼 | 圖表上的常見推論 |
|---|---|---|---|
| 編碼 | 可辨別性（Discriminability） | 兩個屬性（顏色、灰階、大小）要差得夠多，才能分別代表不同資訊 | 文字和背景要分得開；連接資料點的線和點粗細要明顯不同；深藍字不好對焦；紅藍相鄰會閃爍 |
| 編碼 | 知覺組織（Perceptual organization） | 人會自動把靠近、相似、同色、同排列的元素看成同一組 | 標籤會被讀成屬於最近的圖形；圖例順序要和長條順序一致；不要讓不相關的元素因靠近而被看成同一組 |
| 編碼 | 顯著性（Salience） | 注意力會被大的知覺差異吸走 | 最重要的資料該是圖上最醒目的；動畫和特殊字樣會搶注意力；暖色看起來比冷色近，別把暖色線畫在冷色線下方 |
| 工作記憶 | 容量有限（Limited capacity） | 人同時能保留、處理的資訊量有限（Kosslyn 2012 引 Cowan 2001，約四個單位） | 直接標註比事後查圖例省力；一次塞太多線或類別會超載；要給讀者時間 |
| 工作記憶 | 資訊變化（Informative change） | 人預期所有外觀變化都代表資訊變化，也預期必要的資訊變化看得出來 | 顏色、字體、版面不要隨意變；真的代表不同類別或重點，才讓它變；段落開頭和結尾要有明顯訊號 |
| 長期記憶 | 適當知識（Appropriate knowledge） | 溝通要用到讀者已有的概念、術語和符號 | 非慣用格式第一次出現要先解釋；圖示要畫出典型例子（鴨子代表水鳥，不適合代表寵物鳥） |
| 長期記憶 | 相容性（Compatibility） | 形式要跟要傳達的意思一致 | 色相適合分類，不適合表示數量；數字多寡用明暗或飽和度；折線表趨勢，長條表個別數值；動態要合乎物件運動 |
| 長期記憶 | 相關性（Relevance） | 資訊不要太多也不要太少，要對準這個讀者和這個訊息 | 無關的插圖、文字、音效會讓讀者多花力氣搜尋；先給主題和路線圖；圖片有歧義時用標籤說清楚 |

另外，Chabris 與 Kosslyn 2005 年提出「表徵對應原則」（representational correspondence）。它說有效的圖要把資訊畫成跟腦內表徵相近的樣子，去掉無關細節、保留物件和空間關係。他們用這個原則替長條圖辯護：長條是一個完整物件，把長條拆成線或點，讀者要組合更多物件，反而增加負擔。3D 長條，以及用五官大小表示不同變項的 Chernoff 笑臉，也因為要讀者拆解或忽略多餘維度而難讀。這是作者提出的原則，不是實驗結果。文中也承認研究插圖效益的實驗「does not reveal the design characteristics」，只能期待後續研究把機制變成設計建議。

## 原則是從理論推出來的，還是實驗證明？

Kosslyn 2012 自己交代得很清楚：八條原則「grow out of a straightforward task analysis」。研究先問觀眾要理解一場簡報得做哪些事，再從知覺、記憶、理解的研究推出原則。他們說這賦予原則「face validity」——違反原則會增加資訊處理負擔，所以可以合理說這個設計有缺陷。這是論證，不是效果量。Chabris 與 Kosslyn 2005 也把表徵對應稱為一種「principle」，並說要等後續研究檢驗。

可以把支持八原則的證據分三層：

1. **機制有實驗室證據。** 工作記憶容量有限、字義和墨水顏色互相干擾的 Stroop 效應、知覺分組、紅藍對焦差異等，都是心理學裡有實驗的現象。但它們證明的是「人腦有這個限制」，不是「照這條規則改圖就會更懂」。
2. **原則是作者從機制推的設計建議。** 從「工作記憶有限」推到「直接標註比圖例好」，中間要靠一個假設：減少查圖例確實能降低負擔。合理，但仍是推論。
3. **2012 年的三個研究量的是違規現況與辨識。** 它們沒有測遵守原則是否提升理解或記憶；作者在討論段直接寫，未來研究應明確檢驗違反原則對理解和後續記憶的影響。

## 2012 年量到了什麼：違規多常見、多惱人、多難認

第一個研究從研究、教育、政府、商業與其他五類網路簡報抽樣，四名評分者用八原則衍生出的一百多條規則逐份評分。嚴格標準下，每份簡報平均違反 6.23 類原則（論文把八原則加一類其他規則算成九類），沒有一份零違規。

違規集中在少數原則：可辨別性與容量有限在每一份簡報都出現，資訊變化出現在 93% 的簡報；最少見的相容性也還有 31%。最常被違反的具體規則大多是條列文字格式。例如清單太長、每句太多行、沒有層級，或全大寫、全斜體。作者也發現不同領域的違規程度差不多。

這些是簡報的違規，不是圖表的違規。取樣是網路下載的簡報，最常見的規則又多是文字排版，所以不能把 6.23 直接說成「每張圖都違反六條原則」。這份研究量的是簡報的常見毛病。系列另一篇〈[PowerPoint 讓人變笨嗎：Tufte〈The Cognitive Style of PowerPoint〉、哥倫比亞號投影片與反駁](/posts/design/2026-12-10-infographic-tufte-powerpoint-columbia)〉談的也是同一類對象。

第二個研究問受試者一年來看過的簡報有沒有這些問題、煩不煩。研究者最後分析兩百多份有效問卷；因為擔心受訪者記不得細節，沒有問知覺組織，只問其餘七條原則。結果七條原則都有六成多受訪者說至少看過一些違規，惱怒比例也差不多。最惱人的包含講者照念投影片、投影片一次放太多內容，還有重點被無關細節蓋掉。作者自己承認，題目只問問題、不問優點，可能把受試者往負面回答推。

第三個研究給受試者看一組組「對／錯」插圖，問哪張比較好、為什麼。插圖有四十多組取自他另一本談簡報的書、二十多組取自這本，涵蓋八原則；最後分析四十多位受試者。選對圖的平均錯誤率是 20.5%（亂猜是一半）；即使選對，也有 16.8% 的理由說錯。作者結論：觀眾認得出整體有問題，但認不出具體違反哪條原則，也說不出原因。

這三個研究都沒有讓兩組讀者分別看合規版與違規版，再比理解或記憶。Kosslyn 2012 討論段明寫，未來研究應「explicitly examine the effects of violating specific principles on comprehension and subsequent memory」。研究只回答了三件事：違規多常見、觀眾多常覺得煩、觀眾多不會指認違規。

## 後來的研究補了什麼、沒補什麼

個別推論後來有實驗支持，但多半一次只驗一條做法，不是整組八原則。

- **直接標註與圖例。** [Franconeri 等人 2021 年的綜述](https://faculty.sites.iastate.edu/tesfatsi/archive/tesfatsi/ScienceOfVisualDataCommunication.FranconeriEtAl2021.pdf)指出，來回查圖例會拖慢讀圖，建議能用直接標註就用直接標註。這支持 Kosslyn 從「容量有限」推出來的說法。2025 年 CHI 的[跨語言標註研究](https://arxiv.org/abs/2503.14965)也發現，完整文字標註的圖在英語、坦米爾語、阿拉伯語讀者身上都有最高的理解正確率。標註怎麼放，系列另一篇〈[字放哪裡：直接標註、圖例、指引線與標註量](/posts/design/2026-12-10-infographic-annotation-legends)〉有整理。
- **聚焦與去雜訊。** [Ajani 等人 2021 年](https://par.nsf.gov/servlets/purl/10350268)把去雜訊、去雜訊加聚焦分開測。只去雜訊沒改善回憶或結論；加上一個強調色與一句同色標註後，寫出故事相關結論的機率是雜亂版的 2.96 倍。這組實驗測的是「聚焦」這個做法組合，可以連到 Kosslyn 的顯著性與相關性，但不是八原則的整體效果實驗。系列另一篇〈[讓重點跳出來：聚焦勝過去雜訊](/posts/design/2026-12-10-infographic-focus-over-declutter)〉談怎麼做。
- **舊的反例。** Chabris 與 Kosslyn 2005 就引用 Gillan 與 Richman 1994 年的實驗（轉引自該章）。把長條圖的墨水刪到只剩細線，讀者並沒有更快或更準，反而更慢。這說明 Kosslyn 的表徵對應能拿來反駁 Tufte 的墨水最小化。它也提醒我們：一條原則的預測，仍要靠別人做的實驗來對照。

把時間拉在一起看，Kosslyn 的貢獻是先把「規則對應哪一道心理關卡」講清楚。後來的研究則一條一條補上「這個做法在什麼任務、什麼讀者身上有效」。到目前為止，八原則仍該讀成一組從機制推出來的檢查表，而不是八個各自有效果量的處方。

## 今天還值不值得讀

值得，但要讀對用途。[Civil Statistician 的書評](https://civilstat.com/2012/11/graph-design-for-the-eye-and-mind-stephen-kosslyn/)說這本書適合放在桌邊，快速檢查自己最新的圖有沒有照建議做。成對的 Don't／Do 例子清楚，很多建議雖然接近常識，但整理得有根據、查起來快。它不把圓餅圖當成原罪，對「什麼資料適合什麼圖」也給出理由，這是它比純規則清單多出來的地方。

限制也明確：這是 2006 年的書，書本身是作者整理的教學指南，不是新實驗報告。2012 年的實測證明違規很常見、觀眾會煩，卻不一定說得出哪裡錯。它沒有證明遵守原則能提升理解。書評轉引書中那句話——好圖要讓讀者看到設計者想傳達的資訊——今天讀仍然成立，只是「怎麼做到」要靠後續研究一條條補。把這本書當成「問為什麼」的地圖，搭配「量效果」的研究一起讀，比單獨把它當成規則手冊有用。

## 這條規則有實驗、只是共識，還是作者主張？

這本書替系列補上一個常用分類：**從機制推出來的作者主張**。一條規則可能引用真實的實驗室發現，但規則本身不是那個實驗。讀 Kosslyn 時，可以把證據再分成四層（比前面多分出效果實驗一層）：

1. **機制實驗**：知覺分組、工作記憶容量、Stroop 效應等，量的是人腦怎麼運作。
2. **設計原則**：作者從機制推出來的「所以圖該這樣畫」，是推論。
3. **現況調查**：2012 年的研究量違規多常見、多惱人、多少人認得出違規，不是量效果。
4. **效果實驗**：後來的個別研究比較合規與違規、或兩種做法，量理解正確率、回憶或決策。

拿到任何一條圖表規則，先問三個問題。第一，它引用的研究量的是人腦機制，還是讀過圖之後的理解。第二，研究有沒有把合規版與違規版拿來對照，還是只問你覺得煩不煩。第三，它量的是喜好、惱怒、認得出違規，還是理解與記憶。如果只有機制加上現況調查，就把它記成「從理論推」，不要記成「實驗證明」。這個判斷方法和系列其他篇是同一把尺。例如[被點開、被記住、被看懂是三件事](/posts/design/2026-12-10-infographic-click-remember-understand)把回憶、理解、行為分開量。

## 今晚就能做的動作

挑一張你下週要放進簡報或文章的圖，花十分鐘檢查最常出問題的幾個原則：

1. **先改三處最常出問題的地方。** 圈出圖上每一個顏色、大小、字體或排列的變化，問它有沒有對應到不同的資訊（資訊變化）。把最醒目的視覺差異留給你要讀者先看到的重點（顯著性）。把需要查圖例才看懂的標籤改成直接放在線或長條旁邊（容量有限、知覺組織）。Kosslyn 2012 最常被違反的原則與最影響辨識的推論，都落在這幾處。
2. **找一位沒看過這張圖的人，給他三十秒。** 只問：「這張圖想說什麼？哪裡你需要回頭找或猜？」不要問「你覺得專不專業？」也不要考他「這張圖違反哪條原則？」2012 年的研究顯示，一般人認得出哪裡怪，卻常說不出違反哪一條。你要測的是理解，不是原則辨識。
3. **在草稿旁寫一行證據標籤。** 例如「直接標註：從工作記憶推的，2021 年綜述支持」或「這個配色：機制推論，還沒用讀者測過」。寫下來的目的是提醒自己：哪些地方可以放心照做，哪些地方今晚先別當成定論。

## 參考資料

- Kosslyn, S. M. (2006). *Graph Design for the Eye and Mind*. Oxford University Press. [牛津學術書籍頁](https://academic.oup.com/book/11432)（全書未公開，本篇未讀全文）
- Kosslyn, S. M., Kievit, R. A., Russell, A. G., & Shephard, J. M. (2012). [PowerPoint® presentation flaws and failures: A psychological analysis](https://www.frontiersin.org/journals/psychology/articles/10.3389/fpsyg.2012.00230/full). *Frontiers in Psychology*, 3, 230. [PMC 版本](https://pmc.ncbi.nlm.nih.gov/articles/PMC3398435/)
- Chabris, C. F., & Kosslyn, S. M. (2005). [Representational Correspondence as a Basic Principle of Diagram Design](https://www.chabris.com/Chabris2005a.pdf). In *Knowledge and Information Visualization*, LNCS 3426, pp. 36–57. Springer.
- Civil Statistician. (2012, November). [Graph Design for the Eye and Mind, Stephen Kosslyn](https://civilstat.com/2012/11/graph-design-for-the-eye-and-mind-stephen-kosslyn/).
- Clay, R. A. (2009, March). [The art of graphics](https://www.apa.org/gradpsych/2009/03/graphics). *gradPSYCH*, American Psychological Association.
- Franconeri, S. L., Padilla, L. M., Shah, P., Zacks, J. M., & Hullman, J. (2021). [The Science of Visual Data Communication: What Works](https://faculty.sites.iastate.edu/tesfatsi/archive/tesfatsi/ScienceOfVisualDataCommunication.FranconeriEtAl2021.pdf). *Psychological Science in the Public Interest*.
- Ajani, K., Lee, E., Xiong, C., Knaflic, C. N., Kemper, W., & Franconeri, S. (2021). [Declutter and Focus: Empirically Evaluating Design Guidelines for Effective Data Communication](https://par.nsf.gov/servlets/purl/10350268). *IEEE Transactions on Visualization and Computer Graphics*.
- Arunkumar, A., Padilla, L., & Bryan, C. (2025). [Lost in Translation: How Does Bilingualism Shape Reader Preferences for Annotated Charts?](https://arxiv.org/abs/2503.14965). CHI '25.

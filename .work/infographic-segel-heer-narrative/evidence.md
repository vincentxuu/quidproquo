# evidence：Segel & Heer 2010〈Narrative Visualization: Telling Stories with Data〉導讀

工具紀錄：論文 PDF 用 curl 下載＋pdftotext 全文讀完；Boy 2015 HAL PDF：Groundlane web_fetch 回傳 PDF 原始位元組（無法解析）、document_parse 連線中斷 → 改 Exa web_fetch_exa 讀完全文（toolDegradation）。

## Segel & Heer 2010（IEEE TVCG 16(6):1139–1148，InfoVis 2010；Stanford）
來源：http://vis.stanford.edu/files/2010-Narrative-InfoVis.pdf（全文 10 頁含附錄讀完）
- 稿件收件 2010-03-31，接受 2010-08-01。作者 Edward Segel、Jeffrey Heer，Stanford。
- 背景：工具多為探索分析，"provide scant support for crafting stories with analysis results"。"Stories in text and film typically present a set of events in a tightly controlled progression... they can also be interactive, inviting verification, new questions, and alternative explanations."
- 方法："We take an empirical approach, analyzing visualizations"；五個案例研究＋58 例設計空間（Fig. 7）。來源：線上新聞 71%、商業 20%、視覺化研究 9%（原文 "online journalism (71%), business (20%), and visualization research (9%)"）。主要來源 NYT、Guardian、FT、WaPo、Slate；部落格 Flowing Data 等。從較大池子依標準抽樣："we do not claim that our sample is exhaustive"；"some inevitable subjectivity when imposing a taxonomy"；affinity diagramming 反覆歸類。
- 自承限制："By focusing on the graphical and interactive elements... our approach gives less attention to the cognitive and emotional experience of the reader." 討論："we must acknowledge that we are not experts in the study of narrative"；未來研究 "focus squarely on readers' experiences"。開放問題原句："what mix of author-driven and reader-driven elements is best for different purposes? ... How critical is it to provide either explicit instruction or tacit tutorials ...? Will these elements become less necessary as viewers become more accustomed"。
- 案例 3.1 NYT Barry Bonds〈Steroids or Not〉：海報式分區＋顏色/順序一致（Aaron 黑、Ruth 綠、Bonds 紅）；不規定順序，靠突顯與箭頭/陰影路徑引導。
- 案例 3.2 NYT〈Budget Forecasts, Compared With Reality〉：投影片＋進度條；文字 "80% of deficit forecasts have been too optimistic"；中途出現時間滑桿，第 5 張文字請讀者自己拉 → "interactive slideshow that uses single-frame interactivity"；"tacit tutorial"；比擬 martini glass（引 Buttry）。
- 案例 3.3 FT〈Afghanistan: Behind the Front Line〉：四個分頁、同一張地圖不同色相；批評 "the overall structure does not sufficiently guide the viewer"；"a general audience would be better served by replacing the vast quantity of information with memorable factoids"。
- 案例 3.4 Gapminder Human Development Trends：checklist 結構、兩層進度條、分段動畫轉場（直方圖→散布圖）；"Zooming in below the poverty line" 預告；互動是故事延續 "Use the timebar to see people in Asia moving out of poverty"。
- 案例 3.5 Minnesota Employment Explorer（MPR＋Berkeley，2008-07）：社交註解；"the visualization largely failed in this goal. A total of 23 people submitted 62 comments, with 25 of these comments being posted by the producers"；多數留言者非明州居民；放在頁面下方（below-the-fold）、無 tacit tutorial、資料只到 2007 而專題講 2008；結論 "it may be more fruitful to first annotate stories with data"（而非讓讀者用故事註解資料）。
- 設計空間三分：genre；visual narrative tactics（visual structuring／highlighting／transition guidance）；narrative structure tactics（ordering：linear／random access／user-directed；interactivity；messaging）。
- 三個觀察：(1) ordering 聚類對應類型；(2) 互動設計一致：hover、有限互動、明示說明、導覽鈕；"tacit tutorials" 與 "stimulating default views" 少用；(3) 敘事訊息（重複重點、導言、結尾總結）少用，"interactive graphs do not include sufficient commentary"；投影片與影片較常用。
- 七型原句："magazine style, annotated chart, partitioned poster, flow chart, comic strip, slide show, and film/video/animation"；差別在 "(a) the number of frames... and (b) the ordering"；"These genres are not mutually exclusive"。Bonds = Partitioned Poster＋Flow Chart；Budget、Gapminder = Annotated Graph within Slide Show。
- 類型選擇："there will be no 'right answer' a priori"；"it is not obvious whether students might learn best from a Slide Show or a Video or even a Comic Strip"。
- 取捨："Messaging might clarify visual elements but produce clutter. Interactivity might engage the user but detract from the author's intended message."
- Table 1：Author-driven = linear ordering、heavy messaging、no interactivity；Reader-driven = no prescribed ordering、no messaging、free interactivity。作者主導適合 "storytelling or efficient communication"；讀者主導適合 "data diagnostics, pattern discovery, and hypothesis formation"。"All the interactive examples in our dataset use a mix"。
- 三種混合結構：Martini Glass（先作者主導，再開放；"This structure is the most common across the interactive visualizations we examined"）；Interactive Slideshow（每張內互動，較平衡；適合複雜資料與複雜敘事）；Drill-Down Story（主題→讀者選實例看細節，例 NYT Bear Markets、WaPo 北韓監獄地圖；仍需大量撰寫）。
- 討論："data stories appear to be most effective when they have constrained interaction at various checkpoints within a narrative" ——這是從例子概括，非實驗。
- 未充分利用：magazine style 在互動很少；flowchart、comics、videos 少互動；建議把 martini glass 編進文字報導（靜態圖→內嵌互動、文中連結設定參數→文末開放探索）。
- 未來：讀者掃讀行為（Garcia & Stark "to give readers material that is worthy of their scan..."）；"hard leads" vs 懸念式開頭。
- 本文無讀者實驗：全文沒有任何受試者測量（Minnesota 只有留言數）。

## Boy, Détienne, Fekete 2015（CHI 2015, DOI 10.1145/2702123.2702452）
來源：https://inria.hal.science/hal-01133595/file/paper1717.pdf（Exa 讀全文）
- 三個網站田野實驗，受試者間：新連線交替分配 ST（前面加 'story'＝作者主導投影片＋stepper，之後開放 Explore 區，"similarly to the Martini Glass structure"）vs no-ST（只有 Explore）。發布在 visualizing.org（視覺化圈）與法國 Mediapart（新聞讀者）。
- 案例 1 CO2 Pollution Explorer：約 4,000 連線，過濾後 2,975 sessions（新聞讀者 1,270、視覺化圈 1,705）。故事 5 節＋Explore，共 269 字。
- 結果（新聞讀者）：跳出率 ST 19.2%、no-ST 14.6%；整頁時間 ST 幾何平均 123.8 s vs 101.6 s（ST 較長）；有意義互動總數 42.7 vs 43.7 無差；ST 中 71.7% 看完六節，但依順序看的只有 130/367（35.4%）；Explore 區時間 no-ST 約兩倍（108.8 s vs 54 s）；no-ST 的互動與語意操作（除 connect）都較多；幾乎沒人用 filter。
- 讀速推算：故事區約 78 s／269 字 ≈ 207 wpm，作者推定有讀。
- 作者列可能原因 P1–P6（stepper 不明、故事給太多洞見、不會提問、沒訓練互動、資料不夠豐富、互動太有限），在案例 2、3 修正：加說明、從特定角度講留空間、Explore 加問題、粗體操作說明、資料豐富度兩種。
- 案例 2 Economic Return on Education（1,178 sessions）、案例 3 Nuclear Power Grid（160 sessions）：整頁與 Explore 假設都未成立（簡單版 H1.2 例外，CI 很寬）；依序看完 40.9%、41.5%。
- 結論原句："augmenting exploratory information visualizations with initial narrative visualization techniques and storytelling does not help engage users in exploration"；但 "it does not mean that visitors in the ST version retrieved less information... our results simply do not account for this"。量的是行為（互動、時間），沒量理解。
- 作者自承可能因網路注意力有限："if they read through an introductory narrative component, they will not spend extra time exploring"。

## IEEE VIS Test-of-Time
- https://ieeevis.org/year/2026/info/history/test-of-time-awards/ ：「10-Years InfoVis Test-of-Time Award — Edward Segel, Jeffrey Heer, Narrative Visualization: Telling Stories with Data (Awarded at: VIS 2020) 10.1109/TVCG.2010.179」。

## Sarma & Kay〈Tell don't just show〉（Michigan；作者網站 PDF，IEEE 版式研究稿；OpenAlex 只找到 2018 Deep Blue 學位論文版，沒有正式期刊／會議版）
來源：https://abhsarma.github.io/pubs/MTOP2018.pdf（curl＋pdftotext 全文讀完）
- 2×2：explanatory narrative（文字訊息＋作者規定步驟）× exploratory interactivity。四張專業作品改作 16 版（Gun deaths 點陣、Carbon clock 捲動、Measles 模擬、Health care）。Nar+Int 版採 Martini-glass："consisting of a narrative section, which used either scrolling or steppers ... followed by an exploratory interactive section"。
- MTurk，受試者間，每人一張圖、看完不能回頭答 10 題是非題（recall of factual knowledge）；預先登記（AsPredicted）；389 份回應，排除後 83/86/95/80；平均約 8 分鐘；答對每題加 0.2 美元。
- 結果：敘事 +10 個百分點（95% CI 6.1–14.3），"equivalent to answering one more question correctly"；探索互動 +2.3（−1.4–6.0）"likely has little practical effect"。互動次數與答對率幾乎無相關；時間有弱正相關。
- 討論：互動實作成本高，"may not be worth the likely small gains"；但互動可能有透明、信任價值（Aisch）；建議用主動學習型互動（You Draw It）。
- 限制：只量記憶（Bloom 最低層），不量讀者自己發現的東西。
- 2018 學位論文版摘要寫 11 題、+8.4 個百分點（Deep Blue），與研究稿版本數字不同；正文用研究稿版本並說明是研究稿。

## Shao et al. 2024（CHI '24, DOI 10.1145/3613904.3643022；arXiv 2402.12634v2）
來源：https://arxiv.org/pdf/2402.12634v2（全文讀主要章節：方法、結果、限制）
- 「data story」＝單張圖加：解說式標題、文字註解、資料點註解、顏色強調（依 Knaflic 等），即 Segel & Heer 的 annotated chart＋messaging，不是多畫面結構。
- 103 人（Prolific，110 回收 9 無效）、受試者內：3 張一般圖＋3 張故事版（另一組對調），每張 4 題選擇題（2 檢索、2 理解；理解分單一重點／多重點）。資料：Our World in Data 氣候。40 分鐘，AUD 14。
- 整體答對率中位數 0.889 vs 0.667（p<.0001, r=.33）；整體時間無差（34.6 vs 32.6 s, p=.85）。
- 檢索題時間故事版反而較長（31.9 vs 26.3 s，校正後不顯著）；單一重點理解題時間短約 4 秒（25.2 vs 29.4 s, p=.028, r=.187）；多重點時間無差。
- 答對率：檢索 +0.15、理解 +0.19；單一重點 +0.22（r=.295）、多重點 +0.15（r=.186）。
- 摘要寫「improve the efficiency of comprehension tasks」，但細部只有單一重點題時間顯著，理解題整體時間 p=.086 不顯著 → 正文只寫「單一重點題較快」。
- 好處與視覺化素養無關。限制：6 組圖、只英文、線上、偏美洲受試者、只測 Bloom 前兩層。

## McKenna et al. 2017（EuroVis／CGF 36(3)）
來源：https://sci.utah.edu/~vdl/papers/2017_eurovis_narrative-flow.pdf（全文讀研究章節與討論）
- 80 個作品歸納 7 個 flow-factors；兩個探索研究（8 人、10 人）＋MTurk 240 人。
- 群眾研究四條件：純文字、文字＋靜態圖、stepper（動畫轉場、按鈕、進度元件）、scroller（原作）；每人看兩章兩種條件，自陳投入量表 14 題。
- 有圖 > 純文字、動畫 > 靜態（投入）；"Regarding the stepper versus scroller debate, we did not find a significant difference in engagement"；理解五題平均 4/5，"We did not find any major differences in comprehension across condition pairs"。很多人兩者無偏好。
- 作者明說 Segel & Heer 的框架不足以描述 scroller 差異："Simply calling either story a stepper or a scroller, or one of Segel and Heer's genres, would fail to capture many of the subtle and novel factors"。

## Zhi, Ottley, Metoyer 2019（EuroVis／CGF 38(3):675–685）
來源：https://visualdata.wustl.edu/files/linking.pdf（全文讀方法、結果、限制）
- NYT〈Immigrants From Banned Nations〉改成兩種版面 × 有無文圖連動（hover 句子→圖中元素亮起）；直式（"maps to 'magazine style'"）vs 投影片（左文右圖、按鈕翻頁）；"two of the seven basic genres ... [SH10]"。
- MTurk 180 人受試者間。理解 5 題、回憶 3 題，用 IES（時間÷正確率，越高越差）。
- 作者結論：投影片理解較好（t=3.6, p<.01）；回憶只在有連動時投影片較好；連動提升自陳投入；投影片與連動較受偏好。
- 注意：文中報的平均數（投影片 M=533、直式 M=398；回憶 連動下 直式 97、投影片 139）若照 IES 定義是投影片較差，與作者文字結論方向相反，疑似欄位對調。正文只寫作者結論並提醒單一作品、數字欄位對不上。
- 限制原句："our study results are presently applicable only to the narrative visualization used"；"it's also possible that users are less likely to get to the end of an article in the slideshow layout"。

## Hullman et al. 2013（TVCG, InfoVis 2013）
來源：https://users.eecs.northwestern.edu/~jhullman/story_sequence_infovis_final.pdf（全文讀研究章節）
- 42 件專業線性（投影片式）作品質性分析；轉場成本＝相鄰兩圖變了幾個維度。
- 研究一：MTurk 143 人 875 trials，選「哪張該接在後面」：成本 1 明顯優於 2、3；類型偏好 Temporal > (Dimension | Measure) > Granularity。
- 研究二：82 名碩士生（有效 73），平行結構：記順序顯著較好 F(3,69)=5.59, p=.002；理解題 between p=.12、within p=.57 不顯著；易懂自評 p=.21。

## Wang et al. 2019（CHI 2019, DOI 10.1145/3290605.3300483）
來源：https://www.pure.ed.ac.uk/ws/files/78946952/Data_Comics_Study_CHI_2019_2_.pdf
- 實驗室 36 人，三個故事×三種形式（漫畫／資訊圖／圖文）；漫畫平均正確 .70 vs 資訊圖、圖文都 .57（p<.006），"23% more accurate"。另有街頭觀察研究。

## Liem, Perin, Wood 2020（CGF 39(3):277–289, DOI 10.1111/cgf.13980）
來源：http://charlesperin.net/publis/2020_CGF_structure_empathy.pdf（作者 PDF，讀方法、結果、限制）
- 英國移民資料；三條件：個人敘事（同理）、結構化敘事（第三人稱、六段主題、每段先問再答、進度條可回頭，最後轉入互動流向地圖）、純探索地圖（對照）。Prolific 各 300 人、兩個受試者間實驗（實驗一有前測、實驗二只後測）。
- 摘要："Although we found some differences between conditions, the effects on people's attitudes are smaller than we expected."
- 實驗一：兩種敘事都讓「威脅感」小幅下降，點估計 < 2%。實驗二：結構化組的威脅感反而比其他兩組高約 10%（反向效果）；預登假設都不成立。

## 工具鏈紀錄（toolDegradation）
- Groundlane web_fetch（HAL Boy PDF）：回原始 PDF 位元組，不可讀。
- Groundlane document_parse（同 URL）：上游串流中斷。
- Exa web_fetch_exa：成功，offset 0 與 39587 兩段讀完全文。
- curl（HAL、City 典藏 URL）：回 HTML 而非 PDF；Liem 改取作者站 charlesperin.net 的 PDF。
- 其餘 PDF：curl＋pdftotext 本機讀全文。
- 引用核對：pdftotext 計數 Liem 2020 全文無「Segel」→ 正文改「多數後續研究都引用了它」。

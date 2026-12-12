# 查證紀錄：資料視覺化宣言怎麼讀（2026-12-12）

## 工具鏈
- Groundlane web_fetch（ToolSearch 載入）讀：Victor Explorable Explanations（含 2024 postscript）、Lupi PRINT 2017、Meeks Experfy 2019 轉載。

## Victor, Explorable Explanations（worrydream，2011-03-10；postscript 2024-02）全文讀完
- 開頭：active reader "asks questions, considers alternatives, questions assumptions, and even questions the trustworthiness of the author"。
- 目標："People currently think of text as information to be consumed. I want text to be used as an environment to think in."
- 三個點子：reactive document（Prop 21 州立公園車輛牌照費 $18；Ten Brighter Ideas；Tangle）、explorable example（digital filter，Fc/Q；發現作者的 Fc 公式是近似）、contextual information（加州風電，滑鼠移到字上按 W 查維基，發現德州、愛荷華已超前）。
- "the interactivity itself is not really the point"；"the explorable is integrated with the explanation"；"Most interactive widgets dump the user in a sandbox ... Those are not explanations."；"the author holds up their end of the conversation"。
- Transparency：reactive document 要作者公開模型；"perhaps readers will learn to be skeptical of non-explorable arguments"（作者用 perhaps，推測語氣）。
- curiosity and laziness：讀者在好奇與懶之間權衡（"I believe"，主張無資料）。
- 三步：Examples、Tools、Culture（"How do we make readers demand explorable explanations, and reject static text?"）。
- 全文無任何使用者測試、數據。
- 2024 postscript："It has now been applied so broadly that it seems to mean 'any article with interactive pictures'"；"almost all of these articles are pedagogical, and that's not really what I was going for here"；原意 "a written argument whose assertions are backed by explorable computational models, whose facts, assumptions, and calculations are all visible and editable"；"The reader's role is not to believe, but to critically evaluate, rebut ... The reader rebuts by modifying the models."；已放棄螢幕，轉 Dynamicland。

## Lupi, Data Humanism（PRINT，2017-01-30）全文讀完
- 副標 "We've reached peak infographics. Are you ready for what comes next?"
- 第一波 "ridden by many in a superficial way"；"the false claim that a couple of pictograms and a few big numbers have the innate power to 'simplify complexity.'"
- 也肯定 first wave "successful in making others more familiar with new terms and visual languages"。
- 四節：Embrace Complexity／Move Beyond Standards／Sneak Context In (Always)／Remember That Data is Flawed (As We Are)。
- "Dense and unconventional data visualizations promote slowness"；"If we can create visuals that encourage careful reading and personal engagement, people will find more and more real value in data"（條件句，無資料）。
- 例子：Accurat × Corriere della Sera 週日文化副刊（La Lettura）兩年多合作，nonlinear storytelling；Dear Data（與 Posavec 一年手繪明信片，52 週；第一週主題：一週看幾次時間）。注意 PRINT 原文寫 "Beginning Sept. 1, 2004"，應是 2014（Dear Data 2014–2015），正文不寫年份起日。
- Move Beyond Standards：反對 BI 工具「載入資料、選建議圖、幾下完成」；她先離開螢幕手繪 "I draw with data in my mind, but with no data in my pen"。
- "'Data-driven' doesn't mean 'unmistakably true,' and it never did."；要畫出不確定性、可能的錯誤。
- 全文無實驗、無讀者資料；證據型態為作品案例。

## Meeks, Third Wave Data Visualization（Experfy 2019-02-15 轉載；2018 Tapestry keynote 文字版）全文讀完
- 第一波 Clarity：以 Tufte 為中心，"clarity, simplicity and direct 1-to-1 mapping"；中性色＋一個強調色、標籤、自然語言標題；"chart-as-sentence"。
- 第二波 Systems：Wilkinson《The Grammar of Graphics》；D3、ggplot 等；"a proliferation of tools and libraries ... but a concurrent rise in hideous graphics posing as charts."；引 Wilkinson "This system is capable of producing some hideous graphics... cannot produce a meaningless graphic"；Meeks 反駁 "if you produce hideous charts that means they are illegible and that means they are meaningless."
- 第三波 Convergence：notebook、dashboard、長篇故事匯流。
- "We currently evaluate and celebrate data visualization that is designed and optimized for a single visit ... we need to also promote and evaluate ... designed and optimized for multiple visits."
- "We also don't know how to evaluate appeal"（beeswarm 的圓）。
- 批評「重做才算批評」模式（Cairo、Viégas & Wattenberg）太貴。
- Netflix 經驗：內部用圖片、gif、俏皮配色吸引使用者；"While the general prohibition against chartjunk is a good rule, like all things it can be applied too strictly."
- 證據型態：作者經驗＋自辦年度調查（2018 survey 設計相關結果圖）；分期本身無資料。

## Makulec & Meeks, The 4th Wave: A Changing World（Nightingale，2025-02-11）全文讀完
- 回顧三波：clarity／systems／convergence，2018 Tapestry keynote 提出。
- 第一波段落："Research has validated some of these principles, like how a declutter and focus approach to chart design makes the key takeaways in charts more memorable"，連到 Ajani 2021 PDF。對照站內已上線〈讓重點跳出來〉：Ajani 只去雜訊與雜亂版無顯著差別；去雜訊＋聚焦才提高寫出目標結論的機率。→ 4th Wave 把兩條合成一條引用，「去雜訊」那半沒有被驗證。
- DVS 2019 年 2 月成立，種子在 Tapestry。
- AI：GenAI 讓新手用程式畫圖更容易；引 The Pudding 2024 測 Claude "don't make passing grades for creating engaging final products"。
- 第四波：democratization；"Who created the chart, including if AI played a supporting or leading role, will be an even more important question"；五個 tenets：shared language、non-traditional forms、engendering trust、embracing complexity、contextual literacy and ethics。
- "It will not be enough to make good charts. We need to make good readers."
- 無新資料；證據型態：作者觀察＋引用。

## Bostock, Visualizing Algorithms（bost.ocks.org，2014）讀開頭、Sorting 段、Using Vision to Think、Related Work
- "there is no primary dataset. Instead there are logical rules"；"visualization is more than a tool for finding patterns in data"。
- 同一演算法三種畫法："Animations are fun to watch, but static visualizations allow close inspection without being rushed."
- 白箱視覺化："greatest potential to explain, but also the highest burden on the reader"。
- NYT rent vs buy calculator（與 Shan Carter、Archie Tse），約二十個輸入參數；"if the calculator is a black box, then readers can't see how sensitive their answer is to small changes"；每個變數一張圖加滑桿，斜率＝影響大小。→ Victor reactive document 在新聞上的實作。
- Related Work 自述受 Victor〈Inventing on Principle〉〈Ladder of Abstraction〉啟發。
- 無讀者測試。

## Distill Hiatus（2021-07-02）讀相關段
- "the primary bottleneck is the amount of effort it takes to produce these articles and the unusual combination of scientific and design expertise required."
- 早期文章 editors 提供 "more than 50 hours of help"；志工 burnout；一年停刊 "may be extended indefinitely"。

## Lo, Cao, Yang, Qu 2023, Why Change My Design（IEEE TVCG，doi 10.1109/TVCG.2023.3327155；arXiv 2309.01445）PDF 全文（curl＋pdftotext）
- 從書（Huff、Tufte、Cairo、Monmonier 等六本）、網路文章、設計工作坊整理出六種解說方式；實驗用 Short Text、Highlighting、Annotation、Correction、Explorable Explanations（滑桿、單選鈕，例如拉 y 軸起點、轉 3D 圓餅傾斜角）。
- 五種問題：長條圖截斷 y 軸、折線圖軸範圍過大、類別變數畫成折線、面量圖用彩虹色表示連續變數、3D 圓餅。真實資料。
- 實驗一（學習）：5 組 × 25 人＝125，Prolific；組別：(1) 文字 (2) 文字＋強調 (3) 文字＋標註 (4) 文字＋修正版 (5) 文字＋修正版＋explorable。前測 30 張圖判斷誤導／正確，讀 5 則解說，後測另 30 張。**沒有不看解說的對照組**。
  - 中位數 19/30（63.3%）→ 27/30（90%），F(1,248)=288, p<0.0001。
  - 前測傾向判「正確」（10.8：17.4），後測 15.1：14.4。
  - 組 5 只比組 3 顯著好（p=0.008），其他無差；H1.2 不成立。
- 實驗二（說服）：另 125 人；15 對圖選較好的；選錯的再看解說，接受或拒絕修正。基準＝只給修正版。接受率 >60%；組別無顯著差（"We cannot conclude that Explorable Explanations has a stronger persuasive power"）。軸範圍與誤用折線兩題樣本太少被排除。
  - 拒絕理由：截斷軸 58/186 拒絕，其中 79.3%（46 人次）說不截斷長條太像、難比；彩虹色 61/138 拒絕，90.2% 說單色階難分；3D 圓餅 63/175 拒絕，41.3% 為美觀、34.9% 說有標數字。
- 討論："It remains an open question: Is text explanation alone enough to explain misleading visualizations? We must admit that we did not find evidence to reject this idea."；"the design space of Explorable Explanations is much larger and highly dependent on the explanation authors' creativity"。
- SGL（主觀圖表素養量表）與辨識誤導圖幾乎無相關（0<r<0.2）。

## Zhao, Michal, Thain, Subramonyam 2025, Thinking Like a Scientist（arXiv 2507.21090，Stanford／U Michigan-Flint／Google Research）PDF 全文
- 預註冊 OSF F86GA；Prolific，美國成人；招募 n=612，有效 605（摘要）；每主題每組約 49–51 人。
- 四篇 Google PAIR AI Explorables：Fill in the blank（LLM）、Measuring Diversity、Measuring Fairness、Datasets Have Worldviews。
- 三組：Explorable（互動網頁）、Static（同內容 PDF，拿掉互動）、Basic Control（不教，直接後測）。
- 測量：AI Incident Database 情境選擇題（找問題、提解法）＋18 題自評 AI 素養（Meta AI Literacy Scale）；後測加三題非目標主題（遷移）。
- 組內前後測：Worldview「找問題」Static 0.37→0.70（p<0.001）；Explorable 0.46→0.65（p=0.01）。Diversity「提解法」Explorable 0.65→0.86，Static 0.62→0.74（p=0.05）。LLM 主題三組都有部分退步。Basic Control 在 Worldview 整體也從 0.46→0.58（p=0.047）。
- 迴歸（控制前測）：Static β=−0.01, p=.642；Basic β=−0.04, p=.127 → 組間無顯著差。Discussion："Although we did not observe statistically significant differences between conditions"。
- 遷移迴歸：Static vs Explorable 無差（p=.19）；Basic 顯著較低（β=−0.14, p=.001）。
- 互動次數與進步：多數弱或不顯著；"raw engagement metrics (e.g., scrolling) were not predictive of performance"；"more engagement alone does not guarantee learning"。
- 摘要寫 "interactive simulations effectively enhance AI literacy across topics, supporting greater knowledge transfer" → 正文迴歸只支持「至少和靜態一樣」與「比不教好」，不支持「比靜態好」。
- 限制：自選線上樣本；只量短期；互動指標只有捲動與點擊。

## 其他連結
- NYT〈Is It Better to Rent or Buy?〉（2014-05-22，byline Mike Bostock, Shan Carter, Archie Tse）：Groundlane web_fetch 200；頁面「How to Read the Charts: ... factors that have steep slopes have a large impact」。check:links 的 403 是擋機器人。參考資料標題原誤寫為 Buy or Rent，已改。
- Dear Data 官網：Groundlane web_fetch 200，"a year-long, analog data drawing project by Giorgia Lupi and Stefanie Posavec"。
- Ajani 2021 細節沿用站內已上線〈讓重點跳出來〉（該篇審稿已讀全文），本篇只引一句結論。
- Boy 2017、Morais 2021 沿用站內〈插畫、隱喻與主視覺〉與 seg-B ✅ 筆記，本篇只引一句結論。
- check:links：15 條外部連結無壞連結。

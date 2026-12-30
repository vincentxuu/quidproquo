# evidence：Gigerenzer《Risk Savvy》（機率陷阱）二手材料導讀（order 47）

查核日：2026-12-18～19。抓取工具：Groundlane web_search（候選來源）、curl＋pdftotext（MPIB／PMC／出版社頁／書評），Europe PMC REST（摘要）。Groundlane web_search 有一次中途被系統中斷，之後改短 timeout 與 curl 續抓；未使用 Groundlane web_fetch。全文快照在 session scratchpad，未入 repo。

## 材料範圍

沒有讀《Risk Savvy》全書，也沒有使用 archive.org 借閱本、通路試閱或任何非授權全文。依據：
1. 出版社 Penguin Random House 第 1 章與第 2 章開頭的官方試閱（`textExcerpt`，5 萬字元）與書介。
2. 兩篇公開書評：Jason Collins（2014-09-10）、Gene Ng／泛科學（2015-07-21）。
3. 作者本人公開的期刊論文：Gigerenzer & Edwards 2003（BMJ，PMC 全文）、Galesic, Gigerenzer & Straubinger 2009（MDM，MPIB PDF 全文）、Galesic, Garcia-Retamero & Gigerenzer 2009（Health Psychology，站內 order 46 evidence 已讀全文）、Gigerenzer 2015（Review of Philosophy and Psychology，PMC 全文摘要＋前言）。
4. 重做與反駁的原始論文：Pighin et al. 2016（MDM，只有公開摘要）、McDowell, Galesic & Gigerenzer 2018（MDM，MPIB PDF 全文）、Nagaya & Shimizu 2024（Acta Psychologica，只有公開摘要）。

## 來源表

| # | 來源 | 年份 | 類型 | 讀取 | 網址 |
|---|---|---|---|---|---|
| 1 | Gigerenzer《Risk Savvy: How to Make Good Decisions》官方試閱（第 1–2 章）與書介 | 2014 | 作者正文（出版社官方試閱） | ✅ 全試閱讀過（50,186 字元） | https://www.penguinrandomhouse.com/books/309675/risk-savvy-by-gerd-gigerenzer |
| 2 | Gigerenzer & Edwards, Simple tools for understanding risks: from innumeracy to insight, BMJ 327:741–744 | 2003 | 作者主張＋既有實驗回顧 | ✅ PMC 全文 | https://pmc.ncbi.nlm.nih.gov/articles/PMC200816/ |
| 3 | Galesic, Gigerenzer & Straubinger, Natural Frequencies Help Older Adults and People with Low Numeracy to Evaluate Medical Screening Tests, MDM 29(3):368–371 | 2009 | 實證（實驗） | ✅ 全文 PDF | http://library.mpib-berlin.mpg.de/ft/mg/MG_Natural_2009.pdf |
| 4 | Galesic, Garcia-Retamero & Gigerenzer, Using Icon Arrays to Communicate Medical Risks, Health Psychology 28(2) | 2009 | 實證（實驗） | ✅（站內 order 46 evidence 已讀；本篇只引一句並連站內） | https://pure.mpg.de/rest/items/item_2099767_4/component/file_2562291/content |
| 5 | Pighin, Gonzalez, Savadori & Girotto, Natural Frequencies Do Not Foster Public Understanding of Medical Test Results, MDM 36(6):686–691 | 2016 | 實證（重做）＋作者主張 | 🟡 只有 PubMed／Europe PMC 摘要；Sage 付費，無 OA 版本（研究筆記也標 🟡） | https://doi.org/10.1177/0272989X16640785 |
| 6 | McDowell, Galesic & Gigerenzer, Natural Frequencies Do Foster Public Understanding of Medical Tests: Comment on Pighin, Gonzalez, Savadori, and Girotto (2016), MDM 38(3):390–399 | 2018 | 反駁＋二次分析（實證） | ✅ 全文 PDF（MPIB） | https://pure.mpg.de/rest/items/item_2587891_9/component/file_3565904/content |
| 7 | Nagaya & Shimizu, Probability overestimation induced by icon arrays, Acta Psychologica 248:104352 | 2024 | 實證（兩個實驗） | 🟡 只有 Europe PMC／PubMed 摘要；Elsevier 付費，無 PMC 版 | https://doi.org/10.1016/j.actpsy.2024.104352 |
| 8 | Gigerenzer, On the Supposed Evidence for Libertarian Paternalism, Review of Philosophy and Psychology 6 | 2015 | 作者主張（學術評論） | ✅ PMC 前言＋摘要文字（全文 XML 只抓到 10,483 字元，為開放前言部分） | https://pmc.ncbi.nlm.nih.gov/articles/PMC4512281/ |
| 9 | Collins, J., Gerd Gigerenzer's Risk Savvy: How to Make Good Decisions（書評） | 2014 | 書評（二手） | ✅ 全文 | https://blog.jcx.au/posts/nudging-citizens-to-be-risk-savvy |
| 10 | Gene Ng（泛科學），【Gene思書齋】機率陷阱的風險（書評） | 2015 | 書評（二手；中文版書訊） | ✅ 全文 | https://pansci.asia/archives/82151 |
| 11 | 商周出版《機率陷阱》書訊（bookslick 轉錄＋天瓏書店頁） | 2015 | 書目 | ✅ 搜尋結果頁 snippet（出版社、出版日 2015/02/11、譯者廖育琳等）；天瓏頁被 Cloudflare 擋未能開 | https://www.tenlong.com.tw/products/9789862727409 |

未採用的抓取：THE 書評（JS challenge）、Guardian 書評（403）、Constantinides 書評（429）、gg2007.pdf（30 MB 掃描影像版，pdftotext 無文字層；不引用）。Gigerenzer et al. 2005 降雨機率論文已由站內 order 46 evidence 讀過，本篇不重複細節，只經書試閱與 2003 BMJ 講「參照群體」。

## 各子題發現

### A. 這本書的核心主張（書主張，需兩份獨立來源）

- 出版社官方試閱（作者原句）：
  - "People aren't stupid. The problem is that our educational system has an amazing blind spot concerning risk literacy. We teach our children the mathematics of certainty—geometry and trigonometry—but not the mathematics of uncertainty, statistical thinking."
  - "People are said to be irrational slaves to our whims and appetites ... Popular books rehearse this message, portraying Homo sapiens as 'predictably irrational' and in need of 'nudges' into behaving sensibly by the few sane people on earth. ... My story is different."
  - "Always ask for the reference class: Percent of what?"
  - "• RISK: If risks are known, good decisions require logic and statistical thinking. • UNCERTAINTY: If some risks are unknown, good decisions also require intuition and smart rules of thumb."
  - 避孕藥恐慌例：每 7,000 人從 1 人血栓增為 2 人＝相對風險增加 100%，多數人若看到絕對風險不會恐慌。
  - "Similarly, different formats such as bar charts and population crowd figures could be used. ... Pictorial representations of risk are not immune to manipulation either."（2003 BMJ 另一句）
  - 自述寫書目的："Everyone can learn to deal with risk and uncertainty."／"risk-savvy citizens" 不在危機後的清單裡。
- 獨立來源 1：Jason Collins 2014 書評——"Gigerenzer's contribution ... show that if presented in natural frequencies (i.e. tell people about the statistics as proportions of, say, 1,000 people), people are better able to understand the actual risks"；"He advocates risk literacy programs in school"；亦批評 "Gigerenzer's ongoing war against nudges ... despite his recommendations falling into the nudge category themselves"、heuristics 段 "built on anecdote and weak examples"（survivorship bias）。
- 獨立來源 2：泛科學 Gene Ng 2015 書評——中文書名《機率陷阱》；「許多專家，包括醫生、律師、財務顧問與政府官員，常常比我們想像中更容易誤解統計數字」；「他認為徹底解決問題的方法是教育，就是在中小學教育就加入統計相關課程」；「最獨到之處，是讓我們學會『自然頻率』」；「要問絕對風險是多少」。
- 作者後續公開文章：Gigerenzer 2015 摘要——"the claim that we are hardly educable lacks evidence and forecloses the true alternative to nudging: teaching people to become risk savvy." 說明反 nudge、主張教風險素養不是書裡一時的說法。

→ 兩獨立來源（Collins、泛科學）＋作者試閱／論文對得上才寫「書主張」；書試閱只讀到前兩章，不寫任何「第 N 章說」。

### B. 自然頻率的論點與證據

- Gigerenzer & Edwards 2003 BMJ（全文）：
  - 三種混淆格式：single event probabilities、conditional probabilities、relative risks；對應替代：frequency statements、natural frequencies、absolute risks／NNT。
  - 「There is a 30% chance of rain tomorrow」哪個參照群體（area/time/days）；"Frequency statements always specify a reference class"。
  - 乳癌篩檢：條件機率版「0.8% ... 90% ... 7%」vs 自然頻率版「Eight out of every 1000 women have breast cancer. Of these eight ... seven will have a positive result ... Of the 992 ... some 70 will still have a positive mammogram」→ 7/(7+70)＝1/11≈9%。
  - 醫師實驗：48 位平均執業 14 年醫師，一半看條件機率版、一半看自然頻率版（base rate 1%、sensitivity 80%、false positive rate 10%）：條件機率組答案 1%～90%，很少人答到約 8%；自然頻率組「most ... gave the correct answer or were close to it」。
  - 同一段說 "Visual representations may substantially improve comprehension of risk"，也警告圖形「not immune to manipulation」，換格式或換參照群體可操縱。
- Galesic, Gigerenzer & Straubinger 2009（全文）：47 位高齡成人（62–77 歲）＋115 位年輕成人（18–35 歲）；兩題醫療篩檢（糖尿病、21 三體）；條件機率組在至少一題準確的比例 15%（年輕）／18%（高齡），自然頻率組 55%／58%，未經訓練；答案低於 5% 即算準確（"we coded all answers that were below 5% as accurate estimates, as our focus was on whether participants could give estimates that were functional for health-related decisions"）。→ 這條寬鬆計分正是 Pighin 攻擊點。

### C. 重做失敗（Pighin et al. 2016）與計分反駁（McDowell et al. 2018）

- Pighin 2016 摘要（🟡）："natural frequency presentations benefit at most one-fifth of samples of health service users and patients. Only one study reported a substantial benefit."；"Here, we replicate that study, testing online survey respondents. Study 1 attributed the previously reported benefit of natural frequencies to a scoring artifact. Study 2 showed that natural frequencies may elicit evaluations that conflict with the normatively correct one, potentially hindering informed decision making. Ironically, these evaluations occurred less often when respondents reasoned about single-event probabilities." 全文付費未讀。
- McDowell 2018 全文對 Pighin 的描述與反駁：
  - Pighin 重做對象是 Galesic 等人 2009 的醫療篩檢研究；第二個研究用唐氏症絨毛採樣（CVS）題：盛行率 0.15%（10,000 個 15 個）、敏感度 100%（15/15）、假陽性 0.1%（9,985 個 10 個）；正確陽性預測值 60%（15/25）。
  - Pighin 的評分準則（McDowell 稱為 50%-Split）：估得高於 50% 就歸為支持唐氏症假設（正確答案 60% 也在 50% 以上）。
  - McDowell 反駁一：50%-Split 把已知錯誤算成理解。條件機率組 38% 答 99.9%（把敏感度減掉假陽性率：100%−0.1%）、6% 答 100%（只看敏感度），合計 55% 落在 99–100%；自然頻率組「None ... committed these errors」。用 50%-Split，Pighin 把條件機率組 71% 算成支持正確假設，其中 55% 其實是確定性錯覺。
  - McDowell 反駁二：重分析 21 道其他貝氏推論題（Häfenbrädl & Hoffrage 2015 的 19 題＋Galesic 2009 的 2 題），用 50%-Split 自然頻率在 19/21 題高於條件機率；用平均絕對偏差（mean absolute deviation，估計值離正確答案的平均距離）則在 22 題中有 20 題較近。
  - 對 Pighin 的讓步／團隊的保留：在 Pighin 絨毛採樣那一題，用平均絕對偏差，自然頻率組反而離正確答案較遠（47.6 vs 40.0 個百分點），其中一題例外就是這題。團隊承認 Pighin 點到「如何把判斷歸類為貝氏／非貝氏」是真問題，建議直接問推論／選擇或收大聲想（write-aloud）口述紀錄，並說條件機率組出現的「確定性錯覺」（illusory certainty）是他們研究真正有趣的發現。
  - 該回應列了 20 多年跨醫師、醫學生、陪審員、孕婦、高中生的研究，並引用 McDowell & Jacobs 2017 統合分析說效果跨研究穩健（本篇只以回應文章轉述，未另讀統合分析）。
- 陽性預測值白話：檢驗陽性的人裡，真正得病的比例；需要盛行率、敏感度、假陽性率三者一起算（貝氏定理）。

### D. 圖示陣列與高估（2024）

- Galesic, Garcia-Retamero & Gigerenzer 2009（站內 order 46 已讀全文）：圖示陣列讓高／低數學能力者都更準；圖示陣列讓風險看起來較不嚴重；1,000 格比 100 格看起來較嚴重。本篇只一句加連結，不重講細節。
- Nagaya & Shimizu 2024 摘要（🟡）：兩個研究合計樣本 1,171 人；操控「塗色圖示的排列」與「塗色圖示代表的後果嚴重度」，兩者以相加（additive）方式造成高估；當塗色圖示隨機分散、後果嚴重時，讀者高估圖示陣列表示的機率。摘要稱 "not only confirms the robustness of the findings of previous studies but also expand our understanding"。→ 文中寫「摘要指出」「延續先前研究」，不假裝讀過實驗細節（刺激材料、量表、各組數字未讀到）。
- 與 Gigerenzer 的舊警告一致：2003 BMJ 已寫圖形表示也可能被操縱。

## 衝突與未解（不選邊）

1. 自然頻率有沒有效：Pighin 2016 摘要說好處至多五分之一、唯一大效果研究是計分假象 vs McDowell 2018 重分析 19/21、20/22 支持自然頻率。Pighin 全文未讀，Pighin 的具體實驗設計數字來自 McDowell 的描述；兩邊對「怎麼算讀對」的定義本身是爭點（寬鬆門檻、50% 切分、精確值、平均偏差、選推論）。
2. 在 Pighin 的絨毛採樣題上，團隊自己的重分析也顯示自然頻率組的平均偏差較大（47.6 vs 40.0），所以「全面較好」不能寫成每一題都較好。
3. 圖示陣列：幫助理解（Galesic 2009、Kandel 2025）與造成高估（Nagaya 2024；排列與嚴重度）並存；Nagaya 只有摘要，無法確認其排列條件細節與和 100 vs 1,000 格效應的關係。
4. 書評對《Risk Savvy》評價分歧：泛科學肯定可讀與實用；Collins 認為是本於軼事、反 nudge 論戰打稻草人，但兩人都同意自然頻率那段有價值。

## 五關自查

| 關 | 結果 |
|---|---|
| 1 一手來源 | 書的正文用出版社官方試閱（非全書）；核心論文 BMJ 2003、Galesic 2009、McDowell 2018 全文；Pighin 2016、Nagaya 2024 只有摘要，文中寫明或採「摘要指出」；Pighin 設計數字轉引自 McDowell 回應並在正文標示。 |
| 2 證據類型 | 作者主張（書試閱、2015 論文、2003 BMJ 建議）／實證（Galesic 2009、Pighin 摘要、McDowell 重分析、Nagaya 摘要、Galesic 2009 icon arrays）／書評（Collins、泛科學）分開寫。 |
| 3 時效 | 2024 Nagaya & Shimizu；2025 Kandel 已在站內 order 46；2018 McDowell 回應；2015 Gigerenzer 反 nudge 論文。 |
| 4 反證 | Pighin 2016 重做失敗；McDowell 指出 50%-Split 誤分類與 CVS 題例外；Nagaya 2024 圖示陣列高估；Collins 對 nudge 與軼事證據的批評。 |
| 5 飽和 | 關鍵字：natural frequencies / Pighin / McDowell / Gigerenzer / icon array overestimation / Risk Savvy review / 機率陷阱 商周；換 PubMed、Europe PMC、MPIB、出版社、中文書評。未關閉：Pighin 與 Nagaya 全文付費（已用摘要＋他文描述，文中標明）；未另讀 McDowell & Jacobs 2017 統合分析（只以回應轉述，不寫具體效果量）。 |

## toolDegradation

- Groundlane web_search 可用；一次 `execute` 內多查詢遭系統中斷，改短 timeout 分批。
- 未使用 Groundlane web_fetch；PDF／HTML 用 curl 直取（MPIB、PMC、PRH、PanSci、JCX）。THE（JS challenge）、Guardian（403）、Constantinides（429）、天瓏（Cloudflare）、TAAZE 未取得；未引用其內容。
- Europe PMC REST 成功取 Pighin 2016、Nagaya 2024、McDowell 2018摘要與書目。

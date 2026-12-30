# 審稿紀錄：只去雜訊沒有讓讀者記住重點：Knaflic《Storytelling with Data》的六個課題與作者參與的實驗

檔案：`src/content/posts/design/2026-12-10-infographic-knaflic-storytelling-with-data.md`（＋ `-en.md`）
日期：2026-12-19。二手材料導讀；三關依序跑完，問題直接改進中英兩檔。來源與逐條原文見 `.work/infographic-knaflic-storytelling-with-data/evidence.md`。

## post-verify

材料：Wiley 官方書頁與官方第一章樣章 PDF（curl 下載、pdftotext 讀全文）；Knaflic 部落格 2017〈my guiding principles〉與 2019〈let's practice!〉、官方書目頁（curl 讀全文）；Ajani 等人 2021 TVCG 論文全文 PDF（par.nsf.gov，pdftotext，含結果、限制、作者利益衝突聲明）。原書全文未讀，正文開頭三段已明講依三類公開材料寫、只談核心主張與引起的討論。

🟢 Confirmed
- 書目：Cole Nussbaumer Knaflic，*Storytelling with Data: A Data Visualization Guide for Business Professionals*，Wiley，ISBN 978-1-119-00225-3，紙本 2015 年 11 月，288 頁；繁中版《Google必修的圖表簡報術》與 2020 修訂版（研究筆記與書目搜尋；正文只提書名與修訂版年份，未引內文）。
- 作者與暢銷敘述：S1 作者介紹 "founder and CEO of storytelling with data, best-selling book, translated into a dozen languages, used as a textbook by more than 100 universities"；S6 引 "100,000+ copies sold according to storytellingwithdata.com"（正文未把 10 萬本寫進去，只寫 Wiley 作者介紹的十幾種語言與 100 多所大學）。
- 六課題：S4 原文列出 (1) understand the context, (2) choose an effective visual, (3) identify and eliminate clutter, (4) draw attention, (5) think like a designer, (6) tell a story；S1 Description 六句逐項對應。兩份獨立來源一致，寫成「書的六個核心課題」。
- 第一章：S2 引文 "success in data visualization does not start with data visualization" 逐字；exploratory／explanatory、who/what/how、3 分鐘故事、Nancy Duarte 的 Big Idea、便利貼分鏡、先別打開簡報軟體；小學暑期科學營與預算委員會例子；"I do not recommend this."（忽略不支持資料）逐句核對。
- 作者自述：S3 引文 "Data visualization sits at this fun intersection between art and science..." 逐字；"No 'expert' is 'right'..."、"Audience trumps all else"、七原則與 2016 年與 Stephen Few 辯論都對到原文。
- 論文作者與角色：S6 作者含 Knaflic（storytelling with data），六張圖改編自她的書（"using examples adapted from Nussbaumer Knaflic [21]"），另兩種版本與她合作設計；OSF 連結 https://osf.io/wes9u/ 在論文摘要列明。
- 受試者與流程：N = 24（Northwestern 學生或社區成員）；每人六張圖、每版兩張、拉丁方格平衡、每張 10 秒、重畫、寫主題與結論；Part 2 三版並排四量表；評分 N = 23（斷電缺 1 人）。正文只留 N = 24、六張、三版本、10 秒與流程，不塞年齡、性別、平均年齡。
- 三版本內容：雜亂、去雜訊、聚焦的原文描述與圖 2 修改清單逐項核對；正文表格與敘述相符。
- 結果表（全文逐字核對）：重畫 focused vs cluttered Est = 0.75, p < 0.001；focused vs decluttered Est = 0.62, p = 0.007；cluttered vs decluttered Est = 0.13, p = 0.81。寫結論 focused vs cluttered 2.96 fold（Est = 1.08, p = 0.006）；focused vs decluttered 2.49 fold（Est = 0.91, p = 0.017）；cluttered vs decluttered Est = 0.17, OR = 1.19, p = 0.67。評分結果（美感、清晰度、專業感、可信度各組 Est／p）與質性引語 "boring"、"vague"、"pushy"、"had an agenda" 都對到原文；監獄圖與花卉種子圖原文句核對無誤。
- 限制：記憶作業外部效度、聚焦為顏色＋標註同時加、去雜訊整包未拆、格線可能有用、作者利益衝突與被排除於分析與初稿之外、不適用聚焦的情況（不知重點、可能太強勢、趨勢太多）皆對到 S6 原文。
- 校正（初稿即改，無殘留）：論文摘要的 focus 原則有 "clear headline"，但實際受試的聚焦版是「強調色＋一句標註」，標題改寫在部分圖屬去雜訊步驟（圖 2）；正文照全文寫，並與已上線 focus-over-declutter 一致。初稿曾把「結論標題」寫成聚焦版獨有，已修。

🟡／🔴
- 無。參考資料每條都打開讀過或為站內已讀文章；博客來書店頁 403，未列入參考資料，只在正文連搜尋頁；繁中版資訊來自研究筆記與搜尋摘要，未引內文。

範圍聲明：本次只檢查了文中已提出的宣告，未評估文章對主題的覆蓋是否完整；覆蓋由 post-review 檢查。
下一步（未完成前不能 commit）：post-review、post-polish。

## post-review

- 機械檢查（2026-12-19，完稿後）：`pnpm check:references` 兩檔無 error、無 warning（全站 1 error 是另一篇 tufte-envisioning-information 的 -en 尚未寫好，非本篇）；`pnpm check:tw` 0 blocking／0 to review；`register-scan` 長句 0 句、但書 13%、引述區塊 2、數字密度超標 0 段、模板化轉折 0、英文術語 0；`pnpm check:no-emoji` 全站通過；`check-process-leak` 中英兩檔 0 輸出；`pnpm check:series-plan` 本篇在補上本審稿紀錄後通過（其他篇未完成不計）。
- frontmatter：category design、type deep-dive、series 中英各自名稱（資訊圖表設計／Infographic Design）、order 22、lang 正確；tags 用既有 tag：visualization、infographic、reading-guide、book、user-research、design。中英互連與 `:globe:` 行格式同站內其他篇。
- tldr／description：tldr 是資訊型，第一句給六課題與實務指引定位，第二句給去雜訊與聚焦的比較結果，第三句給今晚動作；沒有自指、沒有「不是…而是…」、沒有意義抬高。description 寫二手材料導讀的對象、材料與內容，不與 tldr 重複。
- 二手材料規則：開頭三段內明講「這篇沒有讀完整本書」、列出三類公開材料（Wiley 書頁＋第一章樣章；作者 2017／2019 部落格與書目頁；Ajani 2021 全文），並說明只談核心主張與引出的討論、不談章節細節與簡報技巧。所有「書主張」至少有作者公開文字＋Wiley 書頁／論文 Table 1 兩份來源；沒有自己寫「書中第 N 章說」或引書中原句（第一章樣章是官方公開正文，引句已標官方樣章）。
- 正文先後（book-guide-contract 1→7）：1 開頭三段＝誰、何時、為何、讀哪部分、讀完能做什麼 ✓；1a 核心主張＝第一章樣章開場句＋六課題 ✓；2 論點本身＝六課題、第一章 who/what/how 與故事板、作者七原則 ✓；3 作者怎麼說＝藝術／科學交會與學派辯論，指出書是實務指引 ✓；4 後來研究＝Ajani 2021 完整實驗與結果、限制 ✓；5 今天值不值得讀＝暢銷與教學定位、優先順序、其他四課題未測 ✓；6 回答系列問題＝規則的證據層級，六課題兩欄表 ✓；7 讀者帶走的判斷方法＋今晚就能做的六步動作 ✓。遮掉第 4 節以後仍能說出書的主張與六課題；後續研究與限制約占正文三成內，未超過一半。
- 對象覆蓋：書的定位、六課題、第一章公開內容、後續練習本與改圖案例都有描述；沒有把沒讀過的章節內容寫成書中細節。
- 規劃用語與固定標籤：正文、tldr、description 無 order N、範圍卡、弧線、解釋鏈、回扣、模板等；H2 都按內容命名，沒有「限制」「台灣回扣」等固定標籤。
- 台灣讀者位置：開頭點出繁中版《Google必修的圖表簡報術》與 2020 修訂版，今晚動作從「明天要給主管、客戶或學生看的圖」出發。
- 站內連結：只連 written-posts.txt 已上線篇（focus-over-declutter、conclusion-titles、task-before-form、click-remember-understand、design-series-intro），en 版連 `-en` 並照抄該篇英文 title；同批（第九批）與第八批篇目未提及、未放連結。
- inline 連結：Wiley、樣章、Knaflic 三篇公開貼文、Ajani 論文與 DOI／OSF、站內五篇第一次出現都有連結；第一章引句與作者部落格引句都有出處段落。
- 圖表使用：六課題對照表、三版本表、實驗結果表，加上限制清單與今晚動作；沒有需要另畫概念圖的流程。
- 文體一致性：標題與 tldr 承諾的是「六課題＋作者參與實驗驗證什麼」，正文占比以書的主張與實驗各半，結論落在分欄表與動作，沒有變成書評或研究方法論文。

## post-polish

- register-scan（zh）初稿：長句 15 句、但書 5/36（13%）、引述區塊 2、數字密度 4 段 ≥4、姓名主詞 1、模板化轉折 1。
- 處理：拆開 15 句長句（開頭三類材料列舉、為什麼讀這一段、六課題列表、第一章例子與原則、Ajani 研究介紹、受試者流程、更正段落、限制的「去雜訊一整包」與「作者身分」、今天值不值得讀、結論的實驗句），改為短句與分段；數字密度用移除不必要細節（年齡、性別、逐圖小調整數字）與拆段處理，完稿 0 段；模板化轉折把「讀者帶走的不是…而是…」改成直述與提醒；英文同步移除年齡、性別與逐圖數字，尾段同步改寫。
- 保真回讀：逐句核對英文引句、科學數字（Est、p、倍率、N）、人名（Knaflic、Stephen Few、Nancy Duarte、Ajani、Lee、Xiong、Kemper、Franconeri）與日期（2015、2017、2019、2021、2020），皆未在潤稿中改動；立場未軟化（去雜訊單獨不提升記憶、聚焦才有差、樣本 24 人與利益衝突照實寫）。
- 完稿 `register-scan`：長句 0 句、但書 5/36（13%）、引述 2、數字密度 0 段、姓名主詞 1、模板轉折 0、英文術語 0。

## 冷讀

自己先做的冷讀（只讀渲染後正文，不看研究筆記與規劃表）：

1. 這篇講的論點是什麼？——Knaflic 2015 年《Storytelling with Data》用六個課題教商業工作者用圖表溝通；作者參與的 Ajani 2021 把「去雜訊」與「聚焦」拆成三個版本測試，只去雜訊沒有提升讀者重畫與寫結論，且只提高專業感評分；聚焦版（強調色＋一句同色標註）使讀者寫出作者想講結論的機率約其他兩版的 2.5 到 3 倍。答得出。
2. 作者怎麼說，和後來的研究差在哪？——Knaflic 自己把工作說成藝術與科學的交會、沒有專家在細節上是對的，書是實務指引；Ajani 2021 替其中兩課題提供實驗證據，且是作者共同參與、被排除在資料分析外。答得出。
3. 讀完能做什麼？對系列多懂了什麼？——把六課題分成有實驗支持和未測兩欄，今晚照六步改圖（寫一句受眾與目的→全設灰→一點上色→同色標註→最後才刪→請人看十秒）；系列多了「作者自己參與的實驗也能校正暢銷書的優先順序，去雜訊不等於聚焦」。答得出。
4. 哪些詞或句子看不懂？像中國用語或翻譯腔？——初讀自查抓到的問題已改：「多余刻度」改「多餘刻度」；「多半」等在句中的中英夾雜保留必要的實驗專有名詞（Est、p、OSF、Big Idea、storyboard 已附中文或屬原名）；「貼身」無；台灣用語 check:tw 0 命中。專業術語 Est、p、OR 在表格前後有白話說明（統計模型的估計值）；「結論式標題」「聚焦」與站內用語一致。正文沒有規劃用語。

獨立冷讀由主 session 另以 Codex 補做。

### Codex 獨立冷讀（主 session 另做，2026-12-19）

冷讀全文：`.work/research/infographic-design/codex-cold/ans/knaflic-storytelling-with-data.md`。第 1–3 題檢查主張、作者與後續研究差異、讀者動作；第 4 題逐條看用語。把結尾「做完這六步就有一張對照表」改成「把建議套用到自己的一張圖上」；修正 Kosslyn 篇同時出現的聚焦組合說法（另見該篇紀錄）。中英同步修改後已重跑本篇檢查。

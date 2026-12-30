# 審稿紀錄：2026-12-10-infographic-lima-trees-networks（中英共用）

檔案：src/content/posts/design/2026-12-10-infographic-lima-trees-networks.md、-en.md
查證紀錄：.work/infographic-lima-trees-networks/evidence.md
讀取範圍：**未讀《Visual Complexity》《The Book of Trees》全書**（依 2026-12-18 二手材料導讀規則）。材料為作者 Lima 公開的 2009 宣言、2014 Interalia 文章、Wired／MAS Context／Fast Company 訪談、VisualComplexity.com 首頁、大塊文化《樹之書》書頁，以及 Eye Magazine、Stephen Few、Robert Kosara（兩篇）、Data Ab Initio、We Make Money Not Art 的書評。兩本書都有交代；範圍卡問題「樹狀與網絡圖兩千年來怎麼畫？」公開材料答得了，未縮題，但以書中／作者公開文字支持的「八百多年」與「千年以上弧線圖」寫，不把「兩千年」寫成書的主張。

## post-verify

逐條把正文主張對回來源（對照表見 evidence.md）。結論：無 🔴 Contradicted；修正與界線如下：
- 宣言「只為美感而做的作品」→ 原文明說 over-glorify aesthetics over functionality，改「把強調美感勝過功能的作品……稱為『資訊藝術』」。同一段「Few 與 Kosara 對他期待特別高的原因」→ 改為「兩人的書評都提到它，Kosara 還說這讓大家對 Lima 的期待更高」，避免把 Few 的 kindred spirit 說成期待過高。
- Kosara 談《The Book of Trees》不求全：原句是 Kosara 的判斷（"I don't think Lima was going for completeness"），改「Kosara 也認為 Lima 無意求全」，不寫成書自己宣稱。
- Kristin Briney 頭銜：抓取到的書評頁與 About 頁只說資料管理與她的書，未寫「學者」，正文移除「資料管理學者」，只寫名字與刊物。
- Wired 訪談引句 "The tree, as a representational hierarchy..." 逐字核對；Lima 2014 Interalia 的 "not overly infatuated by the work created in the last decade alone" 註明是他在文章裡引《The Book of Trees》前言，不直接寫成書中原句；Michael Friendly 句註明「他也引用」。
- 12 世紀知識洪水、Llull／Arbor scientiae 1296、18–19 世紀抽象化、Darwin 1859、Shneiderman 1991、矩形面積圖更早——全部來自 Wired 與 Lima Interalia 兩份公開材料，未捏造書中章節。
- 行銷／出版社數字採交集：大塊書頁「近二百張圖像、超過八百年」，與 Lima「roughly 800-year span」一致；Wired 標題 900 年的差異記在 evidence.md，正文用保守說法。
- Eye Magazine 2011 年 VC 收 770+ 專案，原先正文有 770 與 2011 兩數字，後因數字密度改為「網站原本只是個人書籤，後來變成公開的網路視覺化資料庫（Eye Magazine）」，770 留在 evidence。
- 直接引句（Wired、Interalia、Eye/Few/Kosara/Briney 所引原文與中譯）皆對照抓取原文；正文註明「引 Lima 的話都出自這些公開文字或訪談，不是書裡原文」。
- 註：本次只檢查了文中已提出的宣告，未評估文章對主題的覆蓋完整度。

## post-review

- 機械檢查：`pnpm check:references` 本篇中英無 error（全站 1 error 屬同批 rosling-factfulness 未完成篇的 -en 連結，未動別篇）；`pnpm check:tw` 0 blocking、0 review；`node scripts/check-process-leak.mjs` 中英皆通過；`pnpm check:no-emoji` 通過；`check-post-quality` 中英 0 blocking（僅 reading-guide tag 的通用提醒）。external 連結未逐條跑 check:links，所有來源皆以 curl／Groundlane 讀過內容。
- book-guide-contract 正文先後：1 開頭三段（工具預設排法引入 → 明講未讀全書與材料類別 → Lima 是誰、兩書來歷、繁中版、讀完能做什麼）→ 1a 核心主張（Wired 訪談引句、Interalia 引前言、2009 宣言與 Few/Kosara 提及）→ 2 論點本身（樹的歷史脈絡、從中世紀到抽象化、Arc/treemap 前例、收錄主觀與範圍）→ 3／4 書評怎麼說與批評（VC 三篇、BT Kosara/Briney、證據定位）→ 5 今天值不值得讀（繁中版、與站內概念圖兩篇交接、Lima 後續）→ 6 系列證據問題（作者主張與歷史圖錄，無實驗比較）→ 7 判斷三步入門＋今晚動作。遮掉第 3 節以後仍說得出兩書主講什麼。
- 對象覆蓋：兩本書各以表格列主題、前言、核心主張、形式、書評評價；兩書各自章節細節不多寫，僅列 Kosara 的十一種排法清單作為讀者挑排法用。
- 二手導讀規則：篇首第 2 段明講未讀全書、列出材料類別；主張至少兩份獨立來源對上（evidence 對照表）；沒有「書中第 N 章說」；圖錄型無可檢驗主張寫明。
- 標題格式「主題：實體列舉」符合站內慣例；tldr 結論先行、含兩書定位與可做的動作，description 不與 tldr 重複；tags [visualization, infographic, reading-guide, history, book, design] 皆既有詞，reading-guide 已有。系列連結只用已上線篇（50 框線箭頭、52 Larkin & Simon）並照 written-posts.txt 標題；同批（如 53 Tversky、54 Meirelles）未放連結、未互連。
- 正文無 order、範圍卡、弧線、導讀篇等規劃用語；無 emoji（僅 :globe:）；台灣讀者位置以開頭工具預設情境與繁中版《樹之書》（大塊文化 2020）帶入。
- 修正：圖表使用以比較表＋牛仔三種排法清單，判定無需另畫 diagram；reference 連結文字補齊站內兩篇完整標題；「網絡」全數依 check:tw 改「網路」；開頭第一句原為名詞片語，改為完整句。

## post-polish

- register-scan（中文）：正文 17 段；長句（>60 字）0 句；但書密度 3/17 段（17%）；引述區塊 2；數字密度無段落 ≥4 個數字；研究者姓名當主詞 0；模板化轉折 0；一般英文術語 0。scan-ledger 無命中。
- 初稿修正過程：初稿長句 8 句（最長 139 字），逐句斷開，包括把材料段拆成公開文字／出版社／書評三句、宣言兩條方向分句、書評長引述句拆短；一段最多 5 個數字（作者背景）刪去 2011、770 與重複年份，只留 2005 為創辦年與 2020 為繁中版年（2017/2023 各在自己句子）。
- 用詞：`check:tw` 抓到「網絡 ×15」全改「網路」（含標題、tldr、正文）；英文版同步修 Wired 引句後面的譯文。
- 白話補充：Voronoi 樹圖、旭日圖、冰柱圖加一句中文特徵；「矩形樹圖（treemap）」「節點連結圖（node-link diagram）」第一次出現給英文；宣言的「形式追隨揭示」保留英文原詞。
- 英文版同步所有內容修正（manifesto 說法、Kosara 不求全、Briney 頭銜移除、章節示意圖、長句分割、站內兩篇完整標題、概念圖交接句）。英文版以自然英文重寫，非逐句機翻。

## 冷讀

獨立冷讀由主 session 另以 Codex 補做。以下是撰稿者只讀渲染後正文（不看研究筆記／規劃表）的自我冷讀：
1. 論點是什麼？Lima 的兩本書是視覺圖錄，一本收網路圖、一本收八百多年樹狀圖；他主張樹的階層再現容不下有連結的東西，網絡正在取代樹成為新的視覺隱喻，並認為要看長期歷史，別只看近十年；歷史由 12 世紀知識洪水、Llull、18–19 世紀抽象化到 Darwin、treemap 前例串起；三篇以上書評都說圖錄美、歷史視野有價值，但不教何時用哪種排法、不談技術與互動、也不比較效果。→ 答得出。
2. 作者怎麼說，和後來的批評差在哪？作者本人在 Wired、Interalia、宣言、MAS Context 說歷史與問題導向；書評 Few、Kosara、Eye、Briney 指出圖錄不是方法書、無實驗與效果比較、VC 像寫一半、BT 忽略互動與技術；作者後續 2017 圓之書、2023 設計倫理。→ 答得出。
3. 讀完我能做什麼？分清階層或網絡，用歷史清單挑三種排法用同一資料各畫一版，找沒看過資料的同事做具體找東西任務並記秒數／答對，今晚照三個步驟做一輪；這篇回答了系列「證據是什麼」的問題：兩書是作者主張與歷史圖錄，不是實驗或效果證明，補上「先看歷史排法」的來源，不替代選形式的判斷。→ 答得出。
4. 哪些詞或句子看不懂？初稿「Voronoi 樹圖」「旭日圖」「冰柱圖」只有名字沒解釋 → 已各補簡短中文說明；「資料管理學者」頭銜來源不穩 → 已移除；「網絡」不符台灣用詞 → 全改「網路」。正文無規劃用語（order、範圍卡、弧線等）或中國商業黑話。分段標題「兩本書各自的主張」「書評為什麼說『圖錄不是方法書』」等可獨立讀懂。

### Codex 獨立冷讀（主 session 另做，2026-12-19）

冷讀全文：`.work/research/infographic-design/codex-cold/ans/lima-trees-networks.md`。第 1–3 題檢查主張、作者與後續研究差異、讀者動作；第 4 題逐條看用語。修正 double negation「不能 not overly infatuated…」說法，統一弧形圖／弧線圖為弧線圖，改寫「歷史清單發散」「找沒看過資料的人收斂」等步驟與咖啡桌書、知性漫遊等譯法，並把兩個試讀任務說明成依階層／網路各問對應問題。中英同步修改後已重跑本篇檢查。

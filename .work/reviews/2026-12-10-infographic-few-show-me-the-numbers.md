# 審稿紀錄：商業報表的表格與圖怎麼分工：Few《Show Me the Numbers》的規則、證據與停更之後

檔案：`src/content/posts/design/2026-12-10-infographic-few-show-me-the-numbers.md`（＋ `-en.md`）
日期：2026-12-18～19。二手材料導讀：全書正文未公開、未讀全書；依 `.work/research/infographic-design/BRIEF-batch-9.md` 規則，以作者公開材料＋獨立來源撰寫。三關依序跑完並直接改進中英兩檔，逐條來源與原文句見 `.work/infographic-few-show-me-the-numbers/evidence.md`。

## post-verify

讀取範圍與規則遵守：全書正文沒有公開，沒有讀全書；沒有使用 archive.org、盜版、Google Books 片段或第三方上傳的書本 PDF（搜尋出現的 rackcdn「SMTN Part 1.pdf」與 analyticsconsultores PDF 未打開）。開頭第 2 段明講未讀全書與材料類別。所有「書主張」都對過作者官方材料＋至少一份獨立來源；排序細節只有 Principus 一份獨立筆記，正文標明「獨立章節筆記記到」。正文沒有「書中第 N 章說」或書中原句引文，引文全部出自作者公開白皮書、2009 講義、期刊文章、部落格與 PolicyViz 頁面。

🔴 初稿錯誤（已修）
1. 中文草稿把二版「Silly Graphs」清單的「stacked area graphs...」誤寫成「圓餅比例」→ 依官方 TOC（S9/S16）改「堆疊面積」。
2. 中文草稿把 Wilke 的書名寫成《圖解資料科學》→ 改為原文書名《Fundamentals of Data Visualization》，與英文版一致。
3. 中文草稿把 Nick Desbarats 介紹成「顧客作者」→ 改「講師」，依 PolicyViz 頁首 bio 他是獲 Few 授權教工作坊的講師。
4. 中文草稿出現簡體「帮忙」→ 改「幫忙」。
5. 參考資料中 Li 等、Tensmeyer 等、Enders、Ji 等、Remshard 等的作者姓名縮寫或標題原為草擬 → 依系列既有已查證參考資料修正：Li, N., Huang, J., Cheng, G., & Du, Z.（標題是 "Human-Computer Interaction"，不是 "HCI"）；Enders, J.；Ji, Y., Perin, C., & Nacenta, M. A.；Remshard, M., & Queenborough, S. A.；Tensmeyer 等列全作者。

🟢 Confirmed（對作者官方資料與獨立來源，細節見 evidence.md）
- Perceptual Edge 2003 創辦、2020 結束、網站為 archive、Few 有六本書（S1）。
- 本書 2004 初版、Analytics Press 2012 二版；二版新增 91 頁、二版新增章節（Silly Graphs That Are Best Forsaken、Telling Compelling Stories with Numbers）與附錄（S9/S12/S16）。
- 2005 白皮書引句、"neither is better than the other—they are simply different"、表格與圖分工句、七種關係、六階段、雷達圖 vs 表格例子、"approximately 75% of all business graphs display time series" 未列研究名（S4 全文）。
- 2012 官方摘要：開頭 poorly designed 句、兩個 fundamental challenges、表格／圖 best when、八種關係與 Graph Selection Matrix（S5 全文）。
- 2009 IES 投影片：data-ink 兩步、"least visible means"、留白與 row height、淡底色、四種 highlight 屬性、數字靠右與小數位一致、文字靠左與置中例外、日期各段位數一致、標題／單位／日期範圍／註解／聯絡資訊（S6 全文）。
- 獨立章節筆記：tables when to use、components、thin/light rules、fill vs grids、time series columns vs ranking top-to-bottom、grouping 與 sorting（S10 全文）。
- 2005 文章 "Grid lines are rarely useful and dark grid lines are never useful."、四種格線例外（S7 全文）。
- 2015 文章開頭 "usually mediocre, often severely flawed, and only occasionally well done."（S8 全文）。
- Wilke「not as well written and as carefully produced」、Data Rocks「prescriptive」「brutalism」、Dallas Marks「cranky guy that hates pie charts」與 371 頁／14 章（S11–S13 全文）。
- 部落格最後一篇 2021-02-22 宣布《Now You See It》二版；2020 年疫情圖表文；VBI Newsletter 最後在 2017 年底（S2/S3 全文）。
- PolicyViz 頁首 bio：唯一獲 Few 授權的工作坊講師、2014 到 2019；逐字稿主持人「He has since retired」與 Desbarats 說 2019 年宣布退休（S14 全文）。
- 系列既有實驗與書評段落（Meyer 1997、Katsarava & Gaschler 2025、Li 2020、Enders 2008、Tensmeyer 2023、Ji 2024、Remshard 2023、Schwabish 2020、Haroz 2015）皆與 `.work/infographic-*` 與研究筆記一致，正文只引結論、細節連既有文章。
- 中英對照：兩版段數、規則表、前後表格、證據表、狀態段、今晚動作、參考資料一致；英文版所有修正同步（六階段與五動作改編號清單、狀態段拆分、移除 2024 年等細節與中文一致）。

## post-review

機械檢查：`pnpm check:references` 全站 0 error、本篇無 warning；`pnpm check:tw` 0 blocking／0 to review；`pnpm check:no-emoji` 通過；`node scripts/check-post-quality.mjs` 中英皆 OK；`node scripts/check-process-leak.mjs` 中英皆 0；phrase-ledger 0；`register-scan.sh` 長句 0、但書 9%、引述 1、數字密度 0、姓名主詞 0、模板化 0、一般英文術語 0。
- frontmatter：category design、type deep-dive、series 中文「資訊圖表設計」／英文「Infographic Design」order 14、lang 正確；tags `[visualization, infographic, reading-guide, book, tables]` 全是既有 tag；`:globe:` 互連無 `/en/` 前綴。
- tldr：資訊型，第一句給表格與圖的分工準則，第二句給證據狀態（細則多是慣例、數字靠右只有小樣本實驗）；無自指、無否定式對比、無規劃用語。description 寫涵蓋內容與資料限制，不與 tldr 重複。
- 結構（book-guide-contract 正文先後）：開頭 3 段＝Few 是誰／何時／為何寫什麼＋未讀全書與材料清單＋聚焦部分與讀者收穫、台灣職場情境 ✓；1a 核心主張引作者官方摘要與白皮書 ✓；2 論點本身講完（表格vs圖、七／八種關係、六階段、雷達圖例、表格設計規則、訓練完成率前後示範）✓；3 作者寫法與原文對照（絕對語氣＋例外、資料墨水／知覺依據、無實驗清單）✓；4 後來的研究與書評（證據表、Schwabish／Remshard、Wilke／Data Rocks／Dallas Marks、Few 2015）✓；5 今天值不值得讀與停更事實（2003–2020、2019 退休、2021-02-22 最後貼文、2012 二版為止、三層讀法）✓；6 回答系列問題（規則三層級、表格拉回設計中心）✓；7 判斷方法＋五個今晚動作 ✓。
- 檢法：遮掉證據表與書評之後，讀者仍能說出 Few 的分工準則、六階段、表格設計規則、訓練完成率怎麼改與為什麼；證據與書評段約佔正文兩成多。
- 範圍卡核對：聚焦問題「商業報表的表格與圖，Few 的規則有多少證據？」用證據表逐條回；「講：表格與圖的選擇、表格設計；Few 本人 2021 後停更」三項全部涵蓋，範圍未縮小；「讀完後讀者能：用 Few 的表格規則修一張報表，並知道哪些是慣例」由前後示範＋證據表＋今晚五動作承接。
- 同批與系列連結：只連結 `.work/research/infographic-design/written-posts.txt` 已列入的第一到七批文章（task-before-form、when-to-use-tables、table-typesetting、pie-3d-area、focus-over-declutter、icons-pictographs）；第八批與第九批同批篇目未放連結，Tufte 只連官方書頁、不連同批導讀。英文版連 `-en` 且篇名照英文 title。
- 同批二手材料規則：撞到二手書名時只寫書名、不假稱讀過；條列出主要材料；沒有把單一筆記寫成「書主張」。
- 圖解：內容是規則對照表、前後表格、證據分級表與編號清單，決策與對照用表格就清楚，未另加 diagram；無流程圖需求。
- 統計詞白話：小數點對齊、位置編碼等已用白話；無效果量、信賴區間、p 值等未解釋統計詞。正文無規劃用語（order、範圍卡、弧線、主題篇／導讀篇）、無固定標籤 H2。
- 台灣讀者位置：開頭用台灣職場週報／月報／董事會簡報的 Excel 表格場景，結尾用台灣辦公室每週寄出的報表與同事測試；未硬塞無關台灣案例。

## post-polish

`register-scan.sh`（zh）初次：長句 35 句（多段含連結與英文書名，超過 60 字閾值）、但書 9/28 段（32%）、數字密度 2 段（狀態段 14 個、二版段 7 個）、模板化轉折 2 處（「不是…而是」）、引述 1、姓名主詞 0、一般英文術語 0；phrase-ledger 命中同 2 處模板化轉折。

修法：
- 逐句拆開 35 個長句至 0 句（官方摘要素材段、材料清單段、六階段改編號清單、表格規則段、前後示範改五動作、Few 寫法段、證據表前導、書評段、狀態段、今晚練習段）；中文保留英文原句處改為短引或轉述，英文版維持原英文引文自然句式。
- 但書密度 32% → 9%：把「但有例外／但實驗」等改寫為直接敘述或分段（如「重點是把兩層分開」、「結果卻互相拉扯」、把 PolicyViz 與部落格分開段落）。
- 數字密度：狀態段拆成 4 段，移除不必要的年份重複（PolicyViz 段落不寫 2024、二版段落不寫 6 月與重複 2012、疫情圖表段不寫 COVID-19 數字）；二版段從 7 個降到 3 個；最終 0 段超過 3 個數字。
- 模板化轉折 2 → 0：改寫「選形式不是憑美感，而是…」成「選形式靠的是從讀者要做的判斷往回推，不是美感」；「論點不是長條圖一定比表好，而是…」改成直接說重點；其餘「不是 A 而是 B」掃過一次，只留自然否定或並列句。
- 名詞與語序：修正「默認圖比表高級」→「往往把圖當成比表高級的呈現」（check:tw 0）；「顾客」→「講師」；「帮忙」→「幫忙」；「顧客作者」→「講師」；「資料視覺化界的粗獷主義」改通順；「Wilke 在《圖解資料科學》」改書名。
- 補白話：前注意屬性、格式塔、偏離（實際與目標差距）、斑馬紋（隔列上淡底色）第一次出現附短釋；改完重跑 scan 長句 0、但書 9%、引述 1、數字 0、姓名 0、模板 0、英文術語 0、phrase-ledger 0。
- 保真回讀：開頭、建議與結論沒有英文摘要腔；英文版同步拆段、編號清單、補白話、修參考作者名，無掉內容；改後字數仍充足（zh 約 15,000 字元含 frontmatter 與表格，en 約 4,400 詞）。

## 冷讀

先自己只讀正文（不看研究筆記、規劃表、審稿紀錄）逐題作答，再改稿：

1. 這本書的論點是什麼？——Few《Show Me the Numbers》2004 初版、2012 二版，談商業報表表格與圖的設計；核心主張是量化呈現常設計得糟，設計要先選對形式（表格查值與精確、圖看形狀趨勢例外），再設計視覺元件；論點包括七／八種關係矩陣、六階段、表格設計的資料墨水規則（留白、數字靠右、文字靠左、排序分組、標題單位完整）。答得出。
2. 作者怎麼說、後來的研究差在哪？——作者公開白皮書與講義用絕對規則（always／never）但藏例外；依據是 Tufte 資料墨水比、知覺研究與實務案例，未附實驗清單（連 75% 時間序列那句都無研究名）；2015 對視覺化研究持批評。後來實驗：任務選形式有 Meyer 1997 與 Katsarava 2025 兩個方向；右對齊只有 Li 2020 小樣本；格線留白無直接實驗，Tensmeyer 2023 手機格距相反；斑馬紋 Enders 2008／Ji 2024 有任務相依效果；unit chart 有 Haroz 2015 反例；Schwabish 2020 受啟發但無實驗；Remshard 2023 實務少人照做；Wilke／Data Rocks／Dallas Marks 書評。答得出。
3. 讀完能做什麼？對系列的問題多懂了什麼？——拿每週報表做五個動作（標題、去格線、靠右與小數位、排序與標重點、查值留表看形狀另畫圖）；判斷一條規則問三件事（有無直接實驗、任務載體讀者是否相同、有無反例）。系列問題：Few 把表格拉回設計中心、規則分三層（順序框架、知覺原則、個人偏好或時代限制）。答得出。
4. 看不懂的詞或像中國用語／翻譯腔／規劃用語——初稿「格式塔」「前注意屬性」「偏離」「斑馬紋」未解釋 → 已在前文附白話短釋；「默認」被 check:tw 抓到 → 已改「往往把圖當成…」；未發現規劃用語、範圍卡、order 等。開頭三段已可知道本文沒讀全書、根據哪些材料與自己能做什麼。

獨立冷讀由主 session 另以 Codex 補做。

### Codex 獨立冷讀（主 session 另做，2026-12-19）

冷讀全文：`.work/research/infographic-design/codex-cold/ans/few-show-me-the-numbers.md`。第 1–3 題檢查主張、作者與後續研究差異、讀者動作；第 4 題逐條看用語。把「不太可能沒有人讀過它」雙重否定改成正面說法，改寫「我們把重心放在」「下一節」「回答系列的問題」等筆記式說法。中英同步修改後已重跑本篇檢查。

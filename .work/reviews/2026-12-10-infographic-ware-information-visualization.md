# 審稿紀錄：設計規則背後的視覺科學要懂到哪裡：Ware《Information Visualization》

檔案：`src/content/posts/design/2026-12-10-infographic-ware-information-visualization.md`（＋ `-en.md`）
日期：2026-12-19。三關依序跑完，問題直接改進中英兩檔。來源與原文句見 `.work/infographic-ware-information-visualization/evidence.md`。

## post-verify

來源取得：Ware 本人公開的 2005 視覺查詢摘要 PDF、1988 色階論文 PDF、2013 UBC 演講介紹、Visual Thinking Design Patterns 網站、2023 年 Rainbow Colormaps Are Not All Bad（NOAA 公開 PDF）；出版社公開的第 2 版試閱前言 PDF；Elsevier Shop／Educate 第 4 版書頁、UNH 典藏書目、Bookcurl 第 4 版目錄；Brooks 2000 第 1 版書評全文；後續研究採站內 `seg-A-perception.md` 已標 ✅ 的來源。沒有讀全書，文中開頭第二段明講，且沒有寫「書中第 N 章說」或引書中未公開原句。

🔴 已修
1. 初稿中文把 Ware 的「上百篇論文」與「史密森尼的洋流展示」寫成一套軟體被採用，且譯名寫成「紐罕布夏大學」→ 依 UBC 演講介紹改為「新罕布夏大學」、他的洋流視覺化作品在史密森尼自然史博物館展出，刪去軟體主詞。
2. 初稿把第 4 版更新寫成「中間經過 2004、2013 論文增加」→ 改為「兩次改版」。
3. 初稿引用 Mairena 的連結誤接到猜測的 hci.usask.ca 路徑 → 改回研究筆記 seg-A 的原始 URL。
4. 初稿有殘留的 `[ak]` 標記與簡體字「清单」→ 刪除／改為「清單」。
5. 英文版初稿把「400 多張插圖」放進開頭，中文版已移到第 4 版段落 → 英文同步移除，兩版一致；zh 的「洋流展示」英文同步為 Smithsonian Museum of Natural History。

🟡 已修
6. 英文版與 zh 段落順序：Crameri 色覺缺陷統計與 Tseng 類別色實驗原本擠在同一長段，zh 依數字密度拆成兩段，英文也拆開同步。
7. 冷讀文言「不是…而是」模板句有 4 處，zh 全部改寫成直述句（設計起點、模式感知、前注意理由、系列問題），英文同步改寫對應句。
8. 中文版長句比例過高，逐段拆句後 register-scan 長句剩 1 句（英文引句本身 80 字，屬保護片段）。

🟢 Confirmed（逐條對原文，細節見 evidence）
- 作者身分（UNH 資料視覺化實驗室主任、多倫多大學知覺心理學博士、滑鐵盧大學電腦科學碩士）；2000 初版 Morgan Kaufmann、2020 第 4 版 Elsevier、560 頁；4 版 400+ 全彩插圖、新增 Designing for Perception、更新三領域。
- 第 4 版十二章目錄與附錄 Guidelines（Bookcurl）。
- 第 2 版前言每章「先講視覺、再應用到視覺化問題」原句與各章導覽（色彩、亮度／色度、前注意、紋理編碼、模式感知、視覺查詢）。
- Brooks 2000 書評論點與引句：從實證結果推導策略、顏色章最令人印象深刻、前注意與 Gestalt 強項、早期科學章節對一般讀者吃力、與 Tufte 的 chartjunk 對話。
- Ware 2005：視覺查詢原句、看的過程是連續視覺查詢、工作記憶容量小、40msec/item（文中只引查詢模型與任務決定所見）。
- Ware 1988：metric vs form、光譜色階 vs 灰階、亮度通道、同時對比、形式假設部分支持。
- UBC 2013 演講介紹：視覺思考演算法、pseudocode、visual queries 與 epistemic actions、支援視覺化方法設計決定。
- VTDP 網站：從第 3 版視覺思考演算法發展、先看任務與資料再配視覺技巧。
- Ware 2023：experimental evidence is mixed、三個反方理由、mitigation 引句、經典彩虹與色覺障礙最難改善。
- 站內 seg-A ✅ 來源：Healey & Enns 2012（注意力仍關鍵、200–250ms、conjunction 序列搜尋）；Mairena（blur/focus 最顯眼、顏色最不顯眼）；Lee 2026（hue/area 跳出率高）；Amzir 2025（motion/color 好、area 差）；Liu & Heer 2018；Reda & Szafir 2021；Tseng 2023（96.4%→86.6%、7 類以上仍高）；Crameri 2020（8% 男性、0.5% 女性）；Schloss 2025（dark-is-more、語意色）。

範圍聲明：本次只檢查了文中已提出的宣告，未評估文章對主題的覆蓋是否完整。
下一步（未完成前不能 commit）：post-review、post-polish。

## post-review

- 機械檢查：`pnpm check:references` 0 error；`pnpm check:tw` 0 blocking, 0 to review；`bash .agents/skills/post-polish/scripts/register-scan.sh` 長句 1、但書 3%、數字密度 0 段超標、模板化轉折 0；`pnpm check:no-emoji` 過；`node scripts/check-process-leak.mjs` 中英兩檔無輸出（0）；`scan-ledger.sh` 無命中。series 檢查檔因本檔三關與冷讀已補齊，commit 由主 session 處理。
- frontmatter：category design、type deep-dive、series 名稱 zh「資訊圖表設計」／en「Infographic Design」、order 10、lang 正確；tags 全用既有 tag（visualization, infographic, reading-guide, book, cognition, color）。
- tldr／description：tldr 資訊型，第一句給核心機制，第二句給 4 版更新與設計師該懂到什麼程度；無自指、無否定式對比。description 描述內容與材料範圍，與 tldr 不重複。
- 結構（book-guide-contract 正文先後）：開頭三段＝誰、何時、為什麼寫；明講「這篇沒有讀全書」與四類公開材料；讀完能做什麼 ✓。1a 核心主張（第 2 版前言引句＋Brooks 獨立對上＋第 4 版新增設計章）✓。2 論點本身先講完（視覺查詢、三機制對照表、機制與設計動作）才談後續研究 ✓。3 書怎麼說／怎麼推導用公開前言與 Brooks 轉述並陳 ✓。4 後來研究（前注意仍需注意力、強調無固定排名、彩虹與類別色修正、先備知識）✓。5 4 版更新與今天值不值得讀＋三個閱讀限制 ✓。6 回答系列問題（機制層的為什麼、agent skill 的附理由規則）✓。7 今晚三個檢查動作＋寫規則附理由 ✓。
- 檢法：遮掉「後來的研究」以後，讀者仍能說出視覺查詢、前注意、亮度／色相通道、模式感知是什麼，各舉一個設計動作 ✓。後續研究與 4 版更新合計約占正文三分之一，未超過一半。
- 對象覆蓋：書的定位、作者背景、四版沿革、第 4 版目錄與更新、Brooks 書評的批評都有交代；沒有把二手材料寫成全書細讀。
- 標題與 H2：H2 全是內容標題，無「限制」「台灣回扣」「這本書在解釋鏈上的位置」；正文無 order、範圍卡、弧線、規劃用語。台灣讀者位置由開頭的彰化雨量站查詢例子、中文場景與「今晚就能做」的實際檢查承接。
- inline 連結：作者論文／網站、出版社頁、書評與後續研究第一次出現都有連結；站內只連 written-posts.txt 已上線篇（task-before-form、cleveland-mcgill-heer-bostock、focus-over-declutter、color-decisions），同批其他篇未加連結、未提及。
- 圖表使用：以機制對照表取代流程圖；三個檢查是文字清單，不另畫圖（沒有新增正文沒寫的主張）。

## post-polish

- register-scan（zh）修改前：正文 27 段、長句 8 句、但書密度 29%（8/27 段）、數字密度 6 段 ≥4、模板化轉折 4 處、引述區塊 0。
- 處理：① 長句逐句拆開（作者介紹、材料清單、視覺查詢引句前後、2013 演講與 VTDP 網站、雨量站例子、前注意與顏色段、4 版目錄與 Brooks 書評、今晚檢查段）；修改後長句 1 句（英文直接引句）、但書 3%、數字密度 0 段超標、模板化轉折 0。② 把四版前後頁數與初版年分開敘述、材料清單改用中文數字標版次，避免單段數字堆疊；Crameri 色覺缺陷另拆一段。③ 拆句後仍保留引句原文，不更動保護片段（英文引句、數字、URL、人名、書名）。
- 保真回讀：從頭讀到尾一次；開頭不像英文摘要；「設計師要懂到哪裡」的結論直接落在回答系列問題段；H2 單獨讀像內容標題，不像研究分類標籤。英文版依中文修改後的意思同步調整句長与段落，數字與引句未變。
- 英文版：沒跑 register-scan（工具只掃 zh）；對照 zh 逐段核對主張、數字、連結，無新增未經查證宣稱。

## 冷讀

自己先做的冷讀（只讀正文，不看研究筆記與規劃表）：

1. 這篇的論點是什麼？——Colin Ware 的《Information Visualization: Perception for Design》從 2000 初版到 2020 四版，主張每章先講一項視覺科學、再套到視覺化問題；核心是讀者帶著視覺查詢看圖，前注意／顯著性決定什麼先跳出來，亮度與色相通道分管形狀與分區，模式感知讓群組與結構浮現。4 版新增 Designing for Perception 並更新地圖導航、模式感知、學得特徵階層。答得出。
2. 作者／書怎麼說，和後來研究差在哪？——書用公開前言與 Brooks 書評說它從實證推策略、是查閱型教科書；後來研究補正：前注意不是零注意力（200–250ms、conjunction 需序列搜尋）、哪種強調最顯眼因情境而異、彩虹色階證據 mixed 連 Ware 自己 2023 都修正、類別色上限與色覺障礙不能只靠單一規則、先備知識與語意影響模式。答得出。
3. 讀完我能做什麼？對系列多什麼？——用一個視覺查詢＋一秒縮圖測試目標是否跳出，用灰階檢查亮度通道，用「模式一句話」檢查紋理有沒有淹沒重點；系列多了「機制層的為什麼」和 agent skill 寫附理由規則。答得出。
4. 看不懂或像中國用語的詞——「前注意」「顯著性」「視覺查詢」「模式感知」都在首次出現時用白話交代；「仔細」「清單」「軟體」為台灣用語；未發現規劃用語、order、範圍卡或樣板 H2。早期稿的「清单」已修。

獨立冷讀由主 session 另以 Codex 補做。

### Codex 獨立冷讀（主 session 另做，2026-12-19）

冷讀全文：`.work/research/infographic-design/codex-cold/ans/ware-information-visualization.md`。第 1–3 題檢查主張、作者與後續研究差異、讀者動作；第 4 題逐條看用語。冷讀第 1–3 題答得出；依回饋檢視研究紀錄語氣與術語，語氣建議保留原文，未改動核心事實。中英同步修改後已重跑本篇檢查。

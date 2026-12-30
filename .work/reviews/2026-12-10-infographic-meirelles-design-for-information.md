# 審稿紀錄：Meirelles《Design for Information》（資料結構怎麼挑圖）

檔案：`src/content/posts/design/2026-12-10-infographic-meirelles-design-for-information.md`（＋ `-en.md`）
日期：2026-12-18。三關依序跑完，問題直接改進中英兩檔。來源與逐條原文見 `.work/infographic-meirelles-design-for-information/evidence.md`。

## post-verify

性質：二手材料導讀，未讀全書。依據作者公開網站／訪談／投影片／論文，加 Kosara、Frascara、Bremer、Caldwell 書評與 Cairo 推薦，以及 Pontis 轉引書中 p.11 定義。所有「書主張…」至少兩份獨立來源（作者公開資料＋兩篇以上書評）對上；單一書評的評價均寫明是誰的意見。未使用 archive.org 借閱本、盜版 PDF、Google Books 片段、出版社通路試閱、大學課程上傳章節作為正文或引句。

🔴 Contradicted：無。

🟡 Unverifiable／已縮回歸屬：
1. 初稿寫「作者在展覽說明指出…」：Art of Networks II 頁面是 BU Networks 的展覽說明，作者書頁與 BU 頁都列她為共同策劃，但不是作者本人署名文章 → 改成「她共同策劃的展覽說明指出」；英文 "the notes for an exhibition she co-organized"。
2. 書中 p.13 定義原文初稿在 zh 引用：來源是 Pontis 轉引，改為中文轉述（中英同步），避免逐句引書中正文；p.11 定義保留 Pontis 文章已明引的句子並寫明轉引。
3. 2014 演講「不該拿來套所有研究問題」原文出自 KU 摘要 "should not serve all research problems uniformly" ✓；不是逐字演講內容，正文寫成摘要意旨。
4. Data Stories 引述依節目頁說明是自動轉錄（archive 頁標示 AI generated transcript），正文本來就以轉述為主，未放逐字引號；參考資料標明自動轉錄稿。來源同時有節目頁文字（2016-07-27）與 archive 轉錄，作者說法屬她的自述，可用。

🟢 Confirmed（逐條對來源，細節見 evidence）：
- 書名、出版社 Rockport、2013、224 頁、副標「histories, theories, and best practices」；作者 2003–2014 Northeastern、2015 起 OCAD；建築背景、編輯設計、第二個碩士 MassArt Dynamic Media Institute。
- 作者書頁目標讀者 design students、"critical and analytical tools…"、"reduce the gap between… designers and scientists"。
- 六章章名與順序（trees / networks / timelines and flows / maps / spatio-temporal / textual；appendix data types）由 O'Reilly 目錄、Google Books 目錄與四篇書評一致確認。
- 階層畫法清單（node-link、dendrogram、indented、cone-tree、icicle、treemap；polar sunburst；3D hyperbolic tree）出自 Caldwell 書評；treemap／sunburst 也由 Bremer 書評提到；1998 Wattenberg SmartMoney Map of the Market 出自 Caldwell。
- 七世紀 Isidore of Seville 親屬樹出自作者 NetSci High 投影片與 HDI 樹論文；十三世紀世界地圖出自同投影片；Darwin 1870 演化樹草圖在投影片與 HDI 論文都有出現（正文未用 Darwin，避免與其他篇重複歷史例子）。
- 關係結構編碼 centrality、connectedness、categories、quantities 出自 Meirelles & Sun 2013；node-link 定義與 geo-located 網絡對照出自 Art of Networks II 展覽說明。
- 時間結構 timelines and flows 出自章名；line graph over time 與 point in time vs time interval 出自 Meirelles & Sun 2013；空間 map symbolization 出自同文。
- 時空結構作者 2015 訪談點名 mobility、diffusion of information、disease spread；文本視覺化 phrase nets、word trees 出自 Kosara 書評；作者說文本與時空仍有發展空間出自 2015 訪談 Q5。
- HDI 樹：作者 2013 公開論文（與 Hidalgo、Simoes），樹幹與三指標樹枝、顏色分所得（黃）健康（紅）教育（藍）、探索 20+ 選項／測試 5 種／精修 2 種（Spline、Diamond）；文中只留「二十多種方案」與「三個指標」，避免數字堆疊。
- Kosara 讚賞小示意圖原文、metadata 箭頭清單、sidebars、appendix、理論與案例分開、coffee-table 但有深度、缺少多維／平行座標／散佈圖、互動少、Many Eyes 文本方法被低估：逐字對過 eagereyes 全文。
- Frascara 評語：百科全書式分類、rare historical diagrams、extensive bibliography、感知認知討論 brief、principles asserted without discussion、Gestalt 未在例子中處理、複製品太小、URLs 補償、追問 comprehension/memorization/use、不可能一本書既廣又批判：逐字對過 Visible Language 48.3 PDF。
- Bremer：3 星、最 colorful、六章各 data type、歷史／用法／變體／案例、小專欄講 Gestalt 與 pre-attentive、最佳實務建議 Ware 與 Few、"visualizes and (quickly) explains…"：對過 Visual Cinnamon 頁面。
- Caldwell：2021 重讀、避開綁軟體、仍 relevant、五欄案例拆法（domain, task, structure, data types, visual encodings）、marginal notes 標 Gestalt：對過 Wayback 全文。
- Cairo：Tableau 2015 "one of the most beautiful overviews…"、relational structures／data mapping／statistical charts：對過 Wayback 全文。
- 作者 2007 Diagrams and Problem Solving 引 Larkin & Simon 1987：對過 PDF 原文；系列連結用已上線篇的既有實驗說明，未新增數字。
- 作者 2014 Learning from Constraints 摘要：對過 KU ScholarWorks 頁面。

範圍聲明：本次只檢查了文中已提出的宣告，未評估文章對主題的覆蓋是否完整。
下一步（未完成前不能 commit）：post-review、post-polish。

## post-review

- 機械檢查：`pnpm check:references` 本篇兩檔無 error（全站 2 個 error 是其他篇 `infographic-roam-back-of-napkin-en`、`infographic-sato-new-wakari-kata-en` 尚未寫好，非本篇）；`pnpm check:tw` zh 0 blocking、0 to review；`pnpm check:no-emoji` 過（全站 8093 檔無 emoji）；`node scripts/check-process-leak.mjs` 兩檔無輸出；`pnpm check:links` 17 條外部連結 0 壞，2 條 Wayback 回 429 列需人工確認（先前已用 curl 讀到存檔全文）；`pnpm check:post-quality` 本篇無 warning（tag 改為 design 後 history 對應詞 warning 消失）；`pnpm check:series-plan` 本檔補上冷讀後重跑，與本篇相關無 blocking；`pnpm check:series-order` 0。
- frontmatter：category design、type deep-dive、series 中英各自名稱（資訊圖表設計／Infographic Design）、order 54、lang 正確；tags `[visualization, infographic, reading-guide, book, design]` 全為既有 tag，核心主題在前，含 reading-guide。
- 標題：zh「資料結構怎麼挑圖：Meirelles《Design for Information》的六類結構、圖解小示意圖與書評的批評」，en 對應；冒號前是讀者問題，冒號後是具體名詞，無後設語、無規劃用語。
- tldr：資訊型，第一句給六章與按資料結構分章，第二句說定位（詞彙地圖、無實驗、不教實作）；無自指，無「不是 X，是 Y」。description 描述內容不重複 tldr。
- 開頭三段：第 1 段作者／何時／為何／目標讀者；第 2 段明說沒有讀完整本書、列出材料類別與主要來源；第 3 段聚焦問題（四種結構＋補時空文本）與讀完能做什麼 ✓。
- 結構（book-guide-contract 正文先後）：1 作者與書 → 1a 核心主張與定義引句（標轉引）→ 2 六結構表＋HDI 樹例子 → 3 書的寫法（歷史、案例、邊欄、小示意圖）→ 4 書評共識與分歧（理論深度、實務手冊期待、實證缺口）→ 5 後來研究與作者轉向 → 6 今天值不值得讀與限制 → 7 回答系列問題（規則依據、結構給詞彙、實驗給信心）→ 8 今晚就能做的事。
- 檢法：遮掉後面評論段，讀者能從表與 HDI 例子說出六類結構與對應畫法，也能說出 Kosara 為何稱讚小示意圖 ✓。
- 對象覆蓋：書的定位、寫作對象、六章、資料型態附錄、理論／案例分層、限制都有交代；因未讀全書，章節細部與作者引文刻意不寫，符合二手材料規則。
- 台灣讀者位置：說明無繁中版（作者書頁只列英、法、西文版）、可以借圖書館英文版；把書定位成候選畫法清單，與系列任務導向文章互補；今晚動作可直接在台灣的設計工作或課程做。
- inline 連結：作者網站、訪談、投影片、兩篇論文、五篇書評／推薦、Pontis、展覽說明、四篇站內文章，第一次出現皆有連結；內文數字都放在有連結的段落。
- 圖表使用：六結構用一表呈現（結構→問題→畫法→提醒），比流程圖更適合橫向對照；案例本身是書與作者作品圖，無法重製也不硬畫；未放 diagram/flow-diagram，無需 diagram-preview。
- 站內連結：只用 written-posts.txt 已上線篇（kosara-haroz-replication、wilke-fundamentals、task-before-form、larkin-simon-diagrams）；篇名照 title 冒號前原文；同批第八批書籍導讀未提及、未連結。
- 正文規劃用語：無 order、範圍卡、弧線、L1–L5、回扣；H2 全是內容標題，沒有「限制」「台灣回扣」類固定標籤。

## post-polish

- register-scan（zh）初稿：長句 25 句（開頭 110、160 字等）、但書 4/22 段（18%）、引述區塊 2、數字密度無超標、姓名主詞 0、模板化轉折 0、一般英文術語 0。
- 處理：拆了 25 句長句（作者背景、材料清單、p.13 引文改轉述、HDI 段落、書評共識、Frascara 追問、作者後續等）；長句降到 0 句。但書 4/22 段維持 18%，落在綠與門檻之間，檢查後都是「書評不同期待」「作者自承限制」的對照，屬論點本身，保留。
- 數字密度：HDI 段保留「三個指標」「二十多種方案」；第一章表格歷史年分屬表格列不計入散文密度。
- 英文術語：把「資料映射」改「把資料對應到圖形」，其餘保留書評原文「Gestalt laws」「pre-attentive」「node-link」等術語，初出有中文。
- 模板化轉折：phrase ledger 掃描無命中；「不是…而是」只保留必要對比句（如「不是提出可檢驗假設」「不是來自受控實驗」），未連續堆疊。
- tag：原本 history 被 check:post-quality 警告無對應詞，改 design（既有 tag，文中設計／design 概念明確）。
- 保真回讀：讀完 zh 全文一次，開頭不像英文摘要；建議段是直接動作；H2 單獨讀像內容標題。英文版同步檢查句子長度與對應事實（p.13 改轉述、展覽說明歸屬、資料映射改語、Bremer 書單用詞），無新增宣稱。

## 冷讀

自己先做的冷讀（只讀渲染後正文，不看研究筆記與規劃表）：

1. 這篇講的書與論點是什麼？——Isabel Meirelles 2013 年在 Rockport 出版的《Design for Information》，224 頁，原本是出版社邀請寫給設計系學生的入門教材；她把資訊視覺化按資料結構分成六章（階層樹、關係網路、時間軸與流量、地圖、時空、文本），每章用歷史、畫法變體與案例講，理論與感知原則拆進邊欄和小示意圖。答得出。
2. 作者與書評、後來研究的差異？——作者主張由資料結構進入、整合歷史理論與實務；Kosara 稱讚小示意圖與清楚分層但嫌範圍偏簡單、缺多維與互動；Frascara 說它像百科全書但理論淺、沒有用認知原則評估例子、追問理解與記憶；Bremer 說真想學最佳實務要去看 Ware 與 Few；Caldwell 認為不綁軟體仍 relevant。書沒有可重做的實驗假設，後來研究走向實驗與重做，作者自己轉向互動與視覺化的限制。答得出。
3. 讀完我能做什麼？對系列的問題多說了什麼？——先替資料標結構，再挑兩三種經典畫法畫草圖；用五欄拆解一張圖（領域、任務、結構、資料型態、視覺編碼），用圈畫＋簡化版做小示意圖；把原則標成歷史案例、作者判斷或實驗。對系列的問題（規則依據是實驗、共識還是作者主張），這本書代表第三種＋歷史分類，提供選圖詞彙，實證收斂要靠系列其他篇。答得出。
4. 看不懂或像中國用語／翻譯腔的詞？——「節點—連線圖」「小示意圖」「資料草圖」都有白話說明；「表徵」是台灣認知科學常用詞；「流量表示（flows）」有英文原詞；「詞彙地圖」是比喻，前後文有交代。掃描 check:tw 0 blocking、0 to review，phrase ledger 無命中，未發現規劃用語或中國用語。英文版句式未過長。

獨立冷讀由主 session 另以 Codex 補做。

### Codex 獨立冷讀（主 session 另做，2026-12-19）

冷讀全文：`.work/research/infographic-design/codex-cold/ans/meirelles-design-for-information.md`。第 1–3 題檢查主張、作者與後續研究差異、讀者動作；第 4 題逐條看用語。把「用上面六個欄位／six rows」改成「上面列出的六類結構」，修正冷讀指出的欄位數對不上問題。中英同步修改後已重跑本篇檢查。

# 審稿紀錄：資訊圖表設計系列 order 70〈Data Feminism〉

- zh：src/content/posts/design/2026-12-10-infographic-data-feminism.md
- en：src/content/posts/design/2026-12-10-infographic-data-feminism-en.md
- 證據：.work/data-feminism/evidence.md
- 日期：2026-12-14

## post-verify

逐條對照 PubPub 開放版原文（Groundlane web_fetch 通過 Cloudflare challenge）與後續研究全文：

- 導論：Darden 1967 進 Langley、男性進工程職／女性進 computing pool「until they retired or quit」、處長「nobody's ever complained」、作者自述「two straight, white women ... four advanced degrees and five kids」— 已確認。
- 第 1 章 privilege hazard 原句「This is not usually intentional; it comes from the ignorance of being on top.」— 已確認。原稿寫成意譯，已改成貼近原句的翻譯。
- 第 1 章美國到 2018 年沒有全國孕產婦併發症追蹤系統 — 已確認（USA Today 2018，書中引用）。原稿開頭寫「某個城市沒人去數」與書不符，已改並加章節連結。
- 第 3 章：NYT 2012 兩張圖（「above 8 percent for 43 months」）、Stray 引語、Washington Post 長條圖「haystacks in Kansas or exports from Malaysia」、Periscopic 11,419、jittering needle「probably had less to do with the ethics of the visualization and more to do with the outcome of the election」— 已確認。Periscopic 的「Alexander Lipkins 29／93 歲」為書中圖說的單一示例，為降數字密度改成泛述。Haraway 身分由「科學史家」改為「女性主義哲學家」（她是科學史／科學哲學出身的女性主義學者，書中稱 feminist philosopher）。
- 第 4 章：Seager、Munir 原話、Facebook 2014／2015、Bivens、Public Health England 兩題式問卷、paradox of exposure、2020 普查公民身分題、Telegraph 紫綠配色、Guardian「0 people in Congress are like you」— 已確認。作者對 Telegraph 的建議原文是「說明性別不只兩種、資料裡沒有非二元者」，原稿寫成「資料只有兩種性別」，已修。
- 第 6 章：Clery 法、Emerson 三名學生、BU 調查近五分之一 vs 2014 年通報 1/2,500、三版標題 — 已確認；通報年份補上 2014；「通報數高的學校」改成原文的「投入較多資源支援受害者」。
- 第 7 章與附錄：引用比例目標、Isabel Carter 兩階段稽核、只公布彙總 — 已確認。
- Boy 2017：七個實驗、引語「Contrary to our expectations...」— 全文 PDF 已讀確認。
- Morais 2021：「at best, a small effect」— 讀作者配套網站確認。
- Dhawka 2022 三個問題、Tacheva 2022、Garbee 2020、Memria 2024 — 已確認。
- DF for AI 2024：兩個可能的新原則（環境影響、同意）、墮胎權被推翻後個人資料成「legal weapon wielded against people seeking abortions」— 全文確認；原稿「成了起訴的工具」改成貼近原文。
- Periscopic 2025 結束營業：依系列已上線〈消失的圖表團隊（2021–2026）〉，連結標題補成全名。
- 原稿「沒有人拿它和長條圖比過」超出證據範圍，改為「書裡沒有提到任何……讀者測試」。

缺口：
- 第 3 章註 42（「正在用實驗證明」所引研究）未讀到。已試：Groundlane web_fetch（全文與 question 模式皆未抓到彈出註腳）。正文只寫「正文沒有展開是哪些實驗」，不推測註腳內容。
- Morais 2021 論文 PDF 未讀全文。已試：ACM DL（403）、HAL（Anubis challenge）、curl。改用作者官方配套網站（摘要、預註冊、分析），正文不寫樣本數。
- TRAUE 書評未讀。已試：Groundlane web_fetch、curl（captcha）。未在正文使用。

## post-review

- 結構：依 book-guide-contract 順序（作者主張→七原則→細讀三章→作者自我實踐→後續研究修正→今天還值得讀嗎→替系列多回答了什麼→可執行問題＋今晚動作→參考資料）。中英 H2 數皆 10。
- frontmatter：series 名稱與 order 70、type deep-dive、tags 含 reading-guide；tldr 有具體張力（曝光的兩難、情緒圖效果沒撐住）與行動。check-post-quality 對 ethics／privacy／reading-guide 出「標題內文無明顯對應詞」WARN：reading-guide 為系列要求；privacy 已在第三個問題補上隱私字眼；ethics 對應正文的視覺化倫理，保留。
- 台灣讀者位置（6.65）：原稿前三段沒有交代與台灣讀者的關係（🟡）。已在第一段補上會員註冊表、使用者問卷、政府開放資料平台的性別欄位，讓讀者連到自己的工作；未加入未查證的台灣事實。
- 同批次文章（61、66、67、109）未連結；內部連結只用 written-posts.txt 已上線的六篇，zh 無 /en/ 前綴，en 指向 -en slug。
- 圖表（9.3）：七原則已用表格呈現，三版標題用編號清單；沒有多步驟流程或雙維定位需要另畫圖，決定不加圖。
- 機械檢查：check:references 本篇 0 error、0 warning；check-process-leak 無輸出；check:tw 0 blocking；check:no-emoji 通過。

## post-polish

register-scan（zh）修改前 → 修改後：
- 長句 24/156（15.4%）→ 8 句（約 5%），拆句時保留原意。
- 數字密度：NYT 2012 段 6 個、Periscopic 段 5 個 → Periscopic 段降到 3 個以下；NYT 段剩 5 個（2012、9 月、43、8%、年份），屬同一例子的必要數字，保留。
- 但書密度 13%、引述區塊 2、姓名當主詞 1、模板化轉折 0 — 在閾值內。
- writing-phrase-ledger 掃描乾淨。
- 「可執行動作」：結尾「今晚就能做的事」給出具體步驟（回原始表單數選項、圖說加「這份資料沒有計入」一行、問蒐集資料的人）。
- en 版同步所有修改；英文長句指標不適用 zh 閾值，人讀確認段落可讀。

## 冷讀

自己以第一次讀的讀者身分從頭讀一遍兩版：開頭能在三段內知道「為什麼要讀、讀完能做什麼」；七原則表可快速掃讀；第 4 章「曝光的兩難」與韓國動線篇的連結清楚；「後來的研究修正了什麼」把作者主張與實驗結果分開，沒有把書的主張寫成已證實。發現並修正：開頭孕產婦例子與書不符、Telegraph 建議改寫偏差、Periscopic 結尾句超出證據。

獨立冷讀由主 session 另以 Codex 補做。

## Codex 獨立冷讀

來源：/private/tmp/claude-501/s/118061649498/scratchpad/cold/ans/data-feminism.md（Codex 只讀中文版）。依主 session 轉來的四點修改，中英同步：

1. 卡住的地方
   - 「資料墨水比」：第一次出現（紐約時報那段）就用白話解釋，並連到系列〈讓重點跳出來〉。
   - 「上帝把戲」：導論段不再提這個詞；第 3 章第一次出現時，用「沒署名的俯視城市地圖」舉例說明。
   - 只輸出男女的工具：寫出名稱 FollowBias，說明為什麼這樣是在保護人：替人標上跨性別或非二元，等於沒經本人同意就公開身分。已對照第 4 章原文確認。
   - 波士頓大學的兩個比例：對照第 6 章圖 6.4 原文，補上調查是 2015 年做的、回覆率 22%、涵蓋性騷擾和整段在學期間，通報只算 2014 年一年正式報案的性侵；寫明兩個數字不能直接相除，學生的論點是差距大小。
   - 「遮住標題」：寫出具體判準（長條、座標軸、圖說能不能支持標題），以及三版圖相同時怎麼選：先刪掉超出資料的標題，再選主詞放在拿到優勢那一方的版本。
2. 翻譯腔：「對行動的承諾」「可疑的入侵者」「無法從經驗發言」「沒有被實驗撐住」都改了說法；「身在頂端的無知」和 Stray 那句是原書引語，保留原句，後面各加一句白話。
3. 規劃筆記腔：導論的閱讀順序句、「後面會一直用到的詞」「系列前面已經讀過」都改了說法；「這本書替系列多回答了什麼」改成〈問題要往前推到資料進來之前〉，縮成一段，不重複前文。
4. 批評段改成〈三種批評，各自改一個做報表的習慣〉：三條都接一句對做報表的影響，段落壓短。表單、Facebook、校園通報、三版標題這幾個案例都保留。

重跑結果：check:references 本篇無錯誤、無警告；check:tw 0 擋；check:no-emoji 通過；zh register-scan 長句約 6 句，數字最多的一段剩 4 個；check-process-leak 無輸出。

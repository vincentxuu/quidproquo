# 審稿紀錄：碰資料之前要先定哪些事：Kirk《Data Visualisation》第 3 章

檔案：`src/content/posts/design/2026-12-10-infographic-kirk-dataviz-handbook.md`（＋ `-en.md`）
日期：2026-12-15。單章導讀（使用者 2026-12-15 同意的第七批做法：只根據官方公開樣章寫）。三關依序跑完，問題直接改進中英兩檔。來源與逐條原文見 `.work/infographic-kirk-dataviz-handbook/evidence.md`。

範圍卡調整：原聚焦問題「一個視覺化專案從題目到發布有哪些決定？」需要第 4–10 章，官方樣章只有第 3 章。縮成「碰資料之前要先定哪些事」；四段流程只以一張表交代，依據是目錄與作者網站章節介紹，正文已寫明。

## post-verify

來源取得：Sage 官方樣章 PDF（curl＋pdftotext 全文）；作者網站 /book/（Groundlane web_fetch 全頁）；Sage 商品頁（Groundlane）；Datawrapper 讀書會公告（Groundlane）；Kennedy et al. 2016（White Rose PDF，curl＋pdftotext 全文）；Munzner 2009（PDF 全文）；第 2 版目錄（Groundlane web_search 圖書館書目）。

🔴 已修
1. 初稿寫 Alisson 那一點「落在對方禁區」：原文只說 "one dot far over on the right"＋角球頭球 → 改成「遠遠落在球場另一端」。
2. 初稿寫紐約時報 2016 起少做互動「理由是多數讀者不會點」：站內 nyt-graphics 篇指出「85% 不點」是誤傳，Tse 的規則是重要內容不藏在點擊後 → 改成後者。
3. 初稿寫第 3 章是「最常被跳過的一段」：無來源 → 改成 Kirk 章末原意（"tempting to race away with immersing yourself in your data, or your design thinking"）。
4. 初稿寫「工作室篇九個團隊大多從研究和整理資料開始」：該篇 tldr 說的是「研究和整理資料最花時間」 → 照該篇說法改。

🟡 已修
5. 初稿「它也不是作品集」對應 "coffee-table book" 不準 → 改「擺在桌上翻的畫冊」（en 直接引 "neither a technical book nor a coffee-table book"）。
6. Munzner "notoriously insufficient" 初譯「出了名地不可靠」→「出了名地不夠」。
7. 讀者好奇心最難的情況，初稿只寫「假設」，原文是 anticipated or assumed → 改「預期或假設」。
8. en 版站內連結篇名初稿自己改寫 → 照各篇 -en title 冒號前原字串。

🟢 Confirmed（逐條對原文，細節見 evidence）
- 作者簡介（2009 網站、2010 接案、400 多場訓練、Seeing Data 外部顧問）；第 3 版 2024-11-15 英國上市、320 頁、十章三部、200 多件例子、40 種圖型；主要讀者與「不是技術書也不是 coffee-table book」；日文版（第 2 版，2021）。
- 核心主張兩句原文（作者網站）、"a game of decisions"（Datawrapper）；讀書會 Kirk 自選 1、2、3、5、8 章，第 2 版第 3 章同為 Formulating your brief。
- 四段流程與各段內容（作者網站）；define／refine／finalise（樣章）。
- 第 3 章：正式簡報非必要；人／交付物／限制 12 項；七頂帽子仿 de Bono、作者自評；兩三種 persona；四場景；頻率與樣板；問卷未收完；記工時；字母排序與外交中立；品牌規範；技術五面。
- 用問題不用訊息（逐字）；curiosity driven；新聞標題練習；Seinfeld 四子問題；跑步例；病假兩例；known／anticipated／assumed。
- reading／feeling 描述、Nobel 長條約三倍、Buying Power（NYT 2016，將近一半初期經費）、操弄風險與界線、feeling 是少數、Finviz＋Shneiderman 1996。
- 三種體驗與引號／問號／刪節號；方言測驗 25 題；"So what?"；Alisson 10,457 次（至 2024-02）、2021 頭球絕殺西布朗；presenter 與文章附圖。
- 創意構想：System 1、Reuters 葡萄圖、剪貼簿、草圖、標出處、放手、客戶帶方案；章末 corners cut 句逐字。
- Scott Murray、Alyson Hurt、Amanda Cox 引言；章內無讀者實驗。
- Kennedy et al. 2016：46 人焦點團體、八張圖、13 人一個月日記、六因素、9 人中 7 位女性、有效性定義表。
- Munzner 2009：四層、上游錯誤句逐字、"cure disease" 太高層、introspect 不足、訪談與觀察。
- 站內引用結論與 nyt-graphics、scroll-click-static、bateman-useful-junk、series-intro、click-remember-understand、task-before-form、studio-newsroom-workflow、four-kinds-of-judgment 各篇 tldr／正文一致。

範圍聲明：只檢查了文中提出的宣告。

## post-review

- 機械檢查：check:references 本篇兩檔無錯（全站 2 個 error 是同批 cairo-functional-art、presentation-zen 的 -en 尚未寫好）；check:tw 0 blocking、0 to review；check:no-emoji 過；check-process-leak 兩檔無輸出；check-series-plan 對本篇在紀錄寫好後不再報缺。
- frontmatter：category design、type deep-dive、series 中英各自名稱、order 99、lang 正確；tags 全用既有 tag（visualization, infographic, reading-guide, book, workflow）。
- tldr：資訊型，第一句就是四段＋第一段三件事，最後一句是限制與動作；無自指、無「不是…而是」（初稿「而不是用猜的」已改）。description 描述內容，與 tldr 不重複。
- 結構（book-guide-contract 正文先後）：開頭三段＝作者、年份、讀者＋讀哪一章（官方樣章）、為什麼這章能代表（全書主張是決定的順序；Kirk 自選必讀章）＋讀完能做什麼 ✓；1a 核心主張原文（作者網站）✓；2 論點本身：四段流程表＋第 3 章四個決定逐節講完 ✓；3 作者寫法：問句清單＋從業者引言、無實驗 ✓；4 後來研究：Seeing Data、Munzner、新聞業互動資料、插畫立場重做 ✓；5 今天值不值得讀＋範圍 ✓；6 回答系列問題（六步第一步「定目標」被攤開成情境＋問題；接到選形式與工作室流程；agent 指令）✓；7 一頁簡報範本＋今晚動作 ✓。
- 沒讀到的章：正文只用目錄與作者網站介紹，標明出處，沒寫成「書裡怎麼說」。
- 檢法：遮掉「後來的研究」以後，讀者仍能說出簡報的三組情境因素、用問題定目的、兩個軸 ✓。後續研究段約占正文兩成。
- 圖表使用：四段流程一張表；簡報範本用 text 區塊。第 3 章本身是清單，不另畫流程圖（流程細節不在公開正文內，畫了會超出讀到的範圍）。
- inline 連結：作者、書、樣章、Datawrapper、兩篇論文、八篇站內文第一次出現都有連結。
- 站內連結：只連 written-posts.txt 已上線篇；同批（Cairo、Tufte、簡報禪等）未提及。
- 正文無規劃用語；H2 都寫內容，無固定標籤。

## post-polish

- register-scan（zh）修改前：長句 18 句、但書 14%、引述區塊 3、數字密度第一段 12 個、模板化轉折 1 處（「不是圖表型錄，而是時間表」）。
- 處理：拆了 15 句長句（作者介紹、讀完能做、決定牽動、四場景、七頂帽子、時程、大富翁、Finviz、三種體驗拆成三段、Kirk 寫法、Munzner、紐約時報、工作室、AI 出圖）；第一段刪掉 2009／2010／2019 等年份與頁數，數字降到 6 個（多為書名、年份）；模板句改成「更像一張時間表，圖表型錄只是第 6 章的一部分」。
- 修改後：長句 7 句（多數含 markdown 連結網址被算進字數），但書 13%，引述區塊 3，姓名當主詞 0，模板化轉折 0，phrase ledger 無命中。
- 英文版依修改後的中文撰寫，句長同步。

## 冷讀

不能派子 agent，先自己只看渲染後正文做冷讀；獨立冷讀由主 session 另以 Codex 補做。

1. 這篇講的論點是什麼？——Kirk 認為做視覺化是一連串有先後的決定；第一段「擬定簡報」在碰資料前先定情境（人、交付物、限制）、目的（用問題寫；讀取或感受；解說、展示或探索）與最初的畫面。能從前三段＋前四個 H2 答出。
2. 作者怎麼說，後來的研究差在哪？——作者靠從業經驗與例子，沒有實驗；Seeing Data 補了讀者信任來源、既有立場、時間分配；Munzner 同意上游錯誤會擴散，並要求去訪談觀察讀者而不是假設；新聞業資料支持他對探索型的警告；插畫重做提醒感受語氣會傳出立場。
3. 讀完能做什麼？對系列問題多說了什麼？——填一頁簡報、寫十個問題圈一到三個、把「假設」的讀者拿去問真人；系列「定目標」那一步不只三選一，還要寫情境與問題，再接選形式。
4. 看不懂或像中國用語的詞：初讀時「作品集」對不上 coffee-table book（已改）；「框定」（framing）略生硬，但在表格中是 Kirk 四視角的對譯，保留；未見規劃用語。

## Codex 獨立冷讀

主 session 以 Codex 對中文版做獨立冷讀（只給正文），原文存 `/private/tmp/claude-501/s/118061649498/scratchpad/cold/ans/kirk-dataviz-handbook.md`。結論：讀者能說出主張（做圖前先弄清誰看、想知道什麼、在什麼情境看）與今晚動作；卡點與修法如下，中英同步改。

讀者卡住的地方
1. 「一頁簡報」被讀成 PPT → 全文改稱「需求單」，第二段明講 brief 是開工前的一頁需求確認單，不是投影片；範本 H2 改「一頁需求單範本」。
2. 「角度、框定、焦點、排列」看不懂 → 這四個詞的定義在第 5 章，公開樣章沒有；作者 2014 年部落格只有攝影比喻、沒有逐詞定義，自己下定義等於替書代言。處理：刪掉四個標籤，只寫「決定從資料裡挑什麼講（第 5 章）」。
3. 駕駛艙、道具分類依據不明 → 補一句依據（讀者有多少時間和耐心＋圖拿來幹嘛），並示範：產品儀表板屬駕駛艙（Kirk 原例就是組織營運儀表板），截圖放進週會投影片就變成道具。
4. 「語氣：讀取或感受」→ 改成「精確讀值，還是抓大意」，交代 Kirk 原本叫 tone、兩端叫 reading／feeling。
5. 讀者「直接認識／預期／假設」混淆 → 範本中讀者欄拿掉這個分類，移到【目的】：「這些問題是讀者說過的（已知）／我判斷的（預期）／我猜的（假設）」；正文補一段：分類看的是讀者的問題，不是認不認識讀者；天天見面的主管沒說過想知道什麼，仍是「預期」，直接去問。

翻譯腔
- 「承接他的好奇心」→「他想問什麼，你照著回答」；「服務預期或假設中的好奇心」→ 改寫成有沒有把握；「忠於底下的資料」→「畫出來的東西要和資料相符」；「細節按需」→ 保留英文原句並加白話；「放手往前」→「把構想丟掉，不要硬套」；「最少可以是什麼」→「至少要做到什麼」並列出 Hurt 的三項。核心主張英文引句後補一句白話。

規劃筆記腔
- 「第一個檢驗點」→「第 3 章列的就是這一批」；「這一節的另一半是限制」→「構想也有用不上的時候」；「要知道的範圍」→「讀之前先知道幾件事」；H2「對『做一張圖先定目標』補了什麼」→「定目標這一步，要寫的比三選一多」；「它也補了〈工作室與編輯部…〉前面的一段」整句刪除（連同該連結）。

會被跳過的段落
- 「全書的四段」H2 與表格刪除，併成上一節的一句流程說明。
- 「Kirk 怎麼寫」從業者引言刪到只剩 Alyson Hurt 一則（附三項白話），H2 改「這一章靠的是經驗，不是實驗」。
- 系列關聯段從三段縮成兩段，刪工作室篇與 click-remember-understand 的連結。

新增
- 「填好的範例：給各部門主管的病假趨勢」：用書中病假例完整填一次範本（標明細節為示範假設），並示範一條限制（部門照組織表排）如何決定後面的圖（不能照大小排序 → 要標平均線）。

改後重跑：check:tw 0 blocking；check:no-emoji 過；check:references 本篇無錯；check-process-leak 兩檔無輸出；register-scan 長句 10→7 句（多含連結網址）、但書 11%、引述 3、模板化轉折 0；phrase ledger 無命中。

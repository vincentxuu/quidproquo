# 審稿紀錄：走勢小圖（sparkline）該怎麼用：Tufte《Beautiful Evidence》

檔案：`src/content/posts/design/2026-12-10-infographic-tufte-beautiful-evidence.md`（＋ `-en.md`）
日期：2026-12-15。三關依序跑完，問題直接改進中英兩檔。來源與逐頁重點見 `.work/infographic-tufte-beautiful-evidence/evidence.md`。

範圍：這本書沒有官方樣章，只讀作者本人貼在官網的出版前草稿（books-public-text.md 該行列的四個來源）。走勢小圖章修訂稿 17 頁全讀（Wayback thread 0001OR、頁面圖從官網 wp-content 取得）；箭頭章草稿 8 頁全讀；腐敗手法章草稿公開的 9 頁全讀；PowerPoint 章只確認它是書中一章，內容交給系列已上線的 PowerPoint 篇。範圍卡要求的 mapped pictures 章沒有公開正文，聚焦問題（sparkline 與證據的呈現是什麼主張）仍可由公開章節回答；mapped pictures 只用 Engelhardt 書評的描述一兩句帶過，並在正文標明出處。

## post-verify

工具：Groundlane web_fetch／web_search；Wayback 與官網圖檔用 curl 下載後逐頁看圖；Few PDF、Goffin PDF 用 pdftotext。

🔴 已修
1. 初稿寫 SARS 圖「從廣東的病例開始」：Tufte 原文說圖從香港的 Patient 1 開始（不是廣東的 patient zero）→ 改成「從香港的 1 號病人開始，追蹤病毒怎麼從廣東經香港傳到…」。
2. 初稿寫 Google 試算表 SPARKLINE「選項裡有起點、終點、最高、最低的顏色」：說明頁只有 column／winloss 有 firstcolor／lastcolor／highcolor／lowcolor，line 沒有 → 改成「直條和勝負圖還能…」。
3. 初稿把 Torsvik 的結果寫成「用走勢小圖時學生更少判成超出參考範圍」：原文是 McNemar 檢定，只比較兩種畫面判讀不一致的那些案例 → 改成「同一份資料在兩種畫面判讀不一致時，走勢小圖那一邊更常被判成在範圍內」。
4. 初稿寫「被實驗打到的是只留下線的簡化版」：Torsvik 的走勢小圖其實有灰色參考帶，只是沒有數字 → 改成「有灰帶、沒有數字」，並在實驗段補上這個條件。
5. 初稿引了《9/11 委員會報告》官網連結並列入參考資料：本篇沒讀報告本身，只讀 Tufte 草稿的引文 → 刪連結與參考資料，正文寫成 Tufte 舉的例子。
6. 初稿寫 PowerPoint 章「就是他 2003 年的小冊」：Engelhardt 原文 "Most of this chapter has already been published" → 改成「大部分就是」。
7. 初稿寫股票 App、網站後台「也常用」：無來源 → 改成 Tufte 官網走勢小圖頁收的 Apple Watch、Twitter 後台例子。

🟡 已修
8. 「指標報到小數點後四位」→ 原文 "4 significant digits"，改「四位有效數字」。
9. 「肝硬化分流手術」→ 原文 portacaval shunt for esophageal bleeding，改「門靜脈分流手術（治療食道靜脈出血）」。
10. Engelhardt「前五章比後四章有用得多」→ 原文 "will be of more use"，刪「得多」並補「對做資訊設計的人來說」。
11. 「資料密度多出 5 到 500 倍」→ 原文是 "data densities 5 to 500 times those of conventional statistical graphics and tables"，改寫成密度倍數。
12. Tufte 隨機序列：原文是依戰績與主客場加權產生十條隨機序列，不是把真實順序打亂 → 改寫。

🟢 Confirmed（逐條對原文，細節見 evidence）
- Tufte 身分（官網 About）；Graphics Press；2006 年 7 月出版（Few）；全書九章（Engelhardt）。
- 書頁主張原句 "Evidence is evidence…"；定稿導言 "Making an evidence presentation is a moral act…"（Few 轉引 p.9）與草稿 "Making a presentation…" 的字句差異。
- 走勢小圖章：血糖五步與 80 次讀數、定義原句、11 點字母 20–100 個細節、wordlike 命名回覆、NYT 10 檔基金與 PIMCO、歐元紅藍標色、近因偏誤、棒球 161 場與紅色完封、Galileo 1613、長寬比 45° 引 Cleveland 與實務建議、去量化、外框問句原文、摩爾紋、定稿 46–63 頁（官網）。
- 箭頭章：Barr 1936、1890–1935、51 支箭頭、"what exactly do the arrows mean?"、未來主義與現代建築的缺箭頭、地圖 34／15／17 種線、SARS 圖五點做法、助理院長組織圖、33 棵共識樹與 54.97 百萬年；定稿 p.70 結論句（Engelhardt 轉引）。
- 腐敗章：道德行為、"open mind but not an empty head"、9/11 被動語態、HBR 1998 3M 三種因果模型、Chalmers 53／6／0／47／34、統計詞借光、三個 Ask 問題。
- Few：最喜歡走勢小圖章與原句、推了兩年、2,000 張投影片與 28 本書未交代、文字與圖的處理差異、雕塑章離題。
- Engelhardt：IDJ 15(2) 190–193、草稿貼網、mapped pictures 描述、第四、五章描述、修辭花招與史達林閱兵、1–5 章較有用、"running out of focus"。
- Bauer 2010：12 名醫師、4 病人、3.6 vs 4.4 分鐘、37% 不一致、輕微異常在表格較易發現、設計檢討原句。
- Torsvik 2012：20 名醫學生、四種畫面、灰帶無數字、較快、複雜病例 16／20 偏好、表格紅字、結論。
- Goffin 2015：12 名博士生、四種位置差異不到半秒、矛盾條件時多照小圖回答（45% vs 17%）。
- Google SPARKLINE 語法與 ymin／ymax 選項。

範圍聲明：只檢查了文中提出的宣告。

## post-review

- 機械檢查：check:references 本篇兩檔無 error／warning；check:tw 0 blocking、0 to review；check:no-emoji 過；check-process-leak 兩檔 0；register-scan 跑過（見 post-polish）。
- frontmatter：category design、type deep-dive、series 中英名稱（資訊圖表設計／Infographic Design）、order 28、lang 正確；tags 全用既有 tag（visualization, infographic, reading-guide, book, tables, health）。
- tldr：資訊型，第一句是定義與用途，第二句是實驗發現，第三句是做法；無自指、無「不是…而是」。description 描述內容，與 tldr 不重複。
- 結構（book-guide-contract）：開頭三段＝誰何時為何＋讀哪幾章（官方草稿）與為什麼這三章代表核心＋讀完能做什麼 ✓；1a 書頁主張原句＋導言道德句，三章當成主張的三個考驗 ✓；2 論點本身（血糖五步、定義、例子、四條做法、箭頭章、腐敗章）先講完 ✓；3 作者寫法（精選例子、沒拿讀者測、書評逐點對照）✓；4 後來研究（Bauer、Torsvik、Goffin、論壇讀者的刻度問題、Tufte 自己的隨機序列提醒）✓；5 今天值不值得讀（哪章值得、哪些可略）✓；6 回答系列問題（一條規則同時落在「有實驗」與「作者主張」兩格）✓；7 判斷表＋今晚三步 ✓。
- 檢法：遮掉第 3 節以後，讀者能說出走勢小圖是什麼、怎麼做、箭頭章與腐敗章的主張 ✓。查證與後續研究段合計約三成，未超過一半。
- 沒讀到的章：mapped pictures、圖文整合、Minard、雕塑只在「沒公開的幾章」一段，句句標明「依 Engelhardt 的書評」，沒有寫成「書裡怎麼說」。
- 站內連結：只連 written-posts.txt 已上線篇（boxes-lines-arrows、tufte-powerpoint-columbia、when-to-use-tables），篇名取 title 冒號前；同批篇未提及。
- 正文無規劃用語；H2 都寫內容。
- 圖解：用文字字元模擬的走勢小圖對照表（標明示意資料）與判斷表；沒有流程或依賴關係需要另畫圖。
- 台灣用語：sparkline 譯「走勢小圖」與站上 when-to-use-tables、table-typesetting 一致。

## post-polish

- register-scan（zh）初稿：長句 17、但書 11%、引述區塊 1、數字密度 8 段 ≥4、姓名主詞 0、模板轉折 0、英文術語 0；phrase ledger 無命中。
- 處理：拆開 12 句長句（作者介紹、讀哪幾章、讀完三件事、導言轉引、三個考驗、Barr 封面、Engelhardt 引句、3M 案例、Chalmers、沒公開的章、Few 段、Bauer 方法、SPARKLINE 說明、今晚第 2 步）。修改後長句 6 句，皆在 60–74 字，含括號說明或冒號列舉，保留。
- 數字密度：開頭範圍段、Chalmers、Bauer、Torsvik 的數字是例子本身（年份、章頁、樣本與結果），每個主張只留一個讀者用得上的數字；統計詞（隨機對照試驗、統計顯著）第一次出現都附白話。
- 英文版依修改後中文同步，句長同步拆開。

## 冷讀

自己先做的冷讀（只讀渲染後正文，不看研究筆記與規劃表）：

1. 論點是什麼？——Tufte 2006 年的《Beautiful Evidence》主張證據不分文字、數字、圖；走勢小圖是嵌在文字與表格裡、字一樣大的線，配灰色正常範圍帶與最新數字；箭頭應該像地圖圖例一樣區分意義；讀者要追問證據是不是被挑過。答得出。
2. 作者怎麼說、後來研究差在哪？——Tufte 用精選例子與資料密度論證，沒有讀者測試；Bauer 與 Torsvik 發現走勢小圖判讀趨勢快，但剛好超標的值容易漏看；Goffin 發現文字和小圖矛盾時讀者信小圖；Few 與 Engelhardt 指出他自己沒交代樣本、修辭花招。答得出。
3. 讀完能做什麼？對系列多說了什麼？——依讀者判斷選走勢小圖或數字，或兩者都放；試算表加 SPARKLINE、決定共用刻度、留最新數字並標紅。系列多了「同一條規則一半有實驗、一半是作者主張」。答得出。
4. 看不懂或像中國用語的詞——「去量化」第一次出現有解釋；「摩爾紋」附白話；「沾光」口語可懂；「循證醫學」台灣醫界常用；無規劃用語。

獨立冷讀由主 session 另以 Codex 補做。

### Codex 獨立冷讀（主 session 另做，2026-12-15）

冷讀全文：`/private/tmp/claude-501/s/118061649498/scratchpad/cold/ans/tufte-beautiful-evidence.md`。第 1–2 題答得出（主張與今晚動作）。第 3–5 題逐條處理，中英同步：

1. 卡住的地方
   - 「被去量化」→ 補白話：線看得出上下起伏，卻讀不出任何一點是多少；唯一確定的是最右邊那點就是旁邊的數字。
   - 「高解析度」→ 補一句：指一小塊地方塞進多少筆資料（一條字寬的線裝 80 次讀數），不是螢幕像素。
   - 45 度 → 改成目測法：像尖刺就拉寬、近乎平的就拉高；引草稿 "lumpy profile rather than a spiky or flat"；試算表裡拉欄寬、列高；今晚第 1 步同步加上。
   - 33 棵樹的共識 → 刪掉演化樹細節，壓成一句「圖說上的數字寫得精確，不代表背後資料那麼準」。
   - 「結論是不是來自整理證據的方法」→ Tufte 三問改寫成自然中文，接著列營運報告的三件具體檢查（資料範圍誰定、算法是否看了結果才改、句子有沒有主詞）。
2. 翻譯腔
   - 「證據呈現的腐敗手法」→ 章名保留英文，中文寫「報告裡的造假手法」「報告和簡報裡常見的造假與誤導手法」。
   - 「是一個道德行為」→「拿證據出來講，不只是技術活，也是品德問題」。
   - 「理解它、推論它、評估它」→「看懂它、從它推出結論，再判斷它可不可靠」。
   - 「對手術表現出明顯熱衷」→「大力推薦這種手術」。
   - 「影響分析的完整」→「作者想要的答案有沒有左右分析」。
   - 連帶改：「只講結果，不講原因」→「只講結果，不講是誰做的」；「挑資料」→「只挑對自己有利的資料」；SARS 做法「專注在因果」「可信度」→「每支箭頭只代表一件事」「交代來源」。
3. 筆記感
   - 刪「挑這三章，是因為…」「三個考驗」「這個系列一直在分三種規則」「落在兩格」；改寫成內容本身（走勢小圖哪部分有實驗、哪部分是 Tufte 的主張）。
   - 開頭第二段壓成三句：讀哪三章草稿（各附連結）、草稿與定稿差異一例（Making a presentation → Making an evidence presentation）、沒公開的章只引書評。
4. 會跳過的段落與順序
   - 「PowerPoint 那一章與沒公開的幾章」整節刪除，壓成「值不值得讀」一節裡的兩句加連結。
   - 調整順序：血糖例子 → 實驗（漏看超標值）→ 判斷表，緊接在核心主張之後；箭頭、報告檢查、書評放後面；今晚動作維持在最後。
   - description 同步改用「報告造假手法一章」。

重跑：check:references 本篇無 error／warning；check:tw 0 blocking；check:no-emoji 過；check-process-leak 0；check:series-plan 過；register-scan（zh）長句 6 句（60–68 字，問句或括號說明）、但書 10%。

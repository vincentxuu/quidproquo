# 審稿紀錄：醜、壞、錯三種圖怎麼分：Wilke《Fundamentals of Data Visualization》

檔案：`src/content/posts/design/2026-12-10-infographic-wilke-fundamentals.md`（＋ `-en.md`）
日期：2026-12-14。三關依序跑完，問題直接改進中英兩檔。來源與逐條原文見 `.work/wilke-fundamentals/evidence.md`。

## post-verify

來源取得：書的正文從授權公開的線上版讀（clauswilke.com/dataviz，CC BY-NC-ND 4.0）；另把 GitHub 原始碼淺層 clone 下來去掉 R chunk 讀正文、數蓋章次數；線上 introduction.html 以 Groundlane 對照，與原始碼一致。Correll 2020（arXiv abs＋HTML v2，Groundlane）、VizLinter 與 McNutt & Kindlmann（PDF，curl＋pdftotext）、作者網站（Groundlane）、繁中版書目（Groundlane web_search 取得博客來／天瓏／華通頁內容）。

🔴 已修
1. 初稿寫 Wilke「引用 Haroz 2015 的研究顯示切段有助讀長度」寫成本站直接陳述 → 改成「他引用 Haroz 等人 2015 年的研究，說…」，歸屬回 Wilke（原文 "research into human perception suggests…[@Haroz_et_al_2015]"）。
2. 初稿寫 VDQI 帶起「資料墨水比、chartjunk、sparkline」：Wilke 書目確實這樣寫，但 sparkline 一般認為出自 Tufte 後來的著作，出處有爭議 → 刪掉 sparkline，只留資料墨水比與 chartjunk。
3. 初稿寫第 5 章圖型索引「是全書最常被直接拿來用的一頁」：無來源 → 改成「選圖時可以直接查」。
4. 初稿寫 VDQI「是資料視覺化最有名的一本書」：無來源的評價 → 改成陳述它帶起的概念。

🟡 已修
5. Bateman 重做原寫「結果不太穩定」太模糊 → 改成站上已核對篇的說法（2023 年重做四次，長期記憶優勢在線上版消失），並連到該篇。
6. McNutt & Kindlmann 場地原寫「VisGuides 2018」 → 依 c4pgv.dbvis.de 掛檔改為「IEEE VIS 2018 C4PGV workshop」。

🟢 Confirmed（逐條對原文，細節見 evidence）
- 作者身分（UT Austin 整合生物學教授；cowplot、ggridges；ggplot2 contributor；2019 出版）；線上版是校對前原稿；CC BY-NC-ND 4.0；繁中版張雅芳譯、歐萊禮 2020。
- 核心主張原文；序言 "gospel"、ear／eye、書中沒有程式碼；三部結構、照訊息分章與 "only statisticians" 引句；只談靜態圖。
- 三級定義逐字；圖 1.1 四格內容；未標記＝可接受；ugly 最主觀、ugly／bad 界線會移動。
- 蓋章數：stamp_bad 42、stamp_ugly 24、stamp_wrong 4（原始碼 grep）；wrong 四例逐一對到程式碼與圖說。
- 橋梁圓餅 135%（wrong）與並排長條（bad，"not technically wrong"）。
- Hawaii 從 $50,000 起（bad）；比例墨水原則出自 Bergstrom & West；對數軸長條規則（線性從 0、對數從 1）；FB 股價 "questionable even without the shading"。
- 彩虹長條 ugly、德州彩虹地圖 bad；Okabe–Ito 八色表在第 19 章。
- 第 24 章 "only one single lesson"；三個版本的評級；印刷尺寸檢查法。
- 書目 Historical texts 說明與 Tufte 評語逐字；第 23 章 "within reason" 強調、"neither elegant nor easy to decipher"、"modern art"、"of two minds"。
- 第 10 章 "A case for pie charts"；聯邦議院席次（SPD 214＋FDP 39 > CDU/CSU 243）。
- Correll 2020：折線與長條無穩定差異、斷軸記號無效、讀者報數準確時誇大仍在。
- VizLinter 41 條規則、只管構造錯誤、"no clear right or wrong judgment" 逐字；McNutt & Kindlmann "configured to taste and selectively ignored"、拼字檢查類比。
- Franconeri 2021、Skau & Kosara 2016 沿用站上已核對篇的說法，結論句一致。

範圍聲明：只檢查了文中提出的宣告。
下一步（未完成前不能 commit）：post-review、post-polish。

## post-review

- 機械檢查：check:references 兩檔無錯（全站 2 個 error 是同批 dear-data 的 -en 尚未寫好，非本篇）；check:tw 0 blocking；check:no-emoji 過；check-process-leak 兩檔無輸出（0）；check:links 22 條無壞連結（books.com.tw 403 擋機器人，內容已由 Groundlane 搜尋結果讀到）；diagram-preview 中英兩版 ✓，看過淺色、深色、手機截圖。
- frontmatter：category design、type deep-dive、series 中英各自名稱、order 109、lang 正確；tags 全用既有 tag（visualization, infographic, reading-guide, book, agent-skills, lint）。
- tldr：資訊型，第一句就是三級定義，第二句是分量，第三句是動作；無自指、無「不是…而是」。description 描述內容，與 tldr 不重複。
- 結構（book-guide-contract 正文先後）：開頭三段＝誰、何時、為何＋讀哪幾章與為什麼＋讀完能做什麼 ✓；1a 核心主張原文（"part art and part science"）＋序言 "gospel" ✓；2 論點與例子講完（三級定義、四格示範、全書判例）才談 Tufte 與後續 ✓；3 作者寫法逐點對照（Tufte、圓餅、軸標籤）✓；4 後來研究（Correll、Franconeri、Skau & Kosara、Bateman 重做、linter）✓；5 今天值不值得讀＋三個範圍限制 ✓；6 回答系列問題（證據強弱 vs 嚴重程度兩個維度）✓；7 判斷方法（兩題分級＋處理表）與今晚動作 ✓。
- 檢法：遮掉「後來的研究」以後，讀者仍能說出三級是什麼、各舉一例 ✓。後續研究段約占正文兩成，未超過一半。
- 對象覆蓋：書的定位、三部結構、照訊息分章、只談靜態圖、無程式碼都有交代；只深讀三分法相關章節，開頭第二段寫明理由。
- 台灣讀者位置：開頭交代繁中版書名與譯者；範圍限制寫明沒有中文排版；agent 處理段對應本站系列的 skill 做法。
- inline 連結：每個章節、論文、站內篇第一次出現都有連結；數字（135%、4 張、41 條、5 萬美元）都附在有連結的段落。
- 圖表使用：分級流程有 1 張決策圖＋1 張處理表；三級判例用清單，不另畫圖（例子本身是書裡的圖，連到原章節）。
- 站內連結：只連 written-posts.txt 裡已上線的篇（newsroom-rules-evidence、focus-over-declutter、pie-3d-area、bateman-useful-junk、four-kinds-of-judgment），篇名取 title 冒號前原字串；同批的 Neurath、Dear Data、Data Sketches、Data Feminism 未提及、未連結。
- 正文無規劃用語（order、範圍卡、弧線）；H2 都寫內容，沒有「限制」「台灣回扣」這類固定標籤。

## post-polish

- register-scan（zh）修改前：長句 16 句、但書 24%、引述區塊 2、數字密度 6 段 ≥4。
- 處理：把 12 句長句拆開（作者介紹、讀哪幾章、序言 eye/ear、統計教科書分法、橋梁圓餅、第 24 章界線、Tufte 出版與歷史文獻、資料墨水比、白格線、Franconeri、聯邦議院、Okabe–Ito、系列問題三例、今晚動作）。修改後長句 4 句，剩下的是含英文引句的句子或冒號列舉，保留。
- 但書 24%：落在綠與該處理之間；檢查後多數是對照句（Wilke vs Tufte、bad vs wrong），屬論點本身，不刪。
- 數字密度：四格示範那段 9 個數字是 A＝3、B＝5、C＝4 與 1、3、2 的對照，例子本身就是數字，保留；其餘段落 4–5 個數字多為章號，不影響讀。
- 姓名當主詞 0 段；模板化轉折 0；一般英文術語 0；phrase ledger 無命中。
- ugly／bad／wrong 保留英文：書的標籤原文，正文第一次出現附中文（醜／壞／錯），後文用英文避免和一般語意的「壞」「錯」混淆。
- 保真回讀：從頭讀到尾一次，開頭不像英文摘要；agent 段對讀者直接說話；H2 單獨讀像內容標題。英文版依修改後的中文撰寫，句長同步。

## 冷讀

自己先做的冷讀（只讀渲染後正文，不看研究筆記與規劃表）：

1. 論點是什麼？——Claus Wilke 2019 年的書，用 ugly（美感問題但讀得對）、bad（知覺問題會讀錯）、wrong（數學錯、讀不出正確數字）三章蓋在有問題的圖上；全書 wrong 只有 4 張，例子是無刻度長條、135% 圓餅、log 軸標題、負年齡密度；bad 例子是從 5 萬美元起的長條、彩虹地圖。答得出。
2. 作者怎麼說、後來研究差在哪？——Wilke 把 Tufte 放進歷史文獻，批評過度極簡；截斷軸他判 bad，Correll 2020 支持並擴到折線、斷軸記號無效；去雜訊的實驗證據不足支持 Wilke；三分法本身沒人實驗，但 linter 只管構造錯誤，界線和 wrong 接近。答得出。
3. 讀完能做什麼？對系列多說了什麼？——用兩題把規則分 W／B／U，W 寫腳本擋、B 警告附證據、U 讓人挑；系列多了「嚴重程度」這個和「證據強弱」分開的維度。答得出。
4. 看不懂或像中國用語的詞——「判例」「蓋章」是比喻，前文有交代；「知覺」台灣心理學用法；未發現規劃用語。英文版第一格圖字貼邊已修。

獨立冷讀由主 session 另以 Codex 補做。

### Codex 獨立冷讀（主 session 另做，2026-12-14）

冷讀全文：`/private/tmp/claude-501/s/118061649498/scratchpad/cold/ans/wilke-fundamentals.md`。問題與修法（中英同步）：

1. 看不懂的地方
   - 「135%」：讀者問「每座橋算兩次為什麼不是 200%」→ 改寫成材質三塊已是 100%，年代只畫早期與現代兩塊、約占 35%，這些橋被算第二次，所以是 135%（依第 11 章原文與圖說）。
   - 「長條看起來是 1、3、2」：→ 補上錯誤版的做法：y 軸從 2 起畫、刻度數字全拿掉，露出的長度只剩 1、3、2（依 introduction.Rmd 的 p4：ylim 2–6.2、labels 空白）。
   - 對數軸長條從 1 起：→ 先用一句白話講對數軸（每格乘同一倍數、沒有 0），再講長條只適合比值、1 代表一樣大。
   - 「讀不出來就是 wrong」會和「字小讀不清楚算 bad」衝突：→ 第一題改成「就算放大、慢慢看，還拿得到正確數字嗎」，補一句 wrong 是圖本身沒有正確答案；加一段用第 24 章字級示範（字小→放大讀得到→不是 wrong→一般距離會讀錯→bad；只是偏小→ugly）。決策圖第一格與連線文字同步改。
   - 密度曲線到負值：→ 補一句密度曲線怎麼來、程式不知道年齡不能為負（氣溫可以），邊界要由人設定。
2. 翻譯腔：「坐實」→「證實」；「給這個立場撐了腰」→「支持這個立場」；「怎麼落地」→「怎麼套到真的圖上」；「補上的是另一個維度」→「多問了一件事」；「兩頭都畫」整句隨 Tufte 段重寫刪除；另把「撐腰」「兩個維度」也換掉。
3. 規劃筆記腔：「所以這篇也會讀判例最多的幾章」→ 改成直接列四章並說下面會舉例；「這句話後面會用到」→「這也提醒了讀這本書的方式」；H2「這本書替系列回答了什麼」→「證據強弱之外，再問違反的後果」；「分級的問法可以收成兩題」→「替一條規則分級時，照順序問兩個問題」。
4. 〈對 Tufte 的評價〉讀者會跳過：→ 整節重寫並壓短（三段），H2 改為「格線該刪到哪裡：Wilke 和 Tufte 的分歧」。開頭一句交代 Tufte 是誰與資料墨水比，連到站上〈PowerPoint 讓人變笨嗎〉；用第 23 章鐵達尼號六格小圖刪格線前後的差別帶出兩人立場；最後一句給做報表時的取捨。刪掉白格線／Haroz 那段（與主線無關）。
   - 冷讀另希望沒有清單的讀者能拿到十條起點規則：主 session 未要求，這輪不加。

改後重跑：check:references 0 error；check:tw 0 blocking；register-scan 長句 3 句（剩含英文引句或冒號列舉的句子）；check:no-emoji 過；check-process-leak 兩檔 0；diagram-preview 中英 ✓。

### 2026-12-19 圖表改版

依「文章圖解路由」把本節舊版 `diagram` 框線流程圖換成 `infographic-design` 規則產出的獨立 SVG（`public/images/posts/2026-12-10-infographic-wilke-fundamentals/rule-levels.svg` 與 `-en.svg`）：兩個編號站點、單一綠色續行路線、三個出口各接處理動作，中英同步。同一節的盲選測試舊版 19/30、新版 28/30（單篇文章、一位 AI 評審，僅作方向性訊號；檔案在 `.work/article-trial-20261219/wilke/`）。新版 SVG 以 760px 與 375px 寬、淺色與深色檢查文字外框無越界與重疊；圖說改放 `<figcaption>`，SVG 不再重複一次來源句。

2026-12-19 顯示比例修正：SVG 原本 `width="760"` 配 `viewBox 376`，字級被放大約兩倍、圖高 1083px 佔滿欄寬；改為顯示寬 480px（中文 480×684、英文 480×712），與正文比例對照後修正，圖文內容未變。

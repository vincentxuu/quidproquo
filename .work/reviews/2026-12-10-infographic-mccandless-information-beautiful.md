# 審稿紀錄：McCandless《Information is Beautiful》與設計界的批評（order 65）

檔案：`src/content/posts/design/2026-12-10-infographic-mccandless-information-beautiful.md`（＋ `-en.md`）
日期：2026-12-19。二手材料導讀；三關依序跑完，問題直接改進中英兩檔。來源與逐句核對見 `.work/infographic-mccandless-information-beautiful/evidence.md`。

## post-verify

來源取得：Groundlane `web_search`／`web_fetch` 讀 Few 部落格三篇與官網兩頁、FlowingData、Ministry of Type、Backreaction；`curl`＋`pdftotext` 讀 Few 2017 PDF、官方試讀本 PDF；`curl` 讀 SmartData Collective、Artefact、Vox 2014、Caffeine Creative、PRINT Lupi 原文；TED 頁面為 JS 動態，改抓頁內 `ld+json` 的官方逐字稿全文（16,853 字元）。平行 5 個 Groundlane search 撞 `CONCURRENCY_LIMIT` 後改循序成功。Simon Rogers 2022（429）、Guernica（Cloudflare 擋）未用，未進參考資料。全部實際引用來源皆 ✅ 讀過正文。

🔴 已修
1. 初稿 Mountains Out of Molehills 把「swine flu」誤譯為「漩渦」→ 改「豬流感」；「killer wasps」的「殺人蜂」改「殺人黃蜂」，避免與 killer bees 混淆。
2. 英文初稿把 Few「More than anyone else working in data visualization today, McCandless has influenced…」掛在 2011 年連結（p=935）→ 該句實際出自 2015-10-28（p=2154）；改為 2015 連結與轉述，下一段保留完整引句。
3. Backreaction 書評連結多出 `-by` → 修正為原文網址。
4. 簡繁轉換殘留「看见」→「看見」；「TED 演講里」→「裡」；「別的颜色」→「顏色」。英文檔案結尾殘留 `"""` 字串 → 刪除。
5. 中文 tldr「重點是」觸發 check:post-quality 意義抬高警告 → 改「作者說他的目標是…」。

🟡 已修
6. 「眼糖」為 eye candy 直譯，改成「吸睛糖衣（eye candy）」，保留英文與原意。
7. 初稿稱「試讀本封底」→ 改「試讀本最後」，避免誤指 PDF 一定有實體封底。
8. 英文 "the next turns into a chart" → "the next features a chart"；"Colours and Culture" 跨頁與正文的 "Colours in Cultures" 以 Few 部落格用名為準（試讀本頁面名為 Colours and Culture，正文寫 Colours in Cultures 並未宣稱跨頁標題，已無誤導）。

🟢 Confirmed（逐條對原文）
- TED 2010：視覺化定義、"Failing that, visualized information can just look really cool."；Billion Dollar-o-Gram 顏色三色（紫打仗、紅捐出、綠賺錢）、OPEC 780bn vs climate fund $3bn、Africa debt 227bn、financial crisis 11,900bn；Mountains 山峰清單（豬流感、禽流感、SARS、千禧蟲、小行星、殺人黃蜂）、電玩暴力每年兩個高峰（十一月聖誕遊戲、四月 1999 校園槍擊後）、缺口 2001-09 起；營養補充品約 1,000 篇 PubMed、一個月、兩頁、「knowledge compression」；播放數約 4.02M（文寫超過四百萬）。
- 官方試讀本：作者前言逐字「This book is really about the relationship between facts…」；Billion-Dollar-O-Gram 來源列 MSNBC/Guardian/Washington Post/Forbes/UNODC/BBC News；封底 "Fully revised, recalculated and reimagined."；美版書名不同。
- 官網〈What Makes A Good Data Visualization?〉：四要素、缺故事 boring、缺功能 useless、自述是 thinking aloud 非系統；年份標 2015（圖檔路徑 2015/05）。
- Few 2011-04-15（p=935）：Teradata／Mario Bonardo 脈絡；"practices, which don't deliver what he claims"；"Stripping away the irrelevant… once you've found a way to display the relevant"；選形式偏 superficial（circles, swirls, vibrant colors）；訊息只抵一兩句話；Mountains 先猜每座山代表什麼、不能比較數值；Disease Case Fatality Rates 亦被點名。
- Few 2011-06-29（p=1030）：面積比較困難、排列 arbitrary、相鄰 Budget Deficit／Africa's entire debt 不看數字無法比；重畫共用基準線＋排序＋黑色參考線；同一綠色深淺不一；引句「purely on the level of entertainment, but not in a way that encourages or supports meaningful consideration of the information.」逐字。
- Few 2015-10-28（p=2154）：Alberto Cairo 在 University of Miami 邀 McCandless；"More than anyone else working in data visualization today… eye-catching but difficult to read and often inaccurate." 逐字；讀者／學生職場要 eye-candy、點名 McCandless；Few 自承批評比 Cairo 激烈。
- Few 2017 PDF：Billion Pound-O-Gram "made comparisons unnecessarily difficult and the values were not accurately represented"；"its novelty provided a fair amount of engagement but relatively little meaningful engagement with the data." 逐字；為 Few 自訂 profile，非讀者實驗（正文已明講）。
- Lupi 2017-01-30 PRINT：副標 peak infographics；cosmetic retouch、"false claim… 'simplify complexity'"、"first wave was successful in making others more familiar with new terms and visual languages" 逐字；四節方向（擁抱複雜、離開標準、脈絡、資料有缺陷）；全文未點名 McCandless（正文明講她沒點名）。
- 書評：FlowingData（約 100 張專為書畫的圖、科學共識 vs 懷疑派翻頁變獨裁者太太、資料來自 Wikipedia/開放資料、"experiments in design more than they belong in a Tufte book"）；SmartData Collective（無讀法說明、選樣、左右派句意來源不明、強暴案重疊圓圈讀不懂、Google Insights 無 y 軸標籤單位且 Google 自己說是相對、白字黃底、相近色圖例）；Backreaction（2012 new edition、乾淨整齊設計良好、網站作品印刷版、有些圖無用或資料可疑、偏重設計不是科學）；Caffeine Creative（來源 flaky、少數細節錯或缺、"one man" 仍推薦）；Ministry of Type（beautiful 且基於資訊、"rarely offer deep insight into the data"、圖形分析 vs infographics、"Analysis is Beautiful"）；Artefact（2014 演講約 80% 學生舉手、Sarah Temple 評語、2010 Newsnight 與 Brody 辯論、Brody 擔心 "feel cleverer" 卻無助 "empower" 認真決定、記者認為去政治化顧慮 valid）；Vox 2014（續集流程、約 90% 起於問題非資料、資料處理約 80%、設計占比較小、文字最後；正文寫明是 2014 續集不是 2009 書）。

範圍聲明：本次只檢查了文中已提出的宣告，未評估全書覆蓋（書無公開正文，依規則只談核心主張與討論）。原句與事實的取用邊界已全記在 evidence。

## post-review

- 機械檢查：`pnpm check:references` 本篇兩檔無 error／warning；`pnpm check:tw` 0 blocking、0 review；`node scripts/check-process-leak.mjs` 兩檔 exit 0；`pnpm check:no-emoji` 全站過；`pnpm lint` 0 warning 0 error；`check:lang-parity` OK。`check:post-quality` 只剩 warning：`reading-guide` tag 未被自動檢查辨識（這是任務規則要求的 tag、內文確為導讀，屬檢查器詞表限制，保留）。`check:links` 未跑（無要求；來源網址皆由實際抓取成功驗證，唯 Groundlane/curl 抓取成功即可達）。
- frontmatter：category design、type deep-dive、series 中文 "資訊圖表設計"／英文 "Infographic Design"、order 65、lang、tags [visualization, infographic, reading-guide, book, design]（皆既有 tag 組合，reading-guide 照規則）。
- tldr：中文修正「重點是」後為資訊型摘要，第一句交代書的主張與批評兩邊，第二句給判斷（注意力與記憶換得到、看懂要靠形式與出處）；無自指、無否定式對比。英文 tldr 自然英文非機翻。description 兩語描述內容不重複 tldr。
- 二手材料規則：開頭第 2 段明講「這篇二手材料導讀沒有讀過全書」，列出材料類別與主要幾份（TED 全文、官網文章、試讀本、Few 部落格與評估文章、Lupi PRINT、四篇書評、Newsnight 報導與 Vox 專訪），並說只談核心主張與討論、不談章節細節 ✓。書主張以作者本人公開文字（TED、試讀本、官網）＋獨立來源（FlowingData、Smart Data Collective、Artefact、Vox 對流程的描述）對上，寫成「書主張」✓。沒有「第 N 章說」、沒有編造書中原句；所有引文皆標明出自試讀本作者話、TED 逐字稿、Few、Lupi 或書評原文 ✓。作者公開網站、TED、訪談優先 ✓。設計界批評涵蓋 Few、Brody、Lupi、Ministry of Type，並有書評對資料與出處的質問 ✓。
- 結構（book-guide-contract 1→1a→2→…→7）：1 開頭三段（誰、何時、為何寫、本篇範圍、讀完能做什麼）✓；1a 核心主張（作者怎麼說＋獨立來源對上）✓；2 論點與例子本身（Billion-Dollar-O-Gram、Mountains Out of Molehills、Colours in Cultures、政治光譜、營養補充品）✓；3 作者寫法與原文句對照（試讀本、TED、官網四要素、Few 引 McCandless 說法）✓；4 後來／設計界修正與批評（Few 2011／2015／2017、Brody、Lupi、書評）✓；5 今天還值不值得讀（注意力是真的、看懂要另外爭取；點子庫／教材，不宜當方法教科書；2012 改版重算）✓；6 回答系列問題（點開／記住／看懂三欄與 Few／Lupi 兩種擔憂）✓；7 判斷方法（三問）＋今晚動作（遮數字實測→換長條圖重測）✓。
- 範圍卡：書的做法與影響 ✓；Few 批評 ✓；Lupi peak infographics ✓；與第 1 篇「被點開、被記住、被看懂」對照 ✓；不講商業經歷 ✓；讀者能判斷漂亮圖在服務點開、記住還是看懂 ✓。範圍卡未縮小。
- 對象覆蓋：遮掉批評段後，讀者仍知道這本書何時出版、作者自稱要幹嘛、用哪些跨頁與手法、影響多大 ✓（例子與方法在批評前先講完）。
- 站內連結：只用已上線篇（written-posts.txt）與同批不放連結原則；zh 連 `/posts/design/<slug>`、en 連 `<slug>-en`；同批其他二手材料導讀未連結（提到書名時若無書名亦未連結）。inline 首次專名連結：TED、試讀本、官網文、Few 各文、PRINT、FlowingData、Smart Data、Backreaction、Caffeine、Artefact、Vox 皆在第一次出現或該節主詞處加連結 ✓。
- 🟡 已修：標題與 tldr 層級對齊；英文版 `Stephen Few wrote in 2011` 出處年修正（見 post-verify）；英文 "Mountain Out of Molehills" 統一為 Mountains。

## post-polish

- register-scan（zh）初跑：長句 8 句（含 159 字一段列材料）、但書 25%、引述區塊 1、數字密度 0 段 ≥4、姓名當主詞 0、模板化轉折 0、英文術語 0。
- 已改：把材料列舉段、Billion-Dollar-O-Gram、Mountains、作者方法、Few 三篇、Lupi、書評段、今天值不值得、三問與結論的長句逐句拆開（共拆逾 30 處），複跑長句 0 句、但書 25%（7/28 段，屬可接受）、引述 1（作者試讀本開頭，原文比轉述有力）、數字密度 0、姓名主詞 0、英文術語 0。
- writing-phrase-ledger 掃描：模板化轉折 0、台灣高風險用詞 0、標題壓縮分類語氣 0。
- 保真回讀：改完重讀 zh 全文，確認引文、數字、立場（「專家評分不是讀者實驗」「不是全盤證明 McCandless 每張圖都糟」「Lupi 沒點名」）未被削弱；英文版所有對應改動同步，無連結 URL 變動；特殊用語「吸睛糖衣（eye candy）」與原文保有對應。中英兩版段落次序與數據一致。
- 未加 `## 更新紀錄`（新稿首次產出，非 post-update）。

## 冷讀

限制：任務指示「不要派子 agent」，本輪由寫稿者本人只讀渲染後正文（去掉 frontmatter 與參考資料區），不看研究筆記與 evidence 重讀作答；**獨立冷讀由主 session 另以 Codex 補做**。

1. 這篇講的內容是什麼？（誰、何時、什麼、結果）
   - 2009 年 David McCandless 的圖文書《Information is Beautiful》（美版《The Visual Miscellaneum》），把軍費、疾病、顏色、媒體恐慌等畫成跨頁圖；他的 TED 演講與網站讓這本書成為 2010 年代資訊圖表熱的代表。結果是兩極：作者說要讓人看見事實間的關係，Few 說形式讓比較變難且常不準，Lupi 宣布「資訊圖表高峰」，書評也指資料出處與選樣不清。✓ 答得出。
2. 作者怎麼說，和後來批評差在哪？
   - 作者公開說法是「事實之間的關係：脈絡、連結、對照」與資訊／故事／功能／形式四要素；Few 從知覺原理（面積難比）、重畫成共用基準線橫條圖，與其 2015／2017 文章指出「吸睛但難讀常不準」，並把 novelty 的投入感與認真投入資料分開；Lupi 從設計倫理批評「幾個圖示加大數字」把複雜抹平；Brody 擔心「覺得變聰明」但無助決定；書評指出選樣與圖意不清（重疊圓圈、趨勢圖無單位）。作者本人沒有寫正式反駁，本篇也不編造。✓
3. 讀完我能做什麼？對系列的問題多說了什麼？
   - 能用三問檢查任何漂亮資訊圖（遮數字比較、一句話主張與資料選樣、目標是轉發／記住還是決策），今晚動作是把一張喜歡的圖遮住數字找兩人實測再換長條圖重測。對系列：好看能真的換到注意力與記憶（少數有證據的一欄），但理解要看形式是否幫比較與出處是否透明；這補上了系列第 1 篇「點開、記住、看懂是三件事」的具體書案例。✓
4. 哪些詞或句子看不懂？哪些像中國用語或翻譯腔？
   - 重讀時主動改掉：「漩渦」（誤譯）、「眼糖」改「吸睛糖衣（eye candy）」。專名首次出現多有原文；「Billion-Dollar-O-Gram／Billion Pound-O-Gram 美英版差異」已用一句話區分；「peak infographics」有用中文「資訊圖表的高峰」先行解釋。未見規劃用語（order、範圍卡、弧線、回扣）或對岸用詞；`pnpm check:tw` 0 命中。✓

### Codex 獨立冷讀（主 session 另做，2026-12-19）

冷讀全文：`.work/research/infographic-design/codex-cold/ans/mccandless-information-beautiful.md`。第 1–3 題檢查主張、作者與後續研究差異、讀者動作；第 4 題逐條看用語。把「顏色代表錢的動機」改成「顏色代表錢的用途」，並依中英連結檢查補上中文版的 Borkin 記憶度導讀連結。中英同步修改後已重跑本篇檢查。

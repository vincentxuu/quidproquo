# 審稿紀錄：Bertin《圖形符號學》二手材料導讀（order 8）

檔案：`src/content/posts/design/2026-12-10-infographic-bertin-semiology-of-graphics.md`（＋ `-en.md`）
日期：2026-12-18～19。三關依序跑完，問題直接改進中英兩檔。來源與全文讀取紀錄見 `.work/infographic-bertin-semiology-of-graphics/evidence.md`。
處置：未 commit，未動其他文章或其他檔案。本篇為二手材料導讀：沒有讀全書，開頭三段已明講根據 Esri Press 官方樣章（約 6%）、兩份獨立整理（Axis Maps、Roth 2015）、Edney 2021、Gleicher、Kruchten、Masure 摘要、Ziemkiewicz & Kosara 與 Cleveland & McGill 1984 起之實驗論文（全文讀取由研究筆記與系列 order 5 evidence 覆核）。

## post-verify

核對範圍：正文與 tldr／description 的書目年份、官方樣章比例與頁碼、引文逐字、七個變數與四性質、C&M／Heer & Bostock／Saket／Kim & Heer／Davis／Lee／McColeman／Kay & Heer 的樣本、任務、效果數字與條件、所有外部引語出處。

🟢 Confirmed（全文或摘要核對）
- 書目：1967 年巴黎 Gauthier-Villars 出版 Sémiologie graphique；1983 英譯（University of Wisconsin Press）；Esri Press 重印（樣章版權頁 2010）。不押 Esri 重印年份於正文，避免 Edney 書目 2011 與樣章 2010 的出入。
- 官方樣章：25 頁（樣章印刷頁 15–39）÷ 約 438 頁 ≈ 6%。直接引句三處逐字核對：「A rigorous definition of the components of the information, specifying their number, length, and level, must precede any graphic construction.」（p.15）；「The visual variables must have a level of organization at least equal to that of the components which they represent.」（p.34）；「An order will not be perceptible if the variable is not ordered; a ratio will not be perceptible if the variable is not quantitative.」（p.34）。英文版另外引「The layout must be considered a scientific problem, linked to the imperatives of reading and comparison, before it can be treated as an aesthetic problem.」（p.32），亦逐字。
- 樣章確實沒有受試者、誤差或實驗；內容為定義、例子與圖名／圖例規則（external／internal identification、invariant／components、三個層級）。
- 七個視覺變數與四性質：Roth 2015 與 Axis Maps 一致列出位置、大小、形狀、方向、色相、明度、紋理；Roth 補「法文原意為 retinal variables」；共識：shape 非選擇性、value 與 size 為解離（不聯想）、位置與大小為定量、後續擴充變數（飽和度、排列、清晰度、解析度、透明度）。紋理有序性兩份有出入，已寫明來源差異。
- 兩份來源引 Bertin 的轉引句（Axis Maps）：聯想／解離對可見度的影響；量化為近似非精確測量。中文版把第二句改成轉述，避免英文引句拉長句子；英文版保留原引文並標 Axis Maps 轉引。
- 1967 背景與接受史：Edney 2021（版本、Kanakubo & Morita 1993 引用並列、起初反應冷淡、monosemic／syntax、效率定義、Harvey 2019 特刊、Edney 的孤立時代作品評價、1977 手冊與 geovisualization）；Masure 2019 摘要（efficiency at expense of precision、簡化、美感被壓抑）；Gleicher CS765（難讀、翻譯、形式化、手繪少色、2010 Esri 版、1977 書）；Kruchten 2020（450 頁、The Graphic Problem 約 40 頁／約 100 圖、1954 年法國行政區資料、glyph、Grammar of Graphics 系譜）。
- C&M 1984：十種判斷、hypothesized 排序、只測 position–length（55→51 人，誤差 1.4–2.5 倍，距離 0／2.8／5.6 cm）與 position–angle（54→51 人，0.97 log units，95% CI 0.79–1.15，2^0.97≈1.96）、自述限制句「我們沒有證明，只是看起來合理」與適用于實驗圖種的限定；C&M 未測 Bertin 表格，正文已明講。
- Heer & Bostock 2010：線上重做，位置勝長度、面積差於角度且兩者差於位置、「角度較差」資料不支持；矩形 1:1 最差；圖高與格線數字只在附表。
- 後續實驗：Saket 2019（180 人、5 圖 × 10 任務、圓餅 7 任務相當、長條整體最快最準）；Kim & Heer 2018（1,920 人、12 編碼 × 4 任務、顏色散佈圖單點好／彙總差、大小彙總與位置相當、大小為第二變數干擾位置）；Davis 2024（109 人、130,800 次、20–25%、<40%、約 2 百分點）；Lee 2026（約 105 人完成、7 通道 × 4 任務、長度準但偵測中等、面積偵測最好但估值差、作者自提刺激線索）；McColeman 2021（49 人、2／4／8 值、排名不成立、數量影響大一個數量級）；Kay & Heer 2016（Harrison 等 1,687 人、部分排序、scatterplot 低個體差異高精度）。以上與 seg-A-perception.md、order 5 evidence 逐條核對。
- Ziemkiewicz & Kosara 2010：Kosara 部落格原文（treemap vs node-link 隱喻相容、無意義設計變動影響解讀、需要 structural theory）；CG&A 30(5):7–11。

🔴 Contradicted（已修）
1. 初稿把 Masure 2019 當一般論文敘述，但實際是 Abstracts of the ICA 大會摘要；正文已改稱「在大會摘要裡批評」，reference 標 Abstracts of the ICA, 1, 242。
2. 初稿正文一度把「Axial Maps 轉引 Bertin 的量化近似句」留成英文引句，超過語域長句門檻；中文版改為轉述並保留「轉引他的提醒」歸屬，英文版保留原文。

🔵 Misframed／範圍（已修）
3. 避免把 Cleveland & McGill 寫成「推翻 Bertin 的表」：正文與表格明講 C&M 沒有拿 Bertin 表去測，他們排的是另一張準確度榜；Bertin 的表是邏輯層級配對，兩者管不同事。表格第一列也明寫實驗沒有直接推翻層級配對。
4. 「七個變數的性質表」不是從書中原表抄出（視覺變數章節不在樣章）；正文表前後明講由 Roth 與 Axis Maps 重組。紋理有序性來源差異已在表中註明。
5. 初稿曾考慮引用 Harvey 2019 的「remains a widely cited work today」；T&F 頁面回 Cloudflare 挑戰，無法直接讀到原文，改依 Edney 2021 的整理寫五十週年特刊，Harvey 2019 不進正文引句也不進參考資料。
6. 英文版與中文版的引文安排：中英皆保留三處官方樣章直引；中文另把兩處長英文引句改轉述以過語域長句檢查，意思不變，屬可接受的語言差異。

🟢 歸因與限制
- 只有一份來源的內容（Masure、Gleicher、Kruchten、Edney 個人評價）都寫明是誰的說法；「Bertin 主張」類皆由樣章或兩份整理對上。
- 沒寫「書中第 N 章說」；頁碼僅用在可直接引用的官方樣章印刷頁；原書其他章節不假裝讀過。
- 未使用 archive.org／第三方上傳全文／Google Books；候選中有掃描無文字層的 Postmortem PDF 與 Cloudflare 阻擋的 Harvey 頁，皆未當依據（詳 evidence）。

## post-review

機械檢查（本篇兩檔；全站結果另註）
- `pnpm check:references`：本篇兩檔 0 error、0 warning；全站 exit 1 只有一筆其他並行文章造成的既有錯誤（`ai/2026-10-13-ntu-htlin-ml-foundations-08-noise-and-error.md` 指向尚未寫出的 `infographic-few-show-me-the-numbers-en`），不在本篇範圍。
- `pnpm check:tw <zh>`：0 blocking、0 to review（修掉「品類」子字串誤中：六種商品類別→六類商品）。
- `pnpm check:no-emoji`：通過（8093 files）。
- `node scripts/check-process-leak.mjs`：中英兩檔 exit 0；`check-post-quality`：中英兩檔 OK（tag 由 history 改 design，避免無對應詞警告）。
- `register-scan.sh <zh>`：長句 0 句、但書 4/56 段（7%）、引述區塊 3、數字密度每段 ≥4 數字 0 段、研究者姓名主詞 0、模板化轉折 0、一般英文術語 0。「怎麼做段落數 0」是掃描器只認 `**怎麼做**` 小標的誤判：本篇用「今晚就能做的事」三步清單，動作為可執行句子。
- `writing-phrase-ledger` 掃描：0 命中。

範圍卡（order 8）核對
- 講 1967 年背景：有（出版、Esri 樣章、1977 手冊、接受史與批評）。
- 講視覺變數與「適合哪種判斷」的對照表：有（四性質 ↔ 四種讀者問題；資料層級欄；來源差異註明）。
- 講 Cleveland & McGill 與後續實驗修正了哪些格子：有（C&M 只量兩段；Heer & Bostock 角度 vs 長度未獲支持；任務差異、彙總、跳出、個人差異、清單擴充；修正表）。
- 不講符號學理論全貌：只保留理解表格所需的 invariant／components、三層級與 monosemic 邊界一句，未展開符號學史。
- 前置 order 4 與系列相關篇（0、5、23、102）連結用 written-posts.txt 可連結清單；未連第八、九批或未寫篇目；格式 zh `/posts/design/<slug>`、en `<slug>-en`。
- 二手材料導讀規則：開頭三段明講沒讀全書、材料分類與「至少兩份來源」原則；無「書中第 N 章說」；直引僅限官方樣章。
- book-guide-contract 正文先後：1 開頭（書、範圍、能做什麼）→ 1a 核心主張（先分析資訊再選變數）→ 2 論點本身（七個變數與表）→ 3 書怎麼說（邏輯先於美感；受限來源的引句）→ 4 後來研究修正（C&M、重做、任務／個人、批評）→ 5 為什麼留下來／值不值得讀 → 6 系列核心問題（讀者要做什麼判斷；邏輯 vs 實驗分界）→ 7 今晚動作＋自我檢查。H2 皆按內容命名，未用固定標籤或規劃用語。
- 中英同步：frontmatter（lang／title／tldr／description／series name／tags）、表格、修正表、自我檢查、附表、參考資料皆一一對應；英文非機翻；純中文來源無須標 in Chinese（本篇全英文來源）。
- tags：`[visualization, infographic, reading-guide, book, design]` 全為既有 tag，reading-guide 依導讀規則。

🟡 建議與取捨（已處理）
- 圖解：本篇主體是對照表與修正表，表格即最合適形式；未畫 diagram（無流程／層級圖新增價值，且避免與表格重複）。
- 參考資料只列實際讀過全文／摘要或由團隊既有全文紀錄核對者；Mackinlay 1986 僅以既有系列導讀連結，不重列入本篇清單。
- tldr／description 無自指、無否定式對比、無「本篇／這篇」；衍生內容與正文結論一致（七變數、層級、只補比例排名、任務與讀者變動）。

## post-polish

模式：standard／bounded，直接修稿。
修前（第一次 register-scan）：長句 8 句（>60 字，含 2 處英文引句拉長）、單段 ≥4 數字 1 段（開頭年份 1967／1918／2010／1983／2010 共 5 個）、但書 7%、引述區塊 0（初稿全為行內引句）、模板化轉折 0、一般英文術語 0。
修後：長句 0 句；單段 ≥4 數字 0 段；但書 4/56（7%）；引述區塊 3；模板化轉折 0；一般英文術語 0；writing-phrase-ledger 0 命中。

人工處理
- 開頭年份精簡：拿掉生卒年與重印年份的重複數字；生卒年非本題所需，年份留給參考資料與後文。中英同步移除 P1 的（1918–2010）與 2010 重印年份。
- 斷句：把「先分析資訊」「三層級」「C&M 論文段」「Mackinlay 分界段」「今晚動作」等長句拆成短句；中文句號為主，英文同步調整節奏但保留自然長短。
- 引文處理：p.15 與 p.34 兩條核心規則改為獨立 blockquote（共 3 塊，低於閾值），中文其餘英文原句改轉述以免長句；英文保留原引文。
- 詞彙：刪「品質上沒有順序的類別」的「品質上」→「本身」；「六種產品類別」→「六類商品」避 check:tw 子字串；「易懂」類無。我"字只出現一次（材料核對句），未被掃描列為但書或歸因堆疊。
- 保真：所有數字（1.96、1.4–2.5、0.97、CI、樣本數、百分比、年份、6%）、引文逐字、專名、連結未動；英譯同步；重跑全部檢查通過。
- 長度：中文正文（不含附表與參考資料）約 5,450 漢字；英文正文約 4,095 字（含自我檢查）；字數未較初稿縮水。

## 冷讀

依指示不派子 agent；我自己先做一次冷讀：只取渲染後正文（去掉 frontmatter、參考資料、連結網址），不看研究筆記與規劃表，逐題回答。

1. **這篇講的論點是什麼？** 答得出：1967 年法國製圖學家 Jacques Bertin 的《圖形符號學》（法文原書，1983 英譯，Esri Press 重印）把圖面變化分成七個視覺變數（位置、大小、形狀、方向、色相、明度、紋理），主張先分析資料（不變項、成分、三層級：類別／順序／數量），再讓變數層級至少等於資料層級；表列出選擇性、聯想性、有序、定量四種性質與讀者的四種問題。
2. **作者怎麼說，和後來的研究差在哪？** 答得出：Bertin 的強項是邏輯配對與閱讀順序，沒有讀者實驗；Cleveland & McGill 1984 另問「估精確比例誰最準」，只量位置對長度、位置對角度（1.96 倍）；Heer & Bostock 2010 重做，角度沒有比長度差；後來任務變了（Saket、Kim & Heer、Lee）、讀者變了（Davis、McColeman、Kay & Heer），排名只對估比例等部分任務成立；Ziemkiewicz & Kosara 批評忽略結構與隱喻，Masure 批評效率壓過精確與美感。
3. **讀完我能做什麼？這篇對系列問題多說了什麼？** 答得出：拿表檢查圖上每個編碼的資料層級與讀者問題（例：行銷部在哪不要用形狀；估倍數不要用明度；要合看整體不要用大小或明度）；分開「層級配對的邏輯檢查」與「準確度排名的實驗結果」；今晚三步：列編碼、寫判斷、估比例用共同刻度位置並找三人試讀十秒。
4. **哪些詞或句子看不懂？** 自查發現一處需要補白話：「心理物理學」初稿未解釋；已於正文補一句「心理物理學研究人怎麼感知長短、大小、明暗等差異」，英文同步補 parenthetical。「網膜變數」「聯想性／解離」「不變項」皆已在首次出現解釋。標題、家族句型與台灣用語掃描無中國用語；「對照表」「樣章」「拆成」等為台灣可讀用法。未發現規劃用語（order、範圍卡、弧線、回扣）或固定標籤 H2。

獨立冷讀由主 session 另以 Codex 補做。

### Codex 獨立冷讀（主 session 另做，2026-12-19）

冷讀全文：`.work/research/infographic-design/codex-cold/ans/bertin-semiology-of-graphics.md`。第 1–3 題檢查主張、作者與後續研究差異、讀者動作；第 4 題逐條看用語。冷讀第 1–3 題答得出；依回饋檢查表格與正文的變數說法，語氣與譯語建議保留原文，未改動核心事實。中英同步修改後已重跑本篇檢查。

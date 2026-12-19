# 審稿紀錄：2026-12-10-infographic-tufte-visual-display（2026-12-19）

檔案：
- `src/content/posts/design/2026-12-10-infographic-tufte-visual-display.md`
- `src/content/posts/design/2026-12-10-infographic-tufte-visual-display-en.md`

## post-verify

範圍：本輪只檢查文內已提出的 24 項事實宣告；未評估覆蓋是否完整（覆蓋交 post-review）。二手材料導讀的讀法與引句轉引已逐條核對，紀錄在 `.work/infographic-tufte-visual-display/evidence.md`。

**Confirms（重點）**
- 書名、1983 初版、2001 第二版、197 頁、250 張圖、第二版 Playfair 彩圖：官網書頁（webfetch 200）。
- Tufte 1970 年代在普林斯頓寫給記者課程、與 John Tukey 合開 seminar、原出版社只印 2,000 本、$65、Graphics Press、房貸、Howard Gralla 逐頁排版、self-exemplifying：CLB 訪談 PDF 全文。
- graphical excellence 引句、五原則、資料墨水比公式、within reason、lie factor 公式、圖形誠實清單：NASA NAS-94-002 全文直接引句。
- chartjunk 定義引句（pp.107/121）、Few 2011 批評、官網 Chartjunk 頁（pp.106–121）、2003 癌症討論的零點與 chartjunk 原句、lie factor 討論串頁 57：Few PDF 與 Tufte 官網頁全文。
- Bateman 2010 20 位受試者、立即描述無差、2–3 週記憶較好、作者限制、Few 素圖批評：Bateman 2010 PDF；Syeda 2023 四次重做摘要／結果：前批已讀 OSF 全文。
- Skau 2015 約 100 名 MTurk 受試者、結論段 quoted line、T 形帽蓋例外：Skau PDF 原文。
- Ajani 2021 24 位大學生、10 秒、只去雜訊只提高專業評分、聚焦版結論機率 2.96／2.49 倍、限制：Ajani PDF 原文。
- Correll 2020 截斷 y 軸誇大與提示無效：arXiv 1907.02035 v2 摘要原文。
- Robison 2002 三點反駁、混用溫度、縱軸誤量、引 Tufte p.44／p.52：Robison PDF 原文；Rogers Commission 第六章句：前批 snow evidence 全文。
- 挑戰者號與 1986、哥倫比亞號與 2003、分屬不同事故與書：既有站內〈tufte-powerpoint-columbia〉〈snow-cholera-challenger〉一致。
- Wilke bibliography 歷史文獻評語、CS448B 2025 仍列指定教科書：前批 facet-books 與 wilke evidence。

**本輪修正**
1. 初稿「書上接受範圍 0.95–1.05」只有二手課程資料，且 NASA 直接引句沒列此門檻 → 刪去數字門檻，只保留公式與「理想值 1、離 1 越遠放大或縮小越大」。
2. 初稿寫錯「Few 直接照抄第 107/121 頁」→ 改為「Few 轉引 Tufte 書中的句子」，頁碼只留在官網 Chartjunk 頁列出的 106–121。
3. CSISS PDF 本輪無法取得全文（webfetch 拒 PDF、curl 回 HTML）→ 刪掉該段轉引與 CSISS 參考資料條目，不以搜尋摘要硬撐。
4. 修正簡體字與錯字：隔絕、審美、長的像→長得像、找準受試者→找受試者、批→批評、called 誤植；修正 Ajani 參考資料連結語法（原本嵌在 link text 內）。
5. 初稿「Tufte 1970 年代在普林斯頓與耶魯…1977 移耶魯」與期刊年份密度高 → 精簡為「普林斯頓與耶魯大學教統計、政治學與電腦科學」，保留 1983／2001 出版時間與重要數字在正文或附錄，細節下放證據檔。
6. 初稿寫「2–3 週」「20 名學生」「6 張圖」等，後續與英文同步精簡為「隔幾週」「受試者／學生」；關鍵實驗樣本數留在連結的實驗導讀與 evidence，符合系列重複數字規則。英文版同步刪 CSISS 與修正參考資料中文括號。

**下一步（未完成前不能 commit）：** post-review、post-polish（已於本檔後兩節完成）、冷讀（見本檔末節）。

## post-review

**機械檢查**
- `pnpm check:references`：本系列兩檔 0 error、無新增 warning（全站 218 個 warning 都是其他舊檔；全站 1 個 error 是平行他人改動的 `infographic-mayer-multimedia-learning-en` 尚不存在，非本篇）。參考資料覆蓋完整主題，內文每個研究與站內文章第一次出現都有 inline 連結。
- `pnpm check:tw src/content/posts/design/2026-12-10-infographic-tufte-visual-display.md`：0 blocking、0 to review。
- `pnpm check:no-emoji`：8093 files，no emoji。
- `node scripts/check-process-leak.mjs`（zh、en）：無輸出（0 leak）。
- `bash .agents/skills/post-polish/scripts/register-scan.sh` zh：長句 0、數字密度 0 段、模板轉折 0；「怎麼做」自動數 0 為啟發式，人工核對「今晚就能做的三個檢查」有 3 個可執行動作，確認為誤判。
- `bash .agents/skills/writing-phrase-ledger/scripts/scan-ledger.sh` zh：無模板轉折、無台灣中文高風險詞、無壓縮分類語氣。
- 本輪未跑 `pnpm verify`／`pnpm lint`／`pnpm astro check` 全站，因工作區平行他人改動可能未完成；未動其他檔案、未 commit。

**規格檢查（book-guide-contract＋BRIEF-batch-9）**
- 正文順序：開頭 3 段書是誰／為何寫／這篇沒讀全書與四類材料 → 核心主張（1a）→ 論點與書怎麼說（2、3）→ 後續修正（4）→ 挑戰者號批評（4 的延伸）→ 今天是否值得讀與系列問題（5、6）→ 今晚三個動作（7）→ 延伸書單。全篇沒有規劃用語、order 數字、範圍卡、弧線、固定 H2 標籤。
- 二手材料規則：開頭第 2 段明講沒讀全書、列出四類材料；每個「書主張」有作者本人公開資料＋獨立來源兩份以上；沒有假裝讀過章節、沒有未標轉引的書中原句；未使用 archive 借閱本／盜版／Google Books 片段。
- 書範圍：只寫 VDQI 核心主張（data-ink、chartjunk、lie factor、圖形誠實）＋挑戰者號（依範圍卡，明說出自《Visual Explanations》並只作案例）；其他三本只列延伸書名連結、不展開。
- tags：`[visualization, infographic, reading-guide, books, design]` 已查既有用法，reading-guide 必備、無新造 tag。
- 系列與語言：`series.name` zh「資訊圖表設計」／en「Infographic Design」，order 20；zh/en 互相 `:globe:` 連結且不用 `/en/`；無 emoji。
- 站內連結：只連 `written-posts.txt` 中已上線篇目（click-remember、focus-over-declutter、bateman、snow-cholera-challenger、tufte-powerpoint-columbia、wilke-fundamentals、tufte-beautiful-evidence）；第九批同批篇目（tufte-visual-explanations 等）未連，只書名（其餘三本列延伸）。en 版連 `-en`；標題引用照抄 title；冷讀/範圍卡無規劃用語。
- 交叉一致性：與〈bateman-useful-junk〉（20 人、Holmes vs 素圖、未限時、Few 批評）一致；與〈focus-over-declutter〉（24 人、10 秒、2.96／2.49、只專業感提升、標題改寫屬去雜訊）一致；與〈snow-cholera-challenger〉（1997 VE 第 2 章、Robison 三點、Rogers 第六章、Dalal 1989、與 2003 哥倫比亞號區分）一致；與〈tufte-powerpoint-columbia〉（不同年、不同事故、不同書）一致；與〈wilke-fundamentals〉（within reason、Historical texts、excessively minimalistic plot design）一致。
- tldr/description：tldr 純文字、第一句就答結論（實驗只支持一半、今晚先問編碼）；無自指、無否定式對比、無工作數字。description 寫涵蓋內容與材料類型，兩者不重複。
- 覆蓋（6.5／6.55）：開頭三段有交代書、作者、為什麼寫、這篇讀哪裡與讀者收穫；書本體雖未讀，但用四類材料把主張、反駁、實驗講清楚，沒有只寫批評而不講書。
- 台灣讀者位置：開頭以「被要求把圖改乾淨」的本地工作情境切入；用語台灣繁體、無中國用語（check:tw 0）。

**本輪修正**
- 移除 CSISS 來源與參考資料；精簡重複數字；修正 en 參考資料中文括號與未翻描述；修正 zh/en 開頭與段落的接縫；將作者生平數字與出版細節沒寫進正文的導流到參考資料行與 evidence。

## post-polish

初版（2026-12-19 撰）zh register-scan：
- 長句（>60字）27 句 / total；但書段落密度 25%；數字密度 7 段 ≥4 個；模板轉折 1 處（「可以學，但不能冒充」）。
- 改稿後：長句 0 句；但書密度 5 / 28 段（17%）；數字密度 0 段；模板轉折 0 處；英文術語密度 0 次；引述區塊 0。
- phrase ledger：初版 1 處（模板轉折）→ 0；台灣中文高風險用詞 0。

修稿內容：
1. 把所有 >60 字的長句逐句斷開（主詞／動作分成 2–3 句）；特別是開頭 Tufte 出版背景、核心主張的 NASA 引述、Skau／Ajani／Correll 實驗與挑戰者號反駁段。
2. 把「可以學，但不能冒充成實驗結論」改寫成「品味本身可以學，只是別把它當成實驗結論」，移除模板轉折；也把多處「不是 A，而是 B」改為直述。
3. 數字密度高的段落改留 1–2 個讀者需要判斷的數字（如 Ajani 2.96／2.49、Skau 約 100 人、Tufte 1983／2001），其餘受試者細節、頁碼與完整樣本下放 references／evidence。
4. 刪去中華民國段落以外的簡體殘字；把「批成」改「批評」，修正錯字。
5. 英文版同步段落切短、重寫長名詞子句；將夾在英文參考資料的中文全形括號與中文說明翻成英文。

保真回讀：重讀 zh 首段到結論，確認開頭、建議、結論像台灣編輯口語，不像英文摘要；官方引句、數字、立場強度未改；跨篇連結看清文章標題一致；清單／表格可掃讀。

## 冷讀

先自己只讀渲染後正文（遮住 research notes、規劃表、本 evidence 與 review）：

1. **這篇講的論點／事件是什麼？** 1983 年 Tufte 自費出版的 VDQI 主張「先讓資料說話」，先定義資料墨水比，並把圖上不承載資料的裝飾與雜訊叫 chartjunk；他用精選判例而非實驗論證。四十年後的實驗顯示：只刪雜訊無助理解／記憶，動到長條形狀的裝飾會傷讀值，放在資料旁的插畫可不傷當下理解且長期記憶優勢不穩；挑戰者號那章的散佈圖被當年工程師指出用了他們當晚拿不到的溫度、混用氣溫與 O 形環溫度、縱軸量錯效應。
2. **作者怎麼說，後來研究差在哪？** Tufte 說資料墨水比要拉高但 within reason，chartjunk 該刪；他的證據是自己蒐集的歌曲示範與判例，沒有讀者實驗。Later：Bateman 2010 與 Syeda 2023 對裝飾，Skau 2015 區分改編碼的裝飾、Ajani 2021 區分去雜訊與聚焦、Franconeri 2021 綜述去雜訊證據薄弱、Correll 2020 證實截斷 y 軸誇大；Tufte 對零點的說法也被保留（線圖）。挑戰者號：Robison／Boisjoly 2002 反駁三點，Rogers 報告也指出應分析所有飛行。
3. **讀完我能做什麼？** 今晚可做三個檢查：把墨水分成資料／對照／無關三堆；想讀者帶走一句話時先灰階＋一個強調色＋一句結論標註；遮住插畫檢查裝飾有沒有動到資料編碼。也能在聽到「圖太花就刪」時先問「讀者要記住哪一句」。
4. **哪些詞或句子看不懂或像中國用語／翻譯腔？** 自讀初稿發現「隔绝」「审美」「long called」「找準受試者」「長的像」等錯字與殘體已改；「資料墨水比」「圖表垃圾」「lie factor」首次出現都有中文與英文並列；沒有規劃用語或像中國用語的詞。長句已全斷，讀起來像台灣文章。

**獨立冷讀由主 session 另以 Codex 補做**（本節只記本輪自己執行的冷讀與修稿；不寫使用者同意任何事）。

### Codex 獨立冷讀（主 session 另做，2026-12-19）

冷讀全文：`.work/research/infographic-design/codex-cold/ans/tufte-visual-display.md`。第 1–3 題檢查主張、作者與後續研究差異、讀者動作；第 4 題逐條看用語。修掉 Skau 段重複的「唯一例外」句；把表格第一列補上原文 within reason 的但書，避免與前文矛盾；把「讀完這本書」改成「讀完這篇」，並依中英連結檢查補上中文版《Beautiful Evidence》導讀連結。中英同步修改後已重跑本篇檢查。

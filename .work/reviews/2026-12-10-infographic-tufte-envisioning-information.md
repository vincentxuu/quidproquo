# 審稿紀錄：平面太擠時怎麼重排：Tufte《Envisioning Information》的逃離平面、微觀宏觀、分層與小倍數

檔案：`src/content/posts/design/2026-12-10-infographic-tufte-envisioning-information.md`（＋ `-en.md`）
日期：2026-12-18～19。三關依序跑完，問題直接改進中英兩檔。來源與逐項核對見 `.work/infographic-tufte-envisioning-information/evidence.md`。

範圍：二手材料導讀，沒有讀全書。讀了 Tufte 官網書頁與筆記、第 1–4 章公開章節 PDF（第 1 章掃描 OCR、第 2–4 章文字層）、1991 年 Wilson（College & Research Libraries）與 Van Laar（The Knowledge Engineering Review）兩篇書評，以及 Ondov 2019、Brehmer 2020、Examining Limits of Small Multiples 2025 三篇小倍數實驗（2025 那篇只讀 IEEE VIS 官方摘要，已在正文與參考資料標明）。第 5、6 章只從書評知道章目，正文不談細節。範圍卡要求的逃離平面、micro/macro、layering and separation、small multiples 與小倍數實證都有公開材料可答，聚焦問題沒有縮小。

## post-verify

工具：Groundlane web_search／web_fetch（官方書頁、筆記）、curl 下載 PDF、pdftotext、tesseract OCR（第 1 章）、Crossref API（卷期年份）。

🔴 已修
1. 洛杉磯煙霧圖時段數：初稿寫「三種污染物和三種時段排成十二張」，但 3×3 不等於 12；回第 1 章原文 "twelve time-space-pollutant maps"、"reports four times daily the levels of three air pollutants" → 改成「三種污染物和四個時段」，英文同步 "three pollutants and four times of day"。
2. 第 1 章連結拼字 `tufte-Escf-Flatland.pdf` → `tufte-Esc-Flatland.pdf`（curl 下載確認）。
3. 初稿 `[[Patrick Wilson` 雙括號、簡體字（说、舍不得）、OCR 殘字（FONT）與「批注」→ 修正。
4. 「眼程」直譯（eyespan）→ 改「視線範圍」；「列成一列」→「排成橫列、排成直欄」。
5. 台灣統計／醫學用語：stem-and-leaf「枝葉圖」→「莖葉圖」；ECG「導聯」→「導程」；「直線下降」→「線性下降」。
6. 2025 Limits 實驗的格子範圍：摘要 Fig.1 寫 Experiment 1 frame quantity "from 2 to 70, incremented by four frames"，初稿寫得過寬 → 改成「第一組實驗的格子數從兩格到七十格」，英文同步 "in the first experiment ranging from two to seventy"。
7. 「後來的實驗提醒去雜訊本身未必提高回憶」與「官方書頁四百幅插圖、十七座獎項」補上 inline 連結（Ajani 2021、官方書頁），參考資料補 Ajani 條目。

🟢 已逐條核對（細節與原句見 evidence.md）
- Tufte 身分（官網 About）；1990、Graphics Press、第二本（官方書頁、Wilson 書評）。
- 官方書頁：「most design-oriented」、主題清單（escaping flatland、color and information、micro/macro designs、layering and separation、small multiples、narratives）、400 幅插圖、6 至 12 色、17 座獎項。
- Wilson 書評：1991 年、College & Research Libraries 52(4):382–383；「new work does not add much to the theory… extends its range of application… color」；「irresistibly beautiful」；印刷色數。
- Van Laar 書評：The Knowledge Engineering Review 6:131–132（1991）；「avoids the trap of being fanatically prescriptive」「perhaps its academic inferior」；六章簡介。
- 第 1 章：p.13 引句「Escaping this flatland is the essential task of envisioning information… Not flatlands.」；兩個策略（增加維度、提高資料密度）；1937 爪哇鐵路時刻表；洛杉磯煙霧圖 12 張、每張 2,400 小格、合計 28,800 筆、五個變數；法學院入學表。
- 第 2 章：曼哈頓等角地圖 1,686 名稱、657 地址；「to clarify, add detail」；越戰紀念碑 58,000 名；新幹線圖形時刻表；Tukey 莖葉圖；7,000 個太空垃圾點；「Clutter and confusion are failures of design, not attributes of information.」；「Simpleness is another aesthetic preference…」。
- 第 3 章：Albers 1+1=3；紐澤西運輸時刻表與重設計、leader dots「making a distinction but not a barricade」；心電圖 12 導程；「Gray grids almost always work well… Dark grid lines are chartjunk.」；Nolli 1748 地圖重墨讓細節發抖；460 條 lamp-whiskers；格線交點白點占 18%；「Layering of data… subtraction of weight… hierarchy of visual effects」；文字小方框與白縫；紅線標註黑字。
- 官網筆記 Graphical timetables：EI pp.45、108–109；公車時刻表路線圖灰色格線每十分鐘一格。
- 第 4 章：p.67「At the heart of quantitative reasoning… Compared to what?」與「For a wide range of problems… small multiples are the best design solution.」；postage-stamp 定義；「Constancy of design…」；Huygens 1659 三十二個土星；唐宋明清詩人地圖共 10,086 人；媽祖廟地圖被排到前兩頁與「Comparisons must be enforced within the scope of the eyespan.」；神經醫學矩陣（列為診斷、欄為腦波頻帶）；號誌燈手冊重畫淡掉共同輪廓。
- Ondov et al. 2019（IEEE TVCG 25(1):861–871）：200 位群眾受試者、五種排列、兩種任務；bars MAXDELTA 動畫與疊圖優於標準小倍數、slopes 疊圖最好而動畫無優勢、bars 鏡像並排最佳且動畫無助、相關任務鏡像最佳；作者結論無單一最佳排列、只比兩組資料。
- Brehmer et al. 2020（IEEE TVCG 26(1):364–374）：96 位群眾、手機、9 個趨勢任務；小倍數 7/9 題較快、信心略低、正確率看題目；長度／角度較適合小倍數，軌跡轉折／方向異常較適合動畫；轉述 Robertson et al. 2008 的結果正確。
- Limits of Small Multiples 2025（IEEE TVCG 31(3):1875–1887；只讀 IEEE VIS 官方摘要）：線上實驗 n=141、n=360，眼動 n=5；七種電網任務；格子增加時正確率線性下降、不能全用格子變小解釋、視覺搜尋負擔；加亮可緩解但不能完全消除。
- 沿用研究筆記 ✅ 來源：Ajani 2021（declutter-only 無效、focus 2.96 倍；正文只用「去雜訊本身未必提高回憶」一句）、Franconeri 2021（data-ink mixed evidence）、CS448B 2025 指定 Tufte 兩本書。

範圍聲明：本次核對涵蓋正文提出的所有宣告；第 5、6 章正文未讀（非本系列範圍卡要求，且正文已明講），2025 Limits 只讀官方摘要（已在正文與參考資料標明），未評估這兩章內容的覆蓋度。
下一步（未完成前不能 commit）：post-review、post-polish（已於下兩節完成）。

## post-review

- 機械檢查：`node scripts/check-post-references.mjs` 兩檔「OK: checked 2 post files, no reference issues found」；`pnpm check:references` 全站 0 error（本篇無 error／warning）；`pnpm check:tw` 0 blocking、0 to review；`pnpm check:no-emoji` 全站無 emoji；`check-process-leak` 兩檔無輸出；`register-scan.sh`（zh）最終數字見 post-polish。
- frontmatter：category design、type deep-dive、series 中英名稱（資訊圖表設計／Infographic Design）、order 21、lang 正確；tags `[visualization, infographic, reading-guide, book, design]` 全為既有 tag，核心主題在前，含 reading-guide。
- tldr：資訊型，第一句給四個做法，第二句給小倍數實證的任務條件；無自指、無「不是…而是」、無 markdown 語法。description 與 tldr 不重複，未放工作量數字。
- 結構（book-guide-contract）：
  - 開頭三段：第 1 段誰、何時、第二本、哪一本；第 2 段明講沒有讀全書、讀了哪幾類材料（官網書頁與筆記、公開章節 1–4、兩篇 1991 書評、三篇小倍數研究）、不談第五六章；第 3 段讀完能做什麼 ✓
  - 1a 核心主張：「這本書要證什麼」引第 1 章原文與兩篇書評對全書定位、主題清單 ✓
  - 2 論點本身先講完：逃離平面、微觀與宏觀、分層與分離、小倍數四節，每節有原文例子與操作結論 ✓
  - 3 書怎麼說：「精選例子撐起四個主張」講作者用對照案例、沒做實驗、書評與書本身的印刷示範 ✓
  - 4 後來研究：「小倍數什麼時候快，什麼時候讓位」三篇實驗＋分層證據較薄 ✓
  - 5 今天值不值得讀：CS448B 2025、四個詞彙、建議讀第 3–4 章與第 1–2 章各怎麼讀、證據限制 ✓
  - 6 回答系列問題：「先問跟什麼比」連到 order 4 與 order 19 兩篇已上線文章，交代作者主張與實驗證據的分界 ✓
  - 7 判斷表（六列）＋今晚四步動作（具體到六個產品、24 個月、鎖上下限、加底色、並排看五秒）✓
- 檢法：遮掉第 3 節（「書怎麼說」）以後，讀者能說出四個動作是什麼、Tufte 怎麼論證、小倍數實驗修正什麼、今晚怎麼重排 ✓。查證與後續研究段合計約三成，未超過正文一半。
- 沒讀到的章：第 5、6 章只在開頭與「值不值得讀」各一小句，寫明只從書評知道章目，沒有代替正文說法 ✓。
- 站內連結：只連 written-posts.txt 已上線篇（task-before-form、focus-over-declutter；en 版各加 -en），篇名照抄 title；同批 books 不連結，Tufte VDQI 只以書名文字出現（無連結）✓。
- 正文無規劃用語（無 order、範圍卡、弧線、L1 等）；所有 H2 寫內容 ✓。表格兩張、無 diagram 區塊；四動作是非流程圖的並列原則，用表格比畫圖清楚，不強畫圖。
- 台灣用語：check:tw 0 blocking、0 to review；手動看過「訊號燈」「導程」「莖葉圖」「視線範圍」。英文版非逐字機翻，結構與主張對齊。

## post-polish

- register-scan（zh）初稿：長句 8 句、但書 9/38（23%）、引述區塊 3、數字密度 2 段、研究者姓名 0、模板化轉折 2 處、一般英文術語 0。phrase-ledger 命中模板化轉折 2 處。
- 處理：
  - 拆長句：開頭作者介紹與官方書頁、兩篇書評、表格例子、第 2 章曼哈頓與越戰紀念碑、第 3 章 NJ Transit／ECG／Nolli／文字框／去雜訊、第 4 章惠更斯與詩人地圖、Ondov 方法與結果、Brehmer、Limits、把三個結果放回主張、CS448B、系列問題的兩段、今晚第四步；最終長句 2 句（63、66 字，含連結或問句），比例降到綠燈。
  - 模板化轉折：改寫「不是縮小字，而是讓同一個記號…」與「不是因為圖變小，而是因為…」兩處，最終 ledger 與 register-scan 模板轉折 0。
  - 數字密度：把「第 2 章」改「第二章」、章節列舉改中文數字，最終 0 段 ≥4 個數字。
  - 但書密度：改寫部分「但」句與重組段落，最終 7/38 段（18%）綠燈；保留的轉折都是有意義的對照（例如書的證據等級與實驗結果）。
  - 英文版同步修改句長（拆開 Ondov／Brehmer／Limits 等長句），內容、數字與引句一致。
- 保真回讀：四個英文原句（ch1、ch2/3、ch4）逐字不動，數字（1990、1,686／657、58,000、460、18%、200、96、141/360/5、2–70、7/9）與對照條件保留；立場強度未弱化（「證據較薄」「不適合當實驗證據總整理」保留）。四個問題自查：開頭與建議像台灣文章、英文術語僅保留原句與書名、段落語氣一致、小節標題都是內容句。

## 冷讀

自己先做的冷讀（只讀渲染後正文，不看研究筆記與規劃表）：

1. 這篇講的論點是什麼？——《Envisioning Information》（Tufte，1990）主張平面要容納多維資料，具體有四個動作：逃離平面（增加維度與資料密度）、微觀／宏觀（同一張圖給總覽與細節）、分層與分離（把資料、格線、註解分層，壓低底板重量）、小倍數（同一設計重複成小圖，在視線範圍內強迫比較）。例子包括洛杉磯煙霧圖、曼哈頓等角地圖、越戰紀念碑、紐澤西運輸時刻表、中國歷代詩人地圖。答得出。
2. 作者怎麼說，後來的研究差在哪？——Tufte 用精選歷史案例與重畫對照說服，沒有實驗與樣本；兩篇 1991 書評都注意到它好看、不教條、但學術上不如前一本或對理論增加不多。Ondov 2019 發現找兩組資料最大變化時疊圖與動畫可勝過並排小倍數、鏡像並排對長條相關性最好；Brehmer 2020 發現手機趨勢比較小倍數 7/9 題較快但正確率看題目、安慰感不如動畫；2025 Limits 發現格子越多正確率線性下降、加亮只能部分補救；分層與去雜訊的直接實驗證據較薄（Franconeri 2021 混合）。答得出。
3. 讀完能做什麼？對系列的問題多懂了什麼？——可以拿一張擁擠的圖照四步重排：先寫「跟什麼比」、先做對一格再複製成同尺度小倍數、淡化重複框線與格線、排進同一視線範圍並回頭檢查格數與任務；若任務是找兩組資料的最大變化就改用疊圖或動畫。系列多了「先問跟什麼比，再決定形式」與「規則的證據強度分作者主張／設計案例／後續實驗」兩層。答得出。
4. 哪些詞或句子看不懂？哪些像中國用語或翻譯腔？——自查抓到的：「眼程」（改為視線範圍）、「列成一列」（改為排成橫列與直欄）、「導聯」（改為導程）、「枝葉圖」（改為莖葉圖）、「直線下降」（改為線性下降）、OCR 殘字與簡體字；「平坦地／flatland」用引號與解釋處理，不硬譯；無規劃用語。「一加一等於三」有白話解釋；「微觀／宏觀」「分層與分離」「小倍數」首次出現都有定義與英文原名在原句或段落中。冷讀後也確認前段提出的四個動作在後段重排步驟裡都有對應。

獨立冷讀由主 session 另以 Codex 補做。

### Codex 獨立冷讀（主 session 另做，2026-12-19）

冷讀全文：`.work/research/infographic-design/codex-cold/ans/tufte-envisioning-information.md`。第 1–3 題檢查主張、作者與後續研究差異、讀者動作；第 4 題逐條看用語。冷讀第 1–3 題答得出；依回饋檢視比喻與規劃式語氣，保留原文核心事實與四招結構。中英同步修改後已重跑本篇檢查。

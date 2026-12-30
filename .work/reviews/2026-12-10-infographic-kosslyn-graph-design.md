# 審稿紀錄：從心理學推出八條圖表原則，哪幾條被實驗證明：Kosslyn《Graph Design for the Eye and Mind》

檔案：`src/content/posts/design/2026-12-10-infographic-kosslyn-graph-design.md`（＋ `-en.md`）
日期：2026-12-19。二手材料導讀：未讀全書；依 BRIEF-batch-9 以作者公開論文／訪談、獨立書評與研究筆記中 ✅ 來源撰寫，開頭三段內明講未讀全書與材料類別。逐條原文、數據與工具紀錄見 `.work/infographic-kosslyn-graph-design/evidence.md`。

範圍卡對照：聚焦問題「從心理學推出的圖表原則，測了什麼、沒測什麼？」用八原則（Kosslyn 2012 論文＋書評＋訪談）、2005 表徵對應與 2012 三個研究完整回答，不需縮題。Kosslyn 2012 只用來說明違規多常見（Study 1）、多惱人（Study 2）與多少人認得出違規（Study 3），全文明寫未測理解／記憶效果。

## post-verify

來源：Kosslyn et al. 2012 Frontiers 全文（HTML＋PDF）、Chabris & Kosslyn 2005 PDF 全文、Civil Statistician 2012 書評全文、APA 2009 訪談全文、研究筆記 seg-D S20／S21／S41（Franconeri 2021、Ajani 2021、Arunkumar 2025）。書本全文無授權公開（OUP browser-challenge；books-public-text ❌），未使用預覽或盜版。

🔴 已修
1. 初稿寫 Study 3 插圖「有四十多組取自他另一本較早的書、二十多組取自這本」：2007 年那本其實比 2006 年這本晚，語意錯。中英都改成「他另一本談簡報的書」，不寫年份。
2. 初稿表前說「分類引自 2007 年另一本書」，會讓讀者以為那是本書；改寫成「他另一本談簡報的書」並在 evidence 記明 2012 論文自註出自 Kosslyn 2007。
3. 初稿把「八原則加一類超額規則」的 over-determined 翻成「超額規則」不易懂 → 改成「論文把八原則加一類其他規則算成九類」。
4. 初稿把 Chernoff 笑臉與 3D 長條寫在一起，讀者不知那是什麼 → 改成「用五官大小表示不同變項的 Chernoff 笑臉」，英文同步。
5. 初稿「2007 年另一本書」與「2006 年這本」都在同一句，違反每主張一數字且增加密度；已改寫為不含年份的對照。

🟡 已修
6. 「Stroop 效應」第一次出現沒白話 → 補「字義和墨水顏色互相干擾的 Stroop 效應」。
7. 初稿「療法是從機制推出來的檢查表，而不是八個…療法」用詞太像醫療 → 中英都改成「處方／prescriptions」。
8. 初稿 H2「回答系列的問題：…」是內部規格語氣 → 中英都改成直接問句「這條規則有實驗、只是共識，還是作者主張？」。

🟢 Confirmed
- 書評轉引書中句 `a good graph forces the reader to see the information the designer wanted to convey`、`Making a display attractive is the task of the designer…` 逐字；文章以 blockquote 標明書評轉引，不寫頁碼／章節。
- Civil Statistician：Strunk and White 比喻、communicator 對象、8 原則、Don't/Do、研究引用、不全面否定圓餅圖、桌邊檢查用途。
- APA 訪談：Kosslyn 身分與 *Graph Design for the Eye and Mind* 2006 作者、每張圖先定目標、只放相關資料、`Certain kinds of data invite certain kinds of display`、pie/bar/line、研究慣例。
- 八原則名稱、三階段分組、定義與推論（Cowan 2001 約 4 units；紅藍對焦；hue 非量、明暗／飽和度表量；鴨子例子；圖例順序與長條一致）逐條對 Kosslyn 2012 正文。
- Study 1：140 份簡報、五類、4 評分者、137 規則、strict 6.23/9、8 原則 6.17（strict）、零無違規、Discriminability 與 Limited Capacity 每份違規、Informative Change 93%、Compatibility 31%、最常見多為條列格式（96%／91%／91%／86%／81%）。
- Study 2：265 招募、205 分析（197 問惱怒）、省略 Perceptual Organization、七原則至少違規 62.5–73.5%、惱怒 58.6–65.2%、最惱人三例、作者自承 negative framing。
- Study 3：53 參與、48 分析、41 對取自 2007＋23 對取自 2006、每原則 6–8 對、choice error 20.5%、explanation error 16.8%、作者結論；Discussion 原文 `future studies should explicitly examine the effects of violating specific principles on comprehension and subsequent memory.`。
- Chabris & Kosslyn 2005：表徵對應定義、bar 是單一物件、Tufte 批評、3D bar、Chernoff faces、`Research that shows the value of adding illustrations to text does not reveal the design characteristics…`、Gillan & Richman 1994 轉引。
- 後續研究：Franconeri 2021 直接標註综述引句；Arunkumar 2025 三語言完整文字標註最高理解正確率；Ajani 2021 只去雜訊無效、去雜訊加聚焦 2.96 倍、作者限制。

範圍聲明：本次檢查文中已提出的宣告與引句，未評估章節覆蓋（全書未讀，本來就只談核心主張與討論）。未完成前不可 commit；下一步（已接著執行）：post-review、post-polish、冷讀。

## post-review

機械檢查：`pnpm check:references`（本篇兩檔無 error；全站剩 1 error 是同批 tufte-visual-display 的 -en 連結，不在本篇範圍）；`pnpm check:tw` 0 blocking／0 review；`pnpm check:no-emoji` 通過；`node scripts/check-process-leak.mjs` 中英兩檔無輸出；`register-scan.sh` 最終長句 1 句（含引號問句的條列，保留）、但書密度 24%、數字密度 0 超標、引述區塊 1、模板化轉折 0；`scan-ledger.sh` 無命中。站內連結逐條確認 zh／en 檔存在。

🔴 已修
1. 中文 H2「回答系列的問題…」有內部規格味 → 改成內容問句；英文同步。
2. 中文版初稿引用英文長句造成 60 字以上長句密度偏高，且有一句把 2007 年書稱為「較早的書」事實錯（已在 post-verify 修）→ 改成 blockquote、拆句、刪去難懂縮寫；英文同步。
3. 初稿末段加入兩篇同系列連結造成 100 字以上長句 → 中英同步刪去該句，保留前文四條站內連結（PowerPoint、直接標註、聚焦、被點開被記住被看懂）。

🟡 已修
4. tldr 初次寫「沒有測…」容易被讀成自指或否定式對比 → 改寫成直接陳述三個研究量了什麼、沒量什麼，保留核心決策資訊且不指涉文章本身。
5. tags 選既有 tag `infographic, visualization, reading-guide, books, cognition`（design 目錄皆已存在），加 `reading-guide` 符合導讀規格。
6. 系列內部連結只連已完成且不在第八、九批的文章；第八、九批同批篇目未放連結。

🟢
- 書籍導讀正文先後：開頭三段交代作者／書／為何挑這部分＋未讀全書與材料類別 → 1a 核心主張兩段（書評轉引原文＋APA 訪談）→ 八原則與表徵對應本身 → 理論推 vs 實驗證明的三層證據 → 2012 三個研究與限制 → 後來研究補充與界線 → 今天值不值得讀 → 系列問題的四層證據與三問 → 三個今晚動作。
- 對象覆蓋：書的身分、主張、八原則、作者公開論文與訪談都有描述，不是只評論周邊文獻；文體比例以導讀與證據為主，沒有方法流水帳。
- 規劃用語與固定標籤 H2：無（無 order、範圍卡、弧線、L1、回扣等）；查證過程與工具失敗紀錄留在 `.work/`，正文只留會改變讀者理解的限制（全書未公開、2012 是簡報不是圖表、2012 未測理解）。
- 圖表使用：八原則用一表對照三階段／原則／意思／推論，屬並列比較；證據分層用四層清單。內容是概念分類與文獻回顧，無流程或數值趨勢需另畫圖；沒有 diagram block 需 preview。
- 台灣讀者位置：開頭直接點出「不要靠品味、要能分辨規則證據」的判斷題；動作與例子用讀者手上會做的簡報／文章圖，沒有硬塞台灣案例；台灣用語檢查 0 blocking。
- 參考資料覆蓋：8 條外部來源，主題段落每個數字／引述都有 inline 連結或明寫轉引；參考資料清單與內文一一對應。

## post-polish

首輪掃描（zh）：正文段落 36–37，長句標記 8 句（含引號英文句與長連結），但書密度 27%，數字密度 2 段超標，引述區塊 1，姓名主詞 1，模板化轉折 0，英文術語 0；`scan-ledger.sh` 無命中。
最終掃描：長句剩 1 句（條列中的連續問句，屬刻意口語節奏，保留），但書密度 24%，數字密度 0，引述區塊 1，姓名主詞 1，模板化轉折 0，英文術語 0。

已修
1. **斷長句**：把開頭材料清單、八原則表前導、APA 訪談、2012 方法與結果、Chabris 2005 段落、後來研究與結論段落逐句斷開；中文一口氣 15–25 字為主，英文同步改成較短句與清楚轉折。
2. **數字密度**：Study 2 的 265／205 改「兩百多份有效問卷」，Study 3 的 2007／2006 改「另一本談簡報的書」／「這本」，保留讀者判斷需要的 6.23、20.5%、16.8%、2.96 倍與直接在 evidence 的完整數字。
3. **英文術語**：中文正文只保留必要名稱（Do/Don't、Stroop 效應加白話、Chernoff 笑臉加白話、Institutional 不需要），一般敘述都用中文；英文版補上 `Stroop effect (where word meaning and ink color interfere)` 與 `Chernoff faces whose features encode different variables`。
4. **模板化轉折**：掃到 0；反覆檢查「不是…而是…」只留少數必要對比，沒有連續兩段套同一骨架。
5. **保護片段**：blockquote 原句、所有年份／百分比／引號原話、URL、人名、書名、研究名稱在改寫後逐項核對未動；中英兩版事實與數字一一對應。

## 冷讀

子 agent 冷讀依指示不派；以下是作者自己只看渲染正文（不看研究筆記與規劃表）做的冷讀，獨立冷讀由主 session 另以 Codex 補做。

1. **這篇講的論點是什麼？** 2006 年 Kosslyn 的《Graph Design for the Eye and Mind》主張圖要配合人腦處理視覺資訊的方式，提出八條心理學原則（可辨別性、知覺組織、顯著性、容量有限、資訊變化、適當知識、相容性、相關性），分成編碼／工作記憶／長期記憶三階段；2005 年再用「表徵對應」主張圖要像腦內表徵。這本質上是從機制推出來的設計建議，不是直接的效果實驗。
2. **作者說法與後來研究差在哪？** Kosslyn 2012 三個研究只量違規多常見（每份簡報平均違反約六類，可辨別性與容量有限在每一份都出現）、多惱人（七原則都有六成多受訪者說看過並覺得煩）、多少人認得出違規（選對圖錯誤率 20.5%，選對也常說不出正確理由），沒有測遵守原則會不會更懂；作者自己在討論段呼籲未來研究測理解與記憶。後來 Franconeri 2021、Ajani 2021、Arunkumar 2025 對直接標註、聚焦、文字標註有實驗，但都是個別做法，不是整組八原則。
3. **讀完能做什麼？對系列問題多說了什麼？** 能分辨四層證據（機制實驗、設計原則、現況調查、效果實驗），用三問檢查每條規則；今晚挑一張圖做八原則快檢、找一位讀者三十秒問「這張圖想說什麼」、在草稿旁寫證據標籤。對系列的問題多說了一個常被跳過的類別：從機制推出來的作者主張。
4. **哪些詞或句子看不懂／像對岸用語或翻譯腔？** 初讀時「Stroop 效應」「Chernoff 笑臉」「超額規則」需要停一下，已補白話；「較早的書」初稿會讓人誤認年份，已改「另一本談簡報的書」；「療法」改「處方」。掃過沒有規劃用語（order、範圍卡、弧線、回扣），也沒有中國用語（視頻、用戶、質量、默認、賦能等）或英文文件摘要腔。
5. 中英對照抽讀：標題、tldr、表格八列、Study 1–3 段、後續研究段、動作三點與參考資料，數字與限制一致；英文版 blockquote 與中文版一致，無漏譯或自行加料。

獨立冷讀由主 session 另以 Codex 補做（本檔不代寫其結果）。

### Codex 獨立冷讀（主 session 另做，2026-12-19）

冷讀全文：`.work/research/infographic-design/codex-cold/ans/kosslyn-graph-design.md`。第 1–3 題檢查主張、作者與後續研究差異、讀者動作；第 4 題逐條看用語。修正 Ajani 聚焦組合的誤寫：聚焦版是強調色加一句同色標註，不含結論標題；在四層證據前補「比前面多分出效果實驗一層」，把「八原則快檢」改成檢查最常出問題的原則。中英同步修改後已重跑本篇檢查。

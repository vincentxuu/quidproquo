# 審稿紀錄：Wurman《資訊焦慮》二手材料導讀（order 74）

檔案：`src/content/posts/design/2026-12-10-infographic-wurman-information-anxiety.md`（＋ `-en.md`）
日期：2026-12-18。三關依序跑完，問題直接改進中英兩檔。查證紀錄見 `.work/infographic-wurman-information-anxiety/evidence.md`。

## post-verify

來源：作者本人公開文字與訪談（LA Times 1989-01-22 書摘、1989-02-12 書評、Scenario Journal 2012 節錄、InfoDesign 2004、ArchDaily 2019、Archinect 2023、Wurman 個人網站）；書評（Kirkus、UXmatters 2019、Spirituality & Practice）；出版與譯本資訊（Readmoo 1994 譯本頁，輔以三民書局書目頁）；IA 史料（Resmini & Rosati 2011、Understanding Group 的 Klyn 逐字稿）；後續評論（Morville 2025、Klyn 2017）；NN/g 2024 卡牌分類；Maeda 2018 轉錄；InfoVis Wiki；TIME 2000 Understanding USA 書評。全書未讀；文章開頭三段已明說根據哪些材料，所有直接引文皆出自來源本身轉錄，並在正文註明（LA Times 書摘、Morville 轉錄第 59 頁、Maeda 轉錄）。

🔴 已修
1. 初稿把書的「五頂帽架」寫成「書裡談組織方式的那一章」，範圍超出二手材料可說的章節細節 → 改為「書裡把這套方法叫……」。
2. 初稿寫「公開網路找不到全書正文」：網路上有非授權全文，不能說找不到 → 改「公開網路也沒有可合法全文閱讀的版本」。
3. 初稿把 1989 年第五項與後來的 LATCH 縮寫混著講，容易讓人以為 1989 年就叫 LATCH → 分開寫 1989 年五項（category, time, location, alphabet, continuum），以及 1990 年代中《Information Architects》改為 LATCH 的過程；正文另明寫 Wurman 後來也自稱 information architect，對應範圍卡。
4. 初稿寫「改叫 hierarchy 只為了湊縮寫」把作者意圖講死 → 改成「是為了湊出好記的縮寫，但讀者容易誤會成巢狀階層」，並在前文先說明 hierarchy 在這裡是依連續量排大小。
5. 初稿把 Rosenfeld 的中文譯名寫成「路易斯」易與他人混淆 → 改用英文姓氏 Rosenfeld 與 Morville。
6. 初稿 P2 誤把資料變成資訊的條件寫成「形式與脈絡」；Wurman 原文是 form and applied → 改「形式與應用」。
7. 英文版初稿把資訊焦慮定義的引文來源只掛 Scenario Journal，中文版有明講引文出自 LA Times 書摘 → 英文同步改寫對齊。

🟡 已修
8. 初稿英文版寫 Wurman 生於 1935、九十多本書，中文版為控制數字密度已拿掉 → 英文版同步拿掉，避免兩版資料不一致。
9. 初稿引用 2023 Archinect 訪談「讀不懂頭版是作者寫壞」為轉述，未把 Wurman 的糾正講清楚 → 補「他先糾正這個問法：他的焦慮是落差，不是過載」。
10. 初稿把 Morville 的反駁與 Klyn 的批評並在一起，主詞不清 → 拆成兩段，各自寫清楚誰說了什麼。
11. NN/g 卡牌分類只寫「可測試」，未寫限制 → 補「只看得到一層分類，看不到實際導覽路徑」與質性至少 15 人。

🟢 Confirmed
- 焦慮定義與 2023 年再述；資料／資訊／非資訊爆炸；五項順序與每個排法差異；LATCH 作者本人 2023 公開說法；汽車業例子；Understanding USA 1999／17 位設計師／324 頁；作者生平與 1976 AIA、1984 TED；目錄約 20 餘頁與可跳讀格式；書摘的毛病與處方；Kirkus、LA Times、UXmatters 評價；1976 無意成學門、1998 Polar Bear book、2010 IA Summit；Morville 2025 反對「只有五種」；Klyn 2017 主觀標準；NN/g 2024 卡牌分類；繁中譯本 1994 時報張美惠、目前市面上不好找。

範圍聲明：本次只檢查文中已提出的宣告，未評估文章對主題的覆蓋是否完整。

## post-review

- 機械檢查：`pnpm check:references` 本篇中英無 error（全站 error 為其他篇未完成，不修他人）；`pnpm check:tw <zh>` 0 blocking／0 review；`pnpm check:no-emoji` 全站通過；`pnpm exec tsx scripts/check-process-leak.mjs` 中英皆 exit 0；`scan-ledger.sh` 模板化轉折 0、高風險用詞 0、標題壓縮 0。
- frontmatter：category design、type deep-dive、series 中英各自名稱、order 74、tags [visualization, infographic, reading-guide, book, design, history] 皆為既有 tag；check:post-quality 僅 `visualization`／`reading-guide` 對應詞 WARN（導讀系列共用，保留）。
- 開頭三段：P1 從台灣讀者熟悉的六格租屋補助懶人包切入順序問題；P2 書、作者、年代與身分；P3 明說未讀全書、列出主要材料類別（LA Times 書摘與書評、Scenario Journal、3 篇訪談、2 篇書評、IA 史料、Morville、NN/g）、只談核心主張與討論不談章節細節、讀完能做什麼。
- 結構對照 book-guide-contract：1a 作者定義引書摘原文＋2023 補述 ✓；2 論點本身＝五頂帽架與 LATCH，含表格與 Understanding USA ✓；3 書怎麼寫：目錄、旁註、格言、例子與三方書評反應 ✓；4 後來修正：IA 分家、Morville 反駁、Klyn 批評、NN/g 卡牌分類 ✓；5 今天還值不值得讀 ✓；6＋7 回答系列問題（作者主張非實驗）＋可執行三步與今晚動作 ✓。
- 遮掉第 4 節以後，讀者能說出書定義的焦慮、五種排法與 LATCH 的 H 是什麼意思；研究與評論段約占正文三分之一，未過半。
- 規劃用語：無 order、範圍卡、弧線、斷崖、回扣；H2 全部寫內容，不用固定標籤。
- 範圍卡：聚焦問題（五種排法、懶人包用哪一種）、LATCH、information architecture／information architect、讀完先選定一種排法全部交代；未縮小。
- 圖表：無 diagram fence；五種排法以一張四欄表並列（排法／回答的問題／常見例子／套回懶人包），比流程圖適合；另無需 mermaid。
- 台灣讀者位置：開頭用租屋補助懶人包；中文「字母」主軸的適用性說明；繁中譯本資訊；NN/g 建議轉成便條紙與同事測試的動作。
- 站內連結：〈先寫讀者要做的判斷，再選形式：讀值、比大小、看趨勢、找異常各用什麼圖或表〉與〈懶人包與多格畫面怎麼排：說故事的證據、起承轉合、每格只變一件事與跨格一致〉，中英皆照抄各版 title、連到 `/posts/design/...` 與 `-en`；同批其他書籍導讀未連結（需要提到時只寫書名）。

## post-polish

- register-scan（zh）初跑：長句 8 句（約 35%）、但書密度 14%、引述 2、數字密度 3 段超標（開頭作者段 9 個、材料段 8 個、IA 史段 5 個）、模板化轉折 1（「不是最後的收尾，而是選主軸的決定」）。
- 已改：開頭 P1 拆成短句；P2 拿掉 1935 與書本數、拆成四句；P3 把出版資訊單獨先講、材料清單拆成短句並移除年份；IA 史段拿掉 1990 年代末與連結內的 2011、拆句；Understanding USA、書評段、處方段、Klyn／NN/g 段全部斷句；「不是……而是」改寫；「但教讀者」改「至於教讀者」降但書密度；結尾行動清單本來就分句，主軸那段的長句再拆成短句。
- 複跑（定稿）：長句 0 句／110 句（0%）；但書 2/21 段（9%）；引述區塊 2；數字密度無超標段；模板化轉折 0；一般英文術語 0。
- writing-phrase-ledger：模板化轉折 0、台灣中文高風險用詞 0、標題壓縮語氣 0。
- 翻譯腔四型逐句看過：刪掉「框架」等硬譯，改用「分類」「分類法」；「形式追隨功能」無關；「落差」「排法」「主軸」為台灣白話；「資料爆炸」「資訊量」為常用語。
- 英文版同步所有語意改動；英文不套中文句長指標，改以人工回讀檢查主詞、時態與指涉。

## 冷讀

限制：任務指示不派子 agent，冷讀由寫稿者在三關之後只讀渲染後正文作答，不看研究筆記與 evidence。獨立冷讀由主 session 另以 Codex 補做。

1. 這篇講的論點是什麼？（主角、時間、主張、結果）Wurman 1989 年《Information Anxiety》主張資訊焦慮是「我們懂的」與「我們以為該懂的」之間的落差，不是資訊量多；書把組織資訊收成五種排法（位置、字母、時間、類別、連續量），1990 年代改叫 LATCH。這套主張影響了資訊架構一詞的起點與後來的 UX 教學，但沒有實驗證明只有五種。✓
2. 作者怎麼說，和後來研究／實務差在哪？作者本人 2023 仍說 LATCH 是「只有五種」；後來資訊架構轉向網站結構與使用者研究，Morville 反駁組織方式有無限多種、LATCH 只是輔助輪，Klyn 說判斷好壞要靠測試且 Wurman 的標準主觀；NN/g 用卡牌分類讓使用者自己分。✓
3. 讀完我能做什麼？排懶人包前先寫讀者判斷，再從五種挑一個主軸；今晚拿六個小標寫便條紙，按時間、類別、連續量各排一次，挑出讀完會說出目標決定的版本，也可請同事排一次。對系列的問題：LATCH 是作者主張與分類草案工具，不是實驗結論。✓
4. 哪些詞或句子看不懂？哪些像中國用語或翻譯腔？初讀時擔心「五頂帽架」「階層」不夠白話，正文已用帽子／帽架比喻與汽車例子說明，並把 hierarchy 限定為大小排序；「卡牌分類」已補受試者動作。初稿的簡體誤字「办事」已改成繁體「辦事」；確認無「信息」「用戶」「視頻」「默認」等詞（check:tw 0）。無規劃用語。

獨立冷讀由主 session 另以 Codex 補做。

### Codex 獨立冷讀（主 session 另做，2026-12-19）

冷讀全文：`.work/research/infographic-design/codex-cold/ans/wurman-information-anxiety.md`。第 1–3 題檢查主張、作者與後續研究差異、讀者動作；第 4 題逐條看用語。冷讀第 1–3 題答得出；核心主張、LATCH 與今晚動作已清楚，依回饋保留原文語氣，未改動核心事實。中英同步修改後已重跑本篇檢查。

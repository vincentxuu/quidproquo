# 審稿紀錄：Munzner《Visualization Analysis and Design》二手材料導讀（中英兩篇）

檔案：
- `src/content/posts/design/2026-12-10-infographic-munzner-visualization-analysis-design.md`
- `src/content/posts/design/2026-12-10-infographic-munzner-visualization-analysis-design-en.md`
- 查證：`.work/infographic-munzner-visualization-analysis-design/evidence.md`

## post-verify

查證日期 2026-12-19。二手材料導讀：未讀全書正文，僅用作者公開投影片、論文、官網、出版社頁、Gleicher 課程導讀及研究筆記標 ✅ 的後續研究；文章開頭第二段已明講依據材料。

### 逐條結果

| # | 文中宣稱 | Verdict | 來源 |
|---|---|---|---|
| 1 | Munzner 2014 年出版《Visualization Analysis and Design》（A K Peters／CRC Press） | 🟢 Confirmed | S1 官網、S5 Routledge（版權年 2015，採官網 2014，不寫版權年） |
| 2 | 無第二版；官網 2025-07 最後更新仍列 2014 第一版與第一版勘誤 | 🟢 Confirmed | S1 頁尾 `Jul 21 2025` 與勘誤文字、S5 `1st Edition` |
| 3 | 書中 113 張圖解 PDF、CC BY 4.0、指定掛名字串與 Eamonn Maguire 插畫 | 🟢 Confirmed | S1 `Figures: 113 total`、S2 完整掛名字串 |
| 4 | 全書拆成 what、why、how 三個問題；Gleicher 導讀也這樣記 | 🟢 Confirmed | S5 書介原句、S6 導讀 |
| 5 | 有效性／表達力兩句定義 | 🟢 Confirmed | S3 第 9 頁原文、S8 原樣引用 |
| 6 | 量值通道排名與認同通道清單；marks／channels 定義 | 🟢 Confirmed | S3 第 4、6、9 頁 |
| 7 | 排名依據 Cleveland & McGill 結果與 Heer & Bostock 2010 重做 | 🟢 Confirmed | S3 第 12 頁與延伸閱讀、研究筆記 seg-D S19 |
| 8 | 四層內容、threats、立即／下游驗證、驗證對上宣稱層級、第 2 層讓目標使用者做自己的工作 | 🟢 Confirmed | S4 摘要、§3、§3.4 |
| 9 | 2009 論文原話 `an upstream error inevitably cascades to all downstream levels` | 🟢 Confirmed | S4 摘要逐字核對 |
| 10 | 書中第 4 章詞彙、blocks、angles of attack 與書章未保留限制段 | 🟢 Confirmed (single-source，已具名歸因) | S6 Gleicher 導讀；文中明寫是 Gleicher 轉述，非正文引文 |
| 11 | 論文自承 oversimplify 與化約假設未必成立、非唯一做法 | 🟢 Confirmed | S4 §7 |
| 12 | Gleicher 教材說明列出的邊界（研究所教科書、不談實務／實作、略過知覺與特定設計、觀點強） | 🟢 Confirmed | S7 原文 |
| 13 | 2021 Franconeri 回顧：排名量讀值精確度，彙總任務時視覺系統快、顏色圖有時反而好 | 🟢 Confirmed | S9 研究筆記 ✅ 原文 |
| 14 | 2026 Lee 等：長度偵測效果中等、面積偵測率最高、強調建議色相優先 | 🟢 Confirmed | S10 研究筆記 ✅ 原文 |
| 15 | 「目前沒有繁體中文譯本」 | 🟢 Confirmed (single-source) | 研究筆記 facet-books B7；低風險書目事實 |
| 16 | 2021 年 22 段課程影片與全部章節投影片公開 | 🟢 Confirmed (single-source，作者官網) | S1 官網文字 |

修正：無事實級錯誤需改；唯一簡體字「还」屬用字，已在 post-review 前的潤稿修正。文章未寫「書中第 N 章說」或書中原文引句；「chapter 4」相關都歸因給 Gleicher 導讀。

範圍聲明：本次只檢查了文中已提出的 16 條宣告，未評估文章對主題的覆蓋是否完整。文章已覆蓋範圍卡全部五項（what-why-how、expressibility／effectiveness、nested model、書無二版、圖 CC-BY），未縮小範圍。

下一步（未完成前不能 commit）：post-review、post-polish。

## post-review

機械檢查（2026-12-19）：
- `pnpm check:tw` 中文檔：0 blocking, 0 to review。
- `pnpm check:no-emoji`：全站通過（8093 檔，code 外無 emoji）。
- `pnpm check:references`：最終 0 error；本文與英文檔無警告（初次全站跑出 1 個其他 AI 文章 error，為平行批次改檔中暫時狀態，重跑已消失）。
- `node scripts/check-process-leak.mjs` 中英兩檔：exit 0，無規劃用語或歸因標籤堆疊。
- `register-scan.sh`：長句 2/37（約 5%，<10% 綠）、但書 13%（<20% 綠）、引述區塊 3（≤3 綠）、數字密度無單段超標、模板化轉折 0、一般英文術語 0。
- `scan-ledger.sh`：0 hits。
- 站內連結 5 條（兩種語言各 5）對應檔案皆存在；外部連結全部為已讀來源或研究筆記 ✅ 來源。tags 採既有 `visualization`、`infographic`、`reading-guide`、`book`、`design`、`evaluation`，無新造。

內容審稿：
- 開頭三段內明講未讀全書、列出材料類型與主要名稱、說出讀者讀完能做什麼 ✓。
- 正文順序照 book-guide-contract：1 開頭 → 1a 核心主張 → 2 論點本身（三欄、兩原則、四層）→ 3 作者公開材料對照與版本差異 → 4 後來研究與評論 → 5 今天值不值得讀 → 6 系列問題 → 7 今晚動作 ✓。
- 對象覆蓋（6.5）：書的出版資訊、主張、框架、例子、爭議、用途都有，未只停在評論。
- 文體一致性（6.55）：標題承諾導讀與檢查步驟，正文大部分篇幅在講三題、兩原則、四層與修正，符合 deep-dive。
- 台灣讀者位置（6.65）：值不值得讀一段写明無繁中譯本與台灣讀者可用的公開入口；三欄表與四層檢查是直接可操作的本地適用動作。
- 標題與 tldr：無自指、否定式對比、意義抬高；tldr 是資訊型（寫出結論）；title／description／tldr 與正文一致。
- 圖表（9.3）：三欄設計理由與四層模型用表格呈現，屬於欄位對照與清單；未新增無來源的流程圖。沒有 diagram／flow-diagram／mermaid 區塊，無 preview 需跑。
- 引用規則：出版社書介與投影片原句有 blockquote；其餘轉述；二手詞彙歸因 Gleicher。

發現與修正（審稿中直接改稿）：
1. 初稿混入簡體字「还」一處 → 改「還」。
2. 一篇長句比例偏高，逐句拆短；但書與引述區塊未增加。
3. 數字密集段落（出版現況、值不值得讀）各砍到 1 個必要數字並移到不同句。
4. 「鳥籠式嵌套」不自然 → 改「像俄羅斯娃娃一層包一層」。
5. 中文版出版社引句原本放整句英文，使長句超標且英文術語偏多 → 中文版改中譯引句，英文原句留在英文版與 evidence。

## post-polish

- 重跑 `register-scan.sh`：長句 2/37（5%）、但書 5/37（13%）、引述 3、數字密度 0、模板化轉折 0、一般英文術語 0；`scan-ledger.sh` 無命中。
- 保護片段核對：所有數字（2014、2009、2025、113、22、CC BY 4.0）、英文引句（`an upstream error...`、effectiveness／expressiveness 兩句、作者限制引句、credit string）、URL、人名、書名、標題均未改動；修改只限斷句、語序、銜接與中文引句翻譯。
- 人工回讀：開頭至動作段沒有研究 memo 式「本文依據」；中文建議段（今晚動作）以直接動作句書寫；章節標題單獨讀像內容標題；英文版檢查了句長與銜接，與中文版內容同步。

## 冷讀

獨立冷讀由主 session 另以 Codex 補做。

自做冷讀（只看中英正文，先遮住研究筆記與範圍卡）結果：
1. 這篇講什麼：Munzner 2014 年的教科書如何用 what、why、how 三題拆解視覺化設計，提出表達力／有效性兩條編碼原則與四層 nested model；後續實驗把通道排名縮回讀精確值的任務，課程使用者提醒它是研究導向教科書、不是實務手冊。
2. 作者怎麼說、後來差在哪：作者說排名建在 Cleveland & McGill 與 Heer & Bostock 的知覺實驗上、nested model 讓外層錯誤往內傳且外層需下游驗證；後來的 Lee 等與 Franconeri 等顯示任務換了排名就跟著變，Gleicher 與作者本人都指出 nested model 簡化、且書章沒保留限制自述。
3. 讀完能做什麼：替自己的圖填 what／why／how 三欄與四層（問題、抽象、idiom、實作）各一行證據，能說出系列多了「驗證要對得上宣稱層級」與規則分層的想法。
4. 看不懂的詞／用語檢查：初版「鳥籠式嵌套」已改俄羅斯娃娃；「標記、通道、表達力、有效性、立即／下游驗證」都有白話說明與例子；沒有規劃用語（order、範圍卡、弧線）或中國用語；tldr 與三段開頭一致。

### Codex 獨立冷讀（主 session 另做，2026-12-19）

冷讀全文：`.work/research/infographic-design/codex-cold/ans/munzner-visualization-analysis-design.md`。第 1–3 題檢查主張、作者與後續研究差異、讀者動作；第 4 題逐條看用語。把結尾檢查題從「排名前面的通道」改成「適合這個任務的通道」，避免與前文通道排名依任務而變衝突。中英同步修改後已重跑本篇檢查。

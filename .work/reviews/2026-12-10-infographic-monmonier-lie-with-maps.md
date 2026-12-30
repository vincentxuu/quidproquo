# 審稿紀錄：Monmonier《How to Lie with Maps》（order 43）

檔案：`src/content/posts/design/2026-12-10-infographic-monmonier-lie-with-maps.md`（＋ `-en.md`）。
查證紀錄：`.work/infographic-monmonier-lie-with-maps/evidence.md`。三關問題已直接改進中英兩檔。

## post-verify

二手材料導讀規格：未讀全書；開頭第三段明列材料（出版社公開第 3 版導論全文、Monmonier 2005 回顧文章〈Lying with Maps〉、出版社書介、Levine 2018 書評）。書的主張均有兩份以上獨立來源對上（導論＋2005 作者文章＋Levine 書評／出版社書介）；正文沒有自造「書中第 N 章說」或未經公開來源的原句。

🔴 已修
1. 初稿稱 2005 文章是「為這本書寫的回顧文章」：原文是作者在 *Statistical Science* 自述 *How to Lie with Maps* 的寫作與核心論點（"His insightful little book ... was the inspiration"），不是書評；改寫為「Monmonier 2005 年的回顧文章」並保留作者身分；英文 "review essay by Monmonier" 一致。
2. 初稿稱 2005 文章說「第 2 版才由出版社要求」：原文是 "the University of Chicago Press commissioned an expanded edition"，保留「出版社委託」非「要求」；中英改為「由出版社委託增訂」。
3. 初稿寫「加爾－彼得斯投影在政治上的用途」與「書評轉述」混在一起：Levine 原文說第 8 章談 Gall-Peters（110–112）但沒詳細說用途，只說未提到 2017 波士頓公立學校採用；改成「書評也提到」不擴張用途。
4. 初稿寫「麥卡托投影讓蘇聯和中國顯得巨大（書評轉述）」在表格：Levine 原文是 "oversized, threatening Soviet Union and Communist China"（108–9）；保留合理轉述「書評轉述」；正文改寫為「把蘇聯和中國畫成一個過大的威脅」。
5. 初稿寫「疼痛的地方」為錯字、多處簡體字（看起来、承认、几乎、他说、无期多張）：全改繁體與台灣用語；英文同步改 review essay、commissioned。
6. 初稿稱「他把麥卡托投影當政治宣傳工具」：區分作者（2005 文章談比例尺與世界地圖誤導）與書評轉述（Levine 說第 3 版第 8 章談麥卡托宣傳）；正文已分開歸屬。
7. 初稿「Brewer 與 Pickle 實驗答對率從四成多升到七成左右」：依先前研究紀錄原文 43.3% → 71.7%，改為近似值避免正文數字密度，並保留「比較題」限定。

🟢 Confirmed（細節見 evidence.md）
- 1991 初版、1996 二版、2018 三版，芝加哥大學出版社；作者為雪城大學 Maxwell 學院地理學教授。
- 導論核心引句 "Not only is it easy to lie with maps, it's essential"、"an accurate map must tell white lies"、"a single map is but one of an indefinitely large number of maps"、"healthy skepticism"。
- 2005 文章：Huff 1954 書名來源；白色謊言引句；"prevaricating mapmakers often lie more to themselves than to an audience"；第 1 版沒理學術文獻、第 2 版補 72 筆參考文獻；比例尺與世界地圖不放比例尺；人數 vs 比率、點陣圖一點一萬人、Huff 鋼鐵圖；五級預設、猶他 21.9、德州 17.8、亞利桑那 17.5、平均與零斷點、四分之三州最低級、大半塗黑、數線、超大分級警告、兩圖視覺相似度最佳化。
- Levine 2018：第 3 版新增影像地圖、禁止性地圖、快速地圖三章；舊章更新不平均；政治宣傳停在冷戰與納粹、未接 2014 克里米亞後俄羅斯威脅地圖；1854 霍亂未連近年 Flint 等水污染事件；仍值得讀。
- Schiewe 2019：260 人、dpa／Spiegel Online、3.8%／93.1%、小區漏看約 30–40%（研究筆記 M-4 全文）。
- Brewer & Pickle 2002：56 人、九組死亡率地圖、分位數最佳、共用圖例改善比較（M-3 全文）。
- Słomska-Przech & Gołębiowska 2021：366 人、面量圖表現最好（M-21 全文）。
- Battersby & Montello 2009、Lapon et al. 2020：97,082 人、投影對面積估計有差但不足以說腦中地圖反映特定投影（M-15、M-17 全文）。
- MyGoPen 2025、銳傳媒 2014：台灣空污紅紫／黃普通與人口地圖比例（M-27、M-33 全文）。
- `pnpm check:references`：本篇兩檔 0 error；全站其餘警告屬既有文章。

範圍聲明：本次只檢查正文中已提出的宣告，未評估文章對主題的覆蓋是否完整（覆蓋交 post-review）。

下一步（未完成前不能 commit）：post-review、post-polish。

## post-review

機械檢查：`pnpm check:references` 0 error、`pnpm check:tw` 0 blocking、`pnpm check:no-emoji` 通過、`check-process-leak` 兩檔 0、`check:series-plan` 本篇無錯（全站失敗列是同批其他尚未完成的篇目）；`pnpm check:post-quality` 只有 tag 對應詞警告（visualization、misinformation 為系列既有 tag 用法，與同系列其他篇一致）。

frontmatter：category design、type guide、series name「資訊圖表設計」/「Infographic Design」order 43、lang zh-TW / en、中英互連無 `/en/` 前綴、tags 全部沿用既有 tag（新增 reading-guide 依本批規定）。tldr 第一句即結論、無自指、無規劃用語。

範圍卡逐項：聚焦問題「哪些簡化是必要的、哪些是操弄？」✓（核心主張＋表格＋三種操弄）；講白色謊言必要性 ✓（比例尺、村莊符號、世界地圖比例尺）；常見操弄 ✓（人數面量圖、分級、投影）；反證：麥卡托效應研究 ✓、面量圖表現 ✓、分級實驗衝突 ✓；讀完能做：分辨必要簡化與操弄 ✓、認出 count 畫成面量圖 ✓、預設五級分級 ✓。範圍卡在二手材料限制下未縮題，只把「書本體」改為公開導論＋作者文章＋書評，並在開頭明說。

正文先後（book-guide-contract）：1 開頭三段（台灣案例、書與作者、材料揭露與讀者收穫）→ 1a 核心主張（導論引句＋2005 引言）→ 2 論點與例子（白色謊言 vs 操弄表＋例子）→ 3 書的證據類型（作者自承第 1 版、Levine 改版批評）→ 4 後續研究修正（分級／讀者、面量圖、麥卡托）→ 5 今天值不值得讀 ✓ → 6 回答系列問題 ✓ → 7 三個判斷問題＋今晚動作＋自我檢查 ✓。

🔴 已修
1. 英文版初稿與中文版「2005 年回顧文章」措辭不一致：改為 author's own 2005 review essay，與中文一致。
2. 英文版 "It uses demonstrations..." 處與中文「第 1 版刻意設計大量例子」對應，已對齊。
3. 中文初稿多處簡體字與錯字（见 evidence post-verify 5）：已全改並重跑 check:tw，0 blocking。
4. 中文初稿長句 8 句（40% 段落 > 門檻）：逐句拆成 2 句；英文同步斷句。

🟡 已修
5. inline 來源：所有外部事實第一次出現都有連結；Monmonier 名稱第一次出現連出版社書頁、導論連 PDF、2005 文章、Levine 書評、四篇研究、兩篇台灣來源都在正文與參考資料列出。
6. 規劃用語與固定標籤：無（order、範圍卡、弧線、回扣、限制、台灣回扣等均未出現）；H2 用內容標題。
7. 系列連結：同批 33 Huff 只寫書名未放連結；已寫完的 41、42、15 與總覽依 written-posts.txt 連結，英文用 `-en` 與英文 title 對照。
8. 主題歸屬：空污分級與選舉地圖只連回 41、42，不重講細節；Huff 只在書名來源提一句，不越界寫 Huff 篇內容。

🟢 通過
- 沒有圖：本文是書籍論點導讀，比較表＋三個判斷問題足以承載，無流程圖必要。
- 參考資料覆蓋：11 條全部讀過或先前研究筆記已標 ✅ 全文；無 🟡 當主來源。

## post-polish

register-scan（zh）：初稿長句 8 句、0 模板化、0 英文術語、但書 13%、數字 4 段 4 個以上；改後長句 2 句（61、66 字，保留為問題句）、但書 10%、引述區塊 1、姓名主詞 0、模板化 0、phrase ledger 0。

已修
1. 開頭、材料段、2005 引言段、白色謊言段、人數面量圖段、分級段、書評批評段、Schiewe 段逐一斷句，拆成讀者氣口 15–20 字短句。
2. 台灣讀者位置：開頭第一段直接從 2025 台灣空污圖與 2014 選舉人口圖進場；第五節再回扣兩篇已寫完的台灣／系列文章。
3. 表格中的操弄例子壓縮成短語；「書中例子」只放可被公開來源支持的內容，註明書評轉述者。
4. 「疼痛的地方」「執照非常寬」「玩了很多故意設計的例子」等直譯改自然台灣中文；「閱讀」→「讀懂」、 「承認」等簡體字修正。
5. 數字密度：保留決定性數字（3.8%／93.1%、56 人、366 人、97,082 人、72 筆文獻），其餘（43.3/71.7）改「四成多／七成左右」；年份造成的 4 數字段落可接受。
6. 英文版同步所有意思與句子斷法；英文 tldr 依結論先行重寫。

保真回讀：兩段引述（導論 1 段 blockquote、2005 引句改成行內短引）保留原文；作者立場「healthy skepticism 非犬儒」未被潤掉；中文一般英文術語只在必要專名（Monmonier、Levine、Huff、dpa、Gall-Peters、PM2.5、WHO）保留。

## 冷讀

依本批指示不派子 agent；以下為作者自己只看正文的冷讀，獨立冷讀由主 session 另以 Codex 補做。

1. 這篇講的論點是什麼？能答：Monmonier 1991 初版、2018 第 3 版的 *How to Lie with Maps* 主張地圖一定要說白色謊言才能說真話；他區分讓讀者看懂的必要簡化與替作者把話說死的操弄，常見手法有人數畫成面量圖、預設五級分級與斷點操作、投影選擇；後來實驗修正了分級最佳法與麥卡托效應的強度。
2. 這本書的作者怎麼說，和後來的研究差在哪？能答：作者用示範與教學經驗，第 1 版自承沒理學術文獻；Schiewe 2019 支持讀者把深淺當數字、Brewer & Pickle 2002 說分位數在一般讀圖題最好，與作者偏好等距不同；面量圖在 Słomska-Przech 2021 反而表現最好；Battersby & Montello 2009、Lapon 2020 顯示麥卡托對腦中地圖影響弱。
3. 讀完我能做什麼？這篇對系列的問題多說了什麼？能答：拿到地圖問三題（簡化幫誰、同一資料還能畫哪張、預設是誰選），今晚可把縣市數字排數線並畫等距／分位數兩版；系列層面是回答「規則是有實驗、共識還是作者主張」與「讀者要做什麼判斷」。
4. 哪些詞或句子看不懂？初讀時「面量圖」「白色謊言」「等距／分位數」第一次出現都有定義或上下文；「dpa」在正文有「德國 dpa」可猜是通訊社但未明寫「通訊社」，已改為「德國 dpa 通訊社」；「無限期多張」已改「無限多張」；「疼痛的地方」已改「不足的地方」。未見規劃用語或中國用語。

### 獨立冷讀

獨立冷讀由主 session 另以 Codex 補做；本檔待主 session 回填結果後再依其意見修稿。

### Codex 獨立冷讀（主 session 另做，2026-12-19）

冷讀全文：`.work/research/infographic-design/codex-cold/ans/monmonier-lie-with-maps.md`。第 1–3 題檢查主張、作者與後續研究差異、讀者動作；第 4 題逐條看用語。第一次出現白色謊言時補白話（必要失真），把人數面量圖與顏色深淺混用的說明改成「把人數資料塗成面量圖」，改寫規劃式標題與「兩邊才接得起來」，並把「可以安心用」改成有條件的說法。中英同步修改後已重跑本篇檢查。

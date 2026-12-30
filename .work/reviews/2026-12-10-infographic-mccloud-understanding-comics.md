# 審稿紀錄：2026-12-10-infographic-mccloud-understanding-comics（order 76，二手材料導讀）

審稿日期：2026-12-19
文章：`src/content/posts/design/2026-12-10-infographic-mccloud-understanding-comics.md`（zh-TW）與 `-en.md`
查證紀錄：`.work/infographic-mccloud-understanding-comics/evidence.md`

## post-verify

結論：正文主要宣告都有兩份以上來源對得上；沒有把二手材料寫成全書章節導讀。

- 🟢 Confirmed（書本身與出版資訊）1993 年出版、215 頁漫畫、16 種語言、Publishers Weekly 與洛杉磯時報書評引句：官網書介＋PW 1993＋LA Times 1994。繁中版《漫畫原來要這樣看》愛米粒 2017、朱浩一譯：三民書目頁與文化部兒童文化館搜尋摘要；只寫出版年與書名，未寫章節細節。
- 🟢 Confirmed（核心主張）漫畫定義「刻意排列的並置圖像」與「空間換時間」：99% Invisible 作者訪談原句＋TED 2005 逐字稿＋Cohn 2010 引用 temporal mapping。
- 🟢 Confirmed（closure 引句）撰文引用 Cohn 2010 轉引書中第 67 頁 closure 說法，已在正文寫明「Cohn 2010 轉引」，未假裝讀原書。
- 🟢 Confirmed（六種格間轉換名稱與定義）Cohn 2010 與 Bach 等 2018 兩份獨立來源對上。正文的資訊圖例子已標明「我自己的套法」，不是書中例子。
- 🟢 Confirmed（作者自評）Big Triangle 原話在官網 12.html；學院批評與符號學回應、前三個部分自評在 Swanson 2004 訪談原文；無限畫布自評在 2009 年 canvas、Webcomics、Inventions 頁原文。
- 🟢 Confirmed（批評）Horrocks 2001 原文與 Harvey 訪談補條件；Cohn 2010 原文對線性轉換、虛構時間和閱讀時間的批評。
- 🟢 Confirmed（2024 實驗）Brich 等 2024 論文摘要、受試者 N=80、操作定義（事件切換 vs 同事件抽掉一格）、三項量測與結果、作者對極端材料的提醒，都回 Springer 全文核對；PubMed 核對卷期頁碼 31:2092–2101。
- 🟢 Confirmed（資料漫畫）Bach 等 2018 原文明確引用 McCloud 六種轉換；Wang 等 2019 的結果與格間重複抱怨見原文，文中只留一句結論與站內連結；Fogwill & Manataki 2024 只依摘要寫，文中已標對照組是文字。
- 🟡 注意（已處理）初稿把「McCloud 承認定義是為了說服人」跟 Horrocks 的批評混在一起，但訪談沒有這句原意；已改成 Horrocks 論點與 Harvey 訪談補條件，不替 McCloud 安上沒說過的話。
- 🟡 注意（已處理）初稿有「这只是」簡體字與「ㄧ套」注音一字誤植，已修。英文版的 workshop 人數與 98 人細節已同步刪除，減少單段數字密度。

範圍聲明：本次檢查的是文中已提出的核心宣告，未逐一驗證全書內容（本批依規定不讀全書）；未評估覆蓋與可讀性。

## post-review

結論：書籍導讀契約步驟 1–7 的正文順序齊備；機械檢查無重大問題。

- 開頭三段內已明講「這篇沒有讀整本書」並列出使用材料類型與主要來源；先講書與作者，再講本文範圍，最後講讀者讀完能做的檢查。符合 BRIEF-batch 二手材料導讀規則。
- 正文順序：書的核心主張（定義、空間＝時間、closure）→ 論點本身（六種格間轉換表與說明）→ 書怎麼說與作者自評（漫畫形式、學院批評、Big Triangle）→ 無限畫布失敗史 → 後來的研究與批評（Horrocks、Cohn、Brich 2024、Bach、Wang、Fogwill）→ 今天還值不值得讀與系列問題（作者主張／實驗／共識）→ 今晚能做的動作。
- 六種轉換用表格呈現，沒有硬塞 diagram；其餘段落以文字與清單為主，例子具體。
- tags：`visualization, infographic, reading-guide, book, cognition`；均有既有 tag 來源，導讀加 `reading-guide`。`check:post-quality` 只對 `cognition`／`visualization` 詞面提示，無錯誤。
- 站內連結只用已寫完的 0、1、73、75 篇（zh 連 `/posts/design/<slug>`、en 連 `<slug>-en`）；同批其他篇未放連結。
- 參考資料 zh／en 都有、數目與描述同步；英文版透明對應中文版，繁中來源加 `(in Chinese)`。
- 機械檢查：`pnpm check:references` 0 error（全站 warning 與本篇無關）；`pnpm check:tw` 0 blocking / 0 to review；`pnpm check:no-emoji` 無 emoji；`check-process-leak` 兩檔皆通過；`check:lang-parity` 與 `check:series-order` 無本篇錯誤。
- 結構檢查發現：英文初稿資料漫畫段的數字比 zh 多（23 人、98 人），已同步移除；zh 長句多半已切短以符合氣口。

## post-polish

結論：語域檢查已過，無模板化轉折與英文術語堆積。

- 初次 register-scan：長句 8 條（約 29%）、但書密度 29%、模板化句型 1 處（「不是…而是…」）、數字密度 2 段超量。逐句拆長句（含把作者長英文引句改成短引句＋中文轉述、拆開 Horrocks／Cohn／Brich／Bach 各段長句），並刪首段與資料漫畫段多餘年份與人數。
- 模板化句型改寫：刪「所以格間轉換不是把兩張圖硬黏在一起，而是設計…」的「不是…而是…」骨架，改「所以格間轉換其實是設計一個讀者接得上的缺口」。英文同步改寫。
- 最終 register-scan：長句 0 句；但書密度 7/27 段（25%，未達 >30% 該處理線）；引述區塊 2；數字密度無超量；姓名主詞 0；模板化句型 0；英文術語密度 0。
- `scan-ledger.sh` 無高風險台灣中文用詞與模板化句型；`check:tw` 0/0。人工重讀 zh 全文：開頭、建議、結論沒有英文文件摘要腔，保留的英文是引文、書名、專名與原始術語。
- 保護片段檢查：引用原話（99% Invisible 定義與 elements 句、Cohn 轉引 closure 句、Big Triangle 自評句、TED「space equals time」）、連結 URL、日期與數字在修改中未變動。

## 冷讀

本輪無子代理，先由作者自己只讀渲染後正文做冷讀；**獨立冷讀由主 session 另以 Codex 補做**。自讀結果：

1. 這篇講的論點是什麼？——1993 年 McCloud 用漫畫寫《Understanding Comics》，主張漫畫是把圖像刻意並排、用空間換時間的藝術，讀者透過 closure 自己補格間空隙；他把相鄰兩格分成六種格間轉換（時刻到時刻、動作到動作、主體到主體、場景到場景、面向到面向、無關），並用 Big Triangle 談寫實、卡通與抽象。後來他自己承認 Big Triangle 不科學、無限畫布多數人已離開；Horrocks 批評定義有立場，Cohn 批評線性轉換不足以解釋理解，2024 年實驗顯示換事件的成本比同一事件裡補小缺口高；資料漫畫把六種轉換借去用，實驗顯示分格有幫助但重複太多會讓讀者看不出變化。
2. 作者怎麼說，後來差在哪？——作者說這是直接觀察來的分類，不是實驗也不是教條，學院批評他忽略符號學「they're right」；後來研究把「空間＝時間」修正為事件模型建構與更新，證明的是缺口大小與事件邊界的成本不同，沒有逐項證明六種轉換；資料漫畫實驗支持的是格式效果。
3. 讀完我能做什麼？——拿六種轉換逐格標出我的多格資訊圖跳了什麼；同一事件小缺口檢查共同線索，換場景加標題／箭頭／總覽，兩格太像就標出變化；找一個人從第二格問「跟上一格差在哪」再修。對系列問題的回答是：六種轉換屬作者主張，事件模型與資料漫畫實驗只支持部分較大區分。
4. 哪些詞句看不懂、像中國用語或翻譯腔？——初讀時「Horrocks 在同一篇批評的訪談承認定義是為了說服人」會讓人誤會是 McCloud 說的，已改寫為 Horrocks 論點＋Harvey 訪談補條件；「这只是」簡體字與「ㄧ套」已修；「Big Triangle 不是科學測量工具」改成先引原話再白話。其餘名詞（closure、sequential art 原文、資料漫畫、事件模型）都有在前後文解釋。自讀後再跑 check:tw 未見問題。

### Codex 獨立冷讀（主 session 另做，2026-12-19）

冷讀全文：`.work/research/infographic-design/codex-cold/ans/mccloud-understanding-comics.md`。第 1–3 題檢查主張、作者與後續研究差異、讀者動作；第 4 題逐條看用語。把「寫不出來的，就是讀者也會卡住的地方」改成「可能正是」以免過度斷定，與文中六種轉換尚無逐項實驗的立場一致。中英同步修改後已重跑本篇檢查。

# 審稿紀錄：裝飾圖表比較好記嗎（Bateman 2010〈Useful Junk?〉論文導讀）

檔案：`src/content/posts/design/2026-12-10-infographic-bateman-useful-junk.md`（＋ `-en.md`）
日期：2026-12-12。三關依序跑完，問題直接改進中英兩檔。全文紀錄與原文句在 `.work/infographic-bateman-useful-junk/evidence.md`。

## post-verify

來源取得：Bateman 2010、Few 2011 PDF 用 curl 重新下載（md5 與 2026-12-09 seg-B 快照相同），pdftotext 全文讀；Groundlane `document_parse` 對 MIT PDF 回 INVALID_INPUT（Active PDF content），記為 toolDegradation。Syeda 2023 全文（OSF，seg-B 快照，全文重讀）、Syeda & Raynor 2022 全文（OSF curl 下載，讀完不放正文）。Fung 兩篇：〈More questions than participants〉Groundlane web_fetch 200；〈8 Red Flags〉新址 404，改讀 Wayback 月份彙整（Groundlane web_fetch 逾時 → curl）。Kosara 2010、CHI 2010 議程頁、Tufte 書頁：Groundlane web_fetch 200。Li & Moacdieh 2014：DOI 頁 403 CAPTCHA，摘要經 Groundlane paper_search（OpenAlex）＋ seg-B 快照，卷期頁碼經 Crossref API（58(1), 1516–1520）。`pnpm check:links` 10 條：0 壞，2 條 DOI 403（出版社擋機器人，已用 Crossref／搜尋結果確認存在）。

🔵 Misframed（已修）
1. 初稿「兩派吵了快三十年，一直沒有人拿實驗來比」：Bateman 前人研究段列了 Gillan & Richman、Kelly 1989 等 data-ink 實驗。→ 改「很少有人拿 Holmes 這種插畫圖表做實驗」（原文 "very little work that looks at how chart imagery can affect…"）。
2. 初稿圖中寫「12 到 22 天後回憶」：12–22 天是長期組做偏好問卷的時間，回憶時間原文寫 2–3 週／「longer than 12 days」。→ 圖與說明改「兩三週後」。
3. 初稿 Fung「四題乘上描述、兩種回憶、提示次數，再加十題偏好」：對不上 31 的組成。→ 改為描述與兩種回憶各四題、兩種回憶追問次數各四題、看圖時間、十題偏好（4+8+8+1+10=31，照 Fung 原列表）。
4. 初稿把「單尾檢定」寫成 Fung 批評的一部分：Fung 的公開文章沒提單尾。→ 改成「作者在方法段寫明」。
5. 初稿「表單版雖然不顯著，平均也偏向插畫版」：研究 3 只有主題題顯著、其餘方向未報。→ 改成只講研究 1。
6. 初稿「看得懂數值從來沒有變好過」：長期回憶的類別題原研究是顯著的。→ 限定為「當下讀出類別和數值」。
7. 初稿「研究所的視覺化課」：課上 6 研究生 1 大學生。→ 改「進階視覺化課」。

🟢 Confirmed（全文核對，原文句見 evidence.md）
- Bateman 2010：薩斯克其萬大學六位作者；CHI 2010 最佳論文（議程頁 best 標記＋Kosara、Fung 轉述 Nick Cox）；Holmes 1984 書 14 張、前 2 張練習；素圖去軸線、加黑框、灰階；20 人；不告知回憶；四題；三層追問；0–3 分、單一計分者；5 分鐘遊戲／2–3 週各 10 人；描述只有價值訊息顯著；看圖時間 2.60 vs 2.43 分鐘不顯著；立即回憶只價值訊息；長期四題顯著、素圖需較多追問；注視 40% 在裝飾區（27% 雙重、13% 純裝飾）；偏好；四個解釋；不限時、高階任務、飛航管制、需要設計師、極端插畫；素圖也有立場、兩版都用 monstrous；摘要與引言的保留句；Holmes TIME 引文；Monstrous Costs 1972–1982 眾議院競選支出。
- Few 2011：重述條件句、"do in fact support the message"、"plain ugly"（只有外框＋邊框）、OPEC 無零線、鋼鐵工人例、20 人樣本、Bateman 提供資料。
- Fung 2010：31 題 vs 20 人、約 50% 至少一個假陽性；單一實驗者、追問（8 Red Flags）。
- Kosara 2010："not about reading and remembering exact numbers"、"Certainly not for analysis tasks"、"deserves the Best Paper Award"。
- Li & Moacdieh 2014（摘要）：Holmes vs 灰階、10+ 資料點、時間限制影響理解與短期回憶、圖型影響短期回憶、Holmes 較吸引人；Syeda 轉述理解無差。正文標明只讀到摘要。
- Syeda 2023：OSF preprint；起於進階視覺化課；四研究各 20 人（研究 1 剔 1 人）；只公開 5／14 張、聯絡不到原作者；疫情線上、無眼動；四研究做法與結果（含研究 3 主題較差、研究 4 Q2 p=.007 未過 .006）；作者偏正面解讀與五研究平均結論；研究 2 追問可能帶確認偏誤；素圖極簡、受試者為西方大學生；三次有統計的偏好都偏插畫。

查無矛盾。站內舊文〈「研究顯示」能信幾分〉對 Syeda 的描述（四次重做只部分成立；表單版不顯著）與本篇一致。

## post-review

機械檢查：`pnpm check:references` 本篇無錯（全站另有其他同批篇 en 連結錯，非本篇）；`check:post-quality` 只剩 tag `visualization`、`user-research` 對應詞提示（同系列論文導讀同一組 tags，實驗研究題材，保留）；`check-process-leak` 0；`check:no-emoji` 通過；`check:tw` 0 blocking；`diagram-preview` 中英皆 ✓（英文版初稿兩個標籤超出方框，已縮短後重跑），淺色、深色、手機三張截圖看過。

逐項：
- frontmatter：category design、type deep-dive、series 資訊圖表設計／Infographic Design order 60、tags 含 reading-guide 與 paper-reading；`:globe:` 互連無 /en/ 前綴。
- tldr：第一句給實驗與結論，第二句給重做後剩什麼，第三句給動作；無自指與否定式對比。
- 導讀正文順序（book-guide-contract）：開頭三段交代誰、何時、為何做與讀者收穫 → 論文要證明什麼（引摘要＋作者保留句）→ 兩派論點（Tufte 資料墨水比、Holmes 引文、Monstrous Costs）→ 實驗與結果 → 作者解釋與自承限制 → Kosara、Few、Fung → Li 2014 → Syeda 四次重做 → 為什麼被誤傳、今天還值不值得讀 → 回答系列問題「好看和看懂是同一件事嗎」→ 判斷方法＋今晚三件事。遮掉批評與重做段，讀者仍能說出實驗怎麼做、量到什麼。批評與重做段約佔正文四成，未超過一半。
- 範圍卡核對：原實驗 ✓、Few 的批評 ✓、Syeda 2023 四次重做部分重現 ✓；讀完能「用插畫前先問它服務哪個訊息」✓（判斷方法三題＋今晚三件事）。
- 規劃用語：正文、description、tldr 無 order、範圍卡、主題篇；同批未上線篇（裝飾與象形圖主題篇）沒放連結也沒提已發佈。
- 固定標籤 H2：無；H2 都寫內容。
- 統計詞第一次出現附白話：顯著、多重比較、單尾檢定、效果量、確認偏誤、p 值（附錄）。
- inline link：每篇論文、部落格、站內文章第一次出現都有連結。
- 圖表使用：一張分支流程圖（實驗流程＋各階段結果）、一張四次重做比較表、附錄設定表。
- 主題歸屬：實驗細節放本篇；〈「研究顯示」能信幾分〉只用一句帶過並連回，數字不衝突。
- 台灣讀者位置：初稿前三段沒交代台灣讀者情境。→ 第三段補「做懶人包、社群圖卡或簡報時常被要求加張插圖」，中英同步。
- 旁支：Syeda & Raynor 2022（8 人前導研究、把圖嵌回文章）讀完後決定不放，避免第五個研究需要另外解釋；Skau 2015 也不放（屬裝飾與編碼主題篇範圍）。
- 英文版同步：所有修正中英一起改。

## post-polish

`register-scan.sh`（zh）：
- 長句：初稿 12 句 → 拆句後 2 句（一句含英文論文全名、一句含英文原文引句，保護片段不動）。
- 但書密度 8%（綠）。引述區塊 2（摘要原句、Holmes 原話，均通過「原話比轉述有力」測試）。
- 數字密度：初稿「人」段 4 個數字 → 把年齡、張數移到附錄。剩 1 段 4 個，是「研究 1、2、4」這類研究編號，保留。
- 姓名當主詞 0。模板化轉折：初稿 1 處「不是…而是」→ 改寫成直述。phrase ledger 0 命中。一般英文術語 0。
- 可執行動作：判斷方法三題各附例子；今晚三件事都有具體動作（寫一句話、便利貼蓋插畫、給朋友看 10 秒）。
- 回讀：開頭、建議、結論沒有英文摘要腔；改後未刪內容（數字移附錄）。

## 冷讀

做法：BRIEF 規定不派子 agent，改用 `codex exec --sandbox read-only`（獨立模型）只給正文 body.md（去掉 frontmatter、附錄與參考資料，不給研究筆記、規劃表、審稿紀錄），請它以「會做簡報和社群圖卡、沒有設計或統計背景的台灣讀者」身分回答四題。

1. 實驗是什麼：答對（2010、薩斯克其萬大學六人、CHI、Holmes vs 灰階素圖、20 人不限時、四題、5 分鐘／兩三週回憶、只有立場題當下較好、兩三週後四題較好、偏好插畫）。
2. 作者 vs 後來：答對（作者自承插畫會左右解讀；Few 的素圖缺陷與樣本小、條件句；Fung 31 項比較與單人計分；2014 加限時；2023 最穩的是偏好與立場，長期四題只有一次大致重現）。
3. 能做什麼／系列問題：答出「先寫一句話、插畫要畫出重點、要查數字就做清楚刻度」「給朋友看 10 秒問立場」，並說出被點開、被記住、被看懂要分開看，插畫幫立場、不幫讀值。
4. 看不懂／翻譯腔：
   - 「價值訊息」以為是「有價值的資訊」→ 在四題清單後補一句定義（作者的態度），中英同步。
   - 「高階描述」→ 改「說出大意」。
   - 「差距大到不太像是運氣造成的」讓人以為差距一定很大 → 改「不太像是運氣造成的，但不代表差距很大」，中英同步。
   - 「為記憶加了錨點」「安全關鍵的畫面」像翻譯腔 → 改「讓人更容易想起來」「攸關安全的畫面」。
   - 無中國用語；無規劃用語。它提到 diagram 區塊欄位像原始稿：那是因為只給了 Markdown 原文，網站會渲染成圖，不改。

改完重跑 check:tw、process-leak、check:references、check-series-plan，皆通過。

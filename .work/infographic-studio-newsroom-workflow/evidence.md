# 查證紀錄：infographic-studio-newsroom-workflow（order 98）

查閱日期：2026-12-12。工具：Groundlane web_fetch／web_search 為主；Medium 頁 Groundlane 逾時 300s，改用 Exa web_fetch_exa 讀到全文（toolDegradation：groundlane→exa，僅此一頁）。

| # | 來源 | 讀取範圍 | 用到的事實（正文位置） |
|---|---|---|---|
| E1 | datawrapper.de/blog/zeit-online-julius-troeger（2024-01-29 刊出） | ✅ 全文逐字稿 | 10 人跨領域組；舊圖 no labels / unnecessary interactivity / no focus；Figma 重設計、deleted all unnecessary lines；four-eyes-minimum、Bügeln＝ironing、Slack 24 則；約 a dozen 人做圖、Slack bot；small multiples、scrolly 在 CMS；400 張個人化圖由一張 template chart 經 API；Sankey 與首頁小圖仍用 D3。講者職稱原文未寫，正文不寫「組長」；演講日期原文未寫，只寫逐字稿刊出月份 |
| E2 | hack.nikkei.com/blog/edi-vdata-frontend/（東條晃博，2024，文中提及 2024-01 作品） | ✅ 全文 | 團隊由編集者・記者・デザイナー・エンジニア組成、依內容集結；中身はコンテンツごとに独立、一つずつスクラッチ；共通ヘッダー／フッター；改稿痛點→React 元件＋預渲染 |
| E3 | visual-shift.jp/19105/（2021-02-08；amana.jp/insights/5181 轉載全文已讀） | ✅ 全文 | 板津直快（編集局メディア戦略部部長）：担当外スタッフに見せて感想；記者想塞 vs 設計想刪；鎌田健一郎：企画段階からデザイナー参加、記者と事前リサーチ・ラフ；連載配色與裝置別樣板由設計師先提 |
| E4 | medium.com/cw-graphics（史書華 WiDS Taipei 2022，2022-07-15） | ✅ 全文（Exa） | 共機：國防部 PDF→結構化、航跡圖對齊真實地圖疊合；分析完再採訪專家、專家較願深入；工具 D3.js、Svelte |
| E5 | feja.org.tw/63720（2022-03-02） | ✅ 相關段落（BM25 passages，含編制段全文） | 天下數位敘事團隊四人：主編、專案管理、前端工程師、UI 設計師；主編兼記者 |
| E6 | wowlavie.com/article/ae1801847（2018-09-05） | ✅ 全文 | RE:LAB 不自產內容；先與夥伴談呈現機制，共識後分頭：RE:LAB 繪圖、程式、運算機制、介面、使用者測試；夥伴梳理、分類、改寫；能源議題「花上大量時間理解內容，才能展開設計」 |
| E7 | infoinfo.relab.cc/taiwan-power-bill/（2022-11-04） | ✅ 全文 | 綠色和平電業法遊說；公開徵求曾用電費帳單者；用行為分群「更能突破對溝通對象先入為主的想像」；工作坊重排資訊層級：電費級距、發電配比、用電度數比較；改造帳單「讓許多法案關係人主動來索取」。案例頁無數字核對者 |
| E8 | asahi.com/miraimedia/dj/interview/05/02.html | ✅ 相關段落 | 「見栄えが全体の2割で、考えをまとめることが8割」；先在文字檔分層級排結構；結論ありき會稀釋資料意義；設計師與程式設計師常在流程定好後才加入、處於下位，應對等討論。訪談年份頁面未標（文中提 2012 年作品為「2 年前」，推估約 2014），正文不寫年份 |
| E9 | hanmoto.com/bd/isbn/9784802512497 | ✅ 書目＋目錄（未讀正文） | 2024-03-21 發售；PART2 STEP1 企画→STEP7 検証，每步有「成果物」小節；STEP7 有チェックリスト。正文寫「從目錄看」 |
| E10 | off-menu.com/thinking/the-proof-is-in-the-pudding/（2024-06-12） | ✅ 相關段落 | every project starts from scratch；no traditional editor vetting quality；each person their own editor；contributor projects are edited（trust） |
| E12 | hack.nikkei.com/jobs/visual_journalism/（徵才頁） | ✅ 全文 | 2015-05 起在電子版公開、600 件以上；專案 2〜3 ヶ月或 1 週間後リリース → 表格「一週到兩三個月」 |
| E11 | 同系列已上線文章（RE:LAB、NYT、SCMP、Pudding、報導者、Datawrapper/Flourish、消失的團隊） | 站內，各自已有 evidence | SCMP 五步、研究有時一半、草圖給記者、發布前測試、basic templates；NYT 審查名單、ai2html、影片兩天到一週；報導者四角色、中期資料最久、資料記者後加入、2020 元件、2024 元件庫；Pudding 每篇幾個月；RE:LAB 懶人包六步第五步 |

## 讀了但沒用進正文

- telummedia（2022-07-06，史書華）：scrum、每天中午約 10 分鐘 stand-up；太魯閣專題開場 3D 避開事發當下、用色偏中性。篇幅考量未用。
- sigma-awards 2025-f-0004（天下小組「四年前」成立）：未用。
- Wantedly 2020（日經：數小時到數個月）：只讀搜尋摘要，不當依據。
- coliss.com 書評、BNN note 試讀：確認 2024 書的流程從企劃、情報收集開始，與目錄一致。

## 修正紀錄

- 初稿 ZEIT「2024 年在年會上說」「組長」→ 改為逐字稿刊出月份、不寫職稱（E1 無此資訊）。
- 初稿 Pudding「照一份共同標準自己判斷」→ 依 E10 改「每個人自己當品質的編輯；外稿才由團隊編輯」，表格補「每件從零做」。
- 初稿 NYT「依案子從兩天到一週以上」→ 依 E11 改「圖表影片約兩天到一週」。
- 初稿 RE:LAB 案例「比用年齡或身分分群更準」→ 原文沒有比較年齡，改回原意。
- 初稿「草圖是讀者自己畫的」→ 原文是讀者在工作坊重排資訊層級，改寫。
- 天下四人編制加上「2022 年」時間點。
- 初稿日經時程「數小時到數個月」只有 Wantedly 摘要支撐 → 改用 E12 徵才頁「一週到兩三個月」，參考資料補回徵才頁。

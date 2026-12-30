# infographic-twreporter 查證紀錄（2026-12-11）

工具：Groundlane web_search/web_fetch（部分成功；medium 兩次 300s 逾時）→ curl（medium 回 Cloudflare 封鎖頁）→ Exa web_fetch_exa / web_search_exa（成功）。SOPA PDF 用 curl + pdftotext。

| # | 來源 | 讀取 | 關鍵原文 |
|---|---|---|---|
| E1 | Mimi Chen〈【數位專題製作手記】滑動式動態資訊圖表的製作流程…〉2016-12-20 https://medium.com/twreporter/...-5f666e14e0fc | ✅ 全文（Groundlane） | 「草圖前後大概改了三四次」「只有一個明確的目標「要告訴讀者台灣的遠洋漁業有多強大」」「大概耗時一個多月，分為三個階段」前期／中期／後期內容；「專題團隊主要有四個人－專題記者、資料分析記者、設計師、工程師」「花最多時間應該是在中期尋找資料、轉換資料的過程」；FAO 魚種 vs 對外漁協 漁法；「16萬公噸的鮪魚撈補量，與400萬隻鮪魚」「8億個鮪魚罐頭，與可以繞地球一圈半的鮪魚罐頭」；專家建議平均體重；資料記者「專題記者採訪了一段時間後，我才進入」「用google spreadsheet整理資料真的很重要阿！不要用word阿！」；專家同事「直接用噸數就好了」「轉化有極限」「不要為了花俏而花俏，會把工程師惹怒！」；設計師「連貫性」「三種裝置（手機、平板、桌機）」「opening…area-1、area-2」「每一個動畫配件都要畫出來給工程師」「設計的樣式要大於資訊本身…凸顯資訊本身才是這個專題最重要的事情。插畫包裝是解決完資訊呈現，後面才做的」；工程師「設計要把影格給我」 |
| E2 | 作品頁 https://www.twreporter.org/i/infographic-far-sea-fishing | ✅ | 「只佔全球人口0.36%」「日本…每10盤就有5盤從台灣來」「每年製造8億個鮪魚罐頭」資料來源：豐群水產；換算註：大目鮪取 60 公斤…「此表未包含正鰹」；三段標題「台灣，生猛的捕撈大國／全球最大遠洋船隊／被世界盯上的台灣」 |
| E3 | SOPA 2017 Awards Winners List PDF https://2017.sopawards.com/wp-content/uploads/2017/06/SOPA-2017-Awards-Winner-List-v1.pdf | ✅ pdftotext | Excellence in Information Graphics, Group C, Award for Excellence: The Reporter〈Taiwan's offshore fisheries 台灣遠洋漁業的大「鮪」鱸鰻〉文：鄭涵文、陳貞樺；設計：黃禹禛；工程：李法賢；Judge: "Neat and effective info graphic design. Good usage of animated graphic and numeric data display." 同年 Investigative Reporting Group C Award for Excellence：〈造假．剝削．血淚漁場〉 |
| E4 | SOPA 2019 rules PDF https://2019.sopawards.com/wp-content/uploads/2018/12/SOPA-Awards-Rules-2019-English-Dec-10-2018.pdf | 🟡 Exa 摘錄（規則段落） | "C. Chinese-language publications… should enter in Group C." 用來說明 Group C＝中文組（2017 規則未另查；2017 名單 Group C 皆中文媒體，一致） |
| E5 | Taylor Fang〈不重新發明輪子！一個「通用型新聞敘事元件庫」的實踐之路〉2020-06-01 https://medium.com/twreporter/orangutan-npm-packages-e48ec08df1a2 | ✅ 全文（Exa） | 動腦會議→從零規劃配件；「頭已經洗下去」；痛點三條（難以重複利用、缺乏友善的編輯界面、針對讀者回饋的改進有限）；「工程部門2020年度目標從「量身訂做、單一開發」的專題網頁轉向「可重複使用、不斷改良」的網頁元件」 |
| E6 | 曾偉婷〈捲動式影片2.0〉2024-09-12 https://medium.com/twreporter/...-10aeac90cd4c | ✅ 全文（Exa） | 2020 五款元件名；「記者們使用率最高的當屬「捲動式影片」和「左右互搏」」；解放軍島鏈 2024 Sigma Top 10；舊版用 Google Sheets 共享機器人帳號；尺寸 5 個→2 個；「從許願到完成上線，歷時6個月」「2024 年 3月在內部正式上線啟用後，3 個月內已經用於 3 篇報導」 |
| E7 | 曾偉婷〈報導者數位敘事元件庫：一站完成元件的編輯與產出〉2024-09-16 https://medium.com/twreporter/...-d1931cde3133 | ✅ 全文（Groundlane） | nDX／Google 台灣新聞數位共榮基金；「收攏了曾經推出的 4 個敘事元件和2024年新打造的3個敘事元件」「經過 9 個月的使用…在成立9週年推出免費公開、任何人都能使用」公測需填表單申請 |
| E8 | 元件庫首頁 https://lab-storytelling.twreporter.org/landing | ✅ | 最新消息 2024/10/25 開放上傳；2025/3/6 橫著滾吧照片 2.0 |
| E9 | 〈【開箱報導者／活動紀錄】AI時代下，《報導者》的新聞實踐與反思〉2024-09-18 https://medium.com/twreporter/活動紀錄-ai時代下-...-a90569a5e62b | ✅（Exa 長摘錄，涵蓋三位講者各段） | 「專題報導在開始製作前，會由編輯部召開跨部門會議，邀請記者、攝影記者、設計師與編輯討論題目的呈現方式」；黃禹禛＝設計部副主任；「設計師並不會直接使用AI生成圖像作為文章最終呈現的圖片，所有AI生成圖像都會經過後製處理」；「2024年7月2日，《報導者》正式推出了AI使用守則」；「無論AI生成圖像在《報導者》作品中的占比有多小，都必須加以標註」；黃世澤「即便我們在圖片上標明這是AI生成的，讀者仍可能會不自覺地將其視為真實的受害者形象」 |
| E10 | 黃靖緯〈〈全台圓環體檢〉數據幕後〉2026-02-24 https://medium.com/twreporter/全台圓環體檢-...-ff6d726e1843 | ✅（Exa 長摘錄，全文主體） | 全台 119 個圓環；219 萬筆；DBSCAN；欄位篩選只涵蓋實際一半；鳳梨酥示意圖由 Google Nano Banana Pro 生成並標註；25 種圖例→讀者可篩選四種事故型態；「近3個月的製作期」；分工：實習記者、記者雨佑、攝影佩穎、設計師 Ethan、社群編輯 |
| E11 | 〈全台圓環大體檢（上）〉2025-12-23 https://www.twreporter.org/a/taiwan-roundabouts-reckoning-1 | ✅（Exa 摘錄，方法論段） | 文末公開方法論、統計限制；2,190,621 筆；公開事故型態對照表 |
| E12 | 關於我們 https://www.twreporter.org/about-us | ✅ | 「台灣第一個由公益基金會成立的網路媒體」「童子賢先生個人捐助 500 萬元成立，創辦人何榮幸擔任執行長」 |

成立時間：E7「在成立9週年推出」（2024-09）→ 2015 年 9 月；正文只寫 2015 年。
讀者效果研究：facet-taiwan / facet-classics 研究筆記已搜「報導者 資訊圖表 讀者 理解」等，沒有讀者理解或記憶研究；學界只有新聞室實務研究（羊敏丹 2021 等，筆記 P11）。正文寫「沒有讀者效果研究」，來源為研究筆記搜尋結果。

# evidence：誰在管誤導圖表（order 32）

查核日 2026-12-10。工具鏈：Groundlane MCP 本 session 斷線（disconnected）→ 直接 curl 下載官方 PDF／頁面＋ pdftotext；搜尋用 Keenable keyless API；NCC 頁面用 firecrawl（NCC 站 JS 渲染）。

## 論文（全文讀過）
- Beattie & Jones 1992, ABR 22(88):291-303, eprints.gla.ac.uk/796/1/Beattieaccbusres1992.pdf（全文 13 頁）
  - 240 家（500 大取每隔一家，250 → 剔 10）英國公司 1989 年報；平均 5.9 張圖；79% 用圖；65% 至少畫一個關鍵財務變數（營業額、稅前盈餘、EPS、DPS）
  - EPS 上升的 183 家 73% 有畫關鍵財務圖；EPS 下降者 41%（χ²=18.80，phi 0.28）
  - GDI = (a/b − 1)×100%；重大性門檻 5%（Tufte 1983 p.57「substantial distortion, far beyond minor inaccuracies in plotting」＋Pany & Wheeler 1989）
  - 465 張關鍵財務圖：142 張（30%）≥|5%|；103 張誇大、39 張低估；平均 GDI +10.7%；重大失真者平均 +34.3%
  - 排除 12 張趨勢方向矛盾後 130 張：98 誇大上升趨勢、1 低估下降趨勢（皆有利）、31 低估上升趨勢（不利）
  - 原因（Table 8，144 個原因）：Graphic distance not in direct proportion 118；non-zero vertical axis 17；non-arithmetic scale 6；broken axis 2；negative value truncated 1
  - 沒有任何一張失真圖以註腳說明
  - 結論：auditors' and directors' responsibilities should be made more explicit；需要 specific guidelines
  - 引 Leach 1988：Asda-MFI 利潤 +136%、直方圖 +330%
- Beattie & Jones 2002, AAAJ 15(4):546-564, eprints.gla.ac.uk/772（全文 19 頁）
  - 52 名修過一年會計的商科二年級生；五年直條圖，無刻度值；配對比較（基準 vs 失真 5/10/20/30/40/50%），兩種順序共 12 試次；每張投影 3 秒
  - 5%：48/52 答無差異；10%：多數答無差異但均值顯著（0.05/0.01）；20%：50–75% 看出；≥30%：≥85%
  - 結論「prudent」：no measurement distortions in excess of 10 per cent should be allowed；FINUND 自評較低者準確度較低
  - 限制：只一種圖形、只一種資料變化（五年 +100%）、只測知覺不測決策
  - Table I：各研究 5% 門檻下失真比例 24%（B&J 1997）到 68%（Frownfelter & Fulkerson 1998）
  - ASB 2000 討論文件提五項圖表建議（不具拘束力）
- Beattie & Jones 2008, J. Accounting Literature 27:71-110, eprints.gla.ac.uk/5954（全文）
  - 「graphs are currently unaudited and unregulated in most Western countries」；例外：英國 Companies Act schedule 7A 與美國 Reg S-K item 201(e) 規定的股東總報酬績效圖
  - Mather et al. 2005 指 GDI 缺陷、提 RGDI
- Maleka, Gregory & Phesa 2026, IJFS 14(10):283, doi 10.3390/ijfs14100283（摘要＋全文頁面）
  - JSE 前 40 大 200 份整合報告、8,427 張圖；GDI 判定 54.9% 重大失真，RGD 只 19.1%；失真沒有偏向管理層；selectivity 比 measurement distortion 更強
  - IR 中財報以外的內容不經查核

## 裁決（官方頁全文讀過）
- ASA DB London Ltd t/a Direct Bullion，2017-12-20，Upheld in part：29.7% 數字成立；折線圖持續上升（實際 7 月見頂）→ 誇大；BCAP 3.1/3.2/3.9/3.10/3.12
- ASA HDR Global Trading（BitMEX），2019-08-14，Upheld：對數刻度比特幣圖，全國報紙讀者缺專業知識、無說明 → 誤導（2017 年初約 1,000 美元→11 月 14,000→2019 年初 4,000）
- ASA Zimran Ltd t/a Prosperi Academy，2025-01-15，Upheld（3 項）：模擬資料未標明虛構；只顯示獲利交易
- ASA Mamedica Ltd，2026-01-28，Upheld（2 項）：長條圖「Average Year 2 Clinic Fees」比較基準不清（限定資格方案、首年費、附加服務）、無法讓消費者驗證（CAP 3.34）
- ASA Rosland Capital，2026-06-10：金價上升折線圖缺「過去績效不代表未來」警語（未寫進正文主線，僅一句）
- ASA Sanctions 頁：多數業者自願遵守；網站點名、請搜尋引擎下架、媒體拒刊；最終移送 Trading Standards。ASA 本身無罰款權
- ASA 2024-05-02 部落格：政治廣告「don't have to follow advertising rules that prohibit them from being likely to mislead」；1990 年代後期退出；廣電政治廣告依 Communications Act 2003 禁播
- OSR 2024-06-19 Statement on the presentation of political support statistics：民調與過去選舉結果不是 official statistics；兩項建議（標明定義、來源、日期；長條按比例、從零開始）；投訴請找政黨
- BBC Reality Check 2019-11-14：North Tyneside 刻度只到 10,000（脫歐黨 17,944）；Bath 405 人假設題民調
- BBC 2024-07-02 More or Less：Central Devon 傳單沒有保守黨的長條

## 台灣（官方 PDF／頁面讀過）
- 公處字第 110016 號（博元建設「中山凱宴」，110-03-19）：「租金屢創新高」直條圖 6 根長條來自 6 戶不同物件，車位數 0–3 不等；廣告稱 2017/11→2019/08「不到一年」漲 25%；同條件比較都達不到；罰 200 萬；公平法 21 條 1 項、42 條（5 萬–2,500 萬）
- 公處字第 106025 號（金百利克拉克，106-04-14）：600cc 倒水實驗影片；標檢局：兩款吸尿前質量不同，平均吸尿倍數都是 18.6；「9 成媽媽」只問 21 人且 8 人事先徵求；罰 80 萬
- 公平會新聞稿 2023-12-29（第 1681 次委員會議）：全國兒童文創比較表用相差 13 個月的期數；罰 10 萬
- 公平會比較廣告案件處理原則（99-12-10 發布，105-11-14 修正）第五點八款
- 公職人員選舉罷免法第 53 條（民調應載明 8 項；自行推估者除外；投票日前 10 日禁發布）；第 110 條罰 20 萬–200 萬
- NCC 新聞稿 112-05-24（第 1067 次委員會議）：三立、民視 111 年九合一開票數字錯誤 → 發函改進，要求說明票數來源與計算方式
- NCC QA：衛廣法 27 條 3 項 4 款事實查證原則，違者 53 條罰 20 萬–200 萬

## 查過但沒找到的
- NCC 針對「圖表畫法本身」（軸、比例）的核處案：已試 Keenable（「NCC 新聞 圖卡 數據錯誤 核處」「NCC 民調 長條圖」）、firecrawl site:ncc.gov.tw；找到的都是內容不實（事實查證）或開票數字，沒有針對圖形比例的處分。
- 公平會「軸不從零」型案件：已試 Keenable（「公平會 圖表 縱軸 不成比例」「長條圖 高度 比例 誇大」）；找到的圖表案是 110016 號（資料拼接），沒有以縱軸截斷為理由的處分。

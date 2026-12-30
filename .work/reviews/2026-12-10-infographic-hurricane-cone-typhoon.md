# 審稿紀錄：infographic-hurricane-cone-typhoon（2026-12-10 系列，2026-12-12 寫成）

檔案：src/content/posts/design/2026-12-10-infographic-hurricane-cone-typhoon.md、-en.md
證據：.work/infographic-hurricane-cone-typhoon/evidence.md（原文快照在同目錄 src/）

## post-verify

逐條對一手文件與論文全文（見 evidence.md 表格）。結論與修正：

- 錐的定義（三分之二、五年、2026 大西洋 120 h＝200 n mi、12 h＝25 n mi → 正文「約 370 公里、半天後的八倍」）：對 NHC aboutcone.shtml。Confirmed。
- 2007 起改第 67 百分位：對 NWS PNS 26-22 與 NHC experimental/cone 頁原句「Since 2007 … 67th percentile」。2002 首次出現、2003 加第 4–5 天、當時用前十年平均誤差：Broad 2007 p.653–654。Confirmed。
- Charley：Broad 2007 原文（8/12 5 am 至 8/13 11 am 線指 Tampa Bay；8/13 2 pm 改 Charlotte County；約 3:45 pm 登陸 Punta Gorda、四級）。Mayfield「in the cone of uncertainty for four days」、墓碑笑話逐字對。Confirmed。
- **已修**：初稿「佛州電視台後來把線拿掉」概括過寬，改成「佛州幾家電視台與 The Weather Channel」（Broad 原文：several meteorologists interviewed；The Weather Channel also removed）。
- Ruginski 2016：200 人、五組、鑽油平台 1–7 分、表 7 第 5 題 69% vs 31%、放聲思考引句「A 5 because it's still in the general blue area…」。Confirmed（全文 PDF）。
- Evans 2022：2,847 人 MTurk、48% 錐外不受損、48% 所有路徑、四題全對 18%、58% 點狀區＝最大範圍、受訪者偏年輕高學歷。Confirmed（全文）。
- **已修**：初稿說「這些人住在颶風最常登陸的州」無來源，刪。初稿「全美最常被轉載的天氣圖之一」改為 Evans 原文可支撐的「電視、網站、App 上的颶風圖多半以它為底」。
- Witt 2023：實驗 1 指示含 NHC 原句、仍有 containment；佛州居民結果是結論段轉述先前研究，正文寫「他們先前測過」。ensemble 新偏誤出自其討論段整理。Confirmed。**已修**：初稿把第一作者名字寫成 Jeanine，改 Jessica。
- Sharpiegate：OIG 時間軸（10:51／11:11、9/4「modified NOAA cone plot」、9/6 無署名聲明、結論 I–III）、AP 原文（hand-drawn half-circle、上週四的圖）、Science/E&E 對名稱的說明。NOAA 聲明原句「spoke in absolute terms that were inconsistent with probabilities…」對 OIG 第 241 行。Confirmed。Science 稿寫 Birmingham 推文是「隔天」，與 OIG 時間軸（同日 11:11）衝突，以 OIG 為準。
- 改版：2024-02-06 公告、2024-08-12 部落格三點、2025 圖例、2026 SCN 26-27「on or about May 15, 2026」、2026 橢圓 90% 實驗與 11/30 截止。Confirmed。**已修**：初稿說圖上註記是「2025 年加上」，無法確認是哪一年首次加入，改成「新版圖上方也印著」。
- Ray 2026：只讀到摘要與 FSU 新聞稿，正文明寫「依論文摘要與校方新聞稿」，只用 N=398、watch 辨認較好、風險感知／意圖無差異、自評能看出風暴大小較高四點。「色塊被讀成颶風身體」明標為作者猜測。全文未讀到，已試：Groundlane web_fetch（403）、Groundlane render=always（403）、firecrawl stealth HTML 與 PDF parser（只回摘要）、jina read_url（CAPTCHA）、Exa web_fetch（摘要＋參考文獻）。
- 台灣：百問 90、產品說明 PDF（112 年不對稱暴風區、113 年到達時間、「本產品並未直接或間接說明」四項、甜筒圖）、自由時報 2024-09-12 全文。Confirmed。
- 自我檢查題三：初稿「90% 區間外還有一成的機會」改成「上下兩側合計一成」，避免讀成低於下緣就有一成。
- 外部連結：check:links 24 條；journals.ametsoc.org、science.org 回 403（擋機器人，firecrawl／Groundlane 可讀）；oversight.gov 兩條回 406（伺服器拒絕 HEAD/預設 Accept，firecrawl 已讀到 PDF 全文），保留。

## post-review

- 正文先後照 book-guide-contract：開頭三段交代兩張圖、2019 佛州問卷、讀完能做什麼 → 圖本身怎麼畫（先把對象講完，含台灣版） → 歷史與 Charley → 三種誤讀的實驗 → Sharpiegate → 2024–2026 改版與 Ray 2026 → 台灣 → 為什麼畫對還被讀錯（回答系列問題）→ 四個檢查與今晚動作 → 自我檢查三題。
- 遮掉第三節以後，讀者已知道錐與潛勢圖是什麼、怎麼算、不代表什麼。查證與研究段約佔正文四成，未過半。
- 範圍卡要求：2002 起的錐 ✓；佛州 2,847 人 48% 以為錐外安全 ✓；2024 改版 ✓（另補 2026 正式上線與橢圓實驗）；台灣 2024「紅圈不是暴風圈」✓；2019 手改預報圖 ✓；讀完能「畫範圍前寫下讀者要做的決定，用『錐外安全嗎』測自己的圖」✓（四個檢查第 1、2 步＋今晚動作）。
- 與已上線〈把機率畫成可以數的東西〉不重複：該篇的潛勢圖定義與「範圍圖說三件事」只在本篇連過去，不重講三件事。前置篇有連結。同批其他篇（order 11、27…）未提及。
- frontmatter：series order 48、type deep-dive、tags 沿用既有（visualization、infographic、reading-guide、probability、user-research、taiwan）；check:post-quality 只有 tag 對應詞 WARN，與同系列相同。
- 圖：放 NHC 現行錐與 2024 實驗版兩張官方圖（美國聯邦政府作品，外連不下載），回答「錐長什麼樣」「改版改了什麼」。沒另畫 diagram：主要對照（錐 vs 警報優先）由兩張官方圖直接呈現，再畫示意會重複。
- 檢查：check:references 本篇無錯（全站 ERROR 屬同批別篇缺 -en）；check:tw 0 blocking；check:no-emoji 通過；check-process-leak 兩檔通過；pnpm verify 本篇只剩「缺審稿紀錄」（本檔建立後解除）。
- 中英對照：H2 數 10/10，外部連結 24/24 一致。

## post-polish

- register-scan 初跑：長句 15 句、數字密度 8 段 ≥4、模板轉折 1 處（「不是廢掉錐，而是讓錐退到後面」，全篇唯一，保留）、姓名當主詞 0。
- 修了：開頭兩段、潛勢圖段、Jacobs 段、與機率篇的對照段斷句；「錐越往前越寬」把 120 h／12 h 海里與公里三個數字收成「約 370 公里、半天後的八倍」；Evans 段把 48%／58%／18% 拆成兩段並改成「將近一半」「不到兩成」，58% 移到改版第 3 點用「過半」；Sharpiegate 日期改「三天後」「兩天後」；Charley 段去掉「下午 2 點」「約 100 英里」。
- 複掃：長句 9 句（多為清單項與自我檢查答案）、數字密度 4 段各 4–6 個（多為年份），可接受。phrase ledger 無台灣用語高風險詞。
- 冷讀後補白話：放聲思考改成「邊做邊把想法說出來」、MTurk 加「付費線上問卷平台」、NOAA 補全名與「國家氣象局的上級機關」。中英同步。

## 冷讀

使用者這次明確指示不派子代理，冷讀由我本人在交稿前只讀渲染後正文（不看 evidence、筆記、範圍卡）作答，並據此改稿：

1. 這篇講的對象是什麼？——美國 NHC 自 2002 年發布的颶風預報錐，與台灣氣象署的颱風路徑潛勢圖；都畫颱風中心約七成機會經過的範圍，不是暴風大小。事件：2004 Charley 在佛州 Punta Gorda 登陸、2019 Dorian 手改預報圖、2024–2026 NHC 改版。答得出。
2. 官方怎麼說、研究和事件顯示讀者怎麼讀，差在哪？——官方定義寫得清楚；Ruginski、Evans、Witt 量到變寬＝變大、錐內危險錐外安全、說明文字無效；改版後辨認警報較好，但風險感知不變、自評能看出大小反而上升。答得出。
3. 讀完能做什麼？對系列問題多說了什麼？——畫範圍前寫讀者的決定、問「邊線外安全嗎」「變寬代表什麼」、把最顯眼位置留給決定要的資訊；系列問題（怎樣的圖會被讀懂）多了一條：數字畫對不夠，圖回答的問題要和讀者的決定對上。答得出。
4. 看不懂或像中國用語、翻譯腔的詞：「放聲思考」（已改白話）、「Amazon Mechanical Turk」（已加說明）、「NOAA」未展開（已補）。無規劃用語。

限制：冷讀由寫稿者本人做，不是獨立讀者；已按 book-guide-contract 的四題作答並修正文。使用者同意不派子代理（本次任務指示）。

## Codex 獨立冷讀（2026-12-12）

冷讀者：Codex 扮沒有設計背景的台灣工程師，只讀正文作答（scratchpad/cold/ans/hurricane-cone-typhoon.md）。主張與「今晚能做」兩題都答對。逐點判斷（中英同步；未改事實與數字，補說明只用正文與 evidence O1、O8、O12）：

| # | 冷讀指出 | 判斷 | 處理 |
|---|---|---|---|
| 1 | 「把這串圓掃過的區域連起來」畫不出來 | 改 | 寫明圓心是該時刻的預報位置、用線接起相鄰圓的外緣圍成錐形 |
| 2 | 三分之二是逐時刻還是整條路徑 | 改 | 依 O1（「two-thirds of … errors fall within the circle」）寫明逐個時間點算：某預報時刻約三次有兩次中心落在那個時刻的圓裡 |
| 3 | 「同一年每個颶風的錐一樣寬」和「越往前越寬」打架 | 改 | 改成「同一季的颶風，在同一個預報時刻用的圓一樣大」 |
| 4 | 「90% 的範圍」「橢圓」兩件事擠一句 | 改 | 依 O8 拆開：沿路徑與垂直路徑的誤差分開算所以成橢圓；範圍由三分之二改 90%（約十次九次），畫出來比現行錐大 |
| 5 | 前面說多條線也會誤判，檢查第 3 步又建議改多條線 | 改 | 第 3 步改為：可以改畫多條路徑，但多條線有「碰到線才危險」的偏誤，改了也要用第 2 步的問題測 |
| 6 | 「徵集」偏中國用語 | 改 | 「徵求意見到 2026 年 11 月底」 |
| 7 | 「和當時最好的預報產品給的機率不一致」翻譯腔、不知指哪張圖 | 改 | 改「說得太絕對」，與預報產品算出的機率不一致，並註明指下一段的強風機率圖（O12 Jacobs 證詞） |
| 8 | 「台灣目前沒有找到……」像查資料筆記、不知誰找 | 改 | 「我沒有找到以台灣潛勢圖為題、量誤讀比例的研究」 |
| 9 | 會跳過 Sharpiegate 聲明與監察長報告的來龍去脈 | 不改 | 這段是本篇唯一的「硬邊被拿來爭」實例，結論段（機率圖才回答阿拉巴馬的問題）依賴它；段落已在三段內講完 |

共改 8 處（zh、en 各 8）。

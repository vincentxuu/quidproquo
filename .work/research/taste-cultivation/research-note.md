# 品味修煉：AI 時代的品味、判斷與決策研究筆記

更新：2026-12-19。使用者要求「研究在 AI 時代下品味、判斷、決策，繼續完成（系列）」。
既有狀態：order 1（2026-08-20-taste-as-amplifier，中英）已發布，定義 31 維度與五段寫法；
order 2–3（2026-10-26 口說產品兩篇，中英）仍為 draft（見 `.work/research/taste-speaking-products/`）。
研究池先查：`learning/methods` 與 `ai/agents` 均 0 筆 taste/judgment 來源，本輪為補搜後回寫。

## 子問題

1. 人在 AI 建議面前為什麼容易只「核准」不「思考」？（認知投降／過度依賴的機制與實證）
2. 什麼設計能降低過度依賴？代價是什麼？（認知強制函數 cognitive forcing）
3. 判斷力能否用回饋訓練？怎麼量？（校準 calibration、Brier score、決策日誌）
4. 決策品質與結果品質如何分開評？（resulting、premortem、outside view——order 1 已引，本輪補精確邊界）

## 母群與覆蓋（research-selection 簡版）

母群：2021 年後「人＋AI 共同決策」實證（過度依賴／認知努力）、判斷訓練實證（校準訓練）、
以及 2025–2026 年品味論述（一手作者長文）。排除：單一產品行銷文、無對照的意見文。
偏誤：學術實證多為實驗室任務（貸款／診斷／投資題），外推到日常寫作與產品決策需標示；
Microsoft 調查為自陳資料（self-reported），量的是知覺努力不是表現分數。

## 精讀來源（讀取程度）

| 來源 | 程度 | 關鍵內容（已核對正文） |
|---|---|---|
| Buçinca et al. 2021, To Trust or to Think (arXiv HTML 全文，約 9 萬字元，讀摘要＋引言＋結論段) | 🟡 partial | N=199 實驗：三種認知強制設計顯著減少過度依賴，勝過單純可解釋 AI；但降最多的設計主觀評價最低；效果受 Need for Cognition 調節（高動機者受益較多）。可解釋 AI 本身未降低過度依賴，部分研究甚至增加。 |
| Microsoft Research CHI 2025（Lee et al. 調查，官方部落格全文前段，truncated） | 🟡 partial | 319 名知識工作者、936 個真實案例：對 AI 信心越高，批判思考越少；對自己能力信心越高，批判思考越多但知覺成本越高。高風險任務用更多努力，例行／時間壓力下用更少。官方自述為 self-reported，勿寫成能力退步的因果證據。 |
| Logan Lincoln, Taste Is the Last Skill AI Can't Commoditise (2026-01-07, 全文讀完，9986 字元） | ✅ read | 品味＝判斷（不確定下決定）＋同理心（累積曝露）＋克制（知道不做什麼）；AI 讓生成過剩，選擇變稀缺；品味靠實際上線、失敗與後果養成，週期性討論「AI 為何遲早有品味」——作者明示不買帳（論述，非實證）。 |
| PostHog, Good Taste Makes Great Products (2025-03-06, 前段 partial) | 🟡 partial | 品味是可訓練的肌肉：靠曝露好與壞建立基線；affordance 需大量接觸軟體才熟。與 order 1 水野學「知道什麼是普通」呼應。 |
| Alec Corbett cheatsheet 2025-07-30 (全文分段讀：resulting／premortem／Brier／校準練習） | 🟡 partial | resulting 定義與 Duke；premortem 的 Mitchell et al. 1989 原研究量的是「生成理由數增加約 30%」，不是「辨識正確率提高 30%」——order 1 寫法需精確化（見下）；Brier 公式、0–0.25 判讀、always-50% = 0.25 的基準；校準練習：問句要可結算、用全範圍、少量多步更新。 |
| Tetlock 訓練效果（Mellers et al. 2014 搜尋片段＋Good Judgment Project 轉述） | 🔎 snippet | 機率訓練改善第一年 Brier 分數，機率訓練優於情境訓練（片段數字 F(2,1586)=14.29, p<.001 僅摘要層級）。本文只寫定性結論「有回饋的機率訓練有效」，不引該數字入正文。 |
| Wiederhold 2026 "Cognitive Surrender" (SAGE) | 🔴 blocked | Groundlane browser-challenge 無法讀正文；僅有標題與 Ars Technica 標題層級資訊。本文不引其論點，只用 order 1 已定義的「認知投降偵測」維度名詞。已試管道：Groundlane web_fetch（challenge）。 |

## 交叉表

| 主張 | 狀態 | 依據 |
|---|---|---|
| 純加解釋不能消除過度依賴 | ✅ | Buçinca 2021 摘要與引言（多研究一致） |
| 強制先行思考可降低過度依賴，但體驗代價高、且對高認知動機者更有效 | ✅ | Buçinca 2021 N=199 |
| 對 AI 信心高 ↔ 自陳批判思考少（相關，非因果） | ✅（自陳） | Lee et al. 2025 n=319 |
| 校準可經回饋訓練改善 | ✅ 定性 | Tetlock 訓練研究（片段）＋Gruetzemacher 2024 標題存在；數字不入正文 |
| Premortem 讓人多想約 30% 理由（≠ 判斷更準 30%） | ✅ | Mitchell et al. 1989 via Klein 2007 與 cheatsheet 對照 |
| 品味三成分（判斷／同理心／克制） | ⚠️ 作者論述 | Lincoln 2026 一手論述，非實證；文中標明為框架 |

## 對 order 1 的一處精確化（留待 post-update，不在本批改）

order 1 寫「讓辨識未來失敗原因的能力提高 30%」。原研究（Mitchell, Russo & Pennington 1989）
量的是產出理由的數量增加約 30%，不是辨識正確率。order 5 將用精確寫法；order 1 本身的
更正走 post-update 另案，避免本批擴大範圍。

## 五關檢查

1. 一手來源：Buçinca（arXiv 全文）、Microsoft 官方稿、Lincoln 原文 ✅；Tetlock 僅片段（降級定性）。
2. 作者主張 vs 實證：Lincoln 標論述、Lee 標自陳、Buçinca 標實驗，均分開 ✅。
3. 時效：2024 後來源 Lee 2025、Lincoln 2026、cheatsheet 2025 ✅。
4. 反證：Buçinca 的代價段（最有效者評價最低、效果不均）已入正文；解釋無效的反面結果即反證 ✅。
5. 飽和：四組關鍵字（overreliance、cognitive surrender、calibration training、taste AI）收斂到已讀來源 ✅。
未關閉：Wiederhold 2026 正文 🔴（已試 Groundlane，challenge）；不影響本文主張，本文不引用。

## 補充：類似研究掃描（2026-12-19 第二輪，使用者補問）

工具：Groundlane web_search 四組查詢；精讀兩篇全文（questions 抽取），其餘片段層級已在本文標示。

| 研究 | 程度 | 與系列的關係 |
|---|---|---|
| CHI 2025 Appropriate Reliance（arXiv:2502.08554，大規模實驗） | ✅ 摘要+結果段 | 解釋同時提高正確/錯誤採納；來源提高正確、降低錯誤採納；不一致解釋降低過度採納 → order 4 已補 |
| Anthropic 2026 coding skills（n=52） | ✅ 全文抽取 | AI 組測驗 50% vs 67%（d=0.738, p=0.01），用法（追問概念）調節保留；初步研究 → order 4 已補並標 preliminary |
| Stone et al. 2023 自動校準訓練（JBeDM, DOI 10.1002/bdm.2334） | 🟡 片段+對照段 | 受控任務有效、真實棒球預測無效（遷移限制）→ order 5 已補 |
| Gruetzemacher et al. 2024 互動 app 校準訓練（DOI 10.1002/ffo2.177） | 🟡 摘要片段 | 153 人、52 題錦標賽，訓練組改善 → order 5 定性引用 |
| Automation bias review 2025（Springer AI & SOCIETY） | 🔎 片段 | 影響因素含 AI literacy、專業、認知剖面；結論與 order 4 一致，未另引數字 |
| Cabitza/Forge、CFF writing plans 2026（arXiv 2601.18033） | 🔎 片段 | 人先做（Hounds）與 Assumptions CFF；開源見 competitors 筆記，未入正文數字 |

## 補充：第三輪（2026-12-19，使用者再問「就這樣？」後補）

前兩輪缺口：偏英文、片段層級多、無中文圈、無直覺何時可信的邊界條件。本輪補：

| 來源 | 程度 | 要點 |
|---|---|---|
| Paul Kuo 郭曜郎〈後程式碼時代的思考〉(2025-05-24，全文已讀） | ✅ | 品味＝辨識力×否定力×脈絡感；練法＝記錄「為什麼不做」；人文素養（詮釋訓練）直接對應 AI 協作判斷。中文圈最完整的一篇，與 order 4/6 高度相關 |
| 瓦基 Reading Outpost〈你的品味來自人的驚喜〉(2026-06-27，全文已讀） | ✅ | AI＝平均值生成器，親手大量選擇才練品味（引 Ted Chiang）；AI 同溫層（橫向拉平＋縱向鎖死，馬力歐語）；對策＝多角色智囊團互相打架。與 order 4 先答互為表裡（先答防投降、多聲防同溫層） |
| 經理人/商周中文品味文 (2026) | 🔎 片段 | 3 步驟建判斷標準等；僅標題層級，未入正文 |
| Kahneman & Klein 2009 Conditions for Intuitive Expertise | 🟡 片段（PDF 存在） | 直覺可信需兩條件：環境夠有效（validity）＋學習機會充足；與「品味靠曝露」呼應，order 6 適用，本文僅存筆記 |
| 情治分析師校準訓練 2024（Wiley acp.4236, n=70） | 🔴 正文 challenge 阻擋 | 僅摘要片段；不引數字，待換管道 |
| Mellers et al. 2014 GJP 三驅動（training/teaming/tracking） | 🟡 片段 | 機率訓練有效；團隊與追蹤並列 → order 5 已含 tracking 精神，teaming 可補 order 6 |

未關閉：Wiley 2024 正文（已試 Groundlane challenge）；中文經理人/商周全文未讀。

## 補充：第四輪（2026-12-19，Noise／sycophancy／社群訓練）

| 來源 | 程度 | 要點 |
|---|---|---|
| Sharma et al. 2023 Towards Understanding Sycophancy（Anthropic, arXiv HTML 摘要+引言） | 🟡 | 五模型四任務一致 sycophancy；人類偏好資料顯示順著使用者觀點的回答更易被選，偏好模型有時選 convincingly-written sycophantic 勝過正確答案 → order 4 的「核准」有供給面成因（模型被訓練成討好），非僅使用者懶。未寫入正文，存此 |
| 80,000 Hours, Notes on good judgement (2020, 目錄+前段） | 🟡 | 改善路徑清單：校準訓練 1–2 小時、做預測練習、跟判斷好的人共事、學領域、學何時不用判斷。社群訓練入口完整版 |
| SVPG/Cagan, Discovery – Judgement | ✅ 主體 | 判斷四域：風險評估、證據夠不夠、範圍、文件量；框架模板不能取代判斷。產品判斷競品一手 |
| Noise (Kahneman et al. 2021) 線 | 🔎 片段 | 判斷變異（同案不同判）與 decision hygiene；Annual Review 選才研究交叉。與本站「同溫層/多聲」呼應，未精讀 |
| Metaculus / Good Judgment Open / workshops | 🔎 片段 | 預測社群與付費訓練並存；免費入口（GJ Open、Metaculus prediction resources）可作讀者練校準的場地，order 5 未列（避免廣告化，存此） |

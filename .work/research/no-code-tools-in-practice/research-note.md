# 研究筆記：無程式碼工具實戰（no-code-tools-in-practice）

研究日期：2026-12-06（系列 7 篇中英已於同日上線；本筆記為登錄 `series.ts` 前的補研究，用來寫規劃表與後續 post-verify）
研究 ID：`2026-12-06-no-code-tools-in-practice`
來源登錄：同資料夾 `sources.jsonl`；查詢紀錄：`search-log.jsonl`

## 子問題

1. 母群：「非工程師用來把紙本／LINE／Excel 流程做成內部 App 的無程式碼工具」有哪些？系列選的 AppSheet、Power Apps、Glide、Airtable 有沒有代表性、缺了哪一類？
2. 現況：四個工具 2026-12 的方案、價格、免費版限制，跟 2026-11-12 寫稿時有什麼不同？
3. AI 建 App：四個工具「用一段需求產生 App」的功能現況與適用方案。
4. 反證：公民開發的治理風險、平台綁定、停止服務、獨立研究怎麼說。
5. 台灣脈絡：台灣讀者常見的辦公套件與本地工具。

## 母群定義與掃描

母群：給沒有程式背景的營運、行政、第一線人員，從試算表或內建資料表做出內部業務 App（表單、審核、名單、借還、點檢）的雲端工具。排除：做對外網站／電商為主的工具（Webflow）、以程式開發者為主的內部工具框架（Retool、Appsmith 歸「工程導向」另列）、純表單工具（Google 表單、Jotform）、純自動化工具（Zapier、Make）。

掃描方法：搜尋聚合（2025–2026 比較文 8 篇的清單）、業界報告（Gartner 2025 Enterprise LCAP MQ 公開摘要與廠商新聞稿）、中文搜尋（台灣代理商與評測）、反證搜尋（停止服務、價格調整）。

掃到的清單（23 個）：AppSheet、Power Apps、Glide（Classic／GlideOS 兩個產品）、Airtable、Softr、Noloco、Zoho Creator、Bubble、Quickbase（含 Pave）、Jestor、Baserow、NocoDB、Budibase、Retool、Appsmith、OutSystems、Mendix、Ragic、Lark Base（多維表格）、Notion、Microsoft Lists、SmartSuite、Amazon Honeycode（已停止服務）。

## 覆蓋矩陣

| 維度 | 值 | 系列選入 | 缺口 |
|---|---|---|---|
| 綁辦公套件 | Google Workspace | AppSheet | |
| 綁辦公套件 | Microsoft 365 | Power Apps（未實測） | 只有文件對照 |
| 綁辦公套件 | Lark | — | Lark Base 台灣有代理商推，未涵蓋 |
| 獨立工具 | 試算表轉 App | Glide | |
| 獨立工具 | 自帶資料庫 | Airtable | Ragic、Softr、Zoho Creator 未涵蓋 |
| 計價方式 | 按人 | Airtable、AppSheet、Power Apps | |
| 計價方式 | 月固定＋用量（credits／updates） | Glide | 寫稿時只寫「月固定」，沒寫 credits |
| 開發方式 | AI 從需求產生 | Glide（GlideOS）、Airtable Omni | Power Apps plans／vibe、AppSheet Gemini 未實測 |
| 開發方式 | 視覺拖拉 | AppSheet、Airtable Interface | |
| 地區 | 美國廠商 | 四個都是 | 台灣本地 Ragic 未涵蓋 |
| 自架／開源 | — | — | Baserow、NocoDB、Budibase 未涵蓋 |
| 生命週期 | 已停止服務 | — | Amazon Honeycode（2024-02-29 停止）未提及 |

缺口處理建議（寫進規劃表，由使用者決定）：Ragic 與 Lark Base 對台灣讀者有實際意義，列為選寫篇；Honeycode 寫成總比較篇「被廠商綁住」的一段，不另開篇；開源自架列為偏誤說明，不補篇。

## 來源盤點（讀取程度）

| # | 來源 | 類型 | 讀取 | 用途 |
|---|---|---|---|---|
| 1 | AppSheet Pricing（about.appsheet.com/pricing） | 官方 | ✅ 頁面全文（FAQ 部分；方案價格表為動態元件未進文字） | 10 位測試使用者、Workspace 含 Core、AI 建 App 需付費授權 |
| 2 | Glide Pricing（glideapps.com/pricing） | 官方 | ✅ 全文 | GlideOS Free／Basic $25／Plus $50／Pro $125、credits 制、Free 不能發布 |
| 3 | Introducing GlideOS（Glide 社群公告，2026-06-04） | 官方 | ✅ 首頁 20 則全讀 | GlideOS 與 Glide Classic 分開並存、分開訂閱 |
| 4 | Softr〈Glide pricing breakdown〉 | 競品撰寫 | 🟡 用關鍵字定位讀 Classic 方案段 | Classic：Maker 起才能同步 Google Sheets、Free 25,000 列；作者是 Softr 員工，有利益 |
| 5 | Airtable Pricing（airtable.com/pricing） | 官方 | 🟡 FAQ 全文；方案比較表未進文字 | Team $20、Business $45（年繳每人每月） |
| 6 | Power Apps Pricing（microsoft.com） | 官方 | ✅ FAQ 全文；價格數字未進文字 | Developer Plan 免費但不能上線、Premium 按人 |
| 7 | Power Apps Developer Plan（Microsoft Learn，2026-10-29 更新） | 官方 | 🟡 用關鍵字讀 8 段 | 個人帳號不能註冊；2026-11-15 起不能建 unmanaged 開發環境 |
| 8 | Gemini for App Creation（AppSheet Help） | 官方 | 🔎 搜尋片段 | 所有 AppSheet 付費方案可用；post-verify 時讀全文 |
| 9 | Power Apps plans／vibe（Microsoft Learn） | 官方 | 🔎 搜尋片段 | 用自然語言產生資料表與 App；post-verify 時讀全文 |
| 10 | Introducing the AI-Native Airtable（2025-06-24） | 官方 | 🔎 搜尋片段 | Omni 推出時間；post-verify 時讀全文 |
| 11 | Viljoen 等，MIS Quarterly Executive 23(3), 2024 | 學術（質性，30 訪談） | ✅ 21 頁全文依序讀完 | 公民開發三風險：品質、影子 IT、技術債；「資料層與介面關係」是公民開發者常卡的點 |
| 12 | Weber, arXiv 2512.05666（NLPIR 2025 接受，未經同儕審查版本） | 學術（探索性，n=33） | ✅ 12 頁全文依序讀完 | 非工程師用 AI 做問卷 App：24/33 成功；最常卡「接 Google Sheets」15 人 |
| 13 | 〈Adoption of low-code and no-code development: A systematic literature review〉JSS 222 (2025) 112300（作者未核對） | 學術（系統性回顧，40 篇） | 🟡 只讀摘要（Galway 機構頁） | 只能寫「存在這篇回顧」，不引數字 |
| 14 | OWASP Citizen Development Top 10 | 業界標準 | 🟡 專案首頁全文，十項清單在 PDF 未讀 | 只引專案定位 |
| 15 | Business Insider〈Amazon confirms plans to discontinue Honeycode〉2023-08-30 | 媒體轉引官方公告 | ✅ 全文 | 2024-02-29 停止服務，之後 App 不能再用 |
| 16 | HN 討論串〈Amazon Honeycode Shutting Down〉 | 社群 | 🟡 前 2,500 字元 | 前員工自述，只當口碑訊號，不引 |
| 17 | Glide 社群〈new plans and pricing〉2024 討論串 | 社群 | 🔎 搜尋片段 | 2024 改價時用戶反彈（update 單價 0.01→0.02 美元），只當訊號 |
| 18 | AppSheet 論壇同步效能討論（4 串） | 社群 | 🔎 搜尋片段 | 大資料量同步慢的抱怨，只當訊號 |
| 19 | Ragic 定價頁、產品頁 | 官方（台灣廠商） | ✅ 定價 FAQ 全文 | 有永久免費版、可走政府共同供應契約採購 |
| 20 | Lark Base 介紹（台灣代理商 irent） | 代理商撰寫 | 🔎 搜尋片段 | 台灣有代理商推；作者自承是代理，有利益 |
| 21 | Gartner MQ Enterprise LCAP 2025（公開摘要＋廠商新聞稿） | 業界報告 | 🟡 摘要 | 只能寫「Microsoft 被列為 Leader」；全文付費 |
| 22 | 新光醫院 × 台灣微軟（Microsoft 新聞稿 2026-07-21、經濟日報） | 廠商新聞稿／媒體 | 🔎 搜尋片段 | 台灣 Power Apps 公民開發案例；廠商自述 |

## 交叉表（只放來源說了什麼）

| 主張 | 來源 | 狀態 |
|---|---|---|
| AppSheet 原型免費、最多邀請 10 位測試使用者 | #1 | ✅ 與系列一致 |
| 部分 Google Workspace 方案內含 AppSheet Core | #1 | ✅ 與系列一致 |
| Glide 付費方案 Basic $25／Plus $50／Pro $125 每月 | #2 | ✅ 數字一致，但這是 GlideOS 方案，且另有 credits 用量 |
| Glide Free 不能發布、公開 App 從 Plus 起 | #2 | ✅ 與系列一致（GlideOS） |
| 「連 Google Sheets 的 App 上限 25,000 列，同步從 Maker 方案起」 | #4 | ⚠️ 這是 Glide Classic 規則，系列導讀把它跟 GlideOS 價格放在同一格 |
| GlideOS 與 Glide Classic 是分開並存的產品、分開訂閱 | #3 | ✅ 系列未說明 |
| Airtable Business 每人每月 45 美元（年繳） | #5 | ✅ 與系列一致；系列未寫「年繳」 |
| Power Apps 開發者方案只接受公司或學校帳號 | #7 | ✅ 與系列一致 |
| 2026-11-15 起開發者方案不再自動建開發環境、每人只能建一個 managed 環境 | #7 | ✅ 系列寫於 11-12，之後才生效，需補 |
| 公民開發者常不懂資料層與介面的關係 | #11 原文 "Citizen developers often [struggle] with grasping the interplay between the data layer and user interface components." | ✅ 支持系列「瓶頸在資料表設計」結論（質性、單一研究） |
| 非工程師用 AI 做簡單 App 多數能完成，但最常卡在接資料來源 | #12 | ✅ 探索性、學生樣本、自評，不能推論到在職者 |
| Honeycode 2024-02-29 停止，之後 App 不能再用 | #15 | ✅ |

## 研究足夠的五關

| 關 | 結果 |
|---|---|
| ① 一手來源 | ✅ 四個工具的價格與限制都回官方頁讀；Glide Classic 方案細節只有競品整理（#4），post-verify 時改讀 `glideapps.com/classic/pricing` |
| ② 證據類型 | ✅ 分開：廠商定價與客戶故事＝廠商自述；MISQE 2024＝質性訪談；Weber 2025＝探索性實驗；SLR 只讀摘要不引數字 |
| ③ 時效 | ✅ 價格頁 2026-12 讀取；研究 2024–2025；GlideOS 2026-06、Power Apps 開發者方案 2026-11 變更 |
| ④ 反證 | ✅ 搜過 governance／shadow IT／failed／lock-in／shutdown／pricing backlash；找到治理風險研究、Honeycode 停止服務、Glide 改價反彈、AppSheet 大資料同步問題 |
| ⑤ 飽和 | 🟡 英文換三組關鍵字（internal tool builder／no-code app builder／AppSheet alternatives）清單重疊；中文換兩組（無程式碼 資料庫／公民開發 失敗）出現 Ragic、Lark 兩個新名字後收斂。各工具 AI 功能頁只到搜尋片段，留給各篇 post-verify |

## 對既有 7 篇的影響（交給 post-verify）

1. **導讀、第 4–7 篇（Glide）**：要說明實測用的是 GlideOS（依需求產生 App、credits 制），與 Glide Classic 分開；導讀表格「25,000 列、Maker 方案」是 Classic 規則，要改或標明。
2. **第 3、7 篇（Power Apps）**：補 2026-11-15 開發者方案變更。
3. **第 7 篇成本表**：Glide 不是單純「每月固定價」，有 credits 用量；Airtable 價格標「年繳」。
4. **第 7 篇「被綁住」的風險**：可補 Honeycode 停止服務一句，並引 MISQE 2024 的治理風險；屬內容補強，需使用者同意。
5. **偏誤說明**：導讀目前沒寫「只選美國廠商、未涵蓋台灣本地 Ragic／Lark、未涵蓋開源自架」，依 research-selection 應補在導讀。

## 缺口

- ⚪ Gartner MQ 全文：付費，已試 gartner.com、dlt.com 轉載 PDF（Appian 版，未讀），只用公開摘要。
- 🟡 JSS 2025 SLR 全文：ScienceDirect 付費；Galway 機構頁只有摘要。未引用其數字，不影響規劃。
- 各工具 AI 功能官方頁（#8–#10）：在各篇 post-verify 讀全文，不在規劃階段關閉。

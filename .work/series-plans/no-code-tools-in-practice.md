# 系列規劃：無程式碼工具實戰（no-code-tools-in-practice）

使用者確認：2026-12-06（使用者回覆「ok」：順序照現有 order 1–7；第 8 篇選寫延後；總比較補 Honeycode 與治理研究）

系列名稱：無程式碼工具實戰／No-Code Tools in Practice
分類：`product`
研究筆記：`.work/research/no-code-tools-in-practice/research-note.md`

> 補登錄說明：7 篇中英已於 2026-11-12 寫成、2026-12-06 合進 main 上線，當時沒有走 series-curriculum-design。這份規劃表是事後補做：依現有 7 篇整理弧線與範圍卡，並用 12-06 的補研究檢查缺口。篇目順序與已發佈文章的 slug、date 不動。

## 目標讀者

台灣中小企業、門市、社群組織、學校裡的營運或行政人員：手上有一個還在用紙本、LINE 或 Excel 跑的流程（報廢、請修、報名、借還、點檢），沒有程式背景，也排不進 IT 的開發排程，想知道「能不能自己做成手機 App、選哪個工具、要花多少錢」。不寫給：要開發對外商業產品的人、要評估企業級 LCAP 平台（OutSystems、Mendix）的 IT 部門。

## 入口

order 1 是系列導讀（沒有 order 0）：為什麼按任務類型分篇、比哪四個工具、用哪六個維度、每篇固定結構、篇目。讀者不需要先讀任何一篇實作，就能從導讀的任務類型表跳到跟自己最像的那篇。

## 弧線

導讀（怎麼比）→ 現場確認 × AppSheet（最簡單：資料留在自己的試算表）→ 申請審核 × Airtable（加上狀態流轉與核准）→ 報名名單 × Glide（第一次讓 AI 從需求產生整個 App）→ 器材借還 × Glide（條碼、逾期、AI 自己測試）→ 巡檢稽核 × Glide 與 Airtable Omni（同一需求兩邊對照，暴露資料設計盲點）→ 總比較與選擇建議。

排序原則：
- 從「資料留在原本的試算表」開始，再到「資料搬進工具內建表」，讀者先在熟悉的地方建立「主檔＋紀錄」兩張表的概念。
- 流程複雜度逐篇加一層：單筆確認 → 多狀態審核 → 名額與計數 → 借出歸還兩個方向 → 逐項打分加改善追蹤。
- AI 的角色逐篇加重：第 2 篇只用 AI 寫一條規則、第 3 篇用 AI 寫公式、第 4–6 篇讓 AI 產生整個 App；第 6 篇刻意用同一段需求比兩個 AI，帶出「AI 照資料表做、不會替你補資料設計」的結論，交給第 7 篇收。

## 斷崖處理

- 1→2：導讀先講三個原則（既有資料不重打、系統能算的先算好、儀表板先給結論），第 2 篇照這三條示範，讀者不用自己歸納。
- 2→3：第 2 篇資料在 Google Sheets、第 3 篇資料搬進 Airtable base；第 3 篇開頭用一段說明「資料放哪」的差別，不讓讀者以為還能回寫原檔。
- 3→4：第 4 篇第一次用「一段中文需求產生整個 App」，跟前兩篇手動設定差很多；第 4 篇要寫清楚 AI 產生的是什麼、哪些要自己逐頁檢查。
- Glide 篇的產品斷層（研究新發現）：2026-06 起 Glide 分成 GlideOS（AI 產生、credits 計價）與 Glide Classic（視覺拖拉、updates 計價），兩者分開訂閱。第 4–6 篇實測的是 GlideOS，導讀與第 7 篇卻引用了 Classic 的方案規則。要在第 4 篇開頭說明用的是哪個 Glide，導讀與第 7 篇改正。
- 5→6：第 6 篇同時操作兩個工具，前提是讀者讀過第 3 篇（Airtable）與第 4–5 篇（Glide）；第 6 篇開頭連回這三篇。
- 6→7：第 7 篇只做並排與建議，不再引入新操作；每個結論連回出處那一篇。
- 沒有數學或程式前置知識。主要風險是價格與方案過時，每篇的成本段標實作日期與「以官網為準」。

## 每篇範圍卡

### Order 1：系列導讀（`2026-11-12-no-code-tools-series-intro`）
- 聚焦問題：手上的紙本流程屬於哪一種任務？這個系列怎麼比工具？
- 講：五種任務類型、四個工具與挑選理由、六個比較維度、固定結構、篇目。
- 不講：任何工具的實測結果（留給各篇）。
- 讀完後讀者能：把自己的流程對到五種任務之一，知道該先讀哪一篇。
- 研究補強：補「選案偏誤」一段：只選美國廠商、未涵蓋台灣本地 Ragic 與 Lark Base、未涵蓋開源自架；Glide 列改寫成 GlideOS 規則。
- 前置：無。

### Order 2：現場確認與回報 × AppSheet + Looker Studio（`2026-11-12-no-code-food-waste-appsheet-looker`）
- 聚焦問題：鮮食報廢怎麼從「手填」改成「確認」，讓總部看得到短少？
- 講：兩張表（主檔＋紀錄）、AppSheet Scannable／Ref／App formula／Slice／Format rule、Looker 短少率與條件式格式、insight 與 action。
- 不講：多門市權限（標為未做）。
- 讀完後讀者能：用自己的 Google Sheets 做出一個掃條碼確認的 App，和一張先給結論的儀表板。
- 前置：order 1 的三個原則。

### Order 3：申請與審核 × Airtable，對照 Power Apps（`2026-11-12-no-code-approval-airtable-power-apps`）
- 聚焦問題：設備報修的「送出→核准→派工→完成」怎麼不靠 LINE 追？
- 講：匯入、關聯欄位、AI 產生公式、Kanban 看板與核准按鈕、哪些要 Business 方案；Power Apps 以官方文件對照（未實測）。
- 不講：多層簽核實作（Power Automate 只寫文件對照）。
- 讀完後讀者能：在 Airtable 做出一層審核的看板，並判斷自己的需求要不要改走 Power Apps＋Power Automate。
- 研究補強：Power Apps 開發者方案 2026-11-15 的變更。
- 前置：order 2 的「主檔＋紀錄」。

### Order 4：報名與名單管理 × Glide（`2026-11-12-no-code-event-signup-glide`）
- 聚焦問題：社群活動的報名、名額、簽到、出席率，能不能用一段需求直接產生？
- 講：上傳 Excel＋中文需求、逐頁檢查 AI 產出、資料存放位置、免費版限制。
- 不講：對外公開報名的金流、通知信。
- 讀完後讀者能：用 GlideOS 產生一個報名 App，並用預先算好的答案逐項驗收。
- 研究補強：開頭說明用的是 GlideOS（credits 計價），不是 Glide Classic。
- 前置：order 1。

### Order 5：庫存與資產追蹤 × Glide（`2026-11-12-no-code-equipment-loan-glide`）
- 聚焦問題：器材借出歸還與逾期清單，掃碼和狀態怎麼自動接起來？
- 講：條碼帶出器材、借還改狀態、逾期判斷、AI 自己跑的端到端測試。
- 不講：手機實機掃碼（只在電腦預覽，已標明）。
- 讀完後讀者能：做出一個借還 App，知道 AI 自測能證明什麼、不能證明什麼。
- 前置：order 4（同一工具，不重講上傳與需求寫法）。

### Order 6：巡檢與稽核 × Glide 與 Airtable Omni（`2026-11-12-no-code-inspection-glide-airtable`）
- 聚焦問題：同一段點檢需求交給兩個 AI，差在哪？哪個錯是兩邊都會犯的？
- 講：兩邊產出、逐項實測、同一天點檢兩次被合併的根因（缺「點檢批次」）。
- 不講：權限分店（未做）。
- 讀完後讀者能：在動手前先決定「一筆紀錄代表什麼」，避免 AI 照錯的資料表產生 App。
- 前置：order 3、order 4–5。

### Order 7：四個工具總比較與選擇建議（`2026-11-12-no-code-tools-comparison`）
- 聚焦問題：手上的流程該選哪個工具？
- 講：五篇結果並排、六維度比較、依任務類型的建議、回顧三個原則。
- 不講：新的操作。
- 讀完後讀者能：依自己有沒有 Google Workspace／Microsoft 365、任務類型與人數，選出先試的工具，並知道導入後要準備資料設計與驗收。
- 研究補強：成本表改寫 Glide 計價（月費＋credits）與 Airtable「年繳」；「被綁住」風險補 Amazon Honeycode 停止服務一例與公民開發治理研究（MISQE 2024）。
- 前置：order 2–6。

### 選寫（2026-12-06 決定延後，不在本輪）
- Order 8：台灣本地與亞洲工具 × Ragic（或 Lark Base）：同一個任務（建議用申請審核）實作一次，補覆蓋矩陣「台灣本地」缺口。
- 不建議另開開源自架篇，改在導讀寫成偏誤說明。

## 站內前置知識連結

- 本系列不需要技術前置。第 6、7 篇談 AI 產生 App 的盲點，可連到站內 AI agent 相關文章（post-review 時再找具體篇）。

## 研究足夠的判準

五關結果見研究筆記「研究足夠的五關」：一手來源 ✅、證據類型 ✅、時效 ✅、反證 ✅、飽和 🟡（各工具 AI 功能官方頁只到搜尋片段，留給各篇 post-verify 讀全文）。

## 審稿

7 篇各補 `.work/reviews/<slug>.md`，含 `## post-verify`、`## post-review`、`## post-polish` 三節。依「研究補強」需要改文的，走 post-update，中英同步，`## 更新紀錄` 寫明改了什麼。全部審稿紀錄齊備後，才把系列登錄進 `src/utils/series.ts`（slug `no-code-tools-in-practice`），同時在 `astro.config.mjs` 加 `/series/無程式碼工具實戰` → `/series/no-code-tools-in-practice` 的 301。

## 狀態

- 2026-12-06：7 篇審稿紀錄齊全（`.work/reviews/2026-11-12-no-code-*.md`），依查證結果逐篇 post-update；登錄 `src/utils/series.ts`（category business），`astro.config.mjs` 加 `/series/無程式碼工具實戰` → `/series/no-code-tools-in-practice` 301。

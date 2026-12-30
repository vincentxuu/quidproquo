# 審稿紀錄：無程式碼工具實戰 order 2 現場確認 × AppSheet + Looker Studio

文章：`src/content/posts/product/2026-11-12-no-code-food-waste-appsheet-looker{,-en}.md`
系列規劃：`.work/series-plans/no-code-tools-in-practice.md`；研究筆記：`.work/research/no-code-tools-in-practice/research-note.md`

## post-verify

查核日期：2026-12-06。工具：Keenable 找候選、pi `fetch_content` 讀全文（Groundlane 直接 HTTP 回 `invalid_token`）。

```
post-verify report: 2026-11-12-no-code-food-waste-appsheet-looker
─────────────────────────

🔵 Misframed
1. 條碼掃描（AppSheet 設定表「商品條碼勾 Scannable」；AI 一節「不升級方案的做法…先用條碼掃描取代辨識」）
   → AppSheet Help「Use a barcode scanner」：「Barcode scanning is supported for Core and Enterprise plans only.」另：瀏覽器與編輯器模擬器不能掃，模擬器的 Scan 按鈕固定回傳 111122333。
   → 本文沒寫方案限制；把掃碼當成「不升級」的替代方案，對沒有 Workspace 內含 Core 的讀者不成立。
   → 來源：https://support.google.com/appsheet/answer/10106618?hl=en
   建議修法：設定表效果欄補「Core 以上方案；只能在手機上掃」；AI 一節改成「改用條碼掃描（要 Core 方案，部分 Workspace 方案已內含）」。

2. 「Looker Studio 的介面最近顯示改名為『數據分析』，Google 的說明文件標題也寫成 Data Studio，是同一個產品」
   → Google 官方：2026 年 4 月 Looker Studio 正式改回原名 Data Studio，網址改為 datastudio.google.com，lookerstudio.google.com 自動轉址（docs.cloud.google.com/data-studio/welcome；Google Cloud Blog 2026-04-10「Looker Studio is Data Studio」）。
   → 現象描述沒錯，但沒說是官方正式改名；本文實作於 2026-11，已在改名之後，全文與系列仍稱 Looker Studio。
   建議修法：改寫成「Looker Studio 在 2026 年 4 月改回舊名 Data Studio，繁中介面顯示『數據分析』，網址換成 datastudio.google.com，舊網址會自動轉過去。本文沿用較多人認得的 Looker Studio。」slug 與標題不動（標題含搜尋用詞，改標題另議）。

🟡 連結不支持該句
3. 「AI Task 官方說明寫明只開放給 Enterprise Plus 帳號」連到 support 16045284（Overview of AI in automations），該頁沒寫方案。
   → 寫明方案的是 support 16106353（Use Gemini in AppSheet：Gemini in AppSheet Solutions is included as part of your paid AppSheet Enterprise Plus license），以及 Workspace Updates 2025-07-16（AppSheet Enterprise Plus users can now add the new AI Task）。
   建議修法：連結換成 16106353。

🟢 Confirmed
4. 「2025 年 7 月正式上線」✓ Workspace Updates 2025-07-16「Now generally available: extract and categorize data in AppSheet」
5. AppSheet「原型免費，最多可以邀請 10 位測試使用者」「部分 Workspace 方案已內含 AppSheet Core」✓ about.appsheet.com/pricing
6. Ref 欄位類似 VLOOKUP ✓ support 10106510；Scannable 在 Other Properties ✓ support 10106618
7. 計算欄位 `SUM(...)/SUM(...)` 寫法 ✓ Data Studio 說明「About calculated fields」（SUM(Profit) / SUM(Revenue) 範例）
8. 條件式格式 ✓ Table reference
9. 「資料來源預設每 15 分鐘更新」✓ Manage data freshness：Google Sheets「Every 15 minutes*（Default）」；同頁另寫報表編輯者可以手動重新整理

作者實測，不做外部查證：第一版做錯、兩張表、App 設定與公式結果、KPI 卡字色限制、模擬資料的 insight 與 action、自然語言建規則只得空白規則。

範圍聲明：本次只檢查了文中已提出的 9 條宣告，未評估覆蓋是否完整。
下一步（未完成前不能 commit）：post-review、post-polish。
```

## post-review

機械檢查：`check:links` 報 6 個 404，全部是 Google 說明中心 HEAD 誤判（以檢查器 UA 送 GET 皆 200）；`check:tw` 0；register-scan 長句 1、其餘 0；phrase-ledger 0。各節：三個工具 779／第一版 484／確認制 802／兩張表 475／AppSheet 2,154／Looker 1,475／insight 1,080／AI 1,780／展示 920／還沒做完 536。

```
🟡 建議修
- 條碼掃描方案限制（post-verify 第 1 點）：直接影響讀者能不能照做，也影響第 7 篇「現場確認選 AppSheet」的理由（系列同步）。
- 產品改名（post-verify 第 2 點）：讀者照連結會被轉到 Data Studio，找不到 Looker Studio 會困惑。導讀篇目與第 7 篇首次提到時也補一句（系列同步）。
- AI Task 連結（post-verify 第 3 點）。
- 「要知道的小事」補一點：掃碼只能在手機 App 上測，瀏覽器與編輯器預覽不能掃。
- 展示一節「避免 15 分鐘更新延遲」：可補「或在報表按『重新整理資料』」（官方有手動重新整理），讀者現場就有解法。

🟢 可選
- 開頭第二句 60 字，可拆。
```

文體：guide／project 混合，AppSheet 與 Looker 兩節占主體，一致。台灣讀者位置：便利商店鮮食報廢、紙本或 LINE 回報，是台灣讀者熟悉情境。

## 修正（post-update，2026-12-06，使用者同意第三批 1–6 點全修）

- Scannable 列補「要 Core 以上方案」；「要知道的小事」補「掃碼只能在手機 App 上測，瀏覽器沒有按鈕、編輯器預覽只填 111122333」。
- AI 一節：AI Task 連結換成寫明 Enterprise Plus 的 16106353；「不升級方案」改成「不升到 Enterprise Plus」，條碼掃描標明要 Core（部分 Workspace 內含）。
- Looker Studio 一句改寫為 2026 年 4 月改回 Data Studio、網址與轉址、本文沿用 Looker Studio；標題與 slug 不動。
- 展示一節補「報表編輯者可以手動重新整理資料」。
- 參考資料補 Use Gemini in AppSheet、Data Studio welcome、Manage data freshness；中英同步，各加 `## 更新紀錄`。
- 系列同步：第 7 篇手機體驗、系統整合、任務建議三處補 Core 方案限制與 Data Studio 改名（見該篇審稿紀錄）；導讀只在篇目標題出現 Looker Studio，不改。

## post-polish

檔位 standard、範圍 in-place。register-scan（改後，UTF-8 計數）：長句 8 句／約 90 句（< 10%，綠），其中兩句是本次補充造成（76、73 字）→ 已拆成短句；但書 2/54；模板化轉折 0；一般英文術語 0；phrase-ledger 0。保真回讀：三個工具、AppSheet 設定表與小事、AI 一節、展示一節。英文只剩產品名、欄位設定名稱與方案名。沒有刪內容。

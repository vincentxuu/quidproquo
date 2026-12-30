# 審稿紀錄：無程式碼工具實戰 order 7 總比較

文章：`src/content/posts/product/2026-11-12-no-code-tools-comparison{,-en}.md`
系列規劃：`.work/series-plans/no-code-tools-in-practice.md`
研究筆記：`.work/research/no-code-tools-in-practice/research-note.md`

## post-verify

查核日期：2026-12-06。工具同導讀篇（Keenable 找候選、pi `fetch_content` 讀全文；Groundlane 直接 HTTP 回 `invalid_token`）。

```
post-verify report: 2026-11-12-no-code-tools-comparison
─────────────────────────

🔵 Misframed（數字對，但推論錯）
1. 成本表 Glide 列「每月固定 25／50／125 美元（Basic／Plus／Pro），不按人數計價」，以及下段「Glide 每月固定價，人越多越划算」
   → 三個價格正確，是 GlideOS 方案（glideapps.com/pricing）。
   → 「不按人數」只對 App 使用者成立（Guests: Unlimited）；做 App 的團隊成員有上限（Basic 2、Plus 3），Pro 起「Starting at 5 team members, 50 credits included per member」，價格隨成員數分級。
   → 各方案另含固定 credits，用完要加購或升級；GlideOS FAQ：「It uses LLM tokens to build software … standardized in Glide as credits」。所以不是固定月費。
   建議修法：改成「月費 25／50／125 美元起，App 使用者不另計費；建置者人數有上限，AI 建置與工作流程另耗 credits，用完要加購」；下段改成「Glide 不按 App 使用者計費，使用者多時划算，但 AI 用量會讓月費浮動」。

2. 資料來源表 Glide 列「連 Google Sheets 同步要付費方案」
   → 這是 Glide Classic 規則（Maker 起）。GlideOS 的 Free 方案列有「Integrations」，Google Sheets 走 Connect integrations；本次未找到 GlideOS 免費版能否同步 Google Sheets 的明確文件。
   → 判 🟡 Unverifiable（GlideOS）／對 Classic 成立。
   建議修法：刪掉這半句，或改成「這次只試了上傳 Excel，沒試連 Google Sheets」。

🟠 Outdated
3. 成本表 Power Apps 列「開發者方案（限公司或學校帳號）」
   → 仍成立；但 2026-11-15 起每人只能建一個 managed developer environment，註冊不再自動建立環境（Microsoft Learn Developer Plan FAQ，updated 2026-10-29）。
   建議修法：括號內補「2026-11-15 起每人限一個受管理的開發環境」。

🟡 細節不足
4. 成本表 Airtable「Business 每人每月 45 美元」
   → 正確但這是年繳價；月繳 54 美元（support.airtable.com Airtable plans overview；airtable.com/pricing FAQ 也寫 billed annually）。
   → 同頁另寫 Business 與 Enterprise Scale 不接受 Gmail 等公開信箱網域升級，用個人信箱試用的讀者會卡住。
   建議修法：改「每人每月 45 美元（年繳；月繳 54）」，並加一句「Business 要用公司網域信箱」。

🟢 Confirmed
5. 「按鈕的顯示條件要 Business 方案」✓ support.airtable.com Using buttons in interfaces：Visibility Rules「Enterprise Scale and Business plans only」
6. 「Power Apps 的免費開發者方案只接受公司或學校帳號」✓ Microsoft Learn Developer Plan FAQ
7. Power Apps「資料放 Dataverse、SharePoint、Microsoft 365 等」✓ Microsoft Learn What is Power Apps
8. Airtable 免費「每個 base 1,000 筆、每月 100 次自動化、每人每月 500 AI credits」✓ Airtable plans overview（自動化是每個 workspace 每月 100 次；AI credits 是每位 editor 以上）
9. AppSheet「原型、最多 10 位測試使用者」「部分 Google Workspace 方案內含 AppSheet Core」✓ about.appsheet.com/pricing
10. AppSheet「拍照辨識（AI Task）要 Enterprise Plus」✓ AppSheet Help「Use Gemini in AppSheet」：Gemini in AppSheet Solutions is included as part of your paid AppSheet Enterprise Plus license
11. Glide「免費方案不能發布；公開 App 從 Plus 方案開始」✓ glideapps.com/pricing（Published Apps: Free 0；Publish public apps: Unlock with Plus）
12. Power Apps「審核可以交給 Power Automate，在 Teams 裡核准」✓ Microsoft Learn Get started with approvals、Approvals in Microsoft Teams
13. Airtable「自動化免費方案每月 100 次」✓（同第 8 點）

作者實測，不做外部查證：五篇的結果表、手機體驗、Glide 不回寫原檔與欄名改英文、Airtable Excel 匯入、AI 實測表各列（AppSheet 格式規則空白、Airtable 公式一次對、Omni 與 Glide 建 App）、Glide Connect 連線、三個原則的對照。

範圍聲明：本次只檢查了文中已提出的 13 條宣告，未評估文章對主題的覆蓋是否完整。覆蓋缺口另記：AI 那一列沒提 AppSheet 也有「用描述產生 App」（Gemini for App Creation，所有付費授權含 Workspace 內含的 Core 皆可用，AppSheet Help 16106353），交 post-review。
下一步（未完成前不能 commit）：post-review、post-polish。
```

## post-review

審查日期：2026-12-06。機械檢查：完整 `pnpm verify` 綠（Node 24）；`check:links` 9 個外部連結 0 壞；`check:tw` 0 blocking；register-scan 長句 0、但書段落 2/27；phrase-ledger 0。各節字數：五篇做了什麼 1,193／六個維度並排 3,772／照任務建議 635／回到三原則 856／參考資料 1,211。

```
🔴 必修
- 成本表與「計價方式差很多」一段：Glide 不是固定月費，見 post-verify 第 1 點。這段直接影響讀者的選擇建議（「人越多越划算」）。

🟡 建議修
- AI 功能表（「4. AI 功能」）：AppSheet 只寫「用自然語言建格式規則」，沒提 AppSheet 也能用一段描述產生 App（Gemini for App Creation，所有付費授權與 Workspace 內含的 Core 可用）。讀者會以為 AppSheet 沒有這項。建議補一列「未實測」或一句說明。
- 「被廠商綁住」的風險沒有談（使用者 2026-12-06 同意補）：「回到三個原則」後或結尾前補一小段：Amazon Honeycode 2024-02-29 停止服務、之後 App 不能再用（Business Insider 引官方公告）；公民開發者自己做的 App 常沒人接手維護（Viljoen 等，MIS Quarterly Executive 2024）。給一個動作：導入前先確認資料能不能整批匯出、App 由誰接手。
- 資料來源表 Glide 列「連 Google Sheets 同步要付費方案」：見 post-verify 第 2 點。
- 成本表 Airtable：補「年繳」與「Business 要公司網域信箱」，見 post-verify 第 4 點；後者對台灣用 Gmail 經營的小團隊是實際門檻（6.65）。
- 成本表 Power Apps：補 2026-11-15 變更，見 post-verify 第 3 點。
- inline 來源：「3. 權限」Glide 免費不能發布、Airtable 按鈕條件要 Business，兩句沒有連結；Airtable 免費版限制在表內沒有連到 support 頁。補 inline link。

🟢 可選
- 開頭「先試」表可改成決策樹圖（有沒有 Google Workspace → 有沒有 Microsoft 365 → 要手機 App 還是結論型儀表板），但四列表格已經清楚。
```

覆蓋（6.5）：四個工具在六個維度都有一格，Power Apps 每格標「未實測」並說明原因，範圍清楚。文體（6.55）：guide；「六個維度並排」占正文約 58%，是比較文的主體，一致。tldr：結論先行，可直接做決定；修正 Glide 計價後 tldr 不受影響。

## 修正（post-update，2026-12-06，使用者同意 post-verify／post-review 建議全修）

- 資料來源表 Glide：「新版」改 GlideOS；刪「連 Google Sheets 同步要付費方案」，改「這次只試了上傳 Excel，沒試連 Google Sheets」。
- 權限：Airtable 按鈕條件、Glide 發布限制補 inline 連結。
- AI 表：AppSheet AI Task 補連結；新增一列 Gemini for App Creation（未實測，所有付費授權含 Workspace 內含 Core）。
- 成本表：Power Apps 補 2026-11-15 變更；Glide 改寫為月費起價＋credits＋建置者上限；Airtable 補「每個 workspace」、方案說明連結、年繳／月繳與公司網域信箱；表頭改「2026-11-12 實作、2026-12-06 重新核對」。
- 「計價方式差很多」改成 Glide 不按 App 使用者計費但 AI 用量浮動、Airtable 按有編輯權的人計價。
- 新增「導入前先想好退場」：Honeycode 停止服務（Business Insider 引官方公告）、MISQE 2024 訪談研究（全文讀過，見研究筆記 #11）、兩個導入前動作（Airtable 逐表匯出 CSV 有官方說明）。
- 參考資料補 AppSheet Help、Airtable plans overview、Using buttons in interfaces、Business Insider、MISQE；中英同步，各加 `## 更新紀錄`。

## post-polish

檔位 standard、範圍 in-place。register-scan（改後第一次）：長句 0、但書 3/31 段（10%）、引述 0、姓名主詞 0、模板化轉折 0、一般英文術語 0；數字密度 1 段超標（新增 Honeycode 段 5 個數字）→ 已改成「2024 年 2 月底」並把研究年份移出正文，降到 3 個。phrase-ledger 0。

保真回讀：成本表、計價段、新增退場一節、三原則與結尾從頭讀一次。另修兩處：表頭日期改成兩個日期；「公民開發者」首次出現補括號說明（自己動手做 App 的非 IT 員工）。四問：建議段都有可照做的動作（退場一節兩步）；英文只剩產品、方案與 credits 等計價單位；沒有稽核 memo 語氣；新標題「導入前先想好退場」單獨讀像台灣中文判斷句。沒有刪內容。

驗證（2026-12-06）：完整 `pnpm verify` 綠（Node 24）；`check:tw` 0；`check:links` 報 `support.google.com/appsheet/answer/16106353?hl=en` 404，為誤判：Google 說明中心對 HEAD 一律回 404（既有的 10106510 也是），檢查器遇 404 不改試 GET；以檢查器同一 User-Agent 送 GET 回 200，頁面內容已讀過（見 post-verify 第 10 點）。

## 系列同步（2026-12-06，第三批）

第 2 篇查出 AppSheet 條碼掃描限 Core 以上方案、只能在手機掃（AppSheet Help 10106618），以及 Looker Studio 已於 2026 年 4 月改回 Data Studio（docs.cloud.google.com/data-studio/welcome）。本篇「2. 手機體驗」AppSheet、「6. 系統整合」AppSheet、「照任務類型的建議」現場確認列三處補上，中英同步，更新紀錄併入同日條目。

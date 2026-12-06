# 審稿紀錄：無程式碼工具實戰 order 1 系列導讀

文章：`src/content/posts/product/2026-11-12-no-code-tools-series-intro{,-en}.md`
系列規劃：`.work/series-plans/no-code-tools-in-practice.md`
研究筆記：`.work/research/no-code-tools-in-practice/research-note.md`

## post-verify

查核日期：2026-12-06。工具：Groundlane 直接 HTTP 回 `invalid_token`，Exa 免費額度用盡，改用 Keenable 公開搜尋找候選、pi `fetch_content` 讀全文；未宣稱 Groundlane 驗證。

```
post-verify report: 2026-11-12-no-code-tools-series-intro
─────────────────────────

🔵 Misframed（數字對，但套錯產品）
1. 工具表 Glide 列「連 Google Sheets 的 App 上限是 25,000 列，同步功能從 Maker 方案起才有」
   → 25,000 列與「Maker 起才有 Google Sheets Sync」是 Glide Classic 規則（glideapps.com/classic/pricing：Spreadsheet data source rows 25,000；Explorer 無 Sheets Sync、Maker 起有）。
   → 2026-06-04 起 Glide 分成 GlideOS 與 Glide Classic，兩者分開訂閱（Glide 社群公告 Introducing GlideOS）。本系列第 4–6 篇用一段需求產生 App，是 GlideOS。
   → 文中連結 glideapps.com/data-sources/google-sheets 現在是 GlideOS 介紹頁，頁上已沒有 25,000 列或 Maker 方案；打開連結的人看不到這句話。
   → 來源：https://www.glideapps.com/classic/pricing、https://community.glideapps.com/t/introducing-glideos/87253、https://www.glideapps.com/pricing
   建議修法：Glide 列改成「把試算表、文件或一段需求交給 AI 產生 App（GlideOS）；2026 年起舊版改名 Glide Classic，兩者分開計價」，刪掉 25,000 列與 Maker；連結改 glideapps.com/pricing。

🟠 Outdated
2. 「Power Apps 的免費開發者方案只接受公司或學校帳號」
   → 這句仍成立（Microsoft Learn Developer Plan FAQ：Can I sign up with my personal account? No）。
   → 但同頁寫明 2026-11-15 起：註冊不再自動建立開發環境、每人只能建一個 managed developer environment，unmanaged 開發環境已淘汰；文章寫於 11-12。
   → 來源：https://learn.microsoft.com/en-us/power-platform/developer/plan（updated 2026-10-29）
   建議修法：句末補「2026-11-15 起每人只能建一個受管理的開發環境」，或留給第 3 篇與第 7 篇補，導讀維持一句即可。

🟡 Unverifiable
3. 「前兩個分別綁 Google Workspace 和 Microsoft 365，企業最常已經有授權」
   → 找不到台灣企業辦公套件普及率的一手統計；搜到的市占數字都出自廠商或代理商部落格，沒有原始調查。
   建議修法：縮回「很多公司已經有其中一套授權」，刪「最常」。

🔵 Misframed（輕微）
4. 客戶故事「奧克拉荷馬市消防局以 15 個 Power Apps 處理檢查、紀錄與審核」
   → 數字與內容正確（Microsoft Customer Stories：15 Power Apps integrated into SharePoint and Teams）。
   → 但同頁寫明是顧問公司 AgreeYa Solutions 建的，不是員工自己做；放在「自己動手做」的系列裡，讀者會以為是第一線自建。
   建議修法：改成「由顧問公司 AgreeYa 為奧克拉荷馬市消防局建了 15 個 Power Apps」。

🟢 Confirmed
5. AppSheet「原型免費、最多邀請 10 位測試使用者」✓ about.appsheet.com/pricing
6. Power Apps「資料可放 Dataverse，也能連 SharePoint、Microsoft 365」✓ Microsoft Learn What is Power Apps（updated 2026-12-01）
7. Airtable「資料放在 base，用 Interface Designer 做介面」✓ airtable.com/platform/interface-designer
8. AppSheet Customers：Kentucky Power、New Incentives ✓ about.appsheet.com/customers
9. Globe Telecom「第一線員工處理客戶需求與追蹤庫存」✓ Google Workspace blog
10. Catapult Sports「把 NetSuite 資料放進 Google Sheets，用 Glide 做成內部 CRM」✓ glideapps.com/customers/catapult-sports（此案例屬 Glide Classic 時期，若第 1 點改成 GlideOS，宜在案例旁註明）
11. 「Power Apps 免費開發者方案只接受公司或學校帳號，所以第 3 篇改用 Airtable」✓（同第 2 點來源）

作者實測／判斷，不做外部查證：開頭「半天就能做出第一版」、三個原則、六維度與固定結構。

範圍聲明：本次只檢查了文中已提出的 11 條宣告，未評估文章對主題的覆蓋是否完整（例如未涵蓋台灣本地工具，交 post-review）。
下一步（未完成前不能 commit）：post-review、post-polish。
```

## post-review

審查日期：2026-12-06。機械檢查：完整 `pnpm verify` 綠（Node 24）；`check:links` 12 個外部連結 0 壞；`check:tw` 0 blocking；register-scan 長句 1 句（開頭 64 字）、其餘 0；phrase-ledger 0。各節字數：為什麼按任務分 1,057／三原則 416／工具 989／六維度 681／固定結構 561／篇目 1,021／參考資料 1,684。

```
🔴 必修
- 工具表 Glide 列（「要比哪些工具」）：見 post-verify 第 1 點，GlideOS 與 Glide Classic 規則混用，連結頁已不支持該句。

🟡 建議修
- 選案偏誤沒寫（「要比哪些工具」後）：四個都是美國廠商，未涵蓋台灣本地 Ragic、Lark Base 與開源自架；research-selection 要求偏誤寫在導讀。建議在挑選理由後加一段兩三句：沒選哪些、為什麼、讀者若已在用 Ragic／Lark 可以怎麼對照本系列的六個維度。
- 台灣讀者位置（「要比哪些工具」挑選理由）：「企業最常已經有授權」沒有台灣資料支撐（post-verify 第 3 點）；改成「很多公司已經有其中一套」即可，不必補數字。
- inline 來源（篇目表下一句）：「Power Apps 的免費開發者方案只接受公司或學校帳號」沒有連結；補 Microsoft Learn Developer Plan 連結。
- 客戶故事（參考資料）：OKCFD 是顧問公司建的，見 post-verify 第 4 點。

🟢 可選
- 開頭第一句 64 字，可拆成兩句。
- 「篇目」可以加一張六格流程圖表示弧線（AppSheet → Airtable → Glide ×2 → Glide＋Omni → 總比較），但表格已經清楚，不強求。
```

覆蓋（6.5）：四個工具各有一句定位與官方連結，六維度與固定結構齊全；前三段讀者知道系列在做什麼。文體（6.55）：系列導讀，介紹類章節占主體，沒有評測段落，一致。tldr：資訊型，寫出五種任務與四個工具，遮掉正文可判斷要不要讀。

## 修正（post-update，2026-12-06，使用者同意 post-verify／post-review 建議全修）

- Glide 列改寫為 GlideOS，連結改 glideapps.com/pricing 與 Introducing GlideOS；刪 Glide Classic 的 25,000 列與 Maker。
- 「企業最常已經有授權」改「很多公司已經有其中一套授權」。
- 新增選案偏誤段：美國廠商、未涵蓋 Ragic、Lark Base、Baserow（Baserow 首頁讀過：開源、MIT、可自架；Lark 官方頁為動態載入讀不到，只寫「Lark 內建的多維表格」不附連結；Ragic 寫成「台灣讀者可能也在考慮」，不宣稱使用量）。
- 開發者方案句補 Microsoft Learn inline 連結。
- 參考資料：OKCFD 註明顧問公司 AgreeYa；換掉 Glide Google Sheets 頁，補 GlideOS 定價、公告、Developer Plan、Ragic、Baserow。
- 中英同步，各加 `## 更新紀錄`。2026-11-15 開發者方案變更只寫在第 7 篇與（之後的）第 3 篇，導讀維持一句。

## post-polish

檔位 standard、範圍 in-place（只看改動段與全文氣口，不刪內容）。register-scan（改後）：長句 0、但書 0/20 段、引述 0、數字密度 0 段、姓名主詞 0、模板化轉折 0、一般英文術語 0；phrase-ledger 0。

保真回讀：開頭、工具表、新增偏誤段、篇目註記從頭讀一次。四問：開頭不是英文摘要（從超商、LINE、Excel 開場）；英文只剩產品名與方案名；沒有稽核 memo 語氣；章節標題單獨讀像台灣文章。無需再改。字數變化：+約 180 字（新增偏誤段），沒有刪內容。

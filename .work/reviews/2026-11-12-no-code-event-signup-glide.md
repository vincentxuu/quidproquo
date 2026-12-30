# 審稿紀錄：無程式碼工具實戰 order 4 報名與名單 × Glide

文章：`src/content/posts/product/2026-11-12-no-code-event-signup-glide{,-en}.md`
系列規劃：`.work/series-plans/no-code-tools-in-practice.md`；研究筆記：`.work/research/no-code-tools-in-practice/research-note.md`

## post-verify

查核日期：2026-12-06。工具：Keenable 找候選、pi `fetch_content` 讀全文（Groundlane 直接 HTTP 回 `invalid_token`）。

```
post-verify report: 2026-11-12-no-code-event-signup-glide
─────────────────────────

🔵 Misframed
1. 「資料存在哪裡」末句「官方說明連 Google Sheets 的 App 上限是 25,000 列，同步功能從付費方案起才有，見整合頁」
   → 25,000 列與 Maker 起才有 Sheets Sync 是 Glide Classic 規則（glideapps.com/classic/pricing）；本篇實測的是 GlideOS。
   → 連結的整合頁現在是 GlideOS 介紹：「Choose Google Sheets under Connect integrations, sign in to Google and pick your sheet.」頁上沒有列數或方案。
   建議修法：改成「GlideOS 也能在 Connect 的整合裡選 Google Sheets 接上試算表（整合頁），這次沒有實測」。

2. 成本段「每月固定價，不是每人計價」
   → 同第 7 篇：App 使用者（guests）不計費，但建置者有上限、Pro 依成員數分級，且各方案另有 credits 用量（glideapps.com/pricing、FAQ）。
   建議修法：改「月費起價，App 使用者不另計費；AI 建置另耗 credits」。

3. tldr「免費方案不能發布，正式上線最低每月 25 美元」
   → 正文寫「報名表要讓不特定的人填，需要公開 App，從 Plus 方案開始」（每月 50 美元），定價頁 Publish public apps: Unlock with Plus。tldr 把「最低 25」套到本篇的公開報名情境，放大了。
   建議修法：「公開報名表要 Plus 方案，每月 50 美元起」。

🟡 Unverifiable
4. 方案表 Plus「版本歷史」：目前定價頁沒有列版本歷史（Pro 有 24 小時資料備份）。2026-11-12 介面截圖未保存，無法回查。
   建議修法：刪「版本歷史」。

🔵 Misframed（輕微）
5. TEDxLisboa 案例：數字正確（620 attendees logged on、3 days development time、全員志工、QR code 安裝、可傳訊息給講者與志工；glideapps.com/customers/tedx-lisboa）。但這是 2023 年的活動，用的是當時的 Glide（現稱 Glide Classic），且由 IT 負責人與網頁工程師一起做。
   建議修法：補「2023 年、當時的 Glide（現在的 Glide Classic）」。

🟢 Confirmed
6. 「新版 Glide（官方叫 GlideOS）」✓ Introducing GlideOS
7. 方案表 Basic「100 credits、2 個已發布 App、10 個專案、1 個 workflow」✓ glideapps.com/pricing
8. Plus「250 credits、可發布公開 App、5 個 App、5 個 workflow」✓；Pro「500 credits、5 位成員、無限 App 與 workflow、每日備份（24h）」✓
9. 「免費方案不能發布」✓（Published Apps Free 0）

作者實測，不做外部查證：1.5 分鐘產出、四頁內容、名額扣減與額滿、出席率、欄名改英文、不回寫 Excel、Connect 唯讀／可讀寫連線。

範圍聲明：本次只檢查了文中已提出的 9 條宣告，未評估覆蓋是否完整。
下一步（未完成前不能 commit）：post-review、post-polish。
```

## post-review

機械檢查：`check:links` 5 個 0 壞；`check:tw` 0；register-scan 長句 3、但書 1/20、模板化轉折 0、英文術語 0；phrase-ledger 0。各節：情境 550／做法 2,268／卡在哪 679／成本 762／公開案例 483／適合誰 517。

```
🔴 必修
- tldr 價格放大（post-verify 第 3 點）：衍生內容比正文說得強，屬 4.5 衍生內容一致性問題。

🟡 建議修
- 成本段「每月固定價」與 Google Sheets 句（post-verify 第 1、2 點）。
- 卡在哪表第二列「從 Google Sheets 起手」：改成 GlideOS 的 Connect 整合，與正文一致。
- 公開案例：補年份與 Glide Classic（post-verify 第 5 點）。

🟢 可選
- 「如果團隊習慣在試算表裡看名單」一句 72 字，可拆。
```

文體：guide，做法占主體，一致。台灣讀者位置：開頭從 Google 表單加紙本簽到起手，是台灣社群常見組合。

## 修正（post-update，2026-12-06，使用者同意第二批 5 點全修）

- tldr 改「公開報名表要 Plus 方案，每月 50 美元起」。
- 「資料存在哪裡」Google Sheets 句改成 GlideOS 的 Connect 整合（整合頁原文：Choose Google Sheets under Connect integrations），註明未實測；刪 Glide Classic 的 25,000 列。「卡在哪」第二列同步改。
- 成本段刪「每月固定價，不是每人計價」，改成 App 使用者不另計費、AI 另耗 credits；表頭補 2026-12-06 對過定價頁；Plus 列刪「版本歷史」。
- TEDxLisboa 補「2023 年、當時的 Glide（現在的 Glide Classic）」，後半句補主詞「參加者」。
- 參考資料補 Introducing GlideOS；中英同步，各加 `## 更新紀錄`。

## post-polish

檔位 standard、範圍 in-place。register-scan（改後）：長句 1 句（「適合誰」69 字，列表項，保留）、其餘 0；phrase-ledger 0。保真回讀：tldr、資料存在哪裡、成本、公開案例四段重讀，語氣與前後一致，英文只剩產品名、方案名與 credits。沒有刪內容。

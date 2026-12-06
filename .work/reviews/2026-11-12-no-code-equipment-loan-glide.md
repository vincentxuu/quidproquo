# 審稿紀錄：無程式碼工具實戰 order 5 庫存與資產 × Glide

文章：`src/content/posts/product/2026-11-12-no-code-equipment-loan-glide{,-en}.md`
系列規劃：`.work/series-plans/no-code-tools-in-practice.md`；研究筆記：`.work/research/no-code-tools-in-practice/research-note.md`

## post-verify

查核日期：2026-12-06。工具同第 4 篇。

```
post-verify report: 2026-11-12-no-code-equipment-loan-glide
─────────────────────────

🔵 Misframed
1. 成本段「方案與上一篇相同（2026-11-12 介面顯示，每月固定價）」
   → 同第 4、7 篇：不是固定價，另有 credits；建置者人數有上限（Basic 2 人）。
   建議修法：改「月費起價，另有 AI credits 用量」。

🔵 Misframed（輕微）
2. Shelf Engine 案例：數字與內容正確（25-person field sales team、track inventory、check-in/check-out tool and route map、built with Glide and Google Sheets、approximately $50,000；glideapps.com/customers/shelf-engine）。但這是 Glide Classic 時期的案例。
   建議修法：補「用的是當時的 Glide（現在的 Glide Classic）」。

🟢 Confirmed
3. 「Basic 25 美元、Plus 50 美元、Pro 125 美元」✓ glideapps.com/pricing
4. 「Basic 的『個人與團隊 App』就夠」✓（Unlock with Basic: Publish personal and team apps；Basic 含 2 team members、unlimited guests）
5. 「免費方案不能發布」✓
6. 「幫超市做訂貨預測的 Shelf Engine」✓（intelligent order management for grocers）

作者實測，不做外部查證：條碼帶出、借還狀態、逾期 5 件、AI 自測回報、歸還卡片沒反應、預覽重新載入、新對話併進舊專案。

範圍聲明：本次只檢查了文中已提出的 6 條宣告，未評估覆蓋是否完整。
下一步（未完成前不能 commit）：post-review、post-polish。
```

## post-review

機械檢查：`check:links` 4 個 0 壞；`check:tw` 0；register-scan 長句 4、但書 1/18、數字密度 3 段（測試資料描述，屬實測必要）、模板化轉折 0；phrase-ledger 0。各節：情境 543／做法 1,909／卡在哪 841／成本 478／公開案例 568／適合誰 606。

```
🟡 建議修
- 成本段「每月固定價」（post-verify 第 1 點）。
- 公開案例補 Glide Classic（post-verify 第 2 點）。
- 「適合誰」第二點「Glide 匯入後不回寫 Excel」：與第 4 篇一致，保留；可補「GlideOS 能用 Connect 接 Google Sheets，未實測」讓讀者知道替代路線。

🟢 可選
- 成本段數字密度 6 個（日期＋三個價格），可把日期移到句末括號。
```

文體：guide，做法占主體，一致。台灣讀者位置：社團、學校系所、攝影或活動公司的器材借用，是台灣常見情境。

## 修正（post-update，2026-12-06，使用者同意第二批 5 點全修）

- 成本段刪「2026-11-12 介面顯示，每月固定價」，改成「起價、App 使用者不另計費、AI 另耗 credits」，標 2026-12-06 核對。
- Shelf Engine 補「當時的 Glide（現在的 Glide Classic）」。
- 中英同步，各加 `## 更新紀錄`。

## post-polish

檔位 standard、範圍 in-place。register-scan（改後第一次）：Shelf Engine 句因補註變 86 字 → 拆成兩句。其餘長句 3 句（74、60、73 字，分散在三段，低於密度門檻，保留）；數字密度段落為測試資料描述，保留。phrase-ledger 0。保真回讀成本、公開案例兩段，與第 4 篇用語一致。沒有刪內容。

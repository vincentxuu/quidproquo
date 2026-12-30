# 審稿紀錄：無程式碼工具實戰 order 6 巡檢與稽核 × Glide 與 Airtable Omni

文章：`src/content/posts/product/2026-11-12-no-code-inspection-glide-airtable{,-en}.md`
系列規劃：`.work/series-plans/no-code-tools-in-practice.md`；研究筆記：`.work/research/no-code-tools-in-practice/research-note.md`

## post-verify

查核日期：2026-12-06。工具同第 4 篇。

```
post-verify report: 2026-11-12-no-code-inspection-glide-airtable
─────────────────────────

🔵 Misframed（輕微）
1. Champion Industries 案例：數字與內容正確（North Carolina、provides and maintains commercial dishwashers、replace pen-and-paper testing checklist、serial number、tests stored for technicians、370+ machines tested、$120k saved compared to traditional development；glideapps.com/customers/champion-industries）。但這是 Glide Classic 時期的案例。
   建議修法：補「用的是當時的 Glide（現在的 Glide Classic）」。

🟢 Confirmed
2. Omni 改用寫程式的自訂元件 ✓ support.airtable.com AI-generated interface elements（Omni 產生程式碼元件，可下載或編輯原始碼；所有方案可用）
3. Airtable 免費「每個 base 1,000 筆、每人每月 500 AI credits」✓ Airtable plans overview
4. 「一年約 1,250 筆」✓ 每週 24 筆 × 52 週 = 1,248
5. Glide「免費能建、能預覽，不能發布；Basic 每月 25 美元起」✓ glideapps.com/pricing（寫「起」，沒有說固定價）
6. 「介面發布後只給 base 協作者」作者實測；與第 3 篇一致。

作者實測，不做外部查證：兩邊產出、逐項實測、同日兩次點檢被合併、Omni 的 Approve／Deny、AI credits 顯示 500 available、Toast 蓋住導覽。

範圍聲明：本次只檢查了文中已提出的 6 條宣告，未評估覆蓋是否完整。
下一步（未完成前不能 commit）：post-review、post-polish。
```

## post-review

機械檢查：`check:links` 8 個 0 壞；`check:tw` 0；register-scan 長句 3、但書 3/29、數字密度 5 段（測試資料與成本）、模板化轉折 0、英文術語 2；phrase-ledger 0。各節：情境 699／做法 1,837／逐項實測 1,114／共同錯誤 666／卡在哪 689／成本 574／公開案例 623／適合誰 527。

```
🟡 建議修
- 公開案例補 Glide Classic（post-verify 第 1 點）。
- 成本 Glide 一句補「另有 AI credits 用量」，與第 4、5、7 篇一致（系列同步）。

🟢 可選
- 公開案例第一句 83 字，可拆成兩句。
```

文體：guide，做法＋逐項實測占主體，一致。「兩邊犯了同一個錯」一節是全系列最有價值的發現，第 7 篇有承接。

## 修正（post-update，2026-12-06，使用者同意第二批 5 點全修）

- 成本 Glide 一句補「AI 建置與工作流程另耗 credits」，標 2026-12-06 核對（系列同步）。
- Champion Industries 補「當時的 Glide（現在的 Glide Classic）」，並把原本 83 字的長句在冒號處拆成兩句（post-review 🟢）。
- 中英同步，各加 `## 更新紀錄`。

## post-polish

檔位 standard、範圍 in-place。register-scan（改後）：長句 3 句（64、65、61 字，分散）、但書 3/29（10%）、模板化轉折 0、一般英文術語 3（Omni、Interfaces、Approve／Deny 為官方 UI 標籤，保留）；phrase-ledger 0。保真回讀成本與公開案例，語氣一致。沒有刪內容。

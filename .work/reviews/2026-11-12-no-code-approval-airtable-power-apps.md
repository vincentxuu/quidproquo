# 審稿紀錄：無程式碼工具實戰 order 3 申請與審核 × Airtable，對照 Power Apps

文章：`src/content/posts/product/2026-11-12-no-code-approval-airtable-power-apps{,-en}.md`
系列規劃：`.work/series-plans/no-code-tools-in-practice.md`；研究筆記：`.work/research/no-code-tools-in-practice/research-note.md`

## post-verify

查核日期：2026-12-06。工具同第 2 篇。

```
post-verify report: 2026-11-12-no-code-approval-airtable-power-apps
─────────────────────────

🟡 來源自身不一致
1. 「Power Automate 的 approvals 有四種類型：所有人都要核准、第一個回應即生效，以及兩種自訂選項的版本」
   → Microsoft Learn「Get started with Power Automate approvals」正文寫「There are four approval types you can use」，但同一張表列了五列，第五列是 Sequential approval（依序審核：一次問一位，前一位回應後才送下一位）。
   → 兩邊都列出：正文說四種，表格有五列。依序審核正是本篇結論說的「多層簽核」。
   建議修法：改成「官方列出的類型包括…，以及依序審核（Sequential approval）：一次送一位核准者，前一位回應後才往下送」。

🟠 Outdated
2. 「開發者方案只接受由 Microsoft Entra ID 管理的公司或學校帳號，個人帳號無法申請」
   → 仍成立；2026-11-15 起註冊不再自動建立開發環境、每人只能建一個 managed developer environment（Microsoft Learn Developer Plan FAQ）。
   建議修法：補一句。

🟡 細節不足
3. 成本表 Business「每人每月 45 美元」
   → 年繳價；月繳 54 美元；Business 要公司網域信箱，Gmail 不能升級（Airtable plans overview）。
   建議修法：補「年繳；月繳 54」「要用公司網域信箱」，與第 7 篇一致。

🔵 Misframed（輕微）
4. OKCFD 案例：數字正確（15 Power Apps、SharePoint 與 Teams、Power BI、40% reduction in manual tasks），但同頁寫明由顧問公司 AgreeYa Solutions 建置。
   建議修法：補「由顧問公司 AgreeYa 建置」，與導讀一致。

🟢 Confirmed
5. 按鈕顯示條件要 Business ✓ support Using buttons in interfaces（Visibility Rules: Enterprise Scale and Business plans only）
6. 按鈕動作 Update record ✓ 同頁
7. Free：每個 base 1,000 筆、附件 1GB、每月 100 次自動化、每人每月 500 AI credits ✓ Airtable plans overview（自動化為每個 workspace；附件為每個 base）
8. Business：每個 base 125,000 筆、每月 100,000 次自動化、每人每月 20,000 AI credits、唯讀使用者不計費 ✓ 同頁
9. Team 14 天試用、每人每月 20 美元 ✓（年繳 20、月繳 24）
10. Field Agents 存在、會消耗 AI credits ✓ Omni 說明（Use Field Agents to run configured AI tasks on records）
11. 「Analyze attachment … 等於 AppSheet 要 Enterprise Plus 才有的照片辨識」✓ AppSheet Help 16106353
12. Approvals in Microsoft Teams 可從聊天、頻道或 Approvals App 發起 ✓ Microsoft Learn
13. 「免費方案每月有 100 次執行額度」✓（同第 7 點）

作者實測，不做外部查證：Paste data 自動判斷型別、Link 與 Lookup 提示、AI 公式、看板與按鈕操作、按鈕日期只能固定值、拖曳無作用、推銷視窗、儀表板數字。

範圍聲明：本次只檢查了文中已提出的 13 條宣告，未評估覆蓋是否完整。
下一步（未完成前不能 commit）：post-review、post-polish。
```

## post-review

機械檢查：`check:links` 8 個 0 壞；`check:tw` 0；register-scan 長句 2、其餘 0；phrase-ledger 0。各節：情境 542／做法 2,829／卡在哪 947／成本 728／AI 619／Power Apps 對照 1,451／適合誰 514。

```
🟡 建議修
- Power Automate 審核類型（post-verify 第 1 點）：補依序審核，讓「多層簽核選 Power Apps」的建議有具體依據。
- 開發者方案變更、Airtable 年繳與公司網域、OKCFD 顧問建置（post-verify 第 2–4 點），與第 1、7 篇一致（系列同步）。

🟢 可選
- 「兩張表」那句 71 字，括號裡的欄位清單可改成條列。
```

文體：guide，做法占主體，Power Apps 對照標明未實測，範圍清楚。台灣讀者位置：3 據點門市設備報修、LINE 追進度，是台灣常見情境。

## 修正（post-update，2026-12-06，使用者同意第三批 1–6 點全修）

- 成本表 Business 補「年繳；月繳 54」「要用公司網域信箱」。
- Power Apps 對照：開發者方案補 2026-11-15 變更；審核類型補依序審核（官方正文寫四種、表格列五種，兩者並列記錄於 post-verify）；OKCFD 補「顧問公司 AgreeYa」。
- 中英同步，各加 `## 更新紀錄`。

## post-polish

檔位 standard、範圍 in-place。register-scan（改後，UTF-8 計數）：長句 6 句，其中審核類型一句因補依序審核變 89 字 → 已在「依序審核」後斷句；其餘為原文列表項與欄位清單，分散，保留；但書 3/34；模板化轉折 0；phrase-ledger 0。保真回讀 Power Apps 對照一節與成本表，語氣一致。沒有刪內容。

---
name: daily-digest-audit
description: "Weekly routine: randomly sample 10 signals from the past 7 days, independently verify each against primary sources, and record the factual error rate by error type in .work/signal-audit/. Runs before daily-digest-weekly. Use when user says 抽查 signals / 日報錯誤率 / audit signals."
---

# daily-digest-audit

每週抽 10 則 signals，**獨立**對照一手來源查證，記下錯誤率與錯誤類型。目的是量出日報實際寫錯多少、錯在哪一類，讓流程改動有數據可以驗證。**輸出是紀錄，不是文章，不改 signals 也不改已發佈內容。**

**不要使用 Agent tool / subagent。** 所有查證在主 session 做，可以同一則訊息平行發多個 Groundlane 呼叫。

## 執行流程

```bash
# Step 1: 準備
git checkout main 2>/dev/null || git checkout origin/main
git pull origin main
TODAY=$(TZ=Asia/Taipei date +%Y-%m-%d)
END=$(TZ=Asia/Taipei date -d "${TODAY} -1 day" +%Y-%m-%d 2>/dev/null || TZ=Asia/Taipei date -v-1d +%Y-%m-%d)

# Step 2: 冪等檢查
[ -f ".work/signal-audit/${END}.result.json" ] && echo "已抽查" && exit 0

# Step 3: 抽樣（固定種子，同一個 END 永遠抽到同一批）
node scripts/signal-audit.mjs sample --end "${END}"
cat ".work/signal-audit/${END}.sample.json"

# Step 4: 逐則查證（見下方），寫 .work/signal-audit/${END}.result.json
# Step 5: 檢查格式，0 問題才繼續
node scripts/signal-audit.mjs validate --end "${END}"
# Step 6: 寫摘要 .work/signal-audit/${END}.md（見下方）
# Step 7: 提交
git add ".work/signal-audit/${END}.sample.json" ".work/signal-audit/${END}.result.json" ".work/signal-audit/${END}.md"
git commit -m "chore(daily): signal audit ${END}" -- ".work/signal-audit/${END}.sample.json" ".work/signal-audit/${END}.result.json" ".work/signal-audit/${END}.md"
git push origin HEAD:main || { git pull --rebase origin main && git push origin HEAD:main; }
```

搜尋與抓取工具照 `.agents/skills/daily-digest-common/SKILL.md` 的 fallback 鏈（Groundlane 優先），降級時寫進摘要的「方法與限制」。

## 獨立性

查證者只看抽樣檔給的欄位（標題、摘要、主來源、日期）。**判定之前不要讀**當天的 daily-log、`.work/competitor-feeds/` 比對報告、signals JSON 的 `crossValidated` 或佐證欄位、已發佈的日報。那些是原本流程的判斷，先讀會被帶著走。參考源（17 個競品）也不能當證據。

## 逐則查證

對每一則：

1. 打開 `sourceUrl`，看它是不是一手來源（發佈方自己的網站、監管機關、論文、有編輯台的原始報導）。記在 `primarySource`。
2. 不論主來源是什麼，**自己去找一手來源**：發佈類找官方公告；募資找公司新聞稿或主流媒體原始報導；法規找監管機關文件；資安找揭露者原文或 CVE。
3. 把標題和摘要裡的每個具體主張（事件、日期、數字、狀態）和一手來源逐一對照，給一個判定：

| verdict | 意思 |
|---|---|
| `correct` | 主張都和一手來源一致 |
| `wrong-date` | 事件日期錯，或把報導日當事件日 |
| `wrong-number` | 金額、參數、分數、價格等數字錯 |
| `overstated` | 誇大：預覽寫成上線、洽談寫成成交、傳聞寫成確定、局部寫成全面 |
| `wrong-fact` | 其他事實錯誤：主體錯、功能錯、因果錯 |
| `stale` | 舊聞當新聞：事件發生在訊號日期 7 天以前 |
| `unverifiable` | 找不到一手來源，也找不到有編輯台的原始報導 |

一則有多個問題時，選最嚴重的（`wrong-fact` > `overstated` > `wrong-number` > `wrong-date` > `stale`），其餘寫進 note。

`result.json` 格式：

```json
{
  "end": "2026-12-10",
  "auditedAt": "2026-12-11T02:00:00Z",
  "items": [
    {
      "key": "2026-12-06/sig-005",
      "verdict": "wrong-number",
      "primarySource": false,
      "evidenceUrl": "https://ai.google.dev/gemini-api/docs/pricing",
      "note": "signal 寫價格雙倍；官方價格頁 input 從 $1.25 調到 $2.00，是 1.6 倍"
    }
  ]
}
```

- `evidenceUrl`：判定所依據的一手來源。`unverifiable` 可以省略。
- `note`：判定不是 `correct` 時必填，寫出 signal 怎麼說、一手來源怎麼說。`unverifiable` 寫查了哪些地方。

## 摘要 `.work/signal-audit/${END}.md`

```markdown
# Signals 抽查 {END 往前 7 天}～{END}

{validate 印出的一行結果}

| key | 標題 | 判定 | 主來源一手 | 說明 |
|---|---|---|---|---|

## 近幾週趨勢
{貼上 node scripts/signal-audit.mjs summary 的輸出}

## 觀察
{兩三句：本週錯誤集中在哪一類、和主來源非一手是否有關。只寫看得到的，不推測原因。}

## 方法與限制
{抽樣數、缺哪幾天的 signals、工具降級、哪些則只查到二手來源}
```

## 品質檢查

- [ ] 10 則都有判定，`validate` 0 問題
- [ ] 每個非 `correct` 判定都有一手來源連結（`unverifiable` 除外）和 note
- [ ] 判定前沒有讀 daily-log、比對報告、佐證欄位
- [ ] 沒有修改 signals JSON 或任何已發佈文章（發現的錯誤只記錄，由月報「我們寫錯的」處理）
- [ ] commit 只含 `.work/signal-audit/${END}.*` 三個檔

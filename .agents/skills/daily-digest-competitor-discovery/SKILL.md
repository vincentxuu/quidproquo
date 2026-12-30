---
name: daily-digest-competitor-discovery
description: "Monthly routine: look for new AI daily/newsletter sources that the daily competitor-feeds comparison does not cover yet, check each one, and write a candidate report for a human to approve. Does not edit the feed list. Use when user says 競品盤點 / 新競品 / competitor discovery."
---

# daily-digest-competitor-discovery

每月盤點一次：有沒有新出現、值得加進每日參考源比對（`scripts/config/competitor-feeds.json`）的 AI 日報或電子報。**輸出是候選報告，不改 feed 清單、不改日報。** 要不要加由人決定。

為什麼每月：每日比對只盯已知的 17 個參考源，新競品不會自己出現。週報的「常見未分級來源」會先把常被 signals 引用的新網域抄進 daily-log 的「競品候選」段，這裡每月把這些候選加上主動搜尋一起看。

**不要使用 Agent tool / subagent。** 搜尋與抓取工具照 `.agents/skills/daily-digest-common/SKILL.md` 的 fallback 鏈（Groundlane 優先）。

## 執行流程

```bash
# Step 1: 準備
git checkout main 2>/dev/null || git checkout origin/main
git pull origin main
TODAY=$(TZ=Asia/Taipei date +%Y-%m-%d)
MONTH=$(TZ=Asia/Taipei date -d "${TODAY:0:7}-01 -1 day" +%Y-%m 2>/dev/null || TZ=Asia/Taipei date -v1d -v-1d +%Y-%m)
OUT=".work/research/ai-daily-digest-competitors/discovery/${MONTH}.md"

# Step 2: 冪等檢查
[ -f "$OUT" ] && echo "已盤點 ${MONTH}" && exit 0

# Step 3: 收集被動候選（週報抄進 daily-log 的）
grep -rh "競品候選" .work/daily-log/${MONTH}-*/ 2>/dev/null | sort -u
# Step 4: 主動搜尋（見下方），Step 5: 逐個檢查，Step 6: 寫 $OUT
# Step 7: 提交
git add "$OUT"
git commit -m "chore(daily): 競品盤點 ${MONTH}" -- "$OUT"
git push origin HEAD:main || { git pull --rebase origin main && git push origin HEAD:main; }
```

## 母群與排除

沿用 `.work/research/ai-daily-digest-competitors/README.md` 的定義：每日或每個工作日更新、以 AI 產業／技術新聞為主的公開彙整（電子報、網站日報、自動化 digest）。排除純論文清單、單一公司 blog、個人社群帳號。

已知的不用重查：`scripts/config/competitor-feeds.json` 已收的，以及 `scan-*.md` 已經判過「不收」的（除非這次有新證據，例如之前沒 RSS 現在有了）。

## Step 4：主動搜尋

依 `matrix.md` 的語言地區各搜一輪，總共不超過 20 次搜尋：繁中、簡中、英文、日文、韓文、歐洲、其他地區（中東、非洲、印度、東南亞、拉美）。查詢要具體，例如「AI 日報 2026 新創刊」「AI newsletter launched 2026 daily」「AIニュース 毎日 まとめ 2026」。優先找 `matrix.md` 標了缺口的格子。

## Step 5：逐個檢查

每個候選都要實際打開首頁與最近一期，記下：

| 欄位 | 怎麼判 |
|---|---|
| 更新頻率 | 最近 7 天有幾期；少於 3 期不算日報 |
| 內容 | 以 AI 產業／技術新聞為主，還是教學、行銷、單一公司 |
| 連回一手 | 條目有沒有附原始來源連結 |
| 可收集 | 有沒有 RSS／Atom、JSON API 或穩定封存頁；實際抓一次 feed 確認 |
| 補哪個缺口 | 對照 `matrix.md`，是新語言地區、還是跟現有參考源重疊 |

判定：**建議加入**（日更、AI 為主、可機器收集、補到缺口或比現有同區的更好）／**觀察**（條件差一項，下個月再看）／**不收**（寫理由）。沒打開過的不能判。

## Step 6：報告格式

```markdown
# 競品盤點 YYYY-MM

被動候選 N 個（來自週報）、主動搜尋 M 次，打開 K 個。

## 建議加入
| 名稱 | 網址 | 語言地區 | 頻率 | feed 網址（實測） | 補的缺口 | 理由 |

## 觀察
| 名稱 | 網址 | 差在哪 |

## 不收
| 名稱 | 網址 | 理由 |

## 方法與限制
搜尋詞、工具降級、沒打開成功的頁面。
```

沒有任何建議加入時照樣寫報告，結論寫「本月無新增建議」。最後的回覆列出「建議加入」的名稱與理由，讓人決定要不要改 `competitor-feeds.json`。

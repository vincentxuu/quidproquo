# daily-digest-signals 2026-12-27

- 收錄 3 則（<10）。原因分兩類：
  - 工具降級（要修）：Groundlane MCP 需重新登入（connector 被拒）、直接 HTTP 回 401 → 改用 Keenable keyless 搜尋 + curl 直讀。第二層約 75 個官方 blog 列表頁沒有逐一抓（只做 Keenable 搜尋 20 組：廣域 9、區域 8、社群 3 內的 HN/Reddit 查詢，與參考源快照發現的候選驗證），覆蓋面比正常日窄。
  - 查過了、今天合格的就這些：多數候選的事件日在 12-21~12-24（Opus 5.6 AA 頁 12-21、OpenAI EIM-1 12-23、Tencent Youtu 12-24、Ling-3.3-flash HF 12-24、Docker Sandboxes 12-01、Kiro Crew CVE 12-16），超出 48h 窗或已在 12-26 收過。
- toolDegradation: groundlane 401/需登入 → keenable keyless + curl；`gh api` 對 inclusionAI 等非授權 repo 回 403，GitHub release 日期無法讀。
- 捨棄：Ling-Harness（GitHub release 日期讀不到，repo 建立 12-23，疑為 12-24 發佈，不確定就不收）。
- competitor-feeds：17/17 來源可連線。compare 無「先重查」；23 個漏報候選多為舊聞或非 agent 生態（醫療建議研究、Meta 新聞授權），未補。
- source-dates：DeepSeek 頁面內文標 2026-12-25；China data rules（Bloomberg 403）無法驗證頁面日期，Search 結果顯示 12-26。
- sig-003（China 資料規則）主來源 Bloomberg 轉述央視，未取得央視／國家數據局原文。
- 區域矩陣 8 組皆已查；東亞（Korea/Japan 的 Muse/Naver 等）事件日 12-14~12-16 超窗，南亞 MeitY 已在 12-26 收，其餘區域無 48h 內合格事件。

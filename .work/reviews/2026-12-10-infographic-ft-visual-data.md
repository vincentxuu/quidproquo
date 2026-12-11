# 審稿紀錄：infographic-ft-visual-data（order 39，組織篇）

檔案：src/content/posts/design/2026-12-10-infographic-ft-visual-data.md、-en.md
日期：2026-12-11
查證紀錄：.work/infographic-ft-visual-data/evidence.md（36 條主張逐條對來源）

## post-verify

- 抽出 36 條主張（人員與日期、團隊規模、海報內容與授權、語言版本、專欄日期與 UNESCO 七步、COVID 改版、repo 中繼資料、五篇研究、對數座標雙方說法）。
- 一手來源全部打開：海報 PDF（英／繁中／學校版，pdftotext）、兩個 README、gh api commits、Smith 2016 與 2017 專欄全文、FT 影片逐字稿、Eye 2021、FT Professional Q&A、GIJN 2025、Pew 2015、PMC 摘要。工具降級：Groundlane 對 ft.com／GIJN／PMC 皆 403 或 challenge，改用 firecrawl_scrape 成功。
- 修正：
  - UNESCO 第 3 步原寫「每根條旁邊加數值」。下載改版終圖檢視後，原文 "simple text labels" 指的是軸上方的方向說明（往左男孩多、往右女孩多），不是逐條數值，中英與步驟表同步改。
  - 第 5 步補上兩種顏色的實際意義（女孩吃虧／男孩吃虧），其他一律灰，對照終圖。
  - Romano 期刊頁碼只確認首頁 1482，刪掉頁碼區間。
  - 「常被企業團隊當規範」沒有來源，改成可查證的「被做成 Tableau、Power BI 版」。
  - 「證據多來自英語讀者」原寫「目前沒有研究」，改成「上表實驗都沒測過中文讀者」（範圍可證）。
  - 「FT 讀者是財經讀者、比大眾熟對數軸」是推論，改成有出處的「團隊在財經資料上慣用對數座標（Eye 2021）」。
- 未採用：science-of-charts 互動測驗（原頁付費牆，只有 GIGAZINE／GIJN 二手描述）；2026 人事（與讀者問題無關）。
- 結論：Confirmed 34；本人自述 1（LinkedIn 到職日期）；依研究筆記範圍判定 1（九類分法沒有實驗比較）。

## post-review

- frontmatter：category design、type deep-dive、series order 39、tags 沿用既有（visualization, infographic, journalism, reading-guide）；tldr 純文字兩句，已從四句壓成兩句。
- 對象覆蓋：前三段交代 FT 是誰、公開了哪三樣、讀完能做什麼；團隊、人員、規模、內部規範未公開都有寫。範圍卡三項（公開規範、Chart Doctor、開源 repo）＋「哪些規則有證據」＋「讀完能套用改圖步驟」全部有對應節。
- 結構：H2 依讀者問題排（團隊→選圖→改圖→repo→證據→爭議→照抄前要知道→動手）；沒有固定標籤 H2。
- 站內連結：引用 6 篇已上線同系列（task-before-form、color-decisions、annotation-legends、conclusion-titles、borkin-memorability），篇名照抄 title 主標；同批未上線篇（編輯部規則、地圖）沒放連結也沒提。
- 證據表的 Borkin 列：冷讀指出「看得久≠先看」，判定原寫「先看標題有證據」，改成「標題最常被看有證據，閱讀順序沒有」，中英同步。
- 圖表使用：文章已有兩張表（證據對照、七步改圖）承擔比較與步驟；UNESCO 改圖前後對照因版權不能轉貼 FT 圖，改用文字逐步描述＋連原文。不另畫 SVG。
- 台灣讀者位置：開頭提繁中版海報與繁中書；地圖提醒用「各縣市每十萬人」舉例；動手節以週報、簡報、Excel 為情境。
- 檢查：check:references 本篇 0 錯（全站唯一 error 是別篇 kurzgesagt 缺 en 檔，非本篇）；check:tw 0 blocking；check:no-emoji 通過；check-process-leak 通過；pnpm lint 0。

## post-polish

- register-scan（zh）：長句由 14 句降到 8 句（約 6%，低於 10% 門檻），拆開開頭、團隊分工、九類譯名、README 引語、Graphic Continuum、表格讀法、對數座標問答等句子。
- 數字密度：團隊段原有 5 個數字，拆成兩段並去掉 OBE 年份；Chart Doctor 段拆成兩段。剩下 UNESCO 第 2 步（0.82、1.12、1）屬同一個主張的必要數值，保留。
- 模板化轉折：「與其…不如…」與 README 的「不是…而是…」改寫。
- 譯名：「意義點」改「比較基準」；「入學偏差」改「女孩入學機會比男孩差最多」；「累計確診檢驗陽性數」改「累計檢驗陽性數」；「起始值得為 0」（海報原譯）改成白話並補理由。
- 英文版同步上述所有改動；英文 register-scan 的長句計數以字元計，對英文不適用，人工通讀無超長句。

## 冷讀

使用者本次明確指示「不要派子 agent」，冷讀分兩次：

**自做冷讀**（只讀去掉 frontmatter 的正文）：
1. 對象：FT 視覺與資料新聞部（Smith 主管、Burn-Murdoch），公開 Visual Vocabulary 海報（2016 起）、Chart Doctor 專欄（2016–2019）、GitHub repo。答得出。
2. 說法 vs 證據：長條從 0、灰底強調、直接標註有實驗；多標註只有偏好證據；Z 形順序與九類分法沒有。對數座標 FT 與 Romano 答的是不同任務。答得出。
3. 讀完能做：七步改圖表＋拿新版找同事測。系列問題：多了一套「改圖順序」與「選圖先看關係」。答得出。
4. 規劃用語：無；中國用語：check:tw 0。

**獨立冷讀（codex exec）**：2026-12-11，去 frontmatter 與參考資料，只給中文正文，read-only sandbox、獨立空目錄，以「沒有設計背景的台灣工程師／PM」身分答五題。1–3 題都答得出（能說出對象、兩個證據落差、今晚拿週報「各專案逾期件數」照步驟改）。

codex 指出、已修正（中英同步）：
- 「這些東西免費、有繁中版」讓人以為專欄也有繁中、也免費 → 改成海報與 repo 免費、海報有繁中、專欄要註冊。
- 「離散差異」看不懂 → 第一次出現補例子。
- 「起始值得為 0」像錯字、沒講為什麼 → 改白話並補「讀者比長度」理由。
- 「面量圖」→ 補「各縣市每十萬人」例子。
- 「意義點」「入學偏差」「累計確診檢驗陽性數」翻譯腔 → 改寫。
- 「前三列／第四列／後兩列」像編排筆記 → 改成直接點名規則。
- 文末兩篇連結像內部清單 → 改成以讀者動機帶出（「想先決定週報標題要不要寫結論…」）。
- Borkin 只證明看得久，推不出先看 → 證據表判定改寫。
- 「兩版答案不同就算改好」判準太鬆 → 改成答案要與一開始寫下的那句話一致、理由指對地方。
- 會跳過「開源 repo」一節 → 壓縮成兩段，只留 README 延伸閱讀與「當參考書」的結論。

產出 AI Agent Arxiv Digest 2026-12-03（zh-TW + en），選入 3 篇：Execution-Bound Authorization for Delegated AI Agents（2612.00103，ICISC 2026）、Policy-Constrained Causal Repair for Tool-Using Agents（2612.00565）、Can Coding-Agent Leaderboards Tell Whether a Harness Advantage Is Model-Specific?（2612.00693）。今日主題：通過檢查不等於安全或可信。

例外與備註：

- toolDegradation：Semantic Scholar API 對三篇入選論文的引用查詢皆回 429（重試一次仍 429），citationVelocity 改記「發布 N 天，尚無引用資料」；Groundlane web_search/web_fetch 本身全程正常，未降級到 Keenable/You.com 以下。
- 2612.00565（PCCR）正文抓取：Groundlane `web_fetch`/`web_extract` 對該篇 arXiv HTML 與 PDF 連續回 OUTPUT_LIMIT（上游頁面過大），改用 Firecrawl `firecrawl_scrape`（PDF parser，前 6 頁）取得方法與實驗段落，取得足夠正文證據完成可信度判定。
- cs.AI `/list/new` 批次當日 151 篇新投稿，因量體過大改以 Q1-Q3 Groundlane web_search 做主題相關性採樣發現，未逐篇讀取標題；cs.MA `/list/new`（20 篇）全數讀完。
- 圖解：評估後無適合段落——三篇都是統計／形式化證明方法論論文，核心論點已用 14 欄編輯判斷表格與中階導讀呈現，手繪流程圖無法再簡化三篇的核心機制而不失真，故本次不畫圖。
- diagram-preview 未跑：本次無 diagram 區塊，不適用。
- `pnpm install --frozen-lockfile` 正常完成，無錯誤。
- Layer C 14 天回溯池中 2611.41327、2611.41440 等高重要性候選續留觀察池（decay 後仍不如今日三篇的證據廣度），已更新 reason。

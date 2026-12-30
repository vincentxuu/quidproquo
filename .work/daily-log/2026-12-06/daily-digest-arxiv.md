產出 AI Agent Arxiv Digest 2026-12-06（zh-TW + en），主題「Agent 自主修改自身能力/組織協作/安全對齊」，入選 3 篇：NoteTaker（arXiv:2612.06319）、ORGWorld（arXiv:2612.04464）、Can LLM Agents Program Model Safety?（arXiv:2612.05484）。

- toolDegradation：Semantic Scholar API 連續兩次回 429 rate limit（間隔 8 秒重試仍失敗），三篇入選論文的引用速度以「發布 2-3 天，依慣例尚無索引引用資料」處理，未強行取得確切 citationCount。
- toolDegradation：Groundlane web_fetch 讀取 arxiv.org/list 頁面時，content 欄位被部署端政策硬性截斷在約 100,000 字元（與 format/maxOutputChars 參數無關），改用 Groundlane web_extract + CSS selector（`dd .list-title`、`dt a[href^="/abs/"]`、`dd .list-subjects`）取得完整 cs.AI（99 篇）與 cs.CL（100 筆含 cross-list）新投稿清單，未降級到 fallback 鏈下一層。
- arXiv 公告：cs.AI/cs.CL/cs.MA 最新公告批次為「Friday, 4 December 2026」（週末無公告，為 2026-12-06 台北時間當下最新批次）。
- Layer C 14 天回溯池：檢視 2026-11-22 至 2026-12-05 的 screening record，約 70 篇持續被列為 stronger-competitor 的候選多次回溯仍未入選，均無新信號（無 code 釋出／引用躍升／venue 升級），本輪未重新入選；因數量龐大未逐篇寫入今日 JSON 的 candidates 陣列，僅於 candidateSources.layerC 摘要說明，候選數與處理原則已交代。
- 圖解：安全對齊論文的「假設-實驗-分析-決定」閉迴路適合畫成循環圖，zh/en 各放一張（座標相同、文字各自過寬度驗證），check:diagram-geometry 與 check:diagram-text 均 0 錯誤。
- diagram-preview 未跑：雲端環境無瀏覽器（/opt/pw-browsers 下找不到 chrome-headless-shell），check:diagram-text 已過。
- check:references / check:lang-parity / check:tw / check:series-order / check:no-emoji 對新檔案均無新增 ERROR 或阻擋性問題（全站既有 WARN 不在本次改動範圍內）。

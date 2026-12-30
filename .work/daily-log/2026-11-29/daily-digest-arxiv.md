產出 2026-11-29 的 AI Agent Arxiv Digest（zh-TW + en），選定 3 篇：Revisiting LLMs as Context Engineers (2611.30494)、OS-Omni (2611.34232)、When an AI Agent Makes a Mistake in a Database (2611.30483)。今日主題：Agent 能力被高估的角落。

例外事項：
- toolDegradation：Groundlane web_search 的 tavily/brave/you provider 當次皆不可用，三次 Q1-Q3 查詢都降級用 keenable public endpoint，仍取得結果。
- toolDegradation：Semantic Scholar Graph API 對 2611.34232、2611.30483 回 429（含一次重試後仍 429），citationCount/institution 改從 arXiv 正文與 Comments 欄位取得。
- HuggingFace Daily Papers `?date=` 參數查今天日期回空陣列（週末尚未發布當日彙整），改用不帶日期的預設 endpoint 取得 2026-11-27 批次，從中發現本次三篇入選論文。
- 圖解：OS-Omni 一節補了一張 dumbbell 圖（Claude Opus 5.5 vs 人類基準，Linux vs iOS），中英版座標相同。
- diagram-preview 未跑：無瀏覽器（/opt/pw-browsers 缺 chromium_headless_shell），check:diagram-geometry 與 check:diagram-text 皆已 0 error。
- Layer A 的 arXiv cs.AI/cs.CL/cs.MA /new 連續第三天顯示同一批次（2026-11-26 公告，週五週六週日無新公告），依協定收集但大部分候選沿用 2026-11-28 已有的完整評估，未重新讀取正文。

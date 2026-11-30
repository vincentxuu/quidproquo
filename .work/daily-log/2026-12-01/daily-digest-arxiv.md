產出 2026-12-01 arxiv digest（中英雙版），選 3 篇：記憶血緣修復（2611.35443）、手機記憶檢索瓶頸（2611.37136）、跨組織 Agent 護欄（2611.35642）。

- toolDegradation：Semantic Scholar API 全程回 429（多次重試，含 /paper/{id} 與 /paper/search/bulk 端點），三篇入選論文的引用速度/venue 背景信號依發布日期推定，未能即時查證；未再往下一層 fallback，因為論文發布僅 4-5 天，查到也近乎是 0。
- 本機 git 分支狀態異常：session 一開始 `git checkout main` 切到一支與 origin/main history 完全無關、停在 2026-11-24 的舊分支；已用 `git checkout -B main origin/main` 校正回與 origin 一致（session 開始時的 detached HEAD 本來就已經是 origin/main 的 tip）。
- MeterRouter（2611.34327）已連續第四輪留 watch，本輪已補讀正文結束前三輪的 not-assessed 狀態；今日仍因主題不同（成本效率 vs. 信任/可信賴性）未入選。
- 圖解：2 張（記憶血緣 vs 隨機對照 dumbbell-style grouped bar；Guardrails Study 2 犯罪次數長條圖），中英版座標相同。
- diagram-preview 未跑：無瀏覽器，check:diagram-text 與 check:diagram-geometry 已過。

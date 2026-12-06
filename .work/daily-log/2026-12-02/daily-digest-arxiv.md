產出 AI Agent Arxiv Digest 2026-12-02（中英雙版，order 192），主題「評測地基」：PhoneBench（arXiv:2611.41383）、Model or Scaffold?（arXiv:2611.41619）、LaunderBench（arXiv:2611.38579）。各一張變異拆解長條圖（中英同座標）。

例外與降級：
- toolDegradation：Semantic Scholar API 對入選三篇與觀察池兩篇重試共 5 次持續回 429，citationCount 改記為「發布 1-4 天，尚無引用資料」（新 preprint 本就預期 0 引用，影響小）。
- toolDegradation：arxiv.org/list/cs.AI/new 全文抓取因超過 Groundlane 位元組上限失敗，改用 export.arxiv.org API（cat:cs.AI/cs.CL AND agent 關鍵字）取得等效覆蓋；cs.MA/new 頁面較小，抓取成功。
- diagram-preview 未跑：無瀏覽器（/opt/pw-browsers 下缺 chrome-headless-shell），check:diagram-geometry 與 check:diagram-text 已過，0 error。
- 篩選紀錄的候選池規模（165 筆，含 Layer A/B 116 筆合併候選與 Layer C 49 筆去重後回溯候選）超出完整背景信號查證的實務可行範圍：3 篇入選與 8 篇 watch 已完成正文可信度核對、背景信號查詢（含降級）與 hiddenAssumption；其餘候選僅完成標題/摘要層級的主題篩選與一句話理由，未逐篇查 venue/citationCount/institution。

# daily-digest-arxiv — 2026-12-10

本機補跑（雲端 routine 因用量上限未執行）。產出 3 篇 arxiv digest（中英雙版，order 200）：Multiplicity Amnesia（2612.15333，預註冊 data agent 統計實驗）、CATCH（2612.15367，延遲綁定探針的上下文評測）、Cooperation Bench（2612.15271，辦公協作評測），主題「評測量到的到底是什麼」。

- Layer A：最新批次 259 篇（cs.AI 等，2612.13797–2612.15396），關鍵字初篩後讀短名單 8 篇摘要 + 3 篇正文段落（Groundlane web_fetch 官方 HTML，含方法／結果／限制段落）。
- 篩選紀錄：`.research/daily-arxiv-screening/2026-12-10.json`（3 selected + 5 watch，watch 僅摘要掃描，正文未核對，已在紀錄標示）；seen-arxiv-ids.txt 已追加三篇。
- toolDegradation：Semantic Scholar API 全程回 429（curl 與 Groundlane 皆然），venue／citationCount 未取得，文章照實標示；arXiv API 與官方 HTML 正常。
- 圖解：1 張長條圖（CATCH 兩種存取包絡的 PCS 範圍），中英同座標；diagram-preview 中英皆 ✓。
- check:references 全站 0 error（本支兩檔無 WARN）；check:tw 0 blocking；series-order、lang-parity、diagram-text 全過。

- 補記（2026-12-11）：CATCH 圖改依 infographic-design 判斷重繪——同尺寸 16K 容器填滿量表達 PCS 範圍，取代原方框長條 diagram；圖檔在 public/images/posts/2026-12-10-ai-agent-arxiv-digest/（中英各一版）。

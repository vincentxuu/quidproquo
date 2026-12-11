# evidence：為什麼 AI 做的設計都長一樣（order 107）

查證日期：2026-12-12。文章：src/content/posts/design/2026-12-10-infographic-ai-design-sameness{,-en}.md

## 工具鏈與降級（toolDegradation）
- Groundlane web_fetch（claude.com 部落格）：成功，全文 17,808 字讀完。
- Groundlane web_fetch（arxiv.org/html/2510.22954）：300 秒無回應逾時 → 改 jina read_url（需 API key，只回傳圖示 alt 文字，失敗）→ Exa web_fetch_exa 成功。
- 之後的論文全文一律用 Exa web_fetch_exa（Groundlane web_fetch 剛逾時）；Groundlane web_search（exa provider）可用，tavily 回報 unavailable。
- gh api：anthropics/skills 的 frontend-design SKILL.md 三個版本、PR #1293／#1713 說明、theme-factory、skill-creator 原文。

## 來源與讀取範圍
| 來源 | 讀取範圍 | 用到的事實 |
|---|---|---|
| Anthropic〈Improving frontend design through Skills〉2025-11-12 | 全文 | Inter／紫色漸層／少動畫；distributional convergence；「Without direction, Claude samples from this high-probability center」；禁 Inter 後轉向 Space Grotesk（"converging to a different local maximum"）；只有前後截圖 |
| frontend-design SKILL.md ef740771a（2025-12-01，搬移 commit；部落格 11 月已公開） | 全文（本資料夾 ef740771a.md） | NEVER use Inter/Roboto/Arial/system fonts、purple gradients、Space Grotesk；tone 清單含 editorial/magazine |
| 同 2235be7c6（2026-06-09，PR #1293） | 全文 | 三種 cluster（#F4F1EA 奶油＋襯線＋陶土、近黑＋酸綠/朱紅、broadsheet）；01/02/03 編號；兩段式計畫＋"work through a similar prompt" |
| 同 41bbe19d1（2026-09-03，PR #1713 "avoid generic design defaults"） | 全文 | 五種 cluster；#D97757 "Anthropic's own Claude-interaction accent"；SaaS-card kit rgba(0,0,0,.1)；ALL-CAPS eyebrow、middle dots、→；"defaults rather than choices"；"brief's own words always win"；"confirm with the client"（指主題） |
| theme-factory SKILL.md | 全文 grep | Show showcase → Ask → "Wait for selection" → Apply |
| skill-creator SKILL.md L302 | 該段 | ALWAYS/NEVER in all caps = yellow flag，explain the why |
| Design Creativity Bench arXiv 2610.11539（Kombai） | §1–§5、Table 1–4、Limitations、Competing interests | originality 0.592 vs human 0.764；creative range 0.581 vs 0.902；不相關任務 0.811；appropriateness 全部 >90%；15 模型、80 任務；AUC 0.85/0.87；無多樣化提示；人類可用 Behance 等靈感庫；作者皆屬 Kombai |
| One Tool, One Taste? arXiv 2609.38183 | 摘要、§1–§3.3 | UW Foster 73 網站、31 類店家；rubric 獎勵避開 generic AI aesthetics；Vendi 12.0；9 錄影、440 verdicts、3.4% 提原創；調查 control/satisfaction/quality 與 atypicality 無關；一次只給一份；DINOv3 未經人工校準；無外部基準；Landwehr 2011/2013 轉述（典型設計第一眼較討喜） |
| Verbalized Sampling arXiv 2510.01171（ICML 2026, PMLR v306） | 摘要、§1–§3.2 | typicality bias；HelpSteer correctness-matched 6,874 對 α=0.57/0.65；創意寫作多樣性 1.6–2.1× |
| Artificial Hivemind arXiv 2510.22954（NeurIPS 2025 D&B，neurips.cc 海報頁標 Best Paper (DB track)） | §1–§4.3 | 25 模型×50 次，時間隱喻兩群（river、weaver）；模型間相似 71–82%（正文未用數字）；25 位標註者；相近品質／高分歧子集上模型與人相關性下降 |
| Hintze et al., Patterns 2026 | Summary、Highlights、Bigger picture、Intro 前段 | SDXL↔LLaVA 迴圈 700 條路徑、100 輪、7 溫度，收斂到 12 個主 motif，「visual elevator music」、stock photography aesthetics |

## 看過但沒用
- de Rooij & Biskjær（ECCE 2026）meta-analysis d=.334：只讀到摘要，未用。
- Guriță & Vatavu（DIS 2025）AI UI 同質：只讀到搜尋摘要段落，未用。
- Design Theater（AIES 2026）DHI：只讀到搜尋摘要段落，未用。
- Oderinwale arXiv 2612.04369：只讀到搜尋摘要，未用。

## 作者推論（正文已用語氣標示）
- 第一版鼓勵的「編輯雜誌風」與第二版列的奶油襯線、報紙版面相近：兩份檔案對照得出，Anthropic 未說有因果，正文已寫明。
- 資訊圖的預設（方框＋箭頭、放射方框、燈泡齒輪）：示意，正文已標「這是示意」；「方框加箭頭」對應本站 .agents/skills/infographic-design/SKILL.md 的檢查。
- Verbalized Sampling 搬到設計任務：正文已寫「文字任務上量的，設計還沒人量」。

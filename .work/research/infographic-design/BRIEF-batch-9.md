# 單篇任務共通流程（第九批）
1. 讀 .work/research/infographic-design/BRIEF-writing.md（含文末所有補充）並完全照做。網頁抓取用 opencode 的 Groundlane 工具（在 execute 裡呼叫 tools.groundlane.web_search／web_fetch／web_content／document_parse，先 search namespace groundlane 確認）；壞了換內建 websearch／webfetch 或 curl，照 BRIEF-common fallback 鏈，不准停。
2. 範圍卡在 .work/series-plans/infographic-design.md 搜 `Order N：`；導讀照 .agents/skills/post/references/book-guide-contract.md 正文順序。研究筆記在 .work/research/infographic-design/（範圍卡「對應來源」列的 seg-*、facet-*、new-* 檔；books-public-text.md 有公開正文盤點）。
3. 寫完自己接著做三關（.agents/skills/post-verify、post-review、post-polish 的 SKILL.md 照做，問題直接改稿，中英同步）＋冷讀，紀錄寫 .work/reviews/2026-12-10-<slug>.md（含 ## post-verify、## post-review、## post-polish、## 冷讀）。查證紀錄寫 .work/infographic-<slug>/evidence.md。
4. 跑 check:references、check:tw、register-scan、pnpm check:no-emoji。回覆 5 行內。
已寫完可連結：.work/research/infographic-design/written-posts.txt（第一到七批；第八批 15 篇正由主 session 收尾、尚未列進清單，先不要連第八批；第九批同批彼此不放連結，需要提到時只寫書名）。
同批並行（第九批：二手材料導讀，彼此不放連結；需要提到時只寫書名）：
order 6 cleveland-elements-of-graphing-data、8 bertin-semiology-of-graphics、9 munzner-visualization-analysis-design、10 ware-information-visualization、14 few-show-me-the-numbers、20 tufte-visual-display、21 tufte-envisioning-information、22 knaflic-storytelling-with-data、38 kosslyn-graph-design、47 gigerenzer-risk-savvy、58 tufte-visual-explanations、82 mayer-multimedia-learning、84 sato-new-wakari-kata、92 font-walk-next、93 japan-zukai-books、95 relab-infographic-book
（slug 照這個，檔名 2026-12-10-infographic-<slug>.md／-en.md）。
第一到八批共 97 篇已寫完，可以連結，見 written-posts.txt。系列內連結格式：zh /posts/design/<檔名>，en /posts/design/<檔名>-en。
二手材料導讀（2026-12-18 使用者要求完成系列，核心經典與中日文書比照第八批二手材料規格）：
- 開頭三段內明講：這篇沒有讀全書，根據哪幾類材料寫（列出主要幾份），所以只談書的核心主張與它引起的討論，不談章節細節。
- 書的主張至少要有兩份獨立來源（作者本人的公開文字算一份）對得上才寫成「書主張…」；只有一份就寫成「某某書評說這本書…」。
- 不准自己寫「書中第 N 章說」或引書中原句，除非來源本身引了，此時寫明轉引自哪裡。不用 archive.org 借閱本、盜版、Google Books 片段當作正文。
- 作者本人公開的文章、演講、訪談、網站、公開講義／公開章節，可以直接引用（附出處），通常比書評更可靠，優先找。有些書作者公開大量文章、演講、論文或講義（Tufte、Few、Munzner、Mayer、Cleveland 學術論文、Gigerenzer 論文、Kosslyn 論文、Ware 課程／文章、Knaflic 網站），優先整理這些。
- 其餘照 book-guide-contract.md 正文先後（1→1a→2→…→7），tags 加 reading-guide。範圍卡問題若二手材料答不了，縮小聚焦問題並在回覆說明；連縮都做不到就停筆回報。
冷讀：你不能派子 agent，冷讀先自己做；主 session 之後會另用 Codex 做獨立冷讀，審稿紀錄照實寫「獨立冷讀由主 session 另以 Codex 補做」，不要寫使用者同意任何事。

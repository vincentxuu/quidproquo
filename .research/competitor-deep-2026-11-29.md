# 競品深讀：quidproquo.cc（2026-11-29）

6 家候選都抓到**首頁／存檔頁全文**（`read_status: read`），但只讀入口頁，沒有逐篇讀文章內文；可變數字（訂閱數、流量）仍不可確認。工具降級：Groundlane 未掛載、websearch 回 402，改用 DuckDuckGo HTML → webfetch 抓全文。

## 交叉表（來源說了什麼）

| 來源 | 型態 | 語言 | 頻率 | 內容單位 | 來源引用 | 雙語 | 變現／支援 |
|---|---|---|---|---|---|---|---|
| [CS329Z 中文學習站](https://cs.xuyili.com/) | 個人翻譯站 | 繁中為主（中英對照） | 隨官網進度 | 50 篇材料；35 篇逐段英中全譯（2,035 段、44.9 萬字），15 篇博客全中譯 | 每段英文原文＋中文全譯，可跳 PDF | 中英對照 | 完全免費、無廣告、開源；GitHub 56 stars；靠 Star 與 Issue |
| [CS146S 繁中講義](https://fireman333.github.io/CS146S-handbook-zh/) | 個人譯解站 | 繁中 | 靜態（2025 秋課程） | 10 週講義＋46 篇 reading 摘要（每篇 200–400 字）＋9 週作業可行性 | 每篇附原文連結 | 繁中；英文原版另站 | CC BY-NC-SA 4.0；PDF 下載；GitHub |
| [AIDaily](https://aidaily.fyi/zh) | 自動化聚合站 | 中英雙語 | 每 2 小時更新、每日 UTC 0 定稿；Email | 7 大欄位：行業追蹤 33 條、社區音量 X 25 條、產品發布 18 條、開源熱榜 13 條、模型排名、融資 2 筆 | 每則附原文連結與來源網域 | **中英切換** | Email/RSS/Telegram；「廣告位招商」；X @aidailyfyi |
| [小豆 AI 日報](https://eaglhuang.github.io/AI-learning-notes/daily/archive/) | 個人 GitHub Pages | 繁中／英文 | 5 期（2026-10-04～10-11），非每日 | 每期 6–10 則選讀 | 只選一手來源，標 48h 窗口、前期去重、注明「非熱門排名」 | 繁中／EN 兩套 RSS | Kit 訂閱表單；「不收集信箱」；每日自動寄送尚未啟用 |
| [Brief AI 電子報](https://ai.briefnewsletter.com/) | 獨立電子報（beehiiv） | 繁中 | 每日一篇（11/20–11/27 可見） | 「每日 3 分鐘」；標題＋PLUS 第二則 | 首頁未見逐則來源連結 | 繁中 | 免費訂閱；廣告合作頁；列出 TSMC/Google/NVIDIA 等企業讀者標誌 |
| [Communeify](https://www.communeify.com/tw/) | 公司化多語站 | 繁中／EN／简中／日 | 每天 08:00，第 304 期 | 19 則、5 版面、19 來源、約 5 分鐘 | 每則附原文連結，註明「AI 自動彙整，請以原始來源為準」 | 4 語系 | RSS、收藏、已讀紀錄、Felo AI 搜尋；深度文章庫 24 篇 |

## 交叉驗證與推論

- **直接對手是 CS329Z 中文學習站**：同課程、同「導讀」定位，但做法是「全文翻譯＋中英對照」，quidproquo 是「依投影片頁碼導讀＋讀物深讀＋自測題」。兩者取舍不同：前者求真覆蓋原文，後者求可讀性與行動結論。
- **CS146S 與 CS229 自學版**證明繁中課程導讀已有穩定受眾；CS146S 的「三條學習路徑」（vibe coder／完整工程／tech lead）是 quidproquo 系列文可借鏡的結構。
- **日報賽道已擁擠**：AIDaily、Communeify 都是自動化、高頻、多語、附原文連結；小豆走「少而精、人工選讀、去重」。quidproquo 的 `/daily` 是 15 支routine 分 topic（arxiv/github/security/pricing…），與 Communeify「版面分類」相近，但比 AIDaily 低頻。
- **雙語不是稀缺優勢**：AIDaily 與 Communeify 都做多語；但「中英成對文章中英對照」在導讀類仍少見（CS329Z 站是逐段對照，不是獨立文章對）。
- **[推論] 企業讀者標誌（Brief）與「廣告招商」（AIDaily）顯示這個賽道的變現靠訂閱＋廣告，不是內容付費牆。**依據是首頁可見的訂閱／合作入口，未讀定價頁。

## 與 quidproquo 的差異定位

| 維度 | quidproquo | 最接近的競品 | 差異 |
|---|---|---|---|
| 日報 | 15 類 topic、每日、zh/en 成對 | AIDaily／Communeify | 對手更高頻、更多則；quidproquo 分 topic 且文章化 |
| 深度導讀 | Stanford CS 系列、逐講導讀、讀物深讀 | CS329Z 站／CS146S | 對手做全文翻譯；quidproquo 做導讀＋自測 |
| 雙語 | 中英成對文章 | AIDaily／Communeify／CS329Z | 對手是即時切換／逐段對照，不是獨立文章 |
| 個人化 | 攀岩、英文口說、生活 | 小豆、Vista | 個人Blog罕見於日報/導讀站 |
| 技術護城河 | RAG/chat/相關文章/詞彙 | 無明顯同類 | 目前候選都未見 RAG 問答或查詞功能 |

## 定期追蹤取捨（2026-11-29 更新）

只追蹤**持續更新**的來源，已寫入 `.research/watchlists/competitors.json`（`marketing/content`，enabled）：

- ✅ [CS329Z 中文學習站]：隨官網進度更新材料與講義
- ✅ [AIDaily]：每 2 小時更新、每日定稿
- ✅ [Brief AI 電子報]：每日一篇
- ✅ [Communeify]：每天 08:00 出刊，第 304 期

排除：

- ❌ [小豆 AI 日報](https://eaglhuang.github.io/AI-learning-notes/daily/archive/)：最後一期 2026-10-11，已停更；其做法不再作為定期參考。
- ❌ [CS146S 繁中講義]：2025 秋靜態課程站，無持續更新；可作為一次性結構靈感，但不進週期追蹤。

## 英文來源（2026-11-29 補充，已讀入口頁）

| 來源 | 最近更新 | 型態 | 可參考的點 |
|---|---|---|---|
| [TLDR AI](https://tldr.tech/ai/archives) | 2026-11-27（工作日每天） | 每日連結摘要 | 每則一句摘要＋原文連結；1M+ 讀者（首頁自述） |
| [The Batch](https://www.deeplearning.ai/the-batch/) | 2026-11-27（週刊） | 週報＋Andrew 信件 | 「一句判斷」＋深度信件；ML Research／Business 分類 |
| [Ben's Bites](https://www.bensbites.com/archive) | 2026-11-24（約週二篇） | 個人化觀點 | 標題即觀點、評論與視覺為主 |
| [The Deep View](https://www.thedeepview.com/) | 每日（750,000+ 讀者自述） | 每日分析 | News/Analysis/Podcast 複合、RSS |

已寫入 `.research/watchlists/competitors-en.json`（與中文版分開，避免 4 個 known_pages 上限）。

## 其他仍活躍的繁中候選（待選讀）

[AIDaily（ChibaKuma）](https://aidaily.chiba.tw/) 每日 07:00、[AIHOT](https://aihot.news/daily) 每日 08:00（日／週／月報＋RSS）、[橘鴉 AI 早報](https://daily.juya.uk/) 每日、[一天一AI](https://1day1ai.bnextmedia.com.tw/articles) 每工作天一則實戰案例（年度會員制）、[5min AI](https://5min-ai.com/) 每日 5 分鐘（僅摘要）、[知勢](https://edge.aif.tw/subscribe/) 週刊（僅摘要）。這些已進 pool 為 candidate，未進定期 watchlist（每份上限 4 個入口）。

## 來源與偏誤

- 全數 `[read]` 但只讀入口頁；文章內文、訂閱定價、流量數字**未查證**。
- 沒有失敗／收掉案例（延續掃描階段的缺口）。
- 只搜 DDG 第一頁；簡中／中國來源排除。
- 深讀的「每天 08:00」「每 2 小時」「56 stars」「304 期」等數字都是首頁自述，未交叉驗證第三方。

## 交接

研究本身完成。要發文（→ post skill）、補子問題（例如實際流量／訂閱定價）、或先存著？

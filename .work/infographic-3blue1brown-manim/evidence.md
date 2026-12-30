# 3Blue1Brown 與 manim：查證紀錄（2026-12-11）

工具：Groundlane web_fetch（substack、GitHub README、about 頁）、curl（about 頁 FAQ 全文、Manim CE 設定文件）、gh api（repo 中繼資料、CLAUDE.md 與其 commit 紀錄）、yt-dlp（示範影片自動字幕，54 分鐘全文 → demo.txt）、arXiv PDF 全文（pdftotext）。原始文字存同資料夾：demo.txt、about_faq.txt、claude_md.txt。

## 一手來源 ✅

| # | 來源 | 讀到 | 用到的事實 |
|---|---|---|---|
| E1 | 3blue1brown.substack.com/p/how-i-animate-3blue1brown（2024-10-12） | 全文（短） | 用 manim 做動畫；過去影片程式碼都在 3b1b/videos；README 加了工作流程說明 |
| E2 | YouTube rbu7Zu5X1zI〈How I animate 3Blue1Brown, A Manim demo with Ben Sparks〉2024-10-12，3220 秒 | 自動字幕全文 | 00:00 "all programmatic and it's also very bespoke"；00:01 大學快畢業時寫的 scrappy Python、工具與影片互相推進；"I don't, as a personality type, really have the constitution to manage an open source project"；00:03 每個場景是一個 Python class，畫面寫在 construct；00:05 長場景放同一處共享區域變數；00:06 checkpoint paste 回到存檔狀態重跑；00:13 99/100 場景用 2D，"pedagogically you want it to feel like a blackboard. Only go up to 3D if you really need to"；00:43 以前每次改都要從命令列重新算出 MP4，改用 OpenGL 時加了互動殼層，"fundamental change to the workflow"；00:44 輸出檔丟進 Final Cut 剪；00:51 "I don't like using copilot with Manim just because I know what I want to do and it doesn't quite know what I want to do"；00:52 "the way I want to even articulate the request is in code not in English" |
| E3 | 3blue1brown.com/about（FAQ） | FAQ 全文 | Stanford 數學與資工、Khan Academy、2016 年底起全職；manim "scrappy playground… not intended to be a public-facing, professionally maintained tool"；新手建議從 Community Edition 開始；litmus test "inhibiting or liberating"；與 Desmos、Geogebra、Blender、After Effects 比較；"This is just a tool for making individual clips to be edited together later"；SoME 2021 建議：Concrete before abstract、Never start with definitions、Avoid pointless animations："Every movement on the screen should be deliberate, with an identifiable purpose… each visual and movement should communicate the same point that the narration is"；團隊列 7 人（動畫 4–5 人、營運、音樂） |
| E4 | github.com/3b1b/manim README | 全文 | 2020 年一群開發者 fork 成 Community Edition，"more stable, better tested…"；套件名 manimgl；CLI `-s` 跳到最後一格、`-so` 存最後一格成圖；`-n` 跳到第 n 段動畫；舊影片程式碼可能不相容；MIT |
| E5 | github.com/3b1b/videos README | 全文 | 所有影片程式碼；CC BY-NC-SA 4.0（函式庫本身 MIT）；`-se <行號>` 進互動模式；checkpoint_paste 的 skip／record；Sublime 快捷鍵 |
| E6 | gh api repos（2026-12-11 查） | — | 3b1b/manim 建立 2015-03-22、約 9.76 萬星；ManimCommunity/manim 建立 2020-05-19、約 4.39 萬星、最新 v0.22.1（2026-10-27）；3b1b/videos 資料夾 _2015 到 _2026 |
| E7 | 3b1b/videos/CLAUDE.md 與 commit 紀錄 | 全文 | 2025-06-30 Grant Sanderson 加入 "Add CLAUDE.md file for claude code usage"；2025-07-01、2026-04-28 更新；內容：用 Tex 不用 MathTex（CE 的）、用 .arrange()/.next_to() 而非手算座標 "A small amount of redundant movement is preferable to bespoke positioning arithmetic"；"No formal testing framework - scenes are tested through visual preview and rendering" |
| E8 | docs.manim.community configuration | CLI 段 | CE 的 `-s, --save_last_frame` 存最後一格 PNG；`--format png-sequence` 輸出每一格 |

## 論文（全文讀過正文、表格、限制節）✅

### TheoremExplainAgent（Ku et al., arXiv 2502.19400v2, 2025）
- 規劃 agent 寫分鏡＋旁白、程式 agent 寫 Manim CE 程式；錯誤時讀錯誤訊息重寫，最多 N=5 次。
- 240 個定理（數學、物理、資工、化學，三難度各 80）。
- Table 3（o3-mini baseline）：N=0 成功率 7%／0%／3%（易／中／難），N=5 為 93%／91%／96%。
- 不用 agent 規劃只能產生約 20 秒影片；agent 可到 10 分鐘。
- Table 2 版面（Element Layout）：各模型 0.57–0.65；人做的 Manim 影片 0.73；人做的在邏輯流程反而較低（0.70 vs 0.88–0.89）。
- 版面分數與人評 Spearman ρ=0.42（p=0.03）。
- 失敗主因：Manim 程式幻覺（不存在的函式、參數）＞LaTeX 錯誤＞一般程式錯誤。RAG 讀文件結果不一致。
- 15 人小研究：先看文字解說全判對，看影片後 9 人改判錯。
- 限制節：重疊、對不齊、大小不一致仍是主要問題。

### Code2Video（Chen, Lin, Shou, arXiv 2510.01174v1, 2025-10, NUS Show Lab）
- Planner（大綱＋分鏡＋素材）→ Coder（分段平行生成、ScopeRefine 由行→區塊→整段修）→ Critic（6×6 錨點格＋佔用表，VLM 看渲染結果找重疊、遮擋、空白）。
- MMMC 基準取自 3Blue1Brown 全部影片：117 支長片、切成 339 段，共 456 單位。
- Table 2（GPT-4.1 版）：拿掉錨點格，美學平均 79.0 → 69.2；拿掉 Planner 降到 38.1。
- Table 3：不平行 15.4 → 86.6 分鐘。
- 人評（5 組，每組 6 名國中生＋2 名大學生）："humans are highly sensitive to even brief occlusions, whereas VideoLLMs often miss such frame-level issues"。
- 正文：「professional videos still lead in storytelling, nuanced sequencing, and explanatory depth」；摘要則寫 "comparable to human-crafted tutorials"──文中以正文為準。

## 研究筆記對照
- facet-orgs O28 原為 🟡（貼文短、影片未看）→ 本次看完影片字幕全文＋FAQ＋兩份 README，升為 ✅。

## 未用／不寫
- 頻道訂閱數、觀看數：不影響論點，不寫。
- TheoremExplainAgent 是否被 ACL 2025 接受：未查證，文中只寫 arXiv 2025。

## 補查（寫稿後 post-verify）
- docs.manim.community/en/stable/installation/uv.html：社群版現行安裝方式是 `uv init` 後 `uv add manim`；macOS 需 cairo、pkg-config，Linux 需 cairo、pango 開發套件；LaTeX 選裝；頁面未要求另裝 FFmpeg → 正文原寫「pip install manim，另需 FFmpeg」已改。
- FAQ 寫 "When we kicked off the Summer of Math Exposition in 2021"（we）→ 正文用「發起」，不寫獨辦。
- about 頁團隊：Paul Dancstep（Animation, Writing）、Aaron Gostein（Animation）、Nishad Deulkar（Animation）、Mitchell Zemil（Illustration, Animation）、Claire Vermillion（Illustration, Animation）＝5 位動畫或插畫；Ashley Hamer Pritchard（Operations）；Vincent Rubinetti（Music, Web Dev）。
- 示範影片 00:00：Ben Sparks "many of you may recognize him from his many great Numberphile videos"。

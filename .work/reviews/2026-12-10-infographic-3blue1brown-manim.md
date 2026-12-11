# 審稿紀錄：3Blue1Brown 與 manim（2026-12-11）

檔案：src/content/posts/design/2026-12-10-infographic-3blue1brown-manim.md、-en.md
查證紀錄：.work/infographic-3blue1brown-manim/evidence.md（附示範影片字幕全文 demo.txt、FAQ 全文 about_faq.txt、CLAUDE.md 全文）

## post-verify

逐條抽出正文事實主張，對一手來源：

| 主張 | 來源 | 判定 |
|---|---|---|
| Stanford 快畢業時開始、Khan Academy、2016 年底起全職 | about 頁 | Confirmed |
| 示範影片 2024-10-12、與 Ben Sparks（Numberphile）、hello world→Lorenz 吸引子 | yt-dlp 中繼資料＋字幕 00:00 | Confirmed |
| "all programmatic and it's also very bespoke"、最常被問的問題 | 字幕 00:00 | Confirmed（逐字） |
| 場景是 class、construct、預設平滑緩動 | 字幕 00:03、00:10 | Confirmed |
| 長場景放一起、"a big, big, big pile of Python" | 字幕 00:05 | Confirmed（逐字） |
| 舊流程重算 MP4；OpenGL 同期加互動模式；"fundamental change" | 字幕 00:43 | Confirmed |
| `-se 行號`、checkpoint_paste 回到存檔狀態 | 3b1b/videos README | Confirmed |
| 片段進 Final Cut；FAQ "just a tool for making individual clips…" | 字幕 00:44、FAQ | Confirmed（逐字） |
| SoME 2021、三條建議與兩句引文 | FAQ | Confirmed（逐字）；「辦了」改「發起」（FAQ 用 we） |
| 99/100 場景 2D、"Only go up to 3D if you really need to" | 字幕 00:13 | Confirmed |
| litmus test、Desmos/GeoGebra、Blender/After Effects | FAQ | Confirmed |
| manim 2015 上 GitHub、MIT；videos 依年份 _2015–_2026；CC BY-NC-SA | gh api、兩份 README | Confirmed |
| "constitution to manage an open source project" | 字幕 00:01 | Confirmed（逐字） |
| 2020 fork、目標更穩定、測試、友善 | 3b1b/manim README | Confirmed |
| 表格：manimgl／manim、Tex／MathTex | README、CLAUDE.md | Confirmed（MathTex 寫成「常用」，CE 也有 Tex） |
| "a testing ground"、新手從社群版開始 | FAQ | Confirmed |
| 舊影片程式碼不一定能跑、安裝說明不能混用 | 兩份 README | Confirmed |
| 七位成員、五位動畫或插畫 | about 頁 | Confirmed |
| Copilot 引文與「用程式想」 | 字幕 00:51–00:52 | Confirmed（逐字） |
| CLAUDE.md 2025-06-30 加入、commit 訊息、之後補兩次、四條內容與兩句引文 | gh api commits、檔案全文 | Confirmed |
| TEA：兩 agent、重試最多 5 次、240 定理、N=0 個位數→N=5 九成以上、幻覺 API 最多、版面最低、10 支人做影片版面最好但邏輯流程較低、文字生影片模型多為雜訊 | 論文正文 Table 1–3、§4.3、§4.5 | Confirmed |
| TEA 版面與人評中等一致、內容與流程相關弱 | Table 4、Limitations（ρ 0.42／0.14／0.16） | Confirmed |
| Code2Video：NUS Show Lab、117 支 3B1B 長片當題目與上限、6×6 格、佔用表、拿掉格子分數下降、人對短暫遮擋敏感而 VLM 漏看、正文說人做影片仍領先 | 論文 §3.2、§4.3、Table 2、§5.3 人評、§5.2(iv) | Confirmed；摘要寫 "comparable to human-crafted tutorials"，正文以 §5.2 為準 |
| CE 安裝：uv add manim、cairo、LaTeX 選裝 | CE 安裝文件 | 初稿寫 pip＋FFmpeg → Outdated，已改 |
| CE `-s` 存最後一格、`--format png-sequence` | CE 設定文件 | Confirmed |

外部連結：`pnpm check:links` 22 條無壞連結；blender.org 回 403（擋機器人），人工確認為官方首頁。

## post-review

- 機械檢查：check:references 本篇無錯（全站 3 個錯誤屬同批其他篇 en 檔未完成）；check:tw 0 blocking；check:no-emoji 通過；check:post-quality 只有 `visualization` tag 警告 → 正文補「數學視覺化」一詞。verify 其餘紅燈（lang-parity、diagram-geometry 等）與本篇無關。
- frontmatter：category design、series name／order 88、lang、type deep-dive 皆合 schema；中英互連在第一行。
- tldr：資訊型，第一句是結論，含數字與做法；無「本篇」「不是…而是」。
- tags：visualization、infographic、reading-guide 與系列一致；open-source、coding-agent 為站上既有高頻 tag，無新造。
- 結構（組織篇）：組織是誰→流程→規則→產出與開源代價→AI 爭議與研究→回答系列問題（agent 出圖三道檢查）→今晚動作。對象覆蓋：前三段交代頻道、作者、工具。
- 文體：研究兩篇約占正文 25%，其餘為組織介紹與做法，與標題承諾相符。
- inline 連結：每個專名第一次出現皆有連結；論文用 arXiv abs 頁；同系列已上線篇（字放哪裡、系列總覽）用原標題連結；Kurzgesagt 篇同批未上線，只描述不連結。
- 圖表：本篇談工具與流程，版本差異用一張表；三道檢查是短清單，不另畫圖。
- 台灣讀者位置：主要讀者是要叫 agent 做解說動畫的工程師；給了可在本機跑的安裝與檢查步驟。
- 修正：刪除「兩篇研究都把全文讀過」（查證過程進正文）；「同系列…那篇會講到」改成「另有一篇談」（避免預告句）。

## post-polish

register-scan（zh）：長句由 16 句降到 5 句（剩下的以論文名與 arXiv 編號開頭，或含逐字引文，拆開反而斷意，保留）；但書密度 3%；引述區塊 0；模板化轉折 0（原開頭「不是…而是」已改）。數字密度高的段落是年份與 arXiv 編號，不是主張數字；每個主張最多一個數字。英文夾雜兩段是引文與 commit 訊息原文，保留。
人工：翻譯腔掃過（「量身做」「綁手綁腳」為口語）；「為動而動」「排得開」為白話自造短語，第一次出現有解釋。英文版同步修改：安裝步驟、SoME「launched」、visualization 一詞、「nearly all」、「Over the past two years」。

## 冷讀

依任務指示不派子 agent，由撰稿者只讀渲染後正文（不看 evidence 與規劃表）自問四題。已試：主 session 指示「不要派子 agent」，改為自行冷讀；主 session 若要獨立冷讀可另派。
1. 講的是什麼：3Blue1Brown（Grant Sanderson 的數學解說頻道）用自寫 Python 函式庫 manim 做動畫；2024 年公開流程，2020 年社群分支，2025 年放 CLAUDE.md；兩篇 2025 年研究讓 agent 寫 manim。→ 答得出，時間、主角、結果齊。
2. 作者怎麼說 vs 研究：Sanderson 說每個動作要有目的、和旁白講同一件事、manim 只做片段、不要手算座標；研究發現 agent 重試後能跑，但版面最弱，「講得好不好」沒有可靠自動量法。→ 答得出。
3. 讀完能做什麼、對系列多說了什麼：三道檢查（能跑、排得開、講得對）＋今晚五步；對「agent 出圖」的回答是寫程式比直接生圖可重跑、可比對，但版面與旁白一致仍要人看。→ 答得出。
4. 看不懂或像對岸用語：「元素版面」第一次出現有括號解釋；「視覺語言模型」未解釋 → 判斷讀者為 AI 工程師可接受；未發現規劃用語、對岸用語（check:tw 0）。

### 獨立冷讀（codex）

2026-12-11。去掉 frontmatter 與參考資料，只把中文正文交給 Codex，以「沒有設計背景的台灣工程師」身分答五題（主張、今晚能做什麼、卡住處、不自然的句子、會跳過哪段）。

Codex 回答原文：

> 1. **這篇主張什麼？** 讓 agent 用 Manim 寫動畫，出錯時可以看錯誤訊息、改程式、單獨重跑某一幕。程式能檢查場景跑不跑得動，也能輔助抓排版問題，但一閃而過的遮擋、動作有沒有幫助理解，還是得自己看。
>
> 2. **今晚能做什麼？** 拿一段手邊的功能示範，對著畫面念一次旁白，刪掉多餘的動作。原文是「最後自己把旁白念一遍、對著畫面看，刪掉沒有對應到任何一句話的動作。」
>
> 3. **我卡住的地方**
>
>    - 「反白一段程式按快捷鍵」——要在哪裡反白？我剛讀到「在終端機裡操作畫面」，以為這一步也在終端機做。
>    - 「切段後當作題目與人做的上限」——同一段影片怎麼同時當題目和參考答案？agent 實際拿到的是影片、旁白，還是題目描述？
>    - 「人做的影片版面最好，邏輯流程反而比 agent 低」——這是模型打的分數，還是人看的結果？後面又說模型和人對邏輯流程的評分很不一致，我不知道該怎麼讀這句。
>    - 「每一段畫面寫成一個 `Scene` 類別」——我懂 Python 類別，但從裝好套件跳到這一步，還缺一段能直接存成 `.py` 跑起來的範例。
>
> 4. **讀起來不太自然的片段**
>
>    - 「agent 出圖」——像工具圈的簡稱，我第一眼以為在講生靜態圖。
>    - 「算出最後一格或每一格的圖片」——「算出圖片」讀起來有點生硬，我會說「輸出最後一幀或逐幀輸出」。
>    - 「才是好跡象」——有翻譯腔，直接說「那就適合試試 Manim」比較順。
>    - 「這個系列談的多半是一張圖怎麼設計。放一篇動畫工具進來，是因為……」——像作者在交代為什麼把這篇排進系列，我想早一點看到用程式畫動畫的實際差別。
>
> 5. **我會跳過哪段？** 我會略讀兩篇研究的樣本數和評分細節，直接看「三道檢查」。我當下想知道的是做完一段動畫後要檢查什麼，三道檢查比較容易照著做。

修改清單（中英同步）：
- 「反白一段程式按快捷鍵」不知在哪裡反白 → 改成「在編輯器裡（他用 Sublime Text）反白一段程式、按快捷鍵，這段程式會被送進終端機裡的互動模式執行」，依 3b1b/videos README 的工作流程。
- Code2Video「切段後當作題目與人做的上限」看不懂 → 改寫：每一段的主題當給 agent 的題目，原本那段 3Blue1Brown 影片當人做的最高標準，拿來比對 agent 的成品。
- 「人做的影片版面最好，邏輯流程反而比 agent 低」不知是誰打的分 → 補「用同一套評分模型打分」，並接一句：評分模型的邏輯流程分數和人評只有弱相關（見下文），這個結果不必當真。
- 從裝套件跳到寫 Scene 缺範例 → 「今晚就能做的事」第 2 步補一段最小可跑的 Manim CE 範例（`hello.py`，Circle＋Text＋Create／Write），第 3 步的 `-s` 指令可直接套用。
- 「agent 出圖」像圈內簡稱 → 小標改「讓 agent 寫程式畫圖：三道檢查」（en 小標本來就是完整說法，不改）。
- 「算出最後一格或每一格的圖片」生硬 → 改「輸出最後一格，或逐格輸出成圖片」；同篇其他「算出」（tldr、測試、評審看畫面、規則檔）一併改成「輸出」。en 用 render，原本就順，不改。
- 「才是好跡象」翻譯腔 → 改「如果你喜歡寫 Python，畫面又需要精準、需要迴圈和抽象，就適合試 manim」。
- 「這個系列談的多半是…放一篇動畫工具進來，是因為」像交代排程 → 刪掉系列說明，直接以「AI 工程師常問：讓 agent 寫程式畫圖，和讓它直接生一張圖，差在哪裡？」開段。

不改：
- 建議略讀兩篇研究的樣本數與評分細節：不改。「三道檢查」裡哪一道能自動化、哪一道要人看，依據就是這些細節（重試前後的比例、版面分數最低、模型評分與人評的一致度、人對一閃而過遮擋比模型敏感）；拿掉後三道檢查會變成沒有根據的主張。段落已用粗體開頭，想跳的讀者可直接跳到小標。

### 主 session 複核（2026-12-11）

- hello.py 以 `uvx --from manim manim -s -ql hello.py Hello` 實跑，Manim CE 0.22.1 成功輸出 PNG
- Code2Video 句回 arXiv HTML 版 §3 核對：117 長片＋339 段＝456 單元、LLM 抽主題（平均 6.28 詞）；中英改寫

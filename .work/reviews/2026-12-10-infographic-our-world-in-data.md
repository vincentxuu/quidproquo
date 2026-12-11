# 審稿紀錄：infographic-our-world-in-data（order 49，組織篇）

檔案：src/content/posts/design/2026-12-10-infographic-our-world-in-data.md、-en.md
查證紀錄：.work/infographic-our-world-in-data/evidence.md（含 life-expectancy.config.json 快照）

## post-verify

逐條對一手來源（gh api、OWID 官網、docs.owid.io、schema 檔），結論：

- 授權變更日期：Confirmed。commit d692b048c2 於 2026-05-12；PR #6403 開於 2026-04-24、2026-05-13 合併（gh api pulls/6403 merged_at）。範圍卡寫「2026-05」正確；正文三個日期分列。
- 授權內容（view and study、需書面許可、MIT 對舊版不可撤回、貢獻者轉讓協議仍是 draft）：Confirmed，LICENSE.md／CONTRIBUTOR_AGREEMENT.md 現行版原文。
- 改授權理由：只有 PR #6403 說明一段；官網與搜尋（Groundlane、firecrawl）都沒有另發說明文。正文照 PR 原文引用，不推測。
- 圖、資料仍 CC BY；FAQ 分開講程式碼與圖：Confirmed（faqs、about 頁尾）。
- npm 套件改放私有 registry、需權杖：Confirmed（docs getting-started）。
- Daniel Bachler 職稱：Confirmed，OWID team 頁「Head of Engineering」。
- config.json 欄位（manual 分級、timeTolerance 10、yAxis.min 0、無 chartTypes）：Confirmed，2026-12-11 抓取快照；timeTolerance 語意、chartTypes 預設、10 種圖型、64 個頂層欄位對 schema 012。
- Indicator Upgrader 與 Chart diff：Confirmed（update-charts 文件）。修正：初稿寫「不碰標題、分級」是推論，刪除；圖說「設定檔不用動」與流程矛盾（升級會改 variableId），改成「要改的是這個編號」；tldr 的「只改」改成「改的是」。
- Claude Code 在 ETL：原寫「支援得最好的工作」超出原文（「typical, and well supported」），改成「常做、支援也完整」。
- 「送 PR 前要簽」不準確（bot 在第一個 PR 時要求、未簽不能合併），改成「簽了才能合併」。
- Vega-Lite BSD-3-Clause：Confirmed（gh api）。
- 台灣 CSV 篩選網址：初稿 `?country=~TWN` 實測回傳全部國家，改成 `?csvType=filtered&country=~TWN`，實測只回台灣 74 列。
- 一萬四千張：about 頁「over 14,000 interactive charts」。
- 外部連結：pnpm check:links 21 條全通。

## post-review

- 機械檢查：check:references 本篇無錯（全站 6 個 error 都是同批其他篇 -en 版尚未產生的站內連結）；check:tw 0；check:no-emoji 過；check-process-leak 無輸出；diagram geometry/text 0 錯，diagram-preview 中英兩版 ✓，看過淺色手機截圖。
- 對象覆蓋：開頭三段交代 OWID 是誰、Grapher 是什麼、讀完能做什麼；Roser 自述的動機（1a 核心主張）放第一節；再講做法本身（設定、資料、說明三檔）、流程、授權事件、對讀者的影響、可帶走的動作。組織篇照範圍卡「流程、規則、產出與爭議」都有。
- 範圍卡三項（宣告式規格、資料與圖分離、2026-05 改授權）都寫到；「讀完後能把圖改成規格＋資料」有四步動作與檢查。
- 系列問題：結尾回到總覽「資料和文字留在程式層」的主張；分級段點名〈分級決定結論〉（同批，只寫篇名不連結）。
- 台灣讀者位置：補一句台灣資料的 CSV 篩選網址，讓台灣讀者能直接拿到資料重畫。
- tags 全用既有 tag（visualization、infographic、open-source、documentation、reading-guide）。
- 圖表：一張架構圖（三檔 → 互動圖），一個 JSON 程式碼塊、一張表；不重複。

## post-polish

- register-scan：長句從 3 句降到 1 句（61 字，開頭的「讀完你會知道」，保留）；四個好處的長句拆成清單；LICENSE 段分句。但書 0%、引述 2 個、模板轉折 0。
- 數字密度兩處命中都是時間軸條目（日期＋PR 編號），保留。
- 術語：補白話解釋 MIT 授權、pull request、commit；「ETL 文件」改成「資料處理流程文件」。
- 中英同步：每次修改兩版一起改。

## 冷讀

使用者這次指示「不要派子 agent」，冷讀改由我自己只讀渲染後正文（awk 抽掉 frontmatter 與程式碼塊，存成純文字後通讀），不參考研究筆記。這比子代理冷讀弱，列在這裡讓主 session 決定要不要補一次子代理冷讀。

1. 講的是什麼：OWID（牛津研究者＋英國慈善機構 GCDL 維護的資料網站）用自製工具 Grapher 畫圖，每張圖是 JSON 設定＋資料；2026-05-13 起程式碼改成只准看的授權。答得出。
2. 他們自己怎麼說 vs 後來：2017 Roser 說自建是為了更新與避免依賴外部服務；2023 文章說重用是核心、MIT 開源；2026 改授權，理由只有 PR 一段話。答得出。
3. 讀完能做什麼：轉用圖資料照舊；想用程式碼要申請或改用 Vega-Lite；把自己的圖拆成 chart.json＋data.csv、加檢查、讓 agent 只改規格。對系列：AI 出圖把決定留在可審的文字層。答得出。
4. 看不懂的詞：初讀時 MIT、PR、commit、ETL 對設計讀者不友善 → 已在正文補解釋或改寫。無規劃用語、無對岸用語（check:tw 0）。

### 獨立冷讀（codex）

日期：2026-12-11

做法：請 Codex 以沒有設計背景的台灣工程師身分只讀正文，回答五題（主張、今晚能做什麼、卡住處、不自然的句子、會跳過哪段），逐條判斷是否成立後修中文版，英文版只同步意思有變的地方。

**Codex 回答原文**

> 1. 這篇用 Our World in Data 當例子，主張把圖表的資料和畫法分開存，這樣 AI 改圖時，人可以逐行檢查改了什麼。它也提醒我，圖表能不能轉用、畫圖工具的程式碼能不能用，要分開看授權。
>
> 2. 今晚我可以拿上週簡報的一張折線圖，把原始數字另存成 CSV。原文第一步是「**拆出資料**：把圖上的數字存成 `data.csv`，一列一筆觀測值，欄名用英文短名。」
>
> 3. 我卡在這幾處：
>
>    - 「一列一筆觀測值」——如果圖上有三個產品、每個產品有十二個月份，一列該放一個月份，還是一個產品的一個月份？
>    - 「分界點從 45 歲起每 5 歲一級」——範例最後那個 `-1` 是什麼？剛好 45 歲又算在哪一級？
>    - 「資料更新，圖就跟著更新」和「它改的是設定檔裡的 `variableId` 和版本號」——哪種更新會自動反映到圖上，哪種需要先改設定？
>    - 「開一個 `chart.json`」——我可以照清單寫出 JSON，但接下來要用什麼把它和 CSV 畫成一張圖？我會卡在這一步。
>
> 4. 「合併請求」偏中國用語，我平常會說「PR」。「支援也完整的工作」有點像翻譯腔，我得停一下才知道在講工具支援。「讀完你會知道一張 OWID 圖由哪幾個檔案組成、各檔案裡寫了哪些設計決定、授權變了什麼沒變什麼」像作者留在大綱裡的內容清單。
>
> 5. 我會跳過「2026 年 5 月，程式碼改成只准看」裡列 PR、commit 和合併日期的三點。作為只想拿現成圖放進簡報的人，我會直接讀後面的授權說明，確認圖能不能用、要怎麼註明出處。

**修改（中英同步）**

1. 「一列一筆觀測值」：補例子，三個產品各十二個月存成 36 列、每列一個產品的一個月，欄位 `product`、`month`、`revenue`。英文版同步。
2. 分界點與 `-1`：依 Grapher schema 012 的欄位說明（customNumericValues 是「每一級的上限」）補一句，45 是第一級上限；剛好等於上限歸哪一級、最後的 `-1` 用途 schema 未寫，明講不猜。英文版同步。
3. 「資料更新，圖就跟著更新」與改 `variableId` 的關係：在更新流程段補一句，同一指標內的數字變動會自動反映；整批換新版是新指標，要改 `variableId`。英文版同步。
4. 「開一個 chart.json」之後用什麼畫：步驟 2 補一句，可照 Vega-Lite 格式寫並讀 CSV，或自己寫小程式讀兩個檔畫。英文版同步。
5. 「讀完你會知道…」：刪除（大綱式規劃句）。英文版同步。
6. 「合併請求」（對岸用語）：改成直接寫「開了 PR #6403」。英文版本來就是 pull request，不改。
7. 「支援也完整的工作」（翻譯腔）：改成「列為適合交給 Claude Code 的常見工作」。英文版 well-supported 通順，不改。

**不改**

- 第 5 題想跳過 2026 年 5 月 PR、commit、合併日期三點：不刪。日期與 PR 是授權變更的可查證據，只有三行；只想轉用圖的讀者，下一段與「對做圖的人，改了什麼」已直接回答，跳過不影響。

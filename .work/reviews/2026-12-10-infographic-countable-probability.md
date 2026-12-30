# 審稿紀錄：把機率畫成可以數的東西：圖示陣列、quantile dotplot、HOPs 與降雨機率（order 46）

檔案：`src/content/posts/design/2026-12-10-infographic-countable-probability.md`（＋ `-en.md`）；例圖 `public/images/posts/2026-12-10-infographic-countable-probability/*.svg`（4 張：中英各一張 quantile dotplot、一張圖示陣列，虛構／示意資料）。
證據紀錄：`.work/infographic-countable-probability/evidence.md`。三關問題已直接改進中英兩檔。

## post-verify

來源全文：Gigerenzer 2005、Galesic 2009、Kandel 2025、Kay 2016、Fernandes 2018、Hullman 2015（PLOS HTML）、Yang 2024、Oral 2024、Hullman 2020、Mason v4 皆 curl＋pdftotext 讀全文；NWS Atlanta FAQ、NWS Paducah PDF、NOWnews 以 curl 讀全文；風傳媒、CWA 颱風百問 90、自由時報以 firecrawl 讀全文（Groundlane MCP web_fetch／web_search 逾時 300 秒，降級）。

🔵 Misframed（已修）
1. 研究筆記把 Hullman 2015「On no task was the mean absolute error less than 36 percentage points」寫成「每種圖都很差」；原文主詞是誤差線與小提琴圖在「多常比較大」題型。→ 正文寫成「看誤差線和小提琴圖的人……每一題平均誤差都超過 36 個百分點」。
2. 研究筆記把「NWS 其他頁面有 PoP＝C×A」列為未解。NWS Paducah 教材明寫 40% 不是 40% 面積，C×A 是預報員算出點機率的方法 → 正文寫「面積是算法的輸入，發布的仍是點機率」，教育部貼文「美國用面積」判為錯誤有一手依據。
3. 「文字摘要一樣有效」（範圍卡用語）：Yang 2024 量的是信任，不是正確率；Fernandes 2018 的文字版決策反而不穩 → 正文寫「一樣受信任」並註明量的是信任；文字版不穩也寫進 Fernandes 段。
4. Yang 2024 初稿寫「區間圖和動畫版 dotplot 都比較低」：原文只說明顯高於 intervals，plinko 是另一實驗比較 → 刪掉 plinko。
5. Mason 回顧初稿用 v2 的「決策 vs 防止錯誤結論」框架；v4 摘要改寫為「定義不清導致結果衝突」、正文說模糊的「decision-making」目標是主因 → 改寫成 v4 說法。
6. Kandel 2025 初稿寫「比較兩種藥的存活率，一個估差距一個選藥」：實驗 1 是估兩個數值差距（非藥物情境）→ 分開寫。「數學能力」改「讀圖能力」（原文 literacy groups）。
7. 吳德榮引文原文有錯字（「類似讀大氣環境」），改成不加引號的轉述。
8. 參考資料 Yang 2024 作者名 Mortenson 名縮寫改 C.、Nisbet 補 C.

🟢 Confirmed
- Gigerenzer 2005：五城市、750 人、只有紐約過半答出標準意思、歐洲最常見「30% of the time」其次「30% of the area」、reference class 建議；Risk Analysis 25(3)。
- 教育部貼文（風傳媒嵌入原文）：「像是在美國，就是採取①（面積）的算法」。NWS Atlanta：任一點 ≥0.01" 的機率。
- Galesic 2009：高齡 59、學生 112；兩種 numeracy 都更準；icon array 看起來較不嚴重；1,000 格比 100 格嚴重。
- Kay 2016：實驗 541 人（320＋221）；dotplot-20 比 density 精準約 1.15 倍、「1-3 percentage points more precise」；dotplot-100 與 density 相近，作者解釋為估面積而非數點。
- Fernandes 2018：408 人、預註冊、有獎金；dot50 97% of optimal、比對照（無不確定性）多 5 個百分點、較穩定；CDF nearly as well；text 隨區間而變。
- Hullman 2015：288 人、400 ms；雙／三變數 HOPs 較準；單變數平均誤差線較準。
- Yang 2024：498 人；text 與 dotplot 信任最高；text 寫法「Davis wins 85 in 100 outcomes」；前作 2022 期中選舉 intervals 信任最高。
- Oral 2024：N=601、兩個預註冊實驗、三種圖；"judgments cannot be safely used as proxy tasks for decision making"；Kale 轉述句。
- Hullman 2020：612／449（73%）／14（3%）；怕困惑或負擔 62%。
- CWA 颱風百問 90：五年誤差第 70 百分位、非暴風區大小。自由時報 2024-09-12：紅圈不是暴風圈、70% 機率範圍、白色虛線不是必走路徑。
- check:links：16 條外部連結無壞連結。

🟡 刻意不用：Garcia-Retamero & Cokely 2017（只有摘要）、Kale 2021 原文（只有摘要，用 Oral 轉述）、日本 35% 調查（未讀到樣本）、Evans 2022 佛州數字（留給颶風錐那篇）、Padilla 2021（與本篇決策無關）。

## post-review

- 機械檢查：`check:references` 本篇 0 error（全站 1 error 屬 infographic-relab-en，非本篇）；`check:tw` 0 blocking；`check:no-emoji` 通過；`check:process-leak` 兩檔通過；`check:post-quality` 原本警告 tag `statistics` 對不上內文 → 移除；`pnpm verify` 本篇只缺本審稿紀錄（其他紅燈屬 kurzgesagt、scmp-graphics 的節點上限）。
- frontmatter：type guide、series 中英名稱正確、order 46、中英互連無 /en/ 前綴、tags 4 個皆既有 tag。
- tldr：資訊型，含答案（100 次裡幾次、10×10、20 顆點）、效果大小（1–3 百分點）、文字摘要的限定（受信任）、範圍要寫什麼。
- 範圍卡覆蓋：HOPs ✓、quantile dotplot ✓、圖示陣列 ✓、1–3 百分點 ✓、文字摘要（Yang，限定為信任）✓、降雨機率澄清本身又錯 ✓；讀者能做到的「100 次裡幾次」與「範圍代表什麼」→ 今晚七步驟與「範圍圖說三件事」。
- 系列分工：自然頻率重做爭議留給《機率陷阱》導讀、颶風錐細節留給〈颶風錐與颱風潛勢圖〉、誤差線留給〈誤差線為什麼常被讀錯〉，都只用篇名不放連結；已上線的 order 1 有連結。
- 圖表：兩張例圖直接示範「可以數」——dotplot 標出決策線與兩側點數、圖示陣列標出參照群體；alt 完整。例圖是資料圖示範，未跑 infographic-design 的發散小稿＋Codex 互評，交主 session 決定。
- inline 連結：每個研究、數字、引述第一次出現都有連結。

## post-polish

- register-scan（zh）：長句由 12 句降到 8 句（剩下多為自我檢查答案與圖說描述）（拆 Kay dotplot 做法、累積分布圖句、Fernandes 情境句、開頭兩段）；但書段落 7%；引述區塊 0；姓名當主詞 0；模板化轉折 0。
- 數字密度：開頭段刪掉年份與人數（750）、NWS 段刪 0.01 吋與 80%×50% 算式改文字；Kay 段刪 1.15 倍只留 1–3 百分點；Galesic 段刪樣本數。
- 「可以得出比較穩的結論」是作者綜合，非來源主張 → 改成「我對這三點的讀法是」，全篇只出現一次。
- 刪掉開頭的規劃句（「下面先講⋯⋯再看⋯⋯最後談」）與「這篇談三種畫法」。

## 冷讀

自己先只讀正文一遍：開頭「降雨機率 30%」三段讓沒背景的人知道問題是什麼、教育部錯在哪；三種畫法的表把「會不會發生／一個數值的範圍／兩數比較」分清楚；兩張例圖緊接在對應段落。發現開頭與「為什麼要畫成可以數的」各有一句規劃句（「下面先講⋯⋯」「這篇談三種畫法」）→ 已刪改。

### 獨立冷讀（codex）

2026-12-11。腳本去掉 frontmatter 與參考資料，只把中文正文交給 `codex exec`（read-only sandbox、不給研究筆記），請它以「沒有設計或統計背景的台灣工程師／PM」身分答五題。第一次執行卡住 19 分鐘無輸出，砍掉重跑（stdin 改 /dev/null）後完成。主張（1）與今晚能做的事（2）都答得出來。

**codex 卡住或覺得不自然的地方 → 修改（中英同步）**

- 「切成 20 個機率相等的區段，每段取一個代表值」不知道手上的模擬結果要怎麼取 → 補「取 20 個等間隔的百分位，例如第 2.5、7.5⋯⋯97.5」（Kay 2016 原文：evenly-spaced quantiles）
- 「最佳策略 97% 的期望收益」不知最佳策略怎麼定 → 補一句「知道真實機率分布的人會怎麼選」
- 颱風潛勢「第 70 百分位誤差」推到「70% 機會」少一步 → 補「過去七成的預報誤差都小於這個距離，所以中心約七成機會落在圈內」
- 步驟 6「文字的效果不輸圖」與前文「量的是信任」不一致 → 改「文字受信任的程度不輸圖」
- 「隨時間累積的信任」拗口 → 改「連續十輪下來，最受信任的是⋯⋯」
- 「重做之後還剩多少」像提綱 → 改「別的團隊重做實驗後效果還剩多少」
- 「這一點後面還會再遇到」像寫給自己的提醒 → 刪
- codex 說會跳過選舉實驗段直接看步驟：保留，該段是「效果其實不大」主張的依據；步驟清單本身不依賴它。

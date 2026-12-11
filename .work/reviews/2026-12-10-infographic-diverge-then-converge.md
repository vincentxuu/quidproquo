# 審稿紀錄：先發散，再收斂（order 111）

檔案：`src/content/posts/design/2026-12-10-infographic-diverge-then-converge.md`（＋ `-en.md`）。
證據全文紀錄：`.work/infographic-diverge-then-converge/evidence.md`。三關問題已直接改進中英兩檔。

## post-verify

來源 7 篇全部下載全文（PDF→txt）逐句核對；Dow、Wadinambiarachchi 另以 Groundlane web_search 核對出版資訊（ACM DL）。高風險數字都回原文表格。

🔵 Misframed／超出來源（已修）
1. 初稿 nvBench 例子是自擬的「看各地區的銷售情況」→ 改用論文原例句（gross／trend 的兩層歧義）。
2. 初稿「給的那張九成以上是合理答案」：Qwen3-235B P@1 只有 78.8% → 改「多數模型九成以上」。
3. 初稿「前五個候選能蓋到六、七成」不精確 → 改「只靠提示的模型最高約七成五」（Qwen3-235B-Step 75.39）。
4. 初稿「很多人先打機器人，因為範例就是一個機器人」：只讀到 57% 提示詞含 robot/chatbot，沒看到範例圖 → 改「很多提示詞拿範例的特徵當關鍵字」。
5. 初稿 Luminate 例子寫「一首歌、情緒語氣主題」→ 原文是海洋詩、Mood／Tone。「多數人表示比較容易探索」→ 依原文改成 13/14 同意會用來探索點子。
6. Anderson「比較不覺得點子是自己的」→ 原文 "felt less responsible"，改「比較不覺得要為那些點子負責」。
7. Dow「盲評」→ 原文 "blind to condition"，改寫成「在不知道分組的情況下評分」；「被講評打擊」→「對講評有負面反應」。
8. Murphy「重做」暗示複製研究 → 改「做了類似的比較」。

🟢 Confirmed：Dow 33 人、5＋1 稿、10 分鐘、平行 3＋2、點擊 44 vs 26（≈1.7 倍）、停留、盲評、多樣性、摘要引文；Murphy 46 人、得分 12 人中 9 人平行、自信焦慮、參與者以為迭代較好；nvBench 7,878／24,076、R@1 29–37%；Wadinambiarachchi N=60、三組、固著與 fluency/variety/originality、44% 提示詞抄說明、引文逐字、作者結論；Anderson 36 人、同質化、更多更詳細；Chen 2025 Midjourney vs Red Dot；Luminate 14 人、引文逐字、無對照。外部連結 7 條 check:links 無壞連結。歸因標籤：全篇 0 處（check-process-leak 通過）。

## post-review

- 機械檢查：check:references 本篇無 ERROR（全站 ERROR 皆為同批他篇尚未產生的 -en 連結）；一則 WARN「參考資料與標題關鍵詞重疊少」——參考資料皆為英文論文名，中文標題用「發散／收斂」，屬誤判，保留。check:tw 0 blocking；check:no-emoji 過；check-process-leak 過。
- frontmatter：type guide、series 111（zh「資訊圖表設計」／en「Infographic Design」）、中英互連、tags 皆既有（visualization、infographic、design、generative-ai、agent-skills）。tldr 補一個讀者決策用的數字（單張最多涵蓋約三成七），寫出答案與動作順序，無自指。
- 範圍卡對照：Dow 2010 ✓、Murphy 2022 ✓、Wadinambiarachchi 2024 ✓、nvBench 2.0「單一答案只涵蓋三成」✓（寫成約三成七＋結構上限說明）、沿設計維度出差異明顯的小稿 ✓（Luminate＋三維度表＋例子）。不講影像生成參數 ✓。讀者能做：skill 發散步驟範本 ✓。2024+ 來源：Wadinambiarachchi、Anderson、Luminate（2024）、nvBench 2.0、Chen（2025）。
- 結構（guide）：情境→研究三節→維度→例子→skill 範本→不適用→今晚做→自我檢查三題→參考資料。主脊按論證。
- 主題歸屬：AI 圖的錯誤類型、評審拆四類、AI 設計同質化、本站 skill 盲測各有同批篇目，本篇只在「檢查放挑完後」一句帶過檢查，未展開；未放同批未上線篇目的連結，也未寫成規劃句。
- inline 連結：每個研究第一次出現都有連結；數字段落皆有連結。站內連結篇名照抄 title（正文用冒號前短名，參考資料用全名）。
- 圖表：考慮過畫「發散→挑→精修」流程圖，依 diagram skill「列表／三欄表能講清楚就不畫」改用維度表與小稿對照表。

## post-polish

- register-scan（zh）初稿：長句 6 句、單段 4–5 個數字 2 段 → 拆導言、銜接段、Luminate 段、限制段長句；Murphy 段改成「四分之三」、Luminate 段改「除了一人之外」。複掃：長句 0、但書段落 9%、引述 2、單段數字 0、姓名當主詞 0、模板化轉折 0、英文術語 0。
- writing-phrase-ledger：命中「本地」（本地票房）→ 改「單一市場的票房」。複掃 0。
- 引述區塊 2 個（Dow 摘要首句、Wadinambiarachchi 參與者原話）都通過「原話比轉述有力」測試；Luminate 引文為句內短引。
- en 版同步所有修改；人工讀過句長。

## 冷讀

只讀正文（不看研究筆記與範圍卡）從頭到尾讀一次，回答「讀者帶走什麼」：(1) 一稿一稿改會被第一稿綁住，且自己不會察覺；(2) 需求模糊時一張圖只代表一種解讀；(3) 先看 AI 圖會更固著、大家的點子會變像；(4) 多稿要差在維度不是配色；(5) 照 skill 範本：先寫問題→列三維度→每值一張小稿→並排讓人挑→挑完才精修與檢查。與 tldr 一致。
冷讀抓到並修正：「這篇最值得記住的」會被誤讀成指本文 → 改「Murphy 的研究最值得記住的」；「重做」易誤解為複製研究 → 改「做了類似的比較」。
限制：冷讀由作者本人執行（任務規定不派子 agent），非獨立讀者。

## Codex 獨立冷讀（2026-12-12）

冷讀者（Codex，模擬無設計背景的台灣工程師）主張與今晚動作都抓對。逐點處理：

1. 「每個維度 2–3 個值」×3 維度至少六個值，「最多 4 張」該挑哪四個 → 改：skill 第 3 步改成「從這些選項裡挑最可能回答第 1 步問題的 4 個，各出一張」；今晚第 2 步同步寫「挑最多 4 個選項」。en 同步。
2. 規則說「每張只在一個維度上不同」，範例 B 卻同時換圖型＋重點 → 改：正文與 skill 改成「至少在一個維度上明顯不同」，正文點名 B 同時換兩個維度也可以；自我檢查答案 1 同步。en 同步。
3. 「約三成七」與「九成以上」兩個比例並列難懂 → 改：拆成「漏掉多少」（Recall@1，所有合理的圖涵蓋約三成七）與「畫錯多少」（Precision@1，給的那張九成以上是合理的圖之一）兩面，數字不變（evidence.md Table 3）。en 同步。
4. 「只看 10 秒」是每張還是全部 → 改：「每張只看 10 秒」。en 同步。
5. 「沿著每個維度的不同值各生成一個版本」直譯 → 改：「替每個維度底下的不同選項各生成一個版本」；表頭「可能的值」改「可能的選項」、skill 與今晚動作的「值」改「選項」。en 版 value 為自然英文，只改 Luminate 句為 option under each dimension。
6. 「用 Midjourney 的那組最固著」把術語當形容詞 → 改：「被範例綁得最緊」。en 改 stuck closest to the example。
7. 「模型自己的輸出也會擠在一起」像提綱 → 改：「模型自己生出來的圖，彼此也很像。」en 同步。
8. 會跳過得獎椅子那段 → 不改：那段是「模型輸出本身同質」的唯一證據，支撐「差異要刻意安排」的結論；已標明小型研究、只當方向，篇幅僅一段。

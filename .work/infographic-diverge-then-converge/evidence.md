# 查證紀錄：先發散，再收斂（order 111）

文章：`src/content/posts/design/2026-12-10-infographic-diverge-then-converge.md`（＋ `-en.md`）
查證日期：2026-12-12。研究筆記：`.work/research/infographic-design/seg-E1-ai-generation-eval.md` 子題 4（H1–H5）、子題 1（G6）。

## 取得方式與 toolDegradation

- 全文：curl 下載 PDF → `pdftotext -layout`，存 session scratchpad（src/dow.txt、murphy.txt、wadi.txt、nvb.txt、lum.txt、h4.txt、anderson.txt），grep 逐句核對。
- Groundlane MCP（ToolSearch 載入 `web_search`）：正常；用來核對 Dow（ACM DL、Stanford HCI 頁）與 Wadinambiarachchi（ACM DL、CHI'24 program、DOI 10.1145/3613904.3642919）的出版資訊。brave 一次回 unavailable，exa 正常，不需降級。
- `pnpm check:links`：7 條外部連結無壞連結。

## 逐條核對

### Dow et al. 2010（TOCHI 17(4) art.18）✅ 全文
- 33 位新手、雜誌（Ambidextrous）網路橫幅廣告；兩組都做 5 張原型＋1 張定稿，每張原型都有講評（p.2 段落 "thirty-three participants ... five prototype ads and then a final ad"）。
- 平行組：先 3 張→講評→再 2 張→講評→定稿（同段）。
- 每張原型 10 分鐘、講評 5 分鐘、定稿 15 分鐘（3.5 Procedure）。
- 前五天曝光：平行 79,800 次 44 點擊；序列 79,658 次 26 點擊（χ²=4.60, p<0.05）→ 44/26≈1.69，正文寫「約 1.7 倍」。
- 停留：平行組廣告帶來 264 位訪客、序列 158（"time spent on the target client Web site" 列在 performance measures）。
- 評分：4 位雜誌編輯＋3 位廣告專業人士，"blind to condition"。
- 多樣性：線上評分者兩兩比較每人 6 張（14,850 次判斷），平行組較多樣。
- 序列組近半數對講評有負面反應，平行組無（"nearly half of serial participants reported negative reactions to critique ... while no parallel participants reported this"）。
- 摘要首句引文逐字核對。

### Murphy, Floresca, Fu & Linsey 2022（Research in Engineering Design）✅ 全文
- 46 位學生，23/23 隨機分派；first-year engineering；設計投 foam ball 的裝置，3D 列印（additive manufacturing）。
- 平行組 "modeled two concepts simultaneously"。
- 26 人中僅 12 人得分，得分者 9 人平行、3 人迭代（χ²(1, n=46)=4.059, p=0.044）→ 正文「四分之三」。
- 自信↑焦慮↓（t(22) 檢定 p=0.004）。
- "participants clearly believe the iterative condition to be more effective, which contrasts with the results"；摘要 "participants seem largely unaware of these benefits"。
- 限制：兩組彼此知道對方存在；題目對大一太難；未控制先備 CAD 經驗。正文只用「題目很難、多數沒得分」。
- 研究筆記提到的 Neeley 2013（實驗組不照做）為轉引，未進正文。

### nvBench 2.0（Luo et al., arXiv 2503.12880 v3, 2026-01-04）✅ 全文
- 7,878 查詢、24,076 張圖 → 平均約 3.06 張／查詢（我的計算，正文寫「平均約三種」）。
- 例句 "Show the gross trend of comedy and action movies by year"（gross＝World_Gross 或 Local_Gross；trend＝bar 或 line）逐字核對。
- Table 3 Recall@1：29.37（Qwen3-235B）–37.49（Qwen3-235B-Step），Step-Text2Vis 37.30 → 「最多約三成七」。
- Precision@1：78.83–99.60，12 列中 11 列 >88%，9 列 >90% → 「多數模型九成以上」。
- Recall@5 提示型最高 75.39（Qwen3-235B-Step）→「只靠提示的模型最高約七成五」；作者的 Step-Text2Vis 79.74 未寫。
- 注意：Recall@1 有結構上限（一張圖只能對一種解讀），正文已寫明「這不完全是模型不夠聰明」。

### Wadinambiarachchi et al. CHI 2024（arXiv 2403.11164）✅ 全文
- N=60，三組 Baseline／Google Image Search／Midjourney V4；替聊天機器人設計頭像，紙上畫越多越好；設計說明附範例頭像（14 個顯著特徵）誘發固著。
- 結果：GenAI 固著最高，fluency、variety、originality 較低；Image Search 也較固著但較輕（"GenAI led to even more design fixation"）。
- 117 個提示詞中 52 個（44%）含設計說明裡的字；57% 含 robot/chatbot/chatbox（正文只寫「很多提示詞拿範例的特徵當關鍵字」，未寫範例是機器人，因沒看到圖本身）。
- 引文 "I just put down what I wanted it to give me, and I would just kind of copy it and then tweak it a little bit for the designs." 逐字（4.6.2 節）。
- 結論段 "at least in the current context of AI tool usage, given a fixed amount of time for a visual ideation task, this time is better spent sketching than seeking inspiration through AI." → 正文轉述。
- 參與者：大學部、碩士、博士生（正文寫「大學生」＝ university students）。

### Anderson, Shah & Kreminski 2024（C&C '24, arXiv 2402.01536）✅ 全文（研究筆記未收，本篇自行補讀）
- 36 人招募（3 人排除）；ChatGPT vs Oblique Strategies；TTCT 子題發散思考，共 1,271 個點子。
- 摘要："different users tended to produce less semantically distinct ideas with ChatGPT ... ChatGPT users generated a greater number of more detailed ideas, but felt less responsible for the ideas they generated."
- 個人層面兩組同質性相近（Fig.1 說明）。

### Chen et al. 2025, Understanding Design Fixation in Generative AI（arXiv 2502.05870）✅ 全文相關段
- 10 位參與者；Midjourney 生成椅子 vs Red Dot 得獎椅子，CLIP 嵌入兩兩距離：global、shape、color、texture 皆 Red Dot 較分散（p<0.05 / <0.01）。
- 正文寫明小型研究、比較對象是得獎作品。

### Suh et al., Luminate（CHI 2024, arXiv 2310.12953）✅ 全文
- 先生成維度、再沿維度生成回應、依維度排在畫布；例子 "Give me a poem about ocean"、維度 Mood、Tone（Fig.5）。
- 引文 "guiding users towards rapid convergence on a limited set of ideas" 逐字。
- 14 位專業寫作者；"exploring ideas in general (9 Strongly Agree, 4 Agree, 1 Neutral)" → 「除了一人之外都同意」。
- 無對照組（25 分鐘試用＋訪談），正文寫明。

## 作者主張（正文直接寫成主張，未掛來源）
- 三個維度（圖型、隱喻、重點）是作者的整理，非 Luminate 原文。
- 例子四張小稿為示意，無數字。
- skill 步驟、「小稿要便宜／講評一起給／先寫問題／檢查放挑完後」是把研究推到 agent 流程的推論；限制段寫明沒有研究直接比較 AI 單張 vs 多張資訊圖對讀者理解的影響。

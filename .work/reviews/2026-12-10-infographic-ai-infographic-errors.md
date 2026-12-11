# 審稿紀錄：AI 畫的資訊圖錯在哪（order 103）

檔案：src/content/posts/design/2026-12-10-infographic-ai-infographic-errors.md、-en.md
日期：2026-12-12（同一 session 寫稿後自審；未派子 agent）

## post-verify

逐條抽出技術宣稱（數字、模型名、官方文件原文、論文設定），回原文核對，明細見 `.work/infographic-ai-infographic-errors/evidence.md`。結論：全部 Confirmed，修了 5 處：
1. Raiven：初稿把專家實測寫成「用 ChatGPT 5.4 等模型」，原文是 benchmark 對照組用這三個模型、user study 專家用自選工具（Claude Code、Cursor、Antigravity）→ 拆成兩句分寫。
2. IGenBench：「從長條、折線到流程圖」原文沒有這樣列 → 改成原文六大類。
3. IGenBench：「用 100 張圖對照人工」不對（100 是 bootstrap 次數）→ 改「抽樣比對人工判讀」。
4. STRICT：初稿寫「簡體中文」，原文只寫 Chinese → 改「中文」並補「測 2025 年初模型」。
5. OpenAI 段：「沒有公開評測可以告訴你新版改善多少」是未查的否定句 → 改成「IGenBench 沒有測到；新版文件仍列兩條限制」。
另：LIDA venue 改為只寫年份；參考資料標題對回論文原題（Raiven、LayerCanvas、VisEditBench）。官方文件三頁 2026-12-12 以 Groundlane 重抓，查核日期寫在參考資料。

## post-review

- 機械檢查：check:references（本篇 0 issue；全站 6 error 來自同批其他 session 尚未完成的英文版）、check:tw 0、check:no-emoji 通過、check:post-quality 通過、check-process-leak 無命中、diagram-preview 中英 ✓（初版手機 8.1px 小字 → 把 dg-small 那行移進 caption、viewBox 改 268；英文版一個標籤貼邊 → 縮短）。
- frontmatter：series name 中英正確、order 103、type guide、tags 沿用既有（visualization、infographic、ai-agent、image-generation、benchmark、agent-skills）。
- tldr：資訊型、含讀者決策數字（九成 vs 不到一半）、無自指或否定式對比。
- 結構：主脊＝兩條路線各錯在哪 → 分層 → 驗收 → 例子 → 何時可直接生圖 → 動作 → 自我檢查；對應範圍卡四項「講」全部到位（VisEval 21%>3%、0.90/0.49、海報、混合架構），「不講」選型比價未碰。
- 範圍卡「讀完後能」：分層表＋例子＋今晚動作第 1、2 項對應「決定哪一層交給哪種模型」；兩關驗收對應「分開跑得出與畫得對」。
- 修：刪開頭「下面依序講⋯⋯」規劃句；同批篇目（判斷拆四種）只寫篇名不放連結；站內連結篇名改照抄 title。
- inline 連結：每個論文、官方文件、站內文章第一次出現都有連結。

## post-polish

register-scan（zh）初稿：長句 15 句、數字密度 6 段 ≥4。處理：
- 斷 VisEval、IGenBench、Raiven、Google 條列、限制段的長句；Raiven 與 IGenBench 結果各拆兩段。
- 數字：拿掉 2,524、1,985、7 到 11、10 個模型、GPT-Image-1.5 的逐題 0.55、Raiven 的 7 位專家；保留讀者做判斷用的那個數字。
- 修後：長句 2 句、但書段落 10%、引述區塊 0、模板化轉折 0；剩下的 ≥4 數字段落是年份與模型版本號（Raiven 段的 5.4／4.6／3.1 是產品名，不拆）。
- 用詞：「這是它唯一贏過程式的地方」過強 → 「質感與插畫是它的長處」；「幾個做得比較好的系統」→「近年幾篇系統論文」。
- writing-phrase-ledger：0 命中。

## 冷讀

只讀正文（不看研究筆記），以「AI 工程師、沒讀過前面系列」的角度：
- 前三段就知道答案（分層＋兩關），不用讀到最後。✓
- 「逐題正確率／整張全對率」有白話定義，自我檢查第二題再用一次。✓
- 會卡的地方：「像素路線」第一次看到有點抽象 → 已在「兩條路線」節定義；p95、metadata、schema 對目標讀者可接受。
- 「分層」主張的證據強度：已在該節末寫明是系統論文歸納、沒有讀者理解的對照研究。✓
- 例子可照做：Vega-Lite 規格可貼上用（未實跑渲染，見 evidence）。
- Raiven 段初稿寫「資料檔格式比較少見」，與原文「standard volumetric data format」相反 → 改成「科學計算常用的體積資料檔（VTI 格式）」，中英同步。

## Codex 獨立冷讀（2026-12-12）

冷讀者主張（資料／文字版面交程式、生圖只畫無字底圖；驗收分兩關）與今晚動作都抓對。逐點處理：

1. 「很多工具報的『錯誤率』只量前者」被讀成「畫錯」 → 改：直接寫「只算程式當掉，不算畫錯」。en 同步。
2. 「綁定／綁資料」不懂 → 改：第一次出現（Raiven 段）加括號「把資料欄位對到圖上的軸、顏色這些位置」。en 同步。
3. 「量邊界框」怎麼算重疊 → 改：補「包住那段文字的最小矩形；框超出畫布是溢出，兩框有交集是重疊」。這是本文自己的驗收建議，不涉來源數字。en 同步。
4. 「每一列都出現在圖上嗎」遇到每月平均會誤判 → 改：題後加括號「畫彙總值就改查每個彙總後的值」。en 同步。
5. 「各模型整體仍然差」翻譯腔 → 改：「各模型的表現普遍還不理想」（STRICT 原文 overall performance remains poor，意思不變）。en 同步。
6. LayerCanvas 留英文原句「rendered from preserved vector metadata」 → 改：中文版改寫成「字直接從保留下來的向量資料渲染，完全不經過生圖模型」（evidence 另一句 Text nodes are kept outside the diffusion process entirely 支持）。en 也改為白話。
7. 「留給〈把設計判斷拆成四種〉那一篇」像系列分工的規劃句 → 改：改成「可以看〈…〉」並加站內連結與參考資料條目（該篇同批已完成）。en 同步。
8. 會跳過「近年幾篇系統論文」段 → 不改：那段是三層分工的來源依據（LIDA、PosterAgent、LayerCanvas），下一段也據此寫明證據邊界，刪掉分層建議就沒有出處。

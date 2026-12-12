# 審稿紀錄：資料視覺化宣言怎麼讀（order 101）

檔案：`src/content/posts/design/2026-12-10-infographic-dataviz-manifestos.md`（＋ `-en.md`）
日期：2026-12-12。三關依序跑完，問題直接改進中英兩檔。全文紀錄見 `.work/infographic-dataviz-manifestos/evidence.md`。

## post-verify

來源取得（全部 Groundlane 或 curl 取得原文，無降級）：Victor〈Explorable Explanations〉含 2024 postscript（全文）；Lupi〈Data Humanism〉PRINT（全文）；Meeks〈Third Wave〉Experfy 作者轉載（全文；Medium 原版會員限定，研究階段已試 Groundlane／Exa／freedium／Wayback 失敗，見 facet-essays-videos §10）；Makulec & Meeks〈The 4th Wave〉（全文）；Bostock〈Visualizing Algorithms〉（開頭、Sorting、Using Vision to Think、Related Work）；Distill Hiatus（相關段）；Lo 等 2023 PDF 全文（curl＋pdftotext）；Zhao 等 2025 PDF 全文（curl＋pdftotext）；paper_lookup 核刊物（Lo＝IEEE TVCG；Zhao＝arXiv）；NYT 計算機頁、Dear Data 官網。

🔴 已修
1. 初稿「答對中位數 63%→90%，五組都進步」：論文只報整體中位數與 F 檢定，分組只有信賴區間圖，沒逐組報顯著 → 改「整體來看」。
2. 初稿 Distill「宣布停刊」：原文是 one-year hiatus, may be extended indefinitely → 改「宣布暫停一年，並說可能無限期延長」；刪掉自己加的「之後沒有再出刊」（未查證）。
3. 參考資料 NYT 標題寫成 "Is It Better to Buy or Rent?"：頁面實為 "Is It Better to Rent or Buy?" → 改正，網址改 https。

🟡 已修
4. 「畫出不確定性有另一批研究支持」：站內〈把機率畫成可以數的東西〉顯示效果只有 1–3 個百分點 → 改成「已有研究在測怎麼畫讀者才讀得對」並連結。
5. 4th Wave「讀者第一個要問的是 AI」：原文第一問是創作者（人或機器）懂不懂設計原則、有沒有合乎倫理；AI 參與是「誰做的」的一部分 → 改成「要先問是誰做的，包括 AI 是幫手還是主力」。
6. Zhao 等「史丹佛的團隊」：作者含 Michigan-Flint 與 Google Research → 改「史丹佛為主的團隊」。

🟢 Confirmed（逐條對原文）
- Victor：2011-03-10；三種做法（Prop 21 每車 18 美元、濾波器六種表示與 Fc 近似、加州風電按 W 查維基）；"Most interactive widgets dump the user in a sandbox…"；"perhaps readers will learn to be skeptical"；curiosity and laziness；2024 postscript 三句逐字；放棄螢幕、Dynamicland。
- Lupi：副標 peak infographics；"false claim…" 逐字；肯定第一波讓讀者熟悉新語言；四節標題；"Dense and unconventional… promote slowness"；手繪 "data in my mind, but with no data in my pen"；Corriere della Sera 週日文化副刊兩年多；Dear Data 52 週、第一週看時間；"Data-driven doesn't mean unmistakably true"；全文無讀者資料。
- Meeks：Tapestry 2018 keynote；三波內容與代表；"hideous graphics posing as charts"；single visit／multiple visits；"don't know how to evaluate appeal"；Netflix 經驗（十幾份報表競爭、圖片 gif 俏皮配色、chartjunk 規則套太死）；自辦年度調查。
- 4th Wave：2025-02-11 Nightingale；Makulec＝DVS 執行長；democratization；AI supporting or leading role；引 Ajani 2021 說 declutter and focus 讓重點更好記。Ajani 拆開量的結果以站內已上線篇為準（只去雜訊無顯著差、聚焦才有效）。
- Bostock：no primary dataset；more than a tool for finding patterns；動畫 vs 靜態各有長短；NYT 計算機（Carter、Tse、2014）、斜率＝重要性；自述受 Victor 啟發。
- Distill："primary bottleneck is the amount of effort… unusual combination of scientific and design expertise"；50 or more hours。
- Lo 2023：HKUST；IEEE TVCG；六種解說方式來源；五種問題；實驗一 5×25＝125、30 張前後測、63.3%→90%；可探索版只勝文字＋標註（p=.008）；無「不看解說」對照組（依實驗設計描述）；實驗二另 125 人、15 對、接受率 >60%、組間無差；拒絕理由三類；結論句逐字。
- Zhao 2025：預註冊 OSF F86GA；Prolific 美國成人約 600（摘要 605）；三組；四篇 PAIR Explorables；AI Incident Database 情境題；Worldview 靜態「找問題」0.37→0.70、互動 0.46→0.65；LLM 三組部分退步；控制前測後組間無顯著差（Static p=.642、Basic p=.127）；遷移：Basic 顯著較低、Static 與互動無差；互動次數大致不預測進步；摘要原句。
- 站內連結篇名照抄 title（中文取冒號前或全名、英文取冒號前），全部為已上線篇（written-posts.txt）；同批篇目未連結。

範圍聲明：只檢查了文中提出的宣告。

## post-review

- 機械檢查：check:references 本篇兩檔無錯（全站 4 個 error 是同批其他篇的 -en 未寫好）；check:tw 0 blocking；check:no-emoji 過；check-process-leak 兩檔 0；check:links 15 條無壞連結（NYT 403 為擋機器人，Groundlane 已讀到）；check-post-quality：原 `journalism` tag 對不上內文 → 換成 `user-research`（兩個實驗都是受試者研究），`learning-science` 對應兩個教學實驗，保留。
- frontmatter：category design、type deep-dive、series name 中英各自、order 101、lang、tags 全用既有 tag。
- tldr：資訊型，第一句就是結論（三篇是主張，無讀者實驗），第二句給被測過的結果，第三句是動作；無自指、無「不是…而是」。description 描述內容。
- 結構（book-guide-contract）：開頭三段＝誰、何時、為何寫＋讀哪些＋讀完能做什麼 ✓；每篇先講主張與例子，再看支撐 ✓；後來研究（Ajani、Boy／Morais、Lo、Zhao）✓；今天值不值得讀（〈宣言還值得讀嗎〉）✓；回答系列問題（規則可從宣言來，但只當預設值）✓；跨篇工具（主張／例子／證據三層）＋今晚動作 ✓。
- 後續研究段約占正文三分之一，未過半。
- 對象覆蓋：遮掉「被測過的那一句」以後，讀者仍說得出三篇各主張什麼、舉了什麼例子 ✓。
- 範圍卡：三波說 ✓、Data Humanism ✓、Explorable Explanations ✓、Bostock ✓、Lo 2023 ✓、Stanford 2025 ✓；讀者能分主張、例子、證據三層 ✓。
- 圖表：沒有 diagram fence；用兩張表（三波對照、三篇宣言主張／例子／證據／後來實驗）。內容是並列比較，比較矩陣用表格最直接。
- 🟡 已修：「顯著」第一次出現補白話（差距大到不太像碰巧）；「預註冊」第一次出現補白話。

## post-polish

- register-scan（zh）初跑：長句 20 句、引述 6、數字密度 2 段 ≥4、但書 17%、模板化轉折 0、姓名當主詞 0。
- 已改：拆開 17 句長句（開頭介紹、作者背景、Netflix 經驗、4th Wave 介紹、Ajani 拆解、《晚郵報》、Dear Data、人形圖、Victor 三種做法、Bostock、Lo 方法、拒絕理由、Zhao 方法與結果、系列問題句、今晚動作第 4 點）。
- 引述從 6 減到 3：Meeks single visit、4th Wave AI、Victor sandbox 改成白話轉述；保留 Lupi "false claim"（措辭本身有爭議）、Victor 2024 postscript（作者自承原意被用歪）、Lo 結論（作者自承沒有證據推翻文字就夠）。
- 數字密度：實驗一段原本 125／30／30／63%／90% → 第二個 30 改「另一組同樣多的圖」。開頭段的 4 個數字是三篇年份，保留。
- 複跑：長句 3 句（60–65 字，在可接受範圍）、引述 3、但書 17%。
- writing-phrase-ledger 掃描：0 命中。
- 英文版同步：所有改動中英一起改；英文版不跑 zh 掃描指標。

## 冷讀

限制：任務指示「不要派子 agent」，冷讀由寫稿者本人在完成三關後，只讀渲染後正文（去掉 frontmatter 與連結網址）重讀一次作答，不看研究筆記與 evidence。

1. 論點是什麼？三篇常被引用的資料視覺化文章：Meeks 2018 把電腦時代分成清晰、系統、匯流三波，批評只獎勵看一次的圖；Lupi 2017 反對「兩個圖示加大數字」，主張擁抱複雜、手繪、放脈絡、畫不確定；Victor 2011 主張讓讀者拖動作者的模型來檢驗論證，2024 年說這個詞被用歪成教學互動圖。✓ 答得出。
2. 作者怎麼說，和後來研究差在哪？三篇的支撐都是作者作品與經驗，沒有讀者實驗；第四波引 Ajani 時把去雜訊與聚焦合成一條，實驗其實只支持聚焦；互動解說的兩個實驗（Lo 2023、Zhao 2025）讀者都有進步，但互動版沒有贏過文字或靜態 PDF；Victor 的原意（改模型反駁）沒被測過。✓
3. 讀完能做什麼？對系列問題多了什麼？把設計原則或 AI 出圖規則逐句標主／例／證，標證的點進去看拆開量了什麼，標主或例的做兩版找 3–5 人用理解題測；系列問題（哪些判斷能交給規則）多了一個分法：從宣言來的規則只當預設值。✓
4. 看不懂或像中國用語的詞：初讀卡在「顯著」「預註冊」→ 已補白話。「遷移」第一次出現時有「把學到的東西用到其他主題的題目上」跟著，可懂。「反應式文件」「可探索的例子」各有例子說明。「民主化」有冒號後解釋。無規劃用語（order、範圍卡、弧線）出現。

## Codex 獨立冷讀（2026-12-12）

冷讀者：Codex 扮演沒有設計背景的台灣工程師，只讀中文正文。主張與今晚動作都答對。中英同步改。

| 回饋 | 處理 |
|---|---|
| 「把編碼寫成規格」以為是寫程式 | 改：表格寫成「把『資料對到位置、長度、顏色』的規則寫成規格」 |
| 「知覺精確度」不知指什麼 | 改：補「讀者從圖上讀出數值能讀得多準」 |
| 「條件句」用文法名詞描述因果主張 | 改：「是作者的推論，沒有被量過」 |
| 「互動版至少和靜態版一樣好」分不清是一樣還是分不出 | 改：「互動版和靜態版這次分不出高下」（evidence：Static vs Explorable 遷移 p=.19，無差） |
| 開頭「只有一個主張被測」不知道是誰的 | 改：點名是 Victor 路線的「互動解說讓讀者學得更好」，測的是教學用途 |
| 翻譯腔：「從主結構進去往旁支讀」「資料集的世界觀」「支持更好的知識遷移」 | 改：前者改白話；後者補原篇名 Datasets Have Worldviews、改稱「資料集的觀點」；摘要引述改成白話轉述並在「遷移」後補括號說明 |
| 簡報式小標「實驗一量學習」「實驗二量說服」「組內看」 | 改：改成問句式小標與「各組拿自己的前後測比」 |
| 規劃句「先把工具講清楚⋯⋯」「這篇多給了一個分法」 | 改：前句刪除；後句改「三篇宣言讀下來，可以得到一個分法」 |
| 會跳過 Distill 停刊段 | 不改：這段是「互動解說路線的代價」的唯一證據（製作工時、需要雙專長），刪掉後〈Bostock〉一節只剩好處 |

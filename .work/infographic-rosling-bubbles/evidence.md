# 查證紀錄：Rosling 的動畫氣泡圖（2026-12-12）

全文快照（pdftotext）在 scratchpad，主要逐字對照如下。

## 一手來源與讀取範圍
| 來源 | 工具 | 範圍 |
|---|---|---|
| Robertson et al. 2008 TVCG PDF（microsoft.com） | curl + pdftotext | 全文 |
| Brehmer et al. 2020 TVCG PDF（microsoft.com） | curl + pdftotext | 摘要、引言、4.4 結果解讀、5 討論、結論（結果數字表未逐格抄） |
| Rogers et al. 2025 CHI EA PDF（tufts.edu） | curl + pdftotext | 全文（含附錄前） |
| TED 逐字稿 | Groundlane web_fetch 只回 newsletter 殼；render=always 回 upstream closed；改 curl 抓頁面 __NEXT_DATA__ 解析 transcriptData | 全文 + videoData（recordedOn 2006-02-22、duration 1176 s、viewedCount 16,148,163，2026-12-12） |
| Gapminder History 頁 | Groundlane web_fetch | 全文 |
| Gapminder Tools guide PDF | Groundlane web_search 找到 + curl | 全頁（含 Trails on/off） |
| IEEE VIS ToT 頁 | Groundlane web_fetch（question） | Robertson 2008 = 10-Years InfoVis ToT，Awarded at VIS 2018 |
| YouTube hVimVzgtD6w | oEmbed | TED 官方頻道上傳 |

toolDegradation：TED 頁 Groundlane 擷取失敗兩次（article 擷取空殼、render=always 連線中斷），以 curl 直接抓 HTML 解 JSON 取得完整逐字稿。

## 逐條主張
- Trendalyzer 2003 由 Hans、Ola、Anna Rosling 做出：Robertson §2「created by Hans, Ola, and Anna Rosling in 2003」✓
- Gapminder 2005-02-25 斯德哥爾摩成立、Mind the gap 命名、2007 Google 收購、團隊搬加州：History 頁 ✓；命名由來見 TED 逐字稿 [931] ✓
- 學生 1.8/5、「preconceived ideas」、Tintin、we/them、hypothesis-generating：TED 逐字稿 [46][97][163][1077] ✓
- 「It's China there, moving against better health there」「green Latin American…」「Bangladesh still among the African countries」：[226][251] ✓
- 先問「Are the students right?…」：[178] ✓；US vs Vietnam [290]；South Korea/Brazil/Uganda [705]；split sub-Saharan Africa「when it bursts」[557]；Uganda quintiles [804]；「we put trails on them」[744] ✓
- Robertson 預備實驗發現 narrator 是關鍵：§3 第一段 ✓
- 三種畫法細節（10 s / 25 年；traces 透明度；SM 依洲分組、泡泡大小改表時間方向）：§3.1、§3.2、§4、§5.2 ✓
- 資料：UN Common Database 1975–2000，18 與 80 國：§5.3 ✓（正文只寫「小、大兩組」）
- 題目例句：Table 1 ✓
- 各 18 人；簡報組六人一組、講者描述相關但不同趨勢、第一次播放選取相關國家、重設後說出題目再播第二次、作答只見最後一年不能重播：§5.5.1、§5.5.2 ✓
- 整體正確率 65%：§5.6.1 ✓；Visualization 主效果 F(2,68)=4.18，SM > Animation（posthoc p<.001），Traces 不可區分：✓（主效果為兩種用途合併，正文寫「合起來看」）
- 時間：簡報 Animation 15.80 s、SM 25.30、Traces 27.80；分析 Animation 83.10、SM 45.69、Traces 55.01：§5.6.2 ✓
- 分析組動畫重播多次但正確率未顯著高於簡報組：§5.7 ✓
- G5 enjoyable overall 4.8、G3 SM 3.7、G1 Traces 3.4、G9 lost track 4.8（0–6）：Table 4 ✓
- 引語 fun / exciting / emotionally touching / the dots flew everywhere / I was following it until then…：§5.7 ✓
- 偏好票數 Presentation large: Traces 8 > SM 6 > Animation 4：§5.6.3 ✓
- 作者建議分析用 SM、簡報用動畫；clean story、too many points、reversals、not in synchrony：§6 ✓
- 簡報組快因不能重播：§5.7 第一段 ✓
- 未測泡泡大小、引 Cleveland & McGill：§4 ✓
- 「is telling a story… primes the observer…」：§2 ✓
- Brehmer：96 crowdworkers、手機、9 題、16 點、25 時間步、12.5 s；SM 7/9 題較快；準確 5 題無差、3/5 SM 較準、1/8 動畫較準；SM 自評信心略低；長度角度 vs 反向離群的解釋；建議先動畫後轉 SM：摘要、§1、§4.4、§5.1、§5.2 ✓
- Rogers：C1–C4 分類、測 C3；exp1 Azure TTS、調暗非相關元素、可拖動、58 s、清理後 32/34、20 題、t(67)=0.05 p=0.96；兩題參與感 χ² 顯著；作者在 §6 寫「it appears the distributions for static are generally more in agreement that 'The visualization was fun to explore'」；exp2 PCP、離群／正負相關提示、93/86、Mann-Whitney p=0.065、靜態組 Mental Demand 與 Effort 較高、四題參與感皆無差；「not categorically better」「tradeoffs between their engagement benefits and costs」：✓
- 研究筆記 facet-classics §5.5 寫「影片組在 fun to explore 等兩題參與感顯著較高」與原文方向不符（原文只報 χ² 顯著，作者解讀靜態組較同意 fun）；正文依原文寫。
- Rogers exp2 觀看時間段落文字前後矛盾（先寫 no significant difference，又報 KS D=0.277 p=0.002 並 reject），正文不引用觀看時間。
- TED 官網觀看數 16,148,163（2026-12-12，videoData.viewedCount）；Rogers 2025 寫「Just shy of 20 million views」，正文採官網數字並附月份。

## 沒用的來源
- Hu et al. 2024（JOV 會議摘要，無全文）與 Huth et al. 2023 綜述：本篇三份實驗全文已涵蓋範圍卡要求，未採用。

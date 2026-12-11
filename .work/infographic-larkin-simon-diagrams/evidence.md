# 查證紀錄：Larkin & Simon 1987 導讀

日期：2026-12-12（檔名日期依系列慣例 2026-12-10）。未派子 agent。

## 取得方式

| 來源 | 取得 | 範圍 |
|---|---|---|
| Larkin & Simon 1987, Cognitive Science 11, 65–99 | curl UCSD 課程鏡像 PDF → pdftotext（36 頁含封面） | 全文讀完：摘要、§1 定義、§2 滑輪、§3 幾何、§4 人造圖、§4.4 心像、§5 結論、參考文獻 |
| Cheng 2004, Diagrams 2004 LNAI 2980 pp.242–260 | Groundlane web_search（exa）找到 UCSD kirsh 鏡像 → curl＋pdftotext | 全文讀完 |
| Bauer & Johnson-Laird 1993, Psych Sci 4(6) 372–378 | Groundlane web_search 找到 modeltheory.org PDF → curl＋pdftotext | 全文讀完（預備研究、正式實驗、結果、討論） |
| Blake et al. 2021, JoLLI 30:557–600（OA） | Groundlane web_search → Springer OA PDF → curl＋pdftotext | 摘要、方法、研究一人數與組別、結論段 |
| Heijstek 2012 博論 ch.6（based on ESEM 2011） | curl Leiden 典藏 PDF → pdftotext | 全章：設計、受試者、結果 6.5.1–6.5.7、建議、結論 |

Groundlane web_search 正常（tavily unavailable，exa 回應）。PDF 用 curl 直接下載（Groundlane document_parse 會把整份文字灌進上下文，改用本機 pdftotext 後 grep）。

## 逐條核對（正文主張 → 原文）

Larkin & Simon 1987
- Bartlett's 說是中國諺語、"the Chinese seem not to have heard of it"：p.65 ✓
- 資訊等價／計算等價，出自 Simon 1978：§1.1.1 ✓
- 搜尋、辨認、推論三個程序：§1.2.2 ✓
- 塞爾維亞／克羅埃西亞字母例、物理老師 "refuse to draw diagrams"：pp.70–71 ✓
- 產生式系統、資料結構在紙上、規則在腦中：§1.1.2 ✓
- 滑輪題文字、"everyone we've observed reaches for pencil and paper"：§2.1 ✓
- 四條規則 P1–P4、七步：表 1b、§2.2 ✓
- 線性注意力假設、"if a production specifies that some element may not appear, then all data-structure elements must be searched"：p.76 ✓
- 表 2 各步搜尋數 25/7/20/19/14/22/31，合計 138；第 1 步 P1、第 7 步 P4（兩者都有「no other rope」條件）：pdftotext -layout 第 600–645 行 ✓（25+7+20+19+14+22+31=138）
- 圖解版：相鄰＝同一條敘述提到；"At most there are two possible adjacent locations"；false effort "fail immediately"；省去標籤：§2.3 ✓
- 幾何題敘述：§3.1 ✓；表 5 part (b) 40 條 vs part (c) 5 條；OPS5：given 15、perceptual +78 in 41 steps、geometry +10 in 5 steps：p.90 ✓（正文只寫 40／5 與「大部分步驟花在知覺元素」，41/46 步）
- 推論兩邊都是四次：p.93 ✓
- 人造圖三例與 k 元稅的結論（價格漲但小於稅、數量減、需求越平價格漲越少數量掉越多）：§4.1 ✓
- 三性質 locality / minimal labeling / perceptual enhancement：§4.2–4.3 ✓
- "We have no new evidence to offer"（心像）：§4.4 ✓
- 結論 "None of these points insure…"、"useful only to those who know the appropriate computational processes"、"needs also the knowledge of how to construct a 'good' diagram"：§5 ✓
- Table 5 "hard to understand (for good reason…)"：p.87 ✓
- 頁數 65–99 = 35 頁；§2 為 pp.72–82 約十頁 ✓

Cheng 2004
- "apparently been no direct empirical evaluation"：§1.1 ✓
- 36 名 Nottingham 非工程科系大學生、3×3 混合設計（表示法受試者間、複雜度受試者內）、依變項解題時間、正確率 ceiling：§2.1 ✓
- 文字約為圖的 4–6 倍、表格 3–5 倍：Fig.7 段 ✓
- 表格 vs 文字只在高複雜度顯著（U=14.0 p<.01）：表 2 ✓
- 34/36 份表格全填：§4 ✓
- 圖優勢在最簡單題最大；對稱與單一繩子捷徑（"may simply have inferred"，屬推測 → 正文寫「Cheng 推測」）✓
- 結論：位置索引是部分解釋，整體結構支援規劃 ✓
- 作者單位 Sussex ✓

Bauer & Johnson-Laird 1993
- 引 L&S p.71 推論段落 ✓
- 雙重選言例句 ✓
- 預備研究：方塊＝inclusive、圓加叉＝exclusive；28% vs 32% 無效果；檢討「arbitrary symbols」✓
- 正式：電路（並聯開關＝或、連動開關＝否定）、人物形狀塞城市槽；48 名普林斯頓大學生，每組 12；74% vs 46%（F=14.9）；99 s vs 135 s（摘要「about 35 s」；正文只寫「比較快」）✓

Blake et al. 2021
- 「first evaluations of free rides and observational advantages in visualizations of sets compared to text」✓（正文限定「在集合圖上」）
- 研究一 404 名 Prolific 受試者；組別 T、L&T、V&T、E&T ✓
- 結論：Euler、linear 有效支援；Venn "sometimes led to significantly worse task performance" ✓
- 受試者留言 "[the Venn] diagrams made things much more difficult, had to focus on descriptions" ✓

Heijstek（ESEM 2011／博論 ch.6）
- ESEM 2011 pp.167–176 ✓
- 47 名；Victoria University Wellington 與 Leiden 學生，另有業界開發者（分項加總 48，與總數 47 不一致 → 正文不寫細項）✓
- 每架構一頁文字一頁圖、media dominance（verbose 一方）輪換；13 題；錄影、放聲思考；UML ✓
- 無顯著差異（正確數、時間），拒絕 H1；拓樸題亦拒絕 H2 ✓
- 主要用文字者分數顯著較高（τ=0.281）；偏好圖者高估圖 ✓
- 77% 母語非英文；語言距離與正確數負相關（τ=−0.289）✓
- 13 題中 10 題先看圖；回答拓樸題時較常用圖（U=6.5）✓
- 建議兩者並用、拓樸也加文字 ✓

站內連結
- 〈「研究顯示」能信幾分〉的三個問題：該文 tldr ✓
- learning/2026-10-13-diagrams-in-teaching-articles 存在 ✓

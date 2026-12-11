# 查證紀錄：框、線、箭頭不是裝飾（order 50）

查核日：2026-12-12。全文以 curl 下載 PDF → `pdftotext -layout`（快照在 session scratchpad `o50/`），網頁用 Groundlane `web_fetch`（MCP 正常，未降級）。

## 讀過全文的來源

| 來源 | 取得 | 用到的原文 |
|---|---|---|
| Larkin & Simon 1987 | mechanism.ucsd.edu PDF 全文（文中連 Wiley pdfdirect，check:links 403 擋機器人） | "Whether a diagram ... is worth 10,000 words depends on what productions are available for searching the data structure, for recognizing relevant information"；結論 "diagrams are useful only to those who know the appropriate computational processes"；"It does not ensure that a particular diagram does group such information together"；問題為 pulley problem 與 geometry；方法是 production system 模擬 |
| Tversky 2011 Visualizing Thought | tc.columbia.edu PDF 全文 | §3.2.2 "Lines connect, bars contain"；§3.2.3 LAN clothesline（Corter et al. 2009 / Nickerson 2008；"students in information design"）；arrows "Their ambiguity can cause misconceptions and confusion"、用途清單、教科書調查 "with no visual way to disambiguate them"（Tversky et al. 2007）；§3.2.4 boxes "What is in the box creates a category, leaving open the basis for categorization" |
| Heiser & Tversky 2006 | tc.columbia.edu PDF 全文 | Exp1：80 名 Stanford 心理學入門課，67 人完成（34 無箭頭／33 有箭頭）；functional units M = 2.24 vs 1.26（+78%，正文寫「約八成」），structural 1.65 vs .52。Exp2：240 人→196；functional 62/93（66.7%）畫箭頭，structural 16/103（15.5%，正文「不到六分之一」），16 人全為高能力者。例句 "The bicycle pump is a tall cylinder…"、"brake fluid enters and travels…down the tube" 是論文舉的描述類型例句（正文寫「像…這種句子」） |
| C4 model Notation | Groundlane web_fetch | title 寫 type & scope；key/legend 列 shapes, colours, border styles, line types, arrow heads；"Every line should represent a unidirectional relationship"；"Every line should be labelled…avoiding single words like, 'Uses'"；容器間標 technology/protocol |
| Ilograph 7 Common Mistakes | Groundlane web_fetch | #2 mixing abstraction（function → DynamoDB）；#3 overlapping concerns；#4 "unlabeled arrows are almost always wrong"，例外：同標籤靠很近的一排、重疊；#5 misleading composition（AZ 畫在 VPC 內）；#7 missing explainer text |
| Schreiber, Abbad-Andaloussi & Weber 2024 | KIT 典藏 PDF 全文（CC BY） | 46 人，受試者內（每人 local/global 各 4 題）；BPMN 模型 41 活動；Table 2：accuracy 0.978 vs 0.739、efficiency 54.1 vs 117.6 秒、perceived difficulty 0.62 vs 1.89，皆 p < .001；search entropy n = 44。比的是同一模組化模型下 local vs global 題，不是拆 vs 不拆（正文已寫明） |
| Heijstek 2012 博論第 6 章（based on ESEM 2011, Heijstek, Kühne, Chaudron） | Leiden 典藏 PDF | 47 人；"neither diagram- nor text-dominance had a significant effect on correct answers given nor on the time spent"；77% 非英語母語；62% 以圖為主／38% 以文字為主；文字組分數顯著較高（τ = 0.281）；圖組較快、自評圖較有效，"Diagrams seem to offer a specific group of developers a false sense of confidence"；經驗多者較常用文字（τ = 0.273）；10/13 題先看圖。ESEM 原論文（doi 10.1109/esem.2011.25）未讀，正文 inline 連結指向博論典藏頁，參考資料兩者並列並註明博論為擴充版 |

## 研究筆記交叉對照

seg-D S30–S33、S37、S39、S40 皆標 ✅，數字一致。seg-D S34 Figl 2024 為 ⚪（付費），本文未用。Subramonyam 2024、Schmidt 2024 不在範圍卡要求內，未用。

## 刻意不寫

- Levie & Lentz「46/55 個實驗」：⚪，計數不一致，未用。
- 「架構圖比流程圖更嚴重」之類比較：無來源，初稿一句已改為「也一樣」。
- 「沒有人直接測過架構圖箭頭」：屬查無結果的全稱句，改為「推到架構圖是延伸」。

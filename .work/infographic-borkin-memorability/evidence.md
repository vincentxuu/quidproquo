# evidence：infographic-borkin-memorability（2026-12-10）

全文抽取：scratchpad borkin-mem/（pdftotext）。以下每條都回原文對過。

## Borkin et al. 2013〈What Makes a Visualization Memorable?〉IEEE TVCG 19(12)（InfoVis 2013）✅ 全文
PDF: https://vis.csail.mit.edu/classes/6.859/readings/pdfs/Borkin-WhatMakesAVisualizationMemorable.pdf
- 作者：Borkin, Vo, Bylinskii, Isola, Sunkavalli, Oliva, Pfister（Harvard SEAS＋MIT CSAIL/BCS）。
- 動機：chartjunk 爭議（Tufte、Few vs Bateman 2010、Hullman 2011）；方法照 Isola et al. 2011 場景記憶度（MTurk Memory Game）。
- "Clearly, a more memorable visualization is not necessarily a more comprehensible one."（§1）
- "we studied the memorability of visualizations as images"；"While we did not specifically study the memorability or comprehensibility of the underlying data"
- 摘要："Altogether our findings suggest that quantifying memorability is a general metric of the utility of information"
- 資料：爬 5,693 張 → 2,070 張單一面板；410 張 target（約 20%）；145 good／103 bad／162 medium data-ink；其中 17 張長寬比 >3:1 被濾掉（→ 393）。
- 受試：MTurk，276 HITs，261 人通過練習；每張 target 平均 87 個回應；年齡 16–66，平均 33.1。
- 程序：每張 1 秒、間隔 1.4 秒；看到重複就按鍵；重複間隔 91–109 張；每關約 120 張、4.8 分鐘、最多 17 關；每關 0.40 美元。
- 指標：HR、FAR、d'（Z(HR)−Z(FAR)）。
- 結果：平均 HR 55.36%、FAR 13.17%；場景 67.5%、臉 53.6%。半數拆分一致性 Spearman HR 0.83、FAR 0.78、d' 0.81。
- 有可辨識物件（pictogram）M=1.93 vs 無 1.14（t(297)=13.67）；7+ 顏色 1.71 vs 2–6 1.48 vs 1 色 1.18；高視覺密度 1.83 vs 低 1.28；data-ink bad 1.81 vs good 1.23。
- H4、H5（低密度、極簡較好記）被推翻；H6（常見類型較好記）被推翻；diagrams、grid/matrix、trees & networks 最好記；table 去掉 pictogram 後最不好記。
- 來源：infographic（Visual.ly）M=1.99 最高；government M=0.86 最低。作者提醒 Visual.ly 經過篩選、刻意吸睛。
- "This memorability study design does not evaluate the cognitive impact or engagement of the visualization."；"we have measured how visualizations would be remembered if they were images."
- 結論段："We do not want just any part of the visualization to stick (e.g., chart junk), but rather we want the most important relevant aspects of the data or trend the author is trying to convey to stick."
- 未來工作："memorability – i.e., treating visualizations as scenes – does not necessarily translate to an understanding of the visualizations themselves. Nor does excessive visual clutter aid comprehension"

## Borkin, Bylinskii et al. 2016〈Beyond Memorability〉IEEE TVCG 22(1)（VIS 2015）✅ 全文
PDF: http://olivalab.mit.edu/Papers/07192646.pdf
- 393 target（同 2013）＋393 filler；LabelMe 標註元素（title、axis、legend、HRO、annotation…）；標記 data／message redundancy。
- 受試：33 人（17 女 16 男），Cambridge／Boston 在地招募，平均 22.9 歲；每人約 100 張；EyeLink1000 眼動；25 美元。
- 三段：encoding 每張 10 秒（20 分鐘）→ recognition 100 舊＋100 新各 2 秒 → recall：模糊化（40px Gaussian、60% 大小）後寫「盡量詳細描述」，20 分鐘。
- 描述品質 0–3，三位專家一致決評分。共 2,733 則描述（374 張；Sec.5 寫 2,449，論文內不一致，文章不引這個數）。
- 10 秒 HR 79.70% vs 1 秒 55.61%；兩研究排名 Spearman 0.62。
- 最可辨識的三分之一 74% 有可辨識物件，最不可辨識三分之一只有 8%。辨識時注視最久：標題 274ms、物件 246ms。
- 標題：有標題時 59% 被注視、46% 被寫進描述；有標題描述品質 1.90 vs 無 1.30；上方 76% vs 下方 63% 被注視；政府圖：上方 85% 注視／59% 描述，下方 62%／46%。
- 範例："66% of Americans feel Romney Performed Better Than Obama in Debates" vs "Cities"；新聞 "Broken Promises" 標題不如說明段。
- pictogram：描述品質 2.01 vs 1.50；"some pictograms can hurt the understanding … if the link between the data/message and the pictogram is not clear, people may misunderstand"
- redundancy：message 1.99 vs 1.59；data 2.01 vs 1.70；"no causal conclusions can be made"。
- at-a-glance HR 與描述品質 Spearman 0.34（infographic 內 0.24）；"we cannot make any causality assumptions"；"a third factor (e.g., relevance of topic to viewer)"。
- 摘要："visualizations memorable 'at-a-glance' are also capable of effectively conveying the message… Thus, a memorable visualization is often also an effective one."
- 結論引 Doumont："we must first get them to pay attention"；"memorability is one way to get there"。
- 註腳：MASSVIS = Massachusetts (Massive) Visualization Dataset，http://massvis.mit.edu（Groundlane web_fetch 200，頁面為模板，資料集說明在）。

## Li & Chen 2018 IEEE SciVis（short）✅ 全文 arXiv 1808.00607v2；DOI 10.1109/scivis.2018.8823764
- 驗證實驗：從 Borkin 資料隨機 50 張、每張約 45 回應，排名相關 0.69。
- 228 張 SciVis、677 MTurk；1 秒＋1.4 秒同程序；"visualizations with multiple colors and cluttered layouts tend to be harder to remember, contradicting previous studies in infographics."；作者稱 preliminary。

## Kong, Liu & Karahalios 2019 CHI ✅ 全文 https://hidykong.com/papers/Kong-CHI19-titles.pdf
- Qualtrics，每條件 100 人，依美國人口比例配額；兩張圖（敘利亞難民、美國軍費）。
- miscued：回憶主訊息 topic 105（53%）、title 68（34%）、visualization 27（14%）；contradictory：93（47%）、64（32%）、41（21%）。
- 72–87% 認為資訊中立。無對齊基準條件（作者自承）。

## Wang, Jiao, Bâce & Bulling 2022 VisRecall, IEEE TVCG 28(12) ✅ 全文 arXiv 2112.15217v4
- 200 張（MASSVIS 隨機、排除 infographic、補 scatter），1,000 題五類；MTurk Master，305 人；10 秒與 20 秒 encoding；回答時圖模糊化。
- 辨識正確率平均 0.83；題目正確率平均 0.49。標題題 0.66 最高。
- 與 Borkin 2016 描述品質的相關 0.35（31 張重疊）。
- 高回想低辨識的象限是空的："visualisations have to be sufficiently memorable before they become recallable"；高辨識低回想："simple monotone plots with few embellishment (e.g. isotype plots)"；高高："big and highlighted title and some explanatory text"。

## Arunkumar, Padilla, Bae & Bryan 2023 IEEE VIS ✅ 全文 arXiv 2307.10571
- 500 張；Prolific 265 招募、排除 15 → 250；每張 10 秒、-10 image 到 +10 information；一致性 0.82。
- 實驗 2：100 張、101 人（57 大學年齡 STEM、44 位 50+）現場；看 30 秒、評分 15 秒、口述 30 秒。
- 軸＋刻度：d≈0.89–0.91；標題 d=0.86；大量文字標註 d=0.85。
- "visualizations internalized as 'images' are less effective in conveying trends and messages, though they elicit a more positive emotional judgment"
- 探索性（"As this work is exploratory"）；不評長期記憶（"We do not evaluate … long-term memorability"）。

## 讀了但不放正文
- Arunkumar, Padilla & Bryan 2025 CGF（n=104，30 秒口述回憶的時間序列，資料集同 2023 的 100 張）：與 2023 同組資料延伸，加進正文會變旁支。https://chrisbryan.github.io/assets/pdf/arunkumar2025modeling.pdf ✅
- 2024+ 有無重做 2013 記憶遊戲：Groundlane web_search 兩輪（replication／2024 2025 memorability）只找到 VisRecall++ 2024（眼動預測回想）、ML 預測學生論文、MR/VR 記憶 2024，沒有用 1 秒記憶遊戲重做的；與 seg-B 結論一致。

## 工具紀錄
- Groundlane web_search／web_fetch 正常；PDF 用 curl 下載後 pdftotext（Groundlane web_fetch 文件說明 PDF 改用 document_parse，直接下載較省）。

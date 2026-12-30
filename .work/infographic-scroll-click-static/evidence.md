# 查證紀錄：infographic-scroll-click-static（order 79）

日期：2026-12-12。研究筆記：`.work/research/infographic-design/new-scrolly-slides-tools.md`（A1–A4）、`seg-C-text-narrative.md`（Agarwal）。
取得方式：PDF 以 curl 下載後 pdftotext 全文 grep（暫存 scratchpad/src79/）；HTML 以 Groundlane `web_fetch`（question 模式）。無工具降級。

| 正文宣稱 | 來源與原文 | 判定 |
|---|---|---|
| McKenna 2017：240 人；動畫轉場影響投入、控制層級不影響；理解無大差 | PDF 摘要「crowdsourced study with 240 participants」「visuals and navigation feedback … impact … engagement, while level of control … may not」；正文「We did not find any major differences in comprehension across condition pairs」；stepper vs scroller「did not find a significant difference in engagement」 | Confirmed |
| Song 2022：125 人、長捲動 vs 投影片、記憶題答對率高約 6 個百分點（74.5% vs 68.3%，F=5.47, p=0.02）、理解無顯著差、投影片較 upset、可快速往回捲解釋 | PDF Table 6 與 Genre 段；「quick scrolling upwards versus reloading a prior slide」；「more upset when viewing dynamic slideshows (F = 6.57, p = 0.01)」；理解「not a significant difference (F = 0.92, p = 0.34)」 | Confirmed |
| Song 組間不平衡：捲動組對網路、電腦較有興趣與熟悉，作者說優勢可能來自動機 | 「Factor 2 was assigned between subjects… Participants who viewed longform infographics reported a greater interest in the internet (6.3/7 versus 5.2/7)… the generally observed benefit of long form infographics instead may be explained by increased participant motivation」 | Confirmed（研究筆記未記，本次補） |
| McKenna 翻頁版有進度點與回上一步 | 研究筆記 A1 解讀；McKenna 文中 stepper 有 navigation progress widget（S-9 例） | Confirmed（single-source，研究筆記＋原文 stepper 定義） |
| Méndez & Such 2026：N=454；捲動式與純文字理解無差、營養標示略勝；捲動式投入較高、負擔較低、清楚感較高 | Table 2：Scrollytelling 0.755、Text 0.736、Nutrition Label 0.781（唯一 CI 不含 1）；「Scrollytelling delivered/considered higher Enjoyment, Engagement, and Perceived Clarity than Text」；摘要「higher engagement, lower cognitive load」 | Confirmed |
| 互動圖答理解題時間比捲動式與純文字多約一分半鐘（328 vs 240 秒中位數）、答對率沒有比較高 | 「Scrollytelling and Text … fastest (median ≈ 240s), while Interactive Vis required substantially more time (median ≈ 328 seconds)」；量的是填理解問卷的時間，不含 90 秒強制瀏覽 | Confirmed（正文寫「答理解題花的時間」） |
| Chen 2026：25 人；理解無顯著差；互動形式投入較高 | 摘要「Comprehension did not differ significantly across conditions」「both interactive techniques also received higher engagement ratings」；「twenty-five participants」 | Confirmed |
| Agarwal & Anuva 2026：8 人、理解無差、自由探索較快、捲動式較連貫好看投入 | PDF 摘要原文 | Confirmed |
| Solen 等 2026：243 篇；77% 自陳量表；比較型研究零定義；品質普遍偏低 | 「Self-report measures appeared in 77% of the articles (152/197)」（197＝有做研究的篇章）；「zero of the visualization articles which conducted studies to compare a system to a baseline or to compare alternative systems included a definition」；摘要「overall quality … is poor, often with weak evidence」 | Confirmed（正文寫「有做研究的篇章裡 77%」） |
| 楊佳真 2024 臺大資管碩論 | 只讀摘要（華藝全文需授權；研究筆記 A-16 🟡） | 正文標「只讀到摘要」 |
| Tse 2016 投影片：steppers/tabs/sliders、readers weren't getting to all of the content、readers just want to scroll、規則二原文、規則三、改變清單 | 投影片 PDF 全文（pdftotext） | Confirmed |
| Aisch 2017：85% 是一個顯眼按鈕的點擊率；讀者沒忽略圖只是沒按；不要把重要內容藏在互動後；15% 不是沒有人 | vis4.net 原文腳註與正文 | Confirmed |
| NN/g 2018：74% 觀看時間在前兩個畫面；fold 後注意力急降 | nngroup.com 原文「74% of the viewing time was spent in the first two screenfuls」「sharp decrease in attention following the fold」 | Confirmed |
| Pew 2016：1,000 字以上長文平均投入約 123 秒（約兩分鐘） | Pew 原文「articles 1,000 words or longer … 123 seconds compared with 57」 | Confirmed（「字」指英文單字，正文寫「英文字」） |
| Chartbeat：55% 主動停留不到 15 秒；方法未公開 | TIME 原文「a stunning 55% spent fewer than 15 seconds actively on a page」（20 億次造訪、一個月）；文中無方法說明 | Confirmed |
| Roth 2026：NYT 與 WaPo 圖表組 Twitter 分享的含地圖新聞；2014、2021 兩段；無互動 72%→78%；2021 互動 9/41 vs 動畫 8/41；「confirming Tse's (2016) argument」；捲動式增加取代靜態圖像報導；投影片與旁白動畫幾乎不見 | PDF：取樣「only included news stories with maps posted on … @nytgraphics and @PostGraphics on Twitter」；「+6% increase … from 2014 (72%) to 2021 (78%)」；「only one more news story had some form of interactivity (9/41…) compared to animation (8/41…)」；結論段原文 | Confirmed |
| 大編輯部的理由是讀者行為與製作成本 | Tse 投影片「readers just want to scroll」與規則三「getting it to work on all platforms is expensive」 | Confirmed |

未用：Houtman 2025、Tjärnhage 2023、Oesch 2022、Dowling & Vogan 2015（皆 🟡，結論不依賴）。Conlen 2019 數字不重寫，連到站內 interactive-figures 篇。

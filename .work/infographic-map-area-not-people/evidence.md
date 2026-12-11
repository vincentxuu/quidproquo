# evidence：infographic-map-area-not-people（order 41）

查核日期 2026-12-11。全文副本在 session scratchpad（未進 repo）；下列引句都從全文 grep。

| 主張 | 來源 | 取得方式 | 原文 / 核對結果 |
|---|---|---|---|
| 比率適合面量圖、人數要「越大越多」 | Monmonier 2005 Statistical Science | firecrawl_scrape（stealth）PDF 全文 | "Graytone area symbols ... are wholly inappropriate for count data, which are much better served by symbols that vary in size"；"while rate data mesh nicely with the choropleth map's darker-means-more rule, count data require bigger-means-more coding." ✅ |
| 軟體不會警告、手冊拿人數當範例 | 同上 | 同上 | "No warning pops up when a user asks for a choropleth map of count data, training manuals invoke choropleth maps of count data" ✅ |
| 出生數點陣圖，一點一萬 | 同上 Fig. 8 | 同上 | "One dot represents 10,000 births"；"I like the dot array because a state's dots are not only countable but collectively constitute a magnitude symbol" ✅ |
| 366 名波蘭高中生、三種地圖、每十萬人比率、面量圖最好 | Słomska-Przech & Gołębiowska 2021 IJGI | curl MDPI HTML 全文 | "366 students from high schools located in 11 cities in Poland"；"data were presented per 100,000 people"；"better performances were recorded using the choropleth map"；"making this type of map correctly may seem easy, but it is not" ✅ |
| 260 人、dpa／SPIEGEL ONLINE、大區 91.5/91.9%、小區 71.5/60.0%、漏看 30–40%、加圖例仍 15–25% | Schiewe 2019 KN | Groundlane web_fetch 全文（curl 經 jina 失敗） | 全部逐字核對 ✅；43% 自評專家 ✅；Fig. 7 德國等面積格網「topological errors」✅ |
| 菲律賓 2016：媒體用地理地圖、馬尼拉 10% 人口、選民數卡托圖、Marcos 贏較多省但 Robredo 贏普選 | Thinking Machines 2016 | curl 全文 | ✅（"all Philippine media outlets used standard geographic maps"；"10% of the population lives in Metro Manila"；VP 段落） |
| 2022 爆紅地圖「beautiful, precise – and misleading」、北呂宋約 58.5 萬 Robredo 選民被抹除、漸層圖 "aren't as elegant" | Nery 2022 Rappler | curl 全文 | ✅ |
| 二分紅藍地圖增加知覺兩極、自己一票影響變小；連續漸層減弱；Study 2 重現 | Furrer et al. 2023 CRPI | curl PMC 全文 | "dichotomization of electoral maps (not the particular hues) increases perceived voting polarization and reduces a voter's expected influence"；"We replicated the finding that continuous red/blue gradient reduced perceived polarization" ✅ Study 1 為選前、Study 2 用 2020 實際結果 |
| 葉高華比較各種地圖、原作者回應蜂狀圖問題 | 地圖會說話 2012〈避免面積誤導的四種方法〉 | curl 全文 | ✅ |
| 北北基桃面積約 10%、人口地圖近 40%；彰化約南投 1/4、人口＝南投＋台東＋新竹縣 | 銳傳媒 2014 鄭良瑩 | curl 全文 | ✅（「只占10 %面積…將近40%的比重」「彰化縣論面積…大約只有隔鄰南投縣的四分之一…129萬的人口，剛剛好是南投縣、台東縣及新竹縣等三個國民黨勝選縣市的總和」） |
| Gastner 2005 開頭「conventional maps ... misleading picture」 | ACS 8(1) | curl PDF | ✅ |
| Nusrat 2018：33 人、連續與 Dorling 好且受喜愛、矩形是 outlier；前人回顧 augmented choropleth 較好 | arXiv/作者 PDF（期刊版卷期未從 PDF 確認，參考資料不寫卷期） | curl PDF | ✅ |
| Fung 2024：無圖例估計集中於真值但分散；圖例＋格線降低離散但傾向低估；比較任務變慢無增益 | TVCG 30(8) | curl PDF | ✅ 作者名 Kelvin L. T. Fung |
| Provin 1977：低估點數、對密度不敏感；錨點、較小點、淺底改善但非定論 | Exa 摘要（Groundlane web_search） | 只讀摘要 🟡 | 正文已註明只讀摘要 |
| Battersby & Montello 2009：麥卡托對心中地圖形狀幾乎沒影響 | Annals AAG 99(2) | curl PDF | "not to have much if any influence on the shape of participants' cognitive maps" ✅ |
| Lapon 2020：97,082 人、準確度隨投影不同但不到心中地圖反映特定投影 | IJGI 9(4) | curl MDPI HTML | ✅ |

未用：Schiewe 2023 Sponge maps、Moser 2025（Springer 經 jina 取不到；正文未引用）；韓國출산지도、AQI 紫爆（屬分級篇）。
自我檢查題 A–D、疫情四種畫法為情境題，未宣稱實際資料。

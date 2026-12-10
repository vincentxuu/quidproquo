# 新主題研究：地圖（M）與不確定性視覺化（U）

日期：2026-12-09｜依 BRIEF-common.md、BRIEF-newtopics.md
既有研究重疊：facet-classics 已有 Snow 霍亂地圖（點地圖神話）、Beck 地鐵圖（不照比例的地圖）；facet-books 只提到 Cairo 書中「隱藏不確定性」一句。下面不重做，只在建議處對接。
全文本地副本（原始 PDF／HTML 轉文字）放在 session scratchpad，未進 repo；原文引句都從全文 grep 出來。

---

## 1. 子題清單

**M 地圖**
- M1 面量圖的「面積≠人口」偏誤（area-size bias、選舉地圖、count vs rate）
- M2 卡托圖（cartogram）與等面積格網：能不能修正 M1、代價是什麼
- M3 點分布圖（dot density）
- M4 分級（classification）：等距、分位數、自然斷點，「同一份資料畫出相反結論」
- M5 二分著色 vs 連續色階（紅藍州、選舉地圖）
- M6 投影（Mercator 效應）
- M7 Monmonier《How to Lie with Maps》本身的論點
- M8 台灣／亞洲案例：選舉地圖、空污地圖、地震震度圖、韓國「出產地圖」

**U 不確定性**
- U1 誤差線被誤讀（within-the-bar bias、CI vs SE、懸崖效應）
- U2 信賴區間 vs 預測區間（推論不確定性讓效果看起來更大）
- U3 HOPs（Hullman）
- U4 Quantile dotplot（Kay）
- U5 颶風錐（cone of uncertainty）與台灣颱風路徑潛勢圖、日本予報円
- U6 降雨機率
- U7 為什麼作者不畫不確定性；研究本身的衝突

---

## 2. 來源表

讀取程度：✅ 讀過全文（附網址；引句見第 3 節）／🟡 只讀摘要或部分／⚪ 確認無公開全文

| # | 來源 | 年份 | 類型 | 讀取 | 網址 |
|---|---|---|---|---|---|
| M-1 | Monmonier, "Lying with Maps", *Statistical Science* 20(3) | 2005 | 作者主張（書的濃縮版） | ✅ | https://projecteuclid.org/journals/statistical-science/volume-20/issue-3/Lying-with-Maps/10.1214/088342305000000241.pdf |
| M-2 | Monmonier《How to Lie with Maps》3rd ed.（Univ. of Chicago Press） | 1991/1996/2018 | 作者主張（書） | 🟡 只讀 M-1（作者自述書的核心），書未讀 | — |
| M-3 | Brewer & Pickle, Evaluation of Methods for Classifying Epidemiological Data on Choropleth Maps in Series, *Annals AAG* | 2002 | 實證（n=56） | ✅ | https://bpb-us-e1.wpmucdn.com/sites.psu.edu/dist/1/84355/files/2024/05/Brewer-Pickle_2002_Epi-Choropleth-Classing_Annals.pdf |
| M-4 | Schiewe, Empirical Studies on the Visual Perception of Spatial Patterns in Choropleth Maps, *KN* | 2019 | 實證（n=260，與 dpa、SPIEGEL ONLINE 合作） | ✅ | https://link.springer.com/article/10.1007/s42489-019-00026-y |
| M-5 | Schiewe, "Sponge Maps": value-by-area 避免 area size bias, *KN* | 2023 | 實證＋方法 | ✅ | https://link.springer.com/article/10.1007/s42489-022-00127-1 |
| M-6 | Schiewe, Dark-is-More Bias Also in Dark Mode?, *KN* | 2024 | 實證（n=214） | ✅ | https://link.springer.com/article/10.1007/s42489-024-00171-z |
| M-7 | Schiewe, Task-Oriented and Change-Preserving Data Classification for Multi-Temporal Choropleth Maps, *KN* | 2024 | 方法（作者主張） | ✅（只 grep 摘要與結論段） | https://link.springer.com/article/10.1007/s42489-024-00163-z |
| M-8 | Moser, Choropleth Maps: Critical Reflections … Educational Context, *KN* | 2025 | 規範／評論 | ✅ | https://link.springer.com/article/10.1007/s42489-025-00203-2 |
| M-9 | Nusrat, Alam & Kobourov, Evaluating Cartogram Effectiveness, *TVCG* | 2018 | 實證（n=33） | ✅ | https://www2.cs.arizona.edu/~kobourov/nak-tvcg16.pdf |
| M-10 | Fung, Perrault & Gastner, Effectiveness of Area-to-Value Legends and Grid Lines in Contiguous Area Cartograms, *TVCG* 30(8) | 2024 | 實證（n=44） | ✅ | https://michael-gastner.com/publications/full_text_pub/FungPerraultGastner2024.pdf |
| M-11 | Gastner, Shalizi & Newman, Maps and cartograms of the 2004 US presidential election results | 2005 | 作者主張（方法示範） | ✅ | https://michael-gastner.com/publications/full_text_pub/GastnerShaliziNewman2005.pdf |
| M-12 | Furrer, Schloss, Lupyan, Niedenthal & Wood, Red and blue states: dichotomized maps mislead…, *CRPI* | 2023 | 實證（Study 1 n=505；Study 2 另一批） | ✅ | https://pmc.ncbi.nlm.nih.gov/articles/PMC9908792/ |
| M-13 | Houtman, Mapping U.S. Elections: An Empirical Analysis of Design Techniques（ICA 摘要） | 2022 | 實證（只有延伸摘要） | 🟡 只有 2 頁延伸摘要，查無正式論文 | https://ica-abs.copernicus.org/articles/5/126/2022/ica-abs-5-126-2022.pdf |
| M-14 | Mennerich & Kinkeldey, Beyond Winner-Takes-All: Grid Cartograms for German Election Results（ICA 摘要） | 2026 | 實證（延伸摘要） | 🟡 只有延伸摘要 | https://ica-abs.copernicus.org/articles/12/86/2026/ica-abs-12-86-2026.pdf |
| M-15 | Battersby & Montello, Area Estimation of World Regions and the Projection of the Global-Scale Cognitive Map, *Annals AAG* | 2009 | 實證 | ✅ | https://people.geog.ucsb.edu/~montello/pubs/area_estim.pdf |
| M-16 | Battersby & Montello, Revisiting the Mercator influence … Web Mercator world（AutoCarto 摘要） | 2014 | 實證（摘要） | 🟡 只有會議摘要 | https://cartogis.org/docs/proceedings/2014/Battersby_Montello_AutoCarto2014.pdf |
| M-17 | Lapon, Ooms & De Maeyer, The Influence of Map Projections on People's Global-Scale Cognitive Map: A Worldwide Study, *IJGI* | 2020 | 實證（n=97,082） | ✅ | https://www.mdpi.com/2220-9964/9/4/196 |
| M-18 | Kessler & Battersby, A critical review of cognition and perception research involving map projections（ICA 摘要） | 2024 | 文獻回顧（摘要） | 🟡 只有延伸摘要；完整版 Kessler & Battersby 2023 未取得 | https://ica-abs.copernicus.org/articles/7/73/2024/ica-abs-7-73-2024.pdf |
| M-19 | Testing the Mercator Effect: … Emphasis Frames, *Communication Reports* | 2024 | 實證（2×2） | 🟡 只讀摘要（T&F 付費） | https://doi.org/10.1080/08934215.2024.2303651 |
| M-20 | Montello & Battersby, Another Look at the "Mercator Effect": Not in Areas but in Directions, *Annals AAG* | 2021 | 實證 | 🟡 只讀摘要（T&F 付費） | https://www.tandfonline.com/doi/full/10.1080/24694452.2021.1931001 |
| M-21 | Słomska-Przech & Gołębiowska, Do Different Map Types Support Map Reading Equally?, *IJGI* | 2021 | 實證（n=366） | ✅ | https://www.mdpi.com/2220-9964/10/2/69 |
| M-22 | Snyman, Coetzee & Rautenbach, Assessing the Suitability of Data Classification Methods…（ICA 摘要） | 2024 | 實證（n=107，摘要） | 🟡 延伸摘要；完整博論 2025 在 UP repository 未讀 | https://ica-abs.copernicus.org/articles/7/160/2024/ica-abs-7-160-2024.pdf |
| M-23 | Martínez Heredia, Perceptual Maps for Trickery（TUM 碩論簡報） | 2024 | 實證（n=174，碩論） | 🟡 只有簡報 PDF | https://cartographymaster.eu/wp-content/theses/2024_Martinez_Presentation.pdf |
| M-24 | Dziuba-Braun, Enhancing Automation in Dot Distribution Maps（ICA 摘要） | 2026 | 方法＋使用者評估（摘要） | 🟡 延伸摘要 | https://ica-abs.copernicus.org/articles/12/34/2026/ica-abs-12-34-2026.pdf |
| M-25 | Provin, The Perception of Numerousness on Dot Maps, *American Cartographer* | 1977 | 實證 | 🟡 只讀摘要 | https://doi.org/10.1559/152304077784080374 |
| M-26 | Correll & Heer, Surprise! Bayesian Weighting for De-Biasing Thematic Maps, *TVCG* | 2017 | 方法（作者主張） | 🟡 只讀搜尋片段與摘要（IDL 檔案 curl 失敗） | https://idl.cs.washington.edu/files/2017-SurpriseMaps-InfoVis.pdf |
| M-27 | 環境部空品 AQI vs「台灣健康空氣行動聯盟」WHO 版地圖：MyGoPen 查證 | 2025 | 案例（查核報導，含環境部回覆） | ✅ | https://www.mygopen.com/2025/05/AQI.html |
| M-28 | 今周刊〈紫爆門檻差一倍 民眾要聽誰的〉 | 2017 | 案例（報導） | 🟡 只讀前段（付費牆） | https://www.businesstoday.com.tw/article/category/80392/post/201712060008/ |
| M-29 | 三立〈環保署、APP空汙監測大不同〉 | 2016 | 案例（報導） | 🟡 搜尋片段即全文主要段 | https://www.setn.com/news/199264 |
| M-30 | 中央氣象局〈地震與防災〉109 年媒體說明會簡報（地震報告各縣市只列最大測站） | 2020 | 規範（官方） | ✅ | https://www.cwa.gov.tw/V8/C/P/conference/2020data/course_media2.pdf |
| M-31 | 中央氣象局新聞稿〈震度新分級 應變更實用〉 | 2019 | 規範（官方） | ✅（搜尋結果含全文） | https://www.cwa.gov.tw/Data/service/Newsbb/CH/1081218earthquakepress.pdf |
| M-32 | 地圖會說話（葉高華）〈上了面積的當 2012〉〈避免面積誤導的四種方法〉 | 2012 | 作者主張（台灣學者部落格） | ✅（搜尋結果含全文） | https://mapstalk.blogspot.com/2012/03/blog-post.html |
| M-33 | 銳傳媒〈從人口地圖看藍綠版圖〉 | 2014 | 作者主張（評論） | ✅ | https://vigormedia.tw/%e5%be%9e%e4%ba%ba%e5%8f%a3%e5%9c%b0%e5%9c%96%e7%9c%8b%e8%97%8d%e7%b6%a0%e7%89%88%e5%9c%96-9dccc0008ab3/ |
| M-34 | 韓國行政自治部「대한민국 출산지도」（東亞日報、韓民族日報、YTN） | 2016 | 案例（報導） | ✅（三篇報導） | https://www.donga.com/news/Society/article/all/20161230/82101899/1 |
| U-1 | Belia, Fidler, Williams & Cumming, Researchers Misunderstand Confidence Intervals and Standard Error Bars, *Psych Methods* | 2005 | 實證（n=473 研究者） | 🟡 只讀摘要。試過：APA DOI（付費）、PubMed、ERIC、kpotter 書目頁，皆只有摘要；未找到作者公開版 | https://doi.org/10.1037/1082-989x.10.4.389 |
| U-2 | Correll & Gleicher, Error Bars Considered Harmful, *TVCG* | 2014 | 實證（共 240 人） | ✅ | https://graphics.cs.wisc.edu/Papers/2014/CG14/Preprint.pdf |
| U-3 | Helske et al., Can visualization alleviate dichotomous thinking? Effects of visual representations on the cliff effect, *TVCG* | 2021 | 實證（n=114 研究者） | ✅ | https://arxiv.org/pdf/2002.07671 |
| U-4 | Hofman, Goldstein & Hullman, How Visualizing Inferential Uncertainty Can Mislead Readers About Treatment Effects, CHI | 2020 | 實證 | ✅ | https://mucollective.northwestern.edu/files/2020-Visualizing-Inferential-Uncertainty.pdf |
| U-5 | Zhang et al., An illusion of predictability in scientific results: Even experts confuse inferential uncertainty and outcome variability, *PNAS* | 2023 | 實證（3 個預註冊實驗：醫療人員、資料科學家、終身職教師） | ✅ | https://pmc.ncbi.nlm.nih.gov/articles/PMC10438372/ |
| U-6 | Hullman, Resnick & Adar, Hypothetical Outcome Plots Outperform Error Bars and Violin Plots…, *PLOS ONE* | 2015 | 實證（每組 96 人，共 288） | ✅ | https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0142444 |
| U-7 | Kay, Kola, Hullman & Munson, When (ish) is My Bus?, CHI | 2016 | 實證（問卷 172 人＋控制實驗） | ✅ | https://www.mjskay.com/papers/chi_2016_uncertain_bus.pdf |
| U-8 | Fernandes et al., Uncertainty Displays Using Quantile Dotplots or CDFs Improve Transit Decision-Making, CHI | 2018 | 實證（激勵式、預註冊） | ✅ | https://www.mjskay.com/papers/chi2018-uncertain-bus-decisions.pdf |
| U-9 | Frans et al., Visualizing Uncertainty to Promote Clinicians' Understanding of Measurement Error, *Assessment* | 2023 | 實證（n=230 臨床人員） | ✅ | https://pmc.ncbi.nlm.nih.gov/articles/PMC10623599/ |
| U-10 | Padilla, Powell, Kay & Hullman, Uncertain About Uncertainty, *Frontiers in Psychology* | 2021 | 實證 | ✅ | https://www.frontiersin.org/articles/10.3389/fpsyg.2020.579267/pdf |
| U-11 | Yang, Mortenson, Nisbet, Diakopoulos & Kay, In Dice We Trust, CHI | 2024 | 實證（n=498，預註冊） | ✅ | https://mucollective.northwestern.edu/files/2024-dice.pdf |
| U-12 | Oral, Dragicevic, Telea & Dimara, Decoupling Judgment and Decision Making: A Tale of Two Tails, *TVCG* 30(10) | 2024 | 實證（n=601，預註冊） | ✅ | https://research-portal.uu.nl/ws/portalfiles/portal/239630068/Decoupling_Judgment_and_Decision_Making_A_Tale_of_Two_Tails.pdf |
| U-13 | Oral, Ubbink, Dimara & Chatzimparmpas, Investigating Status Quo Effects in Visualization-Aided Choice | 2026 | 實證（n=123） | ✅ | https://www.projects.science.uu.nl/ics-vig/uploads/Bibtex/Oral2026StatusQuo.pdf |
| U-14 | Hullman, Why Authors Don't Visualize Uncertainty, *TVCG* | 2020 | 實證（問卷 90 人＋13 訪談＋612 張圖語料） | ✅ | https://arxiv.org/pdf/1908.01697 |
| U-15 | Mason, Cook, Goodwin, Tanaka & VanderPlas, The Noisy Work of Uncertainty Visualisation Research: A Review（*Annual Review of Statistics*） | 2024–2026 | 回顧（作者主張） | ✅（v2 全文） | https://arxiv.org/pdf/2411.10482 |
| U-16 | Kale, Kay & Hullman, Visual Reasoning Strategies for Effect Size Judgments and Decisions, *TVCG* | 2021 | 實證 | 🟡 只讀摘要（未找到開放 PDF；MU Collective 出版頁是 JS 渲染，curl 拿不到連結） | https://doi.org/10.1109/tvcg.2020.3030335 |
| U-17 | Ruginski et al., Non-expert interpretations of hurricane forecast uncertainty visualizations, *Spatial Cognition & Computation* | 2016 | 實證（n=200） | ✅ | http://www.lacepadilla.com/assests/pdfs/Ruginskietal_2016.pdf |
| U-18 | Broad, Leiserowitz, Weinkle & Steketee, Misinterpretations of the "cone of uncertainty" in Florida during the 2004 hurricane season, *BAMS* | 2007 | 質性（訪談、報紙、962 則公眾意見） | 🟡 只讀摘要（AMS 頁面 firecrawl stealth 只回摘要，PDF 直連被擋） | https://journals.ametsoc.org/view/journals/bams/88/5/bams-88-5-651.xml |
| U-19 | Evans, Broad, Cairo, Majumdar, McNoldy, Millet & Rauk, An Interdisciplinary Approach to Evaluate Public Comprehension of the "Cone of Uncertainty" Graphic, *BAMS* 103(10) | 2022 | 實證（問卷 n=2,847 佛州居民） | ✅（firecrawl stealth） | https://journals.ametsoc.org/view/journals/bams/103/10/BAMS-D-21-0250.1.xml |
| U-20 | Witt, Labe, Warden & Clegg, Visualizing Uncertainty in Hurricane Forecasts with Animated Risk Trajectories, *WCAS* 15(2) | 2023 | 實證 | ✅（firecrawl stealth） | https://journals.ametsoc.org/view/journals/wcas/15/2/WCAS-D-21-0173.1.xml |
| U-21 | Beyond the Cone of Uncertainty: Animated Risk Trajectories…, HFES Proceedings | 2024 | 實證 | 🟡 只讀摘要（SAGE 付費；OSF 預印本 ygnrb 連結 404） | https://doi.org/10.1177/10711813241275077 |
| U-22 | Millet et al., Exploring the Impact of Visualization Design on Non-Expert Interpretation of Hurricane Forecast Path, *IJHCI* 40(2) | 2024（線上 2022） | 實證（n=43，眼動） | 🟡 只讀摘要（T&F 付費、Ingenta 付費、Miami Esploro 無檔） | https://doi.org/10.1080/10447318.2022.2121036 |
| U-23 | NHC Experimental Cone Graphic 公告（2024）＋ 2025 產品更新 | 2024–2025 | 規範（官方） | ✅ | https://www.nhc.noaa.gov/pdf/NHC_Cone_Graphic_Change_Announcement.pdf ；https://www.nhc.noaa.gov/pdf/NHC_New_Products_Updates_2025.pdf |
| U-24 | Gigerenzer et al., "A 30% Chance of Rain Tomorrow", *Risk Analysis* | 2005 | 實證（五城市 750 人） | ✅ | https://library.mpib-berlin.mpg.de/ft/gg/GG_30_Chance_2005.pdf |
| U-25 | NWS Atlanta FAQ: What is the Meaning of PoP | 現行 | 規範（官方） | ✅ | https://www.weather.gov/ffc/pop |
| U-26 | 中央氣象署〈颱風消息〉FAQ、〈地震百問／颱風百問 90〉：路徑潛勢＝過去五年誤差第 70 百分位 | 現行 | 規範（官方） | ✅ | https://www.cwa.gov.tw/V8/C/P/Typhoon/TY_NEWS.html ；https://www.cwa.gov.tw/V8/C/K/Encyclopedia/typhoon/typhoon-90.txt |
| U-27 | 氣象署臉書說明（自由時報、民視轉述）〈別再誤會啦！颱風路徑潛勢圖應該這樣看〉 | 2024-09-12 | 規範（官方說明經媒體轉述） | ✅（自由時報全文） | https://news.ltn.com.tw/news/life/breakingnews/4798290 |
| U-28 | 日本氣象協會 tenki.jp〈台風はなぜ予報"円"で表す？〉（引自家調查：35% 誤解予報円） | 2024 | 案例＋未公開調查 | ✅ 文章；🟡 調查本身（文中「こちらの記事」連結在頁面上找不到，未讀到樣本與題目） | https://tenki.jp/suppl/m_seta/2024/09/23/32513.html |
| U-29 | 氣象署降雨機率定義（風傳媒轉述教育部貼文、NOWnews 訪吳德榮、吳德榮專欄） | 2021–2023 | 案例（媒體） | ✅（搜尋結果含主要段落） | https://www.storm.mg/lifestyle/4262943 ；https://www.nownews.com/news/6144348 |

刻意排除：weathermeow.com.tw、breathe.tw、saomin.tw、taiwanvotes.tw 等 2026 年新站（頁面自述「AI 協作編輯」或無作者／機構資訊），只當線索，不當來源。

---

## 3. 每個子題的發現

### M1 面量圖的「面積≠人口」偏誤

- **主張**：面量圖讓大面積的區域看起來更重要，小區域的極值容易被漏看；選舉、疫情這類「人」的資料用行政區塗色會誤導。
- **證據**
  - Schiewe 2019（M-4，n=260，dpa／SPIEGEL ONLINE 讀者，實證，量「找極值的正確率」）：大區域極值偵測 91.5%（最大）／91.9%（最小）；小區域只有 71.5%／60.0%（p<0.001）。原文：「small areas were missed by approximately 30–40% of map users」。加圖例後小區域偵測率上升，但仍比大區域差：「this error around 15% to 25% … was still clearly larger than the one for large areas (5–10%)」。
  - Schiewe 2023（M-5）引用同一組數據：「detection rates in the order of 60% for local extreme values in small areas are significantly worse than in large areas (approx. 90%)」；但他自己的新實驗裡，小州 Bremen 與大州 Baden–Württemberg 沒有顯著差異（82.6% vs 84.9%, p=0.389），作者歸因於讀者熟悉 Bremen（awareness bias）。
  - Monmonier 2005（M-1，作者主張）：把「次數」畫成面量圖是最常見的誤用：「Graytone area symbols … are wholly inappropriate for count data, which are much better served by symbols that vary in size」「rate data mesh nicely with the choropleth map's darker-means-more rule, count data require bigger-means-more coding.」
  - Moser 2025（M-8，規範）把這條寫成教學原則：「Area-independent relations (e.g. population shares) or absolute figures belong in diagram maps.」並指出面量圖暗示區內均質（homogenisation）。
- **限制／反證**
  - Słomska-Przech & Gołębiowska 2021（M-21，n=366）：同一份資料畫成面量圖、分級符號圖、等值線圖，**面量圖表現最好**：「better performances were recorded using the choropleth map」。也就是說「面量圖很爛」不成立；問題出在資料型態（count vs rate）與任務（找小區極值）。
  - Schiewe 2019 受試者 43% 自評「專家」，且是新聞網站讀者，非代表樣本。
  - 2024+ 確認：Schiewe 2024（M-6）、Moser 2025（M-8）都仍以 area-size bias 為前提，但 2024 後沒有找到新的獨立重做實驗。

### M2 卡托圖與等面積格網

- **主張**：卡托圖按人口重繪面積，可修正 M1（Gastner 2005「Conventional maps of election results can give a misleading picture of the popular support…」，M-11，作者主張）。
- **證據**
  - Nusrat et al. 2018（M-9，n=33 大學生，實證，量時間與錯誤率＋偏好）：比較連續、不連續、矩形、Dorling 四種。結論：「Contiguous cartograms and Dorling are good performers … they are also well liked」；「Rectangular cartograms are a clear outlier and they should be used carefully」；不連續卡托圖表現好但受試者不喜歡。另一發現：熟悉卡托圖的人反而作答更慢，錯誤率沒差。
  - 同文回顧前人研究：「augmented choropleth maps are more effective … and more efficient … than the cartograms」；「cartograms are more effective in the representation of nominal data (e.g., who won…), but thematic maps are more effective in the representation ordinal data」。
  - Fung, Perrault & Gastner 2024（M-10，n=44，實證）：卡托圖不給圖例時，估計值「centered near the true value with substantial spread」；加面積圖例＋格線「significantly reduced the spread but led to a tendency to underestimate the values」，比較兩區時「slowed the estimation without improving accuracy」。
  - Schiewe 2023「Sponge Maps」（M-5）：等面積格網（每格同大）能消除面積偏誤，但會扭曲形狀；他提出折衷的 value-by-area 版本。
  - 選舉地圖 2022–2026（M-13、M-14，🟡 只有延伸摘要）：Houtman 比較 2020 美國大選媒體用的面量、比例符號、方塊卡托、面積卡托；Mennerich 2026 用格網卡托圖顯示每區各黨得票而非只有勝者。兩篇都只有摘要，不能引結果。
- **限制／反證**：卡托圖的樣本都很小（33、44 人，學生）；它修正了「面積」，但讀者要先學會讀，形狀扭曲讓定位變難。Nusrat 的前人回顧本身就是反證：面量圖加註記在多數任務贏過卡托圖。

### M3 點分布圖

- **主張**：一點代表 N 人，讀者看密度，能避開行政區邊界與面積偏誤（NYT 2016 選舉點圖、Racial Dot Map 等作品；作者主張）。
- **證據**
  - Provin 1977（M-25，🟡 摘要）：「subjects underestimate dot numbers and are relatively insensitive to density variation」；有圖例錨點、較小的點、淺底色能改善。冪函數指數 0.86。
  - Martínez Heredia 2024（M-23，碩論簡報，n=174）：點圖上會出現 clustering illusion（在隨機分布中看到群聚），細節越多效果越強，到某個程度飽和。
  - Dziuba-Braun 2026（M-24，🟡 摘要）：自動化點圖與傳統做法比較，「no significant discrepancies in understanding」。
- **限制**：這是全段證據最薄的子題。2024+ 只找到碩論簡報與會議摘要，沒有期刊等級的點圖讀者實驗。寫作時只能說「點圖的強項是避開邊界；弱項是讀者低估數量、會看到不存在的群聚」，且標為證據弱。

### M4 分級：同一份資料、不同斷點

- **主張**：分級方法可以讓同一份資料呈現相反的結論。
- **證據**
  - Brewer & Pickle 2002（M-3，n=56，實證，九組美國死亡率地圖，量一般讀圖題正確率）：「Quantiles and minimum boundary error classification methods were best suited」；自然斷點（Jenks）與混合等距「producing responses less than 70 percent as accurate as for quantiles」；同系列地圖用相同圖例「increased map-comparison accuracy by approximately 28 percent」；「careful optimization procedures … seem to offer no benefit over the simpler quantile method」。
  - Schiewe 2019（M-4，n=260）：兩張用不同分級的地圖，問「哪張平均值較大」，嚴格正確答案是「無法判斷」，只有 3.8% 選它，93.1% 選看起來比較深的那張；問均質度，只有 6.2% 答「無法判斷」。原文：「The majority (93.1%) selected that map that showed an overall darker appearance」。
  - Monmonier 2005（M-1，作者主張）：軟體預設多是五級等距或分位數；分位數會把猶他州的極高出生率和一般州混在一起；演算法會錯過「全國平均」「零（增減分界）」這種有意義的斷點；同一份資料可以做成「全國生育率危險地低」或「高得嚇人」兩張圖。
  - Snyman et al. 2024（M-22，🟡 摘要，n=107，南非）：比較幾何間隔、對數、Jenks、分位數在服務供需任務的表現；結果未在摘要中給出。
  - Schiewe 2024（M-7）：多時期地圖（動畫、系列）需要「保留變化」的分級，現有等距、分位數都沒考慮變化任務（作者主張，提出新方法）。
- **台灣案例（M-27，✅）**：2025-05-03 全台 PM2.5 日平均約 20–29 μg/m³。台灣 AQI 定為「普通（黃）」（PM2.5 12.5–30.4）；民間「台灣健康空氣行動聯盟」用 WHO 2021 指引自訂色階（15–30 為紅、≥30 紫），同一天畫成一片紅紫，網路稱「世衛紫爆」。環境部回覆：「國際上沒有和該聯盟計算方式相同的指標」。這是「同資料、不同斷點、相反觀感」的本地現成例子。2017 年環保署也曾去信民間 PM2.5 動態地圖，要求「確依 AQI 狀態色塊標示」（M-28）。
- **限制／反證**：Brewer & Pickle 是「系列地圖、流行病率、一般題」的結論；Monmonier 在同一類資料（出生率）上反而偏好等距。最好的分級取決於任務，不是有通則。

### M5 二分著色 vs 連續色階

- **證據**：Furrer et al. 2023（M-12，Study 1 n=505 MTurk，2020 大選前 4 天收資料，實證，量「估計搖擺州得票差距」與「自己一票的影響力」）：「A continuous gradient mitigated the polarizing effects of red/blue maps on voting predictions」；Study 2 用 2020 實際結果重做：「We replicated the finding that continuous red/blue gradient reduced perceived polarization, but the novel hues did not reduce perceived polarization.」結論：「the dichotomization of electoral maps (not the particular hues) increases perceived voting polarization and reduces a voter's expected influence」。
- **限制**：效果量小（前作 Rutchick 2009 的 ηp² = 0.03，用來做檢定力分析）；只有美國兩黨脈絡。新色相（綠／橘）的效果在 Study 2 沒重現，是內部反證。
- **深色＝較多（2024+）**：Schiewe 2019 淺底時 92.6% 讀者照「深色＝多」讀；Schiewe 2024（M-6，n=214）深色模式下仍有 87.1–93.5% 照「深色＝多」（淺色模式 95.1–97.0%），所以深色模式不用把色階反過來。

### M6 投影

- **主張（流行說法）**：麥卡托投影讓人以為高緯度國家很大、非洲很小（「Mercator effect」）。
- **證據**
  - Battersby & Montello 2009（M-15，實證）：「Nonequal area projections, particularly the Mercator projection, were found not to have much if any influence on the shape of participants' cognitive maps」；州面積估計 r=0.96、國家 r=0.88。
  - Lapon et al. 2020（M-17，n=97,082，線上遊戲式測驗，量面積估計）：「the accuracy differs with the map projection but not to the extent that one's global-scale cognitive map is a reflection of a particular map projection.」
  - Montello & Battersby 2021（M-20，🟡）標題就是結論：效應「不在面積，而在方向」。
  - 2024：Communication Reports 實驗（M-19，🟡）：Mercator vs Gall-Peters，只有在搭配「國家安全」框架時，看 Mercator 的人才更重視俄羅斯 → 投影效果依附在敘事框架上。Kessler & Battersby 2024（M-18，🟡）：投影的認知研究「sparse」，2020 年代只收到 2 篇。
- **限制／反證**：這是本段最大的「常識被推翻」。麥卡托讓面積失真是事實（幾何），但「看久了腦中地圖就變形」證據很弱。寫作時要分開講。

### M7 Monmonier 的書

- 作者自述（M-1）：第一版「gleefully indulged in contrived Huffian examples and blithely ignored the scholarly record」，第二版才補 72 筆參考文獻。核心主張：「'White lies' like these are unavoidable if maps are to tell the truth without burying it in meaningless details.」「prevaricating mapmakers often lie more to themselves than to an audience」。
- 類型：作者主張＋範例，不是實證。書（3rd ed. 2018）本身未讀，要寫書籍導讀前須補讀。

### M8 台灣／亞洲案例

- **選舉**：葉高華〈地圖會說話〉2012（M-32）用維基百科立委選區圖示範「大臺北地區的重要性在上面的地圖上看起來簡直無足輕重」，並比較普通地圖、不連續卡托圖、Gastner-Newman、Dorling、蜂窩圖、value-by-alpha 的取捨；原作者回應「蜂狀圖容易造成不相鄰的區域相鄰」。銳傳媒 2014（M-33）：北北基桃在普通地圖約占 10% 面積、人口地圖接近 40%。這兩篇是作者主張，不是讀者實驗；台灣沒有找到選舉地圖的讀者實驗。
- **空污**：同 M4 的 AQI vs WHO 色階（M-27）；2016 台中環保署 5 站移動平均 vs 環保局 16 站＋232 個空氣盒子即時值，同一時間一邊綠黃、一邊紅紫（M-29）。這兩個案例講的是「彙總方式與斷點」，不是讀者研究。
- **地震**：氣象署地震報告「各縣市僅列舉縣市政府所在地與區域內震度最大的一個測站震度」（M-30），也就是把點資料用「最大值」彙總到縣市 → 跟面量圖同一類問題。2020 年起震度新制把 5、6 級拆成弱／強，原因之一是「小規模地震時，解析到有高震度…但此高震度僅出現在局部地區」（M-31）。可作為「彙總規則決定地圖長相」的本地例子。
- **韓國**：2016-12-29 行政自治部「대한민국 출산지도」按地區用顏色深淺標示「가임기 여성（15–49 歲）인구수」並排名，上線一天就因「把女性當生產工具」被罵到下架（M-34）。這不是誤讀問題，是「選哪個變數上地圖」的編輯判斷案例；同時也是 Monmonier 說的「count 畫成面量圖」。
- **偏誤**：中文學術界的面量圖／卡托圖讀者實驗沒找到（換「面量圖」「等值域圖」「分層設色圖」關鍵字皆無）；台灣只有部落格與媒體。

### U1 誤差線被誤讀

- **證據**
  - Belia et al. 2005（U-1，🟡 摘要，n=473 位期刊作者，實證）：「many leading researchers have severe misconceptions about how error bars relate to statistical significance, do not adequately distinguish CIs and SE bars」。
  - Correll & Gleicher 2014（U-2，共 240 人，實證）：柱狀圖＋誤差線有 within-the-bar bias（柱內的值被認為更可能）；梯度圖與小提琴圖在推論任務上較好：「Our results confirmed that our proposed encodings offered concrete benefits over bar charts with error bars」。並指出同樣是「誤差線」，論文中可能代表 range、95% CI、80% CI、SE、SD 或 1.5×IQR。
  - Helske et al. 2021（U-3，n=114 位各領域研究者）：懸崖效應（p=0.05 附近信心驟降）仍存在；加視覺資訊的 CI（如梯度、小提琴）可以減弱：「adding visual information to classic CI representation can decrease the tendency towards dichotomous interpretations」。
  - Frans et al. 2023（U-9，n=230 臨床人員）：quantile dot plot 顯著提高對測量誤差的判讀正確率；「traditional confidence intervals and error bars were favored by many participants due to their familiarity, responses revealed several misconceptions」。
- **反證**：Hullman 2015（U-6）在「估單一平均值」這種單變量任務，誤差線使用者的誤差（1.9）**顯著低於** HOPs 與小提琴圖。誤差線不是全錯，是在「比較兩組、推機率」時錯。

### U2 信賴區間 vs 預測區間

- **證據**
  - Hofman, Goldstein & Hullman 2020（U-4，實證）：只畫 95% CI 讓人「overstate willingness to pay by the greatest amount, overstate probability of superiority by the greatest amount, and understate the variability in outcomes」；改畫預測區間（PI）或 HOPs 最接近正確答案；重新調 y 軸只改善一點。
  - Zhang et al. 2023（U-5，PNAS，三個預註冊實驗，醫療人員、資料科學家、終身職教師）：「the prevalent form of visualizing only inferential uncertainty can lead to significant overestimates of treatment effects, even among highly trained experts」；「depicting both inferential uncertainty and outcome variability leads to more accurate perceptions」。
- **這是本段最實用的一條**：要讀者判斷「對個人有多大效果」時，畫 SD／預測區間，或兩者並排。

### U3 HOPs

- **證據**：Hullman, Resnick & Adar 2015（U-6，每組 96 人，共 288，MTurk）：在兩變數、三變數的機率判斷（P(B>A)）「HOPs support more accurate inferences」；高變異資料組 F(2,573)=32, p<0.001。
- **反證（同一篇）**：單變量平均值估計誤差線較準；高變異時 HOPs 估累積機率「slightly worse」；「On no task was the mean absolute error less than 36 percentage points」（某些任務每種圖都很差）。HOPs 是動畫，不能印、要看夠多幀（Kay 2016 稱 time-precision trade-off）。Kale et al. 2021（U-16，🟡）：強調平均值的設計讓讀者用「視覺距離」代替效果量。
- 2024+：Oral et al. 2026（U-13，n=123）把 HOPs 與 quantile dotplot、density、probability bars 比較「預設選項依從」：視覺化格式只有「marginal main effect」，差異來自特定交互作用。

### U4 Quantile dotplot

- **證據**
  - Kay et al. 2016（U-7，實證）：「quantile dotplots reduce the variance of probabilistic estimates by ~1.15 times compared to density plots」，換算約「1-3 percentage points more precise」。
  - Fernandes et al. 2018（U-8，激勵式、預註冊）：50 點 quantile dotplot 的決策「having expected payoffs 97% of optimal (95% CI: [95%,98%]), 5 percentage points more than control」，且更穩定；CDF 幾乎一樣好；文字不確定性「sensitive to the probability interval communicated」。
  - Frans 2023（U-9）：臨床人員場景勝出。
  - Padilla et al. 2021（U-10）：quantile dotplot 加上預報員的質性信心，讀者會兩者都用。
- **2024+**：Yang et al. 2024（U-11，n=498，預註冊）：選舉預測網站上「text summaries and quantile dotplots engender the highest trust over time」，「probability correction and calibration show small-to-null effects」，有黨派差異。
- **反證**：Kay 2016 的效果量其實很小（1–3 個百分點）；Yang 2024 文字摘要跟 dotplot 一樣得到信任；Oral et al. 2024（U-12，n=601）：quantile dotplot、density、probability bars 之間差異不大，且「judgments cannot be safely used as proxy tasks for decision making」→ 很多「哪種圖比較好」的研究量的是判斷，不是決策。

### U5 颶風錐、颱風路徑潛勢圖、予報円

- **證據**
  - Ruginski et al. 2016（U-17，n=200 大學生，實證）：看錐形圖的人更常用「containment（在不在藍色區內）」與「size」判斷；錐的變寬被讀成颶風變大。看 ensemble 路徑的人「less likely to agree that the hurricane gets larger over time」(χ²=33.54, p<.001)。
  - Evans et al. 2022（U-19，n=2,847 佛州居民，問卷）：44% 錯以為能從圖看出風暴大小；40% 錯以為能看出哪裡會受損；只有 18% 四題全對；48% 以為錐外不會受損；48% 以為錐涵蓋颶風中心所有可能路徑；58% 以為虛線區是風暴最大時的大小。
  - Witt et al. 2023（U-20）：animated risk trajectories（ARTs）比錐形圖的 containment effect 小（重現前作），但「With 50 icons used here, evacuation rates … were just as high as with the COU, which fails to replicate a previous finding」；在錐形圖加文字說明不能消除 containment；「when we tested people living in Florida who had experienced that hurricane tracks deviate outside the areas specified by the COU, they still showed a strong containment effect」。
  - 2024+：HFES 2024（U-21，🟡）：ARTs「consistently mitigated the containment effect」；Millet et al. 2024（U-22，🟡，n=43 眼動）；NHC 2024-08-15 起發實驗版錐形圖加上內陸警報，理由「Recommendations from social science research suggest that the addition of inland watches and warnings to the cone graphic will help communicate inland wind risk … while not overcomplicating」（U-23），2025 季延續並依 2024 回饋改圖例。
- **台灣（U-26、U-27）**：氣象署路徑潛勢＝過去五年官方預報誤差第 70 百分位當半徑，「表示颱風中心未來較可能移動的範圍，並非颱風暴風區大小」；俗稱「甜筒圖」。2024-09-12 氣象署發文「別再誤會啦！」列出常見誤讀：紅圈不是暴風圈、白色虛線不是必走路徑、圈越大不是颱風越大。台灣沒找到量化誤讀比例的研究；官方說明本身是「誤讀存在」的證據，但不是測量。
- **日本（U-28）**：JMA 予報円＝颱風中心 70% 機率進入的範圍；日本氣象協會自家調查「35%の人が予報円の意味を大きさや強さなどと誤解」（調查樣本與題目未讀到，🟡）；JMA 氣象研究所主張改楕円更能表達誤差。
- **限制**：多數實驗用大學生與假想城鎮；Evans 2022 是問卷不是實驗；ARTs 優勢在 50 個圖示時部分消失。

### U6 降雨機率

- **證據**：Gigerenzer et al. 2005（U-24，五城市隨機攔路 750 人）：「Only in New York did a majority of them supply the standard meteorological interpretation」；歐洲最常見的理解是「30% of the time」，其次「30% of the area」。建議「experts need to specify the reference class」。
- **台灣的二次誤導（衝突）**：2022 年教育部臉書貼文（風傳媒轉述，U-29）說「美國的降雨機率就是採取第一種『面積』的算法」。NWS 官方 FAQ（U-25）寫的是點機率：「the probability that the forecast grid/point in question will receive at least 0.01" of rain」；前氣象局預報中心主任吳德榮也說面積「通常用於氣象學術研究上」。氣象署定義：各預報區 12 小時時段內出現 0.1 mm 以上降水的機會。→ 連「澄清誤解」的貼文本身都誤傳，是很好的開場例子。
- **2024+**：未找到 2024 後新的降雨機率讀者實驗；只有台灣媒體與氣象署持續澄清（2023 NOWnews）。標為缺口。

### U7 為什麼不畫不確定性；研究本身的衝突

- Hullman 2020（U-14）：2019 年 2 月 612 張新聞／研究機構圖中，73% 用於推論，只有 14 張（3%）視覺化不確定性；作者不畫的原因：不想讓讀者困惑或負擔過重（62%）、拿不到不確定性資料（47%）、不會算（26%）、不想讓資料看起來可疑（17%）。
- Mason et al. 2024–2026（U-15，回顧）：領域結果互相衝突，根源是目標混淆——「a conflation between uncertainty visualisations designed for decision making and those designed to prevent false conclusions」；「The field is in desperate need of a unifying theory」。引 Spiegelhalter 2017：沒有一種圖對所有人與情境最好。

---

## 4. 衝突與未解（不選邊）

1. **分級方法**：Brewer & Pickle 2002 實驗說分位數最適合一般讀圖；Monmonier 2005 用出生率例子主張等距或有意義斷點（平均、零）更好；Schiewe 2024 說兩者都沒考慮多時期變化。
2. **面量圖好不好**：Schiewe 2019 量到小區偏誤 30–40%；Słomska-Przech 2021 同資料比較下面量圖反而表現最好；Nusrat 回顧中加註記的面量圖在多數任務勝過卡托圖。
3. **卡托圖圖例**：Fung 2024 發現圖例＋格線降低離散但造成低估、比較任務變慢無增益；作者建議「依用途決定」，沒給通則。
4. **Mercator 效應**：流行說法 vs Battersby 2009、Lapon 2020（面積上幾乎沒效應）vs 2024 框架實驗（有效應但依附在論述框架）vs Montello 2021（在方向不在面積）。
5. **HOPs vs 誤差線**：雙變數機率判斷 HOPs 好；單變數平均值誤差線好。
6. **quantile dotplot 的效果大小**：Kay 2016（約 1–3 百分點）、Fernandes 2018（比對照多 5 百分點收益）、Frans 2023（顯著）vs Yang 2024（文字一樣得到信任）、Oral 2024（格式差異小、判斷≠決策）。
7. **ARTs 能否取代颶風錐**：containment 減少可重現；疏散率降低在 50 個圖示時沒重現；NHC 2024–2025 的實際改法是「在錐上加內陸警報」，不是換掉錐。
8. **降雨機率定義**：教育部 2022 貼文說美國用面積；NWS 官方 FAQ 寫點機率。這裡 NWS 是一手來源，但 NWS 其他頁面過去有 PoP＝C×A（信心×面積）的說法，本輪未讀到該頁全文，暫列未解。
9. **uncertainty 該畫給誰看**：Hullman 2020 作者端「怕困惑」vs Hofman 2020、Zhang 2023 讀者端「不畫反而高估效果」；Mason 2024 說兩邊在講不同目標。

---

## 5. 五關自查

| 關 | 結果 |
|---|---|
| 1 一手來源 | 核心實證（Brewer & Pickle、Schiewe 2019/2023/2024、Nusrat、Fung、Furrer、Battersby 2009、Lapon、Słomska-Przech、Correll & Gleicher、Helske、Hofman、Zhang、Hullman 2015/2020、Kay、Fernandes、Frans、Yang、Oral 2024/2026、Ruginski、Evans 2022、Padilla 2023、Gigerenzer）都讀過全文。🟡 未關閉：Belia 2005、Broad 2007、Millet 2024、HFES 2024、Kale 2021、Montello 2021、Communication Reports 2024、Provin 1977、Surprise Maps、Monmonier 書本體、tenki.jp 35% 調查原文、各 ICA 延伸摘要（本身就只有摘要）。每項試過的管道寫在來源表。 |
| 2 證據類型 | 來源表分實證／作者主張／規範／案例；Monmonier、Gastner、葉高華、Moser 標為主張或規範；台灣案例全部標為「案例」，沒有讀者實驗。 |
| 3 時效 | 每個子題都有 2024+：M1（Schiewe 2024、Moser 2025）、M2（Fung 2024、Mennerich 2026🟡）、M3（Martínez 2024🟡、Dziuba-Braun 2026🟡，**弱**）、M4（Schiewe 2024、Snyman 2024🟡、MyGoPen 2025）、M5（Schiewe 2024）、M6（Kessler 2024🟡、Comm. Reports 2024🟡）、U1–U4（Yang 2024、Oral 2024/2026、Mason 2024–26）、U5（NHC 2024–25、Millet 2024🟡、HFES 2024🟡、氣象署 2024、tenki.jp 2024）、U6（**無 2024+ 實驗**，只有 2023 媒體）。 |
| 4 反證 | 每個子題都列了：面量圖反而最好、卡托圖圖例無增益、Mercator 效應不成立、HOPs 在單變量輸、dotplot 效果小、ARTs 疏散率沒重現、Furrer 新色相沒重現、Oral 判斷≠決策、教育部的「澄清」本身錯。 |
| 5 飽和 | 換過關鍵字：choropleth/area size bias/cartogram/value-by-area/dot density/numerosity/classification/Mercator/cognitive map；error bars/within-the-bar/cliff effect/prediction interval/HOPs/quantile dotplot/cone of uncertainty/animated risk trajectories/PoP；中文「面量圖、等值域圖、選舉地圖、卡托圖、紫爆、震度、颱風路徑潛勢、降雨機率」；日文「予報円 誤解」；韓文「출산지도」。點分布圖與降雨機率的 2024+ 實驗、中文學術讀者實驗都沒找到，列為缺口。 |

---

## 6. 對系列文的建議

對照 `.work/series-plans/infographic-design.md` 現有篇目（數據圖段 3–13、概念段 14–20、多畫面 21–28、skill 段 29–34）。建議新增 5 篇，放進數據圖段後半；不改動既有篇號，用「10a」這類暫定位置標示。

| 暫定位置 | 種類 | 篇名 | 聚焦問題 | 讀者讀完能做什麼 | 主要來源 |
|---|---|---|---|---|---|
| order 10（配色）之後 | 主題 | 地圖上的面積不是人：面量圖、卡托圖、點圖怎麼選 | 選舉、疫情、人口資料，什麼時候能用行政區塗色？ | 判斷資料是 count 還是 rate；count 改用比例符號或點圖；人口資料考慮卡托圖或格網，並知道每種的代價（小區被漏看、形狀扭曲、低估數量） | M-1、M-4、M-5、M-9、M-10、M-12、M-21；開場用葉高華立委選區圖、銳傳媒北北基桃 10% vs 40% |
| 上一篇之後 | 主題 | 分級決定結論：同一份空污資料為什麼一邊黃一邊紫 | 斷點怎麼選？兩張地圖能不能直接比？ | 先畫數線看分布；放進平均、零、法定門檻這類有意義斷點；系列地圖用同一圖例；在圖上寫出斷點來源 | M-3、M-4、M-1、M-27、M-29、M-30（地震「縣市最大值」彙總）；配 Schiewe 93.1% 選「較深那張」 |
| order 6（Cairo）之後或 15 之後 | 書籍 | Monmonier《How to Lie with Maps》 | 地圖一定要說「白色謊言」，哪些是必要的、哪些是操弄？ | 分辨「必要的簡化」與「操弄」；認出 count 畫成面量圖、預設五級分級、投影挑選 | M-1；動筆前要讀書本體（3rd ed. 2018）；反證段放 Mercator 效應研究（M-15、M-17）與 Słomska-Przech 面量圖表現最好 |
| order 12（標註與圖例）之後 | 主題 | 誤差線為什麼常被讀錯：信賴區間、標準誤與預測區間 | 圖上那條短線代表什麼？要給讀者看哪一種不確定性？ | 在圖說寫明誤差線是 SD／SE／CI；要讀者判斷「對個人影響多大」時畫預測區間或兩者並排；避免柱狀圖＋誤差線 | U-1、U-2、U-3、U-4、U-5、U-14 |
| 上一篇之後 | 主題 | 把機率畫成可以數的東西：HOPs、quantile dotplot 與甜筒圖 | 預報、預測、模型輸出，怎麼讓讀者讀對「可能性」？ | 用「100 次裡幾次」的離散表示（dotplot、圖示陣列）代替連續區域；畫範圍時說清楚範圍代表什麼（70% 中心位置，不是暴風圈）；知道這些設計的效果其實不大，文字摘要也很有用 | U-6、U-7、U-8、U-11、U-12、U-15、U-17、U-19、U-20、U-23、U-24、U-26–U-29；開場用氣象署 2024「別再誤會啦」與教育部降雨機率貼文的二次誤導 |

**也可以合併成 3 篇**（若系列已太長）：地圖兩篇合一（面積＋分級），不確定性兩篇合一，Monmonier 書籍篇併入 order 6 Cairo 篇當延伸。

**對接既有篇**：
- order 15（Snow 霍亂地圖）可引 M3 的點圖研究補「點圖讀者會看到不存在的群聚」。
- order 28（Beck 地鐵圖）可引 M6「投影效應被高估」對照「地鐵圖真的改變選路」。
- skill 段（29–34）：可把 M4／U1 的規則寫成可檢查項目（圖說是否寫明斷點來源、誤差線是哪一種、count 是否被畫成面量圖），這些是 lint 能做的；「選哪個變數上地圖」（韓國出產地圖）只能交給人。

**動筆前要補的**：Monmonier 書本體；Belia 2005 全文（找 Cumming 實驗室或圖書館）；Kale 2021 全文；台灣若要寫「讀者誤讀甜筒圖的比例」目前沒有數字，只能寫官方說明存在。

---

## 7. toolDegradation 紀錄

| 工具 | 用途 | 結果 |
|---|---|---|
| Groundlane web_search | 主要搜尋 | 正常；多次回報 tavily／brave 個別 provider unavailable，自動用 exa 補；一次 502（cartogram 2024 查詢），換關鍵字重搜成功 |
| Groundlane paper_search／paper_lookup | 查論文 metadata、OA 連結 | 正常 |
| Groundlane web_fetch | AMS BAMS 2022 | 403（CloudFront 擋） |
| curl（一般瀏覽器 UA） | 下載 PDF／HTML | 多數成功；Springer（link.springer.com）回空殼、AMS PDF 回空檔、OSF ygnrb 下載 500、IDL Surprise Maps PDF 失敗、ResearchGate 未試（已知擋）、Kennesaw Butler 1988 回 HTML |
| Semantic Scholar API（curl） | 查 arXiv ID | 只回 1 筆，其餘 rate limit 空回；改用 Groundlane paper_search |
| Jina reader（r.jina.ai） | Springer 開放全文 | 成功（M-4、M-5、M-6、M-7、M-8）；ACM DL 被 CAPTCHA 擋；AMS 被「confirm you are human」擋；doi.org 被 Jina 封鎖 |
| firecrawl_scrape（stealth proxy） | AMS 文章、Project Euclid PDF | 成功（U-19、U-20、M-1）；Broad 2007 只拿到摘要頁；PsyArXiv ygnrb 404 |
| 猜測 arXiv ID | Yang 2024、Kale 2019、Hullman 2018 survey | 三個都抓到無關論文，已刪除，未使用 |
| 未用 | Keenable、You.com、Exa/Tavily/linkup MCP、內建 WebFetch | 前面的工具已足夠或已換到能成功的工具 |

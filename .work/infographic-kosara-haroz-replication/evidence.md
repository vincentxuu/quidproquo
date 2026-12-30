# evidence：infographic-kosara-haroz-replication

全文快照在 `src/`（2026-12-10 下載，pdftotext 轉文字）。

## 主文：Kosara & Haroz 2018（全文 ✅）
- PDF：https://kosara.net/papers/2018/Kosara-BELIV-2018.pdf（curl 取得，`src/kh2018.txt`）。BELIV 2018，pp. 102–107（頁碼依 VIS 2024 chairs 部落格引文）。作者單位：Kosara＝Tableau Research；Haroz＝Sorbonne Université。標為 Position Paper。
- 核心句（§1）："There is no replication crisis in visualization, but that does not necessarily prove that our results are strong – we just rarely question them. The lack of a replication crisis in visualization is more likely due to the fact that very few replications in visualization are attempted, let alone published."
- §1："visualization research has prioritized applicability and aesthetics over falsifiability"。
- §2 既有重做：Heer & Bostock 用 MTurk 重做 C&M，目的不是驗證，是測線上平台；Kosara & Ziemkiewicz 自己用 MTurk 重做；Weber's law 鏈：Rensink & Baldridge 2010 → Harrison 2014 重做並擴充 → Kay & Heer 貝氏重分析，"Weber's law was not the best explanation after all" → Yang 2018；Talbot 2012 擴大參數空間、結論不同；Gramazio 2014 重做 Haroz & Whitney 的子集並找到限制；Skau & Kosara 2016 質疑圓餅是讀角度（Eells 1926 統計力不足）；Dragicevic & Jansen 2018 重做 Tal & Wansink "Blinded with Science" 失敗，"other work by one of the original authors has been retracted under the suspicion of fraud"。
- §3 六種威脅：3.1 Statistical fluke（α=0.05 → 1/20 偽陽性；file-drawer）；3.2 QRPs（researcher degrees of freedom、garden of forking paths；"just significant" p 值可疑；motivated reasoning："almost all publications in visualization find that the authors' novel design is somehow better"；解方 preregistration，OSF）；3.3 Analysis problems（受試內重複觀測用 ANOVA → 自由度過高；解方公開資料與分析程式）；3.4 Study design flaws（confounds；banking to 45° 是 Cleveland 實驗沒涵蓋完整角度範圍的產物，Talbot 2012；解方經驗＋概念重做）；3.5 Overgeneralized conclusions（user study vs controlled experiment："User studies are applicable and useful but rarely generalizable"）；3.6 Misinterpreted results（C&M 圓餅假設讀角度，後來發現面積與弧長也可能，角度最不可能；解方評論論文 comment papers）。
- 注意：§3.2 原文寫 "p-values between 0.1 and 0.5 are actually much less likely than ones below 0.1"，數值疑為筆誤（Schimmack 2012 的論點是剛好過 .05 的 p 值）。正文只寫「剛好過門檻的 p 值」，不引數字。
- §4 三種重做：Reanalysis（需原始資料＋分析程式）、Direct（需實驗程式＋分析程式；"no replication is ever exact"；擴大受試者多樣性）、Conceptual（需方法完整記錄）。
- §5 Registered reports；§6：build-upon studies（Heer & Bostock 為例）、論文類別與審查政策（反對 Kahneman 要求原作者參與）、開放材料、Journal of Visualization Experiments and Methods、把實證研究分出獨立期刊。§6 開頭："we are aware of examples for all of them, even though we refrained from citing many specific examples (especially recent ones)"；"Both authors have separately experienced this as reviewers, having to push hard to get the very rare submitted replications accepted."
- 論文本身沒有新資料、沒有談「量理解還是喜好」：三問中的第 2、3 題是本系列從 §3.5 過度推論與 §4.2 受試者多樣性延伸，文中已寫明。

## 2018 之後
- Dragicevic & Jansen 2018 ✅（作者材料頁 https://aviz.fr/blinded ）：四次重做、兩個群眾外包平台、N=623；無法重現說服效果；圖對理解的貢獻大於說服，但效果很小。
- VIS 2024 Overall Paper Chairs 部落格（2024-02-08）✅：https://ieeevis.org/year/2024/blog/vis-2024-OPC-blog-replication 。給審查者審重做研究的明確指示；引 Hornbæk 2014：891 篇 HCI 論文只有 3% 是重新檢驗。
- VIS 2024 Open Practices 報告（2024-09-01）✅：https://ieeevis.org/year/2024/blog/vis-2024-openpractices-report 。124 篇長論文中 8 篇自報有預註冊（報告寫 12.5%，與 8/124 不一致，正文只寫 8 篇）；7 篇用 OSF Registries。
- Isenberg 2024 BELIV ✅（arXiv 2408.03889v2，`src/isenberg2024.txt`）：GRSI 重現性章；純 IEEE VIS 論文 2021–2024 平均 4.3%。注意 GRS 驗的是程式碼能跑出論文結果，不是重做人類受試實驗。正文未用此數字（避免混淆兩種「重現」），列參考資料。
- Besançon et al. 2024 BELIV ✅（OSF 預印本 n7ej3，`src/besancon2024.txt`）："A plan, not a prison"：預註冊不是禁止偏離，而是要透明報告偏離。
- Syeda et al. 2023 ✅（seg-B，osf.io/dferj）：四次重做 Bateman，各 20 人；非同步版全不顯著、同步版部分顯著。
- Syeda et al. 2024 Vis Repligogy（EuroVis 教育論文）✅ `src/repligogy.txt`：兩門研究所課程共產出 5 個重做研究。
- reVISit 2（Cutler et al., VIS 2025／TVCG 2026）✅ `src/revisit2.txt`：三個重做共 460 人，全部在 OSF 預註冊；重做 Harrison 2014，散布圖與平行座標結果一致、信賴區間更窄；Prolific 每條件 30 人共 240 人。facet-papers 寫的「VIS 2025 Best Paper」本輪未在官方頁核到，正文不寫獎項。
- Liang, Marriott & Purchase 2026（arXiv 2609.18181）✅ `src/notjustcopy.txt`：51 篇視覺化論文、86 個重做研究；47.7% 一致、34.9% 部分一致、17.4% 不一致；獨立團隊不一致 23.3%、與原作者重疊的團隊 3.8%（作者強調是描述性差異，不支持因果）；48 篇被重做的原始論文中 33 篇只被重做一次；C&M 1984 被當原始研究 15 次。語料不是窮舉（關鍵字搜 VisPubs 6,253 篇＋開發語料）。

## 三問的系列例子（皆已在研究筆記 ✅ 或已上線文章）
- 有人重做嗎：Bateman 2010 → Syeda 2023（seg-B ✅）。
- 樣本是誰：Borkin 2013 MTurk、每張 1 秒（seg-B ✅；order 1 已上線）；Heer & Bostock 2010 線上可重現實驗室的感知結果（seg-A ✅）；流感 RCT 22,233 名病人（order 1）。
- 量理解還是喜好：黃子芸、黃惠萍 2018 動態版閱讀經驗最高、理解最低（order 1 已上線）。

## 工具紀錄
- Groundlane web_search（exa）正常；web_fetch 正常（VIS 部落格、aviz.fr）。
- PDF 用 curl 直接下載（kosara.net、arxiv.org、osf.io）＋ pdftotext。
- OpenAlex API 查 DOI。

# 面向研究：論文經典導讀的母群掃描（facet-papers）

日期：2026-12-09｜依 BRIEF-common.md、BRIEF-facets.md｜未派子 agent
目的：在已規劃的 6 篇論文導讀（Cleveland & McGill 1984、Heer & Bostock 2010、Bateman 2010、Borkin 2013、Segel & Heer 2010、Larkin & Simon 1987）之外，系統性掃描還有哪些論文值得「單篇導讀」，哪些只該併入主題篇。

**結論先講：建議論文導讀從 6 篇擴成 9 篇**，新增三篇：
1. **Zacks & Tversky 1999〈Bars and lines〉**（認知）——同一組兩個數字，畫成線大家都說「趨勢」，畫成長條大家都說「比較」；2023 年 4,000 多人的預測實驗把效果延伸到「長條圖讓人預測得更低」。
2. **Mackinlay 1986 APT〈Automating the Design of Graphical Presentations〉**（AI 時代的祖先）——第一個自動選圖程式；作者自己寫明延伸的通道排名「has not been empirically verified」，這份排名卻一路進了 Tableau Show Me、Draco、各家 LLM 提示詞；2021、2026 年的重測才開始修正它。
3. **Kosara & Haroz 2018〈Skipping the Replication Crisis in Visualization〉**（方法）——視覺化研究很少被重做；拿 Weber's law 三代論文、Bateman→Syeda 的重做當案例，教讀者怎麼判斷一篇「研究顯示」能信幾分。

判斷標準（四項都要有才單獨成篇）：清楚的核心主張｜可講的實驗｜後來的重做或反駁｜今天讀者能拿去用。只有框架沒有實驗、或太新還沒人重做的，併入主題篇。

---

## 1. 子題清單

1. 掃描管道各自掃出什麼（VIS ToT、VIS Best Paper 2016–2025、CHI、EuroVis、課程必讀、高被引、教育心理、認知科學、制圖）
2. 六類（感知／記憶與裝飾／敘事與文字／認知與學習／方法與評估／AI 時代）各有哪些候選
3. 每篇候選過四項標準的情形，建議收、併或只列延伸
4. 覆蓋矩陣與偏誤

## 2. 母群掃描方法與結果

| 管道 | 做法 | 與本系列（溝通型圖表、概念圖、解說影片、插畫、skill 化）相關的結果 |
|---|---|---|
| IEEE VIS Test-of-Time（InfoVis／VAST／SciVis，論文年 1992–2015，頒獎 2016–2025） | ✅ 官方全表 https://ieeevis.org/year/2026/info/history/test-of-time-awards/ 逐條看過 | 相關的只有 9 篇：Robertson 2008 動畫趨勢、Segel & Heer 2010、Munzner Nested Model 2009、Brehmer & Munzner 2013 任務分類、Sedlmair 2012 Design Study Methodology、van Wijk 2005 Value of Visualization、Card & Mackinlay 1997 設計空間、Ghoniem 2004 節點連線 vs 矩陣可讀性、Wongsuphasawat 2015 Voyager（推薦系統，2025 頒）。**VAST、SciVis 得獎全是分析系統或科學計算渲染，與本系列無關**（SciVis 只有 van Wijk 2005 一篇是論述）。 |
| IEEE VIS Best Paper／HM 2016–2025 | ✅ 官方頁 https://ieeevis.org/year/2026/info/history/best-paper-awards/ 讀到 2016 | 溝通型：Szafir 2017 色差模型（Best）、Moritz 2018 Draco（Best）、Jardine 2019 比較的感知代理（HM）、Kale 2020 效果量判斷（Best）、McColeman 2021 通道排名重想（HM）、Lee-Robbins & Adar 2022 情感學習目標（Best）、Padilla 2022 多重預報圖（Best）、Lan 2023 情感視覺化設計（Best）、Yang 2023 選舉預報（Best）、Moritz 2023 折線平均偏誤（HM）、Lan & Liu 2024「I came across a junk」大眾眼中的設計缺陷（HM）、Cabouat 2024 PREVis 可讀性量表（HM）、VisEval 2024（Best，AI）、Mahbub 2025 誤導圖對 VLM（Best short，AI）、Wang 2025 subitizing（HM）、Edelsbrunner 2025 Visualization Badges（HM）。多數是近年單篇實驗，**還沒有重做**，適合當主題篇證據，不適合單篇導讀。 |
| CHI Best Paper／HM 中的視覺化 | 🟡 沒有官方的「視覺化得獎」彙整頁；用搜尋＋已讀論文反查 | Kay 2016 When(ish) is My Bus（CHI 2016；本輪只確認 CHI 2016 論文與 326 次引用，**得獎身分未在官方頁核到，不寫進正文**）；Heer & Bostock 2010、Bateman 2010、Haroz 2015、Kong 2018/2019、Correll 2020 截斷 y 軸、Kim 2017 You Draw It、Yang 2024 In Dice We Trust 都是 CHI 論文，已在 seg-*／new-* 讀過 |
| EuroVis 獎 | 🟡 搜尋官方公告（2018、2024、2026） | 得獎多為 SciVis（Kindlmann 2018 極值特徵、HORA 3D 2024 洪水風險、Anchor Flow Maps 2026）。溝通型重要論文（Skau & Kosara 2016 圓餅、Lin 2013 語意配色）在 seg-A 已讀，獎項身分未核，不當收錄理由 |
| 課程必讀 | ✅ Stanford CS448B Fa25、UW CSE 512 26sp（facet-classics 已讀）；✅ Harvard COMPSCI 1710（原 CS171）2025 syllabus https://www.cs171.org/syllabus/ ；⚪ UBC CPSC 547（Munzner）2023 頁 404 | CS448B／CSE 512 反覆出現 Cleveland & McGill、Heer & Bostock、Segel & Heer、Bateman、Robertson、Munzner Nested Model。**Harvard 2025 版沒有公開論文清單**，但課綱改成「用 AI coding assistant 實作、學生負責驗證」："AI may contribute ideas and code, but it may not replace your judgment."——這是 AI 時代篇可引的課程動向，不是論文 |
| 高被引（OpenAlex／Semantic Scholar 引用數，2026-12 查詢時） | Groundlane paper_search＋Exa 書目頁 | Ainsworth 2006 DeFT 1,677；Mackinlay 1986 APT 1,612；Shah & Hoeffner 2002 431；Pinker 1990 478（CiteSeerX）／375（OpenAlex）；Zacks & Tversky 1999 300；Kay 2016 326。不同資料庫數字差很大，**正文不寫引用數** |
| 教育心理 | Mayer、Sweller、Ainsworth | Mayer 2024 CTML 回顧（seg-C ✅）；Sweller 認知負荷（gap-closure／seg-C 已提）不是圖表論文；Ainsworth 2006 DeFT ✅；Rexigel 2024 統合分析（多於兩種表徵）✅；數學教育視覺化統合分析 2024（摘要） |
| 認知科學 | Pinker 1990、Shah & Hoeffner 2002、Zacks & Tversky 1999、Larkin & Simon 1987 | Zacks ✅、Shah ✅（前三節）、Pinker 🟡（書章付費，經 Shah 轉述）、Larkin & Simon（seg-D ✅） |
| 制圖學（Bertin 以外） | 看 new-maps-uncertainty.md 已讀清單 | Brewer & Pickle 2002 面量圖分級（✅ new-maps）；Correll & Heer 2017 Surprise maps（🟡 new-maps）；MacEachren《How Maps Work》、Monmonier《How to Lie with Maps》是書，歸 facet-books |
| 不確定性視覺化 | 看 new-maps-uncertainty.md | Correll & Gleicher 2014、Hullman 2015 HOPs、Kay 2016、Fernandes 2018、Padilla 2021、Yang 2024、Hullman 2020 都已 ✅；那份研究已建議開一篇主題篇，本檔不重複收 |

## 3. 候選清單（BRIEF-facets 欄位）

欄位：名稱｜年份｜類型｜為什麼重要｜2024 後近況｜一手材料（讀取）｜相關主題篇（規劃表 order）｜建議

### 感知

| # | 名稱 | 年份 | 類型 | 為什麼重要 | 2024+ 近況 | 一手材料 | 相關篇 | 建議 |
|---|---|---|---|---|---|---|---|---|
| P1 | Cleveland & McGill〈Graphical Perception〉JASA | 1984 | 實證＋理論 | 編碼排序的源頭；CS448B、CSE 512 必讀 | Lee et al. 2026 重測通道效果（seg-A S6 ✅） | seg-A S1 ✅ | 2、5 | **已規劃，收** |
| P2 | Heer & Bostock〈Crowdsourcing Graphical Perception〉CHI | 2010 | 實證（重做） | 證明線上群眾實驗能重現實驗室結果，開啟十年 MTurk 研究 | McColeman 2021、Lee 2026 | seg-A S2 ✅ | 2 | **已規劃，收**；可與 P1 連成「原作→重做」雙篇 |
| P3 | Kay & Heer〈Beyond Weber's Law〉TVCG（重分析 Harrison 2014） | 2016 | 實證（二次分析） | 同一份 1,687 人資料，換模型後排名只剩 partial ranking | Kosara & Haroz 2018 拿它當重做範例 | seg-A S3 ✅ | 2 | 併入 M1（方法篇的主案例） |
| P4 | McColeman et al.〈Rethinking the Ranks of Visual Channels〉 | 2021 | 實證（VIS HM） | 直接挑戰 C&M 排名的普遍性 | Lee 2026 | seg-A S4 ✅ | 2 | 併入 P1 那篇的「後來」段 |
| P5 | Szafir〈Modeling Color Difference for Visualization Design〉 | 2017 | 實證（VIS Best） | 色差要隨標記大小調整 | Tseng 2023／2024 後續（seg-A ✅） | 本輪只看得獎資料；後續 seg-A ✅ | 10 | 只列延伸閱讀 |

### 記憶與裝飾

| # | 名稱 | 年份 | 類型 | 為什麼重要 | 2024+ 近況 | 一手材料 | 相關篇 | 建議 |
|---|---|---|---|---|---|---|---|---|
| R1 | Borkin et al.〈What Makes a Visualization Memorable?〉＋2016〈Beyond Memorability〉 | 2013／2016 | 實證 | 記憶度研究源頭；眼動補上「標題被看」 | 無 2024+ 嚴謹重做（規劃表已註明）；Arunkumar 2023 自由回憶 | seg-B 15、16 ✅ | 1、11 | **已規劃，收**（兩篇合講） |
| R2 | Bateman et al.〈Useful Junk?〉CHI | 2010 | 實證 | 挑戰 Tufte chartjunk | Syeda 2023 四次重做不穩；Hu 2026 眼動 | seg-B 2、12、13 ✅ | 8、16 | **已規劃，收** |
| R3 | Haroz, Kosara, Franconeri〈ISOTYPE Visualization〉CHI | 2015 | 實證 | 象形圖在記憶與速度上不輸長條 | Burns 2021 | seg-B 20 ✅ | 16、17 | 併入第 17 篇（Neurath） |
| R4 | Lan, Wu, Cao〈Affective Visualization Design〉TVCG | 2023 | 文獻回顧＋設計空間（VIS Best） | 109 篇論文、61 個情感設計作品的分類 | 2024 Lan & Liu「junk」研究延續 | ✅ arXiv 2308.02831 摘要＋方法段："we coded the 109 papers … and identified five argumentative perspectives" | 19 | 併入第 19 篇（無實驗，不獨立） |

### 敘事與文字

| # | 名稱 | 年份 | 類型 | 為什麼重要 | 2024+ 近況 | 一手材料 | 相關篇 | 建議 |
|---|---|---|---|---|---|---|---|---|
| N1 | Segel & Heer〈Narrative Visualization〉TVCG | 2010 | 設計空間（58 例；ToT 2020） | 七種敘事型態；CS448B 必讀 | Shao 2024 等敘事研究（seg-C） | seg-C 14 ✅ | 21 | **已規劃，收**（注意：無實驗，靠「後來的實驗」段撐起，見衝突 3） |
| N2 | Kong, Liu, Karahalios 標題框架 2018／錯位 2019 CHI | 2018／2019 | 實證 | 標題改變讀者記住的結論 | Lim 2026（seg-C 6 ✅） | seg-C 1、2 ✅ | 11 | 併入第 11 篇（已是主幹） |
| N3 | Hullman & Diakopoulos〈Visualization Rhetoric〉TVCG | 2011 | 質性分析 | 框架效果的分類 | — | seg-C 15 ✅ | 11、21 | 只列延伸閱讀 |
| N4 | Robertson et al.〈Effectiveness of Animation in Trend Visualization〉 | 2008 | 實證（ToT 2018） | Rosling 式動畫的對照實驗 | Rogers 2025 | facet-classics K12 ✅ | 24 | 已併入第 24 篇（Rosling 經典） |

### 認知與學習

| # | 名稱 | 年份 | 類型 | 為什麼重要 | 2024+ 近況 | 一手材料 | 相關篇 | 建議 |
|---|---|---|---|---|---|---|---|---|
| L1 | Larkin & Simon〈Why a Diagram is (Sometimes) Worth Ten Thousand Words〉 | 1987 | 理論＋計算模型 | 圖為什麼省力：位置索引、免搜尋 | Heijstek 2011、Tversky 2011（seg-D） | seg-D S30 ✅ | 14 | **已規劃，收** |
| L2 | **Zacks & Tversky〈Bars and lines: A study of graphic communication〉Memory & Cognition** | 1999 | 實證（3 個實驗） | 長條→比較、線→趨勢的「bar–line message correspondence」；被 Shah & Hoeffner、Xiong 2023、Fygenson 2023 引為基礎 | Reimers & Harvey 2023（IJF 40(1)，4 實驗、>4,000 人）：長條圖讓預測值偏低、雜訊更大；Fygenson, Franconeri, Bertini 2023：排序、分組、間距、顏色改變長條圖「讓人看到的訊息」（預註冊） | ✅ 全文（WashU PDF）；✅ Reimers 摘要（City OA 頁）；✅ Fygenson 摘要＋引言 | 2、11 | **新增，收** |
| L3 | Ainsworth〈DeFT: learning with multiple representations〉Learning and Instruction | 2006 | 框架（作者主張） | 多種表徵（文字＋圖＋表）何時互補、限制、促成更深理解；1,677 次引用 | Rexigel et al. 2024 統合分析（46 研究、132 效果量）：三種以上表徵對學習表現 g=0.118、認知負荷 g=0.324，「primarily depend on the provision of appropriate support」 | ✅ 全文（CSU Chico 鏡像 PDF）；✅ Rexigel 2024 摘要（Springer OA） | 21、23 | 併入第 21 篇（懶人包多格）；框架本身自述「instead of proposing predictive guidance」，沒有可講的實驗 |
| L4 | Shah & Hoeffner〈Review of Graph Comprehension Research: Implications for Instruction〉 | 2002 | 文獻回顧 | 三階段讀圖模型（編碼→對應概念→結合知識）＋教學建議 | 被 2026 兒童讀圖研究（Tsai & Siegler）延續 | ✅ 前三節（Exa 取 Deep Blue 全文前段）：南北戰爭人口圖重畫後讀者才看出都市化差異 | 2、14 | 只列延伸閱讀（回顧文，不是一個可講的發現） |
| L5 | Pinker〈A Theory of Graph Comprehension〉 | 1990 | 理論（graph schema） | 讀圖靠「圖表基模」，C&M 之外的另一條理論源頭 | 主要經 Shah 2002 轉述流傳 | 🟡 只讀摘要與 Shah 2002 轉述；書章付費（Taylor & Francis），作者網站只列書目 | 2 | 只列延伸閱讀 |
| L6 | Mayer CTML（以 Mayer 2024 回顧為入口） | 2024（理論 1990s 起） | 理論＋自家實驗彙整 | 解說影片畫面的主要依據 | 獨立統合分析效果較小（seg-C） | seg-C 26 ✅ | 23 | 已是第 23 篇主幹，不另寫 |

### 方法與評估

| # | 名稱 | 年份 | 類型 | 為什麼重要 | 2024+ 近況 | 一手材料 | 相關篇 | 建議 |
|---|---|---|---|---|---|---|---|---|
| M1 | **Kosara & Haroz〈Skipping the Replication Crisis in Visualization: Threats to Study Validity and How to Address Them〉BELIV** | 2018 | 立場論文（含重做案例整理） | 列出六種效度威脅（統計僥倖、可疑研究做法、過度推論…）；整理 Rensink→Harrison 2014→Kay & Heer 2016 的 Weber's law 三代 | Syeda 2023 重做 Bateman（seg-B ✅）、McColeman 2021、Lee 2026、reVISit 2（VIS 2025 Best，實驗生命週期框架） | ✅ 全文 https://kosara.net/papers/2018/Kosara-BELIV-2018.pdf："Kay and Heer reanalyzed their data … and suggested that Weber's law was not the best explanation after all" | 0（證據三色）、13、34 | **新增，收**（放在系列方法論位置，給讀者判斷「研究顯示」的工具） |
| M2 | Munzner〈A Nested Model for Visualization Design and Validation〉 | 2009 | 框架（ToT 2019） | 四層：領域問題→資料／任務抽象→編碼與互動→演算法；"an upstream error inevitably cascades to all downstream levels" | Wang et al. 2022 延伸到 XAI（VIS Best HM）；CSE 512 必讀 | ✅ 全文 https://www.cs.ubc.ca/labs/imager/tr/2009/NestedModel/NestedModel.pdf | 2、32 | 併入第 32 篇（把設計判斷分層）；無實驗，不獨立 |
| M3 | Brehmer & Munzner〈A Multi-Level Typology of Abstract Visualization Tasks〉 | 2013 | 分類（ToT 2023） | why/how/what 任務詞彙 | — | 未讀全文（seg-A 有引用） | 2 | 只列延伸閱讀 |
| M4 | Ghoniem et al.〈Readability of Graphs Using Node-Link and Matrix-Based Representations〉 | 2004 | 實證（ToT 2024） | 節點數多時矩陣勝過節點連線 | — | 本輪只核 ToT 條目，未讀全文 | 14 | 只列延伸閱讀（概念圖篇提到網路圖時可引） |

### AI 時代

| # | 名稱 | 年份 | 類型 | 為什麼重要 | 2024+ 近況 | 一手材料 | 相關篇 | 建議 |
|---|---|---|---|---|---|---|---|---|
| A1 | **Mackinlay〈Automating the Design of Graphical Presentations of Relational Information〉(APT) ACM TOG** | 1986 | 系統＋設計知識形式化 | 第一個自動選圖程式；提出 expressiveness／effectiveness 兩種準則，Munzner、Draco、Voyager（ToT 2025）、Tableau Show Me 都沿用 | 作者原文："Although this extension was developed using existing psychophysical results … it has not been empirically verified"；McColeman 2021、Lee 2026 才開始實測；Draco 2018（VIS Best）、Draco 2（2023 HM）把同一套想法寫成約束 | ✅ 全文（Grenoble 課程鏡像 PDF） | 2、32 | **新增，收**（接在 skill 段開頭：「把設計判斷寫成規則」40 年前就有人做過，卡在哪） |
| A2 | Mahbub et al.〈The Perils of Chart Deception: How Misleading Visualizations Affect Vision-Language Models〉 | 2025 | 實證 benchmark（VIS 2025 Best short） | 8 種誤導手法、1,600 張圖、10 個 VLM、16,000+ 回答："even top models are vulnerable to subtle visual manipulations" | 太新，無重做 | ✅ arXiv 2508.09716 摘要、貢獻、結果段 | 29、32 | 併入第 29／32 篇；與 Pandey 2015（facet-classics ✅）成對講「人會被騙、模型也會」 |
| A3 | Chen et al.〈VisEval〉 | 2024 | Benchmark（VIS Best） | LLM 生成視覺化的評測 | — | seg-E1 ✅ | 29 | 已是第 29 篇主幹 |
| A4 | Bendeck & Stasko，GPT-4 視覺化素養（VLAT） | 2024 | 實證 | 用人類素養測驗考模型 | CVLAT 2026 | seg-E1 J1 ✅ | 29、32 | 併入 |
| A5 | Moritz et al. Draco | 2018 | 系統（VIS Best） | 設計知識寫成約束 | Draco 2（2023）、Gyarmati 2025 grounding | seg-E2 S15 ✅ | 32 | 併入 A1 那篇的「後來」段 |

## 4. 來源表（本輪新讀）

| # | 來源 | 年份 | 類型 | 讀取 | 網址 |
|---|---|---|---|---|---|
| F1 | IEEE VIS Test-of-Time Awards 全表 | 2016–2025 頒 | 獎項紀錄 | ✅ | https://ieeevis.org/year/2026/info/history/test-of-time-awards/ |
| F2 | IEEE VIS Best Paper／HM 歷史頁（2016–2025） | 2016–2025 | 獎項紀錄 | ✅（讀到 2016；2015 以前未讀，ToT 已涵蓋經典） | https://ieeevis.org/year/2026/info/history/best-paper-awards/ |
| F3 | Harvard COMPSCI 1710 Syllabus | 2025 | 課綱 | ✅ | https://www.cs171.org/syllabus/ |
| F4 | Zacks & Tversky, Bars and lines, Memory & Cognition 27(6) | 1999 | 實證 | ✅ | https://bpb-us-e2.wpmucdn.com/sites.wustl.edu/dist/e/952/files/2017/09/zacksmemcog99-12d5ktx.pdf |
| F5 | Reimers & Harvey, Bars, lines and points, IJF 40(1) | 2023（2024 卷期） | 實證（4 實驗 >4,000 人） | 🟡 摘要（OA 頁；本輪未下載全文 PDF，可補） | https://openaccess.city.ac.uk/id/eprint/29623/ |
| F6 | Fygenson, Franconeri, Bertini, The Arrangement of Marks Impacts Afforded Messages | 2023 | 實證（預註冊） | ✅ 摘要＋引言 | https://arxiv.org/abs/2308.13321 |
| F7 | Ainsworth, DeFT, Learning and Instruction 16(3) | 2006 | 框架 | ✅ | https://nschwartz.yourweb.csuchico.edu/Ainsworth_2006_Learning-and-Instruction.pdf |
| F8 | Rexigel et al., The More the Better?, Educ Psych Rev | 2024 | 統合分析 | ✅ 摘要＋引言（OA） | https://link.springer.com/article/10.1007/s10648-024-09958-y |
| F9 | Shah & Hoeffner, Review of Graph Comprehension Research, Educ Psych Rev 14(1) | 2002 | 回顧 | ✅ 前三節（Exa 取全文前約 8,000 字） | https://deepblue.lib.umich.edu/handle/2027.42/44452 |
| F10 | Pinker, A Theory of Graph Comprehension | 1990 | 理論 | 🟡 摘要（書章付費） | https://doi.org/10.4324/9781315808178-10 |
| F11 | Mackinlay, APT, ACM TOG 5(2) | 1986 | 系統＋理論 | ✅ | https://iihm.imag.fr/blanch/teaching/infovis/readings/1986-Mackinlay-Automating_Graphical_Presentations_Design.pdf |
| F12 | Munzner, A Nested Model | 2009 | 框架 | ✅ | https://www.cs.ubc.ca/labs/imager/tr/2009/NestedModel/NestedModel.pdf |
| F13 | Kosara & Haroz, Skipping the Replication Crisis, BELIV | 2018 | 立場論文 | ✅ | https://kosara.net/papers/2018/Kosara-BELIV-2018.pdf |
| F14 | Lan, Wu, Cao, Affective Visualization Design, TVCG | 2023 | 文獻回顧＋設計空間 | ✅ 摘要＋方法段 | https://arxiv.org/pdf/2308.02831 |
| F15 | Mahbub et al., The Perils of Chart Deception, IEEE VIS short | 2025 | Benchmark | ✅ 摘要、貢獻、結果段 | https://arxiv.org/pdf/2508.09716 |

其餘候選的讀取狀態沿用 seg-A／B／C／D／E1／E2、facet-classics、new-maps-uncertainty、new-a11y-tables-icons 的來源表（grep 過，本輪未重讀）。

## 5. 新增三篇的發現

### L2 Zacks & Tversky 1999
- 主張：圖的形式本身決定讀者「說出什麼」——長條是分開的東西，適合比較；線把點連起來，直接呈現斜率，適合趨勢。
- 證據：實驗 1，69 名史丹佛大學生，只有 A、B 兩點、無內容的圖。"every line graph was described with a trend assessment, and all but five of the bar graphs were described with discrete comparisons"（χ²(1)=47.9）。兩種說法邏輯上等價（"A is a larger Y quantity than B" 等同 "As X increases, Y decreases"），但概念內容不同。實驗 2，106 人，加入內容（男女 vs 10 歲／12 歲身高）：圖形式與內容都有影響，勝算比圖形式 15、內容 7.0，"the effect of graph type was about twice that of conceptual domain"。實驗 3 看作者端：人們自己畫圖時也照這個對應。
- 後續：Reimers & Harvey 2023，4 個線上實驗、4,000 多人，同一段 50 點時序畫成長條、線、點，要求預測後 8 點："Forecasts were lower for bar charts relative to either line or point graphs"，長條的預測雜訊也較大。Fygenson 2023 把問題推廣成「排列方式讓哪些訊息被看見」。
- 限制：1999 的實驗是大學生、兩點的極簡刺激；Fygenson 明講 "current empirical work is insufficient to lay out clear rules"。
- 讀者能用：先決定要讀者「比較」還是「看趨勢」，再選長條或線；類別資料不要用線連（男女連線會被讀成「越男越高」）。

### A1 Mackinlay 1986 APT
- 主張：圖是「圖形語言的句子」；設計可以拆成 expressiveness（能不能正確表達這份資料）與 effectiveness（人讀得準不準），交給程式自動挑。
- 證據：系統展示，沒有使用者實驗。effectiveness 的依據是 Cleveland & McGill 的定量排名，作者再自己延伸到順序與名目資料："Although this extension was developed using existing psychophysical results and various analyses of the different perceptual tasks, it has not been empirically verified"。
- 後來：這份延伸排名透過 Munzner 的通道排名、Draco 約束、Voyager 推薦（ToT 2025）、Tableau 自動選圖變成業界預設。McColeman 2021、Lee 2026 的重測顯示排名依任務改變（seg-A）。
- 讀者能用（AI 工程師）：把設計規則寫進 skill／lint 之前，先標每條規則有沒有實測；APT 是「作者自己標了未驗證，後人照用 40 年」的範例。

### M1 Kosara & Haroz 2018
- 主張：視覺化研究沒有爆發重做危機，是因為幾乎沒人重做；"a replication crisis in visualization is more likely due to the fact that very few replications in visualization are attempted, let alone published"。
- 證據：整理既有重做（Heer & Bostock 2010 重做 C&M、Weber's law 三代、Talbot 擴大參數空間），列六種效度威脅與三種重做類型。
- 後來：Syeda 2023 四次重做 Bateman 結果不穩；reVISit 2 拿到 VIS 2025 Best Paper，代表社群開始投資在實驗工具與可重做性。
- 讀者能用：系列裡每個「研究顯示」都可以用三問檢查：有沒有人重做、樣本是誰、量的是理解還是喜好——這正是 order 0 的證據三色標示的理論依據。

## 6. 衝突與未解

1. **規劃中的 6 篇裡有 2 篇不完全符合「可講的實驗」**：Segel & Heer 2010 是設計空間分類（58 例），Larkin & Simon 1987 是計算模型。兩篇都靠「後來的實驗」撐。若要嚴格套四項標準，可改成「論文＋後續實驗」雙主角寫法；不建議撤掉，因為兩篇都是課程必讀與 ToT。
2. **facet-classics 先前建議 C&M、Borkin、Bateman、Segel & Heer 併入主題篇不另寫**，這輪使用者已改成單篇導讀。重疊風險：第 2、1、16、21 篇主題篇會與導讀篇重講同一組數字。需在規劃表決定：主題篇只引結論一句＋連結，數字與實驗細節留在導讀篇。
3. Kay 2016 的 CHI 得獎身分、Skau & Kosara 2016 的 EuroVis 獎項本輪未在官方頁核到，候選理由不寫獎項。
4. 引用數各資料庫差距大（Pinker 478 vs 375），不寫進正文。

## 7. 覆蓋矩陣

| 維度 | 涵蓋 | 缺口 |
|---|---|---|
| 類型 | 數據圖（P1、P2、R2、L2、M1、A1）、概念圖（L1）、敘事／多格（N1）、記憶（R1）；解說影片靠第 23、24 篇主題／經典篇 | 插畫與主視覺沒有夠格的單篇論文（Lan 2023 無實驗）；解說影片的論文（Mayer）併入主題篇 |
| 時代 | 經典 <2000：P1、L1、L2、A1（4）；中期：P2、R1、R2、N1（4）；2018：M1；2020+ 都在「後續」段 | 2020+ 沒有夠格的單篇（都還沒被重做），刻意放進各篇的「後來」段 |
| 地區語言 | 全部英語圈 | 中日韓沒有進入課程必讀或 ToT 的溝通型論文；facet-classics 的 ZuantuSet（CHI 2025，北大）是唯一高能見度的亞洲論文，但屬歷史資料集。**偏誤：論文經典＝美國實驗室經典**，正文要明講 |
| 證據取向 | 實證（P1、P2、R1、R2、L2）；理論／框架（L1、N1、A1）；方法立場（M1） | — |
| 生命週期 | 被修正：A1（未驗證的排名被當定論）、R2（重做不穩）、P1（排名依任務改變）、R1（無嚴謹重做）；M1 本身就是講重做 | — |

## 8. 五關自查

| 關 | 結果 |
|---|---|
| 1 一手來源 | 新增三篇（Zacks、Mackinlay、Kosara & Haroz）全文 ✅；原規劃 6 篇在 seg-A/B/C/D 已 ✅；Pinker 🟡（書章付費，走過 Exa、Groundlane 搜尋、作者網站），Reimers 🟡（只讀 OA 頁摘要，PDF 未下載，可補） |
| 2 證據類型 | 候選表分實證／框架／立場論文／benchmark；APT、DeFT、Nested Model、Segel & Heer 明確標為非實驗 |
| 3 時效 | Zacks→Reimers 2023、Fygenson 2023（近 2024，卷期 2024）；DeFT→Rexigel 2024；APT→Lee 2026、Draco 2／Gyarmati 2025；Kosara & Haroz→reVISit 2（2025）、Syeda 2023；Mahbub 2025、Lan 2023 本身就近年 |
| 4 反證 | APT 作者自承未驗證＋後續重測；Bateman→Syeda；C&M→McColeman、Kay & Heer；DeFT 自述不給預測性指引；Fygenson 自述規則不足 |
| 5 飽和 | 掃了 ToT 全表、VIS 最佳論文十年、課程三門、教育心理、認知科學、制圖、不確定性；換過關鍵字：graph comprehension／bar line correspondence／multiple representations meta-analysis／replication visualization／automating design。CHI、EuroVis 沒有官方彙整，只做到搜尋層級（見偏誤） |

## 9. toolDegradation

| 工具 | 目標 | 結果 | 改用 |
|---|---|---|---|
| Groundlane paper_search | Zacks 1999 | 502 Bad gateway | Groundlane web_search |
| Groundlane paper_search | Shah、Pinker、Ainsworth | 回傳無關論文 | web_search |
| curl | Shah 2002 Deep Blue PDF | 403（Cloudflare 驗證）；Deep Blue 維護中 | — |
| firecrawl_scrape | Shah 2002 PDF | 503 Service Unavailable（維護） | — |
| jina read_url | Shah 2002 Wayback | 403（jina 對 web.archive.org 封鎖） | — |
| Groundlane web_fetch | Shah 2002 Wayback | DEADLINE_EXCEEDED | — |
| curl | Wayback id_ 快照 | 回 HTML | Exa web_fetch_exa 成功取得 Deep Blue 全文前段 |
| Groundlane web_fetch | UBC CPSC 547 2023 課程頁 | 404 | 未再找（CS448B／CSE 512 已足夠） |
| Groundlane web_fetch | cs171.org/2025/schedule | 404 | 改讀 syllabus 頁 |

---

## 建議收錄

論文導讀共 9 篇（原 6＋新 3）。位置以現行規劃表 order 為準，放在對應主題篇之後。

| 篇 | 聚焦問題 | 讀者讀完能做什麼 | 建議位置 |
|---|---|---|---|
| Cleveland & McGill 1984＋Heer & Bostock 2010（可拆兩篇或一篇雙主角） | 「位置比長度準、長度比角度準」是怎麼量出來的？換到網路上、換一批人還成立嗎？ | 選編碼時知道排名的來源與適用任務，不把它當萬用規則 | 第 2 篇之後、Bertin 之前 |
| **Zacks & Tversky 1999**（新） | 同樣兩個數字，畫成長條和畫成線，讀者說的話為什麼不一樣？ | 依「要讀者比較還是看趨勢」選長條或線；類別資料不連線 | 第 2 篇之後（接 C&M） |
| Borkin 2013／2016 | 「好記的圖」是什麼樣子？記得住等於看得懂嗎？ | 分清「被記住」與「被看懂」，標題放上方 | 第 1 篇之後 |
| Bateman 2010 | 裝飾圖表真的比較好記嗎？四次重做之後還剩多少？ | 用插畫前先問它服務哪個訊息，不靠「研究說裝飾好記」 | 第 16 篇之前或之後 |
| Segel & Heer 2010 | 資料故事有哪幾種結構？哪些後來有實驗支持？ | 為懶人包、捲動文選結構（作者主導 vs 讀者探索） | 第 21 篇之後 |
| Larkin & Simon 1987 | 圖為什麼有時候比文字省力、有時候不會？ | 判斷這段內容該畫圖還是寫成文字 | 第 14 篇之後 |
| **Kosara & Haroz 2018**（新） | 視覺化研究為什麼很少被重做？「研究顯示」能信幾分？ | 用三問（有人重做嗎、樣本是誰、量理解還是喜好）檢查任何設計主張 | order 0 之後或第 13 篇之後（當方法論篇） |
| **Mackinlay 1986 APT**（新） | 40 年前就有人把選圖規則寫成程式，它卡在哪？哪些規則到今天都沒驗證？ | 把設計規則寫進 skill 前先標「有沒有實測」；理解 Draco、Tableau、LLM 選圖的規則來源 | skill 段開頭（第 29 篇之前） |

不另寫、併入主題篇：Ainsworth DeFT（→21）、Mayer CTML（→23）、Munzner Nested Model（→32）、Kong 標題研究（→11）、Haroz ISOTYPE（→17）、Lan 2023 情感設計（→19）、Mahbub 2025／VisEval／Bendeck（→29、32）、Robertson 2008（→24 Rosling）、不確定性論文群（→new-maps-uncertainty 建議的主題篇）。
只列延伸閱讀：Shah & Hoeffner 2002、Pinker 1990、Hullman & Diakopoulos 2011、Brehmer & Munzner 2013、Ghoniem 2004、Szafir 2017。

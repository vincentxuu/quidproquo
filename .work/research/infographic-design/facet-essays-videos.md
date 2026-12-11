# facet：經典文章與經典影片（essays & videos）

> 範圍：A 類＝短文、部落格、宣言、專欄、線上互動文章（不含書、不含同儕審查論文本體）；B 類＝影片經典。
> 研究日期：2026-12-09。已收錄、不重做：Rosling TED 2006（facet-classics C6）、Victor〈Explorable Explanations〉（C8）、Distill Hiatus（C19）、Kurzgesagt／3Blue1Brown／Vox／志祺七七／Lupi／Pudding（facet-orgs）、McCandless／Dear Data／McCloud／Bremer 書（facet-books）、Tufte PowerPoint 與 Snow Fall 脈絡（new-scrolly-slides-tools B3／A3）、RE:LAB「323%」（seg-D）。本檔只補「文章／影片本身」與它們的證據、近況、反證。
> 標記：✅ 讀過全文（附 URL＋關鍵引文）｜🟡 只讀到摘要或片段（附原因）｜⚪ 確認無公開全文。

---

## 1. 子題清單

| # | 子題 | 要回答的問題 |
|---|---|---|
| S1 | 資料視覺化的「宣言」脈絡 | 業界怎麼從「清晰」走到「人味／慢讀／系統／AI 標示」？每篇宣言是主張還是證據？ |
| S2 | 編輯部大師的口述規則 | Amanda Cox 等人講的「標註、動詞標題、一張好圖勝過七張普通圖」有沒有證據撐？ |
| S3 | 互動解說（explorable）的經典與證據 | Victor／Bostock／Case／Distill 被奉為經典，但互動到底有沒有比靜態教得好？ |
| S4 | 捲動敘事與長篇多媒體 | Snow Fall、How To Scroll 留下什麼規則？十年後怎麼看？ |
| S5 | 漫畫與無限畫布 | McCloud 的線上主張哪些成真、哪些他自己承認沒成？ |
| S6 | 解說影片經典與學習證據 | Powers of Ten、白板動畫、Khan 風格、Veritasium 誤解研究，各自的實驗量到什麼？ |
| S7 | 資料影片（data video） | Rosling BBC、Halloran、McCandless TED：吸睛有證據，看懂有沒有？ |
| S8 | 解說頻道的生命週期與更正 | Kurzgesagt 刪片、CGP Grey 認錯、Vox 撤片、Primer 縮編、何同學下架、志祺七七炎上——製作流程怎麼防錯？ |
| S9 | 中文與日文經典 | 端傳媒、RE:LAB、志祺七七、何同學、NHK／佐藤雅彦：有沒有可查證的資料與讀者研究？ |
| S10 | 批評文化本身 | Kosara〈Empire Built on Sand〉、Thorp〈Turning Data Around〉：經典被「愛得太多」的風險。 |

---

## 2. 母群掃描（方法與結果）

| 管道 | 做法 | 結果 | 偏誤 |
|---|---|---|---|
| Hacker News（Algolia API，points>700，9 組關鍵字，輸出存 scratchpad `hn_top.txt`） | `numericFilters=points%3E700` | LLM Visualization（bbycroft, 2023）1592；Visualizing Algorithms（Bostock 2014）1557；SHA-256 explained visually（2022）1241；TLS every byte 1185；Setosa Markov Chains（2014）1070；3B1B attention（2024）999；How I animate 3B1B（2024）926；manim（2021）905；Explorabl.es（2020）894；explainers.blog sky blue（2026）813 | 極度偏技術 explorable；資料新聞（Snow Fall、Pudding、NYT）一篇都沒過 700 |
| Nightingale「Starting Out in Data Visualization Today」（Makulec 2022） ✅ | 讀清單 | 幾乎都是書，唯一非書是 Franconeri et al. 2021（PSPI 綜述，屬論文） | Nightingale 推薦偏書與工具 |
| Building Science Graphics 延伸閱讀 ✅ | 讀清單 | Kennedy Elliott〈39 studies about human perception〉（2016）、Multiple Views 部落格、Meeks taxonomy（2021） | 偏研究摘要型部落格 |
| Gahner reading list（2020） ✅ | 讀清單 | 同儕審查論文為主（Gelman & Unwin 2013＋Kosara 評論） | 學術 |
| TED 播放清單「Making sense of too much data」與「Art made of data」 ✅ | 讀清單 | Rosling、McCandless（2010）、Koblin（2011）、Chris Jordan（2008）、Nate Silver、Chalabi〈3 ways to spot a bad statistic〉、Tommy McCall、Miebach；另 Lupi TED 2017、Chalabi TED Original《Am I Normal?》 | TED 選的是演講者魅力，不是作品證據 |
| 教育影片研究常用材料（Guo 2014、Türkay 2016、Muller 2008、Amini 2018、Shi 2021 語料） | 從論文回推它們研究的影片類型 | Khan 風格手寫、白板動畫、Veritasium 誤解式、資料影片 82 支（Shi） | 研究對象多是 MOOC 與 MTurk，非真實觀眾 |
| 中文／日文 | Groundlane＋Exa 以中文、日文關鍵字補搜 | 端傳媒得獎作、RE:LAB 部落格、志祺七七報導、何同學爭議、佐藤雅彦講稿 | 中文多為媒體報導與業界部落格；讀者研究幾乎為零 |

**掃描小結**：純「文章經典」母群裡，被反覆推薦的是 Lupi、Meeks、Stefaner、Victor、Bostock、Case、Olah；被反覆研究的是影片格式（白板、Khan、資料影片），不是單篇文章。這個落差本身值得寫進系列：**大家奉為經典的文章幾乎都是主張，被實驗過的是格式。**

---

## 3. 候選表

### 3A 文章經典

| 名稱 | 年 | 類型 | 為什麼重要 | 2024+ 狀態 | 一手材料 | 相關主題文 | 建議 |
|---|---|---|---|---|---|---|---|
| Lupi〈Data Humanism〉 | 2017 | 宣言 | 「peak infographics」，反對「幾個圖示＋大數字」的簡化 | Lupi 2024 仍在 Pentagram；TED 頁 2024 有新影片（540K） | PRINT 2017 ✅ | 19 插畫主視覺、20 McCandless | 併入「宣言系譜」獨立篇 |
| Meeks〈Third Wave of Data Visualization〉 | 2018 | 演講轉文 | 三波說：清晰→系統→匯流；批評「只為一次造訪最佳化」 | Makulec & Meeks〈The 4th Wave〉2025 ✅ 提出要標示「AI 是否參與」 | Experfy 轉載 2019 ✅；Tableau blog 2019；Nightingale 2025 ✅ | 0 系列導論、29 AI 畫錯 | 併入「宣言系譜」獨立篇（主幹） |
| Stefaner〈Worlds, not stories〉 | 2014 | 短文 | 反「故事化」：資料視覺化是「看起來客觀的編輯行為」 | 本人仍以 Truth & Beauty 接案（未見 2024+ 新論述） | truth-and-beauty.net ✅ | 2 先寫判斷、11 標題寫結論（反方） | 併入「宣言系譜」作為反方 |
| Jer Thorp〈Turning Data Around〉 | 2016 | 短文 | 把批判從「截斷 Y 軸」擴大到「做得很好的圖造成的社會影響」 | 書《Living in Data》2021（books facet） | Medium ✅ | 29 AI 畫錯、13 編輯部規則 | 併入「宣言系譜」 |
| Amanda Cox 訪談與 Unwrapped 演講 | 2012／2013／2024 | 訪談 | 「標註層是關鍵」「一張好圖勝過七張普通圖」「互動比靜態好，根本不是真的」 | 2024 Datawrapper keynote ✅；2025 PolicyViz 🟡 | Simply Statistics ✅、Lincoln ✅、Datawrapper ✅ | 11 標題、12 標註 | 併入 11／12 當引文 |
| Kosara〈Beyond Bertin〉／〈Encoding vs Decoding〉 | 2010／2017 | 部落格 | Bertin 的視覺變數講的是「編碼」，不保證讀者「解碼」 | eagereyes 仍更新 | eagereyes ✅ | 5 視覺變數／感知 | 延伸閱讀 |
| Kosara〈An Empire Built on Sand〉 | 2016 | 立場論文＋部落格 | 「How do we know that?」——質疑視覺化常識的證據基礎 | Isenberg 2024：VIS 2021–24 只有 21/485（4.3%）論文有重現性章 | eagereyes ✅、ACM 摘要 ✅ | 0 導論、32 四種判斷 | 併入 0 或 32 作為方法論 |
| Victor〈Ladder of Abstraction〉 | 2011 | 互動文章 | 在抽象層級間上下移動才有洞見 | worrydream 仍在線，Victor 轉向 Dynamicland | worrydream ✅ | C9 互動選項 | 併入 C9 |
| Bostock〈Visualizing Algorithms〉 | 2014 | 互動文章 | 「沒有主資料集，只有規則」——視覺化不只找資料規律 | HN 1557 分，仍是最高分視覺化文章之一；Bostock 現在經營 Observable | bost.ocks.org ✅ | C9 | 併入 C9 |
| Bostock〈How To Scroll〉 | 2014 | 短文 | 捲動優於點擊；反對 scrolljacking | 規則仍被 scrollytelling 工具引用 | bost.ocks.org ✅ | 26 手機中文、scrolly 篇 | 併入 scrolly 篇 |
| Case & Hart〈Parable of the Polygons〉 | 2014 | 互動文章 | 把 Schelling 隔離模型做成可玩故事，最著名 explorable | Case 轉做《AI Safety for Fleshy Humans》（aisafety.dance ✅）；未見 2025–26 新 explorable | ncase.me ✅ | C9 | 併入 C9（附證據段） |
| Olah & Carter〈Research Debt〉＋ Distill | 2017／2021 停刊 | 宣言＋期刊 | 「解釋是研究債」；停刊理由是「做這種文章太費工」 | 停刊至今；VISxAI 接手 | distill.pub ✅ ×2 | C9、31 消失的團隊 | 併入 31（生命週期）＋C9 |
| NYT〈Snow Fall〉 | 2012 | 長篇多媒體 | 3.5M 頁瀏覽、普立茲；「Everyone wants to snow-fall now」 | 2022「Snow Fall at 10」🟡；2023 Nieman「重做會是手機優先」🟡 | Source ✅、Public Editor ✅×2、Pulitzer ✅ | scrolly 篇 | 已在 new-scrolly A3，只補引文 |
| McCloud 線上漫畫＋〈Infinite Canvas〉 | 2000–2009 | 漫畫論述 | 「螢幕是窗不是頁」；Google Chrome 漫畫 | McCloud 自己寫「多數探索者已經離開」 | scottmccloud.com ✅×3、TED 逐字稿 ✅ | 21 懶人包多格 | 併入 21（含失敗案例） |
| The Pudding 經典（Film Dialogue 等） | 2016– | 視覺散文 | 「普查不是研究」；自承「個別電影一定有錯」 | 2026-12 仍出刊（#230）；2025 開始做影片 | pudding.cool ✅、Brandwatch 2019 ✅ | 27 工作室流程 | 已在 facet-orgs；只補 Film Dialogue 限制聲明 |
| Tufte〈Cognitive Style of PowerPoint〉 | 2003 | 小冊／文章 | 反投影片 | 已在 new-scrolly B3（Doumont 反駁、Baker 2018 null） | 沿用 | 簡報篇 | 沿用 new-scrolly 建議 |
| 端傳媒資料新聞 | 2015– | 線上互動 | SOPA 2016 資料圖像獎、Sigma 2021 | 2025-08 十週年；同月文化組解散；SOPA 2025 十項（二手） | theinitium ✅、田間 ✅ | 27、31 | 延伸閱讀＋31 生命週期 |
| RE:LAB 部落格 | 2013– | 業界部落格 | 中文圈最常被引的「資訊圖表是什麼」 | 仍更新 | 已在 seg-D | 1、22 | 延伸閱讀（標註統計無來源） |

### 3B 影片經典

| 名稱 | 年 | 類型 | 為什麼重要 | 2024+ 狀態 | 一手材料 | 相關主題文 | 建議 |
|---|---|---|---|---|---|---|---|
| Eames《Powers of Ten》 | 1977（草稿 1968） | 科學短片 | 尺度解說的原型 | Lonshakova 2025 IJSME 以其做對數數線 🟡 | Jones et al. 2007 ✅ | 23 解說影片 | 「解說影片的證據」獨立篇 |
| Rosling BBC《200 Countries, 200 Years, 4 Minutes》 | 2010 | 資料影片 | 12 萬筆數字、AR；YouTube 11.5M | Shi 2021 CHI 拿來當案例 | BBC ✅ | 24 Rosling | 併入 24（已有 C6） |
| McCandless TED | 2010 | 演講 | 4.02M 播放；把相對/絕對數字講紅 | Few 2017 批評 ✅ | TED ✅ | 20 McCandless | 併入 20 |
| RSA Animate／白板動畫 | 2010– | 格式 | 最被研究的解說格式之一 | Brosnan & Hasso 2025 ✅ | 研究論文（見 S6） | 23 | 「解說影片的證據」獨立篇 |
| Khan Academy 手寫風格 | 2006– | 格式 | Guo 2014 發現手寫教學參與度 1.5–2 倍 | Khan 仍在；Khanmigo 轉 AI 家教 | Guo 2014 ✅、Lagerstrom 2015 ✅ | 23 | 同上 |
| Veritasium（Muller 博論） | 2008 研究／2011 頻道 | 研究＋頻道 | 「先說錯的觀念再反駁」d≈0.8；信心≠理解 | 頻道仍活躍 | Muller 2008 摘要 ✅、UniServe ✅ | 23、1 | 同上 |
| MinutePhysics | 2011– | 頻道 | 繪圖本身攜帶內容（不只裝飾） | Neptune Studios 約 12 人 | Tubefilter ✅、FAQ ✅ | 23 | 延伸閱讀 |
| CGP Grey | 2010– | 頻道 | 稿子從 5–10k 字砍到 800–1,200；2020 公開認錯 | Cortex 158（2024）回顧 | Iteration ✅、Catastrophic Error 逐字稿 ✅ | 27、33 發散收斂 | 「頻道更正」篇 |
| Kurzgesagt 早期＋〈Can You Trust Kurzgesagt〉 | 2013／2019 | 頻道 | 刪掉兩支最紅的影片，公開查核流程 | 2025 AI Slop 片（facet-orgs O27） | YouTube 逐字稿 ✅ | 25 | 「頻道更正」篇（25 已有組織篇） |
| Vox explainer video | 2014– | 編輯部影片 | 一人到底的製作；撤片紀錄 | 2025-01 Vox.com 裁員 18%（facet-orgs O26） | Nieman ✅、Storybench 2024 ✅ | 23、31 | 「頻道更正」篇＋31 |
| Primer | 2018– | 頻道（模擬動畫） | 自製工具做模擬，品質高、產量低 | 2023「縮回只剩我一人」；2024 改用 Godot | Patreon ✅×2 | 31 | 31 生命週期 |
| Neil Halloran《The Fallen of WWII》 | 2015 | 資料影片 | 18 分鐘長條圖講死亡；群眾付費 | visualizing.jp 2026-11 回顧 ✅ | neilfilms ✅、Vice ✅ | 16 圖示、23 | 併入 23（資料影片段） |
| TED-Ed | 2012– | 動畫課 | 大量外包動畫師 | 未找到 2024+ 研究或重大變動 | — | — | 不收（facet-orgs 已判） |
| NHK ピタゴラスイッチ／0655／考えるカラス（佐藤雅彦） | 2002– | 電視 | 「簡單≠易懂」；以認知原理設計 | ユリイカ 2025-08 佐藤雅彦特集 | 佐藤 2018 応用物理 ✅ | 23、2 | 併入 23（亞洲案例） |
| 志祺七七 | 2018– | 頻道 | 懶人包→日更影片 | 2025-07 罷免影片爭議、流量下跌 | 天下 2025 ✅、回應影片 ✅ | 22 | 已有 org 篇；補 2025 生命週期 |
| 何同學 | 2017– | 頻道 | 〈5G 到底有多快〉（2019） | 2024-11 開源程式抄襲爭議、下架 | 第一財經 ✅、中新網 ✅ | 27、31 | 「頻道更正」篇的中文反例 |
| 3Blue1Brown／Kurzgesagt（既有） | — | — | — | — | facet-orgs | 25 | 不重做 |

---

## 4. 來源表

| 來源 | 年 | 類型 | 讀取 | URL |
|---|---|---|---|---|
| Lupi, Data Humanism | 2017 | 宣言 | ✅ | https://www.printmag.com/article/data-humanism-future-of-data-visualization/ |
| Meeks, Third Wave（作者轉載） | 2018／2019 | 演講文 | ✅ | https://www.experfy.com/blog/bigdata-cloud/third-wave-data-visualization/ |
| Meeks, Three Waves（Tableau） | 2019 | 部落格 | 🟡 同文另版，未逐字比對 | https://www.tableau.com/blog/three-waves-data-visualization-brief-history-and-predictions-future-100830 |
| Makulec & Meeks, The 4th Wave | 2025 | 文章 | ✅（Exa 長段落） | https://nightingaledvs.com/fourth-wave-a-changing-world/ |
| Stefaner, Worlds, not stories | 2014 | 短文 | ✅ | https://truth-and-beauty.net/appearances/texts/worlds-not-stories |
| Thorp, Turning Data Around | 2016 | 短文 | ✅ | https://medium.com/memo-random/turning-data-around-7acea1f7479c |
| Cox, Simply Statistics 訪談 | 2012 | 訪談 | ✅ | https://simplystatistics.org/posts/2012-06-01-interview-with-amanda-cox-graphics-editor-at-the-new/ |
| Cox, Lincoln 訪談 | 2013 | 訪談 | ✅ | https://storiesthroughdata.blogs.lincoln.ac.uk/2013/04/23/storytelling-and-data-visualisation-interview-with-amanda-cox/ |
| Cox, Unwrapped keynote | 2024 | 演講逐字 | ✅ | https://www.datawrapper.de/blog/amanda-cox-bloomberg |
| Cox, PolicyViz ep.281 | 2025 | Podcast | 🟡 只有節目頁，無逐字稿 | https://policyviz.com/podcast/episode-no-281-amanda-cox-on-data-journalism-ai-and-democratizing-design/ |
| Kosara, Beyond Bertin | 2010 | 部落格＋CG&A | ✅ 部落格／🟡 論文摘要 | https://eagereyes.org/blog/2010/beyond-bertin |
| Kosara, Encoding vs Decoding | 2017 | 部落格 | ✅ | https://eagereyes.org/blog/2017/encoding-vs-decoding |
| Kosara, An Empire Built on Sand | 2016 | 立場論文 | ✅ 部落格／🟡 論文摘要 | https://eagereyes.org/blog/2016/an-empire-built-on-sand |
| Victor, Ladder of Abstraction | 2011 | 互動文章 | ✅ | https://worrydream.com/LadderOfAbstraction/ |
| Bostock, Visualizing Algorithms | 2014 | 互動文章 | ✅ | https://bost.ocks.org/mike/algorithms/ |
| Bostock, How To Scroll | 2014 | 短文 | ✅ | https://bost.ocks.org/mike/scroll/ |
| Case & Hart, Parable of the Polygons | 2014 | 互動文章 | ✅ | https://ncase.me/polygons/ |
| Case, AI Safety for Fleshy Humans | 2024–25 | 互動文章 | ✅（首頁） | https://aisafety.dance/ |
| Olah & Carter, Research Debt | 2017 | 宣言 | ✅ | https://distill.pub/2017/research-debt/ |
| Distill Hiatus | 2021 | 公告 | ✅ | https://distill.pub/2021/distill-hiatus/ |
| Lo et al., Why Change My Design | 2023 | 實驗（arXiv） | ✅ | https://arxiv.org/abs/2309.01445 |
| Stanford, Interactive simulations for AI literacy | 2025 | 預註冊實驗（arXiv） | ✅ | https://arxiv.org/html/2507.21090v1 |
| Source/OpenNews, How We Made Snow Fall | 2013 | 幕後 | ✅ | https://source.opennews.org/articles/how-we-made-snow-fall/ |
| NYT Public Editor（2012-12／2013-08） | 2012–13 | 專欄 | ✅ | （見 new-scrolly A3） |
| NYT Insider, Snow Fall at 10 | 2022 | 回顧 | 🟡 付費牆，只讀前言 | nytimes.com（付費） |
| Nieman Lab, redo Snow Fall mobile-first | 2023 | 報導 | 🟡 只有標題與摘要 | niemanlab.org |
| McCloud, Infinite Canvas | 2009 | 作者網頁 | ✅ | https://scottmccloud.com/4-inventions/canvas/ |
| McCloud, Google Chrome comic | 2008 | 漫畫 | ✅ | https://www.scottmccloud.com/googlechrome/ |
| The Pudding, About／Film Dialogue | 2016– | 網站 | ✅ | https://pudding.cool/about/ ；https://pudding.cool/2017/03/film-dialogue/ |
| Brandwatch, Pudding 訪談 | 2019 | 訪談 | ✅ | brandwatch.com（見 notes） |
| Jones, Taylor et al., Powers of Ten | 2007 | 實驗（JSET） | ✅（academia 全文） | https://www.academia.edu/181283504/Understanding_Scale_Powers_of_Ten |
| Türkay, whiteboard animation | 2016 | 實驗（C&E） | 🟡 只讀摘要（QUT 預印本無全文） | doi:10.1016/j.compedu.2016.08.006 |
| Schneider et al., whiteboard animations | 2023 | 實驗（Heliyon） | ✅ | https://pmc.ncbi.nlm.nih.gov/articles/PMC9898452/ |
| van der Meij & Draijer | 2021 | 實驗（JEMH） | 🟡 摘要 | — |
| Brosnan & Hasso | 2025 | 實驗（SLE） | ✅ | https://doi.org/10.1186/s40561-025-00420-2 |
| Berney & Bétrancourt, animation meta-analysis | 2016 | 後設分析 | ✅（EARLI 版） | https://tecfa.unige.ch/perso/sandra/pdf/Earli2016_berney_betrancourt_FINAL.pdf |
| Cromley & Chen, Mayer meta-analysis | 2025 | 後設分析 | 🟡 摘要 | https://doi.org/10.1016/j.edurev.2025.100730 |
| Marx & König, animated vs talking head | 2025 | 實驗（BJHP） | ✅ | https://pmc.ncbi.nlm.nih.gov/articles/PMC11840882/ |
| Ploetzner, interactive video meta | 2024 | 後設分析 | 🟡 摘要 | https://eric.ed.gov/?id=EJ1435197 |
| Guo, Kim, Rubin | 2014 | 觀察研究（L@S） | ✅ | https://up.csail.mit.edu/other-pubs/las2014-pguo-engagement.pdf |
| Lagerstrom et al., Myth of the six-minute rule | 2015 | 觀察研究（ASEE） | ✅ | https://peer.asee.org/the-myth-of-the-six-minute-rule-student-engagement-with-online-videos.pdf |
| Muller et al., Saying the wrong thing | 2008 | 實驗（JCAL） | 🟡 摘要 | https://doi.org/10.1111/j.1365-2729.2007.00248.x |
| Muller & Sharma, UniServe | 2005–07 | 研討會全文 | ✅ | https://openjournals.library.sydney.edu.au/IISME/article/download/6345/6984 |
| Amini et al., Hooked on Data Videos | 2018 | 實驗（AVI） | ✅ | https://www.microsoft.com/en-us/research/wp-content/uploads/2018/05/DataVideoEval-AVI2018.pdf |
| Shi et al., data video design space | 2021 | 語料分析（CHI） | ✅ | doi:10.1145/3411764.3445354 |
| Micro Data Videos | 2025 | 語料分析（PACM HCI） | 🟡 摘要＋方法節 | — |
| Halloran, The Fallen of WWII | 2015 | 影片＋官網 | ✅ | https://www.neilfilms.com/ww2/ |
| Vice, Fallen 幕後 | 2015 | 訪談 | ✅ | https://www.vice.com/en/article/inside-look-data-visualizing-wwiis-death-toll/ |
| visualizing.jp, Fallen 回顧 | 2026 | 評論 | ✅ | https://visualizing.jp/en/the-fallen-of-world-war-ii/ |
| BBC Joy of Stats clip | 2010 | 影片頁 | ✅ | https://www.bbc.co.uk/programmes/p00cgkfk |
| McCandless TED | 2010 | 演講＋逐字稿 | ✅ | https://www.ted.com/talks/david_mccandless_the_beauty_of_data_visualization |
| Few, Data Visualization Effectiveness Profile | 2017 | 評論 PDF | ✅ | http://perceptualedge.com/articles/visual_business_intelligence/data_visualization_effectiveness_profile.pdf |
| Tubefilter, MinutePhysics | 2011 | 訪談 | ✅ | tubefilter.com |
| MinutePhysics FAQ | — | 官網 | ✅ | minutephysics.com |
| CGP Grey, Iteration | 2015 | 部落格 | ✅ | https://cgpgrey.substack.com/p/iteration |
| CGP Grey, I Made A Catastrophic Error | 2020 | 影片逐字稿 | ✅ | YouTube（逐字稿經 rosetta.to） |
| Kurzgesagt, Can You Trust Kurzgesagt Videos? | 2019 | 影片逐字稿 | ✅ | https://www.youtube.com/watch?v=JtUAAXe_0VI |
| Nieman Lab, Vox video team | 2016 | 報導 | ✅ | niemanlab.org |
| Storybench, Vox art director | 2024 | 訪談 | ✅ | storybench.org |
| Primer Patreon 年終（2023-12、2024-12） | 2023–24 | 創作者公告 | ✅ | patreon.com/primerlearning |
| 佐藤雅彦〈科学を映像でどう伝えるか〉応用物理 87(11) | 2018 | 講稿 | ✅（J-STAGE PDF） | https://www.jstage.jst.go.jp/article/oubutsu/87/11/87_849/_pdf/-char/ja |
| ユリイカ 2025-08 佐藤雅彦特集 | 2025 | 雜誌 | 🟡 只有 CiNii 書目 | — |
| 第一財經，何同學開源爭議 | 2024 | 報導 | ✅ | https://www.yicai.com/news/102367144.html |
| 中新網，何同學致歉與經歷 | 2024 | 報導 | ✅ | https://www.chinanews.com.cn/sh/2024/11-22/10323748.shtml |
| 天下（黃哲斌），志祺七七 | 2025 | 專欄 | ✅（前半） | https://www.cw.com.tw/article/5137634 |
| 志祺七七〈回應近期風波〉 | 2025 | 影片逐字 | ✅（Exa 逐字前段） | https://www.youtube.com/watch?v=jxb4w4WE21g |
| 經理人，志祺七七資料池 | 2024 | 報導 | ✅ | https://www.managertoday.com.tw/articles/view/68560 |
| 端傳媒十週年／文化組解散（田間） | 2025 | 報導 | ✅ | theinitium.com；田間站 |

⚪：本輪沒有「確認無公開全文」的項目。付費牆或只見摘要的都標 🟡，並在第 10 節列出試過的工具。

---

## 5. 各子題發現（主張 → 證據 → 引文 → 限制）

### S1 宣言系譜：從「清晰」到「標示 AI」

- **Meeks 三波說**（主張，非實證）。第一波是 Tufte 的清晰，第二波是 Grammar of Graphics 的系統化，第三波是匯流。他說第二波同時帶來「a concurrent rise in hideous graphics posing as charts」，又批評業界「celebrate data visualization that is designed and optimized for a single visit」。他也承認「We also don't know how to evaluate appeal.」
  - 2024+：Makulec & Meeks〈The 4th Wave〉（Nightingale 2025-02-11）把第四波定為民主化，主張要揭露「Who created the chart, including if AI played a supporting or leading role」。
  - 限制：三波是作者對歷史的分期，沒有資料。
- **Lupi〈Data Humanism〉**（主張）：「We've reached peak infographics」；她批評「the false claim that a couple of pictograms and a few big numbers have the innate power to 'simplify complexity'」，主張「Dense and unconventional data visualizations promote slowness」。
  - 限制：「慢讀更好」沒有附證據；而 seg-B 的嵌入研究（記憶度提升、正確率不變）只部分支持。
- **Stefaner〈Worlds, not stories〉**（主張，反故事化）：「Let's tell worlds, not stories.」他說資料視覺化是「a highly editorial activity using a deceivingly objective-looking apparatus」，故事化有變成「leanback… (think 'TV')」的危險。
- **Thorp〈Turning Data Around〉**（主張）：「We're well trained to be aghast at a truncated Y-axis… we need to expand our criticality to include the possible social impacts of 'well-made' visualizations.」案例：Hunter College High School 因地理編碼錯誤被標成「最悲傷的地方」。
- **小結**：四篇都是主張，彼此有張力（Cox 的導遊式故事 vs Stefaner 的世界；Lupi 的慢讀 vs Cox 的「feels like homework 是負評」）。適合當一篇「怎麼讀宣言」的導讀，不適合當設計規則來源。

### S2 Amanda Cox 的編輯部規則

- 主張（2012）：「'Feels like homework' is a really negative reaction」「If you annotate three points in a scatterplot, I'm probably good」「The annotation layer is critical」。
- 主張（2013）：圖表「bad at the why questions」；記者像「tour guide」；「the chief device seems to be surprise」。
- 主張（2024 Unwrapped）：四個建議——用文字說清楚、標題放動詞、要敢放大（「you can't contrast 12 point font with 13 point font」）、先想該不該做。另有「one good chart is better than seven okay charts」，以及「interactive is better than a static chart. Which is not true at all」。她的判斷標準是「do I want to talk about this at dinner?」
- 證據：這些都是從業經驗。標註與標題有實證支持（seg-C：Kong 2018／2019 標題偏誤、Borkin 2016 標題影響記憶），所以 Cox 的說法跟實驗**一致**，但她本人沒有引研究。
- 限制：NYT／Bloomberg 的讀者不等於一般讀者。

### S3 互動解說：經典很多，教得比較好的證據很少

- Victor〈Ladder〉主張：「the most powerful way to gain insight into a system is by moving between levels of abstraction」；Bostock〈Algorithms〉主張：「there is no primary dataset… visualization is more than a tool for finding patterns in data」。
- Case & Hart〈Polygons〉：取材 Schelling 1971，「we gave his model a happy ending」。它被拿來在課堂上用（ASEE 2024 WIP、Math Circles 2022），但**沒有找到測量它學習效果的研究**。
- 實證：
  - Lo et al. 2023（兩個實驗，各 N=125，5 種解釋方式含 explorable）：所有組前測 63.3% → 後測 90%，但「no significant differences across explanation methods」；「We cannot conclude that Explorable Explanations has a stronger persuasive power」。
  - Stanford 2025（預註冊，N≈605，PAIR AI Explorables vs 靜態 PDF vs 不教）：互動版的優勢依主題而定；Worldview 主題的「找出問題」反而是靜態 PDF 進步較多（0.37→0.70）；LLM 主題三組都退步；「engagement alone does not predict learning」。
  - 後設分析脈絡：Ploetzner 2024——影片裡加入「要求作答的互動」g=0.522，但只限暫停影片時；不暫停會產生分散注意（split attention）。
- 生命週期：Distill 停刊理由是「the primary bottleneck is the amount of effort it takes to produce these articles」，團隊「struggle with burnout」；Case 轉做長篇 AI 安全互動文；Primer 也卡在「publishing speed」。
- **小結**：互動經典的價值是「觸及」與「示範可能性」，不是「證明比較會教」。第三方評語（fictty 2026，🟡）講得最直接：「No controlled evidence that the pieces teach better than good text; their reach is the evidence.」

### S4 捲動敘事

- Bostock〈How To Scroll〉：「Making content visible by scrolling is almost always better than hiding it behind a click.」他也反對 scrolljacking：「The first school seems to value the purity of the designer's aesthetics over the user's experience.」
- Snow Fall：6 天內 3.5M 頁瀏覽、2.9M 訪客，約三分之一是新訪客；平均停留約 12 分鐘。Duenes 說「It was an editing project」，Spangler 說「Editing, editing, editing」。Abramson 說「Everyone wants to snow-fall now」。
- 十年後：Nieman 2023 引用 NYT 團隊說，今天重做會「mobile-first」（🟡 只見標題）。
- 限制：頁瀏覽與停留時間是吸引，不是理解；捲動敘事的效果研究見 new-scrolly A 段。

### S5 McCloud 與無限畫布：作者自己承認沒成

- 主張：「treating the screen as a window rather than a page」；TED：「space equals time」。
- 自評：「I can't offer much evidence that the 'future' I'm trumpeting is particularly imminent. Most who've explored this area have moved on.」另一頁說「Today, most webcomics are short gag strips and most long-form comics are page-by-page formats.」
- 反例（推測，未查證）：韓國 webtoon 的直式捲動可能是無限畫布的另一種實現，本輪未找資料，不寫進結論。
- Google Chrome 漫畫（2008）：訪談約 20 位工程師後畫成，是「漫畫做技術說明」的早期大型案例；沒有讀者效果資料。
- 用處：適合當主題文 21 的「失敗也要寫」案例。

### S6 解說影片：每個經典各量到什麼

| 經典 | 研究 | 設計 | 結果 | 限制 |
|---|---|---|---|---|
| Powers of Ten | Jones, Taylor et al. 2007 | n=22（7–9 年級女生，科學營）＋6 位老師；前後測，**無對照組** | 卡片排序 60.09→62.59，t(22)=3.79，p=.001；科學記號標示平均 +20%；片中提到的質子 +54%，片中沒提的 ISS 32%→27% | 作者自己寫「One key question remains unanswered, 'What makes this film a useful learning tool?'」，並說「additional instruction would be needed」 |
| 白板動畫（RSA Animate 類） | Türkay 2016 | MTurk N=621，4 種格式 | 白板動畫在記憶、投入、喜好都較好 | 作者「do not rule out the possibility that some of this result is due to novelty」 |
| | Schneider et al. 2023 | N=133（德國高中），2×2 | 漸進繪製提升記憶（ηp²=.17／.13）；敘事提升遷移；靜態圖時，不加敘事的版本記憶反而較好 | 樣本小、單一主題 |
| | van der Meij & Draijer 2021 | 白板 vs PowerPoint | 知識測驗相同，滿意度較高 | 作者以誘惑細節效應（seductive details）解釋 |
| | Brosnan & Hasso 2025 | MTurk N=521（一週後 379），5 組含不教學對照 | 喜好 3.9 vs 3.4–3.6；記憶 3.8 vs 3.3–3.4（5 分制）；一週衰退各組相同 | 「once information is encoded into memory, the initial encoding mechanism appears irrelevant」 |
| Khan 手寫風格 | Guo, Kim, Rubin 2014 | edX 4 門課，127,839 人，6.9M 次觀看 | 「median engagement time is at most 6 minutes」；手寫教學參與度 1.5–2 倍 | 「retrospective study, not a controlled experiment」；「not draw any conclusions about student learning」 |
| | Lagerstrom et al. 2015（反證） | Stanford 50–75 分鐘影片，30,141 次觀看 | 單次中位數 12–13 分鐘，多數人分多次看完 >90% | 稱六分鐘規則為「myth」——有真實成分但被硬化成通則；建議 12–20 分鐘 |
| Veritasium 誤解式 | Muller et al. 2008 | N=364 隨機分派 | 反駁式 d=0.79、對話式 d=0.83（相對於純講解）；加料講解沒有效果 | 摘要層級 |
| | Muller & Sharma | >1000 人、三年 | 各組信心同樣上升，但學習成效差兩倍：「increases in student confidence do not reflect their increase in understanding」 | 研討會論文 |
| 動畫 vs 靜態（整體） | Berney & Bétrancourt 2016 | 61 研究，N=7,036，140 組比較 | g=0.226（CI .12–.33），異質性高（I²=78%）；系統控速優於學習者控速；具象優於抽象 | 早先 Höffler & Leutner 2007 d=0.37，新研究越多效果越小 |
| | Cromley & Chen 2025 | Mayer 研究群 181 研究、591 效果 | 整體 g=0.37，逐年小幅下降；移除誘惑細節是最大效果之一；動畫、遊戲、模擬效果較不一致 | 只限 Mayer 的研究 |
| | Marx & König 2025 | N=358 德國代表性樣本 | 動畫 vs 真人講者：知識、評價、分享都無差異（Bayes 支持虛無，BF 8–12） | 營養主題 |
| NHK／佐藤雅彦 | 佐藤 2018 講稿 | 作者主張 | 用仮現運動、クレショフ效果、群化設計；說曾做視線與 MRI 測量，但講稿沒附資料。主張「『簡単』と『わかりやすい』とは明らかに異なる」；批評「昨今のデザイン重視の伝え方には私は疑問を覚えます」 | 未找到ピタゴラスイッチ的觀眾效果研究 |

**小結**：解說影片「讓人喜歡、看更久」有一致證據；「學得更好」的效果小、不穩，而且常被新奇感與誘惑細節混淆。最穩的設計原則反而是減法（移除誘惑細節）、先點出錯誤觀念、繪製過程要跟講解同步。

### S7 資料影片：吸睛有證據，看懂沒有

- Amini 2018（MTurk n=119，2×2）：動畫與圖示（pictograph）都提升投入，但「viewers reporting higher level of education… were less engaged with pictographs」；**正確作答沒有主效果**。
- Rosling BBC（2010）：4 分鐘講 120,000 筆數字，YouTube 11.5M。Shi 2021 用它示範「時間軸加速／放慢」手法。沒有找到針對它的效果研究。
- McCandless TED（2010，4,022,863 次播放）：Few 2017 批評 Billion Pound-O-Gram「values were not accurately represented」，並說「novelty provided a fair amount of engagement but relatively little meaningful engagement」。
- Halloran《The Fallen of WWII》（2015）：一個人形代表 1,000 人；資料取自 Wikipedia 與 UCDP。作者自己說「I often just adjusted the sub-tally to match the more trusted numbers」。visualizing.jp 2026 回顧：上線 2.5 週 4M 觀看，1,392 人付費共 8,620 美元。蘇聯死亡人數 8.7M 官方數 vs 14M「hotly disputed」；作品不給逐項來源。最大的批評針對片尾的「長和平」前提（Cirillo & Taleb 2015）。
- Micro Data Videos 2025：40 支 Shorts 平均 55 秒，地圖＋圖示占 74.4%——短影音時代資料影片偏向最「吸睛」的形式。

### S8 解說頻道的生命週期與更正（失敗案例集中區）

| 頻道 | 事件 | 一手材料 | 學到什麼 |
|---|---|---|---|
| Kurzgesagt | 2019 下架兩支最紅影片：難民片（2015，腳本「one Sunday afternoon」寫完）與成癮片（「based on only one source」） | 「We simplified an idea so much, that it made a great story, but became distorting」；稿約 1,300 字；兩輪專家審查 | 簡化過頭會變誤導；查核流程要公開 |
| CGP Grey | 2020〈I Made A Catastrophic Error〉：試射的是 Trident 不是 Minuteman | 自述「three missed chances」；用時間軸當檢查 | 稿件反覆砍到 800–1,200 字的流程仍會漏 |
| Vox | 撤片；製作週期「two to three weeks max」 | Storybench 2024：「we had to pull a video because something was inaccurate」；「You don't want it to look perfect because that might make it look more like an ad」 | 速度壓力 vs 查核；2025-01 裁員 |
| MinutePhysics | 錯誤無法修，只能重傳 | FAQ：「not worth it for small errors」 | 影片格式的更正成本 |
| Primer | 2023 只出 2 支，從 2 名全職縮回 1 人 | 「the main bottleneck… is publishing speed」 | 自製工具的高品質＝低產量 |
| 何同學 | 2024-11 旁白宣稱「我们专门写了一个软件」，實為 MIT 開源程式改動並刪作者署名；致歉、下架 | 致歉：「文案不够严谨…没有尽到审稿义务」 | 中文圈最清楚的「說錯製作過程」案例 |
| 志祺七七 | 2025-07 罷免懶人包影片爭議，承認引用未查核背景；流量與業配大跌、一度想停更 | 回應影片：「這支影片確實有做得不夠好」；天下：2020 年 203 支影片被黃標（>55%） | 正反並陳格式在極化環境下的極限 |
| 端傳媒 | 2025-08 十週年同月文化組解散 | 田間 2025-09 | 資料新聞的組織成本（併入 31） |
| Distill | 2021 停刊 | 「struggle with burnout」 | 同上 |

### S9 中文與日文經典

- 端傳媒：SOPA 2016 資料圖像獎（〈20 萬條投票紀錄〉）、Sigma 2021〈大眾的起訴〉、2019 卓越新聞獎；2025 十週年；**沒找到讀者研究**。
- RE:LAB：中文圈最常引用的入門文，但「323%」等統計沒有來源（seg-D 已追到 Levie & Lentz 1982 轉述的單一研究）；劉又瑄的「吸引／理解／記住」三分法（BFA 2018）是業界框架，不是研究。
- 志祺七七：2024 年 142 萬訂閱、8.3 億觀看、日均 2 支；2025 年 160 萬。流程：總編輯當「煞車」、Slack 資料池。
- 何同學：2019〈5G 到底有多快〉爆紅；2024 爭議時 1,200 萬粉絲。只有媒體報導，沒有讀者研究；放在 S8 當反例即可，不另開篇。
- NHK：佐藤雅彦講稿是唯一一手；日文教育影片效果研究本輪沒找到。

### S10 批評文化

- Kosara〈Empire Built on Sand〉：「How do we know that?」；希望大家更批判「the handful of classic visualization pieces we love a little bit too much」。他自己說這是「position paper, not research」。
- 2024 佐證：Isenberg（BELIV 2024）統計 VIS 2021–24 只有 21/485（4.3%）論文取得 GRS 重現性章。
- Kosara〈Encoding vs Decoding〉：「Bertin's retinal variables… are all about encoding」——Bertin 經典是編碼理論，不保證讀者能解碼。
- 這節可以直接當系列「怎麼讀經典」的方法論引子。

---

## 6. 衝突與未決問題（不選邊）

1. **影片長度**：Guo 2014「中位數最多 6 分鐘」 vs Lagerstrom 2015「12–20 分鐘、分次看完」。兩者樣本不同（MOOC 自學 vs Stanford 修課生），都不是對照實驗。
2. **白板動畫**：Türkay 2016、Brosnan 2025 正向 vs van der Meij 2021 知識無差、Marx & König 2025 格式無差。可能解釋：新奇感、誘惑細節、測量的是喜好而非理解。未決。
3. **吸引 vs 看懂**：Amini 2018 投入上升但正確率不變；Muller 信心上升不等於理解上升；Brosnan 一週後各組衰退相同。系列文 1「被點開／記住／看懂」需要正面處理這個斷層。
4. **故事 vs 世界**：Cox「導遊」、Segel & Heer 敘事視覺化 vs Stefaner「worlds, not stories」、Lupi「慢讀」。這是價值選擇，不是實證問題。
5. **互動是否更會教**：Victor／Case／Distill 的主張 vs Lo 2023、Stanford 2025 的無差或依主題而定。
6. **Powers of Ten** 是公認經典，但唯一可找到的效果研究沒有對照組、n=22。經典地位與證據強度不相稱。
7. **佐藤雅彦**說有做視線與 MRI 測量，但沒公開資料；是否存在相關論文，本輪未能確認。
8. **Halloran**：視覺上無懈可擊的作品，資料層「調整子總數」且不給逐項來源——美感與可查證性的衝突。

---

## 7. 覆蓋矩陣與偏誤標註

| 維度 | 有覆蓋 | 缺口 |
|---|---|---|
| 類型 | 資料圖（Rosling、Halloran、Pudding）、概念圖（Victor、Bostock、Powers of Ten）、解說影片（白板、Khan、Kurzgesagt、Vox）、插畫／漫畫（McCloud、Lupi）、方法論（Kosara、Meeks、Thorp） | 純靜態資訊圖表的「文章經典」很少——經典多是互動或影片 |
| 年代 | <2000：Powers of Ten；中期：2008–2018 為主；2020+：4th Wave、Brosnan 2025、Stanford 2025、Micro Data Videos 2025、何同學 2024、志祺七七 2025 | 1980–2000 的電視圖解（如 USA Today 風格的電視版）未查 |
| 地區語言 | 英語為主；中文：端、RE:LAB、志祺、何同學；日文：NHK／佐藤 | 韓文 webtoon、歐陸（德、法）解說頻道未查；德國只出現在研究樣本（Schneider、Marx & König） |
| 證據取向 | 主張型：S1、S2、S5、NHK；觀察型：Guo、Lagerstrom、Snow Fall 流量；實驗型：S6、S7、S3 | 中文與日文完全沒有效果研究 |
| 生命週期 | 停刊／縮編／撤片／認錯：Distill、Primer、Kurzgesagt、CGP Grey、Vox、何同學、志祺七七、端文化組、McCloud 無限畫布 | 足夠 |

**偏誤**：
- 英語媒體與美國 MOOC／MTurk 樣本主導。
- HN 掃描偏技術 explorable，會高估互動文章的地位。
- 「經典」多由業界口碑決定（TED 播放、HN 分數、得獎），不是效果；本檔已把每項的證據層級分開標。
- 台灣與日本只有業界報導，這是常態，不列為研究缺口。

---

## 8. 五關自查

| 關卡 | 狀態 | 說明 |
|---|---|---|
| 1 一手讀全文 | 大致通過 | 關鍵主張都有 ✅ 一手；🟡 有 Türkay 2016、van der Meij 2021、Muller 2008、Cromley 2025、Ploetzner 2024（都是付費期刊，只讀摘要）、Snow Fall at 10、Cox 2025 podcast、ユリイカ 2025 |
| 2 證據型態 | 通過 | 第 5 節逐項分「主張／觀察／實驗」，實驗列出樣本、對照、量什麼、效果量 |
| 3 時效 | 通過 | S1 4th Wave 2025；S2 Cox 2024；S3 Stanford 2025、Lo 2023、Case 2024–25；S4 Nieman 2023（🟡）——**S4 缺 2024+ 一手**，沿用 new-scrolly 的 Roth 2026；S5 無 2024+（McCloud 本人沒有新論述，已標）；S6 Brosnan 2025、Marx & König 2025、Cromley 2025；S7 Micro Data Videos 2025、visualizing.jp 2026；S8 2024–25 多項；S9 2024–25；S10 Isenberg 2024 |
| 4 反證 | 通過 | 每個正向經典都配了反證或限制：Lagerstrom、van der Meij、Marx & König、Lo、Stanford、Few、Cirillo & Taleb、McCloud 自評、Muller 信心研究 |
| 5 飽和 | 大致通過 | 中文（何同學、志祺、端、RE:LAB）、日文（解説動画 学習効果、佐藤雅彦）重搜；同義詞（explorable／interactive simulation／whiteboard／data video）重搜。新結果開始重複既有項目 |

---

## 9. 系列建議

1. **新增一篇經典導讀：〈解說影片的經典與證據〉**，放在主題文 23（解說影片的畫面）之後。內容：Powers of Ten → 白板動畫 → Khan 手寫與六分鐘爭議 → Veritasium 誤解式 → 後設分析。核心訊息：「喜歡」與「學會」是兩回事。
2. **新增一篇經典導讀：〈資料視覺化宣言怎麼讀〉**（Meeks 三波＋4th Wave、Lupi、Stefaner、Thorp、Kosara Empire）。放在系列前段（0 導論之後），或併在 32 四種判斷之前當方法論。如果篇數有限，可以退一步併入 20（McCandless 批評）。
3. **〈解說頻道怎麼更正錯誤〉**：Kurzgesagt、CGP Grey、Vox、何同學、志祺七七。建議**併入 25（Kurzgesagt 組織篇）的擴充段**；若 25 已過長，就獨立成篇放在 27 工作室流程旁。
4. 其他併入：
   - Cox → 11、12
   - How To Scroll＋Snow Fall → scrolly 篇
   - Victor、Bostock、Polygons、Research Debt → C9（並加入 Lo 2023、Stanford 2025 的證據段）
   - Distill、Primer、端文化組 → 31 消失的團隊
   - McCloud → 21
   - Halloran、Amini、McCandless TED → 23／20
   - Rosling BBC → 24
   - NHK／佐藤雅彦 → 23（亞洲案例）
   - Tufte PowerPoint → 沿用 new-scrolly 的建議
5. 不收：TED-Ed（無 2024+ 材料）、MinutePhysics（只當延伸閱讀）、Kosara Bertin 文（延伸閱讀）。

---

## 10. 建議收錄

| 項目 | 聚焦問題 | 讀完能做什麼 | 系列位置 |
|---|---|---|---|
| 〈解說影片的經典與證據〉（新經典導讀） | 被奉為經典的解說影片，到底量到了什麼？ | 分辨「觀眾喜歡」與「觀眾學會」；做影片時先刪誘惑細節、先點出錯誤觀念、繪製過程與口白同步 | 23 之後 |
| 〈資料視覺化宣言怎麼讀〉（新經典導讀） | 三波、四波、人味、世界觀——哪些是主張、哪些有證據？ | 讀到業界宣言時，能問「How do we know that?」，並判斷自己的圖站在哪一派 | 0 之後或 32 之前 |
| 〈解說頻道怎麼更正錯誤〉（併入 25 或獨立） | 頻道出錯時怎麼發現、怎麼更正？ | 為自己的圖文／影片建立查核點（第二位審者、時間軸檢查、來源數下限、製作過程不誇大） | 25 擴充或 27 旁 |
| Cox 規則（併入） | 標註與動詞標題的業界版本 | 在 11、12 引用 Cox 原話＋對應實驗 | 11、12 |
| 互動解說證據段（併入 C9） | 互動是否更會教？ | 決定要不要做互動版本時，知道證據不支持「一定比較好」 | C9 |
| McCloud 無限畫布（併入 21） | 線上漫畫的承諾哪些沒成？ | 做多格懶人包時，不迷信「捲動就是未來」 | 21 |
| 生命週期案例（併入 31） | 好作品為什麼做不下去？ | 評估自己團隊能否長期撐住高成本格式 | 31 |

---

## 11. toolDegradation

| 目標 | 嘗試順序 | 結果 | 最終來源 |
|---|---|---|---|
| Meeks〈Third Wave〉（Medium 會員限定） | Groundlane web_fetch（browser fallback，challenge_response）→ Exa web_fetch（截斷）→ freedium（只有廣告頁）→ curl Wayback `id_`（只有 header）→ Groundlane fetch Wayback（DEADLINE_EXCEEDED） | 全部失敗 | 作者轉載 Experfy 2019 ✅ |
| Stefaner well-formed.eigenfactor.org | Groundlane web_fetch | DEADLINE_EXCEEDED | Exa 搜到 truth-and-beauty.net 全文 ✅ |
| HN Algolia API | curl | 第一次 JSONDecodeError（`>` 未編碼） | 改 `%3E`＋加 User-Agent 成功 |
| Groundlane web_search | provider auto | 一次「brave unavailable」、一次「tavily unavailable」 | 改用回傳的 Exa 結果 |
| NYT「Snow Fall at 10」 | Groundlane → Exa | 付費牆，只有前言 | 🟡 |
| Türkay 2016、van der Meij 2021、Muller 2008、Cromley 2025、Ploetzner 2024 | Groundlane／Exa 搜尋 | 只找到摘要或預印本頁 | 🟡（不影響結論，皆有其他 ✅ 研究對照） |
| 佐藤雅彦 2018 講稿 | Groundlane 搜尋 → curl J-STAGE PDF → pdftotext | 成功 | ✅ |

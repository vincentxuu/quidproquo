# 面向研究：經典文章、論文、演講與作品（facet-classics）

日期：2026-12-09｜範圍：不含書、不含組織｜依 BRIEF-facets.md、BRIEF-common.md
目的：決定系列要不要有「經典導讀」類篇目；每項給聚焦問題與讀者帶得走的東西；至少一個被高估／被批評的經典。

結論先講：**要有，但不要做成「名圖巡禮」。** 建議 5 篇獨立的經典導讀（4 篇歐美＋1 篇日本公共圖記號），每篇都用「名氣 vs. 證據」的結構：當時做了什麼 → 後人怎麼傳 → 後來的研究或史料怎麼修正 → 讀者今天該怎麼用。其餘經典（含台灣、韓國、中國的代表作）併入主題篇當開場例子或延伸閱讀。

---

## 1. 子題清單

1. 歷史名圖的神話與重新評價：Minard、Nightingale、Snow、Playfair（有 2025 實驗直接測三張）
2. 被當成典範的「設計論斷」本身被批評：Tufte 的 Challenger 分析、「Minard 是史上最佳統計圖」
3. 名演講／名作品的效果有沒有實證：Rosling 動畫氣泡圖、NYT You Draw It、Bret Victor explorable explanations、NYT 互動圖減量
4. 爭議作品成了研究刺激物：Florida 槍擊死亡倒置 y 軸、COVID 對數座標
5. 長壽作品與「喜歡 ≠ 好用」：Harry Beck 地鐵圖與其後 2016–2025 的可用性研究
6. 被重新發現的作品：Du Bois 1900 資料肖像（2021 起的 #DuBoisChallenge）
7. 學術經典：VIS Test of Time 得獎論文、各校課程必讀，判斷哪些值得單篇
8. 生命週期／失敗案例：Distill 停刊、explorable explanations 的定義漂移、「85% 讀者不互動」數字的傳話失真
9. 亞洲經典：日本公共圖記號（1964 東京、非常口、JIS Z8210）、東京地鐵路線圖、杉浦康平時間地圖、中國古代圖譜（鄭樵〈圖譜略〉、ZuantuSet）、台韓中資料新聞代表作

## 2. 母群掃描方法與結果

| 掃描來源 | 做法 | 掃到可用於本系列的項目 |
|---|---|---|
| IEEE VIS Test-of-Time 全表（1992–2015 論文） | ✅ 讀官方全表 https://ieeevis.org/year/2026/info/history/test-of-time-awards/ | 與「溝通型圖表」相關的只有：Robertson 2008 動畫趨勢（ToT 2018）、Segel & Heer 2010（ToT 2020）、Munzner Nested Model 2009（ToT 2019）、Brehmer & Munzner 任務分類 2013（ToT 2023）、van Wijk Value of Visualization 2005（ToT 2020）。其餘多為 SciVis／分析系統，與本系列讀者無關 |
| 課程必讀清單 | ✅ Stanford CS448B Fall 2025 https://magrawala.github.io/cs448b-fa25/ ；✅ UW CSE 512 26sp https://courses.cs.washington.edu/courses/cse512/26sp/ ；🟡 NYU CS-GY 6313、UT Dallas EPPS6356、GaTech CS6730、UChicago cs239 只看搜尋摘錄 | 反覆出現：Cleveland & McGill 1984、Heer & Bostock 2010、Segel & Heer 2010、Bateman 2010、Robertson 2008（CSE 512 列為必讀）、Munzner Nested Model、Tufte VDQI 1–6 章（書，排除）。**CSE 512 第一週把 Tufte〈Decision to Launch the Challenger〉與「a critique of Tufte's argument」並列**；CS448B／CSE 512 都把 Baur〈The death of interactive infographics?〉與 Aisch〈In Defense of Interactive Graphics〉並列為選讀 |
| 歷史名圖 | 逐一找原作脈絡＋批評文獻＋2024 後研究 | Minard、Nightingale、Snow、Playfair、Du Bois、Beck |
| 名演講 | Rosling TED 2006、Bret Victor 2011、Archie Tse Malofiej 2016 | 三者都找到實證或作者本人的後續修正 |
| 近年代表作品 | NYT You Draw It（2015）、Reuters Florida gun deaths（2014）、FT／Worldometers COVID 對數圖（2020） | 都有對應的對照實驗 |
| 亞洲經典（中日韓關鍵字） | 日文：「1964 東京オリンピック ピクトグラム 勝見勝 理解度」「太田幸夫 非常口 ピクトグラム ISO 理解度 実験」「杉浦康平 時間地図 ダイアグラム」「東京の鉄道路線図 デザイン 実験 わかりやすさ」；繁中：「報導者 數據新聞 代表作 得獎」「台灣 資料新聞 研究 論文」「鄭樵 圖譜略 索象於圖」；簡中：「中国 数据新闻 代表作 财新 澎湃 美数课」；韓文：「한국 데이터 저널리즘 대표작 수상 시각화」 | 有實證或史料修正的：日本公共圖記號（P1–P4）、東京地鐵圖（P5、P6）；有 2025 研究但無讀者效果研究：中國古代圖譜（P8）；只有得獎紀錄與新聞室研究：台灣（P9–P11）、韓國（P12）、中國當代（P13）。2020 東京奧運動態 pictogram、天工開物插圖單獨搜尋無理解度研究 |
| 未掃（交代偏誤） | Amanda Cox、Alberto Cairo 演講逐字稿；The Pudding、Reuters 得獎作品清單；Malofiej／SND 得獎名單 | 這些多是作品展示，缺「後來被怎麼評價」的一手材料；只在建議收錄裡當延伸閱讀，不支撐任何主張 |

## 3. 候選清單（BRIEF-facets 要求欄位）

欄位：名稱｜年份｜類型｜為什麼重要｜2024 後近況｜一手材料｜相關主題篇｜建議

| # | 名稱 | 年份 | 類型 | 為什麼重要 | 2024+ 近況 | 一手材料（讀取程度） | 相關篇 | 建議 |
|---|---|---|---|---|---|---|---|---|
| C1 | Minard〈Carte figurative〉拿破崙進軍圖 | 1869 | 歷史作品（數據圖／流向地圖） | Tufte 1983「may well be the best statistical graphic ever drawn」，被後人「faithfully」重複（Taws） | 2025 arXiv 實驗：原圖正確率約 30%，重設計約 60% | Friendly 2002 ✅、Kraak 2021 ✅、Taws（UCL 預印本）✅、Small 1998 ✅、He 2025 ✅ | 2、12 | **獨立一篇（被高估的經典）** |
| C2 | Nightingale「wedges」（俗稱 coxcomb／玫瑰圖） | 1858–59 | 歷史作品（說服用數據圖） | 第一批用圖說服政府的案例；常被當成「圓形圖誤導」的反例 | 2025 arXiv：三種版本正確率都約 90%，接近天花板 | Small 1998 ✅、Small 2010 ✅、Kosara 2012 ✅、He 2025 ✅；Brasseur 2005、Magnello 2012、Hedley 2020 🟡 | 1、3、6 | **獨立一篇，與 C1 對照**（同一實驗裡一個撐住、一個崩掉） |
| C3 | Snow 霍亂地圖 | 1854 | 歷史作品（點地圖） | 流行病學與資料視覺化的「創世神話」 | Hawe 2025 BMJ Medicine 仍以它當「case study 剪裁」教材；Kwok 2026 論文再確認；2025 教學論文仍照神話版教 | Brody et al. 2000 Lancet ✅（含讀者來信與作者回覆）、Hawe 2025 ✅、Kwok 2026 ✅（摘錄）、Kappner 2024 🟡 | 1、2、9 | **獨立一篇（被誤傳的經典）** |
| C4 | Tufte 的 Challenger O 形環分析（Visual Explanations 第 2 章） | 1997 | 論述（設計大師的範例分析） | 「好圖能救命」最常被引用的論證；UW CSE 512 第一週選讀 | UW CSE 512 26sp 仍與批評文並列 | Robison et al. 2002 ✅；Tufte 原章 🟡（書，經 Robison 轉引） | 8、6 | **併入 C3 那篇**或第 8 篇的專欄：「名家範例也要查證」 |
| C5 | Playfair 貿易差額圖 | 1786 | 歷史作品（線圖始祖） | 折線圖、長條圖的起點 | 2025 arXiv：原版兩線同軸很好；「現代化」成雙軸版反而掉到約 50% | He 2025 ✅；Small 1998 提 1801 圓餅 ✅ | 2、8 | 併入 C1／C2 那篇當第三個樣本 |
| C6 | Hans Rosling〈The best stats you've ever seen〉TED | 2006 | 演講（動畫氣泡圖） | 近 2,000 萬次觀看（Rogers 2025 引述）；動畫數據圖的代名詞 | Robertson 2008 獲 ToT 2018；Hu et al. 2024、Rogers et al. 2025 延續；2023 綜述：多數研究「participants generally prefer animations」但正確率不一定 | Robertson 2008 ✅、Rogers 2025 CHI EA ✅（兩個實驗的方法與結果段）、Hu 2024 JOV 🟡（會議摘要）、Huth 2023 ✅（相關研究段）、Rodrigues 2024 🟡 | 13 | **獨立一篇**（演講＋ToT 論文配對） |
| C7 | Harry Beck 倫敦地鐵圖 | 1931／1933 | 歷史作品（示意圖） | 90 年不變的設計規則（水平、垂直、45°）；概念圖解的祖師 | Roberts 2023（Cartographic J.）、Beck at 90（2024）、Roberts 2025 兩篇 | Guo 2011 ✅、Roberts 2025a ✅、Roberts 2025b ✅、Roberts 2023 ✅（Essex 典藏全文）、Roberts 2016 DRS 🟡（摘要）；東京地鐵圖的日本複製研究 P5、P6 ✅ | 9、18 | **獨立一篇**（概念圖段唯一有大樣本行為資料的經典） |
| C8 | Bret Victor〈Explorable Explanations〉 | 2011（2024 附記） | 文章／宣言 | 互動文章運動的起點；Distill、Nicky Case 等都受影響 | 作者 2024 附記：這個詞「has now been applied so broadly that it seems to mean "any article with interactive pictures"」，且他已放棄螢幕 | Victor 2011＋2024 postscript ✅、Distill Hiatus 2021 ✅ | 12、15 | 併入 C9 那篇 |
| C9 | Archie Tse〈Why We Are Doing Fewer Interactives〉＋Aisch 反駁 | 2016／2017 | 演講＋部落格 | 編輯部從互動轉向靜態＋捲動的轉折點；課程選讀 | 數字傳話失真：「85% ignore」原是「沒點某個按鈕」 | Tse 投影片 ✅（seg-D 已讀）、Aisch 2017 ✅、Fast Company 2017 🟡（二手，只用來示範失真） | 12、13 | **獨立一篇（生命週期／傳話失真案例）**，合併 C8 |
| C10 | NYT〈You Draw It〉 | 2015 | 作品（先畫預測再揭曉） | 新聞互動圖的經典形式 | 預測式互動仍被研究引用 | Kim, Reinecke, Hullman 2017 CHI ✅ | 12 | 併入 C9 那篇（「真的有效的互動」反例） |
| C11 | 〈Gun deaths in Florida〉倒置 y 軸（Reuters，設計者 Christine Chan；Business Insider 2014-02-18 轉載後爆紅） | 2014 | 作品（爭議） | 「誤導圖」教材首選；Pandey 2015、Woodin 2021、Rho 2024、CHARTOM 2024 都拿它當開場或刺激物原型 | 2024+：Rho 2024 CogSci（倒置軸正確率 97.0% → 16.5%，OR≈7.1）、Bradley 2024 TVCG（先教會讀法後，讀者改看相對位置）、Rho 2025（回饋訓練可改善）、CHARTOM 2024–25（LLM 判斷「人會不會被誤導」）；實務界 Van den Eeckhout 2024 重解為「血滴隱喻執行失敗」 | Pandey 2015 ✅（重核數字）、Woodin 2021 ✅、Rho 2024 ✅、Bradley 2024 ✅（方法／結果／限制段）、CHARTOM ✅（引言＋表 1）、Rho 2025 🟡、Zang 2025 🟡、設計者推文 ✅（經 2014 同期報導轉引） | 5、8、18 | 併入第 8 篇當開場；CHARTOM 併入第 18／20 篇 |
| C12 | COVID 對數座標圖（FT、Worldometers） | 2020 | 作品（爭議） | 疫情期間公共圖表的最大爭論 | — | Romano et al. 2020 ✅（PMC 全文） | 2、8 | 併入第 2 篇（「讀者要做什麼判斷」決定刻度） |
| C13 | Du Bois 1900 巴黎博覽會資料肖像 | 1900 | 歷史作品 | 「50 or more」（Du Bois 自傳）／「over 60」（Baumann 2024）張手繪圖；2021 起年度 #DuBoisChallenge，2024 與 DVS 合辦 | 2024 Edinburgh UP 章節、2024 Nightingale 文章 | Forrest 2018 Nightingale ✅（摘錄）、Starks 2022 ✅（摘錄）、Baumann 2024 ✅（摘錄）、Tackett & Çetinkaya-Rundel 2023 🟡、2024 書章 🟡 | 7、11、14 | 併入第 7 篇（「編碼讀不準時就把數字寫上去」）＋延伸閱讀；**無實證研究可支撐獨立一篇** |
| C14 | Segel & Heer〈Narrative Visualization〉 | 2010 | 論文（ToT 2020） | 七種敘事型態；CS448B 必讀 | seg-C 已讀 | seg-C ✅ | 12 | 併入第 12 篇（已是主幹來源），不另寫 |
| C15 | Cleveland & McGill〈Graphical Perception〉 | 1984 | 論文 | 編碼排序的源頭；各校必讀 | seg-A 已讀＋Heer & Bostock 2010 重做 | seg-A ✅ | 2、3 | 併入第 2 篇（已是主幹），不另寫 |
| C16 | Borkin〈What Makes a Visualization Memorable?〉 | 2013 | 論文 | 記憶度研究源頭 | seg-B ✅ | seg-B ✅ | 1 | 併入第 1 篇（已是主幹），不另寫 |
| C17 | Bateman〈Useful Junk?〉 | 2010 | 論文 | 挑戰 Tufte chartjunk；UT Dallas 課程「read against Tufte」 | Syeda 2023 四次重做不穩 | seg-B ✅ | 10 | 併入第 10 篇（已是主幹），不另寫 |
| C18 | Munzner Nested Model／Brehmer & Munzner 任務分類 | 2009／2013 | 論文（ToT 2019／2023） | 設計驗證的四層架構；CSE 512 必讀 | — | 本輪未讀全文；seg-D 有 Munzner 投影片 | 18 | 只列延伸閱讀（第 18 篇可引一句「威脅分層」） |
| C19 | Distill 期刊 | 2016–2021 停刊 | 刊物（失敗／轉型案例） | 互動解說文的旗艦 | 2021 起 hiatus，未復刊 | Distill Hiatus ✅ | 15、20 | 併入 C9 那篇當生命週期案例 |
| C20 | 日本公共圖記號：1964 東京奧運「施設シンボル」（勝見勝主導）→ 1979–82 非常口 pictogram（ISO 6309／今 ISO 7010）→ JIS Z8210（2002 制定、2017 為 2020 奧運改正） | 1964／1982／2017 | 作品系列（概念圖解／圖記號） | 日本說法是「世界初的統一標準化」，且設計師放棄著作權使其擴散；非常口圖是從 3,300 件應徵作經 5 種實驗選出，再與蘇聯案比較測試後成為國際標準 | Bakker 2021（Visible Language）以 24 套系統量化：UIC 鐵道 1963 更早，事件類（含奧運）只貢獻 23% 圖像內容，「Olympic events… played a minor role」；JIS 2017 改正做了日本 3,000 回答＋海外 6 國 3,240 回答的比較試驗，「溫泉」圖因國內外結果相反改成二選一 | 黒田 2020 ✅（J-STAGE 全文）、太田 2004 多摩美研究報告 ✅、Bakker 2021 ✅、及川・片田 2010 避難圖記號 🟡（摘要） | 9、10、18 | **獨立一篇（亞洲經典＋被誤傳＋有測試）** |
| C21 | 東京地鐵路線圖（東京メトロ／都營公式圖） | 2010–2013 版 | 作品（示意圖） | 亞洲最常用的 Beck 式示意圖之一 | 2020 眼動研究（顏色讓新手視線模式接近專家）；2012–13 日本學生實驗 | 奥士 2012 JSSD ✅（摘要＋結果）、Kobayashi 2013 IASDR ✅、和崎 2020 🟡（摘要） | 9、18 | 併入 C7（Beck）當日本複製證據 |
| C22 | 杉浦康平「時間軸変形地図」等時間地圖 | 1969 起（名古屋版 1985） | 作品（概念圖解／變形地圖） | 日本資訊設計的源頭之一；《百科年鑑》圖解培養出木村博之等下一代 | 2014 鹿島出版會作品集、hclab. 數位化重製 | 鹿島 2015 專文 ✅、作品集目錄 🟡；無讀者研究 | 9 | 只列延伸閱讀，或第 9 篇的例子 |
| C23 | 中國古代圖譜：鄭樵《通志·圖譜略》（1161）「圖經書緯」、禹跡圖（1136 刻石）、宋代經學圖 | 12 世紀 | 論述＋作品 | 中文世界最早的「圖文互補」理論；北大 ZuantuSet（CHI 2025）收 71K 幅古代視覺化 | ZuantuSet 2025：古代中國視覺化「prioritized visual communication over visual analysis」，資料多為概念、關係而非數值，文字本身當圖元 | ZuantuSet ✅（引言＋討論段）、Siebert 2025 書章 ✅（摘錄）、龔纓晏 2023 天下圖 ✅（摘要＋前段）、Yang 2021 ANU 論文 🟡（摘要） | 2、7 | 併入第 7 篇（文字當圖元）或第 2 篇開場；無讀者證據，不獨立 |
| C24 | 台灣資料新聞代表作：《報導者》〈台灣遠洋漁業的大鮪鱸鰻〉（2017 SOPA 資訊圖表首獎）、《天下》2020 總統大選數位專輯（2020 SOPA 數據圖像首獎）、READr〈五千篇事實查核報告分析〉（2021 SOPA 數據圖像首獎）、《報導者》〈煙囪下的國中小〉互動地圖（2025 吳舜文獎） | 2017–2025 | 作品 | 本地讀者最可能看過；得獎紀錄齊全 | 仍持續得獎；學界只有新聞室實務研究（羊敏丹 2021、高偉倫 2017、游羽棠 2020），**沒有任何讀者理解或記憶研究** | 天下 2020 得獎頁 ✅、報導者 2020／2023／2025 得獎頁 ✅、READr 關於頁 ✅、2017 鮪魚圖得獎只經 Taiwan.md 轉述 🟡（該頁自註未查證） | 12、15 | 只當主題篇的本地範例與延伸閱讀 |
| C25 | 韓國：京鄉新聞〈매일 김용균이 있었다〉（每天都有金鎔均，2019） | 2019 | 作品（單位圖／檔案式互動） | 2018/1–2019/9 職災死亡 1,305 件全數調查，每位死者一個人形；報紙頭版只印死者姓名、年齡、死因；後續推動量刑標準修訂；2020 韓國資料新聞獎視覺化獎 | 京鄉資料團隊 2025 仍獲獎；SBS 마부작침（2015–）是長壽團隊 | KDJA 得獎說明 ✅、京鄉 2020 報導 ✅、記者協會 2020 訪談 ✅ | 7、11 | 併入第 11 篇（一個點是一個人）當開場例子 |
| C26 | 中國當代：財新〈周永康的人與財〉（2014 網絡圖）、財新可視化實驗室（2018 DJA 最佳大型團隊）、澎湃美數課（2014–） | 2014– | 作品 | 中文資料新聞最常被引的作品；袁滿 2023 稱一週點擊近 400 萬 | 美數課 2025 仍在產出；財新作品多付費牆 | 袁滿 2023 ✅、GIJN 2019 ✅、澎湃 2025 訪談 ✅ | 12 | 只列延伸閱讀 |

## 4. 來源表（本輪新讀）

| # | 來源 | 年份 | 類型 | 讀取 | 網址 |
|---|---|---|---|---|---|
| K1 | Brody, Rip, Vinten-Johansen, Paneth, Rachman, Map-making and myth-making in Broad Street（Lancet，含 2000/11 讀者來信與回覆） | 2000 | 史料考證 | ✅ | https://johnsnow.matrix.msu.edu/documentUploads/15-78-160/15-78-160-22-2000-07-Snowflakes-Map-making.pdf |
| K2 | Hawe, The critical importance of design decisions in case studies（BMJ Medicine） | 2025 | 評論 | ✅ | https://pmc.ncbi.nlm.nih.gov/articles/PMC12458779/ |
| K3 | Kwok, How did John Snow make his inference?（HKUST 論文） | 2026 | 史學／科哲 | ✅（Exa 回傳第 2 節全文摘錄） | https://doi.org/10.14711/thesis-hdl176001 |
| K4 | Small, Florence Nightingale's Statistical Diagrams（Stats & Lamps 會議） | 1998 | 史料考證 | ✅ | https://www.york.ac.uk/depts/maths/histstat/small.htm |
| K5 | Small, Florence Nightingale's Hockey Stick（RSS 演講稿，2012 修訂） | 2010 | 史料考證＋作者主張 | ✅ | https://florence-nightingale-avenging-angel.co.uk/Nightingale_Hockey_Stick.pdf |
| K6 | Kosara, Storytelling: Minard vs. Nightingale（eagereyes） | 2012 | 作者主張 | ✅ | https://eagereyes.org/blog/2012/storytelling-minard-vs-nightingale |
| K7 | He, Do Nineteenth-Century Graphics Still Work for Today's Readers?（arXiv） | 2025 | 實證（n=54，預印本） | ✅ | https://arxiv.org/html/2511.12510 |
| K8 | Friendly, Visions and Re-Visions of Charles Joseph Minard（JEBS） | 2002 | 史料＋重設計 | ✅ | https://friendly.github.io/papers/jebs.pdf |
| K9 | Kraak, The best map ever?（Int. J. Cartography） | 2021 | 作者主張（有系統提問） | ✅（Exa 取全文） | https://doi.org/10.1080/23729333.2021.1909404 |
| K10 | Taws, Death from Above in Minard's Napoleon Map（Grey Room 預印本） | 2021 | 藝術史 | ✅（引言與論證段） | https://discovery.ucl.ac.uk/id/eprint/10122749/ |
| K11 | Robison, Boisjoly, Hoeker, Young, Representation and misrepresentation: Tufte and the Morton Thiokol engineers（Sci. Eng. Ethics） | 2002 | 史料＋論證 | ✅ | https://people.rit.edu/wlrgsh/FINRobison.pdf |
| K12 | Robertson, Fernandez, Fisher, Lee, Stasko, Effectiveness of Animation in Trend Visualization（InfoVis，ToT 2018） | 2008 | 實證 | ✅ | https://www.microsoft.com/en-us/research/wp-content/uploads/2016/02/tvcg2008-trendvis.pdf |
| K13 | Rogers et al., House Advantage or House of Cards? Data Videos Null Results（CHI EA） | 2025 | 實證（兩實驗） | ✅（方法、實驗 1 結果、實驗 2 樣本） | https://www.cs.tufts.edu/~remco/publications/2025/CHI2025-DataVideo.pdf |
| K14 | Huth et al., animated transitions between small-scale visualizations（J. Visualization）— 相關研究綜述段 | 2023 | 實證＋綜述 | ✅（綜述段） | https://link.springer.com/article/10.1007/s12650-023-00937-z |
| K15 | Hu, Jiang, Riedmiller, Bearfield, Perceptual Benefits of Animation are Task-Dependent（JOV/VSS） | 2024 | 實證（會議摘要） | 🟡 只有會議摘要，無全文論文 | https://jov.arvojournals.org/article.aspx?articleid=2802064 |
| K16 | Guo, Mind the Map! The Impact of Transit Maps on Path Choice（Transp. Res. A） | 2011 | 實證（真實旅次資料） | ✅（作者預印本） | https://wagner.nyu.edu/files/faculty/publications/Mind_the_Map_Guo_Zhan_2010.pdf |
| K17 | Roberts, Ng, Baruela, forced-journey choice: octolinear vs concentric circles（SMW 2025） | 2025 | 實證 | ✅（摘要、結論） | https://tubemapcentral.com/writing/academicfiles/Roberts_etal_route-choice_SMW2025_2025.pdf |
| K18 | Roberts, Concentric Circles Maps Twelve Years On（SMW 2025） | 2025 | 綜述＋作者主張 | ✅（相關段落與結論） | https://tubemapcentral.com/writing/academicfiles/Roberts_circlesoverview_SMW2025_2025.pdf |
| K19 | Roberts, Objective and Subjective Methods… The Case Against Informal Expert Assessments（Cartographic J. 60(4):308–325） | 2023 | 實證（既有問卷資料重新分析）＋綜述 | ✅ 全文 19 頁（Essex 典藏 PDF，pdftotext） | https://repository.essex.ac.uk/37720/ |
| K20 | Roberts, Expectations and prejudices usurp judgements of schematic map effectiveness（DRS） | 2016 | 實證 | 🟡 摘要（DRS 下載連結回 HTML） | https://doi.org/10.21606/drs.2016.123 |
| K21 | Pandey, Rall, Satterthwaite, Nov, Bertini, How Deceptive are Deceptive Visualizations?（CHI） | 2015 | 實證 | ✅（firecrawl 取 ACM PDF；本輪重核表 3） | https://dl.acm.org/doi/10.1145/2702123.2702608 |
| K21a | Woodin, Winter, Padilla, Conceptual Metaphor and Graphical Convention Influence the Interpretation of Line Graphs（IEEE TVCG） | 2021（2022 卷期） | 實證（兩實驗，各 N=300，預登記） | ✅（作者 PDF：方法、表 2、表 4、結論） | https://bodowinter.com/pdfs/woodin_2022_ieee.pdf |
| K21b | Rho, Rau, Bharti 等, Various Misleading Visual Features in Misleading Graphs: Do they truly deceive us?（CogSci） | 2024 | 實證（受試者內，有效 68 人，14 種誤導圖） | ✅（PDF 全文） | https://pages.cs.wisc.edu/~jerryzhu/pub/RhoCogSci2024.pdf |
| K21c | Bradley, Strain, Jay, Stewart, Magnitude Judgements are Influenced by the Relative Positions of Data Points Within Axis Limits（IEEE TVCG） | 2024 | 實證（兩實驗，共 N=300） | ✅（Exa 取回方法、實驗 2 結果、限制段） | https://doi.org/10.1109/tvcg.2024.3364069 |
| K21d | Bharti, Cheng, Rho 等, CHARTOM: A Visual Theory-of-Mind Benchmark for LLMs on Misleading Charts（arXiv v3） | 2024–2025 | 基準＋人類校準（68 名學生） | ✅（引言、表 1） | https://arxiv.org/html/2408.14419v3 |
| K21e | Rho 等, Perceptually Training Viewers against Misleading Data Visualizations with Informative Feedback（CogSci） | 2025 | 實證（N=248，四組） | 🟡 Exa 摘錄方法與結果段；eScholarship PDF 未下載 | https://escholarship.org/uc/item/6pt7c1m8 |
| K21f | Zang & Cousineau, Anchors and ratios to quantify and explain y-axis distortion effects in graphs（JEP:LMC 51(9)） | 2025 | 實證（四研究，含倒置長條） | 🟡 只讀 PubMed 摘要（付費期刊，未走完全文鏈；只當旁證） | https://pubmed.ncbi.nlm.nih.gov/39964521/ |
| K21g | 設計者來源：Skepchick 2014 轉引 Christine Chan 推文（「I prefer to show deaths in negative terms (inverted). It's a preference really」）；Live Science 2014（圖片署名 Reuters）；Simon Scarr〈Iraq's bloody toll〉作品頁（SCMP 2011，Malofiej 銀獎，「deliberate design choice… the visual metaphor of blood」） | 2011／2014 | 史料（同期報導＋作者頁） | ✅（摘錄）；Reuters 原頁未找到 | https://skepchick.org/2014/04/bad-chart-thursday-stand-your-ground/ ；https://www.livescience.com/45083-misleading-gun-death-chart.html ；http://www.simonscarr.com/iraqs-bloody-toll |
| K21h | Van den Eeckhout, LinkedIn 貼文（Florida 圖重設計） | 2024 | 實務主張 | ✅ | https://www.linkedin.com/posts/koenvandeneeckhout_dataviz-activity-7270360114048417792-ISef |
| K22 | Romano, Sotis, Dominioni, Guidi, The scale of COVID-19 graphs…（Health Economics） | 2020 | 實證 | ✅（方法與摘要；PMC 全文） | https://pmc.ncbi.nlm.nih.gov/articles/PMC7461444/ |
| K23 | Kim, Reinecke, Hullman, Explaining the Gap（CHI） | 2017 | 實證 | ✅ | https://idl.cs.washington.edu/files/2017-ExplainingTheGap-CHI.pdf |
| K24 | Victor, Explorable Explanations（含 2024 postscript） | 2011/2024 | 作者主張 | ✅ | https://worrydream.com/ExplorableExplanations/ |
| K25 | Distill Editorial Team, Distill Hiatus | 2021 | 機構自述 | ✅ | https://distill.pub/2021/distill-hiatus/ |
| K26 | Tse, Why We Are Doing Fewer Interactives（Malofiej） | 2016 | 實務規範 | ✅ | https://raw.githubusercontent.com/archietse/malofiej-2016/master/tse-malofiej-2016-slides.pdf |
| K27 | Aisch, In Defense of Interactive Graphics | 2017 | 實務主張（含原始數字出處） | ✅ | https://www.vis4.net/blog/in-defense-of-interactive-graphics/ |
| K28 | Miller, The Problem With Interactive Graphics（Fast Company） | 2017 | 二手轉述 | 🟡（只當傳話失真的樣本） | https://www.fastcompany.com/90181198/the-problem-with-interactive-graphics-2 |
| K29 | Forrest, Exploring the Craft and Design of Du Bois' Data Visualizations Pt.3（Nightingale） | 2018 | 實務史 | ✅（Exa 摘錄，含 Du Bois 自傳引文） | https://nightingaledvs.com/exploring-the-craft-and-design-of-w-e-b-du-bois-data-visualizations-part-3/ |
| K30 | Starks, The #DuBois Challenge；Baumann, Recreating Historical Dataviz（Nightingale） | 2022／2024 | 實務 | ✅（摘錄） | https://nightingaledvs.com/the-dubois-challenge/ ；https://nightingaledvs.com/recreating-historical-dataviz-three-tricks-i-learned-in-the-du-bois-data-visualization-challenge/ |
| K31 | IEEE VIS Test-of-Time 全表；CS448B Fa25；CSE 512 26sp 課表 | 2025–2026 | 母群清單 | ✅ | 見 §2 |
| P1 | 黒田祐加（日本規格協會）, 言語の壁を超える"案内用図記号"（情報の科学と技術 70(1)） | 2020 | 規範制定者自述（含測試數字） | ✅ | https://www.jstage.jst.go.jp/article/jkg/70/1/70_2/_pdf |
| P2 | 太田幸夫等, 国際安全標識のピクトグラムデザインの研究（多摩美術大學共同研究報告） | 2004 | 當事設計者史料 | ✅（非常口段落） | https://www.tamabi.ac.jp/soumu/gai/hojo/seika/2003/kyoudou-ota1.pdf |
| P3 | Bakker, Railway Rules: Image Content Origins of Wayfinding Pictograms from the 1960s and 1970s（Visible Language 55(2)） | 2021 | 設計史量化研究 | ✅（引言、方法、結論） | https://journals.uc.edu/index.php/vl/article/download/4606/3467 |
| P4 | 及川・片田, 避難誘導のための標識デザインに関する考察（土木計画學研究論文集 27）＋日美再驗證 | 2010／後續 | 實證（理解度問卷） | 🟡 只讀摘要與緒論 | https://www.jstage.jst.go.jp/article/journalip1984/27/0/27_91/_pdf |
| P5 | 奥士智美等, 東京の地下鉄を対象とした線路図形状と経路選択（日本デザイン學會 59） | 2012 | 實證（大學生 20 人，23 區間） | ✅ | https://www.jstage.jst.go.jp/article/jssd/59/0/59_92/_pdf |
| P6 | Kobayashi, Kim, Chen, Hibino, Koyama, Usability Assessment of the Tokyo Subway Map（IASDR） | 2013 | 實證（日本 36＋新加坡 5 人） | ✅ | http://design-cu.jp/iasdr2013/papers/2135-1b.pdf |
| P7 | 鹿島建設, 地図の概念を覆した「時間地図」（KAJIMAダイジェスト） | 2015 | 作品介紹 | ✅ | https://www.kajima.co.jp/news/digest/dec_2015/multimodal_view/index-j.html |
| P8 | Mei, Zhang, Yang, Shi, Yuan, ZuantuSet: A Collection of Historical Chinese Visualizations and Illustrations（CHI） | 2025 | 資料集＋設計模式分析 | ✅（引言、相關研究、討論段） | https://arxiv.org/html/2502.19093 |
| P8a | Siebert, Treatise (pu) versus Illustration (tu)（Amsterdam UP 書章）；龔纓晏, 中國古代單幅「天下圖」演變譜系（中國社會科學 2023(2)） | 2025／2023 | 史學 | ✅（摘錄） | https://doi.org/10.1515/9789048559107-010 ；https://cssn.cn/skgz/202304/t20230408_5618694.shtml |
| P9 | 《天下》2020 SOPA 得獎專題頁；《報導者》2020、2023、2025 得獎紀錄 | 2020–2025 | 得獎紀錄（機構自述） | ✅ | https://www.cw.com.tw/feature/topic/2020-sopa ；https://www.twreporter.org/a/awards-2025 |
| P10 | READr 關於我們（得獎經歷） | 2018–2025 | 機構自述 | ✅ | https://www.readr.tw/about |
| P11 | 羊敏丹（台大新研所碩論）；高偉倫（世新碩論）；游羽棠（台大碩論） | 2021／2017／2020 | 新聞室質性研究 | 🟡 只讀摘要（不支撐作品評價，只證明「沒有讀者研究」） | https://www.airitilibrary.com/Article/Detail/U0001-2710202121361800 |
| P12 | 韓國資料新聞獎 2020 視覺化獎說明（京鄉〈매일 김용균이 있었다〉）；記者協會 2020 訪 SBS 마부작침 | 2020 | 得獎說明＋訪談 | ✅ | http://datajournalismawards.kr/portfolio/2020visualization/ ；http://journalist.or.kr/m/m_article.html?no=48395 |
| P13 | 袁滿、肖林蕊, 數據新聞敘事轉變與對策研究：以財新網「數字說」為例（中國新聞評論 4(2)） | 2023 | 個案分析 | ✅（摘錄） | https://doi.org/10.35534/cnr.0402004 |

## 5. 每個子題的發現

### 5.1 Minard：被高估的「史上最佳」

- **主張（Tufte 1983）**：「It may well be the best statistical graphic ever drawn」。
- **反證 1（實驗，K7）**：54 人、每版本每張圖 9 人（3×3×3 平衡），每張圖 3 題（查值／找型態／推論）＋NASA-TLX。原版 Minard 模型預測正確率約 30%，重設計（小倍數折線）約 60%，勝算比約 3；但工作負荷仍最高，Minard 比 Nightingale 高約 6 分（10 分量表）。作者解釋：「relied on width along curved paths, a weak perceptual channel」。
  - 限制：單一作者預印本、樣本小且偏年輕高學歷（作者自述）、Group B 是看到初步結果後才加招。只能說「方向一致」，不能當定論。
- **反證 2（史料，K4 Small 1998）**：「Minard's diagram includes a temperature chart which misleadingly suggests that Napoleon's army froze to death… but most of the army was lost during the advance (300,000 men, vs. 90,000 in the retreat).」溫度只畫在撤退段，會讓讀者以為死因是寒冷。
- **反證 3（系統提問，K9 Kraak 2021）**：用「哪裡、什麼、何時」提問，原圖答不出 Borodino 在哪、戰死多少、在莫斯科停多久；「Can there anyhow be a best map ever?… My answer would be no.」但結論仍是「one of the best maps ever made」。
- **脈絡（K8 Friendly、K10 Taws）**：Minard 刻意犧牲地理精確（「forced the scales of the geographic features on his maps to fit the data」，自稱 cartes figuratives et approximatives）；1869 年畫、隔年逃離普軍，Friendly 引 Chevallier 認為這是反戰聲明；Taws 稱 Tufte 的說法「somewhat hyperbolic」卻「repeated faithfully by all subsequent scholars」。
- **讀者帶走**：「最佳」要先問「對哪個任務」。Minard 是一張好的**論證圖**（目標：被記住、引起情緒），不是好的**查值圖**。這正好接系列第 1 篇的三種目標。

### 5.2 Nightingale：被誤解的「玫瑰圖」

- **常見說法**：極座標面積圖讀不準、是誤導或花俏的範例。
- **史料修正（K4、K5）**：
  1. 名稱錯了：「coxcomb」是 Nightingale 指那本彩色小冊子，不是指這張圖；「Sir E T Cook's biography… in 1914 first used the word "coxcomb"」給這張圖。
  2. 真正誤導的是前一版「bat's wing」：「The length of the radial line… is proportional to the death rate, but both the text and the appearance imply that it is the shaded area」，她加了勘誤條，之後改成 wedges。
  3. wedges 用面積編碼（Small 對照原表確認），而且是**刻意**選的：長條圖會把月對月比較放前面、把第一年一月的極端值放大（讓人以為是「冬天將軍」害的），而她要的是「前後兩年」對照。Small：「your graphic should support the message, the whole message, and nothing but the message」。
- **實驗（K7）**：三個版本（原版、堆疊長條、熱圖）正確率都約 90%，工作負荷最低。作者歸因於任務對齊：週期性的季節型態剛好配圓形。
- **反方（K6 Kosara 2012，作者主張）**：Nightingale 的圖「clearly less compelling than Minard's, and much harder to turn into a story」，因為沒有地圖可以讓讀者沿路「走一遍」。
- **衝突**：Kosara 說 Minard 好講故事、Nightingale 難；K7 卻量到 Nightingale 好讀、Minard 難讀。兩者量的東西不同（敘事吸引力 vs. 查值正確率），正好示範「目標不同、評價相反」。
- **讀者帶走**：不要用「圓形圖都不好」一刀切；先問設計者要讀者看到什麼比較。

### 5.3 Snow：地圖沒有發現霍亂源頭

- **神話版**（Brody 引 Henig 1997）：Snow 把死亡標在地圖上、看出聚集、拆掉幫浦把手、疫情就停了。
- **史料（K1）**：
  - 9/3 檢查幫浦、9/7 向教區委員會報告、9/8 拆把手；地圖 **1854/12/4** 才首次展示，「nearly 3 months after his first investigation」。
  - 「Snow developed and tested his hypothesis well before he drew his map. The map did not give rise to the insight」。
  - 9 月最早的點地圖是下水道工程師 Cooper 畫的（316 死），他看了地圖得出「下水道不是原因」；政府委員會拿更精確的地圖仍支持瘴氣說。教區版把影響區畫成圓形，反而讓瘴氣派（Parkes）拿去反駁；Snow 的版本用步行距離的 Voronoi 邊界才擋住這個反駁。
  - 結論句：「the mere act of seeing data arranged graphically in space yields no new understanding without the support of a pathological theory」，並警告 GIS 熱點圖「may easily seduce us」。
- **2024+ 確認（K2、K3）**：Hawe 2025 BMJ Medicine：「The famous map was used as a means of communication, rather than an analytical tool」，委員會當時並未被說服，下水道大改是十多年後的事。Kwok 2026：地圖由 Cheffins 繪製、11 月才完成；拆把手前一天每日死亡已從約 140 降到 20，Whitehead 當年就寫明疫情「had already reached its climax」。
- **反證／限制**：Lancet 讀者來信（Vandenbroucke、Morens）指出「這一點早被發現過多次」，Morens 補充 1849 St. Louis 就有拆把手的做法。也就是說「Snow 不是先看圖才有假說」在史學界不是新爭議，新的是它仍在教科書與 2025 教學論文（MSOR Connections）裡以神話版流傳。
- **讀者帶走**：圖在這個案例的角色是**溝通**，不是**發現**；同一份點資料，不同假說的人畫出不同的邊界、得出不同結論。直接接系列第 9 篇（框與邊界不是裝飾）與第 2 篇（先有判斷，再選形式）。

### 5.4 Tufte 的 Challenger 分析：名家範例也會錯

- **主張（Tufte 1997，經 K11 轉引）**：Thiokol 工程師沒把溫度與 O 形環損傷畫成一張散佈圖，若畫了就能阻止發射。
- **批評（K11，作者之一 Boisjoly 是當年的工程師）**：「he provides a "simple graph", a scatterplot, that he thinks would have saved the astronauts' lives… by Tufte's own criteria, the scatterplot seems fatally flawed: the vertical axis tracks the wrong effect, and the horizontal axis cites temperature information not available to the engineers and, in addition, mixes O-ring temperature and ambient air temperature」。工程師當時曾要求但沒拿到各次發射的溫度資料。
- **現況**：UW CSE 512 26sp 第一週把 Tufte 原章與「a critique of Tufte's argument」並列為選讀。
- **限制**：Tufte 原章（書）沒讀，只靠 Robison 的引述；Robison 有利害關係（作者含當事工程師）。
- **讀者帶走**：「重畫一張更好的圖」之前，先確認當時拿得到哪些資料；事後重設計常偷用事後才有的資訊。這條可以直接變成 agent skill 的檢查項（第 18 篇）。

### 5.5 Rosling 與動畫氣泡圖：好看、好玩、但讀錯較多

- **實驗（K12，ToT 2018）**：每種情境 18 人，比較動畫、軌跡疊圖、小倍數，分「簡報」與「分析」兩種用途。摘要原句：「while it is the fastest technique for presentation and participants find it enjoyable and exciting, it does lead to many participant errors. Animation is the least effective form for analysis」。受試者抱怨「the dots flew everywhere」「I was following it until then, but then I lost it」。
- **2024+ 延續**：
  - Rogers et al. 2025（K13）以 Rosling 開場，實驗 1（Prolific，清理後靜態 32 人、影片 34 人）：正確率無差異（t(67)=0.05, p=0.96），但影片組在「fun to explore」等兩題參與感顯著較高；實驗 2（平行座標，靜態 93 人）同樣沒有影片勝出。結論：「no data video led to significantly better comprehension than an analogous static visualization」。
  - Huth et al. 2023 綜述（K14）：「most studies found that with animation it takes people slightly more time… while the error rate is slightly lower, and participants generally prefer animations」——與 Robertson 方向不同，結果依任務而定。
  - Hu et al. 2024（K15 🟡）：效益「task-dependent and misaligned with human preferences」。
- **衝突**：動畫是否增加錯誤，研究不一致（Robertson：錯誤多；Archambault 2011、Brehmer 2020 經 K14 轉述：任務相依）。一致的是：**喜歡程度高於理解效益**。
- **讀者帶走**：Rosling 的效果大半來自講者與現場（Robertson 摘要也寫「together with interesting data and an engaging presenter」）；做解說影片時，動畫用來「帶視線」，要讀精確數值就停格。接系列第 13 篇。

### 5.6 Beck 地鐵圖：圖比真實更有影響力，喜歡不等於好用

- **實證（K16 Guo 2011）**：倫敦地鐵 1998–2005 的 18,894 筆旅次，地圖距離彈性 −0.0416、實際旅行時間 −0.0194，比值約 2.14：「the tube map was about two times more influential than the actual travel time on a passenger's path choice」。每週搭 5 天以上的常客，地圖影響只降 7%，仍大於實際經驗。
- **2025 延續（K17、K18）**：同心圓地鐵圖大受網路歡迎，但使用者實際規劃路線後評分轉負；Paris 曲線版「consistently outperforms the official octolinear version on… the time needed to plan complex journeys」，「Despite this, the popularity and ratings for this design do not reflect its advantage」。Roberts：大眾的正面觀感「are not valid criteria from the point of view of assessing usability」。
- **專家評分也一樣（K19 Roberts 2023，全文）**：
  - 做法：重新分析 Roberts et al. 2017 的線上問卷。649 人對 9 張倫敦地鐵圖（八方向／多方向／曲線 × 風格化／地理／緊湊）各給「好用／中立／難用」三級評分。只要答「讀過 Roberts 的地圖設計書或文章」或「職業涉及平面設計、資訊設計、大眾運輸資訊」任一題為是，就歸為專家（274 人），其餘 375 人。
  - 結果：兩組排序完全相同（八方向 63% vs. 65%、曲線 32% vs. 28%）；內部一致的人比例 28% vs. 29%（χ²=0.077，不顯著）；抱持「已被實驗推翻的設計理論」的比例 61% vs. 73%（不顯著）。原句：「the differences between Expert and Non-expert groups are, at best, marginal」「the evidence is certainly insufficient to give special credence en masse to the judgements of people categorized as potential experts」。
  - 「評分跟表現無關」的證據來自他引用的前作，不是這篇本身量的：Paris 曲線圖規劃路線較快，但評分沒比較好、被選的機率還略低（Roberts 2013、2017）；DLR 路線圖中評分最高的那張，路線規劃錯誤最多（Roberts & Rose 2016）；Hegarty 2009 在氣象圖也找到同樣的落差。
  - 限制：專家用兩題自陳分類，很粗；受試者從作者自己的地圖電子報招來（541/649 為男性），樣本有選擇偏誤；作者大量自引。所以只能說「自稱懂行的人」的評分沒有比較準，不能推到所有受過訓練的評審。
- **日本複製（P5、P6）**：東京公式地鐵圖上，20 名大學生在 23 個區間裡有 17 區間（73%）挑了「圖上較短」的路線，其中銀座－三田區間有 90% 選了遠路（奥士 2012）；Kobayashi 2013（日本 36 人＋新加坡 5 人）發現三種錯誤來源：一站兩名、顏色相近的路線交叉、直達路線在圖上畫得比轉乘長。重新設計車站符號後，其中兩個轉乘站正確率顯著上升（p=0.01）。樣本都小，但方向跟 Guo 2011 一致。
- **讀者帶走**：示意圖的扭曲會改變行為，不只是「看起來比較乾淨」；而且**評分（包括自稱專家的評分）跟實際使用表現會分家**。這是系列後段（第 18、20 篇：誰來檢查、VLM 評分可不可信）最好的歷史前例。

### 5.7 互動圖：85% 不互動的數字怎麼來的

- **Tse 2016（K26）**：「Readers just want to scroll」；三條規則，第 2 條「If you make a tooltip or rollover, assume no one will ever see it」；「Most visuals are static」「We still do interactives, but the bar is now VERY high」。
- **傳話失真（K27、K28）**：Fast Company 2017 寫「85% of the Times' page visitors online simply ignore interactive infographics altogether」。Aisch 本人：「The number comes from me measuring the percent of readers who clicked on a prominent button in a couple of graphics we published in 2015… the 85% of readers didn't ignore the graphic, they just didn't click the button」；「15% of readers aren't nobody」；tooltip 讓讀者抓到錯誤、提升透明度。
- **真的有效的互動（K23）**：Kim et al. 2017 以 NYT You Draw It 為原型，378 人（每組 42 人）；先畫預測再看資料，回憶誤差比對照組低 4.08 個百分點（t=−4.02, p<.0001），只自我解釋也有效（−3.52）。效果在受試者原本不熟的資料上仍成立。
- **生命週期（K24、K25）**：Bret Victor 2024 附記說 explorable explanation 已被泛化成「any article with interactive pictures」，偏離他「讀者可以改模型來反駁作者」的原意；Distill 2021 停刊，原因是「the primary bottleneck is the amount of effort it takes to produce these articles and the unusual combination of scientific and design expertise required」，部分早期文章花「more than 50 hours」協助作圖。
- **讀者帶走**：不要問「要不要互動」，要問「讀者動手這一下，換到什麼」。互動若是讓讀者先下判斷（預測）才有證據；若只是藏內容，就放出來。

### 5.8 爭議作品作為研究刺激物

- **倒置 y 軸：原作與出處（K21g）**：Reuters 圖表，設計者 Christine Chan，2014-02-18 經 Business Insider 轉載後爆紅。她 2014-04-15 在推特回應：「I prefer to show deaths in negative terms (inverted). It's a preference really, can be shown either way」，並說靈感來自 Simon Scarr 2011 年為 SCMP 畫的〈Iraq's bloody toll〉（Scarr 作品頁：血的隱喻是「deliberate design choice」，獲 Malofiej 銀獎）。Reuters 原頁本輪沒找到，出處靠多篇 2014 同期報導與設計者推文交叉確認。
- **倒置 y 軸：原有研究核對（K21）**：Pandey 2015 表 3 重核無誤：正常版 40 人中 39 人答對（97.5%）；倒置版 38 人中 7 人答對（18.4%）、30 人答反、1 人不確定（Fisher–Freeman–Halton p<0.0001）。刺激物是虛構的「兩城鎮安全飲水比例」面積折線圖，不是 Florida 原圖；Florida 圖只出現在論文的真實案例清單。
- **倒置 y 軸：2021 以後的實驗**：
  - Woodin, Winter, Padilla 2021（K21a，預登記，MTurk，兩實驗各 N=300，有效 290／287）：直接檢驗「用隱喻當理由倒置座標軸」這件事，等於檢驗 Chan 的設計理由。倒置軸正確率 56.1% vs. 正常 77.8%（實驗 1）、61.5% vs. 82.6%（實驗 2）。讓畫面符合「上＝好」的隱喻確實有幫助，但「did not outweigh the adverse effect of inverting the axis numbering」；結論：「designers of line graphs are warned against subverting graphical convention to align with conceptual metaphors」。
  - Rho et al. 2024（K21b，CogSci，受試者內設計，大學生有效 68 人）：14 種誤導圖並排比較，倒置 y 軸折線圖正確率 97.0% → 16.5%，勝算比約 7.1，在 14 種裡排第二（只輸給操弄時間間隔的 x 軸，約 15.4）。截斷 y 軸只有約 1.5，壓縮 y 軸和圖像長條沒有顯著差異。限制：樣本是大學生，各圖型的題型不同。
  - Bradley et al. 2024（K21c，TVCG，實驗 2 N=150）：先明確告訴受試者「軸往下數字變大」，結果讀者改用「點在軸範圍內的相對位置」判斷大小（OR 1.39，d≈0.18，很小）。作者自己說明這是「evidence contrary to the typical finding of misinterpretation」，但只有在**事先教會讀法**時才成立，指示可能壓過了直覺讀法。
  - Rho et al. 2025（K21e 🟡，N=248）：用倒置軸、3D 圓餅、截斷長條做知覺訓練，有回饋的三組後測正確率都顯著高於控制組（中等效果），三種回饋之間沒有差別。
  - CHARTOM（K21d）：用 Florida 圖當論文圖 1，人類校準的「誤導指數」在倒置 y 軸組為 0.83（未操弄版 0.03），拿來測多模態 LLM 能不能判斷「人會不會被這張圖騙」，結果所有模型都覺得難。
- **實務界 2024 的另一種讀法（K21h，作者主張）**：Van den Eeckhout 認為這張圖「never intended to be misleading. It's just a matter of poor execution」，列出四個執行失誤：兩條粗基準線、標題沒有引出血的隱喻、標註放在紅色資料區裡、折線不像長條那樣垂直。他也說多數學生「quickly grasp」軸是倒的。這跟 Rho 2024 的 16.5% 正確率衝突，差別可能在於他的學生是在課堂上被要求細看，不是一眼掃過（推測）。
- **對數座標（K22）**：Romano 2020，約 2,000 名美國成人隨機分兩組，看 Worldometers 同一份 COVID 死亡資料的線性或對數版；看對數版的人「have a less accurate understanding of how the pandemic has developed, make less accurate predictions on its evolution, and have different policy preferences」。
- **限制**：所有倒置軸實驗都用虛構資料，沒有一篇直接拿 Florida 原圖測；Rho 2024 的效果量很大，但樣本只有 68 名大學生。對數圖研究量的是一般大眾，沒測「比較成長率」這種對數圖擅長的任務（見 §6）。
- **讀者帶走**：刻度與方向是「看起來沒改資料、其實改了結論」的地方。「我用的是隱喻」不能當倒置座標軸的理由（Woodin 2021）；真的要倒置（深度、排名），就要在圖上明講讀法（Bradley 2024 的條件）。這兩項適合寫成 skill 的硬檢查（第 8、18 篇）；CHARTOM 顯示 LLM 目前還不能可靠判斷「人會不會被騙」，所以這項檢查要寫成規則，不能交給模型自由判斷（第 18、20 篇）。

### 5.9 Du Bois：重新發現，但沒有效果研究

- 事實：Du Bois 自傳「I got a couple of my best students… 50 or more charts, in colors… with little money, limited time」（K29 引）；手繪水彩、全大寫折線字型（Forrest 推測依當時製圖課本）。Meeks 評「Du Bois spiral」：「Du Bois knows you cannot precisely compare the lengths of those diagonals and spirals, and so he writes the number to go along with them」（K29 引）。
- 近況：#DuBoisChallenge 2021 起每年 2 月舉辦，2024 與 DVS 合辦（K30）。
- 證據缺口：沒找到任何以 Du Bois 圖為刺激物的理解或記憶實驗；文獻多為設計史、文化研究（2024 書章 🟡）。
- **讀者帶走**：「編碼讀不準就把數字寫上」——可當第 7 篇（標註）的開場例子；不夠撐一整篇有證據的導讀。

### 5.10 學術經典要不要單篇導讀

判準：讀者讀一篇論文導讀，帶走的是否超過主題篇已講的內容？

- **Cleveland & McGill、Borkin、Bateman、Segel & Heer**：已是第 2、1、10、12 篇的主幹，單篇導讀會與主題篇重複 70% 以上。**不另寫**，在主題篇內加一個「這篇論文其實怎麼做的」折疊段即可。
- **Robertson 2008**：主題篇第 13 篇只會用一兩句；配上 Rosling 演講正好是一個完整故事（名作品 → ToT 論文 → 2025 null result）。**收為 C6 獨立篇的骨幹**。
- **Munzner Nested Model**：對前段讀者太抽象；第 18 篇可引一句。只列延伸閱讀。

### 5.11 亞洲經典：只有日本圖記號撐得起單篇

判準跟 5.10 一樣：有沒有「當時做了什麼 → 後來怎麼傳 → 證據怎麼修正」三段的一手材料。

- **日本公共圖記號（C20）**，唯一三段都有材料的亞洲案例：
  1. 日本的標準說法（P1，日本規格協會 2020）：1964 東京奧運由勝見勝主導，做出 35 種「施設シンボル」；設計師全體簽字放棄著作權，因此擴散到全世界。「標準化するという動きは，1964 年東京オリンピックが世界初の試みであった」。
  2. 史料修正（P3，Bakker 2021）：拿 1963–1974 的 24 套系統、52 個指涉對象去追溯圖像內容的來源。國際鐵路聯盟 UIC 1963 年就推出系統，貢獻將近 40% 的常用圖像內容，航空約 35%，事件類（奧運、世博）只有 23%，而且「the majority of which came from the 1964 Tokyo Olympics」。結論：「known designers and the international events… played a minor role in introducing image contents」，他們的貢獻比較是「systemizing known image contents and improving their visual perception」。所以「1964 東京發明了 pictogram」跟「Snow 的地圖發現霍亂」是同一型的神話：東京有貢獻，但不是源頭。
  3. 有測試的經典（P2，太田幸夫 2004，當事設計者）：非常口圖源自 1979 年日本消防設備安全中心的全國公開徵選，3,300 多件應徵作品經「瞬間照明下的認知測試」「煙中的視認效果」等 5 種實驗選出第一名（小松谷敏文），再由太田幸夫等人做 58 種變體重新設計。後來跟 ISO 原本內定的蘇聯案做比較實驗，日本案的視認性在一般照明下約好兩成、煙中約好一成，蘇聯撤案，1985 年確定成為國際標準。常見說法「太田幸夫設計了非常口」要修正成「在徵選第一名的基礎上重新設計」。
  4. 2017 年 JIS 改正的測試（P1）：比較 JIS 與 ISO 設計的「比較試驗」，是請受試者**選哪個比較好懂**（日本 3,000 回答、海外 6 國 3,240 回答），另做縮小後的視認性試驗。90 種圖只有 5 種改成 ISO 版。「溫泉」圖國內偏好 JIS 版，海外約 7 成偏好 ISO 版（韓國例外），最後兩版並存。注意：這是偏好選擇，不是任務表現，正好接上 5.6 Roberts「評分 ≠ 表現」的問題。
  - 反證／限制：及川・片田 2010（P4 🟡）指出現行避難圖記號「真逆のメッセージを発しかねない」，代表「日本是圖記號先進國」（P1 結語）也有反例；2020 東京奧運動態 pictogram（廣村正彰）只找到設計報導，沒有理解度研究。
- **東京地鐵圖（C21）**：有小樣本實驗（見 5.6），但沒有獨立的歷史敘事可寫，併入 Beck 那篇。
- **杉浦康平時間地圖（C22）**：日本資訊設計的經典，從平凡社《百科年鑑》到下一代設計師有清楚的傳承（P7），但找不到任何讀者研究或批評文獻。只能當第 9 篇「扭曲空間來表達關係」的例子。
- **中國古代圖譜（C23）**：鄭樵《通志·圖譜略》（1161）的「圖經書緯」（Siebert 2025 英譯：「Illustrations are the warp and texts the weft… Reading the text but not looking at the illustration is like hearing the sound without seeing the shape」）是中文最早的圖文互補論。ZuantuSet（P8，CHI 2025）的結論可以直接用：古代中國視覺化「prioritized visual communication over visual analysis」，資料「imaginary, conceptual, and relational rather than numerical」，常把文字直接當成圖元（字當地圖符號、樹的葉子、網絡節點）；地圖用旋轉文字表示方向，很少用箭頭。Siebert 也提醒：鄭樵的理想常讓史家誤以為譜錄都有插圖，其實多數沒有（插圖成本高、難重印）。沒有讀者效果研究，**天工開物**插圖搜尋後只找到一般介紹，沒有設計或理解度研究。建議當第 7 篇（文字當圖元、標註）或第 2 篇的開場。
- **台灣（C24）**：得獎紀錄完整（《報導者》、《天下》、READr 都拿過 SOPA 數據圖像或資訊圖表首獎），但學界研究只談新聞室分工與協作（P11），沒有一篇研究讀者看懂多少、記得多少。2017 鮪魚資訊圖得獎資訊只經 Taiwan.md 轉述（該頁自註「還沒走完逐條事實查證」），引用前要打開 twreporter.org/a/awards-2017 核對。適合當主題篇的本地範例，撐不起經典導讀。
- **韓國（C25）**：京鄉〈매일 김용균이 있었다〉把 1,305 件職災死亡畫成一個個人形，頭版只印死者姓名與死因，後續推動量刑標準修訂（P12，得獎說明屬機構自述）。這是「單位圖讓數字變成人」最好的亞洲例子，併入第 11 篇。CHARTOM 引用的 Kwon 2021（韓國 COVID 新聞約 30% 長條圖有誤導）本輪未讀。
- **中國當代（C26）**：財新〈周永康的人與財〉、澎湃美數課是中文資料新聞最常被引的作品，但研究多為描述性個案分析（P13），而且財新作品多在付費牆後，讀者不易打開。只列延伸閱讀。

## 6. 衝突與未解（不選邊）

1. **Minard 到底好不好**：K7 實驗說查值差；Kraak 說答不出細節問題但「one of the best」；Kosara 說最好講故事；Friendly／Taws 說它是反戰論證。各自量的是不同目標。
2. **動畫會不會增加錯誤**：Robertson 2008 說會；Huth 2023 綜述說多數研究錯誤率略低；Rogers 2025 說沒差。共同點只有「喜歡 > 效益」。
3. **對數座標**：Romano 2020 量到大眾讀錯；但 FT 等編輯部用對數圖是為了比較成長率，Romano 沒測這個任務。本輪沒讀 FT 的辯護原文，不判斷。
4. **Nightingale 的 wedges 是面積還是半徑編碼**：Small 說他對過原表，是面積；「some commentators have said that it is the length of the radius」。混淆可能來自 bat's wing。本輪沒有獨立核對原始資料表。
5. **Snow 的貢獻怎麼評**：Brody 一派強調理論先行；Morens 說 Snow 是「synthesiser」，拆把手早有先例；Brody 回覆仍稱他是 innovator。對本系列只需要「地圖不是發現工具」這一點，各方一致。
6. **專家評分可不可信**：Roberts 2023（全文）發現自陳專家跟一般人的評分幾乎一樣，但專家用兩題自陳分類，不能推到受過訓練的正式評審；「評分與表現無關」的證據來自他的前作，不是這篇本身。
7. **倒置軸是不是真的騙人**：Rho 2024、Woodin 2021、Pandey 2015 都量到大幅掉分；Bradley 2024 在事先教會讀法後沒看到誤讀；Van den Eeckhout 2024 說學生很快就看懂。差別可能在「有沒有被提醒／細看的時間」（推測，沒有研究直接比較）。
8. **圖記號誰發明的**：日本規格協會（P1）說 1964 東京是世界第一次標準化；Bakker 2021（P3）說 UIC 1963 更早，而且奧運對圖像內容的貢獻小。兩者的「標準化」定義不同（統一一套 vs. 首次推出系統），本輪不判斷。
9. **偏好測試當驗收**：JIS 2017 用「選哪個好懂」決定圖記號（P1），Roberts 認為偏好不能代替表現。JIS 另有視認性試驗，但沒做任務型理解度測試（至少 P1 沒寫）。

## 7. 五關自查

| 關 | 結果 |
|---|---|
| 1 一手來源 | 每個獨立篇候選的核心主張都有 ✅ 全文：C1（K7、K8、K9、K10、K4）、C2（K4、K5、K7）、C3（K1、K2、K3）、C6（K12、K13）、C7（K16、K17、K18、K19、P5、P6）、C9（K26、K27、K23、K24、K25）、C20（P1、P2、P3）。Tufte 的 Challenger 原章與 Minard 原「best」語境是書，只能經 K11、K9 轉引。Reuters Florida 原頁沒找到，出處靠設計者推文與同期報導交叉確認。 |
| 2 證據類型 | 已區分：實證（K7、K12、K13、K16、K17、K21、K22、K23）、史料考證（K1、K4、K5、K8、K11）、作者主張（K6、K9、K24、K27）。K7 為單一作者預印本，標注小樣本。 |
| 3 時效 | 每個獨立篇都有 2024+ 來源：Minard／Nightingale／Playfair → K7（2025）；Snow → K2（2025）、K3（2026）；Rosling → K13（2025）、K15（2024）；Beck → K17、K18（2025）；互動 → K24（2024 附記）。Du Bois → K30（2024）只有實務。倒置軸 → K21b、K21c（2024）、K21d（2024–25）、K21e（2025）、K21h（2024）。日本圖記號 → P3（2021）＋P1（2020，記錄 2017 改正）；沒有 2024+ 研究，用 2020–2021 來源確認現況。中國古代圖譜 → P8（2025）。 |
| 4 反證 | 每個經典都主動找了批評：Minard（Small、Kraak、Taws、K7）、Nightingale（bat's wing 勘誤、Kosara）、Snow（Brody＋讀者來信反駁）、Tufte（Robison）、Rosling（Robertson、Rogers）、互動（Aisch 反駁 Fast Company）、Beck（Guo、Roberts）。 |
| 5 飽和 | 歷史名圖用「myth / overrated / criticism / revisited / 2024」各兩組關鍵字；動畫用「Gapminder / animation vs small multiples / data video null」三組；倒置軸用「inverted y-axis experiment 2024/2025」「Gun deaths in Florida」「Christine Chan Reuters」「conceptual metaphor inverted axis」四組；亞洲用日、繁、簡、韓 9 組（見 §2）。**仍未做**：用中日文搜歐美名圖的在地評價（例如「ナイチンゲール 鶏頭図」）；Amanda Cox、Cairo 演講逐字稿未掃；Kwon 2021 韓國 COVID 誤導圖研究未讀。 |

## 8. 建議收錄（給系列規劃）

建議新增「經典導讀」5 篇，以「插播」方式放在對應段落之後，不另成一段，避免打斷 21 篇主題篇的弧線。每篇都用同一個結構：**當時做了什麼 → 後來怎麼被傳 → 證據怎麼修正 → 你今天怎麼用**，篇尾放一張「名氣 vs. 證據」對照表。

| 建議位置 | 篇名草案 | 聚焦問題 | 讀者讀完能做什麼 | 主要來源 |
|---|---|---|---|---|
| order 2 之後（數據圖段入口） | **經典導讀一：Minard、Nightingale、Playfair 交給今天的讀者考試**（**被高估的經典**） | 「史上最佳統計圖」放到今天，讀者讀得懂嗎？為什麼 Nightingale 撐住、Minard 崩掉、Playfair 被「現代化」反而變差？ | 判斷一張名圖是為哪個目標設計（論證／記憶／查值）；重設計前先確認原圖的任務，不要把好的設計「現代化」成雙軸圖 | K7、K8、K9、K10、K4、K5、K6 |
| order 9 之後（概念圖段） | **經典導讀二：Snow 的霍亂地圖沒有找到霍亂**（**被誤傳的經典**，含 Tufte Challenger 專欄） | 圖是用來發現，還是用來說服？名家的事後重畫可信嗎？ | 寫圖之前分清「我在探索」還是「我在說服」；重畫別人的圖時，只用當時拿得到的資料；畫邊界前想清楚邊界代表哪個假說 | K1、K2、K3、K11 |
| order 13 之後（影片段） | **經典導讀三：Rosling 的氣泡為什麼讓人看得開心、卻讀錯** | 動畫數據圖的魅力來自動畫、資料、還是講者？ | 做解說影片時，判斷哪一段該動、哪一段該停格；不拿「觀眾喜歡」當作「觀眾看懂」的證據 | K12、K13、K14、K15 |
| order 15 之後（工作室段，銜接 skill 段） | **經典導讀四：Beck 的地鐵圖與「喜歡不等於好用」** | 一張被所有人稱讚 90 年的示意圖，實際上怎麼改變乘客的選擇？評分可以代替使用測試嗎？ | 示意圖扭曲距離時，檢查它會不會讓讀者做錯選擇；設計驗收不能只靠喜好評分（人、自稱專家或 VLM），要有任務型測試。附東京地鐵圖的日本複製實驗。直接引到第 18、20 篇 | K16、K17、K18、K19、P5、P6 |
| order 9 或 10 之後（概念圖段，緊接導讀二） | **經典導讀五：非常口的跑步小人是考出來的**——1964 東京 pictogram 的神話與日本圖記號的測試傳統（**亞洲經典、被誤傳＋有測試**） | 「東京奧運發明了 pictogram」對嗎？一個圖記號要怎麼證明大家看得懂？ | 分清「誰畫得好看」和「誰先定下圖像內容」；設計圖示或懶人包符號時，用瞬間辨識、縮小、干擾條件（煙、手機小螢幕）測，不要只問「哪個比較好懂」；知道國內外讀者可能偏好相反（溫泉圖） | P1、P2、P3、P4 |

**備選第 5 篇**（若系列要一篇談互動）：〈互動圖死了嗎？從 Tse、Aisch 到 You Draw It〉——聚焦問題：讀者動手那一下，換到什麼？讀者能做：只在「讓讀者先下判斷」或「讓少數讀者查核」時加互動，重要內容不藏在 hover。來源 K23–K28。目前 21 篇規劃沒有互動篇，是否加入需使用者決定。

**併入主題篇（不獨立）**：
- 第 2 篇：Romano 對數座標（K22）當「刻度跟著任務走」例子。
- 第 7 篇：Du Bois 螺旋圖寫上數字（K29）當開場。
- 第 8 篇：Reuters Florida 倒置軸當開場（K21g），Pandey 2015（K21）→ Woodin 2021「隱喻不能當理由」（K21a）→ Rho 2024 正確率 97%→16.5%（K21b）→ Bradley 2024「教會讀法才不誤讀」（K21c）一條線講完。
- 第 2 或 7 篇：鄭樵〈圖譜略〉「圖經書緯」＋ZuantuSet「古代中國視覺化重溝通、輕分析，文字直接當圖元」（P8、P8a）當中文開場。
- 第 11 篇：京鄉〈매일 김용균이 있었다〉1,305 個人形與只印姓名的頭版（P12）。
- 第 12、15 篇：台灣 SOPA 得獎作品（《報導者》、《天下》、READr，P9、P10）當本地範例，並註明沒有讀者效果研究。
- 第 18、20 篇：CHARTOM（K21d）當「LLM 還不能判斷人會不會被騙」的證據；Roberts 2023（K19）當「自稱專家的評分不比一般人準」。
- 第 12 篇：You Draw It＋Kim 2017（K23）；Distill 停刊（K25）當互動解說文的成本現實。
- 第 1、2、10、12 篇：Borkin、Cleveland & McGill、Bateman、Segel & Heer 各加一段「論文其實怎麼做」折疊，不另寫導讀。

**只列延伸閱讀**：Munzner Nested Model、Brehmer & Munzner 任務分類、van Wijk〈Value of Visualization〉、Du Bois 書與 #DuBoisChallenge、Kraak《Mapping Time》、Rendgen《The Minard System》（書，交給書籍面向判斷）、杉浦康平《時間のヒダ、空間のシワ…［時間地図］の試み》（2014，書）、財新〈周永康的人與財〉與澎湃美數課（P13）。

### 覆蓋矩陣（建議收錄的 5＋1 篇）

| 維度 | 覆蓋 | 缺口 |
|---|---|---|
| 類型 | 數據圖（一、三）、概念圖解與圖記號（二、四、五）、解說影片（三）、互動（備選） | 插畫與主視覺：沒有找到「經典插畫被重新評價」的一手研究 |
| 時代 | 經典 <2000（一、二、四、五）、中期（三：2006/2008）、近年（2020+ 的驗證研究貫穿每篇；五含 2017 JIS 改正） | 2020 後的「作品」本身沒入選為主角 |
| 地區語言 | 英國（Nightingale、Snow、Beck）、法國（Minard）、美國（Rosling 演講地、NYT）、日本（五；四附東京地鐵）；台灣、韓國、中國併入主題篇 | 台灣、韓國、中國沒有獨立篇：已用繁簡韓關鍵字搜，只找到得獎紀錄與新聞室研究，沒有讀者效果研究或「後來被怎麼評價」的史料 |
| 證據取向 | 實證（K7、K12、K13、K16）、史料（K1、K4、K11）、作者主張（K6、K9） | — |
| 生命週期 | 被高估（Minard）、被誤傳（Snow、coxcomb 名稱）、名家論證被反駁（Tufte Challenger）、停刊（Distill）、數字傳話失真（85%） | — |

偏誤標註：母群仍以英語圈與歐洲為主；「經典」本身是由英語教科書（Tufte、課程清單）選出來的。亞洲補搜後只有日本進得了獨立篇，原因是日本有標準化機構的測試紀錄與設計史研究；台韓中缺的是研究，不是作品。研究者用的「有沒有讀者研究」這個判準本身偏好有實驗傳統的地區，這點要在系列裡講明。

## 9. toolDegradation 紀錄

| 工具 | 目標 | 結果 | 改用 |
|---|---|---|---|
| Groundlane web_fetch | tandfonline Kraak 2021 | `browser-challenge` 失敗 | Exa web_fetch_exa 取得全文 ✅ |
| Groundlane web_search ×3（並行） | 倒置軸 2024 研究、動畫 2024 研究、Snow 2024 | 「upstream closed the stream before sending a response」 | 後兩項改 Exa ✅；倒置軸 2024 研究本輪用 Groundlane（Exa 後端）＋Exa 重查 ✅ |
| jina read_url | SSRN Pandey 2015 | Cloudflare「Just a moment」 | firecrawl_scrape 取 ACM PDF ✅ |
| jina read_url（question 參數） | 多篇 PDF | 無 API key，退回全文 | 照讀全文 |
| curl | DRS 2016 Roberts、ACM Pandey | 回 HTML 不是 PDF | Pandey 改 firecrawl ✅；DRS 2016 維持 🟡（未再試 Wayback） |
| curl | Rogers 2025 PDF（25 MB） | 前景逾時，背景完成後 pdftotext 正常 | 同時用 Exa 讀方法段 ✅ |
| curl | Aisch 舊網址 vis4.net/blog/2017/03/… | 404 | Exa 搜到新網址 vis4.net/blog/in-defense-of-interactive-graphics/ ✅ |
| Groundlane paper_lookup | Roberts 2023 DOI | 輸出驗證錯誤（CorpusId 型別） | Groundlane web_search 找到三個全文位置 |
| curl | tubemapcentral.com Roberts_TCJ_2023.pdf | 403 Forbidden（回 HTML） | 改抓 Essex 典藏 PDF ✅（19 頁，pdftotext） |
| Groundlane paper_search | 倒置軸論文 | Semantic Scholar rate limit | 改 Exa ✅ |
| Groundlane web_search ×3 | 台灣、韓國資料新聞 | Cloudflare 502 Bad gateway | 改 Exa ✅ |
| curl | Bakker 2021 Visible Language PDF | 回 HTML 不是 PDF | Exa web_fetch_exa 取全文 ✅ |
| curl | 日本照明器具工業會誘導燈歷史 PDF | 檔案未下載 | 改用太田 2004 報告 ✅ |
| Exa search | 鄭樵、天工開物 | ECONNRESET | 重試成功 ✅ |
| 未嘗試 | Hu 2024 全文、Brasseur 2005、Magnello 2012、Rho 2025 PDF、Zang 2025 全文、及川・片田 2010 全文、Reuters Florida 原頁 | 本輪未走完整 fallback 鏈 | 維持 🟡；都不是獨立篇的核心證據 |

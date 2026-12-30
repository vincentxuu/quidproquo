# 面向：書籍（母群掃描＋覆蓋矩陣＋偏誤）

研究日期：2026-12-09。目的：決定「資訊圖表設計」系列要收哪幾本書、每本獨立一篇（照 `book-guide-contract.md`）、併進主題篇，或只列延伸閱讀。
既有研究不重做：Tufte／Cairo／Knaflic／Kosslyn／Munzner 的主張與實證對照已在 `seg-D-practice-concept.md` §3.2；chartjunk 與 ISOTYPE 實證在 `seg-B-embellishment.md` §3.1、§3.3。本檔只補「母群、書目現況、譯本、一手材料、批評、選書判斷」。

## 1. 子題清單

1. 母群從哪裡來：業界書單、大學課綱、書評站、台日韓中書榜。
2. 每本候選的書目現況：初版年、2024 年後新版、繁中／日文譯本、能讀到的一手材料。
3. 用 book-guide-contract 的三問篩：有沒有清楚的核心主張？後來的研究修正了什麼？今天還值不值得讀？
4. 生命週期與被批評的書（倖存者偏誤）。
5. 覆蓋矩陣與偏誤。
6. 建議收錄。

## 2. 母群來源（掃了什麼）

| 來源 | 類型 | 讀取 | 網址 | 帶出的書 |
|---|---|---|---|---|
| Stanford CS448B Fall 2025 課綱（Agrawala） | 大學課綱 | ✅ 全文（前 15k 字，含 Week 1–8 讀物） | https://magrawala.github.io/cs448b-fa25/ | 指定教科書：Tufte VDQI、Envisioning Information；選讀 Munzner VAD。讀物含 Tufte Challenger 章＋Boisjoly 對它的批評、Bertin postmortem、Norman |
| CS448B 2002／2004 舊課綱（Hanrahan） | 大學課綱 | ✅ | https://graphics.stanford.edu/courses/cs448b-04-winter/ ；https://www.graphics.stanford.edu/courses/cs448b-02-winter/readings.html | Bertin 兩本、Tufte、Tversky〈Spatial schemas in depictions〉 |
| Wilke《Fundamentals of Data Visualization》附註書目 | 作者推薦書單 | ✅ 全文 | https://clauswilke.com/dataviz/bibliography.html | Cairo Truthful Art、Few Show Me the Numbers、Knaflic、Healy、Cleveland 兩本、Tufte 兩本（列為「歷史文獻」） |
| Built In〈21 Great Data Visualization Books〉(2023)、Tableau 書單、Datylon (2024)、DataCamp、Julius (2025)、Simran Parwani data bookshelf (2025) | 業界書單 | 🟡 搜尋摘要（交叉比對出現頻率用，不引內容） | builtin.com/data-science/data-visualization-books 等 | 高頻：Tufte VDQI、Knaflic、Cairo、Few、Yau、McCandless；2025 個人書單出現 Jer Thorp《Living in Data》 |
| Nightingale（DVS）書評 2025、Questions in Dataviz 書評 | 社群書評 | 🟡 摘要 | https://nightingaledvs.com/review-dashboards-that-deliver/ ；https://questionsindataviz.com/category/book-reviews/ | 2025 新書：《Dashboards That Deliver》(Cotgreave/Makulec/Shaffer/Wexler)、Bremer《ChART》 |
| 日本 SELECTORY「図解のおすすめ本」2026-10 更新 | 日本書榜 | ✅ 全文（前 10k 字，1–8 名） | https://retsu-business.com/business/illustration-books/ | 日高由美子《なんでも図解》2020、松田純《図解思考》2024、前田鎌利《プレゼン資料の図解化大全》2025、久恒啓一《図解の技術 大全》2024、伊藤勇介《図解デザインの教科書》2026-06、**Alan Smith《フィナンシャル・タイムズ式 図解の技術》2023**、山口周 2012、桐山岳寛 2017 |
| 版元ドットコム、BNN、誠文堂新光社 | 日本出版社頁 | ✅ 書目＋目錄 | https://www.hanmoto.com/bd/isbn/9784802512497 ；https://www.seibundo-shinkosha.net/book/art/18543/ | 櫻田潤《インフォグラフィック制作ガイド》2024-03、《たのしいインフォグラフィック入門》2013、木村博之《インフォグラフィックス》2010 |
| 博客來／天瓏／三民（繁中譯本） | 台灣書店 | ✅ 書目頁 | 見各書列 | Knaflic、Cairo 兩本、Wilke、Alan Smith 有繁中；RE:LAB 兩本 |
| 豆瓣、知乎、澎湃（中國） | 中國書單 | 🟡 摘要＋豆瓣書目頁 | https://book.douban.com/subject/25760272 ；https://www.zhihu.com/question/19710815 | 陳為《數據可視化》2013（浙大教材）、Yau《鮮活的數據》、《圖解力》（日譯中）、Tufte VDQI 豆瓣只列 3 個英文版 |
| 教保文庫、길벗、위키북스（韓國） | 韓國書店 | 🟡 書目頁 | https://www.gilbut.co.kr/book/view?bookcode=BN000862 ；https://wikibook.co.kr/dataviz/ | 김묘영《좋아 보이는 것들의 비밀, 인포그래픽》2014（韓國第一家資訊圖表公司 Vice Versa 代表）、뉴스젤리《데이터가 한눈에 보이는 시각화》2020 |
| OpenAlex 引用數 | 量化參考 | ✅ API | api.openalex.org | 見 §3 表。**書籍引用嚴重低估**（例：VDQI 只抓到 1,082，百度百科稱 >13,000），只當相對大小參考 |
| 2026 新書掃描 | 新書 | 🟡 摘要 | https://mitpress.mit.edu/9780262056182/data-by-design/ ；https://kieranhealy.org/blog/archives/2026/03/06/data-visualization-second-edition/ | Klein 等《Data by Design》MIT Press 2026-10（開放取用）；Healy《Data Visualization》第二版 2026 |

## 3. 候選總表

欄位依 BRIEF-facets。「相關主題篇」用系列規劃表 order 編號。讀取：書本正文多數付費，標示能讀到的一手材料。

| # | 書 | 年份 | 類型 | 為什麼重要 | 2024+ 新版／近況 | 繁中／日譯 | 一手材料 | 相關篇 | 建議 |
|---|---|---|---|---|---|---|---|---|---|
| B1 | Tufte《The Visual Display of Quantitative Information》(VDQI) | 1983；2 版 2001 | 數據圖・方法論 | Stanford CS448B 2025 仍是指定教科書第一本；data-ink、chartjunk、lie factor、small multiples 都從這裡出；OpenAlex 1,082（低估） | 無新版；Tufte 2020 出第五本《Seeing with Fresh Eyes》，評價兩極 | **無中譯**（豆瓣僅列 3 個英文版） | 課綱指定章節 ch1–6、8；站內 seg-B 已有轉引原句 | 4、8、10 | **獨立一篇** |
| B2 | Tufte《Envisioning Information》 | 1990 | 數據圖 | CS448B 2025 第二本指定書；small multiples 一章 | 無 | 無 | ch4 公開 PDF（seg-D S13 ✅） | 4、12 | 併入 B1 篇 |
| B3 | Tufte《Visual Explanations》 | 1997 | 概念圖・敘事 | Challenger／霍亂地圖章是課綱必讀，也是被批評最兇的章 | 無 | 無 | CS448B 提供 Challenger 章 PDF；Boisjoly 反駁文 ✅ | 9 | 併入 B1 篇（當「被批評」案例） |
| B4 | Tufte《Beautiful Evidence》 | 2006 | 數據圖・簡報 | sparkline、PowerPoint 認知風格 | 無 | 無 | — | 延伸 | 延伸閱讀 |
| B5 | Tufte《Seeing with Fresh Eyes》 | 2020 | 版面・文字 | 第五本，作者自承「幾乎每段都刻意設計得不一樣」 | — | 無 | Muth 書評 1/5 ✅（摘要）；drj11 2024 書評 | — | 只在 B1 篇提一句（晚期作品被設計社群批評） |
| B6 | Bertin《Sémiologie graphique》／英譯《Semiology of Graphics》 | 1967；英譯 1983；Esri 重印 2010 | 方法論 | 視覺變數（位置、大小、明度、紋理、顏色、方向、形狀）是所有「通道」理論的起點；OpenAlex 606＋217；Harvey 2019 說它「remains a widely cited work today」 | Esri 2010 重印仍在售；2019 起有阿拉伯文翻譯 | 無繁中 | Bertin postmortem（CS448B PDF）；Harvey 2019 遺產回顧（T&F OA）；Ziemkiewicz & Kosara 2010〈Beyond Bertin〉批評 | 2、5 | **獨立一篇** |
| B7 | Munzner《Visualization Analysis and Design》 | 2014 | 方法論（研究導向） | OpenAlex 2,347；what-why-how、expressiveness／effectiveness；SIGGRAPH 2025 仍開同名課程 | **無第二版**（官網仍 2014）；113 張圖 CC-BY 免費下載 | 無 | 官網、投影片（seg-D S19 ✅） | 2 | 併入第 2 篇；B6 篇當「現代繼承者」 |
| B8 | Cleveland《The Elements of Graphing Data》 | 1985；2 版 1994 | 數據圖・實證 | OpenAlex 1,389；Cleveland dot plot；圖形知覺排序的書本版 | 無 | 無 | Cleveland & McGill 1984 論文（seg-A） | 2、3 | 併入第 2 篇（論文比書更好引） |
| B9 | Ware《Information Visualization: Perception for Design》 | 2000；4 版 2020 | 知覺科學 | OpenAlex 1,579；把視覺心理學寫成設計規則最完整的教科書 | 4 版 2020（2024 後無） | 無 | — | 4、5 | 延伸閱讀（教科書太厚，適合查） |
| B10 | Kosslyn《Graph Design for the Eye and Mind》 | 2006 | 數據圖・心理學原則 | OpenAlex 407；八個心理原則 | 無；作者轉向其他主題 | 無 | Kosslyn 2012 PowerPoint 實證（seg-D S18 ✅） | 8 | 併入第 8 篇（「原則從心理學推，但只測了違規多常見」） |
| B11 | Knaflic《Storytelling with Data》(SWD) | 2015 | 數據圖・簡報 | OpenAlex 660；繁中《Google必修的圖表簡報術》2016、修訂版 2020「年度商管書總冠軍」；「全球一百多所大專院校採用為教科書」（出版社文案）；簡中豆瓣 1,048 人評 8.3 | 系列第 5 本：《before & after》（2025 前後）；另有《let's practice!》2019、《storytelling with you》2023、童書《Daphne Draws Data》2024 | **繁中有** | 作者部落格原則（seg-D S16 ✅）；Ajani 2021 實證（Knaflic 共同作者）；《before & after》官方免費樣章三章 | 4、6 | **獨立一篇** |
| B12 | Cairo《The Functional Art》 | 2012 | 數據圖・新聞 | Cairo 第一本；「功能限制形式」 | 無 | 無 | 出版社樣章 ✅（seg-D S14） | 2 | 併入 B13 篇 |
| B13 | Cairo《The Truthful Art》 | 2016 | 數據圖・統計 | OpenAlex 309；好圖五特質；Wilke 稱「Excellent all-around introduction…in particular for journalists」 | 無 | **繁中有**：《視覺設計大師的數據溝通聖經》旗標 2022 | 目錄樣章（seg-D S15 🟡） | 8 | 併入 B14 篇 |
| B14 | Cairo《How Charts Lie》 | 2019 | 讀圖素養 | Norton 大眾書；繁中《圖表會說謊》商周 2020，國資圖有館藏 | 無新版 | **繁中有** | Norton 書頁；Lisnic 2023 實證反駁（✅） | 3、8 | **獨立一篇**（含 B12、B13） |
| B15 | Cairo《The Art of Insight》 | 2023 | 實務訪談 | 二十多位設計師訪談；評者（Desbarats）說「there's no central thesis」 | 2023 本身即近年 | 無 | Elavsky、Desbarats、Cartographic Perspectives 書評 | 15 | 延伸閱讀（無核心主張，不適合導讀） |
| B16 | Wilke《Fundamentals of Data Visualization》 | 2019 | 數據圖 | **線上全文免費**；ugly／bad／wrong 三分法；Schwabish 推薦「很快會成為必讀經典」 | 線上版持續可讀 | **繁中有**：《資料視覺化》歐萊禮 2020 | 全文 ✅ | 2、5、18 | 併入第 2、18 篇（三分法可直接變 skill 的錯誤等級） |
| B17 | Few《Show Me the Numbers》2 版、《Information Dashboard Design》、《Now You See It》2 版 2021 | 2004／2012；2006／2013；2009／2021 | 數據圖・商業 | Tableau 書單第一本；Wilke：內容比 Knaflic 多，但「not as well written」 | 《Now You See It》2021 第二版是最後一次更新；部落格最後一篇 2021-02 | 無 | Perceptual Edge 部落格 ✅ | 8、10 | 延伸閱讀；Few 的書評（批 McCandless、批 Wong）當反證材料用 |
| B18 | Wong《The Wall Street Journal Guide to Information Graphics》 | 2010 | 編輯部規範 | 前 WSJ 圖表總監、Tufte 學生 | 無 | 無（站內 references 有二手引用「≤5 色」） | Few 書評 ✅：「She says 'Do this and don't do that,' but rarely helps her readers understand why」 | 8、20 | 併入第 8 篇；**Few 的批評直接拿給第 18/20 篇**：只給規則不給理由，學的人（和 agent）不知道何時例外 |
| B19 | Alan Smith《How Charts Work》 | 2022 | 編輯部規範 | FT 視覺新聞主管、Chart Doctor 專欄；FT Visual Vocabulary 的書本版；FT 年度選書 | 2022 本身即近年 | **繁中有**：《金融時報首席專家的資料視覺化聖經》商周 2023；**日譯**：《フィナンシャル・タイムズ式 図解の技術》2023（日本図解書榜第 6 名） | 書評、Goodreads 4.62 | 2、8 | 併入第 2、8 篇（FT 規則的原典）；備選獨立篇 |
| B20 | Kirk《Data Visualisation: A Handbook for Data Driven Design》 | 2016；2 版 2019；**3 版 2024-11** | 方法論・流程 | OpenAlex 243；作者說第三版是為了反映「how my own convictions have evolved」 | 3 版 2024 | 無 | 作者頁 ✅（摘要） | 15 | 延伸閱讀 |
| B21 | Schwabish《Better Data Visualizations》 | 2021 | 數據圖・研究者 | 500+ 範例；OpenAlex 127 | 無 | 無 | 作者 TOC 文 | 2 | 延伸閱讀 |
| B22 | Yau《Visualize This》 | 2011；**2 版 2024-05** | 實作 | FlowingData；作者說 2010 年時「If a chart didn't tick certain boxes off a list, many dismissed it as garbage」 | 2 版 2024 幾乎重寫 | 簡中《鮮活的數據》（第 1 版） | 作者文 ✅ | 16 | 延伸閱讀；Yau 那句話可放第 8 篇當「規則派的反彈」 |
| B23 | McCandless《Information is Beautiful》(2009)、《Knowledge is Beautiful》(2014)、《Beautiful News》(2021) | 2009–2021 | 插畫式資訊圖 | 16 種語言譯本；2010 年代「資訊圖表熱」的代表 | 《Beautiful News》2021；2025 仍有學術書評 | 簡中有；繁中待查 | Few 2011、2015 批評 ✅；Lupi 2017「peak infographics」✅；2025 JAC 書評 | 10、11 | **獨立一篇**（被批評案例＋倖存者偏誤） |
| B24 | Lupi & Posavec《Dear Data》 | 2016 | 手繪資料・個人資料 | 明信片原件被 MoMA 永久典藏 | — | 有中文版（豆瓣書單註記，未逐本核） | Lupi〈Data Humanism〉宣言 ✅ | 11、12 | 併入第 11 篇；Lupi 宣言當「資訊圖表熱退潮」的一手證詞 |
| B25 | Meirelles《Design for Information》 | 2013 | 範例分析 | Kosara：「When I'm asked for a good book about visualization… I can now give a straight answer」 | 無 | 繁中書封有作者推薦 Cairo（本書無中譯） | Kosara 書評 ✅ | 15 | 延伸閱讀（Kosara 稱讚它用小示意圖解釋圖怎麼讀，可借給第 7 篇） |
| B26 | Lima《Visual Complexity》《The Book of Trees》《The Book of Circles》 | 2011／2014／2017 | 網絡圖・歷史圖錄 | OpenAlex 417（VC）；2024 新書《The New Designer》轉談設計倫理 | 已轉向 | 無 | — | — | 延伸閱讀（圖錄型，無可檢驗主張） |
| B27 | Neurath／ISOTYPE：《International Picture Language》(1936)、《From Hieroglyphics to Isotype》(遺稿，Hyphen 2010；Perpensa 重印) | 1936／2010 | 象形圖・方法論 | 圖示當資料單位的源頭；Isotype Revisited 研究計畫（Reading 大學） | Perpensa Press 重印（小幅更正） | 無 | Isotype Revisited 網站；Haroz 2015 實證（seg-B ✅）；Burns 2021 | 10 | **獨立一篇** |
| B28 | Tversky《Mind in Motion》 | 2019 | 概念圖・認知 | 唯一系統談「框、線、箭頭為什麼有意思」的大眾書；作者 h-index 75 | 作者 2026 Annual Review of Psychology 自傳回顧（CC-BY） | 無中譯（未找到） | Tversky 2011、Heiser & Tversky 2006（seg-D ✅） | 9 | 併入第 9 篇（論文比書更精準）；備選獨立篇 |
| B29 | McCloud《Understanding Comics》 | 1993 | 漫畫・多格敘事 | data comics 研究的理論來源（Bach 2017 引作參考文獻 6） | — | 有中譯（舊版，未逐本核） | Bach 2017、2018 data comics（✅ 摘要） | 12 | 併入第 12 篇 |
| B30 | Roam《The Back of the Napkin》 | 2008 | 概念圖・商業 | OpenAlex 187；6×6 視覺思考框架 | 有 2013 擴充版 | 有中譯（未逐本核） | — | 9 | 延伸閱讀（作者主張、無實證） |
| B31 | D'Ignazio & Klein《Data Feminism》；Klein 等《Data by Design》 | 2020；2026-10 | 批判視角 | OpenAlex 2,171（DF）；兩本 MIT Press 開放取用 | 2026 新書 | 無 | 全文 OA | 8、11 | 延伸閱讀（「誰被畫進圖裡」的角度，系列主軸用不上） |
| B32 | Bremer《ChART》；Bremer & Wu《Data Sketches》 | 2025／2021 | 創意資料視覺化 | 2025 書評「amazing」 | 2025 | 無 | 書評 | 11 | 延伸閱讀 |
| B33 | Cotgreave 等《Dashboards That Deliver》 | 2025 | 儀表板流程 | Nightingale 2025 書評「tour de force」 | 2025 | 無 | 書評 | — | 不收（儀表板不在系列範圍） |
| B34 | Healy《Data Visualization: A Practical Introduction》 | 2018；2 版 2026 | 程式工具 | Wilke 推薦 ggplot2 入門 | 2 版 2026 | 無 | 作者部落格 | 16 | 不收（工具書） |
| J1 | 木村博之《インフォグラフィックス》 | 2010 | 日本資訊圖表 | 作者 1995 Malofiej 金賞、SND 審查；韓譯 2014、中譯有（TUBE 官網記載）；作者文章收進小學四年級國語課本（2020–2028） | 無新版 | 日→中有 | 出版社目錄 ✅ | 15 | 併入第 15 篇 |
| J2 | 櫻田潤《インフォグラフィック制作ガイド》 | 2024-03 | 日本資訊圖表・流程 | 定義「インフォグラフィックとは〈情報の関係〉を示すもの」；含排程、報價、查資料 | 2024 新書 | 無 | 版元ドットコム目錄 ✅ | 15 | 併入第 15 篇（日本工作流程的一手材料） |
| J3 | 日本商業図解書群（日高《なんでも図解》2020、松田《図解思考》2024、前田《図解化大全》2025、伊藤《図解デザインの教科書》2026、久恒 2024） | 2020–2026 | 概念圖解・簡報 | 日本書榜前五；書型以「丸と線」「型」教學 | 皆 2020+ | 少數有繁中（未逐本核） | 書榜摘要 ✅ | 9、15 | 第 15 篇用一段描述「日本図解書的共同教法」；不單獨導讀 |
| J4 | 木暮太一（說明力書群） | 2016–2024 | 口語說明 | 任務指定要查；實際是「說明／言語化」書，不是圖解書 | — | — | 出版社頁 ✅ | — | **排除**（範圍不符） |
| T1 | RE:LAB《人人都能上手的資訊圖表設計術》 | 2017 時報 | 台灣資訊圖表・流程 | 台灣第一家資訊圖表公司（2011）；書衣附設計流程圖 | 無新版 | 原生繁中 | TeSA 摘錄 ✅；站內 relab-method.md | 15 | 併入第 15 篇 |
| T2 | RE:LAB《臺灣數據百閱》 | 2019 | 台灣數據圖 | 100 組數據、雙面書封（50 件變好／50 件變壞） | — | 原生繁中 | 聯合報倡議家報導 ✅ | 12 | 併入第 12 篇當範例 |
| C1 | 陳為等《數據可視化》 | 2013（電子工業） | 中國教科書 | 浙大教材，豆瓣 8.4；知乎／澎湃書單稱「中文教材必讀」 | 有後續版次（未核） | 簡中原生 | 豆瓣書目 ✅ | — | 延伸閱讀（研究教科書，跟系列讀者距離遠） |
| C2 | 王紹強《Playful Data：信息圖與數據可視化》 | 2018（sandu） | 圖錄 | 豆瓣 8.5；2026 短評「並不覺得視覺表達有效傳遞了信息。更多是好看」 | — | 簡中 | 豆瓣 ✅ | — | 不收（圖錄） |
| K1 | 김묘영《좋아 보이는 것들의 비밀, 인포그래픽》 | 2014 | 韓國資訊圖表 | 韓國第一家資訊圖表公司代表；含 5 位業界訪談 | — | 無 | 出版社頁 ✅ | 15 | 第 15 篇可一句帶過（韓國也有同型工作室，流程相近） |
| K2 | 뉴스젤리《데이터가 한눈에 보이는 시각화》 | 2020 | 韓國數據圖 | 資料新聞新創 Newsjelly 出品 | — | 無 | 出版社頁 ✅ | — | 不收 |

## 4. 每本「值不值得一本一篇」的判斷（book-guide-contract 三問）

只列建議獨立的六本與兩本備選。

### B1 Tufte VDQI（含 Envisioning、Visual Explanations）
- **核心主張**：圖表優秀＝「gives to the viewer the greatest number of ideas in the shortest time with the least ink in the smallest space」；刪非資料墨水、拒絕 chartjunk、用 lie factor 量扭曲。
- **後來研究修正了什麼**（細節在 seg-B §3.1）：Bateman 2010 裝飾圖記憶更好、Skau 2015 動到編碼才會壞、Syeda 等重做不穩；Franconeri 2021 綜述「only mixed evidence」。Wilke 把 VDQI 放進「歷史文獻」並寫「numerous recommendations that have not stood the test of time. In particular, it recommends an excessively minimalistic plot design」。
- **被批評的章**：Visual Explanations 的 Challenger 分析。Boisjoly 等（onlineethics.org）指出 Tufte 的散點圖「is fatally flawed by Tufte's own criteria. The vertical axis tracks the wrong effect, and the horizontal axis cites temperatures not available to the engineers」。Stanford CS448B 2025 把這篇反駁放在第一週讀物旁邊。
- **今天還值不值得讀**：值得。lie factor、small multiples、data density 仍是編輯部共識；只是「最少墨水」要改讀成「不要動到編碼的裝飾才無害」。晚期作品《Seeing with Fresh Eyes》被 Lisa Charlotte Muth（Datawrapper）打 1/5，可當「大師也會過時」的註腳。
- **讀者帶走**：分辨「扭曲資料的裝飾」與「不碰編碼的裝飾」，前者刪，後者看目標再決定。

### B6 Bertin《Semiology of Graphics》（Munzner 當現代版）
- **核心主張**：圖形是一套符號系統，七個視覺變數各有能表達的資料層級（相等、順序、量）。
- **後來修正**：Cleveland & McGill 1984、Heer & Bostock 2010 用實驗排出通道精確度（Bertin 沒做實驗）；Munzner 的 expressiveness／effectiveness 把它變成規則。Ziemkiewicz & Kosara 2010〈Beyond Bertin〉批評「variable-encoding model」忽略讀者的詮釋與隱喻。2019 ICA 論文批評它「build an 'efficiency' of communication at the expense of precision」。
- **今天還值不值得讀**：原書厚且難，讀者不必讀完；但「視覺變數」是第 2、5 篇與 agent skill 的共同語彙，值得一篇把概念講清楚。
- **讀者帶走**：拿到一份資料，先問每欄是類別、順序還是數量，再對到能表達它的變數。

### B11 Knaflic《Storytelling with Data》
- **核心主張**：先弄清楚誰、要他做什麼 → 選對圖 → 去雜訊 → 聚焦 → 講故事。
- **後來修正**：Ajani 2021（Knaflic 是共同作者）：只去雜訊不提高回憶與結論；去雜訊＋聚焦才提高（2.96 倍）。也就是書裡六課中，「去雜訊」單獨無效。
- **今天還值不值得讀**：值得，台灣讀者最可能已經讀過（繁中修訂版 2020），寫導讀能修正一個廣傳的誤解。
- **讀者帶走**：改圖時先加「聚焦」（結論標題、強調色、標註），去雜訊排第二。

### B14 Cairo《How Charts Lie》（含 Functional Art、Truthful Art）
- **核心主張**：圖表會因資料錯、資料不足、隱藏不確定性、暗示錯誤模式而說謊；讀者要學會讀。
- **後來修正**：Lisnic 等 2023（CHI，9,958 則含圖 COVID 推文）：「violations of visualization design guidelines are not the dominant way people mislead with charts」，只約 12% 違反設計規範，而且在陰謀論推文與中立推文中比例差不多；真正的誤導是對「well-designed charts」的顯著特徵加上錯誤解讀（作者稱 vulnerable visualizations）。這支持 Cairo 書中「資料與推論」那幾章，削弱大家對「截斷座標」那類視覺把戲的過度關注。
- **今天還值不值得讀**：值得，三本都有或部分有繁中，《圖表會說謊》是給一般讀者最容易入口的一本。
- **讀者帶走**：檢查一張圖時，先問「沒畫出來的脈絡是什麼」，再看座標軸。做圖的人：替可能被誤讀的顯著特徵加註解。

### B27 Neurath／ISOTYPE
- **核心主張**：用可數的重複圖示表示數量，「words divide, pictures unite」，讓非專業大眾看懂統計。
- **後來修正**：Haroz 2015：圖示當資料單位（可數）不傷讀取、還幫記憶；當裝飾則分心。風險溝通的 icon array 研究（seg-B §3.3）延續這條線。
- **對口號的批評**：Nikolow（2011／2013，Wittgenstein 學會論文集，🟡 摘要）指出「words divide, pictures unite」這句「has been extensively quoted in the recent image, media and communication studies to claim the superiority of pictorial languages over verbal languages」，但放回 1920–40 年代脈絡，Neurath 的圖表是要引發討論，不是取代文字。可讀一手材料：Burke 2009〈Isotype: representing social facts pictorially〉（Reading 大學 CentAUR OA：https://centaur.reading.ac.uk/16340/1/IDJ-Burke2010.pdf）。
- **今天還值不值得讀**：書本身難買難讀（遺稿、史料），但 ISOTYPE 是懶人包象形圖的祖先，台灣讀者常做圖示陣列卻不知道規則（一個圖示＝固定數量、不縮放圖示大小）。
- **讀者帶走**：要用圖示表示數量，就讓圖示重複而不是放大。

### B23 McCandless《Information is Beautiful》（被批評案例）
- **核心主張**：好看的資訊圖能讓人想看、看見關係。
- **批評**：Few 2015：「More than anyone else working in data visualization today, McCandless has influenced people to design data visualizations in ways that are eye-catching but difficult to read and often inaccurate」；Lupi 2017：「We've reached peak infographics」「the false claim that a couple of pictograms and a few big numbers have the innate power to 'simplify complexity'」。
- **另一面**：Bateman 2010、Borkin 2013 顯示好看的圖記憶較好（seg-B）；系列第 1 篇「被點開、被記住、被看懂是三件事」正好需要這本當案例。
- **今天還值不值得讀**：當案例值得；當教科書不值得。這一篇負責系列的倖存者偏誤：一種曾經紅極一時、後來被專業社群集體反彈的作法。
- **讀者帶走**：判斷一張漂亮的圖是在換取「被點開」還是犧牲了「被看懂」。

### 備選
- **B19 Alan Smith《How Charts Work》**：2022，繁中、日譯都有，是 FT 規範的原典；但它本身就是編輯部規範，第 8 篇已經在核對 FT 規則，獨立一篇會重疊。若讀者回饋想要「近年一本書」再開。
- **B28 Tversky《Mind in Motion》**：概念圖唯一的認知科學大眾書，但書中主張多半來自作者自己的論文，第 9 篇直接引論文更精準。

## 5. 覆蓋矩陣

| 維度 | 值 | 建議獨立篇 | 併入／延伸 | 缺口 |
|---|---|---|---|---|
| 類型 | 數據圖 | Tufte、Bertin、Knaflic、Cairo | Wilke、Few、Wong、Smith、Kosslyn | — |
| | 概念圖解 | — | Tversky、Roam、日本図解書 | **獨立篇沒有概念圖的書**（備選 Tversky） |
| | 解說影片 | — | （無專書；Mayer 屬論文） | 母群裡沒有「解說影片畫面設計」的專書，影片走論文路線（第 13 篇） |
| | 插畫與主視覺 | McCandless | Lupi、Bremer | — |
| | 方法論 | Bertin、Neurath | Munzner、Kirk | — |
| 時代 | 經典 <2000 | Tufte、Bertin、Neurath | Cleveland、McCloud | — |
| | 中期 2000–2019 | Knaflic、Cairo、McCandless | Few、Wong、Kosslyn、Munzner、Wilke | — |
| | 近年 2020+ | — | Smith 2022、Kirk 3 版 2024、Yau 2 版 2024、櫻田 2024、Healy 2 版 2026 | **獨立篇沒有 2020+ 的書**；補救：每篇導讀都必須有 2024+ 的研究修正段（已排入）；備選 Smith |
| 地區語言 | 英語圈 | 五本 | 多數 | — |
| | 歐陸 | Bertin（法）、Neurath（奧） | — | — |
| | 台灣 | — | RE:LAB 兩本 | 沒有夠格「一本一篇」的台灣書（無可檢驗主張、無後續研究） |
| | 日本 | — | 木村、櫻田、図解書群 | 同上；日本書以「型」教學為主 |
| | 韓國 | — | 김묘영 | 只找到書目，未讀正文 |
| | 中國 | — | 陳為教材 | 只有研究教材與譯本，沒有實務專書 |
| 證據取向 | 實證 | （無一本書本身是實證研究） | Ware、Cleveland 最接近 | 結構性：書都是作者主張，實證全靠導讀的「後來研究」段 |
| | 實務規範 | Knaflic | Wong、Smith | — |
| | 作者主張 | Tufte、Bertin、Cairo、Neurath、McCandless | — | — |
| 生命週期 | 被批評／退潮 | McCandless（peak infographics）、Tufte Challenger 章、《Seeing with Fresh Eyes》 | Wong（Few 批）、Few 本人停更（部落格最後 2021） | — |

## 6. 衝突與未解

1. **Tufte 是經典還是歷史**：CS448B 2025 仍列為第一本指定書；Wilke 列入「Historical texts」並說很多建議「not stood the test of time」。兩邊都是一手；導讀要並陳。
2. **McCandless 的評價**：Few 認為他是職場「eye-candy」壓力的來源；Lupi 認為第一波資訊圖表熱雖膚淺，但「successful in making others more familiar with new terms and visual languages」；2025 JAC 書評仍推薦當靈感來源。不選邊。
3. **規則要不要附理由**：Few 批 Wong「rarely helps her readers understand why」；但站內 skill 的 references 也大量是「做／不做」清單。這個衝突是第 18、20 篇的素材，不是要在這裡解決。
4. **書籍引用數**：OpenAlex 對書籍嚴重低估（VDQI 1,082 vs 百度百科轉述 >13,000，後者未核來源），不拿引用數排名次。

## 7. 五關自查

| 關 | 結果 |
|---|---|
| 1 一手來源 | 母群來源（課綱、Wilke 書目、日本書榜、出版社頁）✅ 讀全文或書目頁。批評與修正：Boisjoly 反駁 ✅（讀到論點段，全文 68k 字只讀前 5k，三點批評完整）、Few 兩篇 ✅、Kosara ✅、Lupi 宣言 ✅（前四分之一，核心論點完整）、Yau ✅、Lisnic 2023 PDF ✅（關鍵段與 12% 數字）。**書本正文**：只有 Wilke 線上全文 ✅；其他書本身 🟡（目錄、樣章、課綱指定章、站內既有轉引）。寫導讀時要回頭讀原書，這是寫作階段的工作，不是選書階段 |
| 2 證據類型 | 已分：書全是作者主張；修正段落引的是實證（Ajani、Haroz、Lisnic、Bateman/Skau）或批評（Boisjoly、Few、Lupi） |
| 3 時效 | 每本建議獨立篇都有 2020+ 的修正或近況：Tufte（Syeda 等重做、Muth 2021 書評、CS448B 2025）、Bertin（Harvey 2019、SIGGRAPH 2025 Munzner 課）、Knaflic（Ajani 2021、2025 新書）、Cairo（Lisnic 2023）、Neurath（Burns 2021、2025 icon array，見 seg-B）、McCandless（2025 JAC 書評）。**例外**：Bertin 沒有 2024+ 的實證修正，只有 2025 課程沿用 |
| 4 反證 | 主動找了每本的批評：Tufte（Wilke、Boisjoly、Muth）、Bertin（Beyond Bertin、ICA 2019）、Knaflic（Ajani 去雜訊無效）、Cairo（Lisnic；Art of Insight 無核心主張）、McCandless（Few、Lupi）、Wong（Few）。Neurath（Nikolow 批評口號被誤用來主張「圖勝過文字」；Haroz 是支持＋限縮）|
| 5 飽和 | 英文書單、課綱、日文書榜、繁中書店、簡中豆瓣知乎、韓文書店各掃一輪；第二組關鍵字（"2026 new book"、"図解デザイン"、"인포그래픽 책"）帶出的新書都已列入或排除。未做：Goodreads 分類榜（登入牆，改用多個業界書單交叉）、誠品書榜（未搜到可用頁）、Harvard／UW 課綱（CS448B 已足以代表研究型課綱；Munzner 本人課程投影片在 seg-D） |

## 8. 建議收錄

系列已有 21 篇主題篇。書籍導讀建議做成**插在對應主題篇之後的六篇延伸篇**，每篇照 book-guide-contract（作者命題 → 論點與例子 → 書怎麼說 → 後來研究修正 → 今天還值不值得讀 → 回答系列問題 → 讀者今晚能做的事）。標題寫內容，不寫「導讀 N」。

| 優先 | 書 | 聚焦問題 | 讀者讀完能做什麼 | 建議位置 |
|---|---|---|---|---|
| 1 | Knaflic《Storytelling with Data》 | 台灣最多人讀過的圖表書，「去雜訊」真的有用嗎？ | 改圖時先加結論標題、強調色、標註，再去雜訊 | 第 4 篇（聚焦勝過去雜訊）之後 |
| 2 | Tufte《The Visual Display of Quantitative Information》（含 Challenger 章） | 「墨水越少越好」哪些仍成立、哪些被推翻？ | 分辨會扭曲編碼的裝飾與無害裝飾；用 lie factor 檢查面積與長度 | 第 4 篇之後（與 Knaflic 篇相鄰，兩篇互相對照） |
| 3 | Cairo《How Charts Lie》（含 Functional／Truthful Art） | 圖表誤導人，主要靠視覺把戲還是靠沒畫出來的脈絡？ | 讀圖先找缺的脈絡；做圖替容易被誤讀的高峰低谷加註解 | 第 3 篇（圓餅、3D、面積）之後 |
| 4 | Bertin《Semiology of Graphics》 | 「視覺變數」是什麼，為什麼後來的研究要替它排名？ | 拿到資料先分類別／順序／數量，再選能表達它的變數 | 第 2 篇（先寫判斷再選形式）之後 |
| 5 | Neurath《International Picture Language》／ISOTYPE | 懶人包裡的圖示陣列，規則從哪來？ | 用重複圖示表數量，一個圖示固定代表一個量，不縮放圖示 | 第 10 篇（圖示與象形圖）之後 |
| 6 | McCandless《Information is Beautiful》 | 2010 年代紅極一時的資訊圖表，為什麼被專業社群反彈？ | 判斷一張漂亮的圖是在換「被點開」還是犧牲「被看懂」 | 第 11 篇（插畫、隱喻與主視覺）之後；呼應第 1 篇 |

併入主題篇（不獨立）：
- 第 2 篇：Munzner（what-why-how）、Wilke（依訊息而非資料型態分類圖）、Cleveland、Smith《How Charts Work》（FT Visual Vocabulary 原典，繁中《金融時報首席專家的資料視覺化聖經》）。
- 第 8 篇：Wong（附 Few 的批評）、Kosslyn、Smith、Yau 那句「dismissed it as garbage」。
- 第 9 篇：Tversky《Mind in Motion》、Roam 一句帶過。
- 第 12 篇：McCloud（經 Bach 的 data comics 研究）、RE:LAB《臺灣數據百閱》當範例。
- 第 15 篇：RE:LAB 2017、木村博之 2010、櫻田潤 2024、日本図解書共同教法、韓國김묘영 一句。
- 第 18／20 篇：Wilke ugly／bad／wrong 三分法（對應 skill 的錯誤等級）；Few 批 Wong「只給規則不給理由」（對應 skill 規則要附原因）。

只列延伸閱讀：Envisioning Information、Beautiful Evidence、Ware、Few 三本、Schwabish、Kirk 3 版、Yau 2 版、Meirelles、Lima、Dear Data、Cairo《The Art of Insight》、Data Feminism、Data by Design、Bremer、陳為教材。

排除：Dashboards That Deliver、Healy（範圍或工具書）、Playful Data（圖錄）、木暮太一（說明力書，非圖解）、뉴스젤리。

偏誤聲明（寫進系列總覽或書籍篇開頭）：獨立篇全是英語圈與歐陸、2019 年以前的書；台日韓中的書以「流程與型」為主，沒有可檢驗主張與後續研究，所以併入第 15 篇；書本身都是作者主張，每篇的實證來自「後來研究」段。

## 9. toolDegradation 紀錄

- Groundlane `web_search`：多次回報 `tavily unavailable`、`brave unavailable`，自動改走 exa／brave 單源，結果可用，未降級到下一層。
- Groundlane `web_fetch`：`dl.acm.org/doi/fullHtml/10.1145/3544548.3580910` 回 `UPSTREAM_ERROR browser-challenge`；改抓作者實驗室頁 `vdl.sci.utah.edu`（✅）與 `sci.utah.edu/~vdl/papers/2023_chi_misleading.pdf`（curl＋pdftotext ✅）。
- `annualreviews.org` Tversky 2026：只拿到摘要（全文 JS 載入），內容為自傳回顧，與選書無關，未再追。
- OpenAlex API：第一次帶 `select` 參數回空，改 `filter=title.search` 成功；無 API key 共用額度。
- 未使用：Keenable、You.com、雲端 MCP、內建 WebFetch（Groundlane 足夠）。

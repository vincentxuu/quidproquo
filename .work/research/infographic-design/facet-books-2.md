# 面向：書籍第二輪（第一輪沒涵蓋的書類）

研究日期：2026-12-10。延續 `facet-books.md`（第一輪約 40 本資料視覺化核心書，本檔不重做）。判斷標準照 `.agents/skills/post/references/book-guide-contract.md`：每本要能說出核心主張、後來研究修正了什麼、今天還值不值得讀，才可「一本一篇」。
已有研究可直接沿用、本檔不重讀：Mayer 2024 回顧與 Cromley & Chen 2025 統合分析（`seg-C` §C5、`facet-essays-videos`）、Alley 團隊三份實驗與 Farkas、Doumont 反駁 Tufte（`new-scrolly-slides-tools` B 段）、Gigerenzer 2005 降雨機率（`new-maps-uncertainty` U-24）、太田幸夫非常口史料（`facet-world-asia` P2）、佐藤雅彦 2018 講稿（`facet-essays-videos`）、杉浦康平時間地圖（`facet-world-asia` C22）。

## 1. 子題清單

1. 學習科學與認知：多媒體學習、認知負荷、雙碼理論的書。
2. 簡報與溝通：簡報設計、結構化寫作。
3. 統計溝通與誤導：大眾統計素養書、風險溝通。
4. 資訊設計／資訊建築：學科定義、圖示語言學。
5. 字體與版面：西文經典、中文字體書。
6. 視覺思考與圖解：Arnheim、圖像引導、視覺筆記。
7. 中日韓代表書。
8. 2020 年後新書（≥5 本）。
9. 覆蓋矩陣、偏誤、建議收錄（含系列位置）。

## 2. 母群來源（掃了什麼）

| 來源 | 類型 | 讀取 | 帶出的書 |
|---|---|---|---|
| 天瓏、博客來、三民、誠品、Readmoo、全國新書資訊網 | 台灣書店／書目 | ✅ 書目頁 | 各書繁中譯本、出版年、譯者（見 §3） |
| Cambridge、Wiley、Springer、Routledge、MIT Press 書目／目錄 PDF | 出版社頁 | ✅ 書目＋目錄 | Mayer 3 版、Clark & Mayer 5 版、Sweller 等、Black 等、Jacobson 目錄 |
| 豆瓣書單「信息设计」(2011–2024 更新)、豆瓣書目 | 中國書單 | ✅ 書單頁 | Meirelles、Hil & Lachenmeier、Rendgen；簡中教材群 |
| 中國出版社／館配頁 | 中國書目 | ✅ | 鍾周 2022、鄭朝 2022、劉曉翔 2023、Mayer 簡中 2025 |
| 教保文庫、서울도서관、교보ebook | 韓國書店 | 🟡 書目頁 | 전익진 2024、윤지혜 2023、오혜윤 2024 |
| 版元ドットコム、CiNii、researchmap、中公、鹿島、左右社 | 日本書目 | ✅ | 太田幸夫書目、杉浦 2014、佐藤雅彦 2017／2025 |
| Calling Bullshit 課程網站（UW INFO 270） | 課綱 | ✅ 摘要 | Bergstrom & West 課程與工具文 |
| 「懶惰的權利」字型書單（2024-04，2024-12 更新） | 台灣書單 | 🟡 摘要 | 字型散步 Next、字誌、漫畫歐文字體 |
| Nightingale／Questions in Dataviz／Baryon／Res Rhetorica／Leonardo／PhilPapers 書評 | 書評 | 🟡 摘要（Eye 全文 ✅） | 2020+ 新書群 |

## 3. 候選總表

讀取程度欄：本檔對「書本身」幾乎只讀到書目、目錄、出版社文案與書評；書的正文只有 Spiekermann 4 版（CC 授權 PDF，未讀全文，只確認可取得）與 Horn 在 Jacobson 書中的一章（PDF 片段）可公開取得。下表「一手材料」欄列「之後寫導讀能讀到什麼」。

### 3.1 學習科學與認知

| # | 書 | 年份／版本 | 2024+ 近況 | 繁中 | 一手材料 | 建議 |
|---|---|---|---|---|---|---|
| L1 | Mayer《Multimedia Learning》 | 2001；3 版 2020（Cambridge，15 原則、200+ 實驗） | 作者 2024 自寫回顧（OA）；Cromley & Chen 2025 統合分析只收 Mayer 自己 92 篇；簡中 3 版 2025-11（華東師大，盛群力等譯） | 無繁中；博客來有售簡中 | Mayer 2024 Educ Psych Rev 全文 ✅（核心三假設：dual channels、limited capacity、active processing）；Noetel 等 2021 RER 後後設分析 29 篇回顧 🟡 摘要 | **獨立一篇** |
| L2 | Clark & Mayer《e-Learning and the Science of Instruction》 | 2003；5 版 2023-12（Wiley 512 頁） | 5 版即近況 | 無 | O'Reilly 目錄 ✅ | 併入 L1 篇（L1 的實務版；一句帶過有新版） |
| L3 | Sweller, Ayres & Kalyuga《Cognitive Load Theory》 | 2011（Springer） | 無新版 | 無 | de Jong 2010（Instr Sci，被引 1,180）批評測量與理論 🟡 摘要；Kalyuga 2011「germane load 與 intrinsic 難以區分」🟡 摘要 | 併入 L1 篇（Mayer 理論的地基與它的爭議） |
| L4 | Paivio《Mental Representations》(1986)／《Mind and Its Evolution》(2007) | 1971 起 | 無 | 無 | Mayer 2024 明說 CTML 建在 Paivio 1986 之上 ✅；Paivio 2013 回應 Kousta 批評 🟡 | 併入 L1 篇一段（「圖文雙通道」的來源） |
| L5 | Kahneman | — | — | — | — | 依任務排除 |

### 3.2 簡報與溝通

| # | 書 | 年份／版本 | 2024+ 近況 | 繁中 | 一手材料 | 建議 |
|---|---|---|---|---|---|---|
| P1 | Reynolds《Presentation Zen》 | 2008；2 版 2012；3 版 2019（New Riders） | 簡中 3 版 2020（電子工業）、2024-10（機械工業）；日譯 3 版 2021 | 《簡報禪》悅知 2012（2 版，張國儀）；另有《簡報美學》電子書（版次未核） | 出版社目錄 ✅；三原則「節制、簡單、自然」 | **獨立一篇**（台灣職場最多人讀過的簡報書；要配 Alley/Garner、Baker 2018 的證據） |
| P2 | Duarte《slide:ology》《Resonate》《DataStory》 | 2008／2010／2019 | — | slide:ology 歐萊禮 2011（已絕版，Jedi 譯）；Resonate 商周 2020；DataStory 商周 2021 | 譯者序（Jedi 部落格）✅：「本書反映著簡報設計業界的流行趨勢……偶爾也產生了些包袱」（2008 手寫風格） | 備選獨立（DataStory 一本）；否則併入 P1 篇當對照 |
| P3 | Doumont《Trees, Maps, and Theorems》 | 2009（Principiae，自出版） | 無新版 | 無 | 書評：TUG、Leijten 2009 JoWR、Wheeler 2016 🟡：「persists in the same minimalist ideal as Tufte」；作者對 Tufte 的反駁已在 new-scrolly ✅ | 併入第 20 篇（Doumont 已是反方主角） |
| P4 | Alley《The Craft of Scientific Presentations》 | 2003；2 版 2013 | 無 3 版（作者 2023 出《Craft of Scientific Film》） | 無 | Springer 頁 ✅（365k 次存取）；實驗已在 new-scrolly ✅ | 併入第 19 篇（書是 assertion–evidence 的原典） |
| P5 | Minto《The Minto Pyramid Principle》 | 1973 起；繁中經濟新潮社 2007 | 2026-03 PsychArchives 預註冊研究自陳「its effectiveness has not been examined in controlled empirical studies」✅（摘要） | 《金字塔原理》經濟新潮社 2007；博客來 2024、2026 書評抱怨譯文難讀 ✅ | Cornelis 2011（格羅寧根大學 7 個小研究）✅ 摘要：「room for nuancing」；Cornelis 指書目最新只到 1980 | **獨立一篇**（結論先行的原典；有「沒實驗」與「有人開始做實驗」兩面） |

### 3.3 統計溝通與誤導

| # | 書 | 年份／版本 | 2024+ 近況 | 繁中 | 一手材料 | 建議 |
|---|---|---|---|---|---|---|
| S1 | Huff《How to Lie with Statistics》 | 1954 | 仍在印；Bill Gates 2015 推薦 | 《別讓統計數字騙了你》天下文化 2005（鄭惟厚譯，合併兩書） | Reinhart 2014〈Huff and puff〉（Significance）與作者整理的菸草檔案頁 ✅：菸草業委託《How to Lie with Smoking Statistics》，1968-01 前已付 9,000 美元，書未出版；Proctor 2011、Gelman（CHANCE）記 Huff 1965 年在國會作證嘲弄吸菸致癌研究 ✅；Steele 2005 Stat Sci「fifty years」🟡 | **獨立一篇**（第六章象形圖「說兩倍、腦中八倍」是面積誤導的原典；作者爭議是系列的倖存者偏誤案例） |
| S2 | Rosling 等《Factfulness》 | 2018 | Gapminder 持續；Bill Gates 2021 仍推薦 | 《真確》先覺 2018（林力敏）；出版社稱台灣破十萬冊（文案，未核） | 批評：Berggren 2018「One-Sided Worldview」🟡、Goerwitz 2019 Numeracy 書評 🟡、Cardini 2022「Rosling's fallacy」（生物多樣性）🟡 | **獨立一篇**（接第 61 篇 Rosling 氣泡圖：圖從演講搬到書，主張變成「世界變好」，批評集中在選什麼指標） |
| S3 | Wainer《Visual Revelations》(1997)、《Graphic Discovery》(2005)、《Picturing the Uncertain World》(2009) | 1997–2009 | 無；作者 CHANCE 專欄持續 | 無 | Wilkinson 2009 JASIST 書評、informationr 書評 🟡 | 併入第 32／33 篇；延伸閱讀 |
| S4 | Spiegelhalter《The Art of Statistics》(2019)、《The Art of Uncertainty》(2024) | 2019；2024 | 後者《經濟學人》2024 年度好書（出版社文案） | 《統計的藝術》經濟新潮社 2021；《世界，本來就不可預測》堡壘 2026-10 | 出版社頁 ✅；Winton 風險溝通中心研究（在 new-maps-uncertainty 已引） | **獨立一篇**（以 2024 新書為主，2019 為輔：機率與不確定性怎麼寫成讀者讀得對的數字與圖） |
| S5 | Bergstrom & West《Calling Bullshit》 | 2020 | UW 課程 2023 仍開；West & Bergstrom 2022 Numeracy 導論 | 《數據的假象》天下雜誌 2022 | 課程網站工具文（misleading axes）✅ | 備選獨立；否則併入第 13 篇（Cairo）或第 23 篇 |
| S6 | Gigerenzer《Risk Savvy》 | 2014 | 作者 2021 研究兒童貝氏直覺；圖示陣列 2024 有高估研究（Acta Psych 2024）🟡 | 《機率陷阱》商周 2015 | 反證：Pighin 等 2016 MDM「Natural Frequencies Do Not Foster Public Understanding」🟡 摘要：自然頻率頂多幫到五分之一樣本，唯一大效果的研究是計分假象 | **獨立一篇**（自然頻率與圖示陣列的原典；有直接反證） |

### 3.4 資訊設計／資訊建築

| # | 書 | 年份 | 近況 | 繁中 | 一手材料 | 建議 |
|---|---|---|---|---|---|---|
| D1 | Wurman《Information Anxiety》 | 1989；IA2 2000 | 作者 1976 提出 information architect；LATCH（五種組織資訊方式：位置、字母、時間、類別、連續量） | 《資訊焦慮》時報 1994（張美惠，絕版） | Wurman 2012 Scenario 訪談 ✅ 摘要；InfoVis wiki LATCH ✅ | **獨立一篇**（LATCH 是懶人包、長圖排序的可操作工具；無實證，但可拿第 52 篇的排序研究檢驗） |
| D2 | Horn《Visual Language》 | 1998（自出版） | 無 | 無 | 書評：Nuessel 1999、Lewis 2000 IDJ、Pauwels 2004 🟡；Horn 在 Jacobson 書的章節 PDF 片段 ✅（定義：「the art and science of preparing information so that it can be used by human beings with efficiency and effectiveness」） | 併入第 36 篇（框線箭頭） |
| D3 | Jacobson 編《Information Design》 | 1999（MIT） | 無 | 無 | 目錄 PDF ✅（Wurman 序、Horn、Dervin、Passini） | 延伸閱讀 |
| D4 | Black, Luna, Lund & Walker 編《Information Design: Research and Practice》 | 2017（Routledge，766 頁，50 篇） | 學科「聖經」級參考書 | 無 | Eye 2017 書評全文 ✅：定義「Information design makes complex information clear with the needs of users in mind」；健康、導視各五篇；「I had anticipated there would be more words devoted to maps」；書評者自稱「design testing sceptic」，引 Kinross 談 Isotype 難以測試 | 併入第 43、44、50、51 篇當查證來源；不獨立（論文集，無單一主張） |
| D5 | Kinross〈The Rhetoric of Neutrality〉 | 1985 Design Issues（論文） | — | — | 摘要 🟡 | 併入第 72 篇（宣言／主張怎麼讀）：「資訊設計是中立的」本身就是修辭 |
| D6 | Twyman〈A schema for the study of graphic language〉 | 1979（論文） | — | — | 摘要 ✅：配置方式（純線性、線性中斷、清單、分支、矩陣、非線性導向、非線性開放）× 符號方式（文字數字、圖＋文、圖、示意） | 併入第 36 或第 52 篇（是論文不是書；矩陣可直接當懶人包版型分類） |

### 3.5 字體與版面

| # | 書 | 年份／版本 | 2024+ | 繁中 | 一手材料 | 建議 |
|---|---|---|---|---|---|---|
| T1 | Bringhurst《The Elements of Typographic Style》 | 1992；4.0 版 2012 | 無新版（4.x 小改未核） | 《字體的技藝》網路與書 2021（陳中寬） | 繁中書目＋摘句 ✅：「字體排印的存在，是為了榮耀文字內容」 | 併入 T2 篇（當西文規範的代表） |
| T2 | Lupton《Thinking with Type》 | 2004；3 版 2024-03（新增阿拉伯、中、韓、日、印度文字） | 3 版即近況 | 《圖解字型思考指南》商周 2026-03（林庭如） | 書目＋目錄 ✅ | **獨立一篇**（含 Bringhurst 對照；3 版收入漢字，可問「西文排印規則搬到中文哪些不成立」） |
| T3 | Müller-Brockmann《Grid Systems in Graphic Design》 | 1981 | 簡中經典版 2022（上海人美） | 未找到繁中 | archive.org 掃描全文可得（版權狀態不明，不引用）；Laranjo 2020 批評 ✅ 摘要：書中說網格設計「constitutes the basis of democratic behaviour」，批評者稱其「mathematical, delusional and purist」；劉曉翔 2023 指出網格理論建立在西文字形上，漢字不能照搬 | 備選獨立；否則併入第 64 篇 |
| T4 | Spiekermann《Stop Stealing Sheep》 | 1993；4 版 2022 | **4 版 CC BY-ND 免費 PDF（Google Fonts）** | 無 | 全文可下載 ✅（未通讀） | 延伸閱讀（免費、好讀，放第 64 篇延伸） |
| T5 | 柯志杰、蘇煒翔《字型散步》／《字型散步 Next》 | 2014；Next（博客來頁 2025-09；文案稱距前作五年，初版年份待核） | 2025 版即近況 | 原生繁中（臉譜） | justfont 2014 出版緣起 ✅；書單推為中文字型入門首選 | **獨立一篇**（台灣原生、談交通指標字體的功能性，可接第 65 篇路標字體） |
| T6 | 小林章《字型之不思議》 | 日 2011；繁中臉譜 2013 | 繁中已絕版 | 有 | justfont 稱破萬本 ✅ | 延伸閱讀 |
| T7 | 中文排印群：劉曉翔《漢字網格與文本造型》(2023 上海人美)、錢浩《做字》(繁中 2024)、《Typography 字誌》1–6、郭斯恆《香港造字匠 2》(2023) | 2023–2024 | — | 部分 | 書目／書評 🟡 | 劉曉翔一本併入 T3 或第 64 篇（漢字網格）；其他延伸 |

### 3.6 視覺思考與圖解

| # | 書 | 年份 | 近況 | 中譯 | 一手材料 | 建議 |
|---|---|---|---|---|---|---|
| V1 | Arnheim《Visual Thinking》 | 1969 | 2025 仍有書評（土耳其） | 簡中《視覺思維》滕守堯譯（光明日報 1987；四川人民 1998、2019 紀念版）；繁中未找到 | 批評：Beardsley 1971 JAE、2012「theoretical (non)foundation」🟡 | 延伸閱讀（格式塔美學，可檢驗主張少） |
| V2 | Sibbet《Visual Meetings》 | 2010 | — | 未查到繁中 | Hautopp & Ørngreen 2018 回顧 ✅ 摘要：「there is a shortage of research in the field」；2013 IV 實驗 73 位經理人；JUCS 2011 實驗 N=145 假設「美觀的視覺呈現可能讓人高估合作價值」🟡；NTT 2022 グラフィックレコーディング實驗 🟡 | 併入 V3 篇 |
| V3 | Rohde《The Sketchnote Handbook》 | 2012 | — | 《直覺式塗鴉筆記》商周 2020（2 版，向名惠） | 實證多為小樣本：Yang 2021 博論 N=48、Aunhabundit & Lu 2024（台師大）N=200、越南軍醫 2026 N=180 🟡 摘要 | 備選獨立（含 Sibbet）：「畫筆記／畫會議」有沒有用？證據多半量自評與策略，不量理解 |
| V4 | Roam《The Back of the Napkin》 | — | — | — | 第一輪已列 | 第一輪已判延伸 |

### 3.7 中日韓

| # | 書 | 年份 | 一手材料 | 建議 |
|---|---|---|---|---|
| J5 | 佐藤雅彦《新しい分かり方》 | 2017（中公，60 多件作品＋隨筆；朝日、讀賣、日經書評） | 出版社頁 ✅；2018 講稿（已讀）；《作り方を作る》2025-06（橫濱美術館回顧展圖錄，左右社） | **獨立一篇**（無中譯；主張「分かるとうれしい」、讀者自己發現比被說明記得牢；講稿自稱做過視線與 MRI 測量但未公開，需當作者主張） |
| J6 | 杉浦康平《時間のヒダ、空間のシワ…［時間地図］の試み》 | 2014（鹿島，104 頁） | 出版社頁 ✅；無讀者研究 | 併入第 36 篇（或第 71 篇「扭曲空間表達關係」）例子；延伸 |
| J7 | 太田幸夫《ピクトグラム〈絵文字〉デザイン》(柏書房 1987，411 頁)、《ピクトグラムのおはなし》(日本規格協會 1995)、《安全安心のピクトグラム》(2016)、LoCoS (1973) | 1973–2016 | researchmap 書目 ✅；非常口史料已讀 | 併入第 44 篇（公共圖記號）；LoCoS 可當「發明一套圖像語言」失敗或小眾案例 |
| J8 | 渡辺克之《這樣你看得懂嗎？資訊設計 O 與 X》 | 繁中旗標 2020 | 書目 ✅ | 併入第 66 篇（日本図解書「O／X 對照」教法） |
| C3 | 中國教材群：鍾周等《信息可視化設計》(2022)、鄭朝《信息圖表與可視化設計》(北大 2022)；櫻田潤簡中《去日本上設計課 3》(2019，豆瓣 7.1) | 2019–2022 | 書目 ✅ | 延伸（中國原創以藝術院校教材為主，無可檢驗主張） |
| K3 | 韓國：윤지혜·최태원《시각화, 생각을 그리다》(2023，8 要素 16 公式)、전익진《실무에서 바로 통하는 데이터 시각화 노하우》(2024)、오혜윤《눈으로 읽는 진실》(2024 獨立出版) | 2023–2024 | 書目 🟡 | 延伸（職場實務書，形態與日本図解書相同） |
| TW | 劉奕酉《20 道資料視覺化難題全解析》(2021)、《高產出的本事》(2020) | 2020–2021 | 書目 ✅ | 延伸（台灣原創職場圖解書，作者主張；可在第 66 或 70 篇一句帶過） |

### 3.8 2020 年後新書

| # | 書 | 年份 | 為什麼重要 | 一手材料 | 建議 |
|---|---|---|---|---|---|
| N1 | Christiansen《Building Science Graphics》 | 2023（CRC） | 《Scientific American》資深圖表編輯；明說要補「illustrate explanatory diagrams」這塊，資料視覺化書不談的概念圖解；每章附「More to Explore」文獻 | Res Rhetorica 2026 書評 ✅ 摘要：「Scientists are expected to be able to create diagrams… But they are not routinely trained in how to do so」 | **獨立一篇**（第一輪結論「獨立篇沒有概念圖的書」，這本補上） |
| N2 | Hil & Lachenmeier《Visualizing Complexity》 | 2022（Birkhäuser，224 頁） | 80 個元素（25 圖表維度、40 視覺維度、15 結構維度）的模組化資訊設計；書評稱是 Bertin 視覺變數的更新版 | Baryon、Questions in Dataviz 書評 ✅ 摘要：缺點是「does not rank how effective each element is」、範例只用 10 列資料 | 併入第 7 篇（Bertin）當現代版；對 agent skill 的「元素清單」也有用（第 80 篇） |
| N3 | Lupton《Thinking with Type》3 版 | 2024 | 見 T2 | — | 見 T2 |
| N4 | Spiegelhalter《The Art of Uncertainty》 | 2024（繁中 2026-10） | 見 S4 | — | 見 S4 |
| N5 | Frankel《The Visual Elements—Design》 | 2024（U Chicago，186 頁） | MIT 科學攝影師寫給理工研究者的設計手冊 | Xhignesse 2024 書評 🟡：海報章好、簡報章「misguided」（叫讀者別用模板） | 延伸閱讀（第 19 篇） |
| N6 | Organ《Data Visualization for People of All Ages》 | 2024（CRC） | 依編碼通道（長度、面積、位置、顏色四章、角度、網絡）寫給中學生以上 | Res Rhetorica 2026 書評 🟡 | 延伸閱讀（第 5 篇） |
| N7 | 柯志杰、蘇煒翔《字型散步 Next》 | 2025 版 | 見 T5 | — | 見 T5 |
| N8 | Clark & Mayer 5 版 | 2023-12 | 見 L2 | — | 見 L2 |
| N9 | Gros《邊畫邊解決的視覺化溝通術》 | 繁中采實 2025-09（法國作者） | 8 種視覺化語言、8 項版面原則；圖像引導的繁中新書 | 書目 ✅ | 併入 V3 篇一句（作者主張） |
| N10 | Han Yu《Understanding Visuals in the Life Sciences》；Burrows 等《Drawing Analogies: Diagrams》；Gonstalla《Atlas of a Threatened Planet》 | 2025；2025；2024 | 科學圖像誤解、圖解理論、環境資訊圖集 | 書評摘要 🟡 | 延伸閱讀；Gonstalla 書評「feels dispassionate」可當第 45 篇資訊圖集的反例 |

**更正第一輪**：Schwabish《Better Data Visualizations》有繁中《資料視覺化圖表全書》（三采 2023-08，戴至中譯），`facet-books.md` B21 寫「無」。

## 4. 建議獨立的書：book-guide-contract 三問

### L1 Mayer《Multimedia Learning》（含 Clark & Mayer、Sweller、Paivio）
- **核心主張**：人用文字與圖兩條通道處理資訊，每條容量有限，學習要選取、組織、整合；所以多媒體設計要減少無關處理、管理必要處理、促進生成處理，得出 15 條原則。Mayer 2024 原文：「the core ideas have been constant—dual channels…, limited capacity…, and active processing」。
- **後來修正**：Cromley & Chen 2025 只統合 Mayer 自己 181 個研究，整體 g=0.37 且逐年下降，動畫、遊戲、模擬效果較不一致（已在 facet-essays-videos）；Noetel 等 2021 後後設分析 29 篇回顧、1,189 個研究，11 條原則有正效果，最大的是二語影片字幕、時空鄰近、提示（🟡 摘要）；modality 原則 2011 年兩組德國團隊重做失敗（ZfPP 兩篇，🟡 摘要）；redundancy 的方向與 Adesope & Nesbit 2012 相反（seg-C 已列）。認知負荷測量的批評：de Jong 2010（🟡）。
- **今天值不值得讀**：值得，是解說影片畫面（第 59 篇）唯一有系統實驗的原典；但要把 Mayer 自家效果量打折，並說明哪幾條獨立重做站得住。
- **讀者帶走**：做解說畫面時先做三件有獨立證據的事（圖文放一起、旁白與畫面同步、加提示），再考慮其他原則。

### P1 Reynolds《Presentation Zen》（P2 Duarte 當對照）
- **核心主張**：簡報不是講義；準備節制、設計簡單、呈現自然；用圖與故事取代條列。
- **後來修正**：書本身沒有實驗。能對照的證據：Garner & Alley 2013 句子標題＋圖 d≈0.8–0.9，但同團隊再測不顯著；Baker 2018 統合 48 個研究，用不用 PowerPoint 教學 g=0.067；Trypke 2023：有旁白時畫面放整段相同文字傷學習，短關鍵字無害（以上皆 new-scrolly ✅）。這些證據支持「拿掉逐字稿式條列」，不支持「全畫面照片＋一個字」。
- **今天值不值得讀**：值得寫，因為台灣職場普遍讀過（悅知 2012）；導讀的價值在把「禪」的美學主張和有證據的部分分開。
- **讀者帶走**：投影片上的字只留關鍵字與一句結論，全畫面照片只在它本身是證據時用。

### P5 Minto《金字塔原理》
- **核心主張**：先講結論，再用互斥、窮盡的分組支撐；寫作與思考都由上而下。
- **後來修正**：2026 預註冊研究明說此前沒有對照實驗；Cornelis 2011 七個小研究建議要修正、書目停在 1980（🟡）；繁中譯本被讀者批評難讀。
- **值不值得讀**：值得，系列第 18、19 篇（結論式標題、句子標題）的源頭就是這套「結論先行」；導讀可以讓讀者看見一個沒有實驗、卻被全業界照做的規則。
- **讀者帶走**：圖或投影片的標題寫結論句，但先檢查這個結論是否該先講（讀者會不會因此只看標題）。

### S1 Huff《How to Lie with Statistics》
- **核心主張**：統計可以用偏樣本、模糊平均、截斷座標、放大象形圖等手法誤導；讀者可用五個問題反問。
- **後來修正**：手法本身多數仍成立（截斷座標、象形圖面積是 Cairo 與 Lisnic 2023 的對照組）；Lisnic 2023 顯示社群上誤導多半不是靠這些視覺把戲。作者本人：菸草業出資寫《How to Lie with Smoking Statistics》，用「相關不等於因果」替菸草辯護（Reinhart 2014 ✅）。
- **值不值得讀**：值得，短、有繁中，且作者爭議本身就是一課：懷疑工具可以被拿來製造懷疑。
- **讀者帶走**：用面積或體積表示數量時，檢查「說兩倍、看起來八倍」；看到「相關不等於因果」時，也問說這句話的人想擋下什麼結論。

### S2 Rosling《真確》
- **核心主張**：人因十種直覺（二分、負面、直線、恐懼……）誤判世界；用數據能看見世界整體變好。
- **後來修正**：批評集中在選指標：Berggren 2018 說只挑變好的指標；Cardini 2022 說忽略生物多樣性；這些是作者主張之爭，不是數字造假（🟡）。
- **值不值得讀**：值得，接第 61 篇（氣泡圖演講觀眾是否看懂）；這篇談同一份資料寫成書後，主張靠什麼指標撐起來。
- **讀者帶走**：讀一張「世界在變好／變壞」的圖，先問它挑了哪個指標、沒挑哪個。

### S4 Spiegelhalter《世界，本來就不可預測》（含《統計的藝術》）
- **核心主張**：不確定性要說清楚來源與程度；機率可以用頻率、圖示說成一般人懂的話。
- **後來修正**：Winton 中心自己的實驗（new-maps-uncertainty）：沒有一種不確定性圖對所有人都最好；Mason 等 2024–2026 回顧說領域缺統一理論。
- **值不值得讀**：值得，兩本都有繁中，2026 新譯本；正好給第 32–34 篇一個讀者能買到的入口。
- **讀者帶走**：報機率時說清楚「一百人裡幾人」與參照群體。

### S6 Gigerenzer《機率陷阱》
- **核心主張**：用自然頻率（100 人中 8 人）取代條件機率，用圖示陣列呈現風險，一般人與醫師都能讀對。
- **後來修正**：Pighin、González、Savadori、Girotto 2016（MDM）重做後說自然頻率的好處只在少數人、原研究有計分假象（🟡 摘要）；Gigerenzer 團隊 McDowell、Galešić、Gigerenzer 2018 同刊回應：Pighin 的「50% 切分」計分把已知錯誤算成理解，重分析另外 21 題中 19 題不支持其結論（🟡 摘要，OA PDF 在 pure.mpg.de 可讀）；2024 研究發現圖示陣列在某些排列下讓人高估機率（🟡）；Gigerenzer 2005 降雨機率研究 ✅ 支持「要說清參照類別」。
- **值不值得讀**：值得，有直接反證，正好示範系列「規則有實驗、只是共識、還是作者主張」的問題。
- **讀者帶走**：風險數字一律附參照群體；圖示陣列把有事的圖示集中排，並測一次讀者會不會高估。

### D1 Wurman《資訊焦慮》
- **核心主張**：資訊焦慮來自「我們懂的」與「以為該懂的」之間的落差；資訊只有五種組織方式（位置、字母、時間、類別、連續量）。
- **後來修正**：LATCH 沒有實驗檢驗；但是資訊架構（IA）學科的起點，後來被網站導覽、卡片分類研究取代或吸收（需寫作時補一篇 IA 史料，現為 🟡）。
- **值不值得讀**：原書絕版、多談 1980 年代媒體，不必讀完；值得一篇是因為 LATCH 能直接用在懶人包與長圖排序。
- **讀者帶走**：排一串畫面前，先決定用五種方式的哪一種排，不混用。

### T2 Lupton《圖解字型思考指南》（Bringhurst《字體的技藝》對照）
- **核心主張**：字體排印是讓文字被讀的設計；從字母、文字、段落到網格的規則。
- **後來修正**：中文排印規則另有 W3C clreq（seg-C 已用）與劉曉翔的漢字網格；3 版補入漢字，但西文規則（行長 45–75 字元等）在中文要換算。
- **值不值得讀**：值得，2026 繁中新譯；導讀價值在列出「西文規則搬到中文哪些要改」。
- **讀者帶走**：做中文長圖時用 clreq 而不是西文行長規則，標點與中英混排照中文規範。

### T5 柯志杰、蘇煒翔《字型散步 Next》
- **核心主張**：字型有功能與表情；交通指標的字體選擇攸關辨識。
- **後來修正**：功能主張可用第 65 篇（Transport／Clearview 實驗）與中文易讀性研究對照。
- **值不值得讀**：台灣唯一原生、被廣泛當入門的中文字型書，2025 版仍在售。
- **讀者帶走**：替資訊圖挑中文字體時先分「內文要好讀」與「標題要有表情」兩件事。

### N1 Christiansen《Building Science Graphics》
- **核心主張**：解說型示意圖（不是數據圖）有可以教的流程：先定讀者、組織與強調、選風格、說故事，再與科學家協作。
- **後來修正**：書新，尚無針對性研究；可用 Mayer、Tversky、Heiser & Tversky 的實驗檢驗書中主張。
- **值不值得讀**：值得，補第一輪「沒有概念圖專書」的洞；作者是 SciAm 編輯，有工作流程的一手描述。
- **讀者帶走**：畫概念圖先寫「讀者看完要能說出什麼」，再決定要寫實、示意還是隱喻。

### J5 佐藤雅彦《新しい分かり方》
- **核心主張**：好的表現讓觀者「自己分かる」，分かる本身帶來快樂；用知覺現象（仮現運動、群化）設計。
- **後來修正**：作者稱做過視線與 MRI 測量，未公開；可用 Mayer 的生成處理原則、generation effect 研究對照。
- **值不值得讀**：日本最有影響力的「教育表現」作者，NHK 節目台灣讀者熟悉；無中譯，導讀本身有價值。
- **讀者帶走**：解說畫面留一步讓觀眾自己推出結論，而不是全部說完。

## 5. 覆蓋矩陣（第一輪＋本輪合併後）

| 維度 | 值 | 第一輪獨立篇 | 本輪建議獨立 | 仍有缺口 |
|---|---|---|---|---|
| 類型 | 數據圖 | Tufte、Bertin、Knaflic、Cairo、Munzner、Wong、Smith、Wilke | Huff、Rosling、Spiegelhalter、Gigerenzer | — |
| | 概念圖解 | Tversky | Christiansen、Wurman、佐藤雅彦 | — |
| | 解說影片 | （無） | Mayer、佐藤雅彦 | 影片專書仍只有學習科學取向 |
| | 簡報 | （Tufte 小冊在經典篇） | Reynolds、Minto | — |
| | 字體版面 | （無） | Lupton、字型散步 | — |
| | 插畫與主視覺 | McCandless、Dear Data | （無） | 插畫書本輪無新增 |
| 時代 | 經典 <2000 | 多 | Huff 1954、Minto 1973、Wurman 1989 | — |
| | 近年 2020+ | 少 | Spiegelhalter 2024、Lupton 3 版 2024、Christiansen 2023、字型散步 Next 2025、Mayer 3 版 2020 | 已補 |
| 地區語言 | 台灣原生 | 無 | 字型散步 | 台灣資訊設計原創書仍無可獨立者 |
| | 日本 | 日本図解書（併篇） | 佐藤雅彦 | — |
| | 韓國、中國 | 無 | 無 | 結構性：兩地本輪找到的多是教材與職場實務書 |
| 證據取向 | 實證研究書 | 無 | Mayer（自家實驗彙整） | — |
| | 作者主張 | 多 | Reynolds、Minto、Wurman、佐藤 | 每篇都要配證據段 |
| 生命週期 | 被批評／爭議 | McCandless、Tufte Challenger | Huff（菸草業）、Factfulness（選指標）、Gigerenzer（自然頻率重做）、Müller-Brockmann（網格的意識形態） | — |

偏誤聲明：本輪補進的獨立篇仍以英語圈為主；繁中譯本的存在影響了選書（有繁中的優先，因為讀者買得到），這是刻意的取捨，不代表沒繁中的書不重要（Doumont、Christiansen、佐藤雅彦無繁中仍入選）。書的正文本輪幾乎沒讀，判斷依據是書目、目錄、書評與後續研究；寫導讀時每本都要先取得正文。

## 6. 衝突與未解

1. **Mayer 原則的效果大小**：Mayer 自家中位數 d 0.7–1.3；Cromley & Chen 2025 g=0.37；modality 兩次重做失敗。不選邊，導讀時並陳。
2. **自然頻率**：Gigerenzer 團隊大量正面結果 vs Pighin 等 2016 重做無效 vs McDowell 等 2018 反駁計分方法。爭議落在「怎麼算讀對」，導讀要把計分方式講清楚。
3. **簡報設計**：Reynolds 的極簡 vs Baker 2018「用不用 PowerPoint 沒差」vs Alley 的句子標題（效果大但再測不顯著）。
4. **網格**：Müller-Brockmann 視為普世秩序；Laranjo 批評為意識形態；劉曉翔指出漢字不適用。
5. **Factfulness**：數字正確但指標選擇被批片面；支持者認為那正是書的目的（對抗過度悲觀）。
6. **資訊設計要不要測試**：Black 等 2017 把使用者測試當核心；Eye 書評者與 Kinross 認為 Isotype 那類目標測不出來。這接到系列第 43 篇（圖示理解度測試）。

## 7. 五關自查

| 關 | 結果 |
|---|---|
| 1 一手來源 | ✅ 讀過：Mayer 2024 全文開頭（核心三假設原文）、Reinhart 菸草檔案頁、Eye 2017 書評全文、所有書的出版社／書店書目頁、Jacobson 目錄 PDF、太田幸夫 researchmap、佐藤雅彦出版社頁與 CINRA 訪談。🟡：多數批評文只讀摘要（de Jong、Kalyuga、Pighin、Berggren、Goerwitz、Cardini、Laranjo、Hautopp、modality 重做兩篇、Noetel）。**書的正文本輪未讀**：這是選書研究，不是導讀；寫每篇導讀前要取得正文（Spiekermann 4 版、Mayer 2024 可免費取得）。 |
| 2 證據類型 | 已分：只有 Mayer 是實驗彙整；Huff、Minto、Reynolds、Wurman、Lupton、佐藤是作者主張；反方多為實證（Pighin、modality 重做、Cromley & Chen）或批評（Berggren、Laranjo）。 |
| 3 時效 | 每本建議獨立篇都有 2020+ 的近況或修正：Mayer（2024 回顧、2025 統合）、Reynolds（3 版 2019，簡中 2024）、Minto（2026 預註冊）、Huff（Gates 2015；Lisnic 2023 對照）、Rosling（Cardini 2022）、Spiegelhalter（2024 新書）、Gigerenzer（2024 圖示陣列研究）、Wurman（無 2024+；以 LATCH 現行用法為近況，標為弱）、Lupton（2024 3 版）、字型散步（2025 版）、Christiansen（2023，2026 書評）、佐藤（2025 回顧展圖錄）。 |
| 4 反證 | 每本都主動找了批評或失敗重做（見 §4）；Wurman、Christiansen、佐藤找不到直接反證，已標為「作者主張、需用相關實驗檢驗」。 |
| 5 飽和 | 英文書評站、繁中書店、豆瓣書單、日本 CiNii／版元、韓國教保各掃一輪；第二組關鍵字（「資訊設計」「圖解」繁中新書、인포그래픽 책、「信息设计 书单」、「new book 2024 2025 information design」）帶出的書都已列入或排除。未做：Goodreads 分類榜（登入牆）、誠品年度書榜。 |

## 8. 對系列文的建議

本輪把「一本一篇」書籍導讀從第一輪的 6 本（＋規劃表已排的 Munzner、Wong、Smith、Monmonier、Tversky、McCloud、Wilke、日本図解書）擴充 12 本。每篇照 book-guide-contract：開頭交代書與作者、核心主張引原文、先講論點與例子、後來研究修正、今天還值不值得讀、回答系列問題（「這條規則有實驗、只是共識、還是作者主張？」最常用），結尾給今晚能做的一個動作。

## 9. 建議收錄

### 9.1 獨立一篇（12 本）

| 優先 | 書 | 聚焦問題 | 讀者讀完能做什麼 | 建議放在哪篇之後 |
|---|---|---|---|---|
| 1 | Mayer《Multimedia Learning》3 版（含 Clark & Mayer、Sweller、Paivio） | 解說畫面的 15 條原則，哪幾條換別人做還站得住？ | 做解說影片先做圖文相鄰、旁白同步、加提示三件事，其他原則當可選 | 第 59 篇（解說影片的畫面） |
| 2 | Huff《別讓統計數字騙了你》 | 最暢銷的統計誤導書，作者為什麼替菸草業寫續集？ | 檢查象形圖與面積是否「說兩倍看八倍」；聽到「相關不等於因果」時問對方想擋下什麼結論 | 第 23 篇（誰在管誤導圖表），與第 13 篇 Cairo 呼應 |
| 3 | Christiansen《Building Science Graphics》 | 解說型示意圖有沒有可以教的流程？ | 畫概念圖前先寫讀者看完要說出的一句話，再選寫實／示意／隱喻 | 第 36 篇（框、線、箭頭不是裝飾） |
| 4 | Gigerenzer《機率陷阱》 | 「一百人中八人」真的比百分比好懂嗎？重做後剩多少？ | 風險數字附參照群體；圖示陣列做完測一次讀者會不會高估 | 第 33 篇（把機率畫成可以數的東西） |
| 5 | Reynolds《簡報禪》（Duarte 對照） | 極簡投影片哪些有證據、哪些只是美學？ | 畫面只留關鍵字與一句結論，照片只在它就是證據時全畫面 | 第 20 篇（Cognitive Style of PowerPoint） |
| 6 | Minto《金字塔原理》 | 沒有實驗的「結論先行」，為什麼成了全業界的寫法？ | 標題寫結論句前，先判斷這份圖的讀者是不是只看標題 | 第 18 篇（標題要寫結論嗎） |
| 7 | Spiegelhalter《世界，本來就不可預測》（含《統計的藝術》） | 不確定性怎麼說，讀者才不會讀成確定？ | 報機率時說來源、程度與參照群體；不確定性大時改用範圍而不是單一數字 | 第 32 篇（誤差線為什麼常被讀錯）或第 34 篇 |
| 8 | Rosling《真確》 | 同一份資料寫成「世界變好」，靠的是哪幾個指標？ | 讀趨勢圖先問挑了哪個指標、沒挑哪個 | 第 61 篇（Rosling 的動畫氣泡圖） |
| 9 | Wurman《資訊焦慮》 | 資訊只有五種排法，懶人包該用哪一種？ | 排一串畫面前先選定位置／字母／時間／類別／連續量其中一種，不混用 | 第 52 篇（懶人包與多格畫面怎麼排） |
| 10 | Lupton《圖解字型思考指南》（Bringhurst 對照） | 西文排印規則搬到中文長圖，哪些要改？ | 中文長圖改用 clreq 的行長、標點與中英混排規則 | 第 64 篇（手機與中文） |
| 11 | 柯志杰、蘇煒翔《字型散步 Next》 | 中文字體的「好讀」與「有表情」怎麼分開挑？ | 內文挑辨識度高的字體、標題才挑風格字；交通／警示類資訊不用風格字 | 第 65 篇（路標字體） |
| 12 | 佐藤雅彦《新しい分かり方》 | 讓觀眾「自己看懂」為什麼比說明清楚更好記？ | 解說畫面留一步給觀眾自己推出結論 | 第 60 篇（解說影片的經典與證據） |

### 9.2 備選（讀者回饋要更多書時再開）

- Duarte《矽谷簡報女王用數據說出好故事》（DataStory，繁中 2021）：併入 5，或獨立接第 16 篇 Knaflic。
- Bergstrom & West《數據的假象》：繁中 2022，可接第 13 篇。
- Müller-Brockmann《Grid Systems》＋劉曉翔漢字網格：網格是秩序還是意識形態；接第 64 篇。
- Rohde《直覺式塗鴉筆記》＋Sibbet：畫筆記與圖像引導的證據（多為小樣本、量自評）；接第 36 或 45 篇。

### 9.3 併入主題篇

- 第 7 篇（Bertin）：Hil & Lachenmeier《Visualizing Complexity》當現代版，附「沒排效果高低」的批評。
- 第 19 篇：Alley《The Craft of Scientific Presentations》（assertion–evidence 原典）；Frankel 2024 延伸。
- 第 20 篇：Doumont《Trees, Maps, and Theorems》。
- 第 32／33 篇：Wainer 三本。
- 第 36 篇：Horn《Visual Language》、Twyman 1979 圖像語言矩陣、杉浦康平時間地圖。
- 第 43／44／50／51 篇：Black 等《Information Design: Research and Practice》當查證來源；太田幸夫書群（含 LoCoS）。
- 第 66 篇：渡辺克之 O／X 對照書；韓國、台灣職場圖解書一句。
- 第 72 篇：Kinross〈The Rhetoric of Neutrality〉。
- 第 80 篇：Visualizing Complexity 的 80 元素清單當「知識型規則」例子。

### 9.4 延伸閱讀／排除

- 延伸：Arnheim《視覺思維》、Jacobson 編《Information Design》、Spiekermann 4 版（免費 PDF）、小林章《字型之不思議》、Organ 2024、Han Yu 2025、Burrows 等 2025、Gonstalla 2024、中國資訊可視化教材群、韓國職場書、劉奕酉兩本、Gros 2025。
- 排除：Kahneman（依任務）；Typography 字誌、錢浩《做字》（字體設計製作，非資訊設計）；郭斯恆《香港造字匠》（字體史）。

## 10. toolDegradation 紀錄

- Groundlane `web_search`：大多正常（exa／brave 融合，tavily、brave 偶爾 unavailable 自動跳過）。兩次並行呼叫時回「Anthropic proxy: upstream closed the stream before sending a response」（第一次 3 個查詢：杉浦、太田、佐藤；第二次 2 個：2024+ 新書、Drucker），改用 Exa `web_search_exa` 完成，結果可用。
- Groundlane `web_fetch`：Wiley（Reinhart Significance 全文）回 `browser-challenge`，改抓作者自架頁 refsmmat.com ✅；USF digitalcommons（Goerwitz 書評 PDF）回 `browser operation failed`，未再追（只用摘要）。
- Mayer 2024 全文改用 Exa `web_fetch_exa` ✅。
- 未使用：Keenable、You.com、Tavily、linkup、jina、firecrawl、內建 WebFetch（前兩層足夠）。

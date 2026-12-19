# 審稿紀錄：FT 的 Visual Vocabulary 從哪裡來：Alan Smith《How Charts Work》的九類關係與後來的實驗修正

檔案：`src/content/posts/design/2026-12-10-infographic-smith-how-charts-work.md`（＋ `-en.md`）
日期：2026-12-19。三關依序跑完，問題直接改進中英兩檔。來源、讀取範圍與逐條原文見 `.work/infographic-smith-how-charts-work/evidence.md`。

## post-verify

讀取範圍：沒有讀全書。出版社未公開全書正文；公開正文讀到 Pearson 官方目錄 PDF（4 頁，含推薦語與 18 章目錄）與官方試閱 PDF（8 頁：推薦語、目錄、第 6 章樣章 pp. 84–89，`pdftotext` 全文）。另讀 FT Visual Vocabulary README 全文、Smith 2016 Visualising Data 訪談全文、Smith 2024 Stats + Stories 訪談逐字稿全文、Graphic Continuum 2014 說明全文、Power of BI 2023 書評全文、Greatest Hits Blog 2025 書摘全文、Goodreads 出版社書介、城邦與 Diamond 中／日書目頁。二手材料規則逐項核對：開頭三段明講沒讀全書與材料類別（作者公開文字與訪談、出版社目錄與第 6 章樣章、中英日書目、兩篇書評）；書主張至少兩份獨立來源對上（例如 Visual Vocabulary 是編輯部學習資源：S3 README＋S4 訪談；書以 FT 詞彙為骨架且用 FT 報導當例子：S1 目錄＋S7 書評；九類＋空間：S1／S3／S10／S11）；只有一份的寫成「某書評說」；沒有自編其他章節內容或書中原句，第 6 章細節全出自出版社樣章；未用 archive.org、盜版、Google Books 片段或通路試閱。

🔴 已修
1. 初稿把「McColeman 等人 2021 年發現排序會隨任務與資料變化」寫得比原研究寬：該篇 49 人的實驗是記憶重現 2／4／8 個值的任務，結論是排名不成立、數值個數等因素影響更大 → 中英改為「改用記憶與重現數值的任務，發現原本的排名不成立，數值個數等因素的影響還更大」（對應 seg-A S4 原文）。
2. 初稿英文版把站內連結文字改寫（如「which newsroom chart rules have evidence」），與已上線英文篇名的 title 前綴不一致 → 全部改成對應 -en 篇 title 前綴（Which Newsroom Chart Rules Have Evidence／Make the Point Pop Out: Focus Beats Decluttering／What Goes Wrong with Pie Charts, 3D and Area Icons／How "Position Beats Angle" Was Measured／How the FT's Chart Doctor Fixes a Chart）。

🟡 已修
3. 初稿中英開頭都把 320／304 頁與多個年份塞在同一段，數字密度偏高，且中文「隔年 6 月」與英文 2023 年寫法不一致 → 正文頁數只在「今天還值不值得讀」段出現一次，開頭中英都改兩年內出版；英文同步刪開頭頁數。
4. 「效果量」「視覺通道」「辛普森悖論」「對數座標」「R²」第一次出現時沒有白話 → 中英都補一句括號白話（差距大小的指標／把數字畫成位置長度角度等方式／合併看與分組看的趨勢相反／刻度每格是前格固定倍數／配適程度）。
5. 第 6 章樣章連結文字重複出現「第 6 章樣章」使該段數字掃描超過 3 個 → 第二次改「出版社樣章」。

🟢 Confirmed（細節見 evidence.md）
- 書目與版本：FT Publishing／Pearson 2022；繁中商周 2023-06-01、吳慕書譯、320 頁全彩、ISBN 9786263186699；日文ダイヤモンド社 2023-03、304 頁、濱浦奈緒子與深町あおい譯；原書 18 章兩部與全部章名（S1 目錄與 S10／S11 TOC 對上）；日本出版社文案「70を超える見本」。
- 作者身分與推薦語：Alan Smith 為 FT 視覺與資料新聞主管；RSS 執行長 Stian Westlake 與 Andy Kirk 推薦語逐字核對 S1；Andy Kirk 推薦句重點「知道有哪些圖是一回事，知道何時為何用與不用才是功力」。
- 核心主張與作者說法：S9 出版社書介五項；S4「visual vocabulary 是為整個編輯部做的學習資源」「a bit of a grammar to graphics」「micro stories…自給自足」「surge→change over time／top of rankings→ranking chart」；S3 README「not an attempt to teach everyone how to make charts, but how to recognise the opportunities to use them effectively alongside words」；S5 統計原則與符號選型。
- Visual Vocabulary 起源：S3 明寫受 Graphic Continuum 啟發、九類名稱與各類定義／FT 例子／圖型清單；S6 Graphic Continuum 2014、近 90 種圖形、思考起點（原文寫 five categories 卻列六個，正文不引類別數）；S4 疫情前編輯詢問 Sankey 圖。
- 第 6 章樣章：p. 84 起「Learning point – Correlation and causation」；冰淇淋與暴力犯罪、Tyler Vigen 網站；Herschel 1833、50 年後 Galton；迴歸線與 R²；32,844 點英格蘭 2019 鄰里收入／健康剝奪圖、透明度、XY 熱圖與個別資料看不到的缺點；2017 德國大選 AfD vs 非基督徒比例、分東西德後反轉、辛普森悖論、圖由 John Burn-Murdoch 製作並註明 FT 連結。
- 書評：S7 每例連回 FT 報導、解釋原因而非純理論、讀一次放桌邊、抱怨連結太長想要 QR code；S8 一句話摘要、對一般讀者「can become quite technical quite quickly」；兩篇皆為公開署名書評。
- 後續研究：Correll 2020 截斷縱軸（seg-D S23）；Ajani 2021 去雜訊單獨無效、聚焦有效（seg-D S21）；Franconeri 2021 綜述直接標註（seg-D S20）；Hill 2025 圓餅／甜甜圈／長條部分整體一樣準、排序長條較準、顯著處效果量常小（seg-A S13，樣本小且單一碩士班，限制在系列圓餅篇）；McColeman 2021 重現數值任務排名不成立（seg-A S4）；Romano 2020 對數版理解與預測較不準、建議媒體預設線性（系列 order 39 已核）。
- 九類分法無實驗比較、屬編輯部共識與教學分類；Authors 自己在 S4 用「grammar」類比，正文明講不是研究證明。
- 站內連結篇名與 written-posts.txt 對齊，只連已上線篇（4、5、15、19、37、39 相關六篇），同批第八批未提未連。

範圍聲明：本次只檢查了文中已提出的宣告，未評估文章對主題的覆蓋是否完整。
下一步（未完成前不能 commit）：post-review、post-polish。

## post-review

- 機械檢查（2026-12-19 重跑）：`pnpm check:references` Summary 0 error，本篇兩檔沒有被列 warning／error；`pnpm check:tw` zh 0 blocking、0 to review；`pnpm check:no-emoji` 全站通過；`node scripts/check-post-quality.mjs` 兩檔 OK；`node scripts/check-process-leak.mjs` 兩檔無輸出；`node scripts/check-lang-parity.mjs` 本篇無訊息；`register-scan` 與 `scan-ledger` 見 post-polish；`node scripts/check-series-plan.mjs` 寫入本紀錄後本篇不再報缺。
- frontmatter：category design、type deep-dive、series 中英各自名稱（資訊圖表設計／Infographic Design）、order 35、lang 正確；tags `[visualization, infographic, reading-guide, book, design, journalism]` 全為既有 tag，含必要 `reading-guide`；title／tldr／description 中英對應。
- tldr：資訊型兩句；第一句給 Visual Vocabulary 起源、Graphic Continuum、書的展開與 FT 圖例；第二句給九類分法是教學詞彙、規則證據不一、對數座標未定論。無自指（沒寫「這篇」）、無否定式對比、無意義抬高。description 描述內容與材料範圍，與 tldr 不重複。
- 結構（book-guide-contract 正文先後）：開頭三段＝書與作者／版本／18 章兩部結構；沒讀全書＋三類材料清單；只談核心主張與紀要示範章節＋讀完能做的事 ✓。1a 核心主張＋作者說法（S4/S3）✓。2 論點與例子講完（第 6 章相關係：因果陷阱、散布圖歷史、32,844 點→XY 熱圖代價、辛普森悖論）✓。3 書怎麼說（樣章寫法、書評觀察、批評）✓。4 後來研究修正（九類無實驗、基準線／聚焦有實驗、圓餅與通道任務差異、對數座標爭議、中文讀者限制）✓。5 今天值不值得讀與怎麼買／挑章／中英日版與行銷書名提醒 ✓。6 回答系列問題（三層表格：實驗、共識、作者主張）✓。7 今晚動作（四步＋九類表＋同事冷讀測試＋給 AI 的順序）✓。
- 檢法：遮蔽書評與研究段，讀者能說出書的主張（圖表是可以學的共同語言；九類關係＋空間；FT 詞彙與例子；先講關係再挑圖）與第 6 章例子 ✓。二手材料範圍明講，沒把未公開章節寫成讀過正文。
- 對象覆蓋：作者、書名、出版年、中英日版、18 章結構、第 6 章樣章、書評正反意見與後續研究都有交代。
- 台灣讀者位置：正文有繁中版出版社、譯者、頁數與全彩資訊，註明「聖經」為出版社行銷字眼，日文版也列；動作與表格直接套讀者手上資料（不限台灣資料），不只英文來源摘要。
- inline 連結：作者、書、中英日版、README、Graphic Continuum、兩篇訪談、兩篇書評、出版社目錄與樣章、所有研究論文第一次出現都有連結；所有數字落在有連結段落。
- 站內連結：只連已上線篇；zh 用 `/posts/design/<slug>`、en 用 `-en`；en 連結文字用對應英文篇 title 前綴。
- 正文無規劃用語（order N、範圍卡、弧線、回扣、固定標籤 H2）；H2 都寫內容；沒有「這篇先講…後面會談…」。
- 圖表使用：兩張表（三層答案表、九類選圖表）承接比較與對照；無流程或互動圖需要 diagram 驗；表格中英欄位同步。
- 英文版：不是逐句直譯，語氣自然；引用與連結對應中文版；中文／日文版來源在 References 標（in Chinese）／（in Japanese）；英文 opening 同樣三段內明講未讀全書。

## post-polish

- register-scan（zh）第一輪：長句 8 句（掃描 33 句）、但書 23%（7/30 段）、引述區塊 0、數字密度 3 段 ≥4（開頭 8 個、材料段 4 個、第 6 章段 4 個）、研究者姓名主詞 0、模板化轉折 1 處（「不是列出一張圖叫大家照用，而是先給…」）。
- 修改：逐句拆開開頭版本與結構、書介、目錄、作者訪談、Graphic Continuum、Stats + Stories 補充、事件段落、研究段落、推薦語、書評比較、結尾 AI 段落的長句；把「不是…而是」改成先講動作再補一句否定；頁數移到版本比較段，開頭年月改中文數字；第 6 章第二個壞掉處拆成新段避免單段數字超標；補五個白話括號（效果量、視覺通道、辛普森悖論、對數座標、R²）後仍逐句確認 <60 字。
- 最終 register-scan（zh）：正文段落數 31；長句 0 句；但書密度 7/31 段（22%，全部是版本／正反評價對照，未再削）；引述區塊 0；數字密度單段 ≥4 共 0 段；研究者姓名主詞 0；模板化轉折 0；一般英文術語 0。第 6 項「『怎麼做』段落數 0」是掃描只找字面詞；人工核對四步動作、九類表、同事只讀圖測試與 agent 順序都有具體動作。`scan-ledger` 無命中。
- 長句與氣口：拆句後保留原意與連結；站內長篇名連結用 title 冒號前短前綴（照 title 原字串），避免連結文字把句長拉爆。
- 但書密度 22%：屬版本對照（2022／繁中／日文、英文原著 vs 二手書評）與書評正反，內容需要，保留。
- 數字密度：初稿開頭 8 個降到每段最多 3 個；第 6 章樣章保留讀者要拿來判斷的 32,844 點（並寫明三萬兩千多）與 2019、2017 年份，其他（Herschel 1833／50 年、70 多範例）分散段落。
- 中文口氣：掃描無對岸用語；「桑基圖（Sankey）」「面量圖」「卡托圖」「直條」「長條」「散布圖」「圓餅」等為台灣或系列既有用法；一般英文術語只在品牌、檔案名、引文與原作者詞彙出現。
- 保真回讀：開頭不像英文摘要；表格像操作檢查表；H2 單獨讀像內容標題（「Visual Vocabulary 是從哪裡來的」「第 6 章相關的例子」「今晚就能做」）；英文同步補括號與段落拆分，英文長句自然、不是硬翻。

## 冷讀

自己先做的冷讀（以渲染後正文為主，不看研究筆記與規劃表）：

1. 這篇講的論點是什麼？——Alan Smith 2022 年由 FT Publishing／Pearson 出版的《How Charts Work》（繁中《金融時報首席專家的資料視覺化聖經》2023 六月商周、日文《フィナンシャル・タイムズ式 図解の技術》2023 三月ダイヤモンド社）18 章分兩部：第一部把 FT 的 Visual Vocabulary 展開成九類資料關係＋空間，第二部談科學、軸、標題、設計、不確定性與組織導入。Visual Vocabulary 最初是給整個 FT 編輯部的用圖訓練資源，設計上受 Jon Schwabish 與 Severino Ribecca 的 Graphic Continuum（2014）啟發，Smith 受訪時說它「有一點像文法」、圖表是「微型故事」。第 6 章樣章講相關係：先警告相關不等於因果，再從散布圖講到點太多時換 XY 熱圖的代價，與分組後趨勢反轉的辛普森悖論。答得出。
2. 這本書的作者怎麼說，和後來的研究差在哪？——書是編輯部的共同詞彙與經驗整理，九類分法是教學分類，沒有對照實驗；書裡與海報的具體規則有證據強弱：長條從 0、強調色加標註、直接標註有實驗支持；圓餅、對數座標、通道排序要看任務與讀者，Hill 2025、Romano 2020、McColeman 2021 等重做與爭議整理在文中；中文讀者反應尚無同規模檢驗；書評批評一般讀者門檻與長連結。答得出。
3. 讀完我能做什麼？這篇對系列的問題多說了什麼？——可以用九類關係表替資料挑 2–3 個候選圖型：先寫讀者要說出的句子，找出關係，抄候選圖型，各畫草圖，用「選之前問一句」檢查雷點，再請同事只看圖說出那句話。對系列核心問題（這條規則有實驗、只是共識、還是作者主張）多說一件事：Visual Vocabulary 強的是共同詞彙與選圖檢查，不是實驗背書；三層表把實驗、共識與作者主張分開。答得出。
4. 哪些詞或句子看不懂？哪些像中國用語或翻譯腔？——初版「視覺通道」「效果量」「辛普森悖論」「對數座標」「R²」可能對一般讀者稍硬，已在第一次出現補白話括號；「微型故事」「桑基圖」「XY 熱圖」「面量圖」「卡托圖」都有上下文或原文；「長條／直條」「散布圖」「圓餅」「範例」「資料」為台灣常用；「差異顯著」等統計詞已用差距大小白話。未發現規劃用語。自己讀到一句可再順：英文 opening 的「This piece has not read the whole book.」中文是「這篇沒有讀完整本書。」語氣樸素但清楚，保留符合二手材料規則。

獨立冷讀由主 session 另以 Codex 補做。

### Codex 獨立冷讀（主 session 另做，2026-12-19）

冷讀全文：`.work/research/infographic-design/codex-cold/ans/smith-how-charts-work.md`。第 1–3 題檢查主張、作者與後續研究差異、讀者動作；第 4 題逐條看用語。移除未讀章節的「第 14 章」斷言，改以公開書評敘述；把「遮住標題」與「檢查標題有沒有影響」的前後矛盾改成先看完整圖再遮標題的兩段測試；刪除系列預告式語句並改「匯報」為「簡報」。中英同步修改後已重跑本篇檢查。

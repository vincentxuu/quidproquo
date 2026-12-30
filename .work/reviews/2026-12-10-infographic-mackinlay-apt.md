# 審稿紀錄：把選圖準則寫成程式：Mackinlay 1986 APT（order 102）

檔案：`src/content/posts/design/2026-12-10-infographic-mackinlay-apt.md`（＋ `-en.md`）
日期：2026-12-12。三關依序跑完，問題直接改進中英兩檔。全文紀錄見 `.work/infographic-mackinlay-apt/evidence.md`。

## post-verify

來源取得：APT 全文（Grenoble 課程鏡像 PDF，curl＋pdftotext，32 頁讀完；圖 15 用 pdftoppm 轉圖逐格對）；Show Me 全文（tableau 鏡像 PDF，Groundlane／curl 403 → Exa web_fetch_exa 讀完含 §7 評估）；McColeman 2021、Draco 1、Draco 2、Too Many Cooks、Voyager、CompassQL 全文 PDF（curl＋pdftotext，grep 相關段）；Zeng 等 2021 回顧（Groundlane 讀 HTML 相關段）；Taieb-Maimon 2022 只有摘要（OpenAlex＋BGU 入口；doi 頁 CAPTCHA，無公開全文，已試：Groundlane web_fetch、paper_search、web_search 找副本）；Sinnona 2026 摘要（arXiv abs）；IEEE VIS ToT／Best Paper 頁、Tableau 說明頁、Esri Press 書頁（Groundlane web_fetch）。

🔴 已修
1. 初稿寫 APT 是「第一個把怎麼選圖寫成可執行規則的系統」：APT 自己的相關研究節列了更早的 BHARAT（Gnanamgari 1981，在圓餅／長條／折線間挑一種，規則寫死在繪圖程式裡）→ 標題改「把選圖準則寫成程式」，開頭改成「更早已有系統…APT 把準則抽出來寫成獨立、可以改的規則」。
2. 初稿寫「APT 延伸的順序與名目兩欄至今沒有直接重測」：反證搜尋找到 Taieb-Maimon 2022（三種資料型態上位置勝過大小與飽和度）與 Zeng 2021 回顧 → 改成「只測到零星幾格」，Taieb-Maimon 標只讀到摘要。

🟡 已修
3. 「類別不要連線」寫成 APT 第 5 節的規則：那是 Zacks & Tversky，不是 APT → 改成 APT 原文的「不連續的資料不畫折線」（§7.1："line charts can only be used when a relation describes values of a continuous function"）。
4. Show Me「14 種圖的排名」：14 是選單項目數，排名只涵蓋其中 6 個 → 改「哪種圖優先當預設，靠的是一份排名」。
5. McColeman 引用頁碼 707–717：只核到起頁 → 拿掉頁碼。

🟢 Confirmed（逐條對原文）
- APT：ACM TOG 5(2) 110–141；作者 Stanford；"graphical presentations are sentences of graphical languages"；17,000 種輸入；表達力兩條件逐字；Theorem 1 一對多；Nation 長條 "as if the USA cars were longer or better"；"Expressing additional information is potentially dangerous…" 逐字；只看準確度、多準則超出範圍；"there does not yet exist an empirically verified theory…conjecture" 逐字；C&M "some experimental evidence…basic properties"；"it has not been empirically verified" 逐字；圖 15 三欄排序逐格；面積分析（數量中等、順序要拉開級距、名目被讀成順序，鳥名 Jay/Hawk/Eagle）；"Encode more important information more effectively." 逐字；Bertin 詞彙與視網膜性質定義；三種組合運算子與效果高低；課表靈感（Fig. 19）；Symbolics LISP、約 200 條規則、60 頁 LISP、1–2 分鐘；三步演算法與回溯；長條規則 <20 根；彩色→散佈圖、黑白→四張對齊長條、飽和度因五級灰色被刷掉；無使用者實驗；"not yet well understood"。
- Show Me：VizQL 以 Bertin 與 APT 代數為基礎；Show Me Alternatives 14 項；排名 "crafted…best practices [Bertin, Few, Tufte]"；約 10 位使用者、近一年 log；6.8%；Add to Sheet 1.1%、Show Me 5.6%（正文改寫為「幾乎沒人用／遠少於」）；"Predictability is likely to be a general problem" 逐字；任務 "inaccessible inside the user's head"。
- Tableau 說明頁：選欄位後以橘框標建議圖型。
- Voyager：Compass "applies prior work by Cleveland and Mackinlay"；VIS 2025 InfoVis 10 年 ToT（官方頁）。
- Draco：VIS 2018 InfoVis Best Paper（官方頁）；Draco-APT 重寫；"informed by human-subjects studies" 逐字；Draco-Learn 用 Kim、Saket 資料，在受限空間勝 Draco-CQL。
- Draco 2：86%；"even slight weight changes…very different results" 逐字。
- Too Many Cooks：baseline 用 APT 規則；30 篇；少數研究主導；地圖、平行座標無法表示。
- McColeman：49 名受試者；2/4/8 marks 憑記憶重畫；六種編碼；"The ranking did not hold, even for reproductions of only 2 marks" 逐字；其他因素影響大一個數量級（正文「約十倍」）；引言「expert judgment [Mackinlay]」。
- Sinnona 2026：約 2,000 份 Vega-Lite＋300 多張真實圖；修正比偵測在行（摘要）。

範圍聲明：只檢查了文中提出的宣告。

## post-review

- 機械檢查：check:references 兩檔無錯（全站 4 個 error 是同批其他篇的 -en 尚未寫好）；check:tw 0 blocking；check:no-emoji 過；check-process-leak 兩檔 0；check:links 16 條無壞連結（tableau research、兩個 doi 為 403 擋機器人，Exa／OpenAlex 已讀到內容）。
- frontmatter：category design、type deep-dive、series name／order 102 中英各自、lang、tags 全用既有 tag（visualization, infographic, reading-guide, paper-reading, agent-skills, automation）。
- tldr：資訊型，第一句就是兩條準則的結論，最後一句是動作；無自指、無「不是…而是」。description 描述內容。
- 結構（book-guide-contract）：開頭三段＝誰、何時、為何＋讀哪部分＋讀完能做什麼 ✓；核心主張原文引句（"sentences of graphical languages"）✓；論點與例子講完（表達力、有效性、組合、實作）才進後續 ✓；後來研究：Show Me、Voyager、Draco、Too Many Cooks、McColeman、Taieb-Maimon、Zeng、Sinnona ✓；今天值不值得讀（讀第 5、6 節）✓；回答系列問題（哪些能寫成程式檢查）✓；判斷方法（規則三種來源，可沿用到其他篇）＋今晚動作 ✓。
- 後續研究段約占正文三分之一，未超過一半。
- 對象覆蓋：遮掉「四十年後」以後，讀者仍能說出 APT 是什麼、兩條準則、排名怎麼來 ✓。
- 站內連結：order 3、4、5 已上線篇，篇名照抄 title（中文取冒號前、英文取冒號前原字串）；同批篇目（101、103、104 等）未連結、未寫成已發佈。
- 圖表使用：沒有用 diagram fence；用兩張表（圖 15 三欄排名、規則三種來源）。內容是排名與分類對照，表格比方框箭頭圖合適。
- check:post-quality：只有 `automation` tag 的提示（非阻擋）。文章主題就是自動選圖（automatic presentation），保留此 tag。
- 🟡 已修：Vega-Lite 第一次出現沒解釋 → 加「用 JSON 描述一張圖的格式」；「通道」第一次出現補白話定義。

## post-polish

- register-scan（zh）初跑：長句 11 句、數字密度 3 段 ≥4、引述 4、但書 3%、模板化轉折 0、姓名當主詞 0。
- 已改：拆開開頭 APT 介紹句、17,000 種輸入句、表達力兩問、小定理句、Mackinlay 整理表格句、面積分析句、Bertin 視網膜性質句（順便補定義）、基本語言列舉句、長條規則句、McColeman 結果句（「一個數量級」改「約十倍」）、Taieb-Maimon 句。
- 數字密度：Show Me 評估段原本 6.8%／1.1%／5.6% 三個百分比 → 只留 6.8%，其餘改成「幾乎沒人用」「遠少於」；「第 5、6 節（第 118–127 頁）」刪頁碼。McColeman 段保留 49 人與 2／4／8 個值（實驗設計本身，論文導讀要講完）。
- 複跑：長句 5 句（其中一句是兩個問句被算成一句，另四句 61–68 字），數字密度 McColeman 段 1 處，皆在閾值內。
- 引述 4 處（核心主張、表達力定義、"conjecture" 段、"not empirically verified"）：都是作者原話比轉述更有力的類型（自承推測、自承未驗證），保留。
- writing-phrase-ledger 掃描：0 命中。
- 可執行動作：「今晚就能做的事」三種標籤＋把 [邏輯] 改成擋輸出的檢查 ✓。
- 英文版同步：所有改動中英一起改；英文版不跑 zh 掃描指標。

## 冷讀

限制：任務指示「不要派子 agent」，冷讀由寫稿者本人在完成三關後，只讀渲染後正文（去掉 frontmatter、連結網址）重讀一次作答，不看研究筆記。

1. 論點是什麼？1986 年史丹佛博士生 Mackinlay 寫 APT，把選圖拆成表達力（圖只說資料有的事，全部說到）和有效性（讀者讀得準），用 Bertin 的詞彙組合出各種圖，再用規則挑選；彩色時畫散佈圖、黑白退回對齊長條。✓ 答得出。
2. 作者怎麼說，和後來研究差在哪？作者說有效性排名是推測，數量欄有 C&M 的部分實驗，順序與名目欄沒實測；後來 Draco 寫成「有受試者研究依據」，Show Me 的排名來自設計書；McColeman 2021 發現數量欄排名在憑記憶重畫時就不成立；順序與名目欄只有零星測試。✓
3. 讀完能做什麼？對系列問題多了什麼？把 agent 的選圖規則標成 [邏輯]／[實驗]／[未實測]，邏輯類寫成硬檢查；讀者任務要由人寫進提示詞。系列問題（哪些能交給程式）多了一個分法：按規則來源分級。✓
4. 看不懂或像中國用語的詞：初讀時卡在「Vega-Lite 規格」「通道」→ 已補白話。「二元關係」有例子跟著，可懂。「刷掉」「糊在一起」是台灣口語，保留。無規劃用語（order、範圍卡、弧線）出現。

## Codex 獨立冷讀（2026-12-12）

冷讀者：Codex 扮演沒有設計背景的台灣工程師，只讀中文正文。逐點處理（中英版同步）：

1. 卡住「一個點不可能同時在軸上兩個位置」：同一款車兩個價格畫兩個點不就好了？→ 改。補上 HorzPos 的慣例是「每台車一個點」，並補原文 p.122 的說明：若改成每筆（車款＋價格）一個點，定理就不成立，但這種慣例少見，因為讀者自然假設一個點代表一台車（原文 "it is natural to assume that each mark in Figure 9 represents a unique car"，回 PDF 文字層核對）。
2. 卡住排名表的「密度／飽和度／色相」畫起來長什麼樣 → 改。表下資料來源後加一句白話定義（色相＝不同顏色、飽和度＝鮮豔或灰淡、密度＝填色深淺）。屬名詞解釋，不新增事實。
3. 卡住「都是散佈圖，只是重量和價格誰用面積」→ 改。寫明兩張都是「位置＋圓點面積」的散佈圖，差在重量放面積、價格放位置或反過來。
4. 「長條要少於 20 根」不知從哪來、該貼哪個標籤 → 改。補「論文只給『太多長條會很難讀』這句理由，沒有附實驗，照本文分法標成作者推測」（evidence：Fig.29 規則；全文無使用者實驗）。
5. 「一組事實可以用某種圖形語言表達，要它有一個句子」翻譯腔 → 改寫成「這種語言裡得找得到一張圖（一個句子），同時滿足：」。
6. 「前沿模型」像對岸用語 → 改「目前最強的幾個模型」（en 版 frontier models → the strongest current models）。
7. 「修正違規比可靠地抓出違規在行」語序像英文 → 改「修正違規做得比較好，要可靠地抓出違規反而比較弱」。en 版保留原文引述。
8. 「這篇照論文順序讀完全文 32 頁……」像規劃句 → 改。刪掉閱讀順序，改成「APT 的準則後來被 Tableau、華盛頓大學的推薦系統沿用，2021 年又有人重測它的排名。把這段來龍去脈看完，你就能……」。
9. 「這篇只讀到摘要」像查資料備註、「這篇」指涉不清 → 改「這份研究找不到公開全文，只讀得到摘要」（evidence：已試多個管道無全文）。
10. 會跳過「組合：用 Bertin 的詞彙拼出各種圖」→ 不改。這是論文導讀，組合代數是 APT 三大部分之一，後面「APT 實際怎麼跑」與 Show Me 的 VizQL 都靠它；文末「這篇論文今天還值得讀嗎」已註明這幾節可略讀，讀者的跳讀判斷與文章建議一致。

# 審稿紀錄：Neurath 與 Isotype（書籍＋組織導讀）

檔案：`src/content/posts/design/2026-12-10-infographic-neurath-isotype.md`（＋ `-en.md`）
日期：2026-12-14。三關依序跑完，問題直接改進中英兩檔。全文查證紀錄見 `.work/infographic-neurath-isotype/evidence.md`。

## post-verify

來源取得（無降級到雲端 MCP）：《International Picture Language》1936 全書（archive.org djvu 文字＋PDF，curl）；《Gesellschaft und Wirtschaft》1930 文字頁兩頁（Wienbibliothek PDF，curl＋pdftotext）；Haroz 2015 全文；Burke 2009 全文（CentAUR）；Burns 2021 首頁（作者、刊物）；Laptev 2013 全文（俄文）；Bréard 等 2025 全文（OJS PDF）；Isotype Revisited 頁（Groundlane）；Pedersen 2012 DRS 摘要頁（Groundlane）；Pedersen 2017 摘要（Groundlane search）；Marie Neurath 婚年（Wikipedia，Groundlane）；Wikimedia Commons 兩張圖（API 查授權＋目視）。Pedersen 2014 InfoDesign 遇 CAPTCHA，正文不引用（已試：Groundlane web_fetch doi.org）。

🔴 已修
1. 範圍卡寫「IZOSTAT 1935 後變成只報好消息的宣傳」：Isotype Revisited 寫明 1931 成立時任務就是傳達「claimed achievements」，Laptev 指出早期明信片已「只強調成功」；1935 年變的是連維也納法的規則也放棄。正文改成：任務一開始就是報成就，1935 年後規則也丟掉。
2. 研究筆記把民國山西統計圖寫成「給不識字民眾看的統計圖」：Bréard 全文結論是統計「not for the people to draw their own conclusions」、序言目的是「用民政治」。正文改寫為與 Neurath 目的相反的對照。
3. 初稿「1934 年奧地利內戰後流亡」：來源只支持博物館存在到 1934、團隊被迫流亡轉到海牙 → 改成「紅色維也納結束、博物館關閉，被迫流亡」。
4. 初稿「Haroz：到 15 時好處消失，也沒有變差」：論文只報好處消失（交互作用），沒有逐條件檢定「沒變差」→ 刪掉「也沒有變差」。
5. 初稿「Neurath 自己說『不能自動做』」：出處是 1930 圖冊方法說明 → 改成「1930 年的圖冊就寫明」。
6. 初稿舉「只畫拖拉機、不畫饑荒」：來源沒說 IZOSTAT 省略饑荒 → 改成一般化的假設例（只挑成長項目）。

🟡 已修
7. 「每排都超過五個」：書只說約 20 個、三行 → 改「分成三行，平均一行六個以上」。
8. 作者「唐麗娜」：論文署名 Lina Tang，中文名未在論文中出現 → 正文改「Bréard 等人」。
9. Marie Reidemeister 婚年補 1941（Wikipedia）。
10. 第二張圖的上傳者標為《Basic by Isotype》，目視頁面是 Picture 10、11、頁碼 38–39、「Placing of the road signs」，與 1936 書文字一致 → 圖說寫成書中圖 10、11，不寫書名爭議。

🟢 Confirmed（逐條對原文，頁碼見 evidence）
- 1936 書：書名頁副標、Basic English、ISOTYPE 縮寫；p.8 transformation 原句；p.9–10 博物館 1925–1934、Reidemeister 做 transformations、Arntz 畫圖；p.14–15 責任更重；p.16、20 helping language；p.18 大寫口號；p.27 四眼；p.29 不講全部事實、科學家反對；p.31 transformator；p.32–33 圖示像字母；p.42–45 七色與黑白；p.45–49 人種色與三階段；p.52–57 圖示組合；p.73–74 第一條規則與「put in the numbers」；p.78 單位、約 20 個、5–6 分類；p.84–85 不照大小排、「face」、布料測驗題；p.91 面積；p.99–103 折線；p.106 時代限制；p.112 兩倍半（無方法）；教師與學生引語。
- 1930 圖冊：一個圖示＝固定數量；估計補缺、蘇聯家庭主婦例；「Die Abrundungen können nicht automatisch gemacht werden」；合併小量。
- Burke：紅色維也納、市稅用途；transformer＝trustee of the public；Marie 主要 transformer；主持到 1972；Neurath 1931「not a machine」；晚年「cannot make decisions for us」。
- Pedersen：extracting, arranging and simplifying（引 M. Neurath 1974）；訊息在轉換中成形；2017「rows of little men」。
- Haroz：表格五列逐條對結果段；任務「short and abstracted」、三根長條。Burns 2021：整體準確度無差（與站內第 15 篇一致）。
- IZOSTAT：1931 成立、任務、1934 破裂、運作到 1940；1931-09 人民委員會決議；1935 定調、轉向裝飾、加數字；Laptev 評語。
- 山西：1919 起每年人口統計；1918 圓餅圖紅色不識字；長條圖數字不正確；格式多變；用民政治；結論句。
- 站內連結篇名照 title 抄（中文取冒號前、英文取冒號前），三篇都在 written-posts.txt；同批 dear-data、data-sketches、data-feminism、wilke 未提及也未連結。

範圍聲明：只檢查了文中提出的宣告。

## post-review

- 機械檢查：check:references 本篇兩檔無錯（全站唯一 error 是同批 data-feminism 的 -en 尚未寫）；check:tw 0 blocking、0 review；check:no-emoji 過；check-process-leak 兩檔 0；check-external-links 20 條無壞連結；check-post-quality 只有 tag 警告（`history`、`statistics` 沒有英文對應詞，內文有「歷史」「統計」，與第 11 篇 Minard 用法一致，保留）。
- frontmatter：category design、type deep-dive、series 中英各自名稱、order 61、tags 全用既有 tag、含 reading-guide。
- tldr：第一句就是結論（規則＋實驗支持到哪），第二句給 transformer 與 IZOSTAT 的帶走點；無自指、無「不是…而是」。description 描述內容。
- 結構對照 book-guide-contract：1 開頭三段（誰、何時、為何；讀哪些；讀完能做什麼）✓；1a 作者命題（第 18 頁口號＋自己收回的範圍、第 8 頁 transformation）✓；2 論點本身（規則、transformer）✓；3 書拿什麼支撐（推理、沒方法的數字、反應；作者自承時代限制）✓；4 後來的研究（Haroz、Burns、IZOSTAT、山西）✓；5 今天值不值得讀 ✓；6 回答系列問題（規則可交給程式、轉換不能自動）✓；7 判斷方法＋今晚動作 ✓。
- 後來研究與歷史對照約占正文四成，未過半。
- 對象覆蓋：遮掉後半，讀者仍說得出 Isotype 是什麼、規則是哪幾條、transformer 做什麼 ✓。
- 範圍卡：transformer（抽取、排列、簡化）✓、一個圖示代表一個數量 ✓、Haroz 呼應 ✓、IZOSTAT ✓（照原始材料修正時間點）、民國統計圖 ✓；不講維也納學派哲學 ✓；讀者能用三步檢查 ✓；回扣 agent 與第 110 篇 ✓（連結〈把設計判斷拆成四種〉）。
- 系列重複數字規則：Haroz 細節在第 59 篇，這裡只用一張規則對照表＋一句限制，並連過去。
- 圖表：兩張 Commons 圖（規則實例、書頁），一張規則對結果的比較表；內容是並列對照，用表格。沒有 diagram fence。
- inline link：書頁引用在每段第一次出現處連到 archive.org；Burke、圖冊、Laptev 的段落補上 inline link。
- 🟡 已修：transformer 第一次在正文出現時補中文「轉換者」與定義句。

## post-polish

- register-scan（zh）初跑：長句 12 句、引述 3、但書 9%、數字密度 7 段 ≥4（多為頁碼）、模板化轉折 1 處（「差別不在圖長什麼樣」）。
- 已改：拆開 12 句長句（開頭、讀完能做、口號收回、四眼、排序理由、transformer 做什麼、Pedersen、蘇聯明信片、山西、Hyphen 書、四種判斷、今晚動作）；模板化轉折改成「兩邊的圖長得差不多，差在給誰用」；「統計口徑」改「統計方式」。
- 複跑：長句 0、引述 3（口號、第 8 頁原句、第 73 頁規則，三者都是原話比轉述有力）、但書 9%。數字密度高的段落是頁碼與年份，屬引用定位，保留。
- writing-phrase-ledger：初掃 1 處（引 Neurath「可以告訴…但不能替我們做決定」命中「可以…但不能」句型）→ 改成「專家能報告他們的研究結果，卻『不能替我們做決定』」，複掃 0 命中。
- 英文版同步：所有改動中英一起改。

## 冷讀

限制：任務指示「不要派子 agent」，冷讀由寫稿者本人在三關後，只讀去掉連結網址與 frontmatter 的正文重讀作答。獨立冷讀由主 session 另以 Codex 補做。

1. 論點是什麼？Neurath 1925 年起在維也納社會與經濟博物館替工人、學生做圖像統計，1936 年在海牙寫成《International Picture Language》：一個圖示代表固定數量、多就多排、不用面積、國家固定順序、七色、圖示像字母；把專家資料轉成圖的工作由 transformer（主要是 Marie Neurath）負責。✓
2. 作者怎麼說，和後來的研究差在哪？書靠推理、一個沒方法的「兩倍半」、教師反應；Haroz 2015 支持重複圖示與「只放資料相關的東西」，但疊的好處只到四五個，圖示當類別標籤反而變差；IZOSTAT 顯示規則照做也能只報成就，1935 後連規則都丟；山西同時代的圖為國家服務。✓
3. 讀完能做什麼？對系列問題多了什麼？用抽取、排列、簡化＋「捨掉了什麼」四題檢查象形圖，今晚拿一張圖寫一句話、轉黑白、寫下省略項；系列問題多了一個分法：規則可交給程式，轉換（補缺、取整數、選哪一句）不能自動，agent 出圖時就在當 transformer。✓
4. 看不懂或像中國用語的詞：初讀卡在「transformer」第一次出現沒定義 → 已補「轉換者」與定義句；「統計口徑」偏中國用法 → 已改。「斯達漢諾夫」有「模範工人」跟著，可懂。無規劃用語（order、範圍卡、弧線）出現。

## Codex 獨立冷讀（2026-12-14）

冷讀者：Codex，只讀中文正文（回答全文見 scratchpad `cold/ans/neurath-isotype.md`）。主張與今晚動作答對。中英同步改。

| 回饋 | 處理 |
|---|---|
| 「第四眼什麼也沒有」不知怎麼判斷 | 改：換成可檢查的說法（給沒看過的人看幾秒說出主結論，多看會找到次要比較，再看不該冒出新東西） |
| 「總數、分項、差額沒辦法同時畫對」想看實例 | 改：補數字例（一個圖示＝100 萬，A、B 各 140 萬各畫 1 個，合計 280 萬該畫 3 個），並接回圖冊糖的進出口例子 |
| 分布的「臉」看不懂 | 改：用書中布料測驗題寫出來（棉在北美、麻在蘇聯、天然絲在遠東、人造絲分在北美與歐洲），對 1936 書 p.85 的分布核對過 |
| 「四五個以內」指什麼 | 改：寫明是每一列（每個類別）疊的圖示數（Haroz 每個值 1–5）；tldr 同步 |
| 「agent 就是 transformer」與「不能自動做」矛盾 | 改：列出人要先決定的四件事（那一句話、資料與估計、單位與取整誤差、可省略項與圖說），之後排版、畫圖示、跑規則檢查交給 agent，最後人看省略部分 |
| 翻譯腔：一個遞減的數量、帶來教學效果的材料、危害了科學的規矩、公眾的受託人、一個沒有方法的數字 | 改：分別改成「由多排到少的一道斜坡（原文 a falling amount）」「只挑讀者需要學到的資料」「覺得它不夠嚴謹」「替讀者把關的人（trustee of the public）」「一個查不到怎麼測的數字」 |
| 規劃筆記腔：開頭兩句、「這裡只對規則」、H2「對『讀者看得懂的圖』多說了什麼」、「規則那一半」 | 改：開頭改成「下面的引文都來自⋯⋯」「你會拿到兩樣東西」；表格前改成說明表格內容；H2 改「哪些判斷能交給規則，哪些要人先決定」；「畫法的規則／轉換的判斷」 |
| 山西段會跳過 | 改：範圍卡要求保留，壓成兩段；H2 與開頭先講跟蘇聯不同的一點（統計不是給人民下結論用的），結尾接回做圖時要問的問題（讀者有沒有足夠資料自己判斷） |

複跑：check:references 本篇 0 錯、check:tw 0 blocking、register-scan 長句 0、phrase-ledger 0、check:no-emoji 過、check-process-leak 0。

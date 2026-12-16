# 審稿紀錄：西文排版規則搬到中文長圖，哪些要改：Lupton《Thinking with Type》

檔案：`src/content/posts/design/2026-12-10-infographic-lupton-thinking-with-type.md`（＋ `-en.md`）
日期：2026-12-15。三關依序跑完，問題直接改進中英兩檔。來源與逐條原文見 `.work/lupton-thinking-with-type/evidence.md`，原文快照在同資料夾 `sources/`。

## post-verify

來源取得：官方配套網站現站讀不到（內容頁 404、首頁 Cloudflare 驗證，2022 年後網域出現垃圾頁），Groundlane 讀 Wayback 逾時，改用 curl 打 Wayback CDX 與 `2020id_` 原始快照，取得 Letter、Text、Grid、Extras、首頁五頁與官方 TextEssay.pdf。Bringhurst 沒有官方公開正文，用出版社公開摘句（博客來等書頁簡介）與 Rutter webtypography.net 2.1.2（Exa 讀到；Groundlane 被 JS 驗證擋）。clreq 以 curl 抓 2026-11-04 版全文。

🔴 已修
1. 初稿寫 Lupton「主持 MICA 碩士班、長年在 Cooper-Hewitt 策畫」用現在式：來源是 2009 年版作者介紹，現職未核 → 改成「在 MICA 教平面設計，也在 Cooper-Hewitt 策畫當代設計展多年」，不寫現職頭銜。
2. 初稿寫「她也提到傳統的看法：排版應該像透明的水晶杯」，讀起來像 Lupton 自己的主張；原文是 1980 年代設計師挑戰的「classical model」→ 改寫成長文回顧古典比喻、1980 年代設計師開始挑戰。
3. 初稿寫 Text 部分「是整本書和中文最容易衝突的地方」：沒讀全書 → 改成「三部分裡」。
4. 初稿寫繁中版「是近年最新的入門書之一」：無來源 → 刪。
5. 初稿寫「Bringhurst 站在水晶杯那一邊」：Bringhurst 沒有用這個比喻 → 改成「立場比較接近水晶杯」，根據放在後面兩句摘句。
6. 初稿寫「網路上授權引用的段落」：Rutter 網站是否取得授權未核 → 改成「網路上引用的原文段落」。

🟡 已修
7. 「一行只剩七、八個字，讀者幾乎每看一眼就要換行」是本站推想 → 改成 clreq 自己寫的理由（避免頻繁換行、串行）。
8. 「瑞士設計師把這套方法發展完整」→ 原文 devised，改「發展出」。
9. 結尾「問題多半在層級，不在字」無根據 → 改成檢查順序「先回頭檢查層級，再調字」。
10. en 版 Bringhurst 核心句：英文原句（1.1.1）讀不到 → en 版改成轉述、不加引號，出處寫明是中文版出版社摘句。
11. 「45 到 75 字元」是從 Rutter 讀到的 Bringhurst 原文 → 正文標明「原文段落見 Rutter」，表格內也附連結（轉引在正文就標）。

🟢 Confirmed（逐條對原文，細節見 evidence 表）
- 書目：2004 初版、2024-03 第三版（32 頁新內容、世界文字專章、可變字型、可讀性與無障礙）、韓文章作者；繁中版商周 2026-03、林庭如譯、譯自第三版；Bringhurst 1992 初版、繁中網路與書 2021、陳中寬譯。
- 長文：help readers avoid reading、attacks on linearity、crystal goblet 與 1980 年代、interface to the alphabet／allowed to fail、圖示不通用、留白與 Tufte、1980 年代末 HCI 螢幕閱讀、不耐煩來自文化。
- Letter：1/72 英寸、Scale is relative 與 32 吋螢幕、不要壓扁拉長、Type Crimes 三條、沙拉比喻與 x-height、等高／舊式數字、typeface vs font。
- Text：kerning 與 W Y V T、白字黑底加字距、120% 預設行距、對齊用途、直排、段落 em 縮排與首段不縮、層級線索與 no more than three cues、斜體為標準強調。
- Grid：黃金比例兩派、Not all the space has to be filled、hang line、瑞士模組網格、10/12、42 行 7 模組、Don't force it。
- clreq：行長 17–40／≥10／橫排 ≤48／整數倍、報刊較短；行距 50–100% 與「超過不會更易讀」；段首縮兩字與西文首段不縮；粗黑體強調、着重號未收入教育部手冊；密排與加大字距的用途；行首行尾對齊；直排西文旋轉與縱中橫；標題占行。
- Rutter 2.1.2 引文逐字（45 to 75、66、widely regarded）。
- 推算：120% 行高 → 行間 0.2 字高，小於 clreq 下限 0.5。

範圍聲明：只檢查了文中提出的宣告。

## post-review

- 機械檢查：check:references 兩檔無錯（全站唯一 error 是同批 tufte-beautiful-evidence 的 -en 還沒寫好，非本篇）；check:tw 0 blocking；check:no-emoji 過；check-process-leak 兩檔 0；check-post-quality 原本警告 tag `visualization` 與內文不對應 → 拿掉，tags 改為 infographic, reading-guide, book, cjk, traditional-chinese（全是既有 tag）。
- frontmatter：category design、type deep-dive、series 中英各自名稱、order 90、lang 正確、互連格式正確（無 /en/）。
- tldr：資訊型，第一句就是照用／要改的結論，接著給 clreq 三個數字和強調做法，最後一句是不要搬的三條；無自指、無「不是…而是」。description 描述讀了什麼、對照什麼，與 tldr 不重複。
- 結構（book-guide-contract 正文先後）：開頭三段＝誰、何時、為何寫給誰＋讀哪幾部分（官方網站摘錄與長文、現站已失效改讀 Wayback）與為什麼能代表全書骨架、兩個限制（第二版、Bringhurst 無公開正文）＋讀完能做什麼 ✓；1a 核心主張引原文（help readers avoid reading、interface to the alphabet），並以 Bringhurst 摘句對照 ✓；2 字、文字、網格三部分的論點與例子先講完 ✓；3／4 對照表逐點比 Lupton／Bringhurst 與 clreq，分照用、要改、用不到，第三版的擴充放在值不值得讀 ✓；5 兩本書今天值不值得讀 ✓；6 回答系列問題「規則有實驗、共識還是作者主張」，加三類判斷法 ✓；7 今晚四項檢查＋十秒測試 ✓。
- 檢法：遮掉對照表以後，讀者能說出 Lupton 的三部分規則與核心主張 ✓。對照與限制段約占正文三成，未超過一半。
- 範圍卡：聚焦問題公開摘錄答得了，不用縮題。範圍卡要的「行長」Lupton 摘錄沒有數字，改用 Bringhurst（Rutter 轉引）當西文代表。標點禁則與中英混排在 order 89 已講，本篇只連結（系列重複規則）。
- 圖表：用一張比較表（規則 × 西文 × 中文 × 長圖做法），比較矩陣用表格就夠，不另畫 diagram。
- inline 連結：Lupton、第三版、繁中版、clreq、長文、Letter／Text／Grid 摘錄、Wayback 首頁、Bringhurst 繁中版、Rutter、Tufte 篇、order 89 篇、總覽都在第一次出現處連結。
- 站內連結：只連 written-posts.txt 裡已上線的 order 0、27、89；同批的單章導讀未提及。
- 正文無規劃用語；H2 都寫內容，沒有固定標籤。

## post-polish

- register-scan（zh）修改前：長句 13 句、但書 11%、引述區塊 1、數字密度 4 段 ≥4。
- 處理：拆開作者介紹、網站說明、兩個限制、讀完能做什麼、水晶杯段、Bringhurst 摘句、圖示與留白段、Type Crimes、kerning、層級線索、clreq 介紹、Rutter 轉引、第三版新內容共 13 句。修改後長句 1 句（61 字的出版社新內容列舉，保留）。
- 數字密度：作者介紹段（年份）、Letter 首段（1/72、12 點、32 吋是同一個例子）、基線網格段（10/12、42、7、6 是同一個算例）、長圖起點段（17、40、10 是 clreq 一組數），屬例子本身，保留。
- 姓名當主詞 0 段；模板化轉折 0；一般英文術語 0；phrase ledger 無命中。
- 英文術語保留處：kerning、tracking、x-height、small caps、hang line、baseline grid 第一次出現附中文；原文引句保留英文並在同段給中文意思。
- 保真回讀：從頭讀到尾一次，開頭三段交代對象與限制，不像查證流水帳；英文版依修改後的中文同步。

## 冷讀

自己先做的冷讀（只讀渲染後正文，不看研究筆記與規劃表）：

1. 論點是什麼？——Lupton 2004 年的字體排印入門書（第三版 2024、繁中 2026），主張排版最體貼的功能是幫讀者少讀、是字母的介面；書分字、文字、網格三部分，具體規則如字不要拉歪、行距預設 120%、首段不縮排、層級不超過三種線索、斜體強調、以行距為單位的基線網格。答得出。
2. 作者怎麼說、和後來（中文規範）差在哪？——Bringhurst 主張排版隱形、行長 45–75 字元；clreq 給中文行長 17–40 字、行高 1.5–2 倍、每段縮兩字、用粗黑體強調；層級與網格兩邊一致，小型大寫等用不到。答得出。
3. 讀完能做什麼？對系列多說了什麼？——用四項檢查改自己的長圖；系列「規則有實驗、共識還是作者主張」：這些幾乎都是共識與規範，中文標籤沒有直接實驗，所以先照規範排再找人測。答得出。
4. 看不懂或像中國用語的詞——「字偶間距表」「懸掛線」是第一次出現的譯詞，都附英文；「着重號」照 clreq 與教育部用字；未發現規劃用語。

獨立冷讀由主 session 另以 Codex 補做。

### Codex 獨立冷讀（主 session 另做，2026-12-15）

冷讀全文：`/private/tmp/claude-501/s/118061649498/scratchpad/cold/ans/lupton-thinking-with-type.md`。第 3–5 題逐條處理（中英同步）：

1. 卡住的地方
   - 「the interface should be allowed to fail」：補一段說明「失靈」放回介面比喻的意思（好用的介面讓人感覺不到，注意到排版就算失靈，Lupton 說有時是故意的），舉 Text 摘錄裡 Jan van Toorn《Design beyond Design》（2004）換人說話時文字滑進頁邊的例子。
   - 等高與等寬數字：改寫成等高（lining）管高度、等寬（tabular figures）管寬度；補 OpenType 規格 tnum／lnum 是兩個不同功能（tnum 範例就是讓舊式數字在欄裡對齊），表格要的是等寬。「值不值得讀」段原寫「表格要用等高數字」一併改成等寬。
   - 12 點節奏：補 Lupton 的標題例子（18 點字配 24 點行距＝兩格）和圖片做法（上緣對齊格線、高度裁成整數個模組，6 行模組＝72 或 144 點；摘錄原文「These modules govern the placement and cropping of pictures」）。
   - 單行標題占三行：補「標題本身一行、其餘是上下空白」；clreq 沒規定上下怎麼分，寫成作者建議（多的空白放上面，五行時上二下一），用「我會」標明是本站做法。
   - 少於 10 字：今晚第 1 項改成判準：手機上字級優先，不低於〈手機與中文版面的圖怎麼改〉的下限（約 2.3 公釐）；字級到下限仍不足 10 字就改版面（拿掉並排、加寬文字區、拆到下一段畫面），不再縮字。
2. 用語
   - 「官方配套網站」→「官方網站」（正文、description、參考資料）；en 的 companion site → official website。
   - 「着重號」→「字下加點的強調點（clreq 稱「著重號」）」。
   - 翻譯腔：「字母的介面」→「讀者和文字之間的介面」；「不要找模糊的過渡」→「要讓每種字體一眼看得出差別，不要挑兩種長得差不多的」；typeface／font 改成「字體是一套字的長相，字型檔是讓電腦能用這套長相的軟體」；「管行與段的度量」→「管每行多長、行與行多近、段落怎麼開頭」。
3. 筆記感與會跳過的開頭第二段
   - 開頭重排：第一段先講讀者的問題（西文規則套到中文長圖會出的錯）與讀完能改的四件事；第二段介紹作者與書；揭露壓成第三段一段話（讀官方網站公開段落、網站關閉改引 2020 存檔、屬第二版、Bringhurst 只引摘句與引文）。
   - 刪「同篇要對照的」「正好是書的骨架」；「系列一直在問」改成「規則背後是實驗、共識還是作者主張，決定你能多放心照做」。

改後重跑：check:references 0 error；check:tw 0 blocking；register-scan 長句 1 句（出版社新內容列舉，保留）；check:no-emoji 過；check-process-leak 兩檔 0；check-post-quality 無問題。

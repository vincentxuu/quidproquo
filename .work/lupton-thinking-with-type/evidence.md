# 查證紀錄：Lupton《Thinking with Type》導讀（order 90）

文章：`src/content/posts/design/2026-12-10-infographic-lupton-thinking-with-type.md`（＋ `-en.md`）
查核日期：2026-12-15

## 取得正文的過程

- 官方配套網站 thinkingwithtype.com：
  - Groundlane `web_fetch` 抓 `https://web.archive.org/web/2020/http://thinkingwithtype.com/`：DEADLINE_EXCEEDED（browser-navigate 逾時）。
  - curl 直接打 Wayback CDX API 成功，列出 2018–2021 的存檔網址；之後用 `web/2020id_/` 原始模式下載 `contents/letter/`、`contents/text/`、`contents/grid/`、首頁、`extras/` 五頁，轉純文字存在 `sources/`。letter 頁的 2020 快照實際時間是 20201111215308（`curl -I` 的 location）。
  - Extras 頁列出官方提供的 PDF；下載 `misc/TextEssay.pdf`（9 頁，〈Text〉章開頭長文，頁腳 text | 65–76），pdftotext 存為 `sources/text-essay.txt`。`misc/Type_Basics.pdf` 的存檔是 HTML，不是 PDF，沒有用。
  - 同一天稍晚 Wayback 回「Temporarily Offline」，所以 webtypography.net 的 Wayback 版本沒抓到（改用 Exa，見下）。
  - 現站：`curl http://thinkingwithtype.com/` 回 Cloudflare 驗證頁，`/contents/text/` 回 404。CDX 顯示 2022–2023 年網域上出現大量垃圾 SEO 頁（例如 `/71dz1ceo/...html`），表示網域易手。正文只寫「網站已經讀不到，原網址只剩錯誤頁」。
  - 摘錄的版本：網站 Extras 頁寫「Now available, Thinking with Type, Second Edition, Revised and Expanded. With forty-eight pages of new content」，頁尾 Copyright 2009，所以判斷摘錄屬第二版。長文引用文獻最晚到 2004（Lessig），頁碼 65–76，版次無法確定，正文只寫「〈Text〉一章開頭的長文」。
- Bringhurst：沒有官方公開正文（books-public-text.md 已盤點）。用兩個來源：
  - 出版社公開摘句（博客來、金石堂、weightbooks 書頁的內容簡介相同，Exa 搜尋結果讀到全文簡介）：「字體排印的存在，是為了榮耀文字內容。」「排版者應該像其他藝術家或手工藝人一樣，遵循一條原則：做好自己的工作，之後便隱於無形。」
  - Richard Rutter, webtypography.net 2.1.2：Groundlane 回 JS 驗證頁、curl 被擋；Exa `web_fetch_exa` 成功讀到全文。2.2.1 也讀到，但正文沒用，未列參考資料。webtypography.net/1.1.1 與 /toc/ 讀不到（jina：Bad or missing id；Exa：CRAWL_HTTP_500／EMPTY），所以 "Typography exists to honor content" 英文原句沒有核到，en 版改寫成轉述（"the idea that typography exists to honor the content of the text"），不加引號。
- clreq：curl 下載 https://www.w3.org/TR/clreq/（W3C Group Note Draft 04 November 2026），抽出 `lang="zh-hant"` 段落比對。

## 逐條核對（正文主張 → 原文）

| 主張 | 原文／出處 | 結果 |
|---|---|---|
| 2004 初版、2024-03 第三版 | AIGA 頁：「The first edition of Thinking With Type came out in 2004. A revised and expanded 3rd edition ... March 2024」；PAPress：Publication Date 03/12/24 | ✓ |
| 第三版多 32 頁、世界文字專章、可變字型、可讀性與無障礙 | PAPress 書頁條列 | ✓ |
| 韓文一章 Taekyeom Lee 等人 | UW–Madison 2024-05-15：「coauthor of a new chapter on Korean Typography ... with Jung Jang」 | ✓ |
| 繁中版 商周 2026-03、林庭如譯、譯自第三版 | 三民／博客來／天瓏：替代書名 Thinking with Type: 3rd Edition Revised and Expanded，出版日 2026/03/12（誠品 03/11、讀墨電子 03/10） | ✓ 正文寫 2026 年 3 月 |
| Lupton MICA、Cooper-Hewitt、2007 AIGA 金獎 | 存檔 Extras「About the Author」（2009 年版介紹）：director of the Graphic Design MFA program at MICA；curator of contemporary design at Cooper-Hewitt since 1992；2007 recipient of the AIGA Gold Medal | ✓ 現職未核，正文用「教平面設計」「策畫多年」不寫現職頭銜 |
| 副標寫給設計師、寫作者、編輯和學生 | Extras：「Thinking with Type: A Critical Guide for Designers, Writers, Editors, and Students」 | ✓ |
| 網站是教學輔助 | Extras：「This site was designed as a classroom companion to the book」 | ✓ |
| "help readers avoid reading" | text-essay p.65 逐字 | ✓ |
| 縮排、連結、頁碼標題索引 | p.65「From a simple indent ... to a highlighted link」；p.69「page numbers and headings ... index, appendix ... table of contents」「attacks on linearity」 | ✓ |
| 水晶杯與 1980 年代 | p.74「Graphic designers embraced the idea of the readerly text in the 1980s ... In place of the classical model of typography as a crystal goblet for content」 | ✓ |
| "an interface to the alphabet"、"should be allowed to fail" | p.76 逐字；「Readers usually ignore the typographic interface」 | ✓ |
| 圖示不通用 | p.75「text can often provide a more specific and understandable cue than a picture. Icons don't actually simplify the translation ... because they require explanation in multiple languages」 | ✓ |
| 留白不一定體貼、Tufte | p.76「White space is not always a mental kindness ... Edward Tufte ... argues for maximizing the amount of data conveyed on a single page」 | ✓ |
| 1980 年代末 HCI：螢幕與紙一樣快；不耐煩是文化 | p.75「HCI studies conducted in the late 1980s proved that crisp black text ... as efficiently from a screen」「The impatience of the digital reader arises from culture」；註：Gould et al. 1987 | ✓ |
| 1 點 = 1/72 英寸；Scale is relative；12pt 32 吋螢幕 | letter.txt | ✓ |
| 不要壓扁拉長、筆畫變形、選窄體寬體 | letter.txt Size width 段 | ✓ |
| Type Crimes 三條 | extras.txt：Vertical or Horizontal Scaling、Dumb quotes（hatch marks 只用於英寸英尺）、Pseudo Italics（true italic is not just slanted） | ✓ |
| 沙拉比喻、x-height 對齊 | letter.txt Mixing Typefaces | ✓ |
| 等高／舊式數字 | letter.txt Punctuation 段 | ✓ |
| typeface vs font | letter.txt Some Commonly Abused Terms | ✓ |
| kerning W Y V T；tracking 白字黑底 | text.txt | ✓ |
| 行距 120% 預設、10/12 | text.txt Line Spacing「The default setting in most layout and imaging software is 120 percent」 | ✓ |
| 對齊：書名頁置中、詩靠左 | text.txt Alignment | ✓ |
| 直排：拉丁字堆疊不穩、中文傳統直寫、轉 90 度 | text.txt Vertical Text | ✓ |
| Paragraphs do not occur in nature；em 縮排；首段不縮；段後間距 | text.txt Making Paragraphs | ✓ |
| 層級線索空間／圖形、≤3 cues、重複可接受、斜體為標準強調 | text.txt Heirarchy | ✓ |
| 黃金比例兩派 | grid.txt | ✓ |
| 多欄 "Not all the space has to be filled"、hang line | grid.txt | ✓ |
| 瑞士 1950–60 年代模組網格 | grid.txt「In the 1950s and 1960s, Swiss graphic designers ... devised modular grid systems」 | ✓ |
| 10/12、42 行切 7 模組各 6 行、Don't force it | grid.txt Baseline Grid | ✓ |
| 每部分附課堂練習；模組網格練習只用一種字級與靠左 | letter／text／grid 的 Project 段 | ✓ |
| Blauvelt "principles without dogma" | home.txt | ✓ |
| QuarkXPress、Type 1 | text-essay p.69；letter.txt Font Formats | ✓ |
| Bringhurst 1992 初版 | 圖書館 MARC：Hartley & Marks [1992] 1st ed.（Exa 搜尋） | ✓ |
| 《字體的技藝》網路與書 2021、陳中寬譯 | 國圖 ISBN 資料、博客來（2021/09/01） | ✓ |
| 45–75 字元、66 理想、"widely regarded" | Rutter 2.1.2 引文逐字 | ✓（轉引：正文寫「原文段落見 Rutter」） |
| clreq 作者與版本 | clreq 首頁：Chinese Layout Task Force within the W3C Internationalization Interest Group；Group Note Draft 04 November 2026；Group Note Drafts are not endorsed | ✓ |
| 行長 17–40、≥10、橫排 ≤48、直排 ≤55、行長為字級整數倍、報刊行長較短 | clreq 7.1.1（hant 第 399、404 段） | ✓ |
| 行距 50–100%、超過不會更易讀、行高＝字級＋行距 | clreq 7.1.1「版心的行距多半介於字型大小的50%–100%之間 ... 就算超過字型大小，也不會因而增加易讀性」 | ✓ |
| 段首縮兩字、所有段落縮、首段不縮多見於西文書、或不縮加段間距 | clreq 6.2.1（hant 第 272–276 段） | ✓ |
| 強調用粗黑體；着重號；教育部手冊未收 | clreq 3.1.1.3「內文中也會使用字重較粗的黑體作為特定文字的強調」；5.3.1 | ✓ |
| 密排、方形字框；加大字距用於標題、圖說、詩詞、兒童書 | clreq 7.1.1「文字應為密排」；6.2.2（hant 334–337） | ✓ |
| 行首行尾對齊（除末行） | clreq 7.1.1 | ✓ |
| 直排西文順轉 90 度；兩三位數縱中橫 | clreq 2.1.3（hant 53、70） | ✓ |
| 標題占行，單行占三行、雙行占五行 | clreq 7.1.1 定版 | ✓（clreq 寫的是定版要求的寫法範例） |
| 中英 ≤1/4 字寬 | clreq 6.3.3；細節交給 order 89 那篇 | ✓ |
| 120% 行距 → 行間只剩兩成字高 | 算式：行高 1.2 倍 − 字高 1 倍 = 0.2 | ✓（本站推算） |
| 中文圖表標籤沒有直接實驗 | 系列總覽與 order 89 篇既有說法；seg-C 研究筆記「中文圖表上的標題、標註效果沒有直接證據」 | ✓ |

## 範圍卡對照

- 聚焦問題「西文排印規則搬到中文長圖，哪些要改？」：公開摘錄涵蓋字、文字、網格三部分，足以回答，不用縮題。
- 「講：字、行、網格；3 版 2024、繁中 2026；對照 clreq」：都有。行長規則摘錄裡沒有（Lupton 摘錄沒寫行長數字），改用 Bringhurst（經 Rutter 轉引）當西文代表，正文已標轉引。
- 「讀完後讀者能：中文長圖改用 clreq 的行長、標點與中英混排規則」：行長、行距、段落、強調寫在本篇；標點禁則與中英混排在 order 89 已逐條講，本篇連過去不重複（系列重複規則）。

## Codex 冷讀後補查（2026-12-15）

| 主張 | 原文／出處 | 結果 |
|---|---|---|
| van Toorn《Design beyond Design》2004，換人說話時文字滑進頁邊 | text.txt：「design beyond design Book spread, 2004. Designed and edited by Jan van Toorn. Lines and blocks of text slide into the margin to mark changes of voice in an ongoing conversation.」 | ✓ |
| 等寬（tabular）與等高（lining）是兩個 OpenType 功能，舊式數字可等寬 | Microsoft OpenType 註冊功能表（jina 讀全文）：lnum「changes selected non-lining figures (digits) to lining figures」；tnum「Replaces figure glyphs set on proportional widths with ... uniform (tabular) widths ... Example: The user applies this feature to get oldstyle figures that align vertically in a column.」 | ✓ |
| 標題 18/24；模組決定圖片擺放與裁切 | grid.txt：「such as 18/24 for headlines」「These modules govern the placement and cropping of pictures as well as text」 | ✓（72／144 點為 6 行 × 12 點的推算） |
| 占行：單行標題占三行＝標題一行＋空白；clreq 未規定上下分配 | clreq 7.1.1「「三行」「五行」則指的是基本版式中行所占的空間」；7.1.3 無分配規則 | ✓（上二下一是本站建議，正文用「我會」） |
| 手機字高下限約 2.3 公釐 | order 89 篇 tldr（已上線、已核） | ✓ |

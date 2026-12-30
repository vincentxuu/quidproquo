# 查證紀錄：Monmonier《How to Lie with Maps》（order 43）

日期：2026-12-19
文章：`src/content/posts/design/2026-12-10-infographic-monmonier-lie-with-maps.md` 與 `-en.md`
規格：二手材料導讀；沒有讀全書，正文開頭第三段明確列出材料類別（出版社公開第 3 版導論全文、Monmonier 2005 回顧文章、出版社書介、Levine 2018 第 3 版書評）。原有來源檔保留在 `.work/monmonier-lie-with-maps/`（`src-monmonier-2005.md`、`src-ucp-course-intro.txt`）。

## 來源與讀取程度

| 來源 | 類型 | 讀取 | 用途 |
|---|---|---|---|
| Monmonier, *How to Lie with Maps*, 3rd ed. (2018), University of Chicago Press 書頁 https://press.uchicago.edu/ucp/books/book/chicago/H/bo27400568.html | 出版社書目＋書介 | ✅ 抓到全文 | 出版年、版次、書介、推薦語、目次 |
| 同上第 3 版 Introduction（出版社公開 course_intro PDF）https://press.uchicago.edu/dam/ucp/books/pdf/course_intro/978-0-226-43592-3_course_intro.pdf ；本地檔 `src-ucp-course-intro.txt` | 作者原文（書第 1 章） | ✅ 全文 | 核心主張、cartographic paradox、healthy skepticism、a single map is but one of indefinitely large number of maps、目錄 |
| Monmonier (2005), "Lying with Maps", *Statistical Science* 20(3): 215–222 https://projecteuclid.org/journals/statistical-science/volume-20/issue-3/Lying-with-Maps/10.1214/088342305000000241.pdf ；本地檔 `src-monmonier-2005.md` | 作者本人公開文章（書的回顧） | ✅ 全文（本地文字檔通讀） | Huff 書名來源、第 1 版與第 2 版差異（72 筆文獻）、白色謊言、自欺與軟體預設、比例尺與世界地圖不放比例尺、人數面量圖、點陣圖、分級預設五級、出生率例子、數線、政治操弄式兩張地圖、視覺相似度最佳化、Huff 鋼鐵圖 |
| Levine (2018), Review of *How to Lie with Maps, Third Edition*, *Cartographic Perspectives* 91 https://cartographicperspectives.org/index.php/journal/article/view/1498/ | 獨立書評 | ✅ 全文 | 第 3 版新增影像地圖／禁止性地圖／快速地圖三章、舊章更新不平均、政治宣傳章仍停在冷戰與納粹、1854 霍亂地圖未連近年案例、仍值得讀、「able guide」 |
| 作者官網書頁 https://www.markmonmonier.com/how_to_lie_with_maps__3rd_ed_134690.htm | 作者書頁（出版社書介轉載） | ✅ | 與出版社書介對照 |
| Brewer & Pickle (2002) https://bpb-us-e1.wpmucdn.com/sites.psu.edu/dist/1/84355/files/2024/05/Brewer-Pickle_2002_Epi-Choropleth-Classing_Annals.pdf | 實證（n=56） | ✅ 先前研究全文（new-maps-uncertainty M-3） | 分位數在一般讀圖題最好、自然斷點與改良等距較差、共用圖例改善比較 |
| Schiewe (2019) https://link.springer.com/article/10.1007/s42489-019-00026-y | 實證（n=260） | ✅ 先前研究全文（M-4） | 小區極值 30–40% 被漏看；3.8%／93.1% 選較深那張 |
| Słomska-Przech & Gołębiowska (2021) https://www.mdpi.com/2220-9964/10/2/69 | 實證（n=366） | ✅ 先前研究全文（M-21） | 同資料面量圖表現最好 |
| Battersby & Montello (2009) https://people.geog.ucsb.edu/~montello/pubs/area_estim.pdf | 實證 | ✅ 先前研究全文（M-15） | 麥卡托對腦中地圖形狀影響很小甚至沒有 |
| Lapon, Ooms & De Maeyer (2020) https://www.mdpi.com/2220-9964/9/4/196 | 實證（n=97,082） | ✅ 先前研究全文（M-17） | 準確度因投影有差，但不足以說腦中地圖反映特定投影 |
| MyGoPen 2025 空污紫爆查證 https://www.mygopen.com/2025/05/AQI.html | 查核報導 | ✅ 先前研究全文（M-27） | 2025-05 環境部黃色「普通」vs 民間 WHO 色階紅紫 |
| 銳傳媒 2014〈從人口地圖看藍綠版圖〉https://vigormedia.tw/%e5%be%9e%e4%ba%ba%e5%8f%a3%e5%9c%b0%e5%9c%96%e7%9c%8b%e8%97%8d%e7%b6%a0%e7%89%88%e5%9c%96-9dccc0008ab3/ | 評論 | ✅ 先前研究全文（M-33） | 北北基桃一般地圖約 10% 面積、人口地圖近 40% |

## 書主張的雙來源對照

- 核心主張「地圖必然要說白色謊言」：導論原文 "Not only is it easy to lie with maps, it's essential"、"an accurate map must tell white lies"；2005 文章 "White lies like these are unavoidable if maps are to tell the truth without burying it in meaningless details"；Levine 書評摘要 cartographic paradox（selection, reduction, simplification）。→ 寫成「書主張」有兩份以上獨立來源。
- 目的「健康懷疑非犬儒」：導論 "health skepticism... not to foster either cynicism or deliberate dishonesty"；Levine 書評 "create a culture of healthy skepticism"。→ 對上。
- 「自欺／軟體預設」：2005 原句 "prevaricating mapmakers often lie more to themselves than to an audience"、"default settings are some of the worst offenders"；導論也有 "mapmakers can also easily lie to themselves and others... software developers have also made it easy... select an inappropriate projection or a misleading set of symbols"。→ 對上。
- 「同一份資料無限多張地圖」：導論 "a single map is but one of an indefinitely large number of maps..."；Levine "every map inevitably presents only one of many possible propositions"。→ 對上。
- 白色謊言例子（比例尺 1:24,000 vs 1:250,000 Spring Mills；世界地圖不放比例尺）：僅 2005 文章直接寫（作者本人公開文章）。文中以作者文章為出處陳述，未寫成「書中第 N 章」。
- 操弄例子（出生數面量圖、點陣圖、五級預設、分位數埋掉猶他、等距切開德州與亞利桑那、平均與零斷點、兩張相反地圖、數線、超大分級警告、兩圖相似度最佳化）：出自 2005 文章；Levine 書評也概述書以分類與空間統計會誤導為主題。正文只說「他在文章裡」或「書裡示範」，未自造章節位置。
- 麥卡托政治宣傳與 Gall-Peters：Levine 書評轉述（原文明指第 8 章與頁碼 108–112）；正文標「書評轉述」。
- 第 3 版改版細節（新增三章、舊章更新不平均、政治宣傳仍停冷戰／納粹、1854 霍亂未連近年水污染）：Levine 書評。正文標明是書評指出。
- 第 1 版 72 筆：2005 作者自述；正文標明「他在 2005 年文章裡承認」。

## 後續研究修正（引自 new-maps-uncertainty.md 的 ✅ 全文閱讀）

- 分級／讀者：Schiewe 2019 260 人 dpa／Spiegel Online；3.8%／93.1%；小區漏看約 30–40%。
- 分級最佳法衝突：Brewer & Pickle 2002 n=56 九組死亡率地圖；分位數最佳，自然斷點與改良等距較差；共用圖例使比較題答對率從 43.3% 到 71.7%（正文寫「四成多到七成左右」）。與 Monmonier 偏好等距（猶他極端值）並列為任務不同，不選邊。
- 面量圖表現：Słomska-Przech & Gołębiowska 2021 n=366 同資料三種圖，面量圖最好。
- 麥卡托效應：Battersby & Montello 2009；Lapon et al. 2020 n=97,082。正文分開「幾何失真」與「認知影響」。
- 未使用 🟡 來源（Montello & Battersby 2021、Communication Reports 2024 等）當主要依據。

## 正文限制

- 明確聲明沒有讀完整本書、列出四類材料；不談章節細節。
- 未使用 archive.org 借閱、盜版、Google Books 片段。
- 只引作者公開文章與出版社公開導論原文；未自行引用書中未公開原句。

## toolDegradation

- Groundlane `web_search` 第一次並行四查時三筆回 `CONCURRENCY_LIMIT`（queue full）；改為單筆／兩筆依序查詢後成功。
- 一次並行搜尋被中斷（aborted），後續改用已讀來源，不再補抓。
- `web_fetch` 抓 Cartographic Perspectives PDF 只回部分文字（前約 9000 字），改用 `curl -A` 下載 HTML 全文解析補齊書評後半與參考文獻。
- UCP 書頁、作者官網、PolicyViz podcast 頁（僅節目介紹，無逐字稿，未當引用）、DataJournalism longread（引用 Monmonier 觀點，僅作背景核對，未列入正文）成功。
- 未使用 archive.org、Google Books。

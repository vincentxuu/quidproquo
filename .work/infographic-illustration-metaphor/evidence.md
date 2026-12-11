# 查證紀錄：插畫、隱喻與主視覺（order 64）

日期：2026-12-12。全文快照在 scratchpad（pdfs/my-*.txt、B-46/B-52/B-54.txt），本檔只記結論與原文。

## 工具與降級（toolDegradation）
- Groundlane MCP：web_search、web_fetch 可用（Cheng 2026 Springer 頁、AERA 摘要、Yang 2026 全文、Ziemkiewicz 2008 PDF）。之後 web_fetch 連續回 502／stream closed（Brom、Liu & Su、Boy）。
- 降級到本機 curl + pdftotext 直接抓原始 PDF（Brom 作者稿、Boy、Kim、Huang、MetaClimage、Plass、Dhawka、2025 racial homophily、江靜之 airiti 摘要頁）。
- ScienceDirect（Lindner 2020）本次 curl 回 reCAPTCHA；用研究階段已存的全文 B-54.txt 核對。check:links 對它回 403（擋機器人）。

## 逐條核對
| 文中宣稱 | 來源 | 結果 |
|---|---|---|
| Sundararajan & Adesope 2020：無關細節組平均低 0.33 SD | B-46 全文 Table 2：random-effects g+ = −0.33, k=68, N=7,521 | Confirmed |
| 一直在畫面上 −0.43；短暫出現未顯著 | Table 3 Presence：Constant −0.43*（k=47）；Intermittent −0.12, CI [−0.57, 0.33] | Confirmed |
| Cheng et al. 2026：g = −0.16；理解最明顯；樣本數、語言、環境調節 | Springer 摘要＋AERA 摘要："small but statistically significant negative effect… (g = −0.16)… comprehension (g = −0.19)… sample size, language of seductive text, and learning environment significantly moderate" | Confirmed（只讀摘要，文中已註明）。注意：第一作者是 Chao Cheng，研究筆記寫成 Wang et al.，已在文中更正為 Cheng、Wu、Wang 與 Wang |
| 2023 Instr Sci：diversion 而非 disruption；約 250 人 | seg-B 已核：摘要 N=247、方法段 N=248；"diversion, and not disruption" | Confirmed |
| Noetel 2021：coherence 證據穩健 | seg-B 已核 OSF 預印："robust evidence for… coherence/removing seductive details" | Confirmed |
| Plass 2014：疫苗怎麼運作；暖色與像臉形狀各自提高理解 | my-plass.txt："A multimedia learning environment on immunization"；"Comprehension was facilitated by warm colors and round face-like shapes, independently as well as together." | Confirmed（初稿寫「免疫系統、細胞」已改） |
| Brom 2018：理解 d 約 0.3 | my-brom.txt："comprehension (k = 14, d+ = 0.317)" | Confirmed |
| Liu & Su 2024：加臉統合分析方向一致 | B-52.txt：transfer SMD 0.28、retention 0.31、comprehension 0.46，皆 p<0.001；33 個實驗 | Confirmed |
| Yang 2026：179 名大學生、火山與冰河、三組；概念圖記憶與推論較好；高能力受益最多、低能力未顯著且不能斷定無效 | Frontiers 全文摘要與結論段 | Confirmed |
| Lindner 2020：科學與數學試題；表徵圖提升表現與愉悅；裝飾圖無影響 | B-54.txt highlights："RPs enhanced performance, ease and test-taking pleasure"；"DPs did not affect performance, ease and pleasure"；n=404 | Confirmed |
| Harrison 2015：500ms 形成穩定判斷，色彩與複雜度 | seg-B ✅ 原文句 | Confirmed |
| Kim 2023：有效縮圖組合資料重點、標示、可辨認物件 | my-kim.txt 摘要："a data summary with highlights and data labels, and a visual legend with text labels and Human Recognizable Objects (HROs)" | Confirmed |
| Ziemkiewicz 2008：33 名大學生、treemap vs node-link、容器 vs 階層問法；不相容較慢但未顯著、練習後消失；相容優勢與正確率相關 | my-zk.txt："t(139) = 1.05, p = 0.297… not statistically significant"；"the compatibility effect decreases with experience… slightly reverses by the third session"；"strongly correlated with that participant's overall accuracy" | Confirmed。研究筆記寫「不相容會變慢」未提不顯著，文中改為照原文寫 |
| Huang, Lee & Nobre 2025：128 名新手、類比幫助並遷移、效果隨複雜度變 | my-analogy.txt 摘要 | Confirmed |
| MetaClimage 2025：隱喻較難懂、較美、效力無差 | my-meta.txt："rated as more difficult to understand, yet more aesthetically pleasant than literal images, but did not differ in efficacy and arousal" | Confirmed（初稿寫「照片」，原文是 literal images，已改「字面圖片」） |
| Boy 2017：效果非常相似、作者原本預期人形較好 | my-boy.txt："very similar effects on empathy and prosocial behavior"；seg-B："Contrary to our expectations" | Confirmed |
| Morais 2021：N=788、至多很小的效果 | seg-B（firecrawl 取 ACM PDF）："at best, a small effect on money allocation" | Confirmed |
| 2025 racial homophily：族群一致時情緒變化稍大 | seg-B ✅："racial concordance had a modest but significant effect on changes in affect"；N=720 | Confirmed |
| Dhawka 2022：邊緣群體畫成同質的簡單人形 | 2210.02660 第一頁標題 Representing Marginalized Populations: Challenges in Anthropographics；seg-B 原文句 | Confirmed（標題已更正） |
| 江靜之 2012：動畫新聞須填補大量視覺及聽覺細節，影響查證 | airiti 摘要頁原文；英文作者名 Chin-Chih Chiang | Confirmed（只讀摘要，文中已註明）。未寫動新聞開辦年份（T42 為 🟡 摘要） |
| L07 引句：「助理可以完成比較草稿，卻不能把『繼續』解讀為寄出授權」「自測可分別保留…兩個分數」「也不該把兩條無差別貼入 prompt」 | src/content/posts/ai/2026-09-10-stanford-cs329z-lecture-07-memory.md 第 112、126、343 行附近 | Confirmed |
| L07 原圖說：維護圖「本文自擬例子」、三格圖「本文例子」、取回圖無 | 同檔 figcaption | Confirmed |
| L07 中文維護圖欄位「兩條都貼進 prompt」＋小字「一起塞進去」 | memory-maintain.svg 文字 | Confirmed |
| L07 英文維護圖「Paste both」vs 英文正文 "inserting both without qualification" | memory-maintain-en.svg；-en.md 第 112 行 | Confirmed（英文版文中當成不一致例子） |

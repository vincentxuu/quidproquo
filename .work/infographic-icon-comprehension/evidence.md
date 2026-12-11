# 查證紀錄：圖示看得懂嗎（order 62）

文章：src/content/posts/design/2026-12-10-infographic-icon-comprehension.md、-en.md
查核日期：2026-12-12。全文快照放 session scratchpad（icon62/），以下記每條主張對到的原文位置。

## 讀取程度

| 來源 | 程度 | 管道 |
|---|---|---|
| Dowse 等 2023（Health SA Gesondheid 28, a2192） | ✅ 全文（方法、表 2、討論） | Groundlane web_fetch PMC → 403；Europe PMC fullTextXML → 500；firecrawl_scrape PMC 成功 |
| Deng, Wang, Li 2025（Sci Rep 15:36355） | ✅ 全文段落（方法、結果、結論） | Groundlane web_fetch（question 模式） |
| McDougall & Isherwood 2009（BRM 41(2)） | ✅ 全文（摘要、方法：83 人評分、29 人完成辨認任務、13 個學習區塊、任務為給功能名稱選圖示） | curl Springer PDF 回 HTML → Groundlane 只拿到參考文獻段 → firecrawl_scrape PDF 成功 |
| Isherwood, McDougall, Curry 2007（Human Factors 49(3)） | 🟡 結構化摘要 | Europe PMC REST |
| Liu & Ho 2012（Applied Ergonomics 43(6)） | 🟡 摘要 | Europe PMC REST；在 Deng 2025 參考文獻發現（研究筆記原寫「台灣本地研究沒搜到」，此篇補上） |
| Wiedenbeck 1999（BIT 18(2)） | 🟡 摘要 | OpenAlex abstract_inverted_index（closed） |
| Dowse & Ehlers 2001（PEC 45(2)） | 🟡 摘要 | Europe PMC REST |
| Dowse & Ehlers 2005（PEC 58(1)） | 🟡 摘要，正文未引用 | Europe PMC REST |
| Ferreira-Alfaya 等 2024（RSAP 20(2)） | 🟡 摘要 | doi.org → Cloudflare 驗證頁；Europe PMC REST 取摘要 |
| NN/g Icon Usability 2014、Usability Testing of Icons 2016 | ✅ | Groundlane web_fetch |
| ISO 9186-1:2014 官網頁 | ✅（摘要、Stage 90.92 To be revised、ISO/DIS 9186-1 已列） | Groundlane web_fetch |
| ISO 9186-1:2014 iTeh 試讀本 | ✅ 前 11 頁（第 4 節原則、6.2 測試材料） | curl + pdftotext |
| Xie & Galea 2021 Supporting Information | ✅ Part A 全文 | curl + pdftotext |
| 朝日新聞 GLOBE+ 2022-12-11 IKEA 書面回覆 | ✅ 全文 | Groundlane web_fetch |

## 主張對照

1. 發燒圖示 2012 版 17.5% → 改版 85.6%（N=90，2019 年 7–8 月收資料）：Dowse 2023 表 2、方法節。表註：2012 結果是舊版圖示，「inclusion criteria ... slightly different」「no comparative statistical analysis could be performed」→ 圖說照寫。
2. 改版後的誤讀「doctor holding man's head that is hot」「being prayed for because of headache」：表 2 Fever 列 Incorrect comments（屬 2019 改版，不是 2012 版；初稿誤植為舊版，已改）。
3. 發燒圖含 hot、fever 兩個英文字，「may not have been fully comprehended by these LEP participants, with meaning having to then be drawn from posture alone」：討論節 → 正文寫「作者推測」。
4. 頭暈星星「graphic convention that requires active learning」，誤讀 Earache; itchy head; ... stressed：討論節＋表 2。全身痛「should be reconceptualised」：討論節（只針對全身痛，初稿寫成兩個都要重構，已改）。
5. 年齡、教育、英文程度、HL 與理解度相關：結果節、表 5、摘要。
6. 「particularly when used as the sole mode of communication without supporting verbal or written information」：Dowse 2023 導論（引 Mansoor & Dowse 2003 等）。
7. 圖中六列數值：表 2（Cough 91.1/47.5、Fever 85.6/17.5、Constipation 80.0/25.0、Heartburn 71.1/45.0、Dizziness 54.4/20.0、General body pain 51.1/52.5）。四捨五入顯示。
8. McDougall 2009：「In early learning trials, semantic distance ... best predictor ... up to 55% of the variance ... familiarity with the function was more important in later trials」（摘要＋全文）。作者單位 Bournemouth、Leeds（受試者來自 Swansea），正文寫「英國心理學者」。
9. Isherwood 2007：「icon concreteness may not be of primary importance」（摘要結論）。
10. Deng 2025：100 人（50 年輕 18–45、50 高齡 65–80）、42 標誌；聽診器與剪刀「recognized, participants did not connect them to their medical functions」；年輕組 32 個過 67%、高齡組 17 個；結論 Familiarity 與 Accuracy of semantic depiction 最相關，其次 Concreteness。高齡者較依賴熟悉度：摘要。
11. Liu & Ho 2012：30＋30 人、39 個符號，「Familiarity was the feature most highly correlated with comprehension」（摘要）。
12. Wiedenbeck 1999：三種介面、第一次 label-only 與 icon-label 最好、icon-only 第二次「approached」、ease of use 一直 icon-label 最高（摘要）。
13. ISO 9186-1 摘要：「correctly understood by users when no supplementary (i.e. explanatory) text is presented. When such a graphical symbol cannot be developed, it might be necessary to present a graphical symbol together with supplementary text」。
14. ISO 流程：每人一個 variant、問題原文、第二題 action（試讀本第 4 節）；情境、照片較佳但不能透露意思（6.2 NOTE 1）；每 50 本至少 10 種隨機順序（6.2.5）；≥50 人、至少兩名評審、五類、2b 另列、66%、ANSI 85%／≤5%：Xie & Galea Part A。
15. 66%／66.7%／67% 寫法：Galea 66%、Dowse 66.7% 與 67%、Deng 67%（引 ISO 1984）。
16. NN/g：通用圖示只有 home、print、magnifying glass；hamburger 有時是清單；標籤要一直顯示、hover 在觸控失效；5-second rule；受試者要是目標讀者；不建議「給 label 選 icon」的測法。
17. IKEA：約 1000 種／年、多語翻譯所以少用字、「低価格を維持」、用「普遍的な記号やジェスチャー」；文中沒有提到測試。
18. Dowse & Ehlers 2001：USP-DI 23 個 vs 當地 23 個、46 人、第一次訪談後告知正確意思、三週後 20 vs 11 過 ANSI 85%（摘要）。
19. Ferreira-Alfaya 2024：只 8 篇 RCT、多數改善理解、異質性大無法下定論（摘要）。
20. 信賴區間：10/15 Wilson 95% 區間 0.42–0.85（本機 python 計算）。

## 沒用上的研究筆記項目

- Arledge 2019、Shen 2024/2025（風格）只有摘要且結論不一，正文限制節一句帶過，不引數字。
- Song 2024（只有 Highlights）、Leung 2009（摘要）未引用，因 Wiedenbeck＋NN/g＋ISO 已足以支撐「加字」。
- Heiser 2004／Agrawala 2003（組裝說明 35%／50%）屬步驟圖主題，不引。

## toolDegradation

| 目標 | 工具 | 結果 | 改用 |
|---|---|---|---|
| PMC10623492 | Groundlane web_fetch | 403 | Europe PMC REST fullTextXML（500）→ firecrawl_scrape 成功 |
| Springer BRM PDF | curl | 回 HTML | Groundlane web_fetch 只到參考文獻 → firecrawl_scrape（pdf parser）成功 |
| doi.org/10.1016/j.sapharm… | Groundlane web_fetch | Cloudflare 驗證 403 | Europe PMC REST 摘要 |
| PubMed 搜尋頁 | Groundlane web_fetch | 203 空頁 | Europe PMC REST |
| ISO 7001 頁 | Groundlane web_fetch | 404（網址猜錯） | 不引用，改用 ISO 9186-1 摘要 |

# 查證紀錄：懶人包與多格畫面怎麼排（order 73）

文章：`src/content/posts/design/2026-12-10-infographic-explainer-panels.md`（＋ `-en.md`）
全文抽取暫存：scratchpad `o73/dl/*.txt`（curl → pdftotext，不進 repo）。日期 2026-12-12。

## 取得方式與 toolDegradation

| 來源 | 取得 | 備註 |
|---|---|---|
| Segel & Heer 2010 | curl PDF → pdftotext，全文 | vis.stanford.edu |
| Hullman et al. 2013 | curl PDF → pdftotext，全文 | 方法、兩個實驗、結果段逐段讀 |
| Shao et al. 2024 | curl arXiv v2 PDF，全文 | RQ1–RQ3 結果段、限制段 |
| Boy et al. 2015 | curl 被 HAL 機器人頁擋；Groundlane web_fetch 回原始 PDF 位元組（不可讀）；Groundlane document_parse OUTPUT_LIMIT；**降級 Exa web_fetch_exa 讀全文**（兩段 offset 讀完） | toolDegradation：Groundlane → Exa |
| Wang et al. 2019 | curl PDF，全文 | 結果段、討論段 |
| Qu & Hullman 2018 | curl PDF，全文（摘要、方法、例外段） | |
| Amini et al. 2015 | curl PDF，全文 | 只用描述性結果 |
| Fogwill & Manataki 2024 | Groundlane web_fetch 典藏頁，只讀到摘要 | 參考資料標「只讀到摘要」 |

## 逐條核對（正文主張 → 原文）

- Boy：三個田野實驗，Mediapart＋visualizing.org；ST vs no-ST between-subjects。Case 1 Explore 區停留 no-ST 108.8s vs ST 54s（"spent twice as much time"）。結論原文："augmenting exploratory information visualizations with initial narrative visualization techniques and storytelling does not help engage users in exploration." 作者解釋之一 P2："visitors may have considered the information presented in the 'story' to be sufficient." Case 2/3：H3.1、H3.2 都未成立。→ 正文「停留時間只有一半左右」限定為第一個實驗。
- Shao：103 人；資料故事＝單張圖＋解釋性標題、強調色、標註、去雜訊（Fig.1、5 步驟），排除互動元素。正確率：資訊檢索 +0.15、理解 +0.19、單一重點 +0.22、多重點 +0.15，皆顯著。速度：整體不顯著（p=0.85）；資訊檢索反而較慢但校正後不顯著；單一重點理解題顯著較快（p=0.0283，約 4 秒）；多重點不顯著。限制：只用英文、六組圖、線上。→ 研究筆記 seg-C 寫「資訊檢索任務沒顯示同樣好處」只對速度成立，正文改寫為「找數值的題目沒有更快」、正確率則有提升。
- Wang：36 人（38 招募）實驗室、每人三故事三格式（拉丁方）；"comics are on average 23% more accurate than both IllustratedText and Infographic"；Alliances 虛線題 Comic .25 vs IllustratedText .66、Infographic .83，"a respective text was placed close to these lines"。討論段："Too much (visual) repetition and redundancy between panels can lead to confusion as readers struggle to notice the differences"；建議 highlighting changes、large-picture pattern 當 mental map。
- Fogwill & Manataki：摘要 98 人 between-group，互動資料漫畫 vs 文字，"more engaging … greater recall and understanding"。
- Segel & Heer：58 examples；seven genres（magazine style, annotated chart, partitioned poster, flow chart, comic strip, slide show, video）；author-driven vs reader-driven；Martini Glass、Interactive Slideshow、Drill-Down Story。無讀者實驗。
- Amini：50 支專業資料影片；Establisher／Initial／Peak／Release（Cohn）；"The most common pattern we identified in 34% of the videos is the E+I+PR+ pattern"。正文只寫最常見組合，不引 34%。
- Hullman 2013：42 件（2006–2012）專業線性敘事作品；轉換類型表 Temporal 88.1%（simple chronological 29/42）、Granularity 71.4%、Comparison 64.3%、Causal 23.8%、Spatial 23.8%、Dialogue 16.7%。實驗一：MTurk 143 人 875 HITs，低成本轉換較常被選；Cost-Constant：Temporal > (Dimension | Measure) > Granularity。實驗二：82 名碩士生（73 有效）、六張泡泡圖每張 8 秒自動播放；記順序錯誤 F(3,69)=5.59, p=0.002；between/within 題正確率 p=0.12／p=0.57；可懂度自評 p=0.21。between-group（measure walk）＝同一地區 1900 緊接 2010。→ 正文的「全美 1900、全美 2010、東部 1900⋯⋯」範例照這個設計寫。
- Qu & Hullman：摘要原文 "Solely following these guidelines can lead to effective yet inconsistent views … making interpretation slow and error-prone"；10 位參與者（Tableau 使用者，exploration-to-presentation 情境）；C1.x 同欄位同 scale／同色，C2.3 不同量化欄位不同色相；例外理由之一 "That would be too much whitespace"。

## 站內連結

order 1、24、23、78、94（written-posts.txt 已上線）。order 75（Segel & Heer 導讀）、76、79、81 同批未上線，正文不提也不連。

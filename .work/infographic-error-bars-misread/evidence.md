# 查證紀錄：誤差線為什麼常被讀錯（infographic-error-bars-misread）

查核日：2026-12-11。全文 PDF 以 curl 下載後 pdftotext 轉文字逐段比對（暫存於 session scratchpad，不入庫）。

## 來源與讀取範圍

| 來源 | 讀取 | 取得方式 |
|---|---|---|
| Belia, Fidler, Williams & Cumming 2005, Psych Methods 10(4) | 全文 8 頁 | edmeasurement.net 公開 PDF（研究筆記原標 🟡，本輪找到全文，升為 ✅） |
| Correll & Gleicher 2014, TVCG 20(12) | 全文（含 §2.3 語料、§4.2–4.4 三個實驗、Summary、Limitations） | graphics.cs.wisc.edu preprint |
| Hofman, Goldstein & Hullman 2020, CHI | 全文（實驗 1 結果、Discussion、限制） | mucollective PDF |
| Zhang et al. 2023, PNAS 120(33) | 全文 HTML（三個實驗、Discussion、限制） | PMC10438372 |
| Helske et al. 2021, TVCG 27(8) 3397–3409 | 全文（arXiv v4；方法、結果、Discussion、Conclusions）；卷期以 JYU Converis 頁核對 | arXiv 2002.07671；Groundlane web_search |
| Hullman, Resnick & Adar 2015, PLOS ONE 10(11) | §5.2.1 平均值估計結果、摘要 | journals.plos.org printable PDF |
| Hullman 2020, TVCG 26(1) | 摘要、§1、問卷結果段 | arXiv 1908.01697 |

## 逐條數字核對

- Belia：作者來自 Psy／BN／Med 期刊；2001–2002 初寄信；473 份有效回覆（3,122 份可寄達中 15.2%）。CI 題正確位置 454、SE 題 614，差 160；觀察到的平均差 48（48/160=30% → 正文「三成」）。CI 題平均答案相當於 p=.009；SE 題 p=.109（正文 0.11）。95% CI 剛好碰到 p≈.006；SE 剛好碰到 p≈.16；CI 重疊約平均區間長度的四分之一 → p≈.05；SE 間隔約一個 SE → p≈.05；條件：兩組各 ≥10、寬度差不超過 2 倍（正文寫「寬度相近」）。剛好碰到的比例：CI 33.6%、SE 29.9%（正文「約三成」）。RM 題只有 11% 察覺。「rule of thumb widely believed in medicine」對應正文「醫學界流傳很廣」。
- Correll & Gleicher：InfoVis 2010–2013 共 163 篇，46 篇畫平均值，36 篇用誤差線，22 篇（48%）未標明（正文「將近一半」）。受試者共 240 人（招募 368 含前導）。within-the-bar：長條圖條件下平均值下方（長條內）的點被評為較可能，對稱編碼無此效應。文字實驗：誤差範圍移到文字後跟隨平均策略 91.6% → 62.2%，信心反升（5.4 vs 4.9）。雙樣本實驗：長條圖預測效果量較大（1.65 vs 1.43–1.54），信心較高，不顯著刺激中差距更大。限制：未量決策、熟悉度成本；長條在比例比較上有用。Newman & Scholl 2012 為該文引用 [24]，Psychonomic Bulletin & Review 19(4)（正文為轉述，未另列參考資料）。
- Hofman 2020：推石頭遊戲、250 Ice Dollars；真實勝率 57%；CI 組猜 86%、PI 組 67%；rescaled 軸只改善一點；PI 與 HOPs 最接近正確。（願付金額 80 vs 50 未放正文，依一主張一數字。）
- Zhang 2023：三個預註冊實驗；醫療人員（有處方權）、大型軟體公司資料科學家、美國 PhD 授予機構的 tenure-track 教師。實驗 1「Saw SEs first」者僅 36% 正確回憶誤差線意義。SE + points 比 SE only 平均近 11 個百分點（未放正文）。
- Helske 2021：114 位回覆，排除 1 位；一樣本實驗懸崖幅度 classic CI 平均 0.29，gradient／violin 0.15（正文「大約一半」）；作者承認樣本偏向熟悉此議題者、雙樣本實驗未出現明顯懸崖。
- Hullman 2015：低變異資料去除離群值後，誤差線估平均的 MAE 1.9 顯著低於另兩組；高變異時 HOPs 較差、誤差線與小提琴無顯著差 → 正文「表現最好或不相上下」。
- Hullman 2020：612 張圖、121 篇、2019 年 2 月；449（73%）用於推論；14 張（3%）視覺化不確定性；不畫理由 62%（53/85）怕混淆或負擔過重。
- 示意圖數字為自算：n=25/組、平均 100 與 110、SD 20 → SE 4、95% CI ±8.26（t24=2.064）、兩樣本 t=1.77、df 48、p=0.083；隨機配對 P(B>A)=Φ(10/√800)=0.638。CI 重疊 6.5/16.5≈39%。

## 未用／降級

- Frans 2023、Kale 2021 未讀，未寫入。
- Cumming & Finch 2005〈Inference by eye〉未直接讀，規則經由 Belia 2005 轉述，正文寫「Belia 等人整理了 Cumming 與 Finch 算出的對照」。

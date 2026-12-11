# evidence：把機率畫成可以數的東西（order 46）

查核日：2026-12-11。工具：curl＋pdftotext 讀論文全文（快照在 session scratchpad，未入 repo）；Groundlane MCP web_fetch／web_search 兩次 300 秒逾時無回應 → 降級 firecrawl（toolDegradation: groundlane→firecrawl）。

| 來源 | 讀取 | 用到的原文 |
|---|---|---|
| Gigerenzer et al. 2005, Risk Analysis（MPIB PDF） | 全文 | 五城市 750 人；"Only in New York did a majority of them supply the standard meteorological interpretation, namely, that when the weather conditions are like today, in 3 out of 10 cases there will be (at least a trace of) rain the next day"；歐洲最常見 "30% of the time"、其次 "in 30% of the area"；"experts need to specify the reference class" |
| 風傳媒 2022-05-23（轉述教育部臉書貼文，含嵌入原貼文） | 全文（firecrawl） | 貼文：「像是在美國，就是採取①（面積）的算法」；文中引氣象局定義：各預報區未來 36 小時 3 個時段（每 12 小時 1 時段）出現 0.1 毫米以上降水的機會，與降水時間及面積無關 |
| NWS Atlanta FAQ（weather.gov/ffc/pop） | 全文（curl） | "the probability that the forecast grid/point in question will receive at least 0.01" of rain" |
| NWS Paducah〈Precipitation Probability〉PDF | 全文（curl） | "it does not mean (1) that 40% of the area will be covered by precipitation ... or (2) ... 40% of the time"；預報員以「確定度 × 預期覆蓋面積」得出點機率（80%×50%＝40%；100%×40%＝40%）→ 解掉研究筆記「C×A 未解」：面積是算法的輸入，發布的數字仍是任一點的機率 |
| NOWnews 2023-05-19 訪吳德榮 | 全文（curl） | 「每100次類似讀[的]大氣環境下，會有10次下雨」；面積「通常用於氣象學術研究上」 |
| Galesic, Garcia-Retamero & Gigerenzer 2009, Health Psychology | 全文 | 高齡 n=59、學生 n=112；"Icon arrays increased accuracy of both low- and high-numeracy people, even when transparent numerical representations were used"；icon array 讓風險看起來較不嚴重；1,000 格比 100 格看起來更嚴重 |
| Kandel et al. 2025 arXiv 2509.16465 | 全文 | 兩個實驗（估差值、選藥）；icon arrays 與 explicit encoding+juxtaposition 兩者都好；"misalignment between estimation accuracy and decision making, as well as between low and high literacy groups" |
| Kay, Kola, Hullman & Munson 2016 CHI | 全文 | 問卷 172 位 OneBusAway 使用者；實驗 320＋221＝541 人；dotplot-20 SD 約 11 個百分點、比 density 精準約 1.15 倍、"1-3 percentage points more precise"；"dotplot-100 has similar variance to density, consistent with people estimating area instead of counting dots" |
| Fernandes et al. 2018 CHI | 全文 | MTurk Master，最終 408 人，預註冊，有獎金；dot50 "expected payoffs 97% of optimal (95% CI: [95%,98%]), 5 percentage points more than control"；CDF "nearly as well"；text "sensitive to the probability interval communicated"；control＝無不確定性 |
| Hullman, Resnick & Adar 2015 PLOS ONE | 全文 HTML | 每組 96 共 288，MTurk；每 400 ms 換一幀；HOPs 在雙／三變數機率題較準；誤差線、小提琴圖在單變數平均好；誤差線與小提琴圖在「多常比較大」題 "On no task was the mean absolute error less than 36 percentage points"（研究筆記把這句寫成「每種圖都很差」，實際主詞是誤差線與小提琴圖 → 文中照原文） |
| Yang et al. 2024 CHI | 全文 | 498 人、預註冊；文字摘要與 quantile dotplot 隨時間最受信任；文字摘要寫法 "Davis wins 85 in 100 outcomes"；"small-to-null effects"；量的是信任，不是正確率 |
| Oral et al. 2024 TVCG 30(10) | 全文 | N=601、兩個預註冊實驗；"judgments cannot be safely used as proxy tasks for decision making"；轉述 Kale et al.：決策以 density 與 intervals 最好、判斷以 quantile dotplot 最好（Kale 原文只讀到摘要，文中寫成 Oral 的轉述） |
| Hullman 2020 TVCG | 全文 | 612 張圖、449（73%）用於推論、14（3%）畫出不確定性；不畫原因：怕讀者困惑或負擔過重 53/85（62%） |
| Mason et al. 2024–2026 | 全文 v4 | 回顧：領域結果互相衝突（未直接引數字） |
| CWA 颱風百問 90 | 全文（firecrawl） | 過去五年官方路徑預報誤差第 70 百分位當半徑；「表示颱風中心未來較可能移動的範圍，並非颱風暴風區大小」 |
| 自由時報 2024-09-12 | 全文（firecrawl） | 紅圈不是暴風圈；「70%的機率範圍」；白色虛線不是必走路徑；預報越久範圍越大 |

刻意不用：Garcia-Retamero & Cokely 2017（只有摘要）、Kale 2021 原文（只有摘要，改用 Oral 轉述）、日本 35% 調查（樣本未讀到）、Evans 2022 佛州數字（屬颶風錐那篇）。

---
title: "一個分數的誤差有多大：標準誤、配對比較、小樣本與排行榜挑高"
date: 2026-12-30
category: ai
type: deep-dive
tags: [benchmark, llm-evaluation, evaluation, agent-evaluation, statistics]
lang: zh-TW
tldr: "兩個模型在 50 題考卷上差 5 分，多半還在抽樣誤差裡；要有八成把握分出 3 個百分點差距，大約需要 1,000 題。看懂一個分數的誤差要檢查四件事：題數大小、題目有沒有成群、是否用同一批題目做配對比較，以及排行榜是不是只報最好那一次。"
description: "認識 benchmark 第 2 篇：從擲 50 次硬幣建立題目抽樣誤差直覺，拆解標準誤速算、叢集標準誤、配對比較、小樣本改用 Wilson 與貝氏區間、重跑與訓練 seed 為何不能取代抽樣誤差，以及排行榜取最佳 run 的偏誤。"
series:
  name: "認識 benchmark"
  order: 2
glossary:
  - term: "標準誤"
    aliases: ["SE", "standard error"]
    definition: "衡量「換一批題目重考時，平均分會晃動多大」的指標。題目越多，標準誤越小。"
    context: "本文用來粗估一個 benchmark 分數的抽樣波動，並判斷兩個模型之間的差距有沒有超過雜訊。"
  - term: "配對比較"
    aliases: ["paired comparison"]
    definition: "把兩個模型在「同一批題目」上的逐題對錯相減再算誤差，藉此扣掉兩邊共同面對的題目難度。"
    context: "比各自算一條誤差棒再看有沒有重疊更精準，常讓差距的不確定區間縮小一半。"
draft: false
---

> :globe: [English version](/posts/ai/2026-12-30-benchmark-score-error-bars-en)

拿一枚完全公正的硬幣，正面機率剛好 50%。如果只擲 50 次，你不會期待每次都剛好出現 25 次正面。

實際上，多數時候正面會落在 18 到 32 次之間，也就是 36% 到 64%。

benchmark 的分數也一樣。[上一篇](/posts/ai/2026-11-24-benchmark-anatomy)把一題拆成五個零件。就算五個零件都沒壞、模型也沒換過，只要換一批同難度的考題，分數還是會上下晃動。

牛津團隊檢視 445 篇頂會 benchmark 論文，只有 16.0% 在比較模型時做過統計檢定或附不確定性估計（[Bean et al., 2025](https://arxiv.org/abs/2511.04703)）。排行榜上兩個模型差 3 分，看起來清清楚楚，背後卻常常沒算過這 3 分有沒有超過隨機晃動。

下面從直覺開始，拆完判斷差距能不能信的四個關鍵：題目抽樣、題目成群、配對比較、小樣本修正。最後再補上三個常見陷阱：重跑、訓練 seed，以及排行榜只報最好那一次。公式都收在折疊區裡，正文只留做判斷要用的數字。

## 先把考卷當成一次抽樣

一份 benchmark 裡的題目，是從所有可能考這個能力的題目裡抽出的一小批。你看到的分數是「這批題目的答對率」，真正想知道的卻是「模型在這類任務上的真實實力」。

這中間的落差，叫題目抽樣誤差。題目越少，換一批題目的晃動就越大，就像硬幣只擲 50 次比擲 1,000 次更常偏離 50%。

統計上用**標準誤（standard error, SE）**描述這個晃動的幅度。95% 信賴區間大約是分數加減兩倍標準誤（精確乘數為 1.96）。想看抽樣分布與中央極限定理的完整直覺，見站上的[抽樣、標準誤與中央極限定理導讀](/posts/learning/2026-08-29-im-stat-sampling-clt)。

下表是是非／選擇題在答對率 50% 附近（波動最大的位置）的標準誤對照，讓你拿到題數就能先心算一次：

| 題數 N | 常見對應量級 | 單模型 SE（p = 0.5） | 95% 區間半寬（±1.96 SE） |
|---|---|---|---|
| 50 | SWE-bench Verified Mini | 7.1 分 | ±13.9 分 |
| 100 | COPA | 5.0 分 | ±9.8 分 |
| 164 | HumanEval | 3.9 分 | ±7.7 分 |
| 500 | [SWE-bench Verified](https://openai.com/index/introducing-swe-bench-verified/) | 2.2 分 | ±4.4 分 |
| 1,000 | 中大型知識或推理集 | 1.6 分 | ±3.1 分 |
| 5,000 | MATH | 0.7 分 | ±1.4 分 |

*表內為二項分布抽樣標準誤的理論值，單位皆為百分點；答對率越高或越低，波動會略小。*

看第一列就很有感：50 題考卷，光是一個模型自己的 95% 區間就寬到將近 ±14 分。Anthropic 的 Evan Miller 在〈[Adding Error Bars to Evals](https://arxiv.org/abs/2411.00640)〉中做過檢定力估算。在一組合理的假設參數下，要有八成把握（α = 0.05）分出兩個模型差 3 個百分點，大約需要 969 題。他在論文裡直接給了一條門檻：

> "suggest that new evals should contain at least 1,000 questions in order to have good signaling ability."

同樣差 3 分，在 5,000 題的考卷上是明顯領先；在 89 題的 [Terminal-Bench 2.0](https://arxiv.org/abs/2601.11868) 上，卻遠遠不夠下結論。

<details>
<summary>公式折疊：獨立題目的標準誤、95% 信賴區間與檢定力題數</summary>

若每題彼此獨立，得分為 $s_1, \dots, s_n$，樣本平均的中央極限定理（CLT）標準誤為：

$$\text{SE}_{\text{CLT}} = \sqrt{\frac{\text{Var}(s)}{n}}$$

當每題只有對或錯（0/1 計分），答對率為 $p$，公式簡化為：

$$\text{SE} = \sqrt{\frac{p(1 - p)}{n}}$$

大樣本下的 95% 信賴區間近似為 $p \pm 1.96 \times \text{SE}$。Miller（2024）也指出，若指標本身是 F1 這類非 0/1 分數卻硬套 $\sqrt{p(1-p)/n}$，算出的區間會偏寬。

在檢定力分析裡，要在顯著水準 $\alpha$、檢定力 $1-\beta$ 下偵測差距 $\delta$，Miller（2024, §5）給出的題數公式為：

$$n = \frac{(z_{\alpha/2} + z_\beta)^2 \left(\omega^2 + \frac{\sigma_A^2}{K_A} + \frac{\sigma_B^2}{K_B}\right)}{\delta^2}$$

其中 $\omega^2$ 是兩模型在各題上真實差距的變異，$\sigma_A^2、\sigma_B^2$ 是各自作答的隨機變異，$K_A、K_B$ 是每題重抽次數。代入 $\sigma_A^2 = \sigma_B^2 = 0$、$\omega^2 = 1/9$、$\delta = 0.03$、80% 檢定力與 $\alpha = 0.05$，結果約為 969 題。

</details>

## 誤差比你以為的大：題目成群時

上面那張表有一個隱藏前提：每一題彼此獨立。很多 benchmark 並不滿足這件事。

閱讀理解常拿同一篇文章出多道題。多語數學集（像 MGSM）把同一批英文題翻譯成多種語言；程式評測有時也從同一個專案抽出好幾個相關 issue。只要模型沒看懂那篇文章、或卡在同一個概念，整群題目就會一起錯。

當題目彼此連動，有效樣本數就比總題數小得多。這時要改算**叢集標準誤（clustered SE）**，把同群題目當成一個抽樣單位，誤差會跟著放大。

Miller（2024）在 Table 3 與 Table 4 拆過這三個資料集的叢集數，並用真實的 Anthropic 模型資料比較標準誤：

| Benchmark | 總題數／叢集數 | 獨立題 SE | 叢集修正 SE | 放大倍率 |
|---|---|---|---|---|
| DROP | 9,622 題／588 篇文章 | 0.44 | 1.34 | 3.05 倍 |
| MGSM | 2,500 題／250 道原題 | 0.86% | 1.62% | 1.88 倍 |
| RACE-H | 3,498 題／1,045 篇文章 | 0.46% | 0.51% | 1.10 倍 |

*資料來源：[Miller (2024), Table 3 & Table 4](https://arxiv.org/abs/2411.00640)。*

DROP 的標準誤直接放大超過三倍。Miller 在文裡也點名 Llama 3 技術報告的閱讀理解信賴區間可能過窄，原因正是沒有把同文章的題目當成叢集。看到閱讀理解或多語考卷號稱有幾千題，先別急著除以總題數，要先問背後只有幾百篇文章或幾百道原題。

<details>
<summary>公式折疊：叢集標準誤（Clustered SE）概念</summary>

把 $n$ 道題分成 $C$ 個叢集，第 $c$ 個叢集的題目得分總和與題數計入同一個單位。Miller（2024, §2.2 & Appendix A）在獨立題變異之外，加上同一叢集內兩兩題目殘差的共變異項：

$$\text{SE}_{\text{clustered}} = \sqrt{\text{SE}_{\text{CLT}}^2 + \frac{1}{n^2}\sum_{c=1}^{C}\sum_{i \neq j \in c}(s_i - \bar{s})(s_j - \bar{s})}$$

同群題目的對錯呈正相關時，後面那項為正，標準誤就變大。若每個叢集裡大家總是同對同錯，叢集數 $C$ 才是真正決定精度的數量，而不是總題數 $n$。

</details>

## 誤差比你以為的小：同一批題目的配對比較

反過來看，排行榜上兩個模型各自的誤差棒重疊，也不代表它們沒有差別。

原因很直覺：模型 A 和模型 B 考的是**同一批題目**。如果這批題目剛好偏難，A 和 B 會一起掉分；如果剛好偏簡單，兩邊會一起拉高。把兩者各自算一條誤差棒來比，會把「題目本身的難度波動」重複算進去。

正確做法是**配對比較（paired comparison）**：先逐題相減（A 對 B 錯記 +1、A 錯 B 對記 −1、同對同錯記 0），再算這串逐題差距的標準誤。同對同錯的題目直接抵銷，共同的題目難度就被扣掉了。兩組資料何時用成對設計、標準誤差在哪，見站上的[兩樣本比較指南](/posts/learning/2026-08-29-im-stat-two-sample-comparisons)。

Miller（2024）把配對比較稱為免費拿到的降變異方式（"paired differences represent a 'free' reduction in estimator variance"）。只要兩模型的逐題表現相關係數達到 0.5，配對後的變異就會少掉三分之一。

[Epoch AI](https://epoch.ai/publications/eci-bayesian-methodology) 在 2026 年 11 月的 Bayesian ECI 方法更新報告裡，舉了一個很具體的例子。GPT-6 Astra 的 90% 可信區間是 166.2–172.7，Claude Opus 5.5 是 165.8–172.0，兩條區間幾乎完全重疊。改算兩者差距的 90% 區間，立刻縮成 −0.9 到 +2.1，大約只有各自區間的一半寬。由此算出 GPT-6 Astra 較強的機率是 72%，對 Claude Fable 5.1 則是 99%。報告寫得很直白：

> "We are often much more certain about the gap between two nearby models than their separate intervals suggest."

Meta FAIR 的 Sida I. Wang 在〈[Measuring all the noises of LLM Evals](https://arxiv.org/abs/2512.21326)〉用數百萬筆逐題預測做了大規模配對實測。他還歸納出一條心算近似：多數正確率類評測裡，兩模型配對差距的總標準誤 `SE[A − B]`，大約就等於單一模型的 Bernoulli 標準誤 $\sqrt{p(1-p)/N}$。

他在 HumanEval（164 題、準確度約 0.5）上對照了四種做法要差幾分才達 p < 0.05。直接非配對要差 11 分；非配對加多次平均降到 8 分；改用配對也是 8 分；配對再加上多次平均，門檻能壓到 2 到 4 分。省下來的精度，全來自同一批題目的逐題重疊。

## 小樣本（幾十題）不能硬套 ±1.96 SE

前面的加減 1.96 倍標準誤，靠的是中央極限定理的大樣本近似。這兩年最受矚目的考卷卻越來越小：AIME 只有 15 題，SWE-bench Verified Mini 是 50 題，MLE-Bench 只有 75 個競賽，LiveBench 每類平均約 55 題，[Terminal-Bench 2.0](https://arxiv.org/abs/2601.11868) 也只有 89 題。就算原本是大考卷，拆開看子領域也常剩下幾十題。

[Bowyer, Aitchison, Ivanova（ICML 2025）](https://arxiv.org/abs/2503.01747)在均勻分布的真實分數（0 到 1）上跑了 80,000 組模擬評測，檢驗小樣本硬套 CLT 會出什麼事：

- **實際覆蓋率掉下來**：就算到 N = 100 題，名目 95% 的 CLT 區間實際只蓋住 92.5% 的真實值。題數更少時掉得更嚴重。
- **邊界直接崩掉**：模型在 20 題裡全對（100%）或全錯（0%）時，$\sqrt{p(1-p)/n}$ 算出的標準誤變成 0，區間縮成一個點。分數接近 0% 或 100% 時，加減 1.96 SE 還會跑出 0% 到 100% 之外。作者在 15 到 20 題的 LangChain 工具使用評測裡就抓到這種失效。
- **叢集修正小樣本也救不了**：論文直接測試 Miller 的 clustered SE，結論是小樣本下，簡化版與叢集版 CLT 都無法給出正確覆蓋率。

解法其實很短，只要換公式。對幾十題的 0/1 考卷，Bowyer 等人建議改用 **Wilson 分數區間**或 **Beta-Bernoulli 貝氏區間**。拿 20 題全對舉例：CLT 會算出 `[100%, 100%]`，Wilson 95% 區間則是 `[83.9%, 100.0%]`，一眼看得出仍有十幾分的不確定。這兩種算法在 SciPy 裡各只要一行（`binomtest(...).proportion_ci("wilson")` 或 `beta(1 + S, 1 + N - S).interval(0.95)`）。先驗與後驗的背景見站上的[貝氏推論導讀](/posts/learning/2026-08-29-im-stat-bayesian-inference)。

學界對「多小才算小樣本」有一點分歧。Bowyer 等人在標題與建議裡把警戒線抓在「幾百題以下」，不過模擬只做到 N = 100。Wang（2025–2026）則認為超過 100 題時，CLT 偏差集中在接近 0% 或 100% 的尾端，中段分數仍堪用。實務上很好拿捏：**超過數百題且分數在 20%–80% 之間，用 CLT 速算沒問題；不到 100 題、或分數逼近滿分與零分，一律換 Wilson 或貝氏區間**。

<details>
<summary>公式折疊：Wilson 分數區間與 Beta-Bernoulli 貝氏區間</summary>

在 $n$ 題中答對 $k$ 題、樣本答對率 $\hat{p} = k/n$、臨界值 $z = 1.96$（對應 95%）時，**Wilson 區間**為：

$$\frac{\hat{p} + \frac{z^2}{2n} \pm z\sqrt{\frac{\hat{p}(1-\hat{p})}{n} + \frac{z^2}{4n^2}}}{1 + \frac{z^2}{n}}$$

它把中心微微往 0.5 拉，區間永遠落在 $[0, 1]$ 內，就算 $\hat{p} = 1$ 也不會縮成 0 寬。

**Beta-Bernoulli 貝氏區間**（採用均勻先驗 $\text{Beta}(1, 1)$）的後驗分布為 $\text{Beta}(1 + k,\; 1 + n - k)$，取該分布的第 2.5 與 97.5 百分位數即得 95% 可信區間。若題目有叢集結構且題數少，Bowyer 等人（2025）建議改用階層 Beta-Binomial 模型。

</details>

## 三種常被搞混的雜訊：重跑、調溫度與訓練 seed

看到一份報告附了「± 某個數字」，還要追問一句：這個 ± 量的是哪一種變異？

評測分數的波動至少來自三個不同來源，混在一起會把結論整個帶偏。

### 1. 重跑多次只能消作答隨機性，消不掉題目太少

同一個模型考同一題，因為取樣隨機性，跑第一次對、第二次可能錯。Miller（2024）與 Wang（2025–2026）都把總變異拆成兩半：一半是**作答隨機性（prediction noise）**，另一半是**題目抽樣雜訊（data noise）**。

同一批題目重跑 K 次取平均，可以有效壓低作答隨機性。[Epoch AI 的評測中樞](https://epoch.ai/benchmarks/about)會在 GPQA Diamond 與 Mock AIME 上對多數模型跑 16 次、MATH Level 5 跑 8 次再算誤差棒。Wang（2025–2026）在 MATH500 與 SWE-bench Verified 訓練曲線上也看到作答隨機性往往大於題目抽樣雜訊，重抽平均能壓低不少門檻。

但有兩條紅線。第一，不管重跑幾百次，題目抽樣誤差一毛都消不掉，只能靠加題數。第二，把 100 題重跑 10 次得到 1,000 筆結果，絕不能當成 1,000 道獨立題目算標準誤。那樣會把誤差憑空縮小三倍以上。

### 2. 把溫度調成 0，不能消掉誤差

很多人以為把 temperature 調成 0（greedy decoding），每次跑出來結果一樣，就沒誤差了。這是錯覺。

Miller（2024, §3.3）用數學例子證明：降低溫度有時只是把單題內的作答變異，轉移成題目之間的變異，甚至讓期望分數本身偏移。他的建議很乾脆：

> "In neither case should the sampling temperature be adjusted for the sake of reducing variance in the scores."

Wang（2025–2026）在 CRUXEval 上也測到同樣現象。溫度 0.2 時雜訊落在題目抽樣，溫度 0.8 時落在作答隨機性，兩邊加起來的總雜訊相近。低溫讓你每次重跑看到同一個數字，只是把誤差藏起來，並沒有消掉。

### 3. 訓練 seed 變異不能拿來當題目抽樣誤差

另一個常見誤用，是把同一套架構換不同隨機 seed 重訓幾次的標準差，當成公開模型的顯著性門檻。

[Madaan et al.（2024）](https://arxiv.org/abs/2406.10229)自訓了 10 個只差初始化 seed 的 7B 模型，量出它們在 13 個考卷上的 seed 標準差，再和單模型的 bootstrap 95% 信賴區間寬度並列：

| Benchmark | 題數 | 7B 訓練 seed 標準差 | 單模型 95% CI 寬度 |
|---|---|---|---|
| COPA | 100 | 2.15 | 8.30 |
| HumanEval | 164 | 1.11 | 3.98 |
| Hellaswag | 10,042 | 0.21 | 0.93 |
| MMLU | 14,042 | 0.57 | 0.72 |

*來源：[Madaan et al. (2024), Table 1](https://arxiv.org/abs/2406.10229)，seed std 取 21 個 checkpoint 平均。*

兩邊落差很明顯：seed 標準差幾乎都遠小於題目抽樣區間。Wang（2025–2026, Example 5）更直接指出，只看多次重跑或訓練 seed 波動，完全漏掉了「抽到哪批題目」的資料雜訊。拿它當排行榜顯著性標準會過度樂觀。seed 變異適合回答「換一個預訓練配方有沒有勝過訓練運氣」，不適合回答「A 模型是不是真的比 B 模型強」。

同篇論文還測了一個省成本的誘惑：用 IRT 挑 100 題代表整份考卷（tinyBenchmarks）。結果 seed 標準差反而放大 2 倍以上，Hellaswag 甚至放大近 10 倍，ARC-C 上 70 個模型的兩兩排名有約 12% 翻轉。縮題數省錢前要先算過這筆帳（IRT 細節留到第 19 篇拆解）。

## 排行榜常把誤差往單邊推：只報最好那一次

前面談的都是往高往低都有可能的對稱雜訊。排行榜呈現分數的方式，卻常把雜訊轉成**單邊往上偏**。

只要對同一個模型多測幾次、或多試幾個設定，最後只挑最高分放上去，期望值就一定高於單次表現。主流排行榜上這件事很常見：

- **[HAL 論文](https://arxiv.org/abs/2510.11977)**：跑一次 agent 評測成本太高，作者坦承多數組合只能跑單次，無法附信賴區間（"we were forced to rely on single runs without statistical validation for most evaluations"）。有跑過多次的組合，附錄排行榜表呈現的也是最佳那一次（best run）。
- **[Epoch 的 ECI](https://epoch.ai/data/eci-documentation/data)**：前處理階段明寫，同日發布的同名模型會跨推理強度與推論供應商，取每個 benchmark 的最高分。
- **開發者私測挑變體**：廠商私下跑多組設定或多個 checkpoint，只公開最亮眼的那個（第 9 篇談 Chatbot Arena 會拆這件事）。

還有一個結構限制。Wang（2025–2026, Example 4）指出，排行榜習慣在每個模型旁畫一條誤差棒，但配對誤差取決於哪兩個模型在比。**一般來說，不可能靠每個模型一條獨立誤差棒，同時精準表達所有兩兩比較。**

所以看到排行榜上的數字，把它想成「模型在挑過最好的一次或最好設定下的上限」比較準。不同設定本身怎麼讓同一個模型差到幾十分，留到第 6 篇拆開。

## 拿到兩個分數時，三分鐘怎麼判斷

下次在發布公告或評測表上看到「模型 A 領先模型 B 3 分」，不用背公式，照下面這張判斷流程走一遍就能決定要不要信。

```diagram
title: 兩個模型差幾分，什麼時候才算數？
desc: 拿到兩個模型分數與題數後，依序檢查題數是否少於 100、題目是否成群出題、有沒有逐題對錯可做配對比較，決定該用哪種誤差估計。
caption: 最後都要再確認排行榜分數是否取多次裡的最佳 run。
step: 先看題數：不到 100 題不能用 ±1.96 SE，改用 Wilson 或貝氏區間
step: 題數夠時，檢查題目有沒有成群出題，成群就改算叢集標準誤
step: 再看拿不拿得到逐題對錯，拿得到就做配對比較扣掉共同難度
step: 只有兩個聚合分數時，用單模型標準誤公式粗估並確認是否挑最佳 run
---
<svg viewBox="0 0 640 492">
  <path class="dg-line" d="M224 30V52" marker-end="url(#arrow)" data-step="1"/>
  <path class="dg-line dg-line--warn" d="M348 100H408" marker-end="url(#arrow-warn)" data-step="1"/>
  <path class="dg-line" d="M224 144V176" marker-end="url(#arrow)" data-step="2"/>
  <path class="dg-line" d="M348 224H408" marker-end="url(#arrow)" data-step="2"/>
  <path class="dg-line" d="M224 268V300" marker-end="url(#arrow)" data-step="3"/>
  <path class="dg-line dg-line--accent" d="M348 348H408" marker-end="url(#arrow-accent)" data-step="3"/>
  <path class="dg-line" d="M224 392V420" marker-end="url(#arrow)" data-step="4"/>

  <circle class="dg-dot" cx="224" cy="24" r="6" data-step="1"/>

  <g data-step="1">
    <path class="dg-box" d="M224 56L348 100L224 144L100 100Z"/>
    <text class="dg-label" x="224" y="90" text-anchor="middle" dominant-baseline="central">題數少於 100？</text>
    <text class="dg-sub" x="224" y="112" text-anchor="middle" dominant-baseline="central">例如 50 題 agent 集</text>
  </g>

  <g data-step="1">
    <rect class="dg-box dg-box--warn" x="412" y="72" width="212" height="56" rx="6"/>
    <text class="dg-label" x="518" y="90" text-anchor="middle" dominant-baseline="central">改用 Wilson / 貝氏區間</text>
    <text class="dg-sub" x="518" y="112" text-anchor="middle" dominant-baseline="central">50 題差 5 分多在雜訊內</text>
  </g>

  <g data-step="2">
    <path class="dg-box" d="M224 180L348 224L224 268L100 224Z"/>
    <text class="dg-label" x="224" y="214" text-anchor="middle" dominant-baseline="central">題目成群出題？</text>
    <text class="dg-sub" x="224" y="236" text-anchor="middle" dominant-baseline="central">同段文章・多語同題</text>
  </g>

  <g data-step="2">
    <rect class="dg-box" x="412" y="196" width="212" height="56" rx="6"/>
    <text class="dg-label" x="518" y="214" text-anchor="middle" dominant-baseline="central">改算叢集標準誤</text>
    <text class="dg-sub" x="518" y="236" text-anchor="middle" dominant-baseline="central">誤差可放大到 3 倍</text>
  </g>

  <g data-step="3">
    <path class="dg-box" d="M224 304L348 348L224 392L100 348Z"/>
    <text class="dg-label" x="224" y="338" text-anchor="middle" dominant-baseline="central">有逐題對錯紀錄？</text>
    <text class="dg-sub" x="224" y="360" text-anchor="middle" dominant-baseline="central">兩模型考同一批題目</text>
  </g>

  <g data-step="3">
    <rect class="dg-box dg-box--accent" x="412" y="320" width="212" height="56" rx="6"/>
    <text class="dg-label" x="518" y="338" text-anchor="middle" dominant-baseline="central">做配對比較</text>
    <text class="dg-sub" x="518" y="360" text-anchor="middle" dominant-baseline="central">扣掉共同題目難度</text>
  </g>

  <g data-step="4">
    <rect class="dg-box" x="100" y="424" width="248" height="52" rx="6"/>
    <text class="dg-label" x="224" y="440" text-anchor="middle" dominant-baseline="central">用 √(p(1−p)/N) 粗估 SE</text>
    <text class="dg-sub" x="224" y="460" text-anchor="middle" dominant-baseline="central">並確認是不是挑最佳 run</text>
  </g>

  <text class="dg-edge dg-text--warn" x="378" y="88" text-anchor="middle" dominant-baseline="central" data-step="1">是</text>
  <text class="dg-edge" x="234" y="160" text-anchor="start" dominant-baseline="central" data-step="2">否</text>
  <text class="dg-edge" x="378" y="212" text-anchor="middle" dominant-baseline="central" data-step="2">是</text>
  <text class="dg-edge" x="234" y="284" text-anchor="start" dominant-baseline="central" data-step="3">否</text>
  <text class="dg-edge" x="378" y="336" text-anchor="middle" dominant-baseline="central" data-step="3">是</text>
  <text class="dg-edge" x="234" y="406" text-anchor="start" dominant-baseline="central" data-step="4">否</text>
</svg>
```

今晚拿到任何一張模型發布表，你可以直接做這三個動作：

1. **先找題數 N**。表上沒寫就點進原始頁面查。只有 50 題的 agent 考卷，差 5 分先當成無法判斷。
2. **心算一個粗估 SE**。把答對率代入 $\sqrt{p(1-p)/N}$，或直接對照前面的速查表。兩模型差距沒過兩倍 SE、又沒附配對檢定，就當成平手。
3. **追問結構與取分方式**。確認是不是同文章多題的閱讀理解、有沒有公開逐題對錯、數字是單次平均還是挑最高分。

如果要自己寫內部評估報告，想看怎麼把題數、區間與配對差排成決策文件，接站上的[〈ML/AI 評估報告怎麼寫，才不只是貼排行榜分數？〉](/posts/learning/2026-08-29-im-stat-ml-ai-evaluation-report)。

## 自我檢查

一份 100 題的是非／選擇考卷，模型 A 拿 70%，模型 B 拿 75%，算顯著嗎？

答案：不算顯著，這 5 分落在誤差內。在 100 題、答對率約 70%–75% 時，單模型標準誤約 4.3 到 4.6 分（粗估 4.5 分），獨立比較的 95% 門檻超過 12 分。就算拿到逐題對錯改做配對比較，用 Wang 的總雜訊近似 `SE[A − B] ≈ 4.5` 分，95% 門檻仍在 9 分左右，5 分還是拉不開。

判準：能說出單模型標準誤約 4.5 分、5 分差距落在誤差內，就算過關。若原本覺得 75% 比 70% 領先不少，回頭再看一眼速查表。換成 50 題考卷，標準誤會放大到 6.5 分以上，差 5 分更說明不了什麼。

下一篇[〈污染：考題被看過了〉](/posts/ai/2026-12-30-benchmark-data-contamination)進入本系列的「失真」段。就算把考卷做到 10,000 題、把統計誤差壓到 1 分以下，如果模型考前看過題目，精確的分數又會怎麼騙人？

## 參考資料

- [Adding Error Bars to Evals: A Statistical Approach to Language Model Evaluations（Miller, 2024）](https://arxiv.org/abs/2411.00640)：標準誤、叢集標準誤、配對比較與 1,000 題檢定力估算
- [Position: Don't Use the CLT in LLM Evals With Fewer Than a Few Hundred Datapoints（Bowyer, Aitchison, Ivanova, ICML 2025）](https://arxiv.org/abs/2503.01747)：小樣本覆蓋率模擬與 Wilson／貝氏區間建議
- [Measuring all the noises of LLM Evals（Wang, 2025–2026）](https://arxiv.org/abs/2512.21326)：作答隨機性與題目抽樣雜訊分解、配對總標準誤近似與 seed 變異批評
- [Quantifying Variance in Evaluation Benchmarks（Madaan et al., 2024）](https://arxiv.org/abs/2406.10229)：7B 訓練 seed 標準差、單模型 95% CI 與 IRT 縮題翻轉實測
- [Updating the ECI methodology to use a Bayesian model（Epoch AI, 2026-11）](https://epoch.ai/publications/eci-bayesian-methodology)：貝氏配對差距區間案例
- [Epoch AI Benchmarking Hub：About & FAQ](https://epoch.ai/benchmarks/about)：多輪重抽與 ±1 SE 報告做法
- [Epoch Capabilities Index：資料與前處理說明（Epoch AI）](https://epoch.ai/data/eci-documentation/data)：跨設定取最高分前處理規則
- [Holistic Agent Leaderboard: The Missing Infrastructure for AI Agent Evaluation（Kapoor et al., 2025）](https://arxiv.org/abs/2510.11977)：單次 agent 評測與排行榜取 best run
- [Measuring what Matters: Construct Validity in Large Language Model Benchmarks（Bean et al., 2025）](https://arxiv.org/abs/2511.04703)：445 篇 benchmark 論文僅 16.0% 做統計檢定
- [Introducing SWE-bench Verified（OpenAI, 2024）](https://openai.com/index/introducing-swe-bench-verified/)：500 題人工篩選版
- [Terminal-Bench: Benchmarking Agents on Hard, Realistic Tasks in Command Line Interfaces（2026）](https://arxiv.org/abs/2601.11868)：89 題終端機 agent 評測
- 站內：[拆開一個 benchmark](/posts/ai/2026-11-24-benchmark-anatomy)、[污染：考題被看過了](/posts/ai/2026-12-30-benchmark-data-contamination)、[抽樣、標準誤與中央極限定理導讀](/posts/learning/2026-08-29-im-stat-sampling-clt)、[兩樣本比較指南](/posts/learning/2026-08-29-im-stat-two-sample-comparisons)、[貝氏推論導讀](/posts/learning/2026-08-29-im-stat-bayesian-inference)、[ML/AI 評估報告怎麼寫，才不只是貼排行榜分數？](/posts/learning/2026-08-29-im-stat-ml-ai-evaluation-report)

## 更新紀錄

- 2026-12-30：補上第 3 篇〈污染：考題被看過了〉連結。

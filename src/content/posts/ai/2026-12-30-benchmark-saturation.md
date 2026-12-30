---
title: "飽和：考卷太簡單了，頂尖模型差 1 分為什麼沒意義與怎麼退役"
date: 2026-12-30
category: ai
type: deep-dive
tags: [benchmark, llm-evaluation, evaluation, agent-evaluation]
lang: zh-TW
tldr: "當頂尖模型都逼近天花板、彼此差距落在統計誤差內，考卷就飽和了——哪怕沒有污染，第一名贏 1 分也量不出誰比較強。跨 60 個主流考卷的系統研究發現，決定飽和速度最一致的因素是年齡與題數，藏起測試集、改成開放作答或加多語，扣掉年齡後都沒有可靠效果；ARC-AGI-2 更在一年半內從 3% 衝到 95.8%。"
description: "認識 benchmark 第 4 篇：區分飽和與停滯、拆解決定飽和速度的設計因子（為何藏測試集與開放作答擋不住）、為什麼飽和本身不一定是壞事，以及用 BHI、Artificial Analysis 與退役框架判斷一份考卷何時該換掉。"
series:
  name: "認識 benchmark"
  order: 4
glossary:
  - term: "飽和"
    aliases: ["saturation", "benchmark saturation"]
    definition: "頂尖模型在某份考卷上的分數已逼近可達天花板，且彼此差距小到落在統計誤差內，失去可靠區辨力。"
    context: "不同於分數卡在低檔的「停滯」，飽和同時需要前段模型分不開與逼近經驗天花板兩個條件。"
  - term: "停滯"
    aliases: ["stagnation"]
    definition: "前段模型分數擠在一起、分不出高下，但分數仍遠低於天花板；原因常是集體卡關或評測本身有瑕疵。"
    context: "判斷時必須跟飽和分開：停滯要先查考題與測試是否壞掉，而不是直接宣告模型已達頂峰。"
draft: false
---

> :globe: [English version](/posts/ai/2026-12-30-benchmark-saturation-en)

[上一篇](/posts/ai/2026-12-30-benchmark-data-contamination)講的是模型考前看過考卷。但就算題目完全乾淨、沒有半點外洩，公開考卷還是會走向同一個終點：大家考得太高，分數分不開了。

2025 年 5 月，[ARC-AGI-2 論文](https://arxiv.org/abs/2505.11831)公布半私有集基線時，o3-mini 與 o3 都只拿到 **3.0%**。到 2026 年 11 月，排行榜最高分已經衝到 **95.8%**。原本被寄予厚望的難題，不到一年半就幾乎被解穿。

這個現象叫**飽和（saturation）**。一旦考卷飽和，排行榜前幾名擠在 95 到 99 分之間，第一名領先第二名 0.8 分，看起來像突破，其實早落進[第 2 篇](/posts/ai/2026-12-30-benchmark-score-error-bars)講的抽樣誤差裡。

下面拆四件事：飽和跟停滯怎麼分、哪些設計真的能延後飽和、為什麼飽和本身不一定是壞事。最後看業界怎麼替一份考卷做健康檢查與退役。

## 飽和不是「破 90 分」：先分清楚飽和與停滯

很多人以為飽和就是平均分超過 90%。這看法在實務上會踩兩個坑。有些考卷標準答案本身有 6% 到 15% 錯誤（第 7 篇會細拆），真實天花板到不了 90%。反過來，5,000 題的大考卷就算考到 92%，只要前幾名差 3 分，統計上依然分得開。

ICML 2026 的系統性飽和研究（[When AI Benchmarks Plateau, 2026](https://arxiv.org/abs/2602.16763)）給了更清楚的定義。飽和要同時滿足兩個條件：**頂尖模型在統計上已分不出高下**，而且**分數逼近這份考卷的經驗天花板**。

如果只滿足第一個條件（前幾名黏在一起），分數卻還卡在中段，這叫**停滯（stagnation）**，不叫飽和。分辨這兩件事非常關鍵，因為接下來的診斷完全相反：

```diagram
title: 分數黏在一起時，先看兩條軸：區辨度與離天花板的距離
desc: 依頂端模型區辨度高低與離天花板遠近分成四格：高區辨離天花板遠繼續用、高區辨逼近天花板準備改版、低區辨離天花板遠屬停滯要查題目瑕疵、低區辨逼近天花板屬飽和應退役。
caption: 示意定位，各考卷依據 ICML 2026 飽和研究、BHI v3（2026-11）與 OpenAI（2026-02）個案。
---
<svg viewBox="0 0 640 456">
  <line class="dg-rule" x1="364" y1="40" x2="364" y2="420"/>
  <line class="dg-rule" x1="112" y1="230" x2="616" y2="230"/>

  <path class="dg-axis" d="M112 420V36" marker-end="url(#arrow)"/>
  <path class="dg-axis" d="M112 420H620" marker-end="url(#arrow)"/>

  <text class="dg-small" x="100" y="48" text-anchor="end" dominant-baseline="central">區辨度 高</text>
  <text class="dg-small" x="100" y="408" text-anchor="end" dominant-baseline="central">區辨度 低</text>
  <text class="dg-small" x="120" y="440" dominant-baseline="central">離天花板 遠</text>
  <text class="dg-small" x="616" y="440" text-anchor="end" dominant-baseline="central">逼近天花板</text>

  <text class="dg-tag dg-text--accent" x="128" y="56" dominant-baseline="central">黃金期：繼續用</text>
  <text class="dg-tag" x="600" y="56" text-anchor="end" dominant-baseline="central">快觸頂：準備改版</text>
  <text class="dg-tag" x="128" y="404" dominant-baseline="central">停滯：查題目與瑕疵</text>
  <text class="dg-tag dg-text--warn" x="600" y="404" text-anchor="end" dominant-baseline="central">已飽和：準備退役</text>

  <circle class="dg-dot dg-dot--accent" cx="152" cy="112" r="7"/>
  <text class="dg-label dg-text--accent" x="168" y="112" dominant-baseline="central">Humanity's Last Exam</text>
  <circle class="dg-dot" cx="176" cy="172" r="5"/>
  <text class="dg-sub" x="188" y="172" dominant-baseline="central">SimpleQA / BrowseComp</text>

  <circle class="dg-dot" cx="400" cy="112" r="5"/>
  <text class="dg-sub" x="412" y="112" dominant-baseline="central">τ²-bench Telecom</text>
  <circle class="dg-dot" cx="428" cy="172" r="5"/>
  <text class="dg-sub" x="440" y="172" dominant-baseline="central">GPQA Diamond</text>

  <circle class="dg-dot" cx="152" cy="288" r="5"/>
  <text class="dg-sub" x="164" y="288" dominant-baseline="central">LiveBench（約 79%）</text>
  <circle class="dg-dot" cx="152" cy="344" r="5"/>
  <text class="dg-sub" x="164" y="344" dominant-baseline="central">SWE-bench Verified</text>

  <circle class="dg-dot" cx="400" cy="288" r="5"/>
  <text class="dg-sub" x="412" y="288" dominant-baseline="central">Math-500（98–99%）</text>
  <circle class="dg-dot" cx="400" cy="344" r="5"/>
  <text class="dg-sub" x="412" y="344" dominant-baseline="central">MMLU / GSM8K</text>
</svg>
```

左下角「停滯」有兩個很鮮明的例子。

第一是 **LiveBench**（1,000 題）：在飽和研究的個案表裡，前五名分數擠在約 79% 左右、差距只有 1.09 分，飽和指數高達 0.99。研究團隊沒有把它判成「人類任務已經完成」，而是解讀成「模型在這一階段暫時停滯」。

第二是 **[SWE-bench Verified](https://openai.com/index/why-we-no-longer-evaluate-swe-bench-verified/)**：OpenAI 在 2026 年 2 月指出，最高分在六個月內只從 74.9% 緩升到 80.9%。團隊審查 o3 跑 64 次仍解不穩的 138 題後，發現至少 **59.4%** 有測試過窄、過寬或題意問題，會把功能正確的程式判錯。看起來像能力瓶頸，其實大半是考卷本身的天花板壞了。

## 哪些設計真的能延後飽和？

[When AI Benchmarks Plateau（ICML 2026）](https://arxiv.org/abs/2602.16763)從 61 份大廠模型卡與技術報告篩出 60 個主流文字考卷，檢驗六種常見設計直覺，並做聯合貝氏回歸。

引用這篇研究前要先記一條但書。摘要說 60 個裡有 29 個（近半數）已達高或極高飽和（$S_{\text{index}} \ge 0.7$）。不過它的誤差公式把有效樣本數設成 $n^{0.5}$，大幅放寬了分得開的門檻。依論文敏感度表，改回一般二項標準誤（$n^1$）時，只有 18.3% 的考卷留在同一級距。因此**跨考卷排序與因子對照有參考價值，「近半數已飽和」的絕對比例不能單獨當定論**。

看因子對照，結果打翻了好幾個常見直覺：

| 常見假設 | 60 個考卷的實證結果 |
|---|---|
| **題數越多越晚飽和** | **成立**。聯合回歸中與年齡並列最一致的因子；題數越大，誤差棒越窄，頂端模型越晚擠進誤差內。 |
| **年齡越老越容易飽和** | **成立**。24 個月內新卷飽和率 42.9%，60 個月以上達 54.5%（單變量分組未達傳統顯著，但聯合回歸效果一致）。 |
| **藏起測試集就能防飽和** | **不成立**。私有與公開測試集的飽和分布沒有顯著差異（"Hiding test data does not appear to prevent saturation once benchmarks are widely adopted"）。 |
| **改成多語比較不會飽和** | **不成立**。多語考卷原始飽和率較低，純粹因為平均年齡較輕（32.9 個月對英文 48.9 個月）。 |
| **開放作答比選擇題抗飽和** | **不成立**。封閉選擇題（28 個）與開放作答（31 個）年齡相近，飽和分布沒有明顯差別。 |
| **套用樣板生成比較抗飽和** | **不成立**。樣板化（14 個）與非樣板化（46 個）沒有顯著差異（p = 0.10）。 |
| **專家策展比群眾外包耐久** | **偏正向但有混淆**。相近年齡下專家策展飽和較低（如 ARC-AGI、BIG-Bench Hard 撐較久），但各類年齡差異顯著，作者明言年齡仍是混淆因子。 |

為什麼藏起測試集、改成開放作答還是擋不住？一旦考卷成為產業焦點，就算拿不到原題，各實驗室仍會對齊同一種能力、題型與領域資料猛練（第 3 篇的 T4 任務層級擴充）。反倒是**加大題數**能直接壓縮誤差棒，讓 1% 到 2% 的真實進步繼續被看見。

## 飽和不一定是壞事

讀到這裡，很容易覺得「飽和＝考卷壞了」。飽和研究在 §5.4 特別拉出一小節提醒：**飽和本身是中性的**。

如果一份考卷量的是清楚定義、確實有價值的能力（像小學應用題或基礎程式語法），前沿模型全部考到 98 分，代表**技術真的過關了**。就像以前電腦視覺在 MNIST 手寫數字拿到 99% 以上一樣。

真正麻煩的，是把這兩種狀況混在一起：

- **任務真的學會了**：這份考卷完成階段性任務，留作最低門檻的回歸檢查即可，不再拿它排第一名與第二名。
- **量測解析度不夠**：考卷只有幾十題，或評分只切對錯兩檔，前幾名其實還有實力落差，只是考卷量不出來。

論文寫得很精準："the former signals progress, while the latter calls for revision or expansion." 分清楚這兩種，才不會在該換新卷時硬擠舊榜，也不會在模型真的過關時誤以為考卷造假。

## 一份考卷還有沒有用：健康度三軸與退役實務

既然公開考卷都有生命週期，業界與學界近年開始把「評測考卷本身」做成系統化指標。下面三份來源，正好補齊量化、實務與制度三塊拼圖。

### 1. Benchmark Health Index（BHI）：用三條軸幫考卷體檢

阿里巴巴達摩院團隊的 [Benchmark Health Index（BHI v3, 2026-11）](https://arxiv.org/abs/2602.11674)從 117 個代表性模型技術報告整理出 158 個主流考卷，從三個互補維度打分：

- **鑑別度（Discrimination）**：這份考卷能不能把前段模型拉出差距。
- **抗飽和度（Anti-Saturation）**：離天花板還剩多少空間、近期攀升速度快不快。
- **採用度（Impact）**：還有多少重要模型在報告它（依能力加權）。

三軸拆開看，馬上能抓出「大家還在報、其實快沒用」的盲點：

| 考卷（BHI v3, 共 158 個） | BHI 排名 | 狀態診斷 |
|---|---|---|
| Humanity's Last Exam（HLE） | 第 1（0.6846） | 頂端健康：仍有大段區辨空間 |
| SimpleQA / BrowseComp / ARC-AGI-2 | 第 3–5（0.5787–0.5857） | 活躍前沿（註：ARC-AGI-2 至 2026-11 亦已逼近天花板） |
| GPQA Diamond | 第 13（0.5124） | **高採用低餘裕**：採用率全場最高（0.8175），抗飽和僅 0.1638 |
| HumanEval | 第 113 | 仍有局部區辨，但抗飽和極低 |
| MMLU | 第 126（0.2502） | 採用仍不低，但已深度飽和（改版 MMLU-Pro 回升至 0.3919） |
| GSM8K / HellaSwag / C-Eval | 第 140 / 142 / 143 | 接近底端，適合退役（GSM8K 抗飽和僅 0.0865） |

*資料來源：[BHI v3（2026-11-07）, Table 14 & Appendix J](https://arxiv.org/abs/2602.11674)。BHI 屬生態內相對訊號，無絕對退役門檻；另有 2026-06 延伸快照收錄 185 個考卷。*

GPQA Diamond 的數字特別有警示性：74 個模型都在報它，採用度拿第一，但抗飽和只剩 0.1638。很多人還把 GPQA Diamond 擺在發布表第一欄，實際上它已經快擠不出有效排序。另一方面，MMLU 改版成 MMLU-Pro 後健康度明顯回升，也說明「汰弱題、加難度」確實能幫老考卷續命一陣子。

### 2. Artificial Analysis：實務上怎麼依序退役

第三方評測平台 [Artificial Analysis Intelligence Index](https://artificialanalysis.ai/methodology/intelligence-benchmarking) 維護了一份公開的 **Legacy Evaluations** 清單，正好呈現主流考卷近年依序退場的時間線：

- **v4.0**：移出 MMLU-Pro 與 LiveCodeBench。
- **v4.2**：移出 GPQA Diamond（改為單獨追蹤，不再計入總指數）。
- **v4.3**：移出 τ³-Banking。
- **v5.0（2026-10）**：移出或替換 SciCode、HLE 完整版、舊版 CritPt 與 GDPval-AA v2.1。平台也在多份題庫主動砍掉過簡單題目——CritPt v2 Hard Subset 刪掉七個前沿模型五次全對的 30 題（原 70 題），AA-Omniscience v1.1 也移除飽和題與已公開題。

平台方在 [Progress Index 方法頁](https://artificialanalysis.ai/methodology/progress-index)寫得很直接：每次換掉失去鑑別力的考卷，新舊版本的總分就**不能直接比較**。為了看長期趨勢，必須另外建立跨版本校準尺度（詳見第 19 篇）。

### 3. 為什麼沒人主動讓考卷退役？

既然大家都知道 MMLU、GSM8K 早就飽和，為什麼它們還常出現在模型公告裡？

[Deprecating Benchmarks: Criteria and Framework（2025）](https://arxiv.org/abs/2507.06434)點破誘因結構：實驗室幾乎沒有動機主動退役能襯托自家高分的考卷，少了外部規範，市場就靠慣性沿用。論文列出七項軟性退役條件：量化面看飽和、污染與統計偏誤，質性面看標註錯誤、任務過時、假設失效與語意漂移。退役公告更要回答一個關鍵問題：**退役之後，過去的歷史分數還能不能拿來比？**（自建評測的退役規則留到第 24 篇。）

## 看到頂端模型差 1 分時，今晚怎麼判讀

下次在發布表看到「模型 A 94.2%、模型 B 93.1%，領先 1.1 分」，花兩分鐘檢查這三件事：

1. **對照天花板與前五名跨度**：看看前五名是不是全擠在 3 分以內、而且離 100%（或已知錯誤率上限）不到 10 分。若是，這 1.1 分多半沒有選型意義。
2. **用題數反推誤差**：對一眼[第 2 篇](/posts/ai/2026-12-30-benchmark-score-error-bars)的速算表。就算到了 500 題，94% 附近的單模型標準誤也還有約 1.1 分，1.1 分差距連 95% 門檻的一半都不到。
3. **查它是不是已被第三方指數移出**：看它是否已在 Artificial Analysis 的 Legacy 清單、或落在 BHI 後段。若是，改把它當成防退步的底線檢查，改看還沒飽和的新考卷分勝負。

## 自我檢查

「Humanity's Last Exam（HLE）分數也到 50% 以上了，它飽和了嗎？」

答案：還沒飽和。分數過半不等於飽和，判定要看頂端模型在統計上分不分得開，以及離真實天花板還有多遠。在飽和研究的個案表裡，HLE 有 2,500 題、前五名分差達 11.4 分，飽和指數僅 0.22（低），在 BHI v3 158 個考卷中也排第 1 名，仍有很強的區辨力。

判準：能說出「要看頂端模型能否被統計區分」以及「要看天花板或雜訊上限在哪裡」，而不是只看 50% 這個數字，就算過關。若還覺得過半就快沒用了，回頭看開頭四象限圖裡飽和與黃金期的分界。

下一篇[〈量到的是不是你想量的〉](/posts/ai/2026-12-30-benchmark-construct-validity)繼續拆失真機制。就算考卷沒污染、沒飽和、題數夠大，一個名叫「推理」的考卷，量到的真的是推理，還是只量到模型會不會照格式填空？

## 參考資料

- [When AI Benchmarks Plateau: A Systematic Study of Benchmark Saturation（ICML 2026）](https://arxiv.org/abs/2602.16763)：60 個考卷的飽和定義、停滯區分、年齡／題數與設計因子分析
- [Benchmark Health Index: A Systematic Framework for Benchmarking the Benchmarks of LLMs（Zhu et al., 2026-11 v3）](https://arxiv.org/abs/2602.11674)：158 個考卷三軸健康度排名（HLE、GPQA Diamond、MMLU、GSM8K）
- [Deprecating Benchmarks: Criteria and Framework（San Joaquin et al., 2025）](https://arxiv.org/abs/2507.06434)：七項退役準則、全部／部分退役與歷史分數解讀框架
- [Artificial Analysis Intelligence Benchmarking 方法頁（含 Legacy Evaluations）](https://artificialanalysis.ai/methodology/intelligence-benchmarking) 與 [Progress Index 方法頁](https://artificialanalysis.ai/methodology/progress-index)：實務退役時間線與跨版本不可比說明
- [ARC-AGI-2: A New Challenge for Frontier AI Reasoning Systems（Chollet et al., 2025）](https://arxiv.org/abs/2505.11831)：2025-05 半私有集基線 3.0% 基準
- [Why SWE-bench Verified no longer measures frontier coding capabilities（OpenAI, 2026-02）](https://openai.com/index/why-we-no-longer-evaluate-swe-bench-verified/)：74.9%→80.9% 平台期與 138 題審查中 59.4% 測試瑕疵案例
- 站內：[污染：考題被看過了](/posts/ai/2026-12-30-benchmark-data-contamination)、[一個分數的誤差有多大](/posts/ai/2026-12-30-benchmark-score-error-bars)、[認識 benchmark 總覽](/posts/ai/2026-11-24-understanding-benchmarks-overview)

## 更新紀錄

- 2026-12-30：第 5 篇〈量到的是不是你想量的〉上線，文末補上連結。

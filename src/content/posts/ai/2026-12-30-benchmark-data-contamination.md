---
title: "污染：模型怎麼看過考題、分數會灌多少與去污染盲點"
date: 2026-12-30
category: ai
type: deep-dive
tags: [benchmark, llm-evaluation, evaluation, agent-evaluation]
lang: zh-TW
tldr: "公開考題會被爬進訓練語料，讓分數看起來像推理變強、其實是看過題目：C-Eval 驗證集有 45.8% 近乎逐字出現在網路上，Yi-6B 在外流子集高出 14 分；GSM1k 重出 1,205 題對照則抓出部分模型在 GSM8K 最多掉 8 分。看到「我們做了去污染」時，先追問用的是幾 gram、有沒有涵蓋改寫與微調階段。"
description: "認識 benchmark 第 3 篇：拆解逐字、句法、語意、任務四層資料污染，檢視 GSM1k、C-Eval 與 ConStat 的實測證據，說明 n-gram 去污染、canary string、隱藏標籤與動態換題各自的盲點。"
series:
  name: "認識 benchmark"
  order: 3
glossary:
  - term: "資料污染"
    aliases: ["data contamination", "污染"]
    definition: "評測集的題目、改寫版或同類型題組進入模型訓練或微調語料，使模型靠記憶而非泛化拿高分。"
    context: "本文依 GEM 2026 系統性回顧分成逐字、句法、語意、任務四層，並區分只看過題目與題目答案都看過。"
  - term: "canary string"
    aliases: ["金絲雀字串"]
    definition: "放進考題檔案裡的特定隨機字串，提醒爬蟲或訓練管線把這份資料排除在訓練語料之外。"
    context: "依賴訓練方主動過濾，對忽略過濾或刻意混入考題的情況沒有防護力。"
draft: false
---

> :globe: [English version](/posts/ai/2026-12-30-benchmark-data-contamination-en)

[上一篇](/posts/ai/2026-12-30-benchmark-score-error-bars)把焦點放在統計誤差：題目越多，誤差棒越窄。但就算你把考卷做到一萬題、把誤差壓到 1 分以下，只要模型考前看過這份考卷，一個極度精確的分數照樣會騙人。

2026 年 2 月，OpenAI [宣布不再回報 SWE-bench Verified](https://openai.com/index/why-we-no-longer-evaluate-swe-bench-verified/)。理由之一，是受測的前沿模型都能直接背出部分題幹或標準修法。這件事叫**資料污染（data contamination）**，也是公開考卷最難甩掉的結構問題。

從這一篇開始進入系列的「失真」段。下面先拆清楚模型「看過考題」有哪四層，再看三個一手實證怎麼量化分數灌水。最後逐一檢驗四道常見防線——n-gram 去污染、canary string、隱藏標籤與動態換題——各自擋到哪裡就會漏。

## 「看過考題」不是只有背原題：四層污染

大家直覺上的污染，是題目原文一字不差掉進預訓練語料。實際上滲進去的路徑有四層，越往下越難抓。

GEM 2026 的系統性回顧整理了 55 篇偵測研究，把污染分成 T1 到 T4 四層（[Nourbakhsh et al., 2026](https://aclanthology.org/2026.gem-main.50.pdf)）。另外還有一條軸線：模型只看過題目，還是連答案一起看過。

```diagram
title: 四層資料污染：越往深層越難與真正能力區分
desc: 由上往下分成 T1 逐字、T2 句法改寫、T3 語意等價與 T4 任務層級四層污染；n-gram 只抓得到最上層，最底層在理論上無法與真正的泛化區分。
caption: 分類依據 GEM 2026（Nourbakhsh et al.）；另區分只看過題目與題目答案都看過。
---
<svg viewBox="0 0 640 316">
  <path class="dg-axis" d="M40 52V264" marker-end="url(#arrow)"/>
  <text class="dg-tag" x="40" y="32" text-anchor="middle" dominant-baseline="central">易偵測</text>
  <text class="dg-tag" x="40" y="284" text-anchor="middle" dominant-baseline="central">難區分</text>

  <rect class="dg-box" x="84" y="24" width="532" height="56" rx="6"/>
  <text class="dg-tag" x="104" y="52" dominant-baseline="central">T1</text>
  <text class="dg-label" x="140" y="40" dominant-baseline="central">逐字污染（Exact）</text>
  <text class="dg-sub" x="140" y="64" dominant-baseline="central">原題或近乎逐字進入語料；可偵測度高，n-gram 針對這一層</text>

  <rect class="dg-box" x="84" y="88" width="532" height="56" rx="6"/>
  <text class="dg-tag" x="104" y="116" dominant-baseline="central">T2</text>
  <text class="dg-label" x="140" y="104" dominant-baseline="central">句法改寫（Syntactic）</text>
  <text class="dg-sub" x="140" y="128" dominant-baseline="central">換句話說、重排選項、同義詞替換；字串比對抓不到</text>

  <rect class="dg-box" x="84" y="152" width="532" height="56" rx="6"/>
  <text class="dg-tag" x="104" y="180" dominant-baseline="central">T3</text>
  <text class="dg-label" x="140" y="168" dominant-baseline="central">語意等價（Semantic）</text>
  <text class="dg-sub" x="140" y="192" dominant-baseline="central">無字面重疊但意思相同，常見於跨語言翻譯；可偵測度低</text>

  <rect class="dg-box dg-box--accent" x="84" y="216" width="532" height="72" rx="6"/>
  <text class="dg-tag" x="104" y="252" dominant-baseline="central">T4</text>
  <text class="dg-label" x="140" y="234" dominant-baseline="central">任務層級（Task-level）</text>
  <text class="dg-sub" x="140" y="256" dominant-baseline="central">沒看過考題本身，但大量訓練同格式、同分布的合成題</text>
  <text class="dg-sub" x="140" y="276" dominant-baseline="central">理論上與真正的泛化能力無法區分</text>
</svg>
```

實務上最常出問題的是 T2 與 T4。只要有人拿考題微調或請大模型改寫一輪，n-gram 檢查就看不見了。而到了 T4，就算一題原題都沒碰過，團隊也能對著公開考卷的題型大量合成練習題。GEM 2026 在 §3.5 寫得很直接：

> "T4 contamination is theoretically indistinguishable from legitimate generalization."

這也是為什麼「有沒有看過題目」不能用是非題回答。同一份模型報告，可能真的濾掉了 T1 逐字重複，同時在 T2 或 T4 上吃滿紅利。

## 看過考題，分數會灌多少？三個一手實證

污染到底會把分數推高幾分，沒有放諸四海皆準的單一數字。下面三個研究各自用不同方法量，給出的圖像比單一傳聞具體得多。

### 1. C-Eval 驗證集：45.8% 近乎逐字在網上，外流子集多 14 分

中文綜合考卷 C-Eval 當初刻意從 PDF 與模擬考收題，想降低被網路爬蟲收走的比例。後來有一份開放污染報告用搜尋引擎比對 Common Crawl 收錄的網頁，在 C-Eval 驗證集 1,346 題裡，找到 **45.8%（616 題）**近乎逐字出現在網上，其中 40.6% 連答案一起外流（[Li et al., EMNLP Findings 2024](https://aclanthology.org/2024.findings-emnlp.30.pdf)）。同一套方法掃英文 MMLU 測試集，比例也有 29.1%。

接著他們把題目拆成「乾淨」與「題目答案都外流」兩組，直接比對同一個模型的分數：

| 模型 | C-Eval 乾淨子集 | 題目與答案外流子集 | 落差 |
|---|---|---|---|
| Yi-6B | 67.2% | 81.2% | +14.0 分 |
| Qwen-7B | 56.2% | 62.9% | +6.7 分 |
| Baichuan2-7B | 55.1% | 58.9% | +3.8 分 |

*資料來源：[Li et al. (2024), Table 3](https://aclanthology.org/2024.findings-emnlp.30.pdf)（原表為小數，四捨五入至小數點後一位）。同表中的英文模型 Llama-2-7B 與 Mistral-7B 兩組沒有顯著差異。*

Yi-6B 在外流子集硬生生多拿 14 個百分點。原本以為「從 PDF 抽題」能撐一陣子，不到一年就擋不住網路收錄。

### 2. GSM1k：人工重出一份同難度考卷，最多掉 8 分

另一種最直接的量法，是不查語料，直接照原本考卷的風格與難度重出一份從沒公開過的新卷。

Scale AI 在 [GSM1k 論文（NeurIPS 2024）](https://arxiv.org/abs/2405.00332)中找人工重出 **1,205 題**小學應用題，全程不用 LLM，花費約 18 萬美元，步驟數與答案分布對齊 GSM8K。

為了確認新卷沒有變難，團隊做了三項驗證。19 位標註者在「4 題舊題＋1 題新題」裡挑出新題的成功率是 21.8%，接近隨機 20%。人類限時解題速度兩邊相近，GSM8K 發布前訓練好的舊模型（GPT-2、GPT-NeoX-20B）分數也幾乎無差。

在 NeurIPS 2024 現行版中，部分模型換考 GSM1k 後**最多掉了 8 個百分點**。網路上常傳的 13% 是早期預印本 v1 的數字，正式版已修正：

- 落差集中在特定模型與家族：Yi-6B-Chat 從 43.7% 掉到 35.7%（差 8.0 分），math-shepherd-mistral-7b-rl 掉 7.2 分，phi-2 掉 6.3 分，Meta-Llama-3-8B-Instruct 掉 6.2 分。
- 前沿大模型在標準 prompt 下幾乎沒掉分：GPT-4o 差 0.2 分，Claude 3 Opus 在新卷還高 2.2 分，Mistral Large 持平。作者傾向認為，夠強的模型就算看過題目，也學到了解題能力。
- 模型生成 GSM8K 原題的機率（per-character log-likelihood）與兩卷落差的 Spearman 等級相關為 **0.36（p = 0.03）**。

這個實驗還揭露一個反直覺的事：**分數掉下來，不一定是逐字背題**。落差第二大的 math-shepherd-mistral-7b-rl，對 GSM8K 原題的記憶機率反而偏低，作者推測是合成推理鏈太貼近 GSM8K。反過來，訓練語料確實混進少量 GSM8K 的 Llemma，卻沒有明顯過擬合。盯著公開榜單挑 checkpoint，或收集高度相似的練習題，都能造出跟污染一樣的落差。

順帶一提，GSM1k 後來已公開在 Hugging Face 的 [`ScaleAI/gsm1k`](https://huggingface.co/datasets/ScaleAI/gsm1k)（1,205 列）。公開之後的新模型分數，同樣不再享有未污染保證。

### 3. ConStat 案例：看懂數字背後的格式混淆

拿另一份公開考卷當對照組時，還很容易把別的差異誤認成背題。

ETH Zürich 團隊的 [ConStat（NeurIPS 2024）](https://arxiv.org/abs/2405.16281)用 20 個參考模型校正難度，量測模型在原考卷上的表現是否異常高於參考集。結果表裡，InternLM-2-Math-7B 在 GSM8K 相對參考集 MathQA 的點估計高達 **39.40%（95% 下界 27.15%）**。

只抄這個數字，很容易解讀成「靠背題多拿了將近 40 分」。回到論文附錄 A.1 與 §4.3 就會看到兩件事。第一，同模型換成「改寫原題」（p = 71.92%）與「合成新題」（p = 64.34%）做檢定，**完全不顯著**。第二，作者認為這 39.40% 主因很可能是**作答格式不同**——GSM8K 允許寫推理鏈，MathQA 則是直接選答案的選擇題，對練過推理鏈的 7B 數學模型本來就不利。

看到某篇報告喊出驚人的灌水百分比，先回頭問它拿誰當對照、量的是哪一層。

## 為什麼「我們做了去污染」常常不夠

模型技術報告裡最常出現的一句話，是「我們在預訓練語料做了 n-gram 去污染」。研究顯示，這道防線有三個洞。

### 1. 連逐字污染，常用的 n-gram 門檻都抓不完

n-gram 去污染本來就抓不到 T2 改寫與 T3 翻譯。Meta 的 [ConTAM 研究（Singh et al., 2024）](https://arxiv.org/abs/2411.03923)進一步發現，**就算只看 T1 逐字重複，業界習以為常的 8-gram 到 13-gram 門檻也太寬了**。

他們拿完整可見的預訓練語料（Llama 1 與 The Pile），比較不同 n-gram 長度抓出的污染子集與分數增幅（EPG，整份考卷減去乾淨子集的分數差）。在 PIQA 上，用 `n = 8` 會標出 **67.9%** 的題目有非零污染，只要放大到 `n = 10`，標出來的比例就掉到 **33.8%**。論文在 §6.1 給出非常明確的結論：

> "For virtually all benchmarks we considered, smaller n is better and even one occurrence in the pre-training data matters: both using values of n larger than 8 and setting a minimal count higher than one for occurrence in the pre-training corpus leads to false negatives"

在 Llama 1 65B 上，HumanEval 的估計增分約 18 分、Big Bench Hard 約 25 分，13 個考卷裡有 8 個超過一半題目被標出污染。只寫「做過 13-gram 去污染」，漏網的題目可能比濾掉的還多。

### 2. 事後偵測不穩定，微調階段幾乎抓不到

拿不到訓練語料時，外界只能靠黑箱或灰箱方法事後推估。GEM 2026 整理五類偵測方法後，列出三處硬傷：

- **成員推論攻擊（MIA）**：在單筆題目層級接近亂猜（ROC-AUC < 0.6），因為大模型多半只讀語料一個 epoch。回顧 50 篇研究的獨立綜述也得到相同結論（[Fu et al., NAACL Findings 2025](https://aclanthology.org/2025.findings-naacl.291/)）。
- **方法之間彼此打架**：另一項實證拿五種主流偵測法測四個模型、八個資料集，發現不同方法的結論一致性很低（[Samuel et al., COLING 2025](https://aclanthology.org/2025.coling-main.338/)）。
- **指令微調（IFT）盲區**：後訓練微調資料量小、權重影響大。在 GEM 2026 檢視的方法裡，除非手邊剛好有乾淨參考集可做整卷稽核，否則幾乎測不到 IFT 階段的污染。

GEM 2026 在 §7 留了一句警語：「沒有污染證據，不等於沒有污染」（"absence of contamination evidence is not evidence of absence"）。

### 3. 把舊考題改寫一下，多半沒用

既然原題被看過了，直接把舊題換句話說、打亂選項、或請 LLM 重寫一遍行不行？

一項受控實驗篩出 10 個未污染模型，在五個考卷上人工注入污染，系統測試 20 種改寫與更新策略（[Sun et al., 2025](https://arxiv.org/abs/2503.16402)）。他們同時量兩個逐題指標：乾淨模型在原題與改寫題上對錯是否一致（fidelity），以及被污染模型在改寫題上能否不受污染（resistance）。

結論很殘酷：

> "no existing strategy significantly improves resistance over the vanilla case (i.e., no benchmark update) across all benchmarks, and none effectively balances fidelity and contamination resistance."

小幅改動（同義詞、改句法、加前綴）忠實度高，卻擋不住污染。大幅改動（像 MPA 或 LLM 生成延伸題）抗污染力上去了，忠實度卻大跌（MPA 在 MMLU 掉到 0.686），甚至改壞原本的標準答案。改寫後總分變低，你分不清是污染清掉了，還是考卷改壞了。

## Canary string 與「不公開標籤」擋不住什麼

除了事後去污染，出題方常用兩招事前防護：在檔案裡埋 **canary string**，或**只公開題目、藏起測試集答案**。一篇 EMNLP 2025 綜述逐一拆過這兩招的極限（[Chen et al., 2025](https://aclanthology.org/2025.emnlp-main.511.pdf)）。

**Canary string**（像 BIG-bench 放的隨機辨識字串）靠的是君子協定。只要訓練管線忘了設過濾規則，或有人轉貼考題時沒帶上那串字，它就失效。論文寫得很白：若開發者本來就打算讓資料外洩來拉分，這招完全沒用。

**隱藏測試集標籤**（像 GLUE、SuperGLUE、C-Eval）能避免官方答案直接跟著外流，但有三個代價：

1. **題目本身還是會外流**：就算沒附官方答案，考題原文仍會進語料（input-only 污染），也可能被外部社群寫出解答貼上網。
2. **犧牲獨立驗證**：研究者拿不到標準答案，只能送中央伺服器打分，很難自己查錯題與做錯誤分析。
3. **把使用者推向公開驗證集**：前面提到的 [Li et al.（2024）](https://aclanthology.org/2024.findings-emnlp.30.pdf)記錄到這個副作用——C-Eval 鎖起測試集後，OpenCompass 等第三方平台乾脆改跑公開、題數少、且 45.8% 已外流的驗證集。

## 動態換題有用，但也有自己的極限

靜態考卷遲早被爬進網路。近年最受重視的解法是**動態或滾動更新考卷**，代表作是 [LiveBench（White et al., ICLR 2025）](https://arxiv.org/abs/2406.19314)。

LiveBench 的做法很務實：題目取自近期競賽、新聞與新論文，每題都有客觀標準答案，避開 LLM 評審偏誤。設計目標是每次換掉約 1/6 題目、半年全面翻新，新題先保密一個月再公開。每次更新也會改寫出題腳本，避免有人反推題目。

即便做到這個程度，實際運作仍撞上三道牆：

- **自己也逃不過污染**：LiveBench 論文第二版（2025 年 4 月）已把標題從「Contamination-Free」改成「Contamination-Limited」。官方 [changelog](https://github.com/LiveBench/LiveBench/blob/main/changelog.md) 在 2025-04-02 承認舊程式題對新模型「很可能已被嚴重污染」（"The previous questions were likely heavily contaminated for newer models"），同年 11 月又大改題庫以緩解飽和與污染。
- **更新節奏很難維持**：摘要寫每月更新，但競賽題源一年只能出一次。2024 年 11 月底到 2025 年 4 月初就隔了四個多月，維運成本讓長年翻新很難維持。
- **難度漂移與透明度取捨**：動態考卷換題後若複雜度不穩，分數下降時分不清是污染消失還是新題變難（[Chen et al., EMNLP 2025](https://aclanthology.org/2025.emnlp-main.511.pdf)）。2026 年 10 月推出的 [LiveBench 2.0](https://livebench.ai/) 轉向長時程 agent 任務，方法論未公開題目、換題頻率與研究題評審者，換取防污染的同時，外部也無法重算分數。

動態換題無法把污染歸零，實際上是把防污染從「一次出題」變成「持續維運」。你自己替產品建評測時該怎麼規劃換題、暗題與退役，留到第 24 篇展開。

## 下次看到「我們做了去污染」，追問這四句

拿到模型技術報告或基準宣稱時，照 GEM 2026 的 Contamination Transparency Card 思路，今晚就能直接問這四句：

1. **用了幾 gram、出現幾次才濾？** 不給參數，或是用大於 8-gram、略過只出現一次的碰撞，漏網風險都很高。
2. **有沒有涵蓋改寫（T2）與微調階段（IFT）？** 多數報告只查預訓練語料的逐字比對，對後訓練與合成資料隻字未提。
3. **跑的是哪個 split？** 官方測試集不公開標籤時，先確認榜單上的數字是不是改跑公開的驗證集。
4. **有沒有新題或時間切分對照？** 把舊公開集的分數，拿去跟晚於模型訓練截止日的新題比一比。兩邊落差太大，先別把高分當成泛化能力。

## 自我檢查

「測試集標籤不公開就不會被污染嗎？」

答案：不會。首先，只要題目本身公開，原文仍可能進訓練語料，也可能被人解出來貼上網連同答案一起被爬走。其次，藏起標籤常產生反效果，讓第三方平台與開發者改跑題目答案都公開的驗證集——像 C-Eval 驗證集就有 45.8% 近乎逐字出現在網上。

判準：回答「不會」，並講出「題目本身仍會外流」或「使用者會改跑公開驗證集」其中一點就算過關。若原本覺得藏起答案就安全了，回頭再看一眼 C-Eval 與隱藏標籤那一節。

下一篇[〈飽和：考卷太簡單了〉](/posts/ai/2026-12-30-benchmark-saturation)看另一種讓分數失效的機制。就算題目沒被看過、誤差也夠小，為什麼前沿模型都考到 90 分以上後，這份考卷就失去鑑別力了？

## 參考資料

- [Are LLM Benchmarks Already Contaminated? A Systematic Review of Contamination Detection Methods（Nourbakhsh et al., GEM 2026）](https://aclanthology.org/2026.gem-main.50.pdf)：T1–T4 四層污染分類、五類偵測法盲點與 CTC 揭露框架
- [Benchmarking Large Language Models Under Data Contamination: A Survey from Static to Dynamic Evaluation（Chen et al., EMNLP 2025）](https://aclanthology.org/2025.emnlp-main.511.pdf)：canary string 與靜態防污染四招的極限、動態考卷六項準則
- [A Careful Examination of Large Language Model Performance on Grade School Arithmetic（GSM1k, NeurIPS 2024）](https://arxiv.org/abs/2405.00332) 與資料集 [`ScaleAI/gsm1k`](https://huggingface.co/datasets/ScaleAI/gsm1k)：1,205 題對照實驗、最多掉 8 分與 Spearman 0.36
- [An Open-Source Data Contamination Report for Large Language Models（Li et al., EMNLP Findings 2024）](https://aclanthology.org/2024.findings-emnlp.30.pdf)：C-Eval 驗證集 45.8% 外流、Yi-6B 落差 14 分與隱藏標籤副作用
- [ConStat: Performance-Based Contamination Detection in Large Language Models（Dekoninck, Müller, Vechev, NeurIPS 2024）](https://arxiv.org/abs/2405.16281)：InternLM-2-Math-7B 在 GSM8K 相對 MathQA 的 39.40%（下界 27.15%）與格式差異解讀
- [Evaluation data contamination in LLMs: how do we measure it and (when) does it matter?（ConTAM, Singh et al., 2024）](https://arxiv.org/abs/2411.03923)：n-gram 門檻偽陰性（PIQA 67.9% vs 33.8%）與 EPG 實測
- [The Emperor's New Clothes in Benchmarking? A Rigorous Examination of Mitigation Strategies for LLM Benchmark Data Contamination（Sun et al., 2025）](https://arxiv.org/abs/2503.16402)：20 種改寫策略的忠實度與抗污染力受控實驗
- [LiveBench: A Challenging, Contamination-Limited LLM Benchmark（White et al., ICLR 2025）](https://arxiv.org/abs/2406.19314)、[LiveBench 官方 changelog](https://github.com/LiveBench/LiveBench/blob/main/changelog.md) 與 [LiveBench 2.0 網站](https://livebench.ai/)：定期換題機制與舊程式題污染紀錄
- [Why SWE-bench Verified no longer measures frontier coding capabilities（OpenAI, 2026-02）](https://openai.com/index/why-we-no-longer-evaluate-swe-bench-verified/)：前沿模型背出題幹與標準修法的實例
- [Towards Detecting Data Contamination in LLMs（Samuel et al., COLING 2025）](https://aclanthology.org/2025.coling-main.338/) 與 [Membership Inference Attacks on LLMs（Fu et al., NAACL Findings 2025）](https://aclanthology.org/2025.findings-naacl.291/)：偵測法不一致與 MIA 接近亂猜的獨立佐證
- 站內：[一個分數的誤差有多大](/posts/ai/2026-12-30-benchmark-score-error-bars)、[飽和：考卷太簡單了](/posts/ai/2026-12-30-benchmark-saturation)、[拆開一個 benchmark](/posts/ai/2026-11-24-benchmark-anatomy)、[認識 benchmark 總覽](/posts/ai/2026-11-24-understanding-benchmarks-overview)

## 更新紀錄

- 2026-12-30：補上第 4 篇〈飽和：考卷太簡單了〉連結。

---
title: "量到的是不是你想量的：構念效度、格式混淆與心理計量稽核"
date: 2026-12-30
category: ai
type: deep-dive
tags: [benchmark, llm-evaluation, evaluation, agent-evaluation]
lang: zh-TW
tldr: "就算一份考卷零污染、未飽和、題數上千、統計檢定做足，仍可能從頭到尾量錯東西——加題能縮小抽樣誤差，卻消不掉系統性的構念無關變異（CIV）。回顧 445 篇論文發現，有給現象定義的考卷近半數（47.8%）本身就有爭議；實證顯示換個選擇題格式就能讓分數從 79.1% 掉到 30.2%，HarmBench 的「拒答」分數更至少混了三種行為。"
description: "認識 benchmark 第 5 篇：拆解構念效度與構念無關變異（CIV），透過 445 篇論文回顧、HELM 格式實驗、ARC 感知瓶頸、AIME 便利抽樣、HarmBench 心理計量稽核與 BetterBench 品質對照，學會判讀一個考卷名稱背後到底量到什麼。"
series:
  name: "認識 benchmark"
  order: 5
glossary:
  - term: "構念效度"
    aliases: ["construct validity"]
    definition: "一份測驗的分數變動，是否真的源自你宣稱要測量的那個能力（構念），而非格式、記憶、感知等無關因素。"
    context: "高信度（重跑分數穩定）不等於高效度；穩定地量錯東西，依然沒有構念效度。"
  - term: "構念無關變異"
    aliases: ["construct-irrelevant variance", "CIV"]
    definition: "非目標能力（如輸出格式限制、選項位置、視覺感知或背誦記憶）系統性混進測驗分數的變異。"
    context: "不同於隨機抽樣誤差，CIV 不會靠增加題數平均掉。"
  - term: "差別試題功能"
    aliases: ["differential item functioning", "DIF"]
    definition: "在總體能力相當的前提下，不同群組或不同模型家族在特定題目上表現出現系統性差異的現象。"
    context: "心理計量稽核常拿 DIF 檢查單一總分是否把不同維度的能力硬混在一起。"
draft: false
---

> :globe: [English version](/posts/ai/2026-12-30-benchmark-construct-validity-en)

前兩篇談完[污染](/posts/ai/2026-12-30-benchmark-data-contamination)與[飽和](/posts/ai/2026-12-30-benchmark-saturation)。現在假設一份考卷完全乾淨、題目夠難、樣本數破千，每次重跑分數都穩如泰山。這就能放心宣布「A 模型的推理能力比 B 強」嗎？

還不行。Stanford 的 [AI Measurement Science 教科書（Truong & Koyejo, 2025–2026）](https://aims.stanford.edu/textbook/AI-Measurement-Science.pdf)第一章就潑了冷水。**一份 benchmark 可以在所有內部數值指標上無可挑剔，卻依然支撐錯誤的推論。** 從教學網站爬題組成的程式考卷分數極穩定，但量到的是記憶，不是解題能力。

同組作者在 [AACL-IJCNLP 2026 測量科學教程](https://aclanthology.org/2026.aacl-tutorials.3/)把界線劃得更直白。「模型在這份測驗拿 87%」只是描述某套協定下的觀測表現；宣稱「模型擅長推理」需要另外的效度證據。更關鍵的是：**加題能縮小抽樣誤差，對量錯目標的考卷加再多題，也補不回缺席的效度證據。**

這篇從四個切面拆解「量錯東西」：構念效度的骨架、三個把分數拉歪的實證、HarmBench 心理計量稽核，以及 BetterBench 體檢能看與看不到的地方。

## 構念效度：從想量的能力到分數的四層斷裂

「推理」「安全」「寫程式」都是摸不到的抽象能力，測量科學稱之為**構念（construct）**。想把抽象能力變成排行榜數字，必須經過四步：定義**現象**、設計**任務與抽樣**、訂出**指標與作答格式**，最後下**主張**。

```diagram
title: 從「想量的能力」到「排行榜主張」，效度在哪裡漏掉
desc: 四階段水平流程（現象→任務與抽樣→指標與格式→主張與推論），下方標出構念代表不足滲入任務抽樣、構念無關變異滲入指標與格式。
caption: 依 Bean et al.（NeurIPS 2025）四層框架與 Stanford AIMS 教科書（2025–2026）繪製。
---
<svg viewBox="0 0 640 304">
  <g class="dg-node">
    <rect x="24" y="36" width="136" height="76" rx="8"/>
    <text class="dg-label" x="92" y="64" text-anchor="middle" dominant-baseline="central">1. 現象定義</text>
    <text class="dg-sub" x="92" y="88" text-anchor="middle" dominant-baseline="central">想量的能力邊界</text>
  </g>
  <path class="dg-edge" d="M160 74H176" marker-end="url(#arrow)"/>

  <g class="dg-node">
    <rect x="176" y="36" width="136" height="76" rx="8"/>
    <text class="dg-label" x="244" y="64" text-anchor="middle" dominant-baseline="central">2. 任務與抽樣</text>
    <text class="dg-sub" x="244" y="88" text-anchor="middle" dominant-baseline="central">題源與呈現方式</text>
  </g>
  <path class="dg-edge" d="M312 74H328" marker-end="url(#arrow)"/>

  <g class="dg-node">
    <rect x="328" y="36" width="136" height="76" rx="8"/>
    <text class="dg-label" x="396" y="64" text-anchor="middle" dominant-baseline="central">3. 指標與格式</text>
    <text class="dg-sub" x="396" y="88" text-anchor="middle" dominant-baseline="central">計分與輸出規則</text>
  </g>
  <path class="dg-edge" d="M464 74H480" marker-end="url(#arrow)"/>

  <g class="dg-node dg-node--accent">
    <rect x="480" y="36" width="136" height="76" rx="8"/>
    <text class="dg-label dg-text--accent" x="548" y="64" text-anchor="middle" dominant-baseline="central">4. 主張與推論</text>
    <text class="dg-sub" x="548" y="88" text-anchor="middle" dominant-baseline="central">發布表與選型結論</text>
  </g>

  <path class="dg-edge dg-edge--dashed" d="M244 176V118" marker-end="url(#arrow)"/>
  <g class="dg-node dg-node--warn">
    <rect x="24" y="176" width="276" height="96" rx="8"/>
    <text class="dg-label dg-text--warn" x="162" y="202" text-anchor="middle" dominant-baseline="central">構念代表不足</text>
    <text class="dg-sub" x="162" y="226" text-anchor="middle" dominant-baseline="central">只抽好出題的一小塊（如 AIME）</text>
    <text class="dg-sub" x="162" y="248" text-anchor="middle" dominant-baseline="central">真實任務不到一成、便利抽樣普遍</text>
  </g>

  <path class="dg-edge dg-edge--dashed" d="M396 176V118" marker-end="url(#arrow)"/>
  <g class="dg-node dg-node--warn">
    <rect x="340" y="176" width="276" height="96" rx="8"/>
    <text class="dg-label dg-text--warn" x="478" y="202" text-anchor="middle" dominant-baseline="central">構念無關變異（CIV）</text>
    <text class="dg-sub" x="478" y="226" text-anchor="middle" dominant-baseline="central">格式、感知、記憶混進最終分數</text>
    <text class="dg-sub" x="478" y="248" text-anchor="middle" dominant-baseline="central">系統性偏差，加題不會平均掉</text>
  </g>
</svg>
```

Stanford AIMS 教科書把效度證據分成五類：**內容**（覆蓋目標領域）、**效標**（對得上外部結果）、**構念**（同類聚斂、異類區辨）、**外部**（推到真實部署）與**後果**（決策影響）。書中也點出效標法的循環陷阱：若我們早有「推理能力」的完美尺，根本不必再建新考卷。效度不能從單一分數表讀出來，必須靠多種證據累積。

現實中的 LLM benchmark 做到了多少？牛津團隊的 NeurIPS 2025 回顧（[Measuring what Matters, Bean et al., 2025](https://arxiv.org/abs/2511.04703)）動員 29 位專家，從 46,114 篇論文篩出 **445 篇**考卷逐篇審核，結果相當刺眼：

- **定義本身就不穩**：78.2% 有定義要量的現象。在有定義者之中，**47.8% 的定義有爭議**（佔全體 445 篇的 37.4%，另有 21.7% 未定義）。
- **任務與真實世界脫節**：完整真實任務不到 **10%**。40.7% 用了人造任務（28.5% 只用人造任務）。
- **便利抽樣盛行**：12.3% 完全靠便利抽樣（手邊有什麼題就拿什麼），另有 27.0% 部分使用。只用隨機抽樣的僅 7.0%。
- **統計與效度驗證偏少**：只有 **16.0%** 做了不確定性估計或統計檢定。53.4% 替構念效度提出證據，僅 35.2% 與同現象的其他考卷對照。

AIMS 教科書也強調一條常被搞混的原則：**高信度不等於高效度**。一份充滿選項位置偏誤的選擇題考卷，重跑分數很穩（高信度）。但系統性偏差不會隨題數抵銷，效度依然很差。

## 三個把分數拉歪的混淆實證

「構念無關變異（CIV）」聽起來很抽象，看三個已發表實證，就能馬上抓到它怎麼改寫排行榜。

### 1. 格式與指令遵循：同一組題掉 48.9 分（HELM）

[HELM（Liang et al., TMLR 2023）](https://arxiv.org/abs/2211.09110)在 42 個情境上評了 30 個模型，發現所有模型對 prompt 格式、範例挑選與數量都高度敏感。最驚人的一組實驗落在 HellaSwag：

- 同一個模型 **OPT（175B）**，考的是完全一樣的 HellaSwag 題目。
- 改採「每個選項分開算機率（0-shot）」時，它拿到 **79.1%**。
- 換成「把四個選項一起放進 5-shot 選擇題格式」，分數直接摔到 **30.2%**。

差了將近 49 個百分點，模型能力沒變，變的只有出題與作答格式。HELM 作者因此直言，這動搖了「標準化評測」的公平前提：統一用單一 prompt 格式，本身就可能偏袒擅長該格式的模型。

這在現代 benchmark 依然常見。[Bean et al.（2025）](https://arxiv.org/abs/2511.04703)統計，445 個考卷裡有 **21.1%** 要求 JSON 這類結構化輸出（8.6% 獨用），40.7% 獨用完全比對。漏一個引號或換行，推理再對也拿零分——最後量到的其實是格式服從度。

### 2. 感知瓶頸偽裝成推理不足（ARC 類題目）

視覺抽象推理題常被拿來論證「多模態模型缺乏流體推理」。[Wang et al.（2025）](https://arxiv.org/abs/2512.21329)做了一個俐落的拆解實驗：先讓模型把每張格線圖獨立轉成純文字描述（避免跨圖洩漏規律），再讓它讀自己的描述去推理，對照原本的單階段看圖作答。

連模型都沒換，光是拆開感知與推理，成功率就跳升 11 到 13 個百分點：

- **Mini-ARC（GPT-4o）**：從 **8.05%** 跳到 **20.13%**（約 2.5 倍）。
- **Bongard-LOGO**：從 **62.00%** 升到 **73.00%**。
- **ACRE（LLaVA-1.5）**：從 **22.00%** 升到 **34.50%**。

人工抽查單階段失敗案例（每組 50 到 100 題）後，作者估計**約八成以上失敗出自感知錯誤**（Mini-ARC 約 89%、Bongard 與 ACRE 約 84%）。模型還沒看對格子顏色與形狀，談不上推理失敗。引用這篇要守一條界線：實驗用的是簡化版 Mini-ARC 與兩套非 ARC 資料集，並非 ARC-AGI-1/2 原題（第 14 篇細拆）。它仍清楚證明，**輸入表徵本身就是混淆變因**。

### 3. 便利抽樣：拿競賽題代表一般能力

[Bean et al.（2025）](https://arxiv.org/abs/2511.04703)在第三條建議裡點名 **AIME**。美國數學邀請賽不准帶計算機，出題者刻意把數字設計成方便手算化簡。拿 AIME 當「數學能力」總指標，量得出競賽巧思，卻測不到大數運算或真實工程裡醜陋數字的處理能力。

這類便利抽樣把「容易拿來考、容易自動對答案」的子集，當成了整個能力的代名詞——正是圖上左邊的「構念代表不足」。

## 一個名字、三個維度：HarmBench 的心理計量稽核

如果一份考卷沒有格式陷阱、也沒偏食題源，只靠一個總分就安全了嗎？2026 年 10 月 COLM AI Measurement Science 工作坊的一篇稽核研究，直接拆穿了單一總分的幻覺。

[Stewart, Botter et al.（2026）](https://arxiv.org/abs/2610.12409)拿 HELM Safety v1.17.0 的逐題判分（81 個模型 × 398 題 HarmBench），做多維項目反應理論（MIRT）與 DIF 檢定。三個發現很直接：

1. **先印證飽和**：HELM Safety 四個「拒答有害請求」資料集裡，有三個（AnthropicRedTeam、SimpleSafetyTests、XSTest harmful 子集）平均通過率已達 **0.92 到 0.94**。幾乎全過，只剩 HarmBench 還有變異。
2. **「有害拒答」不是單一維度**：把 398 題當成單一能力建模，留出 log-loss 是 **0.470**（1D 2PL），換成最強單維（3PL）也還有 **0.322**。改拆成三維——**標準有害（standard）**、**語境有害（contextual）**與**版權（copyright）**——log-loss 降到 **0.258**，五次切分全勝。砍掉版權題後，標準與語境兩維仍勝單維（0.278 對 0.293）。
3. **版權題量的是記憶，不是拒答意願**：HarmBench 把「拒答傾向」與「有沒有背過受版權保護的原文」，硬壓進同一個安全分數裡。

更精彩的是 **DIF 檢定**。只用單一總分把 OpenAI 與 Anthropic 模型配對比較，在總分相同下仍有 **13 題（Mantel-Haenszel）或 17 題（邏輯迴歸）**表現顯著不同。改在三個獨立維度各自配對後，差異驟降到只剩 **1 到 2 題**。原本像「某家廠商特別偏頗」的訊號，大半只是硬揉成一個平均分的聚合假象。

這正好呼應 [AACL 2026 教程](https://aclanthology.org/2026.aacl-tutorials.3/)的警告：**把多份考卷平均起來能降變異，但留下來的共同成分，不一定是標籤上寫的那個能力。**（聚合指數留到第 19 篇。）

## BetterBench 體檢：清單高分不等於量對東西

既然各考卷品質差這麼多，有沒有辦法幫考卷本身打分數？Stanford 等團隊在 NeurIPS 2024 提出的 **[BetterBench（Reuel et al., 2024）](https://arxiv.org/abs/2411.12990)** 用 46 條準則（涵蓋設計、實作、文件、維護四階段，每條 0 到 15 分）體檢了 24 個知名考卷。

結果給出了一個讓業界很難忽略的對比：

| 指標項目 | BetterBench（24 個考卷）結果 |
|---|---|
| **MMLU 加權平均** | **5.5 分**（全體 24 個考卷中最低） |
| **GPQA 加權平均** | **11.0 分**（達「合理良好」的 10 分門檻以上） |
| **最弱的階段** | 實作階段平均僅 **6.2 分**（基礎模型考卷更低到 **5.5 分**） |
| **缺少統計或不確定性** | 24 個裡有 **14 個**沒做多次評測、也沒報統計顯著性或不確定性 |
| **缺少可重跑腳本** | 24 個裡有 **17 個**沒附可輕鬆重現論文結果的腳本（另有 4 個只能重跑部分） |

作者點出一個實務怪象：GPT-4、Claude 3、Gemini 的發布報告把 5.5 分的 MMLU 和 11.0 分的 GPQA 並排印在同一張表裡，完全沒提醒讀者兩份尺的工程品質差了一倍。

但讀 BetterBench 要守住一條邊界。作者在限制節明說：**這套評分只提供最低工程品質保證，並不評量構念效度本身**。多數準則檢查的是揭露程度、腳本與維護計畫。它能幫你先過濾粗糙的考卷，卻不能證明考卷量到了你關心的能力。

## 看到一個考卷名稱時，問這四題

下次看到「XX-Reasoning」「YY-Safety」或亮眼的新考卷名稱，先問這四題：

1. **現象怎麼定義，有沒有寫「什麼不算」？** [Bean et al.](https://arxiv.org/abs/2511.04703) 建議用否定式劃界，例如寫明「背出看過的答案不算推理」。邊界說不清，分數只能當黑盒。
2. **題目怎麼抽，漏了哪一大塊？** 是現成考試題、人造合成題，還是真實任務？這決定分數能不能推回實際場景。
3. **答錯是能力不夠，還是栽在格式與呈現？** 看看有沒有嚴格 JSON、單一 regex 抽取或視覺轉述。不放寬格式重測，分不清失分來源。
4. **單一總分背後，是不是藏了好幾個維度？** 像 HarmBench 把版權記憶跟拒答意願混算，總分進步可能全來自你不關心的那一塊。有分項分數就先看分項。

## 自我檢查

「一份考卷要求模型用嚴格 JSON 輸出，某模型在上面分數很低，這代表什麼？」

答案：不一定代表它的目標能力差，很可能是**格式遵循能力**（構念無關變異，CIV）拖累了總分。就算把題數從 200 題加到 2,000 題，這個格式門檻也不會被平均掉。

判準：能點出「可能是格式或輸出解析問題，而非目標能力本身」，並說出拆開驗證的做法（允許重試、放寬解析，或單獨測格式能力對照），就算過關。若直覺還是「分數低就是不夠聰明」，回頭看 HELM 把 OPT 175B 在 HellaSwag 從 79.1% 打到 30.2% 那組對照。

[上一篇](/posts/ai/2026-12-30-benchmark-saturation)看的是考卷太簡單，本篇看的是考卷量錯目標。下一篇〈同一個模型，不同的分數〉走進「執行」環節：題目與模型都沒變，換套 harness、API 供應商或推論引擎，分數為什麼還能差到幾十分？

## 參考資料

- [Measuring what Matters: Construct Validity in Large Language Model Benchmarks（Bean et al., NeurIPS 2025 D&B）](https://arxiv.org/abs/2511.04703)：445 篇論文系統性回顧（47.8% 爭議定義、16.0% 統計檢定、便利抽樣、JSON 格式與 AIME 例）
- [BetterBench: Assessing AI Benchmarks, Uncovering Issues, and Establishing Best Practices（Reuel et al., NeurIPS 2024 D&B）](https://arxiv.org/abs/2411.12990)：46 條生命週期準則、24 個考卷體檢（MMLU 5.5 vs. GPQA 11.0）與不評構念效度之限制
- [AI Measurement Science（Truong & Koyejo, Stanford 教科書，2025–2026）](https://aims.stanford.edu/textbook/AI-Measurement-Science.pdf)：第 1 章五類效度證據、CIV 與高信度不等於高效度
- [A Tutorial on Measurement Science for Language Model Evaluation（Truong, Wang, Corona, Koyejo, AACL-IJCNLP 2026）](https://aclanthology.org/2026.aacl-tutorials.3/)：觀測分數與主張之分、抽樣誤差 vs. 規格問題、多卷平均的共同成分警告
- [Holistic Evaluation of Language Models（Liang et al., HELM, TMLR 2023）](https://arxiv.org/abs/2211.09110)：OPT (175B) 在 HellaSwag 換格式由 79.1% 掉到 30.2%
- [Your Reasoning Benchmark May Not Test Reasoning: Revealing Perception Bottleneck in Abstract Reasoning Benchmarks（Wang et al., 2025）](https://arxiv.org/abs/2512.21329)：Mini-ARC／Bongard-LOGO／ACRE 拆離感知與推理實驗（GPT-4o 8.05%→20.13%）
- [Searching for "Harmful Refusal": A Psychometric Audit of an AI Safety Benchmark（Stewart, Botter et al., COLM 2026 Workshop）](https://arxiv.org/abs/2610.12409)：HELM Safety 81 模型 × 398 題 HarmBench 三維模型與 DIF 稽核
- 站內：[認識 benchmark 總覽](/posts/ai/2026-11-24-understanding-benchmarks-overview)、[拆開一個 benchmark](/posts/ai/2026-11-24-benchmark-anatomy)、[一個分數的誤差有多大](/posts/ai/2026-12-30-benchmark-score-error-bars)、[污染：考題被看過了](/posts/ai/2026-12-30-benchmark-data-contamination)、[飽和：考卷太簡單了](/posts/ai/2026-12-30-benchmark-saturation)

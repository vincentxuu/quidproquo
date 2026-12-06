---
title: "AI Engineer 面試日練 — 2026-12-05：Paper Reading"
date: 2026-12-05
category: daily
type: digest
tags: [ai-engineer-interview, daily, paper-reading]
lang: zh-TW
description: "今天讀的是 ViBES——一篇把『要不要再查一次』變成可訓練動作的 agentic 多模態 RAG 論文，練的是面試官問『你要怎麼把現有一次性 RAG 改成有預算限制的 agent』這種情境。"
tldr: "今天的論文是 ViBES（arXiv:2611.39967，Iowa State University，2026-11-29 發布），它把多模態 RAG 的檢索、讀證據、裁切圖片都變成 policy 在固定工具預算內自己選的動作，獎勵同時看最終答案對不對和有沒有真的找到標註的 gold evidence；8B 模型在這套訓練下比對照的一次性 RAG 準確率高 13.6 個百分點、gold evidence recall 高 20.2 個百分點，在作物病害這類專門領域甚至打贏 32B 的通用 agent。練習題模擬面試官丟一個「把現有一次性客服 RAG 改成有預算限制的 agentic 版本，reward 要怎麼設計」的情境。"
series:
  name: "AI Engineer 面試日練"
  order: 108
---

> :globe: [English version](/posts/daily/2026-12-05-ai-interview-daily-en)

## 今日主題

星期六固定讀一篇剛掛上 arXiv 的論文，練的是面試裡「給你一篇論文，討論怎麼套到你們系統上」這種環節——考官不在乎你有沒有背過這篇論文，在乎的是你能不能把論文的核心主張講成一句可執行的工程判斷。

今天選的是 ViBES（Visual Budgeted Evidence Selection），一篇處理「多模態 agentic RAG 在有限工具預算下，該怎麼決定查不查、查哪裡」的論文。它的立場很直接：檢索、讀證據、裁切圖片都是模型自己選的動作，不是工程師寫死的管線；而這些動作該怎麼選，靠的是訓練時設計的獎勵，不是靠加大 context window 一次把所有東西塞進去。這剛好是 LLM/agent engineering 面試最愛問的題型：你的 agentic 系統，決策訊號從哪裡來。

## 核心概念速記

### Agentic RAG 不是一次性塞資料，是在預算內一步步決定查什麼

一次性 RAG（one-shot MM-RAG）固定做一次檢索，把 top-k 結果塞進 prompt 就結束；ViBES 的 policy 每一步都在「Retrieve（查索引庫）、Inspect（讀某張圖或某筆紀錄的細節）、Crop（裁切圖片局部）、回答」四個動作裡選一個，而且整個過程被限制在固定的工具呼叫預算內（論文用的是 10 次）。這個設計假設的是：答案要的證據常常不在第一次檢索結果裡，而且畫面裡真正有用的細節常常只占一小塊，不裁切放大根本看不到。

### Reward 同時看答案對不對，也看有沒有真的找到標註的 gold evidence

ViBES 用 SFT 加 GRPO 兩階段訓練，獎勵函式把「最終答案正確」跟「有沒有召回標註的 gold evidence 紀錄」加在一起算，不是只看最後答對沒答對。這樣設計的用意是避免只看結果的獎勵教出僥倖——一次幸運猜中跟一次真的把證據找齊才回答，如果獎勵只看終點，兩者會拿到一樣高的分數；把 evidence recall 也算進去，才能逼 policy 在預算內真的把相關紀錄找出來，不是碰運氣。

### ViBES-Lens：不用框好的標註，也能學會該看圖片哪個區域

多模態 agent 常碰到的另一個問題是：相關的視覺細節可能只占圖片一小塊，要裁切才看得清楚，但訓練資料通常沒有人工標好的 bounding box 可以當監督訊號。ViBES-Lens 把 agent 當下的推理狀態（它寫下來的 reasoning）跟圖片的 patch-level 視覺特徵結合起來，用這組合去定位值得裁切的區域，整套不需要額外的框標註，面試被問「沒有標註資料怎麼做視覺定位」時，這是一個具體可以講的做法。

### 答得對不等於答得可信：用軌跡本身預測答案對不對

論文另外量化了一件事——agent 走過的整條軌跡（做了哪些 Retrieve／Inspect／Crop，順序是什麼）本身能不能拿來預測最終答案對不對，用 AUROC、ECE、Brier score 衡量。結果是 ViBES-Lens 比起只看最終答案的 ViBES，在六組 dataset／模型設定上平均把這個「軌跡能不能預測答案正確性」的 AUROC 提高 0.061，而且答案準確率沒有因此掉下來。這點對面試有用：光看模型「答得準不準」還不夠，軌跡本身能不能給出一個可信度分數，是上線前要另外驗證的東西。

### 專門領域裡，微調過的小模型打贏沒微調的大模型

在 MC-Search、WebQA 這兩個通用 benchmark 上，8B 規模的 ViBES 比對照的一次性 RAG 基準平均答案準確率高 13.6 個百分點、gold evidence recall 高 20.2 個百分點；在 SAGE 這個作物病害的專門領域 benchmark 上，微調過的 8B agent 打贏了論文評測的所有外部 agent，包括一個 32B 的通用模型。而且這套訓練出來的行為習慣不是只能用在訓練時的那個 agent 框架——換到兩個不同的外部 agent harness 上、不重新訓練，大部分的提升依然保留，代表學到的是「什麼時候該查、什麼時候該答」這個可攜的判斷，不是 overfit 到特定介面的小技巧。

```diagram
title: ViBES 怎麼在固定工具預算內決定查還是答
desc: Policy 每一步先判斷目前證據夠不夠回答；不夠就選一個動作（Retrieve、Inspect 或 Crop）執行並扣一次預算，再回頭重新判斷；預算用完就強制輸出目前最佳答案。
caption: 簡化示意：實際上 Retrieve、Inspect、Crop 是三個獨立的動作選項，這裡合併成一個節點以突顯「該不該再查」這個判斷本身；是否回答、是否用完預算才是論文真正訓練 policy 去學的決策點。
step: 問題與輸入圖片送進 agent
step: Policy 判斷目前證據是否足夠回答
step: 足夠就直接輸出答案
step: 不夠就選一個動作（Retrieve／Inspect／Crop）執行，扣一次工具預算
step: 預算用完就強制輸出目前最佳答案，否則回到判斷、用新證據重新評估
---
<svg viewBox="0 0 680 540">
  <path class="dg-line" d="M320 34V56" marker-end="url(#arrow)" data-step="1"/>
  <path class="dg-line" d="M320 104V144" marker-end="url(#arrow)" data-step="2"/>
  <path class="dg-line dg-line--accent" d="M416 188H472" marker-end="url(#arrow-accent)" data-step="3"/>
  <path class="dg-line" d="M320 232V280" marker-end="url(#arrow)" data-step="4"/>
  <path class="dg-line" d="M320 344V408" marker-end="url(#arrow)" data-step="4"/>
  <path class="dg-line dg-line--warn" d="M416 452H472" marker-end="url(#arrow-warn)" data-step="5"/>
  <path class="dg-line dg-line--warn dg-line--dashed" d="M224 452H148Q140 452 140 444V196Q140 188 148 188H220" marker-end="url(#arrow-warn)" data-step="5"/>

  <circle class="dg-dot" cx="320" cy="28" r="6" data-step="1"/>

  <g data-step="1">
    <rect class="dg-box" x="252" y="56" width="136" height="48" rx="6"/>
    <text class="dg-label" x="320" y="80" text-anchor="middle" dominant-baseline="central">問題＋圖片</text>
  </g>

  <g data-step="2">
    <path class="dg-box" d="M320 144L416 188L320 232L224 188Z"/>
    <text class="dg-label" x="320" y="179" text-anchor="middle" dominant-baseline="central">證據夠了嗎？</text>
    <text class="dg-sub" x="320" y="199" text-anchor="middle" dominant-baseline="central">Policy 判斷</text>
  </g>

  <g data-step="3">
    <rect class="dg-box dg-box--accent" x="472" y="164" width="144" height="48" rx="6"/>
    <text class="dg-label" x="544" y="188" text-anchor="middle" dominant-baseline="central">輸出答案</text>
  </g>

  <g data-step="4">
    <rect class="dg-box" x="204" y="280" width="232" height="64" rx="6"/>
    <text class="dg-label" x="320" y="304" text-anchor="middle" dominant-baseline="central">選一個動作</text>
    <text class="dg-sub" x="320" y="324" text-anchor="middle" dominant-baseline="central">Retrieve／Inspect／Crop</text>
  </g>

  <g data-step="5">
    <path class="dg-box" d="M320 408L416 452L320 496L224 452Z"/>
    <text class="dg-label" x="320" y="443" text-anchor="middle" dominant-baseline="central">預算用完嗎？</text>
    <text class="dg-sub" x="320" y="463" text-anchor="middle" dominant-baseline="central">每次動作扣1</text>
  </g>

  <g data-step="5">
    <rect class="dg-box dg-box--warn" x="472" y="428" width="160" height="48" rx="6"/>
    <text class="dg-label" x="552" y="452" text-anchor="middle" dominant-baseline="central">強制輸出答案</text>
  </g>

  <text class="dg-edge" x="444" y="176" text-anchor="middle" dominant-baseline="central" data-step="3">是</text>
  <text class="dg-edge" x="300" y="256" text-anchor="end" dominant-baseline="central" data-step="4">否</text>
  <text class="dg-edge" x="444" y="440" text-anchor="middle" dominant-baseline="central" data-step="5">是</text>
  <text class="dg-edge dg-text--warn" x="120" y="320" text-anchor="end" dominant-baseline="central" data-step="5">否</text>
</svg>
```

## 今日練習題

### 題目

你的團隊現有一套客服 RAG 系統，是標準的一次性 RAG：使用者問題先做一次向量檢索，拿 top-k 文件片段，一次塞進 prompt 讓 LLM 回答。你想參考 ViBES 這篇論文，把它改成「有工具呼叫預算限制的 agentic 檢索」。面試官問：你會怎麼設計 reward，讓 agent 在預算內學會「該停就停、該繼續查就查」，而不是把預算耗光亂逛，或是提早隨便回答？

**來源**：自擬，改編自 arXiv:2611.39967（ViBES）的 reward 設計　**難度**：進階　**環節**：system design／LLM engineering 深度追問

### 拆解思路

1. **先釐清問題**：面試時該問的 clarifying questions——預算上限打算設多少次工具呼叫、訓練資料裡有沒有人工標註的 gold evidence 可以算 recall、這套 policy 之後要不要跨到別的 agent 框架（別只練成只在自家 harness 裡好用的小技巧）。
2. **建立框架**：對照論文的做法，把 reward 拆成兩個加總的component：最終答案正確與否，和有沒有真的召回標註的相關文件。只看答案正確的 outcome reward 沒辦法區分「亂猜答對」跟「真的查齊證據才答對」；把 evidence recall 也算進去，才能逼 policy 在預算內把真正相關的文件找出來。
3. **深入核心**：技術上最關鍵的 trade-off 是 evidence recall 這個 shaping 訊號的強度——太強會讓 agent 傾向把預算用好用滿、每次都多查幾輪才甘願回答，反而拖慢回應也不一定真的提升答案品質；太弱又會退化成只看最終答案、學不到「該查就查」的習慣。論文的做法是先用 SFT 教會基本的工具使用模式（怎麼下查詢、怎麼讀結果），再用 GRPO 在這個基礎上用結合 reward 微調，而不是從零開始純靠 RL 摸索。
4. **收尾**：強調這套 reward 只需要有標註的 gold evidence 就能算，不用額外訓一個 critic 或找 LLM 當 judge，成本上比外接評分模型穩定；也可以提一句論文發現微調過的 8B 模型在專門領域打贏沒微調的 32B 通用模型，呼應「針對自家資料做這套訓練，比單純換更大的模型更有效」這個論點。

### 範例回答（面試時可以這樣講）

> 我會先把這題拆成「reward 怎麼組成」跟「怎麼避免 shaping 訊號過頭」兩層。**reward 組成**：我不會只用最終答案正確當獎勵，會參考 ViBES 的做法，把「有沒有召回標註的相關文件」也算進去——這樣能把「亂猜答對」跟「真的找齊證據才答對」區分開來，只看終點的獎勵對這兩種情況給一樣高的分數，學不到該查就查的習慣。訓練上我會分兩階段：先用既有的客服問答紀錄做 SFT，讓 policy 學會基本的查詢改寫跟結果判讀；再用結合這兩個 component 的 reward 做強化學習微調，而不是從零開始純靠 RL 試錯。
>
> **避免 shaping 過頭**：evidence recall 這個訊號如果權重太重，agent 會傾向把預算用好用滿，每次都多查幾輪才肯回答，使用者體感會變慢，而且不一定真的換到更好的答案；太輕又會退化成跟現在的一次性 RAG 差不多。我會先用一個小規模的 A/B 實驗找這個權重的甜蜜點，同時追蹤兩個指標：平均用掉的工具呼叫次數跟答案準確率，確認調整權重後是「用更少次數答得一樣準」或「用差不多次數答得更準」，而不是單純把次數往上推卻沒換到品質。最後我會強調這套 reward 不用額外訓一個 judge 模型去幫每一步打分，只要有標註資料就能算，上線維護成本比外接評分模型低。

### 自我核對清單

用這張表檢查你的回答有沒有漏掉關鍵點：

| 核對項目 | 有提到？ |
|---------|---------|
| 有指出 outcome-only reward 無法區分「亂猜答對」跟「證據找齊才答對」 | |
| 有提到 reward 要同時算答案正確與 gold evidence recall | |
| 有指出 evidence recall shaping 太強會讓 agent 耗光預算、太弱會退化成一次性 RAG | |
| 有提到訓練分兩階段（SFT 教基本工具使用，再用 reward 微調）而非從零純 RL | |
| 有提到不需要額外訓 critic／judge 是成本上的優勢 | |
| 加分項：主動點出該用什麼指標驗證調整有效（工具呼叫次數 vs. 答案準確率），不是只看準確率 | |

## 延伸閱讀

- [ViBES 專案頁面](https://vibes-lens.github.io/) — 論文作者整理的總覽頁面與範例軌跡，想先看圖再決定要不要讀全文可以從這裡開始
- [DeepEyes: Incentivizing "Thinking with Images" via Reinforcement Learning — arXiv:2505.14362](https://arxiv.org/abs/2505.14362) — ViBES 的裁切動作借鏡的前作，單純用 RL 讓 VLM 自己決定要不要裁切圖片局部
- [MC-Search: Evaluating and Enhancing Multimodal Agentic Search with Structured Long Reasoning Chains — arXiv:2603.00873](https://arxiv.org/abs/2603.00873) — ViBES 評測用的其中一個 benchmark，裡面的 Search-Align 方法也是處理「多跳檢索該怎麼教」這個問題

## 參考資料

- [arXiv:2611.39967 — ViBES: Learning Budgeted Multimodal Evidence Selection for Agentic Reasoning](https://arxiv.org/abs/2611.39967) — 今日 Paper Reading 的原始論文，對應「核心概念速記」五節的摘要與數字出處，Iowa State University，2026-11-29 提交
- [arXiv:2611.39967 — HTML 全文](https://arxiv.org/html/2611.39967v1) — 對應「Agentic RAG」「Reward」兩節的方法設計細節與「專門領域」一節 SAGE benchmark 的比較數字
- [ViBES 專案頁面](https://vibes-lens.github.io/) — 對應「今日練習題」延伸閱讀，論文作者整理的範例軌跡

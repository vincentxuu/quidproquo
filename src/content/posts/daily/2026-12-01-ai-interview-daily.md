---
title: "AI Engineer 面試日練 — 2026-12-01：Deep Learning & NLP"
date: 2026-12-01
category: daily
type: digest
tags: [ai-engineer-interview, daily, deep-learning]
lang: zh-TW
description: "星期二主題 Deep Learning & NLP：從 Mixtral、DeepSeek-V3 等開源 MoE 模型出發，練習 router 怎麼選 expert、訓練時的 load balancing loss 為什麼會「數值健康但其實沒用」，以及推論時怎麼用 Expert Parallelism 跟 EPLB 處理 GPU 負載不均。"
tldr: "MoE 的 router 用 top-k 加 softmax 選 expert，訓練時的 balance loss 如果只算單一 micro-batch 的用量，會被資料打包方式騙過去，要跨整個訓練步驟加總才看得出真實失衡；推論時這種失衡會變成 GPU 熱點問題，需要 Expert Parallelism 配合 EPLB 動態搬移專家來解。"
series:
  name: "AI Engineer 面試日練"
  order: 104
---

> :globe: [English version](/posts/daily/2026-12-01-ai-interview-daily-en)

## 今日主題

星期二固定練 Deep Learning & NLP，今天把焦點放在 Mixture-of-Experts（MoE）——Mixtral、Qwen MoE、DeepSeek-V3 這些近兩年開源模型拿來把「模型容量」跟「每個 token 要付的運算」拆開的架構。面試官喜歡問 MoE，是因為它同時碰到三層問題：架構層的 router 怎麼選 expert、訓練層的 load balancing 為什麼經常「數字好看但沒解決問題」、以及推論層的 Expert Parallelism 怎麼在多卡環境下避免幾張卡被打爛。今天練的就是把這三層串成一條診斷鏈，這正是 ML infra／LLM 訓練職缺 onsite 最常見的追問方式。

## 核心概念速記

### MoE 為什麼存在：把「知識總量」跟「每個 token 要付的運算」拆開

一般的 dense Transformer，每個 token 都要跑過整個 feed-forward block，模型愈大、每個 token 的運算量就跟著線性變大。MoE 把這個 feed-forward block拆成多個獨立的小 block（expert），再加一個 router 只挑其中幾個來跑，模型可以保留全部 expert 的知識，但每個 token 只付其中一部分的運算成本。具體數字：Mixtral 8x7B 總共存了 46.7B 參數，但每個 token 只實際跑過約 12.9B；DeepSeek-V3 則把 expert 數拉到 256 個 routed expert 加 1 個每個 token 都會用到的共享 expert，每個 token 只選其中 8 個 routed expert。這也是為什麼比較 MoE 模型的「大小」要看兩個數字：決定記憶體需求的總參數，跟決定推論速度的 active 參數。

### Router 怎麼選 expert：一層 linear，加 top-k 跟 softmax

Router 本身只是一層線性層，對每個 token 算出它跟每個 expert 的分數，取分數最高的 k 個（top-k），再對這 k 個分數做一次 softmax 得到 gate weight——這些 gate weight 的總和一定是 1。這一層輸出就是被選中的 k 個 expert 的輸出，依 gate weight 加權加總。Mixtral 是 8 個 expert 選 2 個，DeepSeek-V3 是 256 個 routed expert 選 8 個再加上一定會跑的共享 expert。Router 本身的參數量小到可以忽略——跟它控制的 expert 總參數相比，通常只占千分之一等級。

### 訓練時的 load balancing：balance loss 算的範圍，比它的數值本身更重要

Router 剛開始訓練時會隨機覺得某幾個 expert 稍微好一點，把更多 token 送過去，那些 expert 因此訓練得更多、變得更好、又贏得更多 token——不加約束的話，其他 expert 會停止學習。標準做法是加一個 balance loss：設 f_i 是 expert i 拿到的 token 占比，p_i 是 router 給它的平均機率，balance loss 等於 expert 數乘上 Σ(f_i × p_i)，完全均勻時這個值剛好等於 top-k。但這個 loss 算的「範圍」是陷阱所在：如果直接在每張 GPU 收到的 micro-batch 上算（HuggingFace transformers 的預設做法），而 pretraining 資料又是按文件打包、一個 micro-batch 常常整批都是同一種語言或主題，balance loss 就會逼這個小範圍內的所有 token 硬塞進每一個 expert，讓每個 expert 看起來都「均勻服務所有主題」——但這只是被追著打成一樣，不是真的學到專精。Qwen 團隊的做法是先把各 GPU 的 per-expert token 計數做一次 all-reduce，算的是整個訓練步驟的分布再算 loss，這個做法在他們訓練到 43B 參數的每個規模都贏過單純的 micro-batch 版本。DeepSeek-V3 則換了一種完全不用梯度的做法：維護一個 per-expert 的 routing bias，每一步依照計數結果把它往沒被選夠的 expert 推高、被選爆的 expert 推低，這個 bias 只影響「挑哪些 expert」，不影響 gate weight 本身。

### 推論時的失衡換了一個名字：Expert Parallelism 底下的 GPU 熱點

訓練時「router 偏心幾個 expert」這件事，到了推論服務階段會換一個說法重新出現。大型 MoE 模型推論時會用 Expert Parallelism（EP）把不同的 expert 分散部署到不同 GPU 上，如果某一批請求的 token 恰好集中路由到少數幾個 expert，持有這些 expert 的 GPU 就會過載，其他 GPU 閒置——跟訓練時的失衡是同一個問題，只是換成了硬體排程的語言。像 vLLM 這類推論引擎會提供 Expert Parallel Load Balancer（EPLB）：持續收集每個 engine step 的 per-expert 負載統計，週期性地重新計算 expert 要擺在哪個 EP rank 上，並用「多餘 expert」把特別熱門的 expert 複製到多張卡上分攤流量，用的是額外的 GPU 記憶體換負載均衡。

### 細粒度 vs 粗粒度 expert：容量换來的是通訊成本

Mixtral 用的是粗粒度設計（8 個相對大的 expert，選 2 個），DeepSeek-V3 則走細粒度路線（256 個相對小的 expert，選 8 個，再加共享 expert）。expert 切得愈細、數量愈多，router 能做的專精分工就愈精細，在相同的 active 運算量下通常能換到更低的 loss，但代價是每個 token 的路由決策跟跨 GPU 的資料搬運（dispatch／combine，也就是把 token 送到它要去的 expert、再把結果送回來）次數會變多，對網路頻寬跟 all-to-all 通訊的要求也隨之提高。選粗粒度還是細粒度,本質上是在「模型品質換算力」跟「通訊開銷換部署複雜度」兩條曲線上找一個位置，不是哪一個絕對更好。

```diagram
title: 一個 token 進 MoE 層，router 怎麼決定跑哪幾個 expert
desc: token 先經過一層 linear router 打分，取 top-k 最高分的 expert，再對這 k 個分數做 softmax 得到 gate weight，加權加總成這一層的輸出；如果沒有額外約束，router 容易長期偏好同幾個 expert，需要靠 balance loss 或 bias 修正把機率推回去。
caption: 簡化示意：真實規模如 DeepSeek-V3 是 256 選 8，這裡用較小的數字呈現同一套流程。
step: token 進入 router（一層 linear），對每個 expert 打分
step: 取分數最高的 top-k 個 expert；沒有約束時容易一直選到同幾個
step: 對選中的 k 個分數做 softmax 得 gate weight（總和為 1），加權加總成輸出；balance loss／bias 修正把機率推離過熱的 expert
---
<svg viewBox="0 0 680 220">
  <path class="dg-line" d="M200 56H240" marker-end="url(#arrow)" data-step="2"/>
  <path class="dg-line" d="M420 56H460" marker-end="url(#arrow)" data-step="3"/>

  <path class="dg-line dg-line--warn dg-line--dashed" d="M330 88V140" marker-end="url(#arrow-warn)" data-step="2"/>
  <path class="dg-line dg-line--warn dg-line--dashed" d="M550 88V140" marker-end="url(#arrow-warn)" data-step="3"/>

  <g data-step="1">
    <rect class="dg-box" x="20" y="24" width="180" height="64" rx="6"/>
    <text class="dg-label" x="110" y="47" text-anchor="middle" dominant-baseline="central">Router 打分</text>
    <text class="dg-sub" x="110" y="67" text-anchor="middle" dominant-baseline="central">一層 linear</text>
  </g>
  <g data-step="2">
    <rect class="dg-box" x="240" y="24" width="180" height="64" rx="6"/>
    <text class="dg-label" x="330" y="47" text-anchor="middle" dominant-baseline="central">取 Top-k expert</text>
    <text class="dg-sub" x="330" y="67" text-anchor="middle" dominant-baseline="central">如 256 選 8</text>
  </g>
  <g data-step="3">
    <rect class="dg-box" x="460" y="24" width="180" height="64" rx="6"/>
    <text class="dg-label" x="550" y="47" text-anchor="middle" dominant-baseline="central">Softmax 加權</text>
    <text class="dg-sub" x="550" y="67" text-anchor="middle" dominant-baseline="central">gate weight 總和 1</text>
  </g>

  <g data-step="2">
    <rect class="dg-box dg-box--warn" x="240" y="140" width="180" height="64" rx="6"/>
    <text class="dg-label dg-text--warn" x="330" y="163" text-anchor="middle" dominant-baseline="central">長期偏好同幾個</text>
    <text class="dg-sub" x="330" y="183" text-anchor="middle" dominant-baseline="central">其他 expert 練不到</text>
  </g>
  <g data-step="3">
    <rect class="dg-box dg-box--warn" x="460" y="140" width="180" height="64" rx="6"/>
    <text class="dg-label dg-text--warn" x="550" y="163" text-anchor="middle" dominant-baseline="central">balance loss／bias</text>
    <text class="dg-sub" x="550" y="183" text-anchor="middle" dominant-baseline="central">把機率推離過熱 expert</text>
  </g>
</svg>
```

## 今日練習題

### 題目

你的團隊在用 HuggingFace transformers 持續預訓練一個 Mixtral 風格的 MoE 模型。訓練監控面板上的 load balancing loss 一直穩定在接近理論最小值（接近 top-k），看起來很健康。但你另外跑了一次「per-expert 依主題／語言的使用率分析」，發現幾乎每個 expert 在各種語言跟主題上的使用率都差不多，沒有任何 expert 表現出專精某個領域的樣子，而且驗證集的 perplexity 比預期高一點。請解釋這個矛盾可能的原因，並提出診斷與修正方式。

**來源**：自擬（綜合 Qwen 團隊在 MoE 訓練 load balancing 上的公開發現）　**難度**：中等　**環節**：onsite／ML infra deep dive

### 拆解思路

1. **先釐清問題**：先問資料是怎麼切 batch 的——pretraining 資料是不是按文件打包，一個 micro-batch 常常整批都是同一種語言或主題；global batch size 多大、分散在幾張 GPU 上；balance loss 具體是在哪個張量上算的，是單一 forward pass 收到的 micro-batch，還是跨 GPU 聚合後的整個訓練步驟。
2. **建立框架**：把「balance loss 數值健康」跟「expert 真的有沒有專精」拆成兩件事分開驗證——balance loss 只保證「它看到的那個範圍內」路由均勻，不保證全局分布均勻，這兩者在資料不是均勻混合時可能完全脫鉤。
3. **深入核心**：指出如果 micro-batch 常常是單一主題，balance loss 在這個小範圍內算，就會逼這批同主題的 token 硬塞進所有 expert，讓每個 expert 看起來都「均勻服務所有主題」，但其實是被同一批資料追著打成一樣，沒有機會真正專精，perplexity 因此比應有的水準略差；修法是把每個 expert 的 token 計數先跨 GPU 做一次 all-reduce，用整個訓練步驟的分布再算 balance loss，或者換成 DeepSeek-V3 式的 bias-based loss-free routing，用計數結果更新一個不帶梯度的 per-expert bias，只影響挑哪些 expert、不影響 gate weight。
4. **收尾**：提醒這個改動不是沒有代價——如果 expert 本身是用 Expert Parallelism 分散部署在不同 GPU 上，單一 micro-batch 的不均衡仍然是硬體當下真正感受到的負載，完全只看全局平衡,反而可能讓某幾個 step 裡特定幾張卡被打爛,所以比較成熟的做法是全局 balance loss 當主要約束,再疊加一個係數很小的 micro-batch 層級懲罰。

### 範例回答（面試時可以這樣講）

> **先把「loss 健康」跟「expert 真的有沒有專精」拆成兩個獨立的問題**：balance loss 的計算範圍很關鍵——如果是在 HuggingFace transformers 的預設行為下，每張 GPU 只在自己收到的 micro-batch 上算這個 loss，而 pretraining 資料又是按文件打包，一個 micro-batch 很可能整批都是同一種語言或主題。這種情況下，balance loss 會逼這批同主題的 token 硬塞進每一個 expert，讓每個 expert 看起來都均勻接到各種主題的工作，但這只是被同一批資料追著打成一樣，不是真的分工專精，這跟我們觀察到的「loss 漂亮但沒有 expert 表現出專精、perplexity 略差」完全對得上。
>
> **我會先去確認資料切分方式跟 loss 的計算範圍**：看 global batch 是怎麼切到各張 GPU 上的、一個 micro-batch 的主題多樣性如何，再確認目前的 balance loss 是在哪個張量上算的。如果驗證是單一 micro-batch 內算的，修法是把各 GPU 的 per-expert token 計數先做一次 all-reduce，算的是整個訓練步驟的分布之後再算 loss——Qwen 團隊公開的結果顯示,這個做法在他們訓練到 43B 參數的每個規模都贏過只看 micro-batch 的版本。如果想完全避開 loss 的額外梯度干擾，也可以換成 DeepSeek-V3 的做法，維護一個不帶梯度的 per-expert routing bias，每一步依計數結果把它往用得不夠的 expert 推高、用過頭的推低，只影響挑選、不影響 gate weight。
>
> **但我不會把全局平衡當成唯一答案**：如果這個模型未來要用 Expert Parallelism 把 expert 分散部署到多張 GPU 上，單一 micro-batch 內的不均衡仍然是硬體當下真正要扛的負載，完全只優化全局平衡，可能讓某些 step 裡持有熱門 expert 的那幾張卡被打爛。所以我會建議全局 balance loss 當主要約束，再疊加一個係數調得很小的 micro-batch 層級懲罰，兩邊都顧到，而不是二選一。

### 自我核對清單

用這張表檢查你的回答有沒有漏掉關鍵點：

| 核對項目 | 有提到？ |
|---------|---------|
| 有指出 balance loss 計算的「範圍」（micro-batch vs 整個訓練步驟）才是關鍵，不是數值本身 | |
| 有解釋 pretraining 資料按文件打包時，micro-batch 常是單一主題，會製造假的「均勻」 | |
| 有提出修法：跨 GPU all-reduce expert 計數後再算 loss，或用 bias-based loss-free routing | |
| 有提到 Expert Parallelism 下，單一 micro-batch 的不均衡仍是硬體當下的真實負載，需要保留一點 micro-batch 層級的懲罰 | |
| 加分：提到用 per-expert token 計數依主題／來源做事後稽核，而不是只看 loss 數值 | |

## 延伸閱讀

- [How a Mixture-of-Experts Model Works — theaicommit](https://theaicommit.com/mixture-of-experts-how-a-mixture-of-experts-model-works/) — 用 total vs active 參數、router top-k 跟 gate weight 的基礎機制說明 MoE 整體架構，附可跑的 Python 範例算 balance loss 跟 per-expert 負載。
- [How to Balance Expert Load When Training a Mixture-of-Experts Model — theaicommit](https://theaicommit.com/2026-11-26-how-to-balance-expert-load-when-training-a-mixture-of/) — 今天練習題的核心來源，詳細拆解 micro-batch vs 整個訓練步驟的 balance loss 差異，附 PyTorch 實作與 Qwen 團隊的實驗結果。
- [Expert Parallel Deployment — vLLM 官方文件](https://docs.vllm.ai/en/latest/serving/expert_parallel_deployment/) — Expert Parallelism 跟 EPLB 在生產推論環境下的完整設定，包含負載統計收集、週期性重新分配跟多餘 expert 的記憶體代價。

## 參考資料

今天三篇參考資料都圍繞 deep learning／NLP 領域裡大型語言模型的 MoE 架構。

- [How a Mixture-of-Experts Model Works — theaicommit](https://theaicommit.com/mixture-of-experts-how-a-mixture-of-experts-model-works/) — 對應「MoE 為什麼存在」跟「Router 怎麼選 expert」兩節的 Mixtral／DeepSeek-V3 參數數字與 router 機制說明。
- [How to Balance Expert Load When Training a Mixture-of-Experts Model — theaicommit](https://theaicommit.com/2026-11-26-how-to-balance-expert-load-when-training-a-mixture-of/) — 對應「訓練時的 load balancing」一節的 balance loss 公式、Qwen 團隊 all-reduce 做法與 DeepSeek-V3 bias-based routing 的出處，亦為今日練習題情境設計的依據。
- [Expert Parallel Deployment — vLLM 官方文件](https://docs.vllm.ai/en/latest/serving/expert_parallel_deployment/) — 對應「推論時的失衡」與「細粒度 vs 粗粒度 expert」兩節 EP／EPLB 機制與跨 GPU 通訊代價的說明依據。

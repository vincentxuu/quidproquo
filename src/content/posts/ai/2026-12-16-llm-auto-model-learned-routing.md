---
title: "學習式路由怎麼選模：從偏好資料學勝率、門檻校準與換流量就失準"
date: 2026-12-16
category: ai
type: deep-dive
tags: [llm-routing, model-routing, rlhf, benchmark, knn, cost-optimization]
lang: zh-TW
math: true
tldr: "學習式路由器（如 RouteLLM）從偏好資料學「這一題強模型會不會贏」，再用門檻決定送多少比例給強模型。門檻校準只保證呼叫比例，不保證品質：只用 Chatbot Arena 資料訓練時，MMLU 上和隨機分配差不多、GSM8K 還更差。拿現成路由器上自家流量前，先抽約一百題讓強弱模型各答一遍，確認它在你的流量上比隨機好。"
description: "學習式 LLM 路由的機制與限制：RouteLLM 怎麼用 Chatbot Arena 偏好資料學強模型勝率、四種路由器（SW ranking、矩陣分解、BERT、causal LLM）差在哪、強模型呼叫比例與補回差距的成本－品質曲線、門檻怎麼校準，以及為什麼換一批流量就可能退回隨機分配。"
draft: false
series:
  name: "AI Auto Model——自動選模與 LLM 路由"
  order: 3
---

> :globe: [English version](/posts/ai/2026-12-16-llm-auto-model-learned-routing-en)

學習式路由器學的是一個機率：**這一題，強模型的答案會不會比弱模型好。** 它從大量「同一題、兩個模型誰贏」的偏好資料學出這個機率，再用一個門檻決定：預測強模型會贏的機率夠高才送強模型，其餘送弱模型。門檻調高，送去弱模型的比例就變高。

這個做法在和訓練資料相像的流量上很有效，換一批流量就可能失準。[RouteLLM](https://arxiv.org/abs/2406.18665) 的作者自己量過：只用 Chatbot Arena 的偏好資料訓練時，路由器在 MMLU 上的表現和隨機分配差不多，在 GSM8K 上四種路由器全部比隨機還差。門檻校準也救不了這件事，因為校準只控制「多少比例送強模型」，不控制送對了沒有。

[order 2](/posts/ai/2026-12-15-llm-auto-model-rule-semantic-routing) 的第一版 Auto 把判斷停在「類別」：同一類別裡的難題和簡單題，拿到同一份合格清單。這一篇講下一步：有了偏好資料，讓模型對每個請求個別判斷。讀完你應該能判斷手上的路由器訓練資料和自家流量差多遠，並用「強模型呼叫比例」為門檻選一個操作點。

範例沿用 [order 0](/posts/ai/2026-12-14-llm-auto-model-routing-overview) 的情境：小型 SaaS 團隊的 AI 助理，模型池有便宜快速的 S、中階的 M、前沿推理的 L，流量分短翻譯、產品文件問答、coding agent 修 bug 三種。

## 同一題，強模型會不會贏

先看文件問答流量裡的三個問題：

- 「專業版一個月多少錢？」答案就寫在定價頁，S 和 L 都會照抄，兩者打平。
- 「我上個月升級又降級，這期帳單為什麼多收？」要把升降級規則和計費週期對起來，S 常漏掉一個條件，L 贏。
- 「匯出 CSV 一直失敗」，要看錯誤訊息才知道原因，兩個模型都只能請使用者補資料，打平。

order 2 的做法是先把問題分到「查價格」「退款」「技術問題」，再看類別的合格清單。第二題和第一題可能被分到同一類，拿到同一個答案。學習式路由想做的是逐題判斷：第一題和第三題送 S 就好，第二題才值得付 L 的錢。

要逐題判斷，就需要知道「哪種問題強模型會贏」。這份知識的來源是偏好資料：同一題讓兩個模型各答一次，由人或評審模型判定誰贏、或打平。

## 直覺：學的是強模型的勝率

RouteLLM 是 UC Berkeley、Anyscale 與 Canva 在 2024 年發表的研究，論文最後修訂在 2025-02。它把問題定成二選一：模型分成「強」與「弱」兩類，路由器只決定每一題送哪一類。

路由器本身只做一件事：讀進一題，輸出「強模型會贏」的機率。拿到機率之後，套一個門檻：

- 機率低於門檻，送弱模型；
- 機率高於或等於門檻，送強模型。

門檻越高，越少題目過關，送弱模型的越多，越省錢。這個門檻在論文裡叫 cost threshold，因為它直接決定成本。

這和 order 2 的「分類信心」看起來很像，其實是兩件事。分類信心回答「這一題屬於哪一類」，學習式路由的機率直接回答「這一題值不值得用強模型」。前者還要再查一張合格清單，後者跳過類別，直接跟成本掛鉤。

### 訓練資料從哪來

RouteLLM 的主要訓練資料來自 Chatbot Arena：使用者送出一個問題，同時拿到兩個匿名模型的回答，投票選哪個好或打平。論文用了約 8 萬場對戰，去掉太短的問題後剩 6.5 萬筆比較，涵蓋 64 個模型。

這份資料有兩個問題要先處理：

1. **太稀疏。** 任兩個特定模型之間的對戰比例平均不到 0.1%。作者依 Arena 排行榜把 64 個模型分成 10 個等級，前兩級當「強」、第三級當「弱」，把「GPT-4 對 Mixtral」放大成「強模型群對弱模型群」。
2. **只留誰贏，不留答案。** 訓練時只用問題和勝負標籤，模型的回答本身不進訓練。路由器學到的是「什麼樣的問題強模型容易贏」，不是「什麼樣的答案好」。

為了補足 Arena 資料沒涵蓋的題型，作者另外做了兩種擴增：

- **有標準答案的題目**：拿 MMLU 驗證集約 1,500 題，看強弱模型誰答對，自動產生勝負標籤。這批資料不到總量的 2%，效果卻很明顯（後面會看到）。
- **LLM 評審**：從 Nectar 資料集挑出已有 GPT-4 回答的問題，補上 Mixtral 的回答，再讓 GPT-4 當評審判勝負，約 12 萬筆，花費約 700 美元。

偏好資料怎麼變成一個「勝率」模型，用的是和 RLHF 獎勵模型同一套想法（Bradley–Terry 模型：兩方的分數差經過 sigmoid 就是勝率）。站上的 [CS224N post-training 篇](/posts/ai/2026-08-22-cs224n-post-training)從偏好資料講到 reward model，想看推導可以從那裡接。

## 四種路由器

RouteLLM 訓練了四種路由器，加上一個隨機分配的基線。差別在「怎麼從一題算出強模型勝率」：

| 路由器 | 怎麼算勝率 | 代價 |
|---|---|---|
| SW ranking（相似度加權排名） | 找訓練集裡和這題相似的對戰，相似的權重大，當場解一次 Bradley–Terry | 不用訓練，但每題都要在推論時解一次，四種裡最慢 |
| Matrix factorization（矩陣分解，MF） | 學「每個模型適合哪種問題」的向量，算強弱兩個模型對這題的分數差 | 輕量，一張 8GB GPU 訓練約 10 個 epoch；作者推薦預設用它 |
| BERT 分類器 | 把問題丟進 BERT，接一層邏輯迴歸直接輸出勝率 | 參數多，資料少時反而輸給 MF |
| Causal LLM 分類器 | 用 Llama 3 8B 讀問題，用下一個 token 預測勝負標籤 | 參數最多，訓練要 8 張 A100 |

SW ranking 和 MF 都要先把問題轉成向量，論文用的是 OpenAI 的 `text-embedding-3-small`。

### 矩陣分解的直覺

MF 借自推薦系統。推薦系統把「使用者 × 商品」的評分表拆成兩組向量：每個使用者一個、每個商品一個，兩者越對味，內積越大。RouteLLM 把「使用者」換成問題、「商品」換成模型：每個模型有一個向量，代表它擅長什麼；問題經 embedding 後投影到同一個空間。模型向量和問題向量越對味，這個模型在這題的分數越高。

強模型的勝率，就是「強模型的分數減弱模型的分數」經過 sigmoid。分數差越大，勝率越接近 1；兩者差不多，勝率接近 0.5。

<details>
<summary>公式（論文 Eq. 11–12）</summary>

模型 $M$ 在問題 $q$ 上的分數：

$$\delta(M,q) = w_2^{\top}\big(v_m \odot (W_1^{\top} v_q + b)\big)$$

$v_m$ 是模型向量，$v_q$ 是問題的 embedding，$W_1$ 與 $b$ 把問題向量投影到模型向量的維度，$\odot$ 是逐元素相乘，$w_2$ 把結果壓成一個數字。

強模型勝率：

$$P(\text{win}_s \mid q) = \sigma\big(\delta(M_s,q) - \delta(M_w,q)\big)$$

路由規則：$P(\text{win}_s \mid q) < \alpha$ 送弱模型，否則送強模型。

</details>

MF 是 RouteLLM repo 預設推薦的路由器，也是後面主圖的焦點。

### 路由器本身的開銷

路由器多算一步，會不會把省下來的錢吃掉？論文量過四種路由器每百萬次請求的成本，最貴的 SW ranking 也不超過 GPT-4 生成成本的 0.4%。錢不是問題，延遲才是：MF 和 SW ranking 每題都要呼叫一次 OpenAI embedding API，多一次網路來回，也多一次資料外送。

## 成本－品質曲線：學習式比隨機好多少

要比較路由器，需要兩個數字：

- **成本**：送到強模型的比例。弱模型的費用小到可以忽略時（論文估 GPT-4 每百萬 token 24.7 美元、Mixtral 0.24 美元），成本幾乎就由這個比例決定。
- **品質**：路由器補回了多少強弱差距。弱模型自己答的分數是起點，強模型的分數是終點，路由器的分數落在中間；落點離起點多遠，就是補回幾成。論文叫它 PGR（performance gap recovered），order 5 會連同其他指標正式定義，這裡先用直覺說法。

把門檻從高調到低，送強模型的比例從 0 走到 100%，補回的差距也從 0 走到 100%，畫出來就是一條曲線。

隨機分配是基準線。每題擲骰子決定送誰，送強模型的比例是 30%，期望上就補回 30% 的差距，所以隨機分配是一條對角線。學習式路由器要有用，曲線就要在對角線上方：同樣送 30% 給強模型，補回的比 30% 多。

```diagram
title: 補回一半強弱差距：MF 只送 13.40% 給強模型，隨機分配要 49.03%
desc: MT Bench 上，用 Arena 加 GPT-4 評審資料訓練的矩陣分解路由器，補回一半差距只送 13.40% 給強模型、補回八成送 31.31%；隨機分配分別要 49.03% 與 78.08%，幾乎落在對角線上。
caption: 數字出處：RouteLLM arXiv 2406.18665 v4 Table 1（MT Bench，強模型 gpt-4-1106-preview、弱模型 Mixtral 8x7B）。實心點與空心點是表中的四個實測值；MF 的起點與終點依定義是 0% 與 100%，點與點之間用直線連接，是示意形狀，不是實測曲線。對角線是隨機分配的期望值。換算：x = 80 + 4.4 × 比例，y = 340 − 2.8 × 補回比例。
---
<svg viewBox="0 0 640 400">
  <text class="dg-small" x="80" y="32" dominant-baseline="central">補回的強弱差距</text>
  <line class="dg-grid" x1="80" y1="60" x2="520" y2="60"/>
  <text class="dg-small" x="72" y="60" text-anchor="end" dominant-baseline="central">100%</text>
  <text class="dg-small" x="72" y="116" text-anchor="end" dominant-baseline="central">80%</text>
  <text class="dg-small" x="72" y="200" text-anchor="end" dominant-baseline="central">50%</text>
  <text class="dg-small" x="72" y="340" text-anchor="end" dominant-baseline="central">0%</text>
  <line class="dg-axis" x1="80" y1="340" x2="520" y2="340"/>
  <line class="dg-axis" x1="80" y1="60" x2="80" y2="340"/>

  <path class="dg-line dg-line--dashed" d="M143 200H291"/>
  <path class="dg-line dg-line--dashed" d="M222 116H419"/>

  <g class="dg-c-muted">
    <polyline class="dg-plot-line dg-plot-line--thin" points="80,340 520,60"/>
    <circle class="dg-point dg-point--hollow" cx="295.7" cy="200" r="4"/>
    <circle class="dg-point dg-point--hollow" cx="423.6" cy="116" r="4"/>
    <text class="dg-sub dg-text--series" x="360" y="276" dominant-baseline="central">隨機分配（對角線）</text>
  </g>

  <g class="dg-c-accent">
    <polyline class="dg-plot-line" points="80,340 139,200 217.8,116 520,60"/>
    <circle class="dg-point" cx="139" cy="200" r="4"/>
    <circle class="dg-point" cx="217.8" cy="116" r="4"/>
    <text class="dg-label dg-text--series" x="532" y="60" dominant-baseline="central">MF</text>
  </g>

  <text class="dg-small" x="147" y="214" dominant-baseline="central">13.40%</text>
  <text class="dg-small" x="304" y="214" dominant-baseline="central">49.03%</text>
  <text class="dg-small" x="226" y="130" dominant-baseline="central">31.31%</text>
  <text class="dg-small" x="432" y="130" dominant-baseline="central">78.08%</text>
  <text class="dg-edge" x="220" y="186" text-anchor="middle" dominant-baseline="central">省 3.66 倍</text>
  <text class="dg-edge" x="330" y="130" text-anchor="middle" dominant-baseline="central">省 2.49 倍</text>

  <text class="dg-small" x="80" y="360" text-anchor="middle" dominant-baseline="central">0%</text>
  <text class="dg-small" x="190" y="360" text-anchor="middle" dominant-baseline="central">25%</text>
  <text class="dg-small" x="300" y="360" text-anchor="middle" dominant-baseline="central">50%</text>
  <text class="dg-small" x="410" y="360" text-anchor="middle" dominant-baseline="central">75%</text>
  <text class="dg-small" x="520" y="360" text-anchor="middle" dominant-baseline="central">100%</text>
  <text class="dg-small" x="300" y="384" text-anchor="middle" dominant-baseline="central">送到強模型的比例</text>
</svg>
```

讀這張圖要注意三件事：

- **隨機分配真的落在對角線上。** 表中隨機分配補回一半差距要送 49.03%、補回八成要送 78.08%，和「送多少就補回多少」幾乎一樣。這條對角線是任何路由器的最低標準。
- **兩個倍數都是相對隨機分配。** 補回一半差距，MF 送 13.40%、隨機要 49.03%，49.03 ÷ 13.40 ≈ 3.66 倍；補回八成是 78.08 ÷ 31.31 ≈ 2.49 倍。論文的成本表（Table 6）報的就是這兩個倍數。
- **「補回一半差距」不等於「一半品質」。** MT Bench 上 Mixtral 本來就不差，補回一半差距時路由器的分數是 8.8，已經是 GPT-4（9.3）的 95%。差距本身越小，補回同樣比例代表的品質落差越小。

### 兩組節省數字，基準不同

RouteLLM 的節省數字在不同地方用了不同的基準，引用前要先分清楚：

| 出處 | 說法 | 相對於誰 |
|---|---|---|
| 論文 Table 6 | MT Bench 上強模型呼叫省 3.66 倍 | **隨機分配**需要的強模型呼叫數 |
| [LMSYS 部落格](https://lmsys.org/blog/2024-07-01-routellm/)、[repo README](https://github.com/lm-sys/RouteLLM) | MT Bench 上省 85% 以上，維持 GPT-4 的 95% 表現 | **全部送 GPT-4** |

MT Bench 上，兩個數字是同一個操作點換了基準：部落格的「85%」來自 MF 只送 14% 給 GPT-4，論文的「3.66 倍」是同一點跟隨機分配比。MMLU 和 GSM8K 就不只是基準不同，連操作點都不同：部落格的數字取在「達到 GPT-4 95% 表現」的點，論文 Table 6 取在「補回一半差距」的點。兩邊各自成立，但不能互相換算。

報一個路由器省多少之前，先寫清楚基準：相對全用強模型、相對隨機分配，還是相對你現在的做法。

## 門檻怎麼定：校準只管比例

門檻 α 本身沒有直觀意義。MF 的門檻是 0.116 還是 0.3，讀者看不出會送多少比例給強模型；不同路由器、不同流量，同一個門檻值的效果也不同。

RouteLLM 的做法是反過來，從「想送多少比例給強模型」推回門檻：

```bash
python -m routellm.calibrate_threshold --task calibrate --routers mf \
  --strong-model-pct 0.5 --config config.example.yaml
# For 50.0% strong model calls for mf, threshold = 0.11593
```

原理很單純：先對一批問題算出每一題的強模型勝率，再取分位數。想送 50% 給強模型，就取勝率的中位數當門檻；想送 30%，就取第 70 百分位。之後呼叫時在 `model` 欄位寫 `router-mf-0.11593`，路由器就用這個門檻。README 同一段後面出現的門檻值和指令輸出對不上，門檻以你自己跑校準的輸出為準。

這裡有兩個陷阱：

1. **預設的「一批問題」是 Chatbot Arena。** 指令預設讀的是 Arena 55k 對戰資料預先算好的勝率。README 也提醒，實際送出的比例會隨真實流量變動，建議用「像你收到的問題」的資料校準。換成自家流量，要自己對一批問題算出勝率再取分位數。
2. **校準只保證比例，不保證品質。** 門檻定在第 70 百分位，代表大約 30% 的問題會送強模型。它不回答「被送到弱模型的那 70% 裡，有多少題其實強模型會贏」。這要看路由器的勝率預測在你的流量上準不準。

第二點就是下一節的主題。

## 換一批流量，為什麼會退回隨機

RouteLLM 論文同時在三個基準上測了路由器，結果很不一樣：

| 基準 | 只用 Arena 資料訓練 | 加上擴增資料 |
|---|---|---|
| MT Bench（開放式聊天，GPT-4 評分） | MF、SW ranking 明顯比隨機好 | 四種都比隨機好，MF 最好 |
| MMLU（57 科選擇題） | 四種都和隨機差不多 | 加約 1,500 題 MMLU 驗證集後，全部明顯變好 |
| GSM8K（小學數學應用題） | 四種**全部比隨機差** | 加 GPT-4 評審資料後才贏過隨機 |

作者的解釋是分布：MT Bench 的開放式問題和 Arena 使用者會問的很像，MMLU 和 GSM8K 的題目大多不在 Arena 的分布裡。他們算了基準和訓練資料的相似度，MT Bench 最高，路由器在 MT Bench 上也最好。

這就是「換一批流量就可能退回隨機」的意思。路由器學到的是「在 Arena 那種問題上，什麼問題強模型會贏」。拿到分布不同的問題，它給出的勝率排序和真實情況沒什麼關係，結果就跟擲骰子一樣，甚至更差。作者在限制段也寫：真實應用的分布可能和這些基準差很多，建議蒐集少量自家領域的資料做擴增。

對台灣讀者還有一層：Arena 對話 81% 是英文，中文只有 3.1%，論文沒有區分繁體與簡體。繁體中文客服問題，離 Arena 的分布比 MMLU 還遠。

### 強弱差距大小也有影響

[Hybrid LLM](https://arxiv.org/abs/2404.14618)（ICLR 2024，UBC 與 Microsoft）用類似的二選一架構，結論是「最多少呼叫 40% 大模型，品質不降」。看表格會發現這句話有條件：

- Llama-2 7B 對 13B（差距小）：40% 送小模型，品質下降 0.0%。
- Llama-2 13B 對 GPT-3.5-turbo（差距中）：40% 時下降約 3%。
- FLAN-T5 800M 對 Llama-2 13B（差距大）：40% 時下降 13.8%。

差距大時，小模型幾乎每題都輸，「小模型會不會贏」這個標籤幾乎全是 0，路由器學不到東西。作者為此把標籤改成「小模型有沒有輸得不多」，同樣 40% 時下降減到 10.3%，只救回一部分。套到貫穿情境：S 對 L 的差距通常比 M 對 L 大，路由器在 S／L 這一對上更難學。

### 2025 年後的證據

RouteLLM 之後，有幾項研究在更一致的條件下重新比較路由器：

- **簡單的 kNN 追得上。** [Rethinking Predictive LLM Routing](https://arxiv.org/abs/2505.12601)（2025，2026 年修訂）把各種路由器放在同一套基準上比，調好的 kNN（找訓練集中最像的 k 題，看哪個模型在那些題上表現好）追平或勝過學習式路由器。他們仿 RouteLLM 實作的 MF，在「訓練與測試用不同資料集」的情況下退步幅度是所有方法裡最大的，kNN 最小。
- **在標準化排名裡仍排前段。** [RouterArena](https://arxiv.org/abs/2510.00202)（2025）的綜合排名（六項名次平均）裡，RouteLLM 排第 2，強項是常挑到「答對又最便宜」的模型；以準確率為主的項目則排在後段。作者也指出，RouteLLM 依賴 OpenAI embedding API，延遲明顯比其他路由器高。
- **repo 停在 2024 年。** [lm-sys/RouteLLM](https://github.com/lm-sys/RouteLLM) 最後一次 commit 在 2024-08，PyPI 停在 0.2.0（2024-07）。內建的路由器都用 gpt-4-1106-preview 與 Mixtral 8x7B 這一對的資料訓練。論文 v4 顯示，換成 Claude 3 或 Llama 3.1 這幾對而不重新訓練，在 MT Bench 上仍比隨機好；但那是和 Arena 最像的基準。

這幾項放在一起，結論是：學習式路由器好不好，主要看訓練資料和你的流量有多像，架構是次要的。架構越複雜，越需要大量相近的資料。

## 產品裡的 Auto 也在預測品質

[order 1](/posts/ai/2026-12-14-llm-auto-model-products) 看過的雲端 Auto，內部做的也是預測：

- [Microsoft Foundry 的 model router](https://learn.microsoft.com/en-us/azure/foundry/openai/concepts/model-router) 文件寫，它是「a routing model, trained by Microsoft on billions of interactions」，判斷每個請求有多吃力再分派。
- [Amazon Bedrock 的 Intelligent Prompt Routing](https://docs.aws.amazon.com/bedrock/latest/userguide/prompt-routing.html) 預測同家族每個模型的回應品質，再依你設的品質差距選模型。

它們面對同樣的分布問題，而且你調不動。Bedrock 文件的限制段寫得很明白：只對英文提示最佳化，而且「can't adjust routing decisions or responses based on application-specific performance data」。Foundry 也是用 Microsoft 自己的資料訓練。換句話說，這些 Auto 等於是別人幫你訓練好的 RouteLLM：省掉蒐集偏好資料的工夫，也失去用自家流量修正的機會。order 2 的「品質差距」旋鈕仍然可用，但那個差距是用它們的預測算的，不是用你的流量量的。

## 貫穿例子：把現成的 MF 用在文件問答

假設團隊想在文件問答流量上，用 RouteLLM 預訓練的 MF 決定 S 或 L，目標是只有 30% 送 L。順序是：

1. **硬性篩選照舊先做。** order 2 的權限、資料區域、context 長度檢查不變；學習式路由取代的是「類別 → 合格清單」那一段，不是篩選。
2. **先估距離。** 論文量「基準和訓練資料像不像」的方法很便宜：用同一個 embedding 模型，把每一題自家問題和 Arena 的所有問題算相似度，取最像的那一題的分數，再對所有自家問題取平均。論文用這個分數解釋了路由器的表現差異：MT Bench 對 Arena 約 0.61，MMLU、GSM8K 都在 0.48–0.49。你的分數如果落在後者附近或更低，就預期路由器會接近隨機。
3. **用自家問題校準門檻。** 抽最近幾週的真實問題（去識別化），用 MF 算出每題的強模型勝率，取第 70 百分位當門檻。這一步確保大約 30% 送 L。
4. **抽一百題讓 S 和 L 各答一遍。** 從同一批問題抽 100 題，兩個模型都跑，請熟悉產品的人判斷每題是 L 較好、S 較好或打平。
5. **算這個門檻下補回了多少差距。** 只有「L 較好／S 較好／打平」三種標籤時，可以這樣近似：打平的題目不影響差距；把「L 較好」記 +1、「S 較好」記 −1，路由器送到 L 的那些題目加總，除以全部題目的加總，就是它補回的比例。如果 S 較好的題目很少，這個數字大約就是「L 較好的題目裡，路由器送到 L 的比例」。最後和隨機分配在 30% 時的期望值比：隨機分配大約補回 30%。

為什麼一定要第 4、5 步？因為第 3 步只保證比例，第 2 步也只是事前估計。MF 是用 Arena 資料訓練的，Arena 的中文對話只有 3.1%，而且沒有你的產品文件；你的流量比 MMLU 更可能落在它的分布外。如果它在這 100 題上只補回 30% 左右，它在你的流量上就等於隨機分配。這時不如回到 order 2 的類別對照表，那份表至少每一格都追溯得到評估資料。

一百題量得出「明顯比隨機好」或「跟隨機差不多」這種大差別，量不出幾個百分點的小差距。要判斷小差距是不是真的，需要信賴區間，這留到 order 5。

如果這一百題的結果不錯，還可以再往前一步：把這批人工判斷當成 RouteLLM 論文裡的擴增資料，加進訓練集重新訓練。論文裡約 1,500 題、不到總量 2% 的 MMLU 資料，就讓 MMLU 上的表現從接近隨機變成明顯勝出。

## 自我檢查

下面是 RouteLLM Table 1 的節選（MT Bench，強模型 GPT-4、弱模型 Mixtral 8x7B）：

| 路由器 | 補回 50% 差距要送強模型的比例 | 補回 80% 差距要送強模型的比例 |
|---|---|---|
| 隨機分配 | 49.03% | 78.08% |
| MF（Arena＋GPT-4 評審資料） | 13.40% | 31.31% |

問題：MF 用 13.40% 的強模型呼叫補回一半差距。相對隨機分配省多少？相對全部送 GPT-4 省多少？

答案：

- **相對隨機分配**：隨機要 49.03%，49.03 ÷ 13.40 ≈ 3.66，強模型呼叫約為隨機的 1/3.66，也就是約少 73%。論文報的 3.66 倍就是這個。
- **相對全用強模型**：全用 GPT-4 是 100%，1 − 13.40 ÷ 100 ＝ 86.6%，強模型呼叫少了約 86.6%。部落格「85% 以上」是這個基準（它讀的是 14% 那個點）。

延伸：補回八成時，相對隨機是 78.08 ÷ 31.31 ≈ 2.49 倍，相對全用強模型少 68.7%。

判準：先說清楚基準是什麼，再報節省率。同一個路由器、同一個操作點，可以是「省 3.66 倍」也可以是「省 86.6%」，兩個數字差在比的對象。

## 下一步：先答再驗

學習式路由在呼叫模型之前就做決定，靠的是對分布的預測，預測錯了沒有補救。另一條路是先讓便宜模型答，再檢查答案夠不夠好，不夠才升級：被升級的請求要付兩次錢，但決定是看著實際答案做的。[order 4](/posts/ai/2026-12-17-llm-auto-model-cascade) 講這條路線，級聯什麼時候比事先預測划算，以及驗證器多不準就開始賠。

這一篇只處理二選一。模型池有三個以上、或要在多輪對話裡逐步決定時，有用強化學習訓練路由的研究（例如 [Router-R1](https://arxiv.org/abs/2506.09033)），但證據還停在公開基準。成本與品質的取捨怎麼看成一條 Pareto 曲線，站上的 [Agent 的資源理性篇](/posts/ai/2026-06-04-agent-resource-rational-decisions)有一段概述。

## 參考資料

- [Ong et al. — RouteLLM: Learning to Route LLMs with Preference Data](https://arxiv.org/abs/2406.18665)（arXiv 2406.18665 v4，2025-02-23；Table 1–3、5–7）
- [LMSYS — RouteLLM: An Open-Source Framework for Cost-Effective LLM Routing](https://lmsys.org/blog/2024-07-01-routellm/)（2024-07-01）
- [lm-sys/RouteLLM](https://github.com/lm-sys/RouteLLM)（README、`routellm/calibrate_threshold.py`；最後 commit 2024-08）
- [Ding et al. — Hybrid LLM: Cost-Efficient and Quality-Aware Query Routing](https://arxiv.org/abs/2404.14618)（ICLR 2024；Table 1）
- [Li et al. — Rethinking Predictive LLM Routing: When Simple kNN Beats Complex Learned Routers](https://arxiv.org/abs/2505.12601)（arXiv 2505.12601 v2，2026-05-14；Table 2、4）
- [Lu et al. — RouterArena: An Open Platform for Comprehensive Comparison of LLM Routers](https://arxiv.org/abs/2510.00202)（arXiv 2510.00202 v3，2025-11-27；Table 2）
- [Router-R1: Teaching LLMs Multi-Round Routing and Aggregation via Reinforcement Learning](https://arxiv.org/abs/2506.09033)（arXiv 2506.09033）
- [Microsoft Learn — What is model router in Microsoft Foundry?](https://learn.microsoft.com/en-us/azure/foundry/openai/concepts/model-router)（更新 2026-11-20）
- [AWS — Understanding intelligent prompt routing in Amazon Bedrock](https://docs.aws.amazon.com/bedrock/latest/userguide/prompt-routing.html)
- 站內：[CS224N post-training](/posts/ai/2026-08-22-cs224n-post-training)、[Agent 的資源理性](/posts/ai/2026-06-04-agent-resource-rational-decisions)、本系列 [order 0](/posts/ai/2026-12-14-llm-auto-model-routing-overview)、[order 1](/posts/ai/2026-12-14-llm-auto-model-products)、[order 2](/posts/ai/2026-12-15-llm-auto-model-rule-semantic-routing)

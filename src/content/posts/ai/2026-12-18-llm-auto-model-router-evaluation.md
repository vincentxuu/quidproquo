---
title: "路由器值不值得怎麼判斷：同成本隨機基線、成本－品質指標與配對信賴區間"
date: 2026-12-18
category: ai
type: deep-dive
tags: [llm-routing, model-routing, benchmark, evaluation, statistics, cost-optimization]
lang: zh-TW
math: true
tldr: "判斷 LLM 路由器值不值得，要和花同樣錢、在兩個選好的模型之間隨機挑的基線比。2026 年對六個商用路由器 14 個設定的獨立評測裡，13 個顯著輸給這條基線。自己評估時，在同一批題目上跑固定 S、固定 L、同成本 S/L 隨機、路由器四組，用配對 bootstrap 算差值的信賴區間，並在跑之前定好可以接受的品質落差。"
description: "LLM 路由器的離線評估方法：四種基線（最佳單一模型、同成本兩模型隨機、RouterBench 的 Zero router、事後 oracle）各擋掉什麼錯覺；PGR、APGR、AIQ、追平最佳單一模型時的最大省幅與每次成功成本怎麼算；RouterBench、LLMRouterBench 與 2026 年商用路由器評測的結論與條件；重跑變動、配對 bootstrap 與非劣界；附一份可執行的最小離線評估腳本。"
draft: false
series:
  name: "AI Auto Model——自動選模與 LLM 路由"
  order: 5
---

> :globe: [English version](/posts/ai/2026-12-18-llm-auto-model-router-evaluation-en)

判斷一個路由器值不值得，要拿它跟**花同樣的錢、在兩個選好的模型之間隨機挑**的做法比。這條基線很容易被忽略，因為隨機挑也會省錢：只要把一部分請求交給便宜模型，成本就會下降、品質也會跟著掉一點。路由器要證明的，是它挑得比擲骰子準。

這條基線比想像中難打。[Dynamic LLM Routers are Often Misguided](https://arxiv.org/abs/2610.02762)（2026-10 預印本）測了六家商用路由器的 14 種設定，其中 13 個的準確率顯著低於同成本的兩模型隨機，剩下一個落在雜訊範圍內。勝出的幅度也要大過雜訊：另一項研究把同一批題目、同樣的設定原封不動跑兩次，5.37% 的「模型 × 題目」結果就變了。

[order 4](/posts/ai/2026-12-17-llm-auto-model-cascade) 結尾留下一個問題。三條路線（[order 2](/posts/ai/2026-12-15-llm-auto-model-rule-semantic-routing) 的規則與語意、[order 3](/posts/ai/2026-12-16-llm-auto-model-learned-routing) 的學習式、order 4 的級聯）都碰到同一件事：論文數字漂亮，換一個資料集、一批流量或一個驗證器，數字就變了。這一篇回答：怎麼判斷一個路由器真的比固定用一個模型、或在兩個選好的模型間隨機挑更好？讀完你應該能為自己的路由器設計一份離線評估：選基線、選指標，並決定贏多少才算贏。文末附錄有一份最小的評估腳本。

範例沿用 [order 0](/posts/ai/2026-12-14-llm-auto-model-routing-overview) 的情境：小型 SaaS 團隊的 AI 助理，模型池有便宜快速的 S、中階的 M、前沿推理的 L，流量分短翻譯、產品文件問答、coding agent 修 bug 三種。

## 一張成本－品質圖

所有比較都畫在同一張圖上：橫軸是成本（每題平均花費，或送到強模型的比例），縱軸是品質（準確率或評分）。

- 每個單一模型是圖上的一個點。
- 路由器有門檻可以調，每個門檻得到一個點，連起來是一條曲線。
- 比較時看兩件事：同樣的成本誰比較高，同樣的品質誰比較左邊。

order 3 的主圖就是這種圖的一個特例：橫軸是送到強模型的比例，縱軸是補回多少強弱差距。接下來的四種基線，都是在這張圖上畫出來的參考線。

## 四種基線，各擋掉一種錯覺

| 基線 | 怎麼算 | 擋掉的錯覺 |
|---|---|---|
| 最佳單一模型 | 在同一份評估集上平均品質最高的那個模型 | 「比便宜模型好，就算贏」 |
| 同成本兩模型隨機 | 每題以機率 p 送 L、否則送 S，調 p 讓平均成本等於路由器 | 「省下來的錢，都是路由器的功勞」 |
| Zero router | 所有單一模型的點圍成的上緣，任一成本下取最好的兩兩混合 | 「我挑了一對很弱的模型當隨機基線」 |
| 事後 oracle | 每題看完答案，挑答對的模型裡最便宜的 | 「路由可以超越最強模型」 |

**最佳單一模型。** [LLMRouterBench](https://arxiv.org/abs/2601.07206)（2026）把它叫 Best Single：在全部資料集上平均準確率最高的那個模型。路由器至少要在相同品質下比它便宜，或在相同成本下比它好。只報「比全用便宜模型準確率高多少」沒有意義，因為全用強模型也辦得到。

**同成本兩模型隨機。** 選兩個模型 S 和 L，每一題以機率 p 送 L、其餘送 S。期望成本和期望品質都是兩個模型的 p 加權平均，所以 p 從 0 調到 1，會在圖上畫出一條連接 S 和 L 的直線。路由器花多少錢，就把 p 調到同樣的花費，這就是「同成本」的隨機基線。order 3 那條對角線就是它：送 30% 給強模型，期望上補回 30% 的差距。路由器的點落在這條線上方，才代表它挑得比擲骰子準。

兩個模型要選得好：一個在成本上划算、品質接近前沿的便宜模型，加上品質最高的模型。Misguided 選的是 Gemini 3.7 Flash 和 Opus 5（high）。在他們的 26 個模型裡，Flash 的準確率只比 Opus 5 低 1.6 個百分點，價格便宜 96%。便宜模型這麼強時，留給路由器挑的空間本來就很小。

**Zero router。** [RouterBench](https://arxiv.org/abs/2403.12031)（2024，Martian 與 UC Berkeley 等）把上一條推廣到很多模型：先把所有單一模型畫成點，再取它們圍成的「左上外緣」。外緣以內的模型都可以被兩個外緣模型的混合取代，所以任一成本下，Zero router 都用相鄰兩個外緣模型做機率混合。論文的定義很直接：路由器只有表現勝過 Zero router，才算有意義。S 和 L 都在外緣上、而且彼此相鄰時，兩模型隨機就是它的一段；否則 Zero router 是更嚴格的基線，保證你沒有挑一對特別弱的模型讓路由器好看。

**事後 oracle。** 每一題看完所有模型的答案，挑答對的模型裡最便宜的那個。它用到事後才知道的資訊，是上界，不是要打敗的對象，用處是告訴你「最多還有多少可以補」。引用「路由可以超越最強單一模型」時要先問是不是 oracle 的數字。[RouterEval](https://arxiv.org/abs/2503.10657)（2025）的「越多候選、表現越好」，用的是模擬路由器：以機率 p 照 oracle 選，否則隨機。同一篇論文實測的路由器，多數設定下都還追不上候選池裡最好的單一模型。

## 指標：把「好多少」變成一個數字

### PGR、APGR、CPT：兩個模型時用

order 3 用直覺說的「補回差距的比例」，正式名稱是 PGR（performance gap recovered），出自 [RouteLLM](https://arxiv.org/abs/2406.18665)：

$$\text{PGR} = \frac{r_{\text{router}} - r_{\text{weak}}}{r_{\text{strong}} - r_{\text{weak}}}$$

$r$ 是平均品質。弱模型自己答是 0，強模型自己答是 1，路由器落在中間。PGR 只看品質，全部送強模型就拿到 1，所以一定要和成本一起看。RouteLLM 的成本軸是送到強模型的比例，前提是弱模型的花費小到可以忽略；S 和 L 價差不大時，成本軸要改成實際金額。

有了「成本 vs PGR」這條曲線，可以再濃縮成兩種數字：

- **CPT(x%)**：補回 x% 差距最少要送多少比例給強模型。order 3 的 13.40%、31.31% 就是 MF 路由器的 CPT(50%) 與 CPT(80%)。
- **APGR**：把強模型比例從 0 到 100% 切成 10 段，每段的 PGR 取平均，也就是曲線下的面積。隨機分配的 APGR 期望是 0.5，RouteLLM Table 1 量到 0.500（±0.02）；加上評審擴增資料的 MF 是 0.802。

### AIQ：很多模型時用

模型超過兩個，PGR 的「弱到強」就沒有定義了。RouterBench 改用 AIQ（average improvement in quality）。先把路由器各個門檻的點也圍成左上外緣，在一段成本範圍內對品質積分，再除以範圍寬度，得到「這段成本內的平均品質」。同一段範圍內，路由器的 AIQ 要高過 Zero router 的 AIQ，才算贏。

### 追平最佳單一模型時，最多省多少

LLMRouterBench 用兩個更貼近決策的數字：

- **最大省幅**（CostSave）：在準確率不低於最佳單一模型的設定裡，挑最便宜的那個，算它比最佳單一模型省多少成本。
- **最大品質增益**（PerfGain）：所有設定裡準確率最高的那個，比最佳單一模型高多少。注意它是相對比例，不是百分點：準確率 60% 對 80% 記為 −25%。

它回答的問題就是「能不能從全用 L 換成路由器」：品質不掉的前提下，最多省多少。

### 每次成功的成本：按流量類型看

[Cost-of-Pass](https://arxiv.org/abs/2504.13359)（2025）把成本和準確率併成一個數字：一次呼叫的期望成本 ÷ 答對機率，意思是「平均要花多少錢才拿到一個對的答案」。它假設答錯可以重試、每次獨立，而且你知道哪次答對了；沒有驗證器時，就把它當成「成本 ÷ 準確率」的摘要。

這個數字適合拆流量類型看。[Do NOT Think That Much for 2+3=?](https://arxiv.org/abs/2412.21187)（2024，騰訊 AI Lab）的 Table 1 列了每個模型的準確率和平均輸出 token 數，用 token 代替金額算：

| 資料集 | 模型 | 準確率 | 平均輸出 token | 每答對一題的 token |
|---|---|---|---|---|
| ASDIV（小學數學） | Llama-3.3-70B-Instruct | 95.6% | 166.4 | 約 174 |
| ASDIV | QwQ-32B-Preview（推理模型） | 96.9% | 741.8 | 約 766 |
| MATH500（競賽數學） | Llama-3.3-70B-Instruct | 75.4% | 553.4 | 約 734 |
| MATH500 | QwQ-32B-Preview | 93.0% | 2,407.9 | 約 2,589 |

以每答對一題計，簡單題上推理模型多花約 4.4 倍 token，換 1.3 個百分點；難題上多花約 3.5 倍，換 17.6 個百分點。實際比較時要乘上各自的每 token 單價，輸入、快取與工具呼叫的成本也要算進去（成本怎麼拆，見 [CS2680 第 8 堂](/posts/ai/2026-10-21-cs2680-lecture-08-cost-latency-harness)）。同一個「貴模型」，在一類流量上划算、在另一類不划算，這正是路由想利用的差異；整體平均會把它蓋掉。

### 該用哪一個

- 只在兩個模型之間選：PGR／APGR，並和隨機分配的對角線比。
- 三個以上模型：AIQ，並和 Zero router 比。
- 要決定能不能從全用 L 換掉：追平最佳單一模型時的最大省幅。
- 要決定哪一類流量值得用貴模型：每次成功的成本，分流量類型算。

## 獨立評測怎麼說

下面三份評測和一份重跑研究，條件各不相同，但結論方向一致。

### RouterBench（2024）：學到的路由器沒有顯著勝過 Zero router

[RouterBench](https://arxiv.org/abs/2403.12031) 用 11 個模型、7 個資料集加一個 RAG 資料集，共約 40.5 萬筆推論結果。它訓練了 KNN 與 MLP 兩種路由器（70% 訓練、30% 測試）。兩者都能用更低或差不多的成本追平最佳單一模型，但沒有一個顯著勝過 Zero router。分資料集看，MMLU 和 Winogrande 的 AIQ 較高，HellaSwag 和 GSM8K 差不多，ARC-Challenge 和 MBPP 較低。

例外是 RAG 資料集。那裡的候選包含能上網的模型，路由器學會把帶時間性的問題（例如提到「2024」）送去能上網的模型，所有路由器都顯著勝過 Zero router。模型之間有能力上的差別（能不能查即時資料），路由才有東西可以挑；候選只在同一條「強弱」軸上排開時，路由器很難贏過單純混合。

RouterBench 的作者多數來自路由公司 Martian，結論卻是學到的路由器沒有贏過單純混合，所以這個結果不太可能是替自家產品說話。

### LLMRouterBench（2026）：最多省 31.7%，但不是每個都做得到

[LLMRouterBench](https://arxiv.org/abs/2601.07206) 在成本取捨的設定裡用了 13 個旗艦模型、10 個資料集，最佳單一模型是 GPT-5。結論：

- 最好的方法在追平 GPT-5 準確率時最多省 31.7% 成本，最多提高 4% 平均準確率。
- 好幾個路由器追不上 GPT-5。二選一的路由器（HybridLLM、FrugalGPT，被限定在 Qwen3-235B 和 GPT-5 之間）很難在不掉準確率的情況下省錢。
- 當時的 OpenRouter Auto 品質增益是 −24.7%（相對比例），候選池比其他方法大得多，仍然追不上 GPT-5。
- 幾乎支配整條成本－品質前緣的是 Avengers-Pro：一個用 embedding 分群、不訓練神經網路的方法。

另一個設定（20 個約 7B 的小模型）裡，幾個領先方法的分數彼此很接近，也很接近「每個資料集固定選一個最好的模型」（Dataset Oracle）。作者推測，路由的收益有很大一部分可能來自分辨粗略的領域（數學、程式），不是逐題的細緻判斷。這和 order 3 提到的 [kNN 研究](https://arxiv.org/abs/2505.12601)同一個方向：調好的 kNN 平均分數和線性模型、MLP、圖神經網路差不多。

### 2026 年的商用路由器評測：14 個設定，13 個顯著輸給隨機

[Misguided](https://arxiv.org/abs/2610.02762)（Fastino Labs，2026-10 預印本）評的是可以直接買來用的路由器：OpenRouter、Microsoft Azure、vLLM Semantic Router、Not Diamond、Nadir、Orca，共 14 種設定。做法是：

- 評估集 800 題，來自 17 個公開基準、8 類任務（程式、遵循指令、知識、數學、問答、辦公、工具使用、Humanity's Last Exam），每類 100 題、權重相同，全部英文、單回合。
- 作者在 2026-08-25 到 26 呼叫各路由器，只記下它選了哪個模型，再由作者用 OpenRouter 的預設設定重新生成與評分，所以成本和準確率的量法一致。
- OpenRouter 測的是當時依過去 7 天社群使用排名的那一版（[order 1](/posts/ai/2026-12-14-llm-auto-model-products) 講過的 2026-08 版）與搶先試用新行為的 auto-beta。2026-11 改用決策模型的現行版本不在評測範圍內。
- 基線是 Gemini 3.7 Flash 與 Opus 5（high）之間、成本對齊的隨機挑選。

```diagram
title: 14 個商用路由器設定，13 個的準確率顯著低於同成本的兩模型隨機
desc: 每列是一個路由器設定，點是它和同成本的 Gemini 3.7 Flash／Opus 5 隨機挑選的準確率差，橫線是 95% 信賴區間。只有 vLLM Semantic Router 的區間跨過 0；其餘 13 個整段落在 0 的左邊，Orca 落後 10.5 個百分點。
caption: 數字出處：Dynamic LLM Routers are Often Misguided（arXiv 2610.02762 v1）Table 1，800 題英文單回合公開基準，路由器於 2026-08-25～26 呼叫。區間是作者報的 95% 配對 Wald 區間：vLLM SR −1.0 ± 1.8 是唯一跨過 0 的，Orca −10.5 ± 2.8 落後最多。OR＝OpenRouter（當時依 7 天社群使用排名的版本），ND＝Not Diamond；vLLM SR 由作者用自己的訓練資料設定類別。換算：x = 150 + 18.4 × (差值 + 14)，0 在 x = 407.6。
---
<svg viewBox="0 0 440 440">
  <text class="dg-sub" x="142" y="28" text-anchor="end" dominant-baseline="central">路由器設定</text>
  <line class="dg-grid" x1="186.8" y1="40" x2="186.8" y2="384"/>
  <line class="dg-grid" x1="260.4" y1="40" x2="260.4" y2="384"/>
  <line class="dg-grid" x1="334.0" y1="40" x2="334.0" y2="384"/>
  <line class="dg-axis" x1="407.6" y1="40" x2="407.6" y2="384"/>
  <line class="dg-axis" x1="150" y1="384" x2="426" y2="384"/>
  <g class="dg-c-accent">
    <line class="dg-plot-line" x1="356.1" y1="56" x2="422.3" y2="56"/>
    <line class="dg-plot-line" x1="356.1" y1="52" x2="356.1" y2="60"/>
    <line class="dg-plot-line" x1="422.3" y1="52" x2="422.3" y2="60"/>
    <circle class="dg-point" cx="389.2" cy="56" r="4"/>
  </g>
  <text class="dg-sub dg-text--accent" x="142" y="56" text-anchor="end" dominant-baseline="central">vLLM SR</text>
  <g class="dg-c-muted">
    <line class="dg-plot-line dg-plot-line--thin" x1="361.6" y1="80" x2="402.1" y2="80"/>
    <line class="dg-plot-line dg-plot-line--thin" x1="361.6" y1="76" x2="361.6" y2="84"/>
    <line class="dg-plot-line dg-plot-line--thin" x1="402.1" y1="76" x2="402.1" y2="84"/>
    <circle class="dg-point" cx="381.8" cy="80" r="4"/>
  </g>
  <text class="dg-sub" x="142" y="80" text-anchor="end" dominant-baseline="central">Nadir（2 層）</text>
  <g class="dg-c-muted">
    <line class="dg-plot-line dg-plot-line--thin" x1="352.4" y1="104" x2="396.6" y2="104"/>
    <line class="dg-plot-line dg-plot-line--thin" x1="352.4" y1="100" x2="352.4" y2="108"/>
    <line class="dg-plot-line dg-plot-line--thin" x1="396.6" y1="100" x2="396.6" y2="108"/>
    <circle class="dg-point" cx="374.5" cy="104" r="4"/>
  </g>
  <text class="dg-sub" x="142" y="104" text-anchor="end" dominant-baseline="central">Nadir（3 層）</text>
  <g class="dg-c-muted">
    <line class="dg-plot-line dg-plot-line--thin" x1="335.8" y1="128" x2="405.8" y2="128"/>
    <line class="dg-plot-line dg-plot-line--thin" x1="335.8" y1="124" x2="335.8" y2="132"/>
    <line class="dg-plot-line dg-plot-line--thin" x1="405.8" y1="124" x2="405.8" y2="132"/>
    <circle class="dg-point" cx="370.8" cy="128" r="4"/>
  </g>
  <text class="dg-sub" x="142" y="128" text-anchor="end" dominant-baseline="central">OR auto-β（xhigh）</text>
  <g class="dg-c-muted">
    <line class="dg-plot-line dg-plot-line--thin" x1="332.2" y1="152" x2="402.1" y2="152"/>
    <line class="dg-plot-line dg-plot-line--thin" x1="332.2" y1="148" x2="332.2" y2="156"/>
    <line class="dg-plot-line dg-plot-line--thin" x1="402.1" y1="148" x2="402.1" y2="156"/>
    <circle class="dg-point" cx="367.1" cy="152" r="4"/>
  </g>
  <text class="dg-sub" x="142" y="152" text-anchor="end" dominant-baseline="central">Azure（quality）</text>
  <g class="dg-c-muted">
    <line class="dg-plot-line dg-plot-line--thin" x1="310.1" y1="176" x2="383.7" y2="176"/>
    <line class="dg-plot-line dg-plot-line--thin" x1="310.1" y1="172" x2="310.1" y2="180"/>
    <line class="dg-plot-line dg-plot-line--thin" x1="383.7" y1="172" x2="383.7" y2="180"/>
    <circle class="dg-point" cx="346.9" cy="176" r="4"/>
  </g>
  <text class="dg-sub" x="142" y="176" text-anchor="end" dominant-baseline="central">OR auto（xhigh）</text>
  <g class="dg-c-muted">
    <line class="dg-plot-line dg-plot-line--thin" x1="297.2" y1="200" x2="370.8" y2="200"/>
    <line class="dg-plot-line dg-plot-line--thin" x1="297.2" y1="196" x2="297.2" y2="204"/>
    <line class="dg-plot-line dg-plot-line--thin" x1="370.8" y1="196" x2="370.8" y2="204"/>
    <circle class="dg-point" cx="334.0" cy="200" r="4"/>
  </g>
  <text class="dg-sub" x="142" y="200" text-anchor="end" dominant-baseline="central">OR auto（high）</text>
  <g class="dg-c-muted">
    <line class="dg-plot-line dg-plot-line--thin" x1="291.7" y1="224" x2="372.6" y2="224"/>
    <line class="dg-plot-line dg-plot-line--thin" x1="291.7" y1="220" x2="291.7" y2="228"/>
    <line class="dg-plot-line dg-plot-line--thin" x1="372.6" y1="220" x2="372.6" y2="228"/>
    <circle class="dg-point" cx="332.2" cy="224" r="4"/>
  </g>
  <text class="dg-sub" x="142" y="224" text-anchor="end" dominant-baseline="central">ND（quality）</text>
  <g class="dg-c-muted">
    <line class="dg-plot-line dg-plot-line--thin" x1="267.8" y1="248" x2="345.0" y2="248"/>
    <line class="dg-plot-line dg-plot-line--thin" x1="267.8" y1="244" x2="267.8" y2="252"/>
    <line class="dg-plot-line dg-plot-line--thin" x1="345.0" y1="244" x2="345.0" y2="252"/>
    <circle class="dg-point" cx="306.4" cy="248" r="4"/>
  </g>
  <text class="dg-sub" x="142" y="248" text-anchor="end" dominant-baseline="central">OR auto（med）</text>
  <g class="dg-c-muted">
    <line class="dg-plot-line dg-plot-line--thin" x1="219.9" y1="272" x2="311.9" y2="272"/>
    <line class="dg-plot-line dg-plot-line--thin" x1="219.9" y1="268" x2="219.9" y2="276"/>
    <line class="dg-plot-line dg-plot-line--thin" x1="311.9" y1="268" x2="311.9" y2="276"/>
    <circle class="dg-point" cx="265.9" cy="272" r="4"/>
  </g>
  <text class="dg-sub" x="142" y="272" text-anchor="end" dominant-baseline="central">OR auto-β（med）</text>
  <g class="dg-c-muted">
    <line class="dg-plot-line dg-plot-line--thin" x1="205.2" y1="296" x2="300.9" y2="296"/>
    <line class="dg-plot-line dg-plot-line--thin" x1="205.2" y1="292" x2="205.2" y2="300"/>
    <line class="dg-plot-line dg-plot-line--thin" x1="300.9" y1="292" x2="300.9" y2="300"/>
    <circle class="dg-point" cx="253.0" cy="296" r="4"/>
  </g>
  <text class="dg-sub" x="142" y="296" text-anchor="end" dominant-baseline="central">Azure（balanced）</text>
  <g class="dg-c-muted">
    <line class="dg-plot-line dg-plot-line--thin" x1="199.7" y1="320" x2="291.7" y2="320"/>
    <line class="dg-plot-line dg-plot-line--thin" x1="199.7" y1="316" x2="199.7" y2="324"/>
    <line class="dg-plot-line dg-plot-line--thin" x1="291.7" y1="316" x2="291.7" y2="324"/>
    <circle class="dg-point" cx="245.7" cy="320" r="4"/>
  </g>
  <text class="dg-sub" x="142" y="320" text-anchor="end" dominant-baseline="central">OR auto-β（high）</text>
  <g class="dg-c-muted">
    <line class="dg-plot-line dg-plot-line--thin" x1="196.0" y1="344" x2="295.4" y2="344"/>
    <line class="dg-plot-line dg-plot-line--thin" x1="196.0" y1="340" x2="196.0" y2="348"/>
    <line class="dg-plot-line dg-plot-line--thin" x1="295.4" y1="340" x2="295.4" y2="348"/>
    <circle class="dg-point" cx="245.7" cy="344" r="4"/>
  </g>
  <text class="dg-sub" x="142" y="344" text-anchor="end" dominant-baseline="central">ND（cost）</text>
  <g class="dg-c-muted">
    <line class="dg-plot-line dg-plot-line--thin" x1="162.9" y1="368" x2="265.9" y2="368"/>
    <line class="dg-plot-line dg-plot-line--thin" x1="162.9" y1="364" x2="162.9" y2="372"/>
    <line class="dg-plot-line dg-plot-line--thin" x1="265.9" y1="364" x2="265.9" y2="372"/>
    <circle class="dg-point" cx="214.4" cy="368" r="4"/>
  </g>
  <text class="dg-sub" x="142" y="368" text-anchor="end" dominant-baseline="central">Orca（adaptive）</text>
  <text class="dg-sub" x="186.8" y="400" text-anchor="middle" dominant-baseline="central">−12</text>
  <text class="dg-sub" x="260.4" y="400" text-anchor="middle" dominant-baseline="central">−8</text>
  <text class="dg-sub" x="334.0" y="400" text-anchor="middle" dominant-baseline="central">−4</text>
  <text class="dg-sub" x="407.6" y="400" text-anchor="middle" dominant-baseline="central">0</text>
  <text class="dg-sub" x="288" y="424" text-anchor="middle" dominant-baseline="central">與同成本兩模型隨機的準確率差（百分點）</text>
</svg>
```

讀這張圖要注意三件事：

- **13 個整段在 0 的左邊。** 區間的右端都小於 0，代表即使考慮抽樣誤差，它們仍然比擲骰子差。最接近 0 的 vLLM Semantic Router 是作者用評估集的 8 個類別和同分布的訓練資料設定的，每類選訓練資料上最準的模型；條件比其他路由器有利，也只做到「和隨機分不出差別」。
- **基線很強，因為兩個模型選得好。** 前面提過，Flash 和 Opus 5 的準確率只差一點、價格差很多，同成本的隨機挑選本來就接近前沿。作者也換成各路由器當時拿得到的模型組重比一次（例如沒有 Flash 的路由器改和 GPT 5.6 Luna 與 Sol 比）：差距縮小，有五個落在雜訊內，但仍然沒有一個顯著勝出。
- **作者自己的路由器也沒贏。** 他們用 Qwen3.5-27B 的內部表徵預測題目難度，只在 Flash 與 Opus 5 之間二選一，三個價位的結果都和隨機分不出差別（−0.2 到 −0.7 個百分點）。作者的結論是：兩個模型選得好，剩下能靠路由挑的空間就很小，準確率幾乎由候選組合決定，不是由路由器決定。

作者把商用路由器的落後歸納成四種模式：

- **對難度不敏感**：選模和題目難度的相關都很弱。
- **答案越短越常升級**：送強模型的反而是答案短、通常比較簡單的題目。
- **依題目來源分流**：同一個來源的題目幾乎全送同一個模型，不管個別難易。order 2 提過這種 semantic matching。
- **候選池太大**：放了很多不在成本－品質前緣上的模型，只是多了選錯的機會。

前三種，作者認為是標準評估方式自己獎勵出來的。以實際成本計價時，把答案短的題目升級最便宜；最難的題目兩個模型都答錯，升級也拿不到分數。所以只看成本－準確率前緣，會鼓勵路由器避開最難的題、挑短答案的題升級。作者提出的修正之一是改用每個模型的平均單價計價，不用每題的實際花費。

這份評測的條件也要記住：全部是公開基準（公開基準會過期、也可能被訓練資料污染，見 [CS224N 第 11 堂](/posts/ai/2026-08-22-cs224n-benchmark-evaluation)）、英文、單回合，每個模型對每題只生成一次，而且還沒經過同儕審查。它證明的是「這些路由器在這種流量上沒有贏過好的隨機基線」，不是「路由永遠沒用」。

### 同一批題目跑兩次，結果就會變

[Most of the LLM Routing Gap Is Task Type](https://arxiv.org/abs/2608.23023)（2026-08 預印本）讓 14 個模型回答 294 題（7 種任務 × 韓文、英文、印地文）。整個矩陣用 temperature 0、固定 seed 原封不動跑了兩次。4,116 個「模型 × 題目」組合裡，有 5.37% 兩次的評分不同。

同一份研究還發現，只算兩次都答對的情況，最佳單一模型答錯、但有其他模型答對的題目只有 29 題；事先按任務類型固定指派一個模型，就補回其中 21 題。作者自承所有數字都在同一批 294 題上擬合和評分，沒有保留測試集，所以 21／29 是樂觀的上限。這兩個數字放在一起的意思是：路由器宣稱的小幅勝出，可能比重跑一次的雜訊還小。

### 廠商自己也這麼說

OpenRouter 在 2026-11-06 推出新版 Auto 的[公告](https://openrouter.ai/blog/announcements/auto-and-auto-code-routers/)寫，市面上沒有任何路由器能在成本－品質曲線的每一點都勝過最好的單一前沿模型（「no router on the market beats the single best frontier model at every point on the cost and quality curve」）；同一篇也建議，如果已經知道哪個模型最適合你的工作，就繼續用它（「If you know the model that works best for your specific work, keep using it」）。[GitHub](https://blog.github.com/ai-and-ml/copilot-fusion-1-among-coding-agents-at-one-third-the-cost/) 在 Copilot Fusion 的文章裡寫，多回合對話任務上沒有任何多模型工作流贏過最好的單一模型。

## 贏多少才算贏

前面的評測都用信賴區間判斷「顯著」。自己評估時要回答同一個問題：路由器和基線的差距，是真的，還是換一批題目、重跑一次就會消失？這裡只講為什麼要做和一個算例，完整做法在站上的[嚴謹比較 agent 前後差異篇](/posts/ai/2026-06-04-agent-change-rigorous-evaluation)。

### 為什麼要配對

四組都在同一批題目上跑，所以比較的單位是「同一題、兩組的差」。有些題目大家都答對，有些大家都答錯，這些題目對差值沒有貢獻；配對的比較只看兩組結果不同的題目，題目本身難易造成的變動就被抵銷掉了。

**配對 bootstrap** 是最直接的算法。從評估集裡有放回地抽出同樣數量的題目（一題可能被抽到兩次，有的沒抽到），在這批題目上重算「路由器 − 基線」。重複幾千次，取第 2.5 與第 97.5 百分位，就是 95% 信賴區間。每次重抽，四組都用同一批題目，這就是「配對」。

### 一個算例

文件問答流量抽 500 題，L 和路由器都跑一遍：

- 兩邊都答對 410 題、都答錯 55 題。
- 路由器對、L 錯 15 題；L 對、路由器錯 20 題。
- 所以 L 答對 430 題（86%），路由器 425 題（85%），差 −1.0 個百分點。

配對的 95% 信賴區間約是 −3.3 到 +1.3 個百分點（用常態近似算，也就是 Misguided 用的配對 Wald 區間；對這組資料做 1 萬次配對 bootstrap 得到 −3.4 到 +1.4）。如果把兩組當成獨立樣本、不配對，區間會寬到約 ±4.4 個百分點，幾乎是兩倍。

### 非劣界：跑之前先決定能讓多少

這個區間告訴你差距可能落在哪，但「掉 1 點能不能接受」是另一個問題，要在跑評估之前決定，寫成一個數字，叫**非劣界**。例如團隊決定：路由器能省 30% 以上成本時，準確率最多可以比 L 低 2 個百分點。

判斷規則是看區間的下端：

- 下端高於 −2：可以宣稱「不比 L 差超過 2 點」。
- 下端低於 −2：還不能這樣宣稱，即使點估計只差 1 點。

上面的算例下端是 −3.3，所以 500 題還不夠。以同樣的不一致比例（7% 的題目兩邊結果不同）粗估，要把區間收窄到下端剛好在 −2，大約需要 2,700 題。這是假設真實差值就是 −1 點、下端的期望值剛好落在 −2 的題數，實際過關的機率只有一半左右；要有八成把握，約需 5,500 題。先定界、再看資料，是為了避免看到結果才回頭找一個剛好會過的界。

### 先量雜訊

5.37% 的重跑變動提醒一件事：同一個模型跑兩次，本身就會有一些題目結果不同。正式比較之前，先把固定用 L 那組原封不動跑兩次（A/A 對照），看兩次的差和區間有多大。如果路由器贏 L 的幅度和 A/A 的差差不多，就不能算贏。

## 貫穿例子：同一週流量、四組、一張圖

團隊在 order 2 做了規則加語意的路由器，現在要決定能不能全面上線。為了讓四組都只用兩個模型，這裡先把它簡化成 S/L 兩檔：翻譯走 S；文件問答裡退款與帳單類走 L，其餘走 S。要把 M 也放進來，就讓 S、M、L 都答每一題，基線改成三個模型的 Zero router，指標改用 AIQ。

1. **抽樣。** 從同一週的真實流量抽題，翻譯和文件問答各抽幾百題，去識別化後凍結成評估集。同一週、同一批，是為了讓四組面對同一個分布。
2. **四組都跑同一批題目。** 每題都讓 S 和 L 各答一次，就同時有了固定 S、固定 L 兩組。路由器組直接取它選的那個模型的結果；S/L 隨機組把 S 和 L 的結果按同成本的 p 加權平均，不必真的擲骰子（Misguided 的隨機基線也是這樣算）。
3. **同一個成功定義。** 每題好不好由同一套標準判定：翻譯由懂兩種語言的人標可用／不可用，文件問答由熟悉產品的人標對錯，評分的人不知道答案來自哪一組。用 LLM 當評審時，先照 order 4 的方法量過它和人工的一致率。
4. **按子群看。** 除了整體，再分流量類型、語言（繁中與英文）和高風險類別（退款、帳單）各算一次。整體非劣、但退款類掉 5 點，對客服來說可能就不能接受。子群樣本少，區間會很寬，看方向就好，不要用子群的點估計做決定。
5. **事先寫好判斷規則。** 例如：路由器要同時做到「不比固定 L 差超過 2 點」以及「區間下端高於同成本隨機」。
6. **畫在同一張圖上。** S、L 兩個點，連成一條隨機基線，路由器一個點，加上它和各基線品質差的信賴區間。

可能的結果有三種：

- **路由器在隨機線上方，也在非劣界內**：可以進入 order 7 要講的線上驗證。
- **路由器和隨機分不出差別**：與其維護一套規則，不如直接用同樣比例的隨機分流，或把 M 加進評估，看固定用 M 是否更划算。規則少一份，出錯的地方也少一處。
- **路由器顯著低於隨機**：它挑錯的方向比擲骰子還系統性，回頭看它是不是依題目來源分流、或把短答案的題目升級。

coding agent 修 bug 的流量不適合直接放進這份評估。它是多回合、會改檔案的任務，離線重播要在沙箱裡跑完整個 session，再用測試判斷成功；而且中途換模型還有快取與推理狀態的代價，這是下一篇的主題。

## 自我檢查

問題：一個路由器的結果是「準確率比固定用 L 低 1 點、成本省 40%，兩次重跑的配對分數有 5% 變動」。能不能宣稱它划算？

答案：不能直接宣稱。至少還缺三件事：

- **基線**：要和同成本的兩模型隨機比。成本省 40%，就和「60% 成本的 S/L 隨機」比；隨機挑也會省錢，路由器要在這條線上方才算挑得好。
- **變動幅度**：5% 的配對分數會在重跑時改變，1 點的落差可能就在雜訊裡。要算「路由器 − 基線」的配對信賴區間，並先做 A/A 重跑量出雜訊有多大。
- **事先定的門檻**：1 點能不能接受，要看跑之前定的非劣界。界是 2 點時，要信賴區間的下端高於 −2 才能宣稱；界是 0.5 點時，1 點的點估計就已經超過了。

判準：基線、變動幅度、事先定的門檻，三件都要有。

## 下一步：換到多回合

這一篇的所有證據都來自單回合：一題進來、一個模型回答。Misguided 的作者也在限制段寫明，他們只評單回合，而且在多回合裡逐輪套用這種路由，會因為 KV 快取而吃虧，因為換模型不是免費的。[order 6](/posts/ai/2026-12-19-llm-auto-model-multi-turn-switching) 接著處理這件事：agent 長對話中每輪重新選模，快取、推理狀態和工具呼叫各會發生什麼，以及什麼時候才值得換。

## 附錄：最小離線評估腳本

下面的腳本把四組比較做成一個指令。它讀進題目與兩個模型的結果，算出固定 S、固定 L、同成本 S/L 隨機、規則路由器四組的成本與品質；再用配對 bootstrap 算差值的 95% 信賴區間，最後依非劣界給出判斷。只用 Python 標準函式庫。這份腳本沒有實際執行過，請先用小檔案試跑、對過一兩個數字再用。

**輸入格式**（JSON Lines，每行一筆）：

- `queries.jsonl`：`{"qid": "q001", "segment": "docs_qa", "lang": "zh-TW", "risk": "high", "text": "上個月升級又降級，帳單為什麼多收？"}`
- `outcomes.jsonl`：`{"qid": "q001", "model": "S", "score": 1, "cost": 0.00042}`

`risk` 標高風險類別（例如退款、帳單標 `high`），沒有就省略。每一題都要有 S 和 L 各一筆結果：`score` 是 0／1 或 0 到 1 的分數，`cost` 是那次呼叫的實際花費（美元）。路由規則寫在 `route()`，換成你自己的。

```python
#!/usr/bin/env python3
"""最小離線路由評估：固定 S、固定 L、同成本 S/L 隨機、規則路由器四組。

用法：python3 eval_router.py --queries queries.jsonl --outcomes outcomes.jsonl --margin 2
"""
import argparse
import json
import random
from collections import defaultdict


def load_jsonl(path):
    with open(path, encoding="utf-8") as f:
        return [json.loads(line) for line in f if line.strip()]


def route(q):
    """規則路由器：回傳 "S" 或 "L"。換成你自己的規則。"""
    if q.get("segment") == "translate":
        return "S"
    if any(k in q.get("text", "") for k in ("退款", "帳單", "refund", "invoice")):
        return "L"
    return "S"


def point(items, idx):
    """在題目集合 idx 上算四組的平均品質與成本。"""
    n = len(idx)

    def avg(arm, k):
        return sum(items[i][arm][k] for i in idx) / n

    q_s, c_s = avg("S", 0), avg("S", 1)
    q_l, c_l = avg("L", 0), avg("L", 1)
    q_r, c_r = avg("R", 0), avg("R", 1)
    # 同成本隨機：選 p 讓 (1-p)*c_s + p*c_l 等於路由器的平均成本，品質取期望值
    p = (c_r - c_s) / (c_l - c_s) if abs(c_l - c_s) > 1e-12 else 0.0
    p_used = min(max(p, 0.0), 1.0)
    q_rand = (1 - p_used) * q_s + p_used * q_l
    c_rand = (1 - p_used) * c_s + p_used * c_l
    return {"S": (q_s, c_s), "L": (q_l, c_l), "Random": (q_rand, c_rand),
            "Router": (q_r, c_r), "p": p}


def diffs(pt):
    q_r = pt["Router"][0]
    return {"Router − Random": q_r - pt["Random"][0],
            "Router − L": q_r - pt["L"][0],
            "Router − S": q_r - pt["S"][0]}


def paired_bootstrap(items, idx, n_boot, rng):
    """有放回地重抽題目；四組每次都用同一批題目（配對），回傳 95% 百分位區間。"""
    samples = defaultdict(list)
    n = len(idx)
    for _ in range(n_boot):
        resample = [idx[rng.randrange(n)] for _ in range(n)]
        for k, v in diffs(point(items, resample)).items():
            samples[k].append(v)
    ci = {}
    for k, v in samples.items():
        v.sort()
        ci[k] = (v[int(0.025 * n_boot)], v[int(0.975 * n_boot) - 1])
    return ci


def report(title, items, idx, n_boot, rng, margin):
    print(f"\n## {title}（n = {len(idx)}）")
    if len(idx) < 100:
        print("  題數少於 100，區間會很寬，只看方向")
    pt = point(items, idx)
    p_ok = 0 <= pt["p"] <= 1
    if not p_ok:
        print(f"  路由器的成本不在 S 與 L 之間（p = {pt['p']:.2f}），同成本隨機基線不成立")
    for arm in ("S", "L", "Random", "Router"):
        q, c = pt[arm]
        print(f"  {arm:<7} 品質 {q * 100:5.1f}%   成本 ${c * 1000:8.2f}／千題")
    ci = paired_bootstrap(items, idx, n_boot, rng)
    for k, est in diffs(pt).items():
        lo, hi = ci[k]
        print(f"  {k:<16} {est * 100:+5.1f} 點  95% 區間 [{lo * 100:+5.1f}, {hi * 100:+5.1f}]")
    lo_l = ci["Router − L"][0]
    lo_rand = ci["Router − Random"][0]
    print(f"  不比 L 差超過 {margin} 點：{'是' if lo_l > -margin / 100 else '還不能宣稱'}")
    if p_ok:
        print(f"  勝過同成本隨機：{'是' if lo_rand > 0 else '還不能宣稱'}")


def main():
    ap = argparse.ArgumentParser(description="最小離線路由評估")
    ap.add_argument("--queries", required=True)
    ap.add_argument("--outcomes", required=True)
    ap.add_argument("--margin", type=float, default=2.0, help="非劣界（百分點），跑之前先定")
    ap.add_argument("--bootstrap", type=int, default=2000)
    ap.add_argument("--seed", type=int, default=0)
    args = ap.parse_args()
    if args.bootstrap < 1:
        ap.error("--bootstrap 至少要 1")

    results = defaultdict(dict)
    for o in load_jsonl(args.outcomes):
        if o["model"] in results[o["qid"]]:
            raise SystemExit(f"{o['qid']} 的 {o['model']} 有兩筆結果；A/A 重跑請分成兩個檔案各跑一次")
        results[o["qid"]][o["model"]] = (float(o["score"]), float(o["cost"]))

    items, skipped = [], 0
    for q in load_jsonl(args.queries):
        r = results.get(q["qid"], {})
        if "S" not in r or "L" not in r:
            skipped += 1
            continue
        items.append({"q": q, "S": r["S"], "L": r["L"], "R": r[route(q)]})
    if skipped:
        print(f"略過 {skipped} 題：S 或 L 沒有結果（略過的題目如果偏難或偏長，結果會有偏差）")
    if not items:
        raise SystemExit("沒有可評估的題目")

    rng = random.Random(args.seed)
    report("全部", items, list(range(len(items))), args.bootstrap, rng, args.margin)
    for key in ("segment", "lang", "risk"):
        groups = defaultdict(list)
        for i, it in enumerate(items):
            groups[it["q"].get(key, "?")].append(i)
        for g, idx in sorted(groups.items()):
            report(f"{key} = {g}", items, idx, args.bootstrap, rng, args.margin)


if __name__ == "__main__":
    main()
```

幾個設計上的選擇：

- **隨機組用期望值，不真的擲骰子。** 每題的隨機組品質是 S 與 L 結果的 p 加權平均，省掉抽樣帶來的額外雜訊。
- **每次重抽都重算 p。** 同成本是在每一批重抽的題目上各自對齊，區間才包含「成本對齊」本身的不確定性。
- **子群各自對齊成本。** 分流量類型、語言、風險類別算的時候，隨機基線用該子群自己的 p。
- **兩個模型都要跑過每一題。** 這是隨機基線和路由器反事實結果的前提；成本是一次性的離線花費。題目很多時，可以先抽樣到幾百題再擴大。

## 參考資料

- [Wang et al. — Dynamic LLM Routers are Often Misguided](https://arxiv.org/abs/2610.02762)（arXiv 2610.02762 v1，2026-10-02；預印本；§3–§8、Table 1、Table 4–6、附錄 A）
- [Lee — Most of the LLM Routing Gap Is Task Type](https://arxiv.org/abs/2608.23023)（arXiv 2608.23023 v2，2026-08-25；預印本；摘要、§1、§7）
- [Hu et al. — RouterBench: A Benchmark for Multi-LLM Routing System](https://arxiv.org/abs/2403.12031)（arXiv 2403.12031 v2，2024-03-28；§3、§5）
- [Li et al. — LLMRouterBench: A Massive Benchmark and Unified Framework for LLM Routing](https://arxiv.org/abs/2601.07206)（arXiv 2601.07206 v1，2026-01-12；§3.4、§4、附錄 B）
- [Ong et al. — RouteLLM: Learning to Route LLMs with Preference Data](https://arxiv.org/abs/2406.18665)（arXiv 2406.18665 v4；§4、Table 1）
- [Huang et al. — RouterEval: A Comprehensive Benchmark for Routing LLMs to Explore Model-level Scaling Up in LLMs](https://arxiv.org/abs/2503.10657)（arXiv 2503.10657 v2；§3、§5）
- [Li — Rethinking Predictive Modeling for LLM Routing: When Simple kNN Beats Complex Learned Routers](https://arxiv.org/abs/2505.12601)（arXiv 2505.12601 v2，2026-05-14；Table 2）
- [Erol et al. — Cost-of-Pass: An Economic Framework for Evaluating Language Models](https://arxiv.org/abs/2504.13359)（arXiv 2504.13359 v2；§2）
- [Chen et al. — Do NOT Think That Much for 2+3=? On the Overthinking of o1-Like LLMs](https://arxiv.org/abs/2412.21187)（arXiv 2412.21187 v2，2025-02-01；§2、Table 1）
- [OpenRouter — Introducing the New Auto and Auto Code Routers](https://openrouter.ai/blog/announcements/auto-and-auto-code-routers/)（2026-11-06）
- [GitHub Blog — Copilot Fusion: #1 among coding agents, at one-third the cost](https://blog.github.com/ai-and-ml/copilot-fusion-1-among-coding-agents-at-one-third-the-cost/)（2026-12-07；廠商自述）
- [Python 文件 — random](https://docs.python.org/3/library/random.html)、[argparse](https://docs.python.org/3/library/argparse.html)
- 站內：[調整 agent 之後怎麼嚴謹比較前後差異](/posts/ai/2026-06-04-agent-change-rigorous-evaluation)、[Benchmark 與 LLM 評估為什麼會過期（CS224N 第 11 堂）](/posts/ai/2026-08-22-cs224n-benchmark-evaluation)、[讓 agent 便宜又快（CS2680 第 8 堂）](/posts/ai/2026-10-21-cs2680-lecture-08-cost-latency-harness)、[Agent 的資源理性](/posts/ai/2026-06-04-agent-resource-rational-decisions)、本系列 [order 0](/posts/ai/2026-12-14-llm-auto-model-routing-overview)、[order 1](/posts/ai/2026-12-14-llm-auto-model-products)、[order 2](/posts/ai/2026-12-15-llm-auto-model-rule-semantic-routing)、[order 3](/posts/ai/2026-12-16-llm-auto-model-learned-routing)、[order 4](/posts/ai/2026-12-17-llm-auto-model-cascade)

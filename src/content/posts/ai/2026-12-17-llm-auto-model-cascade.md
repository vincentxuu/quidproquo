---
title: "級聯什麼時候划算：先讓便宜模型答、驗證器錯誤率與升級成本"
date: 2026-12-17
category: ai
type: deep-dive
tags: [llm-routing, model-routing, llm-as-a-judge, benchmark, cost-optimization, copilot-fusion]
lang: zh-TW
tldr: "級聯先讓便宜模型答，驗證器不接受才升級到強模型；被升級的請求付兩次錢、等兩次。強弱單價比 20:1、驗證成本約等於一次小模型呼叫、升級率 30% 時，期望成本是全用強模型的 40%，但品質由驗證器決定：RouterBench 的模擬裡，驗證器錯誤率在 0.1 以內才明顯勝出，超過 0.2 就快速變差。有單元測試、JSON schema 這類客觀驗證器的任務才優先考慮級聯。"
description: "LLM 級聯（cascade）的成本結構與適用條件：FrugalGPT 的打分器與門檻、98% 省幅只出現在一個資料集，AutoMix 用同一個小模型自驗證與 POMDP 判斷「哪個模型都解不了就別升級」，RouterBench 的驗證器錯誤率門檻，Cascade Routing 與 conformal cascade 的近年證據，以及 Copilot Fusion 的 cascade 怎麼評分、丟棄草稿時檔案不會還原。"
draft: false
series:
  name: "AI Auto Model——自動選模與 LLM 路由"
  order: 4
---

> :globe: [English version](/posts/ai/2026-12-17-llm-auto-model-cascade-en)

級聯（cascade）的做法是：每個請求先交給便宜模型回答，再由一個驗證器檢查答案。驗證器接受就直接回傳，不接受才把請求升級給強模型。它划不划算取決於兩個數字。第一個是**升級率**：被升級的請求要付便宜模型和強模型兩次錢，也要等兩次。第二個是**驗證器的錯誤率**：驗證器放過一個錯答案，使用者就拿到錯答案，而且系統不會知道。

第一個數字通常不難過關。強弱單價比 20:1、驗證成本約等於一次便宜模型呼叫時，升級率要高到 90% 才會比全用強模型貴。難的是第二個。[RouterBench](https://arxiv.org/abs/2403.12031) 用模擬的驗證器量過：錯誤率在 0.1 以內，級聯明顯勝過任何單一模型；錯誤率超過 0.2，表現就快速變差。所以級聯最適合有客觀驗證器的任務，例如程式有單元測試、輸出要符合 JSON schema。只能靠另一個 LLM 打分的任務，要先量過評審有多準。

[order 3](/posts/ai/2026-12-16-llm-auto-model-learned-routing) 的學習式路由在呼叫模型之前就做決定，靠的是「這一題像不像訓練資料裡強模型會贏的題目」，預測錯了沒有補救。級聯換一個時間點做決定：看著便宜模型實際寫出來的答案再判斷。這一篇回答兩個問題。什麼時候「先生成再驗證」比「事先預測」划算？驗證器多不準就開始賠？讀完你應該能估算自己任務的升級率與驗證器錯誤率，判斷級聯會不會比直接預測或固定用強模型便宜。

範例沿用 [order 0](/posts/ai/2026-12-14-llm-auto-model-routing-overview) 的情境：小型 SaaS 團隊的 AI 助理，模型池有便宜快速的 S、中階的 M、前沿推理的 L，流量分短翻譯、產品文件問答、coding agent 修 bug 三種。

## 級聯的三個零件

一個級聯由三樣東西組成：

1. **模型鏈**：由便宜到貴排好的模型，例如 S → L，或 S → M → L。
2. **驗證器**：讀進問題和答案，輸出「這個答案可不可靠」。可以是訓練過的小分類器、模型自己檢查自己、另一個 LLM 當評審，或程式化的檢查（測試、schema、規則）。
3. **升級規則**：驗證器的分數過門檻就接受，否則往鏈的下一個模型送。

和 order 2、order 3 的路由比，差別只在決策的時間點。路由在呼叫前看問題，猜哪個模型答得好；級聯在呼叫後看答案，判斷這個答案夠不夠好。[Cascade Routing](https://arxiv.org/abs/2410.10347)（ICML 2025）把這兩種判斷分別叫「事前品質估計」與「事後品質估計」。論文的結論是：路由靠事前估計準，級聯靠事後估計準；事後估計提供的資訊沒有明顯多於事前估計時，級聯多付的那次呼叫換不到更好的決策。

事後估計比事前準，聽起來理所當然：看到答案總比只看到題目多一點資訊。問題在於「多一點」夠不夠付那一次多出來的呼叫。

## 帳怎麼算：被升級的請求付兩次

級聯每個請求的期望成本，可以拆成三段：

> 期望成本 ＝ 便宜模型一次 ＋ 驗證一次 ＋ 升級率 × 強模型一次

[AutoMix](https://arxiv.org/abs/2310.12963) 的論文就是這樣記帳的，而且它的驗證器是同一個小模型，驗證成本直接設成等於一次小模型呼叫。

用貫穿情境的數字算一次。以 S 一次呼叫為 1 單位，L 是 20 單位，驗證也算 1 單位，升級率 30%：

- **級聯**：1 ＋ 1 ＋ 0.3 × 20 ＝ 8 單位，是全用 L（20 單位）的 40%。
- **事先預測、同樣送 30% 給 L 的路由器**：0.7 × 1 ＋ 0.3 × 20 ＝ 6.7 單位，是全用 L 的 33.5%。

兩者差的 1.3 單位，就是「看著答案做決定」的價錢：被升級的那 30% 多付了一次 S，加上每一題都要付的驗證。要判斷值不值得，用同樣的錢比：8 單位的預算如果交給路由器，它可以送 (8 − 1) ÷ 19 ≈ 37% 的請求給 L。所以真正的問題是「驗證器挑出的 30%，有沒有比路由器挑的 37% 更準」。挑得更準，級聯才划算。

延遲的帳更直接。被接受的請求要等 S 加驗證；被升級的請求要依序等 S、驗證、L，三段疊起來。對話介面裡，這 30% 的使用者會明顯感覺到變慢。[Copilot Fusion 的文件](https://docs.github.com/en/copilot/concepts/models/copilot-fusion)也直接寫：cascade 和 critique 模式「take longer because they include model calls for review」。

最後一個常被漏掉的成本：每個請求都先付了 S。如果 S 在某類請求上幾乎都過不了驗證，級聯在那類請求上就比直接用 L 更貴。後面的 conformal cascade 研究就碰到這種情況。

## FrugalGPT：98% 只在一個資料集

[FrugalGPT](https://arxiv.org/abs/2305.05176)（Stanford，2023）是 LLM 級聯最常被引用的起點。它的驗證器是一個 DistilBERT 迴歸模型，讀進問題和答案，輸出 0 到 1 的可靠度分數。這個打分器要用標註資料訓練：知道每一題的正確答案，才能教它分辨答案對錯。模型鏈和每一層的門檻也從資料學出來，在預算限制下讓整體準確率最高。

論文的 HEADLINES 例子可以看出它學到什麼：預算訂在 GPT-4 成本的五分之一，學出的鏈是 GPT-J → J1-L → GPT-4。GPT-J 的答案分數高於 0.96 才接受，否則問 J1-L；J1-L 的答案分數高於 0.37 就接受，否則才問 GPT-4。

摘要裡最常被轉述的一句是「最多省 98% 成本、同時追平 GPT-4」。這個 98% 是真的，但只出現在一個資料集上：

```diagram
title: 追平最佳單一模型時，FrugalGPT 省下的成本：98.3% 只在一個資料集
desc: HEADLINES 金價新聞分類省 98.3%；OVERRULING 法律判決分類省 73.3%；COQA 閱讀理解問答省 59.2%，而且 COQA 的最佳單一模型是 GPT-3 不是 GPT-4。
caption: 數字出處：FrugalGPT arXiv 2305.05176 Table 3。成本節省＝1 − FrugalGPT 達到同樣準確率的成本 ÷ 最佳單一模型的成本，API 價格取自 2023 年 3 月。換算：長條從 x = 24 起，每 1% 寬 3.4（長條右端 x = 24 + 3.4 × 節省%）。
---
<svg viewBox="0 0 440 300">
  <text class="dg-sub" x="32" y="28" dominant-baseline="central">成本節省（%）</text>

  <g class="dg-c-muted">
    <rect class="dg-bar dg-bar--soft" x="24" y="148" width="249.2" height="28"/>
    <rect class="dg-bar dg-bar--soft" x="24" y="220" width="201.3" height="28"/>
  </g>
  <rect class="dg-bar dg-c-accent" x="24" y="76" width="334.2" height="28"/>
  <line class="dg-axis" x1="24" y1="72" x2="24" y2="252"/>
  <line class="dg-axis" x1="24" y1="252" x2="364" y2="252"/>

  <text class="dg-label dg-text--accent" x="366.2" y="90" dominant-baseline="central">98.3%</text>
  <text class="dg-sub" x="281.2" y="162" dominant-baseline="central">73.3%</text>
  <text class="dg-sub" x="233.3" y="234" dominant-baseline="central">59.2%</text>

  <text class="dg-label dg-text--accent" x="32" y="64" dominant-baseline="central">HEADLINES</text>
  <text class="dg-sub" x="136" y="64" dominant-baseline="central">金價新聞分類・對照 GPT-4</text>
  <text class="dg-label" x="32" y="136" dominant-baseline="central">OVERRULING</text>
  <text class="dg-sub" x="136" y="136" dominant-baseline="central">法律判決分類・對照 GPT-4</text>
  <text class="dg-label" x="32" y="208" dominant-baseline="central">COQA</text>
  <text class="dg-sub" x="136" y="208" dominant-baseline="central">閱讀理解問答・對照 GPT-3</text>

  <text class="dg-sub" x="24" y="272" text-anchor="middle" dominant-baseline="central">0</text>
  <text class="dg-sub" x="194" y="272" text-anchor="middle" dominant-baseline="central">50%</text>
  <text class="dg-sub" x="364" y="272" text-anchor="middle" dominant-baseline="central">100%</text>
</svg>
```

讀這張圖要注意三件事：

- **最高那根是最簡單的任務。** HEADLINES 是讀一則金融新聞標題，判斷金價漲、跌、持平或無關，四選一。便宜模型在這種題目上本來就答得不錯，打分器很容易給高分，幾乎所有題目都停在第一層。
- **對照組不一樣。** COQA 的最佳單一模型是 GPT-3，所以它的 59.2% 是「相對 GPT-3」省的，和前兩根「相對 GPT-4」不能直接比大小。
- **價格是 2023 年 3 月的。** 表上的模型多半已經下架，強弱價差也和現在不同。能帶走的是資料集之間的落差：同樣對照 GPT-4、同樣是分類題，HEADLINES 和 OVERRULING 就差了 25 個百分點。

作者在論文裡也寫了兩個限制。第一，打分器要用和實際流量同分布的標註資料訓練，order 3 講的「換一批流量就失準」在這裡一樣成立。第二，他們觀察到一種失敗：鏈上每個模型都給出同一個答案，但打分器對前面的答案沒把握。結果整條鏈都問了一遍，錢全付了，答案卻沒變。作者說怎麼避免這種情況仍是開放問題。

## AutoMix：讓小模型自己驗證

FrugalGPT 的打分器要另外訓練。AutoMix（NeurIPS 2024，IIT Delhi、CMU 與 Google 等）換一個做法：**驗證器就是小模型自己。**

它的自驗證把問題改寫成「這個答案有沒有被上下文支持」。做法是把原本的文件或對話紀錄，連同小模型的答案一起丟回小模型，用固定的 few-shot 提示問它對不對。取樣 8 次，「認為正確」的比例就是信心。這不需要訓練，但有一個前提：題目要附上下文可以對照。論文只在閱讀理解與對話推理這類任務上測試，限制段也明寫，這個設計不包含事實問答和常識推理。沒有上下文可對照，小模型只能憑自己的知識檢查自己，自驗證就不可靠。

自驗證的信心很吵，所以 AutoMix 在後面加了一個 POMDP 路由器（部分可觀察的馬可夫決策過程）。直覺上，它把信心當成「題目難度」的模糊觀測，在訓練資料上學出三類題目：

- **小模型就答得好的**：接受小模型的答案。
- **只有大模型答得好的**：升級。
- **哪個模型都答不好的**：不升級，直接回傳小模型的答案，省下那一次大模型呼叫。

第三類是門檻式級聯做不到的。門檻只會說「信心低就升級」，但有些題目信心低，是因為題目本身就答不出來，例如上下文根本沒有答案。這時升級只是多付一次錢。論文舉的例子是 qasper 資料集：信心最低的那群題目，POMDP 選擇不升級。這個策略可以離線算成一張查表，推論時每題不到 1 毫秒。

AutoMix 的成本假設也值得看一眼。驗證要取樣 8 次，作者卻只算一次呼叫的成本，理由是這些任務的上下文很長、答案很短，主要成本在讀上下文。你的任務如果答案很長，驗證就不只一單位。

## 驗證器多不準就開始賠

前面兩篇論文都假設驗證器有一定準度。RouterBench（2024）反過來問：驗證器有多準，級聯才有用？

它的做法是模擬。先給驗證器「完美的知識」，讓它知道每個答案的真實分數。再加入錯誤率 ε：驗證器有 ε 的機率把判斷翻過來，該接受的拒絕、該拒絕的接受。在 MMLU、MBPP、GSM8K 上的結果：

- ε 在 0.1 以內：級聯明顯勝過每一個單一模型，也勝過 Zero router（單一模型之間按機率混合的基線，order 5 會正式介紹）。
- ε 超過 0.2：表現快速變差。

作者也提醒，這是「模擬的上限」，在某些真實任務上，要把錯誤率壓到夠低可能很難。還有一點是這個模擬沒涵蓋的：真實驗證器的錯誤多半不對稱，也和題目難度有關，越難的題越容易判錯。

兩種錯誤的代價不一樣，值得分開看。用貫穿情境算一次：假設 S 的答案有 70% 是好的，完美的驗證器會剛好升級另外 30%。照 RouterBench 的方式加入 ε ＝ 0.2：

- **錯殺**（好答案被拒絕）：70% × 0.2 ＝ 14% 的請求白白升級。原本該升級的 30% 裡有 6% 被放過（見下一點），所以升級率是 30 − 6 ＋ 14 ＝ 38%，成本從全用 L 的 40% 變成 48%。這筆錢看得到。
- **放過**（壞答案被接受）：30% × 0.2 ＝ 6% 的請求，使用者拿到 S 的錯答案，系統卻記錄成「驗證通過」。這個看不到。

成本只多了幾個百分點，品質的損失卻不會出現在任何帳單或錯誤率上。order 8 會再回到這種「錯誤率看不到」的失效。

驗證器是另一個 LLM 時，它還有自己的偏誤：偏好比較長的答案、偏好自己同系列模型寫的答案。這些偏誤會讓錯誤集中在特定類型的題目上，不是 RouterBench 模擬的均勻錯誤。站上的 [Self-Reflection 與 LLM-as-Judge 篇](/posts/ai/2026-03-12-self-reflection-llm-as-judge)整理過評審模型的盲點。

## 近年證據：先看驗證器準不準，再決定要不要級聯

2025 年後的兩篇研究，把「驗證器品質決定一切」講得更精確。

**Cascade Routing（ICML 2025，ETH Zurich）** 推導了路由與級聯各自的最佳策略，再把兩者合併成「cascade routing」。合併後，每一步都可以選下一個要跑的模型，不必照固定順序。實驗分兩種情況：

- **事後估計很準的任務**：SWE-Bench（修 GitHub issue），用標準答案附的測試案例判斷修補對不對。這裡單純的路由贏不了最簡單的基線，因為只看 issue 很難猜哪個模型修得好。能看結果再決定的方法明顯勝出，cascade routing 比各基線好最多 14%。
- **事後估計不準的任務**：選擇題與數學推理，用模型輸出的 log 機率估計品質。cascade routing 仍不輸任何基線，但領先幅度縮到最多 1.2%。

作者的結論是：品質估計器準不準，比用哪一種選模策略更重要。要注意的是，SWE-Bench 的實驗假設手上有標準答案附的測試；你自己的專案測試覆蓋不完整時，事後估計就沒那麼準。

**Conformal Cascade（2026 年 7 月預印本）** 處理門檻怎麼定。一般級聯的門檻（信心超過 0.8 就接受）和錯誤率之間沒有對應關係，換一組模型或一種題目就要重新掃。這篇改用 conformal prediction：拿一批有標準答案的校準資料，把「最多允許多少錯」直接換成門檻。小模型取樣 16 次，若校準後只剩一個候選答案就接受，有兩個以上就升級。在 18 個選擇題基準上，72 組模型與基準的組合裡，有 49 組比調得最好的啟發式門檻更準、6 組平手、17 組較差。這個比較裡兩種方法都是在測試集上挑最好的設定，所以 49／72 是方法上限的比較，不是部署時的勝率。

它的條件也寫得很清楚，正好是讀者自己做級聯時會卡住的地方：

- 答案要是有限選項（選擇題、可抽出的短答案），開放式生成要另外處理。
- 校準資料要和實際流量同分布，作者建議至少 200 筆；流量分布改變就要重新校準。
- 保證是整體平均的錯誤率，不保證每一類題目、每一群使用者都達標。
- **小模型的接受率要高過單價比的倒數才划算。** 他們的強弱成本比是 2.7，所以小模型至少要自行接受約 37% 的題目。Phi 小模型在一個考試基準上一題都沒接受，級聯把每題都升級，等於白付了每一題的小模型費用。作者建議：校準時接受率低於這條線，就直接改用強模型。

這篇還沒經過同儕審查，數字只用來說明條件，不當成效果保證。

## Copilot Fusion 的 cascade：產品怎麼做

[order 1](/posts/ai/2026-12-14-llm-auto-model-products) 提過 GitHub 的 Copilot Fusion。它有三種執行模式：Single（一個模型做完）、Cascade、Critique（一個模型起草、其他模型平行批評、再由原模型修訂，不在這個系列的範圍）。依 [GitHub 2026-12-07 的部落格](https://blog.github.com/ai-and-ml/copilot-fusion-1-among-coding-agents-at-one-third-the-cost/)與官方文件，它的 cascade 這樣運作：

- 一個較省的模型先做這一步。
- 一個**唯讀的評審**替結果打 1 到 5 分，3 分以上接受草稿。
- 低於 3 分，工作交給更強的模型修補。
- 計費是每個用到的模型各照標準費率算，沒有另外的 Fusion 費用；所以一次 cascade 被升級，就付兩個模型的錢。
- 不是每個檔位都會跑 cascade：文件寫 Fusion Standard 每個任務只選一個模型，Fusion High 與 Fusion Max 才會為一個任務用到多個模型。

文件的限制段有一句對 coding agent 特別重要：「If Copilot Fusion discards a draft, changes that the draft already made in your workspace, such as file edits, aren't undone automatically.」草稿被丟掉，草稿改過的檔案還在工作區。下一個模型是在一個已經被改過的專案上接手。

GitHub 在同一篇文章也寫了什麼時候不用 cascade。在長、多步驟、可驗證的終端機任務上，他們量到的最佳成本－品質設定都是多模型工作流；在多回合的對話任務上，沒有任何工作流贏過最好的單一模型。所以 Fusion 大多數回合跑 Single，只在「檢查會改變結果」的工作上用 cascade 和 critique。這是廠商自述的內部實驗，但和前面的研究指向同一件事：驗證器有沒有東西可以對，決定了級聯值不值得。

## 貫穿例子：三種流量各該不該級聯

**短翻譯、改寫語氣**：沒有客觀驗證器。翻得對不對、語氣合不合，只能請另一個模型當評審。要用級聯，先量評審的錯誤率：

1. 抽 100 則 S 的翻譯，請懂兩種語言的人標「可用／不可用」。
2. 讓評審對同樣 100 則打分，算它跟人工判斷不一致的比例，錯殺和放過分開算。
3. 放過率的分母是人工標「不可用」的那些（若 S 有七成可用，100 則裡大約只有 30 則），錯殺率的分母是標「可用」的那些。使用者實際拿到的錯翻譯比例＝不可用比例 × 放過率；錯殺率決定多付多少升級費。放過率只靠 30 則左右估，誤差比整體不一致率大得多，要更準就多抽。

如果不一致的比例壓不到 0.1 左右，翻譯流量不如照 order 2 的規則直接走 S，或整批走 M。100 則樣本分得出 0.05 和 0.3 這種大差別，分不出 0.1 和 0.15，小差距的判斷留到 order 5 的信賴區間。

**產品文件問答**：這是 AutoMix 的主場。答案應該被檢索到的文件支持，所以驗證可以做成「把文件段落和答案一起給 S，問答案有沒有被文件支持」。要注意它只檢查答案和檢索結果一致，不檢查檢索有沒有找對文件。order 3 的「匯出 CSV 一直失敗」那類題目，文件裡根本沒有答案，S 和 L 都只能請使用者補資料。這正是 AutoMix 說的「哪個模型都解不了」：該轉人工或請使用者補錯誤訊息，升級給 L 只是多付一次錢。

**coding agent 修 bug**：單元測試是現成的客觀驗證器，Cascade Routing 在 SWE-Bench 上的結果說明這種設定最適合級聯。但有兩件事要先處理：

- **草稿會改檔案。** S 的修補失敗時，工作區已經被改過。自己做級聯時，讓 S 在獨立的 git worktree 或沙箱裡改，測試過了才把改動套回主工作區；測試沒過就整個丟掉，L 從乾淨的狀態開始。用 Copilot Fusion 時，commit 前自己看一遍 diff。
- **測試要測得到這個 bug。** 測試覆蓋不到的修補，可能通過測試卻沒修好，這就是「放過」。修 bug 前先寫一個能重現 bug 的失敗測試，讓驗證器真的在檢查這次的問題。

## 自我檢查

問題：某個流量的升級率是 30%，強弱模型單價比 20:1，驗證成本約等於一次小模型呼叫。級聯的期望成本是全用強模型的幾成？品質靠什麼保證？

答案：

- **成本**：以小模型一次呼叫為 1 單位。級聯每題付小模型 1、驗證 1，再有 30% 的機率付強模型 20，期望是 1 ＋ 1 ＋ 0.3 × 20 ＝ 8 單位。全用強模型是 20 單位，8 ÷ 20 ＝ 40%。
- **品質**：靠驗證器的錯誤率。成本公式假設驗證器剛好挑出該升級的那 30%；它放過的壞答案會直接交給使用者，錯殺的好答案會把升級率推高。RouterBench 的模擬裡，錯誤率超過 0.2 時級聯就快速變差。

延伸：同樣條件下，升級率要到多少，級聯才會比全用強模型貴？2 ＋ 20r ＝ 20，r ＝ 90%。成本的損益兩平點很寬鬆，真正的門檻在驗證器。

判準：成本公式要算進第一次生成與每一題的驗證，不能只算升級那部分；只算「30% × 20」會得到 30%，低估了四分之一。

## 下一步：拿什麼當基線

到這裡，三條路線都講完了：order 2 不用資料的規則與語意路由、order 3 從偏好資料學勝率、這一篇先答再驗。每一篇都看到同一個模式：論文的數字很漂亮，換一個資料集、一批流量或一個驗證器，數字就變了。

[order 5](/posts/ai/2026-12-18-llm-auto-model-router-evaluation) 處理這件事：怎麼判斷一個路由器或級聯，真的比固定用一個模型、或在兩個選好的模型之間隨機挑更好？RouterBench 的 Zero router、配對成本的隨機基線、信賴區間，都會在那裡正式登場。級聯和路由放在同一張成本－品質圖上怎麼比，站上的 [Agent 的資源理性篇](/posts/ai/2026-06-04-agent-resource-rational-decisions)有一段概述。

## 參考資料

- [Chen, Zaharia & Zou — FrugalGPT: How to Use Large Language Models While Reducing Cost and Improving Performance](https://arxiv.org/abs/2305.05176)（arXiv 2305.05176 v1，2023-05-09；§3、§4、Table 1–3）
- [Aggarwal et al. — AutoMix: Automatically Mixing Language Models](https://arxiv.org/abs/2310.12963)（NeurIPS 2024；arXiv v5，2025-01-19；§4–§5、附錄 A–B）
- [Hu et al. — RouterBench: A Benchmark for Multi-LLM Routing System](https://arxiv.org/abs/2403.12031)（arXiv 2403.12031 v2，2024-03-28；§5.2–§5.3）
- [Dekoninck, Baader & Vechev — A Unified Approach to Routing and Cascading for LLMs](https://arxiv.org/abs/2410.10347)（ICML 2025；arXiv v6，2026-11-26；§3、§5）
- [Dou, Lian & Li — Conformal Cascade: Distribution-Free Accuracy Guarantees for Multi-Tier LLM Inference](https://arxiv.org/abs/2607.25018)（arXiv 2607.25018 v3，2026-07-31；預印本；§3、§5–§6）
- [GitHub Docs — About GitHub Copilot Fusion](https://docs.github.com/en/copilot/concepts/models/copilot-fusion)
- [GitHub Blog — Copilot Fusion: #1 among coding agents, at one-third the cost](https://blog.github.com/ai-and-ml/copilot-fusion-1-among-coding-agents-at-one-third-the-cost/)（2026-12-07；廠商自述）
- 站內：[Self-Reflection 與 LLM-as-Judge](/posts/ai/2026-03-12-self-reflection-llm-as-judge)、[Agent 的資源理性](/posts/ai/2026-06-04-agent-resource-rational-decisions)、本系列 [order 0](/posts/ai/2026-12-14-llm-auto-model-routing-overview)、[order 1](/posts/ai/2026-12-14-llm-auto-model-products)、[order 2](/posts/ai/2026-12-15-llm-auto-model-rule-semantic-routing)、[order 3](/posts/ai/2026-12-16-llm-auto-model-learned-routing)

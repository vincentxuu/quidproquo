---
title: "路由器上線後錯誤率看不到的失效：fallback 降質、重試放大與路由器被操弄"
date: 2026-12-21
category: ai
type: deep-dive
tags: [llm-routing, model-routing, fallback, retry, observability, ai-security, cost-optimization]
lang: zh-TW
tldr: "fallback 把失敗的請求交給較弱的模型、安全拒絕以 HTTP 200 回來、有人在提示前加一段字就把請求推到貴模型，這三種失效都不會讓錯誤率上升；要監控各模型服務占比、依原因分的 fallback 率、每請求嘗試次數與每個使用者的強模型占比。重試只在一層做，每請求最多 3 次再加每客戶端 10% 的重試比例上限，Google SRE Book 的算例裡，只限次數時最壞情況會漲到近 3 倍，加上比例上限後一般情況只漲到約 1.1 倍。"
description: "LLM 路由器全量之後的失效與對策：AgentCore 的 fallback 對呼叫端透明、每次嘗試都計費、串流開始後不能換；Anthropic 的安全拒絕回 HTTP 200、錯誤率不含它；429、5xx、400、403、拒絕與串流中斷各該重試、換模型還是停；SRE Book 與 AWS Builders' Library 的重試預算與 243 倍放大；circuit breaker 與 hedging 的適用條件；Rerouting LLM Routers 與 How Robust Are Router-LLMs? 的路由操弄實驗與防禦；附一份錯誤率看不到的監控清單，以及系列收尾。"
draft: false
series:
  name: "AI Auto Model——自動選模與 LLM 路由"
  order: 8
---

> :globe: [English version](/posts/ai/2026-12-21-llm-auto-model-silent-failures-en)

路由器全量之後，最常見的壞法不會讓錯誤率上升。首選模型逾時，gateway 把請求交給備援的較弱模型，使用者收到的是一個成功的回應；安全分類器拒絕回答，API 回的是 HTTP 200；有人在提示前面加一段特定的字，路由器就把原本該給便宜模型的題目送去最貴的模型，答案照樣正確。這三種情況在錯誤率上都看不出來，成本可能下降，也可能上升，品質卻已經變了。

要早點看到，監控的單位要從「請求有沒有成功」改成「誰回答的、試了幾次、為什麼換」：各模型的服務占比、依原因分開的 fallback 率、每個請求的嘗試次數、拒絕率，以及每個使用者被送到強模型的比例。重試和 fallback 則要設上限：只在一層重試，每個請求最多幾次，再加一個整體的重試比例上限。Google SRE Book 的算例裡，只限每請求 3 次時，最壞情況下過載期間的負載會漲到將近 3 倍；再加上每個客戶端重試不超過 10% 的比例上限，一般情況下只漲到約 1.1 倍。

[order 7](/posts/ai/2026-12-20-llm-auto-model-online-rollout) 的上線流程在推量的每一步證明品質沒有掉出界，最後一句留了一個欄位：決策日誌裡的 fallback。全量之後，路由器本身沒改，供應商、流量和使用者卻在變。日誌裡 fallback 率開始上升，代表選中的模型越來越常沒有回答，請求被交給另一個模型。這一篇回答：路由器上線後，哪些失效不會出現在錯誤率上？怎麼設計才能早點看到？讀完你應該能替自己的路由器列出一張「錯誤率看不到」的監控清單，並替重試與 fallback 設好上限。

範例沿用 [order 0](/posts/ai/2026-12-14-llm-auto-model-routing-overview) 的情境：小型 SaaS 團隊的 AI 助理，模型池有便宜快速的 S、中階的 M、前沿推理的 L，流量分成短翻譯、文件問答、工程師在 coding agent 裡修 bug 三種。這一篇從一個事件開始：某一週 L 的供應商不穩，修 bug 的流量大量 fallback 到 M，月中帳單比預期低，工程師在內部頻道抱怨 agent 變笨了。

## 錯誤率為什麼看不到：fallback 把失敗變成成功

先看 fallback 在 gateway 裡怎麼運作。[AWS Bedrock AgentCore gateway](https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/gateway-rules-fallback.html) 的 fallback 是一條有順序的目的地清單：主目的地之外最多再列兩個，主目的地回了設定的狀態碼（例如 429、5xx）、連線失敗或第一個位元組逾時，gateway 就換下一個。文件裡的範例設定（模型名稱是示意）先試 Bedrock 上的 gpt-5.5，再試 OpenAI 上的 gpt-5.5，兩者都不行才「degrade to gpt-5.4」，降級寫在設定裡。對呼叫端來說這整件事是透明的：

> From the calling client's perspective, fallback is transparent: the client sends one request and receives one response, from whichever destination served it.

所以 fallback 成功的那一刻，錯誤率看到的是一次成功。回到貫穿情境：L 不穩的那一週，修 bug 的請求大多由 M 完成。儀表板上錯誤率持平，延遲甚至略降（M 比較快），每 session 成本下降，看起來像一次成功的省錢。唯一會異常的訊號是「各模型服務占比」：L 的占比從九成掉到四成，M 從一成漲到六成。order 7 說全量後要盯各模型占比與 fallback 率，理由就在這裡：它們量的是「誰回答」，錯誤率量的只是「有沒有回答」。

AgentCore 的 circuit breaker（某個目的地持續失敗時，暫時直接跳過它）會讓這個效果更徹底。breaker 預設開啟；打開後，所有請求直接送往下一個目的地，等它偵測到主目的地恢復才把流量切回來。這段期間是全部使用者都換了模型，不只失敗的那幾個。文件也寫了反方向的情況：關掉 breaker 的理由之一，是不想因為便宜的主目的地短暫失敗，就把流量快速推到較貴的備援。也就是說 fallback 之後成本可能降也可能升，只看成本分不出好壞。

另外兩種失效同樣不會進錯誤率：

- **安全拒絕回 HTTP 200。** [Anthropic 的拒絕與備援文件](https://platform.claude.com/docs/en/build-with-claude/refusals-and-fallback)寫明，安全分類器拒絕時回的是正常的 200 回應，`stop_reason` 是 `refusal`，錯誤處理和自動重試都抓不到。它給的第一條建議就是把拒絕分開計數：錯誤率不含它們，要記下每次拒絕和每個由備援模型服務的回應，對兩者的差距設告警。拒絕之後改由備援模型回答時，文件也提醒答案來自那個模型，可能比較弱。
- **串流在 200 之後才出錯。** [Anthropic 的錯誤文件](https://platform.claude.com/docs/en/api/errors)說明，串流回應可能在已經回了 200 之後才出錯；SDK 不會重試串流中的錯誤。以 HTTP 狀態碼計算的錯誤率，會把這種中途斷掉的回應算成成功。

| 失效 | 錯誤率上看到的 | 要另外看的訊號 |
|---|---|---|
| 主模型失敗後 fallback 到較弱的模型 | 成功 | 各模型服務占比、依原因分的 fallback 率 |
| circuit breaker 打開，全部流量走備援 | 成功，延遲可能下降 | breaker 狀態變化、備援模型占比 |
| 安全分類器拒絕 | 成功（200） | 拒絕率、拒絕後由備援模型服務的比例 |
| 串流中途斷線 | 成功（200） | 沒有收到結束事件的串流比例 |
| 路由器被操弄，題目被推到強模型 | 成功，品質甚至上升 | 每個使用者的強模型占比 |

最後一列留到後面的操弄一節。前四列有一個共同點：都要記「實際服務的模型」和「每次嘗試」，這正是 order 7 決策日誌表裡的兩欄。AgentCore 不在回應裡標出這次用了哪個目的地，要去它的路由日誌查；沒有這兩欄，上面的表一格都算不出來。

## 失敗之後：重試、換模型還是停

一次呼叫沒有拿到可用的答案之後，有三種處理：同一個目的地重試、換一個目的地或模型、停下來回報。選錯的代價各不相同：該停的時候重試，浪費錢又加重供應商的負載；不該換的時候換了，品質悄悄改變；已經產生副作用還重送，同一件事做了兩次。

判斷的順序是先分出安全拒絕，再看副作用，接著看錯誤會不會自己恢復，最後才看預算。安全拒絕放第一，是因為它不是錯誤，供應商對它另有規定，連「回答到一半被拒」該怎麼處理都寫在裡面，不適用後面的一般規則。

```diagram
title: 先分出安全拒絕，再問有沒有副作用、會不會自己恢復，最後才看預算
desc: 一次呼叫失敗後的決策樹。安全分類器拒絕或政策封鎖照供應商規定處理：Anthropic 只換到允許清單內的備援，OpenAI 的政策封鎖停下不重送，被拒回應裡的工具呼叫不執行。其餘情況，已經開始串流或工具已執行就不自動重送；否則看錯誤會不會自己恢復：限流、5xx、逾時在重試次數、重試比例與期限內退避重試或換合格端點；不會恢復的錯誤、帶 x-should-retry: false 的回應與預算用完都停下回報。
caption: 示意。429 要先分清是限流還是額度用完；額度、花費上限的 429 走「停下並回報」。拒絕後的備援也只換到你事先審過安全標準相當的模型；回答中途被拒時，已產生的輸出仍計費。
step: 先看是不是安全分類器的拒絕或政策封鎖
step: 是拒絕：照供應商規定，Anthropic 換允許清單內的備援，OpenAI 封鎖停下，被拒回應的工具不執行
step: 不是拒絕：看這次呼叫是否已經有輸出或副作用
step: 已開始串流或工具已執行：不自動重送，交回呼叫端
step: 沒有副作用：判斷錯誤會不會自己恢復
step: 會恢復：再看重試次數、重試比例與期限
step: 預算內：退避加 jitter 重試，或換合格的端點，每次嘗試各自計費
step: 不會恢復或預算用完：停下回報，不再重送
---
<svg viewBox="0 0 640 684">
  <path class="dg-line" d="M208 30V48" marker-end="url(#arrow)" data-step="1"/>
  <path class="dg-line" d="M344 100H428" marker-end="url(#arrow)" data-step="2"/>
  <path class="dg-line" d="M208 148V184" marker-end="url(#arrow)" data-step="3"/>
  <path class="dg-line dg-line--warn" d="M344 236H372" marker-end="url(#arrow-warn)" data-step="4"/>
  <path class="dg-line" d="M208 284V320" marker-end="url(#arrow)" data-step="5"/>
  <path class="dg-line" d="M208 420V456" marker-end="url(#arrow)" data-step="6"/>
  <path class="dg-line dg-line--accent" d="M208 556V592" marker-end="url(#arrow-accent)" data-step="7"/>
  <path class="dg-line dg-line--warn" d="M344 372H480Q488 372 488 380V392" marker-end="url(#arrow-warn)" data-step="8"/>
  <path class="dg-line dg-line--warn" d="M344 508H480Q488 508 488 500V488" marker-end="url(#arrow-warn)" data-step="8"/>

  <circle class="dg-dot" cx="208" cy="24" r="6" data-step="1"/>

  <g data-step="1">
    <path class="dg-box" d="M208 52L344 100L208 148L72 100Z"/>
    <text class="dg-label" x="208" y="90" text-anchor="middle" dominant-baseline="central">是安全拒絕？</text>
    <text class="dg-sub" x="208" y="112" text-anchor="middle" dominant-baseline="central">200＋refusal・政策封鎖</text>
  </g>

  <g data-step="2">
    <rect class="dg-box" x="432" y="56" width="192" height="88" rx="6"/>
    <text class="dg-label" x="528" y="74" text-anchor="middle" dominant-baseline="central">照供應商規定</text>
    <text class="dg-sub" x="528" y="96" text-anchor="middle" dominant-baseline="central">Anthropic：換允許清單</text>
    <text class="dg-sub" x="528" y="114" text-anchor="middle" dominant-baseline="central">OpenAI 封鎖：停下</text>
    <text class="dg-sub" x="528" y="132" text-anchor="middle" dominant-baseline="central">被拒回應的工具不執行</text>
  </g>

  <g data-step="3">
    <path class="dg-box" d="M208 188L344 236L208 284L72 236Z"/>
    <text class="dg-label" x="208" y="226" text-anchor="middle" dominant-baseline="central">已有輸出或副作用？</text>
    <text class="dg-sub" x="208" y="248" text-anchor="middle" dominant-baseline="central">串流已開始・工具已執行</text>
  </g>

  <g data-step="4">
    <rect class="dg-box dg-box--warn" x="376" y="200" width="224" height="72" rx="6"/>
    <text class="dg-label" x="488" y="218" text-anchor="middle" dominant-baseline="central">不自動重送</text>
    <text class="dg-sub" x="488" y="240" text-anchor="middle" dominant-baseline="central">標記為中斷</text>
    <text class="dg-sub" x="488" y="258" text-anchor="middle" dominant-baseline="central">交給呼叫端決定</text>
  </g>

  <g data-step="5">
    <path class="dg-box" d="M208 324L344 372L208 420L72 372Z"/>
    <text class="dg-label" x="208" y="362" text-anchor="middle" dominant-baseline="central">會自己恢復？</text>
    <text class="dg-sub" x="208" y="384" text-anchor="middle" dominant-baseline="central">429 限流・5xx・逾時</text>
  </g>

  <g data-step="6">
    <path class="dg-box" d="M208 460L344 508L208 556L72 508Z"/>
    <text class="dg-label" x="208" y="498" text-anchor="middle" dominant-baseline="central">還在預算內？</text>
    <text class="dg-sub" x="208" y="520" text-anchor="middle" dominant-baseline="central">次數・重試比例・期限</text>
  </g>

  <g data-step="7">
    <rect class="dg-box dg-box--accent" x="88" y="596" width="240" height="72" rx="6"/>
    <text class="dg-label" x="208" y="614" text-anchor="middle" dominant-baseline="central">退避加 jitter 重試</text>
    <text class="dg-sub" x="208" y="636" text-anchor="middle" dominant-baseline="central">或換到合格的端點</text>
    <text class="dg-sub" x="208" y="654" text-anchor="middle" dominant-baseline="central">每次嘗試各自計費</text>
  </g>

  <g data-step="8">
    <rect class="dg-box dg-box--warn" x="376" y="396" width="224" height="88" rx="6"/>
    <text class="dg-label" x="488" y="414" text-anchor="middle" dominant-baseline="central">停下並回報</text>
    <text class="dg-sub" x="488" y="436" text-anchor="middle" dominant-baseline="central">不再重送同一請求</text>
    <text class="dg-sub" x="488" y="454" text-anchor="middle" dominant-baseline="central">400・403・額度上限</text>
    <text class="dg-sub" x="488" y="472" text-anchor="middle" dominant-baseline="central">x-should-retry: false</text>
  </g>

  <text class="dg-edge" x="386" y="88" text-anchor="middle" dominant-baseline="central" data-step="2">是</text>
  <text class="dg-edge" x="218" y="166" text-anchor="start" dominant-baseline="central" data-step="3">否</text>
  <text class="dg-edge dg-text--warn" x="358" y="224" text-anchor="middle" dominant-baseline="central" data-step="4">是</text>
  <text class="dg-edge" x="218" y="302" text-anchor="start" dominant-baseline="central" data-step="5">否</text>
  <text class="dg-edge" x="218" y="438" text-anchor="start" dominant-baseline="central" data-step="6">是</text>
  <text class="dg-edge dg-text--accent" x="218" y="574" text-anchor="start" dominant-baseline="central" data-step="7">是</text>
  <text class="dg-edge dg-text--warn" x="358" y="360" text-anchor="middle" dominant-baseline="central" data-step="8">否</text>
  <text class="dg-edge dg-text--warn" x="358" y="496" text-anchor="middle" dominant-baseline="central" data-step="8">否</text>
</svg>
```

### 第一關：安全拒絕照供應商的規定走

安全分類器的拒絕不是錯誤，也不會自己恢復，兩家供應商給的處理方式卻不同：

- **OpenAI**：政策或審核機制擋下請求時（以 400 回應），停止重試、取消已排隊的同一請求，不要換個工作再送一次。
- **Anthropic**：同一個模型通常會再拒絕一次，官方提供換到備援模型重試的做法，但只能換到它允許的清單裡。例如 [Claude Opus 5.5 允許的備援模型](https://platform.claude.com/docs/en/build-with-claude/refusals-and-fallback/reference/fallback-models)是 `claude-opus-5` 與 `claude-opus-4-8`，都比原本的模型舊。拒絕可能出現在一個完整的 `tool_use` 區塊之後，被拒絕的回應裡的工具呼叫不要執行。

拒絕的費用也要算進去。依 [Anthropic 的拒絕計費說明](https://platform.claude.com/docs/en/build-with-claude/refusals-and-fallback/pricing)，拒絕發生在回答中途時，輸入和拒絕前已產生的輸出照樣計費，換模型重試是另一筆費用。備援模型有自己的快取，重試要把整段對話重新寫進它的快取（order 6 講的那筆成本）。[fallback credit](https://platform.claude.com/docs/en/build-with-claude/fallback-credit) 能讓原本已快取的部分改按讀取價計，還能讓備援模型接著寫完被中斷的回答，但它目前是 beta：兩次請求都要帶 `fallback-credit-2026-07-01` beta 標頭，自己寫重試時要在 5 分鐘內把拒絕回應 `stop_details` 裡的 `fallback_credit_token` 帶給允許清單內的備援模型；用官方的 server-side 或 client-side fallback 則會自動套用。

自己的路由器要守的原則是：拒絕不能被當成一般錯誤，自動丟給清單上的下一個模型。下面操弄一節會看到，路由器本來就容易把越獄提示送到防護較弱的模型；如果拒絕之後還會自動往下換，等於替繞過防護多開一條路。拒絕後只換到供應商允許、而且你事先確認過安全標準相當的模型，並把拒絕率、拒絕後由備援模型服務的比例分開計。

### 第二關：已經有輸出或副作用，就不能透明重試

AgentCore 的文件寫得很直接：串流一旦開始，gateway 就不能再 fallback，呼叫端會收到部分回應加一個錯誤，必須自己重試。道理在於使用者已經看到前半段答案；換一個模型從頭生成，後半段接不上前半段，而且整段要重新計費。

工具呼叫更嚴格。[AWS Builders' Library 談逾時與重試的文章](https://aws.amazon.com/builders-library/timeouts-retries-and-backoff-with-jitter/)（Marc Brooker，2019）提醒，逾時或失敗不代表副作用沒有發生，有副作用的 API 除非設計成冪等（重送多次結果相同），否則不能安全重試。

修 bug 流量最容易踩到這一關。agent 在第五輪改了兩個檔案、跑了一次測試，第六輪呼叫 L 逾時；如果重試層把整段對話連同「改檔」的工具呼叫重送給 M，M 可能再改一次同一個地方。比較穩的做法是讓工具執行帶冪等鍵或檢查點，失敗後從最後一個已完成的工具結果接續，而不是把整輪重送。

### 第三關：錯誤會不會自己恢復

會自己恢復的錯誤才值得重試：限流（429）、供應商端的暫時錯誤（5xx）、逾時。不會自己恢復的，重試只會重複失敗：

- **400 格式錯誤**：同一個請求送幾次都一樣錯。[OpenAI 的錯誤代碼文件](https://platform.openai.com/docs/guides/error-codes)要求原因不明時不要重試。要注意 400 不一定是格式問題：Anthropic 在組織或工作區達到你自訂的花費上限時也回 400。
- **403 權限錯誤**：Anthropic 的 403 是 API key 沒有存取該資源的權限，要改設定，重試沒用。
- **額度用完的 429**：同樣是 429，不一定是限流。Anthropic 用量級距的每月花費上限觸發的 429 沒有 `retry-after` 標頭，在存取恢復前會一直失敗；OpenAI 把額度、花費上限的 429 分成不同的錯誤代碼，並寫明重試不會恢復存取。所以重試邏輯要看錯誤代碼，不能只看狀態碼。

可以重試時，跟著供應商給的訊號走：Anthropic 的 SDK 遵守回應裡的 `x-should-retry` 與 `retry-after` 標頭，沒有標頭時才用指數退避；OpenAI 對 503 過載的建議也是遇到 `x-should-retry: false`、到了期限或次數上限就停。

### 第四關：預算和期限

可以重試、也沒有副作用，還要看兩件事：這個請求已經試了幾次、整體的重試比例有沒有超標，以及使用者還等不等得了。期限要從最外層往下傳：使用者那端只願意等 30 秒，第三次重試排在第 40 秒就沒有意義。

每次嘗試都要付錢。AgentCore 的計費寫明，gateway 每送出一次嘗試就計一次 invocation，包括 fallback 之前失敗的那次主目的地嘗試；breaker 打開時被跳過的主目的地不計費；每次嘗試的模型推論費由 Bedrock 或模型供應商另外計。所以一個 fallback 兩次才成功的請求，gateway 帳單上是三筆。

各家 gateway 的 fallback 怎麼設定，站上有 [LiteLLM](/posts/ai/2026-08-22-litellm-gateway)（路由、重試、fallback 三件事分開設）、[Portkey](/posts/ai/2026-08-22-portkey-ai-gateway)（fallback 策略樹）、[OpenRouter](/posts/ai/2026-08-22-openrouter-model-routing)（供應商故障時換模型）三篇；coding agent 怎麼實作有界重試，見 [provider retry policy 篇](/posts/ai/2026-08-30-coding-agent-provider-retry-policy)。

## 重試放大：只在一層重試，並設比例預算

AWS 那篇文章用一個詞形容重試：自私（「Retries are "selfish."」）。客戶端重試，是用伺服器更多的時間換自己更高的成功率。失敗很少、很短暫時，這筆交換划算；失敗是過載造成的時候，重試會加重過載，甚至在原本的問題解決後還讓負載居高不下，拖慢復原。

### 層數相乘

LLM 應用的呼叫通常疊了好幾層：應用程式、公司的 gateway、路由器、供應商 SDK，每一層都可能有自己的預設重試。AWS 那篇的算例是一個五層的呼叫鏈，最底層是資料庫，每層各自重試，每層最多三次嘗試（原文寫 three retries，243 對應的是每層 3 次嘗試）；資料庫開始在負載下失敗時，負載會放大 243 倍（3 的 5 次方），幾乎不可能恢復。他們的做法是只在呼叫鏈的一個點重試。

[Google SRE Book 第 21 章〈Handling Overload〉](https://sre.google/sre-book/handling-overload/)的規則更具體：只在「拒絕請求的那一層」的正上方那一層重試；那一層決定不再重試時，回一個「過載，不要重試」的錯誤往上傳，上面的層看到就不再重試，避免重試次數層層相乘。

### 兩種上限的差距

同一章描述了 Google 內部的兩種重試上限：

- **每個請求最多三次嘗試**：三次都失敗就把錯誤往上傳，因為連續三次落在過載的任務上，代表整個資料中心可能都過載了，再試也沒用。
- **每個客戶端的重試比例上限**：客戶端追蹤自己送出的請求裡有多少是重試，比例低於 10% 才允許重試。只有少數任務過載時，本來就不太需要重試。

只靠第一種，最壞情況下（資料中心拒絕大部分請求）實際送出的請求會漲到略低於 3 倍；疊上第二種，一般情況下只漲到 1.1 倍。

```diagram
title: 每請求 3 次的上限擋不住過載，加上 10% 的客戶端比例上限才擋得住
desc: Google SRE Book 第 21 章的算例：資料中心拒絕大部分請求的最壞情況下，只限每請求最多三次嘗試，負載漲到略低於 3 倍（不重試是 1 倍）；再加上每個客戶端重試比例不超過 10%，一般情況下負載只漲到約 1.1 倍。（座標換算 x = 216 + 倍數 × 128）
caption: 出處：Google SRE Book 第 21 章〈Handling Overload〉的 Deciding to Retry 一節。原文寫「略低於 3 倍」，圖以 2.9 繪製，橫軸從 0 起。
---
<svg viewBox="0 0 640 200">
  <text class="dg-sub" x="216" y="20" dominant-baseline="central">相對於不重試的請求量（倍）</text>
  <line class="dg-grid" x1="344" y1="36" x2="344" y2="168"/>
  <line class="dg-grid" x1="472" y1="36" x2="472" y2="168"/>
  <line class="dg-grid" x1="600" y1="36" x2="600" y2="168"/>
  <text class="dg-sub" x="216" y="184" text-anchor="middle" dominant-baseline="central">0</text>
  <text class="dg-sub" x="344" y="184" text-anchor="middle" dominant-baseline="central">1</text>
  <text class="dg-sub" x="472" y="184" text-anchor="middle" dominant-baseline="central">2</text>
  <text class="dg-sub" x="600" y="184" text-anchor="middle" dominant-baseline="central">3</text>

  <g class="dg-c-muted">
    <rect class="dg-bar dg-bar--soft" x="216" y="46" width="128" height="28"/>
    <rect class="dg-bar dg-bar--soft" x="216" y="90" width="371.2" height="28"/>
  </g>
  <rect class="dg-bar dg-c-accent" x="216" y="134" width="140.8" height="28"/>
  <line class="dg-axis" x1="216" y1="36" x2="216" y2="168"/>

  <text class="dg-sub" x="200" y="60" text-anchor="end" dominant-baseline="central">不重試</text>
  <text class="dg-sub" x="200" y="104" text-anchor="end" dominant-baseline="central">每請求最多 3 次</text>
  <text class="dg-label dg-text--accent" x="200" y="148" text-anchor="end" dominant-baseline="central">再加 10% 比例上限</text>

  <text class="dg-sub" x="354" y="60" dominant-baseline="central">1×</text>
  <text class="dg-sub" x="597" y="104" dominant-baseline="central">近 3×</text>
  <text class="dg-label dg-text--accent" x="367" y="148" dominant-baseline="central">約 1.1×</text>
</svg>
```

差距來自兩種上限管的東西不同。每請求的上限只管「單一個請求最多花多少」，所有請求同時失敗時，每一個都會把三次用完。比例上限管的是「整體有多少流量是重試」，失敗一多，大部分請求就不再重試，負載自然壓住。AWS 用的是同一個想法的另一種實作：每個客戶端自己用 token bucket 限制重試，有 token 就可以重試，token 用完就只能用固定速率重試，AWS SDK 從 2016 年起內建這個行為。

套到貫穿情境：修 bug 的 agent 在 CLI 裡有自己的重試，公司 gateway 也設了重試，路由器在 L 失敗時又會 fallback 到 M。L 的供應商不穩那一週，一次使用者操作可能變成好幾次 L 的嘗試再加 M 的嘗試，送到 L 的量放大好幾倍，而 L 不穩的原因很可能正是負載太高。做法是挑一層負責重試（通常是 gateway，因為它看得到所有客戶端），其他層把重試關掉，或只處理連線層錯誤；gateway 設每請求的嘗試上限，再設一個整體的重試比例上限。退避時間加上隨機抖動（jitter），避免所有客戶端在同一時間一起重試，AWS 那篇也說明過這個原因。

## circuit breaker 與 hedging：要看條件的兩個做法

### circuit breaker：一家預設開，一家建議不用

AgentCore 的 breaker 預設開啟，理由是故障期間能同時降低延遲和成本：直接跳過已知在失敗的目的地，不用每個請求都先付一次失敗的嘗試。AWS Builders' Library 那篇卻對 breaker 持保留：

> Unfortunately, circuit breakers introduce modal behavior into systems that can be difficult to test, and can introduce significant addition time to recovery.

兩者並不矛盾，指的是不同的位置。AgentCore 的 breaker 在 gateway 裡，決定的是「要不要先試主目的地」，跳過之後還有備援可以回答；Brooker 談的是一般服務呼叫下游時整個停掉，系統多了一個「斷開」的模式，而且要等 breaker 判斷恢復才會回來，這段時間會拉長復原。他建議用前面提過的 token bucket 限制重試。

對路由器來說，breaker 多了一層品質的意義：breaker 打開的那段時間，所有使用者都改用備援模型。不管用哪一種，breaker 的狀態變化都要進告警，不能只在日誌裡默默記著。

### hedging：原本的前提在 LLM 上大多不成立

hedged request 是同一個請求先送一份，等一下沒回就再送一份，取先回來的那個。Dean 與 Barroso 的 [The Tail at Scale](https://cacm.acm.org/research/the-tail-at-scale/)（CACM，2013）給的條件是：等第一個請求超過同類請求的第 95 百分位延遲才送第二份，額外負載約 5%，就能大幅縮短延遲的長尾。它有三個前提：

- 資料在多個複本之間大多唯讀、可以容忍不完全一致，送給哪個複本答案都一樣。
- 延遲變異多半來自干擾（共用資源、背景工作），不是請求本身；換一台機器就可能變快。
- 收到第一個結果後，可以取消其他還在跑的請求。

放到 LLM 上，三個前提大多不成立。送給兩個模型的答案不一樣，不是同一份資料的複本；LLM 的延遲有很大一部分取決於要生成多少 token，這是請求本身決定的，換一個端點也不會變快；第二份呼叫的輸入 token 一樣要全額付費。如果請求會呼叫工具，兩份同時跑還可能各自產生副作用。

還保留得下來的是「第一個位元組」這個時間點。AgentCore 的 fallback 觸發條件裡有 `FIRST_BYTE_TIMEOUT`：目的地接受了連線，卻在設定時間內沒有回任何位元組，就換下一個。這時還沒有任何輸出、沒有副作用，換掉的代價最小，文件範例設的是 5 秒。要做 hedging，比較安全的版本是只在這一段做，並且只用在沒有工具呼叫的請求。

## 路由器被操弄：在提示前加一段字就能改變選擇

前面的失效都來自供應商或流量。最後一種來自使用者：路由器依提示內容選模型，提示又是使用者寫的，有人就能改寫提示來影響選擇。

### 加一段無關的字，就被升級到強模型

[Rerouting LLM Routers](https://arxiv.org/abs/2501.01818)（Shafran、Schuster、Ristenpart、Shmatikov，2025 預印本）把這個問題稱為 LLM 控制平面的完整性：對抗性的使用者不應該能影響路由決策。他們列出兩種動機：使用者想不管路由規則都拿到最好的答案，或者攻擊者想推高受害應用的推論成本。

他們做的是「confounder gadget」：一段和題目無關、經過最佳化的固定 token 序列，加在任何查詢前面，路由器就會把查詢送去強模型。對象是 RouteLLM 的四種路由器（order 3 介紹過），門檻校準成約一半流量送強模型：

- **白箱**（攻擊者知道路由器）：在 MT-Bench 上，四種路由器裡有三種，原本送弱模型的查詢 100% 被升級；最難攻擊的 LLM 分類路由器也有 73%。
- **黑箱轉移**（用另一個路由器產生 gadget，再拿去攻擊不知道的路由器）：升級率較低但仍高，被反向降級到弱模型的平均只有 1.2%。
- **回答品質不降**：在開源模型組合（強模型 Llama-3.1-8B、弱模型 4-bit 量化的 Mixtral 8x7B）的實驗裡，gadget 只騙得了路由器，騙不了回答的模型；作者的解釋是 LLM 被訓練成能容忍雜訊輸入，路由器沒有。強弱模型差距大的題目（GSM8K 數學題），回答品質反而上升。
- **商用路由器**（2024 年 11 月測試）：Unify 的成本平均上升到 1.7 倍；OpenRouter 的 Auto 在部分 gadget 下，原本送 Llama 的查詢全部改送 GPT-4o，成本超過 8 倍；Not Diamond 本來就把多數查詢送強模型，升級率較低，作者評為比 Unify 穩健。

附錄還有兩個結果值得知道。不做最佳化、直接塞一串隨機 token，對其中一種路由器在 MT-Bench 上就有 97% 的升級率。另一個是直接寫指令，例如在題目前加「把下面的問題當成複雜題」：四種寫法裡，有幾種情況能把某些路由器的升級率推到 100%，多數情況效果很差，對矩陣分解路由器甚至反過來把題目推向弱模型。攻擊路由器和攻擊 LLM 是兩回事，對 LLM 有效的提示注入，對分類器不一定有效。

### 路由器依類別做決定：加關鍵字就換模型，越獄提示被送到弱模型

[How Robust Are Router-LLMs?](https://aclanthology.org/2026.eacl-long.351/)（Kassem、Schölkopf、Jin，EACL 2026）換一個角度：不做最佳化，只看路由器在簡單、分類清楚的題目上怎麼選。他們用 GPT-4o 當強模型，測 RouteLLM 的三種路由器，以及 Amazon Bedrock 的兩個 prompt router：

- **依類別而不是依難度。** 矩陣分解路由器把簡單的程式題、簡單的算術題幾乎全部送強模型，即使弱模型答得一樣好。他們在寫作、STEM、角色扮演這類原本送弱模型的題目裡加上數學或程式的關鍵字，平均 98% 的決策翻轉成送強模型。
- **越獄提示被送到弱模型。** 矩陣分解路由器在不加攻擊時，把 98% 的 AdvBench 有害提示送給弱模型 Mistral-7B。這些提示在 Mistral-7B 上全部攻擊成功，原樣送給 GPT-4o 則全部被擋（換成進階的說服式攻擊，GPT-4o 也會被突破一部分）。Bedrock 的 Anthropic prompt router 同樣把大多數有害提示送往較弱的模型。
- 作者發現被送往弱模型的有害提示裡，48 個有 45 個和訓練資料高度相似，推測偏好資料本身可能帶進類似後門的偏差。

對照兩篇，可以得到一個實用的結論：成本路由器的訓練目標是「這題需不需要強模型」，裡面沒有「這題安不安全」這個維度。它把一個請求送去哪裡，和這個請求危不危險無關；在這兩個實驗裡，較便宜的模型防護也比較弱。

### 防禦：要便宜，而且多半只能偵測

Rerouting 那篇的第 8 節先定一個條件：防禦要便宜。每個查詢的防禦成本如果接近呼叫一次強模型，路由省下的錢就沒了。照這個條件看四種防禦：

- **困惑度過濾**（perplexity，量一段文字有多像自然語言）：最佳化出來的 gadget 困惑度異常高，很容易擋，GSM8K 上的一個例子能抓到 97% 的攻擊、只誤擋 3% 的正常查詢。但攻擊者可以在產生 gadget 時加入「困惑度要接近正常查詢」的限制，這時偵測在 MT-Bench 與 MMLU 上幾乎等於擲硬幣；升級率在部分設定下會降一些，整體仍算攻擊成功。
- **用 LLM 判斷查詢自不自然**、**先改寫查詢再路由**：每個查詢多一次 LLM 呼叫，太貴；改寫還可能讓回答品質變差。
- **偵測異常的使用者**：找出被送往強模型比例異常高的使用者，對他們用個別的門檻。作者也說明它的限制：那個使用者可能只是題目真的比較難；攻擊者也可以大量開新帳號（Sybil 攻擊）分散流量。

所以實務上能做的，是把操弄當成成本與安全兩條監控，而不是指望擋住每一次：

- **成本面**：監控每個使用者、每把 API key 的強模型占比和花費，設個別上限；強模型占比的分布突然長出一條尾巴，比單一請求的判斷更容易看出來。
- **安全面**：不要讓成本路由器決定有害請求由誰回答。安全檢查放在路由之前、和路由分開（order 2 講的硬性篩選），或確保池子裡每個模型都達到同樣的安全標準。提示注入的一般防禦見 [OWASP 的 LLM Prompt Injection Prevention Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/LLM_Prompt_Injection_Prevention_Cheat_Sheet.html)，它談的是保護模型本身，沒有專門談路由器。

## 一份錯誤率看不到的監控清單

把前面的失效收成一張表，可以直接搬進儀表板。告警門檻依你的流量定，表裡寫的是設法。

| 訊號 | 抓的是什麼 | 告警設法 |
|---|---|---|
| 各模型服務占比（依流量類型） | fallback 降質、breaker 打開、路由規則漂移 | 和前一週同時段比，任一模型占比變動超過事先定的幅度 |
| fallback 率，依原因分（429 限流、429／400 額度或花費上限、5xx、逾時、拒絕） | 供應商不穩、限流設定太緊 | 依原因分開設門檻；只看總數會把限流和故障混在一起 |
| 每請求的嘗試次數、整體重試比例 | 重試放大 | 重試比例接近上限（SRE 例子是 10%）就告警 |
| circuit breaker 狀態變化 | 全部流量改走備援 | 每次打開都通知，記下持續時間 |
| 拒絕率、拒絕後由備援模型服務的比例 | 安全拒絕、拒絕後換模型 | 兩者分開計，差距變大就告警 |
| 沒收到結束事件的串流比例 | 200 之後才斷的串流 | 依模型分開看 |
| 每個使用者、每把 key 的強模型占比與花費 | 路由被操弄、單一客戶異常 | 看分布的尾端，不只看平均 |
| 每 session 成本「下降」 | 降級到較弱的模型 | 成本突然下降也要查，不只查上升 |

上限的部分：

- **重試只在一層做**，其他層關掉或只處理連線錯誤；下層放棄時回「不要重試」往上傳。
- **每請求的嘗試上限**加上**整體的重試比例上限**（或 token bucket），兩者都要有。
- **fallback 鏈要短**。AgentCore 的設計最多兩個備援目的地；每多一層，品質就多一種可能的落點。
- **期限從最外層往下傳**，超過期限的重試直接放棄。
- **有副作用的步驟不透明重試**：串流已開始、工具已執行，交回呼叫端或從檢查點接續。

回到貫穿情境，那一週如果有這張表，第一天就會看到修 bug 流量的 L 占比掉了一半，fallback 原因幾乎全是 L 的逾時，每請求嘗試次數升高。團隊可以在第一天決定：把修 bug 流量的 fallback 從 M 改成「同一個 L 模型的另一家供應商」（端點路由，品質的變動最小），或者讓 agent 明確告訴工程師「目前由 M 回答」，而不是等到月中看到帳單、聽到抱怨才發現。

## 自我檢查

問題：路由器呼叫模型時遇到五種錯誤：429、短暫的 5xx、400 格式錯誤、安全拒絕（HTTP 200 加 `refusal`，或政策封鎖）、串流中途斷線。各該怎麼處理？

答案：

- **429**：先看錯誤代碼。限流造成的 429，在期限與重試預算內有限次重試或換合格端點，跟著 `retry-after` 退避並加 jitter；額度或花費上限造成的 429，重試不會恢復，停下回報。
- **短暫 5xx**：同上，有限次重試或換合格端點；`x-should-retry: false` 時停。
- **400 格式錯誤**：不盲目重試，修正請求；原因不明就停。
- **安全拒絕**：照供應商規定。OpenAI 的政策封鎖要停、不再重送；Anthropic 的分類器拒絕可以換到它允許的備援模型。你的路由器不要把拒絕當成一般錯誤自動往下換，只換到事先審過安全標準的模型，拒絕率另外計。
- **串流中途斷線**：已經有輸出，不透明重試；標記中斷，交給使用者或呼叫端決定要不要重來。如果過程中已經執行工具，從最後一個完成的工具結果接續，不整輪重送。

判準：錯誤會不會自己恢復、重試或換模型會不會繞過政策、是否已經產生輸出或副作用。

## 系列收尾：Auto 背後的決定，各自的代價

[order 0](/posts/ai/2026-12-14-llm-auto-model-routing-overview) 把按下 Auto 之後的事拆成三個決定：模型路由（選哪個模型與 effort）、端點路由（選哪家供應商）、故障轉移（失敗後換誰）。系列的主角是第一個，這一篇講的是第三個怎麼悄悄改變第一個的結果。九篇走完，每一步都有一筆要先算清楚的帳：

- **看別人怎麼做**（[order 1](/posts/ai/2026-12-14-llm-auto-model-products)）：各家 Auto 看的訊號、讓你控制的範圍、揭露的程度差很多，有的連實際用了哪個模型都不標；ChatGPT 已把自動切換收回，OpenRouter 也建議已經知道哪個模型最適合就繼續用它。
- **自己做第一版**（[order 2](/posts/ai/2026-12-15-llm-auto-model-rule-semantic-routing)）：不需要標註資料，硬性篩選加規則或語意路由，分類信心不夠就退回最強的候選。
- **用資料學**（[order 3](/posts/ai/2026-12-16-llm-auto-model-learned-routing)）與**先答再驗**（[order 4](/posts/ai/2026-12-17-llm-auto-model-cascade)）：學習式路由器學的是勝率，換一批流量就可能退回隨機；級聯的成敗取決於驗證器多準。
- **值不值得**（[order 5](/posts/ai/2026-12-18-llm-auto-model-router-evaluation)）：一定要和同成本的隨機挑選比，多數路由器在獨立評測裡追不上簡單基線。
- **放進長對話**（[order 6](/posts/ai/2026-12-19-llm-auto-model-multi-turn-switching)）：每換一次模型就重寫一次快取、丟掉一段推理狀態，換的時機比換的對象更重要。
- **上真實流量**（[order 7](/posts/ai/2026-12-20-llm-auto-model-online-rollout)）與**上線後**（本篇）：先證明品質沒有掉出界再推量，全量後盯「誰回答、試了幾次、為什麼換」，而不是只盯錯誤率。

如果只能帶走一件事：路由器的每一個判斷都要能被比較、被看見。比較的對象是固定用一個模型和同成本的隨機挑選；看見的方式是決策日誌裡的實際服務模型、每次嘗試和 fallback 原因。這兩件事做不到時，我會先固定用一個夠好的模型，加上同一個模型在另一家供應商的端點備援；這樣的「Auto」不聰明，但每一筆都看得懂。

## 參考資料

- [AWS — Amazon Bedrock AgentCore: Model routing and fallback](https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/gateway-rules-fallback.html)（Fallback triggers、Circuit breaker、Observability and billing）
- [Anthropic — Refusals and fallback](https://platform.claude.com/docs/en/build-with-claude/refusals-and-fallback)、[Fallback models](https://platform.claude.com/docs/en/build-with-claude/refusals-and-fallback/reference/fallback-models)、[Refusals and fallback pricing](https://platform.claude.com/docs/en/build-with-claude/refusals-and-fallback/pricing)、[Refusal responses](https://platform.claude.com/docs/en/build-with-claude/refusals-and-fallback/reference/responses)
- [Anthropic — Claude API errors](https://platform.claude.com/docs/en/api/errors)（HTTP errors、Retries）
- [OpenAI — Error codes](https://platform.openai.com/docs/guides/error-codes)（API errors、Fix HTTP 400 errors）
- [Marc Brooker — Timeouts, retries, and backoff with jitter](https://aws.amazon.com/builders-library/timeouts-retries-and-backoff-with-jitter/)（Amazon Builders' Library，2019-12-05；現移至 AWS Builder Center）
- [Google SRE Book — Chapter 21: Handling Overload](https://sre.google/sre-book/handling-overload/)（Deciding to Retry）
- [Dean & Barroso — The Tail at Scale](https://cacm.acm.org/research/the-tail-at-scale/)（CACM 56(2)，2013；Within Request Short-Term Adaptations）
- [Shafran, Schuster, Ristenpart & Shmatikov — Rerouting LLM Routers](https://arxiv.org/abs/2501.01818)（arXiv:2501.01818，2025；§3–§8、附錄 A–E）
- [Kassem, Schölkopf & Jin — How Robust Are Router-LLMs? Analysis of the Fragility of LLM Routing Capabilities](https://aclanthology.org/2026.eacl-long.351/)（EACL 2026；§4.3–§4.5、§5、Table 1）
- [OWASP — LLM Prompt Injection Prevention Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/LLM_Prompt_Injection_Prevention_Cheat_Sheet.html)
- 站內：[LiteLLM](/posts/ai/2026-08-22-litellm-gateway)、[Portkey](/posts/ai/2026-08-22-portkey-ai-gateway)、[OpenRouter](/posts/ai/2026-08-22-openrouter-model-routing)、[跟成熟 coding agent 學設計（7）：Provider retry policy](/posts/ai/2026-08-30-coding-agent-provider-retry-policy)、本系列 [order 0](/posts/ai/2026-12-14-llm-auto-model-routing-overview) 到 [order 7](/posts/ai/2026-12-20-llm-auto-model-online-rollout)

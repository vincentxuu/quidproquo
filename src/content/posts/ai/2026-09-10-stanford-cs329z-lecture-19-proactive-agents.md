---
title: "從等指令到先出手：Personal Agents 與 General User Models｜Stanford CS329Z 第 19 堂"
date: 2026-09-10
updated: 2026-12-30
category: ai
type: deep-dive
tags: [cs329z, ai-course, stanford, ai-agent]
lang: zh-TW
series:
  name: "Stanford CS329Z 導讀"
  order: 20
tldr: "Lecture 19 沿 Perceive → Model → Predict → Act 四階段拆解主動式個人 agent：從 Horvitz 1999 混合主動原則到 2026 年產品版圖、OpenClaw／Anthropic Always-On／GUM 三種常駐架構比較、GUMBO 的期望效用打斷門檻、LongNAP 預測下一步、雙代理 Coco 靠回饋把時機準確率提升 2.59 倍，以及六大隱私風險與本機算力（DGX Spark）對策。讀物涵蓋 GUM、Next Action Predictors 與 OpenClaw。"
description: "依實體頁碼帶讀 Stanford CS329Z Lecture 19（Proactive Agents）59 頁投影片，再深讀 General User Models、Next Action Predictors 與 OpenClaw，完整拆解觀察、建模、預測、介入與隱私對策。"
draft: false
---

> :globe: [English version](/posts/ai/2026-09-10-stanford-cs329z-lecture-19-proactive-agents-en)

**影片狀態：已附影片。** [影片來源與說明](#課程影片來源)。錄影由 Stanford Online 公開上架，全片約 62 分鐘（YouTube 標題不計客座場次，把這堂編為 Lecture 16，與本站第 19 堂編號不同，內容就是這一堂）；本文依公開投影片（實體頁碼）與指定讀物整理，各節沒有附時間連結，想看講者怎麼講某一段時，可對照錄影的章節目錄。

想像兩種助理。第一種永遠等你開口，你沒說，它就不動。第二種會看：你收到朋友的婚禮邀請，它先查好租西裝的地點與預算，把結果放在你面前。第一種叫 reactive，第二種叫 [proactive agent](https://arxiv.org/abs/2505.10831)，第 19 堂（12/2 週三，Personal Agents，由 Diyi Yang 主講）的核心問題正是：主動式 agent 如何利用上下文決定「該不該出手」，又該怎麼評估這個決定。

差別不在模型大小，在誰先出手。reactive agent 的迴圈起點是你的指令，proactive agent 的迴圈起點是它對你的觀察。觀察需要一雙眼睛，推測需要一個使用者模型，出手需要一套何時該打斷的規矩。指定讀物是 Shaikh 等人的 [General User Models](https://arxiv.org/abs/2505.10831)，延伸閱讀是 Next Action Predictors 與 OpenClaw，本文三篇都深讀。以下先依 [lecture19.pdf](https://web.stanford.edu/class/cs329z/slides/lecture19.pdf) 實體頁碼帶讀投影片，再接指定讀物的深入解說。本文的例子與自測題是教學練習，不是官方作業解答；重複的章節總覽頁合併說明。

| 比較 | Reactive | Proactive |
|---|---|---|
| 起點 | 使用者指令 | 對使用者的觀察 |
| 需要的脈絡 | 當下請求，也可使用使用者模型 | 使用者模型用來產生候選建議 |
| 何時出現 | 回應請求 | 評估有用程度與打擾成本 |
| 本文追問 | 任務能否完成 | 觀察、記憶與打斷是否合宜 |


```youtube
url: https://www.youtube.com/watch?v=qGPH0rxoBwE
title: Proactive AI Agents: When Should AI Act on Its Own? | Stanford CS329Z Lecture 16 with Diyi Yang
```

## Lecture 19 投影片導讀

<div class="slide-reader" data-slide-reader data-pages="59" data-pdf-src="https://web.stanford.edu/class/cs329z/slides/lecture19.pdf">
<p>共 59 頁，以 PDF 實體頁碼對照。點各節頁碼可查看相應投影片。</p>
<button type="button" data-slide-open>開啟投影片對照</button>
<p><a href="https://web.stanford.edu/class/cs329z/slides/lecture19.pdf" target="_blank" rel="noopener noreferrer">另開分頁看原始 PDF</a></p>
</div>

這堂是 CS329Z 最後一堂正課，沿 **Perceive → Model → Predict → Act** 四階段展開，再收在隱私、本機算力與七大開放問題。

### 第 1–13 頁：為什麼現在出現主動式個人 agent，以及五十年歷史脈絡

<a href="https://web.stanford.edu/class/cs329z/slides/lecture19.pdf#page=1" data-slide-page="1">投影片第 1–13 頁</a>

[第 4 頁](https://web.stanford.edu/class/cs329z/slides/lecture19.pdf#page=4)先攤開 2026 年的產品時間線：OpenClaw（1 月）、Perplexity Computer（2 月）、Gemini Spark（5 月）、Siri AI（6 月）、Grok Bot（8 月）、Meta Muse 與 OpenAI dots（9 月）、Claude Duet（10 月）。[第 5 頁](https://web.stanford.edu/class/cs329z/slides/lecture19.pdf#page=5)歸納五項成熟條件：意圖理解變強、長程任務可行、背景模型成本下降、工具與 MCP 能觸及信箱／日曆／檔案，以及跨 session 記憶。

主動介面不是新概念，[第 9–13 頁](https://web.stanford.edu/class/cs329z/slides/lecture19.pdf#page=9)一路追回控制論與 HCI 經典：1970 年代 Good Regulator 定理（要調節另一個系統，必須內建它的模型）與 Finin 的 GUMS；1980 年代 GOMS 與 KLM；1990 年代 Maes 的介面代理（用信心度決定建議或行動）；以及 [Horvitz（1999）](https://dl.acm.org/doi/10.1145/302979.303030) 的混合主動系統十二原則——以條件機率 `p = p(G | E)` 估計目標成真的可能，再把收益、誤擾成本與不確定性折算成最佳動作。

### 第 14–29 頁：常駐迴圈三種設計，以及 GUM／GUMBO 的打斷公式

<a href="https://web.stanford.edu/class/cs329z/slides/lecture19.pdf#page=14" data-slide-page="14">投影片第 14–29 頁</a>

[第 15–16 頁](https://web.stanford.edu/class/cs329z/slides/lecture19.pdf#page=15)畫出主動 agent 的完整零件：Trigger（事件或排程喚醒）、Environment（螢幕／App／日曆持續觀察）、Memory（跨 session 的偏好與習慣）、Planning & Interrupt Gate（草擬協助並判斷何時出聲）、Tools 與 Feedback（接受或拒絕回寫記憶）。[第 22 頁](https://web.stanford.edu/class/cs329z/slides/lecture19.pdf#page=22)把三種常駐設計並排比較：

- **OpenClaw（[第 17–18 頁](https://web.stanford.edu/class/cs329z/slides/lecture19.pdf#page=17)）**：常駐在 Mac mini 的 Gateway 接聊天 App 與雲端 API，靠訊息與排程喚醒、用 Markdown 檔記記憶、透過 Skills 與 MCP 行動。
- **Anthropic Always-On（[第 19 頁](https://web.stanford.edu/class/cs329z/slides/lecture19.pdf#page=19)）**：事件收件匣、計時器、記憶檔、權限邊界與寄件匣組成的短執行無止境迴圈。
- **General User Model（[第 24–27 頁](https://web.stanford.edu/class/cs329z/slides/lecture19.pdf#page=24)）**：持續轉錄螢幕並透過情境完整性審核過濾敏感畫面（如銀行帳單），再經 Propose → Retrieve → Revise 維護帶信心度的命題；上層的 GUMBO 用期望效用決定要不要打斷（[第 27 頁](https://web.stanford.edu/class/cs329z/slides/lecture19.pdf#page=27)）：只有當打斷的期望效用 `P(τ)·B + (1 - P(τ))·(-C_FP)` 大於不打斷的 `P(τ)·(-C_FN)` 時才出手（`B` 為有用收益、`C_FP` 為誤擾成本、`C_FN` 為漏幫成本）。

**理解檢查**：在 GUMBO 的期望效用公式裡，若把「不合時宜的打斷成本 `C_FP`」調高，系統行為會怎麼變？**答案判準**：打斷的期望效用下降，模型需要更高的信心度 `P(τ)` 或更高的收益 `B` 才會開口，減少干擾但可能漏掉部分邊緣建議（第 27 頁）。

### 第 30–50 頁：Next Action Prediction、主動性評測與雙代理 Coco

<a href="https://web.stanford.edu/class/cs329z/slides/lecture19.pdf#page=30" data-slide-page="30">投影片第 30–50 頁</a>

[第 32–38 頁](https://web.stanford.edu/class/cs329z/slides/lecture19.pdf#page=32)介紹 Next Action Prediction（NAP）：給定過去事件序列預測接下來 `h` 步動作，搭配從 1,800 小時螢幕錄影、190 萬張截圖與 36 萬筆標註動作建出的 NAPsack 資料集；LongNAP 在預測前先檢索長程歷史上下文，超越基準 39.4%，也觀察到行為較具習慣性的使用者更可預測，而且這類預測任務只需「持續看並等待真實後續」就能拿到獎勵訊號（[第 36–37 頁](https://web.stanford.edu/class/cs329z/slides/lecture19.pdf#page=36)）。

[第 40–45 頁](https://web.stanford.edu/class/cs329z/slides/lecture19.pdf#page=40)談主動性評測的四個面向（Timing 時機、Boundaries 邊界、Relevance 相關性、Outcome 結果）：Lu 等人（2024）以人類接受／拒絕訓練獎勵模型（91.8% F1）自動給分；Tang 等人（2026）把「何時幫忙」（二元分類）與「怎麼幫忙」（內容相關性）拆開衡量。[第 46–50 頁](https://web.stanford.edu/class/cs329z/slides/lecture19.pdf#page=46)以開源主動助理 **Coco**（Shao 等人，Deep Personalization）為案例：拆成常駐的 Observer agent（學何時觸發）與按需啟動的 Execution agent，利用兩種學習訊號——使用者互動回饋（讚／踩、修改提示、主動發問）與工作流卡住啟發式（重複做同一操作）——在為期一週、10 位使用者的實測裡，將時機合宜度（Macro-averaged F1 proxy）從 0.199 提升到 0.515（2.59 倍，見[第 50 頁](https://web.stanford.edu/class/cs329z/slides/lecture19.pdf#page=50)）。

### 第 51–59 頁：六大隱私對策、本機算力實測與七個開放問題

<a href="https://web.stanford.edu/class/cs329z/slides/lecture19.pdf#page=51" data-slide-page="51">投影片第 51–59 頁</a>

常駐觀察給了更多脈絡，也放大暴露面。[第 53–54 頁](https://web.stanford.edu/class/cs329z/slides/lecture19.pdf#page=53)列出六組問題與對應防禦：情境隱私→情境完整性檢查、常駐觀察→最小化／本機端擷取、旁觀者資料（別人的信件與對話出現在你的螢幕上）→第三方去敏、敏感推論（健康與財務）→採 opt-in 主動同意、未授權揭露→分享前確認、提示注入→隔離不可信內容。

[第 55–56 頁](https://web.stanford.edu/class/cs329z/slides/lecture19.pdf#page=55)展示本機算力的可行性：在單台 DGX Spark 上跑 Qwen3.5-35B-A3B-FP8，首 token 延遲 2.8 秒、整體延遲 7.5 秒，達到 Coco 的即時互動門檻，而且同一張本機 GPU 可以一邊跑 Observer、一邊拿你的回饋持續微調。[第 58 頁](https://web.stanford.edu/class/cs329z/slides/lecture19.pdf#page=58)留下七個開放問題收束全課：何時打斷才算剛好、怎麼知道幫忙真的有用、該記住／忘記／永不使用什麼、怎麼確保行動安全、常駐成本誰負擔得起、**這到底是誰的 agent**（平台方可能夾帶互動率或導購誘因），以及旁觀者效應。

**理解檢查**：把常駐觀察模型搬到本機 GPU 跑，就能解決第 53 頁列出的所有隱私問題嗎？**答案判準**：不能。本機執行處理的是「常駐截圖不上雲」，但旁觀者資料去敏、健康／財務等敏感推論的 opt-in、分享前確認與提示注入隔離，仍需在系統設計與權限層各自實作（第 53–55 頁）。

## 主動協助之前，先回答觀察、推測與介入

以下把投影片的四階段拆解接回指定讀物，用繁中工作現場的合約例子檢驗 GUM、Next Action Prediction 與開放問題的邊界。

### 觀察不是使用者意圖的同義詞

繁中工作者反覆打開一份英文合約，可能想翻譯、核對版本，也可能只是等同事回覆。GUM 的[論文](https://arxiv.org/html/2505.10831)將非結構化觀察整理成可更新的自然語言命題；命題是帶不確定性的使用者模型，不是使用者親口授權。保留證據與修正能力，才能避免一次錯誤推測長期影響後續協助。

### 預測下一步，也還沒決定該不該幫

[Next Action Prediction](https://arxiv.org/html/2603.05923)研究從人機互動預測後續動作。預測「使用者可能寄信」與決定「現在替他寄」是不同層。前者要測預測是否符合行為，後者還要考慮價值、打擾與授權。本文的合約例子適合先提出可關閉的摘要建議；涉及寄送、修改文件或對外承諾時，另查可執行範圍。

### 期末驗收要保留無介入的選項

做一張原創測試表：有用而適時、有用但太頻繁、推測錯誤、使用者拒絕後仍出現。分別檢查建議品質、觸發時機與停止機制。把不出手列為合理輸出，才能避免系統為了「主動」而持續打斷。Gumbo 的[研究展示](https://generalusermodels.github.io/)提供設計實例，不能把研究展示的能力直接當成所有部署都已成熟。

**理解檢查**：下一步預測很準，為什麼使用者仍可能關掉助理？**答案判準**：預測準確只處理行為估計；介入可能太頻繁、價值太低，或觀察與資料保存超出接受範圍。應分別測量與調整，而非只提高預測分數。

## 讀物 1｜General User Models

原文：[General User Models](https://arxiv.org/abs/2505.10831)

### TL;DR

GUM 以Propose、Retrieve、Revise、Audit維護自然語言命題與信心，再支援Gumbo的協助。

### 編輯判斷

| 面向 | 閱讀判斷 |
| --- | --- |
| 核心問題 | 長期觀察如何成為可更新、可質疑的使用者模型？ |
| 證據與邊界 | 76.15%與confidence10樣本全對是特定評估；五人五天部署仍是小樣本，computer use在評估關閉。 |

### 領域背景

個人助理需要長期脈絡，卻不能把每次觀察直接當成永久事實；命題需保留不確定性與修正。

### 中階導讀

**方法。** 從觀察提出命題，檢索相關記憶、修訂衝突並稽核寫入，再讓建議系統查詢命題。

[GUM](https://arxiv.org/abs/2505.10831) 的輸入是任何非結構化觀察，例如螢幕截圖。輸出是一組自然語言命題，每個命題帶一個信心分數。看到婚禮邀請，寫下使用者受邀參加朋友的婚禮；看到你反覆改草稿又切去讀相關文獻，寫下使用者被合作者的意見卡住了。前者信心高，後者信心低，系統都誠實標出來。

架構是四個模組。Propose 把觀察翻成命題，Retrieve 撈出相關的舊命題當脈絡，Revise 隨新證據修正，Audit 在寫入前擋掉使用者不會想被記下的東西。螢幕理解用 [Qwen 2.5 VL](https://github.com/QwenLM/Qwen2.5-VL)，命題推理用 [Llama 3.3 70B](https://www.llama.com/)，兩條都是開放路線。論文刻意選開放模型，目標是讓資料不必送往第三方平台。實作中 Llama 跑在私有伺服器上，命題的存取權只屬於使用者。

例子很有說服力。第一作者的 GUM 替他找到婚禮租西裝的地點，還自動受限於他的預算。GUM 也能幫 prompt 補上脈絡：你正在寫哪一段、讀過哪篇論文，於是 help me with this section 這種沒頭沒尾的請求也能直接可用。這正是 [第 3 堂](/posts/ai/2026-09-10-stanford-cs329z-lecture-03-rag)的 RAG 想補的 grounding，只是來源從檢索庫換成你的電腦使用痕跡。

[GUM 論文](https://arxiv.org/html/2505.10831)在以電子郵件為資料的評估中，報告命題平均準確度 76.15%；信心分數為 10 的命題，在該受測樣本裡被評為全部正確。這不保證未來高信心命題都正確。另有五位參與者使用五天的螢幕部署，提供小規模的校準與使用經驗證據，不能外推為普遍效果。

[Gumbo](https://generalusermodels.github.io/) 是建在 GUM 上的示範應用。它持續看螢幕、養一份 GUM、從中挖掘建議。挖到之後不急著打斷你，先算一筆期望效用：建議有用的機率乘上好處，對上打擾錯誤的成本。這套算法來自 [Horvitz 的 mixed-initiative 框架](https://dl.acm.org/doi/10.1145/302979.303030)，GUM 剛好補上它當年最缺的現成成本效益估計。

怕建議一次湧入，另有節流機制，每分鐘最多出現一則。通過門檻的建議，能做的自己先做：查資料、跑程式、整理檔案，做到不能再做為止才呈現。做完接受按讚或倒讚，回饋直接餵回 GUM，變成新的觀察。論文也老實寫下邊界：評估時 computer use 功能保持關閉，因為太慢且多 bug。

課表上的 Next Action Prediction 有具體所指。Shaikh 等人的後續工作把「從多模態電腦使用痕跡預測下一步行動」形式化成任務，正是 Gumbo 這條 pipeline 指向的能力。完整小評見文末 Course Material 對照。

```diagram
title: Proactive 多了一道打斷判斷
desc: 從觀察與使用者模型產生建議，再以有用程度與打擾成本判斷是否呈現協助。
caption: 依上文 Gumbo 機制簡化；圖中省略 GUM 內部模組與節流機制。
---
<svg viewBox="0 0 440 544"><path class="dg-line" d="M220 88V128" marker-end="url(#arrow)"/><path class="dg-line" d="M220 192V232" marker-end="url(#arrow)"/><path class="dg-line" d="M220 328V372Q220 380 212 380H120Q112 380 112 388V448" marker-end="url(#arrow)"/><path class="dg-line" d="M380 280H400Q408 280 408 288V404Q408 412 400 412H340Q332 412 332 420V448" marker-end="url(#arrow)"/><rect class="dg-box" x="20" y="16" width="400" height="72" rx="6"/><text class="dg-label" x="220.0" y="52.0" text-anchor="middle" dominant-baseline="central">觀察與使用者模型</text><rect class="dg-box" x="40" y="128" width="360" height="64" rx="6"/><text class="dg-label" x="220.0" y="160.0" text-anchor="middle" dominant-baseline="central">產生候選建議</text><path class="dg-box" d="M220 232L380 280L220 328L60 280Z"/><text class="dg-label" x="220" y="280" text-anchor="middle" dominant-baseline="central">值得打斷？</text><rect class="dg-box dg-box--accent" x="16" y="452" width="192" height="72" rx="6"/><text class="dg-label" x="112.0" y="488.0" text-anchor="middle" dominant-baseline="central">呈現已準備協助</text><rect class="dg-box" x="240" y="452" width="184" height="72" rx="6"/><text class="dg-label" x="332.0" y="488.0" text-anchor="middle" dominant-baseline="central">暫不打斷</text><text class="dg-edge" x="164" y="356" text-anchor="middle" dominant-baseline="central">值得</text><text class="dg-edge" x="376" y="352" text-anchor="middle" dominant-baseline="central">否</text></svg>
```

Audit 模組用[脈絡完整性](https://arxiv.org/abs/2505.10831)原則過濾觀察。白話問一句：這份資訊被記下來，符合它原本出現的場合嗎。評估結論很誠實：大致守規矩，但破例的時候都很嚴重。這正是第 19 堂把隱私與信任和 proactive 放在同一堂的原因。reactive agent 犯錯，你至少在場；proactive agent 犯錯，經常是你不在場的時候。

論文另闢一節談 privacy paradox。同一批參與者既想要記得夠多的助理，又對白紙黑字的命題感到不自在。看到自己的習慣被寫成命題，有人直說感覺怪怪的。這題沒有技術解，只有取捨：記得多，幫得多，也錯得多。

這裡也回扣 [第 1 堂](/posts/ai/2026-09-09-stanford-cs329z-lecture-01-compound-ai-systems) 的系統觀。GUM 的四個模組沒有一個是模型本身，全是模型之外的工程：觀察、稽核、檢索、修正。好成績依然是系統堆出來的，只是這次堆的是關於你的系統。

**證據與結果。** 研究展示可校準的命題模型與主動助理原型，同時記錄隱私不安與小樣本部署限制。

### 深入要點

- Audit決定哪些命題值得寫入，Revise處理既有命題更新；隱私與一致性是不同責任。
- Gumbo先估計建議效用再節流，預測使用者需要與決定是否打斷是兩道判斷。

### Reviewer 一句話評

記得更多與幫得更好，是兩個要分開驗證的主張。

### 給你的 take-away

讓使用者看見、修正與刪除推測，並把主動介入與資料保存分別設定。

## 讀物 2｜Learning Next Action Predictors

原文：[Learning Next Action Predictors](https://arxiv.org/abs/2603.05923)

### TL;DR

LongNAP 結合參數學習與上下文歷史，用連續手機操作紀錄預測後續行動並以語意相似度評估。

### 編輯判斷

| 面向 | 閱讀判斷 |
| --- | --- |
| 核心問題 | 長期人機互動紀錄能否改善下一步行動預測？ |
| 證據與邊界 | 20位使用者與逾36萬行動來自特定資料蒐集；LLM judge分數不是行動授權或介入價值。 |

### 領域背景

跨時間的操作紀錄包含習慣與當前脈絡，預測任務要區分長期偏好和眼前畫面。

### 中階導讀

**方法。** 將連續操作轉成action序列，以長期歷史和當前脈絡預測下一步，再比對真實後續動作。

**證據與結果。** LongNAP在論文的下一步語意預測比較中優於列出的微調與prompt基線；這衡量的是預測而非代理完成。

### 深入要點

- 大量action標籤由視覺語言模型整理，標註誤差會影響訓練與評估。
- 參數記憶與上下文歷史保存不同資訊，使用者切分方式會影響泛化解讀。

### Reviewer 一句話評

預測準確不會自動產生介入授權。

### 給你的 take-away

先分別測下一步預測、建議有用程度與打擾成本，不用單一相似度取代三者。

## 讀物 3｜OpenClaw

原文：[OpenClaw](https://github.com/openclaw/openclaw)

### TL;DR

專案以本機Gateway接模型與通道，提供個人助理的執行入口；本文只把它當開源實作對照。

### 編輯判斷

| 面向 | 閱讀判斷 |
| --- | --- |
| 核心問題 | 主動個人助理如何接到日常模型與通訊通道？ |
| 證據與邊界 | 開源專案的功能不是GUM研究結果，也不表示所有通道與權限預設安全。 |

### 領域背景

把個人助理接上通訊通道，會同時增加可用資訊與可造成外部影響的動作。

### 中階導讀

**方法。** 由Gateway管理個人助理與啟用通道，依設定連接模型，再由對應通道接收與呈現協助。

**證據與結果。** 公開程式展示個人助理可接多種通道的工程路線，本文不引用其benchmark或宣稱它通過隱私驗收。

### 深入要點

- 本機Gateway與遠端模型是不同資料邊界，本機執行不代表資料絕不離開裝置。
- 通訊通道會引入外部輸入與外送能力，需各自檢查來源信任與發送權限。

### Reviewer 一句話評

先理解通道與權限，再談主動程度。

### 給你的 take-away

先列出啟用的通道、資料與可執行動作，再逐項確認權限與停用方式。

## 它在課程裡的位置

第 19 堂把 agent 的起點從指令換成觀察，也是最後一堂正課。課程在 12/9 以期末 Demo Day 收尾；[最終回導讀](/posts/ai/2026-09-10-stanford-cs329z-demo-day-frontiers)整理 Demo Day 安排，並把 multimodal、web 與 computer-use agent 的開放問題當成延伸閱讀。

## 本堂 Course Material 對照

- 官方投影片：[lecture19.pdf](https://web.stanford.edu/class/cs329z/slides/lecture19.pdf)（共 59 頁，本文已依實體頁碼帶讀；確認官方堂次為第 19 堂）
- 指定閱讀：Shaikh 等人〈Creating General User Models from Computer Use〉（本文深讀）
- 延伸閱讀：Shaikh 等人〈Learning Next Action Predictors from Human-Computer Interaction〉、Steinberger〈OpenClaw〉（皆本文深讀）
- 課表原文：[CS329Z 官網](https://cs329z.stanford.edu/)

## 課程影片來源

- 錄影：[Proactive AI Agents: When Should AI Act on Its Own? | Stanford CS329Z Lecture 16 with Diyi Yang](https://www.youtube.com/watch?v=qGPH0rxoBwE)（Stanford Online 頻道，2026-12-04 上架，全片約 62 分鐘）。YouTube 標題不計客座場次，把本站第 19 堂編為 Lecture 16；官方課表 12/2 這一列的 Video 連結就是這支。
- 官方投影片：[lecture19.pdf](https://web.stanford.edu/class/cs329z/slides/lecture19.pdf)
- [全課程播放清單](https://www.youtube.com/playlist?list=PLPRcF5HR02_U)、[官方課程／講次來源](https://cs329z.stanford.edu/)
- 本文依公開投影片（實體頁碼）與指定讀物整理，沒有依錄影字幕核對內容。
- 查核日期：2026-12-30。

## 更新紀錄

- 2026-12-30：依官方公開投影片 `lecture19.pdf`（59 頁）新增實體頁碼投影片導讀（2026 產品版圖與混合主動史、三種常駐設計與 GUMBO 打斷公式、LongNAP 與雙代理 Coco 實測、六大隱私對策與本機算力），並更新摘要與教材對照；既有三篇讀物深讀保留不變。
- 2026-12-08：網址改成依官方課表的堂數編號（舊網址 `lecture-18-proactive-agents`），舊網址會自動轉到這裡。
- 2026-12-07：Stanford Online 已公開本堂錄影（12/4 上架，官方課表已掛上影片連結），狀態改為已附影片並嵌入播放器，改寫影片來源區。本文仍依官方課表與指定讀物整理，未依錄影字幕核對內容。


- 2026-12-01：官網在 11/9、11/16 加入兩堂客座課，本堂順延為 12/2（週三），堂次依順序推算為第 19 堂，官方名稱改為 Personal Agents；12/2 不再有前沿主題課，課程以 12/9 的期末 Demo Day 收尾。同步更新日期、講次與下一篇的指引，並刪去綁舊日期的互評截止提醒。
- 2026-11-28：即時重查影片來源。Stanford Online 已陸續公開上架本課程錄影，本篇涵蓋的講次尚未上架，狀態不變，只更新查核日期。
- 2026-11-09：即時重查影片來源，官方頁面與公開頻道的狀態不變，只更新查核日期。
- 2026-10-29：系列由一週一篇改為一堂一篇。本篇收錄 Lecture 18（11/30 週一）的內容，原屬「第 11 週：從等指令到先出手」導讀；以下保留拆分前的紀錄。
- 2026-10-23：依第一堂模板重整教材狀態、機制、情境與理解檢查；將指定閱讀深讀與課堂預習分開。
- 2026-10-23：將既有教學內容補成圖解與必要對照表；本次未重新查證數據、課表或研究結果。
- 2026-10-10：標註影片狀態，核對錄影來源與取得方式。
- 2026-09-12：在系列回顧與課表對照中明示 Week 10 為感恩節停課週，避免 Week 9 直接跳到 Week 11 造成漏文疑慮。
- 2026-10-10：重查影片狀態。官方 Logistics 頁寫明錄影需登入課程 Canvas，實際開啟入口確認有登入牆，也沒有找到公開錄影；狀態改為需登入。

## 參考資料

- 站內：[第 18 堂：Coding & Software Agents](/posts/ai/2026-09-10-stanford-cs329z-lecture-18-coding-agents)、[最終回：期末 Demo Day 與延伸前沿主題](/posts/ai/2026-09-10-stanford-cs329z-demo-day-frontiers)、[CS329Z 總導讀](/posts/ai/2026-08-21-stanford-cs329z-engineering-ai-agents)
- 課程：[CS329Z 官網課表](https://cs329z.stanford.edu/)
- 原文：[Shaikh et al., Creating General User Models from Computer Use, UIST 2025](https://arxiv.org/abs/2505.10831)、[Shaikh et al., Learning Next Action Predictors from Human-Computer Interaction](https://arxiv.org/abs/2603.05923)、[GUM 專案頁與開源套件](https://generalusermodels.github.io/)、[Horvitz, Principles of Mixed-Initiative User Interfaces, CHI 1999](https://dl.acm.org/doi/10.1145/302979.303030)

---
title: "AI Engineer 面試日練 — 2026-12-06：Behavioral & 本週回顧"
date: 2026-12-06
category: daily
type: digest
tags: [ai-engineer-interview, daily, behavioral]
lang: zh-TW
description: "星期日主題 Behavioral：用一個「模型升版後 production 悄悄變差，卻沒有人該負責查」的情境練 STAR，再回顧這週從 bias-variance 到 agentic RAG 論文的六個主題。"
tldr: "行為面試問的不是你多厲害，是你在沒有明確 owner 的production 問題前，會不會主動把模糊的「感覺變差」轉成可驗證的 eval 流程，再把這個流程變成團隊的長期防線。"
series:
  name: "AI Engineer 面試日練"
  order: 109
---

> :globe: [English version](/posts/daily/2026-12-06-ai-interview-daily-en)

## 本週行為面試練習

### 故事框架：推動跨團隊建立 production 模型的 eval 防線

**情境**：你是公司核心推薦模型的 AI Engineer。某次例行的 embedding 模型升版上線兩週後，業務團隊開始收到零散的客訴，說「推薦品質變差了」。沒有任何監控指標觸發告警，資料團隊、MLOps 團隊跟你的團隊都說「不是我們的問題」，升版的 PR 審核記錄也顯示當時 offline 指標全部正常甚至略升。

**任務**：你被要求在一週內給出「這次升版到底有沒有造成品質下降」的明確結論，同時這件事沒有被排進任何人的 OKR，三個團隊都只有一半的動機配合你查。

**行動**：你先把「變差了」這個模糊說法拆解成可驗證的問題——不是去爭論感覺對不對，而是去建立證據鏈。具體做法分三層：第一層，從 production log 拉出升版前後各兩週的真實推薦結果，依任務類型（新使用者 cold start、重複購買、長尾商品）切片比較線上 CTR 與退貨率，而不是只看整體平均；第二層，針對你懷疑的 cold start 切片，手動標註 200 筆樣本建一個小型但乾淨的 eval set，跑新舊兩版 embedding 模型做離線 A/B；第三層，把落差量化後寫成一份跨團隊都能看懂的對照報告，附上「如果不是這次升版造成的，應該觀察到什麼」的反證路徑，而不是只給結論。報告產出後，你主動邀資料、MLOps 兩個團隊一起看數據，把對話焦點從「誰的錯」轉成「下次升版要加哪個監控」。

**結果**：你確認問題出在 cold start 切片的 embedding 相似度分布漂移，整體平均指標被其他切片蓋過去才沒觸發告警；你推動的「依任務類型切片監控 + 每次升版前跑固定 eval set」流程上線後，同類型的升版回退需求從平均每季 1-2 次降到之後兩個季度 0 次。

```diagram
title: 升版品質爭議怎麼查證
desc: 先依任務類型切片比較升版前後的 production 指標找落差，用離線 eval set 複現後才寫跨團隊報告，推動把切片監控與升版前 eval 變成常態流程。
caption: 簡化示意：實際查證時還要一併確認資料管線與特徵分佈是否同步漂移。
step: 先依任務類型（新使用者、重複購買、長尾商品）切片比較升版前後的 production 指標
step: 判斷 cold start 切片是否真的有落差，沒有就先排除是這次升版造成
step: 有落差就手動標 200 筆樣本建 eval set，離線重跑新舊版本比較
step: 判斷離線結果是否複現同樣的落差，沒複現就回頭查其他原因
step: 複現了就寫成跨團隊都看得懂的對照報告，推動把切片監控與升版前 eval 變成常態流程
---
<svg viewBox="0 0 640 548">
  <path class="dg-line" d="M280 34V56" marker-end="url(#arrow)" data-step="1"/>
  <path class="dg-line" d="M280 108V140" marker-end="url(#arrow)" data-step="2"/>
  <path class="dg-line dg-line--warn" d="M376 188H428" marker-end="url(#arrow-warn)" data-step="2"/>
  <path class="dg-line" d="M280 232V264" marker-end="url(#arrow)" data-step="2"/>
  <path class="dg-line" d="M280 316V348" marker-end="url(#arrow)" data-step="4"/>
  <path class="dg-line dg-line--warn" d="M376 396H428" marker-end="url(#arrow-warn)" data-step="4"/>
  <path class="dg-line dg-line--accent" d="M280 440V472" marker-end="url(#arrow-accent)" data-step="4"/>

  <circle class="dg-dot" cx="280" cy="28" r="6" data-step="1"/>

  <g data-step="1">
    <rect class="dg-box" x="140" y="60" width="280" height="48" rx="6"/>
    <text class="dg-label" x="280" y="84" text-anchor="middle" dominant-baseline="central">依任務類型切片比較指標</text>
  </g>

  <g data-step="2">
    <path class="dg-box" d="M280 144L376 188L280 232L184 188Z"/>
    <text class="dg-label" x="280" y="178" text-anchor="middle" dominant-baseline="central">有落差?</text>
    <text class="dg-sub" x="280" y="200" text-anchor="middle" dominant-baseline="central">依任務切片比對</text>
  </g>

  <g data-step="2">
    <rect class="dg-box dg-box--warn" x="432" y="164" width="144" height="48" rx="6"/>
    <text class="dg-label" x="504" y="188" text-anchor="middle" dominant-baseline="central">先排除升版因素</text>
  </g>

  <g data-step="3">
    <rect class="dg-box" x="140" y="268" width="280" height="48" rx="6"/>
    <text class="dg-label" x="280" y="292" text-anchor="middle" dominant-baseline="central">建 200 筆 eval set 做 A/B</text>
  </g>

  <g data-step="4">
    <path class="dg-box" d="M280 352L376 396L280 440L184 396Z"/>
    <text class="dg-label" x="280" y="386" text-anchor="middle" dominant-baseline="central">離線複現落差?</text>
    <text class="dg-sub" x="280" y="408" text-anchor="middle" dominant-baseline="central">200 筆標註樣本</text>
  </g>

  <g data-step="4">
    <rect class="dg-box dg-box--warn" x="432" y="372" width="144" height="48" rx="6"/>
    <text class="dg-label" x="504" y="396" text-anchor="middle" dominant-baseline="central">查其他原因</text>
  </g>

  <g data-step="5">
    <rect class="dg-box dg-box--accent" x="140" y="476" width="280" height="56" rx="6"/>
    <text class="dg-label" x="280" y="496" text-anchor="middle" dominant-baseline="central">跨團隊報告</text>
    <text class="dg-sub" x="280" y="516" text-anchor="middle" dominant-baseline="central">推動升版前 eval 常態化</text>
  </g>

  <text class="dg-edge dg-text--warn" x="402" y="176" text-anchor="middle" dominant-baseline="central" data-step="2">否</text>
  <text class="dg-edge" x="290" y="250" text-anchor="start" dominant-baseline="central" data-step="2">是</text>
  <text class="dg-edge dg-text--warn" x="402" y="384" text-anchor="middle" dominant-baseline="central" data-step="4">否</text>
  <text class="dg-edge" x="290" y="458" text-anchor="start" dominant-baseline="central" data-step="4">是</text>
</svg>
```

### 怎麼講這個故事

- Dos：先講你怎麼把模糊抱怨轉成可驗證問題（這是面試官最想聽的部分），再講結果；用「切片比較」取代「整體平均」這種具體技術細節證明你真的做過，不是背故事。
- Dos：強調你主動把「誰的錯」的對話轉向「怎麼防下次」，這是 senior 訊號；量化結果一定要有數字（即使是估計值也要講清楚怎麼估）。
- Don'ts：不要把這題講成單純的技術除錯題，漏掉「沒人負責、團隊各有一半動機」這個組織層面的困難，那才是行為面試真正要考的部分。
- Don'ts：不要在結尾把功勞都攬在自己身上，行為面試官會追問「團隊其他人做了什麼」，誠實分配功勞比說「我一個人搞定」更可信。

## 本週回顧

| 星期 | 主題 | 練了什麼 | 自評 |
|---|---|---|---|
| Mon | ML Fundamentals | 不平衡資料下 accuracy 會失真，練習用 bias-variance、L1/L2、precision/recall/F1 跟 train/validation/test 切分組成完整診斷鏈 | 待自填 |
| Tue | Deep Learning & NLP | MoE 的 router 怎麼用 top-k+softmax 選 expert，balance loss 要跨整個訓練步驟加總才看得出真實失衡，推論端用 Expert Parallelism + EPLB 解熱點 | 待自填 |
| Wed | ML System Design | 用 Twilio 規模的 API 流量練 feature store、候選生成＋排序、offline/online 指標與 drift 監控串成一條 pipeline | 待自填 |
| Thu | LLM & Agent Engineering | OpenAI 真實面試題：客戶說模型升版後變差，怎麼拉 production trace、建 eval set、依任務切片查證，而不是憑感覺反駁 | 待自填 |
| Fri | Coding | NumPy 不寫 for 迴圈算 minADE/minFDE，同時處理每個場景有效時間步長度不同的 broadcasting 與 mask | 待自填 |
| Sat | Paper Reading | ViBES：把一次性多模態 RAG 改成有工具預算限制的 agentic RAG，獎勵同時看答案對不對跟有沒有找到 gold evidence | 待自填 |

今天的 behavioral 故事其實把這週兩個主題串起來了：Thursday 的「模型升版被客戶說變差」是技術查證的一半，今天補上的是「沒人負責查、三個團隊各有一半動機」這個組織面的另一半——面試官通常會把這兩題包在同一輪裡追問。

## 下週預告

下週主題輪替不變（Mon ML Fundamentals → Sun Behavioral），但內容會換新的面試題與論文。目前 `interview-focus.json` 的七個主題權重全部是 1，沒有加練項目；如果這週練下來覺得某個主題特別卡（例如 Wed 的系統設計或 Fri 的 NumPy 向量化），可以把對應主題在 `src/data/interview-focus.json` 的權重調到 2-3，下週就會在固定日之外額外抽到。

## 參考資料

- [STAR Interview Questions: What They Are + How to Answer Them（Coursera）](https://www.coursera.org/articles/star-interview-questions) — 本篇 STAR 故事框架與「Dos/Don'ts」的標準寫法參照
- [Qualcomm Machine Learning Engineer Interview: Questions & Prep（knok.work）](https://knok.work/blog/qualcomm-machine-learning-engineer-interview.html) — 四週準備計畫中「第四週行為面試 + 模擬面試」的具體作法,佐證本篇「量化結果、避免模糊說法」的建議
- [AI Engineering Interview Questions, Company-Wise（GitHub, pallavi-shekhar）](https://github.com/pallavi-shekhar/ai-engineering-interview-questions-company-wise) — 列出多家 AI 公司面試迴圈中 behavioral／「Jedi」輪的實際位置與配套考核項目

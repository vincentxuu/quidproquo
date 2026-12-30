---
title: "AI Engineer 面試日練 — 2026-11-29：Behavioral & Weekly Review"
date: 2026-11-29
category: daily
type: digest
tags: [ai-engineer-interview, daily, behavioral]
lang: zh-TW
description: "星期日主題 Behavioral & Weekly Review：2026 年底不少團隊的行為面試已經從「背概念」轉向「給你一個真實的品質判斷情境，看你怎麼定義可接受的門檻」；用一個「production 摘要功能被回報『感覺變差』但沒人能量化」的 STAR 故事練這種題型，再回顧本週七天。"
tldr: "今天的核心故事是沒有人給你明確的對錯門檻時，怎麼把一次模糊的『感覺變差』判斷，變成業務關係人認可、之後每次部署都能重複跑的評測；面試官要驗證的不是你的直覺準不準，是你有沒有把直覺變成一套別人也能用的方法。"
series:
  name: "AI Engineer 面試日練"
  order: 102
---

> :globe: [English version](/posts/daily/2026-11-29-ai-interview-daily-en)

## 本週行為面試練習

### 故事框架：在沒有明確門檻的情況下，把品質判斷變成可重複的測試

**情境**：你是一個三人 AI 團隊裡負責一個 production 摘要功能的工程師，這個功能幫客服團隊把長篇對話記錄摘要成重點清單。某天開始，陸續有幾個客服人員在內部頻道說「最近的摘要感覺比較常漏掉重點」，但沒有人能說出具體是哪種漏掉、漏掉的比例是多少——團隊從來沒建過任何自動化的品質回歸測試，也沒有人定義過「摘要漏掉多少算可以接受」。你被要求在一週內決定：這個功能要不要先降級回舊版本。

**任務**：你被期待在沒有明確規格、沒有既有基準線的情況下，自己判斷目前的品質到底有沒有退步，而且這個判斷不能只是你一個人的直覺——要讓業務端的人也能認同，還要變成以後每次部署都能重複跑的東西，不是解決完這次事件就沒了。

**行動**：我做了三件事。第一，不急著下結論，先找十個客服人員覺得「有問題」的真實對話記錄，自己逐一讀過摘要輸出，把「漏掉重點」拆成三種具體錯誤模式——漏掉對話裡的決議事項、漏掉客戶明確提出的時間承諾、把次要抱怨誤判成主要訴求。第二，拿著這三種錯誤模式去找兩個資深客服主管，請他們針對二十個新的對話樣本的摘要輸出，各自標註「可接受」或「不可接受」，並且在標「不可接受」時指出屬於哪一種錯誤模式——這一步的目的是讓判斷標準不是我一個人定的，而是跟真正要用這個功能的人對齊過的。第三，把這二十個標好的樣本整理成一個固定的分級評測集，寫一支腳本自動跑現在的模型輸出，算出三種錯誤模式各自的發生率，再跟兩週前的模型版本跑同一組樣本比對差異。

```diagram
title: 從「感覺變差」到可重複的品質判斷測試
desc: 客服回報品質變差但沒有具體數字時，先收集真實失敗案例拆出錯誤模式，再找業務關係人標註可接受範圍，組成分級評測集量化通過率；通過率未達關係人認可的門檻就卡住上線並列出失敗案例，達到門檻則放行，並把這組評測存成以後每次部署都要跑的回歸測試。
caption: 簡化示意：實際執行時這組評測集會隨新的失敗案例持續擴充，這裡只畫第一輪建立的流程。
---
<svg viewBox="0 0 640 530">
  <path class="dg-line" d="M280 34V56" marker-end="url(#arrow)"/>
  <path class="dg-line" d="M280 108V140" marker-end="url(#arrow)"/>
  <path class="dg-line" d="M280 192V224" marker-end="url(#arrow)"/>
  <path class="dg-line" d="M280 276V318" marker-end="url(#arrow)"/>
  <path class="dg-line dg-line--warn" d="M376 366H428" marker-end="url(#arrow-warn)"/>
  <path class="dg-line dg-line--accent" d="M280 410V446" marker-end="url(#arrow-accent)"/>

  <circle class="dg-dot" cx="280" cy="28" r="6"/>

  <rect class="dg-box" x="184" y="60" width="192" height="48" rx="6"/>
  <text class="dg-label" x="280" y="78" text-anchor="middle" dominant-baseline="central">客服回報品質變差</text>
  <text class="dg-sub" x="280" y="98" text-anchor="middle" dominant-baseline="central">但沒有具體數字</text>

  <rect class="dg-box" x="184" y="144" width="192" height="48" rx="6"/>
  <text class="dg-label" x="280" y="162" text-anchor="middle" dominant-baseline="central">收集真實失敗案例</text>
  <text class="dg-sub" x="280" y="182" text-anchor="middle" dominant-baseline="central">拆出具體錯誤模式</text>

  <rect class="dg-box" x="184" y="228" width="192" height="48" rx="6"/>
  <text class="dg-label" x="280" y="246" text-anchor="middle" dominant-baseline="central">業務關係人標註</text>
  <text class="dg-sub" x="280" y="266" text-anchor="middle" dominant-baseline="central">可接受／不可接受</text>

  <path class="dg-box" d="M280 322L376 366L280 410L184 366Z"/>
  <text class="dg-label" x="280" y="356" text-anchor="middle" dominant-baseline="central">評測通過率</text>
  <text class="dg-sub" x="280" y="378" text-anchor="middle" dominant-baseline="central">達到門檻？</text>

  <rect class="dg-box dg-box--warn" x="432" y="338" width="160" height="56" rx="6"/>
  <text class="dg-label" x="512" y="356" text-anchor="middle" dominant-baseline="central">卡住上線</text>
  <text class="dg-sub" x="512" y="378" text-anchor="middle" dominant-baseline="central">列出具體失敗案例</text>

  <rect class="dg-box dg-box--accent" x="184" y="450" width="192" height="60" rx="6"/>
  <text class="dg-label" x="280" y="470" text-anchor="middle" dominant-baseline="central">放行並存成回歸測試</text>
  <text class="dg-sub" x="280" y="492" text-anchor="middle" dominant-baseline="central">用於以後每次部署的閘門</text>

  <text class="dg-edge dg-text--warn" x="404" y="356" text-anchor="middle" dominant-baseline="central">否</text>
  <text class="dg-edge" x="292" y="428" text-anchor="start" dominant-baseline="central">是</text>
</svg>
```

**結果**：比對結果顯示，新版本在「漏掉時間承諾」這個錯誤模式上發生率從舊版本的 6% 升到 19%，但另外兩種錯誤模式其實是改善的；兩位客服主管看到這個拆解後，一致認同「漏掉時間承諾」是不可接受的，但整體不需要整個降級回舊版本，只要先修這一個錯誤模式。我們當天就針對這個情況在 prompt 裡加了明確規則，重跑評測，發生率降到 4%，隔天上線，整個決策只花了原本預估一週的三分之一時間。更長期的影響是，這個二十樣本的分級評測集後來變成團隊每次部署前的固定檢查項，三個月內又因為新的失敗案例擴充到六十個樣本，再也沒有發生「只憑感覺說品質變差」卻查不出原因的情況。

### 怎麼講這個故事

- **Dos**：先講清楚「沒有人給你明確的對錯門檻」這個事實，再講你怎麼靠真實案例跟業務關係人一起造出判斷標準——面試官要聽的是你怎麼在模糊裡建立結構，不是你本來就知道答案。
- **Dos**：強調你把一次性的判斷變成「之後任何人都能重複跑」的測試，這是把個人判斷力變成團隊資產的關鍵差異，也是 2026 年行為面試越來越愛問的點：不少團隊已經把「給你一組真實輸出，問你怎麼判斷可不可以上線」當成比背技術名詞更能看出判斷力的題型。
- **Don'ts**：別把故事講成「我憑經驗直覺就知道變差了」——這聽起來像缺乏方法論，面試官想聽的是你怎麼把直覺拆解成可驗證的標準，而不是你的直覺有多準。
- **Don'ts**：別省略找業務關係人一起標註可接受範圍的步驟——如果聽起來像你一個人關起門定義標準，容易被質疑武斷，也錯過展現跨職能協作能力的機會。

## 本週回顧

| 星期 | 主題 | 練了什麼 | 自評 |
|---|---|---|---|
| Mon | ML Fundamentals | 校準（calibration）：AUC 高只代表排序準，不代表機率可信，用 reliability diagram、ECE、Brier score 把兩件事分開診斷 | 待自填 |
| Tue | Deep Learning & NLP | KV cache 為什麼在 decode 階段變成記憶體頻寬瓶頸，GQA／MQA 靠共享 KV head 等比例縮小要存、要讀的資料量 | 待自填 |
| Wed | ML System Design | feed ranking 新模型上線的 A/B 測試怎麼守住樣本量、SRM、CUPED、peeking 跟 guardrail 非劣性檢定 | 待自填 |
| Thu | LLM & Agent Engineering | RAG 檢索回矛盾文件時，拆成 claim 比對、metadata 檢查、衝突評分三層，再決定排序引用、雙源並陳還是上報 | 待自填 |
| Fri | Coding | 手刻簡化版 continuous batching scheduler，吞吐量提升幅度直接綁在輸出長度的變異度（CV）上 | 待自填 |
| Sat | Paper Reading | RLVB（arXiv:2611.32884）：outcome reward 教不出「什麼時候該答」，改用模擬器算出的精確後驗當過程獎勵 | 待自填 |
| Sun | Behavioral & Weekly Review | 沒有明確門檻時，怎麼靠真實案例跟業務關係人一起建立判斷標準，再變成可重複的部署前回歸測試 | 待自填 |

## 下週預告

下週主題輪替維持不變（一到日依序是 ML Fundamentals、Deep Learning & NLP、ML System Design、LLM & Agent Engineering、Coding、Paper Reading、Behavioral & Weekly Review），`src/data/interview-focus.json` 目前七個主題權重都是 1，沒有特別加練的方向。如果這週練下來，某個主題的核對清單你老是漏同一個項目（例如系統設計題常漏監控、coding 題常漏邊界條件），可以把那個主題的權重調到 2-3，下週就會在固定日之外額外抽到它。

## 參考資料

- [Demystifying evals for AI agents — Anthropic](https://www.anthropic.com/research/demystifying-evals-for-ai-agents) — 對應「故事框架」整體作法：怎麼把一次性的品質判斷設計成可長期維護、分 competency／regression 兩類的評測集，呼應故事裡建立分級評測集的三個步驟
- [Hire for Judgment, Not Prompts: How to Build an AI Team That Outlasts the Hype](https://linkedin.com/pulse/hire-judgment-prompts-how-build-ai-team-outlasts-hype-fabian-cooper-kddwf) — 對應「故事框架」與「怎麼講這個故事」第二點：2026 年 behavioral interview（行為面試）從背技術名詞轉向給真實輸出、問「怎麼判斷可不可以上線」的趨勢
- [35 AI Engineering Problems That Expose the Limits of Senior Developers](https://medium.com/engineering-playbook/35-ai-engineering-problems-that-expose-the-limits-of-senior-developers-977b3a80100b) — 對應進階 AI engineering 面試的出題方向，涵蓋評測、模型行為判斷等題型
- [hackerrank Engineering Manager Interview: Questions & Prep (2026)](https://knok.work/blog/hackerrank-engineering-manager-interview.html) — 對應「怎麼講這個故事」整體結構：STAR 方法裡 Action 要占大部分篇幅、Result 一定要具體量化

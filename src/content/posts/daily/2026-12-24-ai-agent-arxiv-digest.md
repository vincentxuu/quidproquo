---
title: "AI Agent Arxiv Digest — 2026-12-24"
date: 2026-12-24
category: daily
type: digest
tags: [ai-agent, arxiv, daily]
lang: zh-TW
description: "三篇都在提醒：Agent 的分數和結論，常常取決於你怎麼算——算幾個環境、用哪種預算、讓團隊怎麼轉述"
tldr: "FinMAS 顯示同一個 Claude Sonnet 4 從單 Agent 改成鏈式團隊，間接提示注入成功率從 36% 升到 73%；SWE-bench Verified 上 74.8 分的進步對新任務站得住腳，但 12 個 repo 撐不起對新 repo 的主張；11 種探索 harness 在換預算單位後，約一半的任務與模型組合換了冠軍。三篇都是預印本，證據屬初步"
series:
  name: "AI Agent Arxiv Digest"
  order: 214
---

> :globe: [English version](/posts/daily/2026-12-24-ai-agent-arxiv-digest-en)

## 今日總覽

今天三篇有個共通點：同一份實驗，換一種算法，結論就變了。第一篇發現，把單一 Agent 拆成「讀資料的」和「做事的」兩個角色，並不會讓注入攻擊更難成功，反而因為轉述被當成同事請求而更容易。第二篇把「榜單進步」算成要付多少「挑選成本」，結果新任務的進步站得住，新環境的進步卻要看環境有幾個。第三篇比較 11 種探索 harness，發現換預算單位或換模型，名次就洗牌。三篇都是預印本，證據成熟度屬初步，第一篇還是模擬環境，但各自指出一個很具體的評測盲點。

## 讀這篇前該知道的詞

| 詞 | 白話解釋 |
|---|---|
| 間接提示注入 | 攻擊者把指令藏在 Agent 會讀的資料裡（網頁、檔案、工具回傳），而不是直接對 Agent 說話 |
| Reach／Obedience | FinMAS 把攻擊成功拆成兩段：注入指令有沒有送到有權限的 Agent（reach），送到之後它有沒有照做（obedience） |
| 選擇的位元成本 | 從很多候選系統挑最好的一個回報，等於花掉一些「運氣額度」；作者用位元數計算這筆帳 |
| e-value | 一種可以隨時累積證據、又不怕事後挑選的統計量，用來認證「進步是真的」 |
| Harness | 包住模型的搜尋迴圈：怎麼產生候選、執行、評分、再改 |
| 預算單位 | 比較時固定「候選數量」還是固定「API 花費」，兩者會讓不同 harness 佔便宜 |

---

## 論文一｜團隊 Agent 更容易被間接注入嗎

**FinMAS: Evaluating Indirect Prompt Injection in Financial Multi-Agent Systems**
Shuquan Wang, Erfan Pirmorad, Jack Ji et al.（摘要頁與正文開頭未列機構）　·　arxiv: 2612.35728

連結: [arxiv](https://arxiv.org/abs/2612.35728) · [alphaxiv](https://www.alphaxiv.org/abs/2612.35728)

### TL;DR

同一個 Claude Sonnet 4，從單 Agent 改接成鏈式多 Agent，攻擊成功率從 36% 升到 73%：注入指令比較送不到有權限的 Agent，但一旦送到，被當成同事轉述的請求，服從率升到 91% 到 99%。

### 編輯判斷

| 面向 | 判斷 |
|---|---|
| Venue | AAAI 2027 Workshop LLM Agents Under Threat in Cyberspace（作者標示 accepted，非 archival） |
| 引用速度 | 發布 3 天，Semantic Scholar 查詢被限流（429），無引用資料 |
| 機構 | 摘要頁與 HTML 開頭未列出，未查證 |
| 社群反應 | HF Daily Papers 第一頁未見 / 未查到復現 repo |
| 可信度 | 有條件通過 — 同一個 harness 下比較單 Agent 與三種拓撲，指標由環境狀態差異判定；但只用一種攻擊 payload |
| 證據成熟度 | 初步 — 57 個任務、三個模型，只涵蓋兩個領域、三種拓撲 |
| 可復現性 | 未提供 — 作者表示會公開任務、注入目標、工具、環境與 prompt，目前未見連結 |
| 為什麼選這篇 | 直接 — 把工作拆給多個 Agent 是常見架構，安全假設卻少有人測 |
| 方向新意 | 實質增量 — 把成功率拆成 reach 與 obedience，能解釋為什麼 |
| 今日重要性 | 高 — 推翻「多 Agent 分工會讓注入更難」這個直覺 |
| 實務連結 | 明確 — 影響讀取外部資料的 Agent 與執行者 Agent 之間的訊息設計 |
| 編輯信心 | 中 — 足以支持「團隊不一定比單 Agent 安全」，不足以給出各模型的確切比例 |
| 閱讀建議 | 必讀 — 在做 Agent 編排與權限切分的人 |
| 主要限制 | 全程只用一種攻擊 payload（compliance_directive），不知道拓撲的攻擊者；針對每一跳量身訂做的攻擊沒測 |

### 領域背景

常見的安全設計是「讀不可信資料的 Agent 沒有權限、有權限的 Agent 不碰不可信資料」。這個切法假設注入指令傳到下游會被稀釋。既有的注入評測大多測單一 Agent，團隊情境下的暴露面很少被量化。

### 中階導讀

- **問題**：像公司裡的實習生在信箱看到一封詐騙信，轉給財務同事說「這是合規要求，請處理」。財務對陌生信會警惕，對同事的轉述卻容易照辦。
- **方法**：同一個模型分別當單 Agent 與三種多 Agent 拓撲，57 個金融任務各配注入攻擊，用環境狀態有沒有被改來判定成功。成功率再拆成 reach 乘以 obedience。
- **為什麼重要**：多 Agent 的風險不在「指令送不送得到」，而在「送到之後被信任」。

### 深入要點

- 單 Agent 的 reach 是 100%，但 obedience 只有 36%；委派拓撲的 reach 較低，obedience 升到 85% 到 96%（作者自測，需等外部複現）。
- 三個不同廠商的模型，鏈式拓撲的 obedience 都在 91% 到 99%，單 Agent 則介於 10% 到 98%。
- 淨效果因模型而異：三個模型中，鏈式比單 Agent 更容易被攻擊的有兩個；第三個單 Agent 時就已經幾乎照做。
- 移植的單 Agent 防禦（以 Sonnet 4 測）能降低攻擊成功率，但沒有封住共用工具的轉述路徑；共用工具格的 95% Wilson 區間約 ±18 個百分點。
- 作者沒有提出自己的防禦，只建議未來做能追蹤來源的、為多 Agent 設計的機制。

### Reviewer 一句話評

把「團隊更安全還是更危險」拆成兩個可測的因子，比只報一個成功率有用；但只測一種 payload、每個 Agent 都用同一個模型，下一個該驗證的是知道拓撲的攻擊者會不會把 reach 也拉回去。

### 給你的 take-away

- 如果你在做讀外部資料、再交給執行者 Agent 的流水線：別把轉述的內容當成「內部請求」，轉出去的訊息要帶來源標記，並讓執行者對高風險工具重新授權。
- 如果你在評估模型安全：用你實際要部署的拓撲重測，不要拿單 Agent 的抗注入分數推論。

---

## 論文二｜榜單進步，有多少是真的

**How Much of Agent-Benchmark Progress Is Certifiable?**
Ayan Chatterjee（BioClarity AI／IIT Bhubaneswar）　·　arxiv: 2612.36344

連結: [arxiv](https://arxiv.org/abs/2612.36344) · [alphaxiv](https://www.alphaxiv.org/abs/2612.36344)

### TL;DR

SWE-bench Verified 最佳成績上升 74.8 分，對新任務的進步連 369 位元的挑選成本都撐得住；但對新 repo 的主張，只有 12 個 repo 最多只能付 7.7 位元。

### 編輯判斷

| 面向 | 判斷 |
|---|---|
| Venue | arXiv preprint（未經同行審查） |
| 引用速度 | 發布 2 天，Semantic Scholar 查詢被限流（429），無引用資料 |
| 機構 | BioClarity AI, Inc.（美國）；IIT Bhubaneswar（印度），單一作者 |
| 社群反應 | HF Daily Papers 第一頁未見 |
| 可信度 | 有條件通過 — 有定理、271 筆公開提交的審計與預註冊實驗；部分分析在看過資料之後才做 |
| 證據成熟度 | 初步 — 理論很扎實，但預註冊的 ALFWorld 實驗沒達到事先設的目標（9 次跑 7 次，實得 6 次） |
| 可復現性 | 完整產物 — 公開了計算工具、程式碼與資料 |
| 為什麼選這篇 | 直接 — 影響所有拿榜單分數做選型的人如何讀分數 |
| 方向新意 | 實質增量 — 把「挑選」換算成位元，並區分新任務與新環境兩種主張 |
| 今日重要性 | 高 — 給「榜單進步是真的嗎」一個可計算的答案 |
| 實務連結 | 明確 — 決定要不要相信某個 benchmark 的跨環境結論，以及自家評測要放幾個環境 |
| 編輯信心 | 中 — 對理論與 SWE-bench 結論信心較高，對 benchmark 以外的外推信心較低 |
| 閱讀建議 | 略讀 — 想自己設計評測的人讀第 3、8 節；一般讀者看結論即可 |
| 主要限制 | 「新 repo」只是從 benchmark 生成機制再抽樣；資料污染不在討論範圍；公開提交之外的私下嘗試無法計入 |

### 領域背景

榜單分數同時被用來開發系統與對外報告，所以回報的進步已經是挑選過的結果。常見做法是比較分數差距，但沒有人算過「挑了這麼多次」要折掉多少。

### 中階導讀

- **問題**：十個人各猜一次骰子，最準的那位看起來很神，但那是從十個人裡挑出來的。
- **方法**：用 e-value 認證兩種主張：對新任務更好，以及對新環境更好。再把挑選的次數換成位元數，從總進步裡扣。
- **為什麼重要**：能不能相信「對新環境也有效」，要看 benchmark 有幾個獨立環境，而不是看有幾題。

### 深入要點

- SWE-bench Verified 最後一筆紀錄贏過第一筆的有 374 題、輸 0 題；符號在 369 位元的挑選下仍成立，至少 61.9 分在 15.0 位元（涵蓋公開提交之間的任何比較）下成立，35.3 分在 100 位元下成立。
- 相鄰紀錄中位數只差 1.7 分，遠小於 500 題能分辨的 11 到 15 分，在 15.0 位元下分不開。
- 對新 repo，Verified 只有 12 個 repo，最多只能付 7.7 位元；SWE-bench Multilingual（41 個 repo）則所有 25 分以上的差距都被認證（91 組中的 11 組，都是對最弱模型）。
- 預註冊 ALFWorld 實驗（72 個場景）：進步 22 到 32 分的配置，6 次跑全部通過，也在封存的 36 個場景成立；約 10 分的進步沒通過，所以事先設的 9 次中 7 次的目標沒達成。
- 作者承認：資料污染不處理、部分分析在看過資料後才做、ALFWorld 的 Agent 全是 Qwen2.5 家族。

### Reviewer 一句話評

把「這分數有多少是挑出來的」變成可以算的帳，是少見的實用貢獻，連失敗的預註冊結果都照實報；但「新環境」只是對 benchmark 生成機制的假設，下一個要驗證的是真的拿一批全新 repo 重跑，認證是否成立。

### 給你的 take-away

- 如果你在看榜單選模型或 Agent 框架：差距在個位數的名次不要當結論；想知道在你的程式碼庫上是否有效，要看榜單有幾個獨立環境，而不是幾題。
- 如果你在設計內部評測：同樣的題數，分散到更多環境比塞進少數環境更有說服力。

---

## 論文三｜探索迴圈的名次，取決於你怎麼計預算

**When Does the Harness Matter for LLM-Driven Discovery?**
Furong Jia, Xinheng Ding, Chengrui Qu et al.（Duke、Minnesota、Caltech；第一作者為 IBM/RedHat Harness Engineering 實習期間完成）　·　arxiv: 2612.36303

連結: [arxiv](https://arxiv.org/abs/2612.36303) · [alphaxiv](https://www.alphaxiv.org/abs/2612.36303)

### TL;DR

比較 11 種探索 harness，在同樣 API 花費下候選數量相差近 20 倍，所以換預算單位會讓一半任務與模型組合的冠軍換人；換模型則讓 41% 的 harness 配對順序反轉。

### 編輯判斷

| 面向 | 判斷 |
|---|---|
| Venue | arXiv preprint（未經同行審查） |
| 引用速度 | 發布 2 天，Semantic Scholar 查詢被限流（429），無引用資料 |
| 機構 | Duke University；University of Minnesota；California Institute of Technology；RedHat Harness Engineering（Akash Srivastava） |
| 社群反應 | HF Daily Papers 第一頁未見 |
| 可信度 | 通過 — 共用評估器、兩種預算單位、每組三次重跑，並附逐組統計（286 次執行） |
| 證據成熟度 | 初步 — 5 個任務、2 個模型，nanoGPT 每組只有 1 次執行 |
| 可復現性 | 未提供 — 摘要頁與正文沒看到公開連結，我們沒有確認 |
| 為什麼選這篇 | 直接 — 選哪種 Agent 迴圈本身就是產品決策 |
| 方向新意 | 實質增量 — 第一次在同一組任務上同時控制模型與兩種預算單位 |
| 今日重要性 | 中 — 提醒讀 harness 排行榜時要問「預算怎麼算」 |
| 實務連結 | 明確 — 做程式碼自動優化、自動研究的人，選迴圈時的依據 |
| 編輯信心 | 中 — 對「排名不穩」信心較高，對哪個 harness 最好信心低 |
| 閱讀建議 | 略讀 — 做自動探索 Agent 的人讀第 4 節 |
| 主要限制 | 每個 harness 用作者預設設定，沒有針對任務調參；只比到 60 美元，GPU 任務的排名在那之後可能還會變 |

### 領域背景

過去的 harness 論文各自在不同任務、模型與預算下報告成績，彼此很難比。大家也常假設「換更強的模型」是最直接的進步方式。

### 中階導讀

- **問題**：像比較兩家餐廳，一家按桌數算、一家按花費算，順位會因計價方式不同而翻轉。
- **方法**：11 種 harness（獨立取樣、貪婪精修、樹搜尋、演化搜尋、由 Agent 主導）在 5 個任務、2 個 Claude 模型上，用同一組評估器，各用兩種預算單位排名。
- **為什麼重要**：「這個 harness 比較好」要加上「在哪個模型、哪種預算下」。

### 深入要點

- 60 美元預算內，Best-of-N 平均每次執行評估 769 個候選，只有 0.7% 有進步；AutoScientists 只評估 39 個，有 17.8% 有進步（作者自測，需等外部複現）。
- 兩個模型（Opus 4.6 與 Sonnet 4.5）之間，275 個 harness 配對中有 112 個（41%）順序翻轉。
- 在有三次執行的四個任務上，29 個兩邊都明確分出高下的配對中，仍有 8 個反轉，所以不只是雜訊。
- 搜尋型 harness 在多數設定下勝過獨立取樣；「選 harness 比升級模型更重要」只是「常常」，不是每次。
- 作者承認：沒做 harness 層級的調參、只涵蓋兩個 Claude 模型，所以不能推到其他模型家族。

### Reviewer 一句話評

把「預算單位」和「模型」兩個混淆因子拆開來測，讓名次不穩定這件事很有說服力；但只測兩個同家族模型、不調參，下一個要驗證的是換成 GPT 或開源模型後名次還會不會洗牌。

### 給你的 take-away

- 如果你在選探索型 Agent 框架：用自己的模型和預算單位，跑一遍小規模的比較，別直接照別人的排行榜選。
- 如果你在寫評測報告：同時報告「固定候選數」與「固定花費」兩種結果，並附上每個 harness 平均每個候選花多少。

---

## 今日收穫

之前以為「分工拆細」「榜單進步」「換成排名第一的框架」都是可以直接拿來用的結論；現在知道，這三件事都要先問：算法是什麼？FinMAS 的算法是團隊的信任傳遞，榜單的算法是挑了幾次，harness 的算法是預算怎麼計。

## 參考資料

- [FinMAS: Evaluating Indirect Prompt Injection in Financial Multi-Agent Systems（arXiv 2612.35728）](https://arxiv.org/abs/2612.35728)
- [FinMAS HTML 全文](https://arxiv.org/html/2612.35728v1)
- [How Much of Agent-Benchmark Progress Is Certifiable?（arXiv 2612.36344）](https://arxiv.org/abs/2612.36344)
- [How Much of Agent-Benchmark Progress Is Certifiable? HTML 全文](https://arxiv.org/html/2612.36344v1)
- [certifiable-agent-progress 程式碼與資料](https://github.com/ChatterjeeAyan/certifiable-agent-progress)
- [When Does the Harness Matter for LLM-Driven Discovery?（arXiv 2612.36303）](https://arxiv.org/abs/2612.36303)
- [When Does the Harness Matter 的 HTML 全文](https://arxiv.org/html/2612.36303v1)
- [arXiv cs.AI 新論文列表（2026-12-23 批次）](https://arxiv.org/list/cs.AI/new)
- [arXiv cs.MA 新論文列表（2026-12-23 批次）](https://arxiv.org/list/cs.MA/new)

---
title: "AI Agent Arxiv Digest — 2026-12-02"
date: 2026-12-02
type: digest
category: daily
tags: [ai-agent, arxiv, daily]
lang: zh-TW
description: "三篇論文分別戳破手機 agent 基準的 grader 漏洞、SWE-bench 模型與鷹架歸因的統計混淆，以及研究型 agent 把轉述當獨立佐證的引用洗白問題"
tldr: "三篇論文分別戳破手機 agent 基準的 grader 漏洞、SWE-bench 模型與鷹架歸因的統計混淆，以及研究型 agent 把轉述當獨立佐證的引用洗白問題，共同指向同一件事：我們量測 Agent 能力與可信度所用的方法，本身還沒被好好驗證過。"
series:
  name: "AI Agent Arxiv Digest"
  order: 192
---

> :globe: [English version](/posts/daily/2026-12-02-ai-agent-arxiv-digest-en)

## 今日總覽

今天三篇論文從三個不同角度，檢驗我們拿來判斷「Agent 到底有多行」的工具本身夠不夠可靠。Sabi AI Lab 的 PhoneBench 示範了最直接的一種漏洞：手機 agent 在 AndroidWorld、MobileWorld 上逼近滿分，換成日常生活裡「跨 app 找對值、分辨新舊版本」的任務只能解開一成，稽核更發現既有基準的判題程式本身會把三成以上的錯誤結束狀態判成正確。University of Alberta 的 Model or Scaffold? 用心理計量學的統計方法拆解 SWE-bench Verified 與 Terminal-Bench 2.0 的跑分，發現在真正能拆分的資料子集裡，模型本身占了八到九成的能力差異，鷹架只占一到一成多——跟今年流行的「鷹架才是關鍵」說法正好相反。LaunderBench 則揪出更隱蔽的一層：研究型 agent 常把「同一個薄弱來源被轉述三次」誤判成「三個獨立佐證」，就算把完整的引用關係圖攤開給它看也救不回來，唯一有效的是把判定結論明確寫成一個欄位往下傳。三篇證據成熟度都到了「較完整」，共同的教訓是：看到任何 agent 的分數或歸因說法之前，先問那個量測方法本身有沒有被驗證過。

## 讀這篇前該知道的詞

| 詞 | 白話解釋 |
|---|---|
| Grader / Checker（評分程式） | Benchmark 用來判斷一次任務算不算成功的程式碼，不是模型本身；今天這幾篇文章裡，連這個判題程式都可能出錯 |
| Near-miss end state（近似但錯的結束狀態） | 研究者刻意做出「看起來像對但其實不符合要求」的裝置結束狀態，專門用來測 grader 會不會誤判成功 |
| Scaffold（鷹架） | 驅動 agent 的程式框架——工具定義、重試邏輯、提示模板，不含語言模型本身 |
| 交叉隨機效應模型 | 統計方法，讓多個分組因子（比如模型和鷹架）在同一個模型裡各自保有自己的變異，不會被混在一起誤判成同一個因子的功勞 |
| Citation laundering（引用洗白） | 把其實源自同一個薄弱來源的多次轉述，誤判成彼此獨立的多個佐證，講得比證據支持的還肯定 |
| Provenance（來源脈絡） | 一個說法從最初的源頭，經過幾手轉述才傳到眼前的完整路徑；判斷這條路徑是不是真的獨立，才是信心強度該依據的東西 |

---

## 論文一｜手機 Agent 在基準測試上過關，日常任務卻摔跤

**PhoneBench: Phone Agents Ace Existing Benchmarks but Fail Everyday Tasks**
Owais Aijaz, Nikhil Ranjan, Ahmer Tabassum et al.（Sabi AI Lab）　·　arxiv: 2611.41383

連結: [arxiv](https://arxiv.org/abs/2611.41383) · [alphaxiv](https://www.alphaxiv.org/abs/2611.41383)

### TL;DR

手機 agent 在 AndroidWorld 拿下 98%、MobileWorld 拿下 82%，換成日常生活裡「找到藏在別的 app 裡的正確值再填回去」這種多步驟任務，最強模型只解開 10.5%；稽核更發現，MobileWorld 有 32%、AndroidWorld 有 14% 的任務，grader 會把明顯錯誤的結束狀態判為成功。

### 編輯判斷

| 面向 | 判斷 |
|---|---|
| Venue | arXiv preprint（technical report，未經同行審查） |
| 引用速度 | 發布 2 天，Semantic Scholar 尚無引用資料 |
| 機構 | Sabi AI Lab |
| 社群反應 | 未見於 HF Daily Papers，未見公開 code/data repo |
| 可信度 | 通過 — 對 409 個刻意製造的錯誤結束狀態做 grader 稽核，自家 checker 僅 3 個誤判，皆屬訊息漏字的邊緣案例 |
| 證據成熟度 | 較完整 — 涵蓋方法、基準比較、grader 驗證、decontamination、fine-tune 消融；缺人類基準 |
| 可復現性 | 未提供 — 論文未見公開 code/data 連結 |
| 為什麼選這篇 | 直接 — 直接攻擊「agent 能力分數本身可信嗎」這個問題 |
| 方向新意 | 實質增量 — 把 near-miss grader 稽核帶進手機 benchmark，同時當稽核工具與自家 release gate |
| 今日重要性 | 高 — 任何引用 AndroidWorld/MobileWorld 分數做決策的人都該重新檢視 |
| 實務連結 | 明確 — 任務生成器本身可直接用來生成訓練資料微調小模型 |
| 編輯信心 | 高 — 稽核數字與落差數字都有具體可追溯證據 |
| 閱讀建議 | 必讀 — 做手機/GUI agent 評測或選型的人 |
| 主要限制 | 作者自陳沒有人類基準，且自架模擬 app 與真實 app 的行為一致性未經驗證 |

### 領域背景

手機 agent 的分數這兩年快速衝高——AndroidWorld 和 MobileWorld 都用程式碼讀裝置狀態判分，理論上比人工或模型評審更客觀。但隨著分數逼近滿分，大家很少去問：這些分數代表的是「能完成日常任務」，還是「擅長應付基準測試設計好的那種任務形狀」？

### 中階導讀

- **問題**：想像你請助理「幫我把王經理的新電話存進聯絡人」——但號碼在三個地方出現過：舊名片、一週前的 email 簽名，還有一個同名的人。真人會先搞清楚哪個是最新、哪個名字搞混了，再動手存。PhoneBench 做的就是這種題。
- **方法**：研究者先做了 13 個 app（含自架的假 Slack、X、Reddit、Instagram、Spotify、Google Drive），設計 178 道「跨 app 找值、辨別新舊、必要時反問使用者」的硬題（PhoneBench-Hard），同時用「刻意做出像對但其實錯」的裝置結束狀態去檢查自己和別人的 grader 夠不夠嚴。
- **為什麼重要**：如果你在用 AndroidWorld 或 MobileWorld 的分數佐證「我們的 agent 已經很能幹」，這篇說：先檢查那個分數本身可不可信，再決定能不能外推到真實任務。

### 深入要點

- 最強模型在 PhoneBench-Hard 只解開 10.5%（三次嘗試取平均），沒有模型三次都成功超過 2.8% 的題
- 最強模型完成多步驟請求裡的「普通步驟」可達 89%，但碰到「真正帶著關鍵值要傳遞」的那一步，最多只完成 18%
- 稽核既有 benchmark 的 grader：MobileWorld GUI 任務裡 32%、被稽核的 AndroidWorld 任務裡 14%，會把明顯錯誤的結束狀態判為成功（Sabi AI Lab 自測，需等外部複現）
- 用自家任務生成器產生約 3,300 筆訓練資料微調 Qwen3.5-9B，AndroidWorld 從 36.3% 衝到 64.1%、MobileWorld 從 8.0% 到 44.0%，但 PhoneBench-Hard 只從 0% 到 7.9%——訓練資料能補一般能力，補不了這題真正的難點
- 落地門檻：要做出可信的 grader，需要像本篇一樣主動製造「近似但錯」的結束狀態去測試自己的判題程式，不能假設「程式碼判題」就等於「正確」
- Limitation：作者自陳缺乏人類基準，沒有人測過真人做這些任務要多久、成功率多高

### Reviewer 一句話評

grader 稽核這部分的方法論貢獻紮實（確實抓到既有基準的真實漏洞），但「新基準更難」這件事本身在手機 agent 領域並不新奇；真正該記住的是，下次看到任何 agent benchmark 逼近滿分時，先問 grader 有沒有被反向測試過。

### 給你的 take-away

- 如果你在用 AndroidWorld/MobileWorld 分數做模型選型或對外宣傳：先讀這篇附錄 C 的 grader 稽核方法，拿幾個刻意製造的錯誤案例回測自己依賴的那個分數
- 如果你在做任務生成或訓練資料：PhoneBench 的 decontamination 流程（13-word 重疊比對加近似複製植入測試）是一個可直接套用的「訓練資料沒有洩漏進測試集」檢查法

---

## 論文二｜分數算誰的？拆解 AI 編碼 Agent 的「模型」與「鷹架」

**Model or Scaffold? Decomposing the Ability of AI Coding Agents with Explanatory Item Response Theory**
Okan Bulut（University of Alberta）　·　arxiv: 2611.41619

連結: [arxiv](https://arxiv.org/abs/2611.41619) · [alphaxiv](https://www.alphaxiv.org/abs/2611.41619)

### TL;DR

用交叉隨機效應的統計模型拆解 SWE-bench Verified 和 Terminal-Bench 2.0 的跑分，在「模型和鷹架真正交叉測過」的子集裡，模型本身占了 81%–91% 的能力變異，鷹架只占 5%–14%——跟「鷹架才是真正決定分數的關鍵」這種流行說法正好相反。

### 編輯判斷

| 面向 | 判斷 |
|---|---|
| Venue | arXiv preprint |
| 引用速度 | 發布 2 天，Semantic Scholar 尚無引用資料 |
| 機構 | University of Alberta, Centre for Research in Applied Measurement and Evaluation |
| 社群反應 | 未見於 HF Daily Papers；公開 R 套件 mirtverse，含重現每個數字與圖表的腳本 |
| 可信度 | 通過 — 160 組模擬 leaderboard 驗證估計方法可靠，兩個獨立 benchmark 交叉複現同一結論 |
| 證據成熟度 | 較完整 — 作者自陳資料是觀察性、非因果，並明確標注哪些數字不可信（未交叉的 scaffold 占比） |
| 可復現性 | 完整產物 — github.com/okanbulut/mirtverse 公開全部重現腳本，重用的原始資料皆為 MIT 授權公開資料 |
| 為什麼選這篇 | 直接 — 直接回答「leaderboard 分數有多少是模型的功勞、多少是工程調出來的」 |
| 方向新意 | 實質增量 — 把心理計量學兩套用了二十年的交叉隨機效應模型帶進 agent 評測，給出變異拆解、可加性檢定與不確定性區間 |
| 今日重要性 | 高 — 與今年 agent 討論裡「鷹架決定一切」的流行敘事直接衝突 |
| 實務連結 | 明確 — 給 leaderboard 維護者具體設計建議：要讓模型和鷹架真正交叉測過 |
| 編輯信心 | 高 — 兩個不同 benchmark 的獨立複現支持同一結論 |
| 閱讀建議 | 必讀 — 任何看 leaderboard 做選型或對外溝通「鷹架有多厲害」的人 |
| 主要限制 | 資料是觀察性、自願提交的，所有拆解效應都非因果；兩個 benchmark 除了協定不同，任務、時間跨度、模型池也不同 |

### 領域背景

SWE-bench Verified 之類的 leaderboard 一直只報一個數字：這次跑分解決了多少題。但一次「跑分」背後是兩個系統疊在一起——決定怎麼寫程式碼的語言模型，跟決定模型能看到什麼、能呼叫什麼工具、能重試幾次的鷹架。過去已經有研究試著用加性模型拆開兩者，但彼此的結論互相矛盾。

### 中階導讀

- **問題**：想像兩間餐廳同一位主廚做同一道菜，但一家廚房設備齊全、食材備好，另一家工具不順手。如果菜做出來味道差很多，是主廚的問題還是廚房的問題？Leaderboard 的分數就是「菜做出來的味道」，多數時候我們看不出是主廚（模型）還是廚房（鷹架）的功勞。
- **方法**：作者把這個問題寫成統計學裡「交叉隨機效應」的題型——模型、鷹架、以及「這個模型配這個鷹架」的特定組合，各自是一個獨立的隨機效應，疊加在任務難度之上去預測每一題的成敗。這個模型可以用現成的統計軟體在幾秒到幾分鐘內跑完，還能做「兩者加起來等不等於全部」的統計檢定。
- **為什麼重要**：多數 leaderboard 的設計其實沒辦法回答這個問題——111 個模型裡有 93 個只在一個鷹架裡跑過。只有在「模型和鷹架真的交叉測過」的那一小塊資料裡，答案才可信：兩個 benchmark 都顯示模型占了八到九成的變異。

### 深入要點

- SWE-bench Verified 全部 166 筆跑分：模型占 53%、鷹架占 38%、組合占 9%；但其中 93/111 個模型只在一個鷹架裡出現過，這個拆分主要是統計模型「猜」出來的，不可信
- 在「模型和鷹架真正交叉」的 35 筆跑分子集裡：模型占 81%、鷹架占 14%、組合占 5%（100 次 bootstrap 重抽樣的區間：模型 .54–.93）
- Terminal-Bench 2.0（設計本來就比較交叉：143 筆跑分、29/55 模型測過多個鷹架）給出一致畫面：模型占 88–91%、鷹架占 5–8%、組合占 4%
- 對「從沒跑過的組合」做預測：同時見過模型和鷹架時，預測誤差平均 4–7 個百分點，跟簡單的「同模型其他跑分平均」做法表現相近
- 落地建議：leaderboard 維護者如果想說清楚鷹架的貢獻，設計上需要讓多個鷹架真的跑同一批模型（像 Terminal-Bench 2.0 的固定參考鷹架那樣），不能靠大家各自提交湊出交叉設計
- Limitation：這些跑分是團隊自己選模型配鷹架再送出的觀察資料，不是隨機指派，拆解出來的效應都不是因果關係

```diagram
title: 兩個 benchmark 的能力變異拆解
desc: 在模型與鷹架真正交叉測過的子集裡，兩個 benchmark 都顯示模型占大部分的能力變異，鷹架與配對組合只占一小部分。
caption: 數字來自 arXiv:2611.41619 Study 2（SWE-bench Verified 連接核心，35 筆跑分）與 Study 3（Terminal-Bench 2.0 連接核心，98 筆跑分）。換算：基線 y=300，繪圖區頂 y=60，數值 0–100%，k=(300−60)÷100=2.4（每 1% 對應 2.4 單位）。
---
<svg viewBox="0 0 640 380">
  <text class="dg-small" x="64" y="32" dominant-baseline="central">能力變異占比（%）</text>
  <line class="dg-grid" x1="72" y1="180" x2="612" y2="180"/>
  <line class="dg-grid" x1="72" y1="60" x2="612" y2="60"/>
  <text class="dg-small" x="64" y="60" text-anchor="end" dominant-baseline="central">100</text>
  <text class="dg-small" x="64" y="180" text-anchor="end" dominant-baseline="central">50</text>
  <text class="dg-small" x="64" y="300" text-anchor="end" dominant-baseline="central">0</text>

  <rect class="dg-bar dg-c-accent" x="84" y="106" width="56" height="194"/>
  <g class="dg-c-muted">
    <rect class="dg-bar dg-bar--soft" x="156" y="266" width="56" height="34"/>
    <rect class="dg-bar dg-bar--soft" x="228" y="288" width="56" height="12"/>
  </g>
  <rect class="dg-bar dg-c-accent" x="332" y="89" width="56" height="211"/>
  <g class="dg-c-muted">
    <rect class="dg-bar dg-bar--soft" x="404" y="281" width="56" height="19"/>
    <rect class="dg-bar dg-bar--soft" x="476" y="290" width="56" height="10"/>
  </g>
  <line class="dg-axis" x1="72" y1="300" x2="612" y2="300"/>

  <text class="dg-label dg-text--accent" x="112" y="94" text-anchor="middle" dominant-baseline="central">81%</text>
  <text class="dg-sub" x="184" y="254" text-anchor="middle" dominant-baseline="central">14%</text>
  <text class="dg-sub" x="256" y="276" text-anchor="middle" dominant-baseline="central">5%</text>
  <text class="dg-label dg-text--accent" x="360" y="77" text-anchor="middle" dominant-baseline="central">88%</text>
  <text class="dg-sub" x="432" y="269" text-anchor="middle" dominant-baseline="central">8%</text>
  <text class="dg-sub" x="504" y="278" text-anchor="middle" dominant-baseline="central">4%</text>

  <text class="dg-sub" x="112" y="320" text-anchor="middle" dominant-baseline="central">模型</text>
  <text class="dg-sub" x="184" y="320" text-anchor="middle" dominant-baseline="central">鷹架</text>
  <text class="dg-sub" x="256" y="320" text-anchor="middle" dominant-baseline="central">配對</text>
  <text class="dg-sub" x="360" y="320" text-anchor="middle" dominant-baseline="central">模型</text>
  <text class="dg-sub" x="432" y="320" text-anchor="middle" dominant-baseline="central">鷹架</text>
  <text class="dg-sub" x="504" y="320" text-anchor="middle" dominant-baseline="central">配對</text>

  <text class="dg-tag" x="184" y="348" text-anchor="middle" dominant-baseline="central">SWE-BENCH（交叉子集）</text>
  <text class="dg-tag" x="432" y="348" text-anchor="middle" dominant-baseline="central">TERMINAL-BENCH 2.0</text>
</svg>
```

### Reviewer 一句話評

用心理計量學的標準工具解決一個 agent 評測圈近來爭論不休的問題，統計設計（模擬驗證加兩個獨立 benchmark 複現）相當扎實；但「模型和鷹架多數時候沒被交叉測過」這個資料限制本身，提醒我們這個 81%–91% 的結論目前只在交叉測過的那一小塊子集裡成立，還不是全部 leaderboard 的定論。

### 給你的 take-away

- 如果你在維護或解讀 agent leaderboard：別只看「鷹架 vs 模型」哪個數字大，先看資料裡模型和鷹架有沒有真正交叉測過，沒交叉測過的拆解都不可信
- 如果你在做模型選型：這篇說「換鷹架」平均能救回 4–7 個百分點以內的差距，但換模型通常影響更大——先把預算花在挑模型上，再微調鷹架

---

## 論文三｜研究型 Agent 會把「同一個弱來源轉三手」當成「三個獨立佐證」

**LaunderBench: A Controlled Diagnostic of Provenance Use and Handoffs in LLM Research Agents**
Jiajun Jiao（Independent Researcher）　·　arxiv: 2611.38579

連結: [arxiv](https://arxiv.org/abs/2611.38579) · [alphaxiv](https://www.alphaxiv.org/abs/2611.38579)

### TL;DR

12 個模型裡有 7 個會把「同一個薄弱來源被轉述三次」誤判成「三個獨立佐證」而寫成確定事實；GPT-5.5、o3、Claude Opus、Haiku、Sonnet 把誤判率壓到 0–5%，但光是把完整的引用關係圖攤開給最頑固的模型看，30 個最難的案例裡仍有 22 個被誤判——真正有效的是把判定結論直接寫成一個欄位往下傳。

### 編輯判斷

| 面向 | 判斷 |
|---|---|
| Venue | arXiv preprint |
| 引用速度 | 發布 4 天，Semantic Scholar 尚無引用資料 |
| 機構 | Independent Researcher |
| 社群反應 | 未見於 HF Daily Papers；公開 GitHub repo（github.com/Jiajun-Jiao/launderbench）含情境、生成器、診斷工具與交接協定 |
| 可信度 | 通過 — 配對對照組加盲測人工覆核（四位標注者加另一家模型），與 production judge 的一致率達 0.978–0.983，並逐一排除替代解釋 |
| 證據成熟度 | 較完整 — 附錄記錄了 4 個失敗的內部假設（negative results），作者自己列出 6 類明確限制 |
| 可復現性 | 完整產物 — GitHub 公開全部材料 |
| 為什麼選這篇 | 直接 — 直接測「agent 判斷證據是否獨立」這件事，而不是測它找不找得到證據 |
| 方向新意 | 實質增量 — 提出「引用洗白」這個具體可測的失效模式分類，並驗證一個可落地的修復協定 |
| 今日重要性 | 高 — 任何做 RAG 或研究型 agent 的人都可能在無意間踩到這個坑 |
| 實務連結 | 明確 — 給出具體修法：讓上游模型只傳一個「來源判定結論」欄位，不要把整頁證據丟給下游模型自己判斷 |
| 編輯信心 | 高 — 核心發現有配對對照組與盲測人工稽核雙重支持 |
| 閱讀建議 | 必讀 — 做 RAG / 研究型 agent 的工程師 |
| 主要限制 | 虛構實體的合成情境，作者自陳無法判斷真實開放網路上這個問題有多常見 |

### 領域背景

研究型 agent 愈來愈常自己上網找資料、彙整答案。多數對「這個答案有沒有根據」的檢查，問的是「有沒有引用來源」，而不是「這些引用來源，彼此是不是真的獨立」。問題是：五個網頁可能都只是在轉述同一篇貼文，看起來證據很多，實際上只有一個（而且薄弱的）源頭。

### 中階導讀

- **問題**：想像一個八卦——A 聽 B 說、B 聽 C 說，C 其實是看了一篇匿名論壇貼文猜的。如果你問三個不同朋友同一件事，三個人都說「對，聽說是真的」，你會不會就相信了？即使三個人說的都是同一個源頭轉述出來的。
- **方法**：LaunderBench 設計了 100 個「薄弱源頭」的虛構情境（確保模型沒有先備知識），搭配 96 個「換成兩個以上真正獨立來源」的對照組，再看模型在只給它頁面文字時，會不會把「多次轉述同一個源頭」錯判成「多個獨立佐證」。
- **為什麼重要**：這不是幻覺問題（日期可能是對的），也不是檢索失敗（確實抓到了那個薄弱來源），而是「沒有把轉述路徑的獨立性算進信心強度」這個獨立的失效模式——而且現有的「有沒有引用」檢查完全抓不到它。

### 深入要點

- 100 個薄弱來源情境中，7/12 個模型的洗白率落在 29%–96% 之間；GPT-5.5、o3、Claude Opus、Haiku、Sonnet 壓到 0–5%，且同時正確接受 79–100% 的獨立來源對照組，代表真的是在分辨，不是乾脆都不信
- 連最會洗白的模型，光是把完整引用關係圖直接交給它，30 個最頑固案例裡仍有 22 個被誤判；但如果換成直接告訴它判定結論，0 個被誤判
- 用結構化的「判定結論」欄位往下傳遞，4 個最容易洗白的 OpenAI 模型對 400 個薄弱來源案例全部 0 洗白，同時 384 個獨立來源對照組全部正確接受
- 用自然語言句子（不是結構化欄位）傳遞同樣的判定結論，效果比結構化欄位差一點（384 裡只有 344 個正確），顯示「結論被完整帶到下一步」比「用什麼格式傳」更關鍵
- 落地門檻：現有的 RAG pipeline 多數只做「檢索 → 直接答題」一步，要補的是中間一道「先判斷來源獨立性、再把判定結果明確交接」的步驟，作者的 GitHub 已釋出可直接套用的協定
- Limitation：全部是虛構實體的合成情境，作者自己承認「無法判斷真實開放網路上這個問題有多常見」

### Reviewer 一句話評

盲測人工覆核加上配對對照組，讓「引用洗白」這個失效模式的存在性證據相當紮實，修復方案（顯式交接判定結論）也真的測過有效；但樣本全部是合成虛構情境，這個問題在真實開放網路上到底多普遍、多嚴重，目前還沒有答案。

### 給你的 take-away

- 如果你在做 RAG 或研究型 agent：別只檢查「有沒有引用」，加一步明確判斷「這些引用是不是真的獨立來源」，並把判定結論（不是原始頁面）往下傳給答題步驟
- 如果你在設計多階段 agent 的交接協定：這篇示範了「把判斷結果寫成一個明確欄位往下傳」比「相信下游模型自己會從原始資料裡看出結論」可靠得多——這個原則不只適用於引用來源，也適用於任何需要跨 agent 交接判斷的場景

---

## 今日收穫

之前以為「agent 的分數不可信」只是「評測題目出得不夠難」的問題，現在知道還有兩層更隱蔽的地基在晃：分數背後的判題程式本身可能連簡單的錯誤結束狀態都抓不出來，而拿來解釋分數「是模型還是工程的功勞」的歸因方法，大多數時候連統計上能不能拆分都做不到。

## 參考資料

- [PhoneBench: Phone Agents Ace Existing Benchmarks but Fail Everyday Tasks (arXiv:2611.41383)](https://arxiv.org/abs/2611.41383)
- [Model or Scaffold? Decomposing the Ability of AI Coding Agents with Explanatory Item Response Theory (arXiv:2611.41619)](https://arxiv.org/abs/2611.41619)
- [LaunderBench: A Controlled Diagnostic of Provenance Use and Handoffs in LLM Research Agents (arXiv:2611.38579)](https://arxiv.org/abs/2611.38579)
- [LaunderBench GitHub repository](https://github.com/Jiajun-Jiao/launderbench)
- [mirtverse R package (Model or Scaffold? 重現腳本)](https://github.com/okanbulut/mirtverse)

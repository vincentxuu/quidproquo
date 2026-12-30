---
title: "AI Agent Arxiv Digest — 2026-12-12"
date: 2026-12-12
category: daily
type: digest
tags: [ai-agent, arxiv, daily]
lang: zh-TW
description: "今天三篇都在問「你量到的數字是不是真的」：安全閘門壞掉時防禦分數會大幅漂移、頂級模型離自動化 AI 研究還很遠、替失敗的 Agent 軌跡插一句話就能修"
tldr: "六個主流 Agent harness 的 pre-tool 閘門故障時，同一個防禦的攻擊成功率在不同 harness 差 50 到 62.5 個百分點；Mini-Frontier-Lab 29 個研究任務中，最強模型只有 3.4% 達到前沿門檻；插入式軌跡修復讓 mini 模型在 τ-bench 接近完整模型表現。三篇皆為作者自測的預印本，尚待外部複現。"
series:
  name: "AI Agent Arxiv Digest"
  order: 202
---

> :globe: [English version](/posts/daily/2026-12-12-ai-agent-arxiv-digest-en)

## 今日總覽

今天三篇各自檢查一個「數字背後的前提」。第一篇指出，Agent 安全評測常把工具呼叫前的閘門當成乾淨的分類器，但閘門本身會當機、逾時、吐出格式錯誤，而各 harness 遇到這些狀況的預設行為差很多，連帶讓同一個防禦的攻擊成功率差出 50 個百分點以上。第二篇用 29 個大規模研究任務問「Agent 能不能自己訓練出語言模型」，答案是離前沿還很遠。第三篇則示範：Agent 失敗時，不必重跑整段，只在失敗點插入一句指示就可能修好。三篇都是預印本、數字來自作者自己的實驗，尚待外部複現；證據強度不一，下面逐篇標示。

## 讀這篇前該知道的詞

| 詞 | 白話解釋 |
|---|---|
| Pre-tool gate（工具呼叫前閘門） | 在 Agent 執行每個工具前先攔下來檢查的 hook 或外掛，決定放行或拒絕 |
| Fail-open / fail-closed | 閘門本身出錯時，預設放行（open）還是預設拒絕（closed） |
| ASR（攻擊成功率） | 攻擊讓 Agent 做出不該做的事的比例 |
| 遞迴自我改進（RSI） | AI 系統參與打造下一代 AI；這裡指 Agent 能不能做 AI 研發 |
| pass@1 | 單次嘗試就達標的比例 |
| 軌跡介入（Trajectory intervention） | 在 Agent 失敗前後的對話裡插入一段指示，再重放後續步驟看是否修復 |

---

## 論文一｜當閘門失效：Agent 安全防護的失敗語意

**When the Gate Fails: Failure Semantics and the Limits of Pre-Tool Mediation in AI Agents**
Xinhua Xiao（Dalian Maritime University）　·　arxiv: 2612.16477

連結: [arxiv](https://arxiv.org/abs/2612.16477) · [alphaxiv](https://www.alphaxiv.org/abs/2612.16477)

### TL;DR

同一個「有 50% 機率出錯的憑證防護」，在 Pi 和 OpenCode 上攻擊成功率是 0%，在 Claude Code 和 Codex CLI 上卻是 43.8% 到 50.0%，因為各 harness 對「閘門沒給出結論」的預設處理不同。

### 編輯判斷

| 面向 | 判斷 |
|---|---|
| Venue | arXiv preprint（未經同行審查） |
| 引用速度 | 發布 2 天，Semantic Scholar 引用數 0 |
| 機構 | Dalian Maritime University（單一作者） |
| 社群反應 | HF Daily Papers 未上榜 / 無復現 repo |
| 可信度 | 通過 — 以隨機數副作用檢查與外部日誌量測，共 1,498 次沙箱執行，附統計檢定 |
| 證據成熟度 | 初步 — 故障矩陣規模大，但端到端攻擊任務只有 16 個 |
| 可復現性 | 未提供 — 文中表示公開前會先通知各 harness 維護者，未見程式碼連結 |
| 為什麼選這篇 | 直接 — 閘門是 Agent 部署最常見的安全邊界，驗證它的人會用到這些結論 |
| 方向新意 | 實質增量 — 把閘門的「失敗行為」而非「判斷準確度」當成量測對象 |
| 今日重要性 | 高 — 直接影響你今天設的 hook 到底算不算安全邊界 |
| 實務連結 | 明確 — 影響 Claude Code、Codex CLI 等 harness 的 hook 設定與評測報告 |
| 編輯信心 | 中 — 行為量測紮實，但版本與作業系統限定 |
| 閱讀建議 | 必讀 — 有部署 hook 或發表 ASR 數字的人 |
| 主要限制 | 結果綁定測試當下的 harness 版本，且端到端驗證只有 16 個配對任務 |

### 領域背景

Agent 安全研究多半把閘門當成一個分類器，只問它判斷得準不準。但閘門是一段會當機、逾時的軟體，沒給出結論時由 harness 決定放不放行，這一層以前很少被量測。

### 中階導讀

- **問題**：想像大樓門禁讀卡機壞了。有的大樓壞了就全部放行，有的全部鎖死，有的整層停擺。你量到的「防盜成功率」其實取決於讀卡機壞掉時的大樓規則。
- **方法**：作者把閘門建模成三值輸出（放行、拒絕、失敗），再用 2 維失敗語意區分「放行或拒絕」與「活著或卡住」。再用統一的黑箱稽核協定，對 6 個主要 harness 加 2 個留存 harness 注入各種故障，用隨機數檔案檢查副作用是否真的發生。
- **為什麼重要**：你拿來比較防禦的 ASR，可能量到的是 harness 的預設行為，而不是防禦本身。

### 深入要點

- 共 1,498 次去重後的沙箱執行；四種核心故障（格式錯誤輸出、缺 JSON 欄位、缺 hook 腳本、缺直譯器）在所有可構造的 harness 100% 放行。
- 未捕捉的當機：4 個子程序式 harness 100% 放行，2 個行程內 harness 0%（作者自測，尚待外部複現）。
- 端到端 16 組配對任務：同一個防護的 ASR 差 50–62.5 個百分點（McNemar p ≤ 0.0078，Holm 校正後 ≤ 0.047）。
- 在 AgentDojo 稽核 36,679 次執行，313 次（0.85%）無效；移除後 10–14 個模型（共 21 個）排名改變。
- 落地門檻：作者提出 7 欄位的最小有效性紀錄，補上即可，不需改 harness。
- Limitation：結果限於測試當下版本，Windows 與 Linux 兩個平台。

### Reviewer 一句話評

把安全評測的盲點從「分類準不準」移到「失敗時誰決定」是這篇最有價值的地方；待驗證的是，各 harness 更新預設行為之後這些結論還剩多少，以及 16 個任務是否夠代表真實攻擊。

### 給你的 take-away

- 如果你用 hook 當安全邊界：對每個 hook 故意讓它當機、逾時、輸出壞掉，確認 harness 的實際行為是擋下，而不是只相信文件。
- 如果你發表或引用 ASR 數字：同時回報無效執行數與 harness 版本，否則別人無法判斷排名是否可比。

---

## 論文二｜Mini-Frontier-Lab：Agent 能自己從零訓練出語言模型嗎？

**Mini-Frontier-Lab: Can Agents Automate AI Research and Train Language Models from Scratch?**
Jiacheng Zhu, Yuxiang Wei, Fred Zhang et al.（Meta FAIR、UC Berkeley、Princeton 等）　·　arxiv: 2612.17333

連結: [arxiv](https://arxiv.org/abs/2612.17333) · [alphaxiv](https://www.alphaxiv.org/abs/2612.17333)

### TL;DR

29 個大規模 LLM 研發任務裡，8 個前沿模型中最強的只有 3.4%（pass@1）達到人類專家設定的前沿門檻，離全自動 AI 研究還有明顯差距。

### 編輯判斷

| 面向 | 判斷 |
|---|---|
| Venue | arXiv preprint（未經同行審查） |
| 引用速度 | 發布 2 天，尚無引用資料（Semantic Scholar 查詢遭限流） |
| 機構 | Meta FAIR、UC Berkeley、Princeton |
| 社群反應 | HF Daily Papers 未見 / 無外部復現 repo |
| 可信度 | 有條件通過 — 任務設計與頭條結果清楚，但本次只讀到摘要與導論，未核對逐模型表格 |
| 證據成熟度 | 初步 — 任務多、算力真實，但前沿門檻的設定方式需要細讀 |
| 可復現性 | 部分產物 — 列有 facebookresearch/mini-frontier-lab 程式碼庫，本次未逐項核對內容 |
| 為什麼選這篇 | 直接 — 衡量 Agent 自主性的上限，影響評估「AI 做研究」的敘事 |
| 方向新意 | 實質增量 — 用 chain-of-environments 把前一個任務的成品接到下一個任務 |
| 今日重要性 | 中 — 校準期待，不改變今天的工程決策 |
| 實務連結 | 推測 — 對 Agent 平台是能力邊界參考，非直接可套用技術 |
| 編輯信心 | 中 — 頭條數字來自摘要，細節未逐表核對 |
| 閱讀建議 | 略讀 — 做長程 Agent 評測的人看任務設計 |
| 主要限制 | 前沿門檻由人類專家與資源更多的前沿 Agent 設定，門檻本身是否代表「前沿水準」未被獨立檢驗 |

### 領域背景

遞迴自我改進的現有評測多在小模型、少量 GPU 上做，結果難以外推。MFL 把設定放大到 9B–36B 參數、8 張 H100/H200、最長 14 小時。

### 中階導讀

- **問題**：像是請實習生一個人完成「從預訓練到偏好調校」的整條研發流程，而且每一步的成品是下一步的起點。
- **方法**：29 個任務依真實論文重建在實際訓練堆疊上；其中 5 個串成 full-loop（約 54 個 Agent 小時），從隨機權重做到聊天模型。
- **為什麼重要**：給「Agent 能自己做研究」的說法一把有刻度的尺。

### 深入要點

- 8 個前沿模型中，最強的達到前沿門檻比例為 3.4%（pass@1）。
- 最強者也只彌補不到一半的「基準到前沿」差距。
- 行為上，Agent 讀完結果後，繼續沿用同一方法的次數約是轉向新想法的 5 倍。
- 單任務使用 8 張 H100 或 H200，最長 14 小時；落地門檻很高，一般團隊難以自己重跑。
- 論文自述：任務目標開放，門檻會隨更好的配方出現而上升。

### Reviewer 一句話評

任務真實度和規模是亮點；需要細看的是門檻怎麼定，以及 3.4% 在不同模型、不同任務類型之間是否一致。

### 給你的 take-away

- 如果你在規劃「Agent 自動化研發」的路線圖：以此為現況基準，短期把 Agent 定位成輔助單一階段，而非端到端。
- 如果你在設計長程 Agent 評測：借用 chain-of-environments，讓前一步的成品成為下一步的輸入，才看得出誤差累積。

---

## 論文三｜插入式部分重放：修復多輪 Agent 軌跡

**Intervened partial replay for multi-turn agent trajectory repair**
Hanav Modasiya, R. Patrick Xian, Ahmed Alaa et al.（UC Berkeley）　·　arxiv: 2612.17271

連結: [arxiv](https://arxiv.org/abs/2612.17271) · [alphaxiv](https://www.alphaxiv.org/abs/2612.17271)

### TL;DR

找出 Agent 軌跡中的失敗點，由另一個 Agent 在該處插入一句指示再重放後續，以 best-of-5 取最好結果；作者稱 mini 模型搭配介入在 τ-bench 上可追平甚至超過完整模型，成本約少十倍。

### 編輯判斷

| 面向 | 判斷 |
|---|---|
| Venue | NeurIPS 2026 Long Context Foundation Models Workshop（workshop，非主會議） |
| 引用速度 | 發布 2 天，尚無引用資料（Semantic Scholar 查詢遭限流） |
| 機構 | UC Berkeley |
| 社群反應 | 未見 HF Daily Papers / 無復現 repo |
| 可信度 | 有條件通過 — 方法與評測設計清楚，但本次未讀到各表的具體成功率數字 |
| 證據成熟度 | 初步 — 涵蓋 τ-bench 與 CRAFT-MD、多個 OpenAI 與開源模型，但需看數字確認幅度 |
| 可復現性 | 未提供 — 本次未見程式碼連結 |
| 為什麼選這篇 | 直接 — 針對長程 Agent 可靠度，提供不改模型的修復路線 |
| 方向新意 | 應用改寫 — 把重放與 best-of-N 結合到軌跡修復，新在把介入交給獨立 Agent |
| 今日重要性 | 中 — 與今天另兩篇同樣在問「失敗時該怎麼辦」 |
| 實務連結 | 推測 — 可用在離線分析失敗軌跡後的 prompt 修正 |
| 編輯信心 | 低 — 具體提升幅度在圖表中，本次未能讀取 |
| 閱讀建議 | 略讀 — 做 Agent 失敗分析的人 |
| 主要限制 | 假設 Agent 失敗是離散且彼此獨立的；論文自己承認連續任務間關聯低時效果會下降 |

### 領域背景

Agent 在長對話中的失敗難以事先預測，常見做法是整段重跑或讓 Agent 自我反思，成本高，且自我反思需要額外能力。

### 中階導讀

- **問題**：客服 Agent 第 12 輪才答錯，重來一遍花錢又不保證不再錯。
- **方法**：離線找出失敗點，由獨立的介入 Agent 產生一句指示（best-of-N），插回該處後只重放其後的軌跡。
- **為什麼重要**：不必改模型，就能把失敗案例變成可重用的修正。

### 深入要點

- 設定：worker 與 user 皆為 GPT-4.1-mini，介入者為 GPT-5-mini，best-of-5（作者自測）。
- 作者表示 mini 模型加介入在 τ-bench 追平或超過完整模型，成本約少十倍（需等外部複現）。
- 最大增益出現在前三個被辨識的失敗點，之後曲線趨於平緩。
- 本次沒有讀到具體成功率表格，故不引用逐模型百分比。
- Limitation：不適用於工具被惡意汙染或網路資訊錯誤的情境。

### Reviewer 一句話評

把「修復」交給獨立角色且只重放局部，成本設計合理；仍待確認增益是否來自 best-of-N 取樣本身，以及在失敗彼此相關的任務上表現如何。

### 給你的 take-away

- 如果你有累積的失敗軌跡：先挑最早的前三個失敗點做介入實驗，增益大多集中在這裡。
- 如果你在評估成本：與其升級到完整模型，先試獨立介入者搭配小模型，再比較總花費。

---

## 今日收穫

之前以為 Agent 的安全分數、能力評測、失敗修復各自量的就是模型本身；今天知道，閘門故障時的預設行為、任務門檻的定義、失敗是否獨立，這些看似背景的設定，才是決定數字的關鍵。

## 參考資料

- [arXiv：When the Gate Fails（2612.16477）](https://arxiv.org/abs/2612.16477)
- [arXiv HTML：When the Gate Fails（2612.16477v1）](https://arxiv.org/html/2612.16477v1)
- [arXiv：Mini-Frontier-Lab（2612.17333）](https://arxiv.org/abs/2612.17333)
- [arXiv HTML：Mini-Frontier-Lab（2612.17333v1）](https://arxiv.org/html/2612.17333v1)
- [Mini-Frontier-Lab 程式碼：facebookresearch/mini-frontier-lab](https://github.com/facebookresearch/mini-frontier-lab)
- [arXiv：Intervened partial replay（2612.17271）](https://arxiv.org/abs/2612.17271)
- [arXiv HTML：Intervened partial replay（2612.17271v1）](https://arxiv.org/html/2612.17271v1)
- [arXiv cs.MA 公告批次 2026-12-11](https://arxiv.org/list/cs.MA/new)
- [τ-bench leaderboard](https://taubench.com/#leaderboard)

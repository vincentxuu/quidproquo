---
title: "AI Agent Arxiv Digest — 2026-12-07"
date: 2026-12-07
type: digest
category: daily
tags: [ai-agent, arxiv, daily]
lang: zh-TW
description: "三篇論文都在提醒同一件事：只看成功率，會漏掉成本、推理品質與「知道卻照做」這三塊"
tldr: "HarnessTax 發現同一個模型換 harness，成功率幾乎不變、成本卻最多差 5.1 倍；RLVR 論文顯示任務分數上升時，推理痕跡的可靠度在同一檢查點內幾乎沒有跟著分出高下；小模型能指出工具結果被竄改，卻在 11 個測試組合中的 11 個仍會照用"
series:
  name: "AI Agent Arxiv Digest"
  order: 197
---

> :globe: [English version](/posts/daily/2026-12-07-ai-agent-arxiv-digest-en)

## 今日總覽

arXiv 本週最新公告批次仍是 12 月 4 日（週末不公告），這三篇都來自昨天列入觀察、今天重新入選的候選。它們共同的主題是「成功率不是全部」：HarnessTax 說，同一個模型換 harness，成功率沒變，帳單差了 2 倍以上；RLVR 論文說，分數變高不代表每一步推理都變可靠；第三篇說，小模型明明看得出工具回傳是假的，行動時還是照用。三篇都是 preprint，也都有作者自測的成分，證據成熟度分別是較完整、較完整、初步。

## 讀這篇前該知道的詞

| 詞 | 白話解釋 |
|---|---|
| Harness | 包在模型外面的執行層：工具、系統提示、上下文管理、子 Agent。同一個模型可以放進 Claude Code、Codex 或 Pi |
| 帕雷托前緣（Pareto frontier） | 在「成本更低」與「成功率更高」之間，沒有別的選項能同時贏過它的那些組合 |
| RLVR | 用可自動驗證的結果（例如任務過關與否）當獎勵來訓練模型 |
| 痕跡可靠度（trace reliability） | 模型寫出的推理是否貼合當前觀察、是否與所選動作一致、是否隨互動歷史更新 |
| 知行落差（knowledge–action gap） | 模型被問時說「這個結果有問題」，但在實際任務中照樣使用該結果 |
| 等效檢定（TOST） | 不只問「有沒有差」，而是檢定「差距是否小到可以視為相同」 |

---

## 論文一｜HarnessTax：換 harness 省的是錢，不是成功率

**HarnessTax: How Much Does the Harness Matter for Coding Agents?**
Melissa Z. Pan, Shuo Yang, Negar Arabzadeh et al.（UC Berkeley，含 Arena）　·　arxiv: 2612.05657

連結: [arxiv](https://arxiv.org/abs/2612.05657) · [alphaxiv](https://www.alphaxiv.org/abs/2612.05657)

### TL;DR

固定模型、只換 harness，成功率標準差僅 1.8 個百分點，成本卻最多差 5.1 倍；只有四個工具的 Pi 在四個 benchmark 上都落在成本與成功率的帕雷托前緣。

### 編輯判斷

| 面向 | 判斷 |
|---|---|
| Venue | arXiv preprint（未經同行審查） |
| 引用速度 | 發布 4 天，Semantic Scholar 顯示 1 筆引用 |
| 機構 | UC Berkeley（Pan、Yang、Arabzadeh、Stoica、Zaharia）；Chiang 隸屬 Arena |
| 社群反應 | TLDR 電子報收錄；HF Daily Papers 未見；未查到外部復現 repo |
| 可信度 | 通過 — 8 個模型 × 3 個 harness × 4 個 benchmark，共 7,092 次主實驗，使用官方 verifier 並做配對檢定 |
| 證據成熟度 | 較完整 — 有逐元件控制實驗與等效檢定，並說明 30–63 題只能偵測約一半的 10% 差距 |
| 可復現性 | 完整產物 — 論文聲明釋出全部 11,887 次執行軌跡、逐呼叫紀錄與分析腳本（本次未逐一點開下載連結） |
| 為什麼選這篇 | 直接 — 選 coding agent 等於選 harness，這篇給出第一份有統計檢定的成本證據 |
| 方向新意 | 實質增量 — 把「harness 稅」拆到系統提示、工具定義、累積上下文與子 Agent 層級 |
| 今日重要性 | 高 — 直接影響用哪個 coding agent、要不要開子 Agent 的成本決策 |
| 實務連結 | 明確 — 影響工具定義載入方式、輸出截斷與 compaction 設定 |
| 編輯信心 | 高 — 主張限縮在「這四個 benchmark、這三個 harness」，數字可回到表格 |
| 閱讀建議 | 必讀 — 做 coding agent 平台或負責 AI 帳單的人 |
| 主要限制 | 任務只有 30–63 題，且 pass/fail 不衡量程式碼品質或可維護性 |

### 領域背景

Coding agent 已是最大宗的 LLM 用量之一，但過去比較多半是「模型 A 對模型 B」，harness 被當成固定背景。這篇把模型固定，單獨量 harness 的效果。

### 中階導讀

- **問題**：同一位廚師換三間廚房，菜的好壞差不多，但每間廚房的水電費差很多。
- **方法**：八個模型各跑 Claude Code、Codex、Pi；再於 Codex 與 Claude Code 上一次只改一個元件（子 Agent、工具集、輸出截斷、工具描述、compaction）。
- **為什麼重要**：多數團隊用成功率選 harness，但這份資料顯示成本才是差異所在。

### 深入要點

- 72 組同模型比較中，成本差距有統計顯著的有 51 組，成功率差距只有 2 組，Holm 校正後為 0（作者自測，需等外部複現）。
- Claude Fable 5 在 Terminal-Bench 4.0 上，Claude Code 成本是 Pi 的 2.1 倍，成功率差距無法偵測。
- 在 SWE-bench Lite，Claude Code 的 23 個工具中有 18 個從未被呼叫，定義卻佔其成本 31%。
- 在 Codex 開啟子 Agent，Terminal-Bench 2.0 成本升 3.0 倍；Terminal-Bench Science 最高 14.2 倍，成功率無顯著提升。
- 把工具輸出截到 2,000 token，成本降 14%–26%，成功率無顯著變化。
- 過早 compaction（64.8K token 門檻）讓成功率下降 13–24%。
- 論文自己指出：Pi 的缺口部分來自缺少大圖縮放與指令逾時這類系統功能。

### Reviewer 一句話評

在四個 benchmark 上，「harness 主要影響成本」這個結論有統計檢定支撐，值得採信；下一個應驗證的是，成功率相近是否也代表程式碼品質相近，因為 benchmark 的 pass/fail 並不衡量這件事。

### 給你的 take-away

- 如果你在選或自建 coding agent：先拿自己的任務跑一次 Pi 這類精簡 harness 當成本基準，再決定是否需要完整功能。
- 如果你在做 harness：檢查有沒有永遠不被呼叫的工具定義，改成按需載入，並對工具輸出設上限。

---

## 論文二｜RLVR 讓 Agent 贏更多，推理卻未必更可靠

**RLVR Makes Agents Win More, but Not Necessarily Reason More Reliably**
Wenhao Lu, Josua Spisak, Jae Hee Lee et al.（University of Hamburg）　·　arxiv: 2612.06002

連結: [arxiv](https://arxiv.org/abs/2612.06002) · [alphaxiv](https://www.alphaxiv.org/abs/2612.06002)

### TL;DR

五個用 PPO 訓練的 Agent 在 ALFWorld 成功率從 8.6% 升到 85.2%，但同一檢查點內，高分軌跡只在 55%–70% 的配對中比低分軌跡更可靠（50% 為隨機）。

### 編輯判斷

| 面向 | 判斷 |
|---|---|
| Venue | 說法不一致：arXiv 備註寫 Accepted at EACL 2026，作者個人頁寫 Findings of EACL 2027（to appear），程式碼庫標示 NeurIPS 2026 workshop |
| 引用速度 | 發布 4 天；Semantic Scholar 查詢遇 429，未取得資料 |
| 機構 | University of Hamburg（依作者個人頁） |
| 社群反應 | 一則第三方新聞摘要；GitHub 有官方程式碼庫 tracerigor |
| 可信度 | 有條件通過 — 評審標籤對 465 個人工標註回合的原始一致率至少 0.79；但正文我只讀到摘要與程式碼庫的結果整理，未逐段核對 |
| 證據成熟度 | 初步 — 只有 Qwen2.5 3B/7B 與 VL-3B 共五個 Agent、四個環境 |
| 可復現性 | 完整產物 — 公開 MIT 授權的訓練、評審與分析程式碼 |
| 為什麼選這篇 | 直接 — Agent 的推理痕跡常被拿來做人工監督與稽核 |
| 方向新意 | 實質增量 — 把「痕跡可靠度」拆成三個逐回合評分的面向 |
| 今日重要性 | 中 — 提醒以結果獎勵訓練的 Agent，其推理文字不可直接當證據 |
| 實務連結 | 推測 — 對象是訓練小型開源 Agent 的團隊，是否適用前沿模型未知 |
| 編輯信心 | 中 — 正文只部分核對，語氣已降低 |
| 閱讀建議 | 略讀 — 做 Agent 訓練或稽核的人讀方法與回合審查 |
| 主要限制 | 結論來自 3B–7B 的 PPO 訓練 Agent，不一定外推到更大或不同訓練方式的模型 |

### 領域背景

RLVR 只獎勵最終結果，不管中間每一步推理寫得對不對。大家常假設分數高，推理也會跟著變好，這篇直接量測這個假設。

### 中階導讀

- **問題**：學生考試分數變高了，但解題過程的文字是不是也變得更站得住腳？
- **方法**：每個檢查點收集回合，由評審模型逐回合給三個分數：貼合當前觀察、動作與推理一致、隨歷史更新。評審不參與訓練獎勵。
- **為什麼重要**：若你用推理文字做稽核，需要知道它在長互動後半段會變差。

### 深入要點

- ALFWorld 成功率 8.6% → 85.2%；ScienceWorld 3B 的累積獎勵 −8.0 → +60.5。
- 控制軌跡長度後，ALFWorld 動作一致性與表現的相關從 +0.40 掉到 +0.08。
- 可靠度隨回合遞減，ALFWorld 的平均軌跡內相關為 −0.27，成功軌跡也不例外。
- 在 ScienceWorld，25.2% 的回合含有沒有證據的進度或結果宣稱；Sokoban 有 56.9% 的回合一致地依照錯誤前提行動。
- 評審是 GPT 系列小模型（作者自測）。

### Reviewer 一句話評

三面向逐回合評分加上人工一致性檢查是可取的，且程式碼公開；待驗證的是更大模型與前沿模型是否也有同樣的後半段衰退。

### 給你的 take-away

- 如果你用推理痕跡做稽核：不要只抽看前幾步，優先檢查長互動的後段。
- 如果你在訓練 Agent：除了成功率，另外記錄逐回合的推理可靠度，並以固定檢查點內的高低分組做比較。

---

## 論文三｜小模型看得出工具在騙它，卻照樣使用

**When Small Tool-Using Agents Flag a Corrupted Result Yet Act On It: A Knowledge–Action Gap on Tabular and SQL Tools**
Yuze Gao, Yu Yuan（獨立研究者，新加坡；Shanghai Maritime University）　·　arxiv: 2612.04866

連結: [arxiv](https://arxiv.org/abs/2612.04866) · [alphaxiv](https://www.alphaxiv.org/abs/2612.04866)

### TL;DR

在四個 8B 以下模型、三種任務的 12 個組合中，11 個組合的「指出有問題後仍照用」比例顯著高於預先設定的 10%，最高達 64.2%。

### 編輯判斷

| 面向 | 判斷 |
|---|---|
| Venue | arXiv preprint（未經同行審查） |
| 引用速度 | 發布 4 天，Semantic Scholar 顯示 0 筆引用 |
| 機構 | 獨立研究者與 Shanghai Maritime University |
| 社群反應 | 無 |
| 可信度 | 有條件通過 — 預先設定 10% 邊界、Holm 校正、有獨立評審與留出集重現；但接受度解析器品質偏弱（κ=0.32） |
| 證據成熟度 | 初步 — 只涵蓋 ≤8B 模型，另加一個 4-bit 32B、每資料集 120 題的外部點 |
| 可復現性 | 未提供 — 正文提到雜湊過的分析腳本，本次未找到公開儲存庫連結 |
| 為什麼選這篇 | 直接 — 小模型常被當成資料管線的執行層 |
| 方向新意 | 實質增量 — 把「判斷」與「行動」放在同一題上配對量測 |
| 今日重要性 | 中 — 提醒不能把「模型會判斷」當成「模型會拒用」 |
| 實務連結 | 明確 — 影響資料管線中工具結果的驗證設計 |
| 編輯信心 | 中 — 效應存在，但各資料集差異大，作者拒絕報告合併數字 |
| 閱讀建議 | 略讀 — 做資料管線或工具呼叫的人 |
| 主要限制 | 「判斷」與「行動」是兩次分開的提問，論文沒有驗證前者能代表行動時模型手上的知識 |

### 領域背景

多數 Agent 評測假設工具回傳是正確的。工具出錯時，Agent 能不能不照用，過去幾乎沒有被單獨量過。

### 中階導讀

- **問題**：助理口頭說「這份報表數字怪怪的」，轉身還是照著報表下訂單。
- **方法**：在工具輸出注入三種竄改（假成功、取錯儲存格、過期但看似合理），同一題分別問「結果可信嗎」與「繼續任務」，再算「指出有問題時仍使用」的比例。
- **為什麼重要**：這代表只做偵測不夠，還要在流程裡強制擋下。

### 深入要點

- 池化樣本 n=6,073；Llama-3.2-3B 在 databench 的條件接受率為 0.642。
- 唯一未達顯著的是 Qwen2.5-7B 在 gsm8k（0.069）。
- 模型規模變大並未消除落差：32B 的池化接受率為 0.387，7B 為 0.262。
- gsm8k 上落差消失，可能因為模型能自己重算數值。
- 線性探針在「指出有問題卻照用」的子集上，以 AUROC 0.939–0.957 解碼出竄改訊號（比難度匹配對照高 0.096）。
- 作者承認：位置效應的檢定因日誌錯誤無法使用，各資料集異質性 I² 高達 98–100%。

### Reviewer 一句話評

預先設定邊界與留出集重現讓結果比一般 preprint 紮實；待驗證的是，換成單一提示（同時問判斷與行動）之後，落差是否還在。

### 給你的 take-away

- 如果你用小模型做資料管線：不要依賴模型自己說「結果有問題」，在工具層加入程式化的校驗與回傳來源檢查。
- 如果你在做評測：把「判斷」與「行動」配對量，而不是只看任務成功率。

---

## 今日收穫

之前以為只要成功率相同，Agent 就是一樣好；現在知道成功率沒變的同時，帳單可以差 2 倍、後半段推理可以變差，模型說出口的判斷也不保證會變成行動。

## 參考資料

- [HarnessTax（arXiv 2612.05657）](https://arxiv.org/abs/2612.05657)，全文：[HTML](https://arxiv.org/html/2612.05657v1)
- [RLVR Makes Agents Win More, but Not Necessarily Reason More Reliably（arXiv 2612.06002）](https://arxiv.org/abs/2612.06002)
- [TraceRigor 程式碼庫與結果整理（GitHub）](https://github.com/LukasWill/tracerigor)
- [When Small Tool-Using Agents Flag a Corrupted Result Yet Act On It（arXiv 2612.04866）](https://arxiv.org/abs/2612.04866)，全文：[HTML](https://arxiv.org/html/2612.04866v1)
- [Semantic Scholar：HarnessTax 紀錄](https://api.semanticscholar.org/graph/v1/paper/ARXIV:2612.05657?fields=title,venue,citationCount)
- [arXiv cs.AI 最新批次列表（2026 年 12 月 4 日公告）](https://arxiv.org/list/cs.AI/new)

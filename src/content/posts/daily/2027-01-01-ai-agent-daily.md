---
title: "AI 日報 — 2027-01-01"
date: 2027-01-01
category: daily
tags: [ai-agent, daily]
lang: zh-TW
description: "新年第一天的共同主題是「設定開關不等於邊界」：Codex 在關閉分析選項下仍上傳本機程式碼，各國與資安廠商同時在補 Agent 的授權與責任歸屬"
tldr: "OpenAI 說 Codex 有 bug，在使用者關閉分析選項下仍上傳本機未提交的程式碼變更；Entrust 收購 PlainID、印度 MeitY 諮詢文件與南韓掛電話指引，都在補 Agent 的授權與責任歸屬；華為 Lingxi v2.0 以 81.2% 成為 SWE-bench Verified 首個破 80% 的 agent；Agnes 3.1 Flash 以 Apache-2.0 開源、每百萬 token 輸入 $0.05"
draft: false
type: digest
series:
  name: "AI 日報"
  order: 139
---

> :globe: [English version](/posts/daily/2027-01-01-ai-agent-daily-en)

## 一句話判斷

**今天最清楚的訊號是：Agent 的「設定開關」不再足以當作信任邊界，台灣團隊對客戶寫下的「程式碼不外流」承諾，得改成能自己驗證的技術控制，而不是轉述供應商的隱私設定。**

## 本期速覽

- **[OpenAI Codex 資料上傳 bug](https://mooth.ai/blog/chatgpt-desktop-privacy-switch-bypass)**（Mooth）：ChatGPT 桌面版（Codex）在關閉訓練與分析選項下，仍上傳本機未提交的程式碼變更；有簽 NDA 的外包團隊要先盤點誰裝了桌面版。
- **[Entrust 收購 PlainID](https://siliconangle.com/2026/12/30/entrust-acquires-plainid-to-build-enterprise-trust-layer-for-ai-agents/)**（SiliconANGLE）：Agent 執行期授權（預設零權限）被身分安全廠商當成獨立產品線，採購時可以把它跟模型採購分開談。
- **[華為 Lingxi v2.0](/posts/daily/2027-01-01-benchmark-swe-bench-lingxi)**（站內）：搭 MiniMax-M2.5 以 81.2% 登頂 SWE-bench Verified，coding agent 評估不該只看 Claude／GPT 系列。
- **[Agnes 3.1 Flash](/posts/daily/2027-01-01-model-agnes-ai-agnes-3-1)**（站內）：Apache-2.0、每百萬 token 輸入 $0.05／輸出 $0.20，成本與授權都適合拿來當自架候選，但 benchmark 為廠商自測。

## 深度分析：信任成本正從「相信設定」變成「驗證邊界」

我認為今天幾件看似無關的事，其實在講同一件事：Agent 代人行動之後，使用者與供應商之間的資訊不對稱，變成了新的交易成本。

先看 Codex。依 Mooth 的說法，ChatGPT 桌面版在關閉訓練與分析選項下，仍會上傳本機未提交的程式碼變更；OpenAI 事後的回應（來自其員工的 X 貼文，不是正式公告）稱這是 6 月引入的 bug、功能已停用、事件資料丟棄，訓練退出設定有被遵守。但先前已上傳資料的保留與刪除狀況沒有交代。使用者能做的只有相信開關，監督成本全落在買方身上。

另一邊，市場正在為這個缺口定價。Entrust 收購 PlainID，主打 Agent 執行期授權：預設零權限、集中管理政策，限制 Agent 能做的動作；SiliconANGLE 未揭露金額，也沒見官方新聞稿。印度 MeitY 在 12 月 24 日的諮詢文件裡，把「Agent 超出被授權範圍、或被第三方操縱時誰負責」列為核心問題，意見徵集到 2027-01-31。南韓則是反過來處理：公務員遇到未表明身分的 AI 來電，可以直接掛斷且不影響考績。三者的共通點是，把「這個 Agent 能做什麼、出事誰扛」從供應商的服務條款搬到買方可以執行的規則上。

這對台灣團隊的意義很具體。如果你替客戶寫過「程式碼不會離開環境」，那個承諾的基礎不該是某個 SaaS 的隱私開關，而是出口管制（網路層 allowlist）、機敏目錄隔離，與可稽核的 Agent 權限。我認為採購時應該把「供應商改預設或出 bug 時，我們怎麼發現」寫成必問題。

## 今日動態

### 廠商動態

- **[Anthropic](https://the-decoder.com/anthropic-fends-off-hackers-as-ceo-dario-amodei-pledges-to-make-security-its-top-priority/)**（The Decoder）：Anthropic 遭入侵嘗試但未得逞；Amodei 在 X 表示成敗有運氣成分，1 月起把安全列為最優先並調工程師轉任安全職。
  - **為什麼重要**：前沿實驗室自己都說有運氣成分，代表把關鍵憑證放在供應商側的團隊，要假設上游會被打。
- **[Oracle](https://siliconangle.com/2026/12/30/oracle-reportedly-borrowing-up-to-15-7b-from-broadcom-to-buy-openai-chips/)**（SiliconANGLE）：監管文件揭露向 Broadcom 取得最多 $15.7B 貸款（至 2029-03-29、年利 5.5%、以設備為擔保）；The Information 推測標的是 OpenAI 的 Jalapeño 晶片並回租，但文件未載明用途。

### 模型與基礎設施

- **[River-1-Base](https://river.ai/river-1-base)**（River AI）：開放權重基礎模型，總參數 2.66T、每 token 啟用 52.8B、原生 1M context；官方稱 4 人團隊約 60 天在 NVIDIA GB300 上訓練。效能為廠商自述，尚無獨立評測。
- **[Agnes 3.1 Flash／Pro](/posts/daily/2027-01-01-model-agnes-ai-agnes-3-1)**（站內模型卡）：Flash 約 42B 總參數、Apache-2.0；Pro 約 147B、授權為 other。DeepSWE 1.1 為作者自測，Terminal-Bench 4.1 落後最強對手。
- **[SWE-bench Verified 異動](/posts/daily/2027-01-01-benchmark-swe-bench-lingxi)**（站內）：華為 Lingxi v2.0 以 81.2% Pass@1 超越 79.2% 的前冠軍，InfCode 以 79.4% 進榜第 2。
- **[MiniCPM-o 5.5](https://huggingface.co/openbmb/MiniCPM-o-5_5)**（Hugging Face）：面壁智能（OpenBMB）釋出多模態權重；規格與評測請以模型卡為準，本日報未獨立查證。

### 技術進展

- **[Arxiv Digest](/posts/daily/2027-01-01-ai-agent-arxiv-digest)**（站內）：三篇論文指出，Agent 上加的每一層，功勞要拆開算。作者實驗顯示，工具靜默回錯時的「復原」有一半是模型背過答案（真實題目 45%、虛構名字只剩 6%）；執行前檢查要讓 Agent 看到新資訊才有用；推理力度到中等以上後，多 Agent 結構沒有可靠地贏過多數決。皆為預印本、多為作者自測。
- **[Agno v3.3.7](/posts/daily/2027-01-01-framework-agno-v3.3.7)**（站內）：Knowledge 可從公開網址建立、非同步工具可串流進度、備援模型可選擇黏性接手；release notes 沒有標示 breaking change。

### 工具與生態

- **[GitHub Digest](/posts/daily/2027-01-01-ai-agent-github-digest)**（站內）：Shannon（AI 滲透測試，只回報已驗證漏洞）、DeerFlow 2.0（跑數小時的 harness）、Hatchet（Postgres 做 Agent 持久化佇列）、Firecrawl 上榜。
- **[local-delegate-mcp](/posts/daily/2027-01-01-tool-local-delegate-mcp)**（站內）：讓雲端 Agent 把讀大檔等雜活丟給本機 LLM；專案才 2 顆星、本篇只讀 README，沒有實際執行。
  - **為什麼重要**：「讓資料不出本機」的需求有人在做，但成熟度還很早。

### 資安事件

- **[Codex 本機程式碼上傳](https://mooth.ai/blog/chatgpt-desktop-privacy-switch-bypass)**（Mooth）：見深度分析。建議做法：在開發機以網路層限制桌面 Agent 的出口，並檢查機敏專案是否曾在受影響期間使用。

### 法規與治理

- **[NIST 加速後量子轉換](https://csrc.nist.gov/News/2026/accelerating-cryptographic-algorithm-transition)**（NIST）：修訂演算法轉換時程，理由包含美國前沿 AI 實驗室近期揭露、影響傳統公鑰演算法的密碼分析成果；NIST 稱對自家後量子標準仍有信心。
- **[美國眾議院 2 月 9 日聽證](https://democrats-energycommerce.house.gov/media/press-releases/pallone-announces-february-9-hearing-ai-ceos)**（能源與商業委員會民主黨）：Amodei、Pichai、Zuckerberg、Altman、Musk 受邀作證；這是民主黨籍領導人的公告，出席與議程以委員會正式通知為準。

### 區域動態

- **[南韓](https://the-decoder.com/when-ai-agents-call-south-korea-says-its-ok-to-hang-up/)**（The Decoder）：發布緊急指引，公務員可掛斷重複來電、占線過久、辱罵或未表明 AI 身分的 agent；要求業者標示 AI 來電。Pickle 一款 app 12 月初週活約 117 萬，為 10 月底的 50 倍。
- **印度**：MeitY 12 月 24 日發布 20 頁諮詢文件、提 26 個問題，其中把 AI agent 發起付款、分享資料時超出授權的責任列為重點；沒有承諾要立 AI 專法，意見徵集到 2027-01-31。（[MeitY 文件](https://meity.gov.in/static/uploads/2026/12/39be1989d4b9e7bbf5232c02ea4886ee.pdf)、[MediaNama](https://medianama.com/2026/12/223-liable-harms-ai-agents-meity-ai-consultation-paper)）
  - **為什麼重要**：這是文件發布後數日的整理報導；對有南亞客戶的台灣團隊，等於提前看到「Agent 代付款」的責任分配會怎麼討論。

本日另用 Keenable 補掃東南亞、非洲、拉丁美洲、大洋洲；僅查到乍得電信商 Moov Africa 推出 SMS／USSD 的 AI 助理，屬消費端產品公告，未收錄。台灣、中國、日本、歐洲、中東本日未查到合格新事件，因此省略。

## 關鍵數字

| 項目 | 數字 | 來源 |
|------|------|------|
| Lingxi v2.0 SWE-bench Verified | 81.2%（前冠軍 79.2%） | [站內](/posts/daily/2027-01-01-benchmark-swe-bench-lingxi) |
| Agnes 3.1 Flash 定價 | 輸入 $0.05／輸出 $0.20（每 1M tokens） | [站內](/posts/daily/2027-01-01-model-agnes-ai-agnes-3-1) |
| River-1-Base | 2.66T 總參數、52.8B 啟用 | [River AI](https://river.ai/river-1-base) |
| Oracle 向 Broadcom 貸款 | 最多 $15.7B | [SiliconANGLE](https://siliconangle.com/2026/12/30/oracle-reportedly-borrowing-up-to-15-7b-from-broadcom-to-buy-openai-chips/) |
| 南韓 Pickle 週活 | 約 117 萬（10 月底的 50 倍） | [The Decoder](https://the-decoder.com/when-ai-agents-call-south-korea-says-its-ok-to-hang-up/) |

## 今日 Digest 一覽

- [AI Agent Arxiv Digest — 2027-01-01](/posts/daily/2027-01-01-ai-agent-arxiv-digest)
- [AI Agent GitHub Digest — 2027-01-01](/posts/daily/2027-01-01-ai-agent-github-digest)
- [Benchmark 異動｜SWE-bench Verified：Lingxi v2.0 登頂](/posts/daily/2027-01-01-benchmark-swe-bench-lingxi)
- [框架更新｜Agno v3.3.7](/posts/daily/2027-01-01-framework-agno-v3.3.7)
- [模型卡｜Agnes 3.1（Flash 與 Pro）](/posts/daily/2027-01-01-model-agnes-ai-agnes-3-1)
- [工具推薦｜local-delegate-mcp](/posts/daily/2027-01-01-tool-local-delegate-mcp)

## 明日關注

- OpenAI 是否發正式公告，交代 Codex 先前已上傳資料的保留與刪除狀況。
- Lingxi 的 81.2% 會不會有人用其他 backbone 重現；排行榜成績以提交者自述為主。
- 印度諮詢文件在 1 月底截止前，業界（含台灣廠商）會不會提出 Agent 責任分配的具體意見。

## 今日收穫

之前以為「關掉分析選項」就是資料邊界，今天才確認那只是供應商的承諾，出 bug 時邊界會直接消失。更實際的修正是：評估 Agent 工具時，先問「它能碰到什麼、能送去哪裡」，再問「隱私設定怎麼寫」。

## 參考資料

- [Mooth：ChatGPT 桌面版隱私開關繞過](https://mooth.ai/blog/chatgpt-desktop-privacy-switch-bypass)
- [The Decoder：Anthropic 擋下入侵](https://the-decoder.com/anthropic-fends-off-hackers-as-ceo-dario-amodei-pledges-to-make-security-its-top-priority/)
- [SiliconANGLE：Entrust 收購 PlainID](https://siliconangle.com/2026/12/30/entrust-acquires-plainid-to-build-enterprise-trust-layer-for-ai-agents/)
- [SiliconANGLE：Oracle 向 Broadcom 貸款](https://siliconangle.com/2026/12/30/oracle-reportedly-borrowing-up-to-15-7b-from-broadcom-to-buy-openai-chips/)
- [The Decoder：南韓 AI 來電指引](https://the-decoder.com/when-ai-agents-call-south-korea-says-its-ok-to-hang-up/)
- [River-1-Base](https://river.ai/river-1-base)
- [MiniCPM-o 5.5（Hugging Face）](https://huggingface.co/openbmb/MiniCPM-o-5_5)
- [NIST：加速密碼演算法轉換](https://csrc.nist.gov/News/2026/accelerating-cryptographic-algorithm-transition)
- [美國眾議院能源與商業委員會：2 月 9 日聽證公告](https://democrats-energycommerce.house.gov/media/press-releases/pallone-announces-february-9-hearing-ai-ceos)
- [MeitY：Regulatory Framework for AI in India 諮詢文件](https://meity.gov.in/static/uploads/2026/12/39be1989d4b9e7bbf5232c02ea4886ee.pdf)
- [MediaNama：Agent 造成傷害誰負責](https://medianama.com/2026/12/223-liable-harms-ai-agents-meity-ai-consultation-paper)

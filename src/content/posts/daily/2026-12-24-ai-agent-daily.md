---
title: "AI 日報 — 2026-12-24"
date: 2026-12-24
category: daily
tags: [ai-agent, daily]
lang: zh-TW
description: "替 agent 把關的成本，今天同時出現在研究、產品、資安與併購上；台灣團隊導入 agent 時，監督與核准要先當成採購項目，而不是上線後再補"
tldr: "METR 與 Google DeepMind 同日公開對 agent 監督系統的評估；Irregular 以 15 億美元估值募得 2 億美元，Palo Alto Networks 收購 Terra Security；Elastic 修補 Kibana Agent Builder 的 prompt injection；Claude Opus 5.6 進入 Terminal-Bench 4.1 前三，但各榜單排序不一；台灣數發部啟動保險大語言模型專案"
draft: false
type: digest
series:
  name: "AI 日報"
  order: 131
---

> :globe: [English version](/posts/daily/2026-12-24-ai-agent-daily-en)

## 一句話判斷

**今天最大的訊號不是哪個模型更強，而是「替 agent 把關」開始有明確的價格：研究機構、大廠、資安公司和創投都在為監督與隔離付錢。台灣團隊導入 agent 時，監督與核准機制要在採購階段就問清楚，不要等上線後再補。**

## 本期速覽

- **[METR 評估 Anthropic 的 agent 控制系統](https://metr.org/blog/2026-12-22-anthropic-control-assessment/)**（METR）：研究員進駐 Anthropic，檢查內部 agent 能否在監控下做出嚴重危害而不被攔下；報告指出 agent ensemble 之間的資訊隔離有限。自建多 agent 流程的團隊，要把「角色之間互相轉述」也納入威脅模型。
- **[Google DeepMind 的即時安全監督 agent](https://blog.google/innovation-and-ai/models-and-research/google-deepmind/security-oversight-ai-agents/)**（Google）：在動作執行前檢查；Gray Swan 對 Gemini 3.8 Flash 的測試中，成功的 prompt injection 降到近三分之一，Google 內部真實工作流約 99% 動作不受打斷。數字為公司自報。
- **[Terminal-Bench 4.1：Claude 5.6 空降前三](/posts/daily/2026-12-24-benchmark-terminal-bench-claude-5-6)**（本站榜單追蹤）：Opus 5.6 以 70.3% 居第 2，但四套評測給出不同排序；選型要用自己的任務對照。
- **[PentestCode 劫持五個下載站](/posts/daily/2026-12-24-security-pentestcode-download-sites-hijack)**（本站資安警報）：開源 AI 滲透 agent 被拿來自動化入侵；12 月 20 至 22 日從這些站下載過檔案的 Windows 使用者要刪檔。

## 深度分析：替 agent 把關的交易成本，正在變成一門生意

我認為今天幾則看似分散的消息，其實在講同一個經濟問題：把工作交給 agent，真正的成本不在模型呼叫，而在「確認它沒做不該做的事」。這是交易成本裡的監督成本。（框架：交易成本）

先看研究端。[METR 的評估](https://metr.org/blog/2026-12-22-anthropic-control-assessment/)直接問：agent 在監控與控制之下，還能不能做出嚴重危害而不被攔下。同日 [Google DeepMind 的監督 agent](https://blog.google/innovation-and-ai/models-and-research/google-deepmind/security-oversight-ai-agents/) 則展示一種便宜的做法：在動作執行前檢查，把多數正常動作放行。今天的 [Arxiv Digest](/posts/daily/2026-12-24-ai-agent-arxiv-digest) 補了一個警告：論文指出，同一個 Claude Sonnet 4 從單 agent 改成鏈式團隊，間接提示注入成功率從 36% 升到 73%，原因是轉述被當成同事請求。團隊越複雜，監督成本越高。

再看錢往哪裡走。據 GovInfoSecurity，[Irregular 以 15 億美元估值募得 2 億美元](https://www.govinfosecurity.com/irregular-gets-200m-at-15b-valuation-to-control-ai-agents-a-33793)，用來開發 agent 控制與隔離基礎設施；[Palo Alto Networks 宣布收購 Terra Security](https://techcrunch.com/2026/12/23/palo-alto-networks-to-acquire-terra-security-to-tackle-ai-security-threats/)，價格據 Calcalist 報導為 5.5 億美元，官方未公開。另一邊，[Elastic 修補 Kibana Agent Builder 的 prompt injection](https://discuss.elastic.co/t/kibana-9-5-9-security-update-esa-2026-v2cv-xwfv/392680)，啟用 Alert analysis 時可零互動觸發。攻擊與防守兩端都在自動化，監督不再是選配。

對台灣團隊的意義：我認為採購 agent 產品時，應該把「誰負責監督、核准在哪一層強制執行、出事時日誌能不能還原」列成固定的詢問項目。[Pydantic AI v2.84.0](/posts/daily/2026-12-24-framework-pydantic-ai-v2.84.0) 讓 capability 可以降權、撤回的工具會被拒絕，就是把這類控制做進程式碼的例子；金融等受管制行業的客戶，之後多半會要求同等級的證據。

## 今日動態

### 廠商動態

- **[Anthropic OSS Scanner 早期成果](https://www.anthropic.com/research/oss-scanner-dec-2026)**（Anthropic）：4 至 10 月分享 1,338 個人工驗證漏洞，至少 496 個（約 37%）已修補；Claude 寫的修補有 85% 沒引入新問題，維護者自寫為 62%。數字為公司自報。
  - **為什麼重要**：開源維護者的瓶頸在修補，不在找洞；用 agent 產修補前，仍要有人審。
- **[Claude 雲端瀏覽器可儲存登入](https://claude.com/changelog/saved-logins-for-browser-tasks)**（Claude changelog）：密碼欄位對模型隱藏，預設以 passkey 鎖定、每次登入要核准；設為 Always allow 時，Anthropic 持有解密金鑰。beta，先在美國 Pro／Max／Ultra 開放；日期標示本站未能獨立驗證。
  - **為什麼重要**：「Always allow」換來方便，也換來金鑰託管，企業帳號要先問資安。
- **[Claude 專案之間可互傳訊息](https://claude.com/changelog/projects-can-message-each-other)**（Claude changelog）：beta，首次跨專案需授權，可選 Allow once 或 Always allow，也可在專案設定關閉。日期標示同樣未能獨立驗證。
- **[Mistral Discovery](https://mistral.ai/news/mistral-discovery/)**（Mistral）：成立科學研究團隊，聚焦物理、化學、數學，承諾釋出方法、資料集與 thinking traces，並與 CNRS、INRIA、CERN 等機構合作。

### 模型與基礎設施

- **[NVIDIA Nemotron-Labs Dory 2.0 4B](/posts/daily/2026-12-24-model-nvidia-nemotron-labs-dory-2-0-4b)**（本站模型卡）：同一組權重可在推理時選 1 到 4 次循環；NVIDIA 自測四次循環 AIME25 達 94.6、SWE-bench Verified 達 65.5。
- **[Terminal-Bench 4.1 異動](/posts/daily/2026-12-24-benchmark-terminal-bench-claude-5-6)**（本站榜單追蹤）：詳見本期速覽。

### 定價與 API 生命週期

- **[Fireworks Flex 與 Spot 推論 GA](https://fireworks.ai/blog/flex-spot-generally-available)**（Fireworks）：多數支援模型比 Standard 便宜 50%；DeepSeek V4.1 Flash 1214 Flex 的 cached input 免費，適合背景 agent 與可重試的評測。
  - **為什麼重要**：不要求即時回應的 agent 任務，改走 Flex 可以直接降成本，但要接受被中斷後重試。

### 資安事件

- **[PentestCode 劫持五個下載站](/posts/daily/2026-12-24-security-pentestcode-download-sites-hijack)**（本站資安警報）：Censys 從操作者忘了關的開放目錄還原出完整 agent 日誌；詳見本期速覽。
- **[Kibana 9.5.9：Agent Builder prompt injection（CVE-2026-156665）](https://discuss.elastic.co/t/kibana-9-5-9-security-update-esa-2026-v2cv-xwfv/392680)**（Elastic）：影響 9.5.0 至 9.5.8，CVSS 7.4；攻擊者可經被擷取的資料讓 agent 以使用者權限讀寫資料。用 Kibana Agent Builder 的團隊升到 9.5.9。

### 區域動態

- **台灣**：[數發部在台灣保險大語言模型專案啟動記者會上](https://news.nextapple.com/aitech/20261223/6E1419F670FA9014BA8AFB5781857C5C)表示，與金管會合作推動金融自主模型，已把全球逾 200 種模型納入評測，題目含金融證照考題；金融 AI 何時對一般民眾開放、是否收費仍未定案。
  - **為什麼重要**：台灣金融業要的是「懂台灣法規」的模型，評測題庫由主管機關出，之後的採購可能直接引用這套結果。
- **中國／香港**：[面壁智能發布 MiniCPM-o 5.5](https://t.cj.sina.com.cn/articles/view/1750070171/684ff39b02001jgss)（36氪經新浪轉載）：35B 參數、每次啟用約 3B 的 MoE，把思考與工具調用納入全雙工互動，已在搭載 M4 的 iPad 上本地實時運行，端側原型尚未含完整工具調用，後續將開源。香港則由[律政司把跨部門工作小組改名為「AI 法律與治理」工作小組](https://www.news.gov.hk/eng/2026/12/20261223/20261223_152655_539.html)，並新設未成年人使用社群媒體（含與 AI 互動）的專責小組；尚無立法時程。
- **東南亞**：[WIZ.AI 推出語音模型 Unison](https://www.malaymail.com/news/money/mediaoutreach/2026/12/23/wizai-launches-unison-an-end-to-end-real-time-voice-model-for-regulated-industries/509574)，可在客戶自己的伺服器或本地資料中心運行，先在菲律賓以 Filipino、Taglish 與英文試點，2027 年初擴大；τ-Voice 2.0 完成率 76.0% 為廠商自報（新聞稿）。
- **中東**：以色列的 Terra Security 被收購（見下）；另據 FT，[阿布達比的 Open Innovation AI 評估以約 30 億美元估值出售股權](https://www.ft.com/content/b83667a6-6b94-46cc-86fc-3d5618a74d99)，未見官方公告。
- 日本、韓國、印度、非洲、拉丁美洲、大洋洲：本次檢索只找到聚合站摘要或尚未發生的活動預告，沒有讀到原文的合格事件，不收。

### 商業案例 / 融資

- **[Palo Alto Networks 收購 Terra Security](https://techcrunch.com/2026/12/23/palo-alto-networks-to-acquire-terra-security-to-tackle-ai-security-threats/)**（TechCrunch）：以色列新創，用 AI agent 加人工模擬攻擊找漏洞；官方未公開金額，TechCrunch 引 Calcalist 報導為 5.5 億美元。
- **[Irregular 募得 2 億美元](https://www.govinfosecurity.com/irregular-gets-200m-at-15b-valuation-to-control-ai-agents-a-33793)**（GovInfoSecurity）：估值 15 億美元，用於擴大與 AI 實驗室合作並開發 agent 控制與隔離基礎設施；未見官方公告。

### 技術進展

今天的 [Arxiv Digest](/posts/daily/2026-12-24-ai-agent-arxiv-digest) 三篇論文共同提醒：同一份實驗換一種算法，結論就會變。論文指出，團隊 agent 比單一 agent 更容易被間接注入；榜單進步要扣掉挑選成本才看得出真假；探索 harness 的名次會隨預算單位改變。三篇都是預印本，證據屬初步，限制請看 Digest。框架方面，[Pydantic AI v2.84.0](/posts/daily/2026-12-24-framework-pydantic-ai-v2.84.0) 加入權限降級與工具撤回，Harness 與 Pax 升到 1.0 並移除 0.x 別名，舊程式升級會直接報錯。GitHub 端則見 [GitHub Digest](/posts/daily/2026-12-24-ai-agent-github-digest) 的 fcode 與 PCP 等新專案。

### 工具與生態

- **[Sidehands](/posts/daily/2026-12-24-tool-sidehands)**（本站工具推薦）：Windows 專用的 MCP server，讓 agent 在隱藏桌面操作應用程式；專案才一天，本站只讀過 README。

## 關鍵數字

| 項目 | 數字 | 來源 |
|------|------|------|
| Irregular 募資／估值 | $200M／$1.5B | [GovInfoSecurity](https://www.govinfosecurity.com/irregular-gets-200m-at-15b-valuation-to-control-ai-agents-a-33793) |
| Terra Security 收購價（媒體報導） | $550M | [TechCrunch](https://techcrunch.com/2026/12/23/palo-alto-networks-to-acquire-terra-security-to-tackle-ai-security-threats/) |
| 鏈式團隊的間接注入成功率 | 36% → 73% | [Arxiv Digest](/posts/daily/2026-12-24-ai-agent-arxiv-digest) |
| Opus 5.6 Terminal-Bench 4.1 | 70.3% | [本站榜單追蹤](/posts/daily/2026-12-24-benchmark-terminal-bench-claude-5-6) |
| OSS Scanner 已修補漏洞 | 496／1,338 | [Anthropic](https://www.anthropic.com/research/oss-scanner-dec-2026) |

## 今日 Digest 一覽

- [AI Agent Arxiv Digest — 2026-12-24](/posts/daily/2026-12-24-ai-agent-arxiv-digest)
- [AI Agent GitHub Digest — 2026-12-24](/posts/daily/2026-12-24-ai-agent-github-digest)
- [Benchmark 異動｜Terminal-Bench 4.1](/posts/daily/2026-12-24-benchmark-terminal-bench-claude-5-6)
- [框架更新｜Pydantic AI v2.84.0](/posts/daily/2026-12-24-framework-pydantic-ai-v2.84.0)
- [模型卡｜NVIDIA Nemotron-Labs Dory 2.0 4B](/posts/daily/2026-12-24-model-nvidia-nemotron-labs-dory-2-0-4b)
- [資安警報｜PentestCode 劫持五個下載站](/posts/daily/2026-12-24-security-pentestcode-download-sites-hijack)
- [工具推薦｜Sidehands](/posts/daily/2026-12-24-tool-sidehands)
- [AI Engineer 面試日練 — 2026-12-24](/posts/daily/2026-12-24-ai-interview-daily)
- [Product Builder 面試日練 — 2026-12-24](/posts/daily/2026-12-24-product-builder-interview-daily)

## 明日關注

- Irregular 與 Terra Security 兩筆交易都缺官方公告或金額：看明天有沒有一手來源補上，以及其他 agent 安全新創會不會被收購。
- Claude Opus 5.6 在不同榜單排序不一：社群用自己任務跑出的對照，會不會讓 Terminal-Bench 的名次失去參考價值。
- 數發部的金融自主模型：評測排行榜何時公開，以及台灣金融業者是否會以此作為採購門檻。

## 今日收穫

之前以為 agent 安全主要是模型本身的事，今天讀完才發現，一旦改成多個 agent 分工，風險會跟著協作結構一起變：同一個模型換成團隊，注入成功率就翻倍。這代表評估一個 agent 產品，不能只看底層模型的成績，還要問它怎麼分工、角色之間怎麼傳話。

## 參考資料

- [AI Agent Arxiv Digest — 2026-12-24：團隊 agent 與間接注入](/posts/daily/2026-12-24-ai-agent-arxiv-digest)
- [框架更新｜Pydantic AI v2.84.0：agent 權限與工具撤回](/posts/daily/2026-12-24-framework-pydantic-ai-v2.84.0)
- [METR：Anthropic 控制系統評估](https://metr.org/blog/2026-12-22-anthropic-control-assessment/)
- [Google DeepMind：Bringing real-time security oversight to AI agents](https://blog.google/innovation-and-ai/models-and-research/google-deepmind/security-oversight-ai-agents/)
- [Anthropic：OSS Scanner early results](https://www.anthropic.com/research/oss-scanner-dec-2026)
- [Claude changelog：saved logins for browser tasks](https://claude.com/changelog/saved-logins-for-browser-tasks)
- [Claude changelog：projects can message each other](https://claude.com/changelog/projects-can-message-each-other)
- [Mistral Discovery](https://mistral.ai/news/mistral-discovery/)
- [Palo Alto Networks 收購 Terra Security — TechCrunch](https://techcrunch.com/2026/12/23/palo-alto-networks-to-acquire-terra-security-to-tackle-ai-security-threats/)
- [Irregular 募資 — GovInfoSecurity](https://www.govinfosecurity.com/irregular-gets-200m-at-15b-valuation-to-control-ai-agents-a-33793)
- [Kibana 9.5.9 Security Update — Elastic](https://discuss.elastic.co/t/kibana-9-5-9-security-update-esa-2026-v2cv-xwfv/392680)
- [Fireworks：Flex and Spot inference GA](https://fireworks.ai/blog/flex-spot-generally-available)
- [數發部啟動保險大語言模型專案 — 壹蘋新聞網](https://news.nextapple.com/aitech/20261223/6E1419F670FA9014BA8AFB5781857C5C)
- [面壁智能首屆 Tech Day — 36氪（新浪轉載）](https://t.cj.sina.com.cn/articles/view/1750070171/684ff39b02001jgss)
- [香港政府新聞網：AI governance meetings held](https://www.news.gov.hk/eng/2026/12/20261223/20261223_152655_539.html)
- [WIZ.AI 推出 Unison — Malay Mail](https://www.malaymail.com/news/money/mediaoutreach/2026/12/23/wizai-launches-unison-an-end-to-end-real-time-voice-model-for-regulated-industries/509574)
- [Open Innovation AI 評估 30 億美元估值 — FT](https://www.ft.com/content/b83667a6-6b94-46cc-86fc-3d5618a74d99)

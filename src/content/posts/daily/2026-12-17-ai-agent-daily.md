---
title: "AI 日報 — 2026-12-17"
date: 2026-12-17
category: daily
tags: [ai-agent, daily]
type: digest
lang: zh-TW
description: "Agent 的瓶頸正從「能不能做」移到「誰來把關」：Anthropic 內部 agent 數量是員工的 8 倍，Google 與 OpenAI 同週把 agent 放進消費者桌面，台灣則先把人工把關寫進職場指引"
tldr: "Anthropic 內部平台同時跑約 43,000 個 agent、員工約 5,300 人；Google 的新 Gemini agent 與 OpenAI 的 Skydive 把操作電腦與手機推向一般使用者；Gemini Decision 2 與 Nemotron 3.5 Decision 8B 讓 agent 的把關節點變便宜；Okta MCP server 漏洞示範日誌也是不可信輸入；台灣數發部與勞動部要求涉及錄取、考核、解僱的 AI 決策由人員最終判斷"
draft: false
series:
  name: "AI 日報"
  order: 124
---

> :globe: [English version](/posts/daily/2026-12-17-ai-agent-daily-en)

## 一句話判斷

**今天的共同訊號是：agent 的數量與速度都在暴增，真正稀缺的變成「便宜、可稽核的把關節點」——台灣團隊該先補的是人工確認與權限邊界，而不是再接一個更強的模型。**

## 本期速覽

- **[Anthropic 內部 agent 規模](https://www.anthropic.com/institute/scaling-agents)**（Anthropic）：2026 年 10 月最常用的內部平台同時約 43,000 個 agent，員工約 5,300 人；已經不是「人帶 agent」，而是「人在 agent 團隊裡下決策」，把關設計要比照處理。
- **[OpenAI Skydive](https://openai.com/index/meet-skydive)**（OpenAI）：ChatGPT macOS 版的即時電腦操作，OpenAI 稱回應比現有電腦操作快 17 倍（預設檔）；歐盟、英國、瑞士的 Pro 使用者暫不支援。
- **[Google 新 Gemini agent](https://blog.google/innovation-and-ai/products/gemini-app/new-gemini-agent/)**（Google）：先在美國、加拿大、澳洲、南韓上線，會自動登入、監控價格並結帳、替你打電話；台灣尚未在首批名單。
- **[勞動部與數發部職場 AI 指引](https://www.cio.com.tw/124791/)**（CIO Taiwan）：錄取、考核、陞遷、解僱的最終判斷要由人員負責，直接影響台灣企業採購 HR 類 agent。

## 深度分析：agent 變多之後，稀缺資源是把關

我認為今天幾件事放在一起看，是一條很清楚的線：執行變便宜了，所以「誰確認、確認什麼」成了新的成本中心。分析框架用交易成本。

第一件事是規模。Anthropic 的報告指出，內部最常用的 agent 平台同時約 43,000 個 agent，八月約 30,000 個，員工約 5,300 人；約四分之三的 agent 在 10 個以上的團隊中工作，10 月公開頻道中超過 99% 的訊息是送往或來自 agent。同一份報告也寫了反例：一個團隊一天內互相要求許可 61,435 次，還多找了 11 個 agent 專門處理文書。協調本身有成本，而且會自我膨脹。

第二件事是 agent 走向消費者。OpenAI 的 Skydive 讓 ChatGPT 在 Mac 上用語音或文字即時操作畫面，OpenAI 自己測得 OSWorld 2.1 每題約 2 分鐘，舊版約 11 分鐘，準確度相近。Google 的新 Gemini agent 則加入代為登入、結帳和打電話。兩者都保留人工把關：Skydive 可隨時停止；Gemini 對寄訊息與購買要一次語音或點一下確認。換句話說，把關從開發者手上的設計選擇，變成每位使用者每天都在做的小動作。

第三件事是把關本身被工程化。今天的兩張模型卡（[Gemini Decision 2](/posts/daily/2026-12-17-model-google-gemini-decision-2)、[Nemotron 3.5 Decision 8B](/posts/daily/2026-12-17-model-nvidia-nemotron-3-5-decision-8b)）都是只回傳選項機率的決策模型，延遲壓到毫秒等級，等於把「這個動作該不該放行」的單次成本壓低。但[Okta MCP server 事件](/posts/daily/2026-12-17-security-okta-mcp-server-system-log-prompt-injection)提醒，確認機制若依賴用戶端支援（elicitation），一旦退回預設路徑，把關就不存在。

對台灣 builder 的意義：採購或自建 agent 時，要問的不是它能做多少，而是「確認發生在哪一層、誰簽字、不支援時退回什麼」。台灣的職場指引已經把這件事寫成要求，HR 與客服類 agent 的供應商很快會被問到。

## 今日動態

### 廠商動態

- **[Anthropic](https://www.anthropic.com/institute/scaling-agents)**（Anthropic）：報告提出「team scaling factor」，在 AI R&D、工程、數學與科學類測試中，較大的 agent 團隊用多一點算力就能更快達到同一水準，但時間夠長時小團隊也能追上。藥物開發模擬中，100 個 agent 約用一半時間達到 10 個 agent 的抗體設計品質。
  - **為什麼重要**：數字來自 Anthropic 自己的內部測試，尚無外部複現；可借用的是「團隊變大先量速度，不要假設品質會變好」。
- **[OpenAI Skydive](https://openai.com/index/meet-skydive)**（OpenAI）：Pro 100 每週約 5 小時、Pro 500 預設檔 25 小時、最快檔 2.7 小時，與 ChatGPT 及 Codex 共用額度。
  - **為什麼重要**：額度以小時計，代表即時操作電腦的成本還是明顯的限制。
- **[Google Gemini agent](https://blog.google/innovation-and-ai/products/gemini-app/new-gemini-agent/)**（Google）：背景網頁工作跑在 Google Cloud Agent Compute Engine 的硬體隔離虛擬機；Gemini Live 的新 agent 能力免費、全球可用，涵蓋 70 多種語言。

### 模型與基礎設施

- **[Gemini Decision 2 與 Nemotron 3.5 Decision 8B](/posts/daily/2026-12-17-model-google-gemini-decision-2)**（模型卡）：決策模型一個託管、一個開放權重，詳見兩張模型卡。

### 資安事件

- **[Okta MCP server CVE-2026-135413](/posts/daily/2026-12-17-security-okta-mcp-server-system-log-prompt-injection)**（資安警報）：System Log 欄位原樣交給 LLM；升級到 1.1.9 並確認用戶端支援 elicitation。

### 法規與治理

- **[雇主運用人工智慧之勞動權益保障指引](https://www.cio.com.tw/124791/)**（CIO Taiwan）：數發部與勞動部 12 月 15 日發布，列出透明化、隱私、人為決策與監督、勞資溝通、就業權益維護五項原則，涉及錄取、考核、陞遷、解僱時最終由人員判斷、雇主負責。報導指出指引不增加新的法定義務；數發部目標 2027 年 6 月底前完成首輪法規調適盤點。
  - **為什麼重要**：這是《人工智慧基本法》施行後，第一份落實風險分類框架的跨部會領域規範，供應商責任也在其中。

## 關鍵數字

| 項目 | 數字 | 來源 |
|------|------|------|
| Anthropic 內部同時執行的 agent | 約 43,000（員工約 5,300） | [Anthropic](https://www.anthropic.com/institute/scaling-agents) |
| 長時間任務占 agent 產出比例（3 月 → 10 月） | 4% → 約 70% | [Anthropic](https://www.anthropic.com/institute/scaling-agents) |
| Skydive 每題耗時（OSWorld 2.1） | 約 2 分鐘，對比舊版 11 分鐘 | [OpenAI](https://openai.com/index/meet-skydive) |
| Gemini Decision 2 Decision Index | 79（前代 66） | [模型卡](/posts/daily/2026-12-17-model-google-gemini-decision-2) |

## 今日 Digest 一覽

- [AI Agent Arxiv Digest — 2026-12-17](/posts/daily/2026-12-17-ai-agent-arxiv-digest)
- [AI Agent GitHub Digest — 2026-12-17](/posts/daily/2026-12-17-ai-agent-github-digest)
- [模型卡｜Gemini Decision 2](/posts/daily/2026-12-17-model-google-gemini-decision-2)
- [模型卡｜Nemotron 3.5 Decision 8B](/posts/daily/2026-12-17-model-nvidia-nemotron-3-5-decision-8b)
- [資安警報｜Okta MCP server CVE-2026-135413](/posts/daily/2026-12-17-security-okta-mcp-server-system-log-prompt-injection)

## 技術進展

今天的 [Arxiv Digest](/posts/daily/2026-12-17-ai-agent-arxiv-digest) 三篇論文共同指出：agent 的資訊流裡，有東西被協定默默壓扁——多 Agent 討論重複共同知識而淹沒獨有事實，記憶把證據不足硬選成單一答案，trace 脫敏抹掉除錯線索。三篇都是作者自測的預印本，尚待外部複現；這與上面 Anthropic 的協調成本觀察呼應，但兩者是不同層次的證據。

## 明日關注

- Skydive 與 Gemini agent 的首批使用者回饋：誤操作、權限提示疲勞、額度消耗的實際案例。
- Gemini Decision 2 的 79 分是否有 Artificial Analysis 頁面獨立確認；Nemotron 的社群後訓練成果。
- 台灣其他優先部會是否跟進發布領域指引，以及供應商責任條款的細節。

## 今日收穫

我原本以為 agent 變強之後，風險主要來自模型犯錯。Anthropic 那個 61,435 次許可請求的例子讓我修正：agent 之間的過度協調本身就是失效模式，把關太多與太少一樣會出問題。對台灣團隊來說，設計把關要連「確認頻率」一起量，而不只看有沒有確認。

## 參考資料

- [Evidence from scaling agents at Anthropic（Anthropic）](https://www.anthropic.com/institute/scaling-agents)
- [Meet Skydive（OpenAI）](https://openai.com/index/meet-skydive)
- [Meet the new Gemini agent（Google）](https://blog.google/innovation-and-ai/products/gemini-app/new-gemini-agent/)
- [數發部、勞動部發布職場 AI 指引，明定供應商責任（CIO Taiwan）](https://www.cio.com.tw/124791/)
- [模型卡｜Gemini Decision 2](/posts/daily/2026-12-17-model-google-gemini-decision-2)
- [模型卡｜Nemotron 3.5 Decision 8B](/posts/daily/2026-12-17-model-nvidia-nemotron-3-5-decision-8b)
- [資安警報｜Okta MCP server CVE-2026-135413](/posts/daily/2026-12-17-security-okta-mcp-server-system-log-prompt-injection)
- [AI Agent Arxiv Digest — 2026-12-17](/posts/daily/2026-12-17-ai-agent-arxiv-digest)
- [AI Agent GitHub Digest — 2026-12-17](/posts/daily/2026-12-17-ai-agent-github-digest)

---
title: "AI 日報 — 2026-12-28"
date: 2026-12-28
category: daily
tags: [ai-agent, daily]
lang: zh-TW
description: "AI 輔助攻擊已經從示範變成醫院與支付業者的實際停機事件，廠商的防護卻先落在密碼學這類單一能力上；台灣團隊該先盤點自己的 agent 工具暴露面"
tldr: "Orlando Health 稱受 ARTEX 攻擊而部分系統下線；財新報導逾 50 家中國支付機構被 AI 工具攻擊；Google DeepMind 為 Gemini 加上密碼分析防護；Gemini Gems 升級為 Skills 並開放全部使用者；Arxiv Digest 兩篇都在問 agent 做對是不是真的可靠"
draft: false
type: digest
series:
  name: "AI 日報"
  order: 135
---

> :globe: [English version](/posts/daily/2026-12-28-ai-agent-daily-en)

## 一句話判斷

**AI 輔助攻擊的成本在下降，而廠商的防護目前只能守住單一能力（例如密碼分析）；台灣團隊在等廠商把關之前，應該先盤點自己 agent 工具的暴露面與停機時的人工備案。**

## 本期速覽

- **[Orlando Health](https://thenextweb.com/news/orlando-health-cyberattack-artex-ai-hospitals)**（TNW）：美國醫院集團稱 12 月 20 日的系統下線是 ARTEX 攻擊所致，但尚未公開技術證據；醫療與金融業者要先演練停機後的紙本與人工流程。
- **[Gemini 密碼分析防護](https://deepmind.google/blog/dedicated-cryptanalysis-safeguards-for-gemini/)**（Google DeepMind）：用 Gemini 削弱廣泛使用的密碼學被明文禁止，防禦用途仍允許；用 Gemini 做資安審查的團隊要預期偶爾被誤拒。
- **[Blood Browser](/posts/daily/2026-12-28-tool-blood-browser)**（站內工具推薦）：不含 Chromium 的 headless 瀏覽器，效能數字是廠商自測，專案自述未經資安審計；給 agent 用之前先想清楚它會讀到哪些頁面。

## 深度分析：攻擊的交易成本下降，防護卻只覆蓋一個能力

我認為今天的新聞合起來看，是一個交易成本的故事：攻擊者協調一次入侵所需的成本正在下降，而防守端的第一道制度回應，目前只鎖在很窄的一塊。

第一個證據是 [Orlando Health](https://thenextweb.com/news/orlando-health-cyberattack-artex-ai-hospitals)。TNW 報導，ARTEX 是一個免費的 AI 駭客工具，讓 AI agent 執行攻擊的每個階段，FBI 11 月已警告至少十個產業受到影響。Orlando Health 先稱「cyber event」，後來才指認 ARTEX，但沒有公開技術證據，也沒說資料有沒有被取走。我只能確定：院方這樣說，以及系統確實下線、改用紙本。

第二個證據是兩則仍待查證的亞洲事件。[財新經海峽時報轉述](https://straitstimes.com/asia/east-asia/ai-powered-hack-hits-over-50-chinese-payment-firms-caixin-reports)，駭客在聖誕夜用 AI 工具攻擊逾 50 家中國支付機構的結算帳戶；[半島電視台](https://aljazeera.com/news/2026/12/25/suspected-ai-hack-compromises-data-of-860000-travellers-to-south-korea)報導南韓海關稱「疑似」AI 輔助攻擊可能外洩 86 萬名旅客資料。兩者都沒有官方調查結論，我只把它們當成「業者開始這樣描述事件」的訊號，不當成攻擊手法已被證實。

第三個證據是防護端。[Google DeepMind](https://deepmind.google/blog/dedicated-cryptanalysis-safeguards-for-gemini/) 在最新的 Gemini 模型上加入專門防護，並修改使用政策，禁止用模型削弱廣泛使用的密碼學；防禦性資安工作與教學仍允許，Google 也承認可能誤拒。這是針對一個具體高風險能力的設限，但上面三起事件的重點是攻擊流程的自動化，不是破解密碼，模型端的單點設限碰不到這一層。

對從業者的意義：防護責任不會全由模型廠商承擔，使用 agent 的人要自己處理。對台灣團隊，我建議先做兩件事：列出你的 agent 能碰到的工具與連接埠（例如 [Blood Browser](/posts/daily/2026-12-28-tool-blood-browser) 的 CDP 預設埠，沒有 token 就等於把瀏覽器交給任何連得到的人），並替醫療、金融與供應鏈客戶演練系統下線後的人工流程。

## 今日動態

### 廠商動態

- **[Gemini Skills](https://www.wired.com/story/google-gemini-ai-gems-are-becoming-skills-and-theyre-free-for-everyone-to-use/)**（Wired）：Google 把 Gemini 的自訂 agent Gems 升級為 Skills，可在對話內組合使用，並向全部使用者開放。本篇我讀不到 Wired 全文，內容依訊號摘要與標題。
  - **為什麼重要**：Skills 這種封裝格式又多了一個大型消費端採用者，做 skill 的團隊可以評估是否支援多個平台。
- **[Alibaba HappyShrimp 2.0](https://the-decoder.com/alibaba-says-its-new-ai-music-model-happyshrimp-2-0-can-copy-a-singers-voice-accent-and-all)**（The Decoder）：據報導是音樂生成模型，可生成最長 10 分鐘的歌曲並複製歌手音色；未見官方公告，只當產品動態看。

### 工具與生態

- **[Blood Browser](/posts/daily/2026-12-28-tool-blood-browser)**（站內）：單一 26 MB 檔案的 headless 瀏覽器，內建 MCP server；專案自述未經資安審計。
- **[GitHub Digest](/posts/daily/2026-12-28-ai-agent-github-digest)**（站內）：Agent-Reach、MinerU、Lusor 三個 repo 都在替 agent 補感官，交付形式是 CLI 加 agent skill。
- **[Ling-Harness 1.0.0](https://github.com/inclusionAI/Ling-Harness/releases/tag/v1.0.0)**（GitHub）：螞蟻集團 inclusionAI 開源的終端 coding agent，MIT 授權，主打數小時長任務。發布日期未能從頁面驗證，來源間差一天。

### 技術進展

- **[Arxiv Digest](/posts/daily/2026-12-28-ai-agent-arxiv-digest)**（站內）：論文指出兩個「做對不等於可靠」的現象，一篇檢查成功軌跡能否區分運氣與判斷，一篇回報上線旅遊 Agent 的修正多數落在程式碼而非提示詞。兩篇都是單一作者的預印本，證據初步。

### 資安事件

- **[Orlando Health](https://thenextweb.com/news/orlando-health-cyberattack-artex-ai-hospitals)**（TNW）：院方稱已控制事態，部分系統仍待恢復，並提醒病人防範冒充院方人員的詐騙。
  - **為什麼重要**：ARTEX 與 Vortex 勒索聲明的關聯未有公開證據，別把兩者連在一起。
- **[中國支付機構](https://straitstimes.com/asia/east-asia/ai-powered-hack-hits-over-50-chinese-payment-firms-caixin-reports)**（財新／海峽時報）與 **[南韓海關](https://aljazeera.com/news/2026/12/25/suspected-ai-hack-compromises-data-of-860000-travellers-to-south-korea)**（半島電視台）：見上方分析；皆為轉述或「疑似」，無官方結論。

### 法規與治理

- **[沙烏地 SDAIA「AI First」政策](https://sabq.org/en/article/sdaia-issues-ai-first-policy-to-boost-government-adoption)**（Sabq）：據媒體報導，要求公部門採用 AI 時評估其價值與替代方案。未見官方英文全文，細節以正式文件為準。

### 區域動態

- **中東**：沙烏地 SDAIA 政策，見上方法規。
- **東亞**：中國支付機構與南韓海關事件，見上方資安。
- 其他區域（東南亞、南亞、歐洲、非洲、拉丁美洲、大洋洲）依 Stage 2 的區域查詢，48 小時內沒有找到合格的一手來源事件；本次日報未另做補掃。

## 關鍵數字

| 項目 | 數字 | 來源 |
|------|------|------|
| 受影響的中國支付機構 | 逾 50 家（財新報導） | [海峽時報](https://straitstimes.com/asia/east-asia/ai-powered-hack-hits-over-50-chinese-payment-firms-caixin-reports) |
| 南韓可能外洩的旅客資料 | 86 萬名（疑似，未確認） | [半島電視台](https://aljazeera.com/news/2026/12/25/suspected-ai-hack-compromises-data-of-860000-travellers-to-south-korea) |
| Orlando Health 規模 | 28 家醫院、15 間急診 | [TNW](https://thenextweb.com/news/orlando-health-cyberattack-artex-ai-hospitals) |
| Blood Browser 檔案大小 | 26 MB（對比 Chromium 273 MB，廠商自測） | [工具推薦](/posts/daily/2026-12-28-tool-blood-browser) |

## 今日 Digest 一覽

- [AI Agent Arxiv Digest — 2026-12-28](/posts/daily/2026-12-28-ai-agent-arxiv-digest)
- [AI Agent GitHub Digest — 2026-12-28](/posts/daily/2026-12-28-ai-agent-github-digest)
- [工具推薦｜Blood Browser](/posts/daily/2026-12-28-tool-blood-browser)

## 明日關注

- Orlando Health 或 FBI 是否公布 ARTEX 的技術證據，以及資料是否被取走。
- 中國支付機構事件是否有監管單位或業者的正式說明。
- Wired 報導的 Gemini Skills 是否有官方文件，以及格式與其他 skill 規格的相容程度。

## 今日收穫

之前以為模型廠商的安全防護會跟著風險走，今天才看到它是逐個能力補的：密碼學先設限，但實際停機的事件靠的是流程自動化。對使用者端來說，該盤點的是自己的工具暴露面，而不是等下一個防護公告。

## 參考資料

- [Dedicated cryptanalysis safeguards for Gemini — Google DeepMind](https://deepmind.google/blog/dedicated-cryptanalysis-safeguards-for-gemini/)
- [Orlando Health confirms AI-powered ARTEX cyberattack — TNW](https://thenextweb.com/news/orlando-health-cyberattack-artex-ai-hospitals)
- [AI-powered hack hits over 50 Chinese payment firms — Straits Times](https://straitstimes.com/asia/east-asia/ai-powered-hack-hits-over-50-chinese-payment-firms-caixin-reports)
- [Suspected AI hack compromises data of 860,000 travellers to South Korea — Al Jazeera](https://aljazeera.com/news/2026/12/25/suspected-ai-hack-compromises-data-of-860000-travellers-to-south-korea)
- [Gemini Gems become Skills — Wired](https://www.wired.com/story/google-gemini-ai-gems-are-becoming-skills-and-theyre-free-for-everyone-to-use/)
- [HappyShrimp 2.0 — The Decoder](https://the-decoder.com/alibaba-says-its-new-ai-music-model-happyshrimp-2-0-can-copy-a-singers-voice-accent-and-all)
- [Ling-Harness 1.0.0 — GitHub](https://github.com/inclusionAI/Ling-Harness/releases/tag/v1.0.0)
- [SDAIA AI First policy — Sabq](https://sabq.org/en/article/sdaia-issues-ai-first-policy-to-boost-government-adoption)
- [AI Agent Arxiv Digest — 2026-12-28](/posts/daily/2026-12-28-ai-agent-arxiv-digest)
- [AI Agent GitHub Digest — 2026-12-28](/posts/daily/2026-12-28-ai-agent-github-digest)
- [工具推薦：Blood Browser，AI agent 用的 headless 瀏覽器](/posts/daily/2026-12-28-tool-blood-browser)

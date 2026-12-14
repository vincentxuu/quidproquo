---
title: "AI 日報 — 2026-12-14"
date: 2026-12-14
category: daily
tags: [ai-agent, daily]
type: digest
lang: zh-TW
description: "agent 的戰場從模型分數移到「誰握著入口與交易」：Meta 關上 WhatsApp、南韓用國家基礎建設自建入口、Naver 靠支付網路防守，第三方 agent 只能搬家或找監管撐腰"
tldr: "WhatsApp 12/14 起擋第三方 agent，以色列競爭主管機關同日聲請暫時禁制令；南韓 12/15 推出免費全民 agent，Naver 的 Bird 也將上線；Cloudflare Clef 2、GPT-6.3 Astra 登 Agent Arena 第二、OpenAI 自助微調 12/15 關閉；Kong MCP server 注入漏洞提醒工具輸出要當不可信輸入"
draft: false
series:
  name: "AI 日報"
  order: 121
---

> :globe: [English version](/posts/daily/2026-12-14-ai-agent-daily-en)

## 一句話判斷

**agent 的競爭已經不是比誰的模型強，而是比誰握著使用者的入口與交易：平台關門、國家自建、電商防守，今天三種打法同時出現，沒有入口的獨立 agent 只剩搬家或求助監管兩條路。**

## 本期速覽

- **[WhatsApp 擋第三方 agent 今天生效](https://timesofindia.indiatimes.com/technology/tech-news/ai-agent-instinct-gets-its-own-app-ahead-of-whatsapp-ban-ceo-noah-shinn-says-its-so-important-for-us-to-be-able-to-allow-users-to-choose-/articleshow/136708123.cms)**（Times of India）：歐洲、巴西、土耳其豁免，其他地區包含印度都得搬；Instinct 已推 Android App 並轉進 Signal、Telegram、RCS。依賴 WhatsApp 通路的 agent，今天就要有第二條分發管道。
- **[以色列聲請暫時禁制令](https://tv10.news/news/tech/ai/128641/competition-authority-seeks-halt-to-meta-ai-agent-blocking)**（TV10）：競爭主管機關 12/13 向競爭法庭提出，要求審查完成前維持現狀。這是繼巴西之後，又一個用競爭法替 agent 保入口的案例。
- **[南韓「AI for Everyone」12/15 上線](https://globaleconomictimes.kr/article/1065584250553758)**（Global Economic Times）：免費、不限量，建在主權基礎模型上，並接上 KORAIL 訂 KTX。國家直接做 agent 入口。
- **[Cloudflare Clef 2](/posts/daily/2026-12-14-model-cloudflare-clef-2)**（站內）：價格不變、單次最多讀 32 張圖，但 ToolRet 比前代低，升級要逐項看。

## 深度分析：入口是 agent 最稀缺的互補資產

我認為今天的新聞用互補資產來讀最清楚：agent 能產生價值，靠的是它旁邊那些自己不擁有的東西，通路、帳號、支付、公共服務。

第一種是平台收緊。Times of India 報導，Meta 自 12/14 起把第三方 agent 擋出 WhatsApp，Instinct（估值 $10B）只好另推獨立 App，並說打算改向商業夥伴抽 20–30% 的交易分成。入口一關，agent 的獲客成本跟著重算。以色列的聲請指出機制：限制接入會讓 Meta 自家 AI 取得優勢，這是互補資產被垂直整合的典型。

第二種是國家自建。南韓把 SK Telecom、Kakao、KT 三個財團的介面包成同一個免費服務，再用科技部與 KORAIL 的協議把公共服務接進來。商業 agent 要談一個個合作，國家一次把「訂車票」這種高頻、有信任背書的動作變成預設，對手 OpenAI Dots 與 Meta Muse 拿不到。

第三種是在位者防守。Korea Herald 報導 Naver 將推出 Bird，要在 Naver 以外的網站替使用者操作，賭的是自家購物、預約與支付網路。數字說明壓力：把 Naver 當首選搜尋的受訪者從 49.1% 降到 38.8%，ChatGPT 與 Gemini 合計從 4.2% 升到 17.8%（Opensurvey）。

三件事的共同點：沒有任何一方靠「模型更強」取勝，勝負在誰能把使用者的下一個動作留在自己的網路裡。對台灣的 builder，這代表入口策略要先於模型選型：Instinct 這次豁免名單只有歐洲、巴西與土耳其，台灣不在其中，依賴單一通訊平台的 agent 要假設條款會變；做企業導入的，則該問客戶「agent 要接哪些帳號與支付，誰能隨時關掉它」。

## 今日動態

### 廠商動態

- **[Naver Bird](https://koreaherald.com/article/10967822)**（Korea Herald）：HyperClova X 驅動的獨立 agent App，可在 Naver 以外的網站代使用者操作；報導稱最快週三上線，官方尚未確認日期。
  - **為什麼重要**：Pickle 在韓國的週活躍使用者從 23,000 升到 117 萬（Wiseapp Retail），挑戰者成長快，在位者才急著出手。
- **[OpenAI 數學手稿](https://github.com/openai/math/blob/main/history.md)**（OpenAI GitHub）：12/12 新增 12 篇手稿，包含主張證明 Dedekind zeta 函數廣義黎曼猜想的一篇；官方紀錄也提到 Claude 被另一組研究者用於相關問題的 Lean 形式化陳述。
  - **為什麼重要**：尚無同儕審查結論，先當成「待驗證的主張」，不要當成已解決。

### 模型與基礎設施

- **[Aleph Alpha Bienenelfe-Mini](https://huggingface.co/Aleph-Alpha/Bienenelfe-Mini)**（Hugging Face）：英德雙語 MoE，總參數 11.9B、每 token 啟用 0.65B，原生 262,144 tokens context，Apache 2.0。
- **[GPT-6.3 Astra 登 Agent Arena 第二](/posts/daily/2026-12-14-benchmark-agent-arena-gpt-6-3-astra)**（站內）：1,385 分，與第一名差距縮到 46 分，樣本僅約 3.4K 場，屬初步排名。
- **[Cloudflare Clef 2](/posts/daily/2026-12-14-model-cloudflare-clef-2)**（站內）：$0.24/1M input tokens，分數為官方自測。

### 定價與 API 生命週期

- **[OpenAI 自助微調 12/15 關閉](/posts/daily/2026-12-14-pricing-openai-fine-tuning-self-serve-shutdown)**（站內）：比原訂 2027-01-06 提早，已微調模型仍可推論；要重訓的團隊今天是最後一天。

### 工具與生態

- **GitHub 趨勢**：Shannon、llmfit、Hermes Agent、ponytail 上榜，主題是讓 agent 的產出可驗證、可控制；Pydantic AI v2.81.0 支援 google-genai 3。詳見 [GitHub Digest](/posts/daily/2026-12-14-ai-agent-github-digest)。

### 資安事件

- **[Kong Konnect MCP server 注入漏洞](/posts/daily/2026-12-14-security-kong-mcp-konnect-log-injection)**（站內）：CVE-2026-13341，User-Agent 裡的指令可讓助手外送憑證；修補在 5 月就釋出，專案已封存。

### 法規與治理

- **[澳洲總理在 G20 前向 AI 公司喊話](https://abc.net.au/news/2026-12-13/pm-demands-ai-companies-help-solve-hacking-wave-ahead-of-g20/107493938)**（ABC News）：Albanese 說 AI 公司必須是 AI 網路攻擊的「解方而非助燃劑」，並將要求取得能偵測攻擊的前沿模型；G20 預期以 AI 安全與監管為主軸。
  - **為什麼重要**：這是政治訴求，不是已生效的規範。

### 區域動態

- **以色列、南韓、澳洲**：見上方各條；以色列歸中東、澳洲歸大洋洲。
- 另對東南亞、非洲、拉丁美洲做了當日補掃，只找到培訓廣告與泛經濟報導，沒有合格的一手事件，因此不收錄；這代表檢索範圍有限，不代表沒有事件。

## 關鍵數字

| 項目 | 數字 | 來源 |
|------|------|------|
| Instinct 估值／計畫抽成 | $10B／20–30% | [Times of India](https://timesofindia.indiatimes.com/technology/tech-news/ai-agent-instinct-gets-its-own-app-ahead-of-whatsapp-ban-ceo-noah-shinn-says-its-so-important-for-us-to-be-able-to-allow-users-to-choose-/articleshow/136708123.cms) |
| Naver 為首選搜尋的比例 | 49.1% → 38.8%（2025/3 → 2026/7） | [Korea Herald](https://koreaherald.com/article/10967822) |
| Agent Arena：GPT-6.3 Astra vs 第一名 | 1,385 vs 1,431 | [站內 Benchmark](/posts/daily/2026-12-14-benchmark-agent-arena-gpt-6-3-astra) |
| Bienenelfe-Mini 總／啟用參數 | 11.9B／0.65B | [Hugging Face](https://huggingface.co/Aleph-Alpha/Bienenelfe-Mini) |
| Clef 2 input 價格 | $0.24/1M tokens | [站內模型卡](/posts/daily/2026-12-14-model-cloudflare-clef-2) |

## 今日 Digest 一覽

- [AI Agent GitHub Digest — 2026-12-14](/posts/daily/2026-12-14-ai-agent-github-digest)
- [Benchmark 異動：GPT-6.3 Astra 空降 Agent Arena 第二](/posts/daily/2026-12-14-benchmark-agent-arena-gpt-6-3-astra)
- [模型卡：Clef 2（Cloudflare）](/posts/daily/2026-12-14-model-cloudflare-clef-2)
- [定價追蹤：OpenAI 自助微調 12/15 關閉](/posts/daily/2026-12-14-pricing-openai-fine-tuning-self-serve-shutdown)
- [資安警報：Kong Konnect MCP server 的 User-Agent 注入](/posts/daily/2026-12-14-security-kong-mcp-konnect-log-injection)
- [AI Engineer 面試日練：ML Fundamentals](/posts/daily/2026-12-14-ai-interview-daily)
- [Product Builder 面試日練：Product Sense](/posts/daily/2026-12-14-product-builder-interview-daily)

今天的 Arxiv Digest 未產出（無合格候選）。

## 明日關注

- WhatsApp 限制生效後，以色列競爭法庭是否核發暫時禁制令，以及英國 CMA 的調查走向。
- 南韓「AI for Everyone」12/15 上線的實際體驗，與 Naver Bird 是否如報導在週三推出。
- G20 峰會對 AI 安全與前沿模型存取的聲明，是否有具體承諾。

## 今日收穫

我原本以為 agent 之爭的關鍵變數是模型能力，今天的三件事都和模型無關：決定勝負的是誰先把「訂票、購物、付款」這類高頻動作綁進自己的網路。對台灣團隊，與其追下一個模型分數，不如先盤點自己的 agent 靠哪個別人的帳號系統、哪個別人的條款活著。

## 參考資料

- [Instinct gets its own app ahead of WhatsApp ban — Times of India](https://timesofindia.indiatimes.com/technology/tech-news/ai-agent-instinct-gets-its-own-app-ahead-of-whatsapp-ban-ceo-noah-shinn-says-its-so-important-for-us-to-be-able-to-allow-users-to-choose-/articleshow/136708123.cms)
- [Competition Authority Targets Meta, Seeks to Halt Blocking of AI Agents on WhatsApp — TV10](https://tv10.news/news/tech/ai/128641/competition-authority-seeks-halt-to-meta-ai-agent-blocking)
- [South Korea to Launch Free Nationwide AI Agent 'AI for Everyone' — Global Economic Times](https://globaleconomictimes.kr/article/1065584250553758)
- [Naver readies Bird AI agent — Korea Herald](https://koreaherald.com/article/10967822)
- [Aleph-Alpha/Bienenelfe-Mini — Hugging Face](https://huggingface.co/Aleph-Alpha/Bienenelfe-Mini)
- [openai/math history — GitHub](https://github.com/openai/math/blob/main/history.md)
- [PM demands AI companies help solve hacking wave ahead of G20 — ABC News](https://abc.net.au/news/2026-12-13/pm-demands-ai-companies-help-solve-hacking-wave-ahead-of-g20/107493938)

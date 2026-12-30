---
title: "AI 日報 — 2026-12-31"
date: 2026-12-31
category: daily
tags: [ai-agent, daily]
lang: zh-TW
description: "供應商收回零保留的預設，金鑰又集中在閘道和開發機；台灣團隊對客戶寫的「不留存」承諾，得先對照供應商會不會改條件"
tldr: "Anthropic 把 30 天預設保留擴到 Claude Opus 5.6，連簽了零保留的企業也適用；LiteLLM 閘道已被取走 9 組上游金鑰，RPG Stealer 鎖定開發機上的 AI 工具憑證；Arxiv 三篇都在問怎麼知道 Agent 變好或變壞；韓國 2027 年第一季起以沙盒試辦 AI agent 代為金融交易"
draft: false
type: digest
series:
  name: "AI 日報"
  order: 138
---

> :globe: [English version](/posts/daily/2026-12-31-ai-agent-daily-en)

## 一句話判斷

**今天的事都在重新分配「誰替誰保管資料與金鑰」：供應商把零保留的預設收回去，金鑰卻愈來愈集中在閘道和開發機；台灣團隊要先對照，自己對客戶寫下的「不留存」承諾，是不是建立在供應商不會改條件的假設上。**

## 本期速覽

- **[Anthropic 收緊 Opus 5.6 的零保留](https://the-decoder.com/anthropic-limits-zero-data-retention-for-businesses-using-claude-opus-5-6/)**（The Decoder）：簽了 ZDR 的企業，用 Opus 5.6 時資料仍保留 30 天；Opus 5.5 不受影響。對客戶承諾過零保留的團隊，要先盤點哪些流程走 5.6。
- **[RPG Stealer](/posts/daily/2026-12-31-security-rpg-stealer-macos-ai-credentials)**（站內資安警報）：假冒 Chrome 更新的 macOS 竊密程式，目標清單含 Claude Code、Codex 的憑證。開發機上的明文金鑰先移走並輪換。
- **[韓國 AI agent 金融沙盒](https://mbiz.heraldcorp.com/article/10983713)**（Herald Business）：2027 年第一季起試辦 agent 代為轉帳與付款，並把「搜尋商品」與「執行付款」的 agent 分權。台灣做 agent 支付的團隊可直接拿來當權限設計的對照。
- **[Qwen-Audio-4](https://finance.sina.com.cn/roll/2026-12-30/doc-inkfwunk5231302.shtml)**（上證報轉述）：原生全雙工的語音模型系列，只有 API。要在繁中語音場景用它，先自己測口音與混語。

## 深度分析：監督成本被轉嫁到客戶身上

我認為今天的主線是交易成本裡的「監督成本」：誰要負擔確認對方沒有亂來的代價，今天幾件事都在把這筆成本往下游推。

Anthropic 的說法是，跨多次請求的濫用（例如 best-of-N 越獄）要靠 classifier 回看歷史，所以 Opus 5.6 不能零保留。這是供應商替自己降低監督成本。代價落到企業端：部分客戶反映，無法再向自己的客戶承諾零保留。契約簽的是「零保留」，但可否保證，取決於供應商在新模型上改不改預設。

另一邊，企業為了降低整合成本，把上游金鑰集中到 LiteLLM 這類閘道，或放在開發機的設定檔。這些集中點也成了監督盲區：Lupovis 的報告（據 iThome 轉述）指出兩組攻擊者鎖定 LiteLLM，已確認取得 9 組 Anthropic、OpenAI、Gemini 等金鑰並實際試用；RPG Stealer 則直接列出 AI 程式工具的憑證為目標；Mistral 的 Vibe 沙箱遭未授權存取，沙箱內的 GitHub 權杖是否外洩尚未說明。整合愈省事，一個點被打穿的損失愈大。

對台灣從業者的意義：金融、醫療、法律這類向客戶寫了「資料不留存」的團隊，要把承諾逐條對到模型版本，而不是對到供應商名稱。金鑰端則是老問題：能輪換、能限額、不放明文檔，比事後追查便宜。

## 今日動態

### 廠商動態

- **[Anthropic 零保留範圍縮小](https://the-decoder.com/anthropic-limits-zero-data-retention-for-businesses-using-claude-opus-5-6/)**（The Decoder）：30 天預設保留從 Fable、Mythos 擴及 Opus 5.6，涵蓋 API、Claude Code、Bedrock、Google Cloud、Microsoft Foundry。
  - **為什麼重要**：保留政策綁在模型版本上，升級模型就可能同時改了你的合規條件。
- **[SpaceX 與 Claude 輸出](https://the-decoder.com/elon-musks-spacexsi-reportedly-trained-grok-on-claudes-answers/)**（The Decoder 轉述紐約時報）：報導稱 SpaceX 團隊一年多來拿 Claude 的回覆比對 Grok，並曾當成訓練資料，違反服務條款。這是報導，不是官方公告，我沒讀到原文。
- **[Qwen-Audio-4](https://finance.sina.com.cn/roll/2026-12-30/doc-inkfwunk5231302.shtml)**（上證報轉述）：Live、TTS、ASR 三款，ASR 支援 153 種語言，Live 起價每分鐘 0.18 元，未見開放權重。我沒找到官方頁，榜單名次與規格以報導為準。

### 模型與基礎設施

- **[MOBIUS-1 Flash](/posts/daily/2026-12-31-model-vllm-sr-mobius-1-flash)**（站內模型卡）：Apache-2.0 的迴圈 Transformer 決策模型，不產生長文，Decision Bench 93.1% 為團隊自測。
- **[Qwen-Image-3.5](https://qwen.ai/blog?id=qwen-image-3.5)**（Qwen 官方部落格）：主打連續上百輪編輯仍保持未指定區域不變。發佈日期未能驗證。
- **[SeedWorld 1.0 Preview](https://seed.bytedance.com/zh/seedworld)**（字節 Seed）：「可編程世界模型」，場景佈局、物體運動、鏡頭路徑可分別指定。發佈日期未能驗證。

### 資安事件

- **[RPG Stealer](/posts/daily/2026-12-31-security-rpg-stealer-macos-ai-credentials)**（站內資安警報）：細節與防禦做法見該文。
- **[LiteLLM 被盯上](https://www.ithome.com.tw/news/181771)**（iThome 轉述 Lupovis）：一組經 React2Shell（CVE-2025-55182）橫向移動，另一組用 CVE-2026-42208 對對外暴露的閘道做 SQL 注入。我沒讀到 Lupovis 原報告。
  - **為什麼重要**：閘道不要直接暴露在公網，上游金鑰設用量上限。
- **[Mistral Vibe 沙箱遭未授權存取](https://www.ithome.com.tw/news/181782)**（iThome）：11/3–4 建立的 Vibe Code 與 Vibe Work 沙箱受影響，建議撤銷並更換存放過的憑證。入侵手法與人數未公布，目前只有單一來源。
- **Google 測試環境與 UI-TARS**：兩件昨天已寫，見 [12/30 日報](/posts/daily/2026-12-30-ai-agent-daily)。Google 官方說明在[這裡](https://blog.google/innovation-and-ai/technology/safety-security/unauthorized-exfiltration-testing-environment/)；UI-TARS 的 CVE-2026-81735（CVSS 10.0）已被實際利用，修補只合併到 GitHub、沒同步到 npm（[The Hacker News](https://thehackernews.com/2026/12/hackers-exploit-cvss-100-bytedance-ui.html)）。

### 法規與治理

- **[美國眾議院能源商業委員會聽證](https://democrats-energycommerce.house.gov/media/press-releases/pallone-announces-february-9-hearing-ai-ceos)**（委員會民主黨網站）：2027 年 2 月 9 日與前沿 AI 公司執行長聽證，證人名單含 Amodei、Pichai。
- **[五位民主黨州長提出前沿 AI 監管框架](https://statescoop.com/if-washington-wont-lead-states-must-five-governors-offer-framework-for-regulating-frontier-ai-development)**（StateScoop）：主張聯邦失靈時由州補位。
- **[EU 首份 AI Act 調和標準](https://digital-strategy.ec.europa.eu/en/node/17580/printable/pdf)**（歐盟執委會）：EN 18286:2026（AI 品質管理系統）刊登官方公報，符合者對高風險 AI 提供者取得合規推定。
  - **為什麼重要**：對要賣進歐盟的台灣供應鏈與軟體商，這是第一條可以照著做的標準化路徑。

### 區域動態

- **[韓國：金融 agent 沙盒](https://mbiz.heraldcorp.com/article/10983713)**（Herald Business）：1 月做基礎建設驗證、2 月起沙盒；第一階段限本人帳戶間轉帳與限額內日常支付，第二階段擴及他人轉帳與定存。
- **[印度：AI 監管公眾諮詢](https://dig.watch/updates/india-consultation-regulatory-framework-ai)**（Dig.Watch）：26 題，含是否強制前沿模型上市前安全測試、agent 未經授權付款時的責任歸屬，並提出設立 AI Safety Institute。
- **[日本：主權 AI 模型採購](https://www.ithome.com.tw/news/181773)**（iThome）：要求提供模型權重與推論設定檔，可自主部署在政府雲。發佈日期未能驗證。
- 其他區域：台灣、東南亞、非洲、拉丁美洲、大洋洲、中東已檢索，近 48 小時沒有找到可靠且跟 AI 直接相關的新事件，省略。

### 商業案例 / 融資

- **[Robbyant A 輪約 8.4 億美元](https://entrepreneur.economictimes.indiatimes.com/amp/news/funding/ant-group-backed-robbyant-raises-840-mn-series-a-funding/137128790)**（Economic Times）：螞蟻集團旗下具身智慧新創，主打 LingBot 系列模型；部分媒體報近 9 億美元。

### 技術進展

- **[Arxiv Digest](/posts/daily/2026-12-31-ai-agent-arxiv-digest)**（站內）：三篇論文共同指出，判斷 Agent 變好或變壞的捷徑，包括單次前後比較、只看零錯誤動作、只宣告欄位名稱的記憶 schema，在作者的設定下都會判錯。三篇都是 preprint，結果多為作者自測，且只測一到兩個領域。
- **[GitHub Digest](/posts/daily/2026-12-31-ai-agent-github-digest)**（站內）：cursor/plugins、RAGFlow、Moltskin Browser 等；框架 releases 今天沒有重大更新。
- **[mcp-check](/posts/daily/2026-12-31-tool-mcp-check)**（站內工具推薦）：把 MCP server 的契約與 token 預算檢查接進 CI。專案很新，該篇只讀了 README。

## 關鍵數字

| 項目 | 數字 | 來源 |
|------|------|------|
| Opus 5.6 預設資料保留 | 30 天 | [The Decoder](https://the-decoder.com/anthropic-limits-zero-data-retention-for-businesses-using-claude-opus-5-6/) |
| LiteLLM 已確認被取走並試用的金鑰 | 9 組 | [iThome](https://www.ithome.com.tw/news/181771) |
| UI-TARS CVE-2026-81735 | CVSS 10.0 | [The Hacker News](https://thehackernews.com/2026/12/hackers-exploit-cvss-100-bytedance-ui.html) |
| Qwen-Audio-4 Live 起價 | 每分鐘 0.18 元 | [上證報轉述](https://finance.sina.com.cn/roll/2026-12-30/doc-inkfwunk5231302.shtml) |
| Robbyant A 輪 | 約 8.4 億美元 | [Economic Times](https://entrepreneur.economictimes.indiatimes.com/amp/news/funding/ant-group-backed-robbyant-raises-840-mn-series-a-funding/137128790) |

## 今日 Digest 一覽

- [AI Agent Arxiv Digest — 2026-12-31](/posts/daily/2026-12-31-ai-agent-arxiv-digest)
- [AI Agent GitHub Digest — 2026-12-31](/posts/daily/2026-12-31-ai-agent-github-digest)
- [模型卡｜MOBIUS-1 Flash](/posts/daily/2026-12-31-model-vllm-sr-mobius-1-flash)
- [資安警報｜RPG Stealer](/posts/daily/2026-12-31-security-rpg-stealer-macos-ai-credentials)
- [工具推薦｜mcp-check](/posts/daily/2026-12-31-tool-mcp-check)

## 明日關注

- Anthropic 或受影響的雲端平台會不會補充 Opus 5.6 保留政策的例外條件，以及 Bedrock 等通路是否有各自的處理方式。
- Mistral Vibe 沙箱事件有沒有第二個來源，以及沙箱內 GitHub 權杖是否外洩。
- 1 月 1 日起 Gemini 3.6 Flash 牌價調整生效，昨天的定價追蹤已記錄，留意實際帳單。

## 今日收穫

我之前以為簽了零保留（ZDR）就是一份穩定的契約保證；今天才注意到，它其實跟著模型版本走，供應商推出新模型時可以改寫預設。要對客戶承諾不留存，合規清單得列到「哪個模型版本」，而不只是「哪家供應商」。

## 參考資料

- [Anthropic limits Zero Data Retention for businesses using Claude Opus 5.6 — The Decoder](https://the-decoder.com/anthropic-limits-zero-data-retention-for-businesses-using-claude-opus-5-6/)
- [SpaceX reportedly trained Grok on Claude's answers — The Decoder](https://the-decoder.com/elon-musks-spacexsi-reportedly-trained-grok-on-claudes-answers/)
- [Qwen-Audio-4 系列發佈 — 上海證券報（新浪財經）](https://finance.sina.com.cn/roll/2026-12-30/doc-inkfwunk5231302.shtml)
- [Qwen-Image-3.5 — Qwen 官方部落格](https://qwen.ai/blog?id=qwen-image-3.5)
- [SeedWorld — 字節 Seed](https://seed.bytedance.com/zh/seedworld)
- [LiteLLM 遭 React2Shell 與 SQL 注入鎖定 — iThome](https://www.ithome.com.tw/news/181771)
- [Mistral Vibe 雲端沙箱遭未授權存取 — iThome](https://www.ithome.com.tw/news/181782)
- [日本主權 AI 模型採購 — iThome](https://www.ithome.com.tw/news/181773)
- [Unauthorized exfiltration from a testing environment — Google](https://blog.google/innovation-and-ai/technology/safety-security/unauthorized-exfiltration-testing-environment/)
- [Hackers exploit CVSS 10.0 ByteDance UI-TARS flaw — The Hacker News](https://thehackernews.com/2026/12/hackers-exploit-cvss-100-bytedance-ui.html)
- [Pallone announces February 9 hearing with AI CEOs — House Energy and Commerce Democrats](https://democrats-energycommerce.house.gov/media/press-releases/pallone-announces-february-9-hearing-ai-ceos)
- [Five governors offer framework for regulating frontier AI — StateScoop](https://statescoop.com/if-washington-wont-lead-states-must-five-governors-offer-framework-for-regulating-frontier-ai-development)
- [First harmonised standard supporting the AI Act — European Commission](https://digital-strategy.ec.europa.eu/en/node/17580/printable/pdf)
- [韓國金融 AI agent 沙盒 — Herald Business](https://mbiz.heraldcorp.com/article/10983713)
- [India consultation on AI regulatory framework — Dig.Watch](https://dig.watch/updates/india-consultation-regulatory-framework-ai)
- [Robbyant raises $840M Series A — Economic Times](https://entrepreneur.economictimes.indiatimes.com/amp/news/funding/ant-group-backed-robbyant-raises-840-mn-series-a-funding/137128790)
- [AI Agent Arxiv Digest — 2026-12-31（本站）](/posts/daily/2026-12-31-ai-agent-arxiv-digest)
- [AI Agent GitHub Digest — 2026-12-31（本站）](/posts/daily/2026-12-31-ai-agent-github-digest)
- [模型卡｜MOBIUS-1 Flash（本站）](/posts/daily/2026-12-31-model-vllm-sr-mobius-1-flash)
- [資安警報｜RPG Stealer（本站）](/posts/daily/2026-12-31-security-rpg-stealer-macos-ai-credentials)
- [工具推薦｜mcp-check（本站）](/posts/daily/2026-12-31-tool-mcp-check)
- [AI 日報 — 2026-12-30（本站）](/posts/daily/2026-12-30-ai-agent-daily)

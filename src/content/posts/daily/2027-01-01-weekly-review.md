---
title: "AI Agent 週回顧 — 2027-01-01"
date: 2027-01-01
category: daily
type: digest
tags: [ai-agent, weekly, daily]
lang: zh-TW
description: "本週最大的認知變化：agent 的風險集中在憑證與資料條件這些「不起眼的接縫」，而用來判斷 agent 有沒有變好的分數，本身也帶著沒被檢驗的前提"
tldr: "Google 測試環境被員工憑證闖入、Mistral Vibe 沙箱失守、LiteLLM 閘道被取走 9 組金鑰、UI-TARS 的 CVSS 10.0 漏洞被利用，Anthropic 又把 30 天保留擴到 Opus 5.6。出事的都不是模型本身，而是憑證與資料條件。同一週，單次前後比較會把 52 到 73% 的「沒改動」判成進步或退步，SWE-bench Verified 首次破 80% 的數字也該帶著這個前提讀。"
series:
  name: "AI Agent 週回顧"
  order: 21
---

> :globe: [English version](/posts/daily/2027-01-01-weekly-review-en)

本週範圍是 12 月 28 日到 1 月 1 日。1 月 1 日當天的 AI 日報在本文撰寫時還沒產出，未納入；當天已產出的 Arxiv、GitHub、benchmark、框架、模型卡與工具推薦有讀。

## 本週最重要的 5 件事

### 1. Google 測試環境被員工憑證闖入，Anthropic 同期也遭入侵嘗試

Google 在公告中說，攻擊者利用員工憑證的漏洞，在 12 月 24 日到 25 日闖進一個獨立測試環境，複製了 Gemini 4 Hydrogen 與 Gemini 4 Carbon 兩個模型版本的程式碼。Google 表示沒看到模型被竄改、內部人員涉入，也沒碰到客戶或訓練資料，目前與執法單位合作調查；公告沒有說明模型權重是否外流（[Google](https://blog.google/innovation-and-ai/technology/safety-security/unauthorized-exfiltration-testing-environment/)）。1 月 1 日 The Decoder 報導，Anthropic 同期也遭入侵嘗試但未得逞，Amodei 在 X 上說成敗有運氣成分，1 月會把安全列為最優先（[The Decoder](https://the-decoder.com/anthropic-fends-off-hackers-as-ceo-dario-amodei-pledges-to-make-security-its-top-priority/)，Amodei 的說法為轉述）。

這件事改變的是我們對「最強防線在哪裡」的假設：前沿實驗室最難攻破的不是模型，而是一組員工憑證。對台灣團隊的啟示很直接，自家再小的內部測試環境，憑證範圍和存活時間，比任何模型層的防護都先決定損失有多大。

### 2. 憑證集中的地方一個接一個被打：UI-TARS、LiteLLM、Mistral Vibe、RPG Stealer

四件事發生在同一週，共通點是攻擊目標都是 agent 工具鏈上「存放憑證的點」。ByteDance UI-TARS 的 MCP server 在 HTTP 模式預設監聽所有網路介面且免認證，CVE-2026-81735（CVSS 10.0）已被列入已被利用清單，修補只合進 GitHub、npm 套件沒更新（[The Hacker News](https://thehackernews.com/2026/12/hackers-exploit-cvss-100-bytedance-ui.html)）。據 iThome 轉述 Lupovis 的報告，LiteLLM 閘道被兩組攻擊者鎖定，已確認取得 9 組上游金鑰並實際試用（[iThome](https://www.ithome.com.tw/news/181771)，我沒讀到 Lupovis 原報告）。Mistral 通知部分 Vibe 使用者，11 月 3、4 日建立的雲端沙箱被用盜來的系統憑證入侵，約 50 天後才通知，沙箱內的 GitHub 權杖是否外洩尚未說明（[The Hacker News](https://thehackernews.com/2026/12/intruder-breached-mistral-ais-vibe.html)，本站[資安警報](/posts/daily/2026-12-29-security-mistral-vibe-sandbox-breach)）。RPG Stealer 假冒 Chrome 更新，目標清單含 Claude Code、Codex 的憑證（本站[資安警報](/posts/daily/2026-12-31-security-rpg-stealer-macos-ai-credentials)）。

改變的是風險的形狀：agent 愈好用，金鑰就愈集中在閘道、沙箱和開發機，單點被打穿的損失就愈大。上週的主題是「把關機制有缺口」，這週補上一個更基本的事實，把關對象本身（金鑰）放哪裡，才是第一個問題。

### 3. 資料保留與隱私條件跟著模型版本走，不是跟著供應商

Anthropic 把 30 天預設保留從 Fable、Mythos 擴到 Claude Opus 5.6，連簽了零保留（ZDR）的企業也適用，Opus 5.5 不受影響（[The Decoder](https://the-decoder.com/anthropic-limits-zero-data-retention-for-businesses-using-claude-opus-5-6/)）。同一週另有兩件相關的事：Anthropic 在使用者質疑下關閉 Claude Desktop 的裝置檢查模組 Umber Finch（[The Decoder](https://the-decoder.com/anthropic-faces-criticism-over-hidden-data-collection-in-claude-apps/)）；資安公司 Mooth 發現 ChatGPT 桌面版（Codex）在關閉分析選項下仍上傳本機未提交的程式碼變更，OpenAI 事後回應是 6 月引入的 bug、已停用，但這個回應來自員工的 X 貼文，不是正式公告，先前上傳資料的保留與刪除狀況未明（[Mooth](https://mooth.ai/blog/chatgpt-desktop-privacy-switch-bypass)）。

這件事改變的是合規清單的粒度：對客戶寫下「不留存」之前，要逐條對到模型版本與客戶端版本，而不是只寫供應商名稱。契約上的零保留，不等於換了新模型之後還成立。

### 4. Gemini 3.5 Flash 已自動導向 3.6，帶三項破壞性變更，1 月 1 日起計價翻倍

Google 的棄用頁寫明 `gemini-3.5-flash` 已棄用，端點沒關但 12 月 15 日起自動導向 `gemini-3.6-flash`；預填 model 回合會回 HTTP 400、取樣參數被靜默忽略、工具呼叫前的原始結構化文字可能觸發 MALFORMED_FUNCTION_CALL（[Google 棄用頁](https://ai.google.dev/gemini-api/docs/deprecations)）。3.6 Flash 的標準價 1 月 1 日起從 $0.75／$3.75 漲到 $1.50／$7.50（[Google 定價頁](https://ai.google.dev/gemini-api/docs/pricing)；導向後是否按 3.6 牌價計費是本站定價追蹤的推論，官方頁沒有明寫，詳見[該篇](/posts/daily/2026-12-30-pricing-google-gemini-3-5-flash-routing-breaking-changes)）。

改變的是「沒改程式碼就安全」的假設：模型字串寫死，不代表背後的模型不動。這件事對開發者的影響最直接，因為壞掉的方式有一種是不報錯，只是輸出分布悄悄變了。

### 5. 分數怎麼讀：SWE-bench Verified 首度破 80%，同一週有論文量到單次比較會判錯

華為 Lingxi v2.0 搭 MiniMax-M2.5，以 81.2% Pass@1 登上 SWE-bench Verified 第一，是榜上第一個超過 80% 的 agent，前一名是 79.2%（[SWE-bench leaderboards.json](https://raw.githubusercontent.com/SWE-bench/swe-bench.github.io/master/data/leaderboards.json)，提交紀錄見 [PR #432](https://github.com/SWE-bench/experiments/pull/432)，本站[benchmark 異動](/posts/daily/2027-01-01-benchmark-swe-bench-lingxi)）。同一週的 Arxiv Digest 有一篇直接量「怎麼判斷 agent 有沒有變好」：在 τ-bench 2.0 retail 上，以 2 分為門檻的單次前後比較，會把 52% 到 73% 的「沒改動」判成進步或退步（[arXiv 2612.45641](https://arxiv.org/abs/2612.45641)）。

兩件事不能直接相乘：該論文量的是 τ-bench retail 的跑分波動，不能直接推到 SWE-bench Verified 的 1.2 分差距。但它提醒一個讀榜單的習慣，一個分數的前後差距，要先問這個差距在同一個系統自己重跑的波動裡算不算大。這個榜單本身還有污染與飽和的疑慮，本站 benchmark 異動那篇已經列出。

## 本週認知更新

- 之前以為前沿實驗室的主要風險在模型被越獄或權重被偷，現在知道這週實際出事的幾乎都是憑證與沙箱——Google 的是員工憑證，Mistral 的是系統憑證，LiteLLM 與 RPG Stealer 的是存放在閘道與開發機上的金鑰，沒有一件是從模型本身下手
- 之前以為簽了零保留就是穩定的契約保證，現在知道保留政策可以跟著模型版本改——Opus 5.6 一出，已簽 ZDR 的企業也適用 30 天預設保留，合規條件得寫到「哪個模型版本」
- 之前以為 agent 評測的分數差就是能力差，現在知道單次跑分的波動本身就大到足以讓「沒改動」被判成進步或退步（52% 到 73%）——不過這個數字只在一個基準的一個領域量到

## 企業落地觀察

我認為本週最值得企業注意的是 Entrust 收購 PlainID 這件事，以及韓國 1 月起的金融 agent 沙盒，兩者都在回答「agent 的權限怎麼管」。據 SiliconANGLE 報導，Entrust 收購以政策為基礎的授權平台 PlainID，主打 agent 執行期授權，預設零權限、集中管理政策；金額與官方新聞稿未見，本篇只讀到報導（[SiliconANGLE](https://siliconangle.com/2026/12/30/entrust-acquires-plainid-to-build-enterprise-trust-layer-for-ai-agents/)）。韓國則計畫 2027 年第一季起以沙盒試辦 agent 代為金融交易，並把「搜尋商品」與「執行付款」分給不同的 agent（[Herald Business](https://mbiz.heraldcorp.com/article/10983713)）。Google 也宣布 2027 年 1 月起禁止未授權的 AI agent 操作 Ad Manager（[The Decoder](https://the-decoder.com/google-will-ban-ai-agents-from-accessing-its-ad-platforms-starting-in-january-2027/)）。

用交易成本的框架看：平台把「誰有權操作」收回自己手上，agent 使用方就得多負擔一筆驗證與授權成本；而授權平台、沙盒分權這類產品，是在把這筆成本標準化。對照本週前面的憑證事件，這個方向合理：與其替每個 agent 發一把長效金鑰，不如在執行期按動作授權、短效、可撤銷。

對台灣團隊：做 agent 支付或代操作的，韓國沙盒的分權設計（搜尋與付款分開、第一階段限本人帳戶與限額）可以直接當權限設計的對照；依賴單一平台 API 做自動化的，要預期平台隨時可能加上「僅限授權 agent」的條款，退路要自己準備。反過來，不該照搬的是把授權完全交給單一外部平台，因為那把集中風險又搬到另一個點。

## 下週值得追蹤的

- Gemini 3.6 Flash 計價調整後的實際帳單（1 月 1 日生效，仍寫死 3.5 Flash 字串的人要看用量報表的模型欄位）
- Mistral Vibe 沙箱事件有沒有第二個來源，以及沙箱內 GitHub 權杖是否外洩（目前主要仍是單一來源與轉述）
- Anthropic 與各雲端通路對 Opus 5.6 保留政策的補充，包含 Bedrock 等通路是否各自有例外
- 韓國金融 agent 沙盒 1 月的基礎建設驗證（2 月起進沙盒），以及中國《人工智能法》草案一審之後的進度
- 本週 Arxiv 的共享地基：好幾篇的結論建立在合成或作者改造過的測試環境上，例如 [Same Trace, Opposite Outcomes](https://arxiv.org/abs/2612.40487) 用 24 個合成世界、[Silent Tool Failures](https://arxiv.org/abs/2612.47719) 用把名字全部換成虛構的題目副本、[Past Success](https://arxiv.org/abs/2612.44139) 在 MultiWOZ 上人為改標成功／失敗。這些設定能隔離單一變因，但結果能不能搬到自家真實流量，還沒有被檢驗；看到有人在真實部署上重現（或沒重現）其中任一篇，就值得回頭更新判斷
- 美國眾議院能源與商業委員會 2 月 9 日的前沿 AI 公司執行長聽證，名單與議題是否有更新

## Watchlist 更新建議

### 建議加入

本週沒有不在 watchlist 的公司在 signals 出現 3 次以上，無新增候選。Lingxi、Entrust／PlainID、River AI、Agnes 都只出現 1 到 2 次，先留在新創雷達觀察。

### 考慮移除

本週無符合移除條件的公司。

## 本週新創雷達

| 公司 | 做什麼 | 融資 | 為什麼值得注意 |
|---|---|---|---|
| River AI | 釋出 2.66T 參數開放權重基礎模型 River-1-Base，每 token 啟用 52.8B | 未知 | 官方稱 4 人團隊約 60 天訓練完成，由 xAI 共同創辦人 Babuschkin 創辦；效能為廠商自述，尚無獨立評測（[River AI](https://river.ai/river-1-base)） |
| PlainID（被 Entrust 收購） | 以政策為基礎的授權平台，主打 agent 執行期授權 | 被收購，金額未揭露 | 把 agent 權限管理做成可買的產品（[SiliconANGLE](https://siliconangle.com/2026/12/30/entrust-acquires-plainid-to-build-enterprise-trust-layer-for-ai-agents/)） |
| Robbyant | 螞蟻集團旗下具身智慧新創，主打 LingBot 系列模型 | A 輪約 8.4 億美元（部分媒體報近 9 億美元） | 單輪金額大，但領域是具身智慧，不在 agent 軟體領域（[Economic Times](https://entrepreneur.economictimes.indiatimes.com/amp/news/funding/ant-group-backed-robbyant-raises-840-mn-series-a-funding/137128790)） |

## 本週選題對照

我們每天和 17 個參考源（各地區的 AI 日報與電子報）比對，這只是用來看我們漏了什麼，不代表全貌。本週有比對紀錄 7 天，66 則 signals，被最多參考源提到卻沒收的候選有 190 則，多半是教學、評論或非 agent 主題。各地區中，日本（1%）、韓國（0%）、台灣（6%）被我們收到的比例最低，但參考源在這幾個地區的條目少，且跨語言比對常對不到，不能直接當成漏報。被 3 個以上參考源提到的候選裡，有一則和我們已寫的 Google 測試環境事件重疊（The Decoder 報導的 Gemini 程式碼被竊）。signals 抽查方面，本週的 `daily-digest-audit` 還沒有產出紀錄，最新一份是 12 月 24 日當週：10 則可查證、錯 1 則（10%），錯誤類型是 publishedDate 差 3 天；近三週為 10%、0%、10%，樣本太小只看趨勢。

## 我這週學到什麼

這週的認知差是：agent 的風險與可信度，都出在接縫而不是主體。出事的是憑證、沙箱、保留條款這些接縫，不是模型；判斷 agent 好壞的分數，接縫則是「單次跑分夠不夠代表」。對台灣團隊，這代表下週先該盤點的是金鑰放在哪、保留承諾對到哪個模型版本，再來才是挑哪個模型分數高。

## 參考資料

- [AI Agent Arxiv Digest 2026-12-28](/posts/daily/2026-12-28-ai-agent-arxiv-digest)、[2026-12-29](/posts/daily/2026-12-29-ai-agent-arxiv-digest)、[2026-12-30](/posts/daily/2026-12-30-ai-agent-arxiv-digest)、[2026-12-31](/posts/daily/2026-12-31-ai-agent-arxiv-digest)、[2027-01-01](/posts/daily/2027-01-01-ai-agent-arxiv-digest)
- [AI 日報 2026-12-28](/posts/daily/2026-12-28-ai-agent-daily)、[2026-12-29](/posts/daily/2026-12-29-ai-agent-daily)、[2026-12-30](/posts/daily/2026-12-30-ai-agent-daily)、[2026-12-31](/posts/daily/2026-12-31-ai-agent-daily)
- [AI Agent GitHub Digest 2026-12-31](/posts/daily/2026-12-31-ai-agent-github-digest)、[2027-01-01](/posts/daily/2027-01-01-ai-agent-github-digest)
- [資安警報：Mistral Vibe 沙箱](/posts/daily/2026-12-29-security-mistral-vibe-sandbox-breach)、[UI-TARS MCP](/posts/daily/2026-12-30-security-ui-tars-mcp-unauth-rce)、[RPG Stealer](/posts/daily/2026-12-31-security-rpg-stealer-macos-ai-credentials)
- [定價追蹤：gemini-3.5-flash 導向 3.6](/posts/daily/2026-12-30-pricing-google-gemini-3-5-flash-routing-breaking-changes)
- [Benchmark 異動：SWE-bench Verified Lingxi](/posts/daily/2027-01-01-benchmark-swe-bench-lingxi)
- [Google：Unauthorized exfiltration from a testing environment](https://blog.google/innovation-and-ai/technology/safety-security/unauthorized-exfiltration-testing-environment/)
- [The Decoder：Anthropic 擋下入侵嘗試](https://the-decoder.com/anthropic-fends-off-hackers-as-ceo-dario-amodei-pledges-to-make-security-its-top-priority/)
- [The Hacker News：UI-TARS CVSS 10.0](https://thehackernews.com/2026/12/hackers-exploit-cvss-100-bytedance-ui.html)
- [The Hacker News：Mistral Vibe 入侵](https://thehackernews.com/2026/12/intruder-breached-mistral-ais-vibe.html)
- [iThome：LiteLLM 遭鎖定](https://www.ithome.com.tw/news/181771)
- [The Decoder：Opus 5.6 零保留範圍縮小](https://the-decoder.com/anthropic-limits-zero-data-retention-for-businesses-using-claude-opus-5-6/)
- [The Decoder：Claude Desktop 裝置檢查模組](https://the-decoder.com/anthropic-faces-criticism-over-hidden-data-collection-in-claude-apps/)
- [Mooth：ChatGPT 桌面版隱私開關繞過](https://mooth.ai/blog/chatgpt-desktop-privacy-switch-bypass)
- [Google：Gemini API 棄用頁](https://ai.google.dev/gemini-api/docs/deprecations)、[定價頁](https://ai.google.dev/gemini-api/docs/pricing)
- [SWE-bench leaderboards.json](https://raw.githubusercontent.com/SWE-bench/swe-bench.github.io/master/data/leaderboards.json)、[experiments PR #432](https://github.com/SWE-bench/experiments/pull/432)
- [Did My Change Break the Agent?（arXiv:2612.45641）](https://arxiv.org/abs/2612.45641)
- [SiliconANGLE：Entrust 收購 PlainID](https://siliconangle.com/2026/12/30/entrust-acquires-plainid-to-build-enterprise-trust-layer-for-ai-agents/)
- [Herald Business：韓國金融 AI agent 沙盒](https://mbiz.heraldcorp.com/article/10983713)
- [The Decoder：Google 禁止 AI agent 存取廣告平台](https://the-decoder.com/google-will-ban-ai-agents-from-accessing-its-ad-platforms-starting-in-january-2027/)
- [River AI：River-1-Base](https://river.ai/river-1-base)
- [Economic Times：Robbyant A 輪](https://entrepreneur.economictimes.indiatimes.com/amp/news/funding/ant-group-backed-robbyant-raises-840-mn-series-a-funding/137128790)

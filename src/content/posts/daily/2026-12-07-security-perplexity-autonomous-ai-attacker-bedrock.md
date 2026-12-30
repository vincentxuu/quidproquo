---
title: "資安警報｜Perplexity 擋下自主 AI 攻擊代理——兩週、48,000 次探測，目標是 Bedrock 憑證"
date: 2026-12-07
type: digest
category: daily
tags: [ai-agent, security, daily, data-exfiltration]
lang: zh-TW
description: "Perplexity 公開事件報告：攻擊者用開源代理框架 Cairn 自主探測其基礎設施，想偷能呼叫兩個旗艦模型的 Amazon Bedrock 憑證；Perplexity 全數擋下，但攻擊者外露的伺服器顯示另外兩家公司已被入侵"
tldr: "攻擊者用開源攻擊代理框架 Cairn，在 10 月下旬到 11 月上旬對 Perplexity 做 SSRF、儲存體列舉、權限提升探測，高峰 13 分鐘 48,000 次請求，目標是能呼叫旗艦模型的 Amazon Bedrock 憑證。Perplexity 靠連線時檢查的出站 URL 驗證與授權檢查全數擋下，卻發現同一個攻擊者已入侵另外兩家未具名公司。防禦重點是 SSRF 防護、密鑰清出 git 歷史，以及把模型存取憑證當成高價值資產。"
series:
  name: "AI Security Alert"
  order: 98
---

> :globe: [English version](/posts/daily/2026-12-07-security-perplexity-autonomous-ai-attacker-bedrock-en)

## 事件概述

Perplexity 在 2026-12-02 發表事件報告，說明 2026 年 10 月下旬到 11 月上旬，有攻擊者用一個自主運作的 LLM 代理，持續探測它的基礎設施，目的是偷走能呼叫兩個最新旗艦模型的 Amazon Bedrock 憑證。探測在 11 月 2 日達到高峰，13 分鐘內約 48,000 次請求，Perplexity 自家的 agent 平台 Perplexity Computer 在當天就從應用程式日誌中把這波異常標出來。Perplexity 表示所有探測都被擋下，沒有內部服務、客戶私人資料或平台密鑰外洩。

更值得注意的是追查過程中的意外發現：攻擊者的伺服器把 29 個目錄索引直接暴露在網路上，裡面有超過 10,000 個檔案，包含另外兩家未具名公司的攻擊工作區。依這些紀錄，攻擊代理在其中一家拿下了客戶工作區的管理權，在另一家部署了持久性指令執行器。這兩家的入侵都沒有拿到 Bedrock 憑證，Perplexity 已在 11 月 4 日通知對方。

**基本資訊**

| 項目 | 值 |
|---|---|
| 事件類型 | 自主 AI 攻擊代理：SSRF、儲存體列舉、權限提升、憑證竊取 |
| 影響範圍 | Perplexity（攻擊未得逞）；另兩家未具名公司（依攻擊者工作區紀錄，已被入侵，程度未獨立驗證） |
| 嚴重程度 | High（對 Perplexity 無實際損害；對另兩家公司有實際入侵） |
| CVE | 無（營運層面的攻擊活動，不是特定軟體漏洞） |
| 來源 | [Perplexity 事件報告](https://www.perplexity.ai/hub/blog/how-perplexity-defended-against-an-autonomous-ai-attacker)、[BleepingComputer](https://www.bleepingcomputer.com/news/security/autonomous-ai-attack-targeted-perplexity-to-steal-cloud-credentials/)、[TechCrunch](https://techcrunch.com/2026/12/02/perplexity-caught-an-autonomous-ai-hacker-trying-to-steal-tokens/) |

## 攻擊面分析

攻擊者用的是開源代理框架 Cairn。操作者只給一段目標描述（取得能呼叫指定旗艦模型的 AWS 金鑰或 Bedrock bearer token），框架就把任務拆成「事實」與「意圖」組成的圖，由跑在 Kali Linux 容器裡的 CLI 程式碼代理自己分派。在 Perplexity 還原出的其中一個工作區裡，代理 19.5 小時內自己產生 276 個後續任務，最多 14 個平行執行，遇到死路會把結論記成新事實，下一輪任務再引用它改走別條路。這表示攻擊的瓶頸不再是人力，換帳號、換代理、換手法都由代理自己處理。

對 Perplexity 的實際手法有六類：SSRF（針對雲端 metadata 位址，用十進位、十六進位改寫、畸形 URL、重新導向跳板、DNS rebinding 來繞過過濾）、儲存體物件列舉（14 小時內 3,681 次失敗的 S3 查詢，猜 `.env.production`、`.aws/credentials`、`state.tfstate` 這類路徑）、API 路由掃描（28,000 條候選路徑）、權限提升、跨租戶存取，以及用 40 多個拋棄式信箱帳號與約 290 個代理 IP 輪替來躲速率限制。這些手法都不新，新的是自動化後的規模與適應速度。

Perplexity 之所以全數擋下，報告指出關鍵是兩層既有控制：出站 URL 驗證在「連線當下」解析主機名稱並封鎖私有與連結本地位址，所以 DNS rebinding 那種「驗證時是公網、抓取時變內部」的招數失效；授權檢查則擋住儲存體與跨租戶存取。另外兩家公司被突破的原因則很傳統：一家有客戶 OAuth 憑證留在已刪除的 git 歷史裡，另一家的 demo 環境暴露了管理 API。

```diagram
title: 同一個操作者目標，三個目標的結果截然不同
desc: 攻擊者以 Cairn 代理自主攻擊三個目標，目標都是取得 Bedrock 旗艦模型憑證；Perplexity 全數擋下，另兩家公司被入侵但仍未取得 Bedrock 呼叫權限
caption: 另兩家公司的入侵細節來自攻擊代理自己的紀錄，Perplexity 說明這些內容可能有誤判或誇大，且未用取得的憑證驗證第三方系統。
---
<svg viewBox="0 0 640 208">
  <path class="dg-line" d="M320 84V128"/>
  <path class="dg-line" d="M320 106H108Q100 106 100 114V128"/>
  <path class="dg-line" d="M320 106H532Q540 106 540 114V128"/>

  <rect class="dg-box dg-box--accent" x="200" y="20" width="240" height="64" rx="6"/>
  <text class="dg-label" x="320" y="42" text-anchor="middle" dominant-baseline="central">Cairn 自主代理</text>
  <text class="dg-sub" x="320" y="62" text-anchor="middle" dominant-baseline="central">目標：Bedrock 憑證</text>

  <rect class="dg-box" x="16" y="128" width="168" height="64" rx="6"/>
  <text class="dg-label" x="100" y="150" text-anchor="middle" dominant-baseline="central">Perplexity</text>
  <text class="dg-sub" x="100" y="170" text-anchor="middle" dominant-baseline="central">全數擋下</text>

  <rect class="dg-box" x="236" y="128" width="168" height="64" rx="6"/>
  <text class="dg-label" x="320" y="150" text-anchor="middle" dominant-baseline="central">公司 A</text>
  <text class="dg-sub" x="320" y="170" text-anchor="middle" dominant-baseline="central">git 歷史的 OAuth 憑證</text>

  <rect class="dg-box" x="456" y="128" width="168" height="64" rx="6"/>
  <text class="dg-label" x="540" y="150" text-anchor="middle" dominant-baseline="central">公司 B</text>
  <text class="dg-sub" x="540" y="170" text-anchor="middle" dominant-baseline="central">demo 環境管理 API</text>
</svg>
```

對照 OWASP LLM Top 10，這起事件不是針對模型的攻擊，而是「用 LLM 當攻擊者」，最接近 **LLM06 Excessive Agency** 的反面視角：代理被授予 shell、網路與瀏覽器的完整能力，只靠一段目標就能自行擴張行動。被攻擊的目標則多半落在傳統 Web 風險（SSRF、授權、密鑰外洩），但被偷的標的是模型存取憑證，也就是 **LLM10 Unbounded Consumption** 一類的濫用成本風險。

## 防禦做法

**立即動作**
- 檢查所有「接受使用者提供 URL 並由伺服器端抓取」的功能：連線時再解析主機名稱，封鎖私有、loopback、連結本地（含 `169.254.169.254`）位址，並處理重新導向與十進位、十六進位等位址改寫
- 掃描 git 歷史、Gists、容器映像與已發布的套件，找已刪除但仍可取得的密鑰（可用 gitleaks 之類的工具），發現就輪換，不是只刪檔
- 盤點 Bedrock 或其他模型 API 的金鑰與 bearer token，確認最小權限、綁定來源、設定異常用量告警；Perplexity 報告列出的 IP、拋棄式信箱網域與 DNS rebinding 模式也可以拿去比對日誌

**長期架構**
- 假設攻擊方也在自動化：速率限制要能跨帳號關聯（看共用來源 IP、拋棄式信箱網域、回呼主機），不能只靠單一帳號額度；Perplexity 就是用 agent 把數十個拋棄式帳號歸成同一波攻擊
- demo、staging 環境不能暴露管理 API，也不能放真實憑證；攻擊代理會自己產生 `-testing`、`-staging` 主機名稱變體去找
- 模型存取憑證當成高價值資產管理，短效期、限定模型與區域、禁止廣泛 IAM 權限
- 自己也用代理跑紅隊式的外部面掃描，比攻擊者早一步發現外露的密鑰與端點。watchlist 內可評估的相關工具有 Zenity、Noma Security、Straiker（偏 agent 執行期可見度與防護），但本案的關鍵控制是傳統的網路與授權防線，這類工具是補充，不是替代

## 影響範圍

對 Perplexity 沒有損害；對另兩家公司的影響程度，只有攻擊代理自己的「事實」紀錄可依，Perplexity 也明說代理可能誤讀回應或誇大部分存取，且沒有拿取得的憑證去測第三方系統。報告也承認，外露的那台伺服器「幾乎可以確定只是更大行動的一小部分」，攻擊者的控制端在別處，目的（拿到模型後要做什麼）也不明。

對一般團隊的意義是：任何持有雲端模型呼叫權限的服務，現在都是目標，攻擊者要的不是你的資料，而是你的模型額度。如果你的服務有 URL 抓取功能、公開的 demo 環境，或歷史上曾經把密鑰提交進 git，這起事件的攻擊路徑可以直接套用到你身上。

## 今日收穫

以前談「AI 攻擊」，焦點多在提示注入這類針對模型的手法；這次事件相反，攻擊者用 LLM 代理去打傳統弱點，而且被擋下的原因也很傳統：連線時的 SSRF 檢查、授權檢查。AI 沒有發明新的攻擊面，它把攻擊的人力成本壓到接近零，讓「每個公開端點都會被持續、適應性地試探」成為預設情境。基本功沒做好的那兩家，輸在已刪除的 git 歷史和暴露的 demo 管理 API，不是任何前沿技術。

## 參考資料

- [How Perplexity defended against an autonomous AI attacker — Perplexity](https://www.perplexity.ai/hub/blog/how-perplexity-defended-against-an-autonomous-ai-attacker)
- [Autonomous AI attack targeted Perplexity to steal cloud credentials — BleepingComputer](https://www.bleepingcomputer.com/news/security/autonomous-ai-attack-targeted-perplexity-to-steal-cloud-credentials/)
- [Perplexity caught an autonomous AI hacker trying to steal tokens — TechCrunch](https://techcrunch.com/2026/12/02/perplexity-caught-an-autonomous-ai-hacker-trying-to-steal-tokens/)
- [Cairn — oritera/Cairn（開源代理框架）](https://github.com/oritera/Cairn)
- [Perplexity Fended Off an Autonomous AI Hacker Using Its Own AI — Decrypt](https://decrypt.co/384444/perplexity-fended-off-autonomous-ai-hacker-using-ai)

---
title: "融資速報｜Eon Series E $250M"
date: 2026-12-06
category: daily
type: digest
tags: [ai-agent, funding, daily, eon, agent-governance]
lang: zh-TW
description: "資料備份公司 Eon 完成 $250M Series E，估值衝上 $7B，核心故事是替 AI agent 的錯誤裝上「復原鍵」"
tldr: "Eon 完成 $250M Series E，由 Georgian 領投，估值一年內從 $4B 漲到 $7B。它把資料備份/回滾能力包裝成 agent 安全網——假設 agent 一定會犯錯，所以先建好復原機制。"
series:
  name: "AI Agent Funding"
  order: 173
---

> :globe: [English version](/posts/daily/2026-12-06-funding-eon-en)

## 融資資訊

| 項目 | 值 |
|---|---|
| 公司 | Eon（美國紐約／以色列研發） |
| 輪次 | Series E |
| 金額 | $250M |
| 領投 | Georgian |
| 跟投 | Sequoia Capital, Lightspeed Venture Partners, Greenoaks, Elad Gil, Swish Ventures（大量追加投資） |
| 估值 | $7B（前一輪 2025 年 12 月時為 $4B，漲幅 75%；2024 年 11 月成立不到一年時僅 $1.4B） |
| 累計融資 | ~$750M |
| 成立年份 | 2024 |
| 員工數 | 未揭露 |

## 這家公司做什麼

Eon 是做企業雲端資料備份與保護的公司，現在把這套能力擴展成 AI agent 的「安全網」——當 agent 在企業系統裡亂改資料時，Eon 讓公司能把變更復原回去。

創辦團隊 Ofir Ehrlich、Gonen Stein、Ron Kimchi 都是前 AWS 高層，曾創辦災難復原公司 CloudEndure 並被 Amazon 收購。Eon 的核心產品之一是 Era：一個客戶業務的「合成副本」，讓企業可以在裡面讓 AI agent 練習操作，而不動到真實資料；搭配 Agent Rollback 功能，agent 做錯事時可以把它造成的變更復原，同時保留其他人正常的工作內容。另一項新產品 Yukon 則是即時資料層，把備份業務延伸到即時資料基礎設施。

目前有超過 500 家公司用 Era 測試或訓練 agent，100+ 企業客戶，SoFi 是公開引用的案例——Eon 幫它把資料復原流程從一天縮短到五分鐘內。公司未揭露實際 ARR 數字，只說 2026 年營收預期會是 2025 年的 10 倍以上，這是公司自己的說法，未經第三方驗證。

## 這筆融資的信號

### 對 Agent 生態的意義

這輪的核心敘事很直接：企業開始讓 agent 真正操作系統（不只是聊天回答問題）之後，agent 犯錯造成的資料損害變成了真實成本，而不是假設性風險。Eon 把自己原本的備份/復原能力重新包裝成「agent 治理基礎設施」，資金將用於國際擴張、新產品開發和併購。Eon 自己做的 benchmark 測試了 19 個 AI 模型扮演 agent，在模擬公司環境裡跑 2,304 次測試，40% 的測試出現違反安全或商業規則的行為，且每個模型都至少失誤過一次——這是公司自行做的研究，不是獨立第三方評測，但方向上呼應了「agent 會犯錯」這個市場焦慮。

### 投資人在賭什麼

領投的 Georgian 合夥人 Madison Elkhazin 向 Axios 表示，她認為 Eon 能成長為百億美元級的市場領導者——這是一個預測，不是已驗證的結果。Georgian 從 Series D 就開始投資 Eon，這輪繼續加碼，並表示會協助 Eon 開發異常偵測和資料分類能力。Sequoia、Lightspeed、Greenoaks、Elad Gil 這些 Series D 的老股東全數回頭跟投，顯示既有投資人對成長曲線的信心沒有減弱；新加入的 Swish Ventures（由退役 NBA 球員 Omri Casspi 經營）則做了大量的追加投資。

### 值得觀察的數字

- 估值一年漲 75%（$4B → $7B），比 2024 年 11 月成立不到一年時的 $1.4B，兩年內漲了 5 倍
- 募資前市場傳聞的估值其實落在 $6B 左右（Globes 報導），最終定價拉高到 $7B，顯示募資過程中買方競爭推高了價格
- 公司聲稱 2026 營收是 2025 的 10 倍以上，但未揭露任何絕對數字，所以這個估值倍數目前無法用營收反推驗證

## Watchlist 狀態

Eon 尚未在 watchlist 中。建議加入 section B7（Agent 安全/治理/資安技術），理由：Eon 的 Agent Rollback 與模擬測試環境（Era）屬於 agent 治理領域裡「容錯設計」這一類基礎設施，跟 Zenity、Aikido Security 等既有條目的「預防式」安全角度互補。

## 今日收穫

Eon 這輪讓人注意到 agent 安全有兩種不同的設計哲學：一種是像 Aikido Security、Zenity 那樣在事前攔截風險行為；另一種像 Eon，假設 agent 終究會犯錯，所以重點放在事後能不能快速復原——這更接近傳統 SRE 的災難復原邏輯，而不是傳統資安的預防思維，顯示 agent 治理這個領域正在分裂成多個互補的子賭注，而不是單一解法。

## 參考資料

- [Eon raises $250M at $7B valuation led by Georgian as it moves from cloud backup into AI agents](https://techfundingnews.com/eon-raises-250m-at-7b-valuation-led-by-georgian-as-it-moves-from-cloud-backup-into-ai-agents)
- [Eon Lands $250 Million Series E at $7 Billion Valuation to Build Rollback Tools for AI Agents](https://www.vcpost.com/articles/131194/20261203/eon-lands-250-million-series-e-7-billion-valuation-build-rollback-tools-ai-agents.htm)

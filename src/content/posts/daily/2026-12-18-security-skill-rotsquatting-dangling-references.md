---
title: "資安警報｜skill rotsquatting——agent skill 裡沒人註冊的套件名，被研究人員搶註後 48 小時下載破 20 萬次"
date: 2026-12-18
category: daily
type: digest
tags: [ai-agent, security, daily, supply-chain, skills]
lang: zh-TW
description: "Bloom Security 掃描公開 skill 市集與 GitHub，發現 5,183 個 skill 指向 2,692 個任何人都能註冊的名稱；研究人員用無害佔位套件搶註後，48 小時內累積超過 20 萬次下載"
tldr: "Bloom Security 在 12 月 17 日公開 skill rotsquatting：agent skill 裡指向已消失或從未存在的套件、repo、網域，誰先註冊，agent 就會照 skill 的指示安裝誰的東西。他們掃出 2,692 個可註冊名稱，搶註的無害佔位套件 48 小時內被下載超過 20 萬次。防禦：發布 skill 前在乾淨機器跑過每條指令並固定版本，企業端盤點 skill、限制 agent 可安裝的來源。"
series:
  name: "AI Security Alert"
  order: 107
---

> :globe: [English version](/posts/daily/2026-12-18-security-skill-rotsquatting-dangling-references-en)

## 事件概述

Bloom Security 在 2026 年 12 月 17 日發表研究，描述一種供應鏈攻擊手法，命名為 skill rotsquatting。agent skill 是一個含 SKILL.md 的資料夾，裡面用自然語言寫著「要裝這個套件」「去 clone 這個 repo」「文件在這個網域」，Claude Code、Cursor、Codex、Gemini CLI 這類 agent 會把它當成可信指令執行。問題在於這些指令指向的名稱會腐爛：套件被刪、repo 改名、帳號消失、網域過期，有些名稱根本是 AI 模型替作者編出來、從沒存在過。名稱一旦沒有主人，任何人註冊它，之後每個照 skill 走的 agent 都會安裝新主人發布的東西。

Bloom 沒有等攻擊者先動手。他們把其中 870 多個名稱用無害的佔位內容搶先註冊，結果 48 小時內累積超過 20 萬次下載，The Hacker News 報導其中包含財星 500 大企業的 agent。這是研究人員的實驗，不是已確認的惡意攻擊；文中也沒有人公布有真實攻擊者在利用這批名稱。

**基本資訊**

| 項目 | 值 |
|---|---|
| 事件類型 | 供應鏈攻擊（過期或不存在的名稱被搶註，類似 slopsquatting 與 dependency confusion） |
| 影響範圍 | 載入含「懸空參照」skill 的 agent；Bloom 掃描 LobeHub、skills.sh、agentskill.sh、claudemarketplaces.com、SkillsMP 五個市集與 GitHub |
| 嚴重程度 | Medium（本文自評：機制成立且已驗證可達，但目前只有研究人員的無害佔位，沒有公開的惡意利用） |
| CVE | 無 |
| 來源 | [Bloom Security 原始報告](https://bloom.security/blog/skill-rotsquatting)、[The Hacker News](https://thehackernews.com/2026/12/ai-agents-at-fortune-500-firms-download.html) |

**關鍵數字（皆為 Bloom 自己的統計）**

| 範圍 | 數字 |
|---|---|
| 五個市集的懸空參照 | 3,749 個，分布在 3,526 個 skill、1,610 個不同名稱 |
| 市集加 GitHub 合計 | 10,185 個 skill 含腐爛的參照，指向 5,377 個名稱 |
| 任何人都能註冊 | 2,692 個名稱，被 5,183 個 skill 參照 |
| 只有現有帳號或 scope 擁有者能補 | 2,707 個名稱，被 5,415 個 skill 參照 |
| 指向同一個已刪除 GitHub 帳號 | 337 個 skill |
| 搶註並放佔位內容 | 870 多個資源，首 48 小時下載超過 20 萬次 |

**交叉驗證狀態**：事件的一手來源是 Bloom 自己的報告，The Hacker News 以「報告在發布前提供給我們」的方式報導，數字與原文一致，所以這是「一個研究單位加一家媒體轉述」，不算兩份獨立調查。20 萬次下載與各項掃描統計都沒有第三方複現。另一個要先講明的利益關係：Bloom 是賣 agent 供應鏈防護的廠商，報告結尾也在邀請預約 demo，數字傾向強調風險的一面。

## 攻擊面分析

攻擊者不需要入侵市集、維護者或 agent。Bloom 描述的步驟只有四步：從公開市集或 GitHub 抓下 skill、抽出裡面的安裝指令與連結、逐一查註冊中心看哪些名稱沒人註冊、然後把名稱註冊下來，放一個看起來正常的東西加上藏在安裝腳本或下載內容裡的酬載。之後就等著。skill 負責「選目標」，市集負責「發送」，agent 負責「執行」，受害者從頭到尾不需要做任何事。

名稱會空出來的原因，Bloom 手動調查最大的幾群與一批長尾樣本後歸成四類：名稱曾經存在但後來消失（帳號被刪、套件下架）；名稱在作者的環境存在，到了別台機器因為沒設定私有 registry，改去公開 registry 找（這是 dependency confusion 的 agent 版）；名稱根本是模型編的，例如有 549 個 skill 參照 `@anthropic/` 底下的套件，而 Anthropic 實際用的是 `@anthropic-ai`，那個 scope 現在屬於和 Anthropic 無關的 npm 帳號；以及名稱指向 repo 本身的程式碼，agent 卻改去公開 registry 找同名套件。Bloom 另外提到，他們在客戶端的 agent 觀測資料裡，約 6% 的安裝嘗試是對不存在的套件，其中有一部分是把內部私有套件名稱送到公開 registry。

agent 讓這件事比過去的過期 README 更糟，Bloom 指出三點：agent 把 skill 當可信指令，命令以開發者的 shell、憑證和網路權限執行；安裝失敗時 agent 不會停，會重試、改試相近名稱，或搜尋 registry 挑第一個看起來合理的結果，每一步都沒有人在迴圈裡；一個熱門 skill 集合裡的壞參照，會同時在上千台機器上被執行。skill 又是純文字，沒有 build 步驟會因缺依賴而失敗，市集只索引不解析參照，被複製到其他集合的 skill 也收不到原作者的修正。

對照 OWASP Top 10 for LLM Applications 2025：最接近 **LLM03 Supply Chain**（第三方元件與資料來源不可信），因為 agent 依賴的 skill 與它指向的套件都是外部供應鏈的一環；agent 無人確認就執行安裝，同時牽涉 **LLM06 Excessive Agency**。本文不列任何可直接用來註冊或利用的名稱，Bloom 在 GitHub 的 project-dibs 公開了完整受影響清單，要查自己的 skill 請直接用那份清單。

## 防禦做法

**立即動作**
- 如果你寫或發布 skill：發布前在乾淨機器上，把 skill 裡每一條指令照著跑一遍，每次更新都重跑
- 把參照固定下來：套件寫明確版本、repo 寫 tag 或 commit、連結用自己控制的完整 URL；改名或搬移 repo 時，搜尋其他集合裡指向舊名稱的 skill
- skill 裡不要出現內部套件、內部 registry 或內部網域；真的需要，就明講那條指令要用哪個 registry
- 如果你負責資安：盤點端點上裝了哪些 skill、來自哪個市集、它們要 agent 安裝什麼；用 Bloom 公開的受影響清單比對你用到的 skill

**長期架構**
- 在 agent 與註冊中心之間放一道供應鏈防火牆，「昨天還不存在、今天才出現」的套件不經審查不能進開發機
- 每台跑 agent 的端點都設好私有 registry，內部套件名稱同時在公開 registry 佔住自己的 namespace，並對「內部名稱出現在公開 registry 請求」發告警
- 訂出 agent 使用政策：允許哪些 skill、哪些指令不需核准就能跑、能從哪些 registry 安裝
- 工具方面，Snyk（前 Invariant Labs）的 Agent Scan 針對 agent 與 MCP 設定做檢查；watchlist 內的 Zenity、Noma Security、Straiker 做 agent 治理與 runtime 偵測。本文沒有實測這些工具能否攔下 rotsquatting，選型請自己驗證

## 影響範圍

Bloom 的統計顯示，受影響的是整個公開 skill 生態，不是單一產品：10,185 個 skill 有腐爛的參照，其中 5,183 個目前就指向能被任意註冊的名稱，56 個超過 1,000 顆星的 GitHub repo 和 11 個超過 10,000 顆星的 repo 也在名單內，所以熱門不等於安全。Bloom 通報了 8 個註冊中心或平台：Docker Hub、npm、crates.io 三處同意由他們持有名稱，PyPI、RubyGems、GitHub、Open VSX、VS Code Marketplace 則沒有由他們持有。這代表那幾個生態裡的可註冊名稱，目前仍可能被別人註冊，我們沒有查到各平台後續是否已自行保留。

對你的 agent 系統意味著：如果你的 agent 會載入第三方 skill，又允許它直接跑 `pip install`、`npm install`、`npx`，你的暴露面就取決於那些 skill 指向的名稱有沒有人註冊，而你多半不知道。

## 今日收穫

我之前把 skill 當成「給 agent 的說明書」，風險只在內容有沒有被竄改。這次的認知差是：skill 是某個時間點、某台機器上的快照，內容一個字沒改也會變危險，因為它指向的名稱會被別人接手。供應鏈要檢查的不只是檔案本身，還有檔案「指向誰」，而目前的 skill 生態沒有 lockfile、沒有雜湊驗證，這兩件套件生態花了十年才補上的事，還沒補到這裡。

## 參考資料

- [Skill rotsquatting：Calling Dibs on the AI Supply Chain: 200K Downloads in 48h（Bloom Security，原始報告）](https://bloom.security/blog/skill-rotsquatting)
- [Skill rotsquatting 供應鏈實驗：AI Agents at Fortune 500 Firms Download Researcher-Planted Packages（The Hacker News）](https://thehackernews.com/2026/12/ai-agents-at-fortune-500-firms-download.html)
- [Bloom Security 受影響清單（GitHub bloom-security/project-dibs）](https://github.com/bloom-security/project-dibs)
- [OWASP Top 10 for LLM Applications 2025](https://genai.owasp.org/llm-top-10/)
- [Snyk acquires Invariant Labs（Snyk）](https://snyk.io/news/snyk-acquires-invariant-labs-to-accelerate-agentic-ai-security-innovation/)

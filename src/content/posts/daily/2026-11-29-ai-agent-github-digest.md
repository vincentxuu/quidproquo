---
title: "AI Agent GitHub Digest — 2026-11-29"
date: 2026-11-29
type: digest
category: daily
tags: [ai-agent, github, open-source, daily, mcp-server, coding-agent, pydantic-ai]
lang: zh-TW
description: "一個 CLI 讓 coding agent 只重寫程式裡最慢的 5% 並重播真實呼叫驗證,企業系統與 AI 花費治理也開始長出專用 MCP server"
tldr: "fast-anything 讓 coding agent 側寫程式、只把最慢的函式改寫成 Rust 並重播真實呼叫驗證;sap-data-mcp 與 traxagent 則把 MCP 伸進 SAP 企業系統和多廠商 AI 花費治理。Pydantic AI v2.77.0 把 Pax session store 改名為 SqliteSessionStore,browser-use 1.0.9 修好 Claude prompt caching 在 OpenRouter/Bedrock 路徑失效的問題。"
series:
  name: "AI Agent GitHub Digest"
  order: 106
---

> :globe: [English version](/posts/daily/2026-11-29-ai-agent-github-digest-en)

## 今日亮點

今天的主軸是「agent 工具鏈開始啃自己的效能問題」——fast-anything 讓 coding agent 自己找出程式裡最慢的 5% 函式、動手改寫成 Rust 並逐一驗證行為一致;agy-fast 則是把 Google Antigravity 裡高頻的搜尋、編輯、檢查打包成單次 MCP 呼叫,省掉 agent 來回等待的輪次。另一邊,MCP 的應用範圍也在往企業資料(SAP)和成本治理(AI 花費追蹤)擴展,顯示這層協定正從「串接個別工具」走向「串接企業既有系統」。

## Trending Repos

### fast-anything ★ 4,660

[GitHub](https://github.com/EL4CTEO/fast-anything)　·　Rust　·　MIT

- **是什麼**:一個 CLI,讓你用平常跑程式的指令(`python app.py`、`node app.ts` 等)包一層,先側寫(profile)出最慢的那幾個函式,再指派一個 coding agent(`--agent claude` 或 `codex`)把它們一個個改寫成 Rust,最後重播真實呼叫紀錄驗證輸出完全一致才換上。
- **為什麼值得看**:市面上多數「用 AI 把程式改寫成 Rust」的做法是整包重寫、難驗證;fast-anything 反過來只動最慢的一小段,每個函式都留一條能單獨關掉的開關,驗證方式不是跑幾個手寫測試,是重播多達 500 筆真實呼叫(含 NaN、±infinity 等邊界值),還刻意留 1/5 不給 agent 看以防止它背答案——從 11/21 建立到現在不到兩週,已經衝上 Trendshift 的 Rust 類當日排行榜第一。
- **Tech Stack**:Rust(產出的改寫結果)+ Node/Cargo CLI,支援 Claude Code、Codex 等任何讀 stdin prompt 的 agent。
- **上手難度**:中——裝好 Rust toolchain 後 `npm i -g @el4cteo/fast-anything` 即可,但要先懂自己程式的進入點指令才能跑 `scan`。

---

### agy-fast ★ 2,384

[GitHub](https://github.com/INK-Q/agy-fast)　·　TypeScript　·　MIT

- **是什麼**:一個給 Google Antigravity(Google 的 agentic coding 工具,CLI 叫 `agy`)用的本地 MCP 外掛,把高頻的搜尋、多檔編輯、build/test 檢查打包成一次 MCP 呼叫,不碰 Antigravity 原生的 UI、diff 檢視器或安全檢查。
- **為什麼值得看**:作者直接公開了方法論——分析 55 個真實 session、8,446 次 LLM 輪次後,發現多數時間不是卡在生成速度,而是卡在「每輪固定的等待時間」和「同一個檔案拆成好幾次編輯」這類結構性浪費,因此設計成平均一次 MCP 呼叫就打包 4.89 個動作;這種先量化瓶頸再動刀的做法,比起單純喊「更快」更有說服力。
- **Tech Stack**:TypeScript(零依賴、預編譯 ESM),選配 ripgrep 加速本地搜尋。
- **上手難度**:低——一行安裝指令或 `npx -y agy-fast install` 裝完,開新 session 即生效;也能當標準 MCP stdio server 接到其他 host。

---

### sap-data-mcp ★ 191

[GitHub](https://github.com/w1ccc/sap-data-mcp)　·　Python　·　MIT

- **是什麼**:給 AI 助手(Claude、Cursor 等)用的唯讀 MCP server,讓它能直接查 SAP S/4HANA 的訂單、發票、庫存、供應商未清項,涵蓋 RFC/BAPI、私有雲 OData、公有雲 Released API 三種接入方式,合計註冊 412 個唯讀工具。
- **為什麼值得看**:企業系統接 agent 最怕的是「改錯資料」和「密碼經過 AI」,這個專案把範圍收得很窄——白名單式唯讀(RFC 服務是 98 個函式的白名單)、密碼只放在本機設定檔、每次呼叫都寫進審計日誌,連「查不到」都分成 not_found/partial/error 幾種狀態,不讓 AI 自己瞎猜;比起多數 MCP server 示範用的玩具 API,這是少見真的扎進企業既有系統邊界問題的案例。
- **Tech Stack**:Python + PyRFC/SAP NW RFC SDK(RFC 服務)、OData V2/V4 over HTTPS(其餘兩個服務)。
- **上手難度**:中——需要 Python 3.12 及對應 SAP 系統的連線資訊(RFC 服務還要另裝 SAP NW RFC SDK),但設定檔和範例齊全。

---

### traxagent-claude-plugin ★ 171

[GitHub](https://github.com/ccarter01011/traxagent-claude-plugin)　·　Python　·　MIT

- **是什麼**:Claude Code 外掛 + 唯讀 MCP server,把 Anthropic、OpenAI、Gemini API 和 Claude Code/Cursor 等多處 AI 花費匯整到一個地方,讓使用者直接用自然語言問「上週哪個 team 花最多」、「哪個 API key 用最多 Opus」,還會列出排好優先序的省錢建議。
- **為什麼值得看**:AI 工具鏈一多,花費就散在五六個廠商各自的後台,各自只看得到自己那一塊;這個外掛把「觀測」這件事直接做成 agent 能問、能動手修的格式——甚至能請 Claude 直接把建議的設定改動開成 PR,把可觀測性從看 dashboard 變成 agent 自己動手修。
- **Tech Stack**:Claude Code Plugin + MCP(`https://www.traxagent.io/mcp`),同一個唯讀 server 也能接 ChatGPT、Cursor、VS Code。
- **上手難度**:低——裝完先用內建指令看自己 Claude Code 的本機用量,不需帳號;要看多團隊彙總才需要連線 TraxAgent 帳號。

## Notable Releases

### Pydantic AI v2.77.0

[Release Notes](https://github.com/pydantic/pydantic-ai/releases/tag/v2.77.0)

- **重要變更**:新增 `ConversationStore` 的 SQLite、Postgres、MongoDB 後端;原本的 Pax session store 正式改名為 `SqliteSessionStore`(`ConversationConflict` → `SessionConflict`);skill 目錄載入預設改成「遇到讀不到或壞掉的技能就跳過」,並新增 `SkillCatalog.advice` 回報哪些被跳過。
- **Breaking Changes**:有,但走緩衝——舊名 `SqliteConversationStore`／`ConversationConflict` 還能 import,只是會丟 `HarnessDeprecationWarning`,之後的版本才會真的移除。
- **對你的影響**:目前用 Pax session store 的人不急著改,但該把 import 換成新名字,順手清掉 deprecation warning;自己寫 skill 目錄載入邏輯、靠「讀不到就報錯」來抓設定問題的人要注意,新版預設會靜默跳過,得另外檢查 `SkillCatalog.advice`。

---

### browser-use 1.0.9

[Release Notes](https://github.com/browser-use/browser-use/releases/tag/1.0.9)

- **重要變更**:新增 `rotate_proxy(country=None)`——同一個雲端瀏覽器換一個出口 IP,但分頁、cookie、登入狀態都留著,agent 偵測到被某個網站擋 IP 時最多換一次,官方測試 11 個常擋雲端瀏覽器的網站,通過率從 48% 升到 62%;另外修掉 Claude prompt caching 在 OpenRouter／Bedrock 路徑完全沒生效的問題(之前每一步都重算整段 prompt)。
- **Breaking Changes**:無。
- **對你的影響**:透過 OpenRouter 或 Bedrock 接 Claude 的人升級後 prompt cache 會真的省到錢,帳單應該會立刻降下來;常被目標網站擋 IP 的場景可以直接呼叫 `rotate_proxy`,不用自己管理代理池。

## 今日收穫

之前以為「用 AI 把慢的程式碼重寫成 Rust」這類工具的瓶頸是生成能力——寫得對不對;看完 fast-anything 的驗證機制才發現,真正的瓶頸其實是「怎麼證明新舊行為一致」,它的解法是用真實呼叫紀錄重播而非讓 agent 自己寫測試,還刻意留一部分呼叫不給 agent 看以防止背答案。這種帶著懷疑設計 agent 工作流的思路,跟 agy-fast 先公開真實效能數據再動刀的作法,其實是同一種心態的兩種表現。

## 參考資料

- [EL4CTEO/fast-anything](https://github.com/EL4CTEO/fast-anything)
- [INK-Q/agy-fast](https://github.com/INK-Q/agy-fast)
- [w1ccc/sap-data-mcp](https://github.com/w1ccc/sap-data-mcp)
- [ccarter01011/traxagent-claude-plugin](https://github.com/ccarter01011/traxagent-claude-plugin)
- [Pydantic AI v2.77.0 Release Notes](https://github.com/pydantic/pydantic-ai/releases/tag/v2.77.0)
- [browser-use 1.0.9 Release Notes](https://github.com/browser-use/browser-use/releases/tag/1.0.9)

---
title: "工具推薦｜Baton — 把 Agent 交接的不是 chat log，是一份能驗證的交接包"
date: 2026-12-03
category: daily
type: digest
tags: [ai-agent, tool, daily, mcp-server]
lang: zh-TW
description: "Baton 是一個開源 MCP server，把 agent session 整理成帶來源、經簽章與去敏的 Handoff Packet，接收端會重新核對每個事實的來源是否還成立，再把內容當成不可信資料餵給 agent"
tldr: "Baton 是一個 MCP server + CLI，把 agent session 轉成帶來源、簽章、去敏過的交接包，接手時自動核對每個事實的來源是否還成立。安裝：npm i -g @geeksdobyte/baton-cli。解決了換班、換人接手時只能複製貼上 chat log，既塞爆 context 又沒法驗證內容是否還對的問題。"
series:
  name: "AI Tool of the Day"
  order: 97
---

> :globe: [English version](/posts/daily/2026-12-03-tool-baton-en)

## 工具資訊

| 項目 | 值 |
|---|---|
| 名稱 | Baton |
| 類型 | MCP server |
| GitHub | [RK905/baton](https://github.com/RK905/baton) |
| Stars | 2（上線約一天） |
| 語言 | TypeScript |
| 授權 | MIT |
| 安裝 | `npm i -g @geeksdobyte/baton-cli` |

## 解決什麼問題

你是否遇過這種狀況：昨天用 Claude Code 查了一整天的 bug，今天開新 session 想接著查，結果只能把昨天的 chat log 整段複製貼上——塞爆 context，裡面一堆無關的工具呼叫雜訊，偶爾還夾著忘記清掉的 API key。換成另一個人接手、或者換一顆 agent（從 Claude Code 換到 Cursor），更慘：沒有人知道昨天哪些結論已經過期、哪些路走過是死路。

Baton 把這個「交接」動作變成一份結構化的 **Handoff Packet**：一段摘要、一串帶來源的事實（`facts`，每條都標 `file:line`）、決策與當時否決掉的替代方案（`decisions`）、踩過的死路（`pitfalls`），以及下一步要做什麼（`open_items`）。產生時先在本機跑約 30 種 secret/PII 偵測器去敏，再用 Ed25519 簽章；對方 `/receive` 時，Baton 會驗證雜湊與簽章，然後重新核對每一條事實標注的 `file:line` 來源——檔案還在不在、內容有沒有變、行號有沒有位移——標記成 ok / moved / changed / missing，而不是假設交接包裡的內容永遠正確。整包內容最後是以「不可信資料」的方式餵給接收端的 agent，規格裡也刻意不留指令欄位，防止交接包裡被塞進 prompt injection。

適合場景：換班或隔天接續除錯、團隊內把一次深入調查的脈絡交給下一位工程師、跨 agent 工具搬家（例如從 Claude Code 的一次 session 轉給 Cursor 接手）。個人用「Solo」模式不需要任何伺服器；要多人共用、留審計紀錄、走 SSO/SCIM 的團隊版才需要另外跑伺服器。

```diagram
title: 交接包怎麼從一個 agent 走到下一個
desc: 作者端 agent 整理交接包，Baton 在本機去敏並簽章後傳輸，接收端驗證雜湊與每條事實的來源，才把內容當不可信資料餵進新 session。
caption: 簡化示意：團隊版的伺服器儲存、RBAC 與稽核鏈略過未畫。
step: 作者端 agent 把這次工作整理成摘要、事實、決策與下一步
step: Baton 在本機跑偵測器去敏，再用 Ed25519 簽章
step: 用檔案、git 或團隊伺服器把交接包傳給下一個人或下一個 session
step: 接收端驗證雜湊與簽章，重新核對每條事實的 file:line 來源是否還成立
step: 驗證過的內容才被當成不可信資料，餵進接收端 agent 的 context
---
<svg viewBox="0 0 700 360">
  <line class="dg-rule" x1="16" y1="64" x2="684" y2="64"/>
  <line class="dg-rule" x1="16" y1="160" x2="684" y2="160"/>
  <line class="dg-rule" x1="16" y1="256" x2="684" y2="256"/>
  <line class="dg-rule" x1="84" y1="24" x2="84" y2="352"/>

  <g class="dg-badge"><circle cx="142" cy="40" r="10"/><text x="142" y="40" text-anchor="middle" dominant-baseline="central">1</text></g>
  <text class="dg-label" x="160" y="40" dominant-baseline="central">整理</text>
  <g class="dg-badge"><circle cx="254" cy="40" r="10"/><text x="254" y="40" text-anchor="middle" dominant-baseline="central">2</text></g>
  <text class="dg-label" x="272" y="40" dominant-baseline="central">去敏簽章</text>
  <g class="dg-badge"><circle cx="366" cy="40" r="10"/><text x="366" y="40" text-anchor="middle" dominant-baseline="central">3</text></g>
  <text class="dg-label" x="384" y="40" dominant-baseline="central">傳輸</text>
  <g class="dg-badge"><circle cx="480" cy="40" r="10"/><text x="480" y="40" text-anchor="middle" dominant-baseline="central">4</text></g>
  <text class="dg-label" x="498" y="40" dominant-baseline="central">驗證</text>
  <g class="dg-badge"><circle cx="604" cy="40" r="10"/><text x="604" y="40" text-anchor="middle" dominant-baseline="central">5</text></g>
  <text class="dg-label" x="622" y="40" dominant-baseline="central">交付</text>

  <text class="dg-label" x="16" y="112" dominant-baseline="central">作者端</text>
  <text class="dg-label" x="16" y="208" dominant-baseline="central">Baton</text>
  <text class="dg-label" x="16" y="304" dominant-baseline="central">接收端</text>

  <path class="dg-line" d="M184 112H246Q254 112 254 120V176" marker-end="url(#arrow)" data-step="2"/>
  <path class="dg-line" d="M296 208H324" marker-end="url(#arrow)" data-step="3"/>
  <path class="dg-line" d="M408 208H436" marker-end="url(#arrow)" data-step="4"/>
  <path class="dg-line dg-line--accent" d="M524 208H596Q604 208 604 216V272" marker-end="url(#arrow-accent)" data-step="5"/>

  <g data-step="1">
    <rect class="dg-box" x="100" y="84" width="84" height="56" rx="6"/>
    <text class="dg-label" x="142" y="103" text-anchor="middle" dominant-baseline="central">整理</text>
    <text class="dg-sub" x="142" y="123" text-anchor="middle" dominant-baseline="central">交接包</text>
  </g>

  <g data-step="2">
    <rect class="dg-box" x="212" y="180" width="84" height="56" rx="6"/>
    <text class="dg-label" x="254" y="199" text-anchor="middle" dominant-baseline="central">去敏</text>
    <text class="dg-sub" x="254" y="219" text-anchor="middle" dominant-baseline="central">＋簽章</text>
  </g>

  <g data-step="3">
    <rect class="dg-box" x="324" y="180" width="84" height="56" rx="6"/>
    <text class="dg-label" x="366" y="208" text-anchor="middle" dominant-baseline="central">傳輸</text>
  </g>

  <g data-step="4">
    <rect class="dg-box" x="436" y="180" width="88" height="56" rx="6"/>
    <text class="dg-label" x="480" y="199" text-anchor="middle" dominant-baseline="central">驗證</text>
    <text class="dg-sub" x="480" y="219" text-anchor="middle" dominant-baseline="central">核對來源</text>
  </g>

  <g data-step="5">
    <rect class="dg-box dg-box--accent" x="552" y="276" width="104" height="56" rx="6"/>
    <text class="dg-label" x="604" y="295" text-anchor="middle" dominant-baseline="central">交付</text>
    <text class="dg-sub" x="604" y="315" text-anchor="middle" dominant-baseline="central">不可信資料</text>
  </g>
</svg>
```

## 快速上手

### 安裝（Solo，官方說法 60 秒）

```bash
npm i -g @geeksdobyte/baton-cli
baton init --user you@example.com          # 建立 ~/.baton 和你的簽章金鑰

# Claude Code：裝 MCP server
claude mcp add baton -- npx -y @geeksdobyte/baton-mcp
# 或裝 plugin（含 /handoff、/receive 指令與對應 skill）：
#   /plugin marketplace add RK905/baton
#   /plugin install baton@baton
```

### 基本用法

在今天的 session 結束前：

```
/handoff me "auth refactor — day 1"
```

隔天開一個全新 session（甚至換一顆 agent）：

```
/receive last
```

Agent 會先驗證交接包的完整性，標出哪些事實的來源已經變動或消失，再總結「現在狀況」和建議的下一步，等你確認才繼續動作。

### 進階用法：純 CLI，用在 CI 或不支援 MCP 的工具

```bash
baton create -t "Flaky checkout test" -s "CI 大約 1/20 機率失敗；cart fixture 裡有 race condition" \
  --fact "race 發生在 fixture setup | file:tests/fixtures/cart.ts:41" \
  --next "在斷言前先 await cart.ready()" \
  --pitfall "單純重試只是蓋掉問題，不是修掉"

baton verify ./handoff.baton.json --strict   # CI gate：簽章/雜湊不過或來源已過期就讓這步失敗
```

## 與現有工具的比較

| | Baton 交接包 | 複製貼上 chat log | 手寫交接文件 |
|---|---|---|---|
| 塞得進任何 agent 的 context | ✓ | ✗（太大） | ✓ |
| 每個主張都附可查核的來源 | ✓ | ✗ | 少見 |
| 會偵測來源是否已經過期 | ✓ | ✗ | ✗ |
| 離開本機前先去除 secrets/PII | ✓ | ✗ | ✗ |
| 防竄改（簽章＋雜湊） | ✓ | ✗ | ✗ |
| 跨廠商／跨工具通用 | ✓（Claude Code、Cursor、Copilot、Codex、Gemini CLI 等 8 種） | ✓ | ✓ |

## 注意事項

- **還很新**：`v0.1.0`、GitHub 上線約一天、2 顆星，功能設計完整但缺乏大規模實戰驗證，正式工作流先小範圍試用再推廣。
- **去敏不是萬無一失**：官方自己的威脅模型文件寫明，約 30 種 regex／entropy 偵測器抓得到常見格式，但自訂格式或被拆成多個欄位的密鑰可能漏網；交接包有 `reviewed_by_author` 欄位，建議送出前自己看一眼再確認。
- **接收端仍要留防線**：威脅模型也直接點名 prompt injection 風險——規格本身沒有指令欄位、內容會被當不可信資料包起來，但 LLM 仍可能被內文的文字影響，跨組織接收交接包時 agent 的工具權限要收緊（動作前先確認）。
- **團隊功能要多裝一層**：SSO／SCIM／稽核鏈這些企業功能跑在另外的 team server（Postgres + Docker），個人 Solo 模式完全不需要。
- 需要 Node.js 20.11 以上。

## 今日收穫

以前覺得「交接」這件事只有兩種做法：整段複製貼上，或者花時間手寫一份文件，兩者都沒辦法回答「這個結論現在還成立嗎」。Baton 把這個問題換了個問法——不是讓接手的人重新憑感覺摸一遍，而是讓工具去核對「這個事實當時引用的那一行程式碼，現在還是原來那樣嗎」，交接變成一件可以自動驗證的事，而不是全憑信任。

## 參考資料

- [RK905/baton — GitHub](https://github.com/RK905/baton)
- [Baton Handoff Packet 規格 baton/1.0](https://github.com/RK905/baton/blob/main/docs/spec.md)
- [Baton 威脅模型](https://github.com/RK905/baton/blob/main/docs/security/threat-model.md)
- [@geeksdobyte/baton-cli — npm](https://www.npmjs.com/package/@geeksdobyte/baton-cli)
- [@geeksdobyte/baton-mcp — npm](https://www.npmjs.com/package/@geeksdobyte/baton-mcp)

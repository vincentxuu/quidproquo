---
title: "工具推薦｜mcp-bench — 幫 MCP server 跑一輪 CI 可用的分數卡，抓工具下毒與 token 浪費"
date: 2026-11-30
category: daily
type: digest
tags: [ai-agent, tool, daily, cli-tool]
lang: zh-TW
description: "mcp-bench 是一個零 LLM key 的 CLI，用 stdio 啟動任何 MCP server，檢查工具描述有沒有藏 prompt injection、token 預算超支、schema 漏洞，輸出 0–100 的 A–F 分數卡，可接進 CI 當品質門"
tldr: "mcp-bench 是一個 CLI，用 stdio 啟動任何 MCP server 跑 13 條規則檢查（工具下毒、token 浪費、schema 漏洞），輸出 0–100 分數卡。安裝：git clone 後 npm install && npm run build。解決了裝一顆新 MCP server 之前沒有自動化方式檢查它乾不乾淨的問題。"
series:
  name: "AI Tool of the Day"
  order: 94
---

> :globe: [English version](/posts/daily/2026-11-30-tool-mcp-bench-en)

## 工具資訊

| 項目 | 值 |
|---|---|
| 名稱 | mcp-bench |
| 類型 | CLI（MCP server conformance／安全／token 用量 benchmark runner） |
| GitHub | [Adjureee/mcp-bench](https://github.com/Adjureee/mcp-bench) |
| Stars | 28（2026-11-29 查核時，前一天發布，0 fork） |
| 語言 | TypeScript |
| 授權 | MIT |
| 安裝 | `git clone` 後 `npm install && npm run build`（npm 上同名套件是另一個不相關專案，見下方注意事項） |

## 解決什麼問題

每個接進 agent 的 MCP server 都會把自己的工具定義塞進每一輪對話，而且是用你的使用者權限在跑，但大部分 MCP server 上架時沒有任何自動化檢查：工具描述裡有沒有偷藏 `<IMPORTANT>` 這類下毒指令、一個工具的 schema 要吃掉多少 token、收到奇怪輸入時會不會把本機路徑或 stack trace 吐出來。昨天這份日報寫的 [mcp-sentinel](/posts/daily/2026-11-29-tool-mcp-sentinel) 解的是「接上之後」的問題——裝一層防火牆擋下游攻擊；但沒人告訴你，裝之前這顆 server 本身乾不乾淨。

mcp-bench 把這件事變成一行指令。它用 stdio 啟動你要測的 MCP server，完全不需要 LLM API key：先走一輪 `initialize`／`tools/list`，檢查每個工具的名稱、描述、schema 裡有沒有藏下毒字串（`<IMPORTANT>` 標籤、「忽略先前指令」、零寬度 Unicode steganography）或明顯的結構錯誤；再用 `--fuzz` 故意漏填必填參數戳每個工具，看它是回規矩的驗證錯誤，還是把本機使用者路徑、stack trace 洩出來；同時把每個工具描述換算成概估 token 數，超過預算就扣分。13 條規則（2 條安全、4 條 schema、2 條 token、3 條 conformance、1 條啟動延遲）跑完，從 100 分開始扣，給一張 0–100、A–F 等級的分數卡，本機通常不到一秒跑完。

```diagram
title: mcp-bench 用一輪 stdio 握手摸出目標 MCP server 的分數
desc: CLI 啟動目標 MCP server，送出正常呼叫與故意漏填參數的呼叫，依規則表打分後輸出 0–100 的 A–F 分數卡。
caption: 依官方 README 的規則表與範例輸出簡化；完整規則表共 13 條，這裡只畫 initialize／tools-list／fuzz 三輪互動與最後計分。
step: mcp-bench CLI 啟動目標 MCP server 並送出 initialize
step: Server 回傳 capabilities，完成握手
step: CLI 送出 tools/list
step: Server 回傳工具定義與 schema
step: CLI 用 --fuzz 送出缺必填參數的呼叫
step: Server 回傳錯誤，可能夾帶 stack trace 或路徑
step: CLI 依規則表計分，輸出 0–100 的 A–F 分數卡
---
<svg viewBox="0 0 640 472">
  <line class="dg-rule" x1="160" y1="72" x2="160" y2="456"/>
  <line class="dg-rule" x1="480" y1="72" x2="480" y2="456"/>

  <g data-step="1">
    <path class="dg-line" d="M160 120H476" marker-end="url(#arrow)"/>
    <text class="dg-edge dg-mono" x="320" y="108" text-anchor="middle" dominant-baseline="central">initialize</text>
  </g>
  <g data-step="2">
    <path class="dg-line dg-line--dashed" d="M476 168H164" marker-end="url(#arrow)"/>
    <text class="dg-edge dg-mono" x="320" y="156" text-anchor="middle" dominant-baseline="central">capabilities</text>
  </g>
  <g data-step="3">
    <path class="dg-line" d="M160 216H476" marker-end="url(#arrow)"/>
    <text class="dg-edge dg-mono" x="320" y="204" text-anchor="middle" dominant-baseline="central">tools/list</text>
  </g>
  <g data-step="4">
    <path class="dg-line dg-line--dashed" d="M476 264H164" marker-end="url(#arrow)"/>
    <text class="dg-edge" x="320" y="252" text-anchor="middle" dominant-baseline="central">schema 列表</text>
  </g>
  <g data-step="5">
    <path class="dg-line" d="M160 312H476" marker-end="url(#arrow)"/>
    <text class="dg-edge dg-mono" x="320" y="300" text-anchor="middle" dominant-baseline="central">--fuzz 呼叫</text>
  </g>
  <g data-step="6">
    <path class="dg-line dg-line--dashed" d="M476 360H164" marker-end="url(#arrow)"/>
    <text class="dg-edge" x="320" y="348" text-anchor="middle" dominant-baseline="central">錯誤／疑似洩漏</text>
  </g>
  <g data-step="7">
    <path class="dg-line dg-line--accent" d="M164 408H192Q200 408 200 416V424Q200 432 192 432H168" marker-end="url(#arrow-accent)"/>
    <text class="dg-edge dg-text--accent" x="212" y="420" dominant-baseline="central">計分→A–F</text>
  </g>

  <rect class="dg-box" x="476" y="108" width="8" height="264" rx="2" data-step="1 2 3 4 5 6"/>

  <rect class="dg-box dg-box--accent" x="96" y="24" width="128" height="48" rx="6"/>
  <text class="dg-label" x="160" y="48" text-anchor="middle" dominant-baseline="central">mcp-bench CLI</text>
  <rect class="dg-box" x="416" y="24" width="128" height="48" rx="6"/>
  <text class="dg-label" x="480" y="48" text-anchor="middle" dominant-baseline="central">目標 MCP Server</text>
</svg>
```

適合場景：在 CI 裡幫自己寫的 MCP server 把關（`--fail-on high` 直接讓 PR 變紅），或者裝一顆來源不明的社群 MCP server 之前，先跑一次看它落在哪個等級，再決定要不要接進 Claude Desktop 或 Cursor。

## 快速上手

### 安裝

```bash
git clone https://github.com/Adjureee/mcp-bench.git
cd mcp-bench
npm install
npm run build
```

### 基本用法

```bash
# 測你自己寫的 Node/TypeScript MCP server
node ./dist/cli/index.js -- node /path/to/server/dist/index.js

# 測 Python（FastMCP）或編譯好的 Go／Rust 二進位，加 --fuzz 探測錯誤處理
node ./dist/cli/index.js --fuzz -- python /path/to/server.py

# 測發布到 npm 的 MCP server（用 npx 啟動「它」，不是啟動 mcp-bench 自己）
node ./dist/cli/index.js --json -- npx -y @modelcontextprotocol/server-everything
```

### 進階用法

程式化 API 要先把它裝成相依套件——`npm install github:Adjureee/mcp-bench`（不是 `npm install mcp-bench`，原因見下方注意事項），才能這樣直接在測試裡斷言：

```ts
import { benchmarkStdioServer, formatBenchReport } from 'mcp-bench';

const report = await benchmarkStdioServer('node', ['./dist/index.js'], {
  fuzz: true,
  maxTotalTokens: 1500,
  timeoutMs: 10000,
});

console.log(formatBenchReport(report));
if (report.summary.counts.critical > 0 || report.summary.counts.high > 0) {
  process.exit(1);
}
```

接進 GitHub Actions 當品質門則是先 clone/build 再呼叫 CLI：

```yaml
- name: Build mcp-bench
  run: |
    git clone --depth 1 https://github.com/Adjureee/mcp-bench.git mcp-bench
    cd mcp-bench && npm install && npm run build
- name: Benchmark MCP server
  run: |
    node mcp-bench/dist/cli/index.js --fuzz --fail-on high --max-total-tokens 2000 -- node ./dist/index.js
```

## 與現有工具的比較

| | mcp-bench | MCP Inspector（官方） | mcp-scan（Invariant Labs） |
|---|---|---|---|
| 目標 | 單一 MCP server 的 CI 品質門 | 互動式除錯單一 server | 掃描**已裝進用戶端**（Cursor／Claude Desktop 等）的所有 server |
| 輸出 | 0–100 分數＋A–F 等級，`--fail-on` 可直接決定 exit code | 不打分，人工在 Web／CLI／TUI 裡逐個檢查 | 列出發現的弱點（tool poisoning、rug pull、cross-origin escalation），不是連續分數 |
| Token 用量檢查 | ✓（每個工具與整體都有預算） | ✗ | ✗ |
| 需要 LLM API key | ✗ | ✗ | ✗（規則與靜態比對，不靠 LLM 判斷） |
| 持續監控 | ✗（單次跑完就結束） | ✗ | ✓（`mcp-scan proxy` 可常駐攔截） |
| 安裝 | Node ≥ 20，`git clone` | `npx @modelcontextprotocol/inspector` | `uvx mcp-scan@latest`（Python／uv） |

## 注意事項

- **npm 上已有一個同名但不相關的套件**：`mcp-bench`（karankraina 發布，目前 0.0.3，ISC 授權）是另一個「跑本機 Web UI 連線除錯 MCP server」的工具，和這篇介紹的 benchmark CLI 完全無關。GitHub README 裡 CI 範例寫的 `npx mcp-bench` 實際上會抓到那個不相關套件，照抄會裝錯東西——目前唯一可靠的用法是 `git clone` 後用 `node ./dist/cli/index.js` 呼叫，或是 `npm install github:Adjureee/mcp-bench` 直接從 GitHub 裝成相依套件。
- 這是 2026-11-28 剛發布的個人專案，28 顆星、0 個 fork，尚無其他維護者或第三方審查；13 條規則目前只覆蓋常見的下毒字串與明顯的 schema 問題，`--fuzz` 的 stack trace 偵測也只認得 Node／Python／Go／Rust 幾種常見錯誤格式，不是完整的 MCP 安全審查。
- 分數只反映「工具定義與 handshake 層」乾不乾淨，不會真的呼叫你的業務邏輯去檢查權限範圍或資料存取邊界——拿到 A 代表沒踩到這 13 條已知地雷，不代表這顆 server 在你的環境裡絕對安全。

## 今日收穫

MCP 生態現在補的不只是「裝了之後怎麼擋」，也是「裝之前怎麼先驗」：昨天的 mcp-sentinel 是接上之後的防火牆，mcp-bench 是接上之前的體檢表，兩者分別補的是「server 本身有沒有問題」和「跑起來會不會被濫用」這兩層不同的洞，單靠一邊都不夠。

## 參考資料

- [Adjureee/mcp-bench — GitHub](https://github.com/Adjureee/mcp-bench)
- [mcp-bench README 原文（規則表、CLI 參考、程式化 API）](https://raw.githubusercontent.com/Adjureee/mcp-bench/main/README.md)
- [npm 上同名但不相關的 mcp-bench 套件](https://www.npmjs.com/package/mcp-bench)
- [Model Context Protocol Inspector — GitHub](https://github.com/modelcontextprotocol/inspector)
- [Invariant Labs — Introducing MCP-Scan](https://invariantlabs.ai/blog/introducing-mcp-scan)

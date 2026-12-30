---
title: "工具推薦｜Maiyulao CAD — 不裝 AutoCAD，讓 Agent 直接讀 DWG 圖紙的 MCP server"
date: 2026-12-09
category: daily
type: digest
tags: [ai-agent, tool, daily, mcp-server]
lang: zh-TW
description: "純 Rust 寫的 DWG／DXF 引擎與 MCP server：不需要 AutoCAD 或 ODA File Converter，讓 Agent 以結構化 JSON 讀圖、量面積、比對版本差異、輸出 PDF"
tldr: "Maiyulao CAD（卖鱼佬看图王）是純 Rust 的 DWG／DXF 解析引擎，附 MCP server，預設提供 7 個工具，讓 Agent 不靠 AutoCAD 或截圖就能讀出圖紙的文字、尺寸、圖層與面積。安裝：從 GitHub Releases 下載單一執行檔後跑 maiyulao-cad mcp。專案 12 月 9 日才公開，一天內發了十幾個版本，適合先拿非機密圖紙試。"
series:
  name: "AI Tool of the Day"
  order: 103
---

> :globe: [English version](/posts/daily/2026-12-09-tool-maiyulao-cad-en)

## 工具資訊

| 項目 | 值 |
|---|---|
| 名稱 | Maiyulao CAD（卖鱼佬看图王，`maiyulao-cad`） |
| 類型 | MCP server＋CLI（DWG／DXF 讀圖、算量、審圖） |
| GitHub | [daugf2527/maiyulao-cad](https://github.com/daugf2527/maiyulao-cad) |
| Stars | 26（2026-12-09 建立，GitHub API） |
| 語言 | Rust（另有 Python、Node.js 包裝） |
| 授權 | MIT（DWG 解析依賴的 acadrust 是 MPL-2.0） |
| 安裝 | 從 [GitHub Releases](https://github.com/daugf2527/maiyulao-cad/releases) 下載對應平台的壓縮檔（最新 v8.0.2） |

## 解決什麼問題

你想讓 Agent 幫忙看工程圖：數一張平面圖有幾個閥門、算某個房間的淨面積、比對兩版圖紙改了哪裡。卡關的地方通常是 `.dwg` 本身。DWG 是 Autodesk 的二進位格式，常見的開源做法是先用 ODA File Converter 轉成 DXF 再交給 ezdxf 處理，要多裝一套轉檔程式；另一條路是把圖截成圖片給視覺模型看，但模型會讀錯小字、猜錯面積，你也沒辦法核對它的數字從哪來。

Maiyulao CAD 用 Rust 直接解析 DWG（README 寫支援 R12 到 R2018 以後的版本）和 DXF，把文字、尺寸標註、表格、圖層、圖塊展開成 JSON 交給 Agent。它內建一個 stdio MCP server，預設的 `core` profile 只開 7 個工具：`cad_inspect`、`cad_query`、`cad_measure`、`cad_render`、`cad_audit`、`cad_diff`、`cad_annotate`。Agent 先用 `cad_inspect` 拿到精簡摘要，再用 `cad_query` 依座標範圍或圖層撈實體。數字是從圖檔幾何算出來的，不是從截圖猜的。

適合建築、機電、土木、機械這類每天收 DWG 的團隊，也適合想做「AI 審圖」「自動算量」原型的開發者。README 和範例以中國的工程圖慣例為主（GBK 中文字、天正建築 `TCH_*` 物件），用繁體中文圖紙的團隊要自己測過字型與編碼。

```diagram
title: Agent 不碰 AutoCAD，也能從 DWG 拿到可核對的數字
desc: Coding Agent 透過 stdio MCP 呼叫 maiyulao-cad，maiyulao-cad 直接讀 DWG／DXF 圖檔，回傳結構化 JSON、渲染影像與向量檔，或另存一份加上審圖標註的新圖檔。
caption: 簡化示意，依 daugf2527/maiyulao-cad README 與 skills/maiyulao-cad/SKILL.md（2026-12-09）繪製；省略 aec／mcad profile 的額外工具與 Python、Node.js 包裝。
---
<svg viewBox="0 0 640 288">
  <path class="dg-line" d="M152 132H216" marker-end="url(#arrow)"/>
  <path class="dg-line" d="M310 228V184" marker-end="url(#arrow)"/>
  <path class="dg-line" d="M404 108H420Q428 108 428 100V54Q428 46 436 46H452" marker-end="url(#arrow)"/>
  <path class="dg-line" d="M404 132H452" marker-end="url(#arrow)"/>
  <path class="dg-line" d="M404 156H420Q428 156 428 164V210Q428 218 436 218H452" marker-end="url(#arrow)"/>

  <rect class="dg-box" x="16" y="100" width="136" height="64" rx="6"/>
  <text class="dg-label" x="84" y="122" text-anchor="middle" dominant-baseline="central">Coding Agent</text>
  <text class="dg-sub" x="84" y="142" text-anchor="middle" dominant-baseline="central">Claude Code 等</text>

  <rect class="dg-box dg-box--accent" x="216" y="80" width="188" height="104" rx="6"/>
  <text class="dg-label" x="310" y="108" text-anchor="middle" dominant-baseline="central">maiyulao-cad mcp</text>
  <text class="dg-sub" x="310" y="132" text-anchor="middle" dominant-baseline="central">core profile：7 個工具</text>
  <text class="dg-sub" x="310" y="154" text-anchor="middle" dominant-baseline="central">單一 Rust 執行檔</text>

  <rect class="dg-box dg-box--store" x="240" y="228" width="140" height="48" rx="6"/>
  <text class="dg-label" x="310" y="252" text-anchor="middle" dominant-baseline="central">DWG／DXF 圖檔</text>

  <rect class="dg-box" x="452" y="16" width="172" height="60" rx="6"/>
  <text class="dg-label" x="538" y="36" text-anchor="middle" dominant-baseline="central">結構化 JSON</text>
  <text class="dg-sub" x="538" y="58" text-anchor="middle" dominant-baseline="central">文字・尺寸・圖層・面積</text>

  <rect class="dg-box" x="452" y="102" width="172" height="60" rx="6"/>
  <text class="dg-label" x="538" y="122" text-anchor="middle" dominant-baseline="central">影像與向量檔</text>
  <text class="dg-sub" x="538" y="144" text-anchor="middle" dominant-baseline="central">JPEG・PDF・SVG</text>

  <rect class="dg-box" x="452" y="188" width="172" height="60" rx="6"/>
  <text class="dg-label" x="538" y="208" text-anchor="middle" dominant-baseline="central">新的 DXF／DWG</text>
  <text class="dg-sub" x="538" y="230" text-anchor="middle" dominant-baseline="central">加審圖雲線，不覆寫原檔</text>

  <text class="dg-edge" x="184" y="118" text-anchor="middle" dominant-baseline="central">stdio</text>
  <text class="dg-edge" x="300" y="206" text-anchor="end" dominant-baseline="central">直接解析</text>
</svg>
```

## 快速上手

### 安裝

```bash
# 建議：到 Releases 下載對應平台的壓縮檔，用同一頁的 SHA256SUMS.txt 核對後解壓
# https://github.com/daugf2527/maiyulao-cad/releases
maiyulao-cad doctor        # 自我檢查引擎與系統中文字型

# README 也提供一行安裝（會抓最新 release 並驗 SHA-256；執行前建議先讀過腳本）
curl -fsSL https://raw.githubusercontent.com/daugf2527/maiyulao-cad/main/install.sh | sh
```

### 基本用法

先在命令列確認讀得懂你的圖：

```bash
maiyulao-cad inspect drawing.dwg --preview preview.jpg --grid --json   # 結構摘要＋帶座標格線的預覽圖
maiyulao-cad search drawing.dwg "C30" --json                           # 搜尋文字，回傳可裁切的範圍
maiyulao-cad loops drawing.dwg --min-area 1.0 --json                   # 封閉區域、面積與區域內文字
maiyulao-cad diff v1.dwg v2.dwg --pdf redline.pdf                      # 兩版圖紙比對，輸出雲線紅圈 PDF
```

再把它接成 MCP server（任何支援 stdio 的 MCP client 都可以）：

```json
{
  "mcpServers": {
    "maiyulao-cad": { "command": "maiyulao-cad", "args": ["mcp"] }
  }
}
```

### 進階用法：切換領域 profile

```bash
maiyulao-cad mcp --profile aec    # 7 個核心工具＋cad_axes、cad_cross_check、cad_overlay_check（軸網、門窗表對帳、多專業碰撞）
maiyulao-cad mcp --profile mcad   # 7 個核心工具＋cad_pmi（幾何公差、配合、螺紋、粗糙度）
```

用 Claude Code 的話，也可以直接裝成 plugin，會一起帶進 repo 裡的 `skills/maiyulao-cad` 讀圖流程：

```bash
claude plugin marketplace add daugf2527/maiyulao-cad
claude plugin install maiyulao-cad@maiyulao-cad
```

## 與現有工具的比較

| | Maiyulao CAD | ODA File Converter＋ezdxf | PKU-l/cad-mcp | 截圖給視覺模型 |
|---|---|---|---|---|
| 不需要 AutoCAD | ✓ | ✓ | ✗（需 AutoCAD 2025） | ✓ |
| 不需要另裝轉檔程式讀 DWG | ✓ | ✗（DWG 要先轉 DXF） | ✓（由 AutoCAD 開檔） | ✓ |
| 內建 MCP server | ✓ | ✗ | ✓ | ✗ |
| 能在 AutoCAD 裡直接畫圖、修改 | ✗（只另存標註後的新檔） | 可寫 DXF | ✓ | ✗ |
| 數字可回溯到圖檔幾何 | ✓ | ✓ | ✓ | ✗ |
| 跨平台 | Windows／macOS／Linux／Android | 跨平台 | 僅 Windows | 跨平台 |

簡單說：要「讀圖、算量、比版本」選 Maiyulao CAD；要「讓 Agent 操作 AutoCAD 畫圖」選 cad-mcp；已經有 Python 流程、圖檔多是 DXF 的，ezdxf 仍是最成熟的選擇。

## 注意事項

- **版本跳得非常快**：repo 12 月 9 日凌晨才公開，第一個 commit 就是 v6.3.1，同一天內發到 v8.0.2；`main` 分支的 CHANGELOG 與 Cargo.toml 已寫 9.0.0，但 Releases 還停在 8.0.2。README 也有一處寫「15 個 MCP 工具」，和 SKILL.md 的「core 預設 7 個」不一致。工具名稱和參數之後可能還會變，寫進自動化流程前請釘住版本。
- **效能數字都是作者自測**：README 的「901 張圖全過」「比舊流程快 8.7 倍」沒有第三方重現，我也沒有在本機實際跑過。先拿一兩張自己的圖跑 `inspect`，再拿原始軟體對一次數字。
- **PyPI 與 npm 尚未上架**：README 寫了 `pip install maiyulao-cad` 和 `npm install -g maiyulao-cad`，但截至撰文時兩邊都查不到這個套件，請用 Releases 或從 GitHub 原始碼安裝。另外，DWG 解析依賴的 [acadrust](https://github.com/hakanaktt/acadrust) 是 MPL-2.0，要把它包進商用產品時記得一起看授權。

## 今日收穫

之前以為讓 Agent 看工程圖，只能二選一：截圖給視覺模型，或叫它遠端操作 AutoCAD。Maiyulao CAD 走第三條路，把 DWG 直接解析成可以查詢的幾何資料，Agent 問的是「這個範圍內有哪些實體、面積多少」，答案能回溯到圖檔裡的座標。只要格式解析得夠完整，MCP 工具就能把一個封閉的產業檔案格式，變成 Agent 可以驗算的資料來源。

## 參考資料

- [daugf2527/maiyulao-cad — GitHub（README、LICENSE）](https://github.com/daugf2527/maiyulao-cad)
- [maiyulao-cad Releases（v8.0.2 與各平台執行檔、SHA256SUMS）](https://github.com/daugf2527/maiyulao-cad/releases/tag/v8.0.2)
- [maiyulao-cad CHANGELOG（v6.3 到 9.0.0 的變更紀錄）](https://github.com/daugf2527/maiyulao-cad/blob/main/CHANGELOG.md)
- [maiyulao-cad skills/maiyulao-cad/SKILL.md（MCP profile 與工具清單）](https://github.com/daugf2527/maiyulao-cad/blob/main/skills/maiyulao-cad/SKILL.md)
- [hakanaktt/acadrust — GitHub（Rust DWG／DXF 解析函式庫，MPL-2.0）](https://github.com/hakanaktt/acadrust)
- [ezdxf 文件：ODA File Converter add-on（DWG 轉 DXF）](https://ezdxf.readthedocs.io/en/stable/addons/odafc.html)
- [PKU-l/cad-mcp — GitHub（透過 AutoCAD 2025 外掛讀寫圖紙的 MCP server）](https://github.com/PKU-l/cad-mcp)
- [maiyulao-cad — Glama MCP server 目錄](https://glama.ai/mcp/servers/daugf2527/maiyulao-cad)
- [MCP 規格：Tools（2025-06-18）](https://modelcontextprotocol.io/specification/2025-06-18/server/tools)

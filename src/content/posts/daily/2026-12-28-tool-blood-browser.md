---
title: "工具推薦｜Blood Browser — 不含 Chromium、一個 26 MB 檔案的 headless 瀏覽器，內建 MCP server"
date: 2026-12-28
category: daily
type: digest
tags: [ai-agent, tool, daily, mcp-server]
lang: zh-TW
description: "Blood Browser 是 Context.dev 用 Blood 語言從頭寫的 headless 瀏覽器，MIT 授權，一個 26 MB 執行檔，可接 Playwright、Puppeteer、Selenium，也內建 MCP server；效能數字是廠商自己量的，本篇只讀 README，沒有實際執行"
tldr: "Blood Browser 是不含 Chromium 的 headless 瀏覽器，單一 26 MB 檔案，能輸出 HTML、Markdown、截圖與 PDF，也能當 MCP server 給 Claude Code 用。安裝：npx -y @context-dot-dev/blood-browser html example.com。效能數字是廠商自測，專案自述未經資安審計，本篇只讀 README，沒有實際執行。"
series:
  name: "AI Tool of the Day"
  order: 112
---

> :globe: [English version](/posts/daily/2026-12-28-tool-blood-browser-en)

## 工具資訊

| 項目 | 值 |
|---|---|
| 名稱 | Blood Browser（context-dot-dev/blood-browser） |
| 類型 | CLI／headless 瀏覽器（附 MCP server、CDP 與 WebDriver 伺服器） |
| GitHub | [context-dot-dev/blood-browser](https://github.com/context-dot-dev/blood-browser) |
| Stars | 約 2,100（explainx 在 2026-12-27 讀到的數字；我抓到的 GitHub 頁面文字沒有星數，未用 API 另行確認） |
| 語言 | Blood（作者稱為早期 pre-alpha 的語言，不是 TypeScript 或 Rust） |
| 授權 | MIT（依 README 與 LICENSE 連結標示；字型等第三方檔案另有各自條款） |
| 安裝 | `npx -y @context-dot-dev/blood-browser html example.com` |

## 解決什麼問題

你讓 Agent 讀網頁，背後通常是一個 headless Chromium。它要下載、要吃記憶體，爬幾百頁就是一個 GB 級的行程；在小容器、CI 或同時跑很多 Agent 的機器上，這筆開銷很明顯。

Blood Browser 的做法是不用 Chromium。依 README 與專案網站的說法，HTML、CSS、排版、文字、繪製與 JavaScript 都是 Context.dev 用 Blood 語言自己寫的，編譯成一個 26 MB 的原生執行檔，沒有其他瀏覽器被連結或啟動。它會先跑完頁面的 JavaScript，再交出 HTML、Markdown、連結、截圖、PDF，或用 CSS selector 抽出的 JSON。

適合場景：大量爬取、要在資源很小的環境給 Agent 一個「看網頁」的工具，以及想保留現有 Playwright、Puppeteer、Selenium 腳本、只換瀏覽器後端的人。不適合：要播影音、要通過反爬蟲，或要處理很重的網頁應用。

## 快速上手

### 安裝

```bash
# 有 Node 就不用安裝任何東西
npx -y @context-dot-dev/blood-browser html example.com

# Linux（x64 需 AVX2，或 Arm64）與 Apple silicon Mac 的安裝器
# 管道安裝器先讀過腳本再執行
curl -fsSL https://raw.githubusercontent.com/context-dot-dev/blood-browser/main/install.sh | sh
```

README 另外列了 Docker 映像（`ghcr.io/context-dot-dev/blood-browser`）與實驗性的 Windows x64 版；Windows 完整 CLI 建議用 WSL 或 Docker，Intel Mac 用 Docker。

### 基本用法

```bash
blood-browser markdown example.com                      # 乾淨的 Markdown，適合直接放進 prompt
blood-browser links example.com                         # 列出連結
blood-browser extract example.com --spec '{"about":"p"}'  # 用 CSS selector 抽資料
blood-browser screenshot example.com --full-page -o page.png
```

給 Claude Code 或 Codex 當 MCP server，README 的指令是：

```bash
claude mcp add blood-browser -- "$(command -v blood-browser)" mcp
codex mcp add blood-browser -- "$(command -v blood-browser)" mcp
```

### 進階用法

保留現有腳本，只改連線那一行：

```js
// 先啟動：blood-browser serve --cdp
import { chromium } from 'playwright-core';

const browser = await chromium.connectOverCDP('http://127.0.0.1:9222');
const page = await browser.newPage();
await page.goto('https://example.com');
console.log(await page.title());
await browser.close();
```

Puppeteer 同樣用 `serve --cdp`，Selenium 用 `serve --webdriver`。

## 與現有工具的比較

下表依 README 整理，不是我實測；效能欄位是 Context.dev 自己對 `chrome-headless-shell` 151 量的結果。

| | Blood Browser | headless Chromium |
|---|---|---|
| 檔案大小 | 26 MB | 273 MB |
| 爬 933 頁的記憶體 | 29 MB | 1,011 MB |
| 爬 933 頁的時間 | 3.8 秒 | 14.5 秒 |
| 跑 100 次 Puppeteer 腳本 | 0.58 秒 | 4.4 秒 |
| Playwright／Puppeteer／Selenium | 可（CDP 與 WebDriver） | 原生 |
| 影音播放 | 不支援 | 支援 |
| 資安審計 | 沒有 | 長期被大量檢視 |

README 自己寫明：差距在輕量頁面最大，重的網站會縮小，有些情況 Chrome 反而比較快。

## 注意事項

- **沒有資安審計**：README 要你別在放了機密的機器上開不信任的頁面。它所用語言的 README 也寫到密碼學與 TLS 未經審計；Show HN 上有人問 TLS 怎麼處理，我讀到時還沒有回覆。拿它抓任意網頁前先想清楚。
- **CDP 連接埠不要對外**：`serve` 預設聽 9222，Docker 範例要設 `BLOOD_BROWSER_TOKEN`，README 明說自己挑 token、別把這個埠開到網際網路。沒有 token 的 CDP 等於把瀏覽器交給任何連得到的人。
- **相容性要先看清單**：支援 Playwright 不等於每個功能都能用，README 另有「What works and what doesn't」與「How close it gets to Chrome」兩份文件；測版面、字型或 CSS 邊角案例的測試最可能出現差異。
- **擋機器人的網站照擋**：README 說它用自己的名字、不偽裝，被擋的網站它也進不去。
- **專案很新、語言更新**：Blood 語言 README 自稱 pre-alpha、1.0 前不保證向後相容。
- **本篇未實測**：以上來自 README 與 explainx 的報導，我沒有執行過，效能數字也沒有重跑。

## 今日收穫

我原本以為「給 Agent 一個瀏覽器」就等於「啟動一個 Chromium」，成本是固定的。Blood Browser 的重點不是它比較快，而是把瀏覽器本身當成可以重寫的元件：只要它講 CDP 與 MCP，Agent 與腳本就不必知道背後是誰。代價是你換成了一個沒被審計、相容性要自己驗證的引擎。

## 參考資料

- [GitHub：context-dot-dev/blood-browser（README：安裝、指令、整合、效能、限制、授權）](https://github.com/context-dot-dev/blood-browser)
- [explainx：Blood Browser 介紹（星數、Show HN 討論、安全性疑慮）](https://explainx.ai/blog/blood-browser-context-dev-26mb-headless-browser-no-chromium-december-2026)
- [GitHub：anomalyco/blood（Blood 語言 README，早期 pre-alpha 說明）](https://github.com/anomalyco/blood)
- [本站：工具推薦 Sidehands（2026-12-24）](/posts/daily/2026-12-24-tool-sidehands)

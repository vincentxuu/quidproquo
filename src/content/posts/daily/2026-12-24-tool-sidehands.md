---
title: "工具推薦｜Sidehands — 讓 Agent 在背景操作 Windows 應用程式、不搶你的滑鼠與鍵盤"
date: 2026-12-24
category: daily
type: digest
tags: [ai-agent, tool, daily, mcp-server]
lang: zh-TW
description: "Sidehands 是 MIT 授權的 Windows MCP server，讓 Agent 在隱藏桌面或你的視窗後面點擊、打字，不移動滑鼠也不搶焦點；專案才一天、3 顆星，我只讀過 README、沒有實際執行"
tldr: "Sidehands 是 Windows 專用的 MCP server，讓 Agent 在隱藏桌面上操作應用程式，不會動到你的滑鼠、鍵盤與焦點。安裝：pip install https://github.com/vanhbakaa/sidehands/archive/refs/heads/main.zip 後執行 sidehands install。專案才一天、3 顆星，本篇只讀了 README，沒有實際執行。"
series:
  name: "AI Tool of the Day"
  order: 111
---

> :globe: [English version](/posts/daily/2026-12-24-tool-sidehands-en)

## 工具資訊

| 項目 | 值 |
|---|---|
| 名稱 | Sidehands（vanhbakaa/sidehands） |
| 類型 | MCP server（附本機 viewer 與 CLI） |
| GitHub | [vanhbakaa/sidehands](https://github.com/vanhbakaa/sidehands) |
| Stars | 3（2026-12-23 建立，上線第二天） |
| 語言 | Python 3.10 以上（依 README 的徽章與需求段） |
| 授權 | MIT（依 README 與 LICENSE 頁面標示；本次無法用 GitHub API 另行確認） |
| 平台 | Windows 10 / 11 |
| 安裝 | `pip install https://github.com/vanhbakaa/sidehands/archive/refs/heads/main.zip` 後執行 `sidehands install` |

## 解決什麼問題

你請 Agent 幫忙操作桌面應用程式，它一動手，你的滑鼠就被搶走、視窗被拉到最前面，你只能坐著等它做完。想在同一台電腦上繼續工作，幾乎不可能。

Sidehands 的做法是讓 Agent 不碰你的輸入裝置。依 README 的說明，它透過 Windows 的 UI Automation 讀取視窗內容，直接把點擊與按鍵送進目標視窗，並說明程式碼不呼叫 `SendInput`、`SetCursorPos`、`SetForegroundWindow`，專案裡有測試守住這點。應用程式預設跑在獨立的隱藏桌面（room），也可以開在你自己的桌面但壓在其他視窗後面，或在你平常用的 Chrome、Edge、Brave 開新視窗，直接帶著已登入的帳號。

適合場景：沒有 API 的老舊桌面軟體、需要登入帳號的網頁操作，以及想讓 Agent 在背景跑、自己照常工作的人。

## 快速上手

### 安裝

```bash
# 需要 Windows 10/11 與 Python 3.10+
pip install https://github.com/vanhbakaa/sidehands/archive/refs/heads/main.zip

# 把 MCP server 與 slash commands 加進偵測到的用戶端
# （Claude Code、Codex、Claude Desktop、Cursor、VS Code）
sidehands install
```

只想裝在單一用戶端，可以在後面加名字，例如 `sidehands install cursor`；裝完要重啟用戶端。Claude Code 也可以手動加：

```bash
claude mcp add --scope user sidehands -- sidehands mcp
```

### 基本用法

裝好之後，直接對 Agent 說：

> Use Sidehands to open Character Map and find the code of the « symbol.

Agent 會用到五個工具：`look`（列出或讀取視窗）、`open`（開啟應用程式或網頁）、`act`（一次最多 40 個步驟）、`close`、`team`（跟其他 Agent 協調、向你要權限）。按名稱指定按鈕，一件工作常常一次呼叫就完成。README 的範例是用計算機算 5 + 3：

```json
{
  "app": "Calculator",
  "steps": [
    { "do": "click", "name": "Five" },
    { "do": "click", "name": "Plus" },
    { "do": "click", "name": "Three" },
    { "do": "click", "name": "Equals" }
  ]
}
```

### 進階用法

```bash
# 開啟 viewer：即時看 Agent 在做什麼、暫停、接手操作、回答權限請求
sidehands watch

# 不經 MCP 用戶端，直接呼叫工具測試
sidehands call look "{}"
```

`open` 的 `where` 參數決定程式跑在哪：`room`（預設，隱藏桌面）、`desktop`（你的桌面，在視窗後面）、`chrome`（你自己的瀏覽器新視窗）。想從手機看 viewer，可以用 `sidehands remote` 開遠端存取，預設走 Cloudflare quick tunnel，需要 `cloudflared`。

## 與現有工具的比較

下表依各專案的定位整理，不是實測；Sidehands 的資料來自它的 README：

| | Sidehands | 一般電腦操作類 MCP（截圖加座標點擊） | 瀏覽器自動化（Playwright 等） |
|---|---|---|---|
| 搶不搶你的滑鼠與焦點 | 不搶（README 說明） | 通常會用真實輸入 | 不搶，但只限瀏覽器 |
| 操作對象 | 任何有 UI Automation 的 Windows 應用程式 | 螢幕上看得到的任何東西 | 網頁 |
| 讀畫面的方式 | UI 元素加圖片，每步後回報變化 | 以截圖為主 | DOM |
| 使用你已登入的帳號 | 可，開在你的 Chrome／Edge／Brave | 看實作 | 需要另外處理 profile |
| 平台 | 只有 Windows | 多半跨平台 | 跨平台 |

## 注意事項

- **隱藏桌面不是沙盒**：README 明說，隱藏桌面上的程式用你的 Windows 帳號執行，碰得到你的檔案。只派你本來就放心交給它的工作。
- **遠端存取等於交出遙控權**：從手機登入的裝置能做 Agent 能做的一切，登入碼要當密碼；quick tunnel 由 Cloudflare 轉送，README 坦承它技術上讀得到流量。遠端預設關閉，要在電腦前手動開。
- **使用你的瀏覽器就是使用你的帳號**：開在自己的 Chrome 時，Agent 能用你的登入狀態開任何網站。第一次會問你，同意後就一直有效，要收回得刪掉 `%USERPROFILE%\.sidehands\own-browser`。
- **有明列的限制**：Microsoft Store 應用程式跑不了隱藏桌面；以系統管理員身分執行的程式 Windows 會擋輸入；有些程式只認真實滑鼠，Store 版小畫家的拖曳就不行；沒有改變畫面的點擊（例如存檔）可能被誤報成「沒有變化」。
- **遊戲反作弊**：README 警告 Vanguard、ACE 等反作弊系統可能把它當成作弊而封號，作者沒測過也沒做任何隱藏。
- **專案才一天**：2026-12-23 才建立，沒有穩定性紀錄，README 的效能數字（單次點擊中位數 200 毫秒）是作者自己量的，我沒有驗證。
- **本篇未實測**：以上全部來自 README，我沒有在 Windows 上執行過。

## 今日收穫

我以前把「讓 Agent 用電腦」想成只有兩條路：Agent 接管整台機器，或是只能用有 API 的服務。Sidehands 指出第三條路：Agent 不搶輸入裝置，在背景桌面自己工作，人類像看監視器一樣旁觀、隨時接手。這讓 Agent 操作桌面軟體的限制，從「會不會用」變成「你敢授權到哪裡」。

## 參考資料

- [GitHub：vanhbakaa/sidehands（README：功能、安裝、工具、安全性、限制、授權）](https://github.com/vanhbakaa/sidehands)
- [GitHub：sidehands 的 LICENSE 檔（MIT）](https://github.com/vanhbakaa/sidehands/blob/main/LICENSE)
- [本站：工具推薦 MCPXray（2026-12-22）](/posts/daily/2026-12-22-tool-mcpxray)

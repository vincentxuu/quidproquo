---
title: "工具推薦｜Omega — 今天開源的常駐型多 agent 框架，process 不死、目標不忘"
date: 2026-12-10
category: daily
type: digest
tags: [ai-agent, tool, daily, sdk]
lang: zh-TW
description: "Future AGI 今天在 GitHub 公開 Omega：TypeScript + Python 的常駐型多 agent 框架，agent 由目標驅動、跨 crash 持續運行，內建記憶層、400 個連接器與 MCP 路由、33 家模型供應商，Apache-2.0 授權；注意它今天才上線，14 顆星，所有效能數字都是官方宣稱、尚未獨立驗證"
tldr: "Omega 是 Future AGI 今天開源的常駐型 agent 框架：你給目標和預算，它自己拆任務、派專精 agent、跨 crash 繼續跑，內建 Omega Memory 與虛擬 MCP 路由。安裝一行指令裝 CLI 後打 omega chat 即可（有 echo backend 可零金鑰試跑）；Apache-2.0。全部亮眼數字（ -82% prompt tokens、 benchmark 第一名）都是官方自述，尚未獨立驗證，先在沙箱試。"
series:
  name: "AI Tool of the Day"
  order: 104
---

> :globe: [English version](/posts/daily/2026-12-10-tool-omega-agent-framework-en)

## 工具資訊

| 項目 | 值 |
|---|---|
| 名稱 | Omega（future-agi/omega） |
| 類型 | Agent 框架（TypeScript + Python SDK） |
| GitHub | [future-agi/omega](https://github.com/future-agi/omega) |
| Stars | 14（上線第一天，2026-12-10 公開） |
| 語言 | TypeScript、Python |
| 授權 | Apache-2.0 |
| 安裝 | `curl -fsSL https://raw.githubusercontent.com/future-agi/omega/main/scripts/install-remote.sh \| sh -s -- --github` |

## 解決什麼問題

你可能遇過這種事：agent 跑到一半 process 被殺、session 斷掉，前面幾小時的工作全沒了；或者你要的根本不是「一問一答」，而是「給它一個目標，讓它在接下來幾天自己推進，手動的時候才來找我」。現行多數 agent 框架是為單輪對話設計的——你 prompt、它回答、process 結束。長時間、多角色、會被中斷的任務（例如一支常駐的維運小隊、一個跑跨日研究的團隊）不在它們的假設範圍裡。

Omega 的定位就是反過來：目標驅動、常駐運行。它把任務分解成平行軌道、委派給專精角色、遇到阻礙自己調整，靠 durable workflow 與租約（tenant lease）跨 crash 存活；事件來源是 webhook、Slack／WhatsApp 訊息、排程和「睡覺時」的記憶整理（dreaming），不是等你下指令才醒。團隊協作內建共享預算、即時插手（live steering）與結構化辯論機制。

記憶是它另一塊招牌：Omega Memory 宣稱 30 種可插拔儲存、1,000 萬 token 以上的 horizon、零向量資料庫（opt-in 的 BAR-Mem 重建式取回）。工具面宣稱 400 個開源連接器加一個虛擬 MCP router（官方稱 prompt tokens 減少 82.04%），模型供應商 33 家，執行環境含隔離的 Docker／瀏覽器／桌面沙箱。

## 快速上手

### 安裝

```bash
# 官方一行安裝（從 GitHub Releases 下載，SHA-256 驗證，會自動更新到 ~/.local/bin/omega）
curl -fsSL https://raw.githubusercontent.com/future-agi/omega/main/scripts/install-remote.sh | sh -s -- --github

# 或者用原始碼建置（需要 Node >= 22.18）
git clone https://github.com/future-agi/omega.git && cd omega && pnpm install && pnpm build
```

npm 套件（`@future-agi/omega`）官方說正在發布中，今天先用上面的安裝方式。

### 基本用法

```bash
# 零金鑰試跑：echo backend 不呼叫任何模型，先確認 CLI 本身能動
echo "hello there" | omega chat --backend echo --json

# 接上真的模型後，互動式 TUI：
omega chat
```

專案附的範例（README 的 hero demo）是一支常駐 SRE 小隊：三個 agent（SRE、Reviewer、Developer）並行調查一次結帳中斷，自動增派專精小隊追查，最後在同一份預算內交付根因——demo 用腳本演員頂替模型，但多 agent 編排、委派與預算引擎是真實程式碼。

### 進階用法（選填）

```bash
# Docker 全栈：server :4100、視覺化 Studio :4110
docker compose up --build -d
docker compose exec omega-studio cat /data/serve-token   # Studio 的 bearer token
```

## 與現有工具的比較

| | Omega | LangGraph | CrewAI |
|---|---|---|---|
| 執行模型 | 常駐、目標驅動、跨 crash 續跑 | 圖狀狀態機、checkpoint 續跑 | 角色制團隊、任務流程 |
| 記憶 | 內建 Omega Memory（多儲存可插拔） | 外接或自建 store | 外接或自建 |
| 工具接入 | 400 連接器 + 虛擬 MCP router | MCP／工具函式自組 | 工具自組 |
| 語言 | TypeScript + Python SDK | Python | Python |

差異不在誰的 agent 比較聰明，在假設不同：LangGraph 的強項是把流程畫成可控的圖，Omega 的賭注是「agent 會自己延長工時，你的框架要先活得久」。對需要跨日運行的任務（常駐巡檢、跨日研究），後者是對的問題；對一步步可稽核的工作流，前者仍然更務實。

## 注意事項

- **今天才上線**：repo 建立於 2026-12-10，14 顆星、5 個 fork，README 裡所有數字（memory horizon、-82.04% prompt tokens、20 組 benchmark 套件 14 個第一名）都是官方宣稱；README 自己也揭露 benchmark 原始 artifacts 未進 repo、記憶第一名需要 opt-in 參數（`reconstructive: true`，預設關閉）。先在沙箱裡用 echo backend 和小任務實測，再談導入。
- **攻擊面自備**：一個會自己執行工具、還能被 webhook 和訊息喚醒的常駐 agent，權限設計比一般 CLI 嚴格得多；它的沙箱（Docker、唯讀根目錄沙箱）要真的啟用，不要用它連生產環境的金鑰先試。
- **安裝腳本風險**：一行 `curl | sh` 安裝目前是最快路徑，但這支腳本今天才公開，先讀過 `scripts/install-remote.sh` 再跑，或走原始碼建置。

## 今日收穫

我以前評估 agent 框架先看「哪個迴圈比較聰明」，這支把評估軸換成「哪個框架活得比較久」：process 會不會死、狀態能不能跨 crash、任務能不能被事件喚醒。當工作時間尺度從分鐘拉到天，框架的差異就從模型能力變成生存能力——這是我今天才把順序排對的一課。

## 參考資料

- [GitHub：future-agi/omega（README，含 60 秒快速上手與架構說明）](https://github.com/future-agi/omega)
- [GitHub：future-agi/omega releases（安裝腳本與版本）](https://github.com/future-agi/omega/releases)
- [GitHub API：future-agi/omega repo metadata（建立日期、Stars、授權）](https://api.github.com/repos/future-agi/omega)

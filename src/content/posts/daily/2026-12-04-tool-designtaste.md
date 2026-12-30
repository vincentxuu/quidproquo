---
title: "工具推薦｜DesignTaste — 讓 Agent 做設計前先看真實網站，不要憑形容詞亂猜"
date: 2026-12-04
category: daily
type: digest
tags: [ai-agent, tool, daily, mcp-server]
lang: zh-TW
description: "DesignTaste 是一個零認證的開源 MCP server，收錄 274+ 個精選網站當視覺參考，讓 Cursor、Claude Code 等 agent 在生成介面前先查真實案例，而不是只靠 prompt 裡的形容詞"
tldr: "DesignTaste 是一個開源、零認證的 MCP server，收錄 274+ 個精選網站當視覺參考。安裝：把 https://designtaste.wtf/api/mcp/ 加進 MCP 設定即可，不用帳號不用 API key。解決了 agent 做介面設計時只能照著「乾淨、現代」這類形容詞亂猜，做出千篇一律的 SaaS 樣板的問題。"
series:
  name: "AI Tool of the Day"
  order: 98
---

> :globe: [English version](/posts/daily/2026-12-04-tool-designtaste-en)


## 工具資訊

| 項目 | 值 |
|---|---|
| 名稱 | DesignTaste |
| 類型 | MCP server |
| GitHub | [ethanplusai/designtaste](https://github.com/ethanplusai/designtaste) |
| Stars | 23（上線約一天） |
| 語言 | JavaScript |
| 授權 | MIT |
| 安裝 | 直接連遠端 MCP：`https://designtaste.wtf/api/mcp/`（免帳號、免 API key） |

## 解決什麼問題

你是否遇過這種狀況：請 agent 「做一個簡潔、現代感的 landing page」，結果十次有九次長得像同一套 SaaS 樣板——置中標題、漸層按鈕、三欄 feature card。問題不在模型寫不出 CSS，而在於「簡潔」「現代」這類形容詞本身資訊量太低，agent 沒有具體的視覺參考可以對齊，只能回退到訓練資料裡最常見的套路。

DesignTaste 把這個問題換成「給 agent 看真的網站，不要只給形容詞」。它維護一個 274+ 個人工篩選的網站資料庫，分成 8 個類別，每個網站都有編輯寫的筆記（哪裡做得好、適合什麼情境），再用一個不需要帳號、不需要 API key 的 Streamable HTTP MCP server 把整個資料庫開放給 agent 查詢。Agent 可以搜尋「暗色系的開發者工具 landing page」、檢視某個網站的縮圖和筆記、找視覺風格相近的其他案例，甚至直接收到縮圖的 MCP image block 當視覺輸入，而不是只讀到一段文字描述。

適合場景：讓 agent 生成或重新設計介面前先抓幾個同類型的真實案例當參照；團隊內用「收藏清單」（`dt_xxxxxxxx` 短 ID）把挑好的 3–6 個網站變成一份可分享的 moodboard，交給設計師或下一個 agent session 當視覺方向。

## 快速上手

### 安裝

不需要 clone 任何東西，直接把遠端 MCP 加進設定：

```bash
# Claude Code CLI
claude mcp add --transport http designtaste https://designtaste.wtf/api/mcp/

# Codex CLI
codex mcp add designtaste --url https://designtaste.wtf/api/mcp/
```

Cursor / Claude Desktop / Windsurf 用 JSON 設定：

```json
{
  "mcpServers": {
    "designtaste": {
      "url": "https://designtaste.wtf/api/mcp/"
    }
  }
}
```

要自己跑本機版（例如要改程式或做離線測試）才需要 clone：

```bash
git clone https://github.com/ethanplusai/designtaste.git
cd designtaste
npm ci --ignore-scripts
npm run dev   # 開 http://127.0.0.1:4382
```

### 基本用法

連上之後直接在 prompt 裡要求 agent 查詢：

```
用 DesignTaste 搜尋「暗色系、排版乾淨」的開發者工具 landing page，
挑 3 個出來，說明它們在排版與留白上做對了什麼，再照這個方向寫這頁的 CSS。
```

Agent 背後呼叫的是 `search_sites`（依關鍵字／類別／標籤篩選）和 `get_site`（讀某個網站的編輯筆記，可選擇連縮圖一起回傳）。

### 進階用法：把挑好的參考做成可分享的 moodboard

在 [designtaste.wtf](https://designtaste.wtf) 上對 3–6 個網站按愛心收藏，點「Create share ID」拿到一個短 ID，之後任何 agent session 都能直接引用：

```
用我的 DesignTaste 收藏清單 dt_k8x4m2p9 當這個首頁的視覺方向。
```

Agent 呼叫 `get_saved_list` 把整份清單（含縮圖）讀回來；也可以反過來讓 agent 自己呼叫 `create_saved_list`，從搜尋結果組一份清單交給你用瀏覽器確認。

## 與現有工具的比較

| | DesignTaste MCP | 只在 prompt 裡寫形容詞 | 自己截圖貼給 agent | Mobbin / Figma 社群（無 MCP） |
|---|---|---|---|---|
| Agent 能直接查詢、不用人工轉貼 | ✓ | — | ✗ | ✗ |
| 附編輯筆記（為什麼值得參考） | ✓ | ✗ | ✗ | 少見 |
| 免帳號、免 API key | ✓ | ✓ | ✓ | ✗（多數要登入） |
| 可分享的清單／moodboard | ✓（`dt_...` 短 ID） | ✗ | 手動傳檔 | 部分支援 |
| 開源、可自架 | ✓ | — | — | ✗ |

## 注意事項

- **還很新**：上線約一天、23 顆星，資料庫規模（274+ 網站）和涵蓋類別仍在成長，暫時別指望它涵蓋所有設計風格或產業。
- **資料庫內容是別人的著作**：README 明確寫「網站設計、截圖、名稱、商標所有權仍歸原作者」，DesignTaste 只做索引與筆記，commercial 用途前自己評估一下著作權邊界。
- **`submit_site` 這個寫入工具要注意權限**：任何人（包含 agent）都能把網址送進審核佇列，雖然官方說有 rate limit 與 URL 驗證（阻擋私網位址與跳轉），但給 agent 自動呼叫前還是建議先確認意圖。
- 自架版本如果要開放多機共用的收藏清單／全域熱門排序，需要額外接 Upstash Redis；純個人使用、只靠遠端 MCP 的話完全不用管這塊。

## 今日收穫

以前以為「讓 agent 做出有設計感的介面」只能靠堆更長、更精確的形容詞 prompt，但形容詞終究是對模型訓練資料裡的平均值求近似。DesignTaste 的思路是反過來：不要描述「好設計長什麼樣子」，直接把真實案例連同為什麼好的筆記一起餵給 agent，讓它對齊具體的參考，而不是對齊語言本身的模糊性。

## 參考資料

- [ethanplusai/designtaste — GitHub](https://github.com/ethanplusai/designtaste)
- [DesignTaste Open MCP 說明頁](https://designtaste.wtf/mcp/)
- [DesignTaste 首頁](https://designtaste.wtf/)

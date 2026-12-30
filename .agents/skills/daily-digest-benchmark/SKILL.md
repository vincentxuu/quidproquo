---
name: daily-digest-benchmark
description: "Routine E: event-driven benchmark leaderboard shift detection for quidproquo.cc/daily. No ranking changes = no output."
---

# daily-digest-benchmark

偵測 AI Agent 相關 Benchmark 排行榜的顯著變動。事件驅動——沒有排名變動就不產出任何檔案。

---

## 執行流程

```bash
# Step 1: 準備
git checkout main
git pull origin main
TODAY=$(TZ=Asia/Taipei date +%Y-%m-%d)

# Step 2: 讀 watchlist 的 benchmarks 清單
cat src/data/agent-watchlist.json | jq '.benchmarks[]'

# Step 3: 執行「搜尋方法」偵測排名變動
# Step 4: 判斷：若無顯著變動 → 輸出「今日無 Benchmark 異動」&& exit 0
# Step 5: 對有變動的 benchmark 執行「詳情抓取」
# Step 6: 依「輸出格式」撰寫異動報告
# Step 7: 提交（依 daily-digest-common 共用尾聲）
# 見 .agents/skills/daily-digest-common/SKILL.md
# E0: 圖解（依 diagram skill 逐節判斷、補 0–3 張圖；雙語版兩版都放）
# E1: 產英文版（invoke post-translate）
# E2: 修 check:references WARN
# E3: 寫當日 routine 紀錄 .work/daily-log/${TODAY}/<skill>.md（不碰 progress.txt）
# E4: targeted verify（check:references + check:lang-parity + check:tw + check:series-order + diagram-preview）
# E5: git add / commit / push
```

---

## 搜尋工具優先順序

公開網頁優先用 Groundlane：`web_search` 搜尋／發現、`web_fetch` 抓已知 URL；有結構化 API 的來源（arxiv API、GitHub `gh` CLI）直接呼叫，不走搜尋工具。Groundlane 失效（未掛載、401、逾時、配額用完）不是 blocker：依序把整條 fallback 鏈走完（Groundlane 直接 HTTP → Keenable keyless → You.com keyless → Exa／Tavily／linkup／jina／firecrawl → 內建 `WebFetch`），照常產出並記 `toolDegradation`；整條都失敗才登錄 escalation-queue。`stealth_fetch`、`web-fetch/fetch_page` 已退役，不准用。端點、限速、判斷方式等完整規則見 `.agents/skills/daily-digest-common/SKILL.md#搜尋工具-fallback-鏈`。

---



## 搜尋方法

### Step 3a：抓取排行榜資料（結構化／交叉驗證優先）

因多數排行榜官網為前端 JS 渲染、有 bot challenge 或超過 Groundlane 單次輸出上限，不再將官網頁面視為唯一主要入口；改依以下實際可驗證的資料源順序執行（2026-12-21 依 Q-023 決議更新）：

| 優先級 | Benchmark | 快照欄位 | 主要抓取方式 | 備註／停用說明 |
|---|---|---|---|---|
| **P1** | SWE-bench Verified | `swebench_verified_top5` | Bash `curl` 直連 `https://raw.githubusercontent.com/SWE-bench/swe-bench.github.io/master/data/leaderboards.json`（本地解析 `Verified` 子榜） | `swebench.com` 為 JS 渲染且走 Groundlane 會撞輸出上限；GitHub commits API 需 repo scope，改以內容逐位元比對是否更新。 |
| **P1** | Arena（Agent／Coding Index／Code Arena WebDev） | `lmsys_agent_top5`、`arena_coding_index_top5`、`code_arena_webdev_top5` | Groundlane `web_search` 查 Arena 官方 X 公告＋單一鏡像站（如 `benchlm`／`benchleader`）交叉比對；備選可試 HF `datasets-server`（遇 401 即跳過） | `arena.ai`／`lmarena.ai` 常被 browser challenge 擋下；HF `datasets-server` 自 2026-11-28 起可能回 401（gated/private）。 |
| **P2** | CursorBench | `cursorbench_top5` | `web_fetch` 查 `cursor.com` 官方頁或 `benchlm` 鏡像交叉比對 | 需核對版本號（`version`）是否一致。 |
| **P2** | AA Coding Agent Index | `aa_agentic_index_top3` | `web_search` 查官方頁／官方 X 公告與鏡像交叉比對 | 舊路徑 `artificialanalysis.ai/models/capabilities/agentic` 已 404，不直接硬抓。 |

**已停用／移出每日必掃（不再重試）**：
- **MorphLLM Leaderboard**（`https://morphllm.com/leaderboard`）：原榜單頁已 404 下架，全網域有 Vercel Security Checkpoint，改版編輯頁欄位無法對應 `morphllm_top3`；快照欄位保留 `null`（deprecated）以維持 schema 相容，不每日抓取。
- **Open LLM Leaderboard**（Gradio Space）：JS 渲染外殼抓不到實值，移出每日必掃。
- **Terminal-Bench（`qaskills.sh`）**：舊連結與 Terminal-Bench 無關，已移除。

每個排行榜取得資料後，提取前 5 名（AA Coding Agent Index 為前 3 名）的模型名稱、分數與榜單日期／版本。

> 若單一來源數字無法與官方公告或第二個獨立來源核對一致，記錄於快照 `notes` 並標註「未驗證」，**不觸發發文**。

### Step 3b：用 Groundlane `web_search` 搜尋新聞信號（補充）

```
工具：Groundlane MCP → web_search
max_results: 10
published_after: "{昨天的 ISO 日期}"
provider: "auto"
```

| 查詢編號 | query | 目標 |
|---|---|---|
| Q1 | `"benchmark" "leaderboard" "new SOTA" OR "state of the art" AI agent coding 2026` | SOTA 公告 |
| Q2 | `"SWE-bench" OR "Chatbot Arena" OR "LMSYS" new result score 2026` | 具體 benchmark 結果 |

### Step 3c：比對歷史快照

讀取上次的 benchmark 快照（若存在）：

```bash
# 快照存在 src/data/daily-signals/benchmark-snapshot.json
cat src/data/daily-signals/benchmark-snapshot.json 2>/dev/null || echo "{}"
```

比對當前抓取結果與快照，找出：
- 新進入前 10 名的模型
- 前 3 名的排名變動
- 分數顯著提升（> 2 個百分點）

每次抓取後更新 `src/data/daily-signals/benchmark-snapshot.json`（保留既有欄位結構，`morphllm_top3` 維持 `null`，並於 `notes` 追加當日查核結論與來源限制）。

---

## 篩選規則

### Step 4：判斷是否有「顯著變動」

**觸發條件**（符合任一就寫報告）：
- 前 3 名有新模型進入
- 第 1 名易主
- 分數提升 > 2 個百分點（對同一模型系列）
- 新 benchmark 發佈（如 SWE-bench 出新版本）
- watchlist A1/A2 廠商的模型首次上榜

**不觸發**（跳過）：
- 分數微小波動（< 0.5 個百分點）
- 排名 10 名以外的變動
- 非 Agent 相關的 benchmark 變動（如純 NLP benchmark）
- 已報導過的同一模型同一分數
- 單一廠商自報分數（未上官方榜）或第三方聚合站彼此矛盾、無法與官方公告／至少兩個來源核對一致的數字

---

## 詳情抓取

### Step 5：取得變動的完整背景

對有變動的模型，搜尋更多背景：

```
工具：Groundlane MCP → web_search
query: "{model_name} {benchmark_name} results analysis"
max_results: 5
published_after: "{一週前的 ISO 日期}"
```

需要收集：
- 模型的 official announcement（如有）
- 社群對結果的分析和質疑
- 是否有人指出方法論問題（data contamination、eval gaming）

---

## 輸出格式

### 檔名

`src/content/posts/daily/${TODAY}-benchmark-{benchmark-slug}.md`

`{benchmark-slug}` 寫成「榜單＋主角」，讓讀者從網址就知道發生什麼事，例如 `cursorbench-4-1-neon`、`agent-arena-gpt-6-3-astra`。

多個 benchmark 同時異動時合併成一篇，檔名用最重要的一則變動（通常是第一名易主那則）命名，例如 `${TODAY}-benchmark-cursorbench-gpt-6-3-astra.md`。不要用 `multi`、`update`、`changes` 這類看不出內容的字。

### Frontmatter

```yaml
---
title: "Benchmark 異動｜{Benchmark 名稱}：{一句話變動}"
date: YYYY-MM-DD
category: daily
tags: [ai-agent, benchmark, daily, {benchmark-slug}]
lang: zh-TW
description: "一句話概述排名變動和意義"
tldr: "誰變第一 + 分數多少 + 這代表什麼"
  tldr 用純文字、1–2 句、不寫 markdown 語法；規則見 `.agents/skills/daily-digest-common/SKILL.md#tldr-欄位規則`。
series:
  name: "AI Benchmark Watch"
  order: N
---
```

### 內容結構（嚴格按以下順序）

```markdown
## 異動摘要

{2-3 句。回答：哪個 benchmark 變了？誰上來了？這代表什麼？}

## 排名變化

### {Benchmark 名稱} — {日期}

| 排名 | 模型/Agent | 分數 | 前次分數 | 變化 |
|---|---|---|---|---|
| 1 | {模型名} | {分數} | {前次} | {+/-} |
| 2 | {模型名} | {分數} | {前次} | {+/-} |
| 3 | {模型名} | {分數} | {前次} | {+/-} |
| 4 | ... | ... | ... | ... |
| 5 | ... | ... | ... | ... |

來源：[{Benchmark 官網}]({url}) · 快照日期：{TODAY}

{如有多個 benchmark 異動，重複此表}

## 分析：這次洗牌代表什麼

{3-4 段深入分析：

### 技術面
 1. 新冠軍靠什麼贏的？（模型大小？訓練方法？scaffold 設計？）
 2. 分數提升的模式是什麼？（漸進改善 vs 跳躍式突破）

### 方法論面
 3. 這個 benchmark 的結果可靠嗎？（有無 data contamination 風險？eval gaming？）
 4. 標注：自測結果 vs 獨立複現

### 產業面
 5. 對 Agent 開發者意味著什麼？（該換模型嗎？成本效益如何？）
 6. 對 watchlist 公司的競爭格局有什麼影響？}

## 今日收穫

{1-3 句認知差。}
```

---

## 完整範例

```markdown
---
title: "Benchmark 異動｜SWE-bench Verified：DeepSeek Coder V3 首次登頂，GPT-5 跌出前三"
date: 2026-08-11
category: daily
tags: [ai-agent, benchmark, daily, swe-bench, agent-coding]
lang: zh-TW
description: "DeepSeek Coder V3 以 74.1% 登頂 SWE-bench Verified，成為首個奪冠的中國模型；GPT-5 從第 2 跌到第 4"
tldr: "DeepSeek Coder V3 SWE-bench Verified 74.1%（前冠軍 Claude 4.5 Sonnet 72.3%）；這是首個非美國模型登頂 coding agent benchmark；GPT-5 從第 2 跌到第 4，被 Gemini Ultra 2 Coding 和 DeepSeek 超越"
series:
  name: "AI Benchmark Watch"
  order: 8
---

## 異動摘要

SWE-bench Verified 排行榜今天出現重大洗牌：DeepSeek Coder V3 以 74.1% 首次登頂，超越 Claude 4.5 Sonnet（72.3%）1.8 個百分點。這是 SWE-bench 創立以來首次由非美國廠商的模型拿到第一名。GPT-5 從第 2 名跌到第 4 名，被 Gemini Ultra 2 Coding 和 DeepSeek 同時超越。

## 排名變化

### SWE-bench Verified — 2026-08-11

| 排名 | 模型/Agent | 分數 | 前次分數 | 變化 |
|---|---|---|---|---|
| 1 | DeepSeek Coder V3 | 74.1% | 新上榜 | NEW |
| 2 | Claude 4.5 Sonnet | 72.3% | 72.3% (1) | ↓1 |
| 3 | Gemini Ultra 2 Coding | 72.0% | 70.5% (3) | — |
| 4 | GPT-5 | 71.8% | 71.8% (2) | ↓2 |
| 5 | Claude 4 Opus | 68.9% | 68.9% (4) | ↓1 |

來源：[swebench.com](https://www.swebench.com/) · 快照日期：2026-08-11

## 分析：這次洗牌代表什麼

### 技術面

DeepSeek Coder V3 的 74.1% 不是靠更大的模型。根據 DeepSeek 的[技術報告](https://api-docs.deepseek.com/news/coder-v3)，V3 使用了「多階段推理」架構：先用小模型做初步定位（找到相關檔案），再用大模型做精確修改。這跟 Claude Code 的 Agent 架構思路一致——模型能力只是一半，scaffold 設計是另一半。⚠️ DeepSeek 自測結果，SWE-bench 官方已啟動獨立複現。

### 方法論面

SWE-bench Verified 是目前最被信任的 coding agent benchmark——每個 task 都有人工驗證的 ground truth。但 74.1% 這個數字仍需謹慎解讀：DeepSeek 可能在 scaffold 設計上做了針對 SWE-bench 的最佳化（如特定的檔案搜尋策略），不代表在真實 codebase 有同樣的表現。

### 產業面

我認為這次最重要的訊號不是 DeepSeek 登頂，而是前 5 名的分差已經收斂到 5.2 個百分點以內（74.1% vs 68.9%）。一年前這個差距是 15+ 百分點。這意味著 coding agent 的差異化正在從「模型能力」轉向「scaffold 設計」和「開發者體驗」——你選哪個模型可能不再是最重要的決定。

## 今日收穫

之前以為 coding agent benchmark 主要反映模型的程式碼能力，但 DeepSeek 的多階段架構讓我意識到分數裡有很大一部分其實是 scaffold 的功勞。同一個模型搭不同 scaffold 可能差 10 個百分點——benchmark 排名排的不只是模型。
```

---

## 品質檢查清單（撰寫完成後逐項確認）

- [ ] 排名變化表完整（前 5 名、含前次分數和變化方向）
- [ ] 分數精確到小數（如 74.1%，不寫 74%）
- [ ] 來源有排行榜官網 URL
- [ ] 自測結果已標注
- [ ] 分析有技術面、方法論面、產業面三個層次
- [ ] benchmark-snapshot.json 已更新
- [ ] 「今日收穫」是認知差，不是摘要
- [ ] description 和 tldr 已填寫
- [ ] 文末有「## 參考資料」區段，每個事實主張附連結（`pnpm check:references` 會擋）
- [ ] Commit Epilogue 六步完成（圖解 / 英文版 / references WARN / daily-log / verify / push）— 見 `daily-digest-common`

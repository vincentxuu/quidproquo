---
title: "融資速報｜ClickHouse Series E $500M：一年內估值從 $150 億到 $250 億，賭 agent 把資料庫查詢量推高"
date: 2026-12-16
category: daily
type: digest
tags: [ai-agent, funding, daily, clickhouse, agent-platform]
lang: zh-TW
description: "ClickHouse 完成 $500M Series E，Goldman Sachs Alternatives 成長股權團隊領投，估值 $250 億；公司說 agent 讓單一任務觸發數百次查詢，客戶已超過 5,000 家"
tldr: "ClickHouse 完成 $500M Series E，由 Goldman Sachs Alternatives 的成長股權團隊領投，估值 $250 億，一月 Series D 時為 $150 億。公司主張 agent 讓每個任務產生數百次查詢，資料層會成為企業部署 AI 的瓶頸，而這輪資金主要拿去擴產品線與企業銷售。"
series:
  name: "AI Agent Funding"
  order: 189
---

> :globe: [English version](/posts/daily/2026-12-16-funding-clickhouse-en)

這筆融資的公告日是 12 月 14 日（美西時間），日報台北時間尚未收錄。

## 融資資訊

| 項目 | 值 |
|---|---|
| 公司 | ClickHouse（美國，舊金山） |
| 輪次 | Series E |
| 金額 | $500M |
| 領投 | Growth Equity at Goldman Sachs Alternatives |
| 跟投 | 新投資人 Qube Research & Technologies、Archerman Capital；既有投資人 BDT & MSD Partners、Benchmark Capital Advisors、Bessemer Venture Partners、Coatue Management、Hanabi Capital、Index Ventures、J.P. Morgan Private Capital、Lightspeed Venture Partners、20VC、T. Rowe Price Associates |
| 估值 | $250 億（2026 年 1 月 Series D $400M 時為 $150 億，約 1.7 倍） |
| 累計融資 | 未揭露 |
| 成立年份 | 來源未揭露 |
| 員工數 | 來源未揭露 |

另一則公告：Palo Alto Networks 董事長暨 CEO Nikesh Arora 加入 ClickHouse 董事會。

## 這家公司做什麼

ClickHouse 是做即時分析資料庫與資料平台的公司，現在把自己定位為「AI 時代的資料平台」。

產品線已經從分析型資料庫擴到託管 Postgres、可觀測性、資安，以及今年 1 月 Series D 之後收購的開源 LLM 可觀測性平台 Langfuse（追蹤、監控並評估 agent 表現）。公司說所有產品都跑在同一個即時引擎上，每秒可寫入數十億列、儲存 PB 級資料，在高併發下以毫秒回應查詢，並相容 Apache Iceberg 這類開放格式。

營收與客戶：5 月時公司對 TechCrunch 說年化營收 $2.5 億、客戶 4,000 家；12 月的新聞稿說客戶已超過 5,000 家，包括 Tesla、Meta、Visa、Cisco、Ramp、Lovable、Sierra。以上數字都是公司自述。

## 這筆融資的信號

### 對 Agent 生態的意義

CEO Aaron Katz 的論述是：一個 agent 任務可能觸發數百次查詢，乘上數百萬個 agent，成本會失控，所以資料層必須更便宜、更快。資金會用在研發與企業銷售，並擴大 Managed Postgres、Observability、Langfuse 與 Security 的投入。這讓 ClickHouse 同時佔住兩個位置：agent 讀寫的資料庫，以及觀察 agent 的可觀測性層。

### 投資人在賭什麼

領投的 Goldman Sachs Alternatives 成長股權團隊，Mike Reilly 的說法是資料層正成為企業部署 AI 的最大限制之一，客戶不斷把更多工作負載搬上來。這是成長期、偏後期的投資邏輯：賭一家已有規模的基礎設施公司成為 agent 時代的核心資料層，也是在為後續上市鋪路（TechCrunch 5 月的報導標題已提到 IPO 路徑）。新加入的量化基金 QRT 本身就是重度資料使用者。

### 值得觀察的數字

- 估值 $150 億 → $250 億，不到一年成長約 1.7 倍；上一輪到這一輪的資金從 $400M 增加到 $500M。
- 年化營收 5 月為 $2.5 億；以 $250 億估值粗算約 100 倍（用 5 月數字，12 月最新營收未揭露，倍數僅供參考）。
- 客戶從 4,000 家（5 月）到超過 5,000 家（12 月），約半年多出 1,000 家。

## Watchlist 狀態

ClickHouse 尚未單獨列入 watchlist，但旗下 Langfuse 已在 section B6（Agent 可觀測性 / 評估）。建議將 ClickHouse 加入 section D7（Data Analytics / BI）或 C3（向量資料庫，若要追蹤 agent 資料層），追蹤重點：Series E $500M、估值 $250 億、Langfuse 整合進度。

## 今日收穫

我之前把 ClickHouse 當成分析資料庫公司。這輪公告的賣點是 agent 帶來的查詢量，和它買下 Langfuse、做 Managed Postgres 是同一個方向：不只賣資料庫，也賣「看 agent 在做什麼」。不過 agent 查詢量暴增目前是公司的論述，新聞稿裡沒有給出可驗證的 agent 工作負載占比。

## 參考資料

- [ClickHouse 官方公告：ClickHouse raises $500 million Series E led by Goldman Sachs](https://clickhouse.com/blog/clickhouse-raises-500-million-series-e)
- [TechCrunch：ClickHouse raises $500M at $25B valuation from Goldman Sachs](https://techcrunch.com/2026/12/14/clickhouse-raises-500m-at-25b-valuation-from-goldman-sachs)
- [TechCrunch：ClickHouse triples annualized revenue to $250M, charting a path toward an IPO](https://techcrunch.com/2026/05/27/clickhouse-triples-annualized-revenue-to-250m-charting-a-path-toward-an-ipo/)

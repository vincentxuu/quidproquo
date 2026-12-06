產出模型卡《Amazon Ergo》（Amazon Frontier Model Research，2026-12-01 官方公告；condition B，官方部落格 aboutamazon.com 正式發布）：Amazon 首款開源頂級模型，1.1T/55B active MoE、1M context、$1/$3 定價，公告選擇對照開源 coding 標竿 Kimi K3.1 Pro 而非自家閉源旗艦，公開榜（DeepSWE／Terminal-Bench 4.0／Terminal-Bench Science 0.1）大多仍落後 Kimi K3.1 Pro，只在自測 held-out FMR-Bench 與 FrontierSWE v2 拿到開源第一；核心角度是速度/成本差異化（快 50%、省 10%）而非分數最高，中英雙版。

- HF API 掃描（T1–T4）本次另有兩個合格候選未寫：baidu/Unlimited-SVG（Baidu ERNIE 多模態團隊 2026-12-01 開源，3.3B MoE SVG 向量繪圖模型，無 base_model tag，7 日內原創 base model，likes 656／trendingScore 630）、inclusionAI/Ming-Image-0.2-Design（Ant Group 2026-11-25 開源，6B 設計圖生成模型，AA-Image-T2I v2.1 開源模型第一），兩者皆符合條件 A 但本次只選新聞量級最大的一則；其餘候選（Ternary-Bonsai、Inkling-2-Mini 系列衍生版、GigaChat4、ERNIE-5.5-Flash-Preview、KRAFTON Raon-1-mini）為量化重打包或既有模型卡，不觸發。
- 搜尋引擎掃描（Q1/Q2）發現的 Claude Fable 5.2、GPT-6.2、Gemini 4 系列更新均為已有模型卡或單純功能更新，非本次事件。
- 工具降級：Groundlane `web_fetch` 讀 aboutamazon.com/amazon-ergo 兩次皆因 `OUTPUT_LIMIT`（上游頁面過大）失敗，依 fallback 鏈改用 `mcp__firecrawl__firecrawl_scrape` 成功取得全文（含官方 benchmark 表與定價細節）。
- 圖解：無適合段落——唯一有完整速度/成本數據可比的只有 Ergo 與 Kimi K3.1 Pro 兩個點，不足以撐出有意義的象限圖；其餘皆為表格已清楚呈現的 benchmark 對照。
- diagram-preview 未跑：本篇無 diagram/flow-diagram 區塊，不適用。

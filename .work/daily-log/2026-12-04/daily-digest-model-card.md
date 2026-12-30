產出模型卡（中英）：Baidu Unlimited-SVG，`2026-12-04-model-baidu-unlimited-svg{,-en}.md`，series order 120。

- 候選篩選：HF trending 掃描＋搜尋引擎掃描共約 30+ 候選，多數為量化／abliterated／finetune 衍生版被第一層排除；thinkingmachines/Inkling-2-Mini、baidu/ERNIE-5.5-Flash-Preview、moonshotai/Kimi-K3.1-Pro、tencent/Hy4-flash、Amazon-FMR/Ergo、ai-sage/GigaChat4-708B-A41B 等高分項已有既存模型卡，略過。RecursiveSI/flint-v1.1（既有 Flint 的 post-train 更新，benchmark 有實質提升）判定為條件 C 衍生版但訊號偏弱，今天只寫 Unlimited-SVG 一篇。
- Unlimited-SVG 符合條件 A／B：HF 無 base_model tag、likes 1524／trendingScore 1293，且 Baidu 官方 X 帳號 2026-12-01 公告確認，多家獨立媒體（explainx.ai、AlphaSignal、OrcaRouter 中文深度檢視）交叉確認。
- 官方完全沒有發布 benchmark／技術報告／測速數據——Benchmark 表現一節沒有編造分數，改用規格數字＋明確標註「無」，並在表格上方加 warning。
- 圖解：加了一張 flow-diagram（兩段壓縮：影像→DeepEncoder→MoE 解碼器→SVG），中英版皆已過 `check:diagram-text`（0 錯誤）。`diagram-preview` 未跑：無瀏覽器（executable not found），`check:diagram-text` 已過。
- `check:tw` 抓到 2 處「對標」（A 級中國商業黑話），已改成「比較」。
- `check:references`、`check:lang-parity`、`check:series-order`（僅既有缺號 warning，與本次新檔無關）、`check:no-emoji` 全綠。

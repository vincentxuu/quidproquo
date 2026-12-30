產出 General Reasoning Relic-Y2K-20B-Chat 模型卡（中英）。

- 觸發條件 A（HF createdAt 2026-12-17、likes 351、無 base_model tag）＋ B（官方公告 gr.inc/releases/relic）；12-20 日誌留待評估的那筆。
- 其他候選：NemoChonk（已有 12-19 Mistral 5 卡）、DeepSeek-V4.1-Flash-1214（12-15 已寫）、Muse Glimmer（12-21 已寫），其餘為量化／微調衍生，跳過。
- API model ID 官方頁未列，卡內已標註；分數皆為官方自測。
- 圖解：無適合段落。
- toolDegradation：HF API 直接 curl；Groundlane web_fetch／web_search 可用（搜尋走 keenable 公開端點，其他 provider unavailable）。

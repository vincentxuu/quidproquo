# daily-digest-model-card — 2026-12-11

產出 1 篇（中英雙版，order 127）：MiniMax M4（2.74T／66B active，官方 2026-12-03 發布，條件 B）。

- 掃描：HF API trending 四類 + Groundlane web_search（Q1/Q2）。HF 上無新 base model 觸發（Qwen4、FLUNG、Nanbeige、MedGemma、Ideogram 皆已寫；其餘為量化／衍生版）。
- M4 權重尚未釋出、授權未公開，HF 欄位寫「不適用」；benchmark 全為官方自測，卡內已標註。官方部落格 benchmark 為圖片，數字取自第三方 Stack Futures 節錄，並標明。
- 淘汰：Cohere Transcribe 2（語音辨識，非 agent 主題，待觀察）、GLM-5.4（只有勝率、無分數，資料不足）、Grafana O11y-1 Flash（Qwen3.8 微調）、MopMonk（DeepSeek 微調）、Mistral Crashtral（權重 1 月才釋出）。
- toolDegradation：Groundlane 正常；web_search 內部 tavily 暫時不可用，已由 brave／keenable／exa 補上。

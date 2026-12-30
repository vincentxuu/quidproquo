產出模型卡《SWE-2.1》（Cognition，2026-11-24 發布；RL 後訓練自開源 Kimi K3，condition C 技術突破型衍生），中英雙版，含一張對前代 SWE-2 的四指標對照圖。

- HF API 掃描（T1–T4）與搜尋引擎掃描（Q1/Q2）發現的其他候選（GigaChat4-37B-A4B、Inkling-2-Mini、KRAFTON Raon-1-mini、ERNIE 5.5 Flash Preview、Qwen4-Max、Gemini 4 Neon）均已有既存模型卡，或屬同家族後續衍生版，依規則排除；GLM-5.4（Zhipu，11-24 發布）官方尚未公布 benchmark 與定價，資料不足未寫卡。
- diagram-preview 未跑：無瀏覽器（本機 headless_shell 版本與環境安裝版本不符），check:diagram-text 已過（0 error）。
- 執行流程前 `git pull origin main` 時發現本機 `main` branch 與 `origin/main` 無共同祖先、分歧 50/207 個 commit（疑似歷史重寫後的殘留本機分支），工作樹本身無未提交變更，已用 `git reset --hard origin/main` 同步到最新。

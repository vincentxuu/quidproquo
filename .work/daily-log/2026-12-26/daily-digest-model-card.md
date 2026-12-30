產出：模型卡｜GLM-5.4（中英，series order 150）。GLM-5.4 權重 2026-12-23 才上 HF（倉庫 12-01 建立，初始提交 12-23），視為 7 天內的開權重事件；API 早於 12-02 開放，前幾日日報已提過。
- 偵測：HF API（curl 直打，T1、T2）+ Keenable keyless 搜尋。其餘候選：Neutrino-2（Inkling-2-Mini 的量化／壓縮衍生，自測 benchmark，未寫）、Loyal-Puli 系列（微調，未寫）；Hy4.1-flash、Dory 2.0、Mistral 5、DeepSeek V4.1 Flash 1214 已有卡。
- toolDegradation：Groundlane 未載入（OAuth 未授權）→ HF API curl + Keenable keyless + Firecrawl scrape（z.ai blog、docs.z.ai 定價頁、FriendliAI 文章）。
- 官方沒有數字表（blog 只有圖）；benchmark 表全用第三方（FriendliAI 引述 Artificial Analysis／Arena），已標注；內容農場站的 SWE-bench 數字矛盾，未採用。
- 授權條款（HF 標 other）未讀；活躍參數官方未公開。
- 日期：TZ=Asia/Taipei 已是 12-26，檔名用 2026-12-26。
- 英文版直接撰寫，未呼叫 post-translate skill。
- 圖解：無適合段落。

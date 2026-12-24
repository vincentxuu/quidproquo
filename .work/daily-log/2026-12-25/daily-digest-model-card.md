產出：模型卡｜Tencent Hy4.1 flash（中英，series order 149）。
- 偵測：HF API（curl 直打，T1–T4）；Hy4.1-flash 為 7 天內新 base model、likes 248。其餘候選（Relic-Y2K、Dory 2.0、daughter-eim1）已有卡或非重點。
- toolDegradation：Groundlane 未載入（OAuth 未授權）→ HF API curl + Keenable keyless + WebFetch；官方站 hy.tencent.ai 回 567，改用 GitHub README 與騰訊雲開發者社區文章。
- 英文版直接撰寫，未呼叫 post-translate skill。
- 圖解：無適合段落。
- 美元定價：未見官方 USD 價，只列人民幣。

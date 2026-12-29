# daily-digest-model-card 2026-12-30

無合格事件，未產出。

掃描結果：
- HF API（T1–T4）：7 天內的新 base model 皆已有卡（Ling-3.3-flash、Hy4.1-flash、GLM-5.4、Dory 2.0、Cascade-3、Muse-Glimmer-1.5、DeepSeek-V4.1-Flash-1214、MAGI-2）。其餘為量化／uncensored／fine-tune 衍生版（排除）。
- Fermion Research Neutrino-2：base_model 為 Inkling-2-Mini（已有卡）的量化壓縮版，只有自家 release post、沒有論文，未達條件 C，繼續列為觀察。
- Sauers/daughter-eim1：OpenAI 報告附屬的小型詩歌模型權重，非新模型發佈，不寫。
- 閉源：搜尋只找到聚合站（OpenAI GPT-Ada 邀請制早期測試，無一手公告），無正式公告，不寫。

toolDegradation：Groundlane 未授權、Exa 402 無額度 → HF API 直接 curl + 內建 WebSearch。HF API 首次請求遇 429，等 95 秒後重試成功。

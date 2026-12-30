---
title: "模型卡｜MAGI-2"
date: 2026-12-29
category: daily
type: digest
tags: [ai-agent, model-release, daily, sand-ai, video-generation, model-family-magi]
lang: zh-TW
description: "Sand.ai 開源 MAGI-2 基礎模型——482B 總參數、每 token 約 27B 活躍的音視訊聯合生成 MoE，16 步取樣、免 CFG，但權重要 8 張約 240GB 的 GPU，商用另需授權"
tldr: "MAGI-2（sand-ai/MAGI-2）：482B 總參數、每 token 約 27B 活躍，一次生成影片與立體聲，開源版輸出 540p／720p、25 或 12.5 fps，16 步取樣不用 CFG。授權是 MAGI Model Community License v1.0，非商用免費、商用要另簽、禁止拿輸出訓練其他模型；推論需要 8 張約 240GB 記憶體的 GPU，多數團隊實際會走 fal 等託管 API。"
series:
  name: "AI Model Tracker"
  order: 152
glossary:
  - term: "MAGI"
    def: "Sand.ai 的音視訊生成模型家族，MAGI-2 以單一擴散 Transformer 加 Multi-Head Latent MoE 同時生成影片與聲音"
  - term: "Multi-Head Latent MoE"
    def: "把每個 token 切成多個 head、各 head 有獨立路由器與專家池的 MoE 設計，讓跨裝置通訊量不隨 top-k 增加"
---

> :globe: [English version](/posts/daily/2026-12-29-model-sand-ai-magi-2-en)

## 模型資訊

| 項目 | 值 |
|---|---|
| Model ID | HF：`sand-ai/MAGI-2`（擴散 Transformer 權重）；fal 端點 `sand-ai/magi-2/text-to-video`、`image-to-video`、`reference-to-video` |
| 廠商 | Sand.ai |
| 參數量 | HF 卡片寫 482B 總參數、每 token 約 27B 活躍；官方 launch 文章寫 480B／約 28B 活躍；預訓練資料約 4T tokens |
| Context Window | 不適用（影片生成模型；影片、音訊、文字 token 排在同一條序列） |
| Input 定價 (USD/1M tokens) | 不適用 |
| Output 定價 (USD/1M tokens) | 不適用（fal 按生成秒數計費，單價見各端點頁，本文來源未列出數字） |
| 開源 | 是（MAGI Model Community License v1.0，非商用免費、商用需另簽） |
| 發布日 | 2026-11-24（旗艦 launch，託管服務）；2026-12-28（基礎模型權重開源，UTC） |
| 官方公告 | [MAGI-2: A 480B Frontier Video Generation Model](https://sand.ai/blog/magi-2/) |
| HuggingFace | [sand-ai/MAGI-2](https://huggingface.co/sand-ai/MAGI-2) |
| 家族 | MAGI（MAGI-2 Preview 於 2026-08 發布，約 114B 總參數、約 6B 活躍） |

今天新增的事件是權重開源，不是模型首發：Sand.ai 在 11 月 24 日先發布託管版，12 月 28 日才在 X 上宣布基礎模型開源，並附 GitHub 與 Hugging Face 連結。要注意開源版和 launch 文章的規格不同：launch 文章講的是 30 秒、1080p、25 fps，那是基礎模型加上 1080p 升頻器的成品；HF 倉庫放的是基礎擴散 Transformer，輸出 540p 或 720p、25 或 12.5 fps，倉庫的元件清單裡沒有 1080p 升頻器。

## 能力亮點

- **一次生成影片加聲音**：影片、音訊、文字 token 放在同一條序列、同一條時間軸上，對白（含對嘴）、環境音、音樂由同一個骨幹產生，不是先畫影片再配音。
- **三種輸入模式**：文字生影片（T2V）、文字加首幀（I2V）、文字加參考圖片／影片／音訊（R2V）；官方託管版最多可帶 20 個參考（10 張圖、5 段影片、5 段音訊）。
- **取樣很短**：16 個去噪步、不用 classifier-free guidance，官方 X 貼文把它列為重點。
- **規模放大 4 倍**：從 Preview 的約 114B 總參數（約 6B 活躍）放大到 480B 級，預訓練資料約為 Preview 的 3 倍；Sand.ai 自報 Artificial Analysis Video Arena v2.1 四項任務平均 Elo 從 998.5 升到 1150.3（+151.8）。

## Benchmark 表現

| Benchmark | MAGI-2 | 前代（MAGI-2 Preview） | 競品最強 |
|---|---|---|---|
| AA Video Arena v2.1 四項任務平均 Elo（I2V、I2V-Silent、T2V-Silent、T2V） | 1150.3 | 998.5 | 無（官方文章與本次查到的來源未列競品分數） |
| 取樣步數 | 16 步、不用 CFG | 無 | 無 |
| 8 張 B300 生成 10 秒 720p／25 fps 影片（vLLM-Omni，BF16） | 約 113 秒（FlashInfer BF16）；NVFP4 專家約 112 秒 | 無 | 無 |

上表的 Elo 是 Sand.ai 在自家 launch 文章裡自報的數字，我沒有在 Artificial Analysis 頁面上交叉驗證；它只比「自己的 Preview」，沒有標出和 Veo、Sora、可靈等競品的名次，所以這張表無法回答「是不是最強」。速度數字來自 vLLM 團隊的單次計時（他們自己說只量一次，不要把 1.78 秒的差距當成穩定的加速）。

## 與前代/競品比較

**比 Preview 進步最大的是規模與資料**：總參數從約 114B 到 480B 級、活躍參數從約 6B 到約 28B、預訓練資料約 3 倍。官方說這讓「多手指、動作崩壞」這類低階結構錯誤在預訓練階段就大幅減少，後訓練改專注在光影、材質這類畫質。但官方也承認一個代價：用幾千支精選影片做後訓練後，預訓練階段觀察到的視覺推理（數獨、迷宮）、隱含敘事補全、跨語言對白能力變得更難誘發，他們自己類比成 LLM 的「對齊稅」。

**和競品的比較這次做不了**：官方文章沒給競品名次，我查到的來源也沒有第三方的並排評測。能確定的是工程取向：Multi-Head Latent MoE 把每個 token 切成 16 個 head、每個 head 有 256 個專家選 8 個，所以一個 token 在一層裡啟動 4,096 個專家中的 128 個；跨 GPU 通訊量不隨 top-k 增加。這是為了多機訓練與推論的吞吐，不是為了單純的畫質。

**定價**：開源權重沒有 token 單價這回事。託管版在 fal 上按生成秒數計費、沒有最低消費，確切單價要看各端點頁（本文沒抓到數字，所以不寫）。自架的成本才是重點，見下一節。

## 對 Agent 開發的意義

對 Agent 來說，MAGI-2 是「一個很重的工具」而不是可以隨手跑的模型。HF 倉庫寫明推論需要 8 張各約 240GB 記憶體的 GPU：每張卡放約 146GB 的 BF16 權重，峰值約 195GB；80GB 或 141GB 的卡放不下。vLLM-Omni 當天提供 day-0 支援，並示範把路由專家量化成 NVFP4，8 張 B300 的單卡峰值配置從 173.42 GiB 降到 89.41 GiB（-48.4%），生成時間幾乎不變；RGB 誤差也跟著從 1.44 升到 7.23，他們沒有評分音質與對嘴。

- 如果你在做多媒體內容 Agent（自動產出短片、廣告、分鏡預覽）：多數團隊該把 MAGI-2 當成 fal 這類託管端點呼叫，Agent 負責寫帶時間軸的提示詞（官方提示詞指南把鏡頭、動作、聲音放在同一條時間軸上），而不是自己養 8 卡叢集。
- 如果你要自架：先讀授權。非商用免費；任何營利組織的使用（包含內部評估）都要另簽書面授權；輸出與權重都不能拿去訓練、微調或蒸餾其他模型。這排除了「用它生成合成資料訓練自家影片模型」這條路。
- 不適合：需要即時回應的互動場景（10 秒影片在 8 張 B300 上要約 2 分鐘），以及需要 1080p 成品的場景（開源倉庫只到 720p，1080p 升頻在託管版）。

## 今日收穫

我原本以為「開源」代表可以拿來商用、拿來蒸餾。MAGI-2 的權重公開了，但授權把商用和蒸餾都擋在門外，硬體門檻又要 8 張 240GB 等級的卡；實際上，開放的是研究與非商用的可近性，而不是生產可用性。讀開源模型卡時，授權條款和最低硬體要先看，再看分數。

## 參考資料

- [MAGI-2: A 480B Frontier Video Generation Model（Sand.ai 官方 launch 文章，2026-11-24）](https://sand.ai/blog/magi-2/)
- [sand-ai/MAGI-2 模型頁與 README（Hugging Face）：規格、硬體需求、授權](https://huggingface.co/sand-ai/MAGI-2)
- [Sand.ai 官方 X 貼文：MAGI-2 基礎模型開源（2026-12-28）](https://x.com/SandAI_HQ/status/2137579376325886436)
- [MAGI-2 on vLLM-Omni: Day-0 Support for OpenSource Largest MoE Diffusion Model（vLLM 部落格，2026-12-29）](https://vllm.ai/blog/2026-12-29-magi2-day0)
- [Magi 2 on fal：端點、按秒計費說明](https://fal.ai/magi-2)
- [Sand.ai 官方網站](https://sand.ai/)

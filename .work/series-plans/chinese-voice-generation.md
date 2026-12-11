# 中文聲音製作：從 ASR 驗字準到設計聲音的完整路線

更新：2026-12-11
系列 slug：chinese-voice-generation
中文名稱：中文聲音製作；英文名稱：Chinese Voice Generation。
目標讀者：想做中文旁白、課程摘要或雙人對話音訊的個人創作者與工程師，在台灣、用 Mac、預算以免費額度為主。
讀者問題：做中文聲音有哪幾條路？哪條的聲調經得起人耳驗證？額度怎麼用才划算？
總篇數：9 篇中文、9 篇英文，兩語同 order 0–8。
使用者確認：2026-12-11
弧線：分清方向（ASR/TTS）→ 驗證字準 → 複製為什麼失敗 → 錄音品質天花板 → 設計聲音解法 → 免費量產 → 開源全景 → 託管生成器 → 微調自己聲音。
入口：order 0 是總覽/選型地圖（九條路線全景、聲調測試方法、性價比結論），不是單篇事件文；本站既有 CS329Z 導讀與 OpenClaw TTS 工具篇在此被引用，不收編舊文進本系列。
研究筆記：`.work/research/chinese-voice-generation/research-note.md`

## 選案與偏誤

母群定義與覆蓋矩陣見研究筆記。選案偏誤：(1) SEED 基準 CER 是 ASR-based，會糾偏聲調錯誤，本系列以人耳聲調測試包為字準判準；(2) 本機實測集中 MLX 路線，CUDA 模型只有二手證據；(3) 台灣華語證據主要來自 Gemini 與 edge 兩條線，大陸模型多為普通話/方言。未測候選（OmniVoice、IndexTTS2、F5-TTS、Kokoro、Azure/OpenAI/ElevenLabs/MiniMax/Fish 雲端版）只列候選，不冒充驗證。

## 已分配篇目與範圍卡

| order | 主題 | 聚焦問題 | 讀完後讀者能 | 對應來源 | 狀態 |
|---|---|---|---|---|---|
| 0 | 中文做聲音怎麼選：九條路線、聲調測試與性價比 | 需求落在哪條路線、怎麼驗字準、額度怎麼分 | 用一張表定位自己的需求並選第一個要試的方案 | 本站實測彙整＋研究筆記全表 | 已寫（雙語，2026-12-11） |
| 1 | ASR 與 TTS：先分清方向（Cohere Transcribe 2 實測） | 兩條管線各吃什麼、吐什麼，CER 在量什麼 | 在 Mac 上裝好 Transcribe 2 並轉寫自己的錄音 | Cohere blog/HF 模型卡（read）、本站實測 | 已寫（雙語，含 flow-diagram） |
| 2 | 零樣本複製為什麼字不準 | VoxCPM2/Qwen3 用三種參考音複製，為何 CER 低但人耳錯 | 用聲調測試包驗任何克隆模型，不被 CER 迷惑 | 本站實測（三來源複製皆敗） | 已寫（雙語） |
| 3 | 參考音品質：悶、鼻音、拖尾的頻譜來源 | 手機錄音的頻寬天花板在哪，EQ/降噪救得回多少 | 量一段錄音的頻譜並決定能補多少、該不該重錄 | 本站頻譜量測＋EQ 實測 | 已寫（雙語） |
| 4 | 設計聲音與雙人模式（Gemini） | 不複製、直接設計一支聲音，並用原生雙人模式生成對話 | 設計一支持久聲音並以 1 次請求生成整段雙人對話 | Gemini 官方文件（partial：multi-speaker 章節）、本站實作 | 已寫（雙語；雙人生成已於 2026-12-11 額度重置後驗證，CER 1.4%） |
| 5 | 免費量產線：edge 預設聲音＋發音表 | 不用額度怎麼穩定量產中文旁白 | 用 lexicon＋自動 ASR 檢查跑完整條 narration 管線 | 本站 tts.py 管線、edge 聲調測試 8/8 | 已寫（雙語） |
| 6 | 2026 開源模型全景 | Fish S2/CosyVoice3/IndexTTS2/OmniVoice/Kokoro 各自定位、授權與 Mac 可行性 | 依授權、平台、語言選一個本機候選試跑 | SEED leaderboard（snippet）、liudon 實測（partial）、Fish S2 論文（abstract） | 已寫（雙語） |
| 7 | NotebookLM 式摘要：託管生成器與替代品 | 丟資料就出雙人摘要的產品長什麼樣、同類替代品有哪些、與自建管線差在哪 | 判斷何時用 NotebookLM/替代品、何時自建雙人管線 | 本站 lecture-01.mp3 實測、既有口音 A/B 研究、Podcastify/Jellypod 比較文（partial）、Open Notebook 官方文件 | 已寫（雙語） |
| 8 | 微調自己的聲音（GPT-SoVITS 路線） | 零樣本失敗後，訓練自己聲音的完整路徑與成本 | 列出重錄規格並評估訓練路線（雲 GPU 或本機） | GPT-SoVITS 官方 repo（未實作，指南性質明示） | 已寫（雙語，指南性質；實作待驗證） |

### 範圍卡（摘要）

- **Order 0 總覽**：聚焦問題—地圖與驗證方法。講：九路線分類、聲調測試包方法、性價比結論。不講：任一模型細節（連回各篇）。讀完能對照自己的需求選第一步。例子：lecture-01 vs Kore 旁白 vs edge 對話三支同題音訊對照。前置：無。
- **Order 1 ASR/TTS**：講方向、CER 定義、Cohere Transcribe 2 本機安裝與 61 分鐘實測、chunk decode 踩坑。不講 TTS 選型（留給後面）。讀完能轉寫並算 CER。前置：0。
- **Order 2 複製踩坑**：講三種參考音（自己手機錄音/Gemini 設計聲錄音/NotebookLM 主播）×兩模型的人耳結果與機制（ICL vs embedding、聲調靠猜）。不講頻譜細節（order 3）。讀完能設計並執行聲調測試。前置：1。
- **Order 3 參考音品質**：講頻寬/鼻音頻段/拖尾的量測方法、EQ 與降噪的實測邊界、重錄規格清單。不講模型選型。讀完能量測一段錄音並決定補救或重錄。前置：2。
- **Order 4 設計聲音**：講 Gemini 設計聲音流程、原生雙人 API 格式、10 次/天額度經濟學與批次合成。不講開源模型。讀完能設計一支聲音並 1 次請求生成對話。前置：2。
- **Order 5 免費量產**：講 edge 管線、發音表（lexicon）設計與自動 ASR 檢查接法、音高/語速調整範圍。不講設計聲音。前置：1。
- **Order 6 開源全景**：講基準地圖、授權比較（IndexTTS 門檻）、Mac/MLX/CUDA 可行性，本站已測與未測分明。不重複 order 2 的踩坑細節，只連回。讀完能選下一個本機候選。前置：2。
- **Order 7 NotebookLM**：講託管生成器的產品形態、台腔證據、同類替代品（Podcastify/Jellypod/Wondercraft/ElevenLabs Studio 等託管產品與 Open Notebook/Podcastfy 開源自建）、與 order 4 自建雙人管線的對照。不講 API 細節。前置：4。
- **Order 8 微調**：講 GPT-SoVITS 訓練管線、資料規格（切句+逐字稿）、平台成本；明示本站尚未實作，屬操作指南。前置：3（錄音規格）。

## 斷崖處理

| 位置 | 問題 | 處理 |
|---|---|---|
| 1→2 | 從「量測工具」跳到「複製失敗案例」，讀者可能還沒建立字準判準 | order 1 結尾埋 CER 盲點（數字格式、ASR 糾偏），order 2 開頭用聲調測試包接回 |
| 2→3 | 從發音問題跳到頻譜物理，跳躍大 | order 3 用同一批測試檔的頻譜對照開場（同一支檔案、不同量尺），不引入新模型 |
| 4→5 | 從付費額度跳到免費管線，讀者可能誤以為 edge 是備胎 | order 4 結尾明算額度成本，order 5 開頭定位為「量產線」而非備胎 |
| 6→7 | 從開源基準跳到託管產品 | order 7 用同一堂課三種產品並排（Kore 旁白/NotebookLM/雙人自建）把抽象基準落回成品 |
| 7→8 | 從「不用訓練」跳到「自己訓練」 | order 8 開頭先講零樣本在 order 2 為什麼失敗，微調是補那個缺口的唯一路 |

## 站內前置與連結

- CS329Z Lecture 01 導讀（`2026-09-09-stanford-cs329z-lecture-01-compound-ai-systems`）：order 7/4 的範例音訊來源課程
- OpenClaw 工具篇 TTS（`2026-03-28-openclaw-tools-tts-pdf-lobster`）：既有 TTS 工具介紹，order 5 連回
- NotebookLM 相關既有文章（`2026-04-05-notebooklm-py-unofficial-api` 等）：order 7 連回，不收編進本系列

## 研究足夠的判準

- 五關檢查：①一手來源—Gemini 官方文件、Cohere blog/HF、Fish S2 論文摘要已讀，VoxCPM2/CosyVoice/IndexTTS 細節多為二手實測（partial/snippet，見研究筆記來源表）；②證據類型—基準 CER 與人耳實測分開標示，廠商主張不當實證；③時效—來源以 2026 年為主（SEED 榜 2026.06、Fish S2 2026-03）；④反證—本站三路克隆人耳全敗即為對「複製可行」主張的反證，已搜 limitations 類關鍵字並納入；⑤飽和—換「開源 TTS 選型指南」「voice cloning comparison」「MLX TTS」三組關鍵字後結果收斂到已讀來源。
- 未關閉缺口（寫作時在段落內明示）：OmniVoice/IndexTTS2/CosyVoice3 本機實測未做（order 6 只給地圖與候選）；GPT-SoVITS 微調未實作（order 8 為指南性質）；雲端 API 價格未逐家核官方（只引二手比價並標查官網）。

# 中文聲音製作系列：研究筆記

母群定義：能把中文文字變成可發布語音、或把語音變成文字的產品與模型（TTS、ASR、複製、設計聲音、託管生成器），篩選條件是中文（以台灣華語為主）可用、且讀者能在 Mac 或免費/低價額度內實際接觸到。排除：英文專用模型（Dia、XTTS 英文取向只列邊界）、兒童有聲書平台、純call-center IVR。

掃描方法：本站既有文章盤點 + Groundlane 搜尋聚合（"open source Chinese voice cloning TTS 2026 comparison"、"CosyVoice3 Fish Speech S2 GPT-SoVITS SEED-TTS-Eval"、"ElevenLabs MiniMax Fish Audio Azure pricing Chinese"、"MLX Apple Silicon TTS"）+ 本機實測（ai-media-studio voice-lab 全部實驗）。

## 掃到的完整清單（依路線）

- 雲端 API：Gemini TTS（flash/lite，prebuilt＋設計＋原生雙人）、Microsoft Azure Speech、OpenAI TTS、ElevenLabs、MiniMax Speech、Fish Audio、豆包/火山引擎、Cartesia、Edge TTS（免費非官方 API）
- 託管生成器：NotebookLM Audio Overview
- 本機 preset/設計：Qwen3-TTS（CustomVoice/VoiceDesign/Base 三版）、Breeze-TTS-2、Kokoro-82M、Piper、MeloTTS、ChatTTS、Spark-TTS
- 本機零樣本複製：VoxCPM2、IndexTTS2、CosyVoice 2/3、Fish Speech S2、F5-TTS、Chatterbox、OmniVoice、XTTS-v2、GPT-SoVITS（零樣本＋微調）
- ASR：Cohere Transcribe 2/Nano（本站實測）、Whisper（既有管線用 large-v3-turbo）、ElevenLabs Scribe/Mistral Voxtral（僅基準對照）

## 覆蓋矩陣

| 維度 | 值 | 代表案例 | 缺口 |
|---|---|---|---|
| 路線 | 設計聲音（prompt） | Gemini test-clear-male（已測）、Qwen3 VoiceDesign（已測） | ElevenLabs/Minimax 設計未測 |
| 路線 | 預設聲音 | edge HsiaoChen（已測）、Kore（已測）、Qwen3 CustomVoice（已測）、Kokoro（未測） | Azure/OpenAI 未測 |
| 路線 | 零樣本複製 | VoxCPM2、Qwen3 Base（已測，皆敗）、IndexTTS2/CosyVoice3/Fish S2（基準強、未測） | OmniVoice 未測（下一個候選） |
| 路線 | 微調訓練 | GPT-SoVITS（未實作） | 需重錄＋GPU，列待驗證 |
| 路線 | 託管 podcast | NotebookLM lecture-01（已測） | 只有一支樣本 |
| 平台 | Mac MLX 原生 | Qwen3、VoxCPM2、Breeze（已跑通） | OmniVoice 權重在、未測 |
| 平台 | CUDA 取向 | CosyVoice、Fish S2、GPT-SoVITS 訓練 | Mac 需雲 GPU 或繞路 |
| 語言 | 台灣華語 | Gemini cmn-TW 判讀、edge zh-TW | 大陸模型多為普通話/方言，台腔證據少 |
| 授權 | 商用綠燈 | VoxCPM2 Apache 2.0、CosyVoice Apache 2.0 | IndexTTS 中國版授權有營收門檻（≤1 億 RMB） |

## 選案偏誤

1. **基準偏誤**：SEED-TTS-Eval 的 CER 是 ASR-based，本站實測證明 ASR 會糾偏聲調錯誤（VoxCPM2 基準 0.97% 但人耳全錯）。系列一律以人耳聲調測試包為字準判準，基準數字只作能力上限參考。
2. **平台偏誤**：本機實測集中在 Apple Silicon MLX 路線；CUDA 模型（CosyVoice/Fish S2）只有二手實測與基準，沒有本機驗證。
3. **語言偏誤**：大陸模型（Qwen3、CosyVoice）以普通話/方言為主，台灣華語證據主要來自 Gemini 與 edge 兩條線。
4. **保留候選未測**：OmniVoice、IndexTTS2（mlx-indextts2）、F5-TTS、Kokoro、Azure/OpenAI/ElevenLabs/MiniMax/Fish 雲端版皆列候選，不冒充已驗證。

## 來源表

| 來源 | 類型 | 讀取狀態 | 用途 |
|---|---|---|---|
| Gemini speech-generation 官方文件（ai.google.dev） | official | partial（multi-speaker/single-speaker 章節全文讀到） | 雙人生成格式、設計聲音漲價 |
| Cohere Transcribe 2 blog + HF 模型卡 | official | read（blog 全文＋模型卡用法段） | order 1 ASR 實測基準 |
| liudon 2026 五模型實測（IndexTTS-2/CosyVoice/GPT-SoVITS/Fish/VoxCPM） | blog 一手實測 | partial（部署與 IndexTTS/CosyVoice 段落讀到，結論段未完整讀到） | order 6 部署難度 |
| francisokafor CosyVoice vs IndexTTS vs VoxCPM | 二手比較 | snippet | 授權門檻、VoxCPM2 推薦理由 |
| SOTA2 SEED-TTS-Eval ZH leaderboard | 基準彙整 | snippet | Fish S2 0.54 / MiniMax 0.83 / OmniVoice 0.84 / VoxCPM2 0.97 |
| Fish Audio S2 technical report (arXiv:2603.08823) | paper | abstract | 多說話者多輪生成、開源權重 |
| Bland Fish vs MiniMax 2026 | 二手 | snippet | 價格：Fish $15/百萬 UTF-8 bytes、MiniMax $100/百萬字 |
| 本站實測（ai-media-studio voice-lab，2026-12-10） | 一手實測 | read（本系列實驗全程） | CER、聲調測試包、頻譜量測、複製品質 |
| quidproquo `.research/notebooklm-accent-ab-test/` 既有研究 | 站內研究 | read | NotebookLM 口音判讀、Gemini API 等效測試 |

## 本站實測證據摘要（order 1–5 的素材）

- Cohere Transcribe 2/Nano 本機 MPS：Nano 37s 載入、2B 130s 載入；真人普通話 FLEURS 3 段 CER：Nano 5.7%、2B 1.0%；61 分鐘錄音 94 秒轉完（39× 即時）；chunk decode bug 已在自家 worker 修復（未傳 audio_chunk_index 只剩第一塊）。
- 聲調測試包（8 句×3 模型人耳）：edge HsiaoChen＋發音表 8/8 全對；VoxCPM2、Qwen3 複製（自聲參考）錯一堆；Gemini 設計男聲 test-clear-male 8/8 全對。
- 複製三來源皆敗：自己的手機錄音、Gemini 設計聲音錄音當參考、NotebookLM 男主播段落 — ASR CER 2.9–4.4% 但人耳聲調錯（工程咖/亮出來/從事）。
- 頻譜量測：手機錄音 4–8kHz 能量僅 Gemini 女聲的約 1/60；克隆再削 1–4kHz 明亮度約四成；400Hz 切除＋明亮度 EQ 可補回原錄音水準但造不出缺失諧波。
- Gemini 額度：實測 10 次/天/模型（flash、lite 各一份），台灣時間 16:00 重置；設計聲音不吃合成額度；原生雙人模式整段對話 1 次請求。
- NotebookLM lecture-01.mp3：25 分鐘雙人 podcast，台腔詞彙（程式/軟體/行事曆），語速 5.6 字/秒。

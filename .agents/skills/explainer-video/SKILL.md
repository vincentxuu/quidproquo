---
name: explainer-video
description: Turn a published zh-TW post (course guide, deep dive) into a narrated 8–12 minute explainer video — script of 15–20 s beats, Gemini TTS narration, animated template scenes, captions, HyperFrames render — with automated checks for layout, splitting and pronunciation. Use when user says 做成影片 / 長版影片 / 導讀影片 / explainer video / 把這篇做成影片. Not for short social clips or editing existing footage.
---

# explainer-video

把站上一篇 zh-TW 文章做成有旁白的長版導讀影片。流程固定：講稿 → 假時間 build → TTS → 檢查 → 真時間 build → 渲染 → 抽影格驗收。每一步都有會失敗的檢查，紅了就修，不要跳過。

講稿格式、形狀清單、build 失敗條件：`references/schema.md`。形狀出現頻率（選形狀的依據）：`references/shape-inventory.md`。畫面怎麼設計（問題、隱喻、構圖、標註、配色）先讀 `infographic-design` skill，改模板前照它的 checklist 驗。HyperFrames 本身的寫法見 `hyperframes` skill；這裡的引擎已經照它的規則產生 HTML，一般不需要手寫。

## 0. 準備

- 工作目錄：`.work/video-trial/<slug>/`（不進版控）。引擎：`E=<repo>/.agents/skills/explainer-video/engine`，所有指令在影片資料夾內跑。
- 工具：`npx hyperframes`（lint／inspect／snapshot／render／transcribe）、`ffmpeg`、`uv`（`poly.py` 破音字檢查要 torch，用 `uv run --with` 臨時帶，不加進專案依賴）。
- Gemini API 金鑰：由使用者提供，存成 scratchpad 裡的檔案，用 `GEMINI_KEY_FILE` 傳入。不要寫進 repo、不要印在對話裡；最後一次 TTS 確認不用重錄後刪掉。
- 免費額度：每個模型每天 20 次請求，**美西時間午夜重置＝台灣時間 16:00**（不是台灣午夜）。`tts_batch.py` 遇到當日額度用完會 exit 2；換 `--model gemini-3.8-flash-lite-tts` 還有另一份 20 次。

## 1. 講稿 scenes.json

1. 只寫文章裡有的事實與數字；每個 beat 回頭對文章原句。可派 subagent 起稿，但要逐段對過文章再用。
2. 旁白是台灣口語，用語照 `../post/references/writing-guide.md#台灣用語`。`engine/pron.json` 的 `wording` 會在 check 時提示要看語境的詞（例：課程的「材料」→教材／指定閱讀）。
3. 形狀：compare／cards／table 這三種文字型合計 ≤ 25%，同形狀不連續 3 次。能用流程、數線、長條、時間軸、迴圈講的不要用文字卡。
4. 先用假時間 build 一次（每段 18 s 的 timing.json）——放不下、重疊、超出畫布會直接失敗，比合成完聲音才發現便宜。

## 2. 旁白 TTS

```bash
GEMINI_KEY_FILE=<key file> python3 $E/tts_batch.py --per 7 [--model gemini-3.8-flash-lite-tts]
```

- 每次請求合成 6–7 段（省額度），再由 `splitter.py` 切回每段：whisper 轉寫整段，逐字對齊講稿，切在下一段第一個字前最長的停頓。
- 只合成沒有 `audio/<id>.wav` 的段。要重錄某段：先把舊檔移到 `audio_raw/`（不要刪），再跑一次；或 `--only b07`。
- 改了某段旁白文字，那段聲音一定要重錄，否則字幕和聲音對不上。

## 3. 檢查

```bash
uv run -q --with opencc-python-reimplemented python3 $E/check.py
```

依序跑：術語轉寫比對（`pron.json`）→ 切段檢查（跟鄰段的相似度、語速 3.5–8 字/秒、頭尾句有沒有跑到鄰段）→ `poly.py` 破音字。

- `✗ 切段可疑`：先對照講稿與轉寫的頭尾，確認是哪句跑掉，修切點或重錄，不要放行。
- `✗ 轉寫對不上` 在專有名詞（CS329Z、網址）常是 whisper 聽不準，不一定念錯——列給使用者親耳聽。
- `?` 邊界分數、`·` 只差聲調：模型判斷不了，列給使用者聽。`poly.py` 只能比同長度的讀音；長度不同時較短的一定贏，別當證據。
- whisper 有時輸出簡體字；有 opencc 時會先轉繁再比。

## 4. 組裝與渲染

```bash
python3 $E/build_timing.py            # narration.wav、timing.json（段落起點、字幕）
python3 $E/build.py --title "..." --brand "Stanford CS329Z 導讀" --ghost CS329Z
npx hyperframes lint && npx hyperframes inspect
npx hyperframes render --output <slug>.mp4   # 11 分鐘約 5 分鐘，放背景跑
```

## 5. 驗收（交付前必做）

- 每段在 80% 時間點抽一張影格，12 張拼一張總覽圖，原尺寸看過：字幕要對應到該段畫面、標籤不重疊不出框、箭頭在線畫到之後才出現。
- 看片尾最後 3 秒：收尾卡、最後一句字幕、淡出。
- 只渲染部分段落時（預覽），檔名寫明範圍（`preview-b01-b24.mp4`），回報時講清楚不是完整版——停在半路的預覽會被當成壞掉。
- 回報：片長、檔案路徑、檢查結果，以及要使用者親耳聽的段號清單。

## 踩過的坑

| 症狀 | 原因 | 現在的處理 |
|---|---|---|
| 每段開頭第一句跑到上一段結尾 | 用字數比例估切點；whisper 的數字、英文、簡體字數跟講稿不同，誤差累積一整句 | `splitter.py` 改逐字對齊 + check 的頭尾句檢查 |
| 動畫先出現一圈箭頭，線後到 | SVG marker 不受 `stroke-dashoffset` 影響 | 箭頭放在獨立的隱形路徑，`draw()` 在線畫到時淡入 |
| mp4 沒字幕 | style.css 少了 `.cap` 規則 | `build.py` 檢查必要 class，少了就失敗 |
| 合成到一半 429 | 免費額度用完 | 等台灣 16:00，或換 lite 模型；不要自己開帳單，付費設定交給使用者 |
| 引擎檔不見的風險 | 放在 `.work/` 不進版控 | 引擎在這個 skill 的 `engine/`，跟 skill 一起 commit |

## 改引擎

改 `.agents/skills/explainer-video/engine/` → `pnpm skills:sync` → `pnpm verify` → 兩份一起 commit。新形狀加在 `tpl.py` 的 `TEMPLATES`，並在 `references/schema.md` 的形狀表補一列；`Canvas` 的出框與重疊檢查自動套用。引擎程式設了 `sys.dont_write_bytecode`，不會在 skill 資料夾留下 `__pycache__`（鏡像檢查會掃整個資料夾）。

# 長版影片講稿格式（scenes.json）

一支影片 = 一個 JSON 陣列，每個元素是一個「畫面拍點」(beat)：一段旁白配一個畫面，約 15–20 秒。

```json
{"id": "b01", "section": "投影片導讀", "text": "<旁白>", "h": "<畫面標題>", "accent": "<標題中要上綠色的字，可省>",
 "shape": "<形狀>", "data": { ... }, "callout": {"t": "<重點句>", "s": "<補一句，可省>", "tone": "dark|warn"}}
```

## 共通規則
- **text**：台灣用語，口語，給 TTS 念。60–90 個中文字（約 15–20 秒）。只寫文章裡有的事實與數字，不加新資料。
  - 英文縮寫可以保留，但要念得出來：網址寫「Quid Pro Quo，點，C C」。
  - 數字用阿拉伯數字或中文都可以；百分比寫「48.1%」。
- **h**：≤ 14 字。**callout**：可省；t ≤ 18 字、s ≤ 30 字。
- **畫面上的字**：每個欄位都要短，卡片內文 ≤ 22 字，表格每格 ≤ 12 字。畫面是「看一眼就懂」，細節交給旁白。
- **文字型形狀上限**：compare、cards、table 三種加起來 ≤ 全部 beat 的 25%（build 會檢查，超過就失敗）。能用流程、數線、長條、時間軸、迴圈表達的，就不要用文字卡。
- 同一種形狀不要連續出現超過 2 次。

## 形狀與 data

| shape | data | 類型 |
|---|---|---|
| title | `{kicker, title, sub}` | 開場/段落卡 |
| compare | `{left:{label, items[≤4]}, right:{label, items[≤4]}, verdict?, bad?: "left"\|"right"}` | 文字型 |
| cards | `{cards:[{tag?, title, body}] 2–4}` | 文字型 |
| table | `{cols:[2–4], rows:[[..]] ≤5, hl?: 列索引}` | 文字型 |
| quote | `{text ≤ 60 字, who, src?}` | |
| timeline | `{events:[{t, label, note?}] 3–6, hl?: 索引}` | |
| beforeafter | `{before:{label, items[≤3]}, after:{label, items[≤3]}, change}` | |
| quiz | `{q, ctx?, answer:[≤3]}`（先出題目，再出答案判準） | |
| loop | `{center, nodes:[{t, s?}] 3–5}`（依序繞一圈） | |
| hub | `{center:{t, s?}, sats:[{t, s?}] 3–5, warn?: 衛星索引, warn_label?}` | |
| flow | `{steps:[{t, s?, tone?: "warn"\|"ok"}] 3–5, back?: {from, to, label}}`（back = 虛線回饋） | |
| pipeline | `{gates:[{en?, zh}] 3–5}`（光點逐關通過） | |
| numberline | `{min, max, target?: {v, label}, points:[{v, label, tone: "bad"\|"ok"}]}` | |
| stat | `{items:[{value, unit?, label}] 1–3}`（大數字） | |
| bar | `{unit, bars:[{label, value, tone?: "hl"\|"mute"}] 2–6}` | |
| line | `{x:[標籤...], series:[{name, values:[...], tone?: "hl"\|"mute"}] 1–3, y?: "軸名"}` | |

## 產生流程（在影片資料夾內執行；`E=<repo>/.agents/skills/explainer-video/engine`）

1. 寫 `scenes.json`（本格式）→ 先用假時間 build 一次，形狀放不下會直接失敗。
2. `GEMINI_KEY_FILE=… python3 $E/tts_batch.py --per 6`：每 6 個 beat 合成一次（省免費額度），再依靜音切回每個 beat。
3. `python3 $E/check.py`：whisper 逐 beat 轉寫，比對 `engine/pron.json` 的術語，接著跑 `poly.py` 破音字檢查。
4. `python3 $E/build_timing.py` → `narration.wav`、`timing.json`（beat 起點、字幕時間）。
5. `python3 $E/build.py` → `index.html`；`npx hyperframes inspect`、`snapshot` 看原尺寸截圖，再 `render`，最後抽 mp4 影格看。

build 失敗的條件：文字型超過 25%、同形狀連續 3 次、SVG 元素超出畫布、標籤彼此或與方框重疊、字放不進框（最小 24px）、動畫落在該 beat 時間外。

# 覆蓋矩陣與候選參考源（2026-12-06）

由 4 份 scan-*.md 彙整。數字以各 scan 檔表格為準。

## 母群規模

| 掃描 | 打開 | 範圍內且 11–12 月仍出刊 | 可機器收集（實測） |
|---|---|---|---|
| 英文人工電子報 | 34 | 19 | 5 家整期 RSS＋4 家單篇 feed |
| 聚合／自動 digest／API | 34 | — | 20（RSS/JSON）＋3 需爬頁 |
| 繁中 | 23 | 6 | 5 |
| 簡中 | 46 | 28 | 14 |
| 日韓歐與其他 | 47 | 約 28 | 37 有 RSS（含邊界） |

## 覆蓋矩陣

維度只留會改變「拿它來做什麼」的：語言地區、人工或自動、是否連回一手、能否機器收集。

| 維度 | 值 | 代表（候選參考源） | 缺口 |
|---|---|---|---|
| 地區 | 美英 | TLDR AI、The Neuron、Techmeme、OpenTrends | |
| 地區 | 中國 | 橘鴉 AI 早報、luojinping 簡報、AI HOT（JSON） | 機器之心無 feed |
| 地區 | 台灣 | iThome `/rss/ai`（新聞流）、5min AI | 無大型媒體的 AI 日報；繁中日報多為 AI 生成 |
| 地區 | 日本 | Zenn sugawara_ai、ITmedia AI+ | Ledge.ai 無 RSS |
| 地區 | 韓國 | GeekNews、yuwish | |
| 地區 | 歐洲 | heise KI、The Decoder | |
| 地區 | 印度／中東／非洲／拉美 | The AI Daily、Middle East AI News、Africa AI News、diar.ia.br | 只有英文來源；阿拉伯文、印地文、越南文未搜 |
| 編輯 | 人工＋有核查說明 | 橘鴉（自述人工核查）、luojinping（存疑欄）、5min AI（有更正） | 英文電子報幾乎無更正政策 |
| 編輯 | 自動聚合 | OpenTrends、Kagi News、agents-radar、Latent Space AINews | |
| 一手連結 | 標出一手 | OpenTrends、AI HOT | |
| 一手連結 | 無原始連結 | AIBase 日文、AIM、etnews 等 | 只能當線索 |
| 生命週期 | 降頻／停刊 | Ben's Bites（改週 2 期）、Daily Zaps（9 月停）、smol.ai 舊 feed、aifind.jp（410） | |
| 授權 | 有限制 | Kagi News CC BY-NC；NewsAPI 商用 $449/月 | 多數站條款未查 |

## 偏誤

- 英文名單多來自電子報自己或廣告商寫的推薦文，偏向買曝光的大型電子報；主流媒體 AI 日報（The Information、Politico、Semafor 等）未系統掃。
- 「是否連回一手」「付費牆」多數只抽查一期。
- 簡中多家互相轉述（自選題約 6 家），列入參考時要去重，否則會把同一份內容算成多個獨立來源。
- 台灣資料少是常態，非缺口。

## 建議的參考源清單（第一版，約 15 個）

挑法：每個地區至少 1 個；優先「能機器收集＋連回一手」；轉述源不收。

| 用途 | 來源 |
|---|---|
| 事實檢核主力 | OpenTrends（API，標一手）、Techmeme（AI 關鍵字過濾） |
| 選題多元：美英 | TLDR AI、The Neuron、Latent Space AINews |
| 中國 | 橘鴉 AI 早報、luojinping |
| 台灣 | iThome `/rss/ai` |
| 日本 | ITmedia AI+、Zenn sugawara_ai |
| 韓國 | GeekNews |
| 歐洲 | heise KI、The Decoder |
| 全球南方 | Middle East AI News、Africa AI News、The AI Daily |

註：Kagi News 有台灣分類但為 CC BY-NC，內部比對用途可行性待確認條款後再決定。

# Eliott Mogenet：用 GPT-6.3 Astra + Three.js 蓋德州小鎮、拍 9 秒一鏡到底

研究日期：2026-12-18｜類別：ai / 主題：models（影視 previz 工作流）｜狀態：蒐集完成，待決定寫法

## 先決定的事（會改變文章骨架）

使用者原稿說「先蓋 3D 場景 → 虛擬攝影機走位 → 挑好鏡頭才**生成** → AI 短片」。
一手貼文的說法是：「AI video can't hold exactly what you want. So I built the entire Texas town … in 3D … **rendered** on @startvoyager cloud GPUs. 9 seconds, one take.」
- 原文用 **rendered**，沒有說用 AI 影片模型再生成。Voyager 的 Vork 官方 README 也寫「輸出是程式渲染，不是 AI 影片」。
- [推論] 這 9 秒比較像 3D 渲染成片，而不是「先 3D、再 AI 生成」。但導演沒公開用了 Vork、Blender 還是 Three.js 無頭渲染，所以不能斷言。
- 這 9 秒是**下一部短片裡的一個鏡頭**，不是短片本身；片名、上映日不明。
- 原稿「每生一次畫面偷偷變一點，路燈換了位置，門不見了」兩篇一手貼文都沒有；只有二手站（AI News Today）把導演的話轉述成「streets and spatial relationships drift」。寫成導演的原話會失真。

## 子問題與結論

| # | 問題 | 結論 | 來源層級 |
|---|---|---|---|
| 1 | 導演是誰 | Eliott Mogenet，法國編導，住洛杉磯；賣掉過兩間創投支持的科技公司（法國、矽谷），做心理驚悚／恐怖，也接 AI 商業案。X 簡介：Director \| Cinema & AI \| Founder @expressostudio | ✅ 本人網站 eliottmogenet.com/about |
| 2 | 9 秒那則貼文 | 2026-12-16 19:58 UTC，status 2133290569510043980。全文見下。含 plugin 即將釋出（回覆可搶先測）與藏在鏡頭裡的劇情彩蛋 | ✅ t.co→x.com 頁面全文（文字；影片本身沒看到） |
| 3 | 之前的 26 秒貼文 | 2026-12-14，「Any angle. Any lens. Any time of day. Blocking this shot used to take dozens of prompt iterations. Now it takes 15 seconds.」；4K、26.0 秒 | ✅ 貼文文字（x.com status 2132546182865920083）；時長／4K 來自 🟡 二手 |
| 4 | 工具版本 | GPT-6.3 Astra 2026-12-11 發布；API `gpt-6.3-astra`，$8／$0.40 cached／$40 每百萬 token；ChatGPT／Codex 付費方案。原生理解影音、persistent mode | ✅ openai.com 發布頁全文 |
| 5 | Voyager Cloud 是什麼 | Blender／Unreal／Vork 的按秒計費雲端 GPU 渲染，給 agent 用（CLI＋MCP）；L4 約 $0.76/h，RTX PRO 6000 約 $2.96/h；Starter $19/月起 | ✅ voyager.so/cloud/vork 全文 |
| 6 | 工作流細節（用哪個引擎渲、Astra 怎麼蓋鎮、花多久） | 導演沒公開 | ⚪ 見下試過清單 |

### 12/16 貼文全文（✅ 讀過）
> As a director, tracking shots are my favorite move on set. But AI video can't hold exactly what you want. So I built the entire Texas town of my next short film in 3D with GPT-6.3 Astra + Three.js, rendered on @startvoyager cloud GPUs. 9 seconds, one take. The full plugin drops soon. Reply if you want to test it first. PS: there's an easter egg about the film's story hidden in this shot.

### 12/14 貼文全文（✅ 讀過）
> I built an entire Texas town in 3D with GPT-6.3 Astra for my next short film. As a live-action director, this is the first time I can work with AI the same way I do on set. Any angle. Any lens. Any time of day. Blocking this shot used to take dozens of prompt iterations. Now it takes 15 seconds.

## 交叉表

| 主張 | 狀態 |
|---|---|
| 9 秒、一鏡到底、德州小鎮、Astra + Three.js、Voyager 雲端 GPU 渲染 | ✅ 一手貼文 |
| 「plugin 即將推出」 | ✅ 貼文「drops soon」；VQV 轉述一致 |
| 「挑好鏡頭才生成 AI 影片」 | ❌ 貼文沒說；貼文用 rendered。[推論] 是渲染 |
| 「AI 影片每次生成都會偷偷變」 | ⚠️ 貼文只說 AI video can't hold exactly what you want；細節（路燈、門）是二手轉述或使用者原稿 |
| 「首部 AI 短片 Nightfalling 入圍 2026 坎城 AI Film Awards」 | ⚠️ unverified：只有 AI News Today 轉述 Flick 個人頁；Flick 頁 JS 渲染後無文字，filmawards.ai 沒查到該片 |
| 「The Offsite 贏得 Dreamina Spooktacular 競賽」 | 🔎 只見搜尋片段（X，2026-10-30），未讀全文 |
| Voyager Cloud 約 12/17 發表 | 🔎 只見 AGI Hunt 搜尋片段 |

## 取用盤點

✅ 全文：eliottmogenet.com/about、openai.com 發布頁、voyager.so/cloud/vork、x.com 兩則貼文（文字）、madewiththreejs.com（收錄 12/16 貼文）
🟡 二手全文：ai-on-x.takushio2525.com（12/15）、vqv.me/s/mC9wa（12/16，明寫「AI-assisted summary、未獨立查證」）、GitHub awesome-gpt-6-3-astra case 1435（只有連結與 26 秒）
🔎 片段：Voyager Cloud 發表、The Offsite、voyager-so/vork README 片段
🔴→⚪ 讀不到：
- AGI Hunt（agihunt.info 兩個語言版）：browser-challenge 擋，Groundlane 重試一次同樣失敗
- x.com/eliott__mogenet 個人頁：403
- flick.art/u/eliott-mogenet：render 後無文字（js_empty_document）
- 貼文影片本身與回覆串：Groundlane 只回文字，沒看到畫面，也沒讀到回覆（導演可能在回覆補充工具細節）
- voyager-so/vork README、docs.voyager.so：只看到搜尋片段，未整份讀

## 還沒做、建議寫文前補

1. 抓影片畫面（Playwright 開貼文，或請你貼截圖），確認是 3D 渲染質感還是 AI 影片質感
2. 回覆串：導演有沒有說用 Vork／Blender／Three.js 哪個渲染、Astra 花多久蓋鎮
3. 去讀 vork README 與 docs.voyager.so，才能寫「Voyager 這條路線長怎樣」
4. 他的 YouTube（Build in Public）可能有工作流細節
5. 要寫 Nightfalling 入圍就得另查 AI Film Awards 官方名單；查不到就不寫

## 工具降級紀錄（toolDegradation）
Groundlane `web_search`：tavily／exa／brave 多次不可用，實際由 keenable、browserbase、you 補上；`web_fetch` 對 agihunt.info 觸發 browser-challenge，對 x.com 個人頁 403，改用 t.co 短連結跳轉讀到單則貼文。

---

# 第二輪：類似分享、開源專案、競品、社群（2026-12-18）

核心發現：Mogenet 不是孤例。「先在 3D 裡鎖死鏡頭，再交給（或不交給）影片模型」已經是 2026 年 10–12 月的一整條路線，分成兩派。

## 兩派路線（寫作時的分類軸）

| 派別 | 做法 | 3D 的角色 | 代表 |
|---|---|---|---|
| A. 3D 就是成片 | 程式碼蓋場景＋鏡頭，直接渲染輸出，不經影片模型 | 最終畫面 | Mogenet（9 秒）、Vork、太空電梯 150 秒復刻、archlang、OpenAI 建築視覺化 |
| B. 3D 是參考 | 灰模／clay 預演影片當 reference，交給 Seedance 2.5 等重畫光影與質感 | 鏡頭與構圖的鎖 | CozyClay、sirioberati、Kapwing、Atlas Cloud、EvoLink、Intangible、Hamidun 七分鐘短片 |

Mogenet 屬 A 派（依貼文 rendered 一詞）。使用者原稿的敘述偏 B 派。

## 開源專案（✅ 讀過 README；皆為 partial 以外的全頁，除註明）

| 專案 | 授權 | 做什麼 | 與 Mogenet 的關係 |
|---|---|---|---|
| HaD0Yun/CozyClay | AGPL-3.0 | 瀏覽器內 previs：擺場景、角色、鏡頭、剪點，匯出「馬賽克＋模糊的 AI 影片參考」＋prompt.txt 給 Seedance 2.5；有 MCP、Agent 面板 | B 派最完整的開源工具。版本 3.3 |
| sirioberati/ai-filmmaking-camera-control-seedance-2-5 | MIT（Remotion 另有授權） | three.js＋Remotion 寫鏡頭，137 個運鏡模板；人物用「藥丸」代替，避免模型複製僵硬動作；要 Tein 的 Seedance key | B 派。核心句：參考影片同時帶走鏡頭與肢體，所以只給鏡頭、不給身體 |
| Daewooki/fable51-worlds（fork 自 PhiloLabs） | MIT | AI 蓋的 Three.js 城市＋「MV Studio」：時間軸鏡頭、手機當虛擬攝影機（QR＋陀螺儀）、碰撞檢查自動修路徑、previz MP4、可選 Seedance 收尾、匯出 GLB＋Blender 相機 | 最接近 Mogenet 的「蓋鎮＋走位」；README 自稱 51 commits、189 tests（作者自述） |
| voyager-so/vork | MIT OR Apache-2.0 | Rust 的無頭 3D／VFX 引擎，給 agent 寫場景 JSON 渲染；「輸出是程式渲染，不是 AI 影片」；自稱 L4 上比 Blender EEVEE 快 1.1–2.3 倍（廠商自測） | Mogenet 貼文裡的 Voyager 就是這家；A 派基礎設施 |
| three.js storyboard（論壇，作者 rawdev；AiCommunicator 外掛） | MIT | 與 AI 共用畫面做 3D 分鏡；匯出 MP4／GLB／BVH／單檔 HTML；three.js 0.187.0 | 2026-12-17 發文，與 Mogenet 同週 |
| becktokk-cpu/AIvideo-preparation | 未讀 | 只見搜尋片段：內建 Three.js 灰模預演舞台、1–4 角色、8 種場景 | 🔎 片段；中文社群作品 |

## 方法文章／教學（B 派為主）

- Atlas Cloud〈Three.js 3D Animation…〉（2026-11-25，partial 讀完前 2 萬字）：複現 Artificial Analysis 的實驗——Astra 寫 three.js 場景＋鏡頭，同一條 15 秒路徑再交給 Seedance 2.5。實測結論：程式碼贏在幾何精確、可編輯；影片模型贏在光影與質感；建議「Astra 鎖鏡頭 → 灰階關鍵影格 → Seedance 收尾」。內含 `window.renderAt(t)` 確定性渲染＋Playwright 逐幀＋ffmpeg 的做法。
- Kapwing〈GPT-6 Astra into your own film studio〉（2026-10-19，全文）：Blender MCP 蓋灰模與飛行鏡頭，GPT Image 2 設計稿 → 圖轉 3D（Rodin v2 最佳，$1.20）→ Blender 渲一張 → Seedance 2.5 動起來；10 秒 233 credits。坦承 3D 轉盤影片被安全過濾擋掉兩次，所以改用單張靜幀。
- EvoLink〈GPT-6.3 Astra Blender 工作流〉（2026-12-13，partial 14k/17.6k）：8 秒、192 幀灰模 → Nano Banana 3 → Seedance 2.5 draft（480p）再升 1080p → 配音；單鏡頭成本約 $8.9（廠商公開價換算）。實測踩坑：Astra 開 reasoning high/medium 會把 token 用光卻沒輸出程式，改 low 才成功。
- Atlas Cloud〈Claude Blender…〉（2026-11-26，partial）：Eric Ker 20 秒一鏡到底，Claude 透過 Blender MCP 蓋灰模，約 €5。
- Hamidun News（2026-11-20，二手，AI 處理自 Telegram @cgevent）：Alexander Erokhin 七分鐘短片《The Beacon》，53 個 Blender 預演、Seedance 2.5、約 $300–400、一週。
- OpenAI Developers〈Architectural visualization with Astra〉（partial 30k/33.6k）：Astra 在 Codex 裡用 bpy 蓋房子、Cycles 渲染 30 秒鏡頭導覽、匯出 UE5；A 派的官方範例。
- Sina 轉載（2026-12-15，頁尾標「內容由 AI 生成」）：部落客用 Astra 在 Blender 以腳本復刻《流浪地球2》太空電梯鏡頭，150 秒、3600 幀、原生 4K，24 小時、14 億 token（部落客自述，未見原始貼文）。🟡

## 競品／商業產品

- **Intangible**（intangible.ai，2026-11 文章，partial 14k/32.8k；自家行銷文）：瀏覽器 Canvas，Build／Compose／Visualize；號稱把完整 3D 場景資料而非 clay 影片傳給模型，支援 Luma、Kling、Seedance、Wan、Veo、Runway；seed $4M（自述）。與 Blender＋Seedance 的比較是它自己寫的，立場不中立。
- **Dreamina Clay Renderer**：ByteDance 官方 Blender 外掛，一鍵把 clay 影片送進 Dreamina（引自 Intangible 文章，🟡 轉引，未見官方頁）。
- **Voyager Cloud**：Blender／Unreal／Vork 雲端 GPU 渲染，MCP 接 Claude／ChatGPT／Codex／Cursor（✅ 官網）。
- 提示詞型運鏡：Runway（滑桿）、Kling（六軸面板＋Curve Dolly 畫路徑）、Higgsfield（運鏡預設庫）、Luma（關鍵影格，最多 16）、Veo（首尾幀）。來自 Intangible／三個 SEO 彙整站，🟡 轉引。這些站互相引用，且有數字衝突（Kling 3.0 vs 4.0），寫文前要回官方頁核對。

## 社群作品（Astra＋Three.js 影像類）

- madewiththreejs.com（✅ 讀過；收錄 7664 件，「model 欄位是作者自稱」）：有 Opus 5.6 用純 three.js 兩小時做 122 分鐘影片的貼文（@camperaigg）等。
- flowith-ai/awesome-gpt-6.3-astra（✅ 讀過首頁；2,908 件）：@studio_yebisu「用 C++ 寫的 19 鏡頭短片，沒有實拍」、@norio 東京車站月台（1.73M 觀看）等；列出統計「597 件有建置時間，中位數 25 分鐘」。
- smzdm 實測文、AGI Hunt 兩則（60 秒 1800 幀 three.js 人類文明短片；初次做動畫的人用 Astra＋Three.js）、YouTube《GPT-6.3 ASTRA creates Cinematic 3D Videos in Three.js》：🔎 只見片段，未讀。
- @archlang 一鏡到底宣傳片（chanmeng.org，2026-10-28）：three.js＋Blender，相機、景深、動畫都是時間的純函數；🔎 片段。

## 取用盤點（第二輪）

✅ 全文：CozyClay、sirioberati、fable51-worlds、vork、three.js 論壇貼文、Kapwing、Hamidun、madewiththreejs
🟡 partial：Atlas Cloud 兩篇、EvoLink、Intangible、OpenAI 建築視覺化（皆讀前半，後半是價格表／其他專案）
🟡 轉引或 AI 生成：Sina 太空電梯、Dreamina Clay Renderer、各家運鏡功能彙整
🔎 片段：AGI Hunt（兩則，之前抓取被擋）、smzdm、YouTube、AIvideo-preparation、archlang、Artificial Analysis 原貼文（x.com/ArtificialAnlys/status/2123581865965855205 未讀）

## 還沒關的缺口
1. Artificial Analysis 的 AA-3D 與 Astra vs Seedance 原貼文（Atlas Cloud 轉述）
2. Dreamina Clay Renderer 官方頁
3. 太空電梯部落客的原始貼文（Sina 稿是 AI 生成的二手）
4. 各影片模型運鏡功能要回官方頁，不能用 SEO 彙整站的數字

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

# 作品庫：92 件專業作品拆出來的手法

2026-12-07 收集，分四類：技術概念圖解 25、編輯部視覺解說 19、解說影片畫面 25、設計工作室與圖解 23。每件都打開圖看過；RE:LAB 系列另見 `relab-method.md`。這裡只收可借鏡度 4–5 的作品。圖只用來學手法，不准拿來當素材（`metaphor-catalog.md`「圖示與插圖素材」）。

## 四類作品都出現的手法（最可靠）

| 手法 | 怎麼做 | 例 |
|---|---|---|
| 同一張圖、一次只改一處 | 骨架不動，下一鏡只改一段、加一個措施或換一個數字；差異就是重點，觀眾不用重讀座標 | tech 12→13、newsroom 06 El País 房間、video 15 TLDR 公式、studio S01 水庫左右格 |
| 結構先畫完、講到哪亮哪 | 完整結構先以灰色出現，旁白講到哪一項，哪一項上強調色；全片固定同一個「正在講」色 | video 01/04/14/16、tech 13、newsroom 05 |
| 真實內容取代抽象框 | 真 JSON、真 prompt、真輸出牆、真文件加螢光筆；資料本身就是畫面 | tech 07/11/20、newsroom 02 BabyGPT、13 Bloomberg 臉牆、video 10 WSJ 文件 |
| 大數字換成實物＋分級縮放 | 單位換成書、瓶子、垃圾山；一級一級放大，每級配熟悉的尺度物；最後收成兩端＋倍率大字 | newsroom 11 塑膠瓶、video 02/18、studio S13 |
| 主體＋部位＋放大圓 | 中央一個大主體，部位用編號或放大圓接出，引線只轉一次彎；之後各段都從同一張總覽 zoom-in | studio S05/S22/S23、tech 01 |
| 劈兩半只改一個變數 | 左右同構圖，只讓那個變數變形，強調色給差最大處 | studio S01/S08/S16、tech 09、video 03/07 |
| 結論寫在圖上 | 註解卡帶數字放在圖內空白處；破除誤解的句子放最醒目位置 | tech 21、studio S01「のではない」 |

## 補充規則（跟既有規則的關係）

- **角色色 vs 強調色**：技術圖常把固定角色配固定顏色（思考／行動／觀察三色）。可以，但條件是：整支影片固定、最多 3 色、只當圖例用；「正在講」的強調色仍然每個畫面只有一處。
- **未選中的保留、降透明度**（tech 17/18）：講「選擇」（工具、專家、文件）時，沒被選的留在畫面上、降到 30%，比刪掉更能說明有選擇發生。
- **迴圈要畫邊界與終止條件**（tech 04/14）：虛線框圈出迴圈範圍，框角寫「直到測試通過」；子代理底下畫自轉小箭頭。
- **固定一個視窗當舞台**（newsroom 18/23、video 23）：agent 跑任務時畫面中央固定一個終端機框，框頂時間戳當時間軸，只換框內內容；出錯那一刻框變色。
- **名詞卡和字幕分層**（video 16/17/23）：術語第一次出現時，固定位置放一句話定義卡；字幕只放結論句、固定在底部；圖不跟字幕搶位置。
- **先教一次怎麼讀**（studio S10/S12）：陌生編碼第一次出現時，放一個灰色示範（「這片葉子＝一個國家」）。
- **先演一次機制，再給統計**（newsroom 10/18、06）：先走一個例子，再拉遠看全體。

## AI／agent 主題速查

| 要講的 | 用哪招 | 參考 |
|---|---|---|
| agent 由什麼組成 | 主體＋部位，只有主體上色；工具名用等寬字加 `()` | tech 01/02/05、studio S05 |
| 工具呼叫 | 第一輪真實 JSON，之後縮成三色條重複；「說了 vs 做了」＝手停半空 vs 按下 | tech 07、本 skill L01 b05 稿 |
| agent loop／重試 | 虛線框圈迴圈＋終止條件；或固定終端機視窗逐步換內容 | tech 04/14、newsroom 18 |
| 上下文視窗 | 固定大小的容器加剪刀，素材依類別上色，放不下的剪掉；或水槽剖面「進 100／留 80／丟 20」 | tech 10/11、studio S01 |
| 記憶檢索 | 每條記憶一張卡，卡下寫分數，最高分滑進上下文框 | tech 08 |
| RAG 改進 | 灰色基準圖，下一鏡只把改動段上色 | tech 12→13 |
| 推理／test-time compute | 左右同題同模型，右邊多出一列推理步驟 | tech 09 |
| attention／機率 | token 列，焦點詞強調色，其他詞同一色階深淺表示權重 | newsroom 01 FT、video 01/03 |
| 評估可靠度 | 同起點分岔兩條線（pass@k vs pass^k），數字寫在註解卡 | tech 21 |
| 多層防護 | 瑞士起司，紅箭頭逐層飛過，一條穿透全部 | tech 22、newsroom 15 Iron Dome 距離軸 |
| guardrail／加一層少錯幾次 | 同一場景每次只加一個措施，失敗節點變色、計數器跟著變 | newsroom 06/03 |
| 公式（成本、預算、分數） | 文字公式逐項組出，數值放膠囊，換情境只換膠囊 | video 15 |
| 規模（token 數、參數量） | 實物＋分級縮放＋地標；跨量級用弧線接力 | newsroom 11、studio S13、video 02 |
| 已見 vs 未見（訓練 vs 推論、已索引 vs 未索引） | 一條地平線，上下用垂直細線串起同一項 | studio S18/S19 |

## 作品索引

## 技術概念圖解（24 件，可借鏡度 4–5）

| # | 作品 | 可搬的一招 | 分 |
|---|---|---|---|
| 01 | [LLM Powered Autonomous Agents — 總覽圖](https://lilianweng.github.io/posts/2023-06-23-agent/) | 講 agent 架構時，中心只上一個強調色，四個部位一律灰；工具名用等寬字＋`()`，觀眾一眼就懂它是「可呼叫的函式」。 | 4 |
| 02 | [The augmented LLM](https://www.anthropic.com/engineering/building-effective-agents) | 講 RAG／工具／記憶差異時，三者都畫成同一種外掛框，差別只寫在連線上的動詞對——「查／回」「呼叫／回應」「讀／寫」，一張圖講清三種互動方式。 | 5 |
| 03 | [Self-attention 視覺化（"it" 指誰）](https://jalammar.github.io/illustrated-transformer/) | 講「上下文裡模型到底看了什麼」時，用一個有歧義的中文句子，焦點詞灰底、被關注的詞用單色濃淡，線的透明度＝權重。 | 5 |
| 04 | [Coding agent 的高階流程（循序圖）](https://www.anthropic.com/engineering/building-effective-agents) | 講 agent loop 時，用四條泳道（人／介面／模型／環境），把重試區塊用虛線框圈起來，框角寫「直到測試通過」——觀眾一看就知道迴圈在哪、何時停。 | 5 |
| 05 | [Agent 的感知—規劃—行動迴圈](https://newsletter.maartengrootendorst.com/p/a-visual-guide-to-llm-agents) | 講「LLM＋工具＋記憶」時，把工具與記憶畫成貼在模型底部的兩個深色標籤，而不是另開兩個框拉線——比例小、從屬關係立即清楚。 | 5 |
| 06 | [從 prompt 到 agent 的自主程度光譜](https://newsletter.maartengrootendorst.com/p/a-visual-guide-to-llm-agents) | 講「workflow vs agent」時，用三列同骨架的流程，從上到下只在中間段加東西，右邊放一根自主度刻度尺——觀眾比的是「多了什麼」。 | 5 |
| 07 | [ReAct 一輪的實際內容](https://newsletter.maartengrootendorst.com/p/a-visual-guide-to-llm-agents) | 講工具呼叫時，第一輪放真實 JSON（中文例子），後面幾輪縮成「思考…／行動…／觀察…」三色色條，觀眾知道是同一件事在重複。 | 5 |
| 08 | [記憶檢索打分（Generative Agents）](https://newsletter.maartengrootendorst.com/p/a-visual-guide-to-llm-agents) | 講長期記憶時，把每條記憶畫成一張卡，卡下寫「總分＝新近＋重要＋相關」的實際數字，最高分那張滑進上下文框——把「檢索」變成看得見的排名。 | 5 |
| 09 | [一般 LLM vs 推理型 LLM](https://newsletter.maartengrootendorst.com/p/a-visual-guide-to-llm-agents) | 講 thinking / test-time compute 時，左右放同一題、同一模型框，右側多出的推理步驟疊成一列，觀眾一眼看到「多出來的那段」就是成本與準確度的來源。 | 5 |
| 10 | [Prompt engineering vs context engineering](https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents) | 講上下文工程時，左邊一大池彩色小卡（文件／工具／記憶），中間一個「篩選」箭頭，右邊固定大小的窗口只裝得下幾張，底部放剪刀——容量限制變成實物。 | 5 |
| 11 | [System prompt 的校準光譜](https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents) | 講「提示詞寫多詳細」或任何「過猶不及」概念，用一條兩端紅中間綠的色帶，三個釘子各掛一張真實中文範例，讓卡片的長短自己作證。 | 5 |
| 12 | [Standard RAG](https://www.anthropic.com/news/contextual-retrieval) | 講 RAG 時，先用兩塊底板切「事前準備／查詢當下」，框只放處理器、資料名稱寫在線上；整張灰，只讓模型那一點上色。 | 4 |
| 13 | [Contextual Retrieval preprocessing（同圖變形）](https://www.anthropic.com/news/contextual-retrieval) | 影片講「X 方法改進了哪裡」時，先播 12 式的灰色基準圖，下一鏡同一張圖只把改動段變藍、其餘保持灰並推出畫面——差異就是唯一的顏色。 | 5 |
| 14 | [多代理研究系統架構](https://www.anthropic.com/engineering/multi-agent-research-system) | 講 subagent／平行處理時，每個子代理框下畫一個小自轉迴圈箭頭——不用解釋，觀眾就懂「每個都是獨立在跑的 agent」。 | 4 |
| 16 | [Q／K／V 向量的色塊表示](https://jalammar.github.io/illustrated-transformer/) | 講 embedding 或任何「把東西變成數字」時，把向量畫成一排小方格並固定顏色；之後整支影片只要出現該色方格，觀眾就知道是同一種東西。 | 5 |
| 17 | [MoE：每個 token 走不同專家](https://newsletter.maartengrootendorst.com/p/a-visual-guide-to-mixture-of-experts) | 講路由（MoE、model router、工具選擇）時，同一組格子重複三次，只換亮起來的那格與連線路徑，觀眾看到「每次走的路不一樣」。 | 5 |
| 18 | [MoE layer 內部（router 打分→選專家）](https://newsletter.maartengrootendorst.com/p/a-visual-guide-to-mixture-of-experts) | 講「被選中 vs 沒被選中」（工具、專家、文件），未選中者保留在畫面但降到 30% 透明度，比直接刪掉更能說明「有選擇發生」。 | 4 |
| 19 | [Transformer Explainer](https://poloclub.github.io/transformer-explainer/) | 講資料「流過」模型時，每個 token 畫成一條半透明緞帶從左流到右，在注意力處分叉成三色——比方框箭頭更有「流動」感，適合影片動畫。 | 4 |
| 20 | [單輪評測 vs agent 評測](https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents) | 講 agent 評測時，在 agent 輸出末尾放一個「我完成了！」標籤（唯一強調色），旁邊評分框寫「跑測試確認」——把「自稱完成≠真的完成」變成一個畫面笑點。 | 5 |
| 21 | [pass@k vs pass^k](https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents) | 講可靠性／重試時，畫同一起點分岔的兩條線，註解卡寫「跑 3 次：至少一次對 97%，每次都對 39%」——數字放在卡片上，不放在軸上。 | 5 |
| 22 | [品質的瑞士起司模型](https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents) | 講多層防護（評測、人工審、上線監控／或 guardrail）時用三片起司，紅箭頭有的被擋、有一條穿透全部——影片可以讓箭頭逐層飛過。 | 5 |
| 23 | [LLM 評估的良性循環](https://hamel.dev/blog/posts/evals/) | 講 eval 驅動開發時，整張黑白線稿，只把「評估」那顆圓塗黃放正中——強調色的位置就是論點。 | 4 |
| 24 | [Virtual memory（zine 單頁）](https://wizardzines.com/comics/virtual-memory/) | 講 agent 與工具、harness 的互動時，把模型、工具、環境畫成有臉的小方塊互相對話（「我要呼叫 search」「好，這是結果」），新術語第一次出現時才上色。 | 4 |
| 25 | [LLM Visualization（nano-gpt 3D 走讀）](https://bbycroft.net/llm) | 長片開頭放一張全架構小地圖，之後每段講到某模組時，角落小地圖上那格亮起——觀眾永遠知道「現在在哪」。切換模型規模的手法也可用來比較小模型 vs 大模型的體積。 | 4 |

## 編輯部視覺解說（17 件，可借鏡度 4–5）

| # | 作品 | 可搬的一招 | 分 |
|---|---|---|---|
| 01 | [Generative AI exists because of the transformer](https://ig.ft.com/generative-ai/) | 講 attention 時，把整句話排成虛線 token 框，焦點詞塗橘，其他詞用同一個藍色階依權重塗深淺，旁白提到哪個詞，字幕裡那個詞也套同色底。 | 5 |
| 04 | [Life in the camps（羅興亞難民營）](https://fingfx.thomsonreuters.com/gfx/rngs/MYANMAR-ROHINGYA/010051VB46G/index.html) | 講「一個值遠超標準」時，畫一條水平數線，標準值是一根黑豎線，各案例是橘點，最誇張的那點在線尾直接寫數字（如「context 用到 115k / 建議 20k」）。 | 4 |
| 06 | [A room, a bar and a classroom: how the coronavirus is spread through the air](https://elpais.com/especiales/coronavirus-covid-19/a-room-a-bar-and-a-class-how-the-coronavirus-is-spread-through-the-air/) | 講「加一層防護就少幾次失敗」（例如 guardrail、eval、重試）時，固定同一張等角場景，每次只開一個開關，失敗的節點從綠變紅，右上角時鐘或計數器同步變。 | 5 |
| 08 | [Women's Pockets are Inferior.](https://pudding.cool/2018/08/pockets/) | 講「context window 裝不裝得下」時，畫一個實際比例的容器輪廓，把文件、程式碼庫、對話紀錄的圖示依真實 token 數縮放丟進去，塞不進的變淡。 | 5 |
| 10 | [Are Pop Lyrics Getting More Repetitive?](https://pudding.cool/2017/05/song-repetition/) | 講 tokenizer 或 KV cache 重用時，拿一段真實文字逐步演示：重複片段被換成色塊，旁邊計數器顯示「原本 247 → 現在 133」，演完才給整體統計。 | 5 |
| 11 | [Drowning in plastic](https://graphics.reuters.com/ENVIRONMENT-PLASTIC/0100B275155/index.html) | 講「訓練用了 15 兆 token」時，把 token 換成實體書頁堆高，依時間或規模分級，每一級旁邊放一個觀眾熟悉的地標（台北 101），角落放「你看這段影片時，模型又讀了 X 頁」的計數器。 | 5 |
| 02 | [Let Us Show You How GPT Works — Using Jane Austen（頁內標題：Watch an A.I. Learn to Write by Reading Nothing but …）](https://www.nytimes.com/interactive/2023/04/26/upshot/gpt-from-scratch.html（本機被擋，改看) | 講「訓練／微調前後差在哪」時，固定同一個 prompt，把 3 個檢查點的輸出排成三欄，欄頭只寫步數，不加任何解說，讓觀眾自己讀出差異。 | 5 |
| 03 | [Why outbreaks like coronavirus spread exponentially, and how to "flatten the curve"](https://www.washingtonpost.com/graphics/2020/world/corona-simulator/（本機與) | 講 agent 錯誤在多步驟裡擴散（或 prompt injection 在多 agent 間傳播）時，用一群小點模擬：被污染的點變橘，上方同步長出面積圖，再放一道「隔離牆」（權限邊界）重跑一次比較。 | 5 |
| 05 | [What's Really Warming the World?](https://www.bloomberg.com/graphics/2015-whats-warming-the-world/（本機擋，看) | 講「模型答錯是因為哪一個原因」（檢索沒撈到？prompt 寫錯？模型能力不足？）時，固定一條真實表現線，一次疊一個假設的預測線，對不上就淡出，最後留下吻合的那條，標籤貼在線尾。 | 5 |
| 13 | [Humans Are Biased. Generative AI Is Even Worse（Generative AI Takes Stereotypes and Bias From Bad to Worse）](https://www.bloomberg.com/graphics/2023-generative-ai-bias/（本機擋，用) | 講模型偏差或輸出分布時，把同一個 prompt 跑 100 次的結果鋪成一面牆，prompt 用打字機字體疊在牆中央、關鍵詞加粗，換一個詞就換一面牆，讓觀眾直接看分布而不是看平均數。 | 5 |
| 15 | [Israel's Iron Dome — How layers of air defences protected the country](https://www.reuters.com/graphics/ISRAEL-PALESTINIANS/IRAN-DEFENCE/mypmkljzopr/) | 講 guardrail 多層防禦（輸入過濾 → 模型拒答 → 輸出檢查 → 人工審核）時，畫一條橫軸代表「離使用者多遠」，每一層是一道弧線攔截點，來襲的惡意請求用紫線、攔截用橘色星號。 | 5 |
| 17 | [North Korea's trash balloons explained（IIB 作品名 A torrent of trash）](https://www.reuters.com/graphics/NORTHKOREA-SOUTHKOREA/TRASH/klvynygmjpg/) | 講「一次對話其實送出幾十次 API 呼叫」時，開場讓整個畫面冒出同色的小氣泡（每顆一個請求），旁白講數字時氣泡持續湧出；下一幕再拆開一顆氣泡看裡面有什麼。 | 4 |
| 18 | [交友×PUA×假投資：分解「沉浸式詐騙」手法，你需要的4個反制手段](https://www.twreporter.org/a/online-scams-solutions) | 講 agent 執行一個任務的完整過程時，畫面正中固定一個「終端機／瀏覽器視窗」框，捲動或時間推進時只換框內內容（搜尋 → 讀檔 → 改檔 → 出錯），框頂的時間戳就是時間軸，出錯那一刻用一個視覺事件（框變紅、裂開）。 | 5 |
| 20 | [The China ship](https://multimedia.scmp.com/culture/article/SCMP-printed-graphics-memory/lonelyGraphics/201802A168.html（本機被驗證頁擋，用) | 講「一個 agent 系統的全貌」時，中央畫一個大主體（agent 本體剖面：記憶、工具、規劃器），四周各放一個小模組（失敗案例、版本演進剪影、時間軸），每個標註都是「粗體名詞＋一行說明」用細線拉到部位。 | 4 |
| 21 | [How the Virus Got Out](https://www.nytimes.com/interactive/2020/03/22/world/coronavirus-spread.html（本機擋；archive) | 講「資料從哪裡流向哪裡」（例如訓練資料來源 → 模型，或請求從使用者 → 多個服務）時，用一大群流動的小點表示流量，目的地用另一色的點團大小表示累積量，旁白提到的名詞在字幕裡用同一個顏色。 | 4 |
| 22 | [0403花蓮震後追蹤：太魯閣如何重建？](https://www.cw.com.tw/graphics/aftermath-of-hualien-earthquake-2024/) | 講「一個 codebase 裡有多少地方被 AI 改過／有多少段落是幻覺」時，把原文或原始碼縮小成灰綠紋理，把受影響的部分直接塗實心橘，鏡頭慢慢平移，不加數字，最後才在角落給比例。 | 4 |
| 23 | [AI Is Draining Water From Areas That Need It Most](https://www.bloomberg.com/graphics/2025-ai-impacts-data-centers-water-data/（Firecrawl) | 講「一次 API 呼叫背後的實體成本」時，從聊天泡泡拉一條細線落到地圖或機房上的一個點，同一個動作重複幾次（每個 prompt 一條線），點逐漸變多。 | 4 |

## 解說影片畫面（23 件，可借鏡度 4–5）

| # | 作品 | 可搬的一招 | 分 |
|---|---|---|---|
| 01 | [LLM 預測下一個字：模型方塊＋機率長條](https://www.youtube.com/watch?v=LPZh9BOjkQs&t=72s) |  | 5 |
| 02 | [時間尺度的階梯](https://www.youtube.com/watch?v=LPZh9BOjkQs&t=218s) |  | 5 |
| 03 | [Attention：同一個字因上下文變義](https://www.youtube.com/watch?v=LPZh9BOjkQs&t=322s) |  | 5 |
| 04 | [把模型內部數字欄位逐欄點亮](https://www.youtube.com/watch?v=j2knrqAzYVY&t=85s) |  | 4 |
| 05 | [算式裡只亮一個運算元](https://www.youtube.com/watch?v=rKV5JcALQoQ&t=130s) |  | 5 |
| 07 | [prompt 卡＋由字拼成的意象](https://www.youtube.com/watch?v=rKV5JcALQoQ&t=165s) |  | 4 |
| 08 | [循環交易的球體網路](https://www.youtube.com/watch?v=9yy_Wz0BbyU&t=152s) |  | 4 |
| 09 | [負向水平長條：只有一條往右](https://www.youtube.com/watch?v=9yy_Wz0BbyU&t=193s) |  | 5 |
| 10 | [原始文件＋重畫的圖並排](https://www.youtube.com/watch?v=zPiJKJuQ7i0&t=238s) |  | 5 |
| 11 | [空拍底圖上的一個大數字](https://www.youtube.com/watch?v=zPiJKJuQ7i0&t=376s) |  | 4 |
| 12 | [兩條線＋事件虛線](https://www.youtube.com/watch?v=j2QEieIiiXg&t=437s) |  | 5 |
| 13 | [長序列裡發光的一段](https://www.youtube.com/watch?v=j2QEieIiiXg&t=755s) |  | 5 |
| 14 | [時間軸上的標籤氣泡](https://www.youtube.com/watch?v=ujkD4SxPKOI&t=119s) |  | 5 |
| 15 | [公式逐項組出來](https://www.youtube.com/watch?v=KCmjoIyuhKw&t=172s) |  | 5 |
| 16 | [條列逐項點亮（台灣）](https://www.youtube.com/watch?v=Je3O29M5SLc&t=99s) |  | 4 |
| 17 | [時間線分岔成流程框](https://www.youtube.com/watch?v=Je3O29M5SLc&t=172s) |  | 4 |
| 18 | [垃圾山本身就是長條（台灣）](https://www.youtube.com/watch?v=HWY4upGIa0k&t=22s) |  | 5 |
| 19 | [地圖上的點飛進長條圖](https://www.youtube.com/watch?v=HWY4upGIa0k&t=129s) |  | 4 |
| 20 | [在印出來的圖上手寫標註（台灣）](https://www.youtube.com/watch?v=HWY4upGIa0k&t=210s) |  | 4 |
| 21 | [用書架比喻資料量](https://www.youtube.com/watch?v=a2DgdsE86ts&t=201s) |  | 5 |
| 22 | [堆疊長條：一條 92%，其他擠在尾巴](https://www.youtube.com/watch?v=a2DgdsE86ts&t=312s) |  | 5 |
| 23 | [對談影片的名詞卡](https://www.youtube.com/watch?v=tBjgCj_dGZM&t=400s) |  | 5 |
| 24 | [藍圖風格的車＋逐個出現的引線標註](https://www.youtube.com/watch?v=2hx9r7JE6mg&t=328s) |  | 5 |

## 設計工作室與圖解（19 件，可借鏡度 4–5）

| # | 作品 | 可搬的一招 | 分 |
|---|---|---|---|
| S01 | [緊急放流（異常洪水時防災操作）とは](https://www.lycorp.co.jp/ja/news/release/016516/) | 講 context window 截斷、rate limit、KV cache 時，畫一個「水槽」剖面，左格「正常：進 100、留 80、丟 20」，右格「超量：進 100、原樣丟 100」。數字寫在水上，結論句用紅色寫「不是整段丟掉」，專門用來破除誤解。 | 5 |
| S02 | [キキクル（危険度分布）の確認の仕方／色に応じた行動の例](https://prtimes.jp/main/html/rd/p/000000054.000098822.html) | 講 agent 權限分級或 guardrail 等級（自動執行／詢問／禁止）時，用同一個場景插圖按等級逐列變形，並在關鍵門檻畫一條分隔線寫上行動句。 | 5 |
| S03 | [City Struggles（New York Observer）＋ Fluid Retention（The Atlantic）](https://www.johngrimwade.com/blog/2016/10/03/nigel-holmes-on-humor/) | 講「context 被塞爆」時，把 LLM 畫成一個人或容器，token 用量折線畫在肚子裡，水面就是上限；講「成本壓縮」時，皮帶勒住一張架構圖。 | 5 |
| S04 | [The Pinch on Paychecks](https://www.johngrimwade.com/blog/2016/10/03/nigel-holmes-on-humor/) | 講某個 benchmark 分數飽和或下滑時，折線末端畫成箭頭指向一個角色（例如工程師皺眉），轉折點就是故事點。 | 4 |
| S05 | [The Big Handshake（Apollo–Soyuz）](https://www.printmag.com/daily-heller/the-daily-heller-nigel-holmes-on-joyful-data/) | 講「兩個 agent／兩個系統怎麼交接（handoff）」時，在介面接點畫一個握手，左右兩側用兩種陣營色，部位用編號圓圈。 | 4 |
| S06 | [A View on Despair](https://www.informationisbeautifulawards.com/showcase/4313-a-view-on-despair) | 講 agent 一次執行裡的工具呼叫組成時，每次呼叫畫一個小物件（搜尋＝放大鏡、讀檔＝紙、執行＝齒輪），整片排成風景或街景，讓數量和組成一眼看出來。主畫面不標字，下一格再給圖例。 | 5 |
| S07 | [The Fader 紙飛機（全球移民統計）](https://eyeondesign.aiga.org/mona-chalabis-interactive-infographic-for-the-fader-is-an-origami-airplane-of-migrant-statistics/) | 講「一個 prompt 的 token 預算被誰吃掉」時，把一張紙依比例摺起來：system prompt、工具定義、對話歷史、使用者問題各占一摺，最後剩下的一小摺才是模型真正能「飛」的空間。 | 4 |
| S08 | [The Whitest / Blackest Jobs in the U.S.（《Ten Lives》內頁）](https://www.itsnicethat.com/features/mona-chalabi-ten-lives-illustration-spotlight-091126) | 比較兩種方案（例如 RAG 和長 context）各自擅長的任務時，左右背對背排長條，最上面一列放「平均」當基準，長條末端站一個代表任務的小角色。 | 4 |
| S09 | [Poppy Field](http://www.poppyfield.org/) | 講模型發表時間線時，每個模型是一朵花：莖從開始訓練拉到發表，花的大小代表參數量或算力，只標兩三朵最重要的。 | 4 |
| S10 | [Life Expectancy（Shapes of Inequalities 之一）](https://www.designboom.com/design/data-federica-fragapane-soft-forms-hard-facts-inequalities-shapes-triennale-milano-interview-06-08-2025/) | 比較兩個模型的推理長度或步數時，用「一步一條線」畫成兩片葉子並排，最左邊放一片灰色示範葉教觀眾怎麼讀。 | 4 |
| S13 | [Codebases — Millions of lines of code](https://www.informationisbeautiful.net/visualizations/million-lines-of-code/) | 講模型參數量從 1B 到 1T、context 從 4K 到 1M 時，用「尺度斷層＋弧線接力」，每換一個量級就把上一段的最大者帶下來當新尺度的最小單位。影片裡就是一連串 zoom-out。 | 5 |
| S15 | [The $100 Trillion World Economy](https://www.visualcapitalist.com/100-trillion-global-economy/) | 講「各家 AI 公司或模型的市占」時，畫一個圓餅 Voronoi，公司名沿圓周排，四角放 3–4 張故事卡，主畫面不加任何軸。 | 4 |
| S16 | [2024 Global Wealth Pyramid](https://www.visualcapitalist.com/the-global-distribution-of-wealth-shown-in-one-pyramid/) | 講「1% 的請求吃掉一半 token 或成本」時，左邊是請求數的正金字塔，右邊是成本的倒金字塔，結論句用小箭頭指到塔尖。 | 5 |
| S18 | [Global Data Map：シェールガス生産 北米で急拡大](http://www.tubegraphics.co.jp/interviewNikkeiDesign.html) | 講「模型已用的能力 vs 潛在能力」或「已索引 vs 未索引資料」時，畫一條地平線，上面是看得見的部分，下面是埋著的部分，用垂直細線把同一個項目的上下兩部分串起來。 | 5 |
| S19 | [コンセプト＋軸＋スパイス（インフォグラフィックス制作の考え方）](https://www.jagat.or.jp/archives/41339) | 講「訓練資料 → 預訓練 → SFT → RLHF → 可用的助手」時，畫成一座從地底長上來的塔，地底散著原始 token，每一層是一個節點，頂端站一個使用者。 | 4 |
| S20 | [熊熊不一樣（世界上只有八種熊）](https://pansci.asia/archives/98839) | 比較八個開源模型時排成「指認排排站」：背景刻度線代表參數量，每個模型舉一張牌子寫 benchmark 分數，下一格再逐一放大單個模型卡。 | 5 |
| S21 | [人體（骨骼／肌肉／關節）系列](https://www.designboom.com/design/peter-grundy-grundini-interview/) | 講「一個 LLM 能做的 5 件事」或「tool 的 5 種用途」時，用同一個主體圖示（例如一個方塊大腦），每格只加一個物件：加鎖＝安全、加放大鏡＝搜尋、加齒輪＝執行。全片固定同一套 4 色。 | 5 |
| S22 | [Britain's games habit（The Guardian G2 graphic）](https://www.designboom.com/design/peter-grundy-grundini-interview/) | 做一集「agent 一覽」的總覽畫面時，把一個 agent 主體（例如機器人或終端機）當整張容器，每個部位放一個子問題（記憶、工具、規劃、評測），用 1–5 編號，後面每一段影片從這張圖放大進去。 | 4 |
| S23 | [Black Holes（infographic poster）](https://shop-us.kurzgesagt.org/products/black-holes-infographic-poster) | 講 transformer 一個 block 時，中央畫大主體，四五個放大圓分別放 attention、FFN、殘差、LayerNorm，用粉色細引線接回主體；講「一次 inference vs 一次訓練要多久」時，直接用一串很長的數字字串表現量級差。 | 5 |

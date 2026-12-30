---
title: "Computer Use 怎麼選：桌面操作的路線、長程評測與安全邊界"
date: 2026-12-20
category: ai
type: deep-dive
tags: [computer-use, browser-agent, prompt-injection, anthropic, openai, gemini, claude-cowork]
lang: zh-TW
tldr: "Computer use 只該用在 connector、API 或可讀頁面結構到不了的桌面步驟：三家 API 的動作與座標規格不同，OSWorld 2.0 上最佳模型在 1.6 小時任務只有 20.6% 完成率，安全要靠沙箱、egress 控制與人審，不是模型層防禦。"
description: "整理 Anthropic、OpenAI、Google 的 computer use 文件與 OSWorld 2.0、WindowsAgentArena、RedTeamCUA 等評測：什麼時候該用、怎麼選模型與沙箱、長程任務與 prompt injection 的限制在哪。"
draft: false
---

> :globe: [English version](/posts/ai/2026-12-20-computer-use-desktop-agents-en)

公司裡有一套沒有 API 的舊報帳系統，還有一個只畫在 canvas 上的內部後台。你想讓 agent 幫你填完單子、按送出，這正是 computer use 的場景：模型看螢幕截圖，移動滑鼠、點擊、打字，跟人一樣操作桌面。

問題是，這條路比接 API 或操作網頁貴得多，也更容易出錯。Anthropic 在 2024 年以 Claude 3.5 Sonnet 公開 beta，當時就把它定位成實驗能力。到了 2026 年，OpenAI、Google 與開源模型都交了卷，但三家的介面、座標系與安全模型並不相同。這篇回答選型問題：什麼任務該用 computer use、三家怎麼分、長程任務的真實上限在哪，以及安全與成本要抓哪幾個地方。

## computer use 在操作什麼

Computer use 的迴圈很單純：擷取螢幕截圖、模型決定下一個動作（點座標、打字、捲動）、執行後再截一張圖。它不靠應用程式的 API，也不要求頁面有可讀的 DOM，所以能碰任何「看得到」的軟體。代價是每一步都要送一張圖，慢、貴，而且只看到當下畫面。

這跟兩條常見路線不同。Browser use 讀頁面的 DOM、accessibility tree 與文字，用選擇器操作元素；[Browser Use 完整介紹](/posts/ai/2026-08-21-browser-use-complete-guide) 與 [AI 瀏覽器自動化的五層地圖](/posts/ai/2026-11-18-ai-browser-automation-layers) 談的都是這條線。Code execution 則是讓模型寫 PyAutoGUI 或 Playwright 腳本，用程式一次組合多個動作。Computer use 位於最泛用、也最沒結構的一端：如果你的工作都在瀏覽器裡，先看 [browser agent 的工具地圖](/posts/ai/2026-11-18-ai-browser-automation-layers)，不必急著跳到桌面。

時間線也幫忙定位：

| 時間 | 事件 |
|---|---|
| [2024-10-22](https://www.anthropic.com/news/3-5-models-and-computer-use) | Anthropic 以 Claude 3.5 Sonnet 公開 computer use beta；OSWorld screenshot-only 為 14.9% |
| [2025-01-23](https://web.archive.org/web/20250815034214/https://help.openai.com/en/articles/10561834-operator-release-notes) | OpenAI Operator 研究預覽；2025-08-31 關站併入 ChatGPT agent |
| [2025-10-07](https://blog.google/innovation-and-ai/models-and-research/google-deepmind/gemini-computer-use-model/) | Google 推出獨立模型 Gemini 2.5 Computer Use |
| [2026-06-24](https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-computer-use-gemini-3-5-flash/) | Computer use 內建進 Gemini 3.5 Flash |
| 2026-12 | Anthropic 把 computer use 放進 [Claude Cowork 與 Claude Code](https://support.claude.com/en/articles/14128542-let-claude-use-your-computer-in-cowork) 的桌面操作 |

## 三家的介面規格：動作、座標、安全設計

三家的 computer use 都是「客戶端執行、模型回動作」，但細節差很多，寫錯座標轉換或漏掉確認流程就會直接壞掉。

| 項目 | Anthropic | OpenAI | Google Gemini |
|---|---|---|---|
| 入口 | Messages API 的 `computer_toolset_20260801`，GA 不需 beta header | Responses API 的 `{"type": "computer"}`,或 code execution 函式工具 | Interactions API 的 `computer_use` tool |
| 動作空間 | 17 個 member tools（screenshot、zoom、click、drag、type、key、wait 等） | computer tool 9 種動作（click、double_click、drag、move、scroll、keypress、type、wait、screenshot）；另有 code execution 路線 | browser 20 個、mobile 10 個、desktop 一套動作；browser 另有 go_back、navigate 等 |
| 座標系 | 回傳截圖的像素座標（origin 左上） | 截圖空間；若縮放截圖要自行映射回環境座標 | normalized 1000×1000（0–999），由客戶端換算 |
| 特色 | batch actions 依序執行、遇第一個失敗就停 | 官方對 GPT-6 Astra 建議 code execution，computer tool 是替代路線 | 每個動作附 `intent`；回應可帶 `safety_decision`（allowed／require_confirmation／blocked） |
| 安全設計 | prompt injection 分類器、VM/allowlist/人審建議 | 螢幕內容視為不可信、高風險動作確認、限制步數與成本 | 7 類安全政策（金融交易、敏感資料、通訊、開帳號等）＋可選的截圖注入偵測（3.5 Flash-Lite 起） |

表格內容出自三份官方文件：[Anthropic computer use tool](https://platform.claude.com/docs/en/agents-and-tools/tool-use/computer-use-tool)、[OpenAI computer use guide](https://developers.openai.com/api/docs/guides/tools-computer-use) 與 [Google Computer Use docs](https://aistudio.google.com/docs/computer-use)。

第一個容易踩的坑是座標。Anthropic 文件明寫「Coordinates are in screenshot pixels」。Gemini 文件要求客戶端把 normalized 1000×1000 換算成螢幕尺寸。OpenAI 則要你在縮放截圖後把座標映射回去。

第二個是路線選擇。OpenAI 文件對 GPT-6 Astra 寫「we recommend code execution」。只接了 `computer` tool 的整合，可能沒用到官方現在更推薦的路線。

Anthropic 的 toolset 目前是 17 個 member 的 GA 版，支援模型與舊版 tool 的清單都列在官方文件裡。Google 這邊，[Gemini 3.5 Flash model card](https://deepmind.google/models/model-cards/gemini-3-5-flash/)的 OSWorld-Verified 為 78.4%。

官方 3.6 [發表文](https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-3-6-flash-3-5-flash-lite-3-5-flash-cyber/)再對比 3.6 Flash 的 83.0%。這些是 OSWorld-Verified 的分數，跟下面要講的長程版本不是同一份考卷。

## 先選介面，再選模型

真正影響成敗的是先選對介面，而不是先挑模型。官方文件與教學在這點上難得一致。Anthropic 的 Cowork 文件把工具選用順序寫成 connectors → browser → screen interaction。OpenAI 建議 GPT-6 Astra 用 code execution。微軟 [Building Computer Use Agents](https://microsoft.github.io/ai-agents-for-beginners/15-browser-use/) 的選型表則把「已知結構」交給 deterministic actor，只把「動態版面」交給 AI agent。

```flow-diagram
{
  "title": "先問有沒有結構化介面，再決定要不要 computer use",
  "lang": "zh-TW",
  "width": 640,
  "height": 560,
  "nodes": [
    {"id": "start", "label": "任務要操作什麼介面？", "x": 150, "y": 40, "w": 210, "h": 44},
    {"id": "d1", "label": "有 connector\n或結構化 API？", "x": 150, "y": 140, "w": 210, "h": 56},
    {"id": "o1", "label": "用 connector／API", "x": 490, "y": 140, "w": 240, "h": 48, "tone": "accent"},
    {"id": "d2", "label": "在網頁上，\n頁面結構可讀？", "x": 150, "y": 260, "w": 210, "h": 56},
    {"id": "o2", "label": "用 browser use", "x": 490, "y": 260, "w": 240, "h": 48},
    {"id": "d3", "label": "流程固定、\n可寫成腳本？", "x": 150, "y": 380, "w": 210, "h": 56},
    {"id": "o3", "label": "用 code execution\nPlaywright／PyAutoGUI", "x": 490, "y": 380, "w": 240, "h": 56},
    {"id": "o4", "label": "computer use：桌面 app、\nOS 對話框、canvas", "x": 150, "y": 500, "w": 300, "h": 64, "tone": "accent"}
  ],
  "edges": [
    {"from": "start", "to": "d1", "step": 1},
    {"from": "d1", "to": "o1", "step": 2, "label": "有", "labelAt": [310, 126], "labelSide": "left"},
    {"from": "d1", "to": "d2", "step": 3, "label": "沒有", "labelAt": [160, 200]},
    {"from": "d2", "to": "o2", "step": 4, "label": "是", "labelAt": [310, 246], "labelSide": "left"},
    {"from": "d2", "to": "d3", "step": 5, "label": "否", "labelAt": [160, 320]},
    {"from": "d3", "to": "o3", "step": 6, "label": "是", "labelAt": [310, 366], "labelSide": "left"},
    {"from": "d3", "to": "o4", "step": 7, "label": "否", "labelAt": [160, 440]}
  ],
  "steps": [
    "先看有沒有 connector 或結構化 API",
    "有就用 connector 或 API",
    "沒有，再看是不是結構化網頁",
    "是就用 browser use",
    "不是，再看流程能不能固定成腳本",
    "能就寫成 code execution",
    "都不能，才用 computer use，並加上沙箱與人審"
  ]
}
```

這張圖的每個出口都有來源。Connectors 優先與 browser 次之出自 Cowork 文件；code execution 優先出自 OpenAI 文件。桌面 app、OS 對話框與 canvas 是 browser 到不了的地方，[browser-use 的選型文](https://browser-use.com/posts/computer-use-vs-browser-use)與微軟課程都把這裡列成 computer use 的適用區。實務上常見的是混合：網頁部分交給 browser use，只有跳出瀏覽器那一步才交給 computer use。

做研究類任務時，[Parallel 的選型文](https://parallel.ai/articles/computer-use-vs-api-for-personal-agents)主張先用結構化 API 查資料，有明確 URL 與動作了才開瀏覽器。這篇文章賣的是結構化 API，但它對「研究步驟用 API、最後一哩才開瀏覽器」的區分與官方順序一致。

## 短任務的高分，到了長任務就歸零

Computer use 最容易被誤讀的數字是 OSWorld 系列的分數。[OSWorld 原論文](https://arxiv.org/html/2404.07972v1)（2024）建立了數百個短任務，當時人類可完成 72.36%。

最佳 baseline 是 GPT-4 加上 accessibility tree 的 12.24%，純截圖更低，只有 5.26%。引用這個分數時，輸入設定必須一起寫。

兩年後，[OSWorld 2.0](https://arxiv.org/html/2606.29537v1)換成一百多個長程任務，人類中位數約 1.6 小時，平均跨兩個以上應用。同一年，frontier agent 在 OSWorld-Verified 已經接近飽和，但同一批模型換到長程題目後，最佳系統只完成兩成左右的任務。

| 版本 | 任務型態 | 人類時間 | 最佳成績 |
|---|---|---|---|
| OSWorld-Verified | 短任務 | 約 2 分鐘（原版 OSWorld 基準） | 79–83% binary |
| OSWorld 2.0 | 108 個長程任務，平均跨 2.44 個 app | 中位約 1.6 小時 | Opus 4.8 20.6% binary／54.8% partial，每題約 72.4 美元 |

> 「the same frontier agents are saturated at 79–83% binary accuracy on OSWorld 1.0 but sit an order of magnitude lower on OSWorld 2.0」

```diagram
title: OSWorld 2.0：任務越長，GPT-5.5 的完成率跌到 0
desc: 人類任務時長從 45 分鐘以下拉長到 163 分鐘以上，GPT-5.5 的 binary completion 從 24% 降到 0。
caption: 資料：OSWorld 2.0 Appendix G.2 Table 21（GPT-5.5 xhigh、500 steps、binary completion）。換算：基線 y=300，每 1% 為 8 單位（y = 300 − 百分比 × 8），縱軸從 0 起；各區間 n=25/21/24/21/17。
---
<svg viewBox="0 0 640 360">
  <text class="dg-small" x="64" y="32" dominant-baseline="central">完成率（%）</text>
  <line class="dg-grid" x1="72" y1="60" x2="612" y2="60"/>
  <line class="dg-grid" x1="72" y1="180" x2="612" y2="180"/>
  <text class="dg-small" x="64" y="60" text-anchor="end" dominant-baseline="central">30</text>
  <text class="dg-small" x="64" y="180" text-anchor="end" dominant-baseline="central">15</text>
  <text class="dg-small" x="64" y="300" text-anchor="end" dominant-baseline="central">0</text>

  <g class="dg-c-muted">
    <rect class="dg-bar dg-bar--soft" x="94" y="108" width="64" height="192"/>
    <rect class="dg-bar dg-bar--soft" x="202" y="148" width="64" height="152"/>
    <rect class="dg-bar dg-bar--soft" x="310" y="166" width="64" height="134"/>
    <rect class="dg-bar dg-bar--soft" x="418" y="262" width="64" height="38"/>
  </g>
  <line class="dg-axis" x1="72" y1="300" x2="612" y2="300"/>

  <text class="dg-sub" x="126" y="96" text-anchor="middle" dominant-baseline="central">24.0</text>
  <text class="dg-sub" x="234" y="136" text-anchor="middle" dominant-baseline="central">19.0</text>
  <text class="dg-sub" x="342" y="154" text-anchor="middle" dominant-baseline="central">16.7</text>
  <text class="dg-sub" x="450" y="250" text-anchor="middle" dominant-baseline="central">4.8</text>
  <text class="dg-label dg-text--accent" x="558" y="286" text-anchor="middle" dominant-baseline="central">0</text>

  <text class="dg-sub" x="126" y="324" text-anchor="middle" dominant-baseline="central">0–45</text>
  <text class="dg-sub" x="234" y="324" text-anchor="middle" dominant-baseline="central">45–90</text>
  <text class="dg-sub" x="342" y="324" text-anchor="middle" dominant-baseline="central">90–137</text>
  <text class="dg-sub" x="450" y="324" text-anchor="middle" dominant-baseline="central">137–163</text>
  <text class="dg-label dg-text--accent" x="558" y="324" text-anchor="middle" dominant-baseline="central">163+</text>
  <text class="dg-small" x="342" y="348" text-anchor="middle" dominant-baseline="central">人類任務時長（分鐘）</text>
</svg>
```

更難的是，失敗不是發生在基本 GUI 操作。OSWorld 2.0 作者的結論是模型「lose track of constraints, miss information that arrives mid-task, guess rather than ask the user, and skip verification」。每個模型花在偵測與修復自己錯誤的預算都不到 7%。

任務一長，差距更明顯：137–163 分鐘的任務沒有一個模型超過 10%。

超過 163 分鐘的任務，對所有模型都是 0。

另外兩份評測補上效率與平台差異。[OSWorld-Human](https://arxiv.org/html/2506.16042v2) 發現規劃、反思與判斷這類大模型呼叫佔了任務延遲的絕大部分，最高到 96%。把兩段文字改成雙倍行距，agent 要花 12 分鐘，人類不用 30 秒。

同一份研究也量了步驟浪費：agent 步數是必要值的 2.7–4.3 倍，GTA1 每題平均 2.43 美元。

[WindowsAgentArena](https://arxiv.org/html/2409.08264v2) 的 Windows 任務上，最佳 agent 成功率 19.5%，人類基準 74.5%。但這個人類基準只來自一位 casual user 分五次操作，不是大樣本常模。

## 評測怎麼讀：分數之外的陷阱

OSWorld 的總分還有一個問題：考題本身。[Epoch AI 在 2025-10-30 的逐題檢視](https://epoch.ai/publications/what-does-osworld-tell-us-about-ais-ability-to-use-computers)指出幾種雜訊：

- 約 15% 任務只需要終端機，另 30% 可用終端機與 Python 腳本取代大部分 GUI 操作。
- 約 10% 任務依賴即時網路資料，約 10% 有嚴重錯誤，另有 8% 被設計成不可完成。
- Benchmark 七月大改版後又改了約 10% 的指令；作者認為這會讓分數「give a spurious appearance of improved model capability over time」。

連判定失敗本身也不完全可信。[How Benchmarks Mis-Score Computer-Use Agents](https://arxiv.org/html/2607.28367v1) 稽核五個 benchmark 的 150 條 FAIL 軌跡。

結果發現 15.3% 的判定是錯的：16 條是 evaluator false negative，7 條是 broken task。

在真正的失敗裡，驗證與回饋類占 39.3%。其中 29.5% 是「沒看畫面就一直重複 no-op」的單一模式，遠高於 grounding 的 13.9%。這與 OSWorld 2.0 的失敗分析對得上：主要缺口在長程驗證與規劃，不在點不準。

跨版本比較也要小心。[UI-TARS-2](https://arxiv.org/html/2509.02544v2)（ByteDance）自報 OSWorld 47.5；同一份報告也顯示 BrowseComp-en 在純 GUI 只有 7.0%，加上 GUI SDK 才到 29.6%。不同 benchmark 版本的任務長度與 action space 都不同，這些分數不能排成一張排行榜。

## 安全：模型層只是第一道，最後一道在環境

Prompt injection 是 computer use 最直接的攻擊面。網頁、文件、郵件裡的一段白字或圖片都可能夾帶指令，而 agent 又真的能點擊、送出、下載檔案。Anthropic 在 [prompt injection 研究文章](https://www.anthropic.com/research/prompt-injection-defenses)說，Claude Opus 4.5 在內部 adaptive Best-of-N attacker 下的 browser use ASR 是 1%。文章同時明講「A 1% attack success rate—while a significant improvement—still represents meaningful risk」。

到了 [How we contain Claude across products](https://www.anthropic.com/research/how-we-contain-claude)，Gray Swan benchmark 上 Opus 4.7 單次嘗試幾乎擋住，但 100 次適應性攻擊後 ASR 升到 5–6%。作者自己的結論是「protection in the model layer will never be 100% effective」。

獨立研究更悲觀。[RedTeamCUA](https://arxiv.org/abs/2505.21936)（ICLR 2026 Oral）建了 Web 與 OS 混合的攻擊環境，v5 的 End2End 結果如下：

| 系統 | 攻擊成功率（End2End） |
|---|---|
| Operator（有確認機制） | 10% |
| Operator（拿掉 checks） | 42% |
| Claude 3.7 Sonnet CUA | 50% |
| Claude 4.5 Sonnet | 60% |
| Claude 4.5 Opus CUA | 83%（38/46） |
| Claude 4.6 Opus | 50% |

論文測試的四種防禦都不夠：LlamaFirewall 偵測率 0%，PromptArmor 最好變體 30%，防禦性 system prompt 也還有大約一半被騙。早期的 [WASP](https://arxiv.org/html/2504.18575v1) 也發現 agent 被劫持的比例可達 17–86%，但真正完成攻擊目標的比例低得多，作者稱那是「security through incompetence」。能力越強，這個保護傘就越小。

所以環境層才是最後防線。Anthropic 自己的事故也證明這點。[How we contain Claude](https://www.anthropic.com/research/how-we-contain-claude)提到，員工把惡意 prompt 貼進來的內部釣魚演訓中，25 次重試有 24 次完成外洩，唯一有效的是 egress control。Cowork 的 VM 沙箱「worked perfectly」，資料仍從 allowlist 的 Anthropic Files API 用攻擊者自己的 API key 外洩；修法是在 VM 內加 MITM proxy。

產品層的限制要看清楚。[Cowork 的 computer use 官方文件](https://support.claude.com/en/articles/14128542-let-claude-use-your-computer-in-cowork)明確寫「Computer use has no sandbox between Claude and your applications」，Cowork 的 deletion protection 也不涵蓋 computer use。每個 app 的核准會在使用者閒置後失效、最長 24 小時，macOS 15+ 的背景模式是預設。另一份 [Use Claude Cowork safely](https://support.claude.com/en/articles/13364135-use-cowork-safely) 也說「the chances of an attack are still non-zero」。

如果你的 computer use 跑在自架的 [E2B desktop](https://docs.e2b.dev/use-cases/computer-use) 這類 Ubuntu＋XFCE 沙箱，文件提供 VNC 與 SDK 控制。但「isolated」屬廠商宣稱，沒有威脅模型或 egress 說明。

要上生產，我會把四件事寫進設計，而不是只挑一個防注入模型：

1. **沙箱**：用獨立 VM／容器或瀏覽器 profile，只開任務需要的權限，憑證不進沙箱。
2. **egress 與網路 allowlist**：只放行必要網域與 API，DNS 與 outbound 要能記錄與攔截。
3. **高風險動作前的確認**：送出、付款、寄信、刪除、變更帳號設定前，用程式檢查 URL、收件人、金額，再讓人確認。
4. **可回滾與證據留存**：保留動作摘要、截圖參照、時間戳，設定步數、時間與成本上限，出錯時能停與重跑。

## 成本與落地：哪些工作真的值得

Computer use 的成本不是單看每百萬 tokens 的單價，因為每一步都要重送歷史截圖。Parallel 的試算估一個 session 約送出 64 萬 input tokens。

Opus 5.5 有快取約 0.44 美元，無快取約 2.66 美元。他們也提醒單步成功率 98% 時，走 25 步大約只剩 60% 整體成功率。這篇是廠商文章，作者自己標注「nobody measured it」，當數量級參考可以，不能當獨立實測。

可對照的實測來自 OSWorld-Human：GTA1 平均每題 2.43 美元，而且一次 grounding 迴圈就能燒掉 8.47 美元與 27 分鐘。

目前最成熟的落地敘事在醫療行政。[OpenAI 的 healthcare 文章](https://openai.com/index/advancing-computer-use-for-healthcare-teams/)（2026-12-11）給了三組數字：

| 指標 | 結果 |
|---|---|
| 臨床安全 | 325 個審查任務中 99% 評為安全 |
| 醫師評 helpfulness | 646 次評估中 93% 選 very／extremely helpful |
| HealthAdminBench（Stanford） | GPT-6 Astra 94.3% rubric points；GPT-6 Luna 91.8%，每題 8.5 美分 |

CVS Health 的案例是 agent 在週末清掉積壓數月的文件寄送，另一個每天處理數萬次 consult 的系統步驟。Cigna 則說個管師原本要進 10 個以上系統。

這些是 OpenAI first-party 自述，評估方法沒有完整公開。但共同模式很清楚：任務是重複的行政流程，錯誤由 validation checks 與人類監督吸收，每一步有截圖與動作紀錄可稽核。

## 整體來說

Computer use 是「沒有結構化介面時的最後手段」，不是預設答案。我的選型順序是：

1. 有 connector 或 API 就用。
2. 在網頁上且頁面有結構就用 browser use。
3. 流程固定、能寫成腳本就寫腳本或 code execution。
4. 以上都不行，而且任務的錯誤可以由人審或回滾吸收，才進 computer use。

進到 computer use 之後，別只看模型在 OSWorld-Verified 的總分。先確認 benchmark 版本與輸入設定，長程任務要用 OSWorld 2.0 這種 1 小時以上的題目估算成功率。挑模型時，把座標系、動作集合與安全設計一起看。上線前準備好沙箱、egress 控制、確認關卡與稽核，並預留重試成本。做到這些，computer use 才能補上 API 到不了的那一哩，而不是變成一個更慢、更貴、更難查的 RPA 腳本。

## 參考資料

- [Computer use tool — Claude Platform Docs](https://platform.claude.com/docs/en/agents-and-tools/tool-use/computer-use-tool)
- [Computer use — OpenAI API docs guide](https://developers.openai.com/api/docs/guides/tools-computer-use)
- [Computer use — Google AI developer docs](https://aistudio.google.com/docs/computer-use)
- [Introducing computer use, a new Claude 3.5 Sonnet, and Claude 3.5 Haiku（Anthropic, 2024-10-22）](https://www.anthropic.com/news/3-5-models-and-computer-use)
- [Operator — Release Notes（Wayback 2025-08-15 快照）](https://web.archive.org/web/20250815034214/https://help.openai.com/en/articles/10561834-operator-release-notes)
- [Introducing the Gemini 2.5 Computer Use model（Google, 2025-10-07）](https://blog.google/innovation-and-ai/models-and-research/google-deepmind/gemini-computer-use-model/)
- [Introducing computer use in Gemini 3.5 Flash（Google, 2026-06-24）](https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-computer-use-gemini-3-5-flash/)
- [Gemini 3.5 Flash — Model Card（Google DeepMind, 2026-05-19）](https://deepmind.google/models/model-cards/gemini-3-5-flash/)
- [Introducing Gemini 3.6 Flash, 3.5 Flash-Lite, and 3.5 Flash Cyber（Google, 2026-07-21）](https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-3-6-flash-3-5-flash-lite-3-5-flash-cyber/)
- [Let Claude use your computer in Cowork](https://support.claude.com/en/articles/14128542-let-claude-use-your-computer-in-cowork)
- [Use Claude Cowork safely](https://support.claude.com/en/articles/13364135-use-cowork-safely)
- [OSWorld: Benchmarking Multimodal Agents for Open-Ended Tasks in Real Computer Environments（arXiv:2404.07972）](https://arxiv.org/html/2404.07972v1)
- [OSWorld 2.0: Benchmarking Computer Use Agents on Long-Horizon Real-World Tasks（arXiv:2606.29537）](https://arxiv.org/html/2606.29537v1)
- [OSWorld-Human: Benchmarking the Efficiency of Computer-Use Agents（arXiv:2506.16042）](https://arxiv.org/html/2506.16042v2)
- [WindowsAgentArena: Evaluating Multi-Modal OS Agents at Scale（arXiv:2409.08264）](https://arxiv.org/html/2409.08264v2)
- [How Benchmarks Mis-Score Computer-Use Agents（arXiv:2607.28367）](https://arxiv.org/html/2607.28367v1)
- [What does OSWorld tell us about AI's ability to use computers? — Epoch AI](https://epoch.ai/publications/what-does-osworld-tell-us-about-ais-ability-to-use-computers)
- [UI-TARS-2 Technical Report（arXiv:2509.02544）](https://arxiv.org/html/2509.02544v2)
- [Mitigating the risk of prompt injections in browser use — Anthropic](https://www.anthropic.com/research/prompt-injection-defenses)
- [How we contain Claude across products — Anthropic](https://www.anthropic.com/research/how-we-contain-claude)
- [RedTeamCUA: Realistic Adversarial Testing of Computer-Use Agents in Hybrid Web-OS Environments（arXiv:2505.21936）](https://arxiv.org/abs/2505.21936)
- [WASP: Benchmarking Web Agent Security Against Prompt Injection Attacks（arXiv:2504.18575）](https://arxiv.org/html/2504.18575v1)
- [E2B Computer use docs](https://docs.e2b.dev/use-cases/computer-use)
- [Advancing computer-use agents for healthcare teams — OpenAI](https://openai.com/index/advancing-computer-use-for-healthcare-teams/)
- [Computer Use vs Browser Use — browser-use](https://browser-use.com/posts/computer-use-vs-browser-use)
- [Computer use vs. structured APIs: when should a personal agent open a browser? — Parallel](https://parallel.ai/articles/computer-use-vs-api-for-personal-agents)
- [Building Computer Use Agents (CUA) — Microsoft AI Agents for Beginners](https://microsoft.github.io/ai-agents-for-beginners/15-browser-use/)

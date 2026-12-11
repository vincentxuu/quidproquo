---
title: "設計工具的 AI 改了什麼：Figma、Canva、Flourish、Datawrapper，與 agent 出圖的三條路"
date: 2026-12-10
category: design
type: guide
tags: [visualization, infographic, ai-tools, mcp, ai-agent, tools]
lang: zh-TW
series:
  name: "資訊圖表設計"
  order: 104
tldr: "Flourish 的 AI 助手只改圖表設定、不碰資料、改完可以復原；Figma 的 agent 不做資料圖；Canva 會自動替資料寫洞見；Datawrapper 沒有內建 AI，只提供 API。讓 agent 出圖時，數字交給程式規格或工具 API，生圖模型只畫無字底圖，中文字一律用字型排。"
description: "對照 Figma、Canva、Flourish、Datawrapper 在 2025–2026 年的 AI 功能：各自讓 AI 改設定、拼元件、寫洞見還是什麼都不做，官方 MCP 與 API 怎麼接，以及為 agent 選程式規格、工具 API、生圖底圖三條路線的判斷方式與三條 skill 規則。"
---

> :globe: [English version](/posts/design/2026-12-10-infographic-design-tool-ai-en)

在 [Flourish](https://flourish.studio/) 的編輯器裡對 AI 助手說「把長條改成藍色」，它會直接改掉圖表設定，把改到的那一項標成藍色，旁邊有一顆復原鍵。在 [Figma](https://www.figma.com/) 的設計檔裡請它的 agent 畫一張長條圖，官方說明的功能表在「做圖表與資料視覺化」那一列打了叉，請你改去 FigJam。

兩家都叫「AI 功能」，AI 實際能動的東西差很多。有的只改設定，有的拼元件，有的自動替你的資料寫結論，有的乾脆不做。這個差別決定了一件事：AI 出錯時，錯的是顏色、版面，還是數字。

這篇對照四套常見的設計與圖表工具近兩年的 AI 功能，以 2026 年 12 月的官方說明為準。讀完你能替自己的 agent 選一條出圖路線，並寫下三條可以直接貼進 skill 的規則。Datawrapper 和 Flourish 怎麼把圖表規則做成預設值，見〈[Datawrapper 與 Flourish：圖表規則怎麼變成工具預設值，被收購後又變了什麼](/posts/design/2026-12-10-infographic-datawrapper-flourish)〉，這裡只談 AI。

## 先看 AI 能動到哪一層

表中的 MCP 是 Model Context Protocol，讓 Claude、ChatGPT 這類 AI 工具呼叫外部服務的標準介面。

| 工具 | 內建 AI | AI 動到什麼 | 給外部 agent 的介面 |
|---|---|---|---|
| Flourish | Assistant | 圖表設定（顏色、標題、版面、來源）；不改資料 | 官方 MCP：Flourish Connector |
| Canva | Magic Charts、Magic Insights、Magic Formulas | 建議圖型、自動寫趨勢與重點 | 官方 MCP：Canva MCP |
| Figma | Figma agent（取代 First Draft） | 拼元件、改版面；設計檔裡不做資料圖 | 官方 MCP：Figma MCP server |
| Datawrapper | 沒有 | — | 官方 REST API；第三方 MCP |

這張表是照「AI 能改哪一層」來比的：設定、元件、文字、資料。越往資料那一層，出錯越難發現。顏色改錯，你一眼看得出來；趨勢說錯，要回頭對數字才知道。

## Flourish：只改設定，資料不讓 AI 碰

[Flourish Assistant](https://flourish.studio/product/ai-assistant/) 是開在編輯器側邊的對話框。你可以請它改樣式、標題和標籤、補資料來源、調版面、做無障礙檢查，或建議怎麼把重點講清楚。產品頁寫明，每個改動都直接寫進圖表設定，看得到改了什麼，也能復原。

它的[說明頁](https://helpcenter.flourish.studio/hc/en-us/articles/16681550872719-Flourish-Assistant-an-overview)有三個細節值得記：

- **不改資料。** 問答直接寫：Assistant 會讀你的資料來理解內容，但不會編輯資料。
- **只能復原最近一次。** 復原鍵只退回 Assistant 最近一組改動。想比較兩個方向，先複製一份圖再讓它改。
- **公司帳號預設關閉。** 要管理員讀過 AI 條款、手動打開；也可以請客服整個鎖死。自訂範本目前不支援 Assistant。

產品頁寫明背後的模型是 Anthropic 的 Claude Haiku，用量按方案給額度，每天重置。

Flourish 另外有一個給外部 AI 用的介面：[Flourish Connector](https://flourish.studio/product/mcp-connector/)。它走 MCP，讓 Claude、ChatGPT 這類工具直接在你的 Flourish 帳號裡建圖。這時分工就變了：Connector 會替你**整理資料**、選範本、設定圖表。FAQ 寫明，它可能會重新排列你的資料來配合範本，資料準確度要緊時，輸出要仔細檢查。發布仍然要回到 Flourish 編輯器按，讓人看過才上線。

同一家公司，兩個入口的風險不一樣。Assistant 在編輯器裡，資料不動；Connector 在外面，資料會被 AI 動過一手。用 Connector 建完圖，先打開資料表對一遍。

## Canva：建議圖型，也替你寫結論

[Canva](https://www.canva.com/) 在 2025 年 4 月的 Canva Create 發表會推出 [Canva Sheets](https://www.canva.com/newsroom/news/introducing-canva-sheets/)，一起上線三個資料相關的 AI 功能：

- **Magic Charts**：不知道用哪種圖時，依你的資料建議一種。
- **Magic Insights**：掃過整份資料，自動找出趨勢、重點和模式。
- **Magic Formulas**：用 AI 找出你要的試算表公式。

Magic Charts 只是推薦，圖還是你選。Magic Insights 不同，它產出的是一段讀起來像結論的文字。發表新聞稿沒有說明這些洞見怎麼檢查、錯誤率多少。把圖的結論標題交給它，等於讓 AI 決定讀者先看到什麼。為什麼要小心，見〈[圖表標題要寫結論嗎：省力好記，也會把讀者帶偏](/posts/design/2026-12-10-infographic-conclusion-titles)〉。

給 agent 的介面是 [Canva MCP](https://www.canva.dev/blog/developers/canva-mcp-ga/)。2026 年 10 月起，開發者可以自己在後台開通，不用排隊審核。它能從一段需求產生設計、搜尋既有設計、編輯、留言，再匯出成 PDF、PNG、PPTX 等格式。有兩個限制會影響用法。第一，每個使用者都要用自己的 Canva 帳號登入，不支援服務帳號，排程機器人沒辦法用一個共用帳號跑。第二，產生設計要等，官方建議等工具回報完成，才告訴使用者成功了。

## Figma：拼元件很強，資料圖不歸它

Figma 的 [First Draft](https://help.figma.com/hc/en-us/articles/23955143044247-Use-First-Draft-with-Figma-AI) 用 Figma 自己做的線框與設計元件庫，依你的描述拼出初稿。說明頁講得很直白：這些元件庫擅長常見的網站和 App 版面，超出範圍就可能出錯，例子是小說排版、生日邀請卡、魚形傳單。它也不能用你自己的設計系統。

2026 年 5 月 20 日起，這個功能的入口改成 [Figma agent](https://help.figma.com/hc/en-us/articles/37998629035799-Work-with-the-Figma-agent-in-design-files)。agent 可以連上團隊的元件庫，用 `@` 指定元件、變數和樣式，也能改版面、批次換文字、給無障礙回饋；按一次復原退回最近一個改動。它的功能表在「做圖表與資料視覺化」打叉，說要做長條圖、桑基圖這類資料圖，請用 FigJam。而 [FigJam AI](https://help.figma.com/hc/en-us/articles/18706554628119-Make-boards-and-diagrams-with-FigJam-AI) 目前能做的是流程圖、甘特圖和組織圖，都不是從資料表畫出來的統計圖。換句話說，手上有一份 Excel 要畫長條圖，目前 Figma agent 和 FigJam AI 都幫不上，要交給 Flourish 這類圖表工具或程式。

給 agent 的介面是 [Figma MCP server](https://developers.figma.com/docs/figma-mcp-server/)。它能讀設計檔給 agent 寫程式，也能把 frame、元件、變數、auto layout 直接寫進畫布，用的是你團隊的設計系統。換句話說，Figma 這條路適合讓 agent 排版面、套元件，例如把一張已經做好的圖放進報告版型；圖裡的數字要從別的地方來。

## Datawrapper：沒有內建 AI，只給 API

到 2026 年 12 月，[Datawrapper](https://www.datawrapper.de/) 的官網、方案頁和部落格都沒有內建 AI 功能。這跟它的路線一致：規則做進工具，盡量讓使用者做不出錯的圖。

想讓 agent 用 Datawrapper，走官方的 [REST API](https://www.datawrapper.de/developer/getting-started)。每月前 500 次建立圖表免費，只能從伺服器端或本機腳本呼叫，不能從瀏覽器直接打。建立 API token 時可以只勾需要的權限，例如只給「讀寫圖表」，不給帳號權限，token 外洩時損失比較小。

社群另外有包好的 MCP。資料記者 Ben Welsh 2025 年 11 月[發布](https://palewi.re/posts/2025/11/03/datawrapper-mcp/)的 [datawrapper-mcp](https://github.com/palewire/datawrapper-mcp) 透過官方 API 建圖、改樣式、發布、匯出 PNG，README 自己寫著「早期、實驗性」。它是第三方工具，不是 Datawrapper 官方產品。

走 API 這條路，AI 只負責把你的指令翻成圖表設定，圖由 Datawrapper 自己的程式畫。Datawrapper 沒開放的圖型和選項，agent 也做不出來，工具的限制就是 agent 的限制。

## 生圖模型：只畫底圖，字交給字型

如果想跳過這些工具，直接讓生圖模型畫整張資訊圖，先看它自己的官方文件怎麼寫限制。Google 的 [Gemini 圖像生成文件](https://ai.google.dev/gemini-api/docs/image-generation)列出表現最好的語言，中文只有 zh-CN（簡體中文），沒有 zh-TW。同一段還建議，要圖裡有字時，先讓模型產生文字，再請它把文字放進圖。

所以生圖模型在出圖流程裡的位置，是背景、插畫、質感這類**沒有字、沒有數字**的底圖。標題、標註、數字，用 SVG 或 HTML 疊上去，交給字型排。AI 生出來的資訊圖常錯在哪裡，見〈[AI 畫的資訊圖錯在哪](/posts/design/2026-12-10-infographic-ai-infographic-errors)〉。

## 給 agent 選路線

把上面合起來，agent 出圖有三條路：

| 路線 | 怎麼做 | 適合 | 要守住的事 |
|---|---|---|---|
| 程式規格 | agent 寫 Vega-Lite、Observable Plot、matplotlib 這類規格，程式讀檔，再把欄位對到軸和顏色 | 要重跑、要版本控管、要放進網站 | 讀檔失敗就報錯，不准用假資料補 |
| 工具 API／MCP | 透過 Flourish Connector、Datawrapper API 建圖，agent 主要改設定；Connector 還會整理、重排資料 | 編輯部或團隊已經用這套工具、要沿用品牌樣式 | 發布前人看過；Connector 動過的資料要對 |
| 生圖只做底圖 | 生圖模型畫無字背景，字與數字用 SVG／HTML 疊 | 封面、社群圖、需要插畫感 | 圖裡不出現模型寫的數字與小字 |

Canva MCP 和 Figma MCP 不算獨立的一條路，是第二條路的輔助。它們擅長版面與品牌樣式，可以把第一、二條路做好的圖排進簡報或報告，但不該是數字的來源。

選的時候問自己一句：**這張圖的數字最後是誰寫進去的？** 程式從檔案讀的、工具從資料表畫的，都安全。答案是「模型」，就換路線。

## 三條可以直接貼進 skill 的規則

規則寫成 agent 讀得懂的句子，理由寫在下面，日後要改規則時，才知道自己在推翻什麼。

```text
1. 不碰原始資料值：你只寫圖表規格與設定，資料由程式從檔案讀入。
   讀檔失敗就停下來回報錯誤，不准自己產生、估計或補上任何數字。
2. 看渲染再改：每次改完都要輸出圖片，看過渲染結果再決定下一步；
   只讀規格或程式碼不算檢查。
3. 中文字用字型：圖中所有中文（標題、標註、數字、圖例）用 SVG 或 HTML 文字排版，
   不要讓生圖模型畫字；生圖模型只產生沒有文字的底圖。
```

三條都有依據。第一條：[Raiven](https://arxiv.org/abs/2604.10008) 研究發現，讓大型語言模型直接寫圖表程式，讀不到資料時，它會悄悄用假資料補出一張看起來合理的圖。他們改成讓模型只看欄位名稱這類描述，資料全交給固定的程式處理，捏造就無從發生。第二條：[VisEditBench](https://aclanthology.org/2026.emnlp-main.1038/) 把模型包成「產生、執行、看渲染圖、再改」的流程，GPT-4o 改圖的通過率從 55.75% 升到 67.99%。我們只讀到摘要，摘要沒寫「通過」的判準，這裡只拿來說明看渲染圖有幫助。第三條：Gemini 的語言清單沒有 zh-TW，Google 也建議先讓模型寫好文字，再請它把文字放進圖。

## 今晚可以做的事

打開你的 agent 現在用的出圖 skill 或提示詞，找出「數字從哪裡來」那一段。沒有這一段，就把上面第一條規則貼進去。接著拿最近一張 agent 做的圖，問：這張圖的數字是誰寫進去的？如果是模型，換成程式規格或工具 API 重做一次，再把兩張圖的數字並排對照。

如果你的團隊用 Flourish，到公司設定確認 Assistant 是開還是關，決定之後寫進團隊文件。如果用 Connector 建圖，發布前打開資料表，逐列和原始檔對一次。

## 參考資料

功能狀態查核日：2026-12-12。

- Flourish. [Flourish Assistant](https://flourish.studio/product/ai-assistant/).
- Flourish Help Center. [Flourish Assistant - an overview](https://helpcenter.flourish.studio/hc/en-us/articles/16681550872719-Flourish-Assistant-an-overview).
- Flourish. [Flourish Connector](https://flourish.studio/product/mcp-connector/).
- Canva Newsroom (2025). [Canva Sheets is here: Visualise, analyse, and create at scale](https://www.canva.com/newsroom/news/introducing-canva-sheets/).
- Hassett, M. (2026). [How to use Canva MCP in your AI application](https://www.canva.dev/blog/developers/canva-mcp-ga/). Canva Developers Blog.
- Figma Help Center. [Use First Draft with Figma AI](https://help.figma.com/hc/en-us/articles/23955143044247-Use-First-Draft-with-Figma-AI).
- Figma Help Center. [Work with the Figma agent in design files](https://help.figma.com/hc/en-us/articles/37998629035799-Work-with-the-Figma-agent-in-design-files).
- Figma Help Center. [Make boards and diagrams with FigJam AI](https://help.figma.com/hc/en-us/articles/18706554628119-Make-boards-and-diagrams-with-FigJam-AI).
- Figma Developer Docs. [Figma MCP server: Introduction](https://developers.figma.com/docs/figma-mcp-server/).
- Datawrapper Developer Docs. [Getting started](https://www.datawrapper.de/developer/getting-started).
- Datawrapper. [Pricing](https://www.datawrapper.de/pricing)（API 免費額度）.
- Welsh, B. (2025). [Chatting charts with the Datawrapper MCP](https://palewi.re/posts/2025/11/03/datawrapper-mcp/).
- palewire. [datawrapper-mcp](https://github.com/palewire/datawrapper-mcp)（GitHub README）.
- Google AI for Developers. [Image generation with Gemini](https://ai.google.dev/gemini-api/docs/image-generation)（Limitations 段）.
- Irger et al. (2026). [Raiven: LLM-Based Visualization Authoring via Domain-Specific Language Mediation](https://arxiv.org/abs/2604.10008). arXiv.
- Rahman et al. (2026). [VisEditBench: Can Vision-Language Models Edit Visualization Code from Multimodal Feedback?](https://aclanthology.org/2026.emnlp-main.1038/). EMNLP 2026.

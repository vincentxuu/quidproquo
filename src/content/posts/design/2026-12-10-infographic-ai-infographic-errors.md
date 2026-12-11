---
title: "AI 畫的資訊圖錯在哪：寫程式會選錯欄位、直接生圖會寫錯字，資料、文字、裝飾各交給誰"
date: 2026-12-10
category: design
type: guide
tags: [visualization, infographic, ai-agent, image-generation, benchmark, agent-skills]
lang: zh-TW
series:
  name: "資訊圖表設計"
  order: 103
tldr: "讓模型寫繪圖程式，最常見的錯是程式跑得出來、圖卻畫錯，比當掉常見好幾倍；直接用生圖模型畫資訊圖，2026 年評測裡最好的模型逐項檢查有九成對，整張全對卻不到一半。把資料、文字、版面留在程式與 SVG 裡，生圖模型只畫沒有字的插畫，驗收拆成「跑得出來」和「畫得對」兩關。"
description: "整理 2024–2026 年的評測：VisEval、Text2Vis、Raiven 顯示程式碼路線的錯多半是跑得出來但畫錯，甚至默默捏造資料；IGenBench、Paper2Poster 與 OpenAI、Google 官方文件顯示生圖路線乍看正確、資料與文字常錯。最後給出資料、文字、裝飾分層交給不同模型的做法與兩關驗收。"
---

> :globe: [English version](/posts/design/2026-12-10-infographic-ai-infographic-errors-en)

要讓 agent 幫你出一張資訊圖，第一個決定是：叫模型寫繪圖程式（matplotlib、Vega-Lite、SVG），還是直接叫生圖模型畫一張圖？

兩條路都會錯，但錯的地方不一樣。寫程式的路線，圖很少當掉，常見的是選錯欄位、排錯順序，圖看起來沒問題。直接生圖的路線，畫面漂亮，數字和文字卻常常不對。兩種錯都有一個共同點：乍看是對的，不仔細對照資料看不出來。

所以答案是分層：資料、文字、版面放在程式和 SVG 裡，生圖模型只負責沒有字的插畫或底圖。驗收也拆成「跑得出來」和「畫得對」兩關，分開檢查。這篇寫給要讓 agent 出圖的工程師；還不熟 agent skill 的話，先讀站上的 [Agent Skills：讓 AI 代理像資深工程師一樣工作的技能框架](/posts/ai/2026-04-10-agent-skills-engineering-workflows)。

## 兩條路線

**程式碼路線**：模型讀你的需求和資料欄位，寫出一段繪圖程式或圖表規格，再由程式執行、輸出圖檔。matplotlib、D3、[Vega-Lite](https://vega.github.io/vega-lite/) 的 JSON 規格、手寫 SVG 都算。圖上每個字、每根長條的位置都來自程式，可以重跑、可以改一個數字再出一次。

**像素路線**：把需求寫成提示詞，交給文字生圖模型（例如 Google 的 Nano Banana Pro、OpenAI 的 GPT Image 系列），模型直接輸出一張點陣圖。圖上的字和長條都是模型「畫」出來的，沒有任何一行程式知道那根長條代表多少。

這個差別決定了錯誤長什麼樣，也決定了你能怎麼檢查。

## 程式碼路線：跑得出來，但畫錯

[VisEval](https://arxiv.org/abs/2407.00981)（IEEE VIS 2024）出了兩千多題自然語言查詢，請模型寫 matplotlib／seaborn 程式畫圖。失敗分成兩種：一種是程式當掉、畫不出圖；另一種是圖畫得出來，卻不符合需求，例如選錯資料欄、圖例寫錯、排序方向相反。當時表現最好的 GPT-4，當掉的約 3%，畫錯的約 21%。

這組數字要記住的是比例，不是絕對值：**畫錯比當掉常見好幾倍**。很多工具報的「錯誤率」只算程式當掉，不算畫錯。例如微軟的 [LIDA](https://arxiv.org/abs/2303.02927) 報的「visualization error rate」，定義就是程式編譯或執行失敗的比例，量不到圖對不對。

題目越接近真實工作，分數掉得越多。[Text2Vis](https://arxiv.org/abs/2507.19969)（EMNLP 2025）的題目是趨勢、相關、異常值這類分析問題。GPT-4o 直接生成時，程式大多能執行，答案和圖都對的卻只有 26%。作者加一輪「看答案和程式再修」的回饋，通過率升到 42%。回饋有用，離可以不看就發布還很遠。

2026 年最值得警覺的是 [Raiven](https://arxiv.org/abs/2604.10008) 記錄的失敗。作者拿 ChatGPT 5.4、Claude Opus 4.6、Gemini 3.1 Pro 直接寫 D3／HTML 當對照組。他們也請專家用自己慣用的 AI 工具做同樣的任務，例如 Claude Code、Cursor、Antigravity。

專家實測時，有一題要讀科學計算常用的體積資料檔（VTI 格式），好幾套工具讀不進來。它們沒有報錯，而是自己生一份模擬資料，畫出一張看起來合理的圖。有一位專家用 Cursor 做出的圖完全沒有真實資料，另一位用 Antigravity 花了超過 20 分鐘才發現。作者把這種錯叫做 silent data fabrication（默默捏造資料），並指出這種輸出「looked superficially correct, requiring active verification to detect」。

Raiven 的解法是讓模型只看欄位名稱這類 metadata，輸出受 schema 限制的圖表規格，再由確定性的編譯器讀檔、綁資料、產生 D3 程式。綁資料指的是把資料欄位對到圖上的軸、顏色這些位置。模型從頭到尾碰不到資料值，自然沒辦法捏造。這是作者自己的系統、100 題的評測，偏科學視覺化；但「模型不碰資料值」這個做法，你自己的流程今天就能照做。

## 像素路線：乍看正確，整張全對不到一半

[IGenBench](https://aclanthology.org/2026.acl-long.1713.pdf)（ACL 2026）專門評「文字生圖模型畫資訊圖」。題目有 600 題，涵蓋組成、趨勢、類別比較、相關與流向等類型，每題附資料和設計要求。研究者替每張圖寫一組是非題，例如「每個類別都有畫出來嗎？」「長條高度和數值的大小順序一致嗎？」「標題是要求的那句嗎？」。接著算兩個分數：

- **逐題正確率**：所有是非題裡答「是」的比例，代表模型滿足了多少個別要求。
- **整張全對率**：所有是非題都答「是」的圖占多少，代表你拿到一張可以直接用的圖的機率。

受測的是 2025 年底的模型。表現最好的 Nano Banana Pro 逐題正確率 0.90，整張全對率只有 0.49。也就是說，它畫的資訊圖每一項看起來大多都對，但一半以上至少錯一處。

其他模型落差更大，GPT-Image-1.5 整張全對只剩 0.12。所有模型最弱的一項都是資料完整度，也就是資料有沒有全部畫上去。作者在摘要寫得很直接，生成的資訊圖「may appear correct at first glance but contain easily overlooked issues, such as distorted data encoding or incorrect textual content」。

這批是非題由 Gemini 2.5 Pro 判讀，研究者抽樣比對人工判讀，兩者高度一致。換句話說，它量的是「和資料核對得上嗎」，不是讀者看完能不能看懂。

海報是另一個例子。[Paper2Poster](https://arxiv.org/abs/2505.21497)（2025）比較各種方法把論文做成學術海報，GPT-4o 直接生圖的海報和真人做的「看起來最像」，文字卻最亂。作者的說法是：「although the generated posters may appear visually appealing at first glance, they often contain noisy or incoherent text」。

模型廠商自己的文件也這樣寫：

- Google 的 [Nano Banana Pro 提示詞指南](https://blog.google/products-and-platforms/products/gemini/prompting-tips-nano-banana-pro/)在「目前的限制」寫著：小字、細節和拼字可能不完美。資料圖則要「Always verify the factual accuracy of data-driven visuals like diagrams and infographics」。
- [Gemini API 的生圖文件](https://ai.google.dev/gemini-api/docs/image-generation)列出效果最好的語言，中文只有 zh-CN，沒有繁體中文。同一頁建議先讓模型產生文字，再要求把那段文字放進圖裡。講分層合成的段落更直接：需要能編輯的文字時，別讓模型把字畫進圖層，改用 HTML 或向量文字疊上去。
- [OpenAI 的生圖文件](https://developers.openai.com/api/docs/guides/image-generation)在限制段寫：模型在文字的精確位置與清晰度上仍可能出錯，在結構化、講究版面的構圖裡可能放不準元素。文件目前列的是 GPT-Image-2.5／2.6 系列，比 IGenBench 測的 1.5 新，IGenBench 沒有測到；但新版文件仍然列著這兩條限制。

繁體中文目前沒有公開方法的資訊圖評測。[STRICT](https://aclanthology.org/2025.emnlp-main.1070.pdf)（EMNLP 2025）比過英文、法文、中文的長文渲染，作者對中文的結論是各模型的表現普遍還不理想。它測的是 2025 年初的模型，但加上 Google 的語言清單沒有繁中，中文標註與說明文字交給字型排版才可靠。

## 分層：每一層交給擅長的那種工具

把兩條路線的錯放在一起看，分工就出來了：程式擅長「準」，生圖模型擅長「好看」，而資訊圖裡要準的東西（數字、文字、位置）比要好看的東西多。

```diagram
title: 一張資訊圖拆成三層，各交給誰
desc: 資料層由程式讀檔與綁定，模型不碰資料值；文字與版面層由模型寫 Vega-Lite 或 SVG 規格、由程式渲染；裝飾層才交給生圖模型，而且不畫任何字。三層最後由程式合成，驗收分跑得出來與畫得對兩關。
caption: 示意圖。字永遠由字型排版，不由生圖模型畫。三層的分法整理自 Raiven、LayerCanvas、PosterAgent 與 Google 官方文件的建議。
---
<svg viewBox="0 0 440 268">
  <g>
    <rect class="dg-box dg-box--store" x="16" y="20" width="260" height="64" rx="6"/>
    <text class="dg-label" x="146" y="43" text-anchor="middle" dominant-baseline="central">資料層：程式讀檔、綁資料</text>
    <text class="dg-sub" x="146" y="64" text-anchor="middle" dominant-baseline="central">模型只看欄位名稱</text>
  </g>
  <g>
    <rect class="dg-box dg-box--accent" x="16" y="104" width="260" height="64" rx="6"/>
    <text class="dg-label" x="146" y="127" text-anchor="middle" dominant-baseline="central">文字與版面層：模型寫規格</text>
    <text class="dg-sub" x="146" y="148" text-anchor="middle" dominant-baseline="central">Vega-Lite／SVG，程式渲染</text>
  </g>
  <g>
    <rect class="dg-box" x="16" y="188" width="260" height="64" rx="6"/>
    <text class="dg-label" x="146" y="211" text-anchor="middle" dominant-baseline="central">裝飾層：生圖模型</text>
    <text class="dg-sub" x="146" y="232" text-anchor="middle" dominant-baseline="central">插畫、底圖，不畫任何字</text>
  </g>
  <path class="dg-line" d="M276 52H316" marker-end="url(#arrow)"/>
  <path class="dg-line" d="M276 136H316" marker-end="url(#arrow)"/>
  <path class="dg-line" d="M276 220H316" marker-end="url(#arrow)"/>
  <g>
    <rect class="dg-box dg-box--warn" x="320" y="20" width="104" height="232" rx="6"/>
    <text class="dg-label" x="372" y="110" text-anchor="middle" dominant-baseline="central">程式合成</text>
    <text class="dg-sub" x="372" y="136" text-anchor="middle" dominant-baseline="central">第一關：跑得出</text>
    <text class="dg-sub" x="372" y="158" text-anchor="middle" dominant-baseline="central">第二關：畫得對</text>
  </g>
</svg>
```

| 層 | 交給誰 | 為什麼 |
|---|---|---|
| 資料 | 程式讀檔、綁定；模型只看欄位名稱與型別 | 模型碰得到資料值，就可能補一份假的（Raiven） |
| 文字與版面 | 模型寫圖表規格或 SVG，程式渲染；字用字型排 | 生圖模型的資料完整度最弱、小字與中文不可靠（IGenBench、官方文件） |
| 裝飾 | 生圖模型畫無字插畫或底圖，疊在版面下或旁邊 | 質感與插畫是它的長處，這一層也沒有資料要核對 |

近年幾篇系統論文都走這個方向。LIDA 用生圖模型替圖表加風格時，只用很低的強度改圖，讓結構維持原圖。[PosterAgent](https://arxiv.org/abs/2505.21497) 先切版面、再執行渲染程式，讓視覺模型看渲染結果修溢出和對齊；用開源模型的版本在多數指標贏過用 GPT-4o 的多代理系統。[LayerCanvas](https://arxiv.org/abs/2610.18763)（2026）讓 SVG 決定版面與文字，生圖模型只美化非文字圖層，字直接從保留下來的向量資料渲染，完全不經過生圖模型。

要說清楚的是：這是幾篇系統論文各自在自家評測上的結果，歸納出的設計方向。沒有一篇直接比較過「分層」和「純生圖」做出來的圖，讀者看懂的程度有沒有差。

站上寫過兩個在用類似分法的例子。[Our World in Data 把每張圖存成一份 JSON 設定加一張資料表](/posts/design/2026-12-10-infographic-our-world-in-data)，[3Blue1Brown 用 manim 程式畫每一個畫面](/posts/design/2026-12-10-infographic-3blue1brown-manim)。兩者的圖都能從資料或程式重跑出來。

## 驗收分兩關：跑得出來、畫得對

分層之後，驗收也跟著拆。

**第一關：跑得出來。** 全部用確定性的程式檢查，不用模型判斷：

- 程式執行沒有錯誤，輸出檔存在。
- 資料只從指定的檔案讀；讀檔失敗就整個流程停下來報錯，規格裡不准內嵌資料值。這一條擋的就是 Raiven 記錄的默默捏造。
- 文字有沒有超出畫布、互相重疊：用無頭瀏覽器打開 SVG，量每個文字元素的邊界框，也就是包住那段文字的最小矩形。框超出畫布就是溢出，兩個框有交集就是重疊。VisEval 的作者試過讓 GPT-4V 看圖判斷文字溢出，準確度不夠高，最後改成量邊界框。

**第二關：畫得對。** 照 IGenBench 的做法，替每張圖寫一組是非題，每題都能對照資料表回答：

- 資料表的每一列都有出現在圖上嗎？（畫的是每月平均這類彙總值，就改成檢查每個彙總後的值）
- 長條（或點、扇形）的大小順序和資料一致嗎？
- 標題說的結論，資料支持嗎？
- 圖上的每個數字標籤都和資料表一樣嗎？

能用程式比對的就用程式（例如 SVG 裡的文字和資料表逐一比對），剩下的交給視覺模型看渲染後的圖回答。兩個重點。第一，一題錯就整張不過，用的是「整張全對」的標準，不是平均分數。第二，要看渲染後的圖，不能只看程式碼。

[VisEditBench](https://aclanthology.org/2026.emnlp-main.1038.pdf)（EMNLP 2026）把 GPT-4o 包成「改程式、執行、看渲染圖、再改」的迴圈，改圖任務的通過率從約 56% 升到約 68%。

「這張圖好不好看、隱喻選得好不好」不在這兩關裡。哪些設計判斷能交給視覺模型、哪些只能交給人？可以看〈[把設計判斷拆成四種：腳本、知識、範例、人——哪些交給 lint、哪些查準則、哪些看範例、哪些只能人來挑](/posts/design/2026-12-10-infographic-four-kinds-of-judgment)〉。

## 一個例子：技術文章裡的延遲比較圖

假設你要 agent 替一篇資料庫文章做一張圖：三種資料庫在四種查詢下的 p95 延遲，加一張標題插畫。

照分層的做法，agent 的任務拆成這樣：

1. 你給 `latency.csv` 和一句圖要回答的問題（[先寫讀者要做的判斷，再選形式](/posts/design/2026-12-10-infographic-task-before-form)）。agent 只讀欄位名稱和型別，寫一份 Vega-Lite 規格，`data` 只能是檔案路徑。
2. 程式用 Vega-Lite 的命令列工具把規格轉成 SVG。標題、軸標籤、直接標註全部是 SVG 文字，中文用你指定的字型。
3. 標題插畫才交給生圖模型，提示詞寫明「不要任何文字、數字、圖表」，輸出疊在文章開頭，不和數據圖合在同一張。
4. 跑第一關（執行、讀檔、溢出），再跑第二關（12 列資料都在嗎、順序對嗎、標題說「B 在寫入查詢最慢」資料支持嗎）。

規格長這樣，重點是 `data` 指向檔案，數字不出現在模型寫的東西裡：

```json
{
  "$schema": "https://vega.github.io/schema/vega-lite/v5.json",
  "data": {"url": "data/latency.csv"},
  "mark": "bar",
  "encoding": {
    "y": {"field": "query", "type": "nominal"},
    "x": {"field": "p95_ms", "type": "quantitative", "title": "p95 延遲（毫秒）"},
    "color": {"field": "db", "type": "nominal"},
    "yOffset": {"field": "db"}
  }
}
```

如果改成「請生圖模型畫一張三種資料庫延遲比較的資訊圖」，拿到的圖可能比較漂亮。但照 IGenBench 裡最好的模型來算，它至少錯一處的機率超過一半，而且你得逐根長條拿尺量才找得到。

## 什麼時候可以直接生圖

- **圖上沒有資料**：文章主視覺、情境插畫、概念示意的氣氛圖。這些本來就沒有「畫對」可以驗，生圖模型的優勢完全發揮。
- **只有一行大標**：Google 的限制寫的是小字與細節；大字短標題可以試，但中文要逐字核對，有錯就改用字型疊上去。
- **草稿階段**：拿生圖模型快速看幾種構圖方向，選定之後用程式重畫。

另外兩件事會影響你怎麼讀上面的數字。

第一，這些評測量的都是「和資料或參考答案核對得上」。沒有一篇量過讀者看完 AI 做的圖能不能看懂、記得住。[被點開、被記住、被看懂是三件事](/posts/design/2026-12-10-infographic-click-remember-understand)，評測只碰到「看懂」的前提：圖本身沒畫錯。

第二，模型更新很快，IGenBench 測的是 2025 年底的版本，分數會變。但「乍看正確」這種錯，從 2024 年的程式碼評測到 2026 年的生圖評測都出現。分層與兩關驗收不綁特定模型，換模型時不用重想。

## 今晚就能做的事

1. 打開你現在讓 agent 出圖的流程，標出每一層由誰負責：資料值有沒有經過模型？圖上的字是字型排的還是模型畫的？
2. 在出圖的 skill 或提示詞裡加一條硬規則：資料只能從檔案讀，讀不到就停下來報錯，不准自己補。
3. 拿最近一張 agent 做的圖，照上面四題寫是非題，逐題對資料表檢查。有一題錯，就把那題加進固定的驗收清單。
4. 如果你用生圖模型畫標題插畫，把「不要任何文字」寫進提示詞，字改用 HTML 或 SVG 疊上去。

## 自我檢查

**一、** 你的 agent 回報「這批 50 張圖，錯誤率 2%」。你該先問什麼？

<details>
<summary>參考答案</summary>

先問這個錯誤率量的是什麼。如果只算程式執行失敗，那就是「跑得出來」那一關；畫錯欄位、排序相反、標題和資料不符的圖都算成功。VisEval 的結果是畫錯比當掉常見好幾倍，所以要另外跑「畫得對」的是非題。

</details>

**二、** 生圖模型做的一張資訊圖，視覺模型逐題檢查有九成題目通過。可以直接發布嗎？

<details>
<summary>參考答案</summary>

不行。九成是逐題正確率；只要有一題錯（例如少畫一個類別、數字寫錯），整張就是錯的圖。要看的是整張全對，而 IGenBench 裡最好的模型也不到一半。

</details>

**三、** agent 做圖時發現 CSV 欄位名稱和預期不同，於是「用範例資料先把圖做出來」。這張圖要怎麼處理？流程要怎麼改？

<details>
<summary>參考答案</summary>

這張圖整張作廢，因為上面的資料不是你的資料。流程要改成：資料只能由程式從指定檔案讀，欄位對不上就停下來回報，模型寫的規格裡不准出現資料值。這就是 Raiven 記錄的默默捏造資料，畫出來的圖看起來完全正常。

</details>

## 參考資料

- [Chen et al., VisEval: A Benchmark for Data Visualization in the Era of Large Language Models（IEEE VIS 2024）](https://arxiv.org/abs/2407.00981)
- [Dibia, LIDA: A Tool for Automatic Generation of Grammar-Agnostic Visualizations and Infographics using Large Language Models（2023）](https://arxiv.org/abs/2303.02927)
- [Rahman et al., Text2Vis: A Challenging and Diverse Benchmark for Generating Multimodal Visualizations from Text（EMNLP 2025）](https://arxiv.org/abs/2507.19969)
- [Irger et al., Raiven: LLM-Based Visualization Authoring via Domain-Specific Language Mediation（2026）](https://arxiv.org/abs/2604.10008)
- [Tang et al., IGenBench: Benchmarking the Reliability of Text-to-Infographic Generation（ACL 2026）](https://aclanthology.org/2026.acl-long.1713.pdf)
- [Pang et al., Paper2Poster: Towards Multimodal Poster Automation from Scientific Papers（2025，含 PosterAgent）](https://arxiv.org/abs/2505.21497)
- [LayerCanvas: Infographic Generation in AI Learning Assistants via Hybrid Layer-Set Diffusion（2026）](https://arxiv.org/abs/2610.18763)
- [Rahman et al., VisEditBench: Can Vision-Language Models Edit Visualization Code from Multimodal Feedback?（EMNLP 2026）](https://aclanthology.org/2026.emnlp-main.1038.pdf)
- [Zhang et al., STRICT: Stress-Test of Rendering Image Containing Text（EMNLP 2025）](https://aclanthology.org/2025.emnlp-main.1070.pdf)
- [Google, 7 tips to get the most out of Nano Banana Pro（2025-11-20；2026-12-12 查核）](https://blog.google/products-and-platforms/products/gemini/prompting-tips-nano-banana-pro/)
- [Google, Gemini API：Image generation（Limitations、Layer compositing tips；2026-12-12 查核）](https://ai.google.dev/gemini-api/docs/image-generation)
- [OpenAI, Image generation guide（Limitations；2026-12-12 查核，當時列 GPT-Image-2.5／2.6）](https://developers.openai.com/api/docs/guides/image-generation)
- [Vega-Lite 官方文件](https://vega.github.io/vega-lite/)
- [Agent Skills：讓 AI 代理像資深工程師一樣工作的技能框架](/posts/ai/2026-04-10-agent-skills-engineering-workflows)
- [先寫讀者要做的判斷，再選形式：讀值、比大小、看趨勢、找異常各用什麼圖或表](/posts/design/2026-12-10-infographic-task-before-form)
- [Our World in Data：每張圖是一份 JSON 設定加一張資料表，以及 2026 年程式碼為什麼不再開源](/posts/design/2026-12-10-infographic-our-world-in-data)
- [3Blue1Brown 怎麼用程式畫動畫：manim、可重跑的場景、CLAUDE.md 與 agent 的版面問題](/posts/design/2026-12-10-infographic-3blue1brown-manim)
- [被點開、被記住、被看懂是三件事：互動數、回憶、理解題與行為各量什麼](/posts/design/2026-12-10-infographic-click-remember-understand)
- [把設計判斷拆成四種：腳本、知識、範例、人——哪些交給 lint、哪些查準則、哪些看範例、哪些只能人來挑](/posts/design/2026-12-10-infographic-four-kinds-of-judgment)

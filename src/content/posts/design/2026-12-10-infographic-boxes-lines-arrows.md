---
title: "框、線、箭頭不是裝飾：箭頭讀成運作、框讀成同一組，線上要寫字，什麼時候拆成兩張"
date: 2026-12-10
category: design
type: guide
tags: [infographic, visualization, architecture, cognition]
lang: zh-TW
series:
  name: "資訊圖表設計"
  order: 50
tldr: "畫上箭頭，讀者就把圖讀成「怎麼運作」；拿掉箭頭，讀成「由什麼組成」。同一張架構圖裡的箭頭常常同時代表呼叫、資料流向和先後順序，所以每條線都寫上一個動詞，意思不同的箭頭用不同線型。要講組成又要講運作時拆成兩張，但讀者要跨兩張圖找答案時會答得比較差，拆之前先列出讀者會問的問題。"
description: "概念圖的框、線、箭頭各帶什麼意思：Larkin 與 Simon 說明圖為什麼省力、Tversky 整理的線與框的語意、Heiser 與 Tversky 的箭頭實驗、C4 與 Ilograph 的連線規則、拆成子圖的代價，以及架構文件裡圖沒有贏過文字的反證；附一張 agent 架構圖的組成版與運作版。"
---

> :globe: [English version](/posts/design/2026-12-10-infographic-boxes-lines-arrows-en)

你要在一篇技術文章裡放一張 agent 的架構圖。打開繪圖工具，拉出模型、工具、對話紀錄、使用者四個框，框和框之間拉幾條箭頭，看起來就像一張架構圖了。可是讀者看完，會以為模型會自己去呼叫工具，以為對話紀錄是一個獨立的服務，還會以為箭頭的方向就是請求的方向。這幾個誤會，都來自那些「順手拉上去」的線。

先講結論。框、線、箭頭各自帶著意思，畫了就會被讀：**箭頭會讓讀者把圖讀成「怎麼運作」，沒有箭頭讀成「由什麼組成」；框會被讀成「同一組」或「在裡面」。** 一張圖裡的箭頭最好只有一種意思，做不到就把意思寫在線上。

要先說明證據的分量：比起長條圖、折線圖這類數據圖，概念圖（沒有數字、只有框線箭頭的圖）的實驗少很多。下面有兩個實驗、一篇理論、一篇綜述，加上軟體架構圈的寫作規範，還有一個反過來的結果。

## 圖為什麼比一段文字省力

[Larkin 與 Simon 1987 年的論文](https://onlinelibrary.wiley.com/doi/pdfdirect/10.1111/j.1551-6708.1987.tb00863.x)回答的是「一張圖為什麼有時候抵得過一萬字」。他們用的是電腦模擬，不是受試者實驗；模擬怎麼做、後來的實驗撐起哪些部分，見論文導讀〈[圖什麼時候比文字省力](/posts/design/2026-12-10-infographic-larkin-simon-diagrams)〉。

他們的主張是：圖和文字可以裝一模一樣的資訊，差別在**用起來要花多少力氣**。圖把要一起用的資訊放在相鄰的位置，讀者不必在一長串句子裡來回搜尋。文字裡要推論才得到的關係，圖可以直接畫出來，看一眼就認得。

但這個好處有前提。論文的結論說，圖只對知道怎麼讀它的人有用；而且圖「可以」把相關資訊放在一起，不代表你畫的那張真的放在一起。對做圖的人，這句話的意思是：讀者看得懂框線箭頭的哪一種用法，圖才省力。用法一亂，省下的搜尋時間會變成猜意思的時間。

## 線會被讀成「連在一起」，框會被讀成「同一組」

認知心理學家 [Tversky 2011 年的綜述〈Visualizing Thought〉](https://www.tc.columbia.edu/faculty/bt2158/faculty-profile/files/2011_Tversky_VisualizingThoughts.pdf)整理了圖裡簡單形狀被讀出的意思：

- **線表示連接或關係。** 兩個東西之間拉一條線，讀者就認為它們有關。
- **框表示容器。** 框裡的東西被讀成同一類，跟框外的東西不同；框的分類依據是什麼，留給讀者自己猜。
- **箭頭是不對稱的線**，表示有方向的關係：先後、因果、移動的路徑、力的方向。

形狀本身的意思跟你想表達的意思一致時，圖就好讀；兩者衝突時，讀者會照形狀讀，不照你的本意讀。Tversky 引用過一個網路圖的例子：區域網路（LAN）裡每台設備都能直接互傳，但為了畫面乾淨，常畫成一條橫線、設備掛在線上，像曬衣繩。讓學資訊設計的學生找兩台設備之間的最短路徑，很多人答成要經過中間的每一台，好像沿著一條街走過去。線本來的意思「沿著走的路」，蓋過了網路真正的接法。

所以框和線不是排版工具。把幾個框圍起來，讀者就會問「它們為什麼是一組」；兩個框之間拉線，讀者就會問「它們是什麼關係」。只是想讓畫面整齊，改用對齊和留白，比加框好。分組要用框還是靠位置，〈[讓重點跳出來：聚焦勝過去雜訊，一個重點、一個強調色、其餘灰](/posts/design/2026-12-10-infographic-focus-over-declutter)〉有對應的實驗。

## 加了箭頭，讀者就讀成「怎麼運作」

箭頭這一點有直接的實驗。[Heiser 與 Tversky 2006 年](https://doi.org/10.1207/s15516709cog0000_70)找了史丹佛的心理學入門課學生，看三種機械（汽車煞車、打氣筒、滑輪組）中的一張圖，請他們寫下圖在講什麼。一半的人看的版本只有零件，另一半在同一張圖上多了箭頭。

- **讀圖：** 沒有箭頭的那組，多半描述零件長什麼樣、放在哪裡，像「打氣筒是一個高的圓筒」這種句子。有箭頭的那組，多半描述運作的步驟，像「煞車油流下管子，推動活塞」。論文數的是每份描述提到幾個運作步驟，有箭頭的那組平均多了約八成。
- **畫圖：** 第二個實驗反過來，讓學生讀一段文字再畫圖。讀「運作描述」的人約三分之二自動畫了箭頭，讀「結構描述」的人不到六分之一畫了，而且畫的全是自評機械能力高的人。

看圖寫描述、讀文字畫圖，兩個實驗的結果一致：箭頭在讀者眼裡就是「接下來發生什麼」。這也是它好用的地方，一個箭頭能抵好幾個動詞（推、轉、流向）。反過來說，你只是想表示「A 屬於 B」「A 跟 B 有關」，畫成箭頭，讀者會替它補上一個你沒說的過程。

實驗的範圍要記得：受試者是大學生，圖是機械裝置，量的是描述內容，不是答題正確率。套到軟體架構圖是我們的推論，沒有直接實驗；下面兩份架構圖規範的要求和這個方向一致。

## 一種箭頭，好幾種意思

箭頭的麻煩在於它能表示的東西太多。Tversky 的綜述列出常見用法：指出要看的地方、表示順序、時間或因果、表示移動或力，還有更多。她引用一份理工科入門教科書的調查：很多圖在同一張圖裡用了不同意思的箭頭，畫面上卻沒有任何區分方式。

軟體架構圖也一樣。同一張圖裡的箭頭可能是「A 呼叫 B」「資料從 A 流到 B」「A 依賴 B」「A 先做完 B 才開始」。四種箭頭的方向甚至可能相反：A 呼叫 B 去拿資料，資料卻是從 B 流回 A。

軟體架構圈的兩份常見規範都要求把意思寫出來：

- [C4 model 的符號建議](https://c4model.com/diagrams/notation)：每條線只表示一個方向的關係。每條線都要有標籤，標籤要跟方向和用意一致（例如依賴或資料流），盡量具體，避免只寫「使用」這種單字。容器之間的線，還要標出技術或協定。
- [Ilograph 的〈架構圖七個常見錯誤〉](https://www.ilograph.com/blog/posts/diagram-mistakes/)：沒有標籤的箭頭「幾乎都是錯的」，因為它只告訴讀者兩者有某種關係，沒說是什麼。例外是一排靠得很近、意思相同的箭頭，可以只標一次。

Ilograph 同一篇還提到框的誤用：框在框裡會被讀成「在裡面執行」或「屬於它」。它舉的 AWS 圖把兩個可用區域畫在 VPC 裡，新手看了會以為可用區域是 VPC 的一部分，實際上不是。這和 Tversky 說的「框是容器」是同一件事。

這兩份是作者的經驗規則，不是實驗結果，但和上面的研究方向一致。

## 例子：同一個 agent，畫成組成版和運作版

回到開頭那張 agent 架構圖。開頭的四個框其實少了一個：harness，也就是包住模型、負責跑迴圈、真正去呼叫工具的那層程式。模型每次收到的對話內容稱為 context。讀者可能想問兩種問題：「這個 agent 由哪些東西組成」和「一次提問進來，系統怎麼跑」。兩個問題要的線不一樣，所以畫成兩張。

組成版只用框和位置，一條線都不畫：

```diagram
title: 組成版：沒有箭頭，讀者讀到的是「由什麼組成」
desc: 你的服務裡有 harness、工具與對話紀錄三個部分，模型 API 在服務的邊界外，由供應商執行。
caption: 示意圖。框在框裡會被讀成「在裡面執行」，所以由供應商執行的模型 API 畫在邊界外。
---
<svg viewBox="0 0 400 328">
  <rect class="dg-zone dg-zone--solid" x="16" y="16" width="368" height="208" rx="8"/>
  <text class="dg-sub" x="32" y="38" dominant-baseline="central">你的服務</text>

  <rect class="dg-box dg-box--accent" x="40" y="60" width="320" height="56" rx="6"/>
  <text class="dg-label" x="200" y="80" text-anchor="middle" dominant-baseline="central">Harness</text>
  <text class="dg-sub" x="200" y="100" text-anchor="middle" dominant-baseline="central">執行迴圈、權限設定</text>

  <rect class="dg-box" x="40" y="140" width="148" height="60" rx="6"/>
  <text class="dg-label" x="114" y="161" text-anchor="middle" dominant-baseline="central">工具</text>
  <text class="dg-sub" x="114" y="182" text-anchor="middle" dominant-baseline="central">搜尋、讀寫檔案</text>

  <rect class="dg-box dg-box--store" x="212" y="140" width="148" height="60" rx="6"/>
  <text class="dg-label" x="286" y="161" text-anchor="middle" dominant-baseline="central">對話紀錄</text>
  <text class="dg-sub" x="286" y="182" text-anchor="middle" dominant-baseline="central">送給模型的 context</text>

  <rect class="dg-box dg-box--link" x="112" y="256" width="176" height="56" rx="6"/>
  <text class="dg-label" x="200" y="276" text-anchor="middle" dominant-baseline="central">模型 API</text>
  <text class="dg-sub" x="200" y="296" text-anchor="middle" dominant-baseline="central">在供應商那邊執行</text>
</svg>
```

運作版只保留參與一次提問的四個角色，每條箭頭都寫上一個動詞，而且全部表示同一件事：「這一步把東西交給誰」。

```diagram
title: 運作版：每條箭頭寫上動詞，讀者讀到的是「怎麼運作」
desc: 使用者提問，harness 把 context 送給模型，模型回傳要呼叫的工具，harness 執行工具並把結果送回，最後把回答交給使用者。
caption: 示意圖。工具結果回到 harness 後，harness 把它併進 context 再送給模型，中間四步一直重複，直到模型不再要求呼叫工具，harness 才把回答交給使用者。箭頭一律表示「把東西交給誰」。
step: 使用者提問，送進 harness
step: harness 把 context 送給模型
step: 模型回傳它想呼叫的工具與參數
step: harness 真的去執行那個工具
step: 工具把結果交回 harness，再送下一輪
step: 模型不再要求工具時，harness 把回答交給使用者
---
<svg viewBox="0 0 400 432">
  <path class="dg-line" d="M120 208H172" marker-end="url(#arrow)" data-step="1"/>
  <path class="dg-line" d="M228 184V92" marker-end="url(#arrow)" data-step="2"/>
  <path class="dg-line" d="M276 88V180" marker-end="url(#arrow)" data-step="3"/>
  <path class="dg-line" d="M228 256V348" marker-end="url(#arrow)" data-step="4"/>
  <path class="dg-line" d="M276 352V260" marker-end="url(#arrow)" data-step="5"/>
  <path class="dg-line" d="M176 232H124" marker-end="url(#arrow)" data-step="6"/>

  <rect class="dg-box" x="16" y="188" width="104" height="64" rx="6"/>
  <text class="dg-label" x="68" y="220" text-anchor="middle" dominant-baseline="central">使用者</text>

  <rect class="dg-box dg-box--link" x="180" y="24" width="144" height="64" rx="6"/>
  <text class="dg-label" x="252" y="46" text-anchor="middle" dominant-baseline="central">模型</text>
  <text class="dg-sub" x="252" y="68" text-anchor="middle" dominant-baseline="central">決定下一步</text>

  <rect class="dg-box dg-box--accent" x="176" y="184" width="152" height="72" rx="6"/>
  <text class="dg-label" x="252" y="210" text-anchor="middle" dominant-baseline="central">Harness</text>
  <text class="dg-sub" x="252" y="232" text-anchor="middle" dominant-baseline="central">執行迴圈</text>

  <rect class="dg-box" x="180" y="352" width="144" height="64" rx="6"/>
  <text class="dg-label" x="252" y="374" text-anchor="middle" dominant-baseline="central">工具</text>
  <text class="dg-sub" x="252" y="396" text-anchor="middle" dominant-baseline="central">搜尋、讀寫檔案</text>

  <text class="dg-edge" x="146" y="194" text-anchor="middle" dominant-baseline="central">提問</text>
  <text class="dg-edge" x="218" y="136" text-anchor="end" dominant-baseline="central">送出 context</text>
  <text class="dg-edge" x="286" y="136" text-anchor="start" dominant-baseline="central">要求呼叫工具</text>
  <text class="dg-edge" x="218" y="304" text-anchor="end" dominant-baseline="central">執行</text>
  <text class="dg-edge" x="286" y="304" text-anchor="start" dominant-baseline="central">回傳結果</text>
  <text class="dg-edge" x="148" y="246" text-anchor="middle" dominant-baseline="central">回答</text>
</svg>
```

兩張圖各修掉開頭的一個誤會。運作版把「要求呼叫工具」和「執行」寫成兩條箭頭，讀者看得出模型只提出要求，真正去執行的是 harness。組成版把對話紀錄畫在服務裡、不和任何東西相連，讀者不會把它當成一個獨立的服務。如果把兩張合成一張，組成版的框會被運作版的箭頭穿過，讀者又得自己分辨哪條線是「屬於」、哪條是「交給」。

## 要不要拆成兩張

Ilograph 給的拆圖理由有兩個。一是同一張圖混了不同抽象層級，例如個別函式直接連到整個資料庫服務；二是同時講太多件事（資源、網路、可用區域、自動擴展全疊在一起）。兩種情況都建議拆成幾張，每張只講一兩件事。

拆圖有代價。[Schreiber 等人 2024 年的眼動研究](https://doi.org/10.1016/j.is.2024.102424)讓 46 位受試者讀一個拆成好幾個子流程的業務流程圖，每人都答兩種題目：答案在單一子流程裡的，和要跨幾個子流程才答得出來的。跨子流程的題目，正確率從將近全對掉到約四分之三，花的時間、自評的難度、找資訊時視線來回跳的程度也都明顯較高。作者的解釋是，拆開讓無關的部分被藏起來，對局部的問題有利；但讀者要的資訊被拆到不同地方時，就得自己拼回去。

這個研究比的是同一張已經拆好的圖上兩種題目的表現，不是「拆」和「不拆」直接對比；圖也是業務流程圖，不是架構圖。能帶走的判斷是：拆之前先列出讀者會問的問題，看每一題的答案落在哪一張。

- **每一題都落在其中一張**：拆。組成版回答「有什麼」，運作版回答「怎麼跑」。
- **很多題要兩張一起看**：不拆，改成刪掉與這些問題無關的元件，留一張。
- **只有少數幾題跨兩張**：拆，但兩張圖的同一個元件用同一個名稱、同一個位置和顏色，讀者才對得起來。

## 反證：架構文件裡，圖沒有贏過文字

講了這麼多畫法，也要知道圖不一定比文字好。[Heijstek、Kühne 與 Chaudron 2011 年發表的實驗](https://scholarlypublications.universiteitleiden.nl/handle/1887/20225)請 47 位學界與業界的開發者讀軟體架構文件並回答問題；每份架構準備兩種版本，一種以圖為主，一種以文字為主。結果兩種版本的正確率和作答時間都沒有顯著差異，也就是看不出哪一種比較好。受試者大多不是英語母語者，圖也沒有因此幫到他們。

這份研究收在 Heijstek 的博士論文第 6 章，裡面還分析了受試者怎麼用這兩種材料。作答時主要看圖的那群人答得比較快，也覺得圖比較有用，分數卻比主要看文字的那群人低。作者的說法是，圖讓一部分開發者產生了「我看懂了」的錯覺，寧可從圖上推測，也不仔細讀文字。經驗越多的人，越常回頭看文字。另一方面，大多數題目受試者都先看圖，拿它當整體的概覽。

這和 Larkin 與 Simon 的前提對得上：圖省力，是對看得懂它的人、在它真的把相關資訊放在一起時。圖擅長講「有什麼、怎麼連」，講不了「為什麼這樣設計」。Ilograph 的第七個錯誤就是「圖旁邊沒有文字」。架構圖一定要配一段文字，把設計理由和例外寫出來。

## 圖例：C4 要，新聞編輯部不要

C4 規定每張圖都要有圖例，說明形狀、顏色、線型、箭頭各代表什麼。新聞編輯部的規範正好相反：拿掉圖例，名稱直接標在資料旁邊。兩邊的衝突和調和方式，〈[編輯部的規則，哪些有證據](/posts/design/2026-12-10-infographic-newsroom-rules-evidence)〉整理過：看一次就走的圖用直接標註，要反覆查、符號很多的技術圖留圖例。

套到框線箭頭上，可以兩邊都做到：每條線上直接寫動詞，圖例只留給光看文字分不出的東西，例如「實線是同步呼叫、虛線是非同步訊息」。如果一張圖只有一種箭頭、每條都寫了字，圖例可以省掉。

## 今晚就能做的事

1. **打開你最近畫的一張架構圖，在每條箭頭旁寫一個動詞。** 寫不出來的那條，代表你自己也不確定它的意思；寫出來是「使用」的，換成更具體的詞（呼叫、讀取、寫入、訂閱）。
2. **看這些動詞分屬幾種關係。** 用上面列的四種歸類：呼叫、資料流向、依賴、先後順序。要數的是關係，不是字面上的動詞。超過一種，就決定要不要改用不同線型，或拆成兩張。
3. **只想表示「屬於」或「有關」的地方，把箭頭換成框或沒有箭頭的線。** 框在框裡只用在真的「在裡面執行」或「屬於它」的時候，例如存在你服務裡的對話紀錄。
4. **要拆圖時，先寫下讀者會問的三個問題**，確認每一題的答案都在同一張圖裡。
5. **圖下面補一段文字**，寫圖上看不出來的設計理由。

教學文章裡哪些內容適合畫成方塊加箭頭，〈[教學文章什麼時候該畫圖](/posts/learning/2026-10-13-diagrams-in-teaching-articles)〉有一張對照表。線上標籤要用讀者懂的詞，可以參考〈[教學文章裡的術語、符號與公式怎麼處理](/posts/learning/2026-10-14-notation-jargon-terminology)〉。這一步的前提是先決定讀者要做什麼判斷，見〈[先寫讀者要做的判斷，再選形式](/posts/design/2026-12-10-infographic-task-before-form)〉。

## 自我檢查

**一、** 下面是一張 RAG 系統架構圖上的五條箭頭。找出至少三種不同的意思，再說每條要寫什麼標籤。

- 使用者 → API 伺服器
- API 伺服器 → 向量資料庫
- 向量資料庫 → API 伺服器
- 文件資料夾 → 嵌入模型（每天晚上跑一次）
- API 伺服器 → 監控服務

<details>
<summary>參考答案</summary>

至少三種意思。

- **呼叫**：使用者 → API 伺服器（標「HTTPS 提問」）、API 伺服器 → 向量資料庫（標「查詢相似段落」）。
- **資料流向**：向量資料庫 → API 伺服器（標「回傳段落」），方向和呼叫相反；API 伺服器 → 監控服務（標「送出 log」）。
- **批次的先後順序**：文件資料夾 → 嵌入模型（標「每晚轉成向量」），和即時的提問不在同一條時間線上。

三種混在一張圖裡，每條線都要標字；批次那條改用虛線，或拆到另一張「資料準備」圖。

</details>

**二、** 同事的圖把「Redis 快取」畫在「API 伺服器」的框裡面，因為 API 伺服器會用到它。讀者會怎麼讀？

<details>
<summary>參考答案</summary>

框在框裡會被讀成「在裡面執行」，讀者會以為 Redis 跑在 API 伺服器那台機器或那個行程裡。如果它其實是另一個獨立的服務，就把它畫在框外，用一條寫著「讀寫快取」的線連起來。

</details>

**三、** 一份新人文件要回答「這個服務由哪些元件組成」和「一筆訂單從下單到出貨經過哪些步驟」。新人最常問的是「訂單卡在某一步時，是哪個元件出問題」。要畫一張還是兩張？

<details>
<summary>參考答案</summary>

最常被問的問題要兩張一起看，照上面的判準，這題應該在一張圖裡答完：畫運作版，在每一步旁邊寫上負責的元件名稱。組成版可以另外放，只回答「有哪些元件」，元件名稱和運作版完全一致。

</details>

## 參考資料

- [Larkin & Simon, Why a Diagram is (Sometimes) Worth Ten Thousand Words（Cognitive Science, 1987）](https://onlinelibrary.wiley.com/doi/pdfdirect/10.1111/j.1551-6708.1987.tb00863.x)
- [Tversky, Visualizing Thought（Topics in Cognitive Science, 2011）](https://www.tc.columbia.edu/faculty/bt2158/faculty-profile/files/2011_Tversky_VisualizingThoughts.pdf)
- [Heiser & Tversky, Arrows in Comprehending and Producing Mechanical Diagrams（Cognitive Science, 2006）](https://doi.org/10.1207/s15516709cog0000_70)
- [C4 model, Notation](https://c4model.com/diagrams/notation)
- [Ilograph, 7 Common Mistakes in Architecture Diagrams](https://www.ilograph.com/blog/posts/diagram-mistakes/)
- [Schreiber, Abbad-Andaloussi & Weber, On the cognitive and behavioral effects of abstraction and fragmentation in modularized process models（Information Systems, 2024）](https://doi.org/10.1016/j.is.2024.102424)
- [Heijstek, Kühne & Chaudron, Experimental Analysis of Textual and Graphical Representations for Software Architecture Design（ESEM, 2011）](https://doi.org/10.1109/esem.2011.25)
- [Heijstek, Architecture Design in Global and Model-Centric Software Development（Leiden University 博士論文，第 6 章為上文的擴充版）](https://scholarlypublications.universiteitleiden.nl/handle/1887/20225)
- [編輯部的規則，哪些有證據：直接標註、灰底強調、長條從 0 可以放心照做，圖例和框要看情境](/posts/design/2026-12-10-infographic-newsroom-rules-evidence)
- [讓重點跳出來：聚焦勝過去雜訊，一個重點、一個強調色、其餘灰](/posts/design/2026-12-10-infographic-focus-over-declutter)
- [先寫讀者要做的判斷，再選形式：讀值、比大小、看趨勢、找異常各用什麼圖或表](/posts/design/2026-12-10-infographic-task-before-form)
- [教學文章什麼時候該畫圖：流程、樹、逐步執行與比較各用哪種表示法](/posts/learning/2026-10-13-diagrams-in-teaching-articles)
- [教學文章裡的術語、符號與公式怎麼處理：行話、定義擺放、英文術語與記號的證據](/posts/learning/2026-10-14-notation-jargon-terminology)

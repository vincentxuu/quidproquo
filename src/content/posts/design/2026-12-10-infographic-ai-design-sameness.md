---
title: "為什麼 AI 做的設計都長一樣：機率最高的中心、會過期的反模式清單，與讓人來挑"
date: 2026-12-10
category: design
type: guide
tags: [infographic, agent-skills, generative-ai, prompt-engineering, anthropic, visualization]
lang: zh-TW
series:
  name: "資訊圖表設計"
  order: 107
tldr: "沒給方向時，模型會挑訓練資料裡最安全、最常見的做法；不同模型做同一題，彼此比跟人類設計師的稿還像。對策有兩步：替自己的領域寫一份註明日期的「AI 預設特徵清單」放進 skill，寫成看得見的特徵（色碼、字型、版型），並在模型更新後重跑一次；最後的選擇交給人，從幾張方向不同的小稿裡挑，不要讓 agent 自己打分數決定。"
description: "AI 生成的網頁、介面與資訊圖為什麼長得像：Anthropic 說的 distributional convergence、偏好資料裡的典型性偏誤、2025–2026 年量化設計同質化的研究，frontend-design skill 三個版本的反模式清單怎麼演進，以及為什麼最後要讓人挑稿、不讓 agent 自評。"
---

> :globe: [English version](/posts/design/2026-12-10-infographic-ai-design-sameness-en)

請 AI 做一個產品首頁，不另外交代風格，拿回來的常常是同一個樣子：Inter 字型、白底配紫色漸層、幾乎沒有動畫。Anthropic 的應用 AI 團隊在 2025 年 11 月的文章〈[Improving frontend design through Skills](https://claude.com/blog/improving-frontend-design-through-skills)〉直接點名這組特徵，並把原因叫做 distributional convergence（往分布中心收斂）。到了 2026 年，Anthropic 公開的 [frontend-design skill](https://github.com/anthropics/skills/tree/main/skills/frontend-design) 列出的預設已經換成另一套：奶油色底、高對比襯線字、陶土色點綴。預設換了，「每次都一樣」這件事沒變。

這不只發生在網頁。請模型替一個概念想隱喻也一樣，下面會看到，25 個模型寫「時間」的隱喻只寫出兩種。弄清楚收斂從哪裡來，你就能替自己的領域寫出一份「AI 預設特徵清單」，放進 skill 當反模式，再把最後的挑選留給人。

先講結論。模型沒拿到方向時，會從訓練資料裡最安全、最常見的那一區取樣；換模型也逃不掉，因為不同模型收斂到的位置很接近。反模式清單有用，但它是一張快照：禁掉一個預設，模型就退到下一個最安全的選項，所以清單要寫日期、定期重跑。至於「這張夠不夠有特色」，目前的模型評審最不擅長判斷，這一步要留給看得到比較對象的人。

## 有多像：2026 年的兩組量測

「AI 設計都長一樣」以前多半是設計師的抱怨，2026 年開始有人量。

介面設計公司 [Kombai](https://kombai.com/) 發表的〈[Design Creativity Bench](https://arxiv.org/abs/2610.11539)〉讓十幾個主流模型照同一批需求做介面，再請人類設計師照同樣的需求做一份當參照。他們用一套經過人工標註校準的影像相似度，算兩份設計有多不同（0 是一模一樣，1 是完全不同）。結果是：不同模型做同一題，彼此比跟人類的稿還像。換題時，模型和人的差距更明顯。給同一個模型兩份需求，目標與頁面類型相同，只差在產品領域和內容。它交出的兩份設計差異很小，跟「不同模型做同一題」差不多；人類設計師的兩份稿則差很多（下圖）。同一篇也量了「合不合需求」，每個模型都達到九成以上，問題不在做錯，在每份都像。

```diagram
title: 換了產品領域，模型的設計變化比人少很多
desc: Design Creativity Bench 的差異度（0 表示一模一樣，1 表示完全不同）。不同模型做同一題，模型之間平均差 0.59，人類稿與模型稿差 0.76。同一模型做只差在產品領域的兩題，兩份稿差 0.58，人類設計師的兩份稿差 0.90。
caption: 資料：Design Creativity Bench（Kombai，2026），15 個模型、80 個任務的平均值。空心點是模型，實心點是人類參照。
---
<svg viewBox="0 0 360 210">
  <text class="dg-small" x="20" y="20" dominant-baseline="central">差異度（0＝一模一樣，1＝完全不同）</text>
  <line class="dg-grid" x1="20" y1="66" x2="20" y2="176"/>
  <line class="dg-grid" x1="180" y1="66" x2="180" y2="176"/>
  <line class="dg-grid" x1="340" y1="66" x2="340" y2="176"/>
  <text class="dg-small" x="20" y="194" text-anchor="middle" dominant-baseline="central">0</text>
  <text class="dg-small" x="180" y="194" text-anchor="middle" dominant-baseline="central">0.5</text>
  <text class="dg-small" x="340" y="194" text-anchor="middle" dominant-baseline="central">1.0</text>

  <text class="dg-label" x="20" y="52" dominant-baseline="central">不同模型做同一題</text>
  <line class="dg-axis" x1="209" y1="80" x2="263" y2="80"/>
  <circle class="dg-point dg-point--hollow dg-c-muted" cx="209" cy="80" r="6"/>
  <circle class="dg-point dg-c-accent" cx="263" cy="80" r="6"/>
  <text class="dg-sub" x="197" y="80" text-anchor="end" dominant-baseline="central">0.59</text>
  <text class="dg-sub dg-text--accent" x="275" y="80" dominant-baseline="central">0.76</text>
  <text class="dg-small" x="209" y="102" text-anchor="middle" dominant-baseline="central">模型</text>
  <text class="dg-small dg-text--accent" x="263" y="102" text-anchor="middle" dominant-baseline="central">人類</text>

  <text class="dg-label" x="20" y="132" dominant-baseline="central">同一模型換產品領域</text>
  <line class="dg-axis" x1="206" y1="158" x2="308" y2="158"/>
  <circle class="dg-point dg-point--hollow dg-c-muted" cx="206" cy="158" r="6"/>
  <circle class="dg-point dg-c-accent" cx="308" cy="158" r="6"/>
  <text class="dg-sub" x="194" y="158" text-anchor="end" dominant-baseline="central">0.58</text>
  <text class="dg-sub dg-text--accent" x="320" y="158" dominant-baseline="central">0.90</text>
</svg>
```

這組數字有三個要記住的條件。作者全部來自 Kombai，公司本身做 AI 介面設計產品。測試時沒有用任何「請多樣一點」的提示詞，量的是模型的預設輸出。人類設計師則可以參考 Behance 等靈感庫。

第二組量測來自課堂。〈[One Tool, One Taste?](https://arxiv.org/abs/2609.38183)〉記錄華盛頓大學 73 位研究生的作業。每人替一家不同的真實店家（咖啡店、婚禮攝影、瑜伽教室、IT 顧問）做形象網站，用的是同一個 vibe coding 工具 [Lovable](https://lovable.dev/)。評分標準明寫要獎勵「避開 AI 通用美感的原創設計」。作者用影像模型算全班作品的整體多樣性，73 個網站的多樣性只相當於 12 份完全不同的設計。這不是把網站分成 12 組，而是一個「等效有幾種」的分數。作者也承認幾個限制：相似度是影像模型算的，還沒有用人工判斷校準；全班做的是同一類作業，沒有外部對照組。

## 為什麼會這樣：模型從最安全的那一區取樣

Anthropic 那篇文章的解釋很短。模型依訓練資料的統計規律預測下一步，而「放到哪都不出錯、誰也不得罪」的設計在網路上占大多數。「沒有方向時，Claude 就從這個機率最高的中心取樣。」

2025 年的研究補上另一半原因。〈[Verbalized Sampling](https://arxiv.org/abs/2510.01171)〉（ICML 2026）的作者指出，問題不只在演算法，也在人類偏好資料本身。標註者會系統性地偏好比較「典型」的回答，也就是熟悉、順口、好預測的那種。他們在只有人工標註的 HelpSteer 偏好資料上，挑出正確性評分相同的成對回答，發現標註者仍偏向更典型的那一個。用這種資料做對齊訓練，模型就更常給出最典型的那種答案，少見的寫法越來越少出現。當很多答案品質差不多時，典型性就成了決勝的那一票。

換一家模型也躲不掉。〈[Artificial Hivemind](https://arxiv.org/abs/2510.22954)〉是 NeurIPS 2025 資料集與基準測試組的最佳論文。作者請 25 個模型各回答 50 次「寫一個關於時間的隱喻」，全部回答只聚成兩群：時間是一條河，時間是一位織工。不同家族、不同大小的模型，答案彼此也很像。上面 Design Creativity Bench 的「不同模型彼此比跟人類還像」，是同一件事在介面設計上的版本。

對資訊圖來說，這代表兩個容易踩的坑。第一，請模型「想一個隱喻」時，第一個答案多半是大家都會想到的那個。第二，在需求裡多寫一句「這是書店，不是診所」，不見得能讓設計跟著變。Design Creativity Bench 量到，同一個模型做兩個完全無關的任務時，設計差異可以到 0.81；換一題它做得出不同設計，只換領域它就換得很少。

## 反模式清單怎麼長：frontend-design 的三個版本

Anthropic 把對策寫進公開的 frontend-design skill。它有三個版本，每一版都在回答「AI 現在會收斂到哪裡」。

| 版本 | 點名的預設 | 做法 |
|---|---|---|
| [2025 年底](https://github.com/anthropics/skills/blob/ef740771ac901e03fbca3ce4e1c453a96010f30a/skills/frontend-design/SKILL.md) | Inter、Roboto、Arial 與系統字型；白底紫色漸層；Space Grotesk | 先選一個極端的調性（極簡、極繁、復古未來、編輯雜誌風⋯⋯），每次都要不一樣 |
| [2026 年 6 月](https://github.com/anthropics/skills/blob/2235be7c60b551f5de82ade908fd3816455afcda/skills/frontend-design/SKILL.md) | 三種樣子：奶油底＋高對比襯線＋陶土色、近黑底＋單一螢光綠或朱紅、報紙式細線與密欄；沒有順序卻加上 01／02／03 編號 | 先寫設計計畫（4–6 個色票、字型、ASCII 線框），再對照需求檢查，像預設的部分改掉 |
| [2026 年 9 月](https://github.com/anthropics/skills/blob/41bbe19d1a1a7eaab5e7bb9050a417e5c6cffc8f/skills/frontend-design/SKILL.md) | 再加兩種：一模一樣的圓角卡片配同一種灰陰影；每個標題上面都有全大寫小標、用中間點串起的資訊、連結後面加「→」 | 同上；需求沒寫主題時，先提出主題給客戶確認；「需求的原話永遠優先」 |

三版並排看，有三件事值得搬進你自己的 skill。

**第一，禁掉一個預設，模型會退到下一個。** 第一版的部落格就遇到了：明講不要 Inter 之後，模型轉而常用 Space Grotesk，於是清單又多一行。再對照第二版列的新預設，奶油底配高對比襯線、報紙式版面，正好接近第一版鼓勵的「編輯雜誌風」。Anthropic 沒說兩者有因果；能確定的是，清單擋掉的是當時最常見的那一個，收斂本身還在。

**第二，清單從形容詞變成看得見的特徵。** 第一版寫「避免老套的配色」「避免可預測的版面」；2026 年 9 月版寫到色碼（奶油底約 #F4F1EA、陶土色約 #D97757）、陰影值、標點符號「·」和「→」。後者讓模型能逐項自查，也讓人一眼對得出來。這一版還寫了一個細節：#D97757 是 Claude 自己介面的強調色，出現在使用者的設計上反而像是 AI 做的。

**第三，清單寫的是「預設」，不是「禁止」。** 最新版說這些特徵「都是預設，不是選擇」，對某些需求它們完全合理；需求明說要奶油底襯線字，就照做。清單只管需求沒指定的部分：需求沒說配色，配色就不要落在預設上。另一個配套是檢查法：計畫寫好後，「拿一個類似的需求走一遍，看會不會走到差不多的地方」，會的話那部分就是預設。

## 寫你自己領域的「AI 預設特徵清單」

frontend-design 的清單是給網頁用的。做資訊圖、簡報、插畫或影片畫面，要自己量自己領域的那一份。今晚就能做的版本：

1. **同一份需求，不加 skill 跑 8–10 次。** 有兩三個模型就各跑幾次。全部截圖，縮小排成一張大圖。
2. **圈出重複出現的東西，用看得見的方式寫下來。** 寫「#6366F1 紫色漸層」「每個區塊都是圓角卡片」，不寫「很普通」。資訊圖可能跑出來的像是：每個概念都裝進方框再用箭頭連起來、中心一個圓往外放射幾個方框、隱喻總是燈泡和齒輪（這是示意，要換成你自己跑出來的）。本站畫資訊圖的 skill 就把「主角不是方框加箭頭」寫成一條檢查。
3. **每一條寫成「預設，需求沒要求就不用」，附一句為什麼。** Anthropic 的 [skill-creator](https://github.com/anthropics/skills/tree/main/skills/skill-creator) 把全大寫的 ALWAYS／NEVER 當成警訊，建議改成說明理由；frontend-design 也從第一版的「NEVER use」改成最新版的「這些是預設」。
4. **加一個重跑檢查。** 在 skill 裡要求 agent 先出設計計畫，再用一份換了領域的相似需求跑一次；兩份計畫長得差不多，就改掉相同的那部分。
5. **在清單頂端寫日期，模型更新後重跑第 1 步。** 這份清單描述的是「現在」的模型，過半年就可能過期。

放進 skill 時可以寫成這樣：

```markdown
## AI 預設特徵（2026-12 實測，模型更新後重跑）
需求沒指定的軸，不要落在下面這些樣子；需求明說要的，照需求做。
- 每個概念一個圓角方框，方框之間用箭頭連（流程圖以外的題目都算）
- 中心一個圓，往外放射 4–6 個方框
- 隱喻用燈泡、齒輪、拼圖
檢查：用一份換了主題的相似需求再出一次計畫，兩份計畫的版型或隱喻相同，就改掉相同的部分。
```

## 最後一步交給人挑，不讓 agent 自評

清單能擋掉已知的預設，但「這張有沒有特色、適不適合這個主題」還是要有人判斷。這一步交給模型評審，問題很具體。

**模型評審最不準的，正好是這種題目。** Artificial Hivemind 收集了每題 25 位標註者的評分，再比對語言模型、獎勵模型和模型評審的打分。在幾個回答品質差不多、或標註者意見分歧的子集上，模型分數和人類平均分數的相關性明顯下降。設計稿的選擇幾乎都是這種情況：幾張都能用，差在品味和情境。

**模型自己看、自己改，會越改越像。** 〈[Autonomous language-image generation loops converge to generic visual motifs](https://www.cell.com/patterns/fulltext/S2666-3899%2825%2900299-5)〉（*Patterns*，2026）讓一個模型描述圖片、另一個依描述重畫，來回上百輪。起點各不相同的幾百條路徑，最後都收斂到大約 12 種圖庫照片式的畫面，作者叫它「視覺電梯音樂」。agent 截圖自評再修改，也是一個沒有人插手的迴圈。

**做的人自己也看不出來。** One Tool, One Taste? 錄下 9 位學生的製作過程。他們對成品講了 440 次評價，提到原創性的只有 3.4%。問卷裡，學生覺得自己掌控多少、滿不滿意、品質好不好，都和網站實際有多特別沒有關聯。作者的解釋是，一個人只看得到自己那一份，看不到整個分布；工具每次又只給一份成品，沒有別的可以比。

所以最後一步的關鍵是讓人有東西可以比：

1. **一次出 3–4 張方向不同的小稿，不要一張精修。** 要求 agent 沿著不同的軸發散（版型、隱喻、色調；怎麼列軸見〈[先發散，再收斂](/posts/design/2026-12-10-infographic-diverge-then-converge)〉），並在每一張旁邊列出它撞到清單上的哪幾條（只列特徵，不打分數）。Verbalized Sampling 用的就是這招：請模型一次列出幾個答案並標上各自的機率，創意寫作的多樣性提高到直接提問的 1.6–2.1 倍。這是在文字任務上量的，設計任務還沒人量，但做法可以直接搬。
2. **把「不加 skill 的那一版」也放進比較。** 人看到預設長什麼樣，才看得出其他幾張哪裡不同。
3. **讓人挑，agent 等回覆再精修。** Anthropic 的 [theme-factory skill](https://github.com/anthropics/skills/tree/main/skills/theme-factory) 就是這樣寫的：先給使用者看主題展示頁，「等待選擇」，拿到明確確認才套用。
4. **agent 的自評只管基本品質。** 文字溢出、對比不足、手機版跑版這類有對錯的項目，截圖自查很有用；「夠不夠有特色」不交給它打分數。

## 這些做法的限制

反模式清單只能把設計推離預設，不會讓設計變好。離開中心也不等於比較好：One Tool, One Taste? 整理的行銷研究提到，典型的設計第一眼比較討喜，重複看過幾次後，非典型的才比較吃香。網頁首頁要第一眼就讓人信任，資訊圖要讀者一眼看懂，有時候「像大家」正是需要的。清單的用途是讓「像大家」變成刻意的選擇，而不是沒想過的結果。

證據的強度也要分清楚。Anthropic 的部落格與 skill 只有前後對照截圖，沒有公開量化評測。Design Creativity Bench 由賣 AI 設計產品的公司發表，量的是沒加多樣化提示的預設輸出。One Tool, One Taste? 是一個班、一種工具、沒有外部對照。三者方向一致，但沒有一份是在資訊圖上量的。

## 自我檢查

1. 你請 agent 做一張說明「記憶」的資訊圖，三次都拿到大腦加齒輪。下一步該做什麼？
2. 清單裡寫了「不要奶油色底」，客戶的品牌色剛好是奶油色。skill 該怎麼寫才不會誤擋？
3. 為什麼「請 agent 截圖、自己打一個原創性分數，低於 7 分就重做」不是好的驗收方式？

<details>
<summary>參考答案</summary>

1. 先別換提示詞，把同一份需求跑 8–10 次排在一起，確認大腦和齒輪是不是固定出現；是的話寫進清單，並要求下一輪沿不同隱喻出 3–4 張小稿給人挑。
2. 寫成「預設，需求沒指定才避開」，並在清單上方註明需求原話優先。
3. 模型評審在「幾張都能用、差在品味」的題目上和人最不一致；讓模型自己看自己改，還會往更常見的畫面收斂。原創性要放在多張小稿的比較裡由人判斷。

</details>

## 參考資料

- Rajasekaran, P., Wei, J., & Bricken, A. (2025-11-12). [Improving frontend design through Skills](https://claude.com/blog/improving-frontend-design-through-skills). Anthropic.
- Anthropic. frontend-design `SKILL.md`：[2025 年底版](https://github.com/anthropics/skills/blob/ef740771ac901e03fbca3ce4e1c453a96010f30a/skills/frontend-design/SKILL.md)、[2026-06 版（#1293）](https://github.com/anthropics/skills/blob/2235be7c60b551f5de82ade908fd3816455afcda/skills/frontend-design/SKILL.md)、[2026-09 版（#1713）](https://github.com/anthropics/skills/blob/41bbe19d1a1a7eaab5e7bb9050a417e5c6cffc8f/skills/frontend-design/SKILL.md)。
- Anthropic. [theme-factory `SKILL.md`](https://github.com/anthropics/skills/tree/main/skills/theme-factory).
- Anthropic. [skill-creator `SKILL.md`](https://github.com/anthropics/skills/tree/main/skills/skill-creator).
- Rusia, A., Bhole, A., Gupta, P., & Dey, D. (2026). [Design Creativity Bench: Measuring creativity in LLM-Generated UI](https://arxiv.org/abs/2610.11539). arXiv:2610.11539. 作者皆任職 Kombai Inc.
- Boussioux, L., Zhao, Z., & Cho, K. (2026). [One Tool, One Taste? How Vibe Coding Trades Collective Diversity for Individual Creativity](https://arxiv.org/abs/2609.38183). arXiv:2609.38183.
- Zhang, J., Yu, S., Chong, D., Sicilia, A., Tomz, M. R., Manning, C. D., & Shi, W. (2025). [Verbalized Sampling: How to Mitigate Mode Collapse and Unlock LLM Diversity](https://arxiv.org/abs/2510.01171). *ICML 2026*.
- Jiang, L., et al. (2025). [Artificial Hivemind: The Open-Ended Homogeneity of Language Models (and Beyond)](https://arxiv.org/abs/2510.22954). *NeurIPS 2025 Datasets and Benchmarks*.
- Hintze, A., Proschinger Åström, F., & Schossau, J. (2026). [Autonomous language-image generation loops converge to generic visual motifs](https://www.cell.com/patterns/fulltext/S2666-3899%2825%2900299-5). *Patterns*.

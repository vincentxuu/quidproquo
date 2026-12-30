---
title: "AI 給了答案，你還在想嗎？分辨核准與思考"
date: 2026-12-19
category: learning
type: deep-dive
tags: [taste, judgment, decision-making, ai]
lang: zh-TW
series:
  name: "品味修煉"
  order: 4
tldr: "模型先給框架、推薦與草稿，人只剩核准，貢獻零獨立思考，就是認知投降。我的做法是先答後看：先寫自己的判斷，再看模型建議，最後用自己的話說一遍為什麼改或不改。"
description: "從過度依賴的實驗與知識工作者調查拆解核准的三種樣態，用認知投降偵測、同理心與校準三個維度，給出先答後看的操作。"
draft: false
---

> :globe: [English version](/posts/learning/2026-12-19-detecting-cognitive-surrender-en)

這個系列的第一篇把「認知投降偵測」列在最後一層，只有一句話：你有在想，還是只是在核准 AI 的輸出？這一篇把那句話拆開來練。

對象是你每天都會遇到的時刻：模型先給了框架、推薦或草稿，你看起來很認真地讀完、點了頭，事情就往前走了。讀完之後，如果要你不用模型的字句解釋這個決定，你能說出自己的理由嗎？

## 我的判斷：先答，後看；看完自己說一遍

我會優先肯定一種順序：**先寫自己的判斷，再看模型建議，最後用自己的話說一遍為什麼改或不改。**

順序聽起來只是繞路，實際上它改的是誰在做判斷。如果建議先到，你腦中留下的多半是核准或否決的印象；如果判斷先寫下來，你才有東西可以跟建議對照——哪裡一樣、哪裡不同、不同的是因為模型補了你不知道的資訊，還是它用了一個你不接受的預設。

這不是反 AI。建議經常比我先想的更好，問題只在於：我有沒有參與這次判斷。參與過的決定，事後才有辦法被經驗修正；只核准過的決定，錯了也學不到東西，因為錯的不是我的判斷，是我根本沒下判斷。

Anthropic 2026 年的研究把這件事量給學習場景看：52 名工程師學一個新函式庫，用 AI 幫忙的那組測驗分數平均低 17 個百分點（50% 比 67%），差距集中在除錯題；但作者強調差別不在用不用 AI，在怎麼用——邊做邊追問概念的人保留較多。[^5] 初步研究、樣本小，不能直接外推到資深工作者，但方向和先答一致：參與理解，而不是只拿到產出。

[^5]: Anthropic 研究（n=52，Trio 函式庫任務）自承 preliminary，速度差異未達顯著；引用的是測驗差距與用法差異。

## 認知投降偵測：核准有三種樣態

我把核准分成三種，它們看起來都像「在用 AI」，做的工完全不同：

| 樣態 | 你實際做了什麼 | 留下的東西 |
|---|---|---|
| 照單全收 | 建議到了就採納，沒有自己的版本可對照 | 一個結果，沒有可修正的判斷 |
| 看解釋就點頭 | 讀了模型的理由，覺得合理就過 | 對理由的印象，容易和「想過了」混淆 |
| 先答後對照 | 先寫自己的判斷與理由，再看建議差在哪 | 可對照的兩份判斷，差異本身就是資訊 |

```diagram
title: 建議先到只剩核准，先答才有東西對照
desc: 建議先到時人只剩核准或否決的印象；先寫自己的判斷再看建議，才有兩份判斷可以對照差異。
caption: 同一套工具，只改順序：判斷在建議之前存在，差異本身就是資訊。
---
<svg viewBox="0 0 640 452">
  <text class="dg-heading" x="52" y="28" dominant-baseline="central">建議先到</text>
  <text class="dg-heading" x="372" y="28" dominant-baseline="central">先答後看</text>
  <line class="dg-rule" x1="320" y1="16" x2="320" y2="308"/>
  <path class="dg-line" d="M160 100V132" marker-end="url(#arrow)"/>
  <path class="dg-line dg-line--accent" d="M480 100V132" marker-end="url(#arrow-accent)"/>
  <path class="dg-line" d="M480 188V220" marker-end="url(#arrow)"/>
  <rect class="dg-box" x="52" y="56" width="216" height="44" rx="6"/>
  <text class="dg-label" x="160" y="78" text-anchor="middle" dominant-baseline="central">模型建議</text>
  <rect class="dg-box dg-box--warn" x="52" y="136" width="216" height="56" rx="6"/>
  <text class="dg-label" x="160" y="158" text-anchor="middle" dominant-baseline="central">核准或否決</text>
  <text class="dg-sub" x="160" y="178" text-anchor="middle" dominant-baseline="central">沒有自己的版本可對照</text>
  <rect class="dg-box dg-box--accent" x="372" y="56" width="216" height="44" rx="6"/>
  <text class="dg-label" x="480" y="78" text-anchor="middle" dominant-baseline="central">自己的判斷</text>
  <rect class="dg-box" x="372" y="136" width="216" height="44" rx="6"/>
  <text class="dg-label" x="480" y="158" text-anchor="middle" dominant-baseline="central">模型建議</text>
  <rect class="dg-box" x="372" y="224" width="216" height="56" rx="6"/>
  <text class="dg-label" x="480" y="246" text-anchor="middle" dominant-baseline="central">對照差異</text>
  <text class="dg-sub" x="480" y="266" text-anchor="middle" dominant-baseline="central">改了哪裡、為什麼改</text>
  <g class="dg-badge"><circle cx="36" cy="164" r="10"/><text x="36" y="164" text-anchor="middle" dominant-baseline="central">−</text></g>
  <g class="dg-badge dg-badge--accent"><circle cx="356" cy="78" r="10"/><text x="356" y="78" text-anchor="middle" dominant-baseline="central">+</text></g>
  <g class="dg-badge"><circle cx="356" cy="252" r="10"/><text x="356" y="252" text-anchor="middle" dominant-baseline="central">+</text></g>
  <line class="dg-rule" x1="52" y1="308" x2="588" y2="308"/>
  <text class="dg-tag" x="52" y="332" dominant-baseline="central">變更清單</text>
  <g class="dg-badge dg-badge--accent"><circle cx="64" cy="364" r="10"/><text x="64" y="364" text-anchor="middle" dominant-baseline="central">+</text></g>
  <text class="dg-sub" x="84" y="364" dominant-baseline="central">新增 自己的判斷：建議到達前先寫下來</text>
  <g class="dg-badge"><circle cx="64" cy="396" r="10"/><text x="64" y="396" text-anchor="middle" dominant-baseline="central">+</text></g>
  <text class="dg-sub" x="84" y="396" dominant-baseline="central">新增 對照差異：兩份判斷的差就是新資訊</text>
  <g class="dg-badge"><circle cx="64" cy="428" r="10"/><text x="64" y="428" text-anchor="middle" dominant-baseline="central">−</text></g>
  <text class="dg-sub" x="84" y="428" dominant-baseline="central">移除 核准或否決：不再只剩點頭</text>
</svg>
```

第二種最容易誤判。Harvard 的 Buçinca 等人在 2021 年的實驗（N=199）發現，只在建議旁附上解釋，並不能降低人們跟著錯誤建議走的機率；有研究甚至發現解釋會讓人更敢採納。原因是解釋讓人覺得自己「看懂了」，但看懂一個理由和自己想出理由，是兩回事。[^1]

同一個實驗裡，真正有效的是「認知強制」：讓人先自己判斷、或延遲顯示建議、或要求人先給理由再看模型的。這類設計顯著減少了過度依賴。但代價也很誠實：減少最多的設計，使用者主觀評價最低；而且好處主要落在認知動機較高的人身上。

換句話說，先答這個動作有效，但它就是比較累。累到什麼程度、對誰有效，沒有一體適用的答案。

2025 年 CHI 的後續研究把「解釋」拆得更細：附解釋會同時提高對正確與錯誤答案的採納（連帶降低追問），但附上可查來源的效果不同——它提高對正確答案的採納，同時降低對錯誤答案的採納。也就是說，能幫忙分辨對錯的不是「有理由」，是「理由可以被查證」。[^4] 這正好支持先答：自己先有判斷，才有辦法用來源對照，而不是被一段流暢的解釋帶著走。

[^4]: CHI 2025 大規模實驗（arXiv:2502.08554）另發現解釋若有不一致，使用者對錯誤答案的過度採納反而降低。

## 同理心：累的時候，投降最順手

Microsoft Research 在 CHI 2025 發表的大型調查（319 名使用 AI 的知識工作者、936 個真實案例）量的是自陳的思考努力，不是表現分數，先把這一點放清楚。它找到的方向很有用：對 AI 越有信心的人，越少回報自己做批判思考；對自己能力越有信心的人，越常做批判思考，但也覺得成本更高。在高風險、需要準確的任務上人們會多花力氣；例行、趕時間的任務上就省下來。[^2]

這正好描述投降發生的時刻：不是你不重視品質，是累的時候、趕的時候，每多想一輪都是成本。序 1 的框架來自余鎮文：品味是模式辨識加上準則的建立與辯護。放到這裡，辯護不一定要長篇大論，門檻只要低到累的時候也做得到：**看完建議後，合上它，用一句自己的話說為什麼接受或拒絕。** 說不出來，通常不是因為你沒意見，是因為你還沒形成意見。

Logan Lincoln 在 2026 年談 AI 時代的品味時，把品味拆成三個成分：不確定下的判斷、來自累積接觸的同理心、以及知道何時停手的克制。他的說法是論述不是實證，但放在這裡很貼切：先答不是多一道手續，是逼自己在建議到達之前，先動用判斷與同理心，留一版自己的東西。[^3]

## 校準：先答還要寫下信心

先答只解決當下有沒有想。想得準不準，要靠事後對帳，這是下一篇的主題，這裡先留一個接口：先答時順手寫下信心（例如「我有七成把握」），建議來了如果改了判斷，記下改的原因是新資訊還是怕錯。

三個月後回看，我會問三件事：有先答的次數、有因為先答而拒絕或修正建議的次數、以及事後發現建議對而我先答錯的比例。第二個數字太低，代表先答只是儀式；第三個數字不看，會變成固執的藉口。

## 提煉原則

**先答，後看；看完用自己的話說一遍為什麼改或不改，說不出來就表示還沒想完。**

模型提議、框架、推薦、寫稿都很快。慢下來的只有一件事：讓自己的判斷先存在，再讓它和建議相遇。

## 三個月後，怎麼回看這個判斷？

2027 年 3 月 19 日回看時，我會數先答的實際次數與信心對帳的結果。如果先答總是被跳過，我要改的是觸發時機（例如只在不可逆的決定上先答），不是放棄這個動作。如果先答讓我更常改掉好建議，我會降低它的權重。

序 2、序 3 用在口說產品的同一套問法：練習讓人做了哪些決定，AI 協作也一樣——先看這一輪還有哪些事要自己完成。

## 參考資料

- [Buçinca, Malaya & Gajos — To Trust or to Think: Cognitive Forcing Functions Can Reduce Overreliance on AI (CSCW 2021)](https://arxiv.org/html/2102.09692)
- [Lee et al. — The Impact of Generative AI on Critical Thinking (CHI 2025)，Microsoft Research 官方摘要](https://www.microsoft.com/en-us/research/blog/the-future-of-ai-in-knowledge-work-tools-for-thought-at-chi-2025)
- [Logan Lincoln — Taste Is the Last Skill AI Can't Commoditise (2026)](https://loganlincoln.com/blog/taste-last-skill-ai-cant-commoditise)
- [Fostering Appropriate Reliance on LLMs: Explanations, Sources, and Inconsistencies (CHI 2025)](https://arxiv.org/html/2502.08554)
- [Anthropic — How AI assistance impacts the formation of coding skills (2026)](https://www.anthropic.com/research/AI-assistance-coding-skills)
- [Art Kreimer — What Product Taste Actually Is (2026)](https://www.artkreimer.com/product_taste/)
- [本系列第一篇：AI 時代，品味是放大器](/posts/learning/2026-08-20-taste-as-amplifier)

[^1]: Buçinca 等人的三種強制設計包括延遲顯示建議、要求使用者先判斷等。實驗結論為減少過度依賴但主觀評價最低，且效果受認知動機調節。
[^2]: Lee 等人的調查為自陳資料（self-reported）：信心與批判思考的關聯是相關，不是「用 AI 導致能力下降」的因果證據。
[^3]: Lincoln 的三成分說法為一手論述，用來命名做法，不當實證引用。

## 更新紀錄

- 2026-12-20：補入「建議先到 vs 先答後看」前後對照圖。

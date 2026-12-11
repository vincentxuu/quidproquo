---
title: "The Pudding 怎麼選題：投稿頁的五個問題、做到一半就放下的流程，與「不收 AI agent 投稿」那一句"
date: 2026-12-10
category: design
type: deep-dive
tags: [visualization, infographic, journalism, generative-ai, reading-guide]
lang: zh-TW
series:
  name: "資訊圖表設計"
  order: 80
tldr: "The Pudding 是十人上下的視覺散文團隊，每個人自己選題、從研究做到程式。投稿頁列了五個問題：是論點還是只是主題、資料底下有沒有更深的東西、為什麼非用圖不可、有沒有資料路線圖、是不是出於人的好奇；2026 年 10 月前後加上「不收只由 AI agent 產生的投稿」，11 月起暫停收件到年底。拿這五個問題檢查自己的題目，答不出來的那一題就是今晚要補的地方。"
description: "拆解 The Pudding 公開的選題標準與流程：2026 年改版的投稿頁五個問題、Amber Thomas 的「繼續、轉向或放下」流程、一份被退件的投稿、2024 年讓 Claude 走完整個製作流程的評分（總分 C+），以及低門檻、自由選題的代價，最後整理成檢查自己選題的清單。"
---

> :globe: [English version](/posts/design/2026-12-10-infographic-the-pudding-en)

[The Pudding](https://pudding.cool/about/) 是 2017 年成立的線上刊物，只做一種東西：用圖講文化裡有爭議的題目，他們叫「視覺散文」（visual essay）。題目像是兩千部電影劇本裡男女角色各講了多少話、女裝口袋比男裝小多少、五萬多封寫給聖誕老人的信。團隊十人上下，不追新聞、沒有截稿日，2025 年和《華盛頓郵報》一起拿下新聞設計協會（SND）的[年度最佳數位設計](https://snd.org/de-volkskrant-politico-europe-the-washington-post-and-the-pudding-named-worlds-best-designed/)。

小團隊人力少，2026 年[整年發了 17 篇](https://pudding.cool/archives/)，選錯一題就少一篇。The Pudding 把選題標準寫在公開的[投稿頁](https://pudding.cool/pitch/)上，同一年改版成五個問題。到了秋天，最後一題多了一句：「We do not accept pitches solely from AI agents.」（不收只由 AI agent 產生的投稿。）再過一個月，頁首掛上「今年名額已滿，暫停收件到年底」。

這篇整理他們怎麼選題、做到一半怎麼決定放下、那句 AI 條款前後發生了什麼，以及這套做法的代價。讀完你可以拿那五個問題檢查自己手上的題目，不管題目是你想的，還是 agent 幫你想的。

## 一個沒有總編輯的編輯部

The Pudding 的 [About 頁](https://pudding.cool/about/)說他們是「集體」，不是上下分層的團隊：每個人自己選題，從研究、資料分析、設計、寫作到寫程式，一個人做完整篇。創辦人 Matt Daniels 在 [2024 年的訪談](https://www.off-menu.com/thinking/the-proof-is-in-the-pudding/)裡說，內部沒有人派題，也沒有傳統編輯替同事把關品質，大家照一份共同的檢查標準自己判斷。

沒有截稿日是刻意的。About 頁寫，被新聞事件綁住的團隊不敢賭奇怪、野心大的點子，因為做到一半發現不行也得發；他們不綁新聞，所以很多點子在製作中途被砍掉，他們也接受。

錢從哪裡來？The Pudding 成立時是資料視覺化公司 Polygraph 切出來的編輯部門。[Nieman Lab 2017 年的報導](https://www.niemanlab.org/2017/05/this-site-publishes-high-touch-time-intensive-data-visualizations-and-has-a-business-that-sustains-it/)寫得很直接：幾個客戶案的收入養活整個編輯部，包括全職員工薪水和外稿費。今天投稿頁和 About 頁還掛著 Patreon 每月 2 美元的贊助入口與品牌合作頁。

外稿是另一條選題來源。投稿頁說每季只委託少數幾篇，做完整篇（報導、分析、設計、前端全包）付 [7,200 美元](https://pudding.cool/pitch/)，通常要花幾個月。

## 投稿頁的五個問題

2026 年 6 月以前，投稿頁只有三條很短的標準：題目值得公共討論、底下有更深的真相、用圖呈現而不是用說的。[7 月的版本](https://web.archive.org/web/20260710163003/https://pudding.cool/pitch/)改寫成五個問題，每一題都附上怎麼判斷：

**1. 這是論點，還是只是一個主題？** 好的故事有一個能引起爭論的主張：你在挑戰哪個大家習以為常的假設？如果你的前提撐不起十分鐘的討論，就還沒準備好。「女裝口袋」是主題；「多數女裝牛仔褲的前口袋放不下一支常見的智慧型手機」才是論點，這正是他們 [2018 年那篇口袋分析](https://pudding.cool/2018/08/pockets/)量出來的結果。

**2. 資料底下有沒有「靈魂」？** 他們形容自己的作品是「一匙糖幫藥吞下去」：表面輕鬆，底下有更深的東西。讀者讀完的感受要和讀之前不同。自己判斷的方法：試著寫一句「讀者讀完會改變什麼看法」，寫得出來就算過關。

**3. 為什麼這非得是一則視覺資料故事？** 如果這個點子做成 podcast、影片或一千字的文字報導會很棒，那大概不適合他們。他們要的是用畫面讓讀者自己看出來，而不是用文字講給讀者聽，客製的資料分析和視覺設計缺一不可。這一題和〈[先寫讀者要做的判斷，再選形式：讀值、比大小、看趨勢、找異常各用什麼圖或表](/posts/design/2026-12-10-infographic-task-before-form)〉是同一個問題的兩面：先確認讀者要做的判斷真的需要圖。

**4. 你拿得出憑據嗎？** 不需要做完的分析或網站，他們甚至偏好還沒完全成形的點子，但要有一份粗略的資料路線圖：從原始資料到完成的故事，打算怎麼走。資料來源是個謎，投稿就不成立。

**5. 這個投稿是不是出於人的好奇心？** 原文說：「我們每天都用 AI 協助製作，但機器（目前）還沒有品味、執著和幽默感。」如果你用 AI 工具寫了投稿，要確定三件事：它圍繞一個具體的假設，而不是廣泛的綜整；它有明顯屬於人的口吻；它用的資料超出那些誰都拿得到的通用來源。他們要的是「奇怪的、雞毛蒜皮的、深刻的，只有人才會費心去查的點子」。

這五題可以分四層看：前兩題問題目本身值不值得講，第三題問值不值得畫，第四題問做不做得出來，第五題問是誰想出來的。

## 做到一半，隨時可以放下

投稿頁管的是開工前。開工後怎麼辦，當時在團隊裡的 Amber Thomas 在 2020 年寫過一篇〈[Continue, Pivot, or Put it Down](https://pudding.cool/process/pivot-continue-down/)〉（繼續、轉向或放下），附一張流程圖。投稿頁至今還連著這篇，當作「不知道從哪開始」時的參考。

```diagram
title: The Pudding 從點子到發布的岔路
desc: 由上而下五個檢查：有沒有獨特且能用資料回答的問題、資料存在或能自己蒐集嗎、蒐集與使用合乎倫理嗎、分析結果有趣嗎、你是講這個故事的對的人嗎。每一關答「否」都有出口：改寫問題、換資料或放下、放下、翻轉問題或擱置、找有親身經驗的人合作。五關都過才做出來。
caption: 依 Amber Thomas 2020 年流程圖重畫並簡化，原圖的分支更多；原文強調放下可以是暫時的。
---
<svg viewBox="0 0 420 364">
  <path class="dg-line" d="M131 58V74" marker-end="url(#arrow)"/>
  <path class="dg-line" d="M131 116V132" marker-end="url(#arrow)"/>
  <path class="dg-line" d="M131 174V190" marker-end="url(#arrow)"/>
  <path class="dg-line" d="M131 232V248" marker-end="url(#arrow)"/>
  <path class="dg-line" d="M131 290V306" marker-end="url(#arrow)"/>
  <rect class="dg-box" x="16" y="16" width="230" height="42" rx="6"/>
  <text class="dg-label" x="131" y="37" text-anchor="middle" dominant-baseline="central">問題獨特、能用資料答？</text>
  <rect class="dg-box" x="16" y="74" width="230" height="42" rx="6"/>
  <text class="dg-label" x="131" y="95" text-anchor="middle" dominant-baseline="central">資料存在或能自己蒐集？</text>
  <rect class="dg-box" x="16" y="132" width="230" height="42" rx="6"/>
  <text class="dg-label" x="131" y="153" text-anchor="middle" dominant-baseline="central">蒐集、使用合乎倫理？</text>
  <rect class="dg-box" x="16" y="190" width="230" height="42" rx="6"/>
  <text class="dg-label" x="131" y="211" text-anchor="middle" dominant-baseline="central">分析結果有趣嗎？</text>
  <rect class="dg-box" x="16" y="248" width="230" height="42" rx="6"/>
  <text class="dg-label" x="131" y="269" text-anchor="middle" dominant-baseline="central">你是講這個故事的人？</text>
  <rect class="dg-box dg-box--accent" x="16" y="306" width="230" height="42" rx="6"/>
  <text class="dg-label" x="131" y="327" text-anchor="middle" dominant-baseline="central">做出來</text>
  <text class="dg-sub" x="258" y="37" dominant-baseline="central">否 → 改寫問題</text>
  <text class="dg-sub" x="258" y="95" dominant-baseline="central">否 → 換資料或放下</text>
  <text class="dg-sub" x="258" y="153" dominant-baseline="central">否 → 放下</text>
  <text class="dg-sub" x="258" y="211" dominant-baseline="central">否 → 翻轉問題或擱置</text>
  <text class="dg-sub" x="258" y="269" dominant-baseline="central">否 → 找當事人合作</text>
</svg>
```

這篇文章的價值在每一關都附了他們真的放下或轉向的題目：

- **問題要能用資料回答。** 「為什麼女裝口袋那麼小」很難用資料答；改成「女裝口袋比男裝小多少」，就能拿尺去店裡量。他們真的這樣做，量完把[資料公開在 GitHub](https://github.com/the-pudding/data/tree/master/pockets)。
- **資料不存在就放下。** 有人想看食譜裡香蕉的用法怎麼隨年代變，結果數位化的食譜只有近十年和 1900 年以前的，中間少了一整個世紀，題目先擱著。
- **合法不等於該做。** 「佛州男子」（Florida Man）是美國網路上的老梗：新聞標題裡總有佛州人在做蠢事。資料是公開的，但查下去發現這個刻板印象只是因為佛州的資訊公開法比較寬，核心是在嘲笑窮人和精神疾病，他們決定不做，也不打算再撿回來。
- **結果無聊就翻轉問題。** 他們用西雅圖公共圖書館的借閱資料查「最熱門的書占了多少借閱」，發現前 1% 的書占兩成，「有點意思但不夠」。後來把問題反過來問「哪些書幾十年沒人借」，做成給文青的冷門書單，才有了要的那個火花。另一個題目是男生衣櫃為什麼只有黑和深灰：查了梅西百貨 600 件暢銷 T 恤，男女款的顏色選擇沒什麼差別，結果平淡，就放下了。
- **你是不是講這個故事的對的人。** 題目在你的親身經驗或專業之外，就可能問錯問題；最晚在這一關要找有經驗的人一起做。

原文特別說明，流程圖通往「放下」的路比通往「發布」的多，不代表他們砍掉的題目比發出去的多，而是每個岔路口「放下、轉向、繼續」都是可以接受的選項，放下也可以只是暫時的。

## 一份被退件的投稿

自學的業餘作者 Erin Davis 寫過她投稿兩次的經過，[一次被退、一次成功](https://pudding.cool/process/pitching-gendered-descriptions/)，投稿頁也連著這篇。

被退的那份題目是：美國連鎖超市 Trader Joe's 的停車場是不是真的特別難停。她在 OpenStreetMap 上一家一家補畫了加州約 200 家分店的停車場，再隨機抽其他超市來比，花了 40 小時，資料卻看不出 Trader Joe's 跟別家有什麼差別。她還是投了，因為做了那麼多工作，不投太沮喪。

The Pudding 的回信說，題目很好，但看到資料後有點猶豫；如果別家超市的停車場一樣擠，也許可以改問 Trader Joe's 為什麼會這樣，「我們想看到資料裡長出更強的敘事」。Davis 事後的結論是：「我把辛苦的工作和罕見的資料，誤當成有趣的文章。」

成功的那份源自讀書會的抱怨：某本奇幻小說描寫女性角色身體的方式很煩。她擴大成分析兩千本小說怎麼描寫男女角色的身體，投稿前就先想清楚：不管結果如何都有東西可寫，要嘛刻板印象在小說裡真的普遍，要嘛這位作者特別糟。這篇從點子到發布花了一年。她列的教訓裡有一條是「Hard work != good work」（辛苦不等於好）。

對照投稿頁的五個問題，停車場那份卡在第一題。「Trader Joe's 的停車場特別難停」一開始是一句可以驗證的主張，但資料不支持它；主張被推翻後，手上只剩「Trader Joe's 停車場」這個主題，Davis 也沒有找到新的論點，就照原樣投了出去。

## 那句 AI 條款前後發生了什麼

比對網頁存檔，投稿頁這一年改了三次：

| 時間 | 投稿頁的變化 |
|---|---|
| 2026 年 6 月以前 | 三條短標準，沒有提到 AI |
| [2026 年 7 月](https://web.archive.org/web/20260710163003/https://pudding.cool/pitch/) | 改成五個問題，新增「是否出於人的好奇心」，教用 AI 寫投稿的人怎麼寫 |
| [2026 年 10 月](https://web.archive.org/web/20261016032255/https://pudding.cool/pitch/) | 第五題加上「不收只由 AI agent 產生的投稿」 |
| [2026 年 11 月](https://web.archive.org/web/20261105130812/https://pudding.cool/pitch/) | 頁首公告 2026 年名額已滿、暫停收件到年底，拿掉投稿表單；新增一句「如果你付錢給第三方目錄網站買這份投稿指南，請要求退款，我們的指南永遠免費公開」 |

頁面沒有說是什麼促成這句話。條文本身很窄：它不禁止用 AI，第五題前半段還教你用了 AI 的投稿要怎麼寫；它排除的是整份投稿都由 agent 產生、背後沒有一個真的好奇的人。

他們對 AI 能做到哪裡，有一份自己的實測。2024 年 7 月，團隊成員 Russell Samora 與 Michelle Pera-McGhee 發表〈[Can an AI make a data-driven, visual story?](https://pudding.cool/2024/07/ai/)〉，把一篇作品拆成四個階段，讓 Anthropic 的 Claude（3 Opus）一路做完，盡量不用自己的專業插手，每階段打分數：

| 階段 | 分數 | 他們的評語 |
|---|---|---|
| 發想題目 | C+ | 點子還行，但不驚豔 |
| 蒐集與分析資料 | B- | 太照字面，但堪用的資料分析員 |
| 分鏡與原型 | B+ | 很會抓整體故事架構，出乎意料，也省時間 |
| 開發與寫作 | D | 單一小任務很有用，但撐不起整個專案 |

總分 C+。發想階段，Claude 交出的三個點子是電玩女性角色的演變、快時尚的環境衝擊、流行歌詞的情緒變化，他們挑了歌詞那個繼續做。他們一再提到的差別是「缺少反覆修改」：模型想一次就交出好東西，人會在同一步反覆改很多次，而那正是作品從好變成很好的地方。開發階段，畫一張中等複雜的蜂群圖要重來好幾次、加上很直接的提示才勉強可用，修好一個問題常常弄壞另一個。

結論是他們不會讓 Claude 自己產出作品，但會繼續把它當工具：寫處理圖片的小程式、產生幾個標題選項、當丟點子的對練夥伴、救 Git 卡住的狀況、在大量文件裡找人名。他們說自己比較像是「外包給 AI 的小任務的編輯」。這份評分和投稿頁第五題對得上：AI 最弱的是「想一個值得做的題目」和「把整件事做完」，最強的是分鏡與原型：排出故事的整體架構、省下做草稿的時間。

## 低門檻的代價

這套做法換來的是野心大的作品，也有代價，而且 The Pudding 自己講得很清楚。

**品質門檻放低。** Daniels 在同一篇訪談裡說，內部每個人自己決定什麼夠好，所以有些作品達不到一般人認可的品質，「我們接受低門檻帶來的損失，換取給作者自由帶來的收穫」。SND 評審的頒獎詞也寫：「創新者偶爾會冒不完美的風險」，對 The Pudding 來說，「多就是多」（more is simply more）。我的理解是：做得多、敢嘗試本身就有價值，不必每篇都完美。

**資料是全部數一遍，不是嚴謹研究。** 他們 2017 年的〈[Film Dialogue](https://pudding.cool/2017/03/film-dialogue/)〉分析了約兩千部電影劇本裡男女角色的台詞量。方法說明形容這是「census rather than a study」：把手上的劇本全部數一遍，而不是控制條件、校正誤差的研究。他們也自己承認：只算台詞超過 100 字的角色，所以《辛德勒的名單》算出來是 100% 男性台詞，比較準的數字應該是 99.5%；劇本和上映版本也有落差，「整體方向應該是對的，但個別電影一定有錯」。

**輕鬆的品牌碰上沉重的題目。** Daniels 說團隊在做少年感化院虐待的專題時，很難在原本俏皮的品牌風格裡設計；這是他們長期要處理的張力。

這些代價對小團隊是合理的取捨：人少、不追新聞，就用「先選對題、錯了就放下」換時間。如果你在大編輯部，或你的圖會被拿去做決策，同系列〈[紐約時報圖表部怎麼做圖：分工、誰看過才發布、少做互動的三條規則](/posts/design/2026-12-10-infographic-nyt-graphics)〉講的那種發布前層層把關比較適合。

## 拿五個問題檢查你的題目

這套標準可以直接搬來用，不管題目是你想的還是 agent 提的。每題都寫成今晚就能做的檢查：

| 問題 | 今晚怎麼檢查 | 沒過的訊號 |
|---|---|---|
| 論點還是主題？ | 把題目寫成一句不是問句的主張，念給一個人聽，看他會不會想反駁 | 只寫得出「關於 X 的分析」 |
| 底下有沒有更深的東西？ | 寫一句「讀者讀完會改變什麼看法」 | 讀完只多知道幾個數字 |
| 為什麼非用圖不可？ | 想像拿掉所有圖，改成一千字的文字報導，損失了什麼 | 文字版一樣好，甚至更好 |
| 有沒有資料路線圖？ | 用三到五行寫：資料從哪來、怎麼清、要算什麼、畫成什麼 | 有一行寫「再找資料」 |
| 是不是出於人的好奇？ | 標出題目裡哪一部分來自你自己的觀察或抱怨 | 整份都是 agent 綜整的通用資料來源 |

如果你在設計讓 agent 提題目或畫圖的流程，可以把第一題和第五題寫進給 agent 的指示：要它交出一句可反駁的主張和一個具體假設，而不是一份主題清單；列資料來源時，不能只列誰都拿得到的通用資料集。至於做到一半的檢查，Amber Thomas 的五個岔路口可以直接當成每個階段結束時要回答的問題，答「否」就照圖上的出口走。

## 今晚可以做的事

挑一個你手上正在想的圖表題目，把投稿頁的五個問題逐題寫一行答案。答不出來的那一題，就是今晚要補的；如果是第一題答不出來，先別蒐集資料，Davis 的 40 小時停車場已經示範過那條路。

## 參考資料

- The Pudding,〈[Pitch a Story](https://pudding.cool/pitch/)〉（現行版，2026-12 查閱）；網頁存檔：[2026-07-10](https://web.archive.org/web/20260710163003/https://pudding.cool/pitch/)、[2026-10-16](https://web.archive.org/web/20261016032255/https://pudding.cool/pitch/)、[2026-11-05](https://web.archive.org/web/20261105130812/https://pudding.cool/pitch/)
- The Pudding,〈[About Us](https://pudding.cool/about/)〉
- Amber Thomas (2020).〈[Continue, Pivot, or Put it Down](https://pudding.cool/process/pivot-continue-down/)〉. The Pudding.
- Erin Davis (2020).〈[The Courage (and Disappointment) of Pitching a Visual Essay](https://pudding.cool/process/pitching-gendered-descriptions/)〉. The Pudding.
- Russell Samora & Michelle Pera-McGhee (2024).〈[Can an AI make a data-driven, visual story?](https://pudding.cool/2024/07/ai/)〉. The Pudding.
- Jan Diehm & Amber Thomas (2018).〈[Women's Pockets are Inferior](https://pudding.cool/2018/08/pockets/)〉. The Pudding.
- Hanah Anderson & Matt Daniels (2017).〈[Film Dialogue from 2,000 screenplays, Broken Down by Gender and Age](https://pudding.cool/2017/03/film-dialogue/)〉. The Pudding.
- Elan Miller & Maria Tangarova (2024).〈[The proof is in The Pudding](https://www.off-menu.com/thinking/the-proof-is-in-the-pudding/)〉. Off-Menu（Matt Daniels 訪談）.
- Shan Wang (2017).〈[This site publishes high-touch, time-intensive data visualizations (and has a business that sustains it)](https://www.niemanlab.org/2017/05/this-site-publishes-high-touch-time-intensive-data-visualizations-and-has-a-business-that-sustains-it/)〉. Nieman Lab.
- Society for News Design (2025).〈[de Volkskrant, Politico Europe, The Washington Post and The Pudding named World's Best Designed](https://snd.org/de-volkskrant-politico-europe-the-washington-post-and-the-pudding-named-worlds-best-designed/)〉.
- The Pudding,〈[the-pudding/data](https://github.com/the-pudding/data)〉（GitHub 公開資料集）

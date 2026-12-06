---
title: "Counting and Combinatorics：先判斷順序是否重要、元素能否重複，公式才不會套錯。｜Stanford CS109 第 4 堂"
date: 2026-08-22
category: learning
type: deep-dive
tags: [cs109, probability, stanford, statistics]
lang: zh-TW
series:
  name: "Stanford CS109 導讀"
  order: 5
tldr: "先判斷順序是否重要、元素能否重複，公式才不會套錯。"
description: "逐講導讀 Stanford CS109 Summer 2026 Lecture 4：乘法原理、排列、組合與重複計數，並標示官方公開材料與缺口。"
draft: false
---

> :globe: [English version](/posts/learning/2026-08-22-stanford-cs109-lecture-04-counting-combinatorics-en)

**影片狀態：僅附相關補充影片；原講次錄影未確認。** [影片來源與說明](#課程影片來源)

這是 [Stanford CS109 導讀](/series/stanford-cs109)的第 5 篇，對應 **Stanford CS109, Summer 2026, Lecture 4**（Jun 25），官方 schedule 題目是 **Counting and Combinatorics**，講者為 Chris Gregg。本文以[官方 schedule](https://web.stanford.edu/class/cs109/schedule.html)、[講次頁](https://web.stanford.edu/class/cs109/lectures/4-Counting)、[課堂習題](https://web.stanford.edu/class/cs109/worksheets/Lecture04-Worksheet.pdf)、[解答](https://web.stanford.edu/class/cs109/worksheets/Lecture04-AnswerKey.pdf)與 [LLM guide](https://web.stanford.edu/class/cs109/worksheets/Lecture04-LLMPrompts.pdf)確定 Summer agenda；講次頁與 `/spr26` [讀本](https://probabilitycoders.stanford.edu/spr26)只作為跨 offering 共用的 Spring-dated 概念參考。

本講材料完整度為 **L3**：Summer schedule 與題目 artifacts 確定 agenda，Spring-dated 共用頁面只補概念；Canvas 錄影未使用。

## Worksheet agenda：先問順序與重複，再選公式

三元件服務題先複習獨立與補事件：全數正常是 0.95³，至少一個故障是 1-0.95³。這也預告 counting 的基本策略——直接數困難時，改數補集合。

四位解鎖碼允許重複時是 10⁴；不重複時是 10·9·8·7。已知六個不同數字但不知道順序，排列數是 6!。product rule 的重點不是一直乘，而是把建構結果拆成依序選擇，並在每一步更新剩餘選項。

Fantasy draft 題同時有類別限制與排名。恰好兩位 goalkeeper：先選並排列兩位守門員所在的人選，再選其餘四位非守門員，最後處理六人的排名；等價計數法必須得到同一答案。若六位中四位 forward，再從六位等可能選三位 starter，全是 forward 的機率是 C(4,3)/C(6,3)。draft 有順序，starter committee 沒順序，正是本講要抓的切換。

BANANA 的六個字母含 A 三個、N 兩個，因此是 6!/(3!2!)；MISSISSIPPI 則依 I、S、P 的重複數除掉各群內交換。分母不是神祕修正，而是每個可見字串在全 distinct 排列裡被重複生成的次數。

五張牌手牌、十人選三人、長度十且恰有三個 1 的 bit string 都是 combination：只需選位置或成員，不在意列出的順序。Flush 的有利手牌是四個花色乘每個花色選五張；four of a kind 先選 rank，再選第五張非該四張的牌。分母都用 C(52,5)，因為基本結果是等可能手牌而非發牌序列。

十次硬幣的樣本空間是 2¹⁰。恰四次正面只需選四個正面位置，機率是 C(10,4)/2¹⁰；至少八次正面要把 k=8、9、10 三個互斥計數相加。恰兩張 Ace 的 challenge 同樣分兩步：從四張 Ace 選二，再從 48 張非 Ace 選三。

## 一張決策表

若結果按步驟建立，用 product rule；若使用全部物件且順序重要，用 permutation；若只選子集且順序不重要，用 combination；若有重複物件，除掉群內交換；求機率前最後確認分母中的基本結果是否等可能。
## 材料缺口

- Spring-dated 共用 counting 頁可核對 product rule 與 combination 記號，但不能證明 Summer 課堂流程。
- 課程錄影限 Canvas，未使用。
- 本文不使用搜尋摘要或未存取的 Canvas 內容，也不推測課堂口述例子。

## 課程影片來源

已查核 Summer 2026 官方封存頁：課程有錄影，官方 syllabus 說明錄影透過 Canvas 提供；封存首頁的 Videos 入口實際導向 Stanford Canvas 登入頁，需要課程存取權限，因此沒有 Summer 2026 的公開播放器。下列 Stanford Online 公開的 2022 年版錄影主題與本講對應，但學期不同、講次編號也不同，僅作補充教材，不是 Summer 2026 課堂錄影。

```youtube
url: https://www.youtube.com/watch?v=2MuDZIAzBMY
title: Stanford CS109 Probability for Computer Scientists I Counting I 2022 I Lecture 1
```

```youtube
url: https://www.youtube.com/watch?v=ag4Ei15CG0c
title: Stanford CS109 Probability for Computer Scientists I Combinatorics I 2022 I Lecture 2
```

原始影片：[Stanford CS109 Probability for Computer Scientists I Counting I 2022 I Lecture 1](https://www.youtube.com/watch?v=2MuDZIAzBMY)

原始影片：[Stanford CS109 Probability for Computer Scientists I Combinatorics I 2022 I Lecture 2](https://www.youtube.com/watch?v=ag4Ei15CG0c)

官方來源：

- [CS109 Summer 2026 — Canvas lecture recordings (login required)](https://canvas.stanford.edu/courses/217477/external_tools/69960)
- [CS109 Summer 2026 — archived official schedule](https://web.stanford.edu/class/archive/cs/cs109/cs109.1268/schedule.html)
- [CS109 Summer 2026 — archived syllabus and recording policy](https://web.stanford.edu/class/archive/cs/cs109/cs109.1268/handouts/syllabus.html)
- [Stanford Online CS109 2022 公開播放清單（不同學期，補充教材）](https://www.youtube.com/playlist?list=PLoROMvodv4rOpr_A7B9SriE_iZmkanvUg)

查核日期：{{course-check}}。

內容核對：已依字幕核對（2026-10-10）：核對的是兩支影片主題與本講的關係。2022 年第 1 講（Counting）前面大半是課程介紹與動機，約最後四分之一才進入計數的乘法（step）與加法（sum）原則；2022 年第 2 講（Combinatorics）講排列、組合、可區分與不可區分物件分進桶子（buckets and dividers）。兩支合起來與本講「乘法原理、排列、組合與重複計數」相符。「約最後四分之一」是依字幕相對位置估算，不是精確時間點。

## 更新紀錄

- 2026-10-10：標註影片狀態，核對錄影來源與取得方式。
- 2026-10-10：重查影片狀態。改為僅附相關補充影片：嵌入 Stanford Online 公開的 2022 年版同主題錄影，Summer 2026 原講次錄影需登入、未能取得。
- 2026-10-10：依字幕核對影片內容。確認兩支影片合起來涵蓋本講主題，並註明第一支前段多為課程介紹。
- 2026-11-09：即時重查影片來源，官方頁面與公開頻道的狀態不變，只更新查核日期。
- 2026-12-06：即時重查影片來源，官方頁面與公開頻道的狀態不變，只更新查核日期。

## 參考資料

- [Stanford CS109 Summer 2026 schedule](https://web.stanford.edu/class/cs109/schedule.html)
- [Lecture 4: Counting and Combinatorics](https://web.stanford.edu/class/cs109/lectures/4-Counting)
- [Probability for Computer Science course reader](https://probabilitycoders.stanford.edu/spr26)
- [Lecture 4 worksheet](https://web.stanford.edu/class/cs109/worksheets/Lecture04-Worksheet.pdf)
- [Lecture 4 answer key](https://web.stanford.edu/class/cs109/worksheets/Lecture04-AnswerKey.pdf)
- [Lecture 4 LLM Learning Guide](https://web.stanford.edu/class/cs109/worksheets/Lecture04-LLMPrompts.pdf)

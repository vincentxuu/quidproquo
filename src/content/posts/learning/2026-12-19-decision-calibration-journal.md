---
title: "好結果不等於好決策：用校準日誌練判斷"
date: 2026-12-19
category: learning
type: deep-dive
tags: [taste, judgment, decision-making, ai]
lang: zh-TW
series:
  name: "品味修煉"
  order: 5
tldr: "結果好可能是運氣好，結果差可能是運氣差。用牌桌的說法，這叫 resulting。我的做法是決策當下寫下機率、理由與回看日期，結果出來只對帳，不改寫當時的判斷。"
description: "用 resulting、premortem 與 Brier score 三個工具，把決策品質和結果品質分開評，並給一份可以直接抄的決策日誌欄位。"
draft: false
---

> :globe: [English version](/posts/learning/2026-12-19-decision-calibration-journal-en)

上一篇處理當下的動作：先答，後看。這一篇處理事後的動作：結果出來之後，怎麼不被結果騙。

先講一個最常見的誤判。一件困難的事做成了，過程裡有一個明顯的賭博——數字沒算完、人手沒到位、時程壓縮到不合理——大家慶祝的同時，很容易把「做成了」記成「那個賭法是對的」。下一次關係到更大規模時，同一個賭法被複製，翻車的機率卻沒有變小，只是這次換了一個場景。

## 我的判斷：分開評，只對帳，不改寫

我會把每個重要決定拆成兩次評分，永遠分開寫：

1. **決策品質**：當時能知道的資訊下，理由站不站得住？有沒有考慮相反情況？
2. **結果品質**：事情最後實際怎麼樣？

兩次評分不能互相借分數。Annie Duke 在《Thinking in Bets》裡把這種混淆叫 resulting：用結果好壞回推決策好壞。她用 Super Bowl XLIX 的一碼線傳球為例——那次傳球被抄截，輿論罵翻；但以當時情境與這類 plays 抄截的基線機率來看，那是一個可以辯護的決策配上壞結果。[^1]

更危險的是另一格：爛決策配上好結果。它教錯的東西最多，因為它讓人複製錯誤還帶著成功背書。

```diagram
title: 決策品質和結果品質要分開評
desc: 四格是決策品質與結果品質的組合；右下「僥倖成功」最危險，因為它會把好運誤記成好方法。
caption: 一碼線傳球的例子來自 Annie Duke《Thinking in Bets》：可辯護的決策配上壞結果。
---
<svg viewBox="0 0 640 456">
  <line class="dg-rule" x1="352" y1="40" x2="352" y2="420"/>
  <line class="dg-rule" x1="88" y1="230" x2="616" y2="230"/>
  <path class="dg-axis" d="M88 420V36" marker-end="url(#arrow)"/>
  <path class="dg-axis" d="M88 420H620" marker-end="url(#arrow)"/>
  <text class="dg-small" x="76" y="48" text-anchor="end" dominant-baseline="central">決策品質 高</text>
  <text class="dg-small" x="76" y="408" text-anchor="end" dominant-baseline="central">決策品質 低</text>
  <text class="dg-small" x="96" y="440" dominant-baseline="central">結果品質 低</text>
  <text class="dg-small" x="616" y="440" text-anchor="end" dominant-baseline="central">結果品質 高</text>
  <text class="dg-tag" x="104" y="60" dominant-baseline="central">好決策 × 壞運氣：留流程</text>
  <text class="dg-tag" x="600" y="60" text-anchor="end" dominant-baseline="central">應得成功</text>
  <text class="dg-tag" x="104" y="400" dominant-baseline="central">應得失敗：修流程</text>
  <text class="dg-tag dg-text--warn" x="600" y="400" text-anchor="end" dominant-baseline="central">僥倖成功：最危險</text>
  <circle class="dg-dot dg-dot--accent" cx="156" cy="118" r="7"/>
  <text class="dg-label dg-text--accent" x="172" y="118" dominant-baseline="central">一碼線那次傳球</text>
  <text class="dg-sub" x="172" y="140" dominant-baseline="central">可辯護的決策，壞結果</text>
</svg>
```

所以我的做法是：**決定當下寫下機率、理由與回看日期；到期只對帳——機率準不準、理由有沒有被新資訊推翻——不回頭改寫當時的判斷。** 改寫當時的想法是最順手的自我安慰，也是校準永遠練不起來的關鍵原因。

## 校準：說 70%，就要有約七成真的發生

校準（calibration）量的是：你說「七成會成」的事，實際上是不是約七成發生？說 90% 的事幾乎每次都成、說 30% 的事很少成，代表你分得出訊號；什麼都說 60–80%，代表你在對沖，沒有資訊。

標準量尺是 Brier score（越低越好，0 為完美）。對是非題，算法是把你給的機率減掉結果值（發生記 1、沒發生記 0）再平方，全部平均。一直說 50% 的分數是 0.25——低於這個數，才表示你給的機率比「都猜一半」多了資訊。[^2]

數字本身不重要，重要的是它逼出三件事：問題要可結算（「9 月 30 日前出貨」可以，「做得不錯」不行）、要敢用整段範圍（真的很確定就寫 95%，不要什麼都寫 70%）、以及要小步更新（Tetlock 描述的高手是常態性小幅修正，不是偶爾大翻盤）。[^3]

這也是為什麼校準要寫下來：沒有紀錄，就沒有分數；沒有分數，就沒有辦法分辨「我變準了」和「我只是更敢說」。

但訓練的遷移要打問號。Stone 等人 2023 年的自動化校準訓練在受控任務（改版二十一點）降低過度自信，在較真實的棒球賽果預測上卻沒有效果；Gruetzemacher 等人 2024 年用互動 app 做的大學美式足球預測錦標賽則顯示訓練組有改善。[^5] 兩者放一起看，誠實的結論是：回饋能改善校準，但效果取決於任務是否夠真實、回饋是否及時，不能把「練過」當保證。

[^5]: Stone et al. (2023, JBeDM) 兩組實驗結果不同（受控有效、真實任務無效）；Gruetzemacher et al. (2024) 為探索性研究（153 名商學院學生、52 題）。本文只用此遷移限制的方向。

## 反演：先假設失敗，列出它怎麼死

Duke 的 resulting 要防的是事後；Gary Klein 的 premortem 防的是事前：開工前假設「六個月後已經失敗得很慘」，每人先獨自寫下失敗原因，再一起排優先序。Klein 引 Mitchell 等人 1989 年的研究：先假設事件已經發生，人產出的理由數量約多三成。[^4]

請注意量尺：原研究量的是「理由的數量」，不是「判斷正確率提高三成」。這個系列第一篇寫法就是後者，這裡用精確版本：premortem 讓你多想出一些死法，並且讓反對意見在會議裡變成貢獻而不是找麻煩。它列出的死法要不要採信，仍要逐條看。

放到 AI 協作裡，premortem 有一個額外用途：把「我只是核准了模型」這種死法寫在清單上。當下覺得多餘，事後對帳時它會變成一格有名字的失敗原因，而不是一句模糊的「這次判斷不太好」。

## 系統：日誌是一個小系統，不是筆記

一份夠用、不囉嗦的決策日誌，需要五個欄位：

| 欄位 | 寫什麼 |
|---|---|
| 決定 | 一句話講清楚做了什麼選擇 |
| 機率 | 對可結算的問題給數字（例：9 月 30 日前上線，60%） |
| 理由 | 當時的三個主要依據，以及你知道最弱的一環在哪 |
| 回看日期 | 結果可判定或情勢改變的日期 |
| 對帳 | 到期時只寫兩件事：機率準不準、理由被推翻了哪一條 |

寫的時候有兩條規則。第一，先寫不討論：premortem 的經驗是先獨自寫、先答的經驗也是先自己判斷——討論會錨定在第一個開口的人身上。第二，對帳歸對帳：結果好不要把爛決策洗白，結果差不要把好決策寫成黑歷史。兩格分開，學習才會發生。開源的 decision-log app 就是照這個形狀做的：強制填機率、先寫 outside view 與事前理由、到期結算後畫校準曲線（Brier 與 ECE），程式碼與計分測試都公開，可以直接拿來對照欄位設計。[^6] 另一條讓判斷可見的路是 Jeff Gothelf 的四維 rubric：把一次決策按證據等因素各評 1–3 分，讓「判斷好不好」變成可討論、可教學的東西——和日誌不同，它評的是團隊的決策過程，不是個人機率準不準。[^7]

[^6]: decision-log（GitHub 開源專案）：Next.js/SQLite 單人本地版，計分集中在 `src/lib/calibration.ts` 並有已知答案測試。
[^7]: Gothelf rubric 為教學框架（講者經驗整理），非經同行評審的量尺；本文只借「讓判斷可見」這個概念。

這份日誌的成本大約每次十分鐘。它不適合所有決定：可逆、低 stakes 的決定快做就好。把力氣留給改起來貴的：hire、架構選型、上線時程、要不要砍掉一個已經寫了三週的功能。

## 提煉原則

**決策當下寫機率與理由，結果出來只對帳，不改寫。**

品味的成長不在判斷的次數，在判斷被現實對帳的次數。寫下來的機率不會自己變準，但會累積成一面照得出自己偏差的鏡子。

## 三個月後，怎麼回看這個判斷？

2027 年 3 月 19 日回看時，我會算第一批日誌的 Brier 分數與校準表：說高機率的真的高嗎？說中段機率的實際命中落在多少？如果全部落在 60–80%，代表我還在對沖，要改的是寫法（敢用兩端），不是加更多欄位。如果對帳總是跳過，代表回看日期設錯了，要縮短它。

上一篇的「先答」防的是當下投降，這一篇的日誌防的是事後改寫。兩種動作加起來，才構成這個系列說的自我校準。

## 參考資料

- [Annie Duke — Don't Be a Resulter](https://annieduke.substack.com/p/dont-be-a-resulter)
- [Gary Klein — Performing a Project Premortem (HBR, 2007)](https://hbr.org/2007/09/performing-a-project-premortem)
- [Better Decisions Cheatsheet: Pre-mortems, Decision Journals and Calibration (2025)](https://alecor.net/content/2025/07/30/better-decisions-cheatsheet.html)
- [Stone et al. — Automated calibration training for forecasters (2023)](https://doi.org/10.1002/bdm.2334)
- [Gruetzemacher et al. — Calibration training using an interactive app (2024)](https://doi.org/10.1002/ffo2.177)
- [decision-log（GitHub 開源校準日誌）](https://github.com/Warlockobama/decision-log)
- [Jeff Gothelf — Four Ways to Measure Judgment (2026)](https://jeffgothelf.com/blog/you-can-quantify-cost-here-are-four-ways-to-measure-judgment)
- [本系列第一篇：AI 時代，品味是放大器](/posts/learning/2026-08-20-taste-as-amplifier)
- [上一篇：AI 給了答案，你還在想嗎？](/posts/learning/2026-12-19-detecting-cognitive-surrender)

[^1]: Duke 的 resulting 例子為 Super Bowl XLIX Seattle Seahawks 在一碼線的傳球決定；本文轉述其論點，細節以原文為準。
[^2]: Brier score 有 0–1 與 0–2 兩種刻度（是否把事件與非事件一起算），比較數字前先確認刻度。本文用 0–1 刻度。
[^3]: Tetlock 等人對預測訓練的研究顯示有回饋的機率訓練改善校準；本文只用定性結論，不引單一研究的效應量數字。
[^4]: Mitchell, Russo & Pennington (1989) 量的是理由產出數量；premortem 的正確率效果另需證據，本文不主張。

## 更新紀錄

- 2026-12-20：補入決策品質 × 結果品質象限圖。

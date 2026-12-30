# 審稿紀錄：編輯部的規則，哪些有證據（order 37）

檔案：src/content/posts/design/2026-12-10-infographic-newsroom-rules-evidence.md、-en.md
圖：public/images/posts/2026-12-10-infographic-newsroom-rules-evidence/{before,after}{,-en}.svg（虛構資料，已轉 PNG 目視）
查證紀錄：.work/infographic-newsroom-rules-evidence/evidence.md

## post-verify

逐句抽出事實主張 22 條，全部回原文（GitHub raw、PDF 轉文字、Exa／Groundlane 全文）核對，結論：

- Confirmed：FT Column「Must always start at 0」、Lollipop「does not HAVE to」、Line 段列三篇不必從 0；BBC cookbook「Remove the legend ... label data directly」、bbplot `legend.position = "top"`、Source 左下；Economist「any more than 4 categories ... rethink」「Use grey for 'other'」；Leo 2019 Corbyn 截斷、不透明度、Gagnon 33%；Tse「assume no one will ever see it」；Cox「annotate three points」「not merely say 'Here is some data'」；Datawrapper「graying out all your colorful categories first」與手機圖例上移；C4「all diagrams should have a key/legend」「title describing the diagram type and scope」；fbicenter 去框線、改底色；日高「囲み・矢印・人」；Franconeri 綜述轉引 Lohse 1993；Correll 2020 斷軸提示仍誇大、長條與折線無顯著差別；香港 7/1 主辦 55 萬／警方 19 萬（近三倍）、Reuters 227,000。
- Contradicted（研究筆記，不是正文）：seg-D 寫 BBC #dddddd「只出現在 dumbbell」，原文其實還有〈Colour bars conditionally〉一處條件上色示範。正文已改寫為「出現兩次，都是範例程式」，結論（不是規則）不變。
- 改稿：Burn-Murdoch「灰線裡的紅線」原文是 GIJN 轉述不是引號，改成「講座整理裡的說法是」；Economist「其餘歸成其他」改成原文的「『其他』類用灰色」。
- 外部連結：check:links 回報 medium.economist.com 逾時、reuters.com 401、gijn.org 403，三頁都已用 Exa 讀到全文（Reuters 前段），判為擋機器人，不改連結。

## post-review

- 機械：check:references 本篇無 error（全站 6 個 error 來自同批他篇缺 -en）；check:post-quality 0 issue；check:tw 0；no-emoji 通過；process-leak 無；lint 0。
- frontmatter：category design、type guide、series 名稱與 order 37 中英正確、tags 沿用既有（visualization、infographic、journalism、design）；tldr 純文字、具體到三條規則。
- 範圍卡逐項：三欄表 ✅；誤傳 BBC #dddddd、FT 從 0 不含折線 ✅（另加 FT 多標註實驗誤傳）；不講每家完整規範、連原文 ✅；例子「一張圖逐條套用」✅（前後兩張 SVG＋規則表）；自我檢查五條建議分欄 ✅；短清單 ✅。
- 主題歸屬：直接標註、聚焦、標題三個主題站上已有專文，本篇只各引一句結論＋連結，不重講實驗細節。
- inline 連結：每個編輯部、研究與數字第一次出現都有超連結；同批未上線的 FT／NYT 組織篇未連結、未提篇名。
- 圖表使用：三欄衝突用表格；例子用前後對照圖。

## post-polish

- register-scan（zh）：長句原 3 句（66／60／64 字）已拆；數字密度：香港段原 5 個數字，改成「近三倍＋22.7 萬」；FT 誤傳段 4 個「0」屬同一主張，保留。但書段落 10%。
- 研究者姓名當主詞：0。模板化轉折：0。英文術語密度：0。
- 冷讀後修：第二欄「圖上的字要點出模式」原本只有 NYT 一家，補 FT 講座的同方向說法，並點明偏好研究量的是偏好。
- en 版：register-scan 的「60 字長句」以字元計，對英文不適用；人工讀過，無超過三個子句的句子。

## 冷讀

只讀正文（不看規劃表、研究筆記）從頭到尾一次，以「會做圖、沒讀過系列」的讀者身分：

- 前三段就知道比對的是哪六家、結論是三欄，能決定要不要往下讀。✅
- 「六家公開了什麼」表讓讀者知道材料性質不同（規則 vs 程式預設 vs 經驗談），後面說「Reuters 出現得少」有交代。✅
- 第一欄三條各有「誰說的＋實驗一句＋連結」，讀者不用跳出去也懂結論。✅
- 第三欄表「怎麼判斷」一欄給了可操作的判準，不只列衝突。✅
- 誤傳段：讀者可能不知道 #dddddd 是什麼色，文中寫「#dddddd 淺灰」已解。✅
- 例子：前後圖＋規則表能逐條對上；「差三倍其實差 6 分」一句點出截斷的代價。✅
- 抓到並修：第二欄第三條原本像單一報社意見，已補第二來源。無其他卡住處。

### 獨立冷讀（codex）

日期：2026-12-11

做法：請 Codex 以沒有設計背景的台灣工程師身分只讀中文正文，回答五題（主張、今晚能做什麼、卡在哪、不自然的用語、會跳過哪段），再逐條判斷是否成立後修稿。

Codex 回答原文：

> 1. **這篇主張什麼？** 大報的做圖規則可以參考，但要看依據。像長條圖從 0 開始，有實驗支持，可以當預設；類別放幾個是經驗值，標題和圖例則要看讀者怎麼用這張圖。
>
> 2. **今晚能做什麼？** 我會打開最近一份週報，把長條圖的數值軸改成從 0 開始。原文這一步是「**長條圖的數值軸從 0 開始。**」
>
> 3. **我卡在哪裡？**
>
>    - 「都同意，也有實驗」——我以為是六家都同意，但每條只舉了幾家。其他家也有這條規則，還是沒提到？
>    - 「圖上同時有一個強調色、一句標註和結論標題時」——三樣一起用才有效嗎？如果我只把其他線改成灰色，這個實驗能告訴我什麼？
>    - 「誇大效果跟長條圖沒有顯著差別」——我看不出是兩種圖誇大的程度差不多，還是這次實驗看不出差異。
>    - 「資料下方至少留三分之一空白」——是整張圖的三分之一，還是數值軸範圍的三分之一？我照著改時不知道下限該填多少。
>
> 4. **哪些用語讀起來不自然？**
>
>    - 「圖上的字要點出模式」、「底層研究量的是」——有翻譯腔。「模式」要讀到例子才知道是指圖上值得注意的趨勢或差異。
>    - 「沒有一刀切的規則」——「一刀切」讀起來比較像中國用語。
>    - 「這一點放到第三欄講」、「所以下面三欄裡它出現得少」——像作者在交代自己怎麼排章節。
>
> 5. **我會跳過哪段？** 我會先跳過「六家公開了什麼」的表格。第一次讀，我比較想直接看分店滿意度那張圖怎麼改。等我想確認某條是正式規範還是套件預設值，再回頭查表。

修改（中英同步，英文版只改意思有變的地方）：

1. 三欄清單後加一句：「都同意」是指有談到這條的幾家說法一致、沒有一家反對，不是六家都寫了（中英）。
2. 強調色實驗段補一句：實驗是幾樣一起加，分不出只改灰、只上一個顏色各自的效果（依〈讓重點跳出來〉的限制段；中英）。
3. 「誇大效果跟長條圖沒有顯著差別」改白話：折線截斷後一樣讓讀者覺得差距變大、程度跟長條差不多、統計上分不出高低；同時刪掉規劃句「這一點放到第三欄講」，改成指向第三欄（中英）。
4. 第三欄表《經濟學人》留白經驗值寫清楚基準：繪圖區（座標軸圍起來的範圍）至少三分之一在資料線下方空著（依 evidence.md 原文 "33% of the plot area"；中英）。
5. 「所以下面三欄裡它出現得少」改成「所以後面比對規則時很少引用它」（只中文）。
6. 「圖上的字要點出模式」改「點出值得看的地方」，Cox 那句改「值得看的趨勢或差異」（只中文，英文 pattern 自然）。
7. 「底層研究量的是」改「這個說法背後的研究量的是」（只中文）。
8. 「沒有一刀切的規則」改「沒有一體適用的規則」（只中文）。

不改：

- 第 5 題想跳過「六家公開了什麼」表：不改。三欄的判斷依據（哪些是規則、哪些只是程式預設值）都靠這張表，第二節的誤傳也引用它；表已經很短，讀者要跳過也容易。

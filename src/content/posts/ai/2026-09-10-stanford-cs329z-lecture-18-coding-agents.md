---
title: "寫程式的智慧體，先替它造一把順手的 IDE｜Stanford CS329Z 第 18 堂"
date: 2026-09-10
updated: 2026-12-30
category: ai
type: deep-dive
tags: [cs329z, ai-course, stanford, ai-agent, rag]
lang: zh-TW
series:
  name: "Stanford CS329Z 導讀"
  order: 19
tldr: "Lecture 18 把 coding agent 形式化為「終端機環境＋bash 動作空間」的 ReAct 實例，並沿「評測與腳手架共同演化」這條主軸回顧：從 1950s 編譯器到 CodeBLEU、HumanEval→InterCode→SWE-bench 三次評測轉向、從 SWE-agent／OpenHands／Agentless 到 mini-SWE-agent（100 行純 bash）與 live-SWE-agent，最後接上 Terminal-Bench、ProgramBench 與 SWE-sweep 等新一代基準。讀物涵蓋 SWE-agent、OpenHands、Claude Code、長任務 harness 與 SWE-bench。"
description: "依實體頁碼帶讀 Stanford CS329Z Lecture 18（Coding & Software Agents）84 頁投影片，再深讀 SWE-agent 的 ACI、OpenHands 事件流沙箱、Claude Code 實務、長任務 harness 與 SWE-bench。"
draft: false
---

> :globe: [English version](/posts/ai/2026-09-10-stanford-cs329z-lecture-18-coding-agents-en)

**影片狀態：已附影片。** [影片來源與說明](#課程影片來源)。錄影由 Stanford Online 公開上架，全片約 83 分鐘（YouTube 標題不計客座場次，把這堂編為 Lecture 15，與本站第 18 堂編號不同，內容就是這一堂）；本文依公開投影片（實體頁碼）與指定讀物整理，各節沒有附時間連結，想看講者怎麼講某一段時，可對照錄影的章節目錄。

給智慧體一個 GitHub issue，它能不能自己修好，這是第 18 堂（11/30 週一，Coding & Software Agents）的起點。端到端流程有五步：讀懂需求、找到相關程式碼、寫出重現腳本、動手改程式、跑測試確認。最後交出的是一份 patch，外加全部通過的測試。

你可以把它想成一位會用電腦的工程師學徒：給它任務與工具，它在沙箱裡試錯前進。指定讀物 [SWE-agent](https://arxiv.org/abs/2405.15793) 回答介面問題：給智慧體什麼樣的工具，它才改得動程式；[OpenHands](https://arxiv.org/abs/2407.16741) 回答平台問題：沙箱、工具庫、評測如何兜成通用底座。延伸閱讀是 Claude Code 實務、長任務 harness 與 SWE-bench，本文都深讀。11/16 的客座課由 SWE-bench 作者 Carlos Jimenez 與 Alexander Wettig（Anthropic）主講 SWE-bench，指定讀物就是本文延伸閱讀裡的同一篇論文；先看過那堂（[第 16 堂導讀](/posts/ai/2026-09-10-stanford-cs329z-lecture-16-swe-bench-guest)），再讀本文的 SWE-bench 一節，考題怎麼出、怎麼判分會更具體。以下先依 [lecture18.pdf](https://web.stanford.edu/class/cs329z/slides/lecture18.pdf) 實體頁碼帶讀投影片，再接指定讀物的深入解說。本文的例子與自測題是教學練習，不是官方作業解答；重複動畫與章節分隔頁合併說明。


```youtube
url: https://www.youtube.com/watch?v=kx6314HoVPI
title: How Coding Agents Work: SWE-agent & Claude Code | Stanford CS329Z Lecture 15 with John Yang
```

## Lecture 18 投影片導讀

<div class="slide-reader" data-slide-reader data-pages="84" data-pdf-src="https://web.stanford.edu/class/cs329z/slides/lecture18.pdf">
<p>共 84 頁，以 PDF 實體頁碼對照。點各節頁碼可查看相應投影片。</p>
<button type="button" data-slide-open>開啟投影片對照</button>
<p><a href="https://web.stanford.edu/class/cs329z/slides/lecture18.pdf" target="_blank" rel="noopener noreferrer">另開分頁看原始 PDF</a></p>
</div>

這堂由 John Yang 主講，主線是「評測與 agent 設計如何共同演化」：先定義什麼是 coding agent、快速補上自動程式設計史，再看評測如何從字串相似度一路走到真實 GitHub 專案，接著看 2024–2025 年腳手架的演化與反簡化，最後看下一批評測要測哪些新能力。

### 第 1–25 頁：Coding Agent 的形式定義與自動程式設計簡史

<a href="https://web.stanford.edu/class/cs329z/slides/lecture18.pdf#page=1" data-slide-page="1">投影片第 1–25 頁</a>

[第 7 頁](https://web.stanford.edu/class/cs329z/slides/lecture18.pdf#page=7)給出本堂的研究定義：coding agent 是 ReAct（行動—觀察迴圈）的一個具體實例，其中**環境是終端機，動作空間是 bash 程式碼**。[第 8–11 頁](https://web.stanford.edu/class/cs329z/slides/lecture18.pdf#page=8)指出典型任務包含修真實 GitHub issue（SWE-bench）與從零寫出專案（ProgramBench）：模型寫程式、從 CLI 讀回標準輸出與環境狀態變化，再反覆迭代。

[第 12–25 頁](https://web.stanford.edu/class/cs329z/slides/lecture18.pdf#page=12)把「AI 寫程式」放回七十年的脈絡：1950 年代的編譯器（Fortran 轉組合語言）被視為最早的「自動程式設計」；1960 年代歸納合成從輸入輸出範例搜尋程式；1980 年代演繹合成從形式規格與不變量推導「建構即正確」的程式；2010 年代自然語言開始成為規格格式並轉向神經網路；到 2020 年代初出現 code2vec、NL2Bash、CodeBERT 與為程式語意調整過的 CodeBLEU。

### 第 26–50 頁：評測演進上篇——從文本相似到真實專案的三次轉向

<a href="https://web.stanford.edu/class/cs329z/slides/lecture18.pdf#page=26" data-slide-page="26">投影片第 26–50 頁</a>

2020 年的主流做法仍是拿生成結果跟參考解答比文本相似度（CodeBLEU）。投影片用三個觀察串起 2020 到 2024 年的劇變：

- **觀察一：程式碼長得像不像不重要（[第 28–33 頁](https://web.stanford.edu/class/cs329z/slides/lecture18.pdf#page=28)）**。兩段完全不同的程式碼可以達成相同功能。HumanEval（164 題獨立 Python 函式與單元測試）把評測拉回「能不能執行過測」，而非比對文字。
- **觀察二：寫程式是互動迴圈（[第 34–41 頁](https://web.stanford.edu/class/cs329z/slides/lecture18.pdf#page=34)）**。HumanEval、APPS、MBPP 都只讓模型一次生成；InterCode 把 ReAct 搬進終端機，讓程式碼當動作、執行回饋當觀察。結果所有受測模型只要能進終端機邊寫邊除錯，表現全面提升。
- **觀察三：面試題不像真實軟體工程（[第 42–49 頁](https://web.stanford.edu/class/cs329z/slides/lecture18.pdf#page=42)）**。真實程式碼庫有龐大 API、複雜相依圖、長上下文與跨檔案風格約束；SWE-bench 把開源專案的 issue–PR 配對轉成任務與隱藏單元測試，早期模型在這套考題上極為吃力。

**理解檢查**：為什麼從 CodeBLEU 走到 SWE-bench 需要經過 HumanEval 與 InterCode 兩步？**答案判準**：HumanEval 先解決評分標準（從文本相似度換成執行單元測試），InterCode 再解決互動方式（從單次生成換成終端機的寫—跑—修迴圈），SWE-bench 才把兩者套到大型多檔專案的真實維護任務（第 27–50 頁）。

### 第 51–73 頁：Coding Agent 腳手架的演化——從精雕介面回到百行 bash

<a href="https://web.stanford.edu/class/cs329z/slides/lecture18.pdf#page=51" data-slide-page="51">投影片第 51–73 頁</a>

SWE-bench 最早的基準線其實是 RAG（先檢索相關檔案、再請模型改檔，如 SWE-Llama，見[第 53 頁](https://web.stanford.edu/class/cs329z/slides/lecture18.pdf#page=53)）。[第 54–60 頁](https://web.stanford.edu/class/cs329z/slides/lecture18.pdf#page=54)解釋為何當時不能直接把 GPT-4 接原始終端機：模型採離散步驟、對雜訊敏感、看不到 GUI，在原始 bash 輸出裡常出現連鎖錯誤。SWE-agent 因此提出 ACI（[第 57 頁](https://web.stanford.edu/class/cs329z/slides/lecture18.pdf#page=57)直接把 ACI、Harness、Scaffold、Agent 歸為同一件事：協助模型操作終端機的中介介面），透過有界檢視、編輯介面與移除歷史中出錯動作來抑制連鎖失敗，並能逐項消融介面設計的影響。

[第 64–73 頁](https://web.stanford.edu/class/cs329z/slides/lecture18.pdf#page=64)記錄 2024 到 2025 年的路線分化與收斂：AutoCodeRover 走受限搜尋的 RAG 路線；OpenHands 擴成更完整的通用工具箱與多基準評測；Agentless 乾脆拿掉開放決策，用「定位→修復→驗證」三步工作流以極低成本打平；SWE-search 把單軌跡改為樹搜尋與回溯，用推論算力換分數。到 2025 年中，幾乎所有系統都轉向 ReAct 主導的 agent，而且出現關鍵反轉：**mini-SWE-agent（[第 70 頁](https://web.stanford.edu/class/cs329z/slides/lecture18.pdf#page=70)）證明模型夠強之後，只要約 100 行純 bash 腳手架就夠用，幾乎回到原始 InterCode**；live-SWE-agent（[第 71 頁](https://web.stanford.edu/class/cs329z/slides/lecture18.pdf#page=71)）甚至讓模型在執行期自己合成工具。[第 73 頁](https://web.stanford.edu/class/cs329z/slides/lecture18.pdf#page=73)點出核心規律：腳手架創新先帶高表現，接著模型在這些腳手架上被後訓練，模型變強後就不再需要那麼多保姆式提示與客製工具。

**理解檢查**：既然 mini-SWE-agent 只用約 100 行純 bash 就能跑得很好，代表當初 SWE-agent 設計 ACI 白費功夫嗎？**答案判準**：不是。2024 年的模型在原始 bash 下會連鎖失敗，ACI 是讓早期模型跨過門檻的關鍵，也為後續後訓練產出大量軌跡與經驗；正是這輪共同演化讓 2025 年後的模型能直接駕馭極簡 bash（第 58–60、70、73 頁）。

### 第 74–84 頁：評測演進下篇——與模型能力共生的六條新基準線

<a href="https://web.stanford.edu/class/cs329z/slides/lecture18.pdf#page=74" data-slide-page="74">投影片第 74–84 頁</a>

[第 75 頁](https://web.stanford.edu/class/cs329z/slides/lecture18.pdf#page=75)把評測與模型的共生寫成四步迴圈：找出真實且模型還做不好的難題→大規模打造對應環境→拿這批任務後訓練模型→重來一輪。投影片最後整理六條正在往外擴張的新基準方向：

- **SWE-bench 延伸家族（[第 77 頁](https://web.stanford.edu/class/cs329z/slides/lecture18.pdf#page=77)）**：把語言、專案與功能範圍往 Python 單倉以外擴展。
- **Terminal-Bench（[第 78 頁](https://web.stanford.edu/class/cs329z/slides/lecture18.pdf#page=78)）**：跳出改 GitHub 倉庫，改用 70–100 題人工精選與審查的綜合終端任務。
- **訓練模型的評測（[第 79 頁](https://web.stanford.edu/class/cs329z/slides/lecture18.pdf#page=79)）**：MLE-bench、PaperBench、PostTrainBench 測模型自己做機器學習研究與訓練模型的能力。
- **從零建置整個專案（[第 80 頁](https://web.stanford.edu/class/cs329z/slides/lecture18.pdf#page=80)）**：Commit0、NL2Repo、ProgramBench 考的不再是修一小段 patch，而是整套程式碼庫。
- **資安攻防任務（[第 81 頁](https://web.stanford.edu/class/cs329z/slides/lecture18.pdf#page=81)）**：CyBench、CyberGym 測 CTF 與真實漏洞攻防。
- **主動找 bug（[第 82 頁](https://web.stanford.edu/class/cs329z/slides/lecture18.pdf#page=82)）**：SWE-sweep 與 SWEeper-bench 不再給現成 issue 描述，改把「先找出該修什麼」也交給模型。

## 沿一次修復追蹤：介面、環境、patch 與驗收

對正在維護實際專案的讀者，這堂要學的是讓修復可追蹤，而非只讓模型多寫幾行程式。以下用一個實作練習把 SWE-agent、OpenHands 與長任務 harness 的概念接起來。

### 介面決定下一步看得到什麼

假設 bug 是匯出繁中檔名時多出錯誤編碼。先讓 agent 搜尋關聯程式碼、讀取有界片段、寫最小重現，再編輯。[SWE-agent 的 ACI](https://arxiv.org/html/2405.15793)把檔案查看、搜尋與編輯設計成模型能穩定使用的介面。截斷或雜亂輸出會改變模型拿到的證據；介面是系統的一部分，不能只比較模型名稱。

### 動作與觀察要能對回同一次執行

[OpenHands 架構](https://arxiv.org/html/2407.16741)區分 agent 決策與 runtime 執行，透過 action 與 observation 形成回饋。紀錄要包含執行環境、命令、退出狀態與輸出，否則測試通過可能來自舊檔或另一個 checkout。這裡的編碼 bug 是自擬練習，沒有宣稱論文用它作實驗。

### 重現、修復、驗收是三件事

先跑會失敗的重現，確認它對準原問題；改碼後讓它通過，再跑相鄰行為，避免只針對單一輸入硬寫答案。Patch 交出後仍要在乾淨環境驗收。Agent 自己跑過的開發測試與評估 harness 的獨立測試要分開，才不會把「它宣稱測過」當成成功。[長任務 harness 指南](https://www.anthropic.com/engineering/effective-harnesses-for-long-running-agents)補上跨 context 的進度紀錄與可恢復工作方式。

**理解檢查**：agent 修改了測試讓它通過，能否算修復？**答案判準**：先查原始需求與測試是否真的錯。驗收應檢查使用者可觀測行為，保護獨立的測試條件；刪掉失敗案例本身沒有證明 bug 消失。

## 讀物 1｜SWE-agent

原文：[SWE-agent](https://arxiv.org/abs/2405.15793)

### TL;DR

ACI 將搜尋、檢視與編輯做成有界工具，讓回饋支持下一步決策；消融比較介面改動的影響。

### 編輯判斷

| 面向 | 閱讀判斷 |
| --- | --- |
| 核心問題 | 為人設計的shell，是否也是模型最合適的介面？ |
| 證據與邊界 | 12.47% full與18% Lite來自GPT-4 Turbo論文設定；不是只換模型就可比較的現行排名。 |

### 領域背景

程式 agent 依靠搜尋、檔案觀察與執行結果行動，工具介面的資訊密度會改變它的決策。

### 中階導讀

**方法。** 提供有界檔案檢視、彙整搜尋與帶檢查的編輯，讓模型在每次動作後讀回可用觀察。

靈感來自人機互動：人類有 IDE，智慧體也該有專屬介面。論文把這層抽象命名為 ACI，也就是智慧體與電腦之間的介面層。人類會自動忽略雜訊，模型卻要為每個 token 付代價，分心還會拖累表現。所以介面設計的任務很具體：讓狀態好讀、歷史精簡、動作可靠。

設計原則有四條。動作要簡單：文件短、選項少，拿起來就會用。動作要緊湊：找檔、看檔、改檔各自一氣呵成，不必跨多回合拼裝。回饋要精簡：改完立刻看到新內容，不附多餘雜訊。最後是護欄：寫壞立刻攔下，當場重寫，不讓錯誤滾雪球。

落到命令層面，搜尋有三個命令：找檔名、找字串、找目錄，結果太多就退回，請智慧體把查詢寫得更具體。開檔一次只看一百行，配上下捲動與跳行。編輯一次指定起止行並給出替換文字，外加語法檢查：壞編輯直接丟棄重來。

消融證據很直白。拿掉專屬編輯器，Lite 解析率掉將近八個百分點。拿掉語法檢查，也掉三個百分點。逐條翻搜尋結果的迭代式介面最慘：連不給搜尋工具都不如。介面不是包裝，而是效能本身。

智慧體的典型軌跡分兩段。開場先重現或定位：建檔寫重現腳本，或用搜尋命令縮小包圍圈。中段之後幾乎全是編輯加執行的迴圈：改完就跑，跑出新資訊再定位。

```diagram
title: 測試回饋如何進入下一次編輯
desc: 先重現與定位，再編輯並測試；失敗回饋回到編輯，通過後提交 patch。
caption: 整理上文的開發回饋流程；隱藏評分測試另行執行，提交不等於 benchmark 成功。
---
<svg viewBox="0 0 440 592"><path class="dg-line" d="M220 88V128" marker-end="url(#arrow)"/><path class="dg-line" d="M220 192V248" marker-end="url(#arrow)"/><path class="dg-line" d="M220 344V392Q220 400 212 400H120Q112 400 112 408V496" marker-end="url(#arrow)"/><path class="dg-line" d="M380 296H400Q408 296 408 304V456Q408 464 400 464H340Q332 464 332 472V496" marker-end="url(#arrow)"/><path class="dg-line dg-line--dashed" d="M424 536H428Q432 536 432 532V168Q432 160 424 160H400" marker-end="url(#arrow)"/><rect class="dg-box" x="20" y="16" width="400" height="72" rx="6"/><text class="dg-label" x="220.0" y="52.0" text-anchor="middle" dominant-baseline="central">重現問題／定位程式碼</text><rect class="dg-box" x="40" y="128" width="360" height="64" rx="6"/><text class="dg-label" x="220.0" y="160.0" text-anchor="middle" dominant-baseline="central">編輯程式碼</text><path class="dg-box" d="M220 248L380 296L220 344L60 296Z"/><text class="dg-label" x="220" y="296" text-anchor="middle" dominant-baseline="central">開發檢查通過？</text><rect class="dg-box dg-box--accent" x="16" y="500" width="192" height="72" rx="6"/><text class="dg-label" x="112.0" y="536.0" text-anchor="middle" dominant-baseline="central">交出 patch</text><rect class="dg-box" x="240" y="500" width="184" height="72" rx="6"/><text class="dg-label" x="332.0" y="536.0" text-anchor="middle" dominant-baseline="central">讀錯誤回饋</text><text class="dg-edge" x="164" y="372" text-anchor="middle" dominant-baseline="central">通過</text><text class="dg-edge" x="376" y="392" text-anchor="middle" dominant-baseline="central">失敗</text></svg>
```

成功有個時間特徵：交得早的容易對。解出的案例中位數約十二步。卡住的平均步數是二十一步。解出一題的 API 花費約一點六美元。每題預算四美元，超支就自動送出當下進度。

失敗也有肖像。約五成是實作錯誤：patch 看似合理，功能就是不對。另有兩成多是連鎖壞編輯：一次手滑沒救回來，後面全跟著歪。一半以上的軌跡都吞過至少一次壞編輯，救回機率隨次數遞減。

**證據與結果。** ACI消融顯示觀察視窗、搜尋與編輯回饋都會改變修復結果，支持把介面視為研究變數。

### 深入要點

- Linter回饋限制無效編輯，有別於最後才跑完整測試，能縮短局部修正迴圈。
- 沒有示範、只用shell與完整ACI應在相同模型與題集下比較，避免把模型差異算成介面收益。

### Reviewer 一句話評

介面是能力的一部分，不能只比較模型。

### 給你的 take-away

先保存shell基線，再單獨改觀察視窗或編輯回饋，測端到端修復。

## 讀物 2｜OpenHands

原文：[OpenHands](https://arxiv.org/abs/2407.16741)

### TL;DR

平台用action與observation事件流連接agent與沙箱runtime，提供可擴充skills與agent delegation。

### 編輯判斷

| 面向 | 閱讀判斷 |
| --- | --- |
| 核心問題 | 多種軟體工作如何共用runtime、工具與評測？ |
| 證據與邊界 | 26%與22%是特定CodeActAgent與模型；79.3% zero-shot對87.7% SWE-agent one-shot不是同系統加示範的消融。 |

### 領域背景

通用軟體助理需要一致的執行環境與事件紀錄，才能讓不同任務共用工具與評測。

### 中階導讀

**方法。** 將動作與觀察寫入事件流，透過隔離runtime執行工具，並以skills或delegation擴展介面。

OpenHands 把支架做成平台。前身叫 OpenDevin，後來長成社群共建的開放底座，程式碼開放在 [GitHub](https://github.com/OpenHands/openhands)。核心是一條事件流：動作與觀察按時間排成歷史，智慧體每步只讀這條流，再決定下一步。

執行環境是隔離的 Docker 沙箱，裡面有命令列、Python 直譯器與瀏覽器。智慧體的動作走 [CodeAct](https://arxiv.org/abs/2402.01030)：能用程式碼表達的，就不用逐一註冊工具。工具庫只收兩類東西：模型自己寫不出來的，以及要呼叫外部模型的。多智慧體靠委派：通用智慧體把瀏覽子任務交給瀏覽專家。

同一個通用智慧體不改提示詞，軟體、瀏覽、問答三類任務都能跑。以 [Claude](https://www.anthropic.com/claude) 系列為底座，它在 Lite 上拿下約二成六的解析率，與同期專用修 bug 系統相當。換成 GPT-4o，約二成二。短碼修 bug 基準 [HumanEvalFix](https://arxiv.org/abs/2308.07124) 上，零示範約七成九。另一套 SWE-agent 在附成功軌跡的 one-shot 設定下約為 87.7%。這是不同 agent、不同模型與示範條件的比較，不能解讀成替同一套 OpenHands 加示範就從 79.3% 提升到 87.7%。

**證據與結果。** 同一平台可承載軟體修復、瀏覽與問答，但各任務的模型、agent版本與示範條件必須跟分數一起報。

### 深入要點

- Runtime負責把action變成執行結果，agent負責由歷史選下一步，這有助於隔離除錯責任。
- 委派子agent會新增資訊交接與停止條件；平台支援委派不代表每題都值得拆。

### Reviewer 一句話評

平台化讓實驗可組裝，也讓版本與環境條件更需要被記錄。

### 給你的 take-away

把環境身分、動作、觀察與退出狀態一起留存，驗證產物來自本次執行。

## 讀物 3｜Claude Code Best Practices

原文：[Claude Code Best Practices](https://www.anthropic.com/engineering/claude-code-best-practices)

### TL;DR

指南強調提供可執行驗證、管理context與拆解工作，讓模型能從工具結果修正。

### 編輯判斷

| 面向 | 閱讀判斷 |
| --- | --- |
| 核心問題 | 如何讓程式agent知道改動真的有效？ |
| 證據與邊界 | 這是產品工程建議，不是保證特定模型或專案成功率的實驗。 |

### 領域背景

程式碼看起來合理與真的符合需求之間，需要測試、重現與回讀工具輸出補上證據。

### 中階導讀

**方法。** 先探索相關程式碼並定義驗收，讓模型實作後執行檢查，再依實際輸出修訂。

**證據與結果。** 指南把可驗證結果與context管理列為操作重點；它提供的是改善工作流程的建議，並沒有一個通用成功率。

### 深入要點

- 重現命令與預期輸出能讓agent辨認失敗，只有「請修好」缺少可比較的回饋。
- 工作範圍過大會擠掉關鍵觀察，必要時先縮小任務並留下可恢復紀錄。

### Reviewer 一句話評

讓agent能驗證，才有機會有效自主。

### 給你的 take-away

在指令裡提供重現命令與成功條件，執行後回讀實際結果。

## 讀物 4｜Effective Harnesses for Long-Running Agents

原文：[Effective Harnesses for Long-Running Agents](https://www.anthropic.com/engineering/effective-harnesses-for-long-running-agents)

### TL;DR

初始化階段鋪環境與功能清單，後續每輪小步推進，以Git與進度紀錄交接可恢復狀態。

### 編輯判斷

| 面向 | 閱讀判斷 |
| --- | --- |
| 核心問題 | Context重置後，agent怎麼知道做到哪與下一步？ |
| 證據與邊界 | 文章的web開發案例不是所有長任務的完整解法；恢復仍要驗證環境與產物。 |

### 領域背景

Context有限，工作卻可能跨多次session；若狀態只存在對話裡，下一輪就要重新探索。

### 中階導讀

**方法。** 初始化建立環境與功能清單，後續session回讀Git和進度檔，每次只推進可驗證的小部分。

**證據與結果。** 文章以跨context的開發案例展示初始化、進度紀錄與小步提交如何減少下一輪重新猜測。

### 深入要點

- 功能清單要區分待做與驗證通過，不能把一輪自述進度直接升格成完成。
- 新session先檢查環境是否仍能跑，能避免在上一輪遺留的壞狀態上繼續堆功能。

### Reviewer 一句話評

可靠交接要寫到下一輪能重播。

### 給你的 take-away

結束前保存已完成、未完成與驗證命令；下一輪先回讀並重播最小檢查。

## 讀物 5｜SWE-bench

原文：[SWE-bench](https://arxiv.org/abs/2310.06770)

### TL;DR

資料集將issue、base commit與測試綁定，讓系統產生patch，再檢查問題是否解決及既有測試是否維持。

### 編輯判斷

| 面向 | 閱讀判斷 |
| --- | --- |
| 核心問題 | 真實GitHub issue能否成為可自動驗收的修復題？ |
| 證據與邊界 | 原始完整集2294題來自12個Python repo；歷史模型約2%不代表今日能力。 |

### 領域背景

修復既要解決新問題，也要維持原本行為；真實issue與測試能把這兩件事拆開驗收。

### 中階導讀

**方法。** 還原base commit、套用候選patch，在規定環境跑目標與回歸測試，再彙整resolved狀態。

基準本身也是設計。每道考題是四元組：issue 原文、某個 commit 的程式庫快照、修好才會過的新測試、修前修後都要過的舊測試。前者叫 `FAIL_TO_PASS`，後者叫 `PASS_TO_PASS`。智慧體看得到前兩項，看不到後兩項，兩組全過才算解出。

完整集來自十二個 Python 倉庫。題目是兩千多道真實 issue 留下來的。[SWE-bench](https://arxiv.org/abs/2310.06770) 的 Lite 子集只留三百題，省錢省時間。SWE-agent 配當時的 [GPT-4](https://arxiv.org/abs/2303.08774)，完整集解出一成二強。Lite 子集約一成八。只檢索不動手的 [RAG](/posts/ai/2026-09-10-stanford-cs329z-lecture-03-rag) 基線，在 Lite 上不到三個百分點。

**證據與結果。** 資料集讓模型面對真實issue與整個repo；早期低分揭露長context、定位與修改並非單次文字生成就能處理。

### 深入要點

- Fail-to-pass檢查新問題是否被修，pass-to-pass檢查原本正常的行為是否維持。
- Issue描述可能不完整，測試也有覆蓋限制，benchmark成功仍不等於所有生產需求已滿足。

### Reviewer 一句話評

Patch是否有效，由行為與測試決定。

### 給你的 take-away

固定base commit與乾淨環境，把修復條件和不得退步的行為分開測。

## 怎麼做：給自己的倉庫出一份考題

**怎麼做**：挑自己倉庫裡一個已修好的 issue，把它包成四元組：issue 原文、當時版本、驗證用測試。智慧體只能看前兩項，在隔離沙箱裡重跑一次修 bug。測試全過才算分，沒過就把軌跡存下來，變成下一輪的教材。

## 它在課程裡的位置

coding agent 把前面各堂串在一起：工具（第 4 堂）、迴圈與 context（第 6 堂）、評估四元組（第 13 堂）、沙箱與許可（第 17 堂）。同一週週三（12/2）的[第 19 堂](/posts/ai/2026-09-10-stanford-cs329z-lecture-19-proactive-agents)談 personal agent 什麼時候該主動出手。

## 本堂 Course Material 對照

- 官方投影片：[lecture18.pdf](https://web.stanford.edu/class/cs329z/slides/lecture18.pdf)（共 84 頁，本文已依實體頁碼帶讀；確認官方堂次為第 18 堂）
- 指定閱讀：Yang 等人〈SWE-agent〉（本文深讀）、Wang 等人〈OpenHands〉（本文深讀）
- 延伸閱讀：Anthropic〈Claude Code: Best Practices for Agentic Coding〉、Young〈Effective Harnesses for Long-Running Agents〉、Jimenez 等人〈SWE-bench〉（皆本文深讀）
- 課表原文：[CS329Z 官網](https://cs329z.stanford.edu/)

## 課程影片來源

- 錄影：[How Coding Agents Work: SWE-agent & Claude Code | Stanford CS329Z Lecture 15 with John Yang](https://www.youtube.com/watch?v=kx6314HoVPI)（Stanford Online 頻道，2026-12-03 上架，全片約 83 分鐘）。YouTube 標題不計客座場次，把本站第 18 堂編為 Lecture 15；官方課表 11/30 這一列的 Video 連結就是這支。
- 官方投影片：[lecture18.pdf](https://web.stanford.edu/class/cs329z/slides/lecture18.pdf)
- [全課程播放清單](https://www.youtube.com/playlist?list=PLPRcF5HR02_U)、[官方課程／講次來源](https://cs329z.stanford.edu/)
- 本文依公開投影片（實體頁碼）與指定讀物整理，沒有依錄影字幕核對內容。
- 查核日期：2026-12-30。

## 更新紀錄

- 2026-12-30：依官方公開投影片 `lecture18.pdf`（84 頁）新增實體頁碼投影片導讀（coding agent 形式定義與自動程式設計簡史、HumanEval→InterCode→SWE-bench 三次評測轉向、從 SWE-agent 到 mini-SWE-agent／live-SWE-agent 的腳手架演化、六條新一代評測線），並更新摘要與教材對照；既有五篇讀物深讀保留不變。
- 2026-12-08：網址改成依官方課表的堂數編號（舊網址 `lecture-17-coding-agents`），舊網址會自動轉到這裡。
- 2026-12-07：Stanford Online 已公開本堂錄影（12/3 上架，官方課表已掛上影片連結），狀態改為已附影片並嵌入播放器，改寫影片來源區。本文仍依官方課表與指定讀物整理，未依錄影字幕核對內容。


- 2026-12-01：第 16 堂 SWE-bench 客座的導讀上線，開頭提到這堂客座的地方改為連結。
- 2026-12-01：官網在 11/9、11/16 加入兩堂客座課，本堂順延為 11/30（週一），堂次依順序推算為第 18 堂；補上 11/16 是 SWE-bench 客座、與本文讀物相連，並刪去綁舊日期的 HW2 截止提醒。
- 2026-11-28：即時重查影片來源。Stanford Online 已陸續公開上架本課程錄影，本篇涵蓋的講次尚未上架，狀態不變，只更新查核日期。
- 2026-11-09：即時重查影片來源，官方頁面與公開頻道的狀態不變，只更新查核日期。
- 2026-10-29：系列由一週一篇改為一堂一篇。本篇收錄 Lecture 17（11/18 週三）的內容，原屬「第 9 週：寫程式的智慧體，先替它造一把順手的 IDE」導讀；以下保留拆分前的紀錄。
- 2026-10-23：依第一堂模板重整教材狀態、機制、情境與理解檢查；將指定閱讀深讀與課堂預習分開。
- 2026-10-23：將既有教學內容補成圖解與必要對照表；本次未重新查證數據、課表或研究結果。
- 2026-10-10：標註影片狀態，核對錄影來源與取得方式。
- 2026-10-10：重查影片狀態。官方 Logistics 頁寫明錄影需登入課程 Canvas，實際開啟入口確認有登入牆，也沒有找到公開錄影；狀態改為需登入。

## 參考資料

- 站內：[第 17 堂：Agent Safety & Guardrails](/posts/ai/2026-09-10-stanford-cs329z-lecture-17-agent-safety)、[第 19 堂：Personal Agents](/posts/ai/2026-09-10-stanford-cs329z-lecture-19-proactive-agents)、[CS329Z 總導讀](/posts/ai/2026-08-21-stanford-cs329z-engineering-ai-agents)
- 課程：[CS329Z 官網課表](https://cs329z.stanford.edu/)
- 原文：[Yang et al., SWE-agent](https://arxiv.org/abs/2405.15793)、[Wang et al., OpenHands, ICLR 2025](https://arxiv.org/abs/2407.16741)、[Jimenez et al., SWE-bench, ICLR 2024](https://arxiv.org/abs/2310.06770)、[Wang et al., CodeAct, ICML 2024](https://arxiv.org/abs/2402.01030)、[Muennighoff et al., OctoPack 與 HumanEvalPack](https://arxiv.org/abs/2308.07124)
- 工具：[OpenHands](https://github.com/OpenHands/openhands)

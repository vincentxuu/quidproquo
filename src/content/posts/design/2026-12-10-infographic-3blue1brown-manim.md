---
title: "3Blue1Brown 怎麼用程式畫動畫：manim、可重跑的場景、CLAUDE.md 與 agent 的版面問題"
date: 2026-12-10
category: design
type: deep-dive
tags: [visualization, infographic, open-source, coding-agent, reading-guide]
lang: zh-TW
series:
  name: "資訊圖表設計"
  order: 88
tldr: "3Blue1Brown 的動畫幾乎都出自 Grant Sanderson 自己寫的 Python 函式庫 manim：每個場景是一段能重跑的程式，所有影片的程式碼都公開在 GitHub，剪輯和旁白另外用剪輯軟體做。研究者讓 agent 寫 manim 程式、讀錯誤訊息重試，能完整輸出影片的比例從個位數升到九成以上，但文字重疊、對不齊這類版面問題仍落後人做的影片。叫 agent 畫解說動畫時，每段寫成能單獨重跑的場景，先輸出最後一格看版面，旁白和畫面是否講同一件事由人確認。"
description: "3Blue1Brown 與 manim 的組織篇：Grant Sanderson 2024 年公開的製作流程（場景類別、互動模式、checkpoint_paste）、他寫給新手的動畫規則、manim 的開源與 2020 年社群分支、3b1b/videos 的 CLAUDE.md，以及 TheoremExplainAgent 與 Code2Video 兩篇讓 agent 寫 manim 的研究。"
---

> :globe: [English version](/posts/design/2026-12-10-infographic-3blue1brown-manim-en)

[3Blue1Brown](https://www.3blue1brown.com/about/) 是 Grant Sanderson 經營的數學解說 YouTube 頻道，有線性代數、微積分、神經網路等系列。畫面上的向量、座標平面、一個個變形的公式，幾乎都是他用自己寫的 Python 函式庫 [manim](https://github.com/3b1b/manim) 一行一行寫出來的。他在 about 頁寫，頻道和 manim 都是他在 Stanford 快畢業時開始的業餘專案。畢業後他在 [Khan Academy](https://www.khanacademy.org/) 做過多變數微積分的影片，2016 年底起全職經營 3Blue1Brown。

AI 工程師常問：讓 agent 寫程式畫圖，和讓它直接生一張圖，差在哪裡？（兩條路在評測裡各錯在哪，見〈[AI 畫的資訊圖錯在哪](/posts/design/2026-12-10-infographic-ai-infographic-errors)〉。）manim 剛好是很好的觀察對象。3Blue1Brown 十年來幾乎把解說畫面都寫成程式，程式碼全部公開。2025 年，Sanderson 還在存放影片程式碼的 repo 裡放了一份給 [Claude Code](https://docs.anthropic.com/en/docs/claude-code/overview) 讀的說明檔。這兩年也已經有研究團隊讓 agent 寫 manim 程式產生整支解說影片，並量出它們錯在哪。

讀完你會知道 3Blue1Brown 怎麼把一段動畫寫成程式、Sanderson 給動畫定的規則、這套工具開源後付出的代價。你也會知道讓 agent 畫解說動畫時，哪幾件事可以交給程式檢查，哪一件一定要人看。

## 一個場景就是一個 Python 類別

2024 年 10 月，Sanderson 公開了一支他和 Ben Sparks（常在 [Numberphile](https://www.youtube.com/@numberphile) 頻道出現）一起錄的示範〈[How I animate 3Blue1Brown](https://www.youtube.com/watch?v=rbu7Zu5X1zI)〉。兩人從 hello world 一路做到混沌理論的 Lorenz 吸引子。他開頭就說，最常被問的是動畫用什麼做，答案是一個自己寫的 Python 函式庫，「all programmatic and it's also very bespoke」：全部用程式，也全部照他自己的習慣量身做。

做法是這樣的：

- **一段畫面是一個類別。** 每個要剪進影片的場景是一個 Python class，畫面寫在它的 `construct` 方法裡：放一個圓、一個方形，呼叫 `self.play()` 讓它們動起來。移動預設會緩入緩出，不必每次自己調。
- **長場景放在同一處。** 他說過去會把程式拆成小函式，後來發現整段寫在一起、共用區域變數比較好改，所以一支影片的程式常是「a big, big, big pile of Python」。
- **改一行就看一行。** 早年每改一次都要從命令列把整段重新算成 MP4 再播。後來他把繪圖改到 OpenGL，也加了互動模式。`manimgl 檔名 場景名 -se 行號` 會停在那一行，像除錯器一樣讓你在終端機裡操作畫面。在編輯器裡（他用 Sublime Text）反白一段程式、按快捷鍵，這段程式會被送進終端機裡的互動模式執行：`checkpoint_paste()` 會先把畫面退回這段開頭存下的狀態，再跑這一段。他稱這是工作流程「fundamental change」。
- **manim 只產出片段。** 算好的片段丟進 [Final Cut Pro](https://www.apple.com/final-cut-pro/) 剪，旁白、配樂都在剪輯軟體裡處理。他在 [FAQ](https://www.3blue1brown.com/about/) 直說，聽到有人問「怎麼在 manim 裡對齊旁白」會擔心，因為「This is just a tool for making individual clips to be edited together later」。

示範的細節寫在 [3b1b/videos](https://github.com/3b1b/videos) 的 README，包括 [Sublime Text](https://www.sublimetext.com/) 的快捷鍵設定。用別的編輯器也能照做，關鍵只有兩件事：能停在指定行進入互動模式，能把一小段程式退回存檔點重跑。

## 動畫的規則：每個動作都要有目的

Sanderson 2021 年發起 [Summer of Math Exposition](https://some.3b1b.co/)（SoME），鼓勵大家做數學解說內容，他在 FAQ 整理了當時給新手的建議。和畫面有關的有三條：

- **先具體，再抽象。** 先給例子，再給一般化的框架；「Never start with definitions」，定義是終點不是起點。
- **每個主題都問一次能不能用圖。** 不必華麗，有些主題本來就不適合，但每次都要問。
- **不要為動而動。** 他看過很多人濫用動畫軟體，讓一串公式或文字在畫面上沒必要地飄來飄去。他的要求是「Every movement on the screen should be deliberate, with an identifiable purpose」。每個畫面、每個動作也都要和旁白講同一件事，彼此加強，不要搶觀眾的注意力。

示範影片裡還有一條：一百個場景裡大約九十九個只用 2D，因為教學上要讓畫面像黑板，「Only go up to 3D if you really need to」。

他也講了什麼時候不該用 manim。給想用 manim 做數學視覺化的人，他的判斷方法是想像「寫程式產生畫面」這件事，讓你覺得綁手綁腳還是自由；如果你喜歡寫 Python，畫面又需要精準、需要迴圈和抽象，就適合試 manim。想要圖形介面、想快點開始，先看 [Desmos](https://www.desmos.com/)、[GeoGebra](https://www.geogebra.org/) 夠不夠用；動畫裡有很多不是數學的東西，[Blender](https://www.blender.org/)、[After Effects](https://www.adobe.com/products/aftereffects.html) 也都能用程式控制。

## 開源的代價：兩個版本、舊程式跑不動

manim 從 2015 年就放在 GitHub 上，採 MIT 授權。每支影片的場景程式碼另外放在 3b1b/videos，依年份分成 `_2015` 到 `_2026` 資料夾。這兩者授權不同：函式庫可以商用，影片程式碼採 [CC BY-NC-SA 4.0](http://creativecommons.org/licenses/by-nc-sa/4.0/)，不能商用。

公開之後，問題是沒人顧。Sanderson 在示範影片裡說，自己的個性不適合管開源專案（「I don't, as a personality type, really have the constitution to manage an open source project」）。做影片時，他也沒有餘力回 issue 和 pull request。2020 年，一群開發者把 repo 分支出去，成了 [Manim Community Edition](https://github.com/ManimCommunity/manim)，目標是更穩定、測試更完整、對貢獻者更友善。現在兩邊並存：

| | 3b1b/manim（ManimGL） | Manim Community Edition |
|---|---|---|
| 維護者 | Sanderson 本人 | 社群 |
| 安裝名稱 | `manimgl` | `manim` |
| 定位 | 他做影片時的試驗場 | 給一般人用，文件與測試較完整 |
| 寫數學式常用 | `Tex()` | `MathTex()` |

Sanderson 在 FAQ 建議新手從社群版開始，把自己的版本形容成「a testing ground」，做影片時拿來快速試新東西。代價寫在兩個 repo 的 README 裡：兩邊的安裝說明不能混用；舊影片的程式碼依賴舊版 manim，不一定能直接跑。也就是說，「程式碼公開」保證你看得到當年怎麼寫，不保證你今天按一下就重現得出來。

頻道也不再是一人工作室。about 頁現在列了七位成員，其中五位負責動畫或插畫，另有營運與配樂；他們各自用什麼工具，頁面沒有寫。

## 從不用 Copilot 到放一份 CLAUDE.md

示範影片後段，Ben Sparks 問他要不要用 [GitHub Copilot](https://github.com/features/copilot) 補程式。Sanderson 說不喜歡在 manim 上用：「I know what I want to do and it doesn't quite know what I want to do」。他說自己想要的東西，常常一開始就是用程式想的，不是用英文。

大約八個月後，他在 3b1b/videos 加了一份 [CLAUDE.md](https://github.com/3b1b/videos/blob/master/CLAUDE.md)，commit 訊息是「Add CLAUDE.md file for claude code usage」，之後又補過兩次。內容和寫給新同事的說明差不多：

- 指令：怎麼算出一段場景、怎麼用 `-se` 進互動模式、`checkpoint_paste` 的幾個參數。
- 版本：這裡用的是 3b1b 版，公式用 `Tex()`，不要用社群版的 `MathTex()`。
- 版面：用 `.arrange()`、`.next_to()`、`.move_to()` 這類現成的排列方法，不要自己算座標；「A small amount of redundant movement is preferable to bespoke positioning arithmetic」。
- 測試：「No formal testing framework - scenes are tested through visual preview and rendering」，沒有自動測試，靠輸出畫面用眼睛看。

這份檔案只說明他準備讓 Claude Code 在這個 repo 裡工作，沒說明他用了多少、哪些場景是 agent 寫的。可以確定的是，他把自己最在意的版面規則寫成了一句 agent 讀得懂的話；而「沒有自動測試、靠人看」這一句，正好是 agent 畫動畫最弱的地方。

## agent 寫 manim：能跑之後，卡在版面

manim 是開源的，又有大量現成的解說影片可以對照，研究者自然拿它來測 agent。下面兩篇的結果方向一致。

[TheoremExplainAgent](https://arxiv.org/abs/2502.19400)（arXiv:2502.19400，滑鐵盧大學等，2025）讓一個 agent 寫分鏡和旁白，另一個 agent 把每段分鏡寫成社群版 manim 程式；程式出錯就把錯誤訊息丟回去改，最多五次。測的是 240 個數學、物理、資工、化學定理：

- **重試很有用。** 以 o3-mini 來說，不准重試時，能把整支影片的每一段都算出來的比例只有個位數；准重試五次，三個難度都升到九成以上。
- **錯最多的是亂編 API。** 失敗紀錄裡最多的是 manim 程式幻覺：呼叫不存在的函式、給錯參數；其次是 LaTeX 寫錯。
- **版面最弱。** 五個評分項目裡，各模型分數最低的都是「元素版面」（文字有沒有重疊、對齊、大小一致）。研究者另外找了 10 支人做的 manim 解說影片當對照，用同一套評分模型打分：人做的影片版面最好，邏輯流程反而比 agent 低。評分模型給的邏輯流程分數和人評只有弱相關（見下文），所以「人做的邏輯流程比較差」不必當真。

[Code2Video](https://arxiv.org/abs/2510.01174)（arXiv:2510.01174，新加坡國立大學 Show Lab，2025）直接拿 3Blue1Brown 當標準：從頻道挑出 117 支教學長片，再依作者標的時間點切出 339 段，共 456 個單元。每個單元由語言模型抽出一句主題（平均約 6 個英文字），拿來當給 agent 的題目，原本那段 3Blue1Brown 影片則當成人做的最高標準，拿來比對 agent 的成品。它的 agent 分成規劃、寫程式、評審三個角色，專門處理版面的做法有兩個：

- **把畫面切成 6×6 格。** agent 不自己算座標，只說「這個標籤放第幾格、這張圖占哪幾格」，再換成 manim 座標。
- **記一張佔用表。** 每個物件占了哪些格、對應哪幾行程式都記下來，評審看輸出的畫面發現重疊時，能直接找回那幾行，改到空格去。

拿掉格子，畫面評分就明顯下降。人工評估也看到一個自動評分漏掉的地方：受試者對一閃而過的遮擋很敏感，負責評分的視覺語言模型常常沒看到。論文正文的結論是，人做的影片在說故事、順序安排和解釋深度上仍然領先。

讀這兩篇要記得，分數大多是另一個模型打的。TheoremExplainAgent 的作者自己測過：版面分數和人評只有中等程度的一致，講解內容與邏輯流程的分數和人評的相關很弱。所以「版面最弱」比較可信，「講得好不好」目前還沒有可靠的自動量法。

## 讓 agent 寫程式畫圖：三道檢查

把 3Blue1Brown 的做法和這兩篇研究放在一起，「讓 agent 寫程式畫圖」的好處和缺口都很清楚。

好處是程式就是分鏡。每段畫面是一段能單獨重跑的程式，錯了有錯誤訊息可讀，改了有 diff 可比，換一個參數就能重算。直接生一張圖做不到這些：TheoremExplainAgent 拿文字生影片模型做對照，給同樣的定理，生出來的多半是雜訊或和內容無關的畫面。

缺口是「能跑」只是第一道。我把要檢查的事拆成三道，越往後越難交給機器：

1. **能跑。** 讓 agent 讀錯誤訊息自己修，設重試上限。這一道最容易自動化。
2. **排得開。** 文字有沒有重疊、有沒有出框、大小是否一致。輸出最後一格，或逐格輸出成圖片來看，規則寫成 Sanderson 那句「用排列方法，不要自己算座標」，或 Code2Video 的格子。這一道可以半自動，但一閃而過的遮擋還是要人看。
3. **講得對。** 每個動作是否和旁白講同一件事、是不是為動而動。這一道目前只能人來，也是 Sanderson 規則的核心。

我的判斷是，Sanderson 的「不要自己算座標」和 Code2Video 的格子是同一個方向。兩者都把版面從連續的數字，換成少數幾種有名字的位置關係，人和 agent 都比較不容易出錯。這是我把兩者放在一起讀的推論，兩邊都沒有這樣說。文字和標籤要放哪裡，同系列〈[字放哪裡：直接標註、圖例、指引線與標註量](/posts/design/2026-12-10-infographic-annotation-legends)〉有更完整的討論。

還有一個 3Blue1Brown 本身就示範的邊界：manim 只做片段。旁白對齊、剪接、配樂交給剪輯軟體，別讓 agent 在一個程式裡包辦整支影片。內容本身對不對是另一套流程，同系列〈[Kurzgesagt 怎麼查核一支科學動畫](/posts/design/2026-12-10-infographic-kurzgesagt)〉談他們怎麼查核與更正。

## 今晚就能做的事

挑一段你本來想做成動畫的概念說明（例如「矩陣乘法是先做一個變換、再做另一個」），照下面做一次：

1. 照[社群版安裝說明](https://docs.manim.community/en/stable/installation/uv.html)用 uv 裝好：`uv init` 一個專案後 `uv add manim`。macOS 與 Linux 要先裝 cairo 等系統套件，要寫公式再裝 LaTeX。
2. 每一段畫面寫成一個 `Scene` 類別，一個類別只講一件事。最小的例子，存成 `hello.py`：

   ```python
   from manim import *

   class Hello(Scene):
       def construct(self):
           circle = Circle()
           label = Text("A").next_to(circle, DOWN)
           self.play(Create(circle))
           self.play(Write(label))
   ```

3. 用 `uv run manim -s 檔名.py 場景名` 只輸出最後一格 PNG，先看有沒有重疊、出框；要看過程就加 `--format png-sequence` 輸出每一格。
4. 在 repo 根目錄寫一份五行的規則檔給 agent：
   - 用哪個版本的 manim
   - 用 `.arrange()`、`.next_to()` 排版，不手算座標
   - 每個動作要對應一句旁白
   - 每個場景要能單獨輸出
   - 交稿時附上最後一格圖片
5. 最後自己把旁白念一遍、對著畫面看，刪掉沒有對應到任何一句話的動作。

## 參考資料

- Grant Sanderson，〈[How I animate 3Blue1Brown | A Manim demo with Ben Sparks](https://www.youtube.com/watch?v=rbu7Zu5X1zI)〉，YouTube，2024-10-12；[Substack 貼文](https://3blue1brown.substack.com/p/how-i-animate-3blue1brown)
- 3Blue1Brown，[About 與 FAQ](https://www.3blue1brown.com/about/)（工具、SoME 建議、團隊）
- [3b1b/manim](https://github.com/3b1b/manim) README（版本說明、CLI 參數、MIT 授權）
- [3b1b/videos](https://github.com/3b1b/videos) README（工作流程、CC BY-NC-SA 4.0）與 [CLAUDE.md](https://github.com/3b1b/videos/blob/master/CLAUDE.md)（2025-06-30 加入，2026-04-28 最後更新）
- [Manim Community Edition](https://github.com/ManimCommunity/manim) 與[設定文件](https://docs.manim.community/en/stable/guides/configuration.html)（`-s`、`--format png-sequence`）
- Ku, M., Chong, T., Leung, J., Shah, K., Yu, A., & Chen, W. (2025). [TheoremExplainAgent: Towards Video-based Multimodal Explanations for LLM Theorem Understanding](https://arxiv.org/abs/2502.19400). arXiv:2502.19400.
- Chen, Y., Lin, K. Q., & Shou, M. Z. (2025). [Code2Video: A Code-centric Paradigm for Educational Video Generation](https://arxiv.org/abs/2510.01174). arXiv:2510.01174.
- 同系列：〈[資訊圖表設計：系列總覽](/posts/design/2026-12-10-infographic-design-series-intro)〉
- 站內：〈[教學文章搭配影片怎麼做：位置、時間連結、片長與自我檢查](/posts/learning/2026-10-13-instructional-video-in-articles)〉

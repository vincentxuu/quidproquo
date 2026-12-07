---
name: infographic-design
description: 資訊圖表的設計判斷：一張畫面要回答什麼問題、用什麼視覺隱喻、怎麼構圖、標題標註怎麼寫、顏色字級怎麼收斂。用在影片畫面（explainer-video）、文章主視覺、單張資訊圖、懶人包、簡報頁。觸發詞：資訊圖表、懶人包、圖解、畫面很醜、不專業、像投影片、字裝在框裡、版面、構圖、視覺隱喻、infographic、information design。畫文章內嵌 SVG 的線與框交給 diagram；數據圖配色驗證交給 dataviz。
---

# infographic-design

把「字裝在圓角框裡」的投影片，改成「看一眼就懂」的資訊圖。規則來自台灣資訊設計公司 RE:LAB 的公開方法與作品，以及 FT、BBC、Reuters、Economist、Datawrapper、Tufte 等編輯部圖表規範；出處與細節在 `references/`。

這個 skill 管**決定**（問什麼、用什麼形、怎麼排），不管**畫法**：
- 文章內嵌圖的 SVG 寫法、連線規則、驗證腳本 → `diagram`
- 數據圖的配色驗證、標記規格 → `dataviz`
- 影片的 TTS、時間軸、渲染 → `explainer-video`

## 核心判斷（先記這五句）

1. **一張圖只回答一個問題。** 標題寫那個問題，或寫結論句；不要只寫主題名詞（「五個元件」✗ →「模型說要查詢，不等於真的查了」✓）。重點最多三個，超過就等於沒重點。
2. **主角是圖，字是標籤。** 找一個跟內容有關的視覺隱喻，讓資料或概念「長成」那個東西（牛奶價格畫成杯中牛奶、流程畫成一條路）。字只負責命名與數字。
3. **分組靠位置，不靠框。** 鄰近、相似、封閉、連續（完形四法則）就能分組；框只留給「被操作的實體」與焦點。
4. **一個強調色，其餘全灰。** 先全部設灰，再把要講的那一筆上色。換顏色＝換類別，觀眾會這樣讀。
5. **標註貼著對象。** 說明寫在它說明的東西旁邊，用細指引線連過去；不要擺在角落的卡片裡，也不要跟字幕講同一句話。

## 流程

每一步都要寫下結果（影片寫進 scenes.json 的註記或工作筆記；單張圖寫在草稿旁），不要只在腦中過。

1. **定問題**：這張畫面回答哪一個問題？觀眾看完要記住哪 1–3 件事？寫成一句問句。答不出來就是內容還沒整理好，回去改講稿，不要靠設計救。
2. **排脈絡**：一段影片／一份懶人包是一串畫面，照起承轉合排：先破題（最大的痛點或反直覺數字），再展開，最後收在行動或結論。同一個視覺母題貫穿全片。
3. **選形式**：依「資料想說什麼」選，不依「手邊有什麼模板」選。對照 `references/form-chooser.md`：8 種圖表功能 × 6 種視覺化方式，加上概念圖的 10 種形式。答案可能不是圖：一個大數字、一句話、一張對照表。
4. **找隱喻**：先查 `references/works-catalog.md` 的「AI／agent 主題速查」有沒有現成手法，再用 `references/metaphor-catalog.md` 的方法，從內容的「實物」找形狀。AI／agent 主題可用的實物清單也在那裡。找不到好隱喻時，退回乾淨的編輯部風格（`references/newsroom-rules.md`），不要硬加無關裝飾。
5. **構圖**：照 `references/layout-tokens.md` 的網格、字級、配色。先畫「最完整的那一格」（所有元素都出現的狀態），確認不擠、不空、對齊，再加動畫或分步。
6. **刪**：拿掉一個框、一條線、一個標籤、一種顏色，看會不會更清楚。會就刪。
7. **驗收**：跑 `references/checklist.md`，並把成品拿給「沒看過內容的人」（或另開 subagent，只給圖不給講稿）說出重點；說不出來就回到步驟 1。

## 跟其他 skill 的分工

| 情境 | 先讀 | 再交給 |
|---|---|---|
| 影片畫面改版、新增形狀模板 | 這個 skill 全部 | `explainer-video` 的 `engine/tpl.py`、`style.css` |
| 文章裡的技術圖（架構、流程、循序） | 核心判斷＋checklist | `diagram`（SVG 寫法與驗證腳本） |
| 文章裡的數據圖 | form-chooser、newsroom-rules | `diagram` 的數據圖型，或互動需求走 `dataviz` |
| 單張資訊圖／懶人包／主視覺 | 這個 skill 全部 | HTML 畫完用瀏覽器截圖驗收 |

## 參考檔

| 檔案 | 內容 |
|---|---|
| `references/works-catalog.md` | 92 件專業作品（技術圖解、編輯部、解說影片、設計工作室）拆出的共通手法、AI／agent 主題速查、作品索引與網址 |
| `references/relab-method.md` | RE:LAB 的方法：五法則、懶人包六步、八大圖表功能、視覺化十種好處、作品拆解（含網址） |
| `references/newsroom-rules.md` | FT／BBC／Reuters／Economist／NYT／Datawrapper／Tufte／Cairo 的具體規則與數值 |
| `references/form-chooser.md` | 依「想說什麼」選形式：數據圖、概念圖、非圖 |
| `references/metaphor-catalog.md` | 視覺隱喻怎麼找、常見做法、AI／agent 主題的實物清單 |
| `references/layout-tokens.md` | 1920×1080 影片與網頁的網格、字級、配色、線條、標註、圖示規格；中文排版規則 |
| `references/checklist.md` | 交出前逐項檢查與反模式 |

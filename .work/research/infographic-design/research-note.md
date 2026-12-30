# 研究筆記：資訊圖表設計系列（infographic-design）

本檔是總索引；各段證據、來源表、原文引句在 seg-*.md（最終狀態），補查紀錄在 gap-closure.md。

## 母群與方向
見 population.md。使用者 2026-12-08 確認：前段給想自己做好圖的讀者，後段給 AI 工程師（把設計判斷寫成 agent skill）；範圍＝數據圖、概念圖解／懶人包、解說影片畫面、文章主視覺／情境插畫。

## 分段筆記
| 段 | 檔案 | 主題 | 來源數（✅ 讀過全文） |
|---|---|---|---|
| A | seg-A-perception.md | 視覺編碼排序、圓餅/3D、強調與分組、配色、字級與手機 | 44（37） |
| B | seg-B-embellishment.md | chartjunk、記憶度、象形圖、隱喻、懶人包實證、插畫與 seductive details | 69（46） |
| C | seg-C-text-narrative.md | 標題、標註、敘事、多格順序、解說影片、中文排版規範 | 46（35） |
| D | seg-D-practice-concept.md | 編輯部規範原文核對、專書主張、概念圖（框線箭頭）、工作室流程 | 見檔 |
| E1 | seg-E1-ai-generation-eval.md | AI 生成圖的錯誤、VLM 當評審、linter、發散 vs 收斂 | 46（44） |
| E2 | seg-E2-skill-authoring.md | Agent Skills 官方做法、設計類 skill、品味形式化的證據、本站四輪盲測 | 見檔 |

## 面向補充（2026-12-09）
| 面向 | 檔案 | 結論 |
|---|---|---|
| 書籍 | facet-books.md | 約 40 本候選；5 本獨立導讀（Bertin、Cairo、Tufte、Knaflic、McCandless）＋Neurath 併入 Isotype 篇；其餘併入主題篇。偏誤：無概念圖書、無 2020+、無亞洲書 |
| 組織 | facet-orgs.md | 不一組織一篇；獨立：Isotype、簡訊設計／志祺七七、Kurzgesagt；比較：編輯部流程（併 27）、消失的團隊 |
| 經典 | facet-classics.md | Minard/Nightingale/Playfair 重考、Snow＋挑戰者號、日本公共圖記號、Rosling、Beck 地鐵圖；中日韓各 9 組關鍵字補搜 |
| 補查 | gap-closure.md | 60 個 🟡 → 26 ✅、29 ⚪、5 ✉️；Ajani 2021、Spence & Lewandowsky 1991 兩處數字已依全文修正 |

## 擴充研究（2026-12-09～10）
| 檔案 | 內容 |
|---|---|
| new-maps-uncertainty.md | 地圖與不確定性（5 篇） |
| new-a11y-tables-icons.md | 無障礙、表格、圖示（4 篇） |
| new-scrolly-slides-tools.md | 捲動敘事、簡報、設計工具 AI（4 篇） |
| facet-taiwan.md | 台灣經典（3 篇＋併入）；更正：服貿懶人包非簡訊設計 |
| facet-world-west.md／facet-world-asia.md | 各國經典（颶風錐、動線與健康碼＋併入） |
| facet-papers.md | 論文導讀 9 篇 |
| facet-essays-videos.md | 文章與影片經典（2 篇＋併入） |
| facet-applied.md | 產品／行銷／廣告／服務經典（4 篇＋併入） |

## 跨段主結論（寫系列時的主軸）
1. 「好看、被記住、被看懂」是三件事，研究分別量；先決定這張圖的目標（B、C）。
2. 經典規則多半有條件：編碼排序只在讀精確比例時成立；圓餅在「占全部多少」不輸長條；類別色沒有 7 色斷點（A）。
3. 去雜訊的證據弱，聚焦（結論標題＋單一強調色＋標註）才有效；但結論標題會帶偏解讀、不提高答題正確率（C、D）。
4. 裝飾的判準：有沒有動到資料編碼、跟訊息相不相關；懶人包的 RCT 多半「不輸文字也沒贏」（B）。
5. 概念圖：箭頭改變讀法（運作 vs 組成）；框線箭頭有語意，不是裝飾（D）。
6. AI 出圖：資料與文字留在程式/SVG 層；評審要拆成有參考答案的是非題；美感交給人挑；先發散再收斂（E1、E2）。
7. Skill：規則多不等於好；檢查「有沒有填」的關卡無效，檢查「判斷有沒有做到」才有效；本站四輪盲測是個案、不是實驗（E2）。

## 偏誤（文章導讀要寫出）
- 語言：實證幾乎都是英語讀者；中文圖表標籤可讀性、中文讀者對標題標註的反應沒有直接研究（研究空白，非未搜）。
- 母群：多為大學生、MTurk/Prolific 線上受試；健康傳播 RCT 是少數真實場景。
- 時間：經典研究集中 1984–2016；每子題已補 2024+，但記憶度沒有 2024+ 嚴謹重做。
- 地區：非英語圈方法只找到 RE:LAB（台灣）與日本図解實務文；韓國、中國大陸無可用一手來源。
- AI 段：研究量的是與參考答案/評審的一致度，沒有一篇量讀者看 AI 圖後的理解。
- 本站個案：每輪一人評、一張圖、題目不同、第 4 輪無對照組。

## 站內 skill references 待修（系列確認後一起處理，未改）
- form-chooser.md「圓餅只在 ≤3 份時」→ 依任務的條件式規則（A）
- newsroom-rules.md 第 7 行 FT「效果最好」→ 讀者偏好（Stokes 2022）（C、D）
- BBC #dddddd 出處、Reuters 色碼改掛 graphics-components、Cairo 五特質改掛 The Truthful Art、FT「長條從 0」補「折線不必」（D）
- checklist 加「不承載資料的插圖是負分（Haroz 2015）」（D）

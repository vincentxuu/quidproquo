# 審稿紀錄：2026-12-18-llm-auto-model-router-evaluation（zh-TW＋en）

系列：AI Auto Model order 5。查證過程細節：`.work/2026-12-18-llm-auto-model-router-evaluation/evidence.md`。

## post-verify

日期：2026-12-16。方法：每條對一手來源全文（arXiv abs＋HTML 轉文字、OpenRouter 與 GitHub 部落格當天版本），作者與版本日期對 arXiv 提交紀錄；數字自己重算。Groundlane 未使用，改用 curl 直接抓一手來源。結論：🔴 0、🟠 0、🔵 6（動筆時依一手修正，見下）、🟡 0。

| # | 主張 | 來源 | 判定 |
|---|---|---|---|
| 1 | Misguided：6 家商用路由器、14 種設定；800 題、17 基準、8 類各 100 題；英文、單回合；26 個模型 | 2610.02762 v1 §3、Table 2 | 🟢 |
| 2 | **Table 1 14 列 Δ±半寬；13 個顯著低於隨機、vLLM SR 在雜訊內；Orca −10.5** | Table 1、§4 | 🔵→🟢：規劃表 5 列數字正確，但少了 9 列、未寫「Wald」；正文與圖照 14 列與「配對 Wald」 |
| 3 | 隨機基線 {Gemini 3.7 Flash, Opus 5 (high)}；Flash 只低 1.6 點、便宜 96% | §3、Figure 7 段落 | 🟢 |
| 4 | 隨機基線以期望值計（p 加權平均） | §3 定義段 | 🟢 |
| 5 | 路由器 2026-08-25～26 存取；作者用 OpenRouter 預設設定重新生成與評分 | 附錄 A、§3 | 🟢 |
| 6 | **OpenRouter 測 auto 與 auto-beta，屬 8 月「7 天排名」版；11 月新版未評** | 附錄 A.3、OpenRouter 8 月／11 月公告 | 🔵→🟢：補 auto-beta 與版本條件 |
| 7 | **vLLM SR 由作者用 8 類別與同分布訓練資料設定** | 附錄 A、§4 | 🔵→🟢：規劃表未寫，正文補條件 |
| 8 | **Table 6：改用當時可用模型組，五個在雜訊內、其餘輸；無 Flash 者對 GPT 5.6 Luna／Sol** | Table 6 caption、§4 | 🔵→🟢：研究筆記未寫 Table 6，補 |
| 9 | 作者路由器：Qwen3.5-27B 表徵預測難度、Flash／Opus 5 二選一、三價位 −0.2～−0.7 皆在雜訊內 | §7、Table 1 下半 | 🟢 |
| 10 | 四種模式；前三種被 Pareto 目標獎勵；修正之一改用平均單價計價 | §4、§5、§5.4 | 🟢 |
| 11 | 「準確率幾乎由候選組合決定」 | §7／§8 原文「the roster, not the router, determines nearly all of the accuracy」 | 🟢 |
| 12 | 限制：公開基準、英文、單回合、只生成一次；多回合換模型因 KV 快取吃虧 | Limitations | 🟢 |
| 13 | **5.37% 出自 2608.23023**（14 模型×294 題、temperature 0、seed 42、跑兩次、4,116 組） | 2608.23023 v2 摘要、§2 | 🔵→🟢：範圍卡把 5.37% 與 Misguided 並列，易誤讀；正文獨立一節 |
| 14 | 29 題（兩次都對才算）、任務類型固定表補回 21 題、無保留測試集 | §1、§4.3、§7 | 🟢 |
| 15 | RouterBench：11 模型、7＋1 資料集、約 40.5 萬筆；Zero router 定義與「significant」句 | 2403.12031 v2 §3 | 🟢 |
| 16 | **KNN/MLP 70/30，沒有顯著勝過 Zero router；各資料集 AIQ 高低；RAG 例外（「2024」時間性）** | §5 | 🔵→🟢：「顯著」是 AIQ 比較非統計檢定；作者多來自 Martian，正文註明 |
| 17 | LLMRouterBench：13 旗艦、10 資料集、Best Single＝GPT-5；最多省 31.7%、最多 +4% | 2601.07206 v1 摘要、§4 | 🟢 |
| 18 | OpenRouter −24.7%（相對）；HybridLLM／FrugalGPT 限 Qwen3-235B 與 GPT-5；Avengers-Pro 分群無神經網路 | §4、表格 | 🟢（相對比例已標明） |
| 19 | 20 個約 7B 設定：領先方法相近且接近 Dataset Oracle；粗領域 | Fig.4 段落 | 🟢（原文「may be attributable」，正文改「作者推測」） |
| 20 | kNN 與線性、MLP、圖模型平均相近 | 2505.12601 v2 Table 2（52.68／53.14／51.71／51.82） | 🟢 |
| 21 | PGR 公式、APGR 10 點平均、Random APGR 0.500（±0.02）、MF 0.802、CPT 13.40%／31.31% | 2406.18665 v4 §4、Table 1 | 🟢 |
| 22 | RouterEval 越多越好是 oracle 模擬；實測多數追不上最佳單一模型 | 2503.10657 v2 §3、§5 | 🟢 |
| 23 | Cost-of-pass v＝C/R | 2504.13359 v2 §2 | 🟢 |
| 24 | ASDIV／MATH500 準確率與 token；每答對 token 174／766／734／2,589；4.4×／3.5× | 2412.21187 v2 Table 1＋自算 | 🟢（論文未算 cost-of-pass，正文寫「用 token 代替金額」） |
| 25 | OpenRouter 2026-11-06 兩段引文 | OpenRouter blog | 🟢 |
| 26 | GitHub Fusion：多回合沒有工作流贏過最佳單一模型 | GitHub blog 2026-12-07 | 🟢（廠商自述，已標） |
| 27 | 配對算例 −1.0、[−3.3, +1.3]、bootstrap [−3.4, +1.4]、未配對 ±4.4、約 2,700 題 | 自算（evidence.md） | 🟢 |
| 28 | 附錄腳本用到的 `random.Random`、`randrange`、`argparse` API | Python 官方文件（Context7） | 🟢（語法編譯過，未執行） |
| 29 | 參考資料作者、版本、日期 | arXiv 提交紀錄 | 🟢 |

## post-review

審稿人：乾淨 context 子代理（Opus，沒看過寫作過程），只拿到中英稿、post-review SKILL 與寫作指引、範圍卡、前幾篇系列文。日期 2026-12-16。審稿人自行重算配對 Wald、未配對半寬、所需題數，並另跑 1 萬次 bootstrap 得 [−3.4, +1.4]，與正文一致；token 表、PerfGain −25%、圖座標 14 列皆核對過。總評：統計主體正確，可發。

| 等級 | 問題 | 處理 |
|---|---|---|
| 🟠 | 「約 2,700 題」漏了檢定力前提：那是下端期望值剛好在 −2 的題數，過關機率約一半；80% 把握約 5,500 題 | 已修（中英）：補一句前提與 5,500 題；自己重算 (1.96+0.84)²×0.0699/0.01² ≈ 5,480 |
| 🟠 | 附錄註明腳本沒執行過，建議先用算例跑一次 | 不改：任務限制「只寫不跑」；正文保留「沒有實際執行過、先小檔試跑」的提醒，已做 py_compile 語法檢查 |
| 🟠 | 「值得一提的是 RouterBench 作者來自 Martian」是贅詞、沒說意義 | 已修：寫明「結論卻是路由器沒贏過單純混合，不太可能替自家產品說話」 |
| 🟠 | RouterBench／LLMRouterBench／Misguided 三節沒有節內出處連結 | 已修：每節第一次提到時加 arXiv inline 連結 |
| 🟡 | 「兩模型隨機是 Zero router 的一段」只在 S、L 都在外緣且相鄰時成立 | 已修：補條件，並說明否則 Zero router 是更嚴格的基線 |
| 🟡 | 4.4×／3.5× 是每答對一題的比值，與平均 token 比值（4.46／4.35）對不上 | 已修：改「以每答對一題計」 |
| 🟡 | 圖說「配對 Wald 區間」與正文「常態近似」沒接上 | 已修：正文寫「常態近似，也就是 Misguided 用的配對 Wald 區間」 |
| 🟡 | 「三模型版本做法相同」太簡略；「改成固定用 M」但評估沒量 M | 已修：寫明 S、M、L 都答、基線用三模型 Zero router、指標改 AIQ；結果段改「把 M 加進評估」 |
| 🟡 | 小標「分子群看」易誤讀 | 已修：「按子群看」 |
| 🟡 | 正文要按高風險類別分組，腳本不支援 | 已修：輸入加選填 `risk` 欄位，腳本按 segment／lang／risk 分組 |
| 🟡 | p 超出 0～1 時仍印「勝過同成本隨機」判斷 | 已修：p 不成立時不印該判斷 |
| 🟡 | 同題同模型重複結果會被靜默覆蓋（A/A 重跑） | 已修：遇重複即報錯，提示 A/A 分兩檔各跑 |
| 🟡 | `--bootstrap 0` 會 KeyError | 已修：argparse 檢查至少 1 |
| 🟡 | 「兩個方向的信賴區間」但腳本只算品質區間 | 已修：改「和各基線品質差的信賴區間」 |
| 🟡 | OpenRouter 英文原文直接放進中文段落 | 已修：先中文意譯，原文放括號 |
| 🟡 | Flash 低 1.6 點、便宜 96% 出現兩次 | 已修：第二次改回指前文 |
| 🟡 | 範圍卡例子是三種流量，正文排除 coding agent | 不改範圍卡（任務限制不改規劃檔）；列入回報的範圍偏離 |

🟢 已過：統計算例、圖數字與座標、附錄腳本核心邏輯（百分位索引、margin 單位、p 截斷）、中英段落與連結一致、範圍卡要教／不教與 order 6 橋接、`check:tw` 0 命中。

## post-polish

- 長句：register-scan 初掃 22 句 >60 字。拆分 7 處（RouterBench KNN/MLP 結果、AIQ 定義、RouterEval 模擬路由器、配對 bootstrap 定義、貫穿例子第 2 步、附錄開頭、2608.23023 實驗設定）。其餘保留：論文標題或路由器清單本身就長（Misguided 段、評估集組成）、行內 JSON 範例、站內連結列。
- 數字密度：指標與算例段落本來就要數字，保留；每段只承載一組比較。
- 用字：「作者的解讀是」改「作者推測」，對齊原文「may be attributable」；OpenRouter 引文改中文意譯加原文。
- 圖：第一版 640 寬含右側數值欄，手機寬度下右半被切（preview5-zh 第一輪截圖）；改 440 寬、拿掉數值欄、兩個關鍵數字寫進圖說。geometry／diagram-text／preview（淺、深、手機）中英皆過並目視確認。
- 掃描：`pnpm check:tw` 0 blocking／0 review；`check-process-leak.mjs` 中英皆無輸出；register-scan 一般英文術語 13 處，多為 Zero router、AIQ、PGR 等專有名詞與指標名（保留）。
- 英文版：同步所有審稿修正；站內連結全指 `-en`；附錄程式邏輯與中文版逐行相同（只有字串與註解不同，diff 核對）。
- 驗證：`pnpm verify` 唯一紅燈是 `check:lang-parity`（zh 有一行以日期開頭的清單被當成更新紀錄），改寫為「作者在 2026-08-25…」後單獨重跑 lang-parity 通過；其餘檢查全綠。

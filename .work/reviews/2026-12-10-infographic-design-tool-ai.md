# 審稿紀錄：設計工具的 AI 改了什麼（資訊圖表設計 order 104）

檔案：src/content/posts/design/2026-12-10-infographic-design-tool-ai.md、-en.md
查證紀錄：.work/infographic-design-tool-ai/evidence.md（2026-12-12 重開全部官方頁）

## post-verify

逐條對照 evidence.md F1–F7、C1–C2、G1–G4、D1–D3、X1、P1–P2，全部回到官方說明頁、開發者文件或論文摘要頁核對，結論 Confirmed。修正：
- Canva Create 日期：原寫「2025 年」→ 查 Canva 主題演講與 BusinessWire 新聞稿為 2025-04-10，改「2025 年 4 月」（中英）。
- Datawrapper API 段原寫「色盲檢查都由 Datawrapper 程式做」「長條圖從零開始 agent 繞不過去」：API 文件未寫明編輯器的檢查與軸線限制在 API 建圖時一樣生效，屬推論 → 改成只陳述 agent 只能改 Datawrapper 開放的設定（中英）。
- 「上面四套工具都不靠生圖模型畫資料圖」：Canva MCP 能從 prompt 產生設計與圖片，無法確認它不會畫圖表像素 → 刪除，改成「想跳過工具直接用生圖模型時先看官方限制」（中英）。
- Ben Welsh 現職未查證 → 只寫「資料記者」。
- 研究筆記 C3 的 Figma 狀態（First Draft、不能用自家設計系統）已過時：2026-05-20 起入口改為 Figma agent，agent 可連團隊元件庫；新增 Figma agent 功能表「資料視覺化」打叉、FigJam AI 只做流程圖／甘特圖／組織圖。Flourish 另查到官方 Connector（MCP）與「Assistant 不改資料」「只能復原最近一組」，補進正文。
- VisEditBench、Raiven 數字只引一句結論與一個數字，不展開實驗細節（系列規則）。

## post-review

- frontmatter：category design、type guide、series 中英名稱與 order 104 正確；tags 先查既有用法，選 visualization、infographic、ai-tools、mcp、ai-agent、tools（無 figma／canva tag，不新造）。check-post-quality 對 `tools` 提示不擋，與同系列 Datawrapper 篇一致，保留。
- tldr：第一句就是結論（四家各改什麼＋agent 該怎麼做），無自指、無否定式對比。
- 範圍卡對照：官方功能對照表（✅ 開頭表）、Flourish 只改設定可復原（✅，並補不改資料）、Datawrapper 無內建 AI（✅）、Gemini 語言清單無 zh-TW（✅）、讀完能選三條路線（✅ 路線表＋判斷問句）、寫出三條 skill 規則（✅ 可貼上的 text block）。
- 不重複 106 篇：Datawrapper／Flourish 歷史、預設值、收購只用一句連到〈Datawrapper 與 Flourish〉。同批的 103〈AI 畫的資訊圖錯在哪〉只寫篇名不連結；107 的 Figma 2024 下架事件未寫入，留給 107。
- 結構：主脊按「工具 → 路線 → 規則 → 動作」；開頭三段先給對象（兩個具體場景）再給範圍。MCP 原在表後才解釋 → 移到表前一句白話定義（中英）。
- 參考資料：16 條，皆內文首次出現即 inline 連結；站內連結 2 條（datawrapper-flourish、conclusion-titles），英文版引用篇名照抄 en 版 title（原自行改寫，已修）。
- 圖表使用（9.3）：比較用兩張表格，表格已講清楚，不另加 diagram（三欄以上對照屬表格情境）。🟢
- 台灣讀者位置：繁中文字生圖限制（zh-TW 不在清單）直接對台灣讀者的出圖流程下結論。🟢
- 規則段原寫「每條附一句理由」但理由在下一段 → 改成「理由寫在下面」（中英）。

## post-polish

register-scan（zh）初稿 9 句超過 60 字 → 拆句後剩 2 句（62 字，屬連結篇名與問句，保留）；但書密度 8%；引述區塊 0；研究者姓名當主詞 0；模板化轉折 0；writing-phrase-ledger 0 命中；check:tw 0 blocking。單段數字密度 5 個那段（日期段）已改寫成「近兩年」「2026 年 12 月」。英文版同步修改。

## 冷讀

依指示不派子 agent，由作者只讀正文（去掉 frontmatter 與參考資料）重讀一次，假設讀者沒用過這四套工具：
- 前三段能知道在比什麼、為什麼重要（錯的是顏色還是數字）。✅
- 表格前 MCP 沒解釋 → 已補。
- 「Connector 會動資料」與「Assistant 不動資料」的對比是全文最容易被跳過的重點，已用獨立短段落收尾。✅
- 結尾動作可以今晚做（找 skill 裡的資料來源段、比對一張圖）。✅
限制：非獨立冷讀，主 session 若要獨立冷讀需另行安排。

## Codex 獨立冷讀（2026-12-12）

冷讀者主張（先看 AI 動到哪一層、數字由誰寫入）與今晚動作都抓對。逐點處理：

1. FigJam 能不能拿 Excel 畫長條圖 → 改：FigJam AI 句後補一句「手上有 Excel 要畫長條圖，Figma agent 和 FigJam AI 目前都幫不上，交給 Flourish 這類圖表工具或程式」，依 evidence G2、G3。en 同步。
2. 三條路表「agent 只改設定」與「Connector 動過的資料要對」矛盾 → 改：改成「agent 主要改設定；Connector 還會整理、重排資料」（evidence F7：prepares the data／may restructure your data）。不寫會改數值，來源沒說。en 同步。
3. 「程式讀檔綁資料」的「綁」 → 改：「程式讀檔，再把欄位對到軸和顏色」。en 同步。
4. 55.75%→67.99% 的「通過」怎麼算 → 改：補括號「只讀到摘要，摘要沒寫通過的判準，只拿來說明看渲染圖有幫助」。evidence 記錄 PDF 無法解析、只讀 ACL 摘要，不自行補判準。en 同步。
5. 「接口」對岸用語 → 改：全文 4 處改「介面」。en 原本就是 interface。
6. 「這張表的軸」像直譯 → 改：「這張表是照『AI 能改哪一層』來比的」。en 同步。
7. 「放在第二條路的邊上」意思不明 → 改：「不算獨立的一條路，是第二條路的輔助」。en 同步。
8. 「文字先生、再上圖」會誤讀 → 改：「先讓模型寫好文字，再請它把文字放進圖」（Google 原文 first generate the text and then ask for an image with the text）。en 同步。
9. 會略讀 First Draft 段 → 不改：那段交代 Figma agent 取代 First Draft 的時間點（2026-05-20）和「只擅長常見版面」的限制，是 Figma 那列判斷的依據，篇幅一段。

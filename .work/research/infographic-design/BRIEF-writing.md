# 寫稿共同規則（資訊圖表設計系列）

repo：/Users/xiaoxu/Projects/quidproquo。先讀：
1. post skill：.agents/skills/post/SKILL.md（含 0a 系列文章閘門）、references/writing-guide.md、references/frontmatter-schema.md、references/anti-shortcuts.md
2. 書籍／經典／組織／論文導讀另讀 references/book-guide-contract.md
3. 規劃表 .work/series-plans/infographic-design.md：你那篇的範圍卡（搜 `Order N：`）、篇目總表、弧線、寫作與存放
4. 研究筆記 .work/research/infographic-design/research-note.md 與範圍卡指到的 seg-*／facet-*／new-* 檔。只用筆記裡標 ✅ 的來源寫事實；⚪／🟡 的不當主要依據，用到時文中寫明「只讀到摘要」或改用 ✅ 來源。數字連同對照條件一起寫。

格式：
- category `design`；檔名 src/content/posts/design/2026-12-10-<slug>.md 與 -en.md；lang zh-TW／en
- series: name "資訊圖表設計"（en 版 name "Infographic Design"），order 依規劃表
- 中英互連：zh 版開頭 `> :globe: [English version](/posts/design/<檔名去 .md>-en)`，en 版 `> :globe: [中文版](/posts/design/<檔名去 .md>)`（不要加 /en/ 前綴）
- tags 先 `grep -rh "^tags:" src/content/posts | tr ',' '\n'` 查既有用法再選，避免新造；導讀類加 reading-guide
- 站內連結指向既有文章（例如教學文章系列第 2、7、23 篇 learning/2026-10-13-diagrams-in-teaching-articles、learning/2026-10-14-interactive-figures-in-teaching-articles、learning/2026-10-14-accessibility-in-teaching-articles）；同系列其他篇還沒寫，用篇名描述，不放連結
- 正文不出現規劃用語（order N、範圍卡、弧線、斷崖、主題篇／導讀篇這類內部標籤可在總覽說「書籍導讀」等，但不寫 order 數字）
- 台灣用語、繁體中文；每個主張最多一個數字；不堆但書；每個建議能寫成今晚就能做的動作
- 文末 `## 參考資料`（en `## References`），第一次出現的專名在內文就放超連結

驗證（兩個檔都要過）：`pnpm check:references`、`pnpm check:tw <zh 檔>`、`bash .agents/skills/post-polish/scripts/register-scan.sh <檔>`；`pnpm lint` 可跑。不要動 src/utils/series.ts（主 session 處理），不要 commit。
完成後回覆 5 行內：檔案路徑、字數、用到哪些 ✅ 來源、有沒有範圍卡要求但做不到的。

補充（2026-12-10 第二批起）：
- 不可用 emoji（check:no-emoji），用 :globe: 這類 shortcode
- 已上線同系列：order 0 `/posts/design/2026-12-10-infographic-design-series-intro`、order 1 `/posts/design/2026-12-10-infographic-click-remember-understand`，可連結；其他同批篇目還在寫，不放連結
- 檔名日期一律 2026-12-10
- 論文導讀：讀論文全文（PDF），實驗設計、樣本、數字、對照條件、後來的重做或反駁都要回原文對；全文紀錄存 .work/<文章 slug>/evidence.md
- 系列重複數字規則：實驗細節在論文導讀講完，主題篇只引一句結論
- 不要派子 agent；不要 commit；不要動 series.ts、規劃表

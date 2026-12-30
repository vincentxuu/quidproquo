# 🟡 來源補查結案表（gap-closure）

範圍：seg-A／B／C／D／E1／E2 六份筆記裡所有 🟡 來源。結局只有三種：✅ 讀過全文（網址＋一句原文＋數字核對）／⚪ 整條管道試完仍無公開全文（列失敗鏈）／✉️ 只在登入區。
全文都下載到 scratchpad 後用 pdftotext／tesseract／腳本抽段落讀，不把整篇塞進對話。

## 共用失敗鏈（⚪ 項目都先跑過這一串）
1. OpenAlex `api.openalex.org/works/doi:` → `is_oa` 位置
2. Semantic Scholar Graph API `openAccessPdf`
3. Unpaywall `api.unpaywall.org/v2/<doi>`
4. Europe PMC `rest/search?query=DOI:` → pmcid
5. Keenable keyless 搜尋（標題＋pdf）→ 篩作者頁、機構典藏、academia、RG、HAL、OSF
6. curl（瀏覽器 UA）抓出版社 PDF；Springer／T&F／Wiley／ScienceDirect 回 HTML 付費頁或 JS 挑戰
7. firecrawl `formats:["file"]`（可繞 Cloudflare，對 ACM、SpringerOpen、AJET、philpapers 成功；對付費出版社回 HTML）
8. Playwright headless（academia 回 264 字挑戰頁）
Groundlane MCP：web_search 正常（找來源）；document_parse 對 ACM 回 `Active markup content is not supported`（拿到挑戰頁）；直接 HTTP 回 401（需 OAuth）。jina read_url 對 ACM 回 Cloudflare「Just a moment」。

## 逐項結局
（見下表；「數字核對」欄寫筆記原數字是否被全文推翻）

| 檔 | 來源 | 結局 | 證據（網址＋原文）／數字核對 |
|---|---|---|---|
| D | S41 Arunkumar, Padilla, Bryan 2025（CHI，DOI 10.1145/3706598.3713380） | ✅ | arxiv.org/pdf/2503.14965。"Full-text annotations yielded the highest comprehension accuracy across all languages, while preferences diverged: English readers favored highly annotated charts, whereas Tamil/Arabic readers preferred full-text or minimally annotated versions." n=557／539 正確 |
| D | S21 Ajani et al. 2021 Declutter and Focus | ✅（數字部分更正） | par.nsf.gov/servlets/purl/10350268 全文。2.96 倍正確（"by 2.96 fold (Est = 1.08, p = 0.006)"）。**更正**：筆記把 Est=0.13, p=0.81 當成「回憶與結論」；原文這組是「重畫圖」雜亂 vs 去雜訊；寫結論的比較是 Est=0.17, OR=1.19, p=0.67。兩者都不顯著，結論不變。N=24 大學生 |
| D | S42 Li et al. 2025 CHI | ✅ | firecrawl 取 dl.acm.org/doi/pdf/10.1145/3706598.3713831。"Data facts that support prior beliefs can exacerbate confirmation bias, whereas those that refute an individual's beliefs can mitigate it. This effect is amplified when data facts are used in combination with visual annotations." |
| D | S43 Xiong Bearfield et al. 2024 | ✅ | arxiv.org/pdf/2401.09289。"decisions can be influenced by both how data are presented and what patterns people find visually salient." |
| D | S28 Inbar et al. 2007 | ✅ | firecrawl 取 dl.acm.org/doi/pdf/10.1145/1362550.1362587。"Eighty seven students, divided into three experimental conditions, rated their preference"；偏好非極簡長條。87 人正確 |
| D | S33 Heijstek et al. 2011 | ✅（博論章節版） | Leiden 博論 ch.6（scholarlypublications.universiteitleiden.nl/download/1887/20225/8，標明 based on ESEM 2011）。"neither diagrams nor textual descriptions proved to be significantly more efficient… participants who predominantly used text, scored significantly better"。47 人正確 |
| D | S37 Schreiber et al. 2024 | ✅ | KIT 典藏 publikationen.bibliothek.kit.edu/1000172998/154251178。"For global tasks, we observe lower task comprehension, higher cognitive load"。46 人 |
| D | S46 fbicenter／S47 LIG／S48 SoftBank | ✅ | curl 全文。fbicenter 九條逐條對上（「図形の枠線をなくす」「矢印の存在感を弱くする」「色数は2~4色が目安」）；LIG「使う色は3〜4色程度に絞る」「一度使ったアイコンに別の意味を持たせない」（註：「囲いはシンプルに」原意是別把已有框線的元素再框一次）；SoftBank「覚えるのは「囲み」「矢印」「人」の3つパーツだけ！」 |
| D | Kurzgesagt 1,200 小時／200 畫面 | ✅ | youtube.com/watch?v=uFk0mgljtns 逐字稿："On average, 200 panels need to be illustrated in Adobe Illustrator."、"at least 1,200 hours for a single Kurzgesagt video." |
| B | 1 Tufte 1983 | ✅ | archive.org 掃描本（tufte_visual_display_of_quantitative_information_low-res）OCR："But it is wrong to distort the data measures—the ink locating values of numbers—in order to make an editorial comment or fit a decorative scheme."；"Above all else show the data. Maximize the data-ink ratio. Erase non-data-ink." 與轉引一致 |
| B | 5 Borgo et al. 2012 | ✅（作者稿） | philpapers.org/archive/FLOAES-2.pdf（作者稿標題作 "Visual Metaphors"，TVCG 定稿改 "Embellishments"）。"visual metaphors can help participants better remember… can have a negative impact on the speed of visual search" |
| B | 29 Morais et al. 2021 | ✅ | firecrawl 取 dl.acm.org/doi/pdf/10.1145/3411764.3445637。"the anthropographic had, at best, a small effect on money allocation"；N=788 |
| B | 35 Jansen et al. 2013 | ✅ | firecrawl 取 dl.acm.org/doi/pdf/10.1145/2470654.2481359。"The efficiency of physical visualizations seems to stem from their ability to be touched and their perfect visual realism." |
| B | 44 流感疫苗 RCT 2025 | ✅ | pmc.ncbi.nlm.nih.gov/articles/PMC12351418/。47.5% vs 46.9%、aRR 1.02 [0.99–1.06] 正確；兒童事後分析：影片 58.4%（P<.001）、infographic 55.1% vs 54.5%（P=.04） |
| B | 46 Sundararajan & Adesope 2020 | ✅ | academia.edu/121191817（全文）。"Overall, including seductive detail results in lower learning performance (g = −0.33)"，k=68、N=7,521、95% CI [−0.48, −0.18]；"static seductive details resulted in moderate effects (g = −0.43)"。Noetel 轉引正確 |
| B | 49 Instr Sci 2023（Kienitz et al.） | ✅ | Europe PMC PMC10176302 全文。"Our results thus suggest diversion, and not disruption, to be the main process"。摘要 N=247，方法段最終樣本 N=248（原文自身不一致，筆記用 247 無誤） |
| B | 52 擬人化臉孔統合分析 2024 | ✅ | SpringerOpen PDF（firecrawl）。33 實驗／13 篇；SMD 0.28、0.31、0.46 正確 |
| B | 54 Lindner et al. 2020 | ✅ | sciencedirect.com/science/article/pii/S0959475219307054（OA 全文）。n=404；"DPs did not significantly impact students' performance… did not even affect item-solving satisfaction ratings" |
| B | 55 Scherer et al. 2023 | ✅ | link.springer.com PDF（firecrawl）。"positive effects of related pictures on knowledge acquisition (Experiment 1) and metacognitive monitoring (Experiment 2). In neither experiment, related pictures enhanced transfer performance or interest" |
| B | 57 AJET 2019 | ✅ | ajet.org.au/.../4577/1559。"a small detrimental effect on comprehension… Participants with lower inhibitory capacity were affected by irrelevant pictures" |
| C | Kim, Setlur, Agrawala 2021 | ✅ | arxiv.org/pdf/2101.08235。"when the caption describes a low-prominence chart feature, readers rely on the chart and report a higher-prominence feature as the takeaway" |
| A | S35 cividis 2018 | ✅ | journals.plos.org PDF 全文 |
| A | S36 Schoenlein et al. 2026 | ✅ | pmc.ncbi.nlm.nih.gov/articles/PMC12929228/。"we also found evidence for a new, 'saturated-is-more bias'" |
| A | Spence & Lewandowsky 1991 | ✅（數字措辭更正） | 作者上傳 PDF（classes.engineering.wustl.edu/cse557/readings/displaying-proportions，掃描，OCR）。"little to choose between the pie and the bar chart, with the former enjoying a slight advantage if the required judgement is a complicated one"。筆記「圓餅勝過長條」改為「僅複雜判斷時略勝」 |
| A | S19 Siegrist 1996 | 書目更正 | 實為 Behaviour & Information Technology 15(2)（dblp behaviourIT15、EBSCO ISSN 0144929X），不是 Behav Res Methods。全文結局見下方待補 |
| E1 | J4 Dong & Crisan 2025 | ✅ | arxiv.org/pdf/2504.05445。"ChartGemma… outperformed other open-source models and exhibited performance on par with significantly larger closed-source VLMs." |
| E2 | S8 OpenAI eval-skills | ✅ | 全文（curl 51k 字）。後段：`codex exec --json` 決定性檢查 → `--output-schema` rubric；"a small set of 10–20 prompts is enough"；要有 should_trigger=false 負對照 |
| E2 | S10 Cursor rules | ✅ | 全文。"Start simple. Add rules only when you notice Agent making the same mistake repeatedly." |
| E2 | S15 Draco 2018 | ✅ | osf.io/3eg9c（OSF 預印本）。hard／soft constraints＋ASP 正確 |
| E2 | S24 Visualizationary | ✅ | arxiv.org/pdf/2409.13109v3。13 位設計師（6 新手、4 中階、3 專家）正確 |
| E2 | S25 Shao et al. 2025 | ✅ | arxiv.org/pdf/2505.06702。"simulation may only serve as complements and cannot replace user studies" |
| E2 | S26 Bavisitter | ✅ | idclab.skku.edu/assets/Bavisitter.pdf |
| E2 | S30 AutoPresent | ✅ | arxiv.org/pdf/2501.00912 全文。"the first iteration usually gives the biggest performance improvement" |
| B | 56 Morita et al. 2023 ACP | ⚪ | 共用鏈 1–6 無 OA。Unpaywall 列的 onlinelibrary.wiley.com/doi/pdfdirect/10.1002/acp.4128 實際回 HTML（curl 和 firecrawl file 都一樣）；firecrawl 抓 /doi/full/ 只拿到摘要＋參考文獻；Keenable 只找到 ifp.nyu.edu 的摘要轉貼和 Ovid（要登入）。摘要核對無誤："Experiment 3 demonstrated that the attention-grabbing decorative pictures did not hinder learning." |
| C | 31 Adesope & Nesbit 2012 | ⚪（正式版） | APA 付費，共用鏈找不到 OA，Ovid 全文要登入。讀到前身：SFU 博論全文 summit.sfu.ca/_flysystem/fedora/sfu_migrate/9947/etd5852.pdf："48 independent verbal redundancy effect sizes obtained from 32 research reports with a total of 3,192 participants… this effect was dependent on learners' prior knowledge, pacing of learning materials, and inclusion of animation or diagrams"。方向和筆記一致；2012 版的「57 個研究」只能以摘要為準 |
| A | S19 Siegrist 1996（B&IT） | ⚪ | T&F 付費；Keenable 只回 EBSCO openurl（要登入）、wikidata、dblp；OpenAlex／S2／Unpaywall 都沒有 OA。仍只用 S7、S13 的轉述 |
| A | S24 Grioui et al. 2025 VIS short | ⚪ | IEEE 付費；store.computer.org 的 CSDL 下載連結回的是 VIS 2025 目錄 PDF；HAL API 以標題搜尋 0 筆；puma.ub.uni-stuttgart.de 只有 bibtex；arXiv 沒有。維持用同一實驗的學士論文 S25 全文代替 |
| A | S39 Huang 2019 繁中手機字級 | ⚪ | Elsevier 付費；RG 只有 Request PDF；共用鏈沒有 OA |
| A | S40 簡中手機字級 2021 | ⚪ | OUP 付費；Keenable 找不到預印本；共用鏈沒有 OA |
| A | Eells 1926 | ✉️ | JASA 1926 在 JSTOR（要登入）；Keenable 只找到引用它的開放文章。仍經 S7 轉述 |
| B | 6 Li & Moacdieh 2014 HFES | ⚪ | SAGE 付費；Keenable 結果都是別篇；共用鏈沒有 OA |
| B | 19 Heat risk infographics 2026 | ⚪ | SAGE 付費；ASU／Arizona 典藏頁只有書目 |
| B | 24 Garcia-Retamero & Cokely 2017 | ⚪ | SAGE 付費；Keenable 找到 riskliteracy.org/files/Systematic%20Review.pdf，但 curl 兩次都連線逾時（HTTP 000）；Europe PMC 沒有 PMC 版 |
| B | 25 Pictographs SR 2021 | ⚪ | OUP 付費；Europe PMC isOpenAccess=N |
| B | 34 Vande Moere et al. 2012 | ⚪ | lirias2repo 的 PDF 只回 724 位元組 HTML；lirias 舊網址是 TVCG 年度索引；store.computer.org 回會議目錄；Europe PMC isOpenAccess=N |
| B | 36 Buljan et al. 2018 | ✉️ | Elsevier 付費；academia.edu/37435360 有全文 PDF，但要登入才能下載（firecrawl 回 ERR_CONNECTION_CLOSED，curl 回 5.8k 挑戰頁）；作者的克羅埃西亞文博論在 repozitorij.mefst.unist.hr，curl 回 HTML、firecrawl 失敗。摘要數字（171／99／64 人、知識無差異、偏好 infographic）和 PubMed 一致 |
| B | 37 Ibrahim et al. 2017 | ⚪ | Ann Surg 付費；Keenable 只回 PubMed 和作者的 Visual Abstract Primer。維持「不引用數字」 |
| B | 40 Health Commun scoping 2024 | ⚪ | T&F 付費；Europe PMC isOpenAccess=N |
| B | 41 Health Commun scoping 2025 | ⚪ | T&F 付費；tandfonline /doi/pdf/ 用 firecrawl file 抓回 HTML；Europe PMC isOpenAccess=N |
| B | 45 Rey 2012 | ⚪ | Elsevier 付費；RG 只有 Request PDF。仍用 ERIC 摘要＋Noetel 2021 轉引 |
| B | 48 Wang et al. 2026 | ⚪ | Springer 付費（link.springer.com/content/pdf/… 用 firecrawl file 抓回 HTML）；RG 只有書目頁 |
| B | 59 Fisher et al. 2014 | ⚪ | SAGE 付費；Keenable 只回 PubMed 和 RG Request 頁；找不到作者頁 PDF |
| B | 62 Knobloch et al. 2003 | ⚪ | SAGE 付費；Keenable 只回作者 CV 和別篇 |
| C | 11 Chun 2020 | ⚪ | T&F 付費；OpenAlex 標 closed；Keenable 只回 Hofstra 教師頁 |
| C | 12 Milroy & Poulton 1979 | ⚪ | IEEE 付費，沒有典藏版 |
| C | 13 Schroeder & Cenkci 2018（DOI 10.1007/s10648-018-9435-9） | ⚪ | Springer 付費（firecrawl file 抓回 HTML）；RG Request PDF；ProQuest openview 只有預覽。仍以 TUM Clearinghouse 的二手摘要為準 |
| C | 27 Schneider et al. 2018 | ⚪ | Elsevier 付費；作者在 RG 貼的 authors.elsevier.com 分享連結已過期。摘要數字（103 篇、N=12,201、retention g=0.53、transfer g=0.33）經 learntechlib 和 RG 摘要再次確認 |
| C | 28 Richter et al. 2016 | ⚪ | Elsevier 付費；Keenable 只回 psycharchives 上的別篇 |
| C | 29 Alpizar et al. 2020 | ⚪ | Springer 付費；WSU REX 只有書目；ProQuest 只有預覽 |
| C | 35 Höffler & Leutner 2007 | ✉️ | Elsevier 付費；academia.edu/8873433 有上傳，但全文要登入（Groundlane web_fetch 只拿到摘要，Playwright 回挑戰頁）。摘要數字 d=0.37 [0.25, 0.49]、0.40、0.76、1.06 經 academia 和 Leuphana 典藏頁再次確認 |
| C | 44 VR 長者漢字 2024 | ⚪ | T&F 付費；Keenable 找到的 SJTU PDF 是無關的基金年報 |
| C | 45 暗色模式 HCII 2023 | ⚪ | Springer 付費；RG Request PDF |
| C | 46 文化大學碩論 2010 | ⚪ | 機構典藏只給摘要；Keenable 回的是 NYCU、NTU 的其他論文 |
| D | S15 Cairo, The Truthful Art | ✉️ | 書；O'Reilly／Pearson 全文要登入，樣章只有目錄 |
| D | S19 Munzner VAD 書 | ✉️ | 書；CRC 付費。本段引用的內容已由投影片（✅）涵蓋 |
| D | S34 Figl et al. 2024 | ⚪ | Elsevier 付費；SSRN 預印本 papers.ssrn.com 對 curl 回 Cloudflare 挑戰，Delivery.cfm 連線逾時 |
| D | Levie & Lentz 1982 | ⚪ | Springer 付費；ERIC、LearnTechLib 只有摘要。注意：ERIC 摘要寫「55 experiments」，筆記經 S38 轉述寫「46 個實驗中 45 個」，可能是不同層次的計數；沒讀到原文，無法判斷，保留轉述並標明 |

## 統計
- ✅ 讀過全文：26 個來源（24 列；含作者稿、博論章節版、OCR 掃描本）
- ⚪ 整條管道試完仍無公開全文：29 項（含 Adesope & Nesbit 2012 正式版，已讀前身博論）
- ✉️ 只在登入區：5 項（Eells／JSTOR、Buljan 與 Höffler & Leutner／academia 要登入、Cairo 與 Munzner 書）
- 書目更正：Siegrist 1996 的期刊名（Behaviour & Information Technology，不是 Behav Res Methods）
- 被全文修正的數字：Ajani 2021 的 Est=0.13、p=0.81 對錯比較項（結論不變）；Spence & Lewandowsky 1991「圓餅勝過長條」改成「只有複雜判斷時略勝」。其餘核對過的數字都正確

## toolDegradation
firecrawl 每日額度中途用完；額度恢復後三次 scrape 都在約 950 秒後逾時。Groundlane 直接 HTTP 回 401（要 OAuth）。ACM、Springer、Wiley、academia 對 curl、jina、Playwright 都回機器人挑戰頁。riskliteracy.org、SSRN 連線逾時。

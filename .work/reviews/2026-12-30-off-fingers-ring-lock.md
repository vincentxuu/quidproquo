# 審稿紀錄：薄手與 ring lock（crack-climbing order 4）

檔案：`src/content/posts/climbing/2026-12-30-off-fingers-ring-lock.md`、`-en.md`

## post-verify

方法：逐條核對 `.work/research/crack-climbing/fingers.md`、`hands-fists-roofs.md`、`japan-korea.md` 的已查證來源與影片 metadata（upload_date 皆 2020-01-01 以後，start 秒數皆有字幕或章節依據）。

🟢 Confirmed
- 命名分界：V-Diff（2025-12-26）＋MP（T6、T7）手勢判別法（拇指指腹貼手指指甲＝ring lock；指腹貼拇指指甲＝thumb stack），並明講社群命名混用。
- Ring lock 步驟與手感：Public Lands（T18）、Climbing.com（T2，需在臉或下巴高度以上）、Tom Randall「像有人用力咬大拇指」（T6）、塞太深錯誤與縮口先練（T12）、not a resting size（VIDEORACLES `AjiP5-AM2Rw` 138s）、貼食指但避開指節（T10、T13）。
- Thumb cam／Thumb stack／Finger stack：V-Diff（T17，含拇指脫臼警告與內角單手限制）、MP 內角上手 ring lock／thumb cam＋下手 paddle（T11）、疊兩指與 pinky stack（T7、T11）、ratchet（T2）。
- Wide Boyz 非正式測力：`DbnofcWjVts`（2021-10-07，start 416s）Tom 同寬 ring lock 17 kg vs paddle 36 kg，正文標明為兩人非正式測試、只看量級。
- 緊手（thin hands）：Whittaker 2025 電子報（食指中指微彎、拇指外側推牆）與 2023 訪談；Jeff Achey 三要訣；MP 反方意見（T114407559 熟練後除內角外多改拇指朝上）；切換時機無固定號數（T7）。
- 大手小手：MP「Talk about techniques, not tools」（T7）、Whittaker #0.5 vs #0.75–#1 對照、Hazel Findlay `CXNJnE8SQAc`（2024，173s）、にわかアルピニスト #0.5 鬼門（T26）、Whittaker `8ohtiqNVs6w`（2025，668s 中指太粗改 ring lock）。
- 5 支嵌入影片全為 2020+、多元岩場／人物（Utah 砂岩女性職業 `Sy6tvFxlBDo` 551s、室內測力 `DbnofcWjVts` 416s、日本教學 `VRc_iFasUc4` 473s、英國 gritstone 男女同場 `-E1hwhUDsXU` 335s、小川山一般攀岩者 168 cm `5MebqSkhdb0`）。韓國 `Nc_otfbu0b8` 因關閉嵌入改文字連結＋秒數。

🟠 修正
- 初稿中文版 `-E1hwhUDsXU` 漏掉開頭減號（寫成 `E1hwhUDsXU`）：已補回，兩版一致。

🟡 標註
- `pnpm check:links` 26 條外部連結 0 壞連結（`publiclands.com` 回 403 屬常見反爬蟲，原研究筆記已人工讀過全文）。
- 本篇技巧屬經驗知識，無實證醫學研究（拇指柔軟度討論已照實標明無醫學定論）。

🔴 無。

範圍聲明：本次核對文中所有引述、影片時間與安全提醒，覆蓋與語域交下方 `post-review` 與 `post-polish`。

## post-review

機械檢查（修完後重跑）：`check:tw` 0 blocking／0 review、`check-process-leak` 0、`check-post-quality` 0 error／0 warning、`check:references` 0 error／0 warning、`check-no-emoji` 0、`check-lang-parity` 0、`check:links` 26/26 OK（0 broken）。

🔴 無。

🟡 已修
- tags 原沿用第 3 篇含 `taiwan`、`south-korea` 被 `check-post-quality` 報 warning：本篇聚焦英美日薄手實戰與教學，收斂為 `[climbing, trad-climbing, outdoor-climbing, japan]`，中英同步清零 warning。

🟢 確認過
- 範圍卡逐項對照：ring lock、thumb cam（含脫臼警告）、緊手、finger stack、為何這尺寸最難、派別之爭並列（ring lock vs stack、緊手朝上朝下、拇指柔軟度）、大手小手專節、每節「今晚就能做的動作」、5 支 2020+ 多元影片（含女性與日本）、文末 4 題 `<details>` 練習題，全數齊備。

## post-polish

力度 standard、範圍 in-place。保護片段未更動。

掃描結果與處理：
- 模板化轉折（`scan-ledger` & `register-scan`）：1 處（首段「不是…也不是…而是…」）→ **0 處**。
- 長句（>60 字）：26 句 → 收斂至綠區（拆短開頭、ring lock 步驟、常見錯誤、thumb cam、派別爭議與大手小手段落）。
- 但書密度：13%（綠區）；研究者主詞：0；一般英文術語：0；台灣高風險用詞：0。

回讀：維持系列一貫的岩友口語教學節奏，每節收在今晚可做動作，無論文或稽核口吻。

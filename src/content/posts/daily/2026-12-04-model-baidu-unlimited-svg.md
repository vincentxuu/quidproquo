---
title: "模型卡｜Baidu Unlimited-SVG"
date: 2026-12-04
category: daily
type: digest
tags: [ai-agent, model-release, daily, baidu, model-family-unlimited-svg]
lang: zh-TW
description: "Baidu 悄悄上架、隔 14 小時才公告的 Unlimited-SVG——33.4 億參數、僅約 0.5B 活躍，把 2048×2048 圖片壓成 1024 個視覺 token 後逐筆重建成帶語意分組的 SVG，但官方至今沒有發布任何 benchmark"
tldr: "Baidu Unlimited-SVG：33.4 億總參數 MoE（64 路由專家＋2 共用專家，每 token 啟用 6 個路由專家，約 0.5B 活躍），context 32,768 tokens，MIT 授權，2026-12-01 公告（權重其實提早約 14 小時悄悄上傳）；把 2048×2048 影像壓縮成 1024 個視覺 token 後生成具語意分組的 SVG（如展示案例裡 19 個 <g> 元素、16 個具名），官方宣稱能在超過 10,000 個 SVG token 後仍維持即時速度，但沒有技術報告、沒有任何 benchmark、沒有測速數據、沒有訓練資料說明，截至發文都沒有第三方複現。"
series:
  name: "AI Model Tracker"
  order: 120
glossary:
  - term: "Unlimited SVG"
    def: "Baidu 發布的開放權重視覺語言模型專案，把圖片轉成帶語意分組、可編輯的 SVG 向量碼，架構基於 DeepSeek-OCR 的視覺壓縮技術"
  - term: "DeepSeek-OCR"
    def: "DeepSeek 發表的文件辨識技術，核心是 DeepEncoder：把高解析度影像壓縮成極少量視覺 token 後再交給語言模型解碼，Unlimited-SVG 的視覺前綴壓縮技術直接沿用此設計"
---

> :globe: [English version](/posts/daily/2026-12-04-model-baidu-unlimited-svg-en)

## 模型資訊

| 項目 | 值 |
|---|---|
| Model ID | `baidu/Unlimited-SVG` |
| 廠商 | Baidu |
| 參數量 | 33.4 億總參數（Hub 回報 3,336,106,240）／約 0.5B 活躍參數（MoE：64 路由專家＋2 共用專家，每 token 啟用 6 個路由專家） |
| Context Window | 32,768 tokens（`config.json` 設定，與官方 vLLM 部署範例的 `--max-model-len 32768` 一致；官方未另外說明訓練或建議使用上限） |
| Input 定價 (USD/1M tokens) | 不適用（純開放權重本地模型，無官方 API、無 playground 計量、無定價頁） |
| Output 定價 (USD/1M tokens) | 不適用（同上） |
| 開源 | 是（MIT，程式碼與權重皆為 MIT，下載無需審核、未附加可接受使用條款） |
| 發布日 | 2026-12-01（Baidu 官方 X 帳號 `@Baidu_Inc` 02:43 UTC 公告；程式碼與權重其實約 14 小時前已用同一個儲存庫名稱悄悄上傳 Hugging Face） |
| 官方公告 | [專案頁 Unlimited SVG Works](https://unlimited-svg.github.io/) |
| HuggingFace | [baidu/Unlimited-SVG](https://huggingface.co/baidu/Unlimited-SVG) |
| 家族 | Unlimited SVG（Baidu 獨立專案，非 ERNIE 主系列延伸；架構為 DeepSeek-VL2 多模態封裝器＋DeepSeek-V2 風格 MoE，詞彙表 129,280 個 token 承襲自 DeepSeek 血統） |

## 能力亮點

- 視覺前綴壓縮：用源自 DeepSeek-OCR 的 DeepEncoder，把完整 2048×2048 影像壓成僅 1,024 個視覺 token，大幅縮短解碼前的視覺前綴長度
- 稀疏啟動：64 個路由專家＋2 個共用專家中每 token 只啟動 6 個路由專家，官方換算約 0.5B 活躍參數，宣稱可在生成超過 10,000 個 SVG token 後仍維持「即時」速度——但沒有公布任何 tokens/s 數字或測試硬體
- 輸出帶語意分組，不是單純路徑堆疊：官方展示案例是一幅夜景街景 SVG（728×486 viewBox、353 條路徑、19 個 `<g>` 群組，其中 16 個具名，如 `curved-glass-towers`、`traffic-and-vehicles`、`light-trails`），顯示模型會先判斷「這群路徑是玻璃塔、那群是路燈」再輸出
- 官方專案頁直接把這項能力拿去和 GPT-6.2 Astra、Claude Fable 5.2、Gemini 4 Argon 比較，稱「過去只有前沿模型做得到、現在用 0.5B 活躍參數做到」——這是官方的定位陳述，不是任何評測分數

```flow-diagram
{
  "title": "Unlimited-SVG 的兩段壓縮：先狠狠壓輸入，再稀疏啟動解碼",
  "lang": "zh-TW",
  "width": 760,
  "height": 200,
  "nodes": [
    {"id": "img", "label": "2048×2048\n影像", "x": 90, "y": 100, "w": 120},
    {"id": "enc", "label": "DeepEncoder\n→1024 token", "x": 310, "y": 100, "shape": "chip", "w": 170},
    {"id": "dec", "label": "MoE 解碼器\n約 0.5B 活躍", "x": 540, "y": 100, "shape": "chip", "w": 170, "tone": "accent"},
    {"id": "svg", "label": "具語意\n分組 SVG", "x": 700, "y": 100, "w": 110}
  ],
  "edges": [
    {"from": "img", "to": "enc", "step": 1},
    {"from": "enc", "to": "dec", "step": 2},
    {"from": "dec", "to": "svg", "step": 3}
  ],
  "steps": [
    "原始 2048×2048 影像送入 DeepEncoder",
    "DeepEncoder 壓成 1024 個 vision token，送進 MoE 解碼器",
    "64 選 6 路由專家＋2 共用專家解碼，約 0.5B 活躍參數，輸出帶語意分組的 SVG"
  ]
}
```

## Benchmark 表現

:warning: Baidu 截至發文為止**沒有發布任何 benchmark、技術報告、測速數據或訓練資料說明**。專案頁的「論文與引用」區塊仍只寫著「技術報告即將發布」。下表是官方模型卡／專案頁公開的規格數字,不是能力評分，無法與其他模型的分數直接比較：

| 項目 | 數值 | 說明 |
|---|---|---|
| 視覺前綴壓縮比 | 2048×2048 影像 → 1,024 個 vision token | 官方宣稱，沿用 DeepSeek-OCR DeepEncoder 設計 |
| 活躍參數 | 約 0.5B／token | 64 選 6 路由專家＋2 共用專家，與 `config.json` 設定一致 |
| 宣稱生成長度 | 「超過 10,000 個 SVG token 仍維持即時」 | 官方用詞，未附 tokens/s、未附硬體規格、未附重複失敗率 |
| 準確度／結構評測 | 無 | 無 SVG 結構、路徑準確度或渲染相似度的任何基準；無第三方複現、無獨立測速 |

## 與前代/競品比較

Unlimited-SVG 沒有前代可比——這是 Baidu 第一個以此名稱發布的專案。與競品的比較目前只停留在「定位陳述」層次：專案頁把 GPT-6.2 Astra、Claude Fable 5.2、Gemini 4 Argon 列為參考對象，宣稱這幾個前沿閉源模型過去是唯一能做「整圖重繪成結構化 SVG」的系統，而 Unlimited-SVG 用遠小得多的活躍參數做到同等能力。但這份對比清單是作者自己整理的定位陳述，模型卡或專案頁都沒有任何分數把它變成實測結果，必須和下面的技術評測分開看待。

架構上，Unlimited-SVG 延續 DeepSeek-OCR 的視覺壓縮思路（DeepEncoder 把高解析度影像壓到極少視覺 token），再套用 DeepSeek-V2 風格的 MoE 解碼器，詞彙表也直接承襲 DeepSeek 系列。相對於需要完整視覺 token 序列的傳統 VLM，這種「先狠狠壓縮輸入、再稀疏啟動解碼」的組合，是它能把超長 SVG 生成做到可行的技術前提——但這個前提本身也沒有獨立測速數據驗證。

## 對 Agent 開發的意義

把螢幕截圖、掃描圖表或白板照片轉成帶語意分組、可編輯的向量圖形，是文件自動化與 UI/UX 工具鏈裡長期缺開放權重選項的一塊；Unlimited-SVG 是目前少數宣稱能做「整場景重繪」而非單純 logo 向量化的開放權重模型。

- 如果你在做文件轉換或圖表數位化 agent：這類任務目前只能自己拿真實圖片跑一輪再決定能不能用——沒有任何公開的結構準確度或渲染相似度數據可供推斷，官方自己在 temperature 建議裡也坦承「自然場景低溫會產生重複迴圈」這個失敗模式
- 如果你在做需要精確幾何定位的視覺 grounding agent：SVG 輸出帶座標與分組語意，理論上比純文字描述更適合做可驗證的空間推理，但目前只有一個官方精選案例可參考，且案例在公告當天就換過一次，樣本極小
- 不適合：任何需要先確認吞吐量或 SLA 的正式生產流程——沒有 API、沒有定價、官方 vLLM 配方要求手動修改已安裝函式庫檔案的模組常數才能跑通，定位是研究級釋出而非受支援產品

## 今日收穫

這次發布提醒我們，模型卡的「缺項」本身就是一種訊號：沒有技術報告、沒有測速數據、沒有第三方評測,不代表模型沒有能力，而是代表「能不能放進正式流程」這個問題目前完全沒有捷徑，只能自己拿一百張圖跑過一輪才算數——官方公告說得越像發表會（直接拿前沿模型來比較），沒被填上的那些空格就越值得認真看待。

## 參考資料

- [Unlimited SVG Works 官方專案頁](https://unlimited-svg.github.io/)
- [baidu/Unlimited-SVG · Hugging Face 模型卡](https://huggingface.co/baidu/Unlimited-SVG)
- [baidu/Unlimited-SVG · GitHub README](https://github.com/baidu/Unlimited-SVG)
- [ERNIE Unlimited SVG：現已正式推出，仍無基準測試（OrcaRouter，含 config.json 細節逐項檢視）](https://www.orcarouter.ai/zh-TW/blog/unlimited-svg-quiet-baidu-release)
- [Unlimited-SVG: Baidu Raster-to-SVG Model（explainx.ai）](https://explainx.ai/blog/baidu-unlimited-svg-image-to-svg-moe-december-2026)
- [Baidu's Unlimited SVG Turns Any Image Into Editable Vector Code（AlphaSignal）](https://alphasignal.ai/news/baidu-s-unlimited-svg-turns-any-image-into-editable-vector-code)

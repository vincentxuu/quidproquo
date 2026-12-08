// 導讀文章底部的「複習」：閃卡與選擇題。
// 題目由 Gemini Notebook（NotebookLM）讀該篇導讀後生成，逐題對照導讀修過才收進來；
// 來源只用本站導讀，不用課堂錄影，避免把第三方課程內容搬上公開網站。
// 由 src/pages/posts/[...slug].astro 依 post id 查 reviewByPost，有資料的文章才顯示。

import cs329zL01 from './stanford-cs329z/lecture-01.json';

export interface ReviewCard {
  /** 正面：問題或名詞 */
  front: string;
  /** 背面：答案，可用 **粗體** */
  back: string;
}

export interface ReviewOption {
  text: string;
  /** 選了這個選項後顯示的解析 */
  why: string;
}

export interface ReviewQuestion {
  q: string;
  options: ReviewOption[];
  /** 正確選項的索引（從 0 開始） */
  answer: number;
  /** 作答前可展開的提示 */
  hint?: string;
}

export interface ReviewItem {
  /** 對應 src/content/posts 的 post id */
  post: string;
  cards: ReviewCard[];
  quiz: ReviewQuestion[];
}

// 每篇一個 JSON：src/data/review/<系列>/<篇>.json
export const reviewItems: ReviewItem[] = [cs329zL01];

export const reviewByPost: ReadonlyMap<string, ReviewItem> = new Map(
  reviewItems.map((item) => [item.post, item]),
);

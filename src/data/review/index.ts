// 導讀文章底部的「複習」：閃卡與選擇題。
// 題目由 Gemini Notebook（NotebookLM）讀該篇導讀後生成，逐題對照導讀修過才收進來；
// 來源只用本站導讀，不用課堂錄影，避免把第三方課程內容搬上公開網站。
// 由 src/pages/posts/[...slug].astro 依 post id 查 reviewByPost，有資料的文章才顯示。

import cs329zL01 from './stanford-cs329z/lecture-01.json';
import cs329zL02 from './stanford-cs329z/lecture-02.json';
import cs329zL03 from './stanford-cs329z/lecture-03.json';
import cs329zL04 from './stanford-cs329z/lecture-04.json';
import cs329zL05 from './stanford-cs329z/lecture-05.json';
import cs329zL06 from './stanford-cs329z/lecture-06.json';
import cs329zL07 from './stanford-cs329z/lecture-07.json';
import cs329zL08 from './stanford-cs329z/lecture-08.json';
import cs329zL09 from './stanford-cs329z/lecture-09.json';
import cs329zL10 from './stanford-cs329z/lecture-10.json';
import cs329zL11 from './stanford-cs329z/lecture-11.json';
import cs329zL12 from './stanford-cs329z/lecture-12.json';
import cs329zL13 from './stanford-cs329z/lecture-13.json';
import cs329zL14 from './stanford-cs329z/lecture-14.json';
import cs329zL15 from './stanford-cs329z/lecture-15.json';
import cs329zL16 from './stanford-cs329z/lecture-16.json';
import cs329zL17 from './stanford-cs329z/lecture-17.json';
import cs329zL18 from './stanford-cs329z/lecture-18.json';
import cs329zL19 from './stanford-cs329z/lecture-19.json';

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
export const reviewItems: ReviewItem[] = [
  cs329zL01,
  cs329zL02,
  cs329zL03,
  cs329zL04,
  cs329zL05,
  cs329zL06,
  cs329zL07,
  cs329zL08,
  cs329zL09,
  cs329zL10,
  cs329zL11,
  cs329zL12,
  cs329zL13,
  cs329zL14,
  cs329zL15,
  cs329zL16,
  cs329zL17,
  cs329zL18,
  cs329zL19,
];

export const reviewByPost: ReadonlyMap<string, ReviewItem> = new Map(
  reviewItems.map((item) => [item.post, item]),
);

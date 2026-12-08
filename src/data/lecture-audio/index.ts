// 導讀文章的「中文課程講解」：Gemini Notebook（NotebookLM）讀該堂課的公開錄影與官方投影片後，
// 生成的繁體中文長版語音講解（約 20–30 分鐘）。不是老師原音，內容可能有誤，元件會標明來源並附原始連結。
// 由 src/pages/posts/[...slug].astro 依 post id 查 lectureAudioByPost，有資料的文章才顯示。

export interface LectureAudioSource {
  label: string;
  url: string;
}

export interface LectureAudioItem {
  /** 對應 src/content/posts 的 post id */
  post: string;
  /** 例：「第 1 堂」 */
  lecture: string;
  audio: string;
  /** 例：「25:20」 */
  duration: string;
  /** 生成時用的來源：課堂錄影、投影片 */
  sources: LectureAudioSource[];
}

const cs329z = (n: number, post: string, duration: string, video: string, slides: boolean): LectureAudioItem => {
  const nn = String(n).padStart(2, '0');
  return {
    post: `ai/${post}`,
    lecture: `第 ${n} 堂`,
    audio: `/audio/lecture-zh/stanford-cs329z/lecture-${nn}.mp3`,
    duration,
    sources: [
      { label: '課堂錄影（Stanford Online）', url: `https://www.youtube.com/watch?v=${video}` },
      ...(slides ? [{ label: '官方投影片', url: `https://web.stanford.edu/class/cs329z/slides/lecture${nn}.pdf` }] : []),
    ],
  };
};

export const lectureAudioItems: LectureAudioItem[] = [
  cs329z(1, '2026-09-09-stanford-cs329z-lecture-01-compound-ai-systems', '25:20', 'DGI4vucR71w', true),
  cs329z(2, '2026-09-10-stanford-cs329z-lecture-02-llms-for-builders', '22:29', 'Vr1NzH8bT44', true),
  cs329z(3, '2026-09-10-stanford-cs329z-lecture-03-rag', '26:59', 'psLc-46GqY0', true),
  cs329z(4, '2026-09-10-stanford-cs329z-lecture-04-tool-use', '22:12', 's0S38lz6O7M', true),
  cs329z(5, '2026-09-10-stanford-cs329z-lecture-05-frameworks', '20:58', 'q0Q-Hy8TTps', true),
];

export const lectureAudioByPost: ReadonlyMap<string, LectureAudioItem> = new Map(
  lectureAudioItems.map((item) => [item.post, item]),
);

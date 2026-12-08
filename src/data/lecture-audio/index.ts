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
  cs329z(6, '2026-09-10-stanford-cs329z-lecture-06-design-patterns', '26:47', 'JC_pLC5EX_w', true),
  cs329z(7, '2026-09-10-stanford-cs329z-lecture-07-memory', '23:28', 'qh5tP6PBZ6U', true),
  cs329z(8, '2026-09-10-stanford-cs329z-lecture-08-multi-agent', '19:52', 'TlX_ft_PQIM', true),
  cs329z(9, '2026-09-10-stanford-cs329z-lecture-09-optimization', '21:46', 'e_m99aR7_3Q', true),
  cs329z(10, '2026-09-10-stanford-cs329z-lecture-10-terminal-bench', '10:11', '7GW-9ug2nvw', true),
  cs329z(11, '2026-09-10-stanford-cs329z-lecture-11-data-for-agents', '19:23', 'HbgZFwWj4vY', true),
  cs329z(12, '2026-09-10-stanford-cs329z-lecture-12-data-selection', '21:49', 'y2cwbmOy12U', true),
  cs329z(13, '2026-09-10-stanford-cs329z-lecture-13-eval-benchmarks', '19:56', '_iVIugwpiUI', true),
  cs329z(14, '2026-09-10-stanford-cs329z-lecture-14-andrew-ng-fireside', '16:46', 'aDHf1r6ZZRA', false),
  cs329z(15, '2026-09-10-stanford-cs329z-lecture-15-llm-as-judge', '21:47', 'J61-q-mk9y0', true),
  cs329z(16, '2026-09-10-stanford-cs329z-lecture-16-swe-bench-guest', '18:19', 'heiGKFgvJvk', false),
  cs329z(17, '2026-09-10-stanford-cs329z-lecture-17-agent-safety', '26:17', 'svGRZtwuUs4', true),
  cs329z(18, '2026-09-10-stanford-cs329z-lecture-18-coding-agents', '17:13', 'kx6314HoVPI', true),
  cs329z(19, '2026-09-10-stanford-cs329z-lecture-19-proactive-agents', '25:39', 'qGPH0rxoBwE', true),
];

export const lectureAudioByPost: ReadonlyMap<string, LectureAudioItem> = new Map(
  lectureAudioItems.map((item) => [item.post, item]),
);

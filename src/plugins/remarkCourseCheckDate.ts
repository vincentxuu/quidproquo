import type { Root, RootContent, Text } from 'mdast';
import registry from '../../scripts/config/course-video-checks.json';

/**
 * Fills in the course-level video-source check date (Q-056).
 *
 * Course guide posts state when their video sources were last rechecked. That date used to be
 * typed into every post, so the ~40 courses checked on the same day expired on the same day and
 * each monthly recheck rewrote 800+ files. Now a post writes `{{course-check}}` in its
 * "課程影片來源 / Course video sources" section, and this plugin replaces it at build time with
 * the course's `checkedAt` from `scripts/config/course-video-checks.json`, looked up by the
 * post's frontmatter series name (zh-TW or en). Rechecking a course means editing one line.
 *
 * A post whose series is not in the registry renders a visible marker instead of a date;
 * `pnpm check:course-videos` fails on that case, so it never ships silently.
 */

export const COURSE_CHECK_PLACEHOLDER = '{{course-check}}';

type CourseEntry = { names: Record<string, string | null>; checkedAt: string };
type Registry = { courses: Record<string, CourseEntry> };

export function buildCourseCheckIndex(reg: Registry = registry as Registry): Map<string, string> {
  const index = new Map<string, string>();
  for (const entry of Object.values(reg.courses)) {
    for (const name of Object.values(entry.names)) if (name) index.set(name, entry.checkedAt);
  }
  return index;
}

type FileLike = { data?: { astro?: { frontmatter?: Record<string, unknown> } } };

function seriesName(file: FileLike): string | undefined {
  const series = file?.data?.astro?.frontmatter?.series;
  if (typeof series === 'string') return series;
  if (series && typeof series === 'object' && typeof (series as { name?: unknown }).name === 'string') {
    return (series as { name: string }).name;
  }
  return undefined;
}

function replaceIn(node: Root | RootContent, value: string): void {
  if (node.type === 'text') {
    const text = node as Text;
    if (text.value.includes(COURSE_CHECK_PLACEHOLDER)) text.value = text.value.split(COURSE_CHECK_PLACEHOLDER).join(value);
    return;
  }
  if ('children' in node) for (const child of node.children as RootContent[]) replaceIn(child, value);
}

// unified calls attachers with plugin options (undefined here), so a non-Map argument falls back to the real registry.
export function remarkCourseCheckDate(index?: Map<string, string>) {
  const lookup = index instanceof Map ? index : buildCourseCheckIndex();
  return function (tree: Root, file: FileLike) {
    const name = seriesName(file);
    const date = name ? lookup.get(name) : undefined;
    const lang = file?.data?.astro?.frontmatter?.lang;
    const value = date ?? (lang === 'en' ? '(course not registered)' : '（課程未登錄）');
    replaceIn(tree, value);
  };
}

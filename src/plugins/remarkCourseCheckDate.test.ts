import type { Paragraph, Root } from 'mdast';
import { describe, expect, it } from 'vitest';
import { buildCourseCheckIndex, COURSE_CHECK_PLACEHOLDER, remarkCourseCheckDate } from './remarkCourseCheckDate';

const reg = {
  courses: {
    'stanford-cs103': { names: { 'zh-TW': 'Stanford CS103 導讀', en: 'Reading Stanford CS103' }, checkedAt: '2026-12-06' },
  },
};
const index = buildCourseCheckIndex(reg);

function run(value: string, frontmatter: Record<string, unknown>, idx: Map<string, string> | undefined = index): string {
  const tree: Root = { type: 'root', children: [{ type: 'paragraph', children: [{ type: 'text', value }] }] };
  remarkCourseCheckDate(idx)(tree, { data: { astro: { frontmatter } } });
  return ((tree.children[0] as Paragraph).children[0] as { value: string }).value;
}

describe('remarkCourseCheckDate', () => {
  it('replaces the placeholder with the course date, looked up by zh-TW or en series name', () => {
    expect(run(`查核日期：${COURSE_CHECK_PLACEHOLDER}。`, { series: { name: 'Stanford CS103 導讀', order: 3 } })).toBe('查核日期：2026-12-06。');
    expect(run(`Checked: ${COURSE_CHECK_PLACEHOLDER}.`, { lang: 'en', series: { name: 'Reading Stanford CS103' } })).toBe('Checked: 2026-12-06.');
  });

  it('renders a visible marker when the series is not registered', () => {
    expect(run(`查核日期：${COURSE_CHECK_PLACEHOLDER}。`, { series: { name: '別的系列' } })).toBe('查核日期：（課程未登錄）。');
    expect(run(`Checked: ${COURSE_CHECK_PLACEHOLDER}.`, { lang: 'en' })).toBe('Checked: (course not registered).');
  });

  it('leaves text without the placeholder untouched', () => {
    expect(run('查核日期：2026-10-10。', { series: { name: 'Stanford CS103 導讀' } })).toBe('查核日期：2026-10-10。');
  });

  it('falls back to the real registry when unified passes no options', () => {
    const real = buildCourseCheckIndex();
    expect(real.get('Stanford CS103 導讀')).toMatch(/^\d{4}-\d{2}-\d{2}$/);
    expect(real.get('Reading Stanford CS103')).toBe(real.get('Stanford CS103 導讀'));
    expect(run(`查核日期：${COURSE_CHECK_PLACEHOLDER}。`, { series: { name: 'Stanford CS103 導讀' } }, undefined)).toBe(`查核日期：${real.get('Stanford CS103 導讀')}。`);
  });
});

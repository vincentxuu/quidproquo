import assert from 'node:assert/strict';
import test from 'node:test';
import { extractPublishedDate, judge, toTaipeiDate } from './source-dates.mjs';

test('toTaipeiDate converts zoned timestamps to Taipei and keeps plain dates', () => {
  assert.equal(toTaipeiDate('2026-12-05'), '2026-12-05');
  assert.equal(toTaipeiDate('2026-12-05T20:00:00Z'), '2026-12-06');
  assert.equal(toTaipeiDate('2026-12-05T20:00:00-05:00'), '2026-12-06');
  assert.equal(toTaipeiDate('2026-12-05T20:00:00'), '2026-12-05');
  assert.equal(toTaipeiDate('Fri, 04 Dec 2026 10:00:00 GMT'), '2026-12-04');
  assert.equal(toTaipeiDate('nonsense'), '');
});

test('extractPublishedDate prefers JSON-LD, then meta, then <time>', () => {
  const ld = '<script type="application/ld+json">{"@graph":[{"@type":"NewsArticle","datePublished":"2026-12-01T02:00:00Z"}]}</script><meta property="article:published_time" content="2026-11-01T00:00:00Z">';
  assert.deepEqual(extractPublishedDate(ld), { date: '2026-12-01', via: 'json-ld' });
  const meta = '<meta content="2026-12-03T09:00:00+00:00" property="article:published_time"><time datetime="2025-01-01">x</time>';
  assert.deepEqual(extractPublishedDate(meta), { date: '2026-12-03', via: 'meta:article:published_time' });
  assert.deepEqual(extractPublishedDate('<p>Posted <time datetime="2026-12-02">Dec 2</time></p>'), { date: '2026-12-02', via: 'time' });
  assert.deepEqual(extractPublishedDate('<p>no date</p>'), { date: '', via: '' });
});

test('judge flags mismatch beyond one day, stale beyond seven days, and missing dates', () => {
  const s = { publishedDate: '2026-12-05' };
  assert.equal(judge(s, '2026-12-06', { date: '2026-12-04', via: 'time' }).status, 'ok');
  assert.equal(judge(s, '2026-12-06', { date: '2026-12-02', via: 'time' }).status, 'mismatch');
  assert.equal(judge(s, '2026-12-06', { date: '2026-11-20', via: 'time' }).status, 'stale');
  assert.equal(judge(s, '2026-12-06', { date: '', via: '' }).status, 'not-found');
  assert.equal(judge(s, '2026-12-06', { error: 'HTTP 403' }).status, 'fetch-failed');
});

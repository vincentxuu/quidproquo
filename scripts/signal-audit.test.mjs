import assert from 'node:assert/strict';
import test from 'node:test';
import { daysEnding, sampleSignals, scoreResult, validateResult } from './signal-audit.mjs';

const pool = [...Array(40)].map((_, i) => ({ key: `2026-12-0${(i % 7) + 1}/sig-${i}` }));

test('sampleSignals is deterministic per seed and without duplicates', () => {
  const a = sampleSignals(pool, 10, '2026-12-10');
  const b = sampleSignals(pool, 10, '2026-12-10');
  assert.deepEqual(a, b);
  assert.equal(new Set(a.map(x => x.key)).size, 10);
  assert.notDeepEqual(a, sampleSignals(pool, 10, '2026-12-17'));
  assert.equal(sampleSignals(pool.slice(0, 3), 10, 'x').length, 3);
});

test('daysEnding returns the window ending on end', () => {
  assert.deepEqual(daysEnding('2026-12-03', 3), ['2026-12-01', '2026-12-02', '2026-12-03']);
});

const sample = { items: [{ key: 'a' }, { key: 'b' }, { key: 'c' }] };

test('validateResult requires every sampled key, legal verdicts, evidence and notes', () => {
  const ok = { items: [
    { key: 'a', verdict: 'correct', primarySource: true, evidenceUrl: 'https://openai.com/x' },
    { key: 'b', verdict: 'wrong-date', primarySource: false, evidenceUrl: 'https://x.com', note: '官方 12/01，signal 寫 12/04' },
    { key: 'c', verdict: 'unverifiable', primarySource: false, note: '找不到官方公告' },
  ] };
  assert.deepEqual(validateResult(sample, ok), []);
  const bad = { items: [
    { key: 'a', verdict: 'ok', primarySource: true, evidenceUrl: 'https://a' },
    { key: 'b', verdict: 'stale', primarySource: true, evidenceUrl: '' },
    { key: 'z', verdict: 'correct', primarySource: 'yes', evidenceUrl: 'https://a' },
  ] };
  const p = validateResult(sample, bad);
  assert.ok(p.some(x => x.includes('缺少 c')));
  assert.ok(p.some(x => x.includes('verdict 不合法')));
  assert.ok(p.some(x => x.includes('b 缺 evidenceUrl')));
  assert.ok(p.some(x => x.includes('b 判定為 stale 但沒寫 note')));
  assert.ok(p.some(x => x.includes('z 不在抽樣名單')));
  assert.ok(p.some(x => x.includes('z 缺 primarySource')));
});

test('scoreResult excludes unverifiable from the error-rate denominator', () => {
  const s = scoreResult({ items: [
    { verdict: 'correct', primarySource: true }, { verdict: 'overstated', primarySource: false },
    { verdict: 'unverifiable', primarySource: false }, { verdict: 'correct', primarySource: true },
  ] });
  assert.equal(s.verifiable, 3);
  assert.equal(s.errors, 1);
  assert.equal(Math.round(s.errorRate * 100), 33);
  assert.equal(s.nonPrimary, 2);
});

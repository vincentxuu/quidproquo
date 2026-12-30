import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildMatrix,
  buildRequestBody,
  formatMarkdownTable,
  parseArgs,
  parseSseBlock,
} from './eval-agent-lab.mjs';

test('parseArgs parses frameworks, providers, model, and flags', () => {
  const opts = parseArgs([
    '--frameworks', 'native,ai-sdk,mastra',
    '--providers', 'gemini,opencode-go',
    '--model', 'glm-5.3',
    '--query', 'test question',
    '--dry-run',
  ]);
  assert.deepEqual(opts.frameworks, ['native', 'ai-sdk', 'mastra']);
  assert.deepEqual(opts.providers, ['gemini', 'opencode-go']);
  assert.equal(opts.model, 'glm-5.3');
  assert.equal(opts.query, 'test question');
  assert.equal(opts.allowFallback, false);
  assert.equal(opts.dryRun, true);
});

test('buildMatrix expands queries x providers x frameworks and locks fallback by default', () => {
  const jobs = buildMatrix(
    { frameworks: ['native', 'ai-sdk'], providers: ['gemini', 'openai'], model: '', allowFallback: false },
    ['q1'],
  );
  assert.equal(jobs.length, 4);
  assert.deepEqual(jobs.map(j => `${j.provider}:${j.framework}`), [
    'gemini:native',
    'gemini:ai-sdk',
    'openai:native',
    'openai:ai-sdk',
  ]);
  assert.equal(jobs[0].disableFallback, true);
});

test('buildRequestBody sets bypass cache and optional overrides', () => {
  const body = buildRequestBody({
    query: 'hello',
    provider: 'opencode-go',
    framework: 'native',
    model: 'glm-5.3',
    disableFallback: true,
  });
  assert.equal(body.pipelineEngine, 'agent');
  assert.equal(body.agentFramework, 'native');
  assert.equal(body.provider, 'opencode-go');
  assert.equal(body.model, 'glm-5.3');
  assert.equal(body.disableFallback, true);
  assert.equal(body.cacheMode, 'bypass');
});

test('parseSseBlock parses valid events and skips malformed JSON', () => {
  assert.deepEqual(parseSseBlock('event: done\ndata: {"cached":false}'), {
    type: 'done',
    data: { cached: false },
  });
  assert.equal(parseSseBlock('event: token\ndata: {bad'), null);
});

test('formatMarkdownTable escapes pipes and renders metrics', () => {
  const table = formatMarkdownTable([
    {
      framework: 'native',
      provider: 'gemini',
      status: 'success',
      elapsedMs: 1200,
      text: 'A | B answer',
      usage: { input: 100, output: 50 },
      meta: { model: 'gemini/gemini-3.8-flash', isFallback: false, durationMs: 1150, turns: 2, toolCalls: 1, forcedFinish: false },
    },
  ]);
  assert.match(table, /\| Framework \| Provider \|/);
  assert.match(table, /gemini\/gemini-3\.8-flash/);
  assert.match(table, /1\.15s/);
  assert.match(table, /100\/50/);
  assert.match(table, /A \\\| B answer/);
});

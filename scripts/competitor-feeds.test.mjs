import assert from 'node:assert/strict';
import test from 'node:test';
import { checkSources, clusterUnmatched, frequentUnlistedHosts, isOfficialUrl, unlistedReleaseCompanies, matchSignal, normalizeUrl, parseFeed, parseOpenTrends, similarity, splitLinks, tierOf } from './competitor-feeds.mjs';

test('parseFeed reads RSS items and the first external link in description', () => {
  const xml = `<rss><channel>
    <item><title><![CDATA[OpenAI &amp; Anthropic statement]]></title><link>https://www.techmeme.com/261205/p1</link>
      <pubDate>Fri, 05 Dec 2026 10:00:00 -0500</pubDate>
      <description><![CDATA[<a href="https://www.techmeme.com/x">tm</a> <a href="https://www.anthropic.com/news/joint">src</a>]]></description></item>
  </channel></rss>`;
  const [it] = parseFeed(xml);
  assert.equal(it.title, 'OpenAI & Anthropic statement');
  assert.equal(it.primaryUrl, 'https://www.anthropic.com/news/joint');
  assert.equal(it.publishedAt, '2026-12-05T15:00:00.000Z');
});

test('parseFeed reads Atom entries', () => {
  const xml = `<feed><entry><title>Hello</title><link rel="alternate" href="https://zenn.dev/a/b"/><published>2026-12-05T01:00:00Z</published></entry></feed>`;
  const [it] = parseFeed(xml);
  assert.equal(it.url, 'https://zenn.dev/a/b');
});

test('parseOpenTrends keeps primary only when firstHand', () => {
  const items = parseOpenTrends({ stories: [
    { title: 'A', primarySource: { url: 'https://openai.com/x', firstHand: true, publishedAt: '2026-12-05T00:00:00Z' }, sourceCount: 8, outlets: [{ url: 'https://wired.com/y' }] },
    { title: 'B', primarySource: { url: 'https://techcrunch.com/z', firstHand: false } },
  ] });
  assert.equal(items[0].primaryUrl, 'https://openai.com/x');
  assert.equal(items[1].primaryUrl, '');
  assert.deepEqual(items[0].outlets, ['https://wired.com/y']);
});

test('splitLinks skips self, social and boilerplate hosts and dedupes', () => {
  const html = `<p>#1 MiniMax 發布 M4 <a href="https://minimax.io/blog/m4?utm_source=x">↗</a></p>
    <a href="https://minimax.io/blog/m4">again</a>
    <a href="https://x.com/a/status/1">tweet link here</a>
    <a href="https://podcasts.apple.com/us/podcast/1">Listen to the podcast</a>
    <a href="https://www.theneuron.ai/digest">Read the whole digest</a>`;
  const out = splitLinks(html, { selfHosts: ['theneuron.ai'] });
  assert.equal(out.length, 1);
  assert.match(out[0].title, /MiniMax/);
});

test('normalizeUrl strips www, tracking params, hash and trailing slash', () => {
  assert.equal(normalizeUrl('https://www.Example.com/a/?utm_source=x&id=2#top'), 'example.com/a?id=2');
});

test('similarity matches simplified and traditional Chinese titles', () => {
  assert.ok(similarity('OpenAI 與加州州政府簽約，州及地方機關可免月費使用 ChatGPT Enterprise', 'OpenAI 与加州签全州协议 ChatGPT Enterprise 免平台费') >= 0.5);
  assert.ok(similarity('MiniMax releases M4', 'Pebble ring puts agents at fingertips') < 0.5);
});

test('matchSignal matches by URL even when titles differ', () => {
  const hits = matchSignal({ title: '完全不同的標題', sourceUrl: 'https://www.anthropic.com/news/joint/' }, [
    { feed: 'techmeme', title: 'x', url: 'https://techmeme.com/1', primaryUrl: 'https://anthropic.com/news/joint' },
  ]);
  assert.equal(hits.length, 1);
  assert.equal(hits[0].how, 'url');
});

test('clusterUnmatched groups the same story from different feeds', () => {
  const cs = clusterUnmatched([
    { feed: 'a', title: 'YouTube cuts fully AI tracks from payouts', url: 'https://tc.com/1' },
    { feed: 'b', title: 'Story', url: 'https://other.com/2', primaryUrl: 'https://tc.com/1' },
    { feed: 'c', title: 'Unrelated pebble ring', url: 'https://x.org/3' },
  ]);
  assert.equal(cs[0].feeds.size, 2);
});

const tiers = { community: new Set(['reddit', 'instagram', 'linkedin']), c: new Set(['explainx', 'chatmaxima', 'benchlm', 'investing']) };

test('tierOf recognises slugs, domains and URLs', () => {
  assert.equal(tierOf('instagram', tiers), 'community');
  assert.equal(tierOf('https://www.linkedin.com/posts/x', tiers), 'community');
  assert.equal(tierOf('explainx.ai', tiers), 'C');
  assert.equal(tierOf('techcrunch', tiers), '');
  assert.equal(tierOf('benchlm', tiers), 'C');
  assert.equal(tierOf('investing-com', tiers), 'C');
  assert.equal(tierOf('instagram-guilleflorvc', tiers), 'community');
});

test('checkSources flags C-tier main source and all-C corroboration', () => {
  const p = checkSources([
    { id: 's1', title: 't', source: 'chatmaxima', sourceUrl: 'https://chatmaxima.com/x', crossValidated: true, crossValidationSources: ['explainx.ai', 'instagram'] },
    { id: 's2', title: 't', source: 'openai-blog', sourceUrl: 'https://openai.com/x', crossValidated: true, crossValidationSources: ['techcrunch'] },
  ], tiers);
  assert.deepEqual(p.map(x => `${x.id}:${x.kind}`), ['s1:main-source', 's1:corroboration', 's1:false-crossvalidated']);
});

test('checkSources requires official domains for release categories only', () => {
  const t = { ...tiers, official: new Map([['openai', ['openai.com', 'github.com/openai']]]) };
  assert.equal(isOfficialUrl('https://www.openai.com/index/x', t.official.get('openai')), true);
  assert.equal(isOfficialUrl('https://github.com/openai/openai-agents-python/releases', t.official.get('openai')), true);
  assert.equal(isOfficialUrl('https://github.com/someone/openai-fork', t.official.get('openai')), false);
  const p = checkSources([
    { id: 'a', title: 't', source: 'freeanswers', sourceUrl: 'https://freeanswers.net/x', category: 'framework-release', companies: ['openai'] },
    { id: 'b', title: 't', source: 'openai-github', sourceUrl: 'https://github.com/openai/x/releases', category: 'framework-release', companies: ['openai'] },
    { id: 'c', title: 't', source: 'reuters', sourceUrl: 'https://reuters.com/x', category: 'vendor-update', companies: ['openai'] },
    { id: 'd', title: 't', source: 'the-decoder', sourceUrl: 'https://the-decoder.com/x', category: 'model-release', companies: ['unknown-co'] },
  ], t);
  assert.deepEqual(p.map(x => `${x.id}:${x.kind}`), ['a:non-official-release']);
});

test('unlistedReleaseCompanies lists release-category companies missing from the domain table', () => {
  const t = { ...tiers, official: new Map([['openai', ['openai.com']]]) };
  assert.deepEqual(unlistedReleaseCompanies([
    { category: 'model-release', companies: ['openai', 'zeta-lab'] },
    { category: 'vendor-update', companies: ['other-co'] },
    { category: 'pricing-change', companies: ['alpha-co'] },
  ], t), ['alpha-co', 'zeta-lab']);
});

test('frequentUnlistedHosts keeps hosts seen on enough days and skips listed ones', () => {
  const tiers = { community: new Set(['reddit']), c: new Set(['explainx']), official: new Map([['OpenAI', ['openai.com']]]) };
  const day = (d, urls) => [d, urls.map(u => ({ sourceUrl: u }))];
  const byDay = [
    day('2026-12-01', ['https://newdaily.ai/a', 'https://openai.com/x', 'https://reddit.com/r', 'https://tldr.tech/ai/1', 'https://explainx.ai/p']),
    day('2026-12-02', ['https://www.newdaily.ai/b', 'https://newdaily.ai/c', 'https://once.example/x']),
    day('2026-12-03', ['https://newdaily.ai/d', 'https://help.openai.com/y']),
  ];
  const out = frequentUnlistedHosts(byDay, tiers, new Set(['tldr.tech']));
  assert.deepEqual(out, [{ host: 'newdaily.ai', days: ['2026-12-01', '2026-12-02', '2026-12-03'] }]);
});

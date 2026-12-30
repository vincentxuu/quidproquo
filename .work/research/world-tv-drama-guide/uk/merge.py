"""英劇三份候選檔合併：以英文片名為鍵，計算類別（A–G）。
ratings 檔只計 C/D/E（B-score 的 Tomatometer 不算）；snippet／不計／mention 不算。
美劇篇已收的 Chernobyl、Band of Brothers 標記 us_done。"""
import re, sys, unicodedata
from pathlib import Path
H = Path(__file__).parent
ALIAS = {'mrbatesvsthepostoffice': 'mrbatesvsthepostoffice', 'deptq': 'deptq', 'wolfhall': 'wolfhall'}
US_DONE = {'chernobyl', 'bandofbrothers'}
def norm(t):
    t = unicodedata.normalize('NFKC', t).lower()
    t = re.split(r'\s*[\(（\[]', t)[0]
    t = re.sub(r'^the\s+', '', t)
    t = re.sub(r'[^a-z0-9]', '', t)
    return ALIAS.get(t, t)
def rows(f, start, end):
    for l in (H / f).read_text(encoding='utf-8').split('\n')[start:end]:
        if l.startswith('|') and not l.startswith('|---') and not re.match(r'\|\s*(#|英文原名|Title|title|Show)\s*\|', l):
            yield [c.strip() for c in l.strip().strip('|').split('|')]
def bad(t): return re.search(r'snippet|不計|not counted|\(m\)|mention', t, re.I)
D = {}
def put(en, src, cats, tags, tw='', yr='', net='', flag=''):
    k = norm(en)
    if not k: return
    d = D.setdefault(k, {'en': re.sub(r'\s*\[.*?\]', '', en), 'tw': '', 'cats': set(), 'tags': [], 'files': set(), 'yr': yr, 'net': net, 'flag': ''})
    d['cats'] |= cats; d['tags'] += tags; d['files'].add(src)
    if tw and not d['tw']: d['tw'] = tw
    if flag and not d['flag']: d['flag'] = flag
for c in rows('candidates-awards-critics.md', 68, 372):
    if len(c) < 8: continue
    tags = [t.strip() for t in c[6].split(';') if t.strip() and not bad(t)]
    cats = {t[0] for t in tags if re.match(r'^[AB] ', t)}
    put(c[1], 'AB', cats, tags, tw=c[2], yr=c[3], net=c[4], flag=c[5])
for c in rows('candidates-ratings-viewing-buzz.md', 69, 166):
    if len(c) < 8: continue
    tags = [t for t in re.findall(r'`([^`]*)`', c[5]) if not bad(t)]
    cats = {t[0] for t in tags if re.match(r'^[CDE] ', t)}
    names = c[1].split(' / ') if c[6].strip().startswith('1') and ' / ' in c[1] else [c[1]]
    for n in names: put(n, 'CDE', cats, tags, yr=c[2], net=c[3])
for c in rows('candidates-fans-taiwan.md', 56, 144):
    if len(c) < 5: continue
    tagcol = c[4] if len(c) >= 6 else c[3]
    tags = [t for t in re.findall(r'`([^`]*)`', tagcol) if not bad(t)]
    cats = {t[0] for t in tags if re.match(r'^[FG] ', t)}
    if '範圍外' in c[0] or '、' in c[0] or '／' in c[0]: continue
    put(c[0], 'FG', cats, tags, tw=re.sub(r'（.*$', '', c[1]), yr=c[2])
out = sorted(D.values(), key=lambda d: (-len(d['cats']), d['en']))
if '--unmatched' in sys.argv:
    for d in out:
        if len(d['files']) == 1 and len(d['cats']) >= 1: print(sorted(d['files']), d['en'], '|', ''.join(sorted(d['cats'])))
    sys.exit()
from collections import Counter
L = [f"<!-- {len(out)} shows; by category count: {dict(sorted(Counter(len(d['cats']) for d in out).items()))} -->",
     '標 us_done 的已在美劇篇收錄，英劇篇不重複。', '',
     '| # | Title | 台灣譯名 | 年 | 網／平台 | 類別 | 類別數 | 註記 | tag 數 |', '|---|---|---|---|---|---|---|---|---|']
for i, d in enumerate(out, 1):
    note = 'us_done' if norm(d['en']) in US_DONE else d['flag'][:60]
    L.append(f"| {i} | {d['en']} | {d['tw']} | {d['yr']} | {d['net'][:40]} | {''.join(sorted(d['cats']))} | {len(d['cats'])} | {note} | {len(d['tags'])} |")
(H / 'merged-candidates.md').write_text('# 英劇三份候選檔合併結果（merge.py 產生，2026-11-29）\n\n' + '\n'.join(L) + '\n', encoding='utf-8')
top = [d for d in out if len(d['cats']) >= 3]
print(len(out), len(top))
for d in top: print(''.join(sorted(d['cats'])), d['en'], '|', d['tw'], '|', d['yr'], '|', 'US_DONE' if norm(d['en']) in US_DONE else d['flag'][:50])

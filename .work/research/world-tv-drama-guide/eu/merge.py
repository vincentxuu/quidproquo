"""歐拉非英語劇三份候選檔合併：以英文片名為鍵，計算類別（A–G）。
ratings 檔只計 C/D/E（B-score 不算）；snippet／不計／mention 不算。
awards 檔的 [telenovela]、[single] 保留在註記欄。"""
import re, sys, unicodedata
from pathlib import Path
H = Path(__file__).parent
ALIAS = {'berlinmoneyheistspinoff': 'berlin', 'casadepapel': 'moneyheist', 'lacasadepapel': 'moneyheist',
         'elite': 'elite', 'vikingane': 'norsemen', 'jonesbosdetectivehole': 'detectivehole', 'harryhole': 'detectivehole', 'cablegirls': 'cablegirls', 'onehundredyearsofsolitude': 'onehundredyearsofsolitude'}
def norm(t):
    t = unicodedata.normalize('NFKD', t)
    t = ''.join(ch for ch in t if not unicodedata.combining(ch)).lower()
    t = re.split(r'\s*[\(（\[]', t)[0]
    t = re.sub(r'^the\s+', '', t)
    t = re.sub(r'[^a-z0-9]', '', t)
    return ALIAS.get(t, t)
def rows(f, start, end):
    for l in (H / f).read_text(encoding='utf-8').split('\n')[start:end]:
        if l.startswith('|') and not l.startswith('|---') and not re.match(r'\|\s*(#|原文片名|Title|title)\b', l):
            yield [c.strip() for c in l.strip().strip('|').split('|')]
def bad(t): return re.search(r'snippet|不計|not counted|\(m\)|mention|B-score', t, re.I)
D = {}
def put(en, src, cats, tags, orig='', tw='', ctry='', yr='', net='', flag=''):
    k = norm(en)
    if not k: return
    d = D.setdefault(k, {'en': en, 'orig': orig, 'tw': '', 'ctry': ctry, 'cats': set(), 'tags': [], 'files': set(), 'yr': yr, 'net': net, 'flag': ''})
    d['cats'] |= cats; d['tags'] += tags; d['files'].add(src)
    for f, v in (('tw', tw), ('flag', flag), ('ctry', ctry), ('orig', orig)):
        if v and not d[f]: d[f] = v
for c in rows('candidates-awards-critics.md', 67, 548):
    if len(c) < 11: continue
    tags = [t.strip() for t in c[9].split(';') if t.strip() and not bad(t)]
    cats = {t[0] for t in tags if re.match(r'^[AB] ', t)}
    put(c[2], 'AB', cats, tags, orig=c[1], tw=c[3], ctry=c[4], yr=c[6], net=c[7], flag=c[8])
for c in rows('candidates-ratings-viewing-buzz.md', 69, 167):
    if len(c) < 10: continue
    tags = [t for t in re.findall(r'`([^`]*)`', c[8]) if not bad(t)]
    cats = {t[0] for t in tags if re.match(r'^[CDE] ', t)}
    for n in c[2].split(' / '): put(n, 'CDE', cats, tags, orig=c[1], ctry=c[3], yr=c[5], net=c[6])
for c in rows('candidates-fans-taiwan.md', 57, 119):
    if len(c) < 6 or '範圍外' in ''.join(c): continue
    tags = [t for t in re.findall(r'`([^`]*)`', c[5] if len(c) >= 7 else c[4]) if not bad(t)]
    cats = {t[0] for t in tags if re.match(r'^[FG] ', t)}
    parts = c[0].split('／'); en = parts[-1]; orig = parts[0]
    put(en, 'FG', cats, tags, orig=orig, tw=re.sub(r'（.*$', '', c[1]), ctry=c[2], yr=c[3])
out = sorted(D.values(), key=lambda d: (-len(d['cats']), d['en']))
if '--unmatched' in sys.argv:
    for d in out:
        if len(d['files']) == 1 and len(d['cats']) >= 2: print(sorted(d['files']), d['en'], '|', d['orig'], '|', ''.join(sorted(d['cats'])))
    sys.exit()
from collections import Counter
L = [f"<!-- {len(out)} shows; by category count: {dict(sorted(Counter(len(d['cats']) for d in out).items()))} -->", '',
     '| # | English | 原文 | 台灣譯名 | 國家 | 年 | 網／平台 | 類別 | 類別數 | 註記 | tag 數 |', '|---|---|---|---|---|---|---|---|---|---|---|']
for i, d in enumerate(out, 1):
    L.append(f"| {i} | {d['en']} | {d['orig']} | {d['tw']} | {d['ctry'][:20]} | {d['yr']} | {d['net'][:30]} | {''.join(sorted(d['cats']))} | {len(d['cats'])} | {d['flag'][:50]} | {len(d['tags'])} |")
(H / 'merged-candidates.md').write_text('# 歐拉非英語劇三份候選檔合併結果（merge.py 產生，2026-11-30）\n\n' + '\n'.join(L) + '\n', encoding='utf-8')
top = [d for d in out if len(d['cats']) >= 3]
print(len(out), len(top))
for d in top: print(''.join(sorted(d['cats'])), d['en'], '|', d['tw'], '|', d['ctry'], '|', d['yr'], '|', d['flag'][:40])

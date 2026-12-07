"""Build index.html for a long explainer from scenes.json + timing.json (run inside the video folder).
Fails the build when: the text-type share (compare/cards/table) exceeds 25%, a shape repeats >2 times
in a row, an SVG element spills outside its canvas or a label cannot fit (tpl.fit), or an animation
lands outside its beat's window.
Usage: python3 $E/build.py [--title "..."] [--brand "Stanford CS329Z 導讀"]"""
import json, html, os, sys
sys.dont_write_bytecode = True  # no __pycache__ inside .agents/skills (the .claude mirror check walks the folder)
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import tpl

A = sys.argv[1:]
opt = lambda k, d: A[A.index(k) + 1] if k in A else d
BRAND = opt('--brand', 'Stanford CS329Z 導讀')
GHOST = opt('--ghost', 'CS329Z')
CAP_DISPLAY = {'請上 Quid Pro Quo，點，C C': '請上 quidproquo.cc'}
XF = 0.5

S = json.load(open('scenes.json'))
T = json.load(open('timing.json'))
beats, caps, TOTAL = {b['id']: b for b in T['beats']}, T['caps'], T['total']

# ---- script-level rules ----
n_text = sum(b['shape'] in tpl.TEXT_SHAPES for b in S)
assert n_text <= 0.25 * len(S) + 1e-9, f'text-type beats {n_text}/{len(S)} > 25% (compare/cards/table)'
for i in range(2, len(S)):
    assert not (S[i]['shape'] == S[i - 1]['shape'] == S[i - 2]['shape']), f'shape {S[i]["shape"]} 3 times in a row at {S[i]["id"]}'
for b in S:
    assert b['shape'] in tpl.TEMPLATES, f'{b["id"]}: unknown shape {b["shape"]}'

body, js = [], []
order = [b['id'] for b in S]
for k, b in enumerate(S):
    tb = beats[b['id']]
    t0, dur = tb['start'], tb['dur']
    st = 0.0 if k == 0 else t0 - 0.45
    en = (beats[order[k + 1]]['start'] - 0.45 + XF) if k + 1 < len(S) else TOTAL
    p = b['id']
    viz, ev = tpl.TEMPLATES[b['shape']](p, b['data'], t0 + (0.3 if b.get('h') else 0), dur - 0.3)
    parts = []
    if b.get('h') and b['shape'] != 'title':
        h = html.escape(b['h'])
        if b.get('accent') and b['accent'] in b['h']:
            h = h.replace(html.escape(b['accent']), f'<span class="acc">{html.escape(b["accent"])}</span>', 1)
        parts.append(f'<h2 id="{p}H">{h}</h2>')
        ev.append(tpl.frm(f'#{p}H', t0 - 0.2, 'x:-40,opacity:0,duration:.6', 0))
    parts.append(f'<div class="viz-slot">{viz}</div>')
    if b.get('callout'):
        c = b['callout']
        parts.append(f'<div id="{p}C" class="callout {c.get("tone", "dark")}"><b>{html.escape(c["t"])}</b>' + (f'<span>{html.escape(c["s"])}</span>' if c.get('s') else '') + '</div>')
        ev.append(tpl.frm(f'#{p}C', t0 + dur * 0.62, 'y:30,opacity:0,duration:.6', 1))
    body.append(f'<div id="sc{k}" class="clip scene shape-{b["shape"]}" data-start="{st:.2f}" data-duration="{en - st:.2f}" data-track-index="{1 if k % 2 == 0 else 4}" style="z-index:{10 + k}">\n'
                f' <div class="chip">{html.escape(b.get("section", ""))}</div>\n <div class="scene-content"><div class="sc-col">{"".join(parts)}</div></div>\n</div>')
    if k > 0:
        js.append(f'tl.from("#sc{k}",{{opacity:0,duration:{XF},ease:"sine.inOut"}},{st:.2f});')
    for t, line in sorted(ev, key=lambda x: x[0]):
        assert st - 1e-6 <= t <= en + 1e-6, f'{p}: animation at {t:.2f} outside scene {st:.2f}-{en:.2f}: {line[:80]}'
        js.append(line)
js.append(f'tl.to("#sc{len(S) - 1}",{{opacity:0,duration:.8,ease:"power2.in"}},{TOTAL - 0.9:.2f});')
for i, c in enumerate(caps):
    nxt = caps[i + 1]['start'] if i + 1 < len(caps) else c['end'] + 0.6
    d = max(0.6, min(nxt, c['end'] + 0.6) - c['start'])
    body.append(f'<div id="cap{i}" class="clip cap" data-start="{c["start"]:.2f}" data-duration="{d:.2f}" data-track-index="3"><span>{html.escape(CAP_DISPLAY.get(c["text"], c["text"]))}</span></div>')
    js.append(f'tl.from("#cap{i}",{{opacity:0,y:10,duration:.15,ease:"power1.out"}},{c["start"]:.2f});')

CSS = open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'style.css')).read()
# a class the page depends on but the stylesheet lacks renders as tiny unstyled text (captions once did)
for k in ('cap', 'chip', 'brand', 'bar', 'ghost', 'glow', 'callout', 'scene-content', 'sc-col', 'viz-slot', 'kicker', 'hero', 'lead'):
    assert f'.{k}' + '{' in CSS or f'.{k} ' in CSS or f'.{k},' in CSS, f'style.css has no rule for .{k}'
out = f'''<!doctype html>
<html lang="zh-Hant"><head><meta charset="utf-8"><title>{html.escape(opt("--title", "explainer"))}</title><style>{CSS}</style></head>
<body>
<div data-composition-id="root" data-start="0" data-duration="{TOTAL:.2f}" data-width="1920" data-height="1080">
<div class="glow" id="glow"></div><div class="ghost" id="ghost" aria-hidden="true" data-layout-ignore>{html.escape(GHOST)}</div>
<div class="bar" id="bar"></div>
<div class="brand">QuidProQuo｜<b>{html.escape(BRAND)}</b></div>
{chr(10).join(body)}
<audio id="vo" data-start="0" data-duration="{TOTAL:.2f}" data-track-index="2" src="narration.wav" data-volume="1"></audio>
<script src="https://cdn.jsdelivr.net/npm/gsap@3.14.2/dist/gsap.min.js"></script>
<script>
window.__timelines = window.__timelines || {{}};
const tl = gsap.timeline({{ paused: true }});
tl.fromTo("#bar",{{scaleX:0}},{{scaleX:1,duration:{TOTAL:.2f},ease:"none"}},0);
tl.to("#glow",{{scale:1.15,duration:{TOTAL / 20:.2f},ease:"sine.inOut",yoyo:true,repeat:19}},0);
tl.to("#ghost",{{x:-400,duration:{TOTAL:.2f},ease:"none"}},0);
{chr(10).join(js)}
window.__timelines["root"] = tl;
</script>
</div></body></html>'''
open('index.html', 'w').write(out)
print(f'ok {len(S)} beats, text-type {n_text}/{len(S)}, {TOTAL:.1f}s, {len(out)} bytes')

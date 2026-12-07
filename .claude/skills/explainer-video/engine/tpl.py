"""Scene templates for long-form explainer videos.

Each template: fn(p, d, t0, dur) -> (html, events)
  p    : id prefix unique to the beat (e.g. "b07")
  d    : the beat's `data` dict (see ../SCHEMA.md)
  t0   : time (s) the narration of this beat starts; the scene is already visible slightly before
  dur  : narration length of the beat
  events: list of (time, gsap-js-line); every time must fall inside the scene window.
Text-heavy shapes are HTML (wraps, checked by `hyperframes inspect`); diagrams are SVG whose text is
width-estimated by fit() so a label that cannot fit fails the build instead of overflowing.
"""
import html as H
import math

G, G9, G1, INK, MUT, LINE, RED, ORG, BG = '#1d6b4c', '#0f3a29', '#d9ede3', '#1a1918', '#67635d', '#cfcbc4', '#b42318', '#b54708', '#f6f5f3'
EASE = ['power3.out', 'expo.out', 'back.out(1.5)', 'sine.out', 'power2.out']
TEXT_SHAPES = {'compare', 'cards', 'table'}
VW = 1600          # diagram canvas width (content area is 1920 - 2*160)
e = lambda s: H.escape(str(s))


# ---------- helpers ----------
def tw(text, size):
    """Estimated rendered width: CJK/full-width = 1em, other glyphs ~0.56em."""
    return sum(size if ord(c) > 0x2e7f else size * 0.62 for c in str(text))


def fit(text, size, maxw, minsize=24, what=''):
    """Largest font size <= size at which text fits maxw; fail the build if even minsize does not."""
    s = size
    while s > minsize and tw(text, s) > maxw:
        s -= 2
    assert tw(text, s) <= maxw, f'text too long for its box ({what}): "{text}" needs {tw(text, s):.0f}px > {maxw:.0f}px'
    return s


class Canvas:
    """SVG canvas that records every box so the build can assert nothing spills outside."""
    def __init__(self, p, h, w=VW):
        self.p, self.w, self.h, self.parts, self.boxes = p, w, h, [], []

    def add(self, s):
        self.parts.append(s)

    def note(self, name, x0, y0, x1, y1, kind='box'):
        self.boxes.append((name, x0, y0, x1, y1, kind))

    def box(self, id_, x, y, w, h, title, sub='', fill='#fff', stroke=LINE, sw=3, ts=38, ss=26, tcol=INK, cls=''):
        self.note(id_, x - w / 2 - sw, y - h / 2 - sw, x + w / 2 + sw, y + h / 2 + sw)
        ts = fit(title, ts, w - 36, what=id_)
        ss = fit(sub, ss, w - 30, minsize=20, what=id_) if sub else ss
        block = ts + (12 + ss if sub else 0)
        ty = y - block / 2 + ts * 0.88
        s = f'<g id="{id_}" class="{cls}"><rect x="{x - w / 2:.1f}" y="{y - h / 2:.1f}" width="{w}" height="{h}" rx="18" fill="{fill}" stroke="{stroke}" stroke-width="{sw}"/>'
        s += f'<text x="{x:.1f}" y="{ty:.1f}" text-anchor="middle" font-size="{ts}" font-weight="700" fill="{tcol}">{e(title)}</text>'
        if sub:
            s += f'<text x="{x:.1f}" y="{ty + 12 + ss * 0.95:.1f}" text-anchor="middle" font-size="{ss}" fill="{MUT}">{e(sub)}</text>'
        self.add(s + '</g>')

    def text(self, id_, x, y, t, size, anchor='middle', col=INK, weight=700, maxw=None, clamp=False):
        if maxw:
            size = fit(t, size, maxw, what=id_)
        w = tw(t, size)
        if clamp and anchor == 'middle':  # slide a centred label inward instead of spilling off the canvas
            x = min(max(x, w / 2 + 4), self.w - w / 2 - 4)
        x0 = x - w / 2 if anchor == 'middle' else (x - w if anchor == 'end' else x)
        self.note(id_, x0, y - size * 0.95, x0 + w, y + size * 0.2, 'text')
        self.add(f'<text id="{id_}" x="{x:.1f}" y="{y:.1f}" text-anchor="{anchor}" font-size="{size}" font-weight="{weight}" fill="{col}">{e(t)}</text>')

    def path(self, id_, d, col=G, w=5, dash=False, marker='ah', draw=True):
        extra = ' stroke-dasharray="12 12"' if dash else (' pathLength="1" stroke-dasharray="1" stroke-dashoffset="1"' if draw else '')
        m = f' marker-end="url(#{marker}_{self.p})"' if marker else ''
        if marker and draw and not dash:
            # a marker ignores stroke-dashoffset, so on a line that draws itself the head would sit at the
            # destination before the line gets there: put the head on its own invisible copy that draw() fades in on arrival
            self.add(f'<path id="{id_}" d="{d}" fill="none" stroke="{col}" stroke-width="{w}" stroke-linecap="round"{extra}/>')
            self.add(f'<path id="{id_}H" d="{d}" fill="none" stroke="none" stroke-width="{w}" opacity="0"{m}/>')
            return
        self.add(f'<path id="{id_}" d="{d}" fill="none" stroke="{col}" stroke-width="{w}" stroke-linecap="round"{extra}{m}/>')

    def svg(self):
        bad = [b for b in self.boxes if b[1] < -1 or b[2] < -1 or b[3] > self.w + 1 or b[4] > self.h + 1]
        assert not bad, f'{self.p}: drawn outside {self.w}x{self.h}: {bad}'
        T = [b for b in self.boxes if b[5] == 'text']
        O = [b for b in self.boxes if b[5] == 'box']
        hit = lambda a, b: a[1] < b[3] - 2 and b[1] < a[3] - 2 and a[2] < b[4] - 2 and b[2] < a[4] - 2
        clash = [(a[0], b[0]) for i, a in enumerate(T) for b in T[i + 1:] + O if hit(a, b)]
        assert not clash, f'{self.p}: labels overlap: {clash}'
        defs = ''.join(f'<marker id="{n}_{self.p}" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="{c}"/></marker>'
                       for n, c in (('ah', G), ('ahr', RED), ('aho', ORG), ('ahm', MUT)))
        return f'<svg class="viz" viewBox="0 0 {self.w} {self.h}" width="{self.w}" height="{self.h}"><defs>{defs}</defs>{"".join(self.parts)}</svg>'


def frm(sel, t, v, k=0):
    return (t, f'tl.from("{sel}",{{{v},ease:"{EASE[k % len(EASE)]}"}},{t:.2f});')


def to(sel, t, v):
    return (t, f'tl.to("{sel}",{{{v}}},{t:.2f});')


def draw(sel, t, d=.6):
    # the arrowhead (if the path has one, see Canvas.path) pops in as the line reaches it
    return (t, f'tl.to("{sel}",{{strokeDashoffset:0,duration:{d},ease:"power2.inOut"}},{t:.2f});'
               f'if(document.querySelector("{sel}H"))tl.to("{sel}H",{{opacity:1,duration:.12}},{t + d * .88:.2f});')


def spread(t0, dur, n, frac=.55, lo=.35, hi=1.6):
    """Entrance times for n items across the first `frac` of the beat."""
    if n <= 0:
        return []
    step = min(hi, max(lo, dur * frac / max(1, n)))
    return [t0 + .25 + i * step for i in range(n)]


# ---------- HTML templates ----------
def title(p, d, t0, dur):
    h = f'<div class="t-title"><div id="{p}k" class="kicker">{e(d.get("kicker", ""))}</div><h1 id="{p}h" class="hero">{e(d["title"])}</h1>' \
        + (f'<p id="{p}s" class="lead">{e(d["sub"])}</p>' if d.get('sub') else '') + '</div>'
    ev = [frm(f'#{p}k', t0 + .1, 'y:30,opacity:0,duration:.6', 0), frm(f'#{p}h', t0 + .4, 'y:60,opacity:0,duration:.9', 1)]
    if d.get('sub'):
        ev.append(frm(f'#{p}s', t0 + 1.1, 'opacity:0,duration:.7', 3))
    return h, ev


def compare(p, d, t0, dur):
    bad = d.get('bad')
    cols = []
    for side in ('left', 'right'):
        c = d[side]
        items = ''.join(f'<li id="{p}{side[0]}{i}">{e(x)}</li>' for i, x in enumerate(c['items']))
        cols.append(f'<div id="{p}{side}" class="cmp-col{" is-bad" if bad == side else ""}"><div class="cmp-h">{e(c["label"])}</div><ul>{items}</ul></div>')
    h = f'<div class="cmp">{cols[0]}<div id="{p}vs" class="cmp-vs">vs</div>{cols[1]}</div>'
    if d.get('verdict'):
        h += f'<div id="{p}vd" class="verdict">{e(d["verdict"])}</div>'
    ts = spread(t0, dur, 2 + len(d['left']['items']) + len(d['right']['items']) + (1 if d.get('verdict') else 0), .6)
    ev = [frm(f'#{p}left', ts[0], 'x:-80,opacity:0,duration:.6', 0), frm(f'#{p}vs', ts[0] + .3, 'scale:0,duration:.5', 2)]
    k = 1
    for side in ('left', 'right'):
        if side == 'right':
            ev.append(frm(f'#{p}right', ts[k], 'x:80,opacity:0,duration:.6', 1)); k += 1
        for i in range(len(d[side]['items'])):
            ev.append(frm(f'#{p}{side[0]}{i}', ts[k], 'y:16,opacity:0,duration:.4', 4)); k += 1
    if bad:
        ev.append(to(f'#{p}{bad}', ts[min(k, len(ts) - 1)], 'opacity:.55,duration:.5,ease:"sine.out"'))
    if d.get('verdict'):
        ev.append(frm(f'#{p}vd', ts[-1] + .2, 'y:30,opacity:0,duration:.6', 2))
    return h, ev


def cards(p, d, t0, dur):
    cs = d['cards']
    h = '<div class="cards">' + ''.join(
        f'<div id="{p}c{i}" class="card">' + (f'<i>{e(c["tag"])}</i>' if c.get('tag') else '') + f'<b>{e(c["title"])}</b><span>{e(c.get("body", ""))}</span></div>'
        for i, c in enumerate(cs)) + '</div>'
    ev = [frm(f'#{p}c{i}', t, 'y:50,opacity:0,duration:.6', 2 if i % 2 else 0) for i, t in enumerate(spread(t0, dur, len(cs), .6))]
    return h, ev


def table(p, d, t0, dur):
    hl = d.get('hl')
    head = ''.join(f'<th>{e(c)}</th>' for c in d['cols'])
    rows = ''.join(f'<tr id="{p}r{i}">' + ''.join(f'<td>{e(c)}</td>' for c in r) + '</tr>' for i, r in enumerate(d['rows']))
    h = f'<table class="tbl"><thead id="{p}th"><tr>{head}</tr></thead><tbody>{rows}</tbody></table>'
    ts = spread(t0, dur, len(d['rows']) + 1, .65)
    ev = [frm(f'#{p}th', ts[0], 'opacity:0,duration:.4', 3)]
    ev += [frm(f'#{p}r{i}', ts[i + 1], 'x:-40,opacity:0,duration:.45', 4) for i in range(len(d['rows']))]
    if hl is not None:
        ev.append(to(f'#{p}r{hl}', min(ts[-1] + 1.2, t0 + dur * .85), f'backgroundColor:"{G1}",duration:.5,ease:"sine.out"'))
    return h, ev


def quote(p, d, t0, dur):
    chars = ''.join(f'<span class="qc">{e(c)}</span>' for c in d['text'])
    h = f'<figure class="quote"><div id="{p}qm" class="qmark">“</div><blockquote id="{p}qt">{chars}</blockquote>' \
        f'<figcaption id="{p}qw">— {e(d["who"])}' + (f'<small>{e(d["src"])}</small>' if d.get('src') else '') + '</figcaption></figure>'
    span = min(dur * .45, max(1.5, len(d['text']) * .06))
    ev = [frm(f'#{p}qm', t0 + .1, 'scale:0,opacity:0,duration:.6', 2),
          (t0 + .4, f'tl.from("#{p}qt .qc",{{opacity:0,y:8,duration:.3,stagger:{span / max(1, len(d["text"])):.3f},ease:"sine.out"}},{t0 + .4:.2f});'),
          frm(f'#{p}qw', t0 + .5 + span, 'x:-30,opacity:0,duration:.5', 0)]
    return h, ev


def beforeafter(p, d, t0, dur):
    def card(k, c, cls):
        return f'<div id="{p}{k}" class="ba-card {cls}"><div class="ba-h">{e(c["label"])}</div><ul>' + ''.join(f'<li>{e(x)}</li>' for x in c['items']) + '</ul></div>'
    h = f'<div class="ba">{card("b", d["before"], "is-before")}<div id="{p}ar" class="ba-arrow"><span>{e(d.get("change", ""))}</span></div>{card("a", d["after"], "is-after")}</div>'
    ev = [frm(f'#{p}b', t0 + .2, 'x:-60,opacity:0,duration:.6', 0),
          to(f'#{p}b', t0 + dur * .38, 'opacity:.5,scale:.96,duration:.6,ease:"sine.inOut"'),
          frm(f'#{p}ar', t0 + dur * .4, 'scaleX:0,transformOrigin:"0% 50%",duration:.6', 1),
          frm(f'#{p}a', t0 + dur * .45, 'x:60,opacity:0,duration:.7', 2)]
    return h, ev


def quiz(p, d, t0, dur):
    h = f'<div class="quiz"><div id="{p}q" class="quiz-q"><em>?</em><div><b>{e(d["q"])}</b>' + (f'<span>{e(d["ctx"])}</span>' if d.get('ctx') else '') + '</div></div>' \
        f'<div id="{p}a" class="quiz-a"><div class="quiz-ah">答案判準</div><ul>' + ''.join(f'<li id="{p}a{i}">{e(x)}</li>' for i, x in enumerate(d['answer'])) + '</ul></div></div>'
    ta = t0 + max(2.5, dur * .45)
    ev = [frm(f'#{p}q', t0 + .2, 'y:40,opacity:0,duration:.6', 2), frm(f'#{p}a', ta, 'y:60,opacity:0,duration:.6', 1)]
    ev += [frm(f'#{p}a{i}', ta + .4 + i * .5, 'x:-20,opacity:0,duration:.4', 4) for i in range(len(d['answer']))]
    return h, ev


def stat(p, d, t0, dur):
    items = d['items']
    h = '<div class="stats">' + ''.join(
        f'<div id="{p}s{i}" class="stat"><b><span id="{p}n{i}">{e(it["value"])}</span>' + (f'<small>{e(it["unit"])}</small>' if it.get('unit') else '') + f'</b><span>{e(it["label"])}</span></div>'
        for i, it in enumerate(items)) + '</div>'
    ev = []
    for i, t in enumerate(spread(t0, dur, len(items), .5, lo=.8)):
        ev.append(frm(f'#{p}s{i}', t, 'y:40,opacity:0,duration:.6', 2))
        v = str(items[i]['value'])
        num = v.lstrip('+-~約')
        try:
            val, dec = float(num), (len(num.split('.')[1]) if '.' in num else 0)
            pre = v[:len(v) - len(num)]
            ev.append((t, f'(function(){{var o={{v:0}},el=document.getElementById("{p}n{i}");tl.to(o,{{v:{val},duration:1.2,ease:"power2.out",onUpdate:function(){{el.textContent="{pre}"+o.v.toFixed({dec});}}}},{t:.2f});}})();'))
        except ValueError:
            pass
    return h, ev


# ---------- SVG diagram templates ----------
def _wrap(c, cls=''):
    return f'<div class="viz-wrap {cls}">{c.svg()}</div>'


def loop(p, d, t0, dur, H_=520):
    nodes = d['nodes']; n = len(nodes)
    c = Canvas(p, H_)
    cx, cy, R = VW / 2, H_ / 2, H_ / 2 - 70
    bw = 300
    c.add(f'<circle cx="{cx}" cy="{cy}" r="{R}" fill="none" stroke="#e6e3de" stroke-width="2"/>')
    ang = [-math.pi / 2 + 2 * math.pi * i / n for i in range(n)]
    bh = [100 if nd.get('s') else 76 for nd in nodes]
    bx = [(cx + (R + 120) * math.cos(a), cy + R * math.sin(a)) for a in ang]
    inside = lambda a, j: abs(cx + R * math.cos(a) - bx[j][0]) < bw / 2 + 14 and abs(cy + R * math.sin(a) - bx[j][1]) < bh[j] / 2 + 14
    for i in range(n):  # arcs between nodes, trimmed to start/end just outside the two boxes
        j = (i + 1) % n
        a0, a1 = ang[i], ang[i] + 2 * math.pi / n
        while inside(a0, i): a0 += .005
        while inside(a1, j): a1 -= .005
        assert a1 - a0 > .15, f'{p}: loop boxes too close for an arrow between {i} and {j}'
        x0, y0, x1, y1 = cx + R * math.cos(a0), cy + R * math.sin(a0), cx + R * math.cos(a1), cy + R * math.sin(a1)
        c.path(f'{p}arc{i}', f'M{x0:.1f},{y0:.1f} A{R},{R} 0 0 1 {x1:.1f},{y1:.1f}')
    c.add(f'<circle id="{p}orb" cx="{cx}" cy="{cy - R}" r="11" fill="{G}"/>')
    # nodes are laid out on an ellipse wider than the circle so boxes do not cover the center
    for i, nd in enumerate(nodes):
        x, y = cx + (R + 120) * math.cos(ang[i]), cy + R * math.sin(ang[i])
        c.box(f'{p}n{i}', x, y, bw, 100 if nd.get('s') else 76, nd['t'], nd.get('s', ''), fill=G1 if i == 0 else '#fff', stroke=G if i == 0 else LINE)
    c.text(f'{p}ctr', cx, cy + 18, d.get('center', ''), 50, col=G, weight=800, maxw=2 * R - 120)
    ts = spread(t0, dur, n, .5)
    ev = [frm(f'#{p}ctr', t0 + .1, 'scale:.6,opacity:0,transformOrigin:"50% 50%",duration:.6', 2)]
    for i, t in enumerate(ts):
        ev += [frm(f'#{p}n{i}', t, 'opacity:0,scale:.85,transformOrigin:"50% 50%",duration:.5', 2), draw(f'#{p}arc{i}', t + .3)]
    tr = ts[-1] + .9
    rest = max(1.0, t0 + dur - tr - .3)
    ev.append(frm(f'#{p}orb', tr, 'opacity:0,duration:.3', 3))
    ev.append(to(f'#{p}orb', tr, f'rotation:{360 * max(1, int(rest // 4))},svgOrigin:"{cx} {cy}",duration:{rest:.2f},ease:"none"'))
    return _wrap(c), ev


def hub(p, d, t0, dur, H_=520):
    sats = d['sats']; n = len(sats)
    c = Canvas(p, H_)
    cx, cy = VW / 2, H_ / 2
    c.add(f'<g id="{p}ctr"><circle cx="{cx}" cy="{cy}" r="110" fill="{G}"/></g>')
    ct = d['center']
    c.text(f'{p}ct', cx, cy + (0 if ct.get('s') else 14), ct['t'], 46, col='#fff', weight=800, maxw=200)
    if ct.get('s'):
        c.text(f'{p}cs', cx, cy + 40, ct['s'], 26, col=G1, weight=400, maxw=200)
    pos = {3: [(cx, 70), (cx - 520, cy + 90), (cx + 520, cy + 90)],
           4: [(cx, 70), (cx - 520, cy), (cx + 520, cy), (cx, H_ - 60)],
           5: [(cx, 70), (cx - 520, cy - 60), (cx + 520, cy - 60), (cx - 380, H_ - 60), (cx + 380, H_ - 60)]}[n]
    warn = d.get('warn')
    for i, (s, (x, y)) in enumerate(zip(sats, pos)):
        # connector from circle edge to box edge
        dx, dy = x - cx, y - cy
        L = math.hypot(dx, dy)
        sx, sy = cx + dx / L * 115, cy + dy / L * 115
        bh = (100 if s.get('s') else 76) / 2 + 12
        k = min(172 / abs(dx) if abs(dx) > 1e-6 else 1e9, bh / abs(dy) if abs(dy) > 1e-6 else 1e9)
        ex, ey = x - dx * k, y - dy * k
        col, mk = (RED, 'ahr') if i == warn else (G, 'ah')
        c.path(f'{p}l{i}', f'M{sx:.1f},{sy:.1f} L{ex:.1f},{ey:.1f}', col=col, marker=mk)
        c.box(f'{p}s{i}', x, y, 320, 100 if s.get('s') else 76, s['t'], s.get('s', ''), stroke=RED if i == warn else LINE)
    if warn is not None and d.get('warn_label'):
        x, y = pos[warn]
        c.add(f'<g id="{p}wb"><rect x="{x - 80}" y="{y + 56}" width="160" height="48" rx="12" fill="{RED}"/></g>')
        c.note(f'{p}wb', x - 80, y + 56, x + 80, y + 104, 'deco')
        c.text(f'{p}wt', x, y + 90, d['warn_label'], 28, col='#fff', maxw=150)
    ev = [frm(f'#{p}ctr', t0 + .1, 'scale:0,transformOrigin:"50% 50%",duration:.6', 2), frm(f'#{p}ct', t0 + .3, 'opacity:0,duration:.4', 3)]
    if ct.get('s'):
        ev.append(frm(f'#{p}cs', t0 + .3, 'opacity:0,duration:.4', 3))
    for i, t in enumerate(spread(t0 + .6, dur - .6, n, .55)):
        ev += [draw(f'#{p}l{i}', t), frm(f'#{p}s{i}', t + .3, 'opacity:0,y:20,duration:.5', i)]
    if warn is not None and d.get('warn_label'):
        tw_ = t0 + dur * .7
        ev += [frm(f'#{p}wb', tw_, 'scale:0,transformOrigin:"50% 50%",duration:.4', 2), frm(f'#{p}wt', tw_, 'opacity:0,duration:.3', 3)]
    return _wrap(c), ev


def flow(p, d, t0, dur, H_=330):
    st = d['steps']; n = len(st)
    back = d.get('back')
    c = Canvas(p, H_)
    gap = 70
    bw = (VW - 12 - gap * (n - 1)) / n
    y = 110
    xs = [6 + bw / 2 + i * (bw + gap) for i in range(n)]
    for i, s in enumerate(st):
        tone = s.get('tone')
        fill, stroke = (G1, G) if tone == 'ok' else ('#fff', ORG if tone == 'warn' else LINE)
        c.box(f'{p}f{i}', xs[i], y, bw, 130 if s.get('s') else 100, s['t'], s.get('s', ''), fill=fill, stroke=stroke, ts=34, ss=24)
        if i < n - 1:
            c.path(f'{p}a{i}', f'M{xs[i] + bw / 2 + 8},{y} L{xs[i + 1] - bw / 2 - 12},{y}')
    if back:
        a, b = back['from'], back['to']
        x0, x1, yb = xs[a], xs[b], y + 70
        c.path(f'{p}bk', f'M{x0},{yb} C{x0},{yb + 110} {x1},{yb + 110} {x1},{yb + 8}', col=ORG, w=4, dash=True, marker='aho')
        c.text(f'{p}bl', (x0 + x1) / 2, yb + 140, back['label'], 30, col=ORG, maxw=max(300, abs(x1 - x0) + bw))
    ts = spread(t0, dur, n, .6)
    ev = []
    for i, t in enumerate(ts):
        ev.append(frm(f'#{p}f{i}', t, 'x:-30,opacity:0,duration:.5', i))
        if i < n - 1:
            ev.append(draw(f'#{p}a{i}', t + .35, .4))
    if back:
        tb = min(ts[-1] + 1.2, t0 + dur * .8)
        ev += [frm(f'#{p}bk', tb, 'opacity:0,duration:.5', 3), frm(f'#{p}bl', tb + .3, 'y:16,opacity:0,duration:.5', 4)]
    return _wrap(c), ev


def pipeline(p, d, t0, dur, H_=260):
    gs = d['gates']; n = len(gs)
    c = Canvas(p, H_)
    gap = 34
    gw = (VW - 40 - gap * (n - 1)) / n
    c.add(f'<line x1="20" y1="100" x2="{VW - 20}" y2="100" stroke="#e6e3de" stroke-width="8"/>')
    c.add(f'<line x1="20" y1="228" x2="{VW - 40}" y2="228" stroke="#e6e3de" stroke-width="4" stroke-linecap="round"/>')
    for i, g in enumerate(gs):
        x = 20 + i * (gw + gap)
        c.note(f'{p}g{i}', x, 28, x + gw, 172)
        c.add(f'<g id="{p}g{i}"><path id="{p}gp{i}" d="M{x},30 L{x + gw - 40},30 L{x + gw},100 L{x + gw - 40},170 L{x},170 L{x + 40},100 Z" fill="#fff" stroke="{G}" stroke-width="4"/>')
        if g.get('en'):
            c.add(f'<text x="{x + gw / 2 + 10}" y="84" text-anchor="middle" font-size="{fit(g["en"], 28, gw - 100)}" fill="{G}">{e(g["en"])}</text>')
        zs = fit(g['zh'], 40, gw - 100, what=f'{p}g{i}')
        c.add(f'<text x="{x + gw / 2 + 10}" y="{134 if g.get("en") else 114}" text-anchor="middle" font-size="{zs}" font-weight="800" fill="{INK}">{e(g["zh"])}</text></g>')
    c.add(f'<circle id="{p}tok" cx="20" cy="228" r="16" fill="{ORG}"/>')
    ev = [frm(f'#{p}g{i}', t0 + .2 + i * .25, 'x:-40,opacity:0,duration:.5', i) for i in range(n)]
    tt = t0 + .4 + n * .25 + .3
    step = max(.7, min(1.6, (dur * .7 - (tt - t0)) / n))
    ev.append(frm(f'#{p}tok', tt - .3, 'opacity:0,duration:.3', 4))
    for i in range(n):
        x = 20 + i * (gw + gap) + gw / 2 + 10
        ev.append(to(f'#{p}tok', tt + i * step, f'attr:{{cx:{x:.1f}}},duration:{min(.6, step - .1):.2f},ease:"power2.inOut"'))
        ev.append(to(f'#{p}gp{i}', tt + i * step + .45, f'fill:"{G1}",duration:.3,ease:"sine.out"'))
    ev.append(to(f'#{p}tok', tt + n * step, f'attr:{{cx:{VW - 40}}},fill:"{G}",duration:.4,ease:"power2.out"'))
    return _wrap(c), ev


def numberline(p, d, t0, dur, H_=360):
    """Hops between attempts are drawn above the axis; labels sit below in up to 2 rows (greedy, no overlap)."""
    lo, hi = d['min'], d['max']
    c = Canvas(p, H_)
    X = lambda v: 80 + (v - lo) / (hi - lo) * (VW - 160)
    y = 170
    c.add(f'<g id="{p}ax"><line x1="80" y1="{y}" x2="{VW - 80}" y2="{y}" stroke="{LINE}" stroke-width="4"/>')
    span = hi - lo
    step = next(m * 10 ** e for e in range(-3, 9) for m in (1, 2, 2.5, 5) if span / (m * 10 ** e) <= 8)
    first = math.ceil(lo / step) * step
    for k in range(int((hi - first) // step) + 1):
        v = first + k * step
        lab = f'{v:g}' if abs(v - round(v)) > 1e-9 else f'{int(round(v))}'
        c.add(f'<line x1="{X(v):.1f}" y1="{y - 10}" x2="{X(v):.1f}" y2="{y + 10}" stroke="{LINE}" stroke-width="3"/><text x="{X(v):.1f}" y="{y + 46}" text-anchor="middle" font-size="26" fill="{MUT}">{lab}</text>')
    c.add('</g>')
    tg = d.get('target')
    if tg:
        tx = X(tg['v'])
        c.add(f'<g id="{p}tg"><line x1="{tx:.1f}" y1="14" x2="{tx:.1f}" y2="{y}" stroke="{G}" stroke-width="4" stroke-dasharray="10 10"/></g>')
        right = tx < VW / 2
        c.text(f'{p}tgl', tx + (14 if right else -14), 40, tg['label'], 30, anchor='start' if right else 'end', col=G, maxw=420)
    pts = d['points']
    ev = [frm(f'#{p}ax', t0 + .1, 'opacity:0,duration:.5', 3)]
    if tg:
        ev += [frm(f'#{p}tg', t0 + .4, 'opacity:0,duration:.4', 3), frm(f'#{p}tgl', t0 + .4, 'opacity:0,duration:.4', 3)]
    ts = spread(t0 + .6, dur - .6, len(pts), .6, lo=.8)
    rows = [[], []]
    for i, pt in enumerate(pts):
        col = G if pt.get('tone') == 'ok' else RED
        x = X(pt['v'])
        size = fit(pt['label'], 32, 420, what=f'{p}pl{i}')
        half = tw(pt['label'], size) / 2 + 16
        x = min(max(x, half), VW - half)  # keep the label on canvas; the dot stays at its value
        r = next((k for k in (0, 1) if all(abs(x - o) > half + oh for o, oh in rows[k])), None)
        assert r is not None, f'{p}: too many close points for 2 label rows'
        rows[r].append((x, half))
        c.add(f'<circle id="{p}p{i}" cx="{X(pt["v"]):.1f}" cy="{y}" r="18" fill="{col}"/>')
        c.text(f'{p}pl{i}', x, y + 104 + 50 * r, pt['label'], size, col=col)
        ev += [frm(f'#{p}p{i}', ts[i], 'y:-120,opacity:0,duration:.6', 2), frm(f'#{p}pl{i}', ts[i] + .2, 'opacity:0,duration:.4', 3)]
        if i:
            x0, x1 = X(pts[i - 1]['v']), X(pt['v'])
            c.path(f'{p}h{i}', f'M{x0:.1f},{y - 26} Q{(x0 + x1) / 2:.1f},{y - 170} {x1:.1f},{y - 26}', col=MUT, w=3, marker='ahm')
            ev.append(draw(f'#{p}h{i}', ts[i] - .45, .45))
    return _wrap(c), ev


def bar(p, d, t0, dur):
    bars = d['bars']; n = len(bars)
    H_ = 90 * n + 40
    c = Canvas(p, H_)
    vmax = max(b['value'] for b in bars) * 1.08
    lw = max(tw(b['label'], 32) for b in bars) + 30
    assert lw < 700, f'{p}: bar labels too long'
    x0, x1 = lw, VW - 160
    ev = []
    for i, (b, t) in enumerate(zip(bars, spread(t0, dur, n, .6, lo=.6))):
        y = 30 + i * 90
        col = G if b.get('tone') == 'hl' else ('#bdb8b0' if b.get('tone') == 'mute' else '#7fae98')
        w = (x1 - x0) * b['value'] / vmax
        c.text(f'{p}bl{i}', x0 - 20, y + 46, b['label'], 32, anchor='end', col=INK, weight=600)
        c.note(f'{p}b{i}', x0, y, x0 + w, y + 60)
        c.add(f'<rect id="{p}b{i}" x="{x0}" y="{y}" width="{w:.1f}" height="60" rx="10" fill="{col}"/>')
        c.text(f'{p}bv{i}', x0 + w + 16, y + 44, f'{b["value"]:g}{d.get("unit", "")}', 34, anchor='start', col=INK, weight=800)
        ev += [frm(f'#{p}bl{i}', t, 'opacity:0,duration:.3', 3), frm(f'#{p}b{i}', t, 'scaleX:0,transformOrigin:"0% 50%",duration:.8', 1),
               frm(f'#{p}bv{i}', t + .6, 'opacity:0,duration:.3', 3)]
    return _wrap(c), ev


def line(p, d, t0, dur, H_=480):
    xs, ser = d['x'], d['series']
    c = Canvas(p, H_)
    allv = [v for s in ser for v in s['values']]
    lo, hi = min(0, min(allv)), max(allv) * 1.1
    L, R, T, B = 110, VW - 260, 30, H_ - 70
    X = lambda i: L + i * (R - L) / max(1, len(xs) - 1)
    Y = lambda v: B - (v - lo) / (hi - lo) * (B - T)
    c.add(f'<g id="{p}ax"><line x1="{L}" y1="{B}" x2="{R}" y2="{B}" stroke="{LINE}" stroke-width="3"/><line x1="{L}" y1="{T}" x2="{L}" y2="{B}" stroke="{LINE}" stroke-width="3"/>')
    for i, lab in enumerate(xs):
        c.add(f'<text x="{X(i):.1f}" y="{B + 40}" text-anchor="middle" font-size="26" fill="{MUT}">{e(lab)}</text>')
    c.add('</g>')
    if d.get('y'):
        c.text(f'{p}yl', L - 14, T + 20, d['y'], 24, anchor='end', col=MUT, weight=400, maxw=L - 20)
    ev = [frm(f'#{p}ax', t0 + .1, 'opacity:0,duration:.5', 3)]
    used, vals = [], []
    for k, (s, t) in enumerate(zip(ser, spread(t0 + .5, dur - .5, len(ser), .55, lo=1.2, hi=2.5))):
        col = G if s.get('tone', 'hl') == 'hl' else ('#bdb8b0' if s.get('tone') == 'mute' else ORG)
        pts = ' '.join(f'{X(i):.1f},{Y(v):.1f}' for i, v in enumerate(s['values']))
        c.add(f'<polyline id="{p}s{k}" points="{pts}" fill="none" stroke="{col}" stroke-width="6" stroke-linejoin="round" pathLength="1" stroke-dasharray="1" stroke-dashoffset="1"/>')
        lx, ly = X(len(s['values']) - 1) + 16, Y(s['values'][-1]) + 10
        while any(abs(ly - u) < 40 for u in used):
            ly += 40 if ly >= max(used) else -40
        used.append(ly)
        c.text(f'{p}sl{k}', lx, ly, s['name'], 30, anchor='start', col=col, maxw=VW - lx - 10)
        ev += [draw(f'#{p}s{k}', t, 1.2), frm(f'#{p}sl{k}', t + 1.1, 'opacity:0,x:-10,duration:.4', 3)]
        if s.get('tone', 'hl') == 'hl' and len(s['values']) <= 8:
            vals.append((k, col, s['values'], t))
    for k, col, values, t in vals:  # value labels last, so they can dodge every series label
        for i, v in enumerate(values):
            c.add(f'<circle id="{p}d{k}_{i}" cx="{X(i):.1f}" cy="{Y(v):.1f}" r="8" fill="{col}"/>')
            for dx, dy in ((0, 44), (0, -20), (-50, 44), (-50, -20), (0, 74)):
                w = tw(f'{v:g}', 28); x0 = min(max(X(i) + dx - w / 2, 4), VW - w - 4)
                bx = (x0, Y(v) + dy - 27, x0 + w, Y(v) + dy + 6)
                if not any(o[5] in ('text', 'box') and bx[0] < o[3] and o[1] < bx[2] and bx[1] < o[4] and o[2] < bx[3] for o in c.boxes) and bx[3] < H_:
                    break
            c.text(f'{p}v{k}_{i}', X(i) + dx, Y(v) + dy, f'{v:g}', 28, col=col, weight=800, clamp=True)
            ev.append(frm(f'#{p}d{k}_{i},#{p}v{k}_{i}', t + 1.2 * i / max(1, len(values) - 1), 'opacity:0,duration:.3', 3))
    return _wrap(c), ev


def timeline(p, d, t0, dur, H_=330):
    evs = d['events']; n = len(evs); hl = d.get('hl')
    c = Canvas(p, H_)
    y = 150
    xs = [120 + i * (VW - 240) / max(1, n - 1) for i in range(n)]
    slot = (VW - 240) / max(1, n - 1) - 20 if n > 1 else 600
    c.path(f'{p}ln', f'M40,{y} L{VW - 40},{y}', col=LINE, w=6, marker=None)
    ev = [draw(f'#{p}ln', t0 + .1, 1.0)]
    for i, (x, t) in enumerate(zip(xs, spread(t0 + .6, dur - .6, n, .6))):
        on = i == hl
        c.add(f'<circle id="{p}d{i}" cx="{x:.1f}" cy="{y}" r="{20 if on else 14}" fill="{G if on else "#fff"}" stroke="{G}" stroke-width="5"/>')
        c.text(f'{p}t{i}', x, y - 40, evs[i]['t'], 34, col=G if on else MUT, weight=800, maxw=slot, clamp=True)
        c.text(f'{p}l{i}', x, y + 66, evs[i]['label'], 32, col=INK, weight=700, maxw=slot, clamp=True)
        if evs[i].get('note'):
            c.text(f'{p}n{i}', x, y + 110, evs[i]['note'], 24, col=MUT, weight=400, maxw=slot, clamp=True)
        ev += [frm(f'#{p}d{i}', t, 'scale:0,transformOrigin:"50% 50%",duration:.4', 2), frm(f'#{p}t{i}', t + .1, 'y:-14,opacity:0,duration:.4', 4),
               frm(f'#{p}l{i}', t + .2, 'y:14,opacity:0,duration:.4', 0)]
        if evs[i].get('note'):
            ev.append(frm(f'#{p}n{i}', t + .3, 'opacity:0,duration:.4', 3))
    return _wrap(c), ev


TEMPLATES = {k: v for k, v in globals().items() if k in (
    'title', 'compare', 'cards', 'table', 'quote', 'beforeafter', 'quiz', 'stat',
    'loop', 'hub', 'flow', 'pipeline', 'numberline', 'bar', 'line', 'timeline')}

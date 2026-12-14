#!/usr/bin/env node
// check:diagram-geometry — ```diagram 區塊的連線幾何靜態檢查（純 Node，不需瀏覽器）。
//
//   node scripts/check-diagram-geometry.mjs [post.md ...]   # 不給檔案就掃全站
//   node scripts/check-diagram-geometry.mjs --self-test
//   node scripts/check-diagram-geometry.mjs --verbose        # 連警告一起列
//
// 為什麼要有：diagram-preview 只看渲染後的「文字」（重疊、被線穿過、壓框線、手機字太小），
// 不看線本身。primitives.md 的連線規則因此沒人把關；英文版把框加寬、箭頭沒跟著改，
// 箭頭尖端縮進框裡被蓋住，截圖腳本全綠（2026-10-24）。
// 規則來源：.agents/skills/diagram/references/primitives.md「連線規則」；
// 做法參考 cholateio/arch-blueprint 的 check.py，但只保留本站畫法適用的部分。
//
// 只檢查「只含 M L H V、圓角 Q（半徑 ≤ 16）、跳線 A（半徑 ≤ 10）」的直角折線。
// 曲線（循環圖弧線、桑基流帶…）自動略過；魚骨圖、Wardley、等軸測這類本來就要斜線的圖，
// 在 <svg> 加 data-geometry="free" 整張略過。
//
// 另外兩項不是幾何、但同樣純 Node：圖例與圖內樣式要雙向對得上（lintLegend），
// flow-diagram 的閘道放行與拒絕兩條路都要畫到終點（lintFlowGates）。各自的理由寫在該段開頭。

import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const MAX_NODES = 9;
const MAX_EDGES = 12;
const FAN_GAP = 12;
const NEAR_GAP = 16;
const END_GAP_MAX = 12;
const JOIN_TOL = 8; // 線接到另一條線、生命線、圓點時的容許距離（約一個箭頭大小）

// ---------------------------------------------------------------- parsing ---

const ATTR = /([\w:-]+)\s*=\s*(?:"([^"]*)"|'([^']*)')/g;
const TAG = /<(\w+)((?:\s+[\w:-]+\s*=\s*(?:"[^"]*"|'[^']*'))*)\s*\/?>/g;
const attrs = (s) => Object.fromEntries([...s.matchAll(ATTR)].map((m) => [m[1], m[2] ?? m[3]]));
const num = (v, d = 0) => (v === undefined || v === '' || Number.isNaN(Number(v)) ? d : Number(v));
const hasClass = (e, name) => (e.a.class ?? '').split(/\s+/).includes(name);

export function tags(svg) {
  return [...svg.matchAll(TAG)].map((m) => ({ tag: m[1], a: attrs(m[2]) }));
}

/**
 * M L H V Q A → axis-aligned polylines, one `sub` per M (a rope drawn as `M..V..M..V..` is several lines).
 * `curved` = anything else; such paths are skipped.
 */
export function parsePath(d) {
  const tokens = d.match(/[A-Za-z]|-?\d*\.?\d+(?:e[-+]?\d+)?/g) ?? [];
  const out = { subs: [], arcs: [], curved: false };
  let i = 0, cmd = null, x = 0, y = 0, sub = null;
  const take = (n) => {
    const v = tokens.slice(i, i + n).map(Number);
    if (v.length < n || v.some(Number.isNaN)) throw new Error('args');
    i += n;
    return v;
  };
  const go = (nx, ny) => { sub?.segs.push({ x1: x, y1: y, x2: nx, y2: ny }); x = nx; y = ny; if (sub) sub.end = [x, y]; };
  try {
    while (i < tokens.length) {
      if (/[A-Za-z]/.test(tokens[i])) { cmd = tokens[i++]; if (cmd === 'Z' || cmd === 'z') continue; }
      if (cmd === 'M') { [x, y] = take(2); sub = { segs: [], start: [x, y], end: [x, y] }; out.subs.push(sub); cmd = 'L'; }
      else if (cmd === 'L') go(...take(2));
      else if (cmd === 'H') go(take(1)[0], y);
      else if (cmd === 'V') go(x, take(1)[0]);
      else if (cmd === 'Q') {
        const [qx, qy, ex, ey] = take(4);
        const corner = (Math.abs(qx - x) < 0.5 && Math.abs(qy - ey) < 0.5) || (Math.abs(qy - y) < 0.5 && Math.abs(qx - ex) < 0.5);
        if (!corner || Math.max(Math.abs(ex - x), Math.abs(ey - y)) > 16) { out.curved = true; break; }
        go(qx, qy); go(ex, ey); // 圓角 = 控制點上的直角頂點
      } else if (cmd === 'A') {
        const [rx, ry, , , , ex, ey] = take(7);
        if (Math.max(rx, ry) > 10 || (Math.abs(ey - y) > 0.5 && Math.abs(ex - x) > 0.5)) { out.curved = true; break; }
        out.arcs.push([(x + ex) / 2, (y + ey) / 2]);
        go(ex, ey);
      } else { out.curved = true; break; }
    }
  } catch { out.curved = true; }
  return out;
}

const axis = (s) => (Math.abs(s.y1 - s.y2) < 0.5 ? 'h' : Math.abs(s.x1 - s.x2) < 0.5 ? 'v' : 'diag');
const length = (s) => Math.hypot(s.x2 - s.x1, s.y2 - s.y1);
const span = (a, b) => [Math.min(a, b), Math.max(a, b)];

function pointInPoly(px, py, pts) {
  let inside = false;
  for (let i = 0, j = pts.length - 1; i < pts.length; j = i++) {
    const [xi, yi] = pts[i], [xj, yj] = pts[j];
    if ((yi > py) !== (yj > py) && px < ((xj - xi) * (py - yi)) / (yj - yi) + xi) inside = !inside;
  }
  return inside;
}

/** 節點外框：rect 直接用；菱形等 path/polygon 取外接矩形，並保留頂點供穿越判斷。 */
function boxOf(e, id) {
  if (e.tag === 'rect') return { id, x: num(e.a.x), y: num(e.a.y), w: num(e.a.width), h: num(e.a.height) };
  const n = (e.a.d ?? e.a.points ?? '').match(/-?\d*\.?\d+/g)?.map(Number) ?? [];
  const pts = [];
  for (let k = 0; k + 1 < n.length; k += 2) pts.push([n[k], n[k + 1]]);
  if (pts.length < 3) return null;
  const xs = pts.map((p) => p[0]), ys = pts.map((p) => p[1]);
  return { id, x: Math.min(...xs), y: Math.min(...ys), w: Math.max(...xs) - Math.min(...xs), h: Math.max(...ys) - Math.min(...ys), poly: pts };
}

function segHitsBox(s, b, pad = 0) {
  if (b.poly) {
    if (pad) return false; // 菱形不做近距離檢查
    const steps = Math.max(Math.ceil(length(s) / 2), 2);
    for (let k = 1; k < steps; k++) {
      const t = k / steps;
      if (pointInPoly(s.x1 + (s.x2 - s.x1) * t, s.y1 + (s.y2 - s.y1) * t, b.poly)) return true;
    }
    return false;
  }
  const [x, y, w, h] = [b.x - pad, b.y - pad, b.w + 2 * pad, b.h + 2 * pad];
  if (axis(s) === 'h') { const [lo, hi] = span(s.x1, s.x2); return y < s.y1 && s.y1 < y + h && lo < x + w && hi > x; }
  if (axis(s) === 'v') { const [lo, hi] = span(s.y1, s.y2); return x < s.x1 && s.x1 < x + w && lo < y + h && hi > y; }
  return false;
}

function attachToBox(pt, boxes) {
  let best = null;
  const [px, py] = pt;
  for (const b of boxes) {
    const sides = [];
    if (px >= b.x - 0.01 && px <= b.x + b.w + 0.01) { sides.push(['上', b.y - py, px - b.x]); sides.push(['下', py - (b.y + b.h), px - b.x]); }
    if (py >= b.y - 0.01 && py <= b.y + b.h + 0.01) { sides.push(['左', b.x - px, py - b.y]); sides.push(['右', px - (b.x + b.w), py - b.y]); }
    for (const [side, gap, along] of sides) {
      if (gap >= -0.01 && gap <= END_GAP_MAX + 0.01 && (!best || gap < best.gap)) best = { box: b, side, gap: Math.max(gap, 0), along };
    }
  }
  return best;
}

const onSeg = (pt, s, tol) => {
  const [lx, hx] = span(s.x1, s.x2), [ly, hy] = span(s.y1, s.y2);
  return pt[0] >= lx - tol && pt[0] <= hx + tol && pt[1] >= ly - tol && pt[1] <= hy + tol;
};

// ------------------------------------------------------------------ lint ---

/** @returns {{level:'error'|'warn', code:string, msg:string}[]} */
export function lintSvg(svg) {
  const out = [];
  const add = (level, code, msg) => out.push({ level, code, msg });
  const el = tags(svg);
  const root = el.find((e) => e.tag === 'svg');
  if (root?.a['data-geometry'] === 'free') return out;
  if (el.some((e) => e.a.transform)) return [{ level: 'warn', code: 'SKIP-TRANSFORM', msg: '有 transform，座標不能直接比對，略過連線檢查' }];

  // 圖例（primitives.md：底部一條 dg-rule，下方 dg-tag「圖例」）裡的色塊與線樣本不是圖的內容
  const tagYs = el.filter((e) => e.tag === 'text' && hasClass(e, 'dg-tag')).map((e) => num(e.a.y));
  const legendTop = Math.min(Infinity, ...el
    .filter((e) => e.tag === 'line' && hasClass(e, 'dg-rule') && num(e.a.y1) === num(e.a.y2))
    .map((e) => num(e.a.y1))
    .filter((ry) => tagYs.some((ty) => ty > ry && ty - ry <= 60)));

  const boxes = el
    .filter((e) => ['rect', 'path', 'polygon'].includes(e.tag) && hasClass(e, 'dg-box'))
    .map((e, k) => boxOf(e, `box${k}`))
    .filter((b) => b && !(b.w <= 20 && b.h <= 20) && b.y < legendTop);
  const lineEls = el.filter((e) => (e.tag === 'path' || e.tag === 'line') && hasClass(e, 'dg-line'));

  // 一個 <path> 可能有好幾個 M（例如被節點切斷的繩子），每段各自是一條線
  const edges = lineEls.flatMap((e, k) => {
    const p = e.tag === 'line'
      ? { subs: [{ segs: [{ x1: num(e.a.x1), y1: num(e.a.y1), x2: num(e.a.x2), y2: num(e.a.y2) }], start: [num(e.a.x1), num(e.a.y1)], end: [num(e.a.x2), num(e.a.y2)] }], arcs: [], curved: false }
      : parsePath(e.a.d ?? '');
    return p.subs.map((sub, si) => ({
      k,
      id: p.subs.length > 1 ? `edge${k}.${si}` : `edge${k}`,
      p: { segs: sub.segs, start: sub.start, end: sub.end, arcs: p.arcs, curved: p.curved },
      dashed: Boolean(e.a['stroke-dasharray']) || hasClass(e, 'dg-line--dashed'),
      tipStart: Boolean(e.a['marker-start']) && si === 0, // 只有帶箭頭的那一端要求停在節點邊
      tipEnd: Boolean(e.a['marker-end']) && si === p.subs.length - 1,
    }));
  }).filter((e) => !e.p.segs.every((s) => s.y1 >= legendTop - 0.5 && s.y2 >= legendTop - 0.5));
  const edgeCount = new Set(edges.map((e) => e.k)).size;
  if (!boxes.length || !edgeCount) return out;

  if (boxes.length > MAX_NODES) add('error', 'COUNT-NODES', `節點 ${boxes.length} 個，上限 ${MAX_NODES}`);
  if (edgeCount > MAX_EDGES) add('error', 'COUNT-EDGES', `連線 ${edgeCount} 條，上限 ${MAX_EDGES}`);
  for (const b of boxes) {
    if ([b.x, b.y, b.w, b.h].some((v) => v % 4)) add('warn', 'GRID', `${b.id} (${b.x},${b.y} ${b.w}×${b.h}) 不在 4px 格線上`);
  }
  const checked = edges.filter((e) => !e.p.curved && e.p.segs.length);

  // 端點可以接的東西：另一條線（合流）、循序圖生命線／座標軸、起點圓點
  const guides = el.filter((e) => (e.tag === 'line' || e.tag === 'path') && (hasClass(e, 'dg-rule') || hasClass(e, 'dg-axis')))
    .flatMap((e) => (e.tag === 'line' ? [{ x1: num(e.a.x1), y1: num(e.a.y1), x2: num(e.a.x2), y2: num(e.a.y2) }] : parsePath(e.a.d ?? '').subs.flatMap((s) => s.segs)));
  const dots = el.filter((e) => e.tag === 'circle' || e.tag === 'ellipse').map((e) => ({ cx: num(e.a.cx), cy: num(e.a.cy), r: Math.max(num(e.a.r), num(e.a.rx)) }));
  const joinsElsewhere = (pt, self) =>
    checked.some((o) => o !== self && o.p.segs.some((s) => onSeg(pt, s, JOIN_TOL)))
    || guides.some((s) => onSeg(pt, s, JOIN_TOL))
    || dots.some((d) => Math.hypot(pt[0] - d.cx, pt[1] - d.cy) <= d.r + JOIN_TOL);
  const strictlyInside = (pt) => boxes.find((b) => (b.poly ? pointInPoly(pt[0], pt[1], b.poly) : pt[0] > b.x + 0.5 && pt[0] < b.x + b.w - 0.5 && pt[1] > b.y + 0.5 && pt[1] < b.y + b.h - 0.5));

  for (const edge of checked) {
    const { id, p, dashed } = edge;
    for (const s of p.segs) {
      if (length(s) > 0.5 && axis(s) === 'diag') add('error', 'DIAGONAL', `${id}: (${s.x1},${s.y1})→(${s.x2},${s.y2}) 是斜線；要斜線的圖型在 <svg> 加 data-geometry="free"`);
    }
    const ends = [['起點', p.start, p.segs[0], edge.tipStart], ['終點', p.end, p.segs.at(-1), edge.tipEnd]];
    const used = [];
    for (const [which, pt, seg, tip] of ends) {
      const inner = strictlyInside(pt);
      // 沒有箭頭的線端沿用「先畫線、再畫節點，端點被節點蓋住」的畫法；箭頭尖端被蓋住才是 bug
      if (inner && !tip) { used.push(inner); continue; }
      if (inner) { add('error', 'ENDPOINT-INSIDE', `${id}: ${which} (${pt}) 在 ${inner.id} 裡面，箭頭會被框蓋住（尖端要停在框邊）`); continue; }
      const a = attachToBox(pt, boxes);
      if (a) {
        used.push(a.box);
        const want = a.side === '上' || a.side === '下' ? 'v' : 'h';
        if (axis(seg) !== 'diag' && axis(seg) !== want) add('error', 'PERPENDICULAR', `${id}: ${which}從 ${a.box.id} 的${a.side}邊出入，第一段必須與該邊垂直`);
      } else if (tip && !joinsElsewhere(pt, edge)) {
        add('error', 'ENDPOINT', `${id}: 箭頭${which} (${pt}) 沒有停在任何節點邊緣、另一條線或圓點上`);
      }
    }
    for (const s of p.segs) {
      for (const b of boxes) {
        if (used.includes(b)) continue;
        if (segHitsBox(s, b)) add(dashed ? 'warn' : 'error', dashed ? 'THROUGH-DASHED' : 'THROUGH-NODE', `${id} 穿過 ${b.id} (${b.x},${b.y})`);
        else if (segHitsBox(s, b, NEAR_GAP)) add('warn', 'NEAR-NODE', `${id} 離 ${b.id} 不到 ${NEAR_GAP}px`);
      }
    }
  }

  // 分叉與合流：起點相同（一分多）或終點相同（多合一）的兩條線可以共用那一小段
  const sharesEnd = (a, b) => Math.hypot(a.p.start[0] - b.p.start[0], a.p.start[1] - b.p.start[1]) < 1
    || Math.hypot(a.p.end[0] - b.p.end[0], a.p.end[1] - b.p.end[1]) < 1;

  for (let i = 0; i < checked.length; i++) {
    for (let j = i + 1; j < checked.length; j++) {
      const A = checked[i], B = checked[j];
      const forkOrMerge = sharesEnd(A, B);
      for (const sa of A.p.segs) for (const sb of B.p.segs) {
        const [xa, xb] = [axis(sa), axis(sb)];
        if (xa === 'diag' || xb === 'diag') continue;
        if (xa === xb) {
          if (forkOrMerge) continue;
          const h = xa === 'h';
          if (Math.abs(h ? sa.y1 - sb.y1 : sa.x1 - sb.x1) > 1) continue;
          const [la, ha] = h ? span(sa.x1, sa.x2) : span(sa.y1, sa.y2);
          const [lb, hb] = h ? span(sb.x1, sb.x2) : span(sb.y1, sb.y2);
          if (Math.min(ha, hb) - Math.max(la, lb) > 4) add('error', 'OVERLAP', `${A.id} 與 ${B.id} 共用一段線；平行線至少錯開 ${FAN_GAP}px（一分多／多合一請從同一點出發）`);
        } else {
          const [hs, vs] = xa === 'h' ? [sa, sb] : [sb, sa];
          const [hx1, hx2] = span(hs.x1, hs.x2), [vy1, vy2] = span(vs.y1, vs.y2);
          if (hx1 + 0.5 < vs.x1 && vs.x1 < hx2 - 0.5 && vy1 + 0.5 < hs.y1 && hs.y1 < vy2 - 0.5) {
            const hop = [...A.p.arcs, ...B.p.arcs].some(([cx, cy]) => Math.hypot(cx - vs.x1, cy - hs.y1) <= 10);
            if (!hop) add('error', 'CROSS-NO-HOP', `${A.id} 與 ${B.id} 在 (${vs.x1},${hs.y1}) 交叉但沒有跳線`);
          }
        }
      }
    }
  }

  // 同一邊的接點相距 ≥ 12（分叉／合流的共用點除外）
  const slots = new Map();
  for (const edge of checked) {
    for (const [which, pt] of [['start', edge.p.start], ['end', edge.p.end]]) {
      const a = attachToBox(pt, boxes);
      if (!a) continue;
      const key = `${a.box.id}:${a.side}`;
      (slots.get(key) ?? slots.set(key, []).get(key)).push({ id: edge.id, which, at: a.side === '上' || a.side === '下' ? pt[0] : pt[1] });
    }
  }
  for (const [key, list] of slots) {
    list.sort((m, n) => m.at - n.at);
    for (let k = 1; k < list.length; k++) {
      const [m, n] = [list[k - 1], list[k]];
      if (n.at - m.at < FAN_GAP - 0.01 && n.at !== m.at) add('error', 'FAN-GAP', `${m.id} 與 ${n.id} 在 ${key} 的接點只相距 ${(n.at - m.at).toFixed(0)}px，需 ≥ ${FAN_GAP}px`);
    }
  }
  return out;
}

// ---------------------------------------------------------------- legend ---
//
// 圖例要雙向對得上（MaiGPT 報告用的 infographic 規則：legend 每一項都要在圖上出現；實線虛線並存要說明各代表什麼）。
// 為什麼要有：圖例列了「虛線＝非同步」但圖裡沒有虛線，或圖裡實線虛線混著用卻沒說差在哪，讀者只能猜；
// 字與線的檢查都看不到「意思」，只有比對樣式才擋得住。
// 圖例區＝「圖例／Legend」那行字（上方 60 以內有 dg-rule 時從 rule 起）以下；圖例放在圖上方或側邊的畫法站上沒有，不處理。
// 全站量測（2026-12-14）：47 張有圖例、134 個樣本，LEGEND-UNUSED 0（唯一一筆誤報是 dg-label 畫的「圖例」示意，已排除）。
// 實線虛線並存卻沒說明的有 148 張、扣掉有連線標籤的仍有 21 篇；站上 style.md 已定義虛線＝回應／非同步／選配，
// 多數靠連線標籤說清楚線上走的是什麼，所以 LEGEND-DASHED 只列警告（--verbose 看清單），不擋。

const MODS = ['accent', 'link', 'warn', 'store', 'ghost', 'solid', 'muted', 'hollow', 'soft', 'thin', 'strong'];

/** 每個元素的樣式簽名；顏色會從外層 <g class="dg-c-*"> 繼承。 */
function styled(svg) {
  const out = [];
  const stack = [];
  for (const m of svg.matchAll(/<(\/?)(\w+)((?:\s+[\w:-]+\s*=\s*(?:"[^"]*"|'[^']*'))*)\s*(\/?)>/g)) {
    const [, close, tag, rest, self] = m;
    if (close) { if (tag === 'g') stack.pop(); continue; }
    const a = attrs(rest);
    const cls = (a.class ?? '').split(/\s+/).filter(Boolean);
    const own = cls.find((c) => /^dg-c-/.test(c));
    const color = own ?? [...stack].reverse().find(Boolean) ?? null;
    if (tag === 'g' && !self) { stack.push(own ?? null); continue; }
    const kind = ['dg-swatch', 'dg-line', 'dg-plot-line', 'dg-point', 'dg-bubble', 'dg-bar', 'dg-box', 'dg-dot', 'dg-area', 'dg-band', 'dg-zone', 'dg-flow', 'dg-plot-area'].find((k) => cls.includes(k))
      ?? cls.find((c) => /^dg-heat-\d$/.test(c));
    if (!kind) continue;
    const mods = MODS.filter((md) => cls.some((c) => c.endsWith(`--${md}`))).sort();
    const dashed = cls.some((c) => /--dashed$/.test(c)) || Boolean(a['stroke-dasharray']);
    const y = tag === 'line' ? Math.min(num(a.y1), num(a.y2)) : tag === 'circle' || tag === 'ellipse' ? num(a.cy) - Math.max(num(a.r), num(a.ry)) : tag === 'path' ? Math.min(...((a.d ?? '').match(/-?\d*\.?\d+/g) ?? ['0']).map(Number).filter((_, k) => k % 2 === 1)) : num(a.y);
    out.push({ tag, kind, color, mods, dashed, y });
  }
  return out;
}

/** 圖例區頂端的 y；沒有圖例回傳 Infinity。 */
export function legendTopOf(svg) {
  const el = tags(svg);
  // 只認 dg-tag 的「圖例」（primitives.md 的畫法）；dg-label 的「圖例」是在畫一張圖例的示意，不是這張圖的圖例
  const label = [...svg.matchAll(/<text\b([^>]*)>\s*(?:圖例|Legend|LEGEND)\s*[:：]?\s*<\/text>/g)]
    .map((m) => attrs(m[1])).filter((a) => (a.class ?? '').split(/\s+/).includes('dg-tag')).map((a) => num(a.y));
  if (!label.length) return Infinity;
  const ty = Math.min(...label);
  const rules = el.filter((e) => e.tag === 'line' && hasClass(e, 'dg-rule') && num(e.a.y1) === num(e.a.y2)).map((e) => num(e.a.y1)).filter((ry) => ty > ry && ty - ry <= 60);
  return rules.length ? Math.max(...rules) : ty - 16;
}

export function lintLegend(svg, notes = '') {
  const out = [];
  const top = legendTopOf(svg);
  const all = styled(svg);
  const body = all.filter((e) => e.y < top - 0.5);
  const legend = all.filter((e) => e.y >= top - 0.5);
  const same = (a, b) => a.mods.join() === b.mods.join();
  const found = (s) => {
    if (s.kind === 'dg-swatch') return body.some((e) => e.color === s.color && e.color);
    if (s.kind === 'dg-line') return body.some((e) => e.kind === 'dg-line' && e.dashed === s.dashed && same(e, s));
    if (s.kind === 'dg-plot-line') return body.some((e) => e.kind === 'dg-plot-line' && e.color === s.color && e.dashed === s.dashed);
    if (s.kind === 'dg-point' || s.kind === 'dg-bubble') return body.some((e) => (e.kind === 'dg-point' || e.kind === 'dg-bubble') && e.color === s.color && e.mods.includes('hollow') === s.mods.includes('hollow'));
    if (s.kind === 'dg-bar') return body.some((e) => (e.color === s.color) && (e.kind !== 'dg-bar' || same(e, s)));
    if (/^dg-heat-/.test(s.kind)) return body.some((e) => e.kind === s.kind);
    return body.some((e) => e.kind === s.kind && same(e, s) && e.dashed === s.dashed);
  };
  const desc = (s) => [s.kind, s.color, ...s.mods, s.dashed ? 'dashed' : ''].filter(Boolean).join(' ');
  const seen = new Set();
  for (const s of legend) {
    const key = desc(s);
    if (seen.has(key)) continue;
    seen.add(key);
    if (!found(s)) out.push({ level: 'error', code: 'LEGEND-UNUSED', msg: `圖例列了「${key}」，圖裡沒有這種樣式` });
  }
  const lines = body.filter((e) => e.kind === 'dg-line');
  if (lines.some((e) => e.dashed) && lines.some((e) => !e.dashed)) {
    const explained = legend.some((e) => e.kind === 'dg-line' && e.dashed) || /虛線|dashed|dotted/i.test(`${svg.replace(/<[^>]+>/g, ' ')} ${notes}`);
    if (!explained) out.push({ level: 'warn', code: 'LEGEND-DASHED', msg: '連線有實線也有虛線，圖例、圖內文字或圖說都沒說虛線代表什麼' });
  }
  return out;
}

// ------------------------------------------------------- flow-diagram gates ---
//
// flow-diagram（JSON 規格）的判斷／閘道節點：放行與拒絕兩條路都要畫，而且各自走得到終點；同一對節點不重複連線；
// 拒絕路徑不直接接到寫入／執行步驟。
// 為什麼要有：閘道圖最常見的錯是只畫放行那條（「通過 → 部署」），拒絕之後去哪沒畫，讀者以為擋下來就沒事了；
// 或拒絕線直接接到「寫入」，圖說成「被拒也照樣寫」。規則搬自 MaiGPT 報告用的 infographic 產生器（DIAGRAM FAIL）。
// 渲染器沒有 kind 欄位，所以閘道靠標籤認：出邊標籤或目標節點名開頭是 否／拒絕／不通過／deny／reject 這類詞、或 tone:"warn"
// 算拒絕；是／通過／allow／pass 算放行。終點＝沒有出邊的節點；整張圖都是回到使用者的迴圈（沒有出邊為 0 的節點）時，
// shape:"actor" 也算終點。手寫 SVG 的 ```diagram 看不出語意，不做這項。
// 「拒絕接到寫入／執行」只能比對節點名（寫入、執行、部署…），被拒後寫稽核紀錄是正當畫法，所以只列 WARN 不擋。
// 全站量測（2026-12-14）：52 張 flow-diagram，重複連線 0；少一條路 2 張是真錯（BPE 停止條件沒畫「達到」出口，已補），
// 另有 8 張誤報，靠「單一出邊要是問句節點」「目標節點名只認否／拒絕開頭」「單一出邊的紅線是迴圈」三條收斂。

const DENY = /^(?:否|不通過|不夠|不符|不允許|不足|拒|未通過|沒過|擋|阻擋|封鎖|駁回|失敗|未達|no\b|not\b|deny|denied|reject|block|fail)|洩漏風險/i;
const DENY_NODE = /^(?:否|拒絕|no\b|reject|deny)/i; // 目標節點名只認明講的「否 → …」，「失敗變成 eval 案例」這類節點名不算
const ALLOW = /^(?:是|通過|允許|放行|核准|夠了|yes\b|pass|allow|approve|ok\b|enough\b)/i;
const WRITE = /(?<![不未勿禁免]|not |no |don't )(?:寫入|寫回|執行|套用|部署|發布|送出|合併|刪除|付款|write|execute|apply|deploy|merge|publish|delete|commit)/i;

export function flowSpecsIn(text) {
  return [...text.matchAll(/^```flow-diagram\n([\s\S]*?)\n```$/gm)].flatMap((m) => {
    try { return [JSON.parse(m[1])]; } catch { return []; } // JSON 壞掉由 build（remarkFlowDiagram）擋
  });
}

export function lintFlowGates(spec) {
  const out = [];
  const nodes = new Map((spec.nodes ?? []).map((n) => [n.id, n]));
  const edges = spec.edges ?? [];
  const name = (id) => (nodes.get(id)?.label ?? id).replace(/\n/g, ' ');
  const outs = new Map();
  const pairs = new Map();
  for (const e of edges) {
    (outs.get(e.from) ?? outs.set(e.from, []).get(e.from)).push(e);
    const k = `${e.from}→${e.to}`;
    pairs.set(k, (pairs.get(k) ?? 0) + 1);
  }
  for (const [k, c] of pairs) {
    if (c > 1) { const [a, b] = k.split('→'); out.push({ level: 'error', code: 'FLOW-DUP-EDGE', msg: `${name(a)} → ${name(b)} 連了 ${c} 次；同一對節點只畫一條線，多個步驟寫進同一條線的標籤` }); }
  }
  const label = (e) => (e.label ?? '').replace(/\n/g, ' ').trim();
  // tone:"warn" 在渲染器裡是「失敗／重來的回頭路」，只有在分岔的節點上才當拒絕；單一出邊的紅線是迴圈，不是閘道
  const deny = (e) => (e.tone === 'warn' && outs.get(e.from).length > 1) || DENY.test(label(e)) || DENY_NODE.test(name(e.to));
  const allow = (e) => !deny(e) && (ALLOW.test(label(e)) || ALLOW.test(name(e.to)));
  const real = [...nodes.values()].filter((n) => n.shape !== 'group');
  let ends = real.filter((n) => !outs.has(n.id)).map((n) => n.id);
  if (!ends.length) ends = real.filter((n) => n.shape === 'actor').map((n) => n.id);
  const reachesEnd = (start) => {
    const seen = new Set([start]);
    const queue = [start];
    while (queue.length) {
      const id = queue.shift();
      if (ends.includes(id)) return true;
      for (const e of outs.get(id) ?? []) if (!seen.has(e.to)) { seen.add(e.to); queue.push(e.to); }
    }
    return false;
  };
  for (const [id, es] of outs) {
    const denies = es.filter(deny), allows = es.filter((e) => !deny(e));
    // 有分岔、而且其中一條標了放行或拒絕才是閘道；只有一條出邊時，節點本身要是問句（「…？」）才算判斷節點，
    // 否則「失敗／總數」這類資料標籤會被誤認成拒絕（全站量測時 cs2680 作業 3 的評分流程就是這樣）
    const question = /[?？]\s*$/.test(name(id));
    const gate = es.length > 1 ? denies.length || es.some(allow) : question && (denies.length || es.some(allow));
    if (!gate) continue;
    if (!denies.length) out.push({ level: 'error', code: 'FLOW-GATE-NO-DENY', msg: `${name(id)} 只畫了放行（${es.map(label).join('、')}），拒絕之後去哪沒畫` });
    if (!allows.length) out.push({ level: 'error', code: 'FLOW-GATE-NO-ALLOW', msg: `${name(id)} 只畫了拒絕（${denies.map(label).join('、')}），放行那條沒畫` });
    if (!ends.length) continue; // 沒有任何終點（純循環圖），無從判斷
    for (const e of es) {
      if (!reachesEnd(e.to)) out.push({ level: 'error', code: 'FLOW-GATE-DEAD-END', msg: `${name(id)} 的「${label(e) || name(e.to)}」那條走不到終點（沒有出邊的節點）` });
    }
    for (const e of denies) {
      if (WRITE.test(name(e.to))) out.push({ level: 'warn', code: 'FLOW-DENY-TO-WRITE', msg: `${name(id)} 的拒絕路徑直接接到「${name(e.to)}」；被拒後不該寫入或執行，確認這是稽核紀錄這類正當步驟` });
    }
  }
  return out;
}

// ------------------------------------------------------------------- run ---

const FENCE = /^```diagram\n([\s\S]*?)\n```$/gm;

export function diagramsIn(text) {
  return [...text.matchAll(FENCE)].map((m) => {
    const cut = m[1].indexOf('\n---');
    const head = cut < 0 ? m[1] : m[1].slice(0, cut);
    const field = (k) => new RegExp(`^${k}:\\s*(.+)$`, 'm').exec(head)?.[1]?.replace(/^"|"$/g, '');
    return { title: field('title') ?? '?', caption: field('caption') ?? '', desc: field('desc') ?? '', svg: cut < 0 ? '' : m[1].slice(cut + 4) };
  });
}

const walk = (dir) => readdirSync(dir).flatMap((n) => {
  const p = join(dir, n);
  return statSync(p).isDirectory() ? walk(p) : p.endsWith('.md') ? [p] : [];
});

function run(files, { verbose = false } = {}) {
  let blocks = 0, errors = 0, warns = 0;
  for (const f of files) {
    const text = readFileSync(f, 'utf8');
    for (const spec of flowSpecsIn(text)) {
      blocks++;
      for (const r of lintFlowGates(spec)) {
        if (r.level === 'error') errors++; else warns++;
        if (r.level === 'error' || verbose) console.log(`${r.level === 'error' ? '✗' : '·'} ${relative(process.cwd(), f)} [${spec.title}] ${r.code}: ${r.msg}`);
      }
    }
    for (const d of diagramsIn(text)) {
      blocks++;
      for (const r of [...lintSvg(d.svg), ...lintLegend(d.svg, `${d.desc} ${d.caption}`)]) {
        if (r.level === 'error') errors++; else warns++;
        if (r.level === 'error' || verbose) console.log(`${r.level === 'error' ? '✗' : '·'} ${relative(process.cwd(), f)} [${d.title}] ${r.code}: ${r.msg}`);
      }
    }
  }
  console.log(`check:diagram-geometry: ${files.length} 篇、${blocks} 張圖，${errors} 個錯誤${verbose ? `、${warns} 個警告` : ''}`);
  return errors === 0;
}

// ------------------------------------------------------------- self-test ---

const wrap = (body) => `<svg viewBox="0 0 400 300">${body}</svg>`;
const box = (x, y, w = 100, h = 48) => `<rect class="dg-box" x="${x}" y="${y}" width="${w}" height="${h}" rx="6"/>`;
const line = (d, extra = '') => `<path class="dg-line" d="${d}" marker-end="url(#arrow)"${extra}/>`;
const codes = (svg) => lintSvg(svg).filter((r) => r.level === 'error').map((r) => r.code);

function selfTest() {
  const cases = [
    ['乾淨的上下兩框通過', wrap(line('M100 48V96') + box(50, 0) + box(50, 100)), []],
    ['圓角轉折通過', wrap(line('M100 48V60Q100 68 108 68H196') + box(50, 0) + box(200, 40)), []],
    ['箭頭尖端縮進框裡', wrap(line('M100 48V112') + box(50, 0) + box(50, 100)), ['ENDPOINT-INSIDE']],
    ['線穿過不相干的框', wrap(line('M100 48V250') + box(50, 0) + box(50, 100) + box(50, 200)), ['THROUGH-NODE']],
    ['虛線穿框只算警告', wrap(line('M100 48V250', ' stroke-dasharray="4 4"') + box(50, 0) + box(50, 100) + box(50, 200)), []],
    ['斜線', wrap(line('M100 48L200 100') + box(50, 0) + box(200, 100)), ['DIAGONAL']],
    ['data-geometry="free" 略過', wrap(line('M100 48L200 100') + box(50, 0) + box(200, 100)).replace('<svg ', '<svg data-geometry="free" '), []],
    ['一分二（同起點）通過', wrap(line('M100 24H150Q158 24 158 32V60V72') + line('M100 24H300') + box(0, 0) + box(120, 72, 80, 40) + box(300, 0, 60)), []],
    ['兩條平行線共用一段', wrap(line('M100 24H250') + line('M120 24H300') + box(0, 0) + box(300, 0, 60)), ['OVERLAP']],
    ['交叉沒跳線', wrap(line('M40 100H360') + line('M200 40V160') + box(0, 80, 40, 40) + box(360, 80, 40, 40) + box(180, 0, 40, 40) + box(180, 160, 40, 40)), ['CROSS-NO-HOP']],
    ['交叉有跳線通過', wrap(line('M40 100H192A8 8 0 0 1 208 100H360') + line('M200 40V160') + box(0, 80, 40, 40) + box(360, 80, 40, 40) + box(180, 0, 40, 40) + box(180, 160, 40, 40)), []],
    ['曲線路徑略過', wrap(`<path class="dg-line" d="M50 50C100 0 200 0 250 50"/>` + box(0, 40) + box(250, 40)), []],
    ['無箭頭的線端進框通過（先畫線、框蓋住端點）', wrap('<path class="dg-line" d="M100 48V120"/>' + box(50, 0) + box(50, 100)), []],
    ['無箭頭的自由端通過（例如「回覆遺失」）', wrap('<path class="dg-line dg-line--dashed" d="M100 24H250"/>' + box(0, 0)), []],
    ['多個 M 的繩子拆成多段', wrap('<path class="dg-line" d="M100 20V50M100 150V190"/>' + box(50, 52, 100, 96) + box(50, 0, 100, 18)), []],
    ['圖例裡的線樣本不算連線', wrap(line('M100 48V96') + box(50, 0) + box(50, 100) + '<line class="dg-rule" x1="0" y1="250" x2="400" y2="250"/><text class="dg-tag" x="10" y="270">圖例</text>' + line('M100 280H130')), []],
    ['箭頭停在半空中', wrap(line('M100 48V80') + box(50, 0) + box(50, 100)), ['ENDPOINT']],
    ['節點超過上限', wrap(Array.from({ length: 10 }, (_, k) => box(k * 4, k * 20, 3, 3).replace('width="3" height="3"', 'width="30" height="12"')).join('') + line('M5 12V40')), ['COUNT-NODES']],
    ['線接到另一條線（合流）通過', wrap(line('M100 48V120') + line('M300 48V90H100') + box(50, 0) + box(250, 0) + box(50, 124)), []],
  ];
  // 圖例：level 也比（LEGEND-DASHED 是警告）
  const legend = (items) => '<line class="dg-rule" x1="0" y1="250" x2="400" y2="250"/><text class="dg-tag" x="10" y="270">圖例</text>' + items;
  const all = (svg, notes) => lintLegend(svg, notes).map((r) => `${r.level}:${r.code}`);
  const legendCases = [
    ['圖例的虛線在圖裡沒有', wrap(line('M100 48V96') + box(50, 0) + box(50, 100) + legend('<line class="dg-line dg-line--dashed" x1="40" y1="280" x2="70" y2="280"/>')), ['error:LEGEND-UNUSED']],
    ['圖例的虛線在圖裡有', wrap(line('M100 48V96', ' class="dg-line dg-line--dashed"').replace('class="dg-line" ', '') + box(50, 0) + box(50, 100) + legend('<line class="dg-line dg-line--dashed" x1="40" y1="280" x2="70" y2="280"/>')), []],
    ['圖例色塊對到外層 <g> 的系列色', wrap('<g class="dg-c-accent"><rect class="dg-bar" x="10" y="10" width="80" height="20"/></g>' + legend('<rect class="dg-swatch dg-c-accent" x="40" y="272" width="16" height="16"/>')), []],
    ['圖例色塊的顏色圖裡沒有', wrap('<rect class="dg-bar dg-c-s1" x="10" y="10" width="80" height="20"/>' + legend('<rect class="dg-swatch dg-c-accent" x="40" y="272" width="16" height="16"/>')), ['error:LEGEND-UNUSED']],
    ['實線虛線並存、沒說虛線是什麼', wrap(line('M100 48V96') + '<path class="dg-line dg-line--dashed" d="M150 24H250"/>' + box(50, 0) + box(50, 100)), ['warn:LEGEND-DASHED']],
    ['實線虛線並存、圖說講了虛線', wrap(line('M100 48V96') + '<path class="dg-line dg-line--dashed" d="M150 24H250"/>' + box(50, 0) + box(50, 100)), [], '虛線是非同步回呼'],
    ['dg-label 的「圖例」是畫出來的圖例示意，不算圖例區', wrap(box(50, 0) + '<text class="dg-label" x="60" y="24">圖例</text><rect class="dg-box dg-box--accent" x="50" y="60" width="16" height="16"/>'), []],
  ];
  // flow-diagram 閘道：nodes 用 [id, label, shape?]，edges 用 [from, to, label?, tone?]
  const spec = (nodes, edges) => ({ nodes: nodes.map(([id, label, shape]) => ({ id, label, shape })), edges: edges.map(([from, to, label, tone]) => ({ from, to, label, tone })) });
  const gateCodes = (sp) => lintFlowGates(sp).map((r) => `${r.level}:${r.code}`);
  const gateCases = [
    ['放行拒絕都畫、都走到終點', spec([['in', '請求'], ['g', '政策檢查？'], ['run', '執行'], ['no', '回傳 403']], [['in', 'g'], ['g', 'run', '通過'], ['g', 'no', '拒絕', 'warn']]), []],
    ['只畫了放行', spec([['in', '請求'], ['g', '政策檢查？'], ['run', '執行']], [['in', 'g'], ['g', 'run', '通過']]), ['error:FLOW-GATE-NO-DENY']],
    ['只畫了拒絕（迴圈停止條件沒有出口）', spec([['a', '統計'], ['g', '到門檻了嗎？']], [['a', 'g'], ['g', 'a', '未達門檻', 'warn']]), ['error:FLOW-GATE-NO-ALLOW']],
    ['拒絕那條走不到終點', spec([['in', '請求'], ['g', '檢查？'], ['run', '執行'], ['x', '重試'], ['y', '排隊']], [['in', 'g'], ['g', 'run', '通過'], ['g', 'x', '拒絕'], ['x', 'y'], ['y', 'x']]), ['error:FLOW-GATE-DEAD-END']],
    ['同一對節點連兩次', spec([['a', 'A'], ['b', 'B']], [['a', 'b', '查詢'], ['a', 'b', '再查一次']]), ['error:FLOW-DUP-EDGE']],
    ['拒絕直接接到寫入（警告）', spec([['in', '請求'], ['g', '檢查？'], ['ok', '回應'], ['w', '寫入資料庫']], [['in', 'g'], ['g', 'ok', '通過'], ['g', 'w', '拒絕']]), ['warn:FLOW-DENY-TO-WRITE']],
    ['單一出邊的紅線是迴圈，不是閘道', spec([['a', '解碼'], ['b', '補進新請求']], [['a', 'b'], ['b', 'a', '下一步', 'warn']]), []],
    ['沒有終點時 actor 算終點', spec([['u', '使用者', 'actor'], ['e', '評估'], ['c', '組 context'], ['o', '協調']], [['u', 'o'], ['o', 'e'], ['e', 'o', '不夠', 'warn'], ['e', 'c', '夠了'], ['c', 'u']]), []],
  ];
  let bad = 0;
  for (const [name, svg, want, notes] of legendCases) {
    const got = all(svg, notes);
    if (got.join() !== want.join()) { bad++; console.log(`✗ ${name}: 期望 [${want}]，實際 [${got}]`); }
  }
  for (const [name, sp, want] of gateCases) {
    const got = gateCodes(sp);
    if (got.join() !== want.join()) { bad++; console.log(`✗ ${name}: 期望 [${want}]，實際 [${got}]`); }
  }
  for (const [name, svg, want] of cases) {
    const got = codes(svg);
    const ok = want.every((c) => got.includes(c)) && (want.length || !got.length);
    if (!ok) { bad++; console.log(`✗ ${name}: 期望含 [${want}]，實際 [${got}]`); }
  }
  console.log(bad ? `self-test 失敗 ${bad} 項` : `self-test 通過（${cases.length + legendCases.length + gateCases.length} 項）`);
  return bad === 0;
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const args = process.argv.slice(2);
  if (args.includes('--self-test')) process.exit(selfTest() ? 0 : 1);
  const files = args.filter((a) => !a.startsWith('--'));
  const targets = files.length ? files : walk(resolve('src/content/posts'));
  process.exit(run(targets, { verbose: args.includes('--verbose') }) ? 0 : 1);
}

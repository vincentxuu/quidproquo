"""Concatenate audio/<beat>.wav into narration.wav and derive beat + caption timings (timing.json).
Caption times map character share onto whisper word times from tr/<beat>.json (written by check.py, so run that first).
Usage (in the video folder): python3 $E/build_timing.py"""
import json, wave, re
LEAD, GAP, TAIL, CAPLEN = 0.6, 0.7, 2.0, 26
S = json.load(open('scenes.json'))
out = wave.open('narration.wav', 'wb'); out.setnchannels(1); out.setsampwidth(2); out.setframerate(24000)
sil = lambda s: b'\x00\x00' * int(24000 * s)
t = LEAD; out.writeframes(sil(LEAD)); beats, caps = [], []
for i, s in enumerate(S):
    w = wave.open(f"audio/{s['id']}.wav"); assert w.getframerate() == 24000
    out.writeframes(w.readframes(w.getnframes())); dur = w.getnframes() / 24000
    words = json.load(open(f"tr/{s['id']}.json")); words = words if isinstance(words, list) else words['words']
    wc = [len(x['text']) for x in words]; tot = sum(wc); cum = []; c = 0
    for x, n in zip(words, wc): cum.append((c / tot, x['start'], (c + n) / tot, x['end'])); c += n
    def at(f):
        for a, st, b, en in cum:
            if f <= b: return st + (en - st) * ((f - a) / (b - a) if b > a else 0)
        return cum[-1][3]
    pieces = []
    for x in [x for x in re.split(r'(?<=[。？！；])', s['text']) if x.strip()]:
        if len(x) <= CAPLEN: pieces.append(x); continue
        buf = ''
        for p in re.split(r'(?<=[，：])', x):
            if len(buf) + len(p) > CAPLEN and buf: pieces.append(buf); buf = p
            else: buf += p
        if buf: pieces.append(buf)
    L = sum(len(p) for p in pieces); c = 0
    for p in pieces:
        st = at(c / L); c += len(p); en = at(c / L)
        caps.append({"text": p.rstrip('，。；：'), "start": round(t + st, 2), "end": round(t + en, 2)})
    beats.append({"id": s['id'], "start": round(t, 2), "dur": round(dur, 2)})
    t += dur
    if i < len(S) - 1: out.writeframes(sil(GAP)); t += GAP
out.writeframes(sil(TAIL)); t += TAIL; out.close()
json.dump({"total": round(t, 2), "beats": beats, "caps": caps}, open('timing.json', 'w'), ensure_ascii=False, indent=1)
print(f'{t:.1f}s, {len(beats)} beats, {len(caps)} captions')
